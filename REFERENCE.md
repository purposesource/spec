# Purpose Source specification: reference

This is the answer to the first question a serious reviewer asks: **"is any of this
parseable?"**

Every public fact the network publishes has a JSON Schema here. Every public read
endpoint has an OpenAPI description here. The function that decides whether an
organisation is covered for a repository is published here as working, tested source —
not described, published — so the model can be audited instead of taken on trust.

There is no API key, no account, and no rate plan to negotiate. An OSPO, an SCA vendor or
a procurement reviewer can consume all of it the way they consume a static file.

## What is in here

| Directory | Contents |
|---|---|
| `schemas/` | 48 JSON Schemas (draft 2020-12): one per published artifact class, `contributor-page-settings.v1` for a person's private page settings, `consent-campaign.v1` for a repository's consent campaign as its administrators read it, `consent-request.v1` for a consent campaign as one of its contributors reads it, `vesting-snapshot.v1` for the signed record of an ended term that an organisation keeps, `org-webhook-event.v1` for the body of a signed delivery to an organisation, `purpose-licenses.v1` for one line of an organisation's own compliance export, and `purpose-licenses-cyclonedx.v1` for the same export's lines as a CycloneDX file, all seven never published. Each is self-contained: one download validates on its own — which is why a shared enum is copied into each schema that needs it and `check:menu` asserts the copies are identical. |
| `openapi/` | `edge-public.v1.yaml` — every public read route the edge serves, with realistic examples per response and a phase marker per operation. A contributor page's HTML and the signed-in application's own API share the edge's host and are not routes of it. |
| `coverage/` | `cov-v1.ts`, the published coverage function, with its vectors (`vectors.json`) and its test suite. Zero dependencies. |
| `examples/` | One valid instance per schema. These are the fixtures the other repositories build against — and in four cases, `category-menu.v1.example.json`, `claim-kit.v1.example.json`, `link-platforms.v1.example.json` and `contributor-page-about.v1.example.json` (our versioned words for the contributor page's about block), the example IS the published document, byte for byte. Beside them, ten golden files the implementations run: `ct-proof.v1.golden.json` (the transparency log's Merkle tree: RFC 6962's reference tree and §2.1.3's worked example, and the log's own leaf rule over the segment example's entries), `ct-proof.v1.walk.golden.json` (the month-end files and the reader's walk to the newest checkpoint over a modelled log, late signings and quiet months among its cases), `link-rules.v1.golden.json` (the contributor page's link cases, hostile ones included), `contributor-page-contrast.v1.golden.json` (the page's theme table: the colour presets, print rows, status chips and covers with their WCAG figures, read as data by both implementations), `contributor-page-accent.v1.golden.json` (the accent guard's vectors), `contributor-page-ground.v1.golden.json` (the ground guard's vectors, every preset's palette and the builder's document themes), `contributor-page-preview.v1.golden.json` (worked preview-hash vectors), `contributor-page-alias.v1.golden.json` (worked login-address MACs under a published test key) `contributor-page-build.v1.golden.json` (the builder's vectors for keeping a hidden login off the repository list, for the about block it writes, for the cards' choices it resolves, for the listings' choices it writes where they differ from their defaults, for the support buttons' place, which it writes only where they stand with the name, for the certificates it lists, only valid ones and of nested periods only the containing one, for the one display every link of a page shows, for when a new certificate starts On my page by the page's own setting, and for the charitable causes: how a document stored before them is read, and the section the builder writes) and `contributor-page-about.v1.golden.json` (the about block's proof sentence, invite and whole blocks, composed from a page's sections). |
| `examples/verify/` | Three programs that verify a company's licence record (the signed entitlement record, `entitlement-record.v1`) offline, in Python, Go and .NET, with a sample record to try them on. They follow the published verdict (`x-psn.keyVerdict` in `schemas/jwks.v1.json`) code for code, and `check:verify-examples` holds all three to it. |
| `kits/` | The claim-language kits — `kit-{version}.json`, the wording a certificate holder may publish and the framing that is excluded (FS08-070). Versioned documents, not pages: a certificate pins the kit that was in force when it was issued. Each is published at `/kits/v{n}` and validated by `check:kits`. |
| `scripts/` | The CI gates. Each one refuses to pass on an empty input set. |
| `spec.config.json` | The organisation and domain names, in one place. Every `$id`, server URL and printed host derives from it, and the gates name any file that disagrees. |

## Run it

```sh
npm ci
npm test
```

