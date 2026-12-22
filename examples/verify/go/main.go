// Verify signed Purpose Source licence records offline.
//
//	go run . jwks.json licence-record.jws [more.jws ...]
//
// Needs Go 1.21 or later and its standard library. It reads the files it is given and nothing
// else: no network, no clock. Verify, in record.go, is the function to copy.
package main

import (
	"bufio"
	"encoding/json"
	"errors"
	"fmt"
	"os"
)

func main() {
	os.Exit(run(os.Args[1:]))
}

func run(arguments []string) int {
	if len(arguments) < 2 {
		fmt.Fprintln(os.Stderr, "usage: verify-record jwks.json licence-record.jws [more.jws ...]")
		return 2
	}
	keySet, err := readKeySet(arguments[0])
	if err != nil {
		fmt.Fprintln(os.Stderr, "cannot read:", err)
		return 2
	}
	tokens := make([]string, 0, len(arguments)-1)
	for _, path := range arguments[1:] {
		data, err := os.ReadFile(path)
		if err != nil {
			fmt.Fprintln(os.Stderr, "cannot read:", err)
			return 2
		}
		tokens = append(tokens, string(data))
	}

	out := bufio.NewWriter(os.Stdout)
	defer out.Flush()
	status := 0
	for i, path := range arguments[1:] {
		verdict := Verify(tokens[i], keySet)
		if !verdict.Verified {
			status = 1
			fmt.Fprintf(out, "REFUSED\t%s\t%s\n", verdict.Code, path)
			continue
		}
		fmt.Fprintf(out, "verified\t%s\t%s\t%s\n", verdict.Code, path, verdict.Payload)
		if verdict.Code == "key_compromised_before" {
			fmt.Fprintf(os.Stderr, "warning: %s: its signing key is published as compromised, and whoever holds such a key can\n", path)
			fmt.Fprintln(os.Stderr, "backdate a record: check the transparency log and the key's incident lists")
		}
	}
	return status
}

func readKeySet(path string) (map[string]any, error) {
	data, err := os.ReadFile(path)
	if err != nil {
		return nil, err
	}
	var keySet map[string]any
	if err := json.Unmarshal(data, &keySet); err != nil {
		return nil, err
	}
	if keySet == nil {
		return nil, errors.New("the key set is not a JSON object")
	}
	return keySet, nil
}
