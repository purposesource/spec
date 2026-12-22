package main

import (
	"crypto/ecdh"
	"crypto/ecdsa"
	"crypto/elliptic"
	"crypto/sha256"
	"encoding/base64"
	"encoding/json"
	"errors"
	"math/big"
	"regexp"
	"strings"
	"time"
	"unicode/utf8"
)

// Verdict is the answer on one signed record. Its codes are the published ones: x-psn.keyVerdict
// in schemas/jwks.v1.json, plus token_malformed and signature_invalid.
type Verdict struct {
	Verified bool
	Code     string
	// Payload is the exact bytes that were signed. It is nil on every refusal: nobody reads a
	// record that did not verify.
	Payload []byte
}

var (
	compact = regexp.MustCompile(`^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$`)
	instant = regexp.MustCompile(`^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(\.[0-9]{1,9})?(Z|[+-][0-9]{2}:[0-9]{2})$`)
	testKid = regexp.MustCompile(`^psn-(dev|sandbox)-`)

	// The claim that says when a token was signed, by its header's typ. A licence record has no typ.
	signedAtWithoutTyp = "generatedAt"
	signedAt           = map[string]string{
		"application/psn-cert+jws":          "iat",
		"application/psn-ct-checkpoint+jws": "asOf",
		"psn-vesting+jws":                   "generatedAt",
	}
)

// Verify gives the verdict on one signed record, as it was downloaded, against a published key set,
// as json.Unmarshal reads that set into a map. A struct would not do: encoding/json matches a
// struct's member names without regard to case, and a "KID" is no kid.
func Verify(token string, keySet map[string]any) Verdict {
	code, payload, err := verify(token, keySet)
	if err != nil {
		return Verdict{Code: err.Error()}
	}
	return Verdict{Verified: true, Code: code, Payload: payload}
}

func verify(token string, keySet map[string]any) (string, []byte, error) {
	malformed := errors.New("token_malformed")
	token = strings.Trim(token, " \t\r\n") // a published record ends with a line break
	if !compact.MatchString(token) {
		return "", nil, malformed
	}
	segments := strings.Split(token, ".")
	header, _, headerOk := object(segments[0])
	payload, signedBytes, payloadOk := object(segments[1])
	signature, signatureOk := decode(segments[2])
	if !headerOk || !payloadOk || !signatureOk {
		return "", nil, malformed
	}
	if _, critical := header["crit"]; critical { // RFC 7515 section 4.1.11: an extension this code does not know
		return "", nil, malformed
	}

	// 1. The header names exactly one published key, and that key is an ES256 key.
	kid, _ := header["kid"].(string)
	if kid == "" {
		return "", nil, errors.New("kid_missing")
	}
	var entries []map[string]any
	keys, _ := keySet["keys"].([]any)
	for _, item := range keys {
		if entry, ok := item.(map[string]any); ok && entry["kid"] == kid {
			entries = append(entries, entry)
		}
	}
	if len(entries) == 0 {
		return "", nil, errors.New("kid_unknown")
	}
	if len(entries) > 1 {
		return "", nil, errors.New("kid_ambiguous")
	}
	if header["alg"] != "ES256" { // never let the token choose the algorithm
		return "", nil, errors.New("alg_unsupported")
	}
	key, err := publicKey(entries[0])
	if err != nil {
		return "", nil, errors.New("key_unusable")
	}

	// 2. The key could sign at the instant the token states.
	code, err := keyVerdict(entries[0], kid, header, payload)
	if err != nil {
		return "", nil, err
	}

	// 3. The signature is that key's, over the text exactly as it was received.
	digest := sha256.Sum256([]byte(segments[0] + "." + segments[1]))
	if len(signature) != 64 || !ecdsa.Verify(key, digest[:], new(big.Int).SetBytes(signature[:32]), new(big.Int).SetBytes(signature[32:])) {
		return "", nil, errors.New("signature_invalid")
	}
	return code, signedBytes, nil
}