That runs, in order: schemas compile and are addressed correctly; every example validates
against its schema; every claim-language kit validates, is addressed at the permalink its
own name implies and carries no figure; the category menu is a single list whose every copy
is identical; the Recipient List examples keep the List's order, their dates and notices, and
agree with their index and with the cost-support example, and the two List contracts refuse what
they must; every example allocation key hashes to the approved text it carries, is the key its
weights give over the List version it names, and the key index agrees with it; every published
designation makes 100 and derives its slug list, every contributors' summary keeps the floor of
5 and the published rounding, every monthly summary's totals make 100 per designation, and the
two designation contracts refuse what would name a person or breach the floor; the compliance
export's examples keep the file's form, one line per Entitlement and the Licences page's order, and
its contract refuses what a line must never hold; the SBOM-compatible listing's examples are
those lines, one CycloneDX component each, and its profile refuses what the file must never hold;
the Python, Go and .NET examples give the published verdict on every signed token they are shown;
the contributor
page's link table keeps its rules and gives every golden link answer; the page contracts meet the
theme table's contrast figures, recompute the accent guard's cases and their preview hashes, carry no points, money or GitHub id, and refuse
what the design rules out; the coverage
vectors use valid artifacts and still cover all eight answers; the coverage module is
dependency-free and clock-free (and its SHA-256 is printed); the copy law holds; the published
module typechecks under `erasableSyntaxOnly`; the coverage vector suite passes; the OpenAPI lints;
and every example inside the API description validates too.

Individual gates:

```sh
npm run check:schemas           # compile, $id, self-containment, provenance, changelog section,
                                #   one published state for a registered repository (D82)
npm run check:examples          # one example per schema, each valid; and planted documents for what the
                                #   two-currency members refuse (cost-support 1.7.0, ledger-export
                                #   1.10.0), the counter's state rules under their new names (stats 1.4.0) and
                                #   a held share's re-entry (ledger-row 1.9.0)
npm run check:kits              # every claim-language kit: valid, correctly addressed, no figure
npm run check:menu              # the category menu is one list; every copy of it is identical
npm run check:recipient-lists   # the List examples: order, dates, notices, index agreement, refusals
npm run check:allocation-keys   # example keys hash to their approved text and derive from their
                                #   weights over the List; the key index agrees
npm run check:designations      # designations make 100 and derive their slug list; the contributors'
                                #   summary keeps the floor of 5 and the rounding; monthly totals; refusals
npm run check:fees-account-statement  # the fees account's statement: lines booked in its month, its rules,
                                #   and the refusals of what must never be published
npm run check:cost-support      # a cost-support document's identities (1) to (3), (5), (6) and (10) in every example,
                                #   a pool below 0 carried to the month after, a year that goes over its cap for a
                                #   mandatory payment, money that comes back (both 1.11.0), and the refusals of what went
                                #   wrong in each
npm run check:transfers         # the month's transfers record: its link to the frozen cost-support
                                #   document's bytes, identity (4), the export's disburse rows, a
                                #   transfer's charges, the regeneration rule, and the refusals; and
                                #   what a cost-support document's own transfer rows may state (1.6.0)
npm run check:purpose-licenses  # the compliance export: the header is the schema's columns; the file's
                                #   form, one line per Entitlement, the page's order; refusals
npm run check:purpose-licenses-cyclonedx  # the SBOM-compatible listing: the CSV's columns, one
                                #   component per CSV line in its order, the file's form; refusals
npm run check:consultations     # the advisory votes' two contracts: the relations their descriptions
                                #   promise, the floor of 5, and the refusals
npm run check:jwks              # the key set's one contract in two places (schema, API description), its
                                #   verdict whole, and what the key set and incident list refuse
npm run check:verify-examples   # the licence record examples in Python, Go and .NET: the frozen certificates, the
                                #   sample record with characters changed, every code of the key verdict; a
                                #   language not installed is skipped and said so, and fails where CI is set
npm run check:links             # the contributor page's link table keeps its rules; every golden
                                #   link case gets its recorded answer from the table's steps
npm run check:contributor-page  # theme table and accent guard, preview-hash and alias-MAC vectors, the builder's
                                #   hidden-login vectors, no points/money/GitHub id, the settings
                                #   defaults, the refusals the design rules, one display for all of a
                                #   page's links, when a new certificate is added by the page's setting, and
                                #   the charitable causes section and how settings without it are read
npm run check:vectors           # vector inputs are valid artifacts; all eight answers covered
npm run check:ct-proof          # the log's Merkle tree: RFC 6962's reference vectors and §2.1.3's example, the
                                #   leaf rule over the segment example, the proof examples verify, and refusals;
                                #   the month files replayed over a modelled log, and the reader's walk
npm run check:module            # coverage module: no imports, no clock, no I/O; prints its digest
npm run check:copy              # claim rules and leak guards over published copy
npm run check:no-records        # the private recording store never appears in this repository
npm run check:no-successor      # no new later version of anything public before the launch (D136):
                                #   no /vN address, {name}.vN contract, kit-N, att-N, cov-vN; allowlist
                                #   and switch in scripts/no-successor-allowlist.json
npm run check:types             # tsc --noEmit with erasableSyntaxOnly
npm run test:coverage           # the coverage vector suite
npm run lint:openapi            # Redocly, recommended ruleset
npm run check:openapi-examples  # every example in the API description, conformantly validated
```

