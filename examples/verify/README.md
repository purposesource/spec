# Verify a licence record offline

Purpose Source publishes a signed record for every organisation that holds a licence. Our guides and the API call it the signed entitlement record; here it is the licence record. These examples check such a record on your own computer, in Python, Go or .NET. They read the files you give them and nothing else: no network, no account, no clock.

## Try it

`sample/` holds a record and the key set it verifies under. Run one of these in this folder:

```sh
python3 python/verify_record.py sample/jwks.json sample/licence-record.jws
(cd go && go run . ../sample/jwks.json ../sample/licence-record.jws)
dotnet run --project dotnet -- sample/jwks.json sample/licence-record.jws
```

| Language | Needs | Copy this file |
|---|---|---|
| Python | Python 3.11 and the [`cryptography`](https://pypi.org/project/cryptography/) package | `python/verify_record.py` |
| Go | Go 1.21, standard library only | `go/record.go` |
| .NET | .NET 10, no package | `dotnet/SignedRecord.cs` |

The answer is one line per record, its parts separated by tabs:

```text
verified	key_active	sample/licence-record.jws	{"coId":"co_01jh0y4e1np5s9zb7t2x6v8a0d", …
```

A record that does not verify gives `REFUSED`, the reason and the file name, and none of its content. The exit code is 0 when every record verified, 1 when one was refused, and 2 when a file could not be read or Python lacks the `cryptography` package, which says nothing about any record. `go run` turns that 2 into a 1, so where a script reads the code, run the program that `go build` makes.

The sample is signed with a test key whose private half is public. Anybody can sign with it, so use `sample/jwks.json` for the sample only.

## Check a real record

```sh
curl -sSf https://api.purposesource.org/jwks.json -o jwks.json
curl -sSf https://api.purposesource.org/v1/entitlements/co_….jws -o licence-record.jws
```

Everything rests on the key set, so compare its keys with the signed copy in [purposesource/keys](https://github.com/purposesource/keys) before you use it. Fetch it again whenever you fetch a record: an old copy still calls a key active that has been retired or compromised since, and a record forged with that key would verify. A record refused with `kid_unknown` or `key_pending` needs a fresh copy too, because a new key may have come into use.

## What the answer means

The examples follow the rule published in [`schemas/jwks.v1.json`](../../schemas/jwks.v1.json) (`x-psn.keyVerdict`), step by step and with its codes: the record names one published ES256 key, that key was in use at the time the record states, and the signature is that key's. They add two codes of their own, `token_malformed` and `signature_invalid`.

`key_compromised_before` is accepted with a warning. Somebody else may have held that key and can have backdated the record, so check the transparency log before you rely on it.

**Verified means genuine. It does not mean covered today.** Your tool still has to read the record:

- `coId` is the organisation you asked about.
- `generatedAt` is recent. A new record is published at every purchase, renewal, lapse, suspension or refund, and an old copy stays genuine, so fetch the record again before you rely on it.
- `entitlements` covers the project at the date you need. [`coverage/cov-v1.ts`](../../coverage/cov-v1.ts) is the published function that decides this, and [`schemas/entitlement-record.v1.json`](../../schemas/entitlement-record.v1.json) describes every field.

The same code verifies the other signed documents: a certificate, a transparency-log checkpoint and a vesting snapshot. Give it the signed token alone: a certificate's public record and the checkpoint are published as JSON files, and the token is their `jws` member. For a certificate the signature is only the first of three checks; [the verification guide](https://purposesource.org/docs/verify) has the other two.

## How these are tested

`npm run check:verify-examples` runs all three over the certificates of [`coverage/waiver-certificate-vectors.json`](../../coverage/waiver-certificate-vectors.json), over this sample with characters changed, and over a token for every code of the rule. All three must give the same published answer.