func keyVerdict(key map[string]any, kid string, header, payload map[string]any) (string, error) {
	stated, hasStatus := key["psn:status"]
	if !hasStatus {
		if _, hasWindow := key["psn:validityWindow"]; !hasWindow && testKid.MatchString(kid) {
			return "key_test_unmanaged", nil
		}
		return "", errors.New("key_status_missing")
	}
	status, _ := stated.(string)
	accepted, known := map[string]string{
		"active": "key_active", "retired": "key_retired", "compromised": "key_compromised_before", "pending": "",
	}[status]
	if !known {
		return "", errors.New("key_status_unknown")
	}
	window, ok := key["psn:validityWindow"].(map[string]any)
	if !ok {
		return "", errors.New("key_window_missing")
	}
	notBefore, startOk := parseInstant(window["notBefore"])
	notAfter, endOk := parseInstant(window["notAfter"])
	openEnded := window["notAfter"] == nil
	if !startOk || (!openEnded && (!endOk || !notAfter.After(notBefore))) {
		return "", errors.New("key_window_malformed")
	}
	if openEnded && status == "retired" {
		return "", errors.New("retired_key_open_window")
	}
	if openEnded && status == "compromised" {
		return "", errors.New("compromise_instant_missing")
	}

	signed, err := signingInstant(header, payload)
	if err != nil {
		return "", err
	}
	switch {
	case signed.Before(notBefore):
		return "", errors.New("signed_before_window")
	case status == "pending":
		return "", errors.New("key_pending")
	case !openEnded && !signed.Before(notAfter) && status == "compromised":
		return "", errors.New("signed_after_compromise")
	case !openEnded && !signed.Before(notAfter):
		return "", errors.New("signed_after_window")
	}
	return accepted, nil
}

func signingInstant(header, payload map[string]any) (time.Time, error) {
	claim := signedAtWithoutTyp
	if stated, present := header["typ"]; present {
		typ, _ := stated.(string)
		if claim = signedAt[typ]; claim == "" {
			return time.Time{}, errors.New("typ_unknown")
		}
	}
	if claim == "iat" { // seconds since 1970, up to the year 9999
		seconds, ok := payload[claim].(float64)
		if !ok || seconds < 0 || seconds >= 253402300800 {
			return time.Time{}, errors.New("signed_at_missing")
		}
		whole := int64(seconds)
		return time.Unix(whole, int64((seconds-float64(whole))*1e9)), nil
	}
	signed, ok := parseInstant(payload[claim])
	if !ok {
		return time.Time{}, errors.New("signed_at_missing")
	}
	return signed, nil
}

// parseInstant reads an RFC 3339 instant with its offset. A time without an offset is no instant.
func parseInstant(value any) (time.Time, bool) {
	text, ok := value.(string)
	if !ok || !instant.MatchString(text) {
		return time.Time{}, false
	}
	parsed, err := time.Parse(time.RFC3339Nano, text)
	return parsed, err == nil
}

func publicKey(key map[string]any) (*ecdsa.PublicKey, error) {
	if key["kty"] != "EC" || key["crv"] != "P-256" || key["alg"] != "ES256" || key["use"] != "sig" {
		return nil, errors.New("not an ES256 P-256 signing key")
	}
	xText, _ := key["x"].(string)
	yText, _ := key["y"].(string)
	x, xOk := decode(xText)
	y, yOk := decode(yText)
	if !xOk || !yOk || len(x) != 32 || len(y) != 32 {
		return nil, errors.New("coordinates are not 32 bytes each")
	}
	// crypto/ecdh refuses a point that is not on the curve; crypto/ecdsa would take the numbers as they are.
	if _, err := ecdh.P256().NewPublicKey(append(append([]byte{4}, x...), y...)); err != nil {
		return nil, err
	}
	return &ecdsa.PublicKey{Curve: elliptic.P256(), X: new(big.Int).SetBytes(x), Y: new(big.Int).SetBytes(y)}, nil
}

// decode reads strict base64url. Go's decoder skips line breaks and ignores spare bits, so another
// spelling of the same bytes is refused by writing them back.
func decode(segment string) ([]byte, bool) {
	data, err := base64.RawURLEncoding.DecodeString(segment)
	return data, err == nil && base64.RawURLEncoding.EncodeToString(data) == segment
}

func object(segment string) (map[string]any, []byte, bool) {
	data, ok := decode(segment)
	if !ok || !utf8.Valid(data) {
		return nil, nil, false
	}
	var value map[string]any
	if err := json.Unmarshal(data, &value); err != nil || value == nil {
		return nil, nil, false
	}
	return value, data, true
}
