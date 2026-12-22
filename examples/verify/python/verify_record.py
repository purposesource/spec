#!/usr/bin/env python3
"""Verify signed Purpose Source licence records offline.

    python3 verify_record.py jwks.json licence-record.jws [more.jws ...]

Needs Python 3.11 or later and the `cryptography` package. It reads the files it is given and
nothing else: no network, no clock. `verify` is the function to copy or import.

The steps and their codes are the published ones: `x-psn.keyVerdict` in schemas/jwks.v1.json.
"""
import base64
import json
import re
import sys
from dataclasses import dataclass
from datetime import datetime, timedelta, timezone

try:
    from cryptography.exceptions import InvalidSignature
    from cryptography.hazmat.primitives import hashes
    from cryptography.hazmat.primitives.asymmetric import ec
    from cryptography.hazmat.primitives.asymmetric.utils import encode_dss_signature
except ImportError as error:
    if __name__ != "__main__":
        raise
    print(f"cannot check anything: the cryptography package is needed ({error})", file=sys.stderr)
    sys.exit(2)  # not 1, which says that a record was refused

COMPACT = re.compile(r"[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+")
INSTANT = re.compile(r"[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(\.[0-9]{1,9})?(Z|[+-][0-9]{2}:[0-9]{2})")
TEST_KID = re.compile(r"psn-(dev|sandbox)-")
EPOCH = datetime(1970, 1, 1, tzinfo=timezone.utc)
MAX_DEPTH = 64  # lists and objects inside each other; .NET's own reader stops at the same depth

# The claim that says when a token was signed, by its header's `typ`. A licence record has no `typ`.
SIGNED_AT_WITHOUT_TYP = "generatedAt"
SIGNED_AT = {
    "application/psn-cert+jws": "iat",
    "application/psn-ct-checkpoint+jws": "asOf",
    "psn-vesting+jws": "generatedAt",
}


@dataclass(frozen=True)
class Verdict:
    verified: bool
    code: str
    payload: dict | None = None  # None on every refusal: nobody reads a record that did not verify
    payload_bytes: bytes = b""  # the same, as the exact bytes that were signed


class Refused(Exception):
    def __init__(self, code: str):
        super().__init__(code)
        self.code = code


def verify(token: str, key_set: dict) -> Verdict:
    """The verdict on one signed record, as it was downloaded, against a published key set."""
    try:
        return _verify(token, key_set)
    except Refused as refused:
        return Verdict(False, refused.code)


def _verify(token: str, key_set: dict) -> Verdict:
    token = token.strip(" \t\r\n")  # a published record ends with a line break
    if not COMPACT.fullmatch(token):
        raise Refused("token_malformed")
    head, body, tail = token.split(".")
    header, payload, signature = _object(head), _object(body), _decode(tail)
    if "crit" in header:  # RFC 7515 section 4.1.11: an extension this code does not know
        raise Refused("token_malformed")

    # 1. The header names exactly one published key, and that key is an ES256 key.
    kid = header.get("kid")
    if not isinstance(kid, str) or not kid:
        raise Refused("kid_missing")
    keys = key_set.get("keys")
    entries = [k for k in keys if isinstance(k, dict) and k.get("kid") == kid] if isinstance(keys, list) else []
    if not entries:
        raise Refused("kid_unknown")
    if len(entries) > 1:
        raise Refused("kid_ambiguous")
    if header.get("alg") != "ES256":  # never let the token choose the algorithm
        raise Refused("alg_unsupported")
    public_key = _public_key(entries[0])

    # 2. The key could sign at the instant the token states.
    code = _key_verdict(entries[0], kid, header, payload)

    # 3. The signature is that key's, over the text exactly as it was received.
    if len(signature) != 64:
        raise Refused("signature_invalid")
    r, s = int.from_bytes(signature[:32], "big"), int.from_bytes(signature[32:], "big")
    try:
        public_key.verify(encode_dss_signature(r, s), f"{head}.{body}".encode("ascii"), ec.ECDSA(hashes.SHA256()))
    except InvalidSignature:
        raise Refused("signature_invalid") from None
    return Verdict(True, code, payload, _decode(body))


def _key_verdict(key: dict, kid: str, header: dict, payload: dict) -> str:
    if "psn:status" not in key:
        if "psn:validityWindow" not in key and TEST_KID.match(kid):
            return "key_test_unmanaged"
        raise Refused("key_status_missing")
    status = key["psn:status"]
    if status not in ("active", "retired", "compromised", "pending"):
        raise Refused("key_status_unknown")
    window = key.get("psn:validityWindow")
    if not isinstance(window, dict):
        raise Refused("key_window_missing")
    open_ended = window.get("notAfter") is None
    not_before, not_after = _instant(window.get("notBefore")), _instant(window.get("notAfter"))
    if not_before is None or (not open_ended and (not_after is None or not_after <= not_before)):
        raise Refused("key_window_malformed")
    if open_ended and status == "retired":
        raise Refused("retired_key_open_window")
    if open_ended and status == "compromised":
        raise Refused("compromise_instant_missing")

    signed_at = _signed_at(header, payload)
    if signed_at < not_before:
        raise Refused("signed_before_window")
    if status == "pending":
        raise Refused("key_pending")
    if not open_ended and signed_at >= not_after:
        raise Refused("signed_after_compromise" if status == "compromised" else "signed_after_window")
    return {"active": "key_active", "retired": "key_retired", "compromised": "key_compromised_before"}[status]


