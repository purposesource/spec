# Purpose Source specification

The public contracts of Purpose Source in machine-readable form: a JSON Schema for each document it publishes, an OpenAPI description of its public read API, and the coverage function as tested source code. Anyone can read and check what Purpose Source publishes, with no account and no API key.

## What is in here

- `schemas/`: one JSON Schema (draft 2020-12) for each published document. Each file validates on its own.
- `openapi/edge-public.v1.yaml`: the public read API at `https://api.purposesource.org`.
- `coverage/`: `cov-v1`, the function that answers whether an organization is covered for a repository, with its test vectors. No dependencies, no clock, no I/O.
- `examples/`: a valid example for each schema, and the test vectors other implementations run.
- [`examples/verify/`](examples/verify/README.md): code that verifies a company's licence record (the signed entitlement record) offline, in Python, Go and .NET.
- `kits/`: the wording a certificate holder may publish.

The terms of the Purpose Source License are only in [its text](https://purposesource.org/license). Nothing here grants or interprets them.

## Run the checks

You need Node.js 22.18 or later.

```sh
npm ci
npm test
```

This compiles every schema, validates every example and kit, runs the coverage vectors and lints the API description. It also runs the Python, Go and .NET examples; a language you have not installed is skipped, and the output says so. The full list of contracts and how they fit together is in [`REFERENCE.md`](REFERENCE.md).

## Versioning

From the public launch on, a published version is never edited. A breaking change gets a new file under the next version number, beside the old one, and the old one stays served. Every change is recorded in [`CHANGELOG.md`](CHANGELOG.md).

## Related

[purposesource.org](https://purposesource.org) · [The licence](https://purposesource.org/license) · [The registry](https://purposesource.org/registry) · [Keys and the transparency log](https://purposesource.org/trust/keys) · [Public API reference](https://purposesource.org/docs/api)

## Licence

Apache License 2.0. See [`LICENSE`](LICENSE) and [`NOTICE`](NOTICE). Contributors keep their copyright.

---

Kept by the [Purpose Source Association](https://purposesource.org/about), Switzerland. If something here is wrong or unclear, please open an issue. For a security hole, write to security@purposesource.org instead.