Three Redocly rules are switched off in `redocly.yaml`, each with its reasoning written
down — and two of them are **replaced, not waived**: `check:openapi-examples`
re-implements the example check with a conformant JSON Schema 2020-12 validator, because
Redocly's own validator mis-scopes `unevaluatedProperties` inside `if`/`then` branches and
fails every conditionally-constrained artifact we publish. The reproduction is in the
script header.

Node 22.18+ or 24+. The coverage module runs under Node's own TypeScript type stripping —
there is no build step and no bundler, because a published reference implementation that
needs a toolchain is not really published.

## The contract index

| Schema | Artifact | Live from |
|---|---|---|
| `category-menu.v1.json` | `examples/category-menu.v1.example.json` — the seven published categories, vendored by the curated registry repository | first public version |
| `purpose-yml.v1.json` | `PURPOSE.yml` at a repository root — **optional** | first public version |
| `registry-v0-record.v1.json` | `registry/{owner}--{name}.yml` in the curated registry repository | first public version only |
| `registry-index.v1.json` | `/registry/index/{shard}.json` and `/registry/export.json` | first public version |
| `registry-index-meta.v1.json` | `/registry/index/meta.json` | first public version |
| `repo-record.v1.json` | `/registry/repo/{node_id}.json` | first public version |
| `designations-summary.v1.json` | `/designations/{YYYY-MM}.json` — the designations in force for one month, in summary over all repositories: the projects' totals, and the contributors' from 5 designators, each with its count of designations (ops decisions D117 §6 and D121) | P-M3 producer |
| `waiver.v1.json` | `/waivers/{node_id}.json`, `/waivers/all.json` — each waiver from the instant it is recorded (its `grantedAt` is its log `record` entry's `ts`, whole seconds), and the waivers being recorded in `recording[]`, which cover nobody (ops decision D68 item 8); since 1.4.0 each beneficiary named or masked, masked by default, a masked one with no name and no domain (ops decision D66 item 3); since 1.5.0 a steward's append-only `under-review` annotation, which coverage ignores (FS-12 §9.8 step 3) | first public version (honest empty state) |
| `entitlement-record.v1.json` | decoded payload of `/entitlements/{co_ulid}.jws` | first public version |
| `covered-organisations.v1.json` | `/entitlements/covered-organisations.json` — one line per organisation holding an Entitlement term, named only where it asked to be (ops decision D44) | first public version |
| `purpose-licenses.v1.json` | never published: one line of `purpose-licenses.csv`, the compliance export an organisation downloads from its own dashboard (`GET /v1/orgs/{co_id}/exports/purpose-licenses.csv`) — one line per Entitlement its Licences page lists (FS-04 FS04-067); the example is a CSV file | P-M4 (never published) |
| `purpose-licenses-cyclonedx.v1.json` | never published: the SBOM-compatible listing an organisation downloads from its own dashboard (`GET /v1/orgs/{co_id}/exports/sbom`) — the lines of `purpose-licenses.csv` as a CycloneDX 1.6 JSON file, one component per line (FS-04 FS04-067); the example is the CSV example's lines | P-M4 (never published) |
| `certificate.v1.json` | the certificate JWS payload profile | first public version |
| `certificate-record.v1.json` | `/certs/{cert_id}.json`, which the edge serves at `/v1/verify/{certId}` | first public version |
| `certificate-policy.v1.json` | `/certs/policy/latest.json` | first public version |
| `claim-kit.v1.json` | `kits/kit-{version}.json` here, published at `/kits/{version}.json` — the example is the published document; the shape of ops decision D44 since 1.1.0 (lines, templates, badge, pledge); since 1.2.0 an optional contributor variant with the words a contributor certificate prints, and since 1.3.0 in two word sets, the contributor words and the volunteer words that a certificate's `volunteer` member chooses (ops decision D181), each with a share sentence: kit-1 carries it since 2026-10-23 | first public version |
| `ct-segment.v1.json` | `/ct/{n}.json`, `/ct/latest.json` — since 1.4.0 the entry kind `record`, at most one per `issue` entry, whose `ts` is the instant a waiver starts to cover; since 1.5.0 the compromise annotation, a `status` entry naming the compromised key in `compromisedKid` | first public version |
| `ct-checkpoint.v1.json` | payload published at `/ct/checkpoint-latest.json` — since 1.1.0 also `treeSize` and `rootHash`, the root of the log's Merkle tree | first public version |
| `ct-proof.v1.json` | `/ct/proof/inclusion/{seq}.json`, `/ct/proof/consistency/{treeSize}.json`, `/ct/proof/month-end/{treeSize}.json`, `/ct/proof/latest/{YYYY-MM}.json` — RFC 6962 inclusion and consistency proofs against the signed checkpoints that carry the tree, each with the checkpoint's token, so a proof verifies offline with the key set; the last two take a size older than the open month to the newest checkpoint in two files; `scripts/lib/merkle.mjs` is the reference, the reader's walk included | with the Merkle tree |
| `jwks.v1.json` | `/jwks.json` and `/sandbox/jwks.json` — the signing key set, each key with its status (active, retired, compromised, or pending: published before its cut-over and accepted for nothing) and validity window, and on a compromised key the paths of the incident lists that name it; the API description's `Jwks` component as one file, with the verdict a verifier gives against it | first public version (the sandbox set with the sandbox tenant) |
| `key-incidents.v1.json` | `/ct/incident-{date}.json` — the list a key's compromise publishes: the keys, their exposure windows and the log entries found forged | P-M3 producer, when a key is compromised |
| `ledger-row.v1.json` | one ledger row | first public version |
| `ledger-export.v1.json` | `/ledger/{YYYY}-{MM}.json` (+ CSV twin) | first public version |
| `ledger-chain.v1.json` | `/ledger/chain.json` | first public version |
| `cost-support.v1.json` | `/ledger/{YYYY}-{MM}.cost-support.json` — one locked month's cost-support table, the bytes its lock froze and its export names by `batch.costSupportSha256`, written once (the path since 1.6.1; served by the edge at `/v1/ledger/{YYYY-MM}.cost-support.json` since `edge-public.v1` 1.25.0) | P-M3 producer, v0 hand-maintained |
| `fees-account-statement.v1.json` | `/fees-account/{YYYY-MM}.json` — the published statement of the fees account for one locked month: every line the bank booked, with its class, and nothing that identifies a payer or a natural person (statutes Art. 12(1), Art. 20(1)) | P-M3 producer |
| `transfers.v1.json` | `/transfers/{YYYY-MM}.json` — what became of one locked month's shares, published after the transfers happen: one row per listed recipient, scheduled, held back with its day and a generic ground, paid before two people had signed it off with its debit's day, or transferred, with the day, the end-to-end identifier, what it paid in the recipient's currency and at which rate, its charges, the mark «Einzelauslösung» and, once it has arrived, the recipient's receipt pinned by its document's SHA-256; it names the month's frozen cost-support document by the SHA-256 of its bytes (ops decision D64 item 1) | P-M3 producer |
| `recipient-list.v1.json` | `/recipient-list/{version}.json` — one released version of the Recipient List (kept by the board, outside the statutes), each entry pending or active, written once | P-M3 producer |
| `recipient-lists.v1.json` | `/recipient-list/index.json` — every released List version, newest first, with its state (released, recorded, late or void), its proven publication and its notice, and every immediate removal with its published ground | P-M3 producer |
| `allocation-key.v1.json` | `/allocation-keys/{YYYY-MM}.json` — the board's allocation key for one month, released by two steward approvals before the month and written once, with the exact text they approved | P-M3 producer |
| `allocation-keys.v1.json` | `/allocation-keys/index.json` — every released key, newest first, with its state (released, recorded, late or void) and its proven publication date | P-M3 producer |
| `sponsorship-schedule.v1.json` | `/sponsors/schedule/{version}.json` — the published sponsorship tiers and terms, versioned, never edited once a sponsor has paid under a version (ops decision D44) | P-M2, `draft` until the board adopts it |
| `sponsorship.v1.json` | `/sponsors.json` — the sponsor register: every settled sponsorship by name, tier, period, amount and use (ops decision D44) | P-M3 producer, v0 hand-maintained |
| `consultation-index.v1.json` | `/consultations/index.json` — every advisory vote the board has opened, newest opening first, each with the header of its newest published version (id, title, audience, period, version, instant, SHA-256) and no figure of any kind (ops decision D143) | P-M3 producer (`jobs.index-build`, from platform migration 0098's `consultation_publications`) |
| `consultation.v1.json` | `/consultations/{consultationId}.json` — one advisory vote's newest published version, byte for byte the document the platform stored at the act that published it, with the small-count rule already applied; advice only, the board decides (ops decision D143) | P-M3 producer (`jobs.index-build`, from platform migration 0098's `consultation_publications`) |
| `badge.v1.json` | `/badge/{node_id}.json` (shields.io endpoint) | first public version |
| `stats.v1.json` | `/stats.json` | first public version |
| `publish-log.v1.json` | `/meta/publish-log.json` | first public version |
| `change-event.v1.json` | one item of `/v1/changes` | later, demand-gated |
| `org-webhook-event.v1.json` | never published: the body of one signed delivery to an address an organisation registered for its webhooks (`X-PSN-Signature-256`), one per notice of a change to what it holds | P-M3, after launch (`jobs.org-webhooks`; never published) |
| `contributor-page-settings.v1.json` | never published: a person's private page settings, held by the api as a draft and frozen as versions; its schema is here because the api, the editor and the builder build against it | P-M3 (never published) |
| `consent-campaign.v1.json` | never published: one repository's relicensing-consent campaign as its administrators read it — its mode and state, the analysis of the repository's history, one consent record per contributor found (the consent engine, ops decision D24); nothing in the engine contacts anyone | lands with the consent engine's slice 1 (PS-2051; never published); 1.1.0 with slice 2b, the tracking issue's link (PS-2969); 1.2.0 with the campaign's end (PS-4904) |
| `consent-request.v1.json` | never published: a relicensing-consent campaign as one contributor it lists reads it — the campaign and its counts, the contributor's own consent record, and on the consent page the sentence they are asked to approve with its SHA-256 (the consent engine, ops decision D24); nothing in the engine contacts anyone | lands with the consent engine's slice 2a (PS-2968; never published); 1.1.0 with the campaign's mode and end (PS-4904) |
| `vesting-snapshot.v1.json` | never published: the decoded payload of an ended term's signed vesting snapshot (FS05-061, JWS `typ: "psn-vesting+jws"`), served to the holder organisation's members at `GET /v1/orgs/{coId}/entitlements/{entId}/vesting-snapshot/token` — its windows up to the term's end, the payment behind each, D50's rule, and `generatedAt`, the second it was signed | P-M3 producer (`jobs.commerce` and `hooks.signer`, PS-1921; never published) |
| `contributor-page.v1.json` | `/p/{pid}.json`, unlisted — the public document of one published contributor page, which the edge renders as HTML at `/p/{pid}`, `/u/{login}` or `/u/{login}/{pid}` (ops decision D116) | P-M3 producer |
| `contributor-page-alias.v1.json` | `/u/k/{addressMac}.json`, unlisted — from a login address to a page, keyed by a keyed hash and never by the login | P-M3 producer |
| `link-platforms.v1.json` | `examples/link-platforms.v1.example.json` — the pinned link table every contributor page link is checked against and rebuilt from; the example is the table, vendored by the platform and the edge | with the contributor page |
| `contributor-page-about.v1.json` | `examples/contributor-page-about.v1.example.json` — our versioned, append-only words that explain Purpose Source in a contributor page's about block (ops decision D163); the example is the texts, vendored by the platform and the edge | with the contributor page |

Each schema carries an `x-psn` block naming its artifact path, its milestone, the spec
clauses it implements, and its changelog section. CI fails if any of that is missing —
a contract cannot ship here without provenance.

The `cost-support.v1` and `recipient-list.v1` rows are the money contracts of 2026-09-07. Both described artifacts the frozen
artifact catalogue did not yet name — that deferral was deliberate — so each said so in its
`x-psn.artifactPath` rather than claiming a URL. The cost-support table still does: at v0 it is
hand-maintained and rendered on the transparency page, a published file whose schema is the
contract whether the producer is a job or a person. *(2026-11-09: no longer. Since `cost-support.v1` 1.6.1
its `x-psn.artifactPath` names `/ledger/{YYYY}-{MM}.cost-support.json`, the frozen document a month's lock
writes, and since `edge-public.v1` 1.25.0 the edge serves it; the v0 file is the page's rendering only.)*

The `fees-account-statement.v1` row (2026-10-21) is the statement the statutes make the proof of
the money rules: every allocation and every transfer is reconcilable against it (Art. 12(1)), by
anyone and without a profession (Art. 20(1)). It lists what the bank booked on the fees account in a
locked month, line by line, with the class each line has in the Association's records, the bank's
own reference and, on the Association's own transfers, their end-to-end identifier: on a transfer's
first attempt the one the published transfer carries, and on a later attempt that one with the
attempt's number after it. It never carries a counterparty's name or account, remittance text,
return details, anything a steward wrote or a single personnel payment, so nothing in it identifies a
payer or a natural person: a personnel cost is published as one line per function, never by name,
and a month holding a personnel payment is withheld rather than published line by line.

The `transfers.v1` row (2026-10-29) is where a month's transfers are published. The month lock reads and
hashes the month's cost-support document before the allocation exists, and never edits it, so that
document carries no transfer; the record states, after the transfers happen, which share went to which
listed recipient, on which day and under which end-to-end identifier, and adds each recipient's receipt as
soon as it arrives. It names the frozen document by the SHA-256 of its exact bytes, the value the month's
ledger export publishes, and its rows sum to that document's `passedOnMinor`: `cost-support.v1`'s identity
(4), checked through the record (ops decision D64 item 1). Since 1.1.0 (2026-11-02) a share the
Association holds back is `held`, with the day and one of four generic grounds, never the cause behind it
(a recipient struck from the List after the close reads `struck (Art. 7 Abs. 6)`, ops decision D177 item
3), and each transfer carries the rest of the line the statutes ask for: what it paid in the currency of
the recipient's account and at which rate, its charges as its debit line booked them, and the mark
«Einzelauslösung» where one board member alone released it. Since 1.2.0 (2026-11-16) a share paid by a
debit made before two people had signed it off is `paid-without-signoffs`, with the day the debit was
booked and its line by the bank's reference and no identifier, as the fees account's statement records
the debit as an incident (`debit-without-signoffs`): it is owed no further transfer, and it is not a
transfer. Since 1.3.0 (2026-11-18) any attempt of the share counts, an abandoned or returned one too, a
month with such a share has a record, and the share is owed again once the debit's return is recorded. Since
1.5.0 (2026-12-22) the rows sum to `passedOnMinor` and the held shares of struck recipients the month's close
passed on beside it, which the ledger export carries as `adjustment` rows keyed `hold:` (`ledger-row.v1` 1.9.0),
and a struck recipient's held share says in a note which later close passed it on.

The `purpose-licenses.v1` row (2026-10-24; FS-04 FS04-067) fixes the columns of the compliance export
an organisation downloads from its own dashboard for its register or its auditors: one line per
Entitlement its Licences page lists, in the page's order, with the columns of the same names and no
amount, invoice, payer, person or coverage answer. The file is never published. Its schema describes
one line, as the record a CSV reader makes of it, and names the header in `x-psn.csvHeader`; the file
is a register extract, and the proof of coverage stays the signed entitlement record.

The `purpose-licenses-cyclonedx.v1` row (2026-11-24; FS-04 FS04-067) is the export's other file, the
SBOM-compatible listing: the same lines, from the same read, as a CycloneDX 1.6 JSON file a software
composition or compliance tool reads, one component per line in the CSV's order. A component carries
the licence expression `LicenseRef-PurposeSource-1.0`, the repository's package URL and address where
the line names it by name, and the line's own thirteen fields as its properties, each held to its
column's rule in `purpose-licenses.v1`; it holds no amount, invoice, payer, person or coverage answer,
and no timestamp. The file is never published.

The `recipient-list.v1` and `recipient-lists.v1` rows (FS-00 §6.2's dated note of 2026-10-01)
publish the Recipient List the way the allocation key is published: each released version is
written once at `/recipient-list/{version}.json`, and its publication is the public notice of what
it announces; the date of that publication is proven afterwards from the publish log and stated in
the index, which also lists every organisation removed at once under statutes Art. 7(6), with its
ground. Both stay `authoritative: false`: the board's published List is the instrument.

The `sponsorship-schedule.v1` and `sponsorship.v1` rows (ops decision D44) follow the same
pattern. Sponsorship is invoiced and paid by bank transfer, never through the checkout, so the
schedule is a versioned document the website serves, `draft` until the board adopts it, and the
register is hand-maintained at v0 from the general-account statement and the invoices. Every
sponsor is named: undisclosed support is prohibited by the statutes.

The `allocation-key.v1` and `allocation-keys.v1` rows (2026-09-28) publish the board's allocation
key before the month it governs (statutes Art. 8(4)). The key document carries the exact
canonical text two stewards approved, as a string, and its SHA-256 — the hash both approvals
recorded — so anyone can recompute that hash from the published text with one SHA-256 and read
the key back out of the same text. It is written once, at the release; the date it was
published is proven afterwards from the publish log and stated in the index, which is also where
a key that came too late, or was voided, keeps its line.

The designation members and the `designations-summary.v1` row (2026-10-08; ops decisions D117 §6
and D121 item 1) publish designations as the statutes say they are published: recorded, and
published in summary (Art. 8(4)), contributors' from the first day (Calculation Rules Nr. 26). A
repository's record carries the project's own designation, set by its administrators, with no
floor, and its contributors' designations only as a count and mean shares, and only from 5
designators; below that they count only in the registry-wide monthly totals, which carry the
contributors' half only when no fewer than 5 people stand behind what the repository summaries
do not already show. Nothing published names a person. Contributors' designations are advisory
and route money only after the fairness review (D27).

The four contributor page rows (2026-10-06; ops decision D116) describe a person's own public page,
which they build in private, preview and publish when ready, and hide whenever they like. The
public document carries no points, ranks, money or GitHub id, and every link on it is rebuilt from
one pinned table (`link-platforms.v1`): a person pastes an address loosely, and the page shows only
an `https` address on a host the table fixes. Only the page document and the alias are published;
the settings are the person's private draft, and their schema is published so the codebases that
handle them agree on it.

## The coverage function

`coverage/cov-v1.ts` answers with exactly one of eight values, plus a `basis` block naming
what produced the answer:

`yes-via-pass` · `yes-via-project` · `yes-via-portfolio` · `yes-via-waiver` ·
`yes-via-donation` · `no` · `lapsed-in-grace` · `no-entitlement-required-under-threshold`

`yes-via-donation` is retired: it is never returned. It answered for a Donation Entitlement,
the credential of the direct donation route, and that route was dropped before it opened (ops
decisions D91 item 3 and D93 item 1, 2026-10-01). No Donation Entitlement is issued, so no
published entitlement record carries the `donation` term the function's donation step looks for.
The value stays in the frozen set of eight (FS-00 §6.3), which `/v1/meta` lists in full, and the
module keeps the step.

`cov-v1` is a pure function over three published inputs and an explicit `now`. No I/O, no clock
read, no dependencies. Two calls with the same arguments return the same result forever,
which is what makes the vector file a real test rather than a snapshot.

On 2026-09-30 the function changed in place in three ways, each an ops decision: a Pass covers
any work under the licence, whether or not it is in the Purpose Source registry, so a Pass
holder asking about a repository with no registry record is answered `yes-via-pass` rather than `repo_not_registered` (D48
item 5, D82 item 10); a registered repository answers the same whether or not its admins
claimed it (D82 item 1); and an answer reports one public state, `registered`, for a record
that says `registered` or the older `verified` (D82's dated note (d)). The `coverage/cov-v1.ts`
section of [`CHANGELOG.md`](CHANGELOG.md) records each change with its date and the digest
the edge served before and after it.

The deployed worker publishes its own module digest at `GET /v1/meta`. Compare it with the
digest `npm run check:module` prints, and you have verified that the code that answered
your query is the code published here. That check is not a favour we do you — it is the
point of publishing at all.

See [`coverage/README.md`](coverage/README.md) for the behaviours worth knowing before
reading the code (why waivers are evaluated early and answered late; why grace is
arithmetic and never a status; why a domain must be verified to match).

## What this repository is NOT

- **Not the licence.** The licence text lives in its own repository and is the only
  authority on legal terms. Nothing here grants, restricts or interprets anything.
- **Not the platform.** No server, no worker, no site. Only contracts and one reference
  function.
- **Not authoritative over adoption.** Adoption is one committed `LICENSE` file in a
  project's own repository. `PURPOSE.yml` is optional overrides; its `license` and
  `licensor` blocks are informational mirrors that decide nothing.
- **Not a description of open source.** <!-- copy-lint-allow: mention --> The
  predecessor movement may be mentioned as what it is — the parent achievement this
  builds on — and is never used as a self-description here or anywhere else. The gate in
  `scripts/check-copy.mjs` makes every deliberate mention a marked, reviewable decision.
- **Not a promise about anything unbuilt.** Several schemas describe artifacts that a
  later milestone produces. Each says so in its `x-psn.phase`, and the API description
  marks each operation. A published schema is a commitment to a shape, not a claim that
  the thing exists yet.
- **Not a live mirror.** These are committed files. When an artifact and a schema
  disagree, that is a bug — please open an issue rather than working around it.

## How the pieces fit

```
project repository                     this repository                     public surface
──────────────────                     ───────────────                     ──────────────
LICENSE (the truth)  ─────────┐
PURPOSE.yml (optional) ───────┤
                              │        registry-v0-record.v1  ◄── validates the curated
curated registry record  ─────┼──────► purpose-yml.v1              registry's pull requests
                              │
                              ├──────► repo-record.v1        ─┐
operator signing script  ─────┼──────► certificate.v1         │
                              ├──────► certificate-record.v1  ├──►  artifacts published as
the certificate policy   ─────┼──────► certificate-policy.v1  │     files, served by the
                              ├──────► ct-segment.v1          │     public read API
                              ├──────► ct-checkpoint.v1       │     (openapi/edge-public.v1)
                              ├──────► ct-proof.v1            │
committed ledger table   ─────┼──────► ledger-row.v1          │
                              ├──────► ledger-export.v1       │
                              ├──────► ledger-chain.v1        │
fees account + invoices  ─────┼──────► cost-support.v1        │
the board's list         ─────┼──────► recipient-list.v1      │
                              ├──────► entitlement-record.v1  │
                              ├──────► waiver.v1              │
                              ├──────► badge.v1               │
                              ├──────► registry-index(+meta)  │
                              └──────► stats.v1              ─┘
                                              │
                                              ▼
                                   coverage/cov-v1.ts  ── the pure function over
                                                          entitlement + repo + waivers
```

`category-menu.v1` sits underneath all of it: the seven public-benefit categories, written
down once here, copied into every schema that accepts a category slug (self-containment
forbids a cross-file `$ref`) and vendored byte-identically by the curated registry
repository. `check:menu` is what makes "once" mechanical rather than aspirational.

## Versioning

Until the public launch, every contract, document and function here changes **in place**
inside its v1, with a pre-release minor bump and a dated entry in [`CHANGELOG.md`](CHANGELOG.md)
saying what moved and why (ops decision D136); the coverage function keeps the name `cov-v1`
the same way. From the launch, a published version is never edited: it stays additive-only, and
a breaking change is a **new file** beside the old one (`{name}.v{n+1}.json` beside
`{name}.v{n}.json`), which keeps being served unchanged for as long as anything published under
it exists; a change in the coverage function's behaviour is the next version alongside
`cov-v1.ts`. Full policy and per-schema history in [`CHANGELOG.md`](CHANGELOG.md).

The scripts check that a schema compiles, that every example validates and that the coverage
vectors still hold; whether a change is additive in *meaning* is a human's read. Since
2026-09-11 [`.github/CODEOWNERS`](.github/CODEOWNERS) names the organisation team
`@purposesource/stewards` on `schemas/`, `openapi/`, `coverage/` and `CHANGELOG.md`, so a
pull request touching a contract asks a steward for that read. That file records its own
limits, measured the same day: the team holds no repository access yet and `main` carries no
required-review rule, so the review is requested and not yet required — two operator acts,
in that order.

## Things a human still has to decide

The changelog's "Open questions" section is the live list, and its "Settled" section keeps
what has been answered. The load-bearing open ones:

1. **Counter zero-state** — an illustrative artifact shows `0` where the build sheet says
   `null`. The schema enforces `null`, on the honesty rule. Confirm or overturn.
2. **The manifest's `display` section** — published here as explicitly cosmetic, but the
   registry chapter's permitted-key list does not yet include it.
3. **Organisation and domain names** — everything derives from `spec.config.json` and is
   subject to final clearance. *(Corrected 2026-09-08 and 2026-12-09: the names themselves
   are no longer pending — the GitHub organisation `purposesource` exists and
   `purposesource.org` is registered, and `spec.config.json` already carries both — and
   neither is the licence identifier: it is `PurposeSource-1.0`, full name Purpose Source
   License 1.0 (ops decision D100), and the `LicenseRef-PurposeSource-1.0` form belongs
   only to a file's machine-read `SPDX-License-Identifier:` line until SPDX lists the
   licence (ops decision D261); `licenseTokenId` here carries the decided identifier.
   What is still undecided is the steward organisation's legal name, which this
   repository never prints — see [`NOTICE`](NOTICE). The single substitution point is
   unchanged, and so is the property that makes it worth having: settling the remaining
   name is one edit plus a test run.)*
4. **Package publication** — the npm package is marked private; whether the contract set
   is also published to a registry is undecided.

Settled since: the **entitlement-record shape**. The payload is ratified as the company
wrapper carrying the frozen entitlement object (FS-00 §6.2 amendment note of 2026-09-07) —
which is what `entitlement-record.v1.json` has published all along, so nothing here changed.

## Licence

Apache-2.0. See [`LICENSE`](LICENSE) and [`NOTICE`](NOTICE).

Contributors keep their copyright — no copyright assignment, ever.