def _signed_at(header: dict, payload: dict) -> datetime:
    claim = SIGNED_AT_WITHOUT_TYP
    if "typ" in header:
        claim = SIGNED_AT.get(header["typ"]) if isinstance(header["typ"], str) else None
    if claim is None:
        raise Refused("typ_unknown")
    value = payload.get(claim)
    if claim == "iat":  # seconds since 1970, up to the year 9999
        in_range = type(value) in (int, float) and 0 <= value < 253402300800
        signed_at = EPOCH + timedelta(seconds=value) if in_range else None
    else:
        signed_at = _instant(value)
    if signed_at is None:
        raise Refused("signed_at_missing")
    return signed_at


def _instant(value: object) -> datetime | None:
    """An RFC 3339 instant with its offset, or None. A time without an offset is no instant."""
    if not isinstance(value, str) or not INSTANT.fullmatch(value):
        return None
    try:
        return datetime.fromisoformat(value).astimezone(timezone.utc)
    except (ValueError, OverflowError):
        return None


def _public_key(key: dict) -> ec.EllipticCurvePublicKey:
    if (key.get("kty"), key.get("crv"), key.get("alg"), key.get("use")) != ("EC", "P-256", "ES256", "sig"):
        raise Refused("key_unusable")
    try:
        x, y = _decode(key["x"]), _decode(key["y"])
        if len(x) != 32 or len(y) != 32:
            raise ValueError
        # Refuses a point that is not on the curve.
        return ec.EllipticCurvePublicNumbers(
            int.from_bytes(x, "big"), int.from_bytes(y, "big"), ec.SECP256R1()
        ).public_key()
    except (KeyError, TypeError, ValueError, Refused):
        raise Refused("key_unusable") from None


def _decode(segment: str) -> bytes:
    """Strict base64url: Python's decoder skips characters it does not know and ignores spare
    bits, so another spelling of the same bytes is refused by writing them back."""
    try:
        data = base64.urlsafe_b64decode(segment + "=" * (-len(segment) % 4))
    except ValueError:
        raise Refused("token_malformed") from None
    if base64.urlsafe_b64encode(data).rstrip(b"=").decode("ascii") != segment:
        raise Refused("token_malformed")
    return data


def _too_deep(value: object) -> bool:
    """Whether lists or objects stand inside each other more than MAX_DEPTH times. Some Python versions read any depth."""
    level = [value]
    for _ in range(MAX_DEPTH):
        level = [
            child
            for item in level
            if isinstance(item, (dict, list))
            for child in (item.values() if isinstance(item, dict) else item)
        ]
    return any(isinstance(item, (dict, list)) for item in level)


def _object(segment: str) -> dict:
    try:
        value = json.loads(_decode(segment).decode("utf-8"))
    except (ValueError, RecursionError):
        raise Refused("token_malformed") from None
    if not isinstance(value, dict) or _too_deep(value):
        raise Refused("token_malformed")
    return value


def main(arguments: list[str]) -> int:
    if len(arguments) < 2:
        print("usage: verify_record.py jwks.json licence-record.jws [more.jws ...]", file=sys.stderr)
        return 2
    try:
        with open(arguments[0], "rb") as file:
            key_set = json.load(file)
        if not isinstance(key_set, dict):
            raise ValueError("the key set is not a JSON object")
        tokens = []
        for path in arguments[1:]:
            with open(path, "rb") as file:
                tokens.append(file.read().decode("latin-1"))
    except (OSError, ValueError, RecursionError) as error:
        print(f"cannot read: {error}", file=sys.stderr)
        return 2

    refused = 0
    for path, token in zip(arguments[1:], tokens):
        verdict = verify(token, key_set)
        line = f"{'verified' if verdict.verified else 'REFUSED'}\t{verdict.code}\t{path}"
        sys.stdout.buffer.write(line.encode("utf-8") + (b"\t" + verdict.payload_bytes if verdict.verified else b"") + b"\n")
        if verdict.code == "key_compromised_before":
            print(f"warning: {path}: its signing key is published as compromised, and whoever holds such a key can", file=sys.stderr)
            print("backdate a record: check the transparency log and the key's incident lists", file=sys.stderr)
        refused += not verdict.verified
    return 1 if refused else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
