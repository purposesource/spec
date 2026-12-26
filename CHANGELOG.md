# Changelog

Every published contract carries its own section below. Each schema's `x-psn.changelog`
field points at its section, and CI fails if a schema exists without one — so a contract
cannot ship without a written history.

## Versioning policy

1. **Additive-only inside a version.** A `v1` schema may gain an optional property or an
   enum value that widens what is accepted. It may never remove a property, tighten a
   type, or change what an existing value means.
2. **From the public launch, a breaking change is a new file.** Until the launch every
   contract, document and function changes in place inside its v1 (rule 5). From the launch,
   a breaking change lands as a new file beside the old one (`{name}.v{n+1}.json` beside
   `{name}.v{n}.json`), and the old file keeps being served, unchanged, for as long as
   anything published under it still exists. The same rule governs the coverage function:
   from the launch, a change in its behaviour is the next version beside `cov-v1`, never an
   edit of it.
3. **`x-psn.specVersion` is the file's own semantic version.** Patch for a wording fix in
   a description; minor for an additive property; a major bump means you should have
   created a new file instead — the gate does not stop you, but review will.
4. **Nothing here is retroactive.** An artifact already published stays valid under the
   schema version it was published against. That is the entire reason the version is in
   the filename.
5. **Until the public launch, every contract changes in place.** Rules 1 and 2 protect
   consumers, and before the launch nobody outside the build depends on what is published (ops
   decisions D132 item 1 and D136 item 1). So until the launch every contract, document and
   function keeps its v1 and may lose a property, tighten a type, or close an open pattern to
   an enum — with a **minor** bump and a section entry that labels the change `pre-release`,
   dates it, and says what moved and why. No second version of anything public is created
   before the launch, and one created earlier folds back into its v1 (D136). From the launch
   the new-file rule binds absolutely, and rule 4 makes that boundary permanent: whatever is
   published from then on stays valid under the version it was published against, so the
   freedom above can never reach back and invalidate it. This clause is written down because
   the history below relies on it — `ledger-row.v1`'s 2026-09-05 rename of a row type,
   `registry-v0-record.v1` 1.1.0, and the folds of 2026-10-12 (the coverage function, and the
   claim kit's shape) — and a rule a repository quietly departs from is worse than a narrower
   rule it keeps. *(Changed 2026-10-12, D136: the boundary was "a file's first published
   artifact"; it is the public launch, and rule 2 binds from then.)*

## 0.1.0 — unreleased

Initial scaffold of the contract set. Twenty-three schemas, the public read API description,
and the published reference implementation of the coverage function with its frozen test
vectors. Two of them are the money contracts of 2026-09-07 — `cost-support.v1.json`
and `recipient-list.v1.json` — which close the planned-but-unbuilt entry below; the
twenty-first is `certificate-policy.v1.json`, the published certificate policy of
2026-09-07; and the twenty-second is `claim-kit.v1.json` (2026-09-08), the contract for the
claim-language kit the checkout delivers at purchase and every corporate certificate embeds;
and the twenty-third is `publish-log.v1.json` (2026-09-12), the publish batch records the
artifact plane has carried since the first build and the plane's own validation gate had to
list as unschematised for want of a contract.

Ops decision D44 (2026-09-15) adds to the set, each addition with its own section below:
`covered-organisations.v1.json`, the one public list of organisations holding an Entitlement
term, named only where they asked to be; and `sponsorship-schedule.v1.json` and
`sponsorship.v1.json`, the published sponsorship schedule and the sponsor register — twenty-six
schemas in all. D44's new shape of the claim-language kit is `claim-kit.v1.json` 1.1.0: it was
first added as a second schema file and folded back on 2026-10-12 (ops decision D136), so each
count here and below is one lower than it was first written.

The allocation key's publication (2026-09-28) adds two more, each with its own section below:
`allocation-key.v1.json`, the key the board released for one month, written once, carrying the
exact text two stewards approved and that text's SHA-256; and `allocation-keys.v1.json`, the index
of every released key with what became of its publication — twenty-eight schemas in all.

The Recipient List's versions and their index (2026-10-01; FS-00 §6.2's dated note of
2026-10-01) add one more, with its own section below: `recipient-lists.v1.json`, the index of
every released List version with what became of its publication, and of every immediate removal
with its published ground — twenty-nine schemas in all.

The contributor page (2026-10-06; ops decision D116 and its dated notes) adds four, each with its
own section below: `contributor-page-settings.v1.json`, the person's private choices, published as
a schema and never as a document; `contributor-page.v1.json`, the public document of a published
page; `contributor-page-alias.v1.json`, the pointer from a login address to a page; and
`link-platforms.v1.json`, the pinned link table, whose example is the table itself —
thirty-three schemas in all.

The designations' publication in summary (2026-10-08; ops decisions D117 §6 and D121 item 1) adds one
more, with its own section below: `designations-summary.v1.json`, the registry-wide monthly totals of
the projects' designations and, from 5 designators, of the contributors' — thirty-four schemas in all.

The fees account's published statement (2026-10-21; statutes Art. 12 para. 1 and Art. 20 para. 1) adds one more,
with its own section below: `fees-account-statement.v1.json`, one locked month's balances and booked lines of the fees
account with their classes and nothing that identifies a payer or a natural person — thirty-six schemas in all, the
thirty-fifth being `contributor-page-about.v1.json` (2026-10-16), whose section is below and which these paragraphs had
not counted.

The signing key set and its incident lists (2026-10-22; FS-08 §11 and its dated note of 2026-09-26, PS-2080) add two
more, each with its own section below: `jwks.v1.json`, the key set `/jwks.json` and `/sandbox/jwks.json` publish, as one
self-contained file equal to the API description's `Jwks` component; and `key-incidents.v1.json`, the list a key's
compromise publishes at `/ct/incident-{date}.json` — thirty-eight schemas in all.

The advisory votes' publication (2026-10-23; ops decision D143, platform migration 0098, PS-1777) adds two more, each with
its own section below: `consultation-index.v1.json`, the list of every vote the board has opened with the header of its
newest published version and no figure of any kind; and `consultation.v1.json`, one vote's newest published version, the
document as the platform stored it with its SHA-256 and the hash of the version it replaced — forty schemas in all.

The vesting snapshot (2026-10-26; FS05-061, PS-1921) adds one more, with its own section below: `vesting-snapshot.v1.json`,
the decoded payload of the signed record of one ended term that an organisation keeps, never published on the plane —
forty-two schemas in all, the forty-first being `consent-campaign.v1.json` (2026-10-24), whose section is below and which
these paragraphs had not counted.

The month's transfers record (2026-10-29; ops decision D64 item 1) adds one more, with its own section below: `transfers.v1.json`,
what became of one locked month's shares, published after the transfers happen and linked to the month's frozen cost-support
document by the SHA-256 of its bytes — forty-three schemas in all.

The compliance export (2026-10-24; FS-04 FS04-067, URS APP-061) adds one more, with its own section below:
`purpose-licenses.v1.json`, one line of `purpose-licenses.csv`, the file an organisation downloads from its own dashboard
with one line per Entitlement its Licences page lists, never published — forty-five schemas in all, the forty-fourth being
`org-webhook-event.v1.json` (2026-11-11), whose section is below and which these paragraphs had not counted.

The consent engine's second slice (2026-11-17; ops decision D24, FS09-064, PS-2968) adds one more, with its own section below:
`consent-request.v1.json`, a relicensing-consent campaign as one of its contributors reads it, with their own record and the
sentence they are asked to approve, never published — forty-six schemas in all.

The SBOM-compatible listing (2026-11-24; FS-04 FS04-067, URS APP-061) adds one more, with its own section below:
`purpose-licenses-cyclonedx.v1.json`, the lines of `purpose-licenses.csv` as a CycloneDX 1.6 JSON file, one component per
line, never published — forty-seven schemas in all.

Code that verifies a signed licence record offline (2026-12-22; URS WEB-096, PS-4910) is new under `examples/verify/`, in
Python, Go and .NET, with one sample record signed by the published test key. It adds no schema and changes none: the three
programs follow `jwks.v1`'s key verdict as it stands, and `check:verify-examples` runs them over the frozen certificates of
`coverage/waiver-certificate-vectors.json`.

### Contracts published beyond the initially-scoped ten

Nine schemas were added because another repository's acceptance test names a schema
published *here* and would otherwise have nothing to validate against:

| Schema | Needed by |
|---|---|
| `certificate-record.v1.json` | the verify page and the verify route (VS-25); the artifact-validation gate (VS-04) |
| `certificate-policy.v1.json` | the published certificate policy the site and the claim-language kit both read (VS-30) |
| `ct-segment.v1.json` | the committed transparency log and its append-only CI guard (VS-27, VS-28) |
| `ct-checkpoint.v1.json` | the monthly signed checkpoint (VS-28) |
| `ledger-export.v1.json` | the published monthly ledger export (VS-04, VS-37) |
| `registry-index.v1.json` + `registry-index-meta.v1.json` | the published registry index and the browse surface (VS-04, VS-17); the badge route's delist guard (VS-24) |
| `registry-v0-record.v1.json` | the curated registry repository's validation CI, which validates "against the JSON Schema published in spec" (VS-03, FS02-061) |
| `category-menu.v1.json` | the one publication of the seven public-benefit categories, vendored by the curated registry repository and read by every allocation surface (VS-03, VS-05; ops decision D33 item 1, 2026-09-07) |

### Open questions a human must settle

A question that gets answered moves to *Settled* below, with its date and the instrument
that settled it; nothing here is deleted, and no number is ever reassigned — a settled
question leaves its number behind as a one-line pointer, so a citation of
"open question 4" still means the question it meant when it was written.

1. **Entitlement-record shape.** *Settled 2026-09-07 — the full entry, with the instrument
   that settled it, is Settled 1 below.* The number is kept rather than freed, so the six
   below keep the numbers they are cited under (the `badge.v1.json` and `stats.v1.json`
   sections cite 3 and 2).
2. **Counter zero-state.** The illustrative artifact in FS-10 §10 shows the numeric
   counter fields as `0` while `state` is `pre-launch`; VS-19 states them as `null`, and
   the honesty rule forbids rendering a zero money figure as either an achievement or an
   embarrassment. `stats.v1.json` enforces `null`. If the FS-10 example is meant
   literally, this schema is what must change, and it must change here first.
3. **Badge artifact and `generatedAt`.** FS-00 §6.2 requires every artifact to carry
   `schemaVersion` and `generatedAt`. The badge body must remain a valid shields.io
   endpoint response, so it carries shields' own `schemaVersion: 1` and deliberately no
   `generatedAt`; freshness travels in `ETag` and `Last-Modified`. Recorded as a decision,
   not an oversight.
4. **`PURPOSE.yml` `display` section.** FS-02 §6 enumerates the permitted manifest keys
   and does not include a display block, while the assignment for this repository names
   display metadata as part of the manifest contract. It is published here as an
   explicitly cosmetic, non-authoritative section. FS-02 should either adopt it or say no.
5. **Ambiguous artifact paths.** Four literal artifact names overlap a templated path
   (`meta.json` vs `{shard}.json`, `all.json` vs `{nodeId}.json`, `latest.json` and
   `checkpoint-latest.json` vs `{segment}.json`). Harmless for a static file store, and
   the linter rule is switched off with that reasoning written down in `redocly.yaml`. If
   these ever become real routes, the ambiguity becomes real too.
6. **Organisation and domain names.** *Settled — the full entries are Settled 3 (the licence
   identifier) and Settled 4 (the names) below.* Every name in this repository still derives
   from `spec.config.json`, and the gates name every file that disagrees with it.
7. **npm publication.** The package is marked private. Whether the contract set is also
   published to a package registry (and under what name) is undecided.

### Settled

Questions that were open above and have since been answered in the record. They stay here
with what settled them, because a contract's history is part of the contract. *(2026-09-08:
the list now also carries a question the record settled that was never numbered above — entry 2,
which the artifact-validation gates raised rather than this file. An entry's number is its
position in THIS list and nothing else; entry 1 happens to also be the open question of that
number and says so, entry 2 has no counterpart, and open question 2 — the counter zero-state —
is still open.)*

1. **Entitlement-record shape** — settled 2026-09-07; open question 1 of the list above,
   whose number stays there as a pointer to this entry. The `/entitlements/{co_ulid}.jws`
   payload is ratified as the company record: `schemaVersion`, `generatedAt`, `coId`,
   `name?`, `domains[]`, `verification`, `entitlements[]`, `thresholdRegistration?` — each
   `entitlements[]` item being the frozen entitlement object verbatim and closed to
   additions. The instrument is a dated FS-00 §6.2 amendment note beside the frozen row it
   reconciles, and it gives the reason: FS-10 §4.2 is the only text that specifies
   `domains[]`, `verification` and the domain-index lookup, and a lone entitlement object
   has nowhere to carry them — one organisation, one record, one URL, however many terms
   it holds. Nothing in this repository changed: `entitlement-record.v1.json` already
   published exactly that shape, no property moved, no version was bumped, and every
   example and vector still validates. *(As first recorded: "This repository implements
   FS-10 §4.2 and leaves the frozen object untouched inside the array. Needs ratifying
   either way.")*

2. **Which side is authoritative — the emitted artifact plane or the published schema?** —
   settled 2026-09-07 by the recorded ruling **Q b0443041**; the instrument is a dated FS-00
   §6.2 amendment note of 2026-09-08, written beside the artifact catalog it governs: the
   published profile governs the artifact shapes, and `index-build` conforms. The question was
   not raised here — the two artifact-validation gates that measure an emitted plane against
   these files found nine artifact classes whose emitted bytes were a different contract from
   the schema, and recorded every signature rather than choosing a side.
   **What it settles.** The schemas in this repository ARE the shape of every catalogued
   artifact. A builder emitting a member no schema admits, or omitting one a schema requires,
   has a defect in the builder; the schema does not move to meet it. Where the divergence
   exposes a defect in a contract published HERE, that contract is fixed here first and the
   plane follows — under this file's own versioning policy, additively inside `v1` (§1), or in
   place with a `pre-release` entry while nothing has been published under the file (§5).
   Never the other way round.
   **What it does not settle.** Paths and cadence. Which artifacts exist, at which URLs, and
   how often each is regenerated is FS-00 §6.2's to say; `$id` and `x-psn.artifactPath` record
   that catalog, they do not define it, and no URL moves because of this. Nor does it settle
   whether an artifact that has no schema here should have one — a schema lands when the rule
   it encodes is decided, never before.
   The first changes it authorises are the optional `source` member and the widened
   `githubNodeId` of 2026-09-08, written per file below.

3. **The final licence identifier** — settled 2026-10-01 (ops decision D100), its
   machine-read form bounded 2026-11-28 (ops decision D261); the identifier half of open
   question 6 above, whose number stays there and points here. The
   identifier is `PurposeSource-1.0`, full name Purpose Source License 1.0; the
   `LicenseRef-PurposeSource-1.0` form belongs only to a file's machine-read
   `SPDX-License-Identifier:` line until SPDX lists the licence. The decided identifier
   is the string the schemas had carried as the working form, so no published value and
   no `pattern` moved: what moved is the two `license.id` descriptions that marked the
   string provisional under URS §21 OPEN-20 and now name the decided names instead
   (`purpose-yml.v1` 1.1.2, `registry-v0-record.v1` 1.2.1 — wording-only patches under
   this file's versioning policy §3), and the README's list of things still to decide,
   which stopped naming the licence identifier.

4. **Organisation and domain names** — settled; the other half of open question 6 above. The
   steward organisation is the Purpose Source Association, Switzerland, as `NOTICE` says. The
   domain is `purposesource.org` and the GitHub organisation is `purposesource`, as
   `spec.config.json` carries them.

### Planned — not built

**CLOSED 2026-09-07.** The one entry this section held is built: `cost-support.v1.json` is
published with its own schema, example and changelog section below, and the Recipient List it
depended on is published beside it as `recipient-list.v1.json`. No other contract is recorded
here as planned-but-unbuilt. The next contracts arrive with the P-M3 platform, and a schema
lands here when the rule it encodes is decided — never before.

The entry as first recorded, kept as history:

> - **`cost-support.v1.json`** (P-M3; recorded 2026-09-05). The data shape of the movement's
>   monthly cost-support table, as decided in the ops record (decision D29,
>   `COST-SUPPORT-MODEL-2026-09-05.md` §3): per calendar month — Purpose Fees received net of
>   the rail's processing fee; direct costs itemised with their invoice references; cost
>   support by named supporter, the sum never exceeding the direct costs; charged to fees =
>   max(0, direct costs − support), with the running year total against the published cap;
>   passed on directly to the listed recipients, one line per recipient with date and receipt
>   reference *(amended 2026-09-06, D33; as first recorded: "passed on to the named
>   intermediary, with date and receipt reference")*; every line carrying an evidence link.
>   Since D34 item 5 (2026-09-06) the table carries four outgoing lines — charged to fees, the
>   reserve retention, the steward hardship pay, and the transfers — each capped, each
>   published. Supporters are rows, never schema constants — the shape must be identical
>   whether the supporter list has zero rows or many. Nothing is published here yet: no
>   schema file, no example, no changelog section of its own. It lands as an additive new
>   file when P-M3 builds the transparency table.

## category-menu.v1.json

### 1.0.0 — unreleased (2026-09-07; ops decision D33 item 1)

- Initial publication. The seven public-benefit categories of the statutes' Art. 7 —
  health, education, poverty relief, humanitarian aid, environment, animal welfare,
  research — as the one place the vocabulary is written down. `examples/category-menu.v1.example.json`
  IS the menu, not an illustration of one; the curated registry repository vendors it
  byte-identically and checks the bytes against the published copy on every run.
- Exactly seven rows: the count is constitutional, not a configuration bound. `provisional`
  stays true until the Recipient List — the named organisations inside each category — is
  adopted and published as the versioned annex to the statutes. The category NAMES are
  published now; the recipients are a separate contract and deliberately not part of this
  file.
- `category_id` is the ledger's `cat-{slug}` spelling of the same category. JSON Schema
  cannot express that derivation, so `check:menu` asserts it, together with the equality
  of every in-schema copy of the slug enum. The copies exist because a published schema
  here must validate on its own download, so no schema carries an external `$ref`; the
  gate is the other half of that trade.
- It replaces a six-slug menu (`climate`, `health`, `education`, `water-sanitation`,
  `food-security`, `digital-access`) that predated the decision and survived in the
  curated registry's configuration and in four examples. Nothing had been published under
  it.

### 1.0.1 — unreleased (2026-09-15; ops decisions D43 and D44)

- Wording. The Recipient List is no longer "the versioned annex to the statutes", adopted "at the
  founding assembly": since D43 item 1 it is a versioned board list outside the statutes
  (statutes Art. 7(1) and Art. 22(7)), adopted by the board at its constituting meeting. The
  schema description, `provisional`'s description and the example's note say so, and
  `provisional` still stays true until the board has adopted and published a version of the
  list. Descriptions follow ops decisions D43 items 1 and 4 (annexes out of the statutes; one
  clock per payout); no member, type, vector or answer changes.
- `examples/category-menu.v1.example.json` IS the menu, so its bytes changed, and the curated
  registry repository's vendored copy (`config/category-funds.json`) takes the same bytes in the
  same wave. The slugs, ids, order and `provisional` value are unchanged.

### 1.0.2 — unreleased (2026-11-27; ops decision D257)

- The display name of `research` is "Charitable research" (was "Research"). The statutes' Art. 7
  admits only organisations without profit purpose and with a public-benefit or charitable
  purpose, and the published name now says so where the public reads it. The statutes' own word
  and the slug are unchanged.
- `examples/category-menu.v1.example.json` IS the menu, so its bytes changed, and every vendored
  copy takes the same bytes in the same wave. The slugs, ids, order, count and `provisional`
  value are unchanged; the schema is unchanged (`name` is a display string of 1 to 60 characters).
- The examples that show the menu's names follow: `recipient-list.v1.example.json` and
  `recipient-list.v1.founding.example.json` (`categories[].name`), and
  `allocation-key.v1.example.json`, whose `approvedBody` names the menu's seven (`check:allocation-keys`,
  rule `menu`), with its `bodySha256`, the index example's copy of that digest and the OpenAPI
  document's copies of all of them. A record published or signed before this change keeps the
  name it was published with.

## purpose-yml.v1.json

### 1.0.0 — unreleased

- Initial publication. The optional manifest: informational licence and licensor mirrors,
  cosmetic display metadata, successor designation, category-fund defaults, and the
  attribution override section with its published bounds.
- Non-attribution fields reject field by field; the attribution section fails closed as a
  whole. Both rules are stated in the schema description, because a validator alone cannot
  express the difference.
- The sum bound on `manual_splits` micro-shares (≤ 200000 in total) is not expressible in
  JSON Schema and is enforced by the platform parser. Said out loud rather than left as a
  surprise.

### 1.0.1 — unreleased (2026-09-07)

- Wording only. `allocation.defaults` and `$defs.categorySlug` name the published menu
  (`category-menu.v1.json`, ops decision D33 item 1) and the illustrative slugs are two of
  the seven categories that exist; one of them used to be a slug the menu no longer
  contains. `categorySlug` stays a PATTERN rather than the closed enum, and now says why:
  this file is untrusted repository content whose unknown values are rejected field by
  field against the menu at parse time, so pinning the enum here would republish the
  manifest contract on every menu change.
- Wording. `allocation.defaults` says why `maxItems` stays 8 while the menu holds seven and
  the sibling record contract caps at 7: untrusted input validated by shape must be refused
  by NAME at parse time, with the offending slug quoted, not by an array bound that fails the
  whole field with a length error. The bound is a decision, and it now reads as one.

### 1.1.0 — unreleased (2026-09-08)

- Additive. `$defs.githubNodeId` widens to
  `^([A-Za-z0-9_-]{4,128}|MDEwOlJlcG9zaXRvcnk[A-Za-z0-9+/=]{1,96})$`, and gains the description
  that says why: the second alternative is the legacy repository node_id form that
  `registry-v0-record.v1` 1.1.0 already accepts, whose `=` padding the first alternative cannot
  express — so a record the curated registry accepts is publishable in this artifact. Pure
  widening; every value that validated still validates. Eleven files define this `$def` and all
  eleven move in one step, `registry-v0-record.v1` being the twelfth that already published the
  two-form pattern and therefore the model. It is NOT closed to that file's narrower first
  alternative (`R_[A-Za-z0-9_-]{6,118}`): that would tighten eleven files, which is a different
  instrument from this one.

### 1.1.1 — unreleased (2026-10-06; ops decision D117)

- Wording only. The published defaults and `allocation`'s precedence name the board's published
  allocation key (equal shares to all active recipients while none is published) where they said
  "steward-default allocation" and "the steward default": D117 retires the word. No property, type,
  enum or meaning changes.

### 1.1.2 — unreleased (2026-12-08; ops decisions D100 and D261)

- Wording only. `license.id`'s description stops calling the registered identifier string
  pending and names the decided names: the identifier is `PurposeSource-1.0`, full name
  Purpose Source License 1.0 (ops decision D100); the `LicenseRef-PurposeSource-1.0` form
  belongs only to a file's machine-read `SPDX-License-Identifier:` line until SPDX lists
  the licence (ops decision D261). No property, type, enum or meaning changes.

### 1.2.0 — unreleased (2026-12-23; ops order D-401; PS-5028) — pre-release

- **Pre-release (versioning rule 5): the description names a third parser limit.** A file may hold at most 500000 characters
  of keys and values, counted as UTF-16 code units and with every YAML alias written out. A small file could repeat one long
  text through hundreds of aliases and grow to hundreds of megabytes. Such a file is refused in whole, as a file past either
  of the other two limits is.
- The same sentence says that the nodes are counted with every alias written out too. The platform's reader has always
  counted them so.
- Only aliases can reach the new limit: a file of 64 KiB holds at most 65536 characters. No member, type, pattern or rule of
  the schema moves, and every example keeps its bytes.

### 1.3.0 — unreleased (2026-12-24; PS-5141) — pre-release

- **Pre-release (versioning rule 5), and it only widens.** `$defs.githubNodeId` admits the legacy base64 form of a
  GitHub account (`04:User` and its number, for example `MDQ6VXNlcjE=`), as `certificate.v1` does. Until now only the
  legacy form of a repository was admitted, so naming a person with an old account in `attribution.manual_splits` failed
  the whole attribution section whenever the id ended in `=`.

## registry-v0-record.v1.json

### 1.0.0 — unreleased

- Initial publication. One curated YAML record per registered repository, for the
  pull-request-curated registry that exists only through the first public version.
- No `waivers` field, permanently: a waiver can only be granted by a claimed project
  admin, so it can never arrive by pull request.

### 1.1.0 — unreleased (2026-09-07)

This file becomes the ONE record contract. The curated registry repository used to
validate its pull requests against a second schema of its own, addressed in a different
URL family; it now holds a byte-identical vendored copy of this file and its CI fails on
any byte difference. Everything below is that schema's field set folded in — so a record
that passes one validator passes the other by construction, rather than by two authors
remembering the same rule.

- Additive. `example` (`const: true`, a seeded demonstration record that is excluded from
  every published artifact), `state_note` (the public reason CLASS on a `quit`/`delisted`
  tombstone, WEB-075), `weight_class_approval_ref` (the steward-approval reference a
  `major` class needs, FS02-071), `contacts` (`admin_logins` required; the patterns make an
  e-mail address structurally unrepresentable — this is a public data class and a GitHub
  login is the only person-identifying value permitted, D15), `curation` (`source`,
  `recorded_at`, optional `review_ref` — how the record reached the registry, FS-02 §4),
  and `license.version` / `license.published` (the per-version publication date is the
  four-year Apache-2.0 conversion anchor, D9).
- Pre-release rename, on the same footing as the 2026-09-05 `ledger-row` rename:
  `allocation_defaults` becomes **`impact_category_defaults`**, the name the data already
  validates under. FS-02 §7's `allocation_defaults` is the chapter's earlier spelling.
- Its slugs are now a closed enum — the seven categories of the statutes' Art. 7
  (`$defs.categorySlug`, ops decision D33 item 1) — replacing an open `^[a-z][a-z0-9-]{1,31}$`
  pattern that accepted any slug, including one no menu contains. `maxItems` drops from 8 to
  7: a record cannot pick more categories than exist. The enum is a copy of
  `category-menu.v1.json#/$defs/slug` because schemas here carry no external `$ref`;
  `check:menu` asserts every copy is identical.
- Pre-release tightening. `inbound_family` and `contacts` join `required`, and
  `license.required` gains `version` and `published`. A record without an inbound-licence
  family cannot be put through the FS-09 adoption gate, and one without a curation contact
  or a conversion-clock anchor is not reviewable — the registry has always been validated
  this way, and this file said otherwise.
- Pre-release tightening. `node_id` and `canonical_of` narrow to the two GitHub repository
  node_id forms that exist (`R_…` and the legacy base64 of `010:Repository<n>`) instead of
  any opaque token; `name` and `default_branch` gain the patterns that keep a filename
  usable. This is the FS02-095 one-node_id-one-registration key, so a user or organisation
  id must not pass.
- Wording. The artifact path is `registry/{owner}--{name}.yml`, which is what the curated
  registry actually uses: an opaque `R_kgDO…` filename makes a curation pull request
  unreviewable at a glance, while `node_id` stays the key in every artifact and every
  reference. FS-02 §7's `repos/{node_id}.yml` is recorded as the chapter's earlier form.
  The description also states the D15 public-data rule and the two forbidden-key blocks
  (waivers; money, entitlements, shares, manifest, private flags) now travel with the file.

### 1.2.0 — unreleased (2026-09-15; ops decision D42)

- Additive. Optional `owner_node_id` — the repository owner's GitHub node_id in the current
  global-id form (`O_…` organisation, `U_…` user; `$defs.githubOwnerNodeId`). It is the key a
  Portfolio Entitlement is bought against and matched on: index-build publishes it as
  `repo-record.v1` `owner.orgId` and `registry-index.v1` `ownerOrgId`, and cov-v1 compares a
  portfolio term's `scope.org` with it. Until now no record could carry one, so `owner.orgId`
  was never published and a Portfolio term answered `no` at the edge for every repository.
  `owner` stays a display cache and never a key, and its description now names the member that
  is. Optional, so every record that validated still validates; a record without it can be
  covered by a Project or the Pass, and no Portfolio can be bought for its owner.
- The legacy base64 owner forms are deliberately not admitted; GitHub returns the current form
  for any owner when asked with the `X-Github-Next-Global-ID: 1` header. `registry-index.v1`
  `ownerOrgId` carries the same pattern. `repo-record.v1` `owner.orgId` and
  `entitlement-record.v1` `scope.org` keep their broader released patterns (which would also
  admit a login), so producers write only the `O_…`/`U_…` form. A repository node_id does not
  pass (`R_` is neither `O_` nor `U_`), which keeps this key apart from the FS02-095
  registration key.
- The curated registry repository re-vendors this file byte for byte in the same change set,
  and its validator refuses one login under two `owner_node_id` values, one `owner_node_id`
  under two logins, and an owner whose records disagree about having one.

### 1.2.1 — unreleased (2026-12-09; ops decisions D100 and D261)

- Wording only, and a patch under versioning policy §3 — nothing this file validates
  changes. `license.id`'s description stops calling the canonical token string pending and
  names the decided names: the identifier is `PurposeSource-1.0`, full name Purpose Source
  License 1.0 (ops decision D100); the `LicenseRef-PurposeSource-1.0` form belongs only to a
  file's machine-read `SPDX-License-Identifier:` line until SPDX lists the licence (ops
  decision D261). The `pattern` keeps its bytes, and so does the cross-check with `version`.
- The curated registry repository re-vendors this file byte for byte in a later change
  set of its own.

## registry-index.v1.json

### 1.0.0 — unreleased

- Initial publication. One shard document; the same shape serves the bulk export with
  `shard: "export"`, so enumerating the registry needs no second contract.

### 1.1.0 — unreleased (2026-09-08)

- Additive. Optional `source` — `registry-v0` | `sample` | `fixture` — the envelope's plane
  label. `sample` and `fixture` declare a NON-PRODUCTION plane: a page rendering such an
  artifact is labelled sample, and a production deployment refuses to serve it (FS-10 §2 v0
  note; the edge route answers `sandbox_artifact_on_prod`). `registry-v0` is the P-M2
  production source of record. Optional, so nothing already valid becomes invalid, and the
  enum widens additively when the P-M3 producer takes a value of its own. Authority:
  **Settled 2** above.
- Additive. `$defs.githubNodeId` widens to
  `^([A-Za-z0-9_-]{4,128}|MDEwOlJlcG9zaXRvcnk[A-Za-z0-9+/=]{1,96})$`, and gains the description
  that says why: the second alternative is the legacy repository node_id form that
  `registry-v0-record.v1` 1.1.0 already accepts, whose `=` padding the first alternative cannot
  express — so a record the curated registry accepts is publishable in this artifact. Pure
  widening; every value that validated still validates. Eleven files define this `$def` and all
  eleven move in one step, `registry-v0-record.v1` being the twelfth that already published the
  two-form pattern and therefore the model. It is NOT closed to that file's narrower first
  alternative (`R_[A-Za-z0-9_-]{6,118}`): that would tighten eleven files, which is a different
  instrument from this one.

### 1.2.0 — unreleased (2026-09-12)

- Additive. `source` admits a fourth value, `platform` — the P-M3 producer of record, the
  platform database rendered by the index-build job. The enum only widens and the member
  stays optional, so nothing that validated stops validating and `registry-v0`, `sample`
  and `fixture` keep exactly the meanings they had. This is the widening the member's own
  description reserved ("the enum widens additively when the P-M3 producer takes a value
  of its own"), and that description now says so and says what a reader may conclude from
  the value: the P-M3 producer writes `platform` in production and `fixture` in every
  other environment, so a synthetic plane is still declared as one and the production
  guard still refuses it. No second value was added — `dev` was considered and rejected
  for exactly that reason. Authority: **Settled 2** above, and ops decision D35 of
  2026-09-10, which authorises the P-M3 build.

### 1.3.0 — unreleased (2026-09-15; ops decision D42)

- Additive. Optional `$defs.entry.ownerOrgId` — the owner node_id the curated record carries as
  `owner_node_id`, the same value `repo-record.v1` publishes as `owner.orgId`. It is on the entry
  because a Portfolio picker, or a scanner resolving which repositories a Portfolio covers, reads
  the index rather than one record per repository. `owner` stays a display-cache login. Absent
  when the registry records none.
- Additive. `$defs.githubOwnerNodeId` (`^[OU]_[A-Za-z0-9_-]{6,118}$`), which `ownerOrgId`
  references. The file's broad `githubNodeId` pattern would also admit a login, and the member
  is new, so the narrower pattern constrains nothing that already validated.

### 1.4.0 — unreleased (2026-09-30; ops decision D82 and its dated note of 2026-09-29)

- Additive. `$defs.entry.state` admits `registered`: the one state an entry published from ops
  decision D82 on shows for a repository registered under the network's rules, whether or not its
  admins have claimed it. The platform's internal `detected` and `verified` both publish as
  `registered` (D82 item 1; the orchestrator's dated note (d) of 2026-09-29T23:39Z, which replaces
  the plan in ops `design/registry/LISTING-WITHOUT-CLAIM-2026-09-29.md` §3 slice 1 to publish
  `detected`). `verified` stays in the enum, so every document published before D82 stays valid
  (policy 4) and today's producers, which still write it, keep passing until they move; its
  description now says a producer writes `registered` in its place. `detected` is NOT added: it is
  an internal state, and publishing it would tell a reader that nobody has claimed the repository,
  which D82 item 3 rules out ("no difference a reader could use to tell the two apart").
- One vocabulary per document. `entries` refuses a document that carries both a `verified` and a
  `registered` entry. A producer half-way between the two vocabularies would write `verified` for
  claimed rows and `registered` for the rest, and every enum would pass it, although the mix tells a
  reader which repositories their admins have claimed (D82 item 3). This constrains only documents
  that carry `registered`, which is new in this version, so nothing published under 1.3.0 or
  earlier is refused and the change as a whole stays additive. `check:schemas` check 6 proves the
  guard refuses a mixed export and admits the example.
- Wording. The file's description said `detected` repositories were "counted, never listed
  (GH-014, OPEN-33 default)"; it now says every registered repository appears and no entry says
  whether its admins have claimed it. D82 closes OPEN-33. The old sentence stays in the
  description as history. `state`'s description says `registered` means registered and not
  suspended: a suspended repository is registered in D82 item 1's sense too, and its entry shows
  `suspended`, as before.
- The example's first entry carries `registered`.

### 1.5.0 — unreleased (2026-10-09; ops decision D103 item 2, FS02-073; platform migration 0079, PS-1445)

- Additive. An entry's `weightClass` gains `utility`, as repo-record.v1 1.7.0.

### 1.6.0 — unreleased (2026-11-27; PS-3445)

- Additive. `owner` admits a login with a double or a trailing hyphen. `$defs.githubLogin`, which
  only `owner` references, becomes `^[A-Za-z0-9][A-Za-z0-9-]{0,38}$`, the form `consent-campaign.v1`
  holds for a repository's owner. GitHub refuses both hyphens in a login chosen today, and still
  serves older logins that carry them, with their repositories. Discovery records an owner as GitHub
  answers it, so a registered repository under such an owner has an entry this file holds. An owner
  still begins with a letter or a digit and has at most 39 characters. Every document that
  validated still validates, and the `$def`'s description says the rule. With `repo-record.v1`
  1.9.0.
- `check:schemas` check 7 admits the example's entry under `octo--org`, `octo-` and an owner of 39
  characters, and refuses it under `-octo`, an owner of 40 characters and `octo_org`.

### 1.6.1 — unreleased (2026-12-22; ops order D-351)

- **`apacheConversionDate` is retired,** as in `repo-record.v1.json` 1.9.1: no longer written, marked
  `deprecated`, kept in the schema for the documents published before.

### 1.7.0 — unreleased (2026-12-22; ops order D-370, PS-4872)

- Additive. Optional `formerNames` on an entry: the names the repository had before it was renamed on
  GitHub, each `{ owner, name, until }`, newest first, 20 at most. `until` is when the registry recorded the
  rename. An address written under an old name can then still find the repository, until another
  repository holds that name. A display cache only, never a key. A shard and the bulk export both
  carry it, since they share the entry.
- What the list leaves out: a name the repository holds again today (GitHub reads names without
  regard to case), a name a steward refused or had not yet approved when the repository left it,
  and every former login of a personal account, with every name that contains one the registry
  knows. An organisation's former login is listed.
- The example's first entry carries two: a repository rename, and before it a rename of the
  organisation that owns it.

## registry-index-meta.v1.json

### 1.0.0 — unreleased

- Initial publication. Shard list, registry-wide totals, and the delisted set the badge
  route uses to override a stale cached badge.

### 1.1.0 — unreleased (2026-09-08)

- Additive. Optional `source` — `registry-v0` | `sample` | `fixture` — the envelope's plane
  label. `sample` and `fixture` declare a NON-PRODUCTION plane: a page rendering such an
  artifact is labelled sample, and a production deployment refuses to serve it (FS-10 §2 v0
  note; the edge route answers `sandbox_artifact_on_prod`). `registry-v0` is the P-M2
  production source of record. Optional, so nothing already valid becomes invalid, and the
  enum widens additively when the P-M3 producer takes a value of its own. Authority:
  **Settled 2** above.
- Additive. `$defs.githubNodeId` widens to
  `^([A-Za-z0-9_-]{4,128}|MDEwOlJlcG9zaXRvcnk[A-Za-z0-9+/=]{1,96})$`, and gains the description
  that says why: the second alternative is the legacy repository node_id form that
  `registry-v0-record.v1` 1.1.0 already accepts, whose `=` padding the first alternative cannot
  express — so a record the curated registry accepts is publishable in this artifact. Pure
  widening; every value that validated still validates. Eleven files define this `$def` and all
  eleven move in one step, `registry-v0-record.v1` being the twelfth that already published the
  two-form pattern and therefore the model. It is NOT closed to that file's narrower first
  alternative (`R_[A-Za-z0-9_-]{6,118}`): that would tighten eleven files, which is a different
  instrument from this one.

### 1.1.1 — unreleased (2026-09-08)

- Wording only, and a patch under versioning policy §3 — nothing this file validates
  changes. `delisted` said it held node ids "in state `delisted` or `quit`"; it now says
  every listed repository whose state is `suspended`, `quit` or `delisted`. All three
  states render the neutral badge (WEB-085), and the badge route's guard reads this set to
  override a stale cached artifact (FS10-032) — so under the narrower reading a suspended
  repository kept a cached badge asserting registration, which is the exact failure the
  guard exists to prevent. The member keeps its name: it is the state a reader recognises,
  and renaming a published member is not what a wording fix may do.

### 1.2.0 — unreleased (2026-09-12)

- Additive. `source` admits a fourth value, `platform` — the P-M3 producer of record, the
  platform database rendered by the index-build job. The enum only widens and the member
  stays optional, so nothing that validated stops validating and `registry-v0`, `sample`
  and `fixture` keep exactly the meanings they had. This is the widening the member's own
  description reserved ("the enum widens additively when the P-M3 producer takes a value
  of its own"), and that description now says so and says what a reader may conclude from
  the value: the P-M3 producer writes `platform` in production and `fixture` in every
  other environment, so a synthetic plane is still declared as one and the production
  guard still refuses it. No second value was added — `dev` was considered and rejected
  for exactly that reason. Authority: **Settled 2** above, and ops decision D35 of
  2026-09-10, which authorises the P-M3 build.

### 1.3.0 — unreleased (2026-09-30; ops decision D82 and its dated note of 2026-09-29)

- Additive. `totals.registered`: the shard entries whose state is `registered`, which is every
  registered repository that is not suspended, whether or not its admins have claimed it (D82
  item 1). A suspended repository is registered in D82 item 1's sense too and stays counted in
  `suspended`, so D82's registered repositories (`stats.v1`'s `projectsRegistered`) are
  `registered` + `suspended`. `listed` is now registered + suspended + quit + delisted, and its
  description says what it summed before D82.
- One vocabulary per document. `totals` refuses `registered` beside either deprecated count: a
  document carrying both would tell a reader how many registered repositories their admins have
  claimed. `registered` is new in this version, so nothing published under 1.2.0 or earlier is
  refused and the change as a whole stays additive; `check:schemas` check 6 proves the guard.
- `totals.verified` and `totals.detected` are marked `deprecated` and are not published from D82 on.
  Either of them beside `listed` tells a reader how many registered repositories nobody has
  claimed, and the dated note (c) of 2026-09-29 drops every public claimed/unclaimed count
  (D82 item 3: "whether admins have claimed is their internal matter"). Neither member is removed:
  `totals` is `additionalProperties: false`, so a removal would invalidate every document published
  with them, which policy 1 forbids. `deprecated` is the 2020-12 annotation and constrains nothing.
- Wording. The file's description said `detected` repositories were counted in `totals.detected`
  only and never listed; it now says every registered repository is listed and counted once, in
  `totals.registered` or, while suspended, in `totals.suspended`. The old sentence stays in the
  description as history.
- The example's totals carry `registered` and neither deprecated member.

### 1.4.0 — unreleased (2026-12-23; ops order D-402; with `stats.v1` 1.5.0; PS-4996) — pre-release

- **Pre-release (versioning rule 5): `totals.registered` names the one case in which its twin differs.** `stats.v1`'s
  `projectsRegistered` is `registered` + `suspended`. While `/stats.json` waits for the day of the first transfer, it states
  them as of its own `generatedAt`, and this file goes on.
- No property, type, enum or rule changes, and the example keeps its bytes.

## repo-record.v1.json

### 1.0.0 — unreleased

- Initial publication. The per-repository record, including the fixed Apache-2.0
  conversion date, manifest status with published rejection records, the waiver pointer
  and badge data.
- The `stats` block is optional and absent in the first version: no attribution or charity
  figure exists before the first disbursed ledger row.

### 1.1.0 — unreleased (2026-09-08)

- Additive. Optional `source` — `registry-v0` | `sample` | `fixture` — the envelope's plane
  label. `sample` and `fixture` declare a NON-PRODUCTION plane: a page rendering such an
  artifact is labelled sample, and a production deployment refuses to serve it (FS-10 §2 v0
  note; the edge route answers `sandbox_artifact_on_prod`). `registry-v0` is the P-M2
  production source of record. Optional, so nothing already valid becomes invalid, and the
  enum widens additively when the P-M3 producer takes a value of its own. Authority:
  **Settled 2** above.
- Additive. `$defs.githubNodeId` widens to
  `^([A-Za-z0-9_-]{4,128}|MDEwOlJlcG9zaXRvcnk[A-Za-z0-9+/=]{1,96})$`, and gains the description
  that says why: the second alternative is the legacy repository node_id form that
  `registry-v0-record.v1` 1.1.0 already accepts, whose `=` padding the first alternative cannot
  express — so a record the curated registry accepts is publishable in this artifact. Pure
  widening; every value that validated still validates. Eleven files define this `$def` and all
  eleven move in one step, `registry-v0-record.v1` being the twelfth that already published the
  two-form pattern and therefore the model. It is NOT closed to that file's narrower first
  alternative (`R_[A-Za-z0-9_-]{6,118}`): that would tighten eleven files, which is a different
  instrument from this one.

### 1.2.0 — unreleased (2026-09-08)

`pre-release` under versioning policy §5, three times over — a member name moves,
`maxItems` falls from 8 to 7, and an open pattern closes to an enum; not one of those is
additive. Nothing has ever been published under this file, and the two members below are
exactly what both builders already emit, so the change removes a divergence rather than
creating one.

- Additive. `stateNote` (≤200): the public reason CLASS for a `suspended`, `quit` or
  `delisted` state — the neutral published category a tombstone page prints (WEB-075).
  A class, never a narrative: no account of events, no allegation, no person's name and no
  third party's, because a registry tombstone is read for years. Absent when the state has
  no published reason, which is not the same as a reason nobody may see. Both planes emit
  the member today and no schema admitted it.
- `allocationDefaults` is RENAMED `impactCategoryDefaults`, and its items become a closed
  copy of the seven-slug menu (`$defs.categorySlug`, byte-identical to
  `category-menu.v1.json#/$defs/slug` and held so by `check:menu`) with `maxItems: 7`.
  Three defects in one member: the name was the only one in this contract set for the
  thing — `registry-v0-record.v1` 1.1.0 validates `impact_category_defaults` and the
  curated registry records carry it, so a builder had to translate a name for no reason;
  the items were `^[a-z][a-z0-9-]{1,31}$`, an open pattern admitting a slug no allocation
  surface can render, where the menu is a CLOSED set of seven (D33 item 1); and `maxItems`
  was 8, one more than the menu has, so the bound asserted nothing. The enum sits under a
  `$defs` name mentioning "category" deliberately: `check:menu` discovers copies by that
  rule (`scripts/check-menu.mjs` §3), so an enum inlined at the property would have been
  invisible to the gate and free to drift from the published menu. *(Superseded, kept as
  history: `allocationDefaults`, an eight-item array over an open slug pattern.)*

### 1.3.0 — unreleased (2026-09-12)

- Additive. `source` admits a fourth value, `platform` — the P-M3 producer of record, the
  platform database rendered by the index-build job. The enum only widens and the member
  stays optional, so nothing that validated stops validating and `registry-v0`, `sample`
  and `fixture` keep exactly the meanings they had. This is the widening the member's own
  description reserved ("the enum widens additively when the P-M3 producer takes a value
  of its own"), and that description now says so and says what a reader may conclude from
  the value: the P-M3 producer writes `platform` in production and `fixture` in every
  other environment, so a synthetic plane is still declared as one and the production
  guard still refuses it. No second value was added — `dev` was considered and rejected
  for exactly that reason. Authority: **Settled 2** above, and ops decision D35 of
  2026-09-10, which authorises the P-M3 build.

### 1.3.1 — unreleased (2026-09-15; ops decision D42)

- Wording. `owner.orgId` is described as the owner node_id of either account type (`O_…` or
  `U_…`), taken from the curated record's new `owner_node_id`, and says what its absence means:
  no Portfolio term matches the repository. No constraint moved.

### 1.4.0 — unreleased (2026-09-30; ops decision D82 and its dated note of 2026-09-29)

- Additive. `$defs.repoState` admits `registered`, as `registry-index.v1` 1.4.0 does and in the same
  words. A registered repository gets a record whether or not its admins have claimed it (D82 items
  1 and 6), and the record's `state` is what cov-v1 reports as `basis.repoState` — so the coverage
  answer carries `registered` from the day the renderer does (`openapi/edge-public.v1.yaml` 1.1.2).
  `verified` stays valid for records published before D82 (policy 4); `detected` is not added.
- Wording. The description said records are published for `verified`, `suspended`, `quit` or
  `delisted` repositories and that `detected` ones "appear in aggregate counts only"; it now says
  every registered repository has one, claimed or not. `repoState` and `badge.state` say
  `registered` means registered and not suspended, claimed or not (D82 items 1 and 5); a suspended
  repository's record shows `suspended` and its badge the neutral form, as before. No other
  constraint moved.
- `stateChangedAt` gains a description: the instant the PUBLISHED state last changed. The internal
  move from `detected` to `verified` is a claim and, from D82 on, no change of published state, so
  it never sets the instant; a `registered` record carries when the repository became registered,
  never when its admins claimed it (D82 item 3). The member had none, and the platform's renderer
  publishes the instant of the last state-moving event, which on dev today is the claim (a record
  whose `stateChangedAt` is two days after its `license.adoptedAt`). Wording only: no constraint
  moves, and a record published before D82 may carry the instant of the claim, when `verified` was
  its published state.
- The example carries `registered`.

### 1.4.1 — unreleased (2026-09-30; ops decisions D48 item 5 and D82 item 10)

- Wording. The description named the record "one of the three inputs to the cov-v1 coverage
  function"; it now names the function as changed on 2026-09-30, and says that it reports a
  `verified` record as `registered` and answers a Pass's `yes-via-pass` about a repository with
  no record (`coverage/cov-v1.ts` 1.1.0). No constraint moved. *(Wording of this entry adjusted 2026-10-12, ops decision D136: the function it named was published then under the next version name, and is `cov-v1` again from `coverage/cov-v1.ts` 1.2.0.)*

### 1.4.2 — unreleased (2026-10-06; ops decision D117)

- Wording only. The project's own categories say what applies when absent: the board's published
  allocation key, where they said "the steward default" (D117 retires the word). No property, type,
  enum or meaning changes.

### 1.4.3 — unreleased (2026-10-07; D-016, PS-1183 and PS-1184)

- Wording only. `owner.orgId` says where the id comes from now: discovery records it for every
  repository it confirms (PS-1183, since 2026-09-29), and a repository registered before that, or
  confirmed while GitHub answered only the legacy id form, gets it from an `owner-recorded` event
  (migration 0061, PS-1184), which fills a missing id and never moves a recorded one. A change of owner
  stays a transfer (FS02-022). No property, type, enum or meaning changes.

### 1.5.0 — unreleased (2026-10-08; ops decision D117 §6, statutes Art. 8(4))

- Additive. Optional `designation`: the project's own designation as its administrators saved it,
  the version in force for the record's month (the UTC calendar month of `generatedAt`) —
  `effectiveFrom` (`YYYY-MM`), `categories` (slug → whole percent 1-100) and `association` (the
  whole percent expressly left to the Association, which the board's key distributes). The two make
  exactly 100, which the producer guarantees (JSON Schema cannot state a sum). Published per repository with no
  floor: it is the project's statement and names nobody. Contributors' designations are never
  published per person; their summary is 1.6.0's.
- `effectiveFrom` is the first month of the unbroken run of months, ending with the record's month, in
  which the designation in force had exactly these shares: ordinarily the month the version in force
  took effect (the month after the save, in Europe/Zurich), earlier only when that version restated
  the shares in force before it. Defined by what was in force, not by a version's own month, because
  the producer's read (`designations_in_force(month)`, platform migration 0077) publishes no version
  and no instant: it derives the run by reading earlier months until the shares differ.
  *(Amended 2026-10-08 before the version left its branch: the draft said "the month after the save",
  which that read cannot give.)*
- `impactCategoryDefaults` is unchanged in shape and is now derived from `designation` when one is in
  force: its category slugs above 0, largest share first, ties in the menu's order (the statutes'
  order of `category-menu.v1`); `[]` when the designation leaves everything to the Association.
- The example carries a designation of 60 to `environment` and 40 left to the Association.

### 1.6.0 — unreleased (2026-10-08; ops decisions D117 §6 and D121 item 1, statutes Art. 8(4), Calculation Rules Nr. 26)

- Additive. Optional `contributorDesignations`: the contributors' designations for the repository in
  summary — `designators` (how many contributors have a designation in force for the record's month)
  and the mean percent per category and for the Association across all of them (`categories`,
  `association`). Contributors' designations: advisory; routes money only after the fairness review
  (D27).
- **The floor.** Present only from 5 designators (N = 5, D121 item 1; OPEN-25 closed): `designators`
  has `minimum: 5`, so a document below the floor that carried the object is refused. Below it the
  object is absent and the repository's contributors count only in the registry-wide monthly summary
  (`designations-summary.v1`) and are shown there only when at least 5 people stand behind what the
  repository summaries do not show, so that no one person's choice can be read off a small project.
  `designators` counts one per holder: a node id, or the pseudonym an erasure left; a person erased
  and back under the same identity is two holders.
- **The means.** Over ALL designators: a designator with no line for a member counts 0. Each value is
  the sum of whole percents divided by `designators`, rounded to one decimal with halves rounded up —
  tenths = floor((20 × T + n) / (2 × n)) in integers — so the members make 100 within rounding: within
  100 ± 0.05 × (the number of members), at most ± 0.4. A category is a member when any designator
  gave it a share; `association` is always present. New `$defs.meanPercent` (a number from 0 to 100;
  one decimal is the producer's guarantee, because JSON Schema cannot hold a number to one decimal
  without floating-point error).
- Nothing names a person: the object is closed and carries a count and means only — no contributor,
  account, node id, version or instant.
- The example carries 7 designators with means of 28.6 to `health`, 42.9 to `environment` and 28.6
  left to the Association (totals 200, 300 and 200 over 7): they sum to 100.1, inside the stated bound,
  which is why the bound is stated.

### 1.7.0 — unreleased (2026-10-09; ops decision D103 item 2, FS02-073; platform migration 0079, PS-1445)

- Additive. `weightClass` gains `utility`: the class the steward sets by a recorded count of a
  registered release's library lines (under 5,000), which the owner may ask to have recounted but
  cannot choose. A Project of a Utility repository is priced at its band's Utility row. A reader that
  knows only `standard` and `major` sees an unknown value only on a counted repository.

### 1.7.1 — unreleased (2026-10-12; ops decision D136)

- Wording. The description names the coverage function once, `cov-v1`, where it named a second
  version "and `cov-v1` before it": the coverage function folded back into `cov-v1`
  (`coverage/cov-v1.ts` 1.2.0). No constraint moved.

### 1.8.0 — unreleased (2026-10-24; FS-06 FS06-020 and FS06-074, ops decision D121 item 1; PS-1925) — pre-release

- Additive. Optional `attribution`: the project's Purpose Points summary for the newest LOCKED month
  whose chosen snapshot of the repository is complete — `algoVersion`, `provisional`, `month`,
  `truncated` and `algorithmNotesUrl`, required, and `contributorCount`. A month counts only once it
  is locked; a month whose chosen snapshot is empty is skipped for the one before it. Absent where
  no locked month was measured.
- **The label is data** (FS06-020): `provisional` is required, and a PP-v0 summary that carries
  `provisional: false` is refused (`if`/`then` on `algoVersion`, whose pattern `^PP-v0([^0-9]|$)`
  takes in a corrected PP-v0 version under FS06-072, such as `PP-v0-r2`, and not `PP-v1.0`, `PP-v10`
  or `PP-v01`). `truncated` carries FS06-018's flag, and a surface rendering a truncated summary adds
  the fixed sentence the description quotes.
- **The floor.** `contributorCount` has `minimum: 5` (D121 item 1's floor for contributor figures):
  below it the member is absent, and a document below the floor that carried it is refused.
- Aggregate only: the object is closed and names no contributor, login, node id or per-person figure
  (GH-071).
- FS06-074's `snapshotSha` and `unclaimedMicroShares` are not members: PP-v0 records no snapshot SHA,
  and it has no unmapped or excluded share, so nothing is unclaimed to aggregate. They join
  additively when PP-v1 writes them.
- `stats.contributorsClaimed` is described: a sample plane's fictional figure, which no real plane
  writes; the record's figure is `attribution.contributorCount`.
- The example carries a PP-v0 summary of April 2027 crediting 41 contributors.

### 1.8.1 — unreleased (2026-11-07; ops decisions D84 item 1 and D201 item 2, with `stats.v1` 1.4.0) — wording only

- A patch under policy 3. `stats` said a record shows "no zero-CHF theatre" before the first disbursed ledger row. A
  record's money figures are in the currency of the months they come from, the fees account's since D84, so the rule
  reads "no zero-amount theatre": no zero is staged in any currency. No member, type or rule moved, and the example keeps
  its bytes.

### 1.9.0 — unreleased (2026-11-27; PS-3445)

- Additive. `owner.login` admits a login with a double or a trailing hyphen. `$defs.githubLogin`,
  which only `owner.login` references, becomes `^[A-Za-z0-9][A-Za-z0-9-]{0,38}$`, as
  `registry-index.v1` 1.6.0's: GitHub still serves older logins that carry those hyphens, and
  discovery records an owner as GitHub answers it. An owner still begins with a letter or a digit
  and has at most 39 characters. Every record that validated still validates.
- `check:schemas` check 7 admits the example under the same three owners and refuses it under the
  same three, as for the index.

### 1.9.1 — unreleased (2026-12-22; ops order D-351)

- **`license.apacheConversionDate` is retired:** no longer written, and marked `deprecated`. It named the
  licence version's own publication plus four years, one date for the whole repository. The licence gives every
  part of the software its own four years, from the day that part was first public under it (section 7), so the
  date was too early for every repository that adopted later. The property stays in the schema, so a record
  published before stays valid; a reader must not use it.
- `license.publishedAt` no longer calls itself the conversion clock's anchor. It is the publication date of the
  licence version, nothing else.

### 1.10.0 — unreleased (2026-12-23; ops orders D-391 and D-402; PS-4985, PS-4980) — pre-release

- **Pre-release (versioning rule 5): `attribution.contributorCount` can be corrected.** It stays as published for its month,
  with one exception: where the month was measured again because a result was wrong, and two stewards put the new result in
  force, it is the new one's from then on. Until 1.9.1 the description said that a locked month's snapshot never changes.
- **A month that credits nobody publishes no summary,** as an empty one does not: `attribution` and its `month` say so, and
  an older month shows, or none. PP-v0 credits somebody in every month it completes. A later method can complete a month
  whose every change is tied to no GitHub account. So `contributorCount` counts each person once, and work tied to no
  GitHub account counts as nobody.
- The precedence of algorithms reads "PP-v0 until PP-v1 replaces it", where it read "PP-v0 today".
- No property, type, enum or rule changes, and every example keeps its bytes. No published month has been measured twice and
  none credits nobody, so no published record changes meaning.

## designations-summary.v1.json

### 1.0.0 — unreleased (2026-10-08; ops decisions D117 §6 and D121 item 1, statutes Art. 8(4), Calculation Rules Nr. 25 and Nr. 26)

- New. The registry-wide summary of the designations in force for one month, at
  `/designations/{YYYY-MM}.json` (the month in the path, outside `ledger/`, as the allocation key's
  `/allocation-keys/{YYYY-MM}.json`; FS-00 §6.2's dated note of 2026-09-28). Rendered by
  `jobs.index-build` for the plane's month (the UTC month of its `generatedAt`) from
  `designations_in_force(month)` (platform migration 0077); regenerated, not written once, and a past
  month's document stays as last rendered. No dated FS-00 §6.2 note adopts the path yet; the schema's
  `x-psn.artifactPath` is the proposal that note would adopt.
- Two halves of totals, each `{ designations, categories, association }`: sums of whole percents, so
  each half's totals make exactly 100 × `designations`. `projects` is always present (a project's
  designation is published per repository with no floor, D121 item 1). `contributors` is present only
  when (1) at least 5 distinct contributors have a designation in force overall and (2) the
  designations of repositories below the floor (fewer than 5 designators in force), which no
  repository summary can cover, are none or are held by at least 5 distinct contributors; a
  repository at or above the floor needs no cover whether or not a record carries its summary —
  (2) so that subtracting the published repository summaries cannot isolate fewer than 5 people's
  choices. The number of distinct contributors is not published. Contributors'
  designations: advisory; routes money only after the fairness review (D27).
  *(Amended 2026-10-08 before the version left its branch: condition (2) counted a repository with
  no published record as uncovered, so one with 5 or more designators could stand in for the 5
  people behind designations below the floor. Listing changes over time — a departed repository
  keeps its record, and a repository that joins later publishes while older month files stay
  public — so listing cannot decide what the month may show; the floor alone does.)*
- `source` is required and admits `sample`, `fixture` and `platform` only, as the allocation key's
  does: the curated registry never recorded a designation.
- Nothing names a person or a repository: every object is closed.
- Examples: `designations-summary.v1.example.json` (a fixture month with both halves) and
  `designations-summary.v1.below-floor.example.json` (a sample month whose contributors' half is
  absent).

### 1.0.1 — unreleased (2026-12-23; PS-5030) — wording only

- Wording only, a patch under policy 3: `x-psn.phase` no longer says that nothing is published under this contract.
  December's file is public. No member, value or constraint moves. The platform mirrors this file by hash
  (`packages/contracts/schema-manifest.json`), so that pin moves with it.

## waiver.v1.json

### 1.0.0 — unreleased

- Initial publication. Envelope plus waiver entries; `coolingEndsAt` is documented as a
  vesting input that the coverage answer ignores.
- FS-10 §4.2 shows the waiver registry as a bare array. Published here as the standard
  artifact envelope with a `waivers[]` member, because FS-00 §6.2 requires every artifact
  to carry `schemaVersion` and `generatedAt` and a bare array cannot.

### 1.1.0 — unreleased (2026-09-08)

- Additive. Optional `source` — `registry-v0` | `sample` | `fixture` — the envelope's plane
  label. `sample` and `fixture` declare a NON-PRODUCTION plane: a page rendering such an
  artifact is labelled sample, and a production deployment refuses to serve it (FS-10 §2 v0
  note; the edge route answers `sandbox_artifact_on_prod`). `registry-v0` is the P-M2
  production source of record. Optional, so nothing already valid becomes invalid, and the
  enum widens additively when the P-M3 producer takes a value of its own. Authority:
  **Settled 2** above.
- Additive. `$defs.githubNodeId` widens to
  `^([A-Za-z0-9_-]{4,128}|MDEwOlJlcG9zaXRvcnk[A-Za-z0-9+/=]{1,96})$`, and gains the description
  that says why: the second alternative is the legacy repository node_id form that
  `registry-v0-record.v1` 1.1.0 already accepts, whose `=` padding the first alternative cannot
  express — so a record the curated registry accepts is publishable in this artifact. Pure
  widening; every value that validated still validates. Eleven files define this `$def` and all
  eleven move in one step, `registry-v0-record.v1` being the twelfth that already published the
  two-form pattern and therefore the model. It is NOT closed to that file's narrower first
  alternative (`R_[A-Za-z0-9_-]{6,118}`): that would tighten eleven files, which is a different
  instrument from this one.

### 1.2.0 — unreleased (2026-09-12)

- Additive. `source` admits a fourth value, `platform` — the P-M3 producer of record, the
  platform database rendered by the index-build job. The enum only widens and the member
  stays optional, so nothing that validated stops validating and `registry-v0`, `sample`
  and `fixture` keep exactly the meanings they had. This is the widening the member's own
  description reserved ("the enum widens additively when the P-M3 producer takes a value
  of its own"), and that description now says so and says what a reader may conclude from
  the value: the P-M3 producer writes `platform` in production and `fixture` in every
  other environment, so a synthetic plane is still declared as one and the production
  guard still refuses it. No second value was added — `dev` was considered and rejected
  for exactly that reason. Authority: **Settled 2** above, and ops decision D35 of
  2026-09-10, which authorises the P-M3 build.

### 1.2.1 — unreleased (2026-09-30; ops decisions D48 item 5 and D82 item 10)

- Wording. The description called the document "the second of the three cov-v1 inputs"; it now
  names the function as changed on 2026-09-30, and says that it reads no waiver list for a
  repository with no published record, since a waiver is published under a record's node id. No
  constraint moved. *(Wording of this entry adjusted 2026-10-12, ops decision D136: the function it named was published then under the next version name, and is `cov-v1` again from `coverage/cov-v1.ts` 1.2.0.)*

### 1.2.2 — unreleased (2026-10-01; ops decision D102 item 5)

- Wording. `revokedAt` said a revocation inside the cooling window "voids the waiver ab initio".
  Licence 1.0 §9 says otherwise: a Waiver gives permission from the moment it is recorded and
  vests nothing in its first 72 hours, and revocation never makes earlier permitted use unlawful.
  The description now says that a waiver revoked inside the window vests nothing and that use
  permitted before the revocation stays lawful. No constraint moved, and the coverage answer is
  unchanged.

### 1.2.3 — unreleased (2026-10-12; ops decision D136)

- Wording. The description names the coverage function once, `cov-v1`, where it named a second
  version "and `cov-v1` before it": the coverage function folded back into `cov-v1`
  (`coverage/cov-v1.ts` 1.2.0). No constraint moved.

### 1.3.0 — unreleased (2026-10-26; ops decisions D68 item 8 and D71 items 1 and 2; the recording-instant design, step S1; PS-2082) — **pre-release** change under versioning policy 5

- **The recording instant.** A waiver covers from the instant it is recorded, not from the
  administrator's click (D68 item 8): its public entry and its log evidence (its certificate's
  `issue` entry) are published, and the registry then appends a `record` entry to the log
  (`ct-segment.v1` 1.4.0). `grantedAt`'s description now says so: it is that entry's `ts`, and
  the 72 hours count from it. The decision instant is never published. An entry published before
  recording existed (a development plane's test grants only; a production plane holds none)
  keeps the grant's own instant, floored to the second.
- Additive. An optional `record` on each `waivers[]` entry, `{certId, issueSeq, recordSeq?}`: the
  waiver's certificate and its place in the log, by ids and sequence numbers only. With
  `recordSeq`, the entry there is the `record` entry whose `ref` is the `h` of the `issue` entry
  at `issueSeq` and whose `ts` equals `grantedAt`; a reader holding the log checks all three.
  `certId` is the route by which the company proves coverage with its own credential (D65 item 5).
- Additive. An optional top-level `recording[]`, emitted only when non-empty: the waivers whose
  evidence is public and which are not recorded yet, each `{wvrId, repoNodeId?, beneficiary,
  grantedBy?, record: {certId, issueSeq}, withdrawnAt?}`, with no `grantedAt` and no
  `coolingEndsAt`. An entry there covers nobody; the coverage function and the vesting generator
  read `waivers[]` alone. A waiver withdrawn before it was recorded stays there with `withdrawnAt`
  (its `revoke` entry's `ts`), as "withdrawn, never in force" (D71 item 2). A document with no
  waiver being recorded keeps the bytes it had.
- `revokedAt`'s description names its source: the `ts` of the certificate's `revoke` entry
  (D71 item 1). No constraint moved for it.
- **Pre-release, a tightening:** `grantedAt`, `coolingEndsAt`, `revokedAt` and `withdrawnAt` take
  the pattern `^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$`, whole UTC seconds. Every producer
  already writes that form (the platform's `PlaneReader.Instant` and `GeneratedAtRule.Format`, the
  website's index-build-lite and sample data, every example and vector here), so nothing
  published stops validating. Why: with every stored and published instant a whole second, a
  reader with a millisecond clock (the website, the edge) and one with a finer clock (the api)
  give the same answer at every boundary (the design's §3.8); the `cov-v1` vectors S1-01 to
  S1-04 pin it one millisecond either side.
- The beneficiary is one `$defs/beneficiary`, shared by `waivers[]` and `recording[]`. Its
  members and rules are unchanged.
- The spec owner's two questions of the design (§8, questions 6 and 7) are answered by the
  default the triage gave them (L2.6-64): an additive `record` kind and an additive `recording`
  member. A consumer pinned to 1.2.x with `additionalProperties: false` refuses a document that
  carries either; before the public launch nobody outside the build depends on that (policy 5),
  and no producer emits either member until the design's step S5.
- Examples: the main example's first waiver is recorded (`record` with `recordSeq` 3, the
  `record` entry `ct-segment.v1.example.json` now carries); a further example,
  `waiver.v1.recording.example.json`, shows `/waivers/all.json` with one recorded waiver, one
  waiver being recorded and one withdrawn before it was recorded.

### 1.4.0 — unreleased (2026-10-26; ops decisions D65 items 1 and 5 and D66 item 3; ORC-37 Slice W1, triage row L2.3-03; PS-2009)

- Additive. `beneficiary.display`, `masked` or `named`: whether the public entry names the
  company or masks it. The administrators choose per waiver at the grant, masked by default; a
  mask is lifted only with the company's documented agreement, and a published name is never
  masked again (D66 item 3; platform migration 0106, whose column holds the same two values).
- Additive, a loosening: a masked beneficiary carries neither `name` nor `domain`, so `name` is
  no longer required when `display` is `masked`. A named beneficiary (`named`, or `display`
  absent) still requires `name`, so every entry that validated still validates. Absent reads as
  `named`, because every entry published before this member existed names its company; the
  producer writes `display` on every entry from the slice that honours it (ORC-37 W4, PS-2012).
- `coId` on a masked entry, decided by the orchestrator's word of 2026-10-21T20:26Z on L2.3-03
  ("yes, but only for now"): it is kept, so `cov-v1` keeps matching a masked waiver on a
  development plane, and its description states the limit. D65 item 5 bars the shared company id
  on a masked public entry, because `/entitlements/{coId}.jws` (the verified domains) and
  `covered-organisations` (the name, when listed) re-identify the company; so no masked waiver is
  published on production while its entry carries `coId`. PS-2205 (after PS-1913 and W4) stops
  writing it, and `coId`'s description and the masked `cov-v1` vector W1-01 change in place
  (no second version before the launch, D136).
- The rule applies to `recording[]` entries too: they share `$defs/beneficiary`.
- The release gate stays where the records put it: no masked waiver on production before the
  licence carries masking (licence §2 and §9) and the other conditions of D65 item 5 hold
  (the triage's §7.2 gate names PS-2205 and PS-1913).
- Example: the main example gains a masked, recorded waiver. `cov-v1` vectors W1-01 (a masked
  waiver is matched by its company id) and W1-02 (a masked entry is not reached by a domain).

### 1.5.0 — unreleased (2026-10-26; FS12-018 and FS-12 §9.8 step 3, G7.8 and G10.4; FS-00 §6.2's dated amendment note of 2026-10-26; triage row L2.6-42, GLB:804; PS-2059)

- Additive. An optional `reviews` on each `waivers[]` entry: the `under-review` annotation of
  FS12-018 and FS-12 §9.8 step 3, the form the orchestrator's word of 2026-10-21T20:26Z on
  PS-2059 gives it: `reviews: [ { since, endedAt? } ]`, append-only, oldest first, at most one
  item open (no `endedAt`), whole-second instants as S1's, and no free text, reason or actor.
- The rules: absent until a steward opens the first review, so an entry never reviewed keeps its
  bytes; a review is opened only on a waiver past its cooling window (one still inside it is
  voided instead, FS12-019); a forward record writes `endedAt` on the open item; items are never
  removed or rewritten, and a later review appends a new item (annotation, never deletion,
  SEC-07). The schema holds `minItems` 1, the closed item shape, the instant pattern and at most
  one open item (`maxContains` 1); "only the last item can be open", "`since` not before
  `coolingEndsAt` or the previous `endedAt`" and "`endedAt` not before `since`" are stated for
  readers, because JSON Schema cannot compare instants.
- `cov-v1` and the vesting generator ignore it: coverage changes only through `revokedAt`. Vector
  UR-01 pins that a waiver under review still covers.
- Not on `recording[]` entries: a waiver being recorded is not past its cooling window, which
  starts only at recording.
- The frozen contract moves by FS-00 §6.2's dated amendment note of 2026-10-26, as the ruling
  requires (FS-00 §6: "changes require an FS-00 amendment note"); FS-12 §9.8's note of the same
  date says step 3 now has its field. The steward's act that writes it is PS-2060.
- Example: `waiver.v1.under-review.example.json`, a named, recorded waiver with one review ended
  and one open.

### 1.5.1 — unreleased (2026-10-26; ops decisions D66 items 2 and 3 and D71 item 1; the recording-instant design §3.10; the skeptic's pass over PS-2082, PS-2009 and PS-2059)

- Wording only; no constraint moved. `beneficiary.display` now says what D66 item 3 says first:
  public naming needs the company's documented agreement, at the grant as well as when a mask is
  lifted later (platform migration 0106 holds the same rule: nothing names a waiver without a row
  of `waiver_mask_lifts`). It also keeps D66 item 2's one exception to "nobody else": a disclosure
  the law requires.
- `revokedAt`'s description says where an entry published before recording existed takes its
  instant (the design's §3.10: the row's own value, floored to the second), as `grantedAt`'s
  already did. On a recorded entry it stays the `ts` of the certificate's `revoke` entry
  (D71 item 1).

### 1.5.2 — unreleased (2026-11-05; ops decision D65 item 5; the orchestrator's word of 2026-10-21T20:26Z on L2.3-03, after PS-1913 and ORC-37 W4; PS-2205)

- Wording only; no constraint moved. `beneficiary.coId`'s description says what 1.4.0 said would
  follow: only a named entry carries the company id, and a masked entry does not. 1.4.0 kept it on
  a masked entry "for now", so that `cov-v1` kept matching a masked waiver on a development plane.
  D65 item 5 bars the shared company id on a masked public entry, because `/entitlements/{coId}.jws`
  (the verified domains), `entitlements/domain-index.json` (a domain to its `coId`) and
  `covered-organisations` (the name, when listed) re-identify the company. The platform's
  index-build and the website's sample plane stop writing it in the same change.
- So `cov-v1` matches a masked waiver to no organisation, and a masked waiver covers a company only
  through the company's own waiver certificate (`POST /v1/coverage/waiver-certificate`,
  `openapi/edge-public.v1.yaml` 1.20.0, PS-1913), which names the waiver as the entry's
  `record.certId` names the certificate. The vectors W1-01 and W1-02 change in place (no second
  version before the launch, D136; `coverage/cov-v1.ts` 1.2.1 below): W1-01's masked entry carries
  no `coId`, and the company it waives, asking by its own id, is answered `no`, where it was
  `yes-via-waiver`; W1-02's masked entry drops its `coId` too.
- `beneficiary`'s own description says the same: a named beneficiary with no account and no
  verified domain still resolves by ULID, while a masked one resolves to no organisation, its
  company's coverage is answered from its own waiver certificate, and it carries neither `name`,
  `domain` nor `coId`.
- No constraint moves, as the orchestrator's note of 2026-10-26T13:01Z said of this change: a masked
  entry without `coId` has validated since 1.4.0, and one that carries it still validates.
- Example: the main example's masked entry drops its `coId`.

## entitlement-record.v1.json

### 1.0.0 — unreleased

- Initial publication. The decoded JWS payload: company wrapper, and the frozen
  entitlement object closed to additions inside `entitlements[]`.
- Vesting semantics recorded in the field descriptions: vested iff a version's publication
  date is on or before a window's term end, with `from` as provenance only.
- The company wrapper is **ratified** (2026-09-07; FS-00 §6.2 amendment note — see *Settled*
  above). Nothing in the file changed but its reconciliation note and the `x-psn.fsRefs`
  citation of the ratifying note: no property was added, removed or moved. 1.0.0 is amended
  in place because it is **unreleased** — nothing has been published against it; on a released
  version, policy 3 above makes a description fix a patch bump. There is one shape here, and
  there always was.

### 1.1.0 — unreleased (2026-09-08)

- Additive. `$defs.githubNodeId` widens to
  `^([A-Za-z0-9_-]{4,128}|MDEwOlJlcG9zaXRvcnk[A-Za-z0-9+/=]{1,96})$`, and gains the description
  that says why: the second alternative is the legacy repository node_id form that
  `registry-v0-record.v1` 1.1.0 already accepts, whose `=` padding the first alternative cannot
  express — so a record the curated registry accepts is publishable in this artifact. Pure
  widening; every value that validated still validates. Eleven files define this `$def` and all
  eleven move in one step, `registry-v0-record.v1` being the twelfth that already published the
  two-form pattern and therefore the model. It is NOT closed to that file's narrower first
  alternative (`R_[A-Za-z0-9_-]{6,118}`): that would tighten eleven files, which is a different
  instrument from this one.

### 1.1.1 — unreleased (2026-09-15; ops decision D42)

- Wording. `$defs.entitlement.lane` no longer says only `project` is purchasable: since D42 the
  buyer chooses Project, Portfolio or the Pass at checkout, and enabling a lane on the production
  rail still waits on the provider's written pre-clearance (COM-018, D18).
- Wording, correcting a latent ambiguity. `$defs.scope` described a Project's `repos[]` as "min 1,
  cap 50 declared repositories, COM-018". That conflated the PAID COVERAGE with the usage
  declaration — a tool writing the declaration into the scope would grant coverage for up to
  fifty repositories at a one-repository price, and cov-v1 would answer accordingly — and COM-018
  is the separate payment-account requirement, not a bound. The description now says the scope is
  coverage, that a Project bought under D42 names exactly one repository, and that a Pass buyer's
  named repositories never appear here; it cites D16, COM-020, ENG-029 and D42. The array bounds
  are unchanged, so every record that validated still validates.
- The same correction where it is not a schema. `coverage/vectors.json` VEC-02 and VEC-25 repeated
  the conflation ("matches a declared repository node_id", "the declaration is the scope"), and
  VEC-02 still called Project the only purchasable lane: both descriptions and both `fsRef`
  citations (`COM-018` → `D42`) are corrected, and no input, id or answer moved. `coverage/cov-v1.ts`
  carries the same stale wording in the doc comment of `Scope.repos` ("Declared repository
  node_ids … min 1, cap 50 — COM-018"). It is NOT edited: the module is mirrored byte for byte
  into the edge worker and its digest is published, so a comment edit would change both. The
  comment is superseded by this entry and kept as history until the function next changes (it did
  on 2026-09-30: `coverage/cov-v1.ts` 1.1.0).
- `examples/entitlement-record.v1.example.json`: the first term's Project scope names one
  repository (`R_kgDOAbc123`), so the example shows the shape a D42 Project writes.

### 1.1.2 — unreleased (2026-09-15; ops decision D44)

- Wording. `name` said that directory naming "defaults to unnamed" and that a browsable supporter
  directory lists opted-in payers. It now says what D44 item 5 decided: the member is present
  only when the payer asked to be listed (att-3 step 7, or a later recorded request); the
  covered-organisations list (`covered-organisations.v1`) names only such payers and shows every
  other payer as "Unlisted organisation"; and an unlisted payer's record still verifies at its own
  URL (VS-33). The member stays optional.
- Wording. `domains` adds that a verified domain resolves to its record whether or not the
  organisation is named (TRN-033; D44 item 5(f)). The domain index stays as it is: it is how
  coverage by domain is answered.
- No member, type, vector or answer changes.

### 1.1.3 — unreleased (2026-10-03; ops decisions D102 and D103 items 3–4)

- Wording. `name` cited the listing statement as "att-3 step 7". Until launch every versioned
  page stays v1 (D102 item 2), and the purchase acceptance is now att-1, which carries the card
  att-4 carried (D103 item 3); its optional public-listing statement keeps the number 7. The
  description now cites "att-1 step 7". No member, type, vector or answer changes.

### 1.2.0 — unreleased (2026-10-07; PS-1381, the orchestrator's answer 1 (a))

- `$defs.domain` (each element of `domains`) is a pattern instead of `format: hostname`. The two
  validators the contract set runs read that format differently: .NET's JsonSchema.Net refused
  every A-label (`xn--`) under RFC 5891's rule on hyphens in the third and fourth places, and ajv's
  `ajv-formats` admitted A-labels and a final dot. The pattern says what the api stores
  (`OrgDomains.cs`: the ASCII form only, never the Unicode one): labels of 1 to 63 letters, digits
  and hyphens, none beginning or ending with a hyphen, no final dot, and hyphens third and fourth
  only in a label beginning `xn--`. So a company that verified an internationalised domain can have
  it stated in its record, instead of the composer leaving it out. `ab--cd.example` stays refused.
- Additive for what .NET accepted: every domain .NET accepted still validates, and A-labels join.
  **Pre-release** where ajv's reading narrows: a final dot (`example.com.`), which ajv admitted and
  .NET refused, is refused by both now. Nothing has been published against this file (policy 5), and
  the signer (`EntitlementRecordValidation.IsHostname`) refused a final dot from the start.
- `maxLength` 253 is unchanged.

### 1.3.0 — unreleased (2026-11-17; ops decision D192 item 4, PS-2606)

- Additive. The record gains the OPTIONAL member `dissolution` `{ at, successorCoId? }`, present only for an
  organisation the commercial register shows dissolved, or absorbed by another in a merger, as two of the
  Association's stewards recorded it from the register extract (D192 item 4). `at` (a `date-time`, required) is when
  that act took effect on the platform; `successorCoId` (a `$defs.coId`) names a merger's successor registered on
  the platform. Closed (`additionalProperties: false`). No term moves to a successor, and cov-v1 does not read the
  member: coverage is still read from the terms and their dates alone. Every record that validated still validates.
  Nothing has been published against this file (policy 5), so the minor moves in place.

### 1.3.1 — unreleased (2026-12-08; att-1's optional statements left the card, PS-3045; PS-3772) — wording only

- A patch under policy 3, the same wording move as `covered-organisations.v1` 1.1.1. `name`'s description cited
  "att-1 step 7": since PS-3045 the acceptance att-1 carries no optional statement 7, and asking to be listed is its
  organisation's listing setting, recorded on its own. The description now reads "its organisation's listing setting,
  or a later recorded request; ops decision D44 item 5". Opt-in is unchanged: `name` is present only when the payer
  asked to be listed.
- No member, type, constraint, example or count changes; `x-psn` moved only its version.

### 1.3.2 — unreleased (2026-12-19; ops decision D48 item 5; the operator's words of 2026-12-18) — wording only

- A patch under policy 3. `$defs.scope`'s description said "a Pass covers every registered repository". A Pass
  covers every work under the licence (D48 item 5; licence 1.0 section 2 "or every work under these terms if it says
  so"), and `cov-v1` has answered so since 2026-09-30 (`yes-via-pass`, `pass-any-work`). The description now reads "a
  Pass covers every work under the Purpose Source License, whether or not it is in the Purpose Source registry". The
  operator asked that the words name the registry. A Portfolio still covers every registered repository of its
  owner, and the repositories a Pass buyer may name are still private and never appear here.
- No member, type, constraint, example or count changes; `x-psn` moved only its version. The platform mirrors this
  file by hash (`packages/contracts/schema-manifest.json`), so that pin moves with the platform's next re-mirror.

### 1.4.0 — unreleased (2026-12-23; ops decision D303; PS-4967) — pre-release

- **Pre-release (versioning rule 5): `vestedWindows` holds a term from its first day.** A renewal may be paid weeks before its
  term begins. Such a term is recorded from its first day, and until then the record states the running term. The
  description said "one element per paid, settled, unreversed term", which named no day.
- No member, type, constraint or example changes, and no byte of a signed record moves: no renewal has been paid yet. The
  platform mirrors this file by hash (`packages/contracts/schema-manifest.json`), so that pin moves with it.

## covered-organisations.v1.json

### 1.0.0 — unreleased (2026-09-15; ops decision D44)

- Initial publication. `/entitlements/covered-organisations.json`, beside the entitlement records
  and the domain index it is built from, rendered on the website at `/registry/organisations`:
  ONE LINE PER ORGANISATION that has a signed entitlement record with at least one term, ordered
  by `coId`, carrying the legal name the payer asked to be listed under or the fixed words
  `Unlisted organisation`, and every term with its `entId`, lane, scope, published status, dates
  and the certificate that attests it. It resolves URS OPEN-34 toward a complete list with names
  optional; the list publishes on the apex only after the counsel and comms sign-off OPEN-34
  names.
- NOTHING ELSE FITS ON A LINE. There is no member for an amount, a revenue band, a domain, a
  contact or a declaration, and every object is closed, so an unlisted line cannot leak one by
  accident. `listed` is never a default (WEB-130): `false` pins `name` to `Unlisted organisation`,
  and `true` forbids those words, so the two states cannot be confused in either direction.
- UNLISTED IS NOT ANONYMOUS, and the description says so: the ledger rows keyed by the same
  company id publish their amounts, an amount against the public schedule shows the band, and a
  verified domain resolves to the same id through the domain index (TRN-033: coverage is
  answerable regardless of naming).
- COMPLETENESS, CHECKABLE BY ANYONE. `completeness` publishes the counts a reader recomputes from
  other published artifacts, and the builder refuses a list whose counts disagree: the lines plus
  the entitlement records that carry no term equal the entitlement records; the lines holding a
  Project, Portfolio or Pass term are exactly the company ids on published `pool-in` rows; and
  every `pool-in` row's term is on the list, and every such term has its row. A refunded term
  keeps its line with status `void`, a charged-back term keeps it with `suspended`, and a
  donate-direct term has no `pool-in` row, which is why the second identity counts fee-lane lines
  only. `companiesCovered` is copied from `stats.json` beside `companiesCoveredRule`, because the
  real plane and the sample plane derive that counter differently, and only on the real plane
  does it equal the records.
- `certId` is the payment certificate attesting the term that is not superseded, or null. It is
  found through the `entId` a certificate record carries from `certificate-record.v1` 1.3.0.
- The example is the sample plane's list: six lines (two unlisted, one term suspended, one
  donate-direct term), eight entitlement records, two of them without a term, and five payer ids
  on `pool-in` rows.

*Dated note, 2026-10-01 (ops decisions D91 item 3 and D93 item 1): the direct donation route was
dropped before it opened, and the website's sample plane no longer carries a donate-direct term.
The example follows it, as it follows the sample list: five lines, seven entitlement records, two
of them without a term, five payer ids on `pool-in` rows, and `companiesCovered` 7. The schema is
not changed and its version does not move: `donation` stays in the lane enum, because removing a
value inside `v1` is not additive (versioning policy 1).*

### 1.0.1 — unreleased (2026-10-03; ops decisions D102 and D103 items 3–4)

- Wording. `listed` cited the listing statement as "att-3 step 7"; the purchase acceptance is now
  att-1, which carries the card att-4 carried (D102 item 2; D103 item 3), and its optional
  public-listing statement keeps the number 7. The description now cites "att-1 step 7". No
  member, type, example or count changes.

### 1.1.0 — unreleased (2026-11-16; PS-2962, with the platform rule of PS-2909) — **pre-release** change under versioning policy 5

- Minor, and **pre-release**: what two counts mean moves, so the change is not additive (versioning
  policy 1). It is made in place inside `v1`, with no later file (D136); no member, type or
  constraint moves, and every body that validated still validates.
- The two counts read the records that hold coverage. `entitlementRecords` is the signed
  entitlement records on the plane that hold coverage: every record except those whose only fact
  is a threshold registration, that is, records that hold no term (an empty `entitlements` array)
  and carry the record-level `thresholdRegistration` block (`entitlement-record.v1`). Such a
  record is published at its own URL like any other, because it carries the under-threshold
  answer and its proof, and it is in no count of this file; a record that holds a term and the
  block counts as any payer's does. `recordsWithoutTerm` follows: the waiver stubs among those
  records. Until this entry both counts took every signed record on the plane, a registrant's
  included; each description carries a dated *(Changed in place 2026-11-16)* marker saying so.
- So `lines` + `recordsWithoutTerm` = `entitlementRecords` still holds, and so does the rule
  `entitlement-records`, because the real plane's `companiesCovered` reads the same records.
- The example follows the rule: the sample plane's one registrant is in no count, so it carries
  six entitlement records, one of them without a term; its five lines and its `companiesCovered`
  of 7 are unchanged. The website's sample builder follows the same rule in its own change.

### 1.1.1 — unreleased (2026-12-08; att-1's optional statements left the card, PS-3045; PS-3772) — wording only

- A patch under policy 3. `listed`'s description cited "att-1 step 7" (set by 1.0.1, when the acceptance was renamed):
  since PS-3045 the acceptance att-1 carries no optional statement 7 — asking to be listed is its organisation's
  listing setting, recorded on its own — so the description now reads "its organisation's listing setting, or a later
  recorded request". What the member means does not move: `listed` is true only when the payer asked, and is never a
  default (WEB-130).
- No member, type, constraint, example or count changes; `x-psn` moved only its version.

### 1.1.2 — unreleased (2026-12-19; ops decision D48 item 5; the operator's words of 2026-12-18) — wording only

- A patch under policy 3, the same wording move as `entitlement-record.v1` 1.3.2. `$defs.scope`'s description now
  reads "a Pass covers every work under the Purpose Source License, whether or not it is in the Purpose Source
  registry" (it said "every registered repository"). What a listed term shows does not move: its scope object only.
- No member, type, constraint, example or count changes; `x-psn` moved only its version. Nothing mirrors this file
  by hash.

### 1.2.0 — unreleased (2026-12-23; ops order D-402; with `stats.v1` 1.5.0; PS-4996) — pre-release

- **Pre-release (versioning rule 5): `companiesCovered` = `entitlementRecords` has one exception.** While `/stats.json` waits
  for the day of the first transfer and stays as last published, `companiesCovered` is the figure of that published file.
  `companiesCoveredRule` says so, and the description's sentence on a list whose counts disagree names the case.
- No property, type, enum or rule changes, and every example keeps its bytes.

## purpose-licenses.v1.json

### 1.0.0 — unreleased (2026-10-24; FS-04 FS04-067, URS APP-061 and TRN-043)

- New. The columns of `purpose-licenses.csv`, the compliance export FS04-067 names: `GET
  /v1/orgs/{co_id}/exports/purpose-licenses.csv`, a file an organisation downloads from its own
  dashboard, behind its session, for an internal register or an auditor's request. FS04-067 makes
  the file "schema-stable (published in spec)", and no schema fixed its columns until now, which is
  why the exports screen offers no download. The file is never published, and nothing is served
  under this contract on production until the operator opens the export (ops decision D211 item 2).
  FS04-067's other file, the SBOM-compatible listing, has no contract here yet.
- ONE LINE PER ENTITLEMENT, THE LICENCES PAGE'S. The rows are every Entitlement the organisation's
  Licences page lists, which is what `GET /v1/orgs/{co_id}/entitlements` answers (FS04-073), a
  purchase not yet completed included, in the page's order: those with no term first, then by term
  start, latest first, then by `entId`. The thirteen columns are that list's members of the same
  names, its `term` block flattened: `entId`, `lane`, `repoNodeId`, `repoNameWithOwner`, `status`,
  `pendingSubstate`, `termStart`, `termEnd`, `graceEndsAt`, `autoRenew`, `scheduleVersion`, `band`
  and `sandbox`. `x-psn.csvHeader` names them in their order; they are the schema's properties in
  the same order, all required.
- NOTHING ELSE FITS ON A LINE. The list the file restates carries no amount (FS04-073, FS04-086), and
  neither does the file: no price, invoice, transaction, payer, person or coverage answer, and a line
  holds the header's columns and nothing else. Three members of the list are not columns:
  `weightClass`, a pricing input; `vestingSnapshotUrl`, an address of the api; and
  `openRenewalInvoice`, a financial document's ids, which only some roles are shown.
- THE FILE'S FORM. ASCII text with no byte-order mark, the header line first and every line ending
  with a line feed, as in the ledger's CSV twin; comma-separated and never quoted, because no
  admitted value holds a comma, a double quote or a line break; and no value begins with `=`, `+`,
  `-` or `@`, so no spreadsheet reads a field as a formula. An empty field is a value the row does
  not have, and an organisation with no Entitlement gets the header line alone. The file names no
  instant of its own, so two downloads made while the records stand still are the same bytes.
- THE SCHEMA DESCRIBES ONE LINE, as the record an RFC 4180 reader makes of it when it keys each field
  by its header name, every field as text. Each column states its form: the Entitlement id;
  `project`, `portfolio` or `pass`, the lanes the platform's record admits, without the retired
  `donation`; a repository id in either form GitHub has issued; `owner/name`; the dashboard's six
  statuses, which are not the published record's three; the four sub-states a buyer is shown, never
  the two stored holds; `YYYY-MM-DD` days; `true` or `false`; the Schedule's version and band
  tokens. Six rules join the columns: a Project names its repository, a Pass and a Portfolio name
  none, no name without its id, a sub-state only on a `pending` row, a term is both of its dates or
  none, and an `active`, `grace` or `suspended` row has a term.
- WHAT A ROW COVERS is in the description: a Project its one repository, a Pass any work under the
  licence, a Portfolio the registered repositories of one owner (not sold yet, and the Licences page
  names no owner for it). Of a `grace` or `lapsed` row that has a term, every part of the software
  made public on or before `termEnd` stays covered permanently (D12 as read by ops decision D50):
  the words the dashboard's lapse states carry (COM-044), so that a compliance reader does not
  remediate what stays covered.
- `x-psn.authoritative` is `false`: the file restates the platform's records, and the proof of
  coverage is the organisation's signed entitlement record and the coverage answer.
- Examples: `purpose-licenses.v1.example.csv` (an organisation's eight Entitlements: a card checkout
  awaiting payment, an invoiced Pass whose invoice lapsed unpaid, a held purchase refunded before
  its term, a suspended, two active, a grace and a lapsed term, the last with a repository's legacy
  id) and `purpose-licenses.v1.empty.example.csv` (an organisation with nothing to list).
  `check:examples` reads a CSV example from this version on: its first line must be the header the
  schema names, and every other line validates as a row (`scripts/lib/csv.mjs`).
- `check:purpose-licenses` (new) holds the header to the schema's properties, the examples to what
  the schema cannot state (the file's form, one line per Entitlement, the page's order), each of
  those rules to a planted file it must flag, and proves the contract refuses what a line must never
  hold (64 refusals, an amount, a payer, a coverage answer, the `donation` lane, the stored holds and
  a formula's first character among them) and admits what a real Licences page holds (17
  admissions). Each holds where `format` is asserted and where it is an annotation, as draft 2020-12
  has it by default, so a day's form rests on its pattern; only 30 February needs `format`.

- 2026-11-24, wording only: the description names the contract of FS04-067's other file,
  `purpose-licenses-cyclonedx.v1`, where it said that file had none here yet. No member, pattern,
  rule, example or count changed, so `specVersion` stays 1.0.0.

### 1.1.0 — unreleased (2026-11-27; PS-3380)

- Additive. `repoNameWithOwner` admits an owner with a double or a trailing hyphen. Its pattern
  becomes `^[A-Za-z0-9][A-Za-z0-9-]{0,38}/[A-Za-z0-9._-]{1,100}$`, the form `consent-campaign.v1`
  and `consent-request.v1` already hold for a repository's `owner/name` as GitHub gives it. GitHub
  refuses both hyphens in a login chosen today, and still serves older logins that carry them, with
  their repositories. The registry lists such a repository under the name GitHub gives it, so its
  line is one this file holds. An owner still begins with a letter or a digit and has at most 39
  characters. Every line that validated still validates, and the description says the rule.
- `check:purpose-licenses` admits `octo--org/x`, `octo-/x` and an owner of 39 characters, and still
  refuses `-octo/x` and an owner of 40 characters: 66 refusals and 20 admissions.

### 1.1.1 — unreleased (2026-12-19; ops decision D48 item 5; the operator's words of 2026-12-18) — wording only

- A patch under policy 3, the same wording move as `entitlement-record.v1` 1.3.2. The description's paragraph WHAT A
  ROW COVERS said that a Pass covers any work under the licence with words that did not say which registry the work
  may be missing from; it now says "whether or not it is in the Purpose Source registry". What a `pass` row carries
  does not move: it names no repository.
- No column, type, constraint or example changes; `x-psn` moved only its version. Nothing mirrors this file by hash.

### 1.1.2 — unreleased (2026-12-23; PS-5030) — wording only

- Wording only, a patch under policy 3: `x-psn.phase` no longer says that nothing is served under this contract on
  production. What it says of the export, that the operator opens it, stays. No member, value or constraint moves.

## purpose-licenses-cyclonedx.v1.json

### 1.0.0 — unreleased (2026-11-24; FS-04 FS04-067, URS APP-061 and TRN-043)

- New. The SBOM-compatible listing FS04-067 names beside `purpose-licenses.csv`: `GET
  /v1/orgs/{co_id}/exports/sbom`, a file an organisation downloads from its own dashboard, behind
  its session, saved as `purpose-licenses.cdx.json`, for the software composition and compliance
  tools it already runs. FS04-067 makes it "SBOM-compatible" and "schema-stable (published in
  spec)", and no schema fixed it until now, which is why the exports screen names the file and
  offers no download. The file is never published, and nothing is served under this contract on
  production until the operator opens the export (ops decision D211 item 2).
- THE LINES ARE THE CSV'S. The file is a CycloneDX 1.6 JSON document made from the same read as
  `purpose-licenses.csv`: one component for each of that file's lines, in its order, and no other,
  so what a line covers is what `purpose-licenses.v1` says. A component's `properties` are its
  line's thirteen fields in the header's order, each named `purposesource:` and the column, every
  value the CSV field's text, an empty one included. An organisation with no Entitlement gets a
  file whose `components` is empty.
- WHAT A COMPONENT SAYS. `bom-ref` is the line's `entId`; `type` is `application`, CycloneDX's type
  for a component no more specific type fits; the one licence is the expression
  `LicenseRef-PurposeSource-1.0`. Where the line names its repository by name, `group` and `name`
  are its owner and repository, `purl` is `pkg:github/{owner}/{name}` in lower case, and the one
  `vcs` reference is `https://github.com/{owner}/{name}`. Where it names a repository by its id
  alone, `name` is the id, with no `group`, `purl` or reference; on a Pass or a Portfolio, `name` is
  the `entId`. The repository's id stays the key: a rename moves the name, the purl and the address.
- NOTHING ELSE FITS IN THE FILE. No amount, price, invoice, transaction, payer, person or coverage
  answer, as in the CSV; no `metadata` (so no author, supplier, tool or timestamp) and no
  `serialNumber`, so two downloads made while the records stand still are the same bytes; no
  licence `licensing` block, which would name a licensee and a purchaser. The file is ASCII JSON,
  its members in the schema's order, indented by two spaces, ending with a line feed.
- THE COLUMNS ARE THE CSV'S RULES. Each field is held to its column's rule, copied whole from
  `purpose-licenses.v1` into `$defs` so that the file validates on its own, and so are that
  contract's six joining rules, read over the fields; a seventh rule has the owner, the purl and
  the address stand together, exactly when the line names its repository by name; that their values
  are that name's is the gate's to hold. Every member the profile admits is one CycloneDX 1.6 defines, in
  the form its JSON schema admits.
- Examples: `purpose-licenses-cyclonedx.v1.example.json`, the eight lines of
  `purpose-licenses.v1.example.csv`, and `purpose-licenses-cyclonedx.v1.empty.example.json`, the
  organisation with nothing to list.
- `check:purpose-licenses-cyclonedx` (new) holds the profile's column rules to
  `purpose-licenses.v1`'s, member for member, each example to its CSV twin (one component per line,
  in its order, each the line's image, and the file's form), each of those rules to planted
  profiles and files it must flag, holds the mapping's image of a repository renamed in mixed case
  to the profile too, and proves the profile refuses what the file must never hold (58 refusals: a
  timestamp, a supplier, an amount, a payer, a coverage answer, a licensee among them) and admits
  what a real listing holds (6 admissions), with `format` asserted and as an annotation.

### 1.1.0 — unreleased (2026-11-27; PS-3380)

- Additive, with `purpose-licenses.v1` 1.1.0. An owner with a double or a trailing hyphen is admitted
  in each of the four places the profile carries it: the field `purposesource:repoNameWithOwner`
  (`$defs.repoNameWithOwner`, still that contract's column member for member), `group`, the purl,
  `^pkg:github/[a-z0-9][a-z0-9-]{0,38}/[a-z0-9._-]{1,100}$` and still in lower case, and the `vcs`
  address. GitHub still serves older logins that carry those hyphens, and every line the CSV holds is
  a component of this file. An owner still begins with a letter or a digit and has at most 39
  characters. Every document that validated still validates.
- `check:purpose-licenses-cyclonedx` admits the components of `octo--org/x`, `octo-/x` and an owner
  of 39 characters, and the mapping's images of the first two. It refuses an owner that begins with a
  hyphen and one of 40 characters in each of the four places, one place at a time. So the gate has
  eight more refusals and three more admissions.

### 1.1.1 — unreleased (2026-12-23; PS-5030) — wording only

- Wording only, a patch under policy 3: `x-psn.phase` no longer says that nothing is served under this contract on
  production. What it says of the export, that the operator opens it, stays. No member, value or constraint moves.

## certificate.v1.json

### 1.0.0 — unreleased

- Initial publication. The certificate JWS payload profile, with the type/variant table
  enforced structurally.
- Funding truth enforced by the schema: an amount cannot appear without its currency and
  its kind, and a status certificate cannot carry an amount at all.
- Materiality enforced by the schema: the below-floor flag and a monetary figure are
  mutually exclusive.

### 1.1.0 — unreleased (2026-09-08)

- Additive. `$defs.githubNodeId` widens to
  `^([A-Za-z0-9_-]{4,128}|MDEwOlJlcG9zaXRvcnk[A-Za-z0-9+/=]{1,96})$`, and gains the description
  that says why: the second alternative is the legacy repository node_id form that
  `registry-v0-record.v1` 1.1.0 already accepts, whose `=` padding the first alternative cannot
  express — so a record the curated registry accepts is publishable in this artifact. Pure
  widening; every value that validated still validates. Eleven files define this `$def` and all
  eleven move in one step, `registry-v0-record.v1` being the twelfth that already published the
  two-form pattern and therefore the model. It is NOT closed to that file's narrower first
  alternative (`R_[A-Za-z0-9_-]{6,118}`): that would tighten eleven files, which is a different
  instrument from this one.

### 1.2.0 — unreleased (2026-09-10), **pre-release** change under versioning policy 5

- `claimKitVersion` and `claims.kitVersion` tighten from `^kit-[0-9]+\.[0-9]+$` to
  `^kit-[0-9]+$`. **This contract is the stale side of a disagreement about one string, and it
  is the side that moves.** The kit naming grammar is already decided — the P-M2 checkout plan
  of 2026-09-07, item 9: "the kit's identifier is `kit-1` (the `{family}-{n}` grammar shared
  with `att-1` and `ent-terms-1`) … FS-08's `kit-1.0` example is the older form". Every
  surface that publishes the string already carries `kit-1`: `claim-kit.v1.json` pins
  `^kit-[0-9]+$` on the document's own `kitVersion` and says it "is never reused and never
  renamed"; `kits/kit-1.json` and its vendored copy declare `kit-1`; and on the site the kit
  page, its raw artifact, the checkout attestation the buyer ticks and the entitlement terms
  all name `kit-1`. Only this file still demanded a dotted form, and because it is the file
  the signer validates a payload against **before** signing, no certificate could carry the
  version the buyer acknowledges: the signer refused every payload the site's own documents
  describe. Found by a dry run that had to substitute `kit-1.0` to get past it.
- Tightening rather than widening, deliberately: admitting both forms would publish two
  grammars for one identifier and leave a consumer to decide whether `kit-1` and `kit-1.0`
  are the same kit. There is one grammar.
- Permitted in place by policy 5 because **no certificate has ever been issued**, so this
  contract has no published artifact and no consumer to protect. `claims.kitVersion` moves in
  the same step as `claimKitVersion`: the embedded claim block's version and the payload's pin
  are the same string, and a file that tightened one and not the other would still refuse a
  payload built from its own example.
- `examples/certificate.v1.example.json` moves with it (`kit-1.0` → `kit-1`, both fields).
  FS-08 §8's two `kit-1.0` examples are the FS owner's one-line dated note, recorded
  separately; this entry does not touch the record.

### 1.3.0 — unreleased (2026-09-15; ops decision D44)

- Additive. The sponsor certificate, as the variant `sponsor` under the `supporter` type (D44
  item 6(d)): `variant` gains `sponsor` (after `donation`), `scope.kind` gains `none`,
  `amountKind` gains `sponsorship-paid`, and the supporter row of the type/variant table gains
  `sponsor`. Two new rules: a `sponsor` certificate has `typ: supporter`, `scope: {"kind":
  "none"}` with no `repos` or `org`, and no `band`, and an amount, where one is stated, is
  labelled `sponsorship-paid`; and scope kind `none` or the `sponsorship-paid` label implies the
  `sponsor` variant. The certificate attests a settled sponsorship — its tier, period and
  published use order — and covers nothing.
- A variant and not a type, because the type enum is frozen (FS08-010). `topup` is not reused:
  a top-up was a multiplier on a Purpose Fee that enters the fees account (COM-064), and
  sponsorship never enters that account (statutes Art. 6a(1), 6b).
- Not issuable yet: the sponsor certificate waits for the tax adviser's answer (LEG-094), and
  its claim wording comes in a later kit version, because the kit carries no sponsor variant.
- Wording (ops decision D44 item 7). `typ`, `variant` and the `topup` rule now say that `topup`
  is reserved: the voluntary multipliers were withdrawn before any sale, so no top-up
  certificate is ever issued. No enum value is removed.
- Every payload valid under 1.2.0 still validates and means the same: the new rules constrain
  only the new values. The existing example validates unchanged. The new
  `examples/certificate.v1.sponsorship.example.json` validates, and so does the same payload
  with a stated `sponsorship-paid` amount; the schema refuses a sponsor certificate with a band,
  with coverage, or with a `fee-paid` or `donation` amount, the variant under `license-status`,
  and scope `none` on an entitlement certificate.
- `check:examples` now validates further examples of one schema, named
  `{schema key}.{state}.example.json` beside the main one, and refuses an example file that
  belongs to no schema.

### 1.4.0 — unreleased (2026-10-06; ops decision D117 item 3)

- Additive. A top-level `associationSharePpm`, an integer from 0 to 1000000, on contributor
  payloads only. A contributor certificate states what the holder left to the Association
  through *All*, the designation form's first option (D117 item 3; D64 item 2). `categoryVotes` could not
  say it: its items are `{fund, sharePpm}`, and a share left to the Association has no fund.
- How the share adds up over a certificate that covers several projects and months. For
  each project in `scope.repos` and each locked month in `period`, the amount attributed to
  the holder's credit is the part of the project's `repo-pool` row that the month's
  Purpose-Points snapshot attributes to the holder (FS07-026's split). Contributors never
  receive money (D15): the amount is only the weight. Each project-month weighs by that
  amount, so the value is the fraction of the holder's credited amount in the period that the
  holder left to the Association, rounded down. A project-month with no designation of the
  holder's in force counts in the divisor only. The value states the holder's recorded
  designation and does not say that it routed money (Calculation Rules Nr. 26; D27). It is
  absent when the period attributes no amount to the holder's credit in the projects shown,
  because then there is nothing to weigh.
- The bound. `associationSharePpm` plus the sum of `categoryVotes[].sharePpm` never exceeds
  1000000. JSON Schema cannot express a sum across members, so the signer enforces it, as the
  manifest parser enforces `purpose-yml.v1`'s sum of manual splits. Rounding each value down
  keeps the bound true by construction.
- Wording on an existing member. `categoryVotes[].sharePpm` gets the meaning the record left
  open (the orchestrator's note of 2026-10-04 to Conductor, §2 item 4): a share of the same
  amount, weighted in the same way, stating a recorded designation. `categoryVotes` now says that a category is named only
  when a verified transfer in the period shows it received money (D64 item 2; D117 item 3).
  No certificate has ever carried `categoryVotes`, because every contributor row leaves it
  NULL until a reader of verified transfers exists. So no published value changes meaning.
- One new rule: a payload that carries `associationSharePpm` has `typ: contributor`. It
  constrains only the new member. A statement on a project's certificate of an
  administrator's *All* would be its own change.
- Every payload valid under 1.3.0 still validates and means the same. The new
  `examples/certificate.v1.contributor.example.json` validates: an annual certificate over two
  projects that names no category and states 600000 ppm left to the Association. The schema
  refuses the member on a supporter certificate, and refuses a value outside 0 to 1000000.

### 1.5.0 — unreleased (2026-10-07; PS-1302's question, answered 1)

- Additive. `subId` admits GitHub's legacy user and repository node ids, padding included:
  `MDQ6VXNlcj[A-Za-z0-9+/=]{1,96}` (`04:User` + the number) and
  `MDEwOlJlcG9zaXRvcnk[A-Za-z0-9+/=]{1,96}` (`010:Repository` + the number), beside the two
  alternatives it had. A legacy user id is padded with `=` whenever the number has 1, 3, 4, 6, 7 or
  9 digits, and legacy ids are standard base64, so `+` and `/` occur too; before this change such a
  person, often a long-standing contributor, could not be named by any certificate.
- Every payload valid under 1.4.0 still validates and means the same.

### 1.6.0 — unreleased (2026-10-13; ops decision D115 item 3) — **pre-release** change under versioning policy 5

- Minor, and **pre-release**: a new `allOf` rule refuses `purposePoints` and `percentileBand` on a
  payload with `typ: contributor`. D115 item 3 keeps points and ranks private to the holder
  (FS04-051; D64 questions 42 and 43), and the privacy notice's §7 (slice P19, website PR #45)
  tells a contributor that their certificate never carries their points or a percentile band.
  Until this entry both members said "contributor payloads only", so a producer could have put
  them on a contributor certificate and no schema check would have failed.
- Tightening, permitted in place by policy 5 before the public launch. The platform's issuer has
  never written either member (its participation test lists both among the members a contributor
  certificate never carries), so no certificate it signed is refused. No member or enum value is
  removed; the two members' descriptions now say they are never on a contributor certificate, and
  since they were described for contributor payloads only, no other type uses them.
- Every example still validates and means the same: none carries either member. The schema refuses
  `examples/certificate.v1.contributor.example.json` with `purposePoints`, or with `percentileBand`,
  added.

### 1.7.0 — unreleased (2026-10-23; ops decision D181)

- Additive. A top-level `volunteer`, `{ "const": true }`, on contributor payloads only. D181 lets a
  holder answer, in their account, whether they work on the projects as a volunteer, are paid for it,
  or prefer not to say; each contributor certificate is signed in the words of the answer of its day:
  the volunteer words of its kit's contributor variant ("Certificate for volunteering on software that
  supports charities") when the answer was Volunteer, the contributor words ("Certificate for
  contributing to software that supports charities") for every other answer and for no answer
  (`claim-kit.v1.json` 1.3.0). The member is what the certificate signs about that choice, so the
  words are fixed with the certificate and a verifier, the verify page and the renderer all read the
  same fact.
- ONE ENCODING OF THE CONTRIBUTOR WORDS: the member is absent. Paid, Prefer not to say and no answer
  all give a payload without it, so a certificate issued without the answer has exactly the bytes
  it had before 1.7.0, and `false` is refused. Paid is never signed.
- What it states: the holder's own statement, which Purpose Source does not check. It says nothing
  about money: no contributor is paid from Purpose Fees, whatever the answer (D122). It is signed
  once and never changes; a certificate in the other words is a new certificate that `supersedes`
  the old one (CERT-046).
- One new rule: a payload that carries `volunteer` has `typ: contributor`. It constrains only the
  new member.
- Wording on an existing member. `categoryVotes` said which category funds the contributor
  "directed", in the words D181 item 3 retires on contributor certificates; it now says the member
  states the holder's recorded designations, never money the holder received, gave or directed.
  No constraint moved. `fsRefs` gain D181.
- Every payload valid under 1.6.0 still validates and means the same, and
  `examples/certificate.v1.contributor.example.json` keeps its bytes. The new
  `examples/certificate.v1.volunteer.example.json` is that payload with `"volunteer": true` (and its
  own id). The schema refuses `volunteer: false`, a non-boolean value, and the member on a supporter
  or a sponsor certificate; 1.6.0 refuses the member, so this version lands before any signer
  writes it.

### 1.8.0 — unreleased (2026-11-11; FS05-121, PS-1920)

- Additive. `factRefs` gains `regId`, one `reg_` id on the pattern every other id here has: the
  threshold registration a `license-status` `under-threshold` certificate attests. FS05-121 gives a
  confirmed registration that certificate, and FS08-012 has every issuance reference its recorded
  fact by immutable id. A registration's fact is its own `reg_` row (FS05-120's registry record),
  which is no entitlement, waiver, ledger row or snapshot, so before this entry no member could
  carry it, and a certificate that cites no fact is the anticipatory one CERT-004 forbids.
- No other member, rule or enum moves. Every payload valid under 1.7.0 still validates and means
  the same, and every example keeps its bytes.

### 1.8.1 — unreleased (2026-11-16; ops decision D218 item 8)

- Wording on an existing member. `claims` said that corporate types embed the kit as an integral
  page with the binding statement on the certificate face (CERT-053). Buyers keep their own words
  (D218 item 8): the kit's company sentences stay published as optional ready-made sentences that
  bind nothing, so a payment or status certificate encloses no kit page and prints a non-binding
  line where the binding statement stood. The description now says so, and that only a contributor
  certificate encloses its kit. No constraint moved; `fsRefs` gain D218.
- `examples/certificate.v1.example.json`, a payment certificate, carries no `claims` block: its
  `binding` was the sentence a buyer's certificate no longer prints. Every payload valid under 1.8.0
  still validates.

### 1.9.0 — unreleased (2026-11-27; FS08-037, PS-190) — **pre-release** change under versioning policy 5

- **Pre-release, a tightening.** `iss` takes at most 128 characters, `verify` at most 2048, and
  `amountMinor` at most 9007199254740991 (2^53 − 1). Before this entry none of the three had a
  bound.
- Why. FS08-037 prints the whole compact token on the certificate, so a member without a bound is
  one whose share of the printed token nobody can state. `iss` and `verify` are written by the
  issuer from its own origin (and, for `verify`, the certificate's id), never from anything a
  subject supplies, so their bounds cost nothing real: the production issuer is 29 characters, the
  sandbox issuer 37, and a production verify address 64. `amountMinor`'s bound is the largest
  integer I-JSON admits (RFC 7493 §2.2): the payload is canonicalised with RFC 8785, which writes
  every number as an IEEE 754 double, so a larger amount could not be signed as the integer it is.
- What did not move. `iat`, `impactMinor` and `purposePoints` still carry no maximum, the digits of
  `scheduleVersion`, `claimKitVersion` and `claims.kitVersion` no count, and the lists of `claims`
  and its `translations` no length, so a valid payload still has no longest token. No rule or enum
  moves.
- Every example keeps its bytes and still validates. `scripts/check-examples.mjs` holds the three
  bounds to planted documents, each one edit from `examples/certificate.v1.example.json`: it
  refuses an issuer of 129 characters, a verify address of 2049 and an amount of 2^53, with and
  without `format`, and admits each member at its bound.

## certificate-record.v1.json

### 1.0.0 — unreleased

- Initial publication. The public verify record. Field names and shapes are
  byte-authoritative — passthrough consumers render them verbatim.
- `ct: null` is modelled explicitly, because signed-but-unlogged must be representable:
  that state is what a rogue issuance looks like, and a verifier has to be able to see it.

### 1.1.0 — unreleased (2026-09-08)

- Additive. Optional `source` — `registry-v0` | `sample` | `fixture` — the envelope's plane
  label. `sample` and `fixture` declare a NON-PRODUCTION plane: a page rendering such an
  artifact is labelled sample, and a production deployment refuses to serve it (FS-10 §2 v0
  note; the edge route answers `sandbox_artifact_on_prod`). `registry-v0` is the P-M2
  production source of record. Optional, so nothing already valid becomes invalid, and the
  enum widens additively when the P-M3 producer takes a value of its own. Authority:
  **Settled 2** above.
- Additive. `$defs.githubNodeId` widens to
  `^([A-Za-z0-9_-]{4,128}|MDEwOlJlcG9zaXRvcnk[A-Za-z0-9+/=]{1,96})$`, and gains the description
  that says why: the second alternative is the legacy repository node_id form that
  `registry-v0-record.v1` 1.1.0 already accepts, whose `=` padding the first alternative cannot
  express — so a record the curated registry accepts is publishable in this artifact. Pure
  widening; every value that validated still validates. Eleven files define this `$def` and all
  eleven move in one step, `registry-v0-record.v1` being the twelfth that already published the
  two-form pattern and therefore the model. It is NOT closed to that file's narrower first
  alternative (`R_[A-Za-z0-9_-]{6,118}`): that would tighten eleven files, which is a different
  instrument from this one.

### 1.2.0 — unreleased (2026-09-12)

- Additive. `source` admits a fourth value, `platform` — the P-M3 producer of record, the
  platform database rendered by the index-build job. The enum only widens and the member
  stays optional, so nothing that validated stops validating and `registry-v0`, `sample`
  and `fixture` keep exactly the meanings they had. This is the widening the member's own
  description reserved ("the enum widens additively when the P-M3 producer takes a value
  of its own"), and that description now says so and says what a reader may conclude from
  the value: the P-M3 producer writes `platform` in production and `fixture` in every
  other environment, so a synthetic plane is still declared as one and the production
  guard still refuses it. No second value was added — `dev` was considered and rejected
  for exactly that reason. Authority: **Settled 2** above, and ops decision D35 of
  2026-09-10, which authorises the P-M3 build.

### 1.3.0 — unreleased (2026-09-15; ops decision D44) — pre-release

- **A pre-release change under versioning policy 5, not an additive one.** What moved: `jws`
  leaves the unconditional `required` list and is required on every record except a status-only
  one; `disclosure` (`full` | `status-only`), `entId` and `jwsSha256` are added; a record with
  `disclosure: "status-only"` must carry `jwsSha256` and may not carry `sub`, `band` or `jws`;
  `variant` gains `sponsor`; `scope.kind` gains `none`; and a `sponsor` record is never
  status-only.
- Why. The public record republished the subject's display name and the full signed token for
  every certificate, including the certificate of a corporate payer that never asked to be
  named, which FS08-061 and CERT-060 make private by default (D44 item 5(e)). A status-only
  record publishes the status and proves itself by the SHA-256 the transparency log already
  carries, so a holder that shows its own signed certificate can prove this record is its
  record. An absent `disclosure` reads as `full`; a consumer switches on the member and never
  infers it from a missing field.
- Why policy 5 and not a new file. A reader that expects `jws` on every record breaks, which
  rule 1 does not allow inside v1. Rule 5 allows it before first publication, and every
  condition holds: no certificate record has been published on the apex and none exists outside
  the sample plane, whose records are fixtures; every record valid under 1.2.0 still validates
  and means the same; and the record already knew an absent `sub`, the tombstone after an
  erasure request (CERT-045).
- `entId` is the Entitlement term a payment certificate attests (the payload's
  `factRefs.entId`). It is already public on the ledger rows and in the signed entitlement
  record; carrying it here lets the covered-organisations list (`covered-organisations.v1`) name
  each term's certificate without decoding a token.
- The `sponsor` values mirror `certificate.v1.json` 1.3.0. A sponsor's record is never
  status-only, because undisclosed support is prohibited (statutes Art. 6b(3)).
- Wording (ops decision D44 item 7). `typ` gains a description: `topup` is reserved — the
  voluntary multipliers were withdrawn before any sale — so no top-up certificate is ever
  issued. No enum value is removed.
- The readers that assumed `jws` or `sub` on every record move in the same wave: the website's
  verify island and verify page, the edge verify route's record type, and the platform's plane
  reader and trust renderer.
- New example `examples/certificate-record.v1.status-only.example.json`; its `jwsSha256` is a
  placeholder. The existing example validates unchanged.

### 1.3.1 — unreleased (2026-10-06; ops decisions D115 and D116)

- Wording. `disclosure` described `status-only` as a corporate record only. Since D115 (plan
  correction 11, slice P03) a person's certificate is status-only too unless its holder chose full
  display, and the platform's trust renderer already withholds a person's `scope` on such a record
  as well as `sub`, `band` and `jws` (`ArtifactRenderer.Trust.cs`, the branch that keeps `scope`
  only for a company). The description now says both: a company's status-only record keeps its
  `scope`, a person's carries none, because the projects a person was credited on identify them.
  `contributor-page.v1` relies on it: an anonymous page lists a person's status-only certificates,
  and their records must not name the projects. No constraint moved (`scope` was and stays
  optional), and every record valid under 1.3.0 is valid and means the same.

### 1.4.0 — unreleased (2026-10-23; ops decision D181)

- Additive. A top-level `volunteer`, `{ "const": true }`, copied from the signed payload's member
  (`certificate.v1.json` 1.7.0): present exactly when the certificate carries it, on a contributor
  record and on nothing else (a new `allOf` rule ties it to `typ: contributor` and constrains only
  the new member). It tells the verify page that the certificate is a certificate for volunteering,
  so the page names the certificate as its own face does; one certificate with two names would read
  as a forgery.
- ON FULL AND STATUS-ONLY RECORDS ALIKE. Every contributor certificate starts private and is drawn
  status-only (D160), so a volunteer who keeps their certificate private would otherwise never see
  its name verified. On a status-only record the member identifies nobody: the record carries no
  `sub` and, for a person, no `scope` (1.3.1), and it is unlisted. The holder's screen and the
  privacy notice say that it becomes public with the record.
- It is the holder's own statement, which Purpose Source does not check, and it says nothing about
  money. It is dropped on an erasure tombstone with the subject fields (CERT-045). `false` is
  refused: absence means the contributor words, as on the payload. `fsRefs` gain D181.
- Every record valid under 1.3.1 still validates and means the same, and both existing examples keep
  their bytes. The new `examples/certificate-record.v1.volunteer.example.json` is a person's
  status-only contributor record with `"volunteer": true`, for the payload of
  `examples/certificate.v1.volunteer.example.json`; its `jwsSha256` is a placeholder. The schema
  refuses `volunteer: false` and the member on a supporter record, and admits it on a full
  contributor record.

### 1.4.1 — unreleased (2026-10-27)

- Description only. `disclosure`'s `status-only` names a third case: the record of a waiver's certificate
  (`license-status`, variant `waiver`) whose waiver's public entry masks its company (`waiver.v1`
  `beneficiary.display` `masked`), or that no waiver on record names (ops decision D66 item 3). Such a
  record carries no `sub`, no `band` and no `jws`, and keeps its `scope`, as a company's status-only
  record does. The schema already admitted it; every record valid under 1.4.0 validates and means the
  same, and every example keeps its bytes. (PS-2012, ORC-37 Slice W4; the orchestrator's reading R3.)

## certificate-policy.v1.json

### 1.0.0 — unreleased

- Initial publication. The one published enumeration of every certificate class, its
  variants, and the exact claims each permits and prohibits — the artifact form of the
  published-policy obligation (COM-084, FS08-011).
- `classes[]` is the **issuable** set at the phase named in `phase`, and a class that
  cannot be issued is in `notIssuable[]` instead. There is deliberately no "unavailable"
  flag inside `classes[]`: a reader who reads only that array must not be misled about what
  can be issued.
- The frozen `typ` tokens are carried as tokens, with the human name beside them in `name`.
  The prose name of a class and its machine token differ on purpose — the token is frozen
  by the architecture chapter and is never renamed to match a page.
- `notIssuable[].typ` is nullable, and the null case is the load-bearing one: a class with
  no token in the frozen enum cannot be issued by construction, which is a stronger
  guarantee than a policy sentence about it.
- `claimKitVersion` is nullable because no kit document is published yet. Null is a fact,
  not a gap: a payload cannot pin a version that does not exist.

### 1.1.0 — unreleased (2026-09-15; ops decision D44)

- Additive. `$defs.certClass.kitVariant` gains `sponsor`; `$defs.variant.variant` gains
  `sponsor`, the sponsor certificate under the supporter class (`supporter.sponsor`, mirroring
  `certificate.v1.json` 1.3.0); and a variant may carry its own optional `kitVariant` where a kit
  variant other than its class's governs its claims — absent means the class's. A policy lists
  `supporter.sponsor` as not issuable until the tax adviser has answered (LEG-094), and the kit
  variant it names is carried by the later kit that publishes the sponsor certificate's words,
  not by the kit in force.
- Wording (ops decision D44 item 7). `$defs.typ` says that `topup` is reserved and never issued:
  the voluntary multipliers were withdrawn before any sale. No enum value is removed.
- The existing example validates unchanged.
- Example wording (2026-09-16; ops decision D44 item 7). The example's `topup` entry still said
  the top-up lane was a later phase; it now says the type is reserved and never issued because
  the multipliers were withdrawn before any sale, as the policy the website publishes says. No
  schema change.

### 1.2.0 — unreleased (2026-11-14; ops decisions D115, D212 and D218 item 8, the operator's word on the contributor class)

- Additive. `$defs.certClass.kitVariant` gains `contributor`, the claim-language kit's contributor
  variant (`claim-kit.v1`'s `variants.contributor`, with its volunteer word set), so that the
  contributor participation certificate can be listed in `classes[]` once it is issuable. No enum
  value is removed, and a document valid under 1.1.0 is valid under 1.2.0.
- The example is the policy amended in place: `phase` P-M3, `claimKitVersion` `kit-1`, and
  `contributor.participation` moved from `notIssuable[]` to `classes[]`, issuable on an attribution
  record that credits the contributor for a closed year. The steward certificate and the other
  entries of `notIssuable[]` are unchanged. `policyVersion` stays 1: until the public launch the
  policy is amended inside its v1 document and its counter does not move (rule 5; ops decisions
  D136 item 1 and D218 item 8).
- Wording. `policyVersion`'s description says so: it is incremented when a permitted or prohibited
  claim changes from the public launch, and stays 1 before it. The schema's own description ends the
  same way: the policy changes only when the rule it encodes changes, which `policyVersion` counts
  from the public launch.
- Wording (2026-11-18; ops decision D218 item 8, buyers keep their own words). Only a contributor
  certificate encloses the claim-language kit and binds its holder to it; a payment or status
  certificate binds no kit text. `binding` says which certificate prints the CERT-053 statement,
  `permitted` that the kit is binding on a contributor certificate and optional on a payment or
  status certificate, `prohibited` that it binds only a contributor certificate's holder,
  `kitVariant` that the variant words the class and only the contributor variant binds its holder,
  and the schema's own description that a holder reads what the kit offers or requires. No
  constraint moved: this entry is completed in place rather than followed by a patch release.
- Wording (later on 2026-11-18; ops decision D218 item 8). `kitVariant` says the `status-only`
  variant offers coverage-status wording only, where it said the variant permits that wording
  exclusively. No constraint moved, and the entry stays completed in place.
- Example wording (2026-12-19; ops decision D48 item 5; the operator's words of 2026-12-18). The example's payment
  certificate permitted the claim that it "names the scope the certificate records: … or every registered repository
  for a Pass"; it now ends "or every work under the Purpose Source License for a Pass", as the policy the website
  publishes says (website `src/data/certs/policy.json`). `getCertificatePolicy`'s example in
  `openapi/edge-public.v1.yaml` 1.32.1 says the same. No schema change.

*Dated note, 2026-12-23 (PS-5030): the example, which is the policy the website publishes, loses three sentences about the
present: that no waiver has been granted, that no size registration can be recorded and that no ledger row exists. The
conditions themselves stay word for word. No permitted or prohibited claim moves, `policyVersion` stays 1, and the schema does not change.*

## claim-kit.v1.json

### 1.0.0 — unreleased (2026-09-08)

- Initial publication. The claim-language kit: the exact wording an organisation may use to
  describe a certificate publicly, the framing that is contractually excluded, and the
  binding statement printed on the certificate face (CERT-050…053, FS08-070). The document
  itself is `kits/kit-1.json`, published at `/kits/v1`; this is the contract `check:kits`
  validates it against.
- THE PERMITTED WORDING IS A PATTERN with braced placeholders, never a filled-in claim, and
  the filled-in form is refused the only way a document-wide rule can be: no currency figure
  may appear anywhere in a kit (`check:kits`). A figure here would be a number about one
  organisation's purchase, sitting in a document the renderer embeds into every certificate.
- The exclusive-verification sentence is pinned by a `pattern` on every permitted pattern
  (CERT-027), and `check:kits` asserts the same sentence against `spec.config.json` — so the
  literal in the schema and the configured host cannot drift apart.
- The three prohibitions FS-08 §8 names are REQUIRED MEMBERS of every variant's list, as
  three `contains` clauses. The prohibition list is the half of a kit a later edit is most
  likely to shorten, and those three are the framings that were examined and rejected.
- Exactly two variants, and the set is closed: `supporter` for the payment class and
  `statusOnly` for the licence-status class — the same two classes
  `certificate-policy.v1.json` distinguishes with its `classes[].kitVariant` tokens
  `supporter` and `status-only`. The keys here are camelCase, like every other key in this
  contract, so a consumer joining the two files maps the policy's `status-only` onto
  `statusOnly` rather than indexing the object with the token. `statusOnly` permits
  coverage-status wording exclusively: an organisation covered by a waiver funded nothing, so
  supporter or impact phrasing on its certificate would be false rather than merely vague
  (CERT-052, MKT-034). *(Corrected the same cycle: as first written, this entry and the
  schema's own `variants` description called the two keys the same tokens the policy uses,
  which is true of `supporter` and false of `statusOnly` — and it read as integration guidance
  in a public repository. The keys did not change; the sentence now states the mapping.)*
- NO DONATION-LANE VARIANT, and the description says so rather than leaving the absence to be
  read as an oversight: the donate-direct lane is not operable at this phase, so a kit for it
  would govern claims nobody can make. Adding one later is additive.
- `appliesTo` names the classes a variant governs, and what a variant does NOT cover is stated
  in its own `permittedNotes` rather than left to a reader to notice. Which classes can be
  issued at all is the certificate policy's answer and not this schema's: a class that policy
  records as issuable which no kit variant covers is a gap for the next kit version to close,
  never a licence to invent wording. `license-status.under-threshold` is that case today — its
  recording surface does not exist, so no such certificate has been issued, and the pattern it
  would need is a question for the plan's owner (PS-272). *(Corrected the same cycle: the
  description first justified every absence as a class "the certificate policy records as not
  issuable", which the policy example refutes for exactly that variant.)*
- `binding` is a `const`, not a length rule. FS-08 §8's sentence is what makes the kit
  contractual, and a paraphrase on one certificate with the original on another would leave
  two different bindings in the field.
- `optionalClauses` is required and may be empty. An empty array states that a variant permits
  nothing beyond its pattern, where an absent key would leave a reader deciding whether
  silence meant permission.
- `publishedAt` is required and nullable: null until the document is first published at its
  permalink on the apex, after which the text is immutable and a change is a new kit at a new
  URL (D32, FS01-121). `translations` is empty for a related reason — a rendering nobody has
  approved would be a builder's own translation of a legal constraint, so German and French
  ship at P-M3, each marked as an approved rendering, with English controlling (CERT-056).
- No `generatedAt`. The document is authored rather than generated and holds no counters, no
  subject data and no batch timestamp, so there is nothing for one to date. Recorded here as a
  decision for the same reason `badge.v1.json`'s absence is (open question 3).
- The example IS a published kit, byte for byte, and `check:kits` refuses one that has drifted
  from every document in `kits/`. Kit wording is claim language; a drifted example is the file
  somebody copies into a press release. Same precedent as `category-menu.v1.example.json`.

### 1.1.0 — unreleased (2026-10-12; ops decisions D44, D103 item 3 and D136) — **pre-release** change under versioning policy 5

- The shape of ops decision D44 (2026-09-15) replaces 1.0.0's, in place. D44's shape was first
  published as a second schema file beside this one, with a second kit as its document. Under
  D136 nothing public gets a second version before the public launch, so this file takes that
  shape; the second schema file, its example and its kit are deleted; and `kits/kit-1.json`
  takes the second kit's text, as D103 item 3 decided (the claim kit v1 is the second kit's
  text). No kit under either shape has been published (`publishedAt` is null on every one),
  which is what policy 5 asks.
- What 1.0.0's shape had and this one drops: one `permittedPattern` and its `optionalClauses` per
  variant, a closed set of two variants, translations carrying the permitted wording themselves,
  and "we give back" as a required prohibition on every variant — while D44 permits a
  give-something-back line tied to the pledge, several lines, share templates, named rules and a
  coverage badge.
- THE MONEY LINE IS THE PLEDGE OR NOTHING. `pledge.text` is the only place a kit says where a
  Purpose Fee goes, and a line reaches it only through the `{pledge}` placeholder. `check:kits`
  asserts that the text appears exactly once in the file; its byte-equality with the canonical
  pledge of statutes Art. 5(5) is held by the publishing repository's tests, because JSON Schema
  cannot hold it and this repository does not carry the pledge. `pledge.text` must start
  `100% of net Purpose Fees ` (ops decision D114, 2026-10-05; it had been `100% of net Purpose
  Fee proceeds `), and the length bounds (200 to 600) hold the pledge, 424 characters.
- EVERY CLAIM ENDS WITH THE ONE VERIFICATION SENTENCE (CERT-027): every line whose `use` is
  `base`, `line` or `gated`, and every template (`$defs.claimText`). A `clause` is words added
  inside a line and carries none. The document states the sentence once in `verify`, and
  `check:kits` asserts it against `spec.config.json`.
- THE SUPPORTER RULES ARE NAMED BY ID, and the ten ids D44 fixes are required as `contains`
  clauses, so a later edit cannot quietly drop one. The FS-08 §8 reviewer phrases "we support
  charity" and "any unquantified social-impact framing" stay required members of the supporter's
  `prohibited` list; "we give back" leaves that list, which is the point of D44, and stays
  required on `statusOnly`, whose lines may carry no `{amount}`, `{band}`, `{pledge}`, `{tier}` or
  `{figure}`, no "give something back" and no "Purpose Fee", and which has no templates.
- A BADGE IS A COVERAGE BADGE. Its text is pinned to `Purpose Source · {lane} Entitlement ·
  {status}` on the supporter variant and `Purpose Source · waiver · {status}` on the status-only
  one, and the supporter badge requires the EU consumer notice.
- A GATED LINE IS CLOSED IN THE DOCUMENT. Its gate names the fact the holder checks on the public
  record (`figure-issued-after-disbursed-row`) and its `state` is the `const` `closed`: a
  published kit never opens a gate by editing itself.
- `supporter` and `statusOnly` are required; `sponsor` is OPTIONAL. kit-1 carries no sponsor
  variant, because the sponsor certificate's wording waits for the tax adviser's answer
  (LEG-094). The schema already fixes what a sponsor variant may never carry — `{pledge}`,
  `{lane}`, `{band}`, `{categories}`, `{figure}`, "give something back", "Purpose Fee:", a
  template or a badge — so the kit that publishes those words needs no schema change.
- `appliesTo` keeps 1.0.0's type grammar, `topup` and `x2|x5|x10` included, and adds the `sponsor`
  variant token. The grammar names tokens and grants nothing: the `topup` type is reserved and
  never issued since D44 item 7 withdrew the multipliers before any sale
  (`certificate.v1.json` 1.3.0).
- No figure of any kind appears in a kit, no `generatedAt`, and `publishedAt` is null until first
  publication at the permalink on the apex, immutable from then on (D32) — 1.0.0's rules, kept.
  `schemaVersion` stays the `const` 1 and `kitVersion` is any `kit-{n}`: the second file's clause
  that refused `kit-1` goes with it. The consumer list no longer cites a checkout attestation's
  step, `fsRefs` keep 1.0.0's FS-05 §3.1 step 5 and add D136, and 1.0.0's descriptions of
  `kitVersion`, `permalink`, `publishedAt`, `language`, `variants`, `translations` and
  `translationsNote` are kept where they still hold.
- The document: `kits/kit-1.json` is the second kit's text with three header members changed —
  `schemaVersion` 1, `kitVersion` `kit-1`, `permalink` `https://purposesource.org/kits/v1` — and
  its body names no version. SHA-256
  `01e9b1995a48dd16f48e7db8f823467a13233206c604db64b2f037e57e35385e` over its raw bytes (11,694
  bytes, LF). The text's earlier states, all unpublished (D32), under the second kit's
  name: `c60a723677d5c5508192a79ec2cd4a5bd815ef61b7a201f43e0d5f65eb4925cb` (the first, 11,622
  bytes); `63b6efcca1fe8278c0e71257fff4a36b6c03da72cec62e2ea1676aacd3a465c5` (2026-09-16: the badge's
  EU consumer notice dates the Directive "2026-09-27"); `3a60f57f140156e48a2799408fe80df670ff3d2334868931e8e78ee0e49e777a`
  (2026-10-05, D114's pledge; the two texts that quote it close the quotation without a full stop
  of their own); and `e5ca21ad419bc1ce790e1e19c1871347555a726f14c3bd38b0236558a8df0fe2` (2026-10-09,
  ops decision D125: "within 60 days of each payout"). 1.0.0's kit-1 text, one pattern per
  variant, is replaced and stays in this repository's history. `examples/claim-kit.v1.example.json`
  IS the document, byte for byte, and the website's kit byte-identity check reads these bytes.
- A certificate names its kit by `claimKitVersion`. `examples/certificate.v1.contributor.example.json`
  and `examples/certificate.v1.sponsorship.example.json` pin `kit-1`. Development certificates signed
  while the second kit was the working kit keep their signed payloads; production has issued no
  certificate.
- `check:kits` validates every kit against this file only (any other `schemaVersion` is refused),
  runs the ending rule over lines and templates and the `verify` and pledge-once rules over every
  kit, and pairs the one example with `kits/kit-1.json`. Its self-test documents are this shape,
  and each rule still has a case that must fail.
- Every other mention in this changelog of the second kit or its schema file now names kit-1, the
  kit in force, or this file; the counts of schemas under 0.1.0 are one lower.

### 1.2.0 — unreleased (2026-10-18; ops decision D115, slice P05) — pre-release

- **Pre-release** addition under policy 5, a minor bump, optional: every document valid under 1.1.0
  stays valid, and `kits/kit-1.json` and its example keep their bytes (SHA-256
  `01e9b1995a48dd16f48e7db8f823467a13233206c604db64b2f037e57e35385e`). `variants.contributor`, for
  the participation certificate (`contributor.participation`), carries `face`: the words the
  certificate renderer takes from the kit for a contributor certificate and its share card, and
  without which it draws no production contributor certificate (D115's plan §3.3: "Wording comes
  from the kit").
- THE FACE (`$defs.face`) is exactly the renderer's ten words: `classLabel`, `headline`, `lead`,
  `holderLine`, `periodLine`, `statusOnlyLine`, `moneyLine`, `more`, `projectOne` and `projectMany`,
  each required and a non-empty string, because the renderer refuses a contributor certificate
  whose kit lacks one. Each admits only the placeholders the renderer fills for it and no other
  brace: `{period}` in `periodLine`, `statusOnlyLine` and `moneyLine`, `{amount}` in `moneyLine`,
  `{n}` in `more` and `projectMany`, none in the other five. `moneyLine` is printed only when the
  certificate signs a figure the holder helped direct (MKT-037), so it must name `{amount}`.
- THE REST OF THE VARIANT is every variant's shape: one `base` line, lines and templates that end
  with the verification sentence, notes, prohibitions and the binding statement. Its lines and
  templates may name two placeholders that join the closed set for it alone, `{login}` (the
  holder's GitHub login) and `{projects}` (the credited projects). It applies to
  `contributor.participation` and nothing else, and its `badge` is `null`: it attests no coverage.
  At least one prohibition is required of it (`prohibited` `minItems` 1, added at review on
  2026-10-19): the renderer refuses a contributor variant that lists none, so a kit it would
  refuse is refused when it is published, not when a certificate is drawn.
- THE OTHER THREE VARIANTS DO NOT MOVE. `supporter`, `statusOnly` and `sponsor` refuse a `face`,
  and `{login}` and `{projects}` in their lines and templates, so each admits exactly what it
  admitted under 1.1.0.
- Wording: the description's first sentence names a contributor beside an organisation; its rule
  (1) now says "for any claim it permits", because the face's words are the certificate's own and
  not wording a holder may use; its new rule (6) states the face; `consumers` and `fsRefs` (D115,
  MKT-037) say the same.
- NO KIT CARRIES THE WORDS YET. kit-1 has no contributor variant: a contributor's words are
  approved on their own (D115, slice P05), and kit-1 takes the variant only then.
  `examples/claim-kit.v1.contributor.example.json` is a further example: kit-1 with the variant
  added and nothing else changed, its words the ones the certificate renderer's tests draw and its
  first note opening "SAMPLE — not published wording". It is the one example of this contract
  that is not a published kit byte for byte, because no published kit carries the variant.
- `check:kits` holds the sample to kit-1 outside its variant, to its SAMPLE note and to the
  document rules, and proves the variant's shape both ways over it: 2 admissions (a contributor
  share template, a sponsor variant beside the contributor's) and 19 refusals, each by the member
  and the keyword it is about (a face missing a word, with a word of its own, with an empty word,
  with a stray placeholder, with a money line lacking `{amount}`; a contributor variant without a
  face, for another class too, with a badge, with no prohibition, with a line outside the closed
  set or without the sentence; a face on each of the other three variants; `{login}` or
  `{projects}` in a supporter line or template, a status-only line or a sponsor line).

### 1.3.0 — unreleased (2026-10-23; ops decision D181) — pre-release

- **Pre-release** change under policy 5, a minor bump. For every published document it is
  additive: no kit carries a contributor variant, so `kits/kit-1.json` and its example keep their
  bytes (SHA-256 `01e9b1995a48dd16f48e7db8f823467a13233206c604db64b2f037e57e35385e`) and stay valid.
  It tightens what a contributor variant must carry, which only the further example below has, and
  that example moves in the same step.
- TWO WORD SETS (D181 item 1). A contributor certificate is signed in volunteer or contributor
  words, by the holder's own answer in their account at issuance (`certificate.v1.json` 1.7.0,
  `volunteer`). The variant's own `face`, `lines`, `permittedNotes` and `templates` are the
  contributor words; the new member `volunteer` (`$defs.wordSet`) holds the volunteer words in the
  same four members and the same shape: a face with every word, one `base` line, lines and
  templates that end with the verification sentence. `appliesTo`, `badge`, `rules`, `prohibited`
  and `binding` stay the variant's and hold for both sets, so a word set carries none of them. The
  contributor variant requires `volunteer`; `supporter`, `statusOnly` and `sponsor` refuse it, as
  they refuse a face.
- THE SHARE SENTENCE (D181 item 3). `$defs.face` gains `shareLine`, required, in both sets: printed
  only when the certificate signs `associationSharePpm` above 0 (`certificate.v1.json` 1.4.0), on the
  full and on the status-only face, never on a share card or a badge. It must name `{share}`, the
  signed share written as a percentage, and may name `{period}`; no other brace. It states the
  holder's recorded choice, never money given or routed.
- Wording. The money line's description no longer says the holder "helped direct" the figure, words
  D181 item 3 retires on contributor certificates: the figure is the part of the Purpose Fees passed
  on to listed charities that is attributed to the holder's credit, none of it paid to the holder.
  The description's rule (6), the face's description, the `variants` comment, `consumers` (the
  renderer prints the word set the certificate's `volunteer` names) and `fsRefs` (D181) say the
  same. No other constraint moved.
- `examples/claim-kit.v1.contributor.example.json` stays kit-1 with the contributor variant added
  and nothing else changed. Its variant now carries the words proposed for kit-1 in D181's final
  word file (the contributor words, the volunteer words, the share line, nine named rules and eleven
  prohibitions) instead of the renderer's test words, and the first note of each word set opens
  "SAMPLE — not published wording". kit-1 takes the variant only when its words are approved; the
  example is then deleted and rule 8 is proved over kit-1 itself, as `check:kits` already asks.
- `check:kits` holds the volunteer word set's first note to the SAMPLE mark too, and rule 8 now
  holds 31 refusals and 3 admissions, each refusal by the member and the keyword it is about. New:
  a volunteer share template is admitted; refused are a face without the share line, a share line
  without `{share}` or naming `{amount}`, a contributor variant without its volunteer words, a
  volunteer face without the share line, a volunteer status-only sentence naming `{login}`, a
  volunteer word set with a member of its own, without its base line, or with a line that does not
  end with the verification sentence, and a volunteer word set on each of the other three variants.
  The money-line case no longer spells the retired words. Its rule 4 (every claim ends with the
  verification sentence spelled from the configuration) reads the volunteer word set's lines and
  templates as well as the variant's own, and its self-test proves both able to fail.
- *(Later on 2026-10-23, after the operator's yes to the final words; ops decision D181, PS-2006.)* KIT-1 TAKES
  ITS CONTRIBUTOR VARIANT. `kits/kit-1.json` gains `variants.contributor`, after `statusOnly`, in the final words of
  D181's word file (`design/contributor-publicity/P05-CONTRIBUTOR-KIT-WORDS-FINAL-2026-10-23.md`, sections 1 to 4):
  the contributor words at the variant's top level and the volunteer words in `volunteer`, each with its eleven face
  words (the share line included), six lines, eight notes and two templates; the nine named rules, the eleven
  prohibitions and the binding statement are the variant's, shared by both sets; no badge. They are the words the
  further example carried, without its two SAMPLE notes. Nothing else in the document moved: `supporter`,
  `statusOnly`, the pledge and the header keep their bytes, and `publishedAt` stays null. SHA-256
  `b7e68ad715464b5ee96579fe3dff3e4cdad7bbe3ed9d05bf3c602d3c597cef78` over its raw bytes (28,670 bytes, LF); the
  state before it is `01e9b1995a48dd16f48e7db8f823467a13233206c604db64b2f037e57e35385e` (11,694 bytes).
  `examples/claim-kit.v1.example.json` is the document byte for byte, as before, and the byte copies move with it:
  the website's `src/data/kits/kit-1.json` (its kit test pins the SHA-256) and the render job's vendored copy in the
  platform (`apps/render/vendor/website/src/data/kits/kit-1.json`, pinned in `apps/render/vendor/cert-design.lock.json`).
- The further example `examples/claim-kit.v1.contributor.example.json` is deleted, as the entry above said it would
  be. `check:kits` proves rule 8 (31 refusals, 3 admissions) over every kit that carries the variant, kit-1 now, and
  refuses a run in which no kit carries one; it also refuses a kit any of whose notes, a word set's included, opens
  "SAMPLE — ", and two self-test cases prove that rule able to fail. The schema's description and the `variants`
  comment now say kit-1 carries the variant instead of naming the deleted example. No constraint moved, so the file
  stays 1.3.0: an unreleased pre-release entry, completed in place.
- *(2026-11-18; ops decision D218 item 8, buyers keep their own words.)* Wording. `$defs.variant.binding` gains a
  description: the statement is printed only by a certificate that encloses this kit, which since D218 item 8 is a
  contributor certificate. A payment or status certificate encloses no kit and binds no kit text
  (`certificate-policy.v1.json` 1.2.0). The `const` stays, so kit-1 keeps its bytes; no constraint moved, and the
  file stays 1.3.0, its entry completed in place.
- *(Later on 2026-11-18; ops decision D218 item 8.)* Wording. The description's first sentence names the binding
  statement that a certificate enclosing the kit prints on its face, since D218 item 8 the contributor participation
  certificate only, and `consumers` says the renderer embeds the kit as an integral PDF page carrying the binding
  statement on a contributor participation certificate, while a payment or status certificate encloses no kit. They
  also say the licence-status class offers coverage-status wording only, the checkout statement offers the kit at
  purchase, and a published claim is checked against the document that words it. No constraint moved and kit-1
  keeps its bytes, so the file stays 1.3.0, its entry completed in place.
- *(2026-12-25; ops decision D327, the certificate's own words.)* KIT-1'S WORDS FOR A CONTRIBUTOR AND A VOLUNTEER. In
  `variants.contributor.face` the `holderLine` reads "for work on the Purpose Source projects below"; in both word
  sets the `periodLine` reads "credited for {period}" and the `statusOnlyLine` says the same work and period. The
  ready sentences of both sets say "Credited for {period}" beside the projects. Superseded: "for contributing to the
  Purpose Source projects below", "in {period}", "contributed in {period}", "volunteered in {period}". Why: code
  written before the period counts as long as it is still in the project. In place, before the first contributor
  certificate names the kit; no rule or prohibition moved, and `publishedAt` stays. SHA-256
  `0c931df22c070a5ec30127fe04d46afcc0442a3604ea62874e8cbcb23db22e86` over its raw bytes (28,804 bytes, LF); the state
  before it is `7d4490fe5e33c63698a73ebe952fd39d5b164c532ee32eed116f65aec4eba92e` (28,688 bytes). The example and the
  byte copies in the website and the platform move with it, as above. No constraint moved, so the file stays 1.3.0.

### 1.4.0 — unreleased (2026-12-25; ops decisions D310 and D331) — pre-release

- **Pre-release** change under policy 5, a minor bump. It only widens what is accepted: `kits/kit-1.json` and its
  example keep their bytes and stay valid, and every other kit that was valid still is. After the launch it would have
  been a breaking change (a member that may be absent), so it is made before.
- WHY: this contract fixed sentences that belong to a kit, not to its shape. A holder's own words about a certificate
  are the holder's own since version 1 of the terms of use (section 5), so a later kit says so, and this contract must
  be able to carry it.
- `binding`, a constant sentence until now, is any sentence without a placeholder. The contributor variant requires it,
  because a contributor certificate prints it; every other variant may leave it out.
- The supporter variant no longer has to carry the rules `pledge-words-only` and `give-back-with-money-line`, nor the
  prohibition "any unquantified social-impact framing". The other eight rules and "we support charity" stay required.
- `{project}` joins the closed placeholder set, for the supporter variant alone: the one project a Project Entitlement
  covers. Every other variant refuses it.
- An organisation's ready text (`templates`) may end as it likes. Every line, and every contributor template in either
  word set, still ends with the verification sentence.
- `check:kits` proves each of these both ways.

### 1.5.0 — unreleased (2026-12-25; ops order D-582) — pre-release

- **Pre-release** change under policy 5, a minor bump. It only widens what is accepted: whatever 1.4.0 takes, 1.5.0 takes.
  `kits/kit-1.json` and its example keep their bytes and stay valid. After the launch it would have been more than an
  addition (a line that may end without the verification sentence, and a second name in a closed list), so it is made before.
- WHY: a kit after kit-1 opens its line on a figure at another fact, lets an organisation say what it thinks, and offers
  ready texts in several voices and languages. This contract had room for none of the three.
- THE GATE'S SECOND NAME. `$defs.line.gate.kind` gains `figure-issued-after-transferred-row`: the line opens once each
  transfer behind the figure stands in a month's published transfers record (`transfers.v1`) as a row whose `status` is
  `transferred`, with its `date`. The first name, `figure-issued-after-disbursed-row`, is from before that record existed. A
  `disburse` row is a recipient's share as the month's close allocated it, written before any money leaves the fees account,
  so a line that says "was transferred" would have opened before the transfer. The first name stays valid, because kit-1
  carries it. The status-only and the sponsor variant, whose lines may name no `{figure}`, refuse the second name.
- AN ORGANISATION'S OPINION. A line's `use` may be `free`, in the supporter variant alone: an opinion of Purpose Source, to
  use by itself or beside any line, which needs no verification sentence. It names no certificate, no licence year and no
  figure: the schema refuses it any placeholder and any digit (`$defs.opinionText`), and `check:kits` refuses the words for a
  certificate, a licence, an Entitlement, a Pass, a year, a verification and a currency. It has no gate. Every other variant,
  the volunteer words included, refuses such a line, and every other line of an organisation still ends with the sentence.
- A TITLE AND A LANGUAGE. A template may carry a `title`, three to sixty characters without a placeholder, for example whose
  voice it is in, and a `language` where it is not the document's own. Both are optional.
- EVERY LANGUAGE. A language is written as BCP 47 writes it (`$defs.languageTag`): two or three letters, then the script and the
  region where the text needs them (`de`, `fil`, `pt-BR`, `es-419`, `zh-Hant`). 1.4.0 keyed `translations` by two letters
  alone, which has no room for Brazilian Portuguese or for Chinese in its two scripts. A rendering's address may carry the
  language in front, as the website writes its own (`/de/kits/v1`), or behind.
- `check:kits` proves each of these both ways, over every kit. Two rules are new: only kit-1 may carry the gate's first name
  (rule 9), so a later kit copied from it does not bring the name back, and an opinion names none of the words above (rule 10).

## ct-segment.v1.json

### 1.0.0 — unreleased

- Initial publication. Append-only log segments, hash-chained. Entries carry no personal
  data, which is what lets the log be immutable forever.
- `ref` is required and nullable rather than optional: in an audit, a missing key and an
  explicit null must not be distinguishable.

### 1.1.0 — unreleased (2026-09-08)

- Additive. Optional `source` — `registry-v0` | `sample` | `fixture` — the envelope's plane
  label. `sample` and `fixture` declare a NON-PRODUCTION plane: a page rendering such an
  artifact is labelled sample, and a production deployment refuses to serve it (FS-10 §2 v0
  note; the edge route answers `sandbox_artifact_on_prod`). `registry-v0` is the P-M2
  production source of record. Optional, so nothing already valid becomes invalid, and the
  enum widens additively when the P-M3 producer takes a value of its own. Authority:
  **Settled 2** above.

### 1.2.0 — unreleased (2026-09-08)

- Additive. `$defs.entry.typ` gains `entitlement-record` and `ct-checkpoint`, and its
  description becomes "JWS family" instead of "certificate type". The log records three
  signed families, not one: FS08-113 and VS-27 have the v0 operator script CT-append the
  entitlement record published at its own URL and the log's own checkpoint alongside the
  certificates, so a conforming producer had no value to write for two of the three things
  it appends — the emitted `ct/0.json` of both planes carries `typ: "entitlement-record"`
  today and no schema admitted it. Pure widening: the five frozen certificate types of
  FS-00 §6.4 keep their meaning and remain the first five values. What does NOT change is
  the entry's content rule — hash, family, kind, reference and timestamp and nothing else,
  which is what keeps the log immutable through an erasure request (CERT-031, CERT-045):
  a family is not personal data.

### 1.2.1 — unreleased (2026-09-10)

- Wording, and the value it fixes was already required. `$defs.entry.h` has said since its
  first publication that a `revoke`/`status` entry's hash is "SHA-256 of the
  revocation/status entry payload", while `ref` is "the ORIGINAL entry's hash" — two
  members, two documents. What the file never wrote down is what that payload IS, and a
  producer reading the silence as "reuse the revoked token's hash" emits `h === ref`,
  which logs one object twice and fails the log's own distinct-hash rule. So the
  description now spells it: the payload is the entry's own members other than `seq` and
  `h`, in RFC 8785 (JCS) canonical JSON —
  `{"kind":"revoke","ref":"<the original entry's h>","ts":"<RFC 3339>","typ":"<family>"}`
  — and `h` is the lowercase-hex SHA-256 of its UTF-8 bytes.
- `seq` is excluded deliberately: the log assigns it at append time, so hashing it would
  make an entry's identity depend on where it landed, and would make every revocation
  trivially distinct — emptying the one rule that catches the same revocation logged
  twice. Two revocations of one token at different instants still differ, in `ts`.
- Not a new signed family. A signed revocation object is P-M3 work; at v0 the entry's own
  canonical bytes are what exists, and minting a second signing path on the one artifact
  that can never be corrected is not a description change. Additive by construction:
  nothing already valid becomes invalid, because no published log holds a revocation.
- `ct-segment.v1.example.json`'s revocation entry now carries the hash this rule computes,
  so the example demonstrates the sentence instead of contradicting it.

### 1.3.0 — unreleased (2026-09-12)

- Additive. `source` admits a fourth value, `platform` — the P-M3 producer of record, the
  platform database rendered by the index-build job. The enum only widens and the member
  stays optional, so nothing that validated stops validating and `registry-v0`, `sample`
  and `fixture` keep exactly the meanings they had. This is the widening the member's own
  description reserved ("the enum widens additively when the P-M3 producer takes a value
  of its own"), and that description now says so and says what a reader may conclude from
  the value: the P-M3 producer writes `platform` in production and `fixture` in every
  other environment, so a synthetic plane is still declared as one and the production
  guard still refuses it. No second value was added — `dev` was considered and rejected
  for exactly that reason. Authority: **Settled 2** above, and ops decision D35 of
  2026-09-10, which authorises the P-M3 build.

### 1.4.0 — unreleased (2026-10-26; ops decisions D68 item 8 and D71 item 1; the recording-instant design, step S1; PS-2082)

- Additive. `$defs.entry.kind` gains `record`: the registry recorded the credential whose
  `issue` entry `ref` names (its public entry and that `issue` entry were published), and the
  entry's `ts` is that recording instant. Today only a waiver certificate (`license-status`,
  variant `waiver`) is recorded; the waiver's published `grantedAt` equals this `ts`
  (`waiver.v1` 1.3.0). A new kind rather than the `status` kind the log already had: the design
  (§3.9, §8 question 6) keeps the recording readable from the log alone, and `license-status`
  also carries other variants and later "recorded as … expired" statuses that a waiver-only
  reading of `status` would collide with.
- The rules, in the descriptions: `h` is computed as for `revoke` (the JCS text of the entry's
  members other than `seq` and `h`, with `"kind":"record"`); `ref` is the `h` of an EARLIER
  `issue` entry; a log holds at most one `record` entry per referenced entry. JSON Schema cannot
  state the last two across entries, so a reader checks them; the schema itself refuses a
  `record` entry whose `ref` is null.
- `kind` gains a description of all four values; `revoke`'s says that for a waiver certificate
  its `ts` is the waiver's revocation instant (D71 item 1).
- A consumer pinned to 1.3.0 refuses a segment that carries a `record` entry (a closed enum
  widened). Before the public launch nobody outside the build depends on that (policy 5), and no
  producer appends one until the design's step S5.
- `ct-segment.v1.example.json` gains entry 3, a `record` entry for entry 2 (`ts`
  `2027-04-01T00:05:00Z`), whose `h` is the rule's (`d223b652…`); `waiver.v1.example.json`'s first
  waiver is the waiver it records.

### 1.5.0 — unreleased (2026-11-27; FS-12 §9.2 step 4, FS08-104, CERT-023 and SEC-07; PS-179)

- Additive. `$defs.entry` gains an optional member, `compromisedKid`, admitted on a `status` entry
  only, with a `ref` that is not null. It makes that entry a **compromise annotation**: the `issue`
  entry `ref` names was logged inside the exposure window of that signing key, which the key set
  (`jwks.v1`) calls `compromised`. FS-12 §9.2 step 4 asks for "CT annotation entries for every window
  entry (SEC-07 — never mutation)", and until now the log could only write one as a bare `status`
  entry, which says nothing a reader can tell apart from any other change of status: the platform's
  signer already appends a `status` entry when a certificate is superseded (CERT-046), and a genuine
  certificate from the window is superseded by its reissue (FS08-104). A member, not a new `kind`:
  the annotation IS a change of the entry's status, and a fifth kind would split the log's vocabulary
  from SEC-07's "annotation entries", which `revoke` and `status` already are.
- **What it names.** A key, not an incident list: the key set marks the key `compromised` in the same
  RB-04 step that appends the annotations, while a list's path is the
  date its incident is recorded, in a later step. A reader goes from the kid to the key's window and
  its `psn:incidents`, and from those to the entries found forged; the annotation itself says nothing
  about which entries were forged, and every entry inside the window gets one, genuine or forged. The
  pattern is `key-incidents.v1`'s, `^psn-(dev|prod)-[0-9]{4}-[0-9]+$`: never a sandbox key, whose
  signatures never enter the log (FS08-103).
- **The content rule widens by this one member** (CERT-031). An entry carries hash, type, kind,
  reference and timestamp, and on a compromise annotation the id of one of the Association's own
  keys, and nothing else: a key id names no person, so the log stays immutable through an erasure
  request.
- **The hash.** `h` is computed as for every `revoke`/`status`/`record` entry, over the entry's own
  members other than `seq` and `h`, so the member is inside it:
  `{"compromisedKid":"<kid>","kind":"status","ref":"<the annotated entry's h>","ts":"<RFC 3339>","typ":"<family>"}`.
  A `status` entry without the member hashes exactly as before.
- **Two reader rules**, in the member's description, because JSON Schema cannot state them across
  entries: an annotation's `ref` names an `issue` entry, and a log annotates one entry at most once
  for the same key. The website's `verify:ct` is that reader.
- **It changes no verdict.** A token under the key is judged by the key set (`key_compromised_before`,
  `signed_after_compromise`), as before.
- A consumer pinned to 1.4.0 refuses a segment that carries the member (the entry object is closed).
  Before the public launch nobody outside the build depends on that (policy 5), and no producer
  appends an annotation yet: the platform's `ct_entry` has no column for it, and RB-04 step 4's writer
  does not exist.
- `ct-segment.v1.compromise.example.json` (new): an `issue` entry logged inside the exposure window of
  `psn-prod-2027-1` (the compromised key of `jwks.v1.compromised.example.json` and
  `key-incidents.v1.example.json`), and its annotation, whose `h` is the rule's (`8dbe569a…`).
  `check:examples` holds the member to planted documents: 8 refusals (the member on an `issue`,
  `revoke` or `record` entry, on the `issue` entry itself, beside a null `ref`, a sandbox key, a null
  and a key id spelled otherwise) and 3 admissions (the example, a dev key, and a `status` entry
  without the member).

### 1.5.1 — unreleased (2026-12-05; FS08-110's dated note of 2026-12-03, URS §21 OPEN-37 answered; PS-3859) — wording only

- A patch under policy 3: the description said that a Merkle upgrade "would add an inclusion-proof field additively" (URS §21
  OPEN-37). OPEN-37's answer added the tree beside the flat log and changed nothing in it: a checkpoint commits to the tree
  (`treeSize` and `rootHash`, `ct-checkpoint.v1` 1.1.0), and the tree's inclusion and consistency proofs are documents of
  their own (`ct-proof.v1` 1.0.0), so no entry gained a member. The description now says so, and points to both contracts.
- No member, constraint, pattern or example moved; `x-psn` moved only its version. The schema is not in the platform's schema
  manifest, so no pin moves, and every reader validates the same documents as before.
- Two changes in the same release to the tree's reference module and its gate, which publish no contract:
  - `scripts/lib/merkle.mjs`: the power-of-two test answers false first for anything not above 0, since halving 0 went on
    for ever. Its one caller, `verifyConsistency`, refuses a first size below 1 before it asks, so no verdict moves, but a
    reader may copy the module. The test is now exported, and answers every size above 0 as before.
  - `check:ct-proof` holds it with one row: 0 is no power of two, and the call returns (under a time bound, so a call that
    does not return fails the row instead of stalling the gate). Its section 6, the verifiers past 2^32, gains three plants
    that sections 1 and 3 make: another root and another index for an audit path, and another second root for a consistency
    proof. The verifiers refused all three already; the rows hold them to it.

## ct-checkpoint.v1.json

### 1.0.0 — unreleased

- Initial publication. The signed head commitment that makes retroactive tampering
  provable.

### 1.0.1 — unreleased (2026-10-27; ops decision D71 item 4, the recording-instant design §3.13; PS-2007) — wording only

- A patch under policy 3: the description said the checkpoint is published "monthly at P-M2 and
  P-M3 (per publish batch from P-M4)". At P-M3 it is published monthly, and for each batch that
  records a waiver. D71 item 4 makes a checkpoint per batch that adds a `record` entry
  (`ct-segment.v1` 1.4.0) a readiness line before the first real waiver, and the platform's
  `ct-publish` signs one, beside the month's, on the first run whose log holds a `record` entry past
  the head every earlier checkpoint commits to: one checkpoint per run, covering every batch recorded
  since the last (PS-2007, which merges after the recording-instant design's step S4, PS-2096). No
  producer appends a `record` entry before the design's step S5, so no such checkpoint can be due
  before then. Monthly only at P-M2, and per publish batch from P-M4, as before.
- No member, constraint, pattern or example moved; `x-psn.phase` still names the phase the
  checkpoint began in. The schema is not in the platform's schema manifest, so no pin moves, and the
  website's schema gate validates the same bodies as before. `edge-public.v1` 1.19.0 says the same of
  `/ct/checkpoint-latest.json`.

### 1.0.2 — unreleased (2026-12-04; FS08-002's per-batch checkpoints, PS-3319, platform `00deed4d`; ops decision D71 item 4) — wording only

- A patch under policy 3: the description said the checkpoint is published "monthly, and for each batch
  that records a waiver" at P-M3, and per publish batch from P-M4. Since PS-3319 the platform's
  `ct-publish` makes a checkpoint due for an entry of any kind, `issue`, `revoke`, `status` or
  `record`, past the highest head any checkpoint commits to, so at P-M3 it is published monthly, and
  for each batch of log entries: one checkpoint per run, covering every entry appended since the last.
  The per-batch checkpoint planned for P-M4 therefore holds from P-M3. Monthly only at P-M2, as
  before.
- No member, constraint, pattern or example moved; `x-psn.phase` still names the phase the
  checkpoint began in. The schema is not in the platform's schema manifest, so no pin moves.
  `edge-public.v1` 1.27.3 says the same of `/ct/checkpoint-latest.json`.

### 1.1.0 — unreleased (2026-12-05; FS08-110's dated note of 2026-12-03, URS §21 OPEN-37 answered; PS-3321)

- Additive under policy 1: two optional members, `treeSize` and `rootHash`, which come together or not at all
  (`dependentRequired`). They are the checkpoint's commitment to the log's Merkle tree, which OPEN-37's answer adds beside
  the flat log and changes nothing in it: RFC 6962 §2.1 over the entries seq 0 through `headSeq`, each leaf hashed from the
  RFC 8785 form of the entry as its segment publishes it (`ct-proof.v1` 1.0.0 states the rule and carries the proofs).
  `treeSize` is always `headSeq` + 1. JSON Schema cannot compare two members, so a reader refuses a payload where it is not,
  as the platform's signer and renderer do.
- Nothing already signed moves. A checkpoint signed before carries neither member and validates as it did (the first
  example still does), and the four required members are unchanged. From the platform change that goes with this release,
  `jobs.ct-publish` composes every checkpoint with both members and `hooks.signer` signs them.
- New example: `ct-checkpoint.v1.tree.example.json`, a checkpoint over the four entries of `ct-segment.v1.example.json`.
  `check:ct-proof` (new) holds its `rootHash` to those entries and its `treeSize` to `headSeq` + 1.
- Landing order: this release before the platform's. The website's schema gate reads the contract from the spec checkout,
  and the 1.0 contract (`additionalProperties: false`) refuses a payload carrying the tree.

## ct-proof.v1.json

### 1.0.0 — unreleased (2026-12-05; FS08-110's dated note of 2026-12-03, URS §21 OPEN-37 answered; PS-3321)

- New. The transparency log's Merkle proofs, at two paths. `/ct/proof/inclusion/{seq}.json` proves that the entry at `seq`
  is in the tree a signed checkpoint commits to. `/ct/proof/consistency/{treeSize}.json` proves that the log the next signed
  checkpoint commits to extends the log the checkpoint of `treeSize` entries commits to, entry for entry. The tree is
  RFC 6962 §2.1's, over the log's entries in `seq` order. A leaf's input is the UTF-8 bytes of the RFC 8785 form of the entry
  exactly as its segment publishes it, `seq` included. Leaves are hashed with the byte 0x00 and nodes with 0x01 before
  SHA-256, and a reader checks a proof with RFC 9162 §2.1.3.2 and §2.1.4.2.
- **Which checkpoint a proof names.** Only a signed checkpoint that carries the tree (`ct-checkpoint.v1` 1.1.0) and whose
  root the published log reproduces. An inclusion proof is against the FIRST such checkpoint that covers its entry, so it is
  written once that checkpoint is signed and does not move as the log grows. A file per entry against the newest checkpoint
  would be written again, every file of the log, at every checkpoint. A consistency proof leads from one tree size to the
  next larger one any such checkpoint commits to, so a reader walks from the checkpoint it holds to the newest one file at
  a time. A checkpoint signed late can come between two others: the files it touches are written again, and every version
  of a file is a valid proof against the checkpoints it names.
- Each proof carries the compact JWS of every checkpoint it names, beside copies of `treeSize` and `rootHash`, so it verifies
  offline with the key set. `leafHash` is a convenience copy as well. `generatedAt` is the instant the checkpoint the proof
  leads to was signed, so the bytes move only when the checkpoint they name changes. No `source` member: the tokens'
  `kid` says which keys signed them, and a proof is a pure function of the log and those tokens.
- `x-psn.authoritative` is `false`: the log and the signed checkpoints are the record, and a proof only lets a reader check
  them without rebuilding the tree.
- Examples: `ct-proof.v1.example.json` (the revocation at seq 1 of the segment example, in the tree of three entries the
  first checkpoint covers) and `ct-proof.v1.consistency.example.json` (from that checkpoint to the next, of four). Golden:
  `ct-proof.v1.golden.json`, the vectors both implementations run. Its parts are RFC 6962's reference tree as the Certificate
  Transparency reference implementation tests it (every root from one leaf to eight, its audit paths and consistency proofs),
  RFC 6962 §2.1.3's worked tree of seven leaves with the node lists the section prints, and the four entries of
  `ct-segment.v1.example.json` as leaves. `scripts/lib/merkle.mjs` is the reference implementation, with no dependency
  beyond `node:crypto`. `check:ct-proof` holds the module to the vectors, the examples to the module, and 14 documents the
  contracts refuse. It also plants wrong proofs (a bit flipped, a node swapped, dropped or added, another index or root),
  and the verifiers refuse every one. It holds both verifiers past 2^32 as well, to the proofs RFC 6962's own recursion
  writes over a tree too large to build, because a reader copies them: the module tests a power of two by halving, since
  JavaScript's `&` reads 32 bits.
- Nothing is published under it yet: the platform's `jobs.index-build` renders the files from the first signed checkpoint
  that carries the tree, on dev first, and the edge routes the two paths (`edge-public.v1` 1.28.0).

### 1.1.0 — unreleased (2026-12-08; FS08-110's dated note of 2026-12-03; a size older than the open month two files from the newest checkpoint; PS-3857, PS-3927)

- Two more families of the `consistency` document, so that a reader who holds a size older than the open month reaches the newest
  checkpoint in two files, not in one file per committed size between. `/ct/proof/month-end/{treeSize}.json` leads from the
  checkpoint of `treeSize` entries to the smallest month's end above it. `/ct/proof/latest/{YYYY-MM}.json` leads from the end of
  the closed month `YYYY-MM` to the newest committed size. A UTC month's end is the largest tree size committed by a checkpoint
  proofs may name whose signed `asOf` lies before the next month's first instant, and the month is closed once some such
  checkpoint, of any size, has a signed `asOf` at or after that instant: both are read from the signed `asOf` alone, never from a
  clock. Each size names the checkpoint the 1.0.0 rule names, the earliest by `asOf`, and `generatedAt` is the signing instant of
  `second`. Sizes of the open month walk the consistency files, as before.
- No member is added and no schema is tightened, so a 1.0.0 validator admits every new file. The two paths are in
  `x-psn.artifactPath`, and their rules are in the description with three statements:
  - **No file has equal sizes.** While the newest committed size equals a closed month's end, that month has no `latest/` file;
    one a late signing left in that state stays as it was published, a valid proof that ends at the newest pair.
  - **Written once, but for a late signing.** A `month-end/` file is written once, when the month it leads to closes; a late
    signing is its one exception. A reader who holds a replaced file is not misled: it verifies, it ends at a committed size,
    and the walk goes on from there. The edge may serve the replaced bytes for up to its day.
  - **The same judgement and the same events.** A file that cannot be rendered is withheld under `jobs.index-build`'s EventId
    322, and a checkpoint whose root the log does not reproduce is its EventId 323, as for every proof.
- The reader's walk is `scripts/lib/merkle.mjs`'s `walkToNewest`. It starts with `month-end/{S}`, and from each `second` it stops
  at the newest pair or takes `latest/{YYYY-MM}` for the month of the signed `asOf` of `second`, wherever the month file leads on:
  it starts at the pair just reached and leads no further than the newest checkpoint the reader holds. Elsewhere it takes
  `consistency/{treeSize}`, which leads to the next committed size and so never past that checkpoint. This carries a reader who
  still holds a replaced `month-end/` file, and one whose `/ct/checkpoint-latest.json` is older than a `latest/` file the edge
  serves: the two are cached five minutes each, apart, so for a while after each checkpoint a `latest/` file can lead past it.
- Vectors: `ct-proof.v1.walk.golden.json`, a modelled log of 30 entries and 22 checkpoints over six closed months and part of a
  seventh. Its cases: a month's last checkpoint signed after the next month's first; a month's first signed after later ones of
  its month; one signed two days late; a month's last signed a day late; a quiet month that ends above the month before and one
  that ends at its size; and a late signing that makes a month's end the newest size. It replays the signings in order with the
  files each writes, and gives the walks. Examples: `ct-proof.v1.month-end.example.json` and `ct-proof.v1.latest.example.json`,
  two of its files.
- `check:ct-proof` holds the vectors to its own reading of the rules, every version of every file to the verifier and to the
  contract, each case by name, and the reference walk to the vectors' walks and, over every signing, from every size committed
  then, to the newest checkpoint of one signing over the files of the next. It runs three controls: a `month-end/` file whose
  path leads one size past its month's end while it claims the end's root (refused), one that truly leads to a size that is no
  month's end (the walk is only longer), and one whose second is its first (refused).
- Nothing is published under the two paths yet: the platform's `jobs.index-build` renders them from the first month a signed
  checkpoint that carries the tree closes, on dev first, and the edge routes them (`edge-public.v1` 1.30.0).

### 1.2.0 — unreleased (2026-12-11; the walk's one start rule: a closed month's end one file from the newest checkpoint; PS-3927 §3 item 3, answered 2026-12-08; PS-4120)

- The reader's walk takes ONE rule from every pair held, the start included: `latest/{YYYY-MM}`, the month of the pair's
  signed `asOf` (the start's from the checkpoint the reader verified, later pairs' from the `second` just verified), where it
  leads on — it starts at the pair held and its `second` signs no tree larger than the newest checkpoint held — else
  `month-end/{treeSize}` under the same rule, else `consistency/{treeSize}`. The start was `month-end/{S}`, else
  `consistency/{S}`: a reader holding the LAST closed month's end, whose `month-end/` file does not exist until the next
  month closes, walked the open month's consistency files, up to 744 at a month's end at the hourly maximum. Under the one
  rule that reader takes the month's `latest/` file alone. No walk is longer: over the vectors, from every committed size
  after every signing (217 walks), the files taken fall from 370 to 316 and the longest walk from 4 files to 3.
- Nothing the producer writes changes: no file, no path, no byte. The rule is the reader's — the walk paragraph here,
  `walkToNewest` (whose `held` now carries the signed `asOf` of the checkpoint the reader verified; without it the start has
  no `latest/` name and begins at `month-end/{S}`), the vectors' walks and the two routes' descriptions (`edge-public.v1`
  1.30.1). A minor step, as 1.1.0 was: the walk is the contract's normative reader behaviour, not a wording fix, and no
  member of the document moves.
- Vectors: the walks gain the starts the rule turns on — at the last closed month's end (its month's `latest/` file alone,
  where the walk before took the open month's consistency files); at a quiet month's end two `latest/` names share, held by
  the quiet month's own checkpoint (a walk's `held` names a signed checkpoint of the same size the reader verified); and at
  a size whose `latest/` file leads past the newest checkpoint held, where the walk falls to `month-end/{treeSize}`
  (May's file leads to 30, past the 27 held, and `month-end/23` leads exactly there; the fall to `consistency/` was already
  held by the walk whose newest is two signings old). `check:ct-proof` runs every walk with the pair held carrying the
  signed `asOf` of the checkpoint the proofs name for its size, or of the walk's own `held`, and holds a closed month's end
  below the newest size to one file.

## jwks.v1.json

### 1.0.0 — unreleased (2026-10-22; FS-08 §11 and its dated note of 2026-09-26; the go-live backlog's GLB:1067, PS-2080)

- New. The signing key set `/jwks.json` and `/sandbox/jwks.json` publish, as one self-contained file: an RFC 7517 key set
  with `psn:status` and `psn:validityWindow` on each key (FS08-102). Until now the contract existed only as the `Jwks`
  component of `openapi/edge-public.v1.yaml`, which the two routes still answer with and which the website's and the
  platform's gates read from the API description; this file is that component keyword for keyword, annotations aside,
  and `check:jwks` holds the two equal. `edge-public.v1` 1.15.0 tightens the component in the same release, so the file
  starts at the tightened contract.
- **A production key states its standing.** Every `psn-prod-` key carries both members, which every public verifier has
  required since website `4b96f0c` (2026-09-26). A key states both or neither, and only a test key (`psn-dev-`,
  `psn-sandbox-`) may state neither, as a sample plane publishes its fixture keys. A `retired` or `compromised` key
  states where its window ends (`notAfter` a string): the verifiers refuse a retired key whose window never closed and
  a compromised key that does not say where acceptance ends. A window that closes before it opens is admitted, because
  JSON Schema cannot compare two instants, and every verifier refuses it; it is the shape the platform publishes a key
  WITHDRAWN in.
- **The `notAfter` reading of a compromised key** follows the published verifiers' `key-window.mjs`: the instant from
  which nothing the key signed is accepted, the earlier of its retirement and the earliest moment someone else may have
  held it, never moved later; an earlier token is accepted with a warning, and the key's incident list
  (`key-incidents.v1`) names the log entries found forged.
- `x-psn.keyVerdict` publishes the verdict a verifier gives against the set: its twenty codes, `typ_unknown` among them,
  each in one of five classes (accept, warn, token, key-set, unsupported), and the claim each protected-header `typ` is
  dated by: `application/psn-cert+jws` by `iat`, `application/psn-ct-checkpoint+jws` by `asOf`, and a token with no `typ`
  (an entitlement record) by `generatedAt`. `getJwks` describes the rule in prose and names the same codes.
- Examples: `jwks.v1.example.json` (a production set after a rotation: one key retired, one active),
  `jwks.v1.compromised.example.json` (after a compromise: the compromised key's window closed where its exposure began,
  and the expedited successor active), `jwks.v1.sample.example.json` (a sample plane's test key stating neither member)
  and `jwks.v1.sandbox.example.json` (the sandbox set, marked).
- `check:jwks` (new) holds the two copies equal, holds `getJwks` and `x-psn.keyVerdict` to the same codes and each `typ`
  to the claim its contract fixes, holds the key set and incident list examples to what the schemas cannot say (each
  kid once, windows in order, sandbox keys only in the marked set, one active production key, a compromised key's
  window against its incident list), and proves 15 refusals and 7 admissions on both copies; each example rule is held to
  a planted document it must flag.
- Nothing is mirrored: the platform's `packages/contracts` mirrors no key set, and the website's and the platform's
  gates read the component, whose members did not move.

### 1.1.0 — unreleased (2026-10-26; FS05-061, `vesting-snapshot.v1` 1.0.0, PS-1921)

- Additive: `x-psn.keyVerdict.signingInstant` gains a fourth row, `psn-vesting+jws`, a vesting snapshot, dated by
  `generatedAt` (`vesting-snapshot.v1`). A token of that `typ` was `typ_unknown` until now, because no contract fixed its
  signing instant; the website's `key-window.mjs` dates it the same way from the same release. No schema keyword moved:
  the key set validates exactly what it validated, and `check:jwks` still holds this file and the `Jwks` component equal.

### 1.2.0 — unreleased (2026-10-26; ops decision D90 item 5, FS-00 §6.4's dated note of 2026-10-26; the go-live backlog's GLB:916, triage row L2.6-49, PS-2067)

- Additive, under versioning policy rule 1: `psn:status` gains a fourth value, `pending`, a key published ahead of its
  cut-over and entitled to sign at no instant (D90 item 5: "a published, not yet active signing-key state yes"). It is the
  state RB-03's soak needs: the next key is published at least seven days before the cut-over, and until now the only
  ways to publish it were a false `active` (two active production keys, against FS08-101) or no key at all. Every key
  set valid before is valid still, and no other value's meaning moved.
- **What `pending` means.** Its `notBefore` is the earliest instant the key may be brought into use, and its window
  states no end (`notAfter` null or absent). The schema does not refuse a `notAfter` on a pending key, so the withdrawn
  shape (a window closing as it opens) stays admitted for every status. FS08-101's one active production key does not
  count a pending key. Its only onward step is `active`, at the cut-over, when its `notBefore` becomes the cut-over
  instant: later than published if the cut-over ran late, never earlier, so an active key's window never covers a moment
  it was pending. A key never becomes `pending` again, and a pending key that is not brought into use stays `pending`
  for good.
- **Who may rely on it: nobody, for a signature.** Nothing signed under a key the set calls `pending` is accepted,
  whatever date the token claims. A token dated before its `notBefore` is step 3's `signed_before_window` (token class: a
  window opens later, never earlier, so no later set makes it valid). Any other is the new code `key_pending`, in the
  key-set class: the platform signs only under the active key (`KeyStanding.AssertMaySign`), so the one genuine token a
  verifier can meet under a pending key is one judged against a set older than that key's cut-over, and the current set
  settles it; both routes are purged on rotation. `x-psn.keyVerdict` gains the code (21 codes), and `getJwks` step 4
  names it. A verifier written before this release reads `pending` as a status the set does not define
  (`key_status_unknown`), which is the same class, so a pending key published before the verifiers learn the value is
  refused by them in the same way, only in other words.
- Example: `jwks.v1.pending.example.json`, a week before a scheduled cut-over: `psn-prod-2026-1` active,
  `psn-prod-2027-1` pending from 2027-01-01. `check:jwks` requires an example holding a pending key, and proves 16
  refusals (a status spelled `Pending` among them) and 10 admissions (a pending key with its window open, with no
  `notAfter`, and published withdrawn) on both copies. `edge-public.v1` 1.18.0 changes the `Jwks` component the same way.
- Nothing is mirrored. The platform validates its rendered set against the component, and its `KeyStanding.Statuses`,
  `signing_keys`' CHECK (`0016`) and `0053`'s trigger still hold three values, so the platform renders no pending key until
  its own change; the website's verifiers still read the value as unknown until theirs.

### 1.3.0 — unreleased (2026-11-10; FS08-104, the go-live backlog's GLB:1067: "a reference from each key"; PS-2080)

- Additive: a compromised key names its incident lists. `psn:incidents` is the path of every `/ct/incident-{date}.json`
  that names the key (`key-incidents.v1`), earliest first, read against the host that served the set (the API host and
  the apex both serve `/ct/*`). Only a `compromised` key carries it (`dependentSchemas`), at least one path and each
  once, and a compromised key may lack it until its first list is published. A list is final once published, so a later
  finding adds a path and never changes one. A verifier that warns on a token signed before a compromised key's
  `notAfter` can now point at the lists from the key itself. Every key set valid before is valid still: no key published
  anywhere is compromised, and a `pending`, `active` or `retired` key never carries the member.
- `examples/jwks.v1.compromised.example.json` names its list. `check:jwks` holds each named path to an incident list
  example that names the key, earliest first, holds the key's `notAfter` to those lists' exposure, and proves 23
  refusals and 12 admissions on both copies (incident lists on an active, retired or test key, an absolute address, a
  path outside the grammar, an empty or repeated list refused; a compromised key without a list yet, and with two,
  admitted). `edge-public.v1` 1.26.0 changes the `Jwks` component the same way.
- It is owed before the first incident is recorded on any environment, an RB-04 drill on dev included, so that the
  first list a plane publishes is named from its key. Written on 2026-10-22 as 1.1.0 and held, because it moves the
  website's key-set readers; it takes the next free number now.
- Nothing is mirrored: the platform's `packages/contracts` mirrors no key set. The website's readers move with the
  `Jwks` component (`edge-public.v1` 1.26.0 says how).

## key-incidents.v1.json

### 1.0.0 — unreleased (2026-10-22; FS08-104 and FS-08 §11's dated note of 2026-09-26; the go-live backlog's GLB:1067, PS-2080)

- New. The list a signing key's compromise publishes, at `/ct/incident-{date}.json`, the path FS-00 §6.2's amendment note
  of 2026-09-01 reserved for forged-certificate incident lists and nothing has emitted: the keys the incident concerns,
  each with the exposure window its enumeration covered (`from`, the earliest moment someone else may have held it;
  `until`, its containment), and every transparency-log entry in that window whose hash matches no issuance record, by
  its position (`seq`) and hash (`h`), once each, in log order. An enumeration that found nothing is published with
  `forged` empty. An issuance record missing from the log is a process failure and is never listed here; genuine
  certificates from the window are reissued with supersede links, which the log and the certificate records carry.
- Final once published, so the edge may cache it as a closed log segment: `{date}` is `date`, the UTC date of
  `generatedAt`, the instant the incident was recorded. A date names one list, and a later finding is a list of its own.
  The key set's `notAfter` for a listed key is the earlier of its retirement and `exposure.from`. A sandbox key is never
  named, because sandbox signatures never enter the log. `source` is required and admits `sample`, `fixture` and
  `platform` only.
- Nothing is published under it yet: no key has been compromised, `jobs.index-build` does not render the path (go-live
  backlog GLB:798, triage row L2.6-40), and the edge does not route it (L2.6-41), so the API description gains no
  operation for it in this release.
- Examples: `key-incidents.v1.example.json` (the compromise `jwks.v1.compromised.example.json` shows, two forged entries)
  and `key-incidents.v1.none-found.example.json` (a fixture plane's incident whose enumeration found nothing).
  `check:jwks` holds both to their dating, order and exposure rules, and proves 12 refusals and 3 admissions.

### 1.0.1 — unreleased (2026-11-10; PS-2080) — wording only

- Patch: the description says that the key set names each list from the key it concerns (`jwks.v1` 1.3.0,
  `psn:incidents`). No member moved.

### 1.0.2 — unreleased (2026-12-06; PS-168) — wording only

- Patch: `x-psn.phase` no longer says that the edge does not route the path. It has routed it since PS-2058, and
  `edge-public.v1` 1.29.0 describes the route (`getCtIncidentList`). Nothing is published under it yet, because no key
  has been compromised. No member moved.

### 1.0.3 — unreleased (2026-12-23; PS-5030) — wording only

- Wording only, a patch under policy 3: `x-psn.phase` no longer says that nothing is published under this contract because
  no key has been compromised. It says when a list is published, which stays true after the first incident. No member,
  value or constraint moves.

## ledger-row.v1.json

### 1.0.0 — unreleased

- Initial publication. The full row type enumeration, the captured foreign-exchange
  fields, the hold status, and the global hash-chain fields.
- Zero-amount rows (annotation, month note, month lock) are constrained to zero by the
  schema, so a correction can never be smuggled in as a narrative row.
- 2026-09-05 — pre-release rename, together with `ledger-export.v1.json` (ops decision
  D31 item 6, `COST-SUPPORT-MODEL-2026-09-05.md` §14): row type `levy` becomes
  `charged-to-fees`; the row-level `levyBps` is dropped, because no percentage levy
  exists; `holdStatus` `held-M+1` becomes `open-M+1`, described as the allocation-window
  state of intake data — the money itself is swept within 30 days of the rail payout.

### 1.1.0 — unreleased (2026-09-06; ops decisions D33 and D34)

- Additive. Two row types join the enum: `reserve-retention` (the operations reserve's
  retention, at most a published share of the month's fees until the reserve holds its
  target — D34 item 4) and `hardship-pay` (the steward hardship pay to the one essential
  operating role, only under the published rule, two caps of which the lower governs — D34
  item 3). Each is its own row even at zero, with its rule in `note`; the schema constrains
  both to non-positive amounts and requires the note.
- Additive. `recipientId` (`^rcp_[0-9abcdefghjkmnpqrstvwxyz]{26}$`): the listed recipient
  a `disburse` row transferred to. What is passed on goes directly, from the fees account,
  to the organisations on the published Recipient List — no intermediary, no pooled fund,
  no earmark (D33 items 1 and 4). `categoryFundId` is described as the basket of listed
  recipients in that category.
- Wording. `holdStatus` keeps both tokens — a published value is never renamed under the
  additive-only policy — and its description now states the rule the pending token names:
  lock before sweep (D33 item 4), the allocation computed at the lock no later than twenty
  days after the month's last rail payout, each recipient's share transferred on or before
  the thirtieth day. The intermediary and the earmark instruction leave every description;
  the file description names the four outgoing lines (D34 item 5).

### 1.2.0 — unreleased (2026-09-07; ops decisions D27, D29 §2 and D34 — the money contracts settled)

- `routingMode` takes the canonical enum of the record: `project_default | shadow |
  contributor_active` (URS MIL-014(e), GOV-038, ENG-032; FS-07 FS07-027 and FS-04 use exactly
  these three names, per ops decision D27 as amended at the fifth collision). It carried
  `shadow | live`, a pair no builder could satisfy against the record — and since the URS wins
  on WHAT, the URS enum governs what a published value means. `live` had no counterpart in any
  chapter: the three-tier hierarchy has a mode in which the contributor tier is not computed at
  all (`project_default`) and a mode in which it routes money (`contributor_active`), and a
  two-value field could express neither. *(Superseded, kept as history: `shadow | live`.)*
- `sponsor-ops-in` is REMOVED from the row-type enum. Sponsorship is not a ledger revenue
  class: a sponsor is a supporter (URS GOV-008 as noted by ops decision D29) which settles a
  listed direct invoice IN PLACE OF the fees account, by name and amount, published for the
  period — support never enters the fees account (D29 §2, invariant I4), an account that
  receives every Purpose Fee payout and nothing else and carries exactly the four outgoing lines
  of D34 item 5. Cost support is published in `cost-support.v1`, never as a ledger row.
  *(Superseded, kept as history: the row type `sponsor-ops-in`.)*
- Both are recorded as PRE-RELEASE changes. The additive-only policy governs a PUBLISHED
  version, and nothing in this repository has been released: no producer ever emitted
  `sponsor-ops-in` (the P-M2 intake subset never contained it and no allocation row exists
  before P-M3) and no artifact was ever published carrying `routingMode: "live"`. Had either
  value been published, the policy's answer would have been a new file beside this one rather
  than an edit — that is the rule, and this is the window in which it does not bite.
- Wording. `categoryFundId` now NAMES the file that enumerates the seven-category menu
  (`recipient-list.v1`, `$defs.categorySlug`). It said only "one of the seven published
  categories", which leaves an integrator asking which seven with nowhere to look; since no
  schema here may `$ref` another, a named pointer is the only form the self-containment rule
  allows. Nothing the schema validates changes.

### 1.2.1 — unreleased (2026-09-07, later)

- Wording only, `pre-release`. The category menu is now PUBLISHED in its own contract
  (`category-menu.v1.json`, added the same day), so this file's pointer names that
  publication instead of `recipient-list.v1`, which had declared itself the one
  enumerating file while no such contract existed. Nothing about the vocabulary changed —
  the same seven categories of the statutes' Art. 7 — and no constraint moved. `check:menu`
  now holds every copy of the enum identical to the published one, which is what a
  cross-file `$ref` would have done had self-containment allowed one.

### 1.3.0 — unreleased (2026-09-08)

- Additive. `$defs.githubNodeId` widens to
  `^([A-Za-z0-9_-]{4,128}|MDEwOlJlcG9zaXRvcnk[A-Za-z0-9+/=]{1,96})$`, and gains the description
  that says why: the second alternative is the legacy repository node_id form that
  `registry-v0-record.v1` 1.1.0 already accepts, whose `=` padding the first alternative cannot
  express — so a record the curated registry accepts is publishable in this artifact. Pure
  widening; every value that validated still validates. Eleven files define this `$def` and all
  eleven move in one step, `registry-v0-record.v1` being the twelfth that already published the
  two-form pattern and therefore the model. It is NOT closed to that file's narrower first
  alternative (`R_[A-Za-z0-9_-]{6,118}`): that would tighten eleven files, which is a different
  instrument from this one.

### 1.4.0 — unreleased (2026-09-08)

Every change in this section is `pre-release` under versioning policy §5: nothing has ever
been published under this file. No committed ledger month holds a row (FS07-100 — the v0
table is empty), so nothing already emitted becomes invalid, and from the first published
row the new-file rule binds absolutely.

- `fxRate` becomes a DECIMAL STRING — `{"type": "string", "pattern":
  "^[0-9]+\\.[0-9]{1,8}$"}` — where it was `{"type": "number", "exclusiveMinimum": 0}`
  (Q 774fe1d3, supervisor ruling of 2026-09-07). FS-07 §5 stores the rate as
  `numeric(18,8)`, and this member sits INSIDE the body `rowHash` is taken over (FS07-040,
  RFC 8785): a binary float has no single canonical spelling across languages, so two
  conforming implementations could hash the same row to different values, which is the one
  thing a hash chain may not permit. The pattern is the serialisation rule made mechanical
  — unsigned integer part, point, one to eight fractional digits, trailing zeros as
  recorded. `dependentRequired` is unchanged (`fxRate` still requires `fxSource` and
  `fxDate`), and the example moves to `"fxRate": "0.9"`. *(Superseded, kept as history: a
  JSON number.)*
- The retype does NOT carry `exclusiveMinimum: 0` across, and the pattern admits `"0.0"`
  where the old type refused `0`. Recorded as a decision rather than left to read as an
  oversight: the form Q 774fe1d3 fixed is `^[0-9]+\.[0-9]{1,8}$` verbatim, and narrowing a
  ruled-on pattern is not this change's to do. A captured rate of zero is not a meaningful
  rate, so closing the hole is worth doing — the file is pre-release, so policy §5 still
  permits it — but it needs an instrument that says so, and it is filed rather than taken
  here. Nothing enforced moves meanwhile: the v0 guard has applied this exact pattern since
  2026-09-07, so the zero string has been accepted on the producing side all along.
- Additive. `externalKey` (≤120): the upstream event's own key, which is what makes a row
  idempotent under at-least-once delivery — money-moving handlers are keyed by the rail's
  event id against a processed-events store and a duplicate delivery is a no-op rather than
  a second row (ENG-065, ENG-066). Unique across the ledger. Not personal data: an opaque
  provider reference, never a name, an address or a payment instrument (ENG-083).
- Additive. `lane` (`pass | project | portfolio | donation`) — the same closed set
  `ledger-export.v1`'s export row already published and this file did not carry, so the
  export named a member of the row that the row's own contract did not admit. The COM-009
  enumeration order is the order `cov-v1` evaluates; at P-M2 only `project` is purchasable
  (VS-14).
- Additive. `holdStatus` gains `not-applicable`, a third state for the zero-amount
  narrative rows (`annotation`, `month-note`, `month-lock`). Those rows carry no allocable
  money, so `open-M+1` and `released` both assert something untrue about them, and leaving
  the member off made a row outside the allocation window indistinguishable from one whose
  state nobody recorded. Widening: neither published token changes meaning.

### 1.5.0 — unreleased (2026-09-15; ops decision D42)

- Additive. Optional `scope` — the paid coverage of the term the row's money arrived for, in the
  shape `entitlement-record.v1` publishes (`$defs.scope`, copied because schemas here carry no
  cross-file `$ref`). Under D42 the published allocation rule attributes each payer's passed-on
  share by lane and scope — a Project to its repository, a Portfolio equally across its owner's
  active repositories, the Pass by the equal split with 1% per named repository — and a Portfolio
  or Pass row has no single `repoNodeId`, so without this member the rule could not be
  re-derived from the public ledger. It is never the usage declaration: the repositories a Pass
  buyer names are private and no published member carries them. Optional: rows written before
  the member existed carry `repoNodeId` alone, allocation rows carry none, and every row that
  validated still validates.
- Wording. `lane` no longer says only `project` is purchasable (D42).

### 1.5.1 — unreleased (2026-09-15; ops decisions D43 and D44)

- Wording (D43 items 1 and 4). `holdStatus` states one clock per payout: a month's allocation is
  locked no later than the twentieth day after the credit of the month's earliest rail payout,
  and each listed recipient's share is transferred no later than the thirtieth day after that
  credit, because every payout has its own deadlines. `recipientId` calls the Recipient List a
  versioned board list outside the statutes, no longer an annex to them. Descriptions follow ops
  decisions D43 items 1 and 4 (annexes out of the statutes; one clock per payout); no member,
  type, vector or answer changes.
- Wording (D44 item 5(a); the operator's default adopted 2026-09-15, which the operator may
  overturn). `payerName` is the literal `unnamed` on every row written from 2026-09-15: a payer
  that asked to be listed is named on the covered-organisations list (`covered-organisations.v1`),
  and the transparency pages show that name beside its rows by joining the list on `coId` at
  build time. No name enters the hash chain, and a change of choice, or an erasure request,
  reaches every page. A row written earlier may carry an opted-in name and keeps it; the member's
  type and bounds are unchanged.
- Wording (D44 item 7). `type` says that `topup-multiplier-in` is reserved: the voluntary
  multipliers were withdrawn before any sale, so no ledger writes it. The value stays in the
  enum, because a published enum value is never removed.

### 1.5.2 — unreleased (2026-09-23; ops REVIEW-2026-09-23 slice 2b, MC-5)

- Wording only. `month` is the BOOKING month: for an intake row the Europe/Zurich settlement month
  while that month is open, and — when it had already locked when the row was written — the first month
  after the lock frontier (statutes Art. 6a(4); FS07-042); the settlement instant stays in `createdAt`.
  `holdStatus` reads "while the row's `month` has not locked". `note` also carries the fixed
  booked-forward sentence of such a row, and "Annotation is the ONLY mechanism" now reads "for
  after-the-fact context about a LOCKED month". No property, type, enum or meaning of an existing row
  changes.

### 1.5.3 — unreleased (2026-10-05; ops decision D109 item 4)

- Wording only. `holdStatus` no longer says a month's allocation is locked "no later than the
  twentieth day" after the credit of the month's earliest rail payout. The founding papers dropped
  that lock day (D109 item 4): the allocation is locked before the transfer, and the transfer
  follows no later than the thirtieth day after each payout's credit (statutes Art. 6a(2) and (4);
  Calculation Rules Nr. 2 to 4). The thirty-day deadline, the per-payout clock and the token's
  name are unchanged. No property, type, enum or meaning of an existing row changes.

### 1.5.4 — unreleased (2026-10-09; ops decisions D124 and D125)

- Wording only. `holdStatus` no longer names the number of days. The statutes' outer limit for
  passing on Purpose Fees becomes 60 days (D125: Art. 6a(2) and (4), changed before the register
  filing), and the payouts credited in a month are transferred, as a rule, on the first bank
  working day of the following month (D124; Financial Regulation §4(4)). The description now
  says the share is transferred within the deadline of statutes Art. 6a(4), counted from the
  credit of the month's earliest rail payout, so it holds whatever number the statutes carry.
  The per-payout clock and the token's name are unchanged. No property, type, enum or meaning
  of an existing row changes.

### 1.6.0 — unreleased (2026-10-19; the credit-month key: ops decisions D60 item 2, adopted by D64 item 1, D123 item 2 and D125 item 3)

- Additive. Three row types join the enum. They are the rows the close of a month on the
  credit-month key writes inside its lock, before its allocation rows (Calculation Rules Nr. 4:
  a payout's month is the month of its first receipt):
  - `payout-assign`: one per intake row a carried payout settles. It names the intake row
    (`assignedLedId`), that row's month (`assignedMonth`), its amount with its sign
    (`assignedAmountMinor`) and the payout (`payoutRef`). Its own `amountMinor` is 0, so the
    chain's sum counts nothing twice; the close's pool counts `assignedAmountMinor`. The intake
    row keeps the month it was booked in and is never touched.
  - `payout-setoff`: one per deduction or credit the payment rail booked on a carried payout
    with no intake row of its own: its transfer fee, a fee kept on a refund or charged on a
    chargeback, a credit, a rebate, a chargeback warning and its reversal, a fee handed back on
    refunded tax, and the two amounts a close with a named divergence writes (`unexplained`,
    `unitemised`). Each reduces or adds to the net money, as ops decision D123 item 2 rules, and
    none is a running cost of the Association.
  - `interest-in`: one per credit of interest on the fees account, passed on with the close
    without costs or reserve retention (statutes Art. 6a(3)).
- Additive. Five optional members, each carried only by its own types: `assignedLedId`,
  `assignedMonth`, `assignedAmountMinor`, `payoutRef` (1 to 120 characters, the payout's
  remittance reference) and `movement` (ten values). A `payout-assign` row also carries the
  `scope` of the term its intake row's money arrived for, copied in its three members, so a
  credit-month month's allocation can be re-derived from its own file.
- The shape rules are four conditionals:
  - `payout-assign`: `amountMinor` 0; the four assignment members and `externalKey` required;
    `externalKey` is `asg:` and a `led_` id; no `movement`.
  - `payout-setoff`: `payoutRef`, `movement` and `externalKey` required; `externalKey` starts
    `set:` and names the movement after a second colon; no assignment member and no `scope`.
  - `interest-in`: `amountMinor` above 0; `externalKey` is `int:` and a `bsl_` id, the fees
    account's statement line that credited the interest; none of the five members and no
    `scope`.
  - Every other type: none of the five members. `scope` stays open to the types that carried it
    before.

  What a schema cannot say, a reader checks across rows: a `payout-assign` row's `externalKey`
  is `asg:` and its own `assignedLedId`; no `assignedLedId` appears on two `payout-assign` rows,
  in any months; and the assigned intake row is in `assignedMonth` with that amount, payer,
  purchase, lane, repository and scope.
- `movement` has no value for a charge a bank takes off a payout before the fees account credits
  it. Under the recorded default that charge is a bank charge of the fees account, a direct cost
  (statutes Art. 6(1) item 1), not a set-off. The question is still open: were the charge ruled a
  reduction of the payout's net instead, `bank-incoming-charge` would join the enum by a later
  minor.
- Wording. The file's description, `type`, `month`, `amountMinor`, `scope`, `externalKey` and
  `note` say what the new rows are. `holdStatus` now says each share is transferred "no later
  than the deadline of statutes Art. 6a(4), `transferDueBy` per payout" in the month's
  `cost-support.v1` document, the earliest of them where a close carries several payouts.
- Nothing is removed and no rule of an existing type moves, so every row valid under 1.5.4 is
  valid under 1.6.0. No committed row's `rowHash` preimage moves either: no existing row carries
  a new member (FS07-040).
- Three further examples are rows of the November 2027 close in `ledger-export.v1`'s credit-month
  example: `examples/ledger-row.v1.payout-assign.example.json`,
  `examples/ledger-row.v1.payout-setoff.example.json` and
  `examples/ledger-row.v1.interest-in.example.json`.
- *(2026-10-26: a hold released after its payout's close; the payout design's §2.7, its dated
  note of that day.)* Wording only. `payoutRef` names "the payout its close carries, or whose
  hold it releases (`payouts[]` `fate`)": an item held by the close that carried its payout is
  assigned, once its hold is released, by the first close after the release, and that
  `payout-assign` row and the item's fee set-offs name the earlier payout. No member, type or
  rule moves.
- *(2026-10-27: the released hold in the words that list a close's rows, and real digests in the
  three further examples.)* Wording only. The file's description lists a close's rows for the
  held items it releases too: one `payout-assign` per released item, and one `payout-setoff` per
  fee the payment rail kept or charged on one. `holdStatus` says that a `released-hold` entry
  never sets the deadline, as `cost-support.v1`'s `transfers` says it. The three further
  examples are still rows of `ledger-export.v1`'s credit-month example less `date`, and their
  hashes now recompute: only their `prevHash` and `rowHash` moved. No member, type or rule moves.
- *(2026-10-28: the released hold in the pool's sentence.)* Wording only. The description's
  credit-month paragraph now opens with the pool `ledger-export.v1` `poolBasis` names: the Purpose
  Fees of the payouts a close carries and of the held items the close releases. No member, type or
  rule moves.

### 1.6.1 — unreleased (2026-10-30; ops decision D64 item 1, with `transfers.v1` 1.0.0; PS-2586) — wording only

- A patch under policy 3, beside `ledger-export.v1` 1.9.1. The file's description called a
  `disburse` row "one transfer per listed recipient", and `recipientId` named "the listed recipient
  a `disburse` row transferred to". A month's lock writes each listed recipient's `disburse` row
  when it allocates the share, before any money leaves the fees account, and the transfers are
  published after they happen, in each month's own record (`transfers.v1`, the record ops decision
  D64 item 1 adopted). Both now say what the row is: the share the month's lock allocated to the
  recipient, transferred directly from the fees account, the day of each transfer being in the
  month's transfers record.
- No property, type, enum or rule changes: every row valid under 1.6.0 is valid under 1.6.1 and
  means the same, no `rowHash` preimage moves, and every example keeps its bytes.

### 1.6.2 — unreleased (2026-11-07; ops decisions D84 item 1 and D201 item 2, with `cost-support.v1` 1.7.0 and `ledger-export.v1` 1.10.0) — wording only

- A patch under policy 3. The description said the reporting currency is CHF with each transaction's rate captured on the
  row, and that the final currency ruling was URS §21 OPEN-26. D84 and D201 item 2 settled it: a row is in the currency of
  its month's cost-support table, the fees account's (US dollars) for every month from the first the table counts in it and
  francs before, and no row is converted. The month's one rate, for the figures that join two currencies without money
  changing hands, is on that month's `cost-support.v1` document (`rate`, 1.7.0), never on a row. A dated sentence says so,
  and the earlier sentence stays as history.
- `currency` says the same, its earlier words kept as history. The captured-FX members stay, for a row recorded natively in
  another currency, and keep their meaning.
- No property, type, enum or rule changes: every row valid under 1.6.1 is valid under 1.6.2 and means the same, no
  `rowHash` preimage moves, and every example keeps its bytes.

### 1.7.0 — unreleased (2026-11-05; FS07-020 and FS07-071 on the credit-month key)

- Additive. `pool-carry` joins the enum: the close of a month on the credit-month key writes one, first, when the month
  before closed with a pool below 0. It names that month in `assignedMonth` and carries its pool in `assignedAmountMinor`;
  its own `amountMinor` is 0, because the reversals behind that pool are already in the chain. Its `externalKey` is `car:`
  and that month, so a month's pool is carried once. It carries no payout, movement, intake row, purchase or scope.
- One conditional holds the shape; the five-members conditional lists the fourth type.
- Wording: the description, `type`, `month`, `amountMinor`, `externalKey`, `note`, `assignedMonth` and `assignedAmountMinor`
  say so.
- Nothing is removed and no rule of an existing type moves: every row valid under 1.6.0 is valid under 1.7.0, and no
  committed row's hash preimage moves. A further example: `examples/ledger-row.v1.pool-carry.example.json`.

### 1.8.0 — unreleased (2026-12-22; ops decision D273; PS-327, PS-3539, PS-3886) — pre-release

- **Pre-release (versioning rule 5): `fxRate` refuses a rate of zero.** A rate of zero is refused, by the rule set for
  every rate member: the lookahead `(?![0.]+$)` right after the `^` of the member's published pattern, the form itself
  unchanged (ops decision D273, 2026-12-05). So the pattern is `^(?![0.]+$)[0-9]+\.[0-9]{1,8}$`: the form Q 774fe1d3
  fixed stands word for word behind the lookahead, leading zeros and the one to eight places stay as they were, and only
  that form's spellings of zero (`"0.0"`, `"00.0"`, `"0.00000000"` and the like) are refused.
- This closes the hole the 1.4.0 entry recorded. The retype to the decimal string did not carry `exclusiveMinimum: 0`
  across, and the form admitted `"0.0"` where the old type refused `0`; closing it needed an instrument that says so, and
  ops decision D273 is that instrument. The rate stays the decimal string Q 774fe1d3 fixed.
- Nothing else moves. No member, type, enum, `required` list or `dependentRequired` changes, no committed row's hash
  preimage moves, and every example keeps its bytes: the one with a rate carries `"0.9"`. A row valid under 1.7.0 is
  valid under 1.8.0 unless its rate is a spelling of zero.
- `check:examples` holds the rule to planted rows edited from this file's example, with and without format: refused with
  each spelling of zero (`0.0`, `0.00000000`, `00.0`, `000.000`), and with nine places, which the form never admitted;
  admitted with the smallest rate eight places can write (`0.00000001`), the examples' own (`0.9`), a whole rate written
  with a zero fraction (`1.0`), a leading zero (`00.5`) and eight places (`10.12345678`). So a rule that moved anything but
  zero refuses or admits one of them.

### 1.9.0 — unreleased (2026-12-22; statutes Art. 7(6) and Art. 8(5), Calculation Rules Nr. 11 and Nr. 12; with `cost-support.v1` 1.10.0 and `transfers.v1` 1.5.0; PS-2911)

- A held share's re-entry: the one positive correction. A share allocated to a recipient struck from the List after its
  month's close is never transferred to it, and a later close passes it on to other recipients. That close writes one
  `adjustment` row for the whole share, positive: `correctsLedId` names the struck recipient's `disburse` row, whose
  amount it takes back, `recipientId` and `categoryFundId` are that row's, and `externalKey` is `hold:` and the hold's id.
- What each recipient receives of the share is inside its own `disburse` row of the close, so there is one row per
  recipient and month and one end-to-end identifier, and inside the `category-agg` row of its category. Both rows' notes
  say so. A reader who adds `disburse` rows over several months takes these `adjustment` rows off the sum, or counts the
  share twice.
- One conditional holds the shape: a key that starts with `hold:` belongs to such a row alone, above 0, with the row it
  corrects, the struck recipient, its category, the close's batch and a note, and with no purchase.
- Wording: the description gains A HELD SHARE'S RE-ENTRY; `amountMinor`, `externalKey`, `correctsLedId`, `recipientId` and
  `note` say so.
- No published row carries the key: every published row stays valid and means the same, and no `rowHash` preimage moves. A
  further example, `examples/ledger-row.v1.held-share.example.json`; `check:examples` holds the conditional to 14 planted
  refusals and 2 admissions.

### 1.9.1 — unreleased (2026-12-23; statutes Art. 6(6) items 2, 10 and 11, as amended on 19 December 2026; with `cost-support.v1` 1.11.0; PS-5013) — wording only

- FOUR OUTGOING LINES said that each line is capped. Two things were untrue: the transfers have no cap, and an excess for
  mandatory payments is charged above it. The paragraph now says so, and that the excess is never part of a
  `charged-to-fees` row's amount: the month's cost-support table states it.
- A HELD SHARE'S RE-ENTRY says which rows of a month together take its pool. It now counts an excess for mandatory payments,
  an amount held back, an amount taken up again and money that came back, where the month's cost-support table states one.
- `type`'s text no longer says that the fees account receives nothing but the Purpose Fee payouts. What it says of support
  stays: support never enters that account.
- No member, type, enum value or rule moves, and no published month has any of the four: every row stays valid and means
  the same.

## ledger-export.v1.json

### 1.0.0 — unreleased

- Initial publication. The monthly published export. The allocation policy and totals
  blocks are optional and absent in the first version, because no allocation runs yet.
- The shadow-routing label is a required member of its own section, so no consumer can
  strip it while keeping the numbers.
- 2026-09-05 — pre-release rename (ops decision D31 item 6, `COST-SUPPORT-MODEL-2026-09-05.md`
  §14; the ledger's M+1 hold is a hold of allocation data, never of money — the fees
  account is swept to the named intermediary within 30 days of each rail payout and the
  earmark instruction follows at month lock). There is no percentage levy: `policy.levyBps`
  is dropped; `policy.capBps` stays and is the ANNUAL cap on charged-to-fees;
  `totals.levy` becomes `totals.chargedToFees`; row type `levy` becomes `charged-to-fees`
  (one row per direct invoice nobody supported); `holdStatus` `held-M+1` becomes
  `open-M+1`; the `methodologyUrl` description names the annual cap and the M+1
  allocation window in place of a levy cap and a hold. The website's sample ledger and
  registry-v0 carry the same names — registry-v0's `ledger-month.v1` renamed its
  `hold_status` value `held` to `open-M+1` in its own commit later the same day (its real
  ledger held no row, so no committed row changed and the fixture chain was rehashed) —
  so the three agree on every name they share. *(Corrected the same day: as first written
  this line claimed agreement before registry-v0's rename had landed.)*

### 1.1.0 — unreleased (2026-09-06; ops decisions D33 and D34)

- Additive, mirroring `ledger-row.v1` 1.1.0: the row enum gains `reserve-retention` and
  `hardship-pay`; export rows gain `recipientId`.
- Additive. `totals` gains `reserveRetention` and `hardshipPay` (positive sums of the two
  D34 lines; zero is a published state), and `disbursed` is described as the sum of the
  per-recipient transfers (D33 item 1). `policy` gains the published caps as optional
  fields — `reserveRetentionBpsMax`, `reserveTargetMinor`, `hardshipCeilingMinor`,
  `hardshipBpsTrailing12` — every one an annex value proposed until the founding assembly
  confirms it, and every one able only to fall.
- Wording. `capBps` names the transfer charges on the outbound transfers as a direct-cost
  class (D33 item 5); `methodologyUrl` and `holdStatus` describe the lock-before-sweep rule
  in place of the M+1 window and the earmark instruction; the example's month note says the
  same. The website's sample ledger and registry-v0 take the same names in their own
  commits of the same day.

### 1.2.0 — unreleased (2026-09-07; ops decisions D27 and D34)

- Mirroring `ledger-row.v1` 1.2.0: `policy.routingMode` takes the canonical enum
  `project_default | shadow | contributor_active`, and `sponsor-ops-in` leaves the export row
  enum. Both pre-release, on the reasoning recorded in that section.
- Additive. `policy.hardshipEpisodeMonths` — ops decision D34 item 3(e): an episode of the
  steward hardship rule lasts at most twelve months and is renewed only by a members' vote. The
  rule was decided on 2026-09-06 and no field carried it, so a published policy block could
  state the month's two hardship caps and stay silent about the limit that ends the episode.
  The constitutional ceiling of twelve is the schema maximum; the published figure is an annex
  value [OPERATOR: confirm at the founding assembly] and, like every cap in the block, can only
  fall.
- Field names, reconciled once and recorded here so the FS-07 re-spec has one place to read the
  answer from. The FS-07 amendment banner of 2026-09-06 names the policy constants
  `reserve_pct_bps`, `reserve_target_minor`, `hardship_ceiling_minor`,
  `hardship_pct_trailing12_bps` and `hardship_episode_months`, and the export totals
  `reserveMinor` and `hardshipMinor`. The published contract keeps its own names —
  `policy.reserveRetentionBpsMax`, `policy.reserveTargetMinor`, `policy.hardshipCeilingMinor`,
  `policy.hardshipBpsTrailing12`, `policy.hardshipEpisodeMonths`, `totals.reserveRetention` and
  `totals.hardshipPay` — because those are the names a consumer validates against, and a
  chapter describing the schema is not the schema. The re-spec states the contract as published;
  the banner's forms are the record's own prose and stay as they are.
- Wording. The export row's `categoryFundId` gains a description — it carried none at all — with
  the same pointer to the file that enumerates the seven-category menu. Nothing it validates
  changes.

### 1.2.1 — unreleased (2026-09-07, later)

- Wording only, `pre-release`. The category menu is now PUBLISHED in its own contract
  (`category-menu.v1.json`, added the same day), so this file's pointer names that
  publication instead of `recipient-list.v1`, which had declared itself the one
  enumerating file while no such contract existed. Nothing about the vocabulary changed —
  the same seven categories of the statutes' Art. 7 — and no constraint moved. `check:menu`
  now holds every copy of the enum identical to the published one, which is what a
  cross-file `$ref` would have done had self-containment allowed one.

### 1.3.0 — unreleased (2026-09-08)

- Additive. Optional `source` — `registry-v0` | `sample` | `fixture` — the envelope's plane
  label. `sample` and `fixture` declare a NON-PRODUCTION plane: a page rendering such an
  artifact is labelled sample, and a production deployment refuses to serve it (FS-10 §2 v0
  note; the edge route answers `sandbox_artifact_on_prod`). `registry-v0` is the P-M2
  production source of record. Optional, so nothing already valid becomes invalid, and the
  enum widens additively when the P-M3 producer takes a value of its own. Authority:
  **Settled 2** above.
- Additive. `$defs.githubNodeId` widens to
  `^([A-Za-z0-9_-]{4,128}|MDEwOlJlcG9zaXRvcnk[A-Za-z0-9+/=]{1,96})$`, and gains the description
  that says why: the second alternative is the legacy repository node_id form that
  `registry-v0-record.v1` 1.1.0 already accepts, whose `=` padding the first alternative cannot
  express — so a record the curated registry accepts is publishable in this artifact. Pure
  widening; every value that validated still validates. Eleven files define this `$def` and all
  eleven move in one step, `registry-v0-record.v1` being the twelfth that already published the
  two-form pattern and therefore the model. It is NOT closed to that file's narrower first
  alternative (`R_[A-Za-z0-9_-]{6,118}`): that would tighten eleven files, which is a different
  instrument from this one.

### 1.4.0 — unreleased (2026-09-08)

Mirroring `ledger-row.v1` 1.4.0, and `pre-release` under versioning policy §5 on the same
reasoning: no month export has ever been published with a row in it.

- `$defs.exportRow.fxRate` becomes the same decimal string, and the example moves to
  `"fxRate": "0.9"` (Q 774fe1d3). The `exclusiveMinimum: 0` note in the `ledger-row.v1`
  1.4.0 section governs this member identically. *(Superseded, kept as history: a JSON
  number.)*
- `$defs.exportRow.holdStatus` gains `not-applicable`, as on the row.
- **`$defs.exportRow` becomes a SUPERSET of the hashed row.** It was a lossy projection:
  measured 2026-09-08 it lacked `month`, `emittingJob`, `createdAt`, `externalKey`,
  `batchId`, `commonsBps` and `routingMode`, so a row hashed over `ledger-row.v1`'s member
  set (FS07-040) could not be recomputed from the export — and the published methodology
  promises a reader can re-walk the chain from genesis. Conforming the builders to a lossy
  projection would have made that promise false, so the projection is what moved: all seven
  members are added, each definition copied from `ledger-row.v1` with its CONSTRAINTS
  UNCHANGED (self-containment forbids a `$ref` across files, so a copy is the only form
  available). Two of the seven — `externalKey` and `routingMode` — carry a description
  abridged to this file's house style, which already shortens or omits most of the
  descriptions it shares with the row, and which leaves `routingMode`'s full semantics,
  including its own pre-release correction note, on the published row field where they
  belong once. `date` stays as the row's UTC date. A complete hashed row now validates as
  an export row unchanged.
  ONE MEMBER IS EXPORT-ONLY, and the `rows` description now says so where a reader meets it:
  `date` is not a `ledger-row.v1` key, so it was never inside the hashed body, and
  recomputing FS07-040 over an export row means dropping `date` as well as `prevHash` and
  `rowHash`. `date` gains the description it never had, saying exactly that; every other
  member of `$defs.exportRow` is a hashed row member. Both worked examples — this file's
  and the API description's, JSON and CSV — now carry the complete row, so the one row all
  three share with `ledger-row.v1`'s own example has a byte-identical hash body in every
  place it is published. The CSV twin took three columns to get there — `fxSource`, `fxDate`
  and `prevHash`, in `$defs.exportRow` order — without which the flat rendering of a row
  published an unpaired `fxRate` that `ledger-row.v1`'s `dependentRequired` refuses, and
  left a reader without the one hash the FS07-040 recompute starts from; the CSV operation
  promises content identical to its JSON twin by construction, and FS07-052 has the CSV
  carry the same rows flat. The audit source of record is still the committed month files;
  the export becomes a second place the same check can run.
- `$defs.exportRow.repo` is RENAMED `repoNodeId` (policy §5). FS-07 §5.1 rules that every
  field name in that chapter is a `ledger-row.v1` property key verbatim, and this was the
  one export member that was not — one member under two names across the two files, which
  is also what stopped `rowHash` recomputing. FS-07 §6.2's illustrative block takes the one
  token with a dated note. `shadow.rows[].repo` does NOT move: `repo` is that object's own
  published member name (`shadow.rows[].required` is `["repo", "fund", "amountMinor"]`) and
  renaming it would put the chapter at odds with the contract. *(Superseded, kept as
  history: the export row member `repo`.)*
- The `rows` description now states the superset property and what it buys, so a reader
  does not have to diff two files to learn that a hashed row validates here.

### 1.5.0 — unreleased (2026-09-12)

- Additive. `source` admits a fourth value, `platform` — the P-M3 producer of record, the
  platform database rendered by the index-build job. The enum only widens and the member
  stays optional, so nothing that validated stops validating and `registry-v0`, `sample`
  and `fixture` keep exactly the meanings they had. This is the widening the member's own
  description reserved ("the enum widens additively when the P-M3 producer takes a value
  of its own"), and that description now says so and says what a reader may conclude from
  the value: the P-M3 producer writes `platform` in production and `fixture` in every
  other environment, so a synthetic plane is still declared as one and the production
  guard still refuses it. No second value was added — `dev` was considered and rejected
  for exactly that reason. Authority: **Settled 2** above, and ops decision D35 of
  2026-09-10, which authorises the P-M3 build.

### 1.6.0 — unreleased (2026-09-15; ops decision D42)

- Additive, mirroring `ledger-row.v1` 1.5.0: `$defs.exportRow.scope` with its `$defs.scope` copy,
  placed after `repoNodeId` in the property order — the order that IS the CSV twin's header. The
  CSV cell carries the RFC 8785 canonical JSON of the object, quoted per RFC 4180, so the flat
  twin states the same scope the JSON row does. The worked example here and the API
  description's JSON and CSV examples carry `scope` on their one intake row, which keeps that row
  byte-identical in its hash body with `ledger-row.v1`'s own example.

### 1.6.1 — unreleased (2026-09-15; ops decisions D43 and D44)

- Wording (D43 items 1 and 4), mirroring `ledger-row.v1` 1.5.1. `holdStatus` and the methodology
  description state one clock per payout — locked no later than the twentieth day after a
  payout's credit, transferred no later than the thirtieth, a joint month lock meeting the
  deadlines of the month's earliest payout. `reserveRetentionBpsMax` and `reserveTargetMinor` are
  figures in the statutes' own text (Art. 6g(1)–(2)), no longer annex values awaiting the founding
  assembly, and the retention applies to the Purpose Fees of each payout. The example's month
  note follows; its hashes are illustrative, as before. Descriptions follow ops decisions D43
  items 1 and 4 (annexes out of the statutes; one clock per payout); no member, type, vector or
  answer changes.
- Wording (D44 item 5(a)). `payerName` is the literal `unnamed` on every row written from
  2026-09-15; a listed payer's name is joined from `covered-organisations.v1` at render time and
  never written into a row.
- Wording (D44 item 7). `type` gains a description: the same enum as `ledger-row.v1`'s `type`,
  whose description governs, and `topup-multiplier-in` is reserved and never written because the
  voluntary multipliers were withdrawn before any sale. No enum value is removed, and the CSV
  twin's header is unchanged.

### 1.6.2 — unreleased (2026-09-23; ops decision D57 item 6)

- Wording only. Four descriptions said the operator's override of 2026-09-14 was "adopted in the statutes
  of 16 September 2026". The founding assembly was moved to 1 October 2026 and has not been held, so
  they now say the override is "written into the statutes set for adoption at the founding assembly of
  1 October 2026". No property, type, enum or meaning changes.

### 1.7.0 — unreleased (2026-09-23; ops REVIEW-2026-09-23 slice 2b, MC-5 and MC-6)

- Additive: a top-level `batch` object — `batchId`, `inputsDigest`, `recipientListVersion`,
  `costSupportSha256`, all required when the object is present — naming the allocation batch that
  wrote a locked month, the commitment to its frozen input, the Recipient List it paid against and the
  digest of the cost-support document the lock read (FS07-010, FS07-012; statutes Art. 6e(2)). Absent on
  a month no allocation locked. `inputsDigest` is described as a commitment an auditor holding the
  frozen input can recompute, not the public. `monthDigest` stays the one place the output digest is
  published.
- Wording: `policy` is "absent on a month no allocation locked" (it said "ABSENT at P-M2") and names
  the five members a producer writes; the struck hardship members and `commonsBps` stay in the contract
  and are never written. `shadow` is written only when the batch ran under `shadow` and tier 1 produced
  a row, aggregated per (repo, fund, voteSource) without `contributorRef`; `contributorRef` is, in a
  locked export, never a login.
- Wording, mirroring `ledger-row.v1` 1.5.2: the export row's `month` is the booking month (a row
  settled in an already-locked month books into the first month after the lock frontier, statutes Art.
  6a(4), FS07-042, with the settlement instant in `createdAt`); `holdStatus` reads "while the row's
  `month` has not locked"; `note` gains its description, covering the booked-forward sentence.
- `x-psn.phase` names the P-M3 blocks. No existing member, type, enum or meaning changes; every
  document valid under 1.6.2 is valid under 1.7.0.

### 1.7.1 — unreleased (2026-10-05; ops decision D109 item 4)

- Wording only, mirroring `ledger-row.v1` 1.5.3. The methodology description and the export row's
  `holdStatus` no longer lock a payout's allocation "no later than the twentieth day" (or "twenty
  days") after its credit. The founding papers dropped that lock day (D109 item 4): the allocation
  is locked before the transfer, and the transfers follow no later than the thirtieth day after the
  credit (statutes Art. 6a(2) and (4); Calculation Rules Nr. 2 to 4). A joint month lock still meets
  the deadlines of the month's earliest payout. The example's month-note says the same. No property,
  type, enum or meaning changes.

### 1.7.2 — unreleased (2026-10-05; ops decision D114)

- Wording only. `policy.reserveTargetMinor` no longer calls the reserve's target CHF 27,000 in the
  statutes' own text. Since D114, statutes Art. 6g(1) sets it by a rule: half of the previous
  financial year's direct costs of the Purpose Source activity, personnel included, whatever funds
  paid them, annualised where that year was shorter than twelve months, set and published by the
  board each January from the published monthly tables; in the first financial year, the direct
  costs incurred since founding, annualised. The member still carries the figure the board set
  for the month's financial year.
- `reserveTargetMinor` and `reserveRetentionBpsMax` no longer say they "can only fall". No cap is
  ever raised for a purchase already made (statutes Art. 22(4)); raising one for later purchases
  needs the consent of all members after published notice (Art. 22(2) and (3)). The struck
  hardship members keep their historical wording. No property, type, enum or meaning changes.

### 1.8.0 — unreleased (2026-10-06; ops decision D117)

- Additive. The shadow rows' `voteSource` gains `association` and `no-designation`. Each
  source a month's close reports now has a name (Calculation Rules Nr. 30, with the key's
  limb split in two as the orchestrator's D117 order §3 asks):
  - `contributor`: a contributor's own designation, for the categories it names;
  - `project-default`: the project's default, set by the repository's administrators, for
    the categories it names;
  - `association`: a share expressly left to the Association through *All*, by either
    designation;
  - `no-designation`: a share with no effective designation at the lock.

  The last two both follow the board's published allocation key (Nr. 29). They are named
  apart because D117 needs the difference between leaving a share to the Association and
  never choosing.
- Retired, not removed: `steward-default`. D117 retires the word "steward default". The value
  named a share with no designation before *All* existed, and `no-designation` is its
  successor. It is never written again, and it stays so that a document written under 1.7.2
  or earlier keeps validating (versioning policy 1). No producer has written it: the
  platform's month writer writes `contributor` alone.
- `voteSource` gains its description. `contributor` and `project-default` keep their meaning,
  the amount a designation sent to a category it names. Before *All* a designation had no
  other kind of line, and a share either one now leaves to the Association is `association`.
- The `policy` block's description gains its second source. A month locked while no
  allocation key is in force (D117 item 4; Calculation Rules Nr. 29) carries the statutes' cap
  (Art. 6(3)) and retention ceiling (Art. 6g(2)), the reserve target the board set for the
  financial year (Art. 6g(1)) as that month's cost-support document carries it, the routing
  mode and the algorithm version. The block never names the key; the month-lock note names the
  key in force or says that none is. No policy block has been published yet, so the change is
  minor (versioning policy 5).
- No member, type or existing meaning changes. Every document valid under 1.7.2 is valid
  under 1.8.0.

### 1.8.1 — unreleased (2026-10-09; ops decisions D124 and D125)

- Wording only, mirroring `ledger-row.v1` 1.5.4. The methodology description and the export
  row's `holdStatus` no longer say "the thirtieth day" or "thirty days". D125 makes the
  statutes' outer limit 60 days (Art. 6a(2) and (4), changed before the register filing), and
  D124 makes the first bank working day of the following month the usual transfer day
  (Financial Regulation §4(4)). Both descriptions now name the deadline of statutes Art. 6a(4),
  counted from each payout's credit, without its number. A joint month lock still meets the
  deadline of the month's earliest payout.
- The example's month-note says the share is transferred normally on the first bank working day
  of the following month and no later than sixty days after the credit of the month's earliest
  rail payout. No property, type, enum or meaning changes.

### 1.9.0 — unreleased (2026-10-19; the credit-month key, with `ledger-row.v1` 1.6.0 and `cost-support.v1` 1.4.0)

- Additive. `poolBasis`, `settlement-month` or `credit-month`, says which rule the month's pool
  follows, so a reader knows which rows to add up (FS07-020; ops decision D60 item 2, adopted by
  D64 item 1).
  - `credit-month`: the pool is the Purpose Fees of the payouts the close carries: those credited
    in the month, and any credited earlier and found only after its own month's close, which the
    next close carries under its own key (ops decision D125 item 3). It is the sum of
    `assignedAmountMinor` over the `payout-assign` rows and of `amountMinor` over the
    `payout-setoff` rows. The intake rows booked in such a month count in the month whose close
    assigns them, and interest is passed on beside the pool.
  - `settlement-month`: the pool is the intake booked in the month, as before.
  - A producer writes `credit-month` on every month from the first month on the key, open or
    locked. Absent means `settlement-month`: a month locked before the key keeps its bytes
    (FS07-051), and a P-M2 file allocates nothing.
- `totals.pool` gains its description: the pool by the rule `poolBasis` names. On
  `credit-month` it is written once the month is locked and equals the month's `cost-support.v1`
  `purposeFeesNetMinor`; interest is never part of it.
- Additive, mirroring `ledger-row.v1` 1.6.0. The export row admits the three new row types and
  the five members: a month on the credit-month key publishes its close's rows, and each must
  validate here unchanged so the chain re-walks from the export alone. The five members are
  APPENDED after `rowHash`, in `ledger-row.v1`'s order. The export row stays `ledger-row.v1`'s
  member set plus `date`, and every column a CSV twin already carries keeps its position.
- The CSV twin's header is now written down, in `rows`: `exportRow`'s members in their order,
  as both producers already render it. A month whose export does not say `poolBasis`
  `credit-month` leaves out the five new members, which no row of such a month can carry. So no
  twin already published changes a byte (FS07-051), and a credit-month twin carries the five as
  its last five columns.
- Wording (ops decisions D124 and D125, as in 1.8.1). The export row's `holdStatus` says each
  share is transferred "no later than the deadline of statutes Art. 6a(4), `transferDueBy` per
  payout" in the month's `cost-support.v1` document, the earliest of them where a close carries
  several payouts. It names no number.
- `x-psn.phase` names the credit-month months. Nothing is removed and no meaning moves: every
  document valid under 1.8.1 is valid under 1.9.0, and the main example is unchanged.
- A further example, `examples/ledger-export.v1.credit-month.example.json`: November 2027,
  locked on 1 December on the credit-month key. It carries a sale booked in November that is not
  in November's pool; four assignments (three October intake rows paid by payout
  `SAMPLE-REMIT-002711`, and a September one paid by `SAMPLE-REMIT-002710`, which reached another
  account of the Association in October and was found after October's close); three set-offs; an
  interest credit; the charged line, the retention, four transfers and the lock. Its sums agree
  with `cost-support.v1`'s example of the same month.
- *(2026-10-27: the key's rows tied to `poolBasis` by a rule, the released hold in the pool's
  words, and real digests in the example.)*
  - A document-level conditional (`allOf`): a month whose export does not say `poolBasis`
    `credit-month` carries no `payout-assign`, `payout-setoff` or `interest-in` row and no row
    with one of the five members. Until now only the descriptions said so. It narrows 1.9.0
    before any producer writes such a row: no document already published carries one.
  - Wording. `poolBasis` counts in a month's pool the held items its close releases, as
    `cost-support.v1` 1.4.0's `released-hold` entry does, and an intake row counts through the
    close that assigns it: the close that carries its payout or, for an item held there, the
    first close after its release. `holdStatus` says that a `released-hold` entry never sets the
    deadline.
  - The credit-month example's digests are real. Each `rowHash` recomputes from its row and its
    `prevHash`; `monthDigest` is taken over the month's rows less the lock row, as published;
    `headHash` is the last row's; and `batch.costSupportSha256` is the SHA-256 of the bytes of
    `cost-support.v1`'s credit-month example. Only hash values moved.

### 1.9.1 — unreleased (2026-10-30; ops decision D64 item 1, with `ledger-row.v1` 1.6.1 and `transfers.v1` 1.0.0; PS-2586) — wording only

- A patch under policy 3. `totals.disbursed` said its figure was "transferred directly to the
  listed recipients". It is the sum of the month's `disburse` rows, which the lock writes when it
  allocates the shares, before any money leaves the fees account; the transfers are published after
  they happen, in the month's own record (`transfers.v1`; ops decision D64 item 1). It now reads:
  the shares the month's lock allocated to the listed recipients, one row per recipient, each
  transferred directly from the fees account; the day of each transfer is in the month's transfers
  record.
- The export row's `recipientId` says the same, as `ledger-row.v1` 1.6.1's does.
- No property, type, enum or rule changes: every document valid under 1.9.0 is valid under 1.9.1
  and means the same, and every example keeps its bytes.
- *(2026-11-02: the credit-month example's `disburse` notes in the producer's form, with `transfers.v1` 1.1.0.)* Each of the
  four `disburse` rows of `examples/ledger-export.v1.credit-month.example.json` notes its share's first transfer identifier
  as the platform's allocator writes it, after the label `EndToEndId ` (FS07-062's ruling (c)), where the example wrote the
  bare identifier. `transfers.v1` 1.1.0's (d) reads the note so. The four row hashes, the lock row's `prevHash`,
  `monthDigest` and `rowHash`, and the export's `monthDigest` and `headHash` follow; nothing else moved, and no schema
  changed.

### 1.10.0 — unreleased (2026-11-07; ops decisions D84 item 1 and D201 item 2, with `cost-support.v1` 1.7.0 and `ledger-row.v1` 1.6.2) — pre-release

- **`currency` is the month's currency, the one its lock froze:** the `currency` of the `cost-support.v1` document the batch
  names (`batch.costSupportSha256`). An open month on the credit-month key is in the fees account's currency, and any other
  month in francs, the reporting currency every month had before (FS07-051: a month's export never changes). Every `*Minor`
  of `totals` and `policy` is in it, and each row carries this same currency: no row is converted. The member's earlier
  words stay as history.
- **Additive.** Optional `policy.reserveTargetCurrency`, written after `reserveTargetMinor` where the month's frozen
  cost-support document names the reserve's own currency (`reserve.currency`, 1.7.0): the target is then in the reserve
  account's francs while the rest of the block is in the month's currency. It stands only beside `reserveTargetMinor`
  (`dependentRequired`). Absent, the target is in `currency`, as in every month locked before. `reserveTargetMinor` and the
  block's description say the same, and the target's earlier words stay as history.
- **Pre-release (versioning rule 5):** `currency` was "Reporting currency (CHF)", and from now on a month counts in the
  currency its lock froze. Every export already published keeps its meaning, and every document valid under 1.9.1 is valid
  under 1.10.0. Every example keeps its bytes.
- `check:examples` holds the new member to planted documents edited from the credit-month export: refused without the
  target and in lowercase, and admitted beside the target of a month locked in US dollars.

### 1.11.0 — unreleased (2026-11-08; ops decision D200 item 3) — additive

- **Additive (rule 1): `batch.recipientListVersion` is no longer required.** A month whose close carries no payout,
  releases no held item and passes no interest on pays nobody, so nothing in it is computed against a Recipient List,
  and it locks whether or not a version is in force for it: nothing is withheld, so statutes Art. 8(5) has nothing to
  act on.
  Locked while no version was in force for it, its batch names none. A month locked while a version was in force for it
  names that version, whatever its close carried, as before.
- **A document-level conditional (`allOf`):** a batch that names no version belongs to a month whose export says
  `poolBasis` `credit-month` and carries no `payout-assign`, `payout-setoff`, `interest-in` or `disburse` row. A month that
  pays a recipient always names the version its transfers resolve against (`transfers.v1`).
- The member's and the block's descriptions say the same, and `x-psn.phase` names it. Nothing else moves: every document
  valid under 1.10.0 is valid under 1.11.0 and means the same, and every example keeps its bytes.
- `check:examples` holds the rule to planted documents edited from the credit-month export: a batch with no version is
  refused on a month that carries a `disburse`, `payout-assign`, `payout-setoff` or `interest-in` row and on a month that
  does not say `credit-month`, and admitted on a credit month whose rows carry none of the four.

### 1.11.1 — unreleased (2026-11-08; the orchestrator's answer of 2026-11-06T19:15Z on PS-2032, point 4, with `ledger-chain.v1` 1.2.1; PS-2773) — wording only

- A patch under policy 3. `headHash` and `prevHeadHash` said what they hold for a month with rows, the global chain head
  after its last row and before its first, and nothing for a month with none. Both producers publish such months: the
  current month on a plane with no row yet, and every month from the ledger's first to its latest, each open until its
  lock (the platform's renderer since platform `ed3250f6`, PS-2032, and the website's pre-launch builder since
  PS-2836). Such a month publishes the head it inherited in both members, the `rowHash` of the
  last row written in the months before it, or genesis when they have none: the chain did not advance over it. Both
  descriptions now say so after their unchanged first sentences, and `ledger-chain.v1` 1.2.1's entry for the month
  carries the same `headHash`.
- No property, type, enum or rule changes: every document valid under 1.11.0 is valid under 1.11.1 and means the same,
  and every example keeps its bytes.

### 1.12.0 — unreleased (2026-11-05; with `ledger-row.v1` 1.7.0 and `cost-support.v1` 1.8.0)

- Additive. The export row admits `pool-carry`, and `poolBasis` `credit-month` counts its `assignedAmountMinor` in the pool.
  `totals.pool` is the month's `purposeFeesNetMinor` plus its `poolCarryInMinor`, and below 0 where the month's payouts net
  below zero.
- The document conditional lists the fourth type among those only a credit-month export carries. No published document
  carries one.
- The CSV twin's header is unchanged: the row uses `assignedMonth`, `assignedAmountMinor` and `externalKey`, which are
  columns already.

### 1.13.0 — unreleased (2026-12-22; the orchestrator's word of 2026-11-25T13:56Z on PS-333, item 1) — pre-release

- **Pre-release (versioning rule 5): `$defs.exportRow` requires the ten members every row carries.** `required` was
  `ledId`, `seq`, `type`, `amountMinor` and `rowHash`; it adds `month`, `currency`, `emittingJob`, `createdAt` and
  `prevHash`, in the row contract's order, so it is the ten `ledger-row.v1` requires. 1.4.0 made the export row a
  superset of the hashed row's members but took on no obligation to carry them, so a row with those five removed still
  validated, and it could not be recomputed under FS07-040, whose hash starts from `prevHash` and covers the other four.
  Both producers already write all ten on every row: the platform's ledger table holds each of them as a column that
  cannot be empty, and the website's pre-launch builder publishes every member a row's month file holds, adding the
  chain members where a sample file has none, while its guards hold every committed month file to `ledger-row.v1`.
- Nothing else becomes required. `date` stays optional, and so does every member only some rows carry, as on the row:
  that an export row holds every member of its hashed body stays the producer's rule.
- The `rows` description says what the schema requires, its earlier sentence kept as history. Every example keeps its
  bytes: each row of both examples, and of the API description's, already carries the ten. A document valid under
  1.12.0 is valid under 1.13.0 when each of its rows carries the ten.
- `check:examples` holds the rule to planted documents edited from this file's example: refused without each of the
  five members, and without all five on an intake row and on a narrative row; admitted as the example stands, with
  `ledger-row.v1`'s own example as a row (its `date` added), without `date`, and with no captured rate at all.

### 1.14.0 — unreleased (2026-12-22; `ledger-row.v1`'s `dependentRequired`, mirrored; PS-341, PS-3538) — pre-release

- **Pre-release (versioning rule 5): `$defs.exportRow` carries the row's `dependentRequired`.** `srcAmountMinor` requires
  `srcCurrency` and `fxRate`, and `fxRate` requires `fxSource` and `fxDate`, exactly as in `ledger-row.v1`'s own
  `dependentRequired`, which its 1.4.0 entry records as unchanged by the rate's retype. This file's 1.4.0 made the export
  row the row's member set plus `date`, so that a complete hashed row validates here unchanged, and gave the CSV twin
  `fxSource` and `fxDate` so that it no longer published an unpaired `fxRate`. The schema itself never carried the pairing:
  an export row with a rate and no source or day, or with a source amount and no rate, was admitted here while the row
  contract refuses the same body.
- Nothing else moves. No member, type, enum or `required` list changes, and the CSV twin's header is unchanged. Every
  example keeps its bytes: of the two export examples' rows, only the main example's intake row carries a captured
  exchange, and it carries all five members. A document valid under 1.13.0 is valid under 1.14.0 when none of its rows
  carries a source amount without its currency and rate, or a rate without its source and day.
- `check:examples` holds the rule to planted documents edited from the main example: refused with a rate but no source, no
  day or neither, with a rate alone, with a source amount but no rate or no currency, with a source amount alone, and with a
  rate alone on the month note; admitted with the exchange whole, with none of it, with a rate, its source and its day but
  no source amount, and with a source currency, a rate's source or a rate's day alone, so a rule wider than the row's
  refuses one of them. The same edits, made to the same rows without their `date`, are held to `ledger-row.v1`, which
  refuses and admits each one alike.

### 1.15.0 — unreleased (2026-12-22; ops decision D273, with `ledger-row.v1` 1.8.0; PS-327, PS-3539, PS-3886) — pre-release

- **Pre-release (versioning rule 5): `$defs.exportRow.fxRate` refuses a rate of zero, as the row's does.** A rate of zero
  is refused, by the rule set for every rate member: the lookahead `(?![0.]+$)` right after the `^` of the member's
  published pattern, the form itself unchanged (ops decision D273, 2026-12-05). The pattern is the row's,
  `^(?![0.]+$)[0-9]+\.[0-9]{1,8}$`, so a complete hashed row still validates here unchanged.
- The 1.4.0 entry's `exclusiveMinimum: 0` note pointed at `ledger-row.v1`'s 1.4.0 section, which recorded the hole and
  left it to an instrument. Ops decision D273 is that instrument, and the hole closes here and on the row together
  (`ledger-row.v1` 1.8.0).
- Nothing else moves. No member, type, enum, `required` list or `dependentRequired` changes, the CSV twin's header is
  unchanged, and every example keeps its bytes: the one example row with a captured exchange carries `"0.9"`, and so
  does the API description's. A document valid under 1.14.0 is valid under 1.15.0 unless one of its rows carries a
  spelling of zero as its rate.
- `check:examples` holds the rule to planted documents edited from the main example's intake row, the one with a
  captured rate, with and without format, at the rates of `ledger-row.v1`'s plants: refused with each spelling of zero
  and with nine places; admitted with the smallest rate eight places can write, the examples' own, a whole rate with a
  zero fraction, a leading zero and eight places.

### 1.16.0 — unreleased (2026-12-22; the orchestrator's order of 2026-12-05T13:48Z section 7, which starts PS-3933 on PS-333's cut, and their answer of 2026-12-08T19:36Z, which agrees its scope and numbers it after PS-3538's and PS-3886's) — pre-release

- **Pre-release (versioning rule 5): `$defs.exportRow` requires, per row type, the members the row contract requires.**
  `ledger-row.v1`'s `allOf` holds nine per-type conditions, and the export row carried none of them: a `month-lock` row
  without `monthDigest`, a `reserve-retention` row without `note`, a `payout-assign` row without `assignedLedId` — each
  refused by `ledger-row.v1` — still validated inside an export, and each of those members sits in the hashed body
  (FS07-040), so a producer that dropped one published a row nobody could recompute, and the contract would not notice.
  The six conditions that require members are now mirrored onto `$defs.exportRow`, required-only and in the row
  contract's order: `monthDigest` on a `month-lock` row; `note` on a `reserve-retention` or `hardship-pay` row;
  `assignedLedId`, `assignedMonth`, `assignedAmountMinor`, `payoutRef` and `externalKey` on a `payout-assign` row;
  `payoutRef`, `movement` and `externalKey` on a `payout-setoff` row; `externalKey` on an `interest-in` row; and
  `assignedMonth`, `assignedAmountMinor` and `externalKey` on a `pool-carry` row. They are read from `ledger-row.v1`
  1.8.0, whose nine conditions are 1.7.0's, condition for condition: its one change, a rate of zero refused (ops
  decision D273), moved none of them.
- The row contract's per-type VALUE rules (a zero or bounded `amountMinor`, an `externalKey` form, the key members kept
  off the other types) are not mirrored: they bind the hashed row, whose own contract states them, and the document's
  `allOf` already keeps the key's members off a month that is not on the credit-month key. 1.13.0's "the ten members
  every row carries" stays exactly true; what moves is that a member only SOME rows carry is now required on exactly
  the types whose row contract requires it, and stays optional everywhere else.
- Both producers already write each member on its type, read before this bump. The platform holds them in `ledger_rows`
  itself — per-type CHECK constraints and the insert trigger's key grammar on the four credit-month types, and the lock
  writer composes every `month-lock` row with its digest and every `reserve-retention` row with its note, a line
  emitted every month with its rule in the note even at zero — and the exporter copies every member a row carries. The
  website's pre-launch builder takes no row these conditions reach from a committed month file: it refuses every type
  they name there, by name (a committed file's v0 whitelist is intake plus the narrative rows). Its sample allocator
  emits two of those types, a `month-lock` and a `reserve-retention` row in each locked sample month, and the sample
  plane publishes each with its member, the lock row's `monthDigest` and the retention row's `note`; the published-plane
  verifier already holds every published row, `date` dropped, to `ledger-row.v1` itself, whose conditions imply these.
- Nothing else becomes required: `date` stays optional, and so does every member no condition names, as on the row.
  Every example keeps its bytes: each conditioned row of the credit-month example already carries its members.
- `check:examples` holds the rule to planted documents edited from the credit-month export, one refusal per condition
  and member — eleven over the example's own rows, a `hardship-pay` strip on the retention row retyped (the struck type
  stays a published value, so a document written earlier may carry one), and three over a `pool-carry` row built from
  the export's own close, the example carrying none, its document admitted whole before its strips are refused. The
  admissions prove the rule is no wider: an intake row without `externalKey` and a narrative row without `note` stay
  admitted.

### 1.17.0 — unreleased (2026-12-22; with `ledger-row.v1` 1.9.0; PS-2911) — pre-release

- **Pre-release (versioning rule 5): `$defs.exportRow` requires on a held share's re-entry what the row contract requires.**
  `ledger-row.v1` 1.9.0 has one more condition that requires members, by the key and not by the type: a row whose
  `externalKey` starts with `hold:` carries `correctsLedId`, `recipientId`, `categoryFundId`, `batchId` and `note`. It is
  mirrored here as 1.16.0 mirrors the six before it, required-only: the key's form, the type and the amount's sign bind the
  hashed row. No published row carries the key.
- `totals.disbursed` is the sum of the month's `disburse` rows, as before. Where the month's close
  passed on held shares of struck recipients, their parts are inside those rows, so the figure is the cost-support
  document's `passedOnMinor` plus the month's `adjustment` rows whose `externalKey` starts with `hold:`. The member says so.
- `totals.pool` says that such a row is no part of the pool on either basis, and the export row's `externalKey` names the
  key.
- Nothing else moves: every example keeps its bytes, and the CSV twin's header is unchanged. A document valid under 1.16.0
  is valid under 1.17.0 unless it holds a row under that key without one of the five.
- `check:examples` holds the rule to planted documents, the credit-month export with the held-share example as a row:
  refused without each of the five members, and admitted whole.

### 1.17.1 — unreleased (2026-12-23; statutes Art. 6(6) item 9 and Art. 6(7) item 5, as amended on 19 December 2026; with `cost-support.v1` 1.11.0; PS-5013) — wording only

- `policy.reserveTargetMinor` says what the reserve's target is half of. Since 19 December 2026 the mandatory payments and the
  costs of running the Association do not count for it, and the sentence now leaves them out.
- `shadow` no longer says that no participation snapshot exists today: a published contract states a rule, not a day.
- No member, type, enum value or rule moves, and every published export stays valid and means the same.

## ledger-chain.v1.json

### 1.0.0 — unreleased

- Initial publication. Global chain head plus per-month digests. The genesis hash is a
  constant in the schema, not a convention in a comment.
- 2026-09-05 (movement decision D29 §6.1, §8): the description's reconciliation triad
  "append-only ledger, audited accounts, partner receipts" becomes "append-only ledger,
  the monthly table's evidence links (rail payout statement, invoices, supporter payments,
  bank lines), intermediary receipts" — the proof is publication to the invoice, not an
  auditor's signature, and the description now mirrors the ops record's VIS-01 as
  amended. Wording only; nothing the schema validates changes, so the version stands.
- 2026-09-06 (ops decision D33 items 1 and 2f): the reconciliation triad's last member
  becomes "the listed recipients' receipts" and the honest limit becomes "the bank legs to
  the recipients" — there is no intermediary. Wording only; the version stands.
- 2026-09-06, later the same day (ops decision D33 item 1): the same honest limit in the
  API description of `GET /v1/ledger/chain.json` (`openapi/edge-public.v1.yaml`,
  `getLedgerChain`) was missed in the pass above and now reads "the bank legs to the
  listed recipients", with the transfer-per-recipient pointer *(superseded: "the bank and
  intermediary legs")*. Wording only, in the API description; no schema and no version
  changes.

### 1.1.0 — unreleased (2026-09-08)

- Additive. Optional `source` — `registry-v0` | `sample` | `fixture` — the envelope's plane
  label. `sample` and `fixture` declare a NON-PRODUCTION plane: a page rendering such an
  artifact is labelled sample, and a production deployment refuses to serve it (FS-10 §2 v0
  note; the edge route answers `sandbox_artifact_on_prod`). `registry-v0` is the P-M2
  production source of record. Optional, so nothing already valid becomes invalid, and the
  enum widens additively when the P-M3 producer takes a value of its own. Authority:
  **Settled 2** above.

### 1.2.0 — unreleased (2026-09-12)

- Additive. `source` admits a fourth value, `platform` — the P-M3 producer of record, the
  platform database rendered by the index-build job. The enum only widens and the member
  stays optional, so nothing that validated stops validating and `registry-v0`, `sample`
  and `fixture` keep exactly the meanings they had. This is the widening the member's own
  description reserved ("the enum widens additively when the P-M3 producer takes a value
  of its own"), and that description now says so and says what a reader may conclude from
  the value: the P-M3 producer writes `platform` in production and `fixture` in every
  other environment, so a synthetic plane is still declared as one and the production
  guard still refuses it. No second value was added — `dev` was considered and rejected
  for exactly that reason. Authority: **Settled 2** above, and ops decision D35 of
  2026-09-10, which authorises the P-M3 build.

### 1.2.1 — unreleased (2026-11-08; the orchestrator's answer of 2026-11-06T19:15Z on PS-2032, point 4, with `ledger-export.v1` 1.11.1; PS-2773) — wording only

- A patch under policy 3: two descriptions said what neither producer publishes.
- `months` said "One entry per month that has rows". Both producers list months with no rows: on a plane with no row
  yet, the current month alone, open, with `rowCount` 0; and every month from the ledger's first to its latest, each
  open until its lock (the platform's renderer since platform `ed3250f6`, PS-2032, and the website's pre-launch builder
  since PS-2836).
  It now reads: every month from the ledger's first month to its latest, and the current month (the UTC month of
  `generatedAt`) with every month between it and the ledger's latest; a month with no rows has `rowCount` 0.
- `months[].headHash` said "The GLOBAL chain head at the moment this month was locked (or at `generatedAt` for an open
  month)". Both producers write the month's own head: its last row's `rowHash`, or, for a month with no rows, the head
  it inherited, the value its export publishes as `headHash` (`ledger-export.v1` 1.11.1). An open month's own head is
  not the global head at `generatedAt` once a row of another month has been written after its last row.
- No property, type, enum or rule changes: every document valid under 1.2.0 is valid under 1.2.1 and means the same.
  `edge-public.v1` 1.26.1's `genesis` example now lists the current month, as the first point says.

## cost-support.v1.json

### 1.0.0 — unreleased (2026-09-07; ops decisions D29 §3, D33 and D34)

- Initial publication, closing the planned-but-unbuilt entry above. ONE DOCUMENT PER CALENDAR
  MONTH: Purpose Fees received net of the rail's processing fee; the direct costs itemised to
  the invoice, each with its eligible class and, where one settled it, its named supporter;
  cost support by supporter; charged to fees as max(0, C − S) with the financial year's running
  total against the annual cap; the reserve retention with its note; the steward hardship pay
  with its source declaration; and what was passed on — one row per listed recipient (D33
  item 1), never one row per category fund.
- SUPPORTERS ARE ROWS, never schema constants, and an empty month is the same document with
  empty arrays, zero amounts and its notes. That invariance is the contract, not a convenience:
  when a supporter stops, its row goes to zero and falls off, and no heading, no rule text and
  no published claim changes (D29 §3, invariant I8).
- The identities a reader checks are stated in the schema description, because JSON Schema
  cannot express a sum across items: charged to fees is max(0, C − S); S ≤ C; passed on is
  F − charged − reserve retention − hardship pay; and the transfers sum to passed on. The two
  totals are written rather than derived, so the arithmetic can be checked against the file it
  is published in — the same treatment `purpose-yml.v1` gives its micro-share bound.
- `capBps` is `["integer","null"]` and REQUIRED. Null until the cap number is set with counsel
  and written into the constitution: the number is an open row of the record (URS §21 OPEN-05
  owns it; proposed default 15%, i.e. 1500 bps, an annex value [OPERATOR: confirm at the
  founding assembly]), and nothing renders a figure nobody has approved. Required-and-nullable
  rather than optional, on the `ct-segment.v1` reasoning: in an audit a missing key and an
  explicit null must not be distinguishable.
- `transfers[].status` is `scheduled | transferred`, and `date`, `receiptRef` and a NON-EMPTY
  `evidence` array are required only once it is `transferred`. The lock-before-sweep rule (D33
  item 4) leaves a real published state between the lock, no later than the twentieth day after
  the month's last rail payout, and the sweep on or before the thirtieth: the share is computed
  and the money has not moved. The distinction is in the contract so that a scheduled share can
  never be rendered as a transfer. The `minItems: 1` matters as much as the required key — the
  field's own description says a transfer nobody can check is not a published transfer, and this
  is the one line of the table where the money actually left the account, so the branch enforces
  what the sentence promises and matches the `minItems: 1` the invoice and supporter lines carry.
- `transfers` says which population it covers, because "one row per listed recipient" alone did
  not: for every category the month's allocation gave an amount to, there is one row per ACTIVE
  listed recipient of that category, in the shares the list's `shareRule` produces; a category
  the allocation gave nothing to has no rows at all. The example shows it — three categories
  received, and both listed recipients of each have a row, with largest remainder giving the odd
  minor unit to the one that comes first in the published list order.
- `$defs.directCostClass` enumerates the seven eligible classes of D29 §2.1, `transfer-charges`
  among them (D33 item 5). The *kind* rule is constitutional; the list itself is board-amendable
  with publication, so the enum may gain a class additively.
- Every line carries `evidence[]`, and an evidence link is `{kind, ref}` with an OPTIONAL `url`.
  Not every piece of evidence is a public URL — a statement line is a line — and a reference a
  reader can ask for by name is better than a link that pretends the document is online.
- Two things this contract deliberately does not have. NO ROUTE: the artifact is a published
  file that the transparency page renders, so `openapi/edge-public.v1.yaml` gains nothing and
  was not touched. NO CATALOGUED PATH: FS-00 §6.2 catalogues no artifact for this table (that
  deferral is deliberate), so `x-psn.artifactPath` says so and names the hand-maintained v0
  home instead of inventing a URL the record has not fixed.
- For the P-M3 producer: the names in THIS contract govern. The v0 table is hand-maintained in
  the website repository as one file with a `periods[]` member and carries earlier field names
  (`feesNetMinor`, `yearToDateChargedPct`, `capPct`, `passedOn`); it is a v0 rendering source,
  not a published contract, and it aligns when the producer is built.

### 1.0.1 — unreleased (2026-09-07, later)

- Wording only, `pre-release`. The category menu is now PUBLISHED in its own contract
  (`category-menu.v1.json`, added the same day), so this file's pointer names that
  publication instead of `recipient-list.v1`, which had declared itself the one
  enumerating file while no such contract existed. Nothing about the vocabulary changed —
  the same seven categories of the statutes' Art. 7 — and no constraint moved. `check:menu`
  now holds every copy of the enum identical to the published one, which is what a
  cross-file `$ref` would have done had self-containment allowed one.

### 1.1.0 — unreleased (2026-09-15; ops decisions D43 and D44)

- Additive (D44). `$defs.supporter.sponsorshipId`: when a supporter line was paid from a
  sponsorship, the id of that sponsorship in the published sponsor register (`sponsorship.v1`,
  `/sponsors.json`), and the supporter `name` is then the sponsor's name exactly as the register
  prints it. `reserve.movements[].sponsorshipId`: on an `unrestricted-income` movement paid from a
  sponsorship's unused balance when its period ends. A reader can follow a named supporter line
  or a reserve movement back to the invoice it came from. Both are optional; the existing example
  validates unchanged, and so does the same table with a supporter line carrying the member.
- Wording (D43 items 1, 4 and 7), descriptions only. Every cap is a figure in the statutes' own
  text (Art. 6(3), Art. 6g(1)–(2)), no longer an annex value awaiting the founding assembly; the
  eligible cost classes are those of the Cost Class Rules, the board rulebook under statutes
  Art. 22(7), no longer a statutes annex; the reserve target is CHF 27,000 in the statutes' own
  text, and the struck derivation from the essential operating role is recorded as struck; pay to
  a board member needs the prior minuted approval of at least two other board members with no
  interest of their own in any pay (Art. 6f(3)); and the transfers follow one clock per payout —
  the allocation is locked no later than the twentieth day after the credit of the month's
  earliest rail payout, and each share is transferred no later than the thirtieth day after that
  credit. The example's reserve note follows. Descriptions follow ops decisions D43 items 1 and 4
  (annexes out of the statutes; one clock per payout); no member, type, vector or answer changes
  by this wording.

### 1.1.1 — unreleased (2026-09-23; ops decision D57 item 6)

- Wording only. Five descriptions said the operator's override of 2026-09-14 was "adopted in the statutes
  of 16 September 2026". The founding assembly was moved to 1 October 2026 and has not been held, so
  they now say the override is "written into the statutes set for adoption at the founding assembly of
  1 October 2026". No property, type, enum or meaning changes.

### 1.2.0 — unreleased (2026-10-01; ops decisions D79 items 4.1, 4.3 and 4.4, and D80 item 4)

- Additive (Calculation Rules Nr. 17; D79 item 4.1 as corrected, D80 item 4). A bill the operations
  reserve advances is charged to the Purpose Fees once. When a close's fees cannot carry a direct
  invoice, only its charge is deferred, and the invoice itself is paid when due.
  - `$defs.directCost.reserveAdvanceMinor`, "advanced by the reserve": the part of an invoice the
    reserve paid when it fell due. The month that paid it lists the invoice in full, outside the
    charged line, beside the reserve's `direct-cost-out` movement of that amount. A named supporter
    may settle the rest of the same invoice, and its line carries that rest.
  - A top-level `deferredCharges[]` (`$defs.deferredCharge`), "deferred charge": the first close whose
    fees can bear the charge makes it, once and whole, inside the charged line and the running
    year's total against the cap, and the reserve's new `refill-from-fees` movement pays the reserve
    back. That close is normally a later month's, and it is the paying month's own where its close
    can carry the bill after all.
  - Two written totals, `reserveAdvanceTotalMinor` and `deferredChargesTotalMinor`, each required
    once its members appear. Identity (1) now reads max(0, C − S − A) + D, identity (2) S + A ≤ C,
    and identity (5) names the two new sums. With neither member present, every identity reads as
    it did, so every document written before still validates and reads the same.
- Additive. `reserve.movements[].kind` gains `refill-from-fees`. `reserve.movements[].invoiceRef`
  and `advancedIn` name the advance a `direct-cost-out` or `refill-from-fees` movement belongs to,
  and no other kind carries them. An advance and its movement are one document's, because an
  advanced invoice's `paidOn` is the day the reserve account books its payment. A deferred charge
  carries no day: like the retention, its refill is listed by the month the reserve account books
  it, the closing month itself or a later one.
- **Pre-release tightening (versioning rule 5).** A `direct-cost-out` movement must now carry
  `invoiceRef` and `advancedIn`. No stored document carries a `direct-cost-out` movement: no writer
  could compose a reserve movement before 2026-09-27, and the platform's reader has refused this
  kind since then. Nothing has been published under this file, so no document is affected.
- Additive (D79 items 4.3 and 4.4). `$defs.supplier`, on a direct cost and on a deferred charge,
  says who sent the invoice. A company is published by its legal name (`kind: company`,
  `legalName`). A natural person, sole traders included, is published by role only
  (`kind: natural-person`, `role`) and never by name. The schema refuses a name on a person and a
  role on a company. A related-party mark is not part of this change.
- Wording. The descriptions of `directCosts`, `supportTotalMinor`, `chargedToFeesMinor`,
  `yearRunningTotalMinor`, `reserve`, `directCost.supporter` and `directCost.paidOn` say what the
  advance changes. The reserve's description states the advance as the Calculation Rules state it:
  "as far as statutes Art. 6g(3) allows".
- Two further examples show a month whose reserve advances a bill, with a supporter settling the
  rest, and the close that charges it: `examples/cost-support.v1.reserve-advance.example.json` and
  `examples/cost-support.v1.deferred-charge.example.json`. The main example is unchanged.

### 1.2.1 — unreleased (2026-10-05; ops decision D109 item 4)

- Wording only. `transfers` no longer computes the month's allocation at a lock "no later than the
  twentieth day after the credit of the month's earliest rail payout". The founding papers dropped
  that lock day (D109 item 4): the lock comes before the transfer, and each share is transferred no
  later than the thirtieth day after that credit (statutes Art. 6a(2) and (4); Calculation Rules
  Nr. 2 to 4). A row published between the lock and the sweep still carries `status: "scheduled"`.
  No property, type, enum or meaning changes.

### 1.2.2 — unreleased (2026-10-05; ops decision D114)

- Wording only. `reserve.targetMinor` follows the rule of statutes Art. 6g(1) as D114 amends it:
  half of the previous financial year's direct costs under Art. 6, personnel included, whatever
  funds paid them (Purpose Fees, cost support, the operations reserve or free funds), annualised
  where that year was shorter than twelve months. The board sets and publishes it each January
  from the published monthly tables; in the first financial year it uses the direct costs incurred
  since founding, annualised. This replaces the fixed CHF 27,000 of D43 item 1. `null` still
  marks a month before the statutes were adopted.
- `yearRunningTotalMinor` no longer says that a year which would exceed the cap "is met by
  dropping or deferring the service". The statutes never required that: whatever would exceed the
  cap for the year is not charged to Purpose Fees, and is paid from money of the Association that
  is not Purpose Fees (Art. 6(4)). The `reserve` block uses the words of Art. 6g(3): the reserve
  pays direct costs that are not charged to Purpose Fees because of the cap.
- The top-level description no longer says that every cap "can only ever fall". The cap and the
  retention limit are the statutes' own figures (Art. 6(3) and 6g(2)), the target follows the
  rule of Art. 6g(1), and no cap is ever raised for a purchase already made (Art. 22(4);
  invariant I7). No property, type, enum or answer changes. The examples carry illustrative
  targets and validate unchanged; the `sponsorship-schedule.v1` example's `use-order` rule follows
  (see that section).

### 1.3.0 — unreleased (2026-10-07; ops FS07-062, the ruling on the transfer reference)

- `transfers[].endToEndId` admits the short form `psn-YYYYMM-<the last 12 characters of the
  recipient's ULID>`, 23 characters. The platform composes every new transfer reference this way
  (one function, `Psn.Allocation.TransferReference`, for the batch key, the bank file's
  `EndToEndId` and the ledger's `disburse` note).
- **Why:** ISO 20022 types `EndToEndId` as Max35Text, and the earlier form
  `psn-{month}-{recipientId}` is 42 characters, so no bank file could carry it.
  - Truncating it at the bank, or letting the published reference differ from the bank's, was
    refused: the bank echoes the reference back, and the receipt is matched to the transfer by it.
  - The month keeps references unique across months. Within one month the 60 random bits of the
    tail keep them apart, and the sweep refuses a month in which two recipients would share one.
- **Additive:** the earlier form stays valid, so any row written before the change validates
  unchanged. The examples keep the earlier form. No other property, type, enum or meaning
  changes.

### 1.3.1 — unreleased (2026-10-09; ops decisions D124 and D125)

- Wording only, as `ledger-row.v1` 1.5.4 and `ledger-export.v1` 1.8.1. The `transfers`
  description no longer says "no later than the thirtieth day". The statutes' outer limit
  becomes 60 days (D125; Art. 6a(2) and (4)), and the transfers are, as a rule, initiated on
  the first bank working day of the month after the credit (D124; Financial Regulation
  §4(4)). The description now names the deadline of statutes Art. 6a(4), counted from the
  credit of the month's earliest rail payout, without its number. No property, type, enum or
  meaning changes.

### 1.4.0 — unreleased (2026-10-19; the credit-month key, with `ledger-row.v1` 1.6.0 and `ledger-export.v1` 1.9.0; ops decisions D123 item 2 and D125)

- Additive. `payouts[]` (`$defs.payout`) lists the payouts the month's close carries, on a month
  whose pool follows the payouts credited in it (`ledger-export.v1` `poolBasis` `credit-month`;
  Calculation Rules Nr. 4). It is present on every such month, empty when the close carried
  none, and absent on any other month. Each payout carries:
  - `payoutRef`, the remittance reference that groups the month's `payout-assign` and
    `payout-setoff` ledger rows;
  - `creditedOn`, the day the Association first received it (the first receipt on another
    account of the Association, where it arrived there first; statutes Art. 6a(1)), with
    `creditMonth` and `closedLate`: credited in an earlier month and found only after that
    month's close (ops decision D125 item 3);
  - `netMinor`, what the payment rail paid, negative for a debit of a negative balance;
    `setOffs[]`, the rail's own deductions and credits, one entry per movement, with the
    movements of `ledger-row.v1` (ops decision D123 item 2); `heldMinor`, the part that belongs
    to purchases on a hold; and `bankDeductionMinor`, what a bank took off before the credit;
  - `deadlineDays` (60 since ops decision D125) and `transferDueBy`, `creditedOn` plus those
    days: the payout's own deadline (statutes Art. 6a(4));
  - `evidence`: the rail's statement of the payout and, once it is matched, the fees account's
    line that credited it; never a statement file or its hash.
- Identity (6) is new: where `payouts[]` is present, `purposeFeesNetMinor` is the sum over it of
  `netMinor` − `heldMinor`, and each `transferDueBy` is `creditedOn` plus `deadlineDays` days.
  The month's ledger rows grouped by `payoutRef` add up to each payout's `netMinor` −
  `heldMinor`. Only a ledger that moved to the key from the older rule can see a payout carry an
  item an earlier month already allocated; such an item is in neither figure.
- Additive. `interestMinor`: the interest credited to the fees account that the close passes on,
  the sum of the month's `interest-in` rows. Interest is not Purpose Fees and is passed on
  without costs or reserve retention (statutes Art. 6a(3)), so identity (3) becomes
  `passedOnMinor` = `purposeFeesNetMinor` − `chargedToFeesMinor` − `reserveRetentionMinor` +
  `interestMinor`. Absent, it is 0, and every identity reads as before.
- `bankDeductionMinor` follows the recorded default: a bank's charge on an incoming payout does
  not reduce the payout's Purpose Fees, which are the payment rail's figure (statutes Art. 5(5)),
  and is a bank charge of the fees account (statutes Art. 6(1) item 1). The question is still
  open, and `ledger-row.v1` 1.6.0 says what would change were it ruled the other way.
- Wording. `purposeFeesNetMinor` says what F is on a credit-month month. `transfers` says each
  share goes "no later than the deadline of statutes Art. 6a(4), `transferDueBy` per payout in
  `payouts[]`", the earliest of them where the close carries several, as `ledger-row.v1` 1.6.0
  and `ledger-export.v1` 1.9.0 say it.
- Nothing is removed and no meaning moves: every document valid under 1.3.1 is valid under
  1.4.0, and the three examples are unchanged.
- A further example, `examples/cost-support.v1.credit-month.example.json`: the close of November
  2027, the month of `ledger-export.v1`'s credit-month example. Two payouts, one of them
  October's and found late; a held purchase; three set-offs; an interest credit of 75; and four
  transfers due no later than 3 December 2027, the late payout's deadline.
- *(2026-10-26: a hold released after its payout's close; the payout design's §2.7, its dated
  note of that day.)* An item held by the close that carried its payout is assigned, once its
  hold is released, by the first close after the release, and that close's `payouts[]` lists the
  payout again, as an entry of its own:
  - `fate`, `carried` or `released-hold`; absent means `carried`.
  - `assignedMinor`, the sum of `assignedAmountMinor` over the entry's `payout-assign` rows, and
    `heldInMonth`, the month whose close carried the payout and held the items. Both are
    required on a `released-hold` entry and absent on any other.
  - On a `released-hold` entry `netMinor` is 0, because the payment rail's payment is in
    `heldInMonth`'s document and a year's sum of `netMinor` counts it once; `closedLate` is
    `true`; and `heldMinor` is negative, −(`assignedMinor` + the sum of `setOffs`), the held
    money released. One conditional holds the two members, `netMinor` and `closedLate`.
  - A `released-hold` entry never sets the close's deadline. It keeps its payout's own
    `deadlineDays` and `transferDueBy`, and the released money's transfer after that day is
    published as an overrun with the hold as its ground.
  - Identity (6) is unchanged: `purposeFeesNetMinor` is the sum of `netMinor` − `heldMinor` over
    every entry, whatever its fate, and each entry's ledger rows add up to its `netMinor` −
    `heldMinor`.
  - Wording: `purposeFeesNetMinor`, `payouts`, `$defs.payout`, `closedLate`, `netMinor`,
    `heldMinor` and `transferDueBy` say so, and `transfers` says that a `released-hold` entry
    never sets the deadline. Every document valid before is valid now, and the four examples are
    unchanged.
- *(2026-10-27: a released hold's two figures, and its example.)*
  - The conditional's `then` requires `heldMinor` on a `released-hold` entry, which always
    releases something, so "absent: 0" never describes it. Its value is not constrained: the
    formula in its description is the check.
  - It holds `bankDeductionMinor` to 0 there. The payout's credit, and any bank's charge on it,
    is in `heldInMonth`'s document, and writing the charge again would count it twice in a
    year's sum, as `netMinor` 0 already says of the payment.
  - Both narrow 1.4.0 before any producer writes a `released-hold` entry. `fate`,
    `heldMinor` and `bankDeductionMinor` say so.
  - A further example, `examples/cost-support.v1.released-hold.example.json`: the close of
    December 2027. Beside the payout credited in December it releases the 18000 that November's
    close held on `SAMPLE-REMIT-002711`, as an entry of fate `released-hold`, so the check across
    documents has a worked case: the entry's `heldInMonth` document, `cost-support.v1`'s
    credit-month example, lists the payout, its `heldMinor` including the released items. The
    released money keeps its payout's deadline, 3 January 2028, and the close's transfers are due
    by 1 February 2028, the December payout's.
- *(2026-10-29: a Paddle debit sets no deadline.)* Wording only. `transferDueBy`'s description now
  ends with what the member is on a Paddle debit (`netMinor` negative): the debit match's
  `creditedOn` plus `deadlineDays`, as the match records them, setting no deadline. A debit
  credits nothing and starts no clock (statutes Art. 6a(4)), so no reading of the close's deadline
  takes it. No member, type or rule moves, and every document valid before is valid now.

### 1.5.0 — unreleased (2026-10-29; ops decision D64 item 1, the checked register's row 24) — pre-release

- Identity (4) restated. The month lock reads and hashes this document before the allocation exists, and the bytes are
  never edited, so every document the lock froze carries `transfers: []`, and its published bytes failed identity (4) in
  every month that passes money on. D64 item 1 adopted the register's answer: the transfers are published as their own
  record after they happen, and the frozen file is never edited. That record is `transfers.v1` (`/transfers/{YYYY-MM}.json`,
  its section below), which names this document by the SHA-256 of its exact bytes, the export's `batch.costSupportSha256`.
- Identity (4) now reads: the month's transfers sum to `passedOnMinor`, as the rows of `transfers[]` where the document
  carries any, and otherwise as the rows of that record. Until the record is published, the identity is open, never failed:
  no transfer of the month has been executed, or the month's record is withheld. A month that passes nothing on meets it on
  its own empty array.
- Wording: `passedOnMinor` and `transfers` say the same, and `transfers` says that a frozen document carries no row.
- **Pre-release (versioning rule 5):** what identity (4) asks of a frozen document changed. No property, type or enum
  changes: every document valid under 1.4.0 is valid under 1.5.0, a document that carries its own rows reads exactly as
  before, and nothing frozen is edited. The five examples are unchanged. `cost-support.v1.credit-month.example.json`'s four
  `scheduled` rows are the shares as the month's close states them, and `transfers.v1`'s two examples say what became of
  them.

### 1.6.0 — unreleased (2026-11-02; ops decisions D64 item 1 and D177 items 2 and 3; the recipient accounts design's §4.9, §4.10 and §5.3; with `transfers.v1` 1.1.0)

- Additive. A document that carries rows of its own in `transfers[]`, as one written by hand may, can state each row as the
  month's transfers record states it from `transfers.v1` 1.1.0 on, so its table carries every element statutes Art. 6e(1)
  item 6 and Finanzreglement § 4 Abs. 5 ask of a transfer's line. A document the month lock froze carries no row
  (`transfers: []`, 1.5.0), and its record states them.
  - `endToEndId` admits a later attempt: `-n` after the short form, for n from 2 to 9 (a transfer the bank rejected, or one
    that was abandoned or came back, is prepared again under the next attempt). The row names the attempt that was executed;
    the `disburse` rows' note names the first, and every later attempt's identifier starts with it. The long form takes no
    suffix.
  - `status` admits `held`: the share is held back (statutes Art. 8(5)), with `heldOn`, the day, and `ground`, one of the four
    generic words of `transfers.v1` 1.1.0, never the cause the Association's records give. A share whose recipient was struck
    from the List after the close is `struck (Art. 7 Abs. 6)`, never `frozen` (ops decision D177 item 3). A held share carries
    no day of transfer, receipt, evidence or identifier.
  - A `transferred` row may carry what the transfer paid (`paidAmountMinor` in `paidCurrency`, the currency of the
    recipient's account), the rate the payment file converted the share at with the rate's day (`rate`, a decimal string,
    and `rateDate`, each only with the other), its charges as its debit line booked them (`chargesMinor`, the
    Überweisungsspesen, signed), and the mark «Einzelauslösung» (`singleRelease`, `true` or absent). None of them is on a
    share that is not transferred.
- Additive. `directCostClass` gains `fees-account-charges`: the rest of the fees account's own bank charges, keeping the
  account, receiving its incoming payments and a conversion that is no outbound transfer's (Cost Class Rules class 6).
  `transfer-charges` stays the outbound transfers' charges, one entry per transfer. A bank's charge on an incoming payout,
  which 1.4.0 calls a bank charge of the fees account (`bankDeductionMinor`), now has its class.
- Nothing is removed and no meaning moves: every document valid under 1.5.0 is valid under 1.6.0 and reads the same, and the
  five examples are unchanged.
- `check:transfers` holds the row's rules to planted documents edited from `cost-support.v1.example.json`, since no example
  carries them. The contract refuses a held share without its day or its ground, or with a day of transfer, a receipt,
  evidence, an identifier or a member only a transfer has; a ground outside the four and the status `frozen`; a day held or a
  ground on any other status; what a transfer paid, its currency, its rate, its charges or its release mark on a scheduled
  share; a rate without its day and a day without its rate; a rate that is no decimal string, a release mark that is not
  `true`, a payment of 0; attempt 1 as a suffix, a tenth attempt and the long form with a suffix; and a class no rule names
  (39 refusals with and without `format`; 2 by `format` alone, since this contract's days carry `format` alone). It admits a
  transfer and a scheduled share as 1.5.0 states them, a share held under each ground, a transfer with what it paid and its
  charges of 0, above 0 or below 0, a converted one with its rate and the rate's day, attempts 2 and 9, and the class
  `fees-account-charges` (14 admissions).

### 1.6.1 — unreleased (2026-11-04; FS07-051; the backlog triage's row L2.6-22, PS-2039, as the orchestrator answered it on 2026-10-21; FS-00 §6.2's dated note that adopts the path is the orchestrator's)

- **The path.** `x-psn.artifactPath` is `/ledger/{YYYY}-{MM}.cost-support.json`, beside the month's export, where until now
  it said the path was deferred. There is one document per locked month whose export names its frozen document
  (`batch.costSupportSha256`), and none for an open month or for a month whose export is withheld. Its bytes are the ones the
  month's lock froze, published verbatim and written once, so the file's SHA-256 is the export's `batch.costSupportSha256`,
  and the month's transfers record names the same bytes by the same hash (`transfers.v1` `costSupportSha256`).
- **The producer.** `jobs.ledger-publish` archives the stored bytes, as `{YYYY}-{MM}.cost-support.json` in the immutable
  archive and before the month's export, and `jobs.index-build`, the public plane's one writer (FS07-051), publishes them once
  the month is archived. The line named `jobs.ledger-publish` alone.
- Metadata only. No member, type, rule or example moves, and every document valid under 1.6.0 is valid under 1.6.1. The v0
  table the website renders from its hand-maintained file is named as before.

### 1.7.0 — unreleased (2026-11-07; ops decisions D84 items 1 and 4 and D201 item 2; the lock-currency record's A2 design, `design/money-policy/lock-currency-2026-11-06`, with the orchestrator's rulings on it) — pre-release

- **Why.** Since D84 the table counts in the fees account's currency, US dollars, and the operations reserve stays in its own
  account's francs. D201 item 2 settled how the two meet: a real exchange counts at what the bank booked, and a figure that
  joins the two currencies without money changing hands counts at one rate a month, the European Central Bank's euro
  reference rates of the month's last bank working day, printed on the table beside the figure. The contract had one
  currency per document and a place for neither.
- **The table's currency.** `currency` is the fees account's. Every `*Minor` member is in it except the reserve line's, an
  invoice's own amount and the other side of an exchange or of a converted transfer, each beside its own currency; the
  description's money sentence says the same. A document written before 1.7.0 is in the currency its writer named.
- **The reserve line's currency.** Optional `reserve.currency`: `balanceMinor`, `targetMinor` and every movement's
  `amountMinor` are in it, as the reserve account's statement shows them. A producer writes it on every document whose
  currency is not the reserve account's, and never equal to `currency`. Absent, it is the document's `currency`.
- **The month's rate.** Optional `rate`, `rateDate` and `rateSource`, each only with the others, and required wherever
  `reserve.currency` is present. `rate` is the units of the reserve's currency one unit of the table's bought: the cross of
  the ECB's quotes of `rateDate` (`rateSource.perEuro`, exactly as published), cut to six decimal places toward zero as the
  payment files cut theirs, a decimal string above zero (a reader refuses a rate at or below zero). An amount becomes the
  reserve's currency by multiplication and the table's by division, each rounded down. It serves the figures that exist only
  on paper and no other: the reserve's room to its target, an invoice the fees account did not pay, the year's cost cap in
  francs, and the francs of the direct costs the board sets the target from. `rateDate` is the latest ECB publication on or
  before the month's last bank working day, on the house bank's one calendar; once the month is locked it is a fact of the
  document and is never recomputed, so a bank-day list published later never moves it.
- **The bank's exchange on a movement.** A reserve movement may carry the exchange the bank booked (URS ENG-037): the other
  side, `srcAmountMinor` in `srcCurrency`, with the bank's `fxRate`, each requiring the others, and `fxRate` its `fxSource`
  and `fxDate`. A `retention-from-fees` names the month whose retention it receives (`retainedIn`), which no other kind
  names. Where `reserve.currency` is present a `retention-from-fees` and a `refill-from-fees` always cross the two
  currencies, so each requires the exchange, and the retention its `retainedIn`. The bank's rate is never the month's rate,
  except on a plane labelled `fixture`, whose SAMPLE movement says so in `fxSource`.
- **An invoice in another currency.** A direct cost may carry its own amount (`invoiceAmountMinor` in `invoiceCurrency`) and
  `invoiceRate`, the three together: the rate the fees account's debit implies where the fees account paid it, and otherwise
  the month's cross of the same quotes, from which `amountMinor` is computed.
- **Three identities appended.** (7) The retention's room is the room to the target at the month's rate, rounded down, so
  nothing is retained above the target at that rate. (8) An invoice in another currency counts at what really paid it, part
  by part, each part rounded down. (9) Across the two currencies an advance is what the reserve's payment came to in the
  table's currency: the dollars the bank paid out where it changed the reserve's francs into the table's currency to pay the
  invoice, and otherwise the reserve's own payment at the month's rate. A refill's other side is exactly the charge it pays
  back, a retention's exactly the retention of `retainedIn`, and the balance is never converted. The description's paragraph
  on an advance and `reserveAdvanceMinor` say the same, dated.
- **Pre-release (versioning rule 5), and final at the launch.** A table whose reserve line names its own currency must carry
  members it could not carry before: a tightening, made in place while nothing outside the build depends on it. From the
  launch, Tuesday 1 December 2026, this contract changes only additively, so these are the words the platform's money code is
  built to. Every document valid under 1.6.1 is valid under 1.7.0 and reads the same: nothing new is required of a document
  without `reserve.currency`, and no member, type or rule of 1.6.1 moved. The five examples are unchanged.
- **A sixth example**, `cost-support.v1.fees-currency.example.json`: a USD table for February 2027 on the credit-month key,
  its reserve in CHF, at the illustrative quotes of Friday 26 February 2027, USD 1.0850 and CHF 0.9375 per euro (rate
  0.864055). It carries a USD invoice, a CHF invoice the fees account paid (counted at its USD debit), an EUR invoice the
  founding members settled (EUR 52.40, USD 56.85 at the month's cross of 0.921658), and January's retention of USD 57.86,
  which the reserve account booked as CHF 49.38 at the bank's 0.8535; that leaves CHF 0.62 of room, USD 0.71 at the month's
  rate, which is what the month retains.
- **`check:examples` holds the new rules to planted documents**, each one edit away from that example: 51 refusals, each
  with and without `format`, 2 by `format` alone, and 8 admissions, among them the shape a document before 1.7.0 has. Each
  rule was proved able to fail first.
- **The citations name the Rules' new version.** Calculation Rules Nr. 33 and Nr. 34 are the numbers of the new version the
  board adopts before the first payout (D201 item 2); if it adopts other numbers, these citations change in place before the
  launch.

### 1.8.0 — unreleased (2026-11-05; FS07-020 on the credit-month key, the orchestrator's answer on PS-1959, reading 6) — pre-release

- A month whose pool is below 0. On the credit-month key a payment rail's debit is a payout with a negative `netMinor` (the
  reversal of a receipt, statutes Art. 6a(3)), and a debit larger than the month's other payouts takes the pool below 0.
  Until now no document could say so: `purposeFeesNetMinor` had `minimum: 0`, and identity (3) gave a negative
  `passedOnMinor`. The month could not lock, and every later month waited.
- `purposeFeesNetMinor` is signed. It stays the month's own Purpose Fees, identity (6) unchanged.
- Additive. `poolCarryOutMinor`: the month's pool where it is below 0. `poolCarryInMinor`: the month before's, which this
  close carries. Both present only below 0, and only on the credit-month key.
- Identity (3) adds the two carries: `passedOnMinor` = `purposeFeesNetMinor` + `poolCarryInMinor` − `poolCarryOutMinor` −
  `chargedToFeesMinor` − `reserveRetentionMinor` + `interestMinor`. Absent, both are 0, and every document reads as before.
- Identity (10) is new: the pool is `purposeFeesNetMinor` + `poolCarryInMinor`; `poolCarryOutMinor` is the pool where it is
  below 0; charges and retention never exceed the pool, and are 0 where it is at or below 0; a month's `poolCarryInMinor` is
  the month before's `poolCarryOutMinor`.
- Three conditionals hold what a schema can: a month that carries a pool out lists `payouts[]` and charges and retains 0; a
  month that carries one in lists `payouts[]`; a month whose `purposeFeesNetMinor` is below 0 states `poolCarryOutMinor`.
- Wording: the file's description gains A MONTH WHOSE POOL IS BELOW ZERO; `purposeFeesNetMinor`, `interestMinor`,
  `passedOnMinor` and `yearRunningTotalMinor` say so, the last that such a month lowers the year's cap and charges nothing.
- **Pre-release (versioning rule 5):** identity (10) adds a check a document could fail. No document is published on
  production, and the six examples meet it. Two further examples: `examples/cost-support.v1.negative-pool.example.json`
  (January 2028, a debit of 30000 against a payout of 9000) and `examples/cost-support.v1.pool-carry.example.json` (February
  2028, which carries the −21000).

### 1.9.0 — unreleased (2026-12-05; ops decision D273, with `transfers.v1` 1.4.0; PS-3516, PS-3891) — pre-release

- **Pre-release (versioning rule 5): no rate of the document is zero.** A rate of zero is refused, by the rule set for every
  rate member: the lookahead `(?![0.]+$)` right after the `^` of the member's published pattern, the form itself unchanged
  (ops decision D273, 2026-12-05). Five members move: a reserve movement's `fxRate`, the quotes of `rateSource.perEuro` and
  `$defs.transfer.rate` become `^(?![0.]+$)[0-9]+(\.[0-9]+)?$`, and the month's `rate` and
  `$defs.directCost.invoiceRate` become `^(?![0.]+$)[0-9]+(\.[0-9]{1,6})?$`. Leading zeros and the number of places
  stay exactly as they were, and only each form's spellings of zero (`0`, `0.0`, `00.000` and the like) are refused. Each
  member's description says so in one sentence.
- Until now the descriptions of the month's `rate` and of the quotes said "above zero", and told a reader to refuse a rate
  at or below zero, but each pattern admitted `"0"` and `"0.0"`, and the other three members said nothing. A rate or a
  quote of zero values a converted amount at nothing, and identities (7), (8) and (9), which divide by a rate, cannot be
  checked against one.
- Nothing else moves. No member, type, enum, conditional, `required` list or `dependentRequired` changes, and every example
  keeps its bytes: none carries a rate or a quote of zero. A document valid under 1.8.0 is valid under 1.9.0 unless one of
  the five carries a spelling of zero.
- `check:examples` holds four of the five to planted documents edited from the fees-currency example, with and without
  format. The month's `rate` and an invoice's `invoiceRate` are refused at each spelling of zero with one to three digits
  before the point and none to six after it (21 each), and a quote and the bank's rate of a reserve movement at each with
  none to nine after it (30 each). All four are admitted at the smallest rate those places can write (`0.000001`,
  `0.000000001`), with a leading zero (`00.5`) and written whole with a zero fraction (`1.0`). `check:transfers` holds a
  document's own transfer row the same way (30 refused, 3 admitted). So a rule that moved anything but zero refuses or admits
  one of them, and the earlier plants (a sign, an exponent, a comma, seven places) still stand.

### 1.10.0 — unreleased (2026-12-22; statutes Art. 7(6) and Art. 8(5); with `ledger-row.v1` 1.9.0 and `transfers.v1` 1.5.0; PS-2911) — pre-release

- **Identity (4) is restated.** The month's transfers sum to `passedOnMinor` and, beside it, the held shares of struck
  recipients the month's close passed on: the `adjustment` rows of the month's ledger export whose `externalKey` starts
  with `hold:`. They are no part of the month's pool, so nothing is charged or retained of them, `passedOnMinor` never
  counts them, and this document states none of them. A month without one reads as before.
- `passedOnMinor`'s description says the same.
- No property, type, enum or rule changes, and every example keeps its bytes. No published document's month carries such a
  row.

### 1.11.0 — unreleased (2026-12-23; statutes Art. 6(1), (3), (6) and (7) and Art. 6a(3), Financial Regulation § 4 and § 5 and the Cost Class Rules, all as amended on 19 December 2026; with `ledger-row.v1` 1.9.1; PS-5013) — pre-release

- **Why.** Since 19 December 2026 a payment the law demands may take a year over the 15 percent, as a line of its own, and
  the board may hold an amount back for one. Both leave the month's pool, so three published sums have to name them. And no
  sum knew money that comes back to the fees account, which the statutes count off the outgoing line it comes from (Art.
  6a(3) and Art. 6(6) item 7). From the public launch a sum is no longer changed in place.
- **Four optional amounts,** each above 0 where it is present and read as 0 where it is absent. `mandatoryExcessMinor`: what
  the month charges above the cap for mandatory payments. `heldBackOutMinor`: the amount its close holds back.
  `heldBackInMinor`: the amount the month before held back, taken up again. `outflowRefundsMinor`: what came back of the fees
  account's own outgoing lines, as far as they had been charged to the Purpose Fees, at what the bank booked, so with their share
  of an authority's interest or of a better exchange rate, which lowers no total; never what a supporter or the reserve paid, and
  never a transfer to a recipient.
- **Three grounds,** `mandatoryExcessGround`, `heldBackOutGround` and `outflowRefundsGround`: each is required with its amount and
  refused without it. The first two are the legal ground (Financial Regulation § 4 no. 5: each its own line with its legal
  ground), and the third says which bill the money is of, and of which month.
- **Identity (1)** takes the excess off `chargedToFeesMinor`. The bill of a mandatory payment stands in full in
  `directCosts[]`, so without this term the part above the cap would be counted inside it, and in the year's total.
- **Identity (3),** and `passedOnMinor`, take off the excess and the amount held back, and add the amount taken up again and what
  came back.
- **Identity (10)** bounds all four, charges, retention, excess and the amount held back, by the pool, the amount taken up again
  and what came back together, and the retention alone by the pool. The 1.8.0 conditional follows: a month below 0 may charge a
  mandatory payment of an amount taken up again, and of nothing else; what came back in it is passed on beside its pool.
- **`yearRunningTotalMinor` follows the cost,** as the new paragraph MONEY THAT COMES BACK says. It falls by what comes back as far as
  that had been charged inside the cap of the same financial year. A closed year stays as it is, and so does the total for what
  stood above the cap; of a payment charged in part above it, that part falls first.
- **One rule for the step between two months,** in the new paragraph AN EXCESS FOR MANDATORY PAYMENTS, AND AN AMOUNT HELD
  BACK: a month takes up the whole of what the month locked before it held back, never a part of it. What is then charged is
  in that month's own lines, inside the cap or above it, and what is still held is that month's own `heldBackOutMinor`.
- **Sentences that are untrue since 19 December 2026** say what the statutes and the Cost Class Rules say now: the four
  kinds of outgoing line; what a direct cost is, and that the movement bears its share of a mandatory payment and of the
  costs of running the Association; what is never eligible (Cost Class Rules section 3); what the operations reserve may pay.
  And three more: the entry's `amountMinor` is the movement's share where only a share of a mandatory payment or of a cost of
  running the Association falls on it, with the full amount stated beside it; an invoice the fees account paid sits inside
  `chargedToFeesMinor` but for a part above the cap; and neither of those two kinds counts for the reserve's target.
  The sentence that only the holder of one operating role is ever paid from Purpose Fees goes: it described the hardship
  rule struck on 2026-09-14. And the fees account does not receive "every Purpose Fee payout and nothing else": the text names
  what else the statutes let it receive. `x-psn.phase` no longer says that nothing is published yet.
- **No class is added.** `$defs.directCostClass` keeps its eight values and says that the Rules have classes without one.
- Every document valid under 1.10.0 is valid under 1.11.0 and reads the same: none carries a new member, and each reads as 0.
- `check:cost-support` holds the three sums and the new rules. It builds December 2028 to April 2029, in which an amount is
  held back twice, then charged in part inside the cap and in part above it, and a year goes over its cap for one mandatory
  payment; and seven months in which money comes back, four of them with the year's total reckoned by hand. 24 more planted
  documents are refused, and 14 more are admitted. No example file shows such a month yet: the list of classes has none for a
  mandatory payment.

### 1.11.1 — pre-release (2026-12-24)

- **`heldMinor` of a `released-hold` entry may be above 0 or 0.** The formula stays, −(`assignedMinor` + the sum of `setOffs`); the
  words beside it said that it is always negative. It is negative where a sale is released, above 0 where only a chargeback
  warning is, and 0 where the two cancel out.
- Why: whoever adds up the published months would have taken a correct entry for a fault. Words only: no rule of the schema
  changes, and every document that was valid stays valid.

## transfers.v1.json

### 1.0.0 — unreleased (2026-10-29; ops decision D64 item 1, the checked register's row 24; FS-07's dated note of 2026-10-29) — pre-release

- New. What became of one locked month's shares, at `/transfers/{YYYY-MM}.json` (the month in the path, outside `ledger/`, as
  the fees account's statement has it): one row per listed recipient the month's allocation gave a share to, `scheduled` or
  `transferred`, published after the transfers happen. FS-00 §6.2's dated note that adopts the path is the orchestrator's.
- **Why a record of its own.** The month lock reads and hashes the month's `cost-support.v1` document before the allocation
  exists, and that document is never edited, so it carries `transfers: []` and cannot say who was paid. D64 item 1 adopted
  the checked register's row 24: publish transfers as their own linked record after they happen, and never edit the frozen
  file. The record names that document by the SHA-256 of its exact bytes (`costSupportSha256`, the export's
  `batch.costSupportSha256`), and `cost-support.v1` 1.5.0 restates identity (4) through it.
- **The arithmetic a reader checks**, stated in the description:
  - the link;
  - the rows sum to the frozen document's `passedOnMinor`, which is the export's `totals.disbursed`;
  - one row per recipient of the export's `disburse` rows, with their summed magnitude and their category;
  - each `endToEndId` starts with the `disburse` rows' note, the first attempt's identifier;
  - `lockedAt` is the export's, and no transfer is dated before the lock's day.
- **A row**:
  - `recipientId`, `category`, `amountMinor` (the share, above 0) and `status` (`scheduled` or `transferred`);
  - on `transferred`, `date` (the day the fees account's statement booked the debit) and `endToEndId` (the executed
    attempt's, with `-n` for attempts 2 to 9, as `fees-account-statement.v1` shows it on the debit line);
  - `receiptRef` and the recipient's receipts as soon as they arrive (statutes Art. 6e para. 1 item 6 and Finanzreglement
    § 4 Abs. 5, in part), each `recipient-receipt` evidence entry by its `rct_` id and pinned by the SHA-256 of the receipt
    document (the orchestrator's word of 2026-10-21 on PS-2037);
  - a `bank-line` evidence entry by the bank's own reference for the entry, in the form the fees account's statement
    publishes it (`bankReference`), where the bank gave one;
  - `note`, in the producer's fixed words only.
  - Every reference has a fixed form: `receiptRef` and a `recipient-receipt` entry's `ref` are `rct_` ids, and a `bank-line`
    entry's `ref` is in `fees-account-statement.v1`'s `bankReference` form. With every object closed, no member can carry a
    name, an account or a screening.
  - A scheduled share carries no day, receipt or evidence, and carries the identifier of a prepared attempt where there is
    one.
- **Existence.** One document per locked month with at least one executed transfer, never before the month's export. A month
  without one has none, and identity (4) is open until it does; a month that passed nothing on never has one.
- **Not in version 1:** a share that will not be transferred to its recipient (a recipient struck after the close, statutes
  Art. 7 para. 6); a month holding one is withheld rather than published. Nor each line's transfer charges (the
  Überweisungsspesen) or the mark «Einzelauslösung» where one board member alone released the transfer, which statutes Art. 6e
  para. 1 item 6 and Finanzreglement § 4 Abs. 5 also ask of the line: they come with this record's 1.1.0, with `held`.
- **Regenerated in three cases only:** a share is transferred; a transfer comes back (the row goes back to `scheduled`, with a
  note); a receipt arrives. `generatedAt` is derived from the records: the latest of `lockedAt` and, for each transfer the
  record shows as executed, or in a note as returned, the instant the store recorded its booked debit line (the start of its
  booking day where the store names no line), and the start, in Europe/Zurich, of the day of each of the recipient's receipts
  filed against it. A return, or a receipt dated before what the record already shows, is the case it cannot date, and the
  description says so.
- `source` is required and admits `sample`, `fixture` and `platform`; `registry-v0` never held a transfer, and no sample
  plane's builder renders the record yet. Instants are FS-00
  §6.1's whole-second UTC spelling. Days and instants carry a pattern beside `format`, so a validator that treats `format` as
  an annotation still refuses a malformed one.
- **Examples:**
  - `transfers.v1.example.json`: November 2027, the month of `cost-support.v1`'s and `ledger-export.v1`'s credit-month
    examples, as first published. Three shares were transferred on 1 December, one has its receipt, and the fourth, whose
    first file the bank rejected, is scheduled under attempt 2.
  - `transfers.v1.returned.example.json`: the same record two days on. Attempt 2 is transferred, a second receipt has
    arrived, and one transfer came back and is owed again.
- `check:transfers` (new) holds the examples to the link (the SHA-256 of the cost-support example's own bytes), identity (4),
  the export's `disburse` rows, the row rules and the regeneration rule, each rule held to planted documents. It runs
  identity (4) as 1.5.0 restates it over every `cost-support.v1` example, and holds its verdict to eight planted pairs: the
  document the month lock writes (`transfers: []`) is met through its record, open without one, and failed by a record one
  minor unit short. It proves that the contract still refuses what must never be published (47 refusals with and without
  `format`, among them a receipt filed under a name and a bank reference longer than the bank's 35 characters, and one by
  `format` alone, a day that does not exist) and admits what a real month holds (10 admissions).

### 1.1.0 — unreleased (2026-11-02; ops decisions D64 item 1 and D177 items 2 and 3; the recipient accounts design's §4.9, §4.10, §5.3 and §7) — pre-release

- **`held`.** A share the Association holds back is published `held` (zurückgestellt, statutes Art. 8 para. 5) with
  `heldOn`, the day it was held, and `ground`, one of four generic words, never the cause the Association's records give
  (Finanzreglement § 9 Abs. 6 and 7): `struck (Art. 7 Abs. 6)`, `transfer returned`, `account not confirmed` and
  `a precondition of the transfer is open`. A share whose recipient was struck from the List after the month's close is
  `held`, `struck (Art. 7 Abs. 6)`, whatever the ground of the striking, and never `frozen` (ops decision D177 item 3). A
  transfer that came back reads `transfer returned` once the Association holds its share (statutes Art. 6a para. 3, which
  sends it to Art. 8 para. 5). Where more than one cause holds a share, the first of the four that applies. A held share
  carries no day of transfer, identifier, receipt or evidence.
  - 1.0.0 withheld a month holding a struck share, because it had no status for one. That month is now published.
  - A share whose transfer a prohibition of law blocks (statutes Art. 6a para. 5, «gesperrt») is shown as statutes Art. 8
    para. 5 shows such an amount, held back, under the generic ground its recorded cause maps to: `struck (Art. 7 Abs. 6)`
    once its recipient is struck (ops decision D177 item 3). The record never says that a share is blocked, or why
    (Finanzreglement § 9 Abs. 6 and 7). A block that rests on no cause the records name is not stated in this version.
- **The rest of a transfer's line** (statutes Art. 6e para. 1 item 6; Finanzreglement § 4 Abs. 4 and 5). A `transferred`
  row now carries:
  - `paidAmountMinor` in `paidCurrency`: what the transfer paid, in the currency of the recipient's account, as the
    Association's payment file instructed it;
  - `rate` and `rateDate`, exactly where `paidCurrency` is not the record's `currency`: the rate the payment file converted
    the share at, as a decimal string, and the day of that reference rate (ops decision D177 item 2). The rate is the one the
    European Central Bank's euro foreign exchange reference rates give, published on the bank working day before the
    payment file's requested execution date and crossed through the euro, and the amount paid is the share at it, rounded
    down;
  - `chargesMinor`: the transfer's charges, the Überweisungsspesen, as the fees account's statement books them on its debit
    line: the line's amount less the share, a new identity (g) held to the fees account's statement. It is negative where the
    conversion cost less than the share: a negative conversion cost of the fees account, booked against the transfer, never
    income. A charge the bank books on a line of its own is not in it: the Association's records do not tie such a line to a
    transfer yet, so the line's charges are met in part;
  - `singleRelease`, `true`, exactly where the Association's record of the transfer day states that one board member alone
    released the transfer: the mark «Einzelauslösung». It is absent where that record shows no single release, or holds no
    record of the day. The record of the transfer day is never published beyond this mark.
- **Words** (the orchestrator's of 2026-10-30 on L3-02):
  - (d): a row's `endToEndId` on a first attempt is the identifier the `note` of its `disburse` rows carries after
    `EndToEndId ` (FS07-062's ruling (c)), and every later attempt's starts with it. `endToEndId`'s description says the
    same. The platform's allocator writes each note so (`EndToEndId psn-…`); 1.0.0's words matched only the examples.
  - (f): `lockedAt` is the export's to the whole second, its fraction dropped and never rounded (the export states the lock
    row's `createdAt` with its milliseconds; this record's instants are whole seconds, FS-00 §6.1). `lockedAt`'s
    description says the same. (f) now holds a held share's day too: none is before the lock's day in Europe/Zurich.
  - The producer line ends "PS-153's will": the sample plane's builder that renders the record is that item's.
  - The returned note begins "Sent on {day} and returned by the receiving bank". On a share whose recipient is struck it
    ends there, and never says the share is owed again: such a share is never sent to its recipient again (statutes Art. 7
    para. 6, Art. 8 para. 5).
- **`generatedAt`** also takes the instant the store recorded each hold of the month's shares, and the instant each attempt
  was prepared, which is also the instant a hold ends (a hold is open while its share has no attempt at or above its own,
  migration 0087). So a share held back, the end of its hold and an attempt prepared move it. A return, an abandoned
  attempt and a receipt dated earlier are the cases it cannot date.
- **Regenerated** names a fifth case of change, which 1.0.0 had and did not name: an attempt prepared or abandoned adds,
  changes or removes the identifier a scheduled row carries.
- **Pre-release (versioning rule 5):** a `transferred` row must now carry `paidAmountMinor`, `paidCurrency` and
  `chargesMinor`, and (d) changes what a first attempt's identifier is compared with. No record has been published: no plane
  holds an executed transfer, and this version is on `main` before the payout pass runs on production.
- **Examples:**
  - `transfers.v1.example.json`: the 1 December run was released by one board member alone, so its three transfers carry the
    mark. One recipient's account is in CHF, one in EUR and one in GBP; the two conversions carry their rate, its day and the
    difference their debit lines booked.
  - `transfers.v1.returned.example.json`: the transfer that came back is now `held`, `transfer returned`, since 3 December,
    with its note; attempt 2, released by two board members, carries no mark.
  - `ledger-export.v1.credit-month.example.json`: its four `disburse` notes are in the producer's form, `EndToEndId psn-…`,
    with their row hashes, `monthDigest` and `headHash` (its own section, 1.9.1's dated note).
- `check:transfers` holds (d) to the labelled note and to two planted exports whose notes carry no label or another one; the
  rate to the currency paid and a payment in the record's currency to the share; a held share's day to the lock, a share
  held on the lock's own day passing, and to the record's own day; (g) to planted statements; and the regeneration rule to
  a transfer's paid amount, rate, charges and release mark. The contract refuses a ground outside the four (the raw cause,
  `screening`, `frozen`), a held share without its day or ground or with an identifier, a transfer without what it paid or
  its charges, a rate without its day, a rate that is no decimal string, a rate's day that is no day, the release mode, a
  rate's source text, and each new member of a transfer alone on a share that is not transferred: what it paid, its
  currency, its rate with its day, its charges and its release mark (80 refusals with and without `format`, 3 by `format`
  alone); it admits a share held under each ground, charges below 0 and a transfer two board members released (17
  admissions).

### 1.2.0 — unreleased (2026-11-16; the orchestrator's answer of 2026-11-04T16:49Z on PS-1906, reading 8, with the operator's word of 2026-11-04T17:42Z on its sentence; PS-2945) — pre-release

- Minor, and **pre-release** under versioning policy 5: `status` gains `paid-without-signoffs`. Every 1.1.0 document stays
  valid and reads the same; no example moves, and one is added.
- **Why.** A debit of the fees account made before two people had signed it off in the Association's records is recorded on
  the fees account's statement as an incident, never hidden (`fees-account-statement.v1` class `debit-without-signoffs`).
  When such a debit pays a share's prepared transfer, the transfer is never marked executed, so 1.1.0 could publish the
  share only as `scheduled`, which it defines as "the money has not reached the recipient": once a payment made by hand had
  reached the recipient, the record would say the opposite for good, while the statement shows the debit.
- **The status.** A share is `paid-without-signoffs` where a booked debit line of the fees account carries the identifier of
  the share's newest attempt, prepared and not yet executed, and the statement's current class of that line is
  `debit-without-signoffs`, a class that no later class replaces once given. The row carries `date`, required: the day the
  statement booked that debit (Europe/Zurich, never before the lock's day); and `evidence`, the line by the bank's own
  reference for its entry where the bank gave one, one `bank-line` entry and nothing else. The share is owed no further
  transfer. It carries no `endToEndId`, as the statement's incident line carries none, and none of `paidAmountMinor`,
  `paidCurrency`, `rate`, `rateDate`, `chargesMinor`, `singleRelease`, `receiptRef`, `heldOn` or `ground`: it is not a
  transfer as the Association's records make one, and no impact figure is drawn from it. The class reads as the operator
  gave it on 2026-11-04: "a debit made before two people had signed it off in the Association's records".
- **Regenerated.** A row now changes in six cases: the new one is a `scheduled` share becoming `paid-without-signoffs`, and
  it stays so. `generatedAt` takes the instant the store recorded the debit line that paid such a share.
- **Amended descriptions:** the document's (a paragraph of its own, the first paragraph's list of what a row says, and the
  regeneration case), `generatedAt`, `transfers`, `status`, `date`, `endToEndId`, `receiptRef`, `evidence`, `evidenceLink`
  and its `kind`, and `x-psn`'s `phase` and `producer` (the current class of each booked debit line that carries an
  attempt's identifier, through migration 0107's classes; the identifier is read to match the attempt and never published).
  The schema's first `allOf` block still keeps what a transfer has to `transferred`; its `else` now holds the new status to
  its day, admits its line, and refuses the rest.
- **Not stated in this version:** the mark «Einzelauslösung» on such a share. The Association's records do not hold how
  many board members released such a debit at the bank, so the row carries no mark. While the bank has set up no mandate
  for the transfer run on the fees account, the statutes have every debit of it released by two (Art. 19 Abs. 1 and 6).
  Once the bank sets one up, the steward's incident act records the bank's release, and a release by one board member
  alone carries the mark beside this status (an additive change). Also not stated: a month whose only payments are such
  debits, which has no executed transfer and so no record, as the path says; and a payment made this way that came back
  from the receiving bank, which stays `paid-without-signoffs`.
- `check:transfers` holds the new status: a new example, `examples/transfers.v1.paid-without-signoffs.example.json`
  (December 2027, linked to `cost-support.v1.released-hold.example.json` by its bytes' SHA-256: two shares transferred on
  3 January 2028, one paid on 4 January before two people had signed it off, and one scheduled), and a counter that fails
  when no example shows the status. Its day is held to the lock's day and to the record's own day; the regeneration rule
  holds that only a `scheduled` share becomes `paid-without-signoffs` and that it stays so on its day, each held to planted
  pairs that fail when the rule is removed. The contract refuses a status near the new one and the new status without its
  day or with an identifier, what a transfer paid, its currency, a rate with its day, charges, the release mark, a receipt
  (with its reference, and as evidence alone), a day held or a ground (92 refusals with and without `format`, 4 by
  `format` alone); it admits the status with its line, without one where the bank gave no reference, and with a note
  (19 admissions).

### 1.3.0 — unreleased (2026-11-18; the orchestrator's answer of 2026-11-18T16:48Z on PS-2945, follow-up 1; PS-3181) — pre-release

- Minor, and **pre-release** under versioning policy 5: what `paid-without-signoffs` means, and when a month has a document,
  change; no member, type, pattern or enum value moves, so every 1.2.0 document validates under 1.3.0 and the reverse.
- **Any attempt.** A share is `paid-without-signoffs` where a booked debit line of the fees account whose current class is
  `debit-without-signoffs` carries the identifier of ANY attempt of it, while no attempt of it stands executed: the newest,
  prepared or signed, as in 1.2.0, or an earlier one abandoned or returned since, which 1.2.0 did not read. The money left
  the account with that debit whatever became of the attempt. A held share (a returned transfer's attempt paid by hand) can
  so become `paid-without-signoffs`, as a scheduled one could.
- **Owed again.** Such a share stays `paid-without-signoffs` until the return of that debit is recorded: a booked credit of
  the fees account that the Association's records name as that debit's return (`fees-account-statement.v1` class
  `outflow-refund`). The money came back, so the share is owed again, `scheduled` or `held`, and the debit stays on the
  statement as the incident it was. 1.2.0 kept the share `paid-without-signoffs` for good ("Not stated in this version",
  its point (c)).
- **The path.** A locked month with a share paid that way has a document though none of its transfers was executed; the
  first run after the share is paid renders it. A month whose only such share is owed again keeps the document it had.
- **`generatedAt`** counts, for each share shown `paid-without-signoffs`, the later of the instant the store recorded the
  debit line and the instant that line was recorded as the incident, and the same two instants of such a debit whose
  return is recorded since. The instant of the return itself is among THE CASES IT CANNOT DATE.
- **Amended descriptions:** the document's (THE PATH, PAID BEFORE TWO PEOPLE HAD SIGNED IT OFF and REGENERATED),
  `generatedAt`'s and `status`'s. `check-transfers` moves with it: a share paid that way may become `scheduled` or `held`
  again, and a `held` share may become one, each now among the cases it passes; one re-dated while it stays so, or one that
  becomes `transferred` at once, is still flagged.

### 1.4.0 — unreleased (2026-12-05; ops decision D273, with `cost-support.v1` 1.9.0; PS-3516, PS-3891) — pre-release

- **Pre-release (versioning rule 5): `rate` refuses a rate of zero.** A rate of zero is refused, by the rule set for every
  rate member: the lookahead `(?![0.]+$)` right after the `^` of the member's published pattern, the form itself unchanged
  (ops decision D273, 2026-12-05). So `$defs.transfer.rate` becomes `^(?![0.]+$)[0-9]+(\.[0-9]+)?$`, the form a cost-support
  document's own transfer row takes with it (`cost-support.v1` 1.9.0). Leading zeros and the open number of places stay as
  they were, and only the form's spellings of zero (`0`, `0.0`, `00.000` and the like) are refused. The member's description
  says so in one sentence.
- Nothing else moves. No member, type, enum, conditional or `required` list changes, and every example keeps its bytes: the
  converted transfers carry `1.0612` and `0.8913`. A record valid under 1.3.0 is valid under 1.4.0 unless a transfer's rate
  is a spelling of zero.
- `check:transfers` holds the rule to planted records edited from the main example's transfer paid in euros, with and without
  format: refused at each spelling of zero with one to three digits before the point and none to nine after it (30);
  admitted at the smallest rate nine places can write (`0.000000001`), with a leading zero (`00.5`) and written whole with a
  zero fraction (`1.0`).

### 1.5.0 — unreleased (2026-12-22; statutes Art. 7(6) and Art. 8(5); with `ledger-row.v1` 1.9.0 and `cost-support.v1` 1.10.0; PS-2911) — pre-release

- **Identity (b) is restated.** The rows sum to the frozen document's `passedOnMinor` and, beside it, the held shares of
  struck recipients the month's close passed on, which together are the export's `totals.disbursed`. Each recipient still
  has one row, with one amount and one identifier: what it receives of such a share is inside its `disburse` row.
- **A struck recipient's share, once passed on.** It stays `held` in the record of the month that allocated it, and its row
  gains a `note` that names the close that passed it on: the record states what became of the month's own shares, and the
  money is in that later close's transfers. That is the seventh case in which a row changes, and the instant of that
  close's lock dates the record (`generatedAt`).
- **Identity (d) says where the identifier ends:** at the next space, or at the note's end. The `disburse` note of a
  recipient that receives a part of a held share names it after the identifier (`EndToEndId psn-… · 500 of it from the held
  share of …`), so a reader that took the rest of the note would find no transfer that carries it. Every earlier note ends
  with its identifier.
- No property, type, enum or rule changes: every document valid under 1.4.0 is valid under 1.5.0, and every example keeps
  its bytes. `check:transfers` holds the restated sum to planted exports: a held share passed on in the export and not in
  the record, or the reverse, one minor unit off, and an `adjustment` that is no re-entry are each flagged.
- Wording. `x-psn.phase` no longer says that no transfer has been executed and that no document exists outside the examples.

## fees-account-statement.v1.json

### 1.0.0 — unreleased (2026-10-21; statutes Art. 12 para. 1 and Art. 20 para. 1; the payout design's §11.2)

- New. The published statement of the fees account for one locked month, at `/fees-account/{YYYY-MM}.json` (the month in
  the path, outside `ledger/`, as the designations summary's `/designations/{YYYY-MM}.json`): the account's opening and
  closing balances for the month, and every line the bank booked on the fees account in the month, one row each, in
  booking-date order, leading from the one balance to the other. The statutes make this statement the proof of the
  money rules: every allocation and every transfer is reconcilable against it (Art. 12 para. 1), without a profession
  (Art. 20 para. 1). FS-00 §6.2's dated note that adopts the path lands with this version and records the departures
  below.
- `x-psn.authoritative` is `false`, as for the other contracts something else governs (`recipient-list.v1`'s annex, for
  one): the bank's booked statement governs the records this document restates, and where the two disagree the bank's
  statement governs.
- One document per locked month from the account's opening month (`accountOpenedOn`), so that an absent document can be
  told from a month without movement: a month in which the bank booked nothing has a document with no line (`lines` may
  be empty) and two equal balances. An open month has none, and neither has a month before the account was opened or a
  withheld month: one holding a personnel line (below), one whose balances the Association's records do not hold yet, or
  one whose lines do not lead from its opening balance to its closing balance, each with an alarm. A month withheld
  after its statement was published keeps that document as published, and the digest and count of the batches its
  producer appends keep it too, so a withdrawal moves no public number. Rendered by `jobs.index-build` from the first run
  after the lock at which the month's balances are recorded, and never before the month's ledger export is published,
  from the fees account's lines and their classes (platform migration 0094) and the month balances the payout pass
  records (platform migration 0111), through migrations of their own: a view that gives `indexbuild_ro` ten columns of
  each booked line, the end-to-end identifier only where it has the Association's own form, a column-scoped read of the
  classes, and a column-scoped read of the balances. None reaches a column that can name a counterparty, nor who
  classed a line and why, nor the account's number or a bank file.
- The balances: `openingBalanceMinor`, the balance at the start of the month's first day (or of `accountOpenedOn` in the
  opening month), and `closingBalanceMinor`, at the end of its last day, in minor units of `currency`, negative for a
  debit balance. Each is the figure the bank's booked statement states, a statement that starts the month's first day and
  one that ends its last day, as the payout pass records it from its own parse of the account's statements for each
  month it proves, never derived from the lines. The lines bridge the two (the opening balance, plus the credits, less
  the debits, is the closing balance), every line is in the document's currency, and a month whose lines do not is not
  published. `accountOpenedOn` is the day the account opened, as the month's own balances record states it.
- Each line: `bookingDate`, `valueDate` where the bank gave one, `direction` (`credit` or `debit`), the bank's `reversal`
  indicator, `amountMinor` (always positive) and `currency` as the bank booked them; `class`, the line's current class in
  the Association's records (the nineteen of the payout design's §6); `bankReference`, the bank's own reference for the
  line's entry or transaction (ISO 20022 `AcctSvcrRef`), which the transactions of one collective entry can share; and,
  on a `transfer-out` or `transfer-returned` line only, `endToEndId`, the identifier of the Association's own transfer,
  `psn-YYYYMM-` and twelve characters, with `-n` for its attempt n from 2 to 9 (the first attempt's is `cost-support.v1`'s
  `transfers[].endToEndId`). An identifier in any other form, which a paying party chose, is never published.
- Nothing identifies a payer or a natural person: no counterparty name or account, remittance text, return information,
  bank file, steward or steward's reason, and no single personnel payment, its date, its amount or its bank reference;
  every object is closed. A line whose money is no Purpose Fee shows its amount and its class alone; the class is the
  published ground.
- A line classed `personnel` is refused in `lines`. Personnel costs are published as one line per function, never by name
  (statutes Art. 6f para. 4), and once a paid role exists each payment's date, amount and bank reference would describe
  the person who holds it. The net monthly figure per function that would stand in for such lines is not part of this
  version, so a locked month holding a `personnel` line is withheld, with an alarm, rather than published. No such line
  exists while nobody is remunerated, as at founding (Art. 6f para. 5).
- A published statement changes in two cases only: the bank delivers after the lock a line booked in that month, or a
  statement of that month that replaces a stored one, and the statement then lists the month's lines with the balances
  its stored statements prove, once those balances bridge the lines (a locked month's balances change only after the
  owner has removed by hand the stored file they were read from); or a line that had no class when the month locked,
  delivered late or not, takes its first class, and the statement shows it. That class takes effect in the first open
  month (`effectMonth`), and until then the line carries no `class`. A locked month's lines, classes and balances are
  otherwise append-only and final, so its statement is stable.
- A published statement never shrinks: a render that would list fewer lines, or carry an earlier `generatedAt`, keeps the
  published bytes and warns. So neither the owner's documented hand removal of a wrongly loaded bank file from the store
  nor the store's deletion of lines after their ten years withdraws a published line.
- `generatedAt` is the latest of `lockedAt` and the instants at which the lines the statement lists, the classes it
  shows and the month's balances were recorded, so either change moves it past `lockedAt`. It is the document's own
  instant and not the plane's, a departure from `publish-log.v1`'s statement that every artifact of a batch carries the
  batch's `generatedAt`, as `allocation-key.v1`'s and `recipient-list.v1`'s are; FS-00 §6.2's note adopting the path
  records it.
- `source` is required and admits `sample`, `fixture` and `platform` only: the curated registry never held a bank line.
- Examples: `fees-account-statement.v1.example.json` (a fixture month: two payouts, three transfers, one returned and sent
  again as attempt 2, the transfer charges, the reserve retention, an invoice, a misdirected credit and its return,
  interest and the account fee), `fees-account-statement.v1.late-line.example.json` (a sample month whose statement
  changed after its lock: a line classed for the next month, and a line with no class yet) and
  `fees-account-statement.v1.no-movement.example.json` (a sample month without movement: the account's opening month,
  no line, two equal balances).
- `check:fees-account-statement` (new) holds the examples to what the schema cannot state (each line in the month, the
  date order, the lines bridging the balances in the document's currency, the month not before the account's opening
  month, an `effectMonth` after its booking month, `generatedAt` never before `lockedAt` and after it beside an
  `effectMonth`), holds the dating rule to four planted documents and the balance rule to five, and proves the contract
  still refuses what must never be published (34 refusals, a `personnel` line among them) and admits what a real month
  holds (10 admissions).
- *(Amended in place on 2026-10-25, because 1.0.0 is unreleased and no second version is created before the launch
  (versioning rule 5; the orchestrator's change C on PS-1970: "Opening and closing balances join before the first
  published month with a bank line, in 1.0.0 in place"), as their answer of 2026-10-24T21:31Z on PS-2299 settles it:
  the four required members `currency`, `openingBalanceMinor`, `closingBalanceMinor` and `accountOpenedOn`, the
  existence rule and `lines` admitting none, the bridge rule, the clause for a month withheld after its statement was
  published, the first regeneration case's words and the phase line. As first written, version 1 published no balance
  yet, and its documents were the locked months with a booked line; nothing had been published under it but the sample
  plane's example month.)*
- *(Amended in place on 2026-11-03, because 1.0.0 is unreleased (versioning rule 5, as the amendment of 2026-10-25 above
  read it; PS-1906; ops decision D64 item 1, which adopted the checked register's row 35: "Record every real bank
  movement. One made without the required sign-offs is recorded as an incident, never hidden"): `class` admits a
  twentieth value after the nineteen, `debit-without-signoffs`, a debit made before two people had signed it off in the
  Association's records, such as a share paid at the bank before two people had signed its transfer. Until now such a
  line could carry no class that said what it was. The reconciliation pass gives it to a debit carrying the reference of
  a transfer whose two sign-offs are not both given, and a steward to any other such debit, with a reason that is never
  published. It is no transfer of the Association's own, so the line carries no `endToEndId` (the `allOf` rule,
  unchanged). Additive: every document 1.0.0 admitted it still admits. The platform's store admits the value with its
  migration (`bank_line_classes_class_known`), and the producer and the statement's page take it with it.)*

## recipient-list.v1.json

### 1.0.0 — unreleased (2026-09-07; ops decision D33)

- Initial publication. Until now the Recipient List had no data home in any repository, while
  two published contracts already pointed at it: `ledger-row.v1.recipientId` and the transfers
  of `cost-support.v1` both resolve against a list nothing described. One document per published
  version: `version`, `status`, `effectiveFrom`, `noticeGivenAt`, the seven categories, the
  recipients with their Recipient Standard evidence, and the share rule.
- THE LEGAL INSTRUMENT IS THE ANNEX, NOT THIS FILE. The list is the published, versioned annex
  to the statutes, adopted by the members; this artifact is its machine-readable form, so
  `x-psn.authoritative` is FALSE — as it is for `purpose-yml.v1` and `registry-v0-record.v1`,
  the other two contracts something else governs. Where the two disagree the annex governs.
- Part of the Recipient Standard (D33 item 2) is ENFORCED rather than described:
  `standard.accountsYears` has minimum 3 (item 2(a)), `standard.bankTransferOnly` and
  `standard.independenceDeclared` are `const: true` (items 2(e) and 2(d)), `standard.screening`
  needs at least four records so all four lists appear (item 2(c)), and `website` plus `address`
  are required (item 2(g)). The rest travel as required references, because a validator can
  prove that evidence was recorded and only a human can prove that it is true. The Standard's
  minimum is constitutional and may only be tightened, so these floors can only rise.
- `noticeGivenAt` is required and nullable. A version that adds or removes a recipient gives
  thirty days' public notice before its `effectiveFrom` month; the two cases with no notice
  period — the first adopted list, which nothing preceded, and a removal for cause, which takes
  effect at once — are an explicit null rather than an absent key (D33 item 3).
- The ten-to-fifteen range of D33 item 1 is STATED, NOT ENFORCED. A removal for cause takes
  effect at once and can leave a version briefly outside the range, and a contract that cannot
  express the true published state is worse than none.
- `status` (`draft | adopted`) is in the artifact because the honesty rule needs it there: no
  page can tell an adopted list from a proposal by looking at the recipients, and no transfer is
  ever made against a draft. `recipients[].sample` marks a fixture entry by entry, and a
  production list carries none.
- `shareRule` is published as PROPOSED, not decided [OPERATOR: confirm]: equal shares per listed
  recipient of a category, apportioned by largest remainder (FS-07 FS07-030) with ties broken by
  the order of the published list — which is what the sample dataset already assumes. An
  undecided question is an open row of the record (URS §21), never a resolution invented in a
  schema, so the proposal ships with its status in the data. Note what the rule is NOT: it does
  not touch how much each CATEGORY receives (the allocation rule of FS-07 does) and it does not
  touch the annual cap on direct costs (URS §21 OPEN-05 owns that).
- THE CATEGORY MENU IS ENUMERATED HERE, ONCE: `$defs.categorySlug` is the closed seven-value
  enum of the movement's published categories (statutes Art. 7; D33 item 1). No schema in this
  repository may `$ref` another — each must validate on its own after a single download — so
  the other fields carrying the vocabulary constrain it by pattern and NAME this file, rather
  than repeating the enum and forking it at the next amendment. Those pointers exist on
  `ledger-row.v1.categoryFundId`, on `ledger-export.v1`'s export-row `categoryFundId` (which had
  no description at all and now carries the same one) and on
  `cost-support.v1.transfers[].category`. `purpose-yml.v1`'s own `categorySlug` does NOT carry
  one: it predates this menu, still describes "5–8 funds" and offers `climate` as its example,
  which is not one of the seven. That alignment and the curated registry's pre-D33 fund set both
  belong to the category-menu work, are deliberately not made here, and are named in the record's
  own list of what is still to align — the claim in the schema is scoped to the three fields that
  really carry the pointer, so nobody is told a pointer is there when it is not.
- `categories` holds EXACTLY ONE ENTRY PER SLUG, and that is enforced rather than asserted: seven
  items, plus one `contains` clause per slug. `uniqueItems` was the first attempt and does not do
  this job — on an array of objects it compares whole objects, so seven entries all slugged
  `health` with distinct names passed it, and a published version could have claimed seven
  categories while six of the movement's seven were silently absent. The bijection is checked
  against the repo's own validator, along with the six-, eight- and duplicate-slug cases.
- The example is the SAMPLE list and nothing else: fourteen fictional organisations, two per
  category, every entry `sample: true` and named so, mirroring the sample dataset the pre-launch
  site renders so the two fixtures agree entry for entry. No real organisation is named in this
  repository before the founding assembly adopts the first list.
- The example is `adopted`, not `draft`, and deliberately so. The `cost-support.v1` example cites
  this version for a month in which money moved, and no transfer is ever made against a draft —
  two fixtures that resolve against each other id for id may not jointly depict a state both
  contracts forbid. Its chronology is coherent on purpose: screened 2026-11-15, adopted
  2026-11-19 with its minute reference, published 2026-11-20, effective from 2027-01, and
  `noticeGivenAt` null because it is the first adopted version and nothing preceded it.
- Country is ISO 3166-1 alpha-2, a code rather than a name, because the two facts that hang on
  it are jurisdictional: whether the organisation may lawfully receive funds from a Swiss
  association under its own law (item 2(b)), and which sanctions regimes its screening must
  clear. The sample dataset carries country NAMES; the machine contract carries the code, and
  the rendering surface prints the name from it.

### 1.0.1 — unreleased (2026-09-07, later)

- Wording only, `pre-release`. `$defs.categorySlug` no longer claims to be the one file in
  the contract set that enumerates the menu: the menu is PUBLISHED in `category-menu.v1.json`
  (`$defs.slug`, with its example as the menu itself), added the same day, and the enum here
  is a copy of it. The values are unchanged and nothing about the vocabulary moved. The note
  that `purpose-yml.v1` had not been aligned is gone because it has been — and the reason its
  `categorySlug` stays a PATTERN is stated instead: a manifest is untrusted repository content
  whose unknown slugs are rejected field by field at parse time. Self-containment still forbids
  a cross-file `$ref`; `check:menu` asserts every copy is identical to the publication, which
  is the guarantee the `$ref` would have given.

### 1.0.2 — unreleased (2026-09-15; ops decision D42)

- Wording only, `pre-release`. `shareRule`'s description no longer names "payer declarations,
  the commons slice" as the FS-07 allocation rule it does not touch: D42 retired the commons
  slice and the directed slice, and a buyer's passed-on share is now attributed by the lane and
  scope paid for. The rule this contract does govern — equal shares per listed recipient within
  a category, still PROPOSED and awaiting the operator — is unchanged, and so is every value.

### 1.1.0 — unreleased (2026-09-15; founding change spec C2)

- Widening. The Recipient Standard of D33 item 2 gives way to the floor of statutes Art. 7(2),
  which a newly founded charity can pass, with the details of the checks in the Recipient Rules
  that the board changes with publication. `standard.accountsYears` leaves `standard.required`
  and its `minimum` falls from 3 to 0, and `website` and `address` leave the recipient's
  `required`. Every property stays and nothing else moved, so every document that validated
  still validates; a version may now also list a recipient with no years of accounts, no
  published address and no website.
- Wording. Every description that stated the old rules now states the new ones: the floor is
  statutes Art. 7(2) and may only be tightened; the details are in the Recipient Rules, which the
  board changes with publication; the list is kept by the board outside the statutes and is not a
  statutes annex, the founding list being adopted by the board at its constituting meeting with
  its first publication counting as the thirty days' public notice (so `noticeGivenAt` stays null
  for it); and "ten to fifteen" is the board's non-binding "usually about ten to fifteen".
  `standardUrl` keeps its name and points at the published Recipient Rules. Where a member stays
  for a D33 limb that is no longer a requirement — years of accounts, a published address and
  website, the annual use-of-funds statement, no contributor or repository owner among the
  officers — its description says so. A removal for cause no longer names "failure to report".
- Minor bump, 1.0.2 to 1.1.0 (versioning policy §3): a widening that §1 allows inside `v1`, and
  not `pre-release`, because nothing is tightened. The 1.0.0 entry's "THE LEGAL INSTRUMENT IS THE
  ANNEX" and "these floors can only rise" are superseded by this entry and kept above as history.
- Wording, same day (ops decision D43; founding change spec C11). `shareRule` is DECIDED (ops
  decision D40 item 7), so its description no longer calls the equal split a proposal. The split
  now applies to the REST of a category's amount: an active listed recipient named with an amount
  in an advisory designation by a repository's administrators or contributors, or in the board's
  allocation key for shares nobody designated or left to the Association, receives that amount
  first (statutes Art. 8(1), (2) and (4)); the key is published before the month it applies to.
  No constraint moved: the `status` enum keeps both values, so a document carrying `proposed`
  still validates.

### 1.2.0 — unreleased (2026-10-01; PS-870 items 5, 7 and 8) — **pre-release** change under versioning policy 5

- **Pre-release (versioning rule 5).** Nothing has been published under this file: no List
  version has been released on any plane, and no producer has written one. So it loses members,
  tightens types and closes values in place, with a minor bump, 1.1.0 to 1.2.0. What moved and
  why follows.
- ONE DOCUMENT PER RELEASED VERSION, AT A PATH. `x-psn.artifactPath` is
  `/recipient-list/{version}.json` (`{version}` is the token; the founding List is `v1.0`),
  served by the edge at `/v1/recipient-list/{version}.json`. The producer is `jobs.index-build`,
  which renders the document from the release row and the released proposal on the release's
  `index.rebuild` message, publishes it within minutes and never rewrites it; `jobs.ledger-publish`
  has no part (FS-00 §6.2, the dated note of 2026-10-01, which replaces the 2026-09-08 note's
  producer line for the List). The phase and consumers lines say so. `x-psn.authoritative` stays
  false: the board's published List governs.
- PENDING AND ACTIVE. Every entry carries `status` (`pending | active`; statutes Art. 7(4);
  Annex A §1(3)) and `legalForm` beside `registrationRef` (Annex A's «Rechtsform und
  Registernummer» column, split, in the List's German). An `active` entry carries the activation
  decision's three dates (Recipient Rules §5(1); Financial Regulation §9(1)):
  `sanctionsScreenedOn`, `accountConfirmedOn` and `grantLetterAcceptedOn`. `standard`,
  `activeFrom` and the three dates are required on an active entry and absent on a pending one.
  `legalForm` and `status` join the required members; `registrationRef` already was one.
- NO SCREENING RECORD IS PUBLISHED. `standard.screening`, which published each check with its
  list, date, result and reference, is removed: the records of the sanctions screening are
  confidential and are never published or cited (Financial Regulation §9(7); Recipient Rules
  §7(2)). The one screening fact published is the date the published activation decision names,
  because Financial Regulation §9(1) and Recipient Rules §5(1) require the decision to name it;
  how that sits with §9(7)'s clause that the public pages carry nothing about individual
  screenings is open with counsel, and `sanctionsScreenedOn` says so. `standard.declaredConflict`
  is stated without naming a person (Recipient Rules §7(1) and (2)).
- THE NOTICE AND THE REMOVALS MOVE TO THE INDEX. `noticeGivenAt` is removed: a document written
  once cannot carry the date it was first published, and for most versions that date is the
  notice. The new `recipient-lists.v1` states it for every recorded version, the founding List
  included, whose notice is its own first publication. `removedAt` and `removalGround` are removed
  too, with their `dependentRequired` rule: the document is written at release, before any removal
  of its entries, and no version taking effect from the month of a removal or later lists the
  organisation (migration 0050's whole-list rule), so a removal under statutes Art. 7(6) is
  published in the index with its ground.
- ONLY WHAT THE MAPPING TAKES. The document maps the released body through an allow-list (PS-870
  item 5 (7)), and the record act compares every member the mapping takes with the release, so a
  member outside it could be published as proven notice without ever being checked. `standardUrl`,
  the version's `note`, and an entry's `website`, `address`, `activeTo` and `note` are therefore
  removed: the mapping takes none of them, and `activeTo` has no producer in a document written
  once. The description now names the members the document carries. Besides the envelope,
  `categories` stays, rendered from the published category menu and never from the body, and
  `sample` becomes the constant `true`, set from the plane: two more `allOf` rules require it on
  every entry of a `sample` or `fixture` document and refuse it on a `platform` one. `source` says
  that its production-address rule is a rule on `decisionRef`, which is what the schema holds.
- `status` is the constant `adopted` (`draft` is withdrawn): a version is published only once two
  stewards have released it on the board's decision, and a draft is a proposal, which is never
  published. `shareRule.status` is the constant `decided` (ops decision D40 item 7).
- `shareBps` IS 0, THE EQUAL SHARE. The value is the constant 0, which means the equal share of
  Calculation Rules Nr. 7 to 9 — what Annex A writes as «gleich» — rounded by largest remainder,
  ties going to the earlier entry. A non-zero value is reserved for a deviating share under Nr. 10,
  which no version sets and which needs a change to this contract and to the allocator first.
  Withdrawn from the description: the sentence that one category's active shares sum to exactly
  10000 (3333 / 3333 / 3334), and the sentence that zero is for a recipient listed but not yet
  active. With 0 an activation rewrites no other entry's share, and three equal recipients are
  paid by Nr. 8's rounding rather than by basis points that gain or lose a Rappen.
- THE LIST'S ORDER IS ASCENDING `recipientId`. An id is minted when its entry first enters a
  version, in the List's order, and `shareRule.tiebreak` `list-order` is that order (Nr. 9). The
  earlier entry keeps the lower id only while the board numbers a newly admitted organisation after
  the existing ones, never in between; `recipients` says so, as a rule the board is asked to keep,
  not as a fact the ids make true. JSON Schema cannot compare items; the new gate
  `check:recipient-lists` holds the examples to it.
- THE ENVELOPE, AS ON THE KEY. `source` is required (`sample | fixture | platform`, no
  `registry-v0`); `adoptedAt` and `decisionRef` are required, and `decisionRef` takes
  `allocation-key.v1`'s grammar and its two `allOf` rules: no `SAMPLE-` reference on a `platform`
  document, no production address on a `sample` or `fixture` one. `generatedAt` equals the release
  instant. FS-00 §6.2's dated note of 2026-10-01 records these departures from the envelope rule,
  as the note of 2026-09-28 does for the key.
- Wording, same change. The floor paragraph and `country` no longer place the FATF clause in
  statutes Art. 7(2): a recipient not seated in a jurisdiction the FATF calls for action on is
  Recipient Rules §1(2), a requirement the board sets above the floor. The sanctions clause stays
  Art. 7(2) item 3.
- Nothing about weights is added here: the board's weights are members of the allocation key
  (`allocation-key.v1` 1.2.0).
- Wording. The description says how a version is released and published, that its publication
  is the notice, how an entry becomes active, which grounds a removal under Art. 7(6) has (the
  organisation's own request among them, «auf eigenen Wunsch»), and that nothing confidential is
  published; `version`, `effectiveFrom`, `recipients`, `shareRule` and its members say the same
  where they touched it.
- THE EXAMPLES. The main example is rebuilt as the sample world's activation version `v1` on the
  development plane (`fixture`): released 2026-12-04 on a sample decision of 2026-12-03, effective
  from 2027-01, with all fourteen sample organisations active and their three dates — the fourteen
  that ops decision D61 item 1 has the development fixtures write as recipients, so none of them is
  a pending entry there. A further example, `recipient-list.v1.founding.example.json`, is the
  sample's founding version `v0` (the sample's own token; the real founding List is `v1.0`),
  released 2026-11-20 on a sample decision of 2026-11-19 with the same fourteen pending, and v1's
  notice is v0's first publication, as the index example states. The entries are in ascending
  `recipientId` order and keep their ids, so the `cost-support.v1` example's transfers still
  resolve against v1 id for id, to active entries, and `check:recipient-lists` proves that. Every
  share is 0 and every entry is marked `sample`.

### 1.3.0 — unreleased (2026-10-05; ops decision D110 item 3)

- Wording (D110 item 3, which amends D109 item 4; Recipient Rules §7(1); Financial Regulation
  §4(10) and §12(3) and (6)). `standard` no longer says the Association publishes the "non-personal
  parts" of each recipient file. The papers now publish only the List entry, the activation
  decision, a reference to the evidence for Recipient Rules §3 items 1, 2 and 5 (the legal form, any
  permit the law of the seat requires, the acceptance of the grant letter: here `registrationRef`,
  `foreignReceiptEvidence` and `grantLetterRef`), the date of the last yearly review and, in the
  monthly table, the receipts. A copy of the referenced evidence is given on request, with personal
  data, account numbers and bank details blacked out; account details, personal data and the
  screening records are never published.
- Additive. `$defs.recipient.lastReviewedOn` (`format: date`): the date of the entry's last light
  yearly review under Recipient Rules §3 item 8, which Recipient Rules §7(1) now publishes. No
  member carried it before: `standard.annualStatementRef` is a reference, not a date. It is
  optional on an `active` entry, because the first review falls due up to twelve months after the
  activation, and absent on a `pending` one, by the same `else` rule that keeps the activation dates
  off a pending entry. A document is written once, so it carries the date its released version
  carries; a later review reaches the contract only with a later version. The description's list
  of the members the mapping takes, its PENDING AND ACTIVE paragraph and the entry's description
  name the member. `x-psn.fsRefs` add Recipient Rules §3 item 8 and Financial Regulation §4(10) and
  §12(3) and (6).
- Wording. `standard` now cites Financial Regulation §12(6) for what is never published: account
  details, personal data and the rest of the file. `standard.annualStatementRef` no longer says the
  Recipient Rules may ask for "a short statement or a published annual report": the yearly review
  (Recipient Rules §3 item 8) asks for no annual report, no accounts and no statement of use. The
  member stays optional under its D33 item 2 name, and the published fact of the review is
  `lastReviewedOn`.
- Minor bump, 1.2.0 to 1.3.0 (versioning policy §3): an optional property that §1 allows inside
  `v1`. Not `pre-release`, because nothing is tightened: the rule that keeps the member off a
  pending entry binds only the new member. Every document valid under 1.2.0 is valid under 1.3.0,
  and both examples validate unchanged.

### 1.4.0 — unreleased (2026-11-25; ops decision D245) — **pre-release** change under versioning policy 5

- Tightening, the same as `allocation-key.v1` 1.3.0: `$defs.productionAddress` gains
  `://my.purposesource.org`, the dashboard's new name, and keeps `://app.purposesource.org`, its
  former one, which stays production's and redirects to it. A `sample` or `fixture` version whose
  `decisionRef` names either is refused; `://dev-my.purposesource.org` is not a marker. Nothing has
  been published under this file, and both examples are unchanged and valid.
  `check:recipient-lists` proves the two refusals, and that a version naming dev's dashboard is
  admitted.

### 1.4.1 — unreleased (2026-12-23; PS-5030) — wording only

- Wording only, a patch under policy 3: `x-psn.phase` no longer says that no List version has been released on any plane,
  and that the founding List is still to be released. Versions of the List are public. No member, value or constraint
  moves.

## recipient-lists.v1.json

### 1.0.0 — unreleased (2026-10-01; PS-870 items 5, 7 and 8)

- Initial publication. `/recipient-list/index.json`, served by the edge at
  `/v1/recipient-list/index.json`: every released List version, newest first, with `version`,
  `url`, `status`, `effectiveFrom` and `releasedAt`; on `recorded` and `late` also `publishedAt`
  and `publishBatchId`, the record act's proof; and on `recorded` also `noticeGivenAt`, the
  notice the record holds. Modelled on `allocation-keys.v1`, for the same reason: a write-once
  document cannot carry the date it was first published, so the proven dates and the status live
  in an index (FS-00 §6.2, the dated note of 2026-10-01).
- FOUR STATUSES. `released`: released, its publication not yet recorded, governing nothing.
  `recorded`: the record act proved the publication, the version's notice met the thirty whole UTC
  days before `effectiveFrom`, and the record holds the version. `late`: the same proof, but the
  notice could not meet the thirty days, so only the proof is written, the version governs no month
  and its token is spent. `void`: a release that can never be recorded, closed by the owner's
  procedure. `publishedAt` is an instant, not a date as on the key's index, because the List's
  notice is counted from it in whole UTC days (migration 0050).
- `noticeGivenAt` IS NEVER NULL. It is present on every recorded version, the founding List
  included, whose first publication is its notice (statutes Art. 7(4)); for a version whose only
  changes are activations it is the proven publication of the version that first listed the
  entries it activates. It replaces `recipient-list.v1`'s nullable `noticeGivenAt`, and the
  wording Conductor's PS-870 request proposed for that member (its item 10) stands here, less the
  null case and the removal sentence, which the removals below replace.
- IMMEDIATE REMOVALS. Every removal under statutes Art. 7(6), newest first, with `recipientId`,
  `name`, `removedAt` and the published `ground`: `requirement-lapsed`, `registration-lost`,
  `serious-misconduct` or `own-request`. A stored sanctions hit is published as
  `requirement-lapsed`, because the ground named is the lapse of a requirement of Art. 7(2), never
  the list, the entry or the evidence (Financial Regulation §9(6)); no value of the enum names
  sanctions. `own-request` is the statutes' «auf eigenen Wunsch» and is never rendered as a cause.
- `source` is required and typed as on `allocation-key.v1`, and a `sample` or `fixture` index
  names no production address in any `url`. `x-psn.authoritative` is false: the board's published
  List governs, and a divergence is a defect to report.
- Regenerated, not written once, and published with both arrays empty before the first release.
- WHAT A READER CHECKS, in the description: each entry agrees with its version document; a
  `publishBatchId` and `publishedAt` are a batch of the publish log naming the version's path; a
  `recorded` entry's `noticeGivenAt` is the `publishedAt` of that entry or of an earlier `recorded`
  one, and its thirty days ran; a `late` entry's `publishedAt` is fewer than thirty days before the
  first day of its `effectiveFrom`; and no version whose `effectiveFrom` is the UTC month of a
  removal or later lists the removed organisation (migration 0050's whole-list rule).
- The example is a development plane after five releases: the sample's founding version `v0` and
  its activation version `v1` recorded; `v1.1` late, first published on 3 March 2027 for April,
  29 days before its first day; `v1.2` void; and `v1.3` released for July 2027. One organisation is
  removed, SAMPLE — Animal-welfare recipient 2, for `registration-lost` on 3 February 2027, after
  the 2027-01 key was released and so not left out of that key. The new gate
  `check:recipient-lists` holds the example to its order, dates and notices (each recorded notice
  is the proof of a recorded version at or before it, and the late version was published fewer
  than thirty days before its month) and to agreement with the two List examples, and proves the
  refusals of both List contracts on copies of the examples.

*Dated note, 2026-10-12 (ops decision D136): the example's newest release was the token of a second
major; it is `v1.3`, because no Recipient List token leaves v1 before the public launch, and the
List documents are written once. `v1.3` sorts after `v1.2`, so the example's order, dates and
gate are unchanged. The API description's copy of the example moved with it (`edge-public.v1`
1.7.0).*

### 1.1.0 — unreleased (2026-11-25; ops decision D245) — **pre-release** change under versioning policy 5

- Tightening, the same as `recipient-list.v1` 1.4.0: `$defs.productionAddress` gains
  `://my.purposesource.org`, the dashboard's new name, and keeps `://app.purposesource.org`, its
  former one. A `sample` or `fixture` index whose versions' `url` names either is refused;
  `://dev-my.purposesource.org` is not a marker. Nothing has been published under this file, and
  the example is unchanged and valid. `check:recipient-lists` proves the two refusals, and that a
  `url` on dev's dashboard is admitted.

### 1.1.1 — unreleased (2026-12-23; PS-5030) — wording only

- Wording only, a patch under policy 3: `x-psn.phase` no longer says that no List version has been released on any plane.
  Versions of the List are public, and the index lists them. No member, value or constraint moves.

## allocation-key.v1.json

### 1.4.2 — unreleased (2026-12-24; PS-5141) — wording only

- Wording only, a patch under policy 3: `approvedBody` says of the reserve target that it is an integer of minor units,
  0 or more, or `null`. It said "positive". A year whose previous financial year had no direct costs has the target 0
  (statutes Art. 6g(1)), and `cost-support.v1` and `ledger-export.v1` admit it already. No member, value or constraint moves.

### 1.4.1 — unreleased (2026-12-23; PS-5030) — wording only

- Wording only, a patch under policy 3: `x-psn.phase` no longer says that no key has been released and that nothing is
  published under this contract. January's key is public. No member, value or constraint moves.

### 1.4.0 — unreleased (2026-11-25; PS-1601) — pre-release

- **Pre-release (versioning rule 5).** No key has been released on any plane, so what `key`
  means narrows in place, with a minor bump.
- `key` now counts, in each category's W_k, only the entries of `listVersion` active IN
  `effectiveMonth`: status `active` and `activeFrom` at or before `effectiveMonth`. A version may
  activate an entry from a month after its own `effectiveFrom` (`recipient-list.v1`'s `activeFrom`
  is never before it, and may be later), and a month's allocation counts an entry only from its
  `activeFrom`. Counted from the key's month, such an entry gave its category a share that is not
  paid in the months before its `activeFrom`, so the published key and the shares applied in those
  months differed with no cause the close could name. Such an entry now counts for nothing in the
  key, as a pending one does, and `weights` still names it. The description also names the third
  way a month's counted entries can differ from the key's: in a later month the key governs, an
  entry of `listVersion` whose `activeFrom` is after `effectiveMonth`. And while no entry of
  `listVersion` is active in `effectiveMonth`, no key is released for that month.
- Reader check (5) reads the same: `key` is derived from `weights` over `listVersion`'s entries
  active in `effectiveMonth`. `check:allocation-keys` derives the key that way, and a new
  self-test case moves one active entry's `activeFrom` to the month after the key's and requires
  `derive` to fire.
- No member, type, pattern or example changes. Every entry of the List example `v1` is active from
  2027-01, the example key's month, so the example key, its approved text and its hash
  (`e5337e2c…`) stand, and `allocation-keys.v1` and the API description's examples are unchanged.

### 1.3.0 — unreleased (2026-11-25; ops decision D245) — pre-release

- **Pre-release tightening (versioning rule 5).** The dashboard moves from `app.purposesource.org`
  to `my.purposesource.org` (D245 item 1), and the old name stays production's for good and
  redirects to the new one (item 2). The platform's production-marker check therefore names six
  origin markers: `://my.purposesource.org` beside the five it had, `://app.purposesource.org`
  kept. `$defs.productionAddress` gains `my` beside `api`, `www` and `app`, matched as before (any
  case, either slash optionally written `\/`), and the descriptions of `decisionRef` and
  `$defs.productionAddress` name the six. A `sample` or `fixture` key whose `decisionRef` names
  `://my.purposesource.org` is now refused, so the contract keeps refusing what the platform's
  check refuses once its list holds the new name (the same move in platform).
  `://dev-my.purposesource.org`, dev's dashboard, contains no marker and stays admitted.
- Nothing has been published under this file, and the example is unchanged and valid.
  `check:allocation-keys` proves that a fixture key naming the dashboard under either name is
  refused and one naming dev's dashboard is admitted.

### 1.2.1 — unreleased (2026-11-07; PS-2767; statutes Art. 6g(1)) — wording only

- Wording only, in `approvedBody`'s description (versioning rule 3). The reserve target the approved
  text carries, `reserveTargetMinor`, is a positive integer of minor units, or `null` in a key released
  before the calendar year of its effective month began (Europe/Zurich). The board sets each year's
  target in January (statutes Art. 6g(1)), so such a key may carry none, and then each month it governs takes
  the target the board set for that month's year, the figure that month's cost-support table
  (`cost-support.v1`'s `reserve.targetMinor`) and ledger export (`ledger-export.v1`'s
  `reserveTargetMinor`) carry. The description listed the target among the figures the approvals bind
  and said nothing of a `null` there.
- No member, type, pattern or rule moves. `approvedBody` stays a string matching its pattern, RFC 8785
  writes `null` as `null`, `bodySha256` is computed over the text as before, and reader checks (1) to
  (5) read no target. The example, `allocation-keys.v1` (which carries no target) and
  `ledger-export.v1` (whose `reserveTargetMinor` stays an integer) are unchanged.

### 1.2.0 — unreleased (2026-10-01; PS-870 item 7; ops decision D89 item 1) — pre-release

- **Pre-release (versioning rule 5).** Nothing has been published under this file (no key has
  been released on any plane), so it gains two REQUIRED members in place, with a minor bump.
- `listVersion` and `weights`, in the document and in `approvedBody`. D89 item 1 gives every
  listed charity a weight, splits the key money by weight among the charities that are active, and
  has the board publish the key before the month with the weights and the resulting shares. The
  weight belongs to the key, not to the List: D89 places re-weighting under statutes Art. 8(4),
  the key's regime, so a later key for a later month changes it, and Calculation Rules Nr. 29 names
  the key as the instrument. `weights` is a flat map from `rcp_` id to an integer from 1 to 10000,
  covering every entry of `listVersion`, pending ones included; the weights of one category's
  entries are equal until per-recipient key amounts under Nr. 27 are built. `listVersion` is fixed
  at the key's release: of the List versions released before it and not then closed `late` or
  `void`, the newest whose `effectiveFrom` is at or before `effectiveMonth`. A `late` or `void`
  closing of that version after the release does not void the key; how such a month is allocated
  is FS-07's, and its close names the key with its publication date (Nr. 30).
- Both are REQUIRED rather than optional: nothing is published under this file, and no consumer
  reads a key document that lacks them. That holds for every key released once the platform's key
  proposal carries both (Conductor's K1 ticket, after this change). It does not hold by itself on
  the development environment, whose key adoption is switched on: a key released there before K1
  has an approved body without them, cannot be rendered under 1.2.0, so it is never published and
  can never be recorded, and it is a release that `allocation-keys.v1`'s `void` status covers.
  `x-psn.producer` says so.
- `key`'s description no longer calls the key "the floor of the allocator's ladder". It says how
  the key is computed: for each category, the sum of the weights of `listVersion`'s active entries
  there, less the entries removed under statutes Art. 7(6) before the key's release; then the
  largest remainder of 10000 over those sums, ties to the ascending category id, and a category at
  0 left out — so no key is released while every entry is pending. It says that tier 3 splits the
  key money by `key` for a month whose counted entries are the ones the key was computed over,
  and names the two ways they can differ (an Art. 7(6) removal after the release, a `listVersion`
  closed `late` or `void` after it), which FS-07 governs. The member's shape, its `minProperties`
  and the sum of 10000 are unchanged.
- Reader check (5) is added: `key` is derived from `weights` over `listVersion`'s active entries
  and their categories (`recipient-list.v1`), less the entries that `recipient-lists.v1` shows
  removed before `releasedAt`. While the index shows `listVersion` `void`, check (5) cannot be
  made, and a reader reports that instead of failing the key. Check (2) now also compares
  `listVersion` and `weights` with the approved text. Check (3) stays, and says "shares" so that
  "weights" means one thing.
- The example is rebuilt. `listVersion` is `v1`, the recipient-list example. The weights are 2 for
  each health and each education entry and 1 for every other entry, and the key is what they give
  over v1's fourteen active entries: health 2222, education 2223 and every other category 1111.
  After the floors one basis point remains, and health and education tie on the largest remainder;
  it goes to education, whose category id sorts first, where the menu's order would have given it
  to health. The approved text and its hash are new (`e5337e2c…`); `allocation-keys.v1`'s example
  entry for 2027-01 and the API description's two examples carry the new hash, and
  `allocation-keys.v1` itself does not change. `check:allocation-keys` holds the key to reader
  check (5) against the List examples and to `listVersion` being the version in force at the
  release (its `version` rule), and proves both can fail, a removal before the release left in
  included.

### 1.1.0 — unreleased (2026-09-29; pre-release: `decisionRef`'s grammar)

- **Pre-release tightening (versioning rule 5).** `$defs.decisionRef` was any 1 to 200
  characters that are not all white space and carry no control character. It is now
  `^[A-Za-z0-9][A-Za-z0-9 ._/:#()-]{0,199}$`: plain ASCII, a letter or digit first. This is
  the grammar the console's allocation-policy proposal applies (the platform's check 6, as
  PS-1129 builds it on the defect report D-017), so the contract states exactly what the
  proposal admits. Nothing has been published under this file (no key has been released on
  any plane), so no document is affected. A Unicode format character (category Cf, such as a
  zero-width space) could otherwise sit in a published key's reference and make two
  references that look the same compare unequal. The `SAMPLE-` and production-address rules
  are unchanged; with no backslash in the grammar, the `\/` spelling of a production address
  can no longer occur.

### 1.0.0 — unreleased (2026-09-28; the allocation key's publication)

- Initial publication. `/allocation-keys/{YYYY-MM}.json`: the key the board released for one
  effective month, which splits the shares nobody designated, or that were left to the
  Association, across the published categories (statutes Art. 8(4); Calculation Rules Nr. 29).
  It closes the one gap in that rule: nothing published the key before its month, and the month's
  allocation policy can carry a key only with the date it was published, a date that has to exist
  before the policy is written.
- PUBLISH FIRST, RECORD SECOND, and the shape follows from it. The second of two steward
  approvals releases the key; `jobs.index-build` publishes this document within minutes; a
  steward's record act then proves the publication from the public data plane and writes the key
  into the month's policy with the proven date. So the document carries every fact of the release
  (`effectiveMonth`, `key`, `decisionRef`, `proposalId`, `releasedAt`, `approvedBody`,
  `bodySha256`) and none of the publication, whose date is published in `allocation-keys.v1`.
- WRITTEN ONCE. A month is released at most once, ever, and `generatedAt` equals `releasedAt`
  rather than the plane's instant, so every later render produces the same bytes; one that does
  not leaves the stored bytes where they are.
- `approvedBody` IS A STRING: the proposal's stored RFC 8785 text, byte for byte, as the two
  stewards approved it. `bodySha256` is the SHA-256 of its UTF-8 bytes, which is the proposal's
  `body_sha256` and the `act_sha256` both approvals recorded (FS12-056), so a reader recomputes it
  with one hash over the value as any JSON parser returns it, and reads the key back out of the
  parsed text. A nested object would have needed a canonicaliser on the reader's side agreeing
  byte for byte with the writer's. The member's pattern pins the text to a `policy-adopt` body in
  canonical form — it begins `{"actKind":"policy-adopt",`, because no member of the body sorts
  before `actKind` — and loosening that later is a widening.
- `key` is per category only: the `cat-*` ids of the menu (a copy of `category-menu.v1`'s
  `$defs.categoryId`, which `check:menu` holds equal), integer weights from 1 to 10000 summing to
  exactly 10000, and a category with no share left out rather than written as zero. The shares per
  active listed recipient that Nr. 29 also allows are not carried at this version.
- `decisionRef` follows the proposal's own refusals: 1 to 200 characters, not white space only,
  no control character. A `SAMPLE-` reference (trimmed, in any case) is refused on a `platform`
  document, because a sample reference is admitted only on the development environment, which
  labels its plane `fixture`. And a reference naming a production address is refused on a
  `sample` or `fixture` document (`$defs.productionAddress`), because the proposal refuses one
  anywhere but raw `PSN_ENV` exactly `prod` (the key publication plan's §2.5, taken into PS-1128):
  the five origin markers of the platform's production-marker check, in any case, either slash
  optionally written `\/`, matched as that check matches them. On a non-production plane that
  check is the renderer's last line and stops the whole plane, and a key row must never do that.
- `source` is REQUIRED and admits `sample`, `fixture` and `platform`: the artifact has one
  producer, which always knows its plane, and the curated registry never carries a key, so
  `registry-v0` is left out — a value can be added later, never taken back. Both are departures
  from FS-00 §6.2's envelope rule, which makes `source` optional (the note of 2026-09-08, later)
  and gives the other thirteen sites all four values (the note of 2026-09-17); the section's
  dated note of 2026-09-28 records them.
- `x-psn.authoritative` is TRUE, and the description says why and what governs a divergence.
  The document is the key's publication itself (by default what Art. 8(4) calls published) and
  the text the platform allocates by, not a machine-readable copy of another published text —
  unlike `recipient-list.v1`, whose flag is false because the board's published list is the
  instrument. It is not the decision: where it and the resolution named by `decisionRef` disagree,
  the resolution governs and the divergence is a defect to report; what that means for a month
  already allocated is open with counsel. The reader's four checks end in a rule: a document that
  fails any of them MUST NOT be treated as the board's key.
- `generatedAt` = `releasedAt` makes this artifact an exception to `publish-log.v1`'s statement
  that every artifact of a batch carries the batch's `generatedAt`; FS-00 §6.2's dated note of 2026-09-28 records it (the contract itself is left as it is, so platform's vendored copy and its mirror check do not move).
- The example is a development-plane (`fixture`) key for 2027-01, equal over the seven
  categories, with a sample decision reference. Its hash recomputes, and a new gate,
  `check:allocation-keys`, holds every key example to the hash, the canonical form, the key and
  figures inside the text, the sum, the envelope and the menu, and proves each of those rules can
  fail before trusting it.

## allocation-keys.v1.json

### 1.2.1 — unreleased (2026-12-23; PS-5030) — wording only

- Wording only, a patch under policy 3: `x-psn.phase` no longer says that no key has been released and that nothing is
  published under this contract. January's key is public, and the index lists it. No member, value or constraint moves.

### 1.2.0 — unreleased (2026-11-25; ops decision D245) — pre-release

- **Pre-release tightening (versioning rule 5),** the same as `allocation-key.v1` 1.3.0:
  `$defs.productionAddress` gains `://my.purposesource.org`, the dashboard's new name, and keeps
  `://app.purposesource.org`, its former one, which stays production's and redirects to it. A
  `sample` or `fixture` index entry whose `url` or `decisionRef` names either is refused;
  `://dev-my.purposesource.org` is not a marker. Nothing has been published under this file, and
  both examples are unchanged and valid. `check:allocation-keys` proves the refusals, and that an
  entry naming dev's dashboard is admitted.

### 1.1.0 — unreleased (2026-09-29; pre-release: `decisionRef`'s grammar)

- **Pre-release tightening (versioning rule 5).** `$defs.decisionRef` was any 1 to 200
  characters that are not all white space and carry no control character. It is now
  `^[A-Za-z0-9][A-Za-z0-9 ._/:#()-]{0,199}$`: plain ASCII, a letter or digit first. This is
  the grammar the console's allocation-policy proposal applies (the platform's check 6, as
  PS-1129 builds it on the defect report D-017), so the contract states exactly what the
  proposal admits. Nothing has been published under this file (no key has been released on
  any plane), so no document is affected. A Unicode format character (category Cf, such as a
  zero-width space) could otherwise sit in a published key's reference and make two
  references that look the same compare unequal. The `SAMPLE-` and production-address rules
  are unchanged; with no backslash in the grammar, the `\/` spelling of a production address
  can no longer occur.

### 1.0.0 — unreleased (2026-09-28; the allocation key's publication)

- Initial publication. `/allocation-keys/index.json`: every released key, newest
  `effectiveMonth` first, one entry per month, each with `url`, `bodySha256`, `decisionRef`,
  `releasedAt` and `status`, and — once the record act has proven it — `publishedOn` and
  `publishBatchId`.
- FOUR STATUSES, AND NONE OF THEM IS `adopted`. `released`: the second approval released the key
  and no publication is recorded yet. `recorded`: the record act found the earliest publish-log
  batch naming the key's path at its bytes' ETag, that batch's Europe/Zurich date fell before the
  month, and the month's policy carries the key with that date. `late`: the same proof, on or after
  the month's first day, and the key governs no month. `void`: a release that can never be
  recorded, closed by the owner's procedure. The board's decision is its minuted resolution; what
  the platform proves afterwards is a publication and its date, so that is what the statuses name.
- THE DATE IS PROVEN, NEVER ASSERTED. `publishedOn` is absent on `released` even when the bytes
  are already on the plane, because the build that writes them does not date its own publication:
  the record act does, from the batch's `publishedAt`, which is stamped after the write and so never
  dates a publication early. `publishedOn` and `publishBatchId` travel together, are required on
  `recorded` and `late`, and are absent on `released` and on `void`. A void release has no proven
  publication to state: a key whose approved bytes were proven published before its month can
  still be recorded, so it is never void, and one proven published later is `late`. Forbidding the
  two members on `void` is the reversible choice while migration 0058's proof row is unwritten —
  admitting them later is a widening.
- Regenerated, not written once. An entry never leaves the index, and before the first release
  the document is published with `keys` empty.
- `source` and `decisionRef` are typed as on `allocation-key.v1`: a `platform` index carries no
  sample decision reference, and a `sample` or `fixture` index carries no production address in any
  entry's `decisionRef` or `url`.
- `x-psn.authoritative` is TRUE for what only this index publishes: each release's status and
  proven publication date. For the key itself its own document governs the entry, and the board's
  resolution governs both.
- Two examples: the main one, a development plane with one key released and two recorded, and
  `late-and-void`, the other two statuses. The late key was released on the last day the release
  deadline allows and its first batch landed at 22:04Z on 31 March, which is already 1 April in
  Zurich, so it is dated 1 April and is late; the void key carries no publication.
  `check:allocation-keys` holds both to their order and dates and to agreement with the key
  example.

## sponsorship-schedule.v1.json

### 1.0.0 — unreleased (2026-09-15; ops decision D44)

- Initial publication. `/sponsors/schedule/{version}.json`: the tiers and terms of sponsorship of
  the Association. Sponsorship is invoiced and paid by bank transfer into the general account; it
  is never a Purpose Fee, never sold at checkout or through the payment provider, and buys no
  coverage, no licence credential and no influence (statutes Art. 3(6)(5), 6b, 6d and 6g; GOV-008,
  COM-070).
- VERSIONED, NEVER EDITED IN PLACE once a sponsor has paid under a version (the D32 reliance
  rule): new tiers are a new version at a new permalink, and each sponsor record names the version
  it paid under.
- `status` is `draft` until the board adopts its sponsoring policy and the tax adviser has
  answered on the VAT and direct-tax character (LEG-094, OPEN-41), and no invoice is issued under
  a draft; `adoptedAt` is null until then.
- A tier is one fixed amount for one period, the same for everyone; at most five tiers, with
  neutral names that never rank generosity. No other amount is invoiced.
- `useOrder` is a `const`: cost support, then the operations reserve, then general costs. Each
  month of the period, the unused balance settles that month's running-cost invoices of the
  Purpose Source activity that nobody else supported, by name and amount and never above the
  month's direct costs; when the period ends, what is left moves to the reserve until it holds its
  target, and the rest stays for the Association's general costs (D44 item 6(b)).
- Eight rule ids are required — `invoice-only`, `general-account`, `use-order`, `named`,
  `no-influence`, `no-coverage`, `not-at-checkout` and `screening` — so a later version cannot
  quietly drop one. The words of each rule are the published document's.
- The example is a `draft` with three illustrative tiers; the board adopts the real amounts, and
  the example's rule texts stand in for the words the published schedule takes.
- *(Example only, 2026-10-05, ops decision D114: the example's `use-order` rule names the
  reserve's target as the published target of statutes Art. 6g(1), half of the previous financial
  year's direct costs, instead of the fixed CHF 27,000 the statutes no longer carry. No schema
  change.)*

## sponsorship.v1.json

### 1.0.0 — unreleased (2026-09-15; ops decision D44)

- Initial publication. `/sponsors.json`, hand-maintained at v0 on the website from the
  general-account statement and the invoices: ONE ROW PER SETTLED SPONSORSHIP, published once the
  payment has settled and never before, by name, tier, period, amount and use.
- NO ROW IS ANONYMOUS. `name` is required and may not be a placeholder — `unnamed`, `anonymous`,
  `Anonymous sponsor`, `Unlisted organisation`, `undisclosed` and their capitalised forms —
  because undisclosed support is prohibited (statutes Art. 6b(3)); a sponsor that will not be
  named is not invoiced. That is the opposite of `covered-organisations.v1`, where a Purpose Fee
  payer is named only on request, and the difference is the statutes'.
- `screenedOn` records the sanctions screening, dated before the invoice was issued (Financial
  Regulation §9(2) as amended for sponsors).
- THE ARITHMETIC A READER CHECKS is stated in the description, because JSON Schema cannot sum
  across items: the uses plus `balanceMinor` equal `amountMinor`; every `cost-support` use falls in
  a month of the period and appears, under the same name and `sponsorshipId`, in that month's
  cost-support table, never above that month's direct costs; an `operations-reserve` use is dated
  after the period ends and appears as an `unrestricted-income` reserve movement with the same
  `sponsorshipId`; and a `general-costs` use is what remained. A `cost-support` use must name its
  `month` and the invoices it settled.
- Rows are ordered by `settledOn`, then `spnId`, never by tier or amount. `certId` names the
  sponsor certificate (`supporter.sponsor`, `certificate.v1` 1.3.0), or is null.
- The example is a fixture: one sponsor two months into its period.

## org-webhook-event.v1.json

### 1.0.0 — unreleased (2026-11-11)

- Initial publication, with the delivery engine that sends it (APP-063; FS04-069, FS04-072, FS05-043). The body of one
  signed delivery to an organisation's registered endpoint: the event's `evt_` id (the dedup key, the same in every
  attempt and redelivery), its name, when it took effect and when it was recorded, the organisation, and the entitlement
  as the transition left it. The signature (`X-PSN-Signature-256`: HMAC-SHA256 with the endpoint's secret over the
  timestamp and the raw body, a 300-second tolerance for receivers) is stated in the description, as the receivers'
  contract. Version 1 sends the entitlement lifecycle's seven notices; APP-063's others come with a later version.

## change-event.v1.json

### 1.0.0 — unreleased

- Initial publication. The complete event catalogue. The payload is deliberately open to
  additive public fields and closed to anything personal.
- Published now although the feed itself is demand-gated to a later milestone: an
  integrator building against this contract set should be able to see the shape it will
  eventually receive.

### 1.1.0 — unreleased (2026-09-08)

- Additive. `$defs.githubNodeId` widens to
  `^([A-Za-z0-9_-]{4,128}|MDEwOlJlcG9zaXRvcnk[A-Za-z0-9+/=]{1,96})$`, and gains the description
  that says why: the second alternative is the legacy repository node_id form that
  `registry-v0-record.v1` 1.1.0 already accepts, whose `=` padding the first alternative cannot
  express — so a record the curated registry accepts is publishable in this artifact. Pure
  widening; every value that validated still validates. Eleven files define this `$def` and all
  eleven move in one step, `registry-v0-record.v1` being the twelfth that already published the
  two-form pattern and therefore the model. It is NOT closed to that file's narrower first
  alternative (`R_[A-Za-z0-9_-]{6,118}`): that would tighten eleven files, which is a different
  instrument from this one.

### 1.2.0 — unreleased (2026-09-30; ops decision D82 and its dated note of 2026-09-29) — **pre-release** change under versioning policy 5

- **Pre-release.** `payload.state` becomes `registered`, `suspended`, `quit`, `delisted`: the
  states the registry index publishes. `registered` is what the feed carries for a registered
  repository, claimed or not (D82 item 1 and its dated note (d) of 2026-09-29). `detected` and
  `verified`, which the enum carried since 1.0.0 as the FS-02 §3 states verbatim, are removed: they
  are the platform's internal states, and an event naming either would publish whether the
  repository's admins have claimed it (D82 item 3). This narrows the enum, which policy 1 forbids
  after first publication and policy 5 allows before it: no change event has ever been published.
  The feed is demand-gated to P-M4, `/v1/changes` answers `route_not_enabled` on every deployment,
  and nothing produces an event (the platform's index build writes no `changes/*`, which its
  catalogue test asserts). So no published document can become invalid.
- `type`'s description says `repo-adopted` fires when a repository becomes registered, never at a
  claim: a claim changes no published state and publishes no event (D82 items 3 and 4).
  Wording only; no type is added or redefined.
- The example carries `registered`. `check:schemas` check 6 holds this enum to the same rule as the
  registry index's and the repo record's: `registered` admitted, `detected` refused.

## badge.v1.json

### 1.0.0 — unreleased

- Initial publication. The shields.io endpoint body, with the neutral and unknown forms
  documented as canonical values rather than left to a renderer's discretion.
- See open question 3 above regarding `generatedAt`.

### 1.0.1 — unreleased (2026-09-30; ops decision D82 and its dated note of 2026-09-29)

- Wording only, a patch under policy 3. The description of the message `registered` changes, as
  D82 item 5 rules ("badge.v1's description of `registered` changes; no new value"). It said
  `registered` (verified); it now says every registered repository that is not suspended, whether
  or not its admins have claimed it — the platform's internal `detected` and `verified`. Suspended,
  quit and delisted repositories render `status: see registry`, as before. No value is added and no
  constraint moves; every body that validated still validates.
- Policy 1's "never change what an existing value means" is read as intact: the value still asserts
  registration and nothing else; D82 moved which repositories are registered and ruled this
  change by name.

### 1.1.0 — unreleased (2026-10-13; ops decision D115, slice P13b) — **pre-release** change under versioning policy 5

- Minor, and **pre-release**: the shape serves a second route, and the description says so. No
  member, constraint or enum moved, and every body that validated still validates; the change is
  what the canonical values cover. The title names both routes.
- The edge answers `/badge/cert/{cert_id}.json` in this shape (`edge-public.v1` 1.8.0,
  `getCertificateBadge`), computed from the certificate's published record on each cache miss and
  stored nowhere. Its canonical messages are the publicity plan's badge words (ops
  `design/contributor-publicity/PLAN-2026-10-05.md` §2.2): `credited {years}` for a contributor's
  certificate shown in full whose status is `valid` or `expired` by the clock, `verified {years}`
  for the same recorded status-only, `revoked`, `updated, see new`, `not found` (with `isError`,
  for an unknown, malformed or erased certificate, as for an unknown repository) and `test` for a
  non-production key off production. `{years}` is the period's year or `2025–2026`. The colours
  are the hex values the SVG badges draw (`color` already admitted them). No message names a
  person, a project or a figure.
- An organisation's certificate has no badge words in this slice: the claim kit's badge text
  (`kit-1` `variants.supporter.badge`, `variants.statusOnly.badge`) needs words the edge does not
  draw, so those badge routes answer `404`. The publicity plan's company rows (§2.2: a listed
  company, an expired one) are moved to a follow-up slice, which also settles the kit's word
  `valid` and the rows the plan does not have (an unlisted company, a waiver, a sponsor). The
  repository messages are unchanged.
- *(Same day, from the slice's review.)* `not found` covers every erased certificate, whatever its
  class: an erased organisation's or steward's record answers it too, never the class's `404`.
- One further example, `examples/badge.v1.certificate.example.json` (`credited 2026`), validated
  like the main one.

### 1.2.0 — unreleased (2026-10-20; ops decision D115's dated note of 2026-10-13T07:01Z item 1) — **pre-release** change under versioning policy 5

- Minor, and **pre-release**: what a certificate badge's canonical messages cover widens, and the
  description says so. No member, constraint or enum moved, and every body that validated still
  validates.
- The publicity plan's two company rows (ops `design/contributor-publicity/PLAN-2026-10-05.md`
  §2.2: a listed company, an expired one), moved out of P13b by the dated note, are drawn: a LISTED
  company's Entitlement (a `supporter.entitlement` certificate shown in full, whose payer asked to be
  listed, and logged: its record carries its transparency-log position, as a credited contributor's
  must, `edge-public.v1` 1.11.2) says the claim kit's badge text after the label, kit-1
  `variants.supporter.badge` ("Purpose Source · {lane} Entitlement · {status}"):
  `{lane} Entitlement · verified` while its status is `valid`, coloured `#1d5c3c`, and
  `{lane} Entitlement · expired` once it is expired by the clock, coloured `#45505c`. `{lane}` is
  `Project`, `Portfolio` or `Pass`, the lane its scope names, as the render job's company card names
  it. The kit's `valid` is drawn as `verified`, the badge vocabulary's word for a certificate in
  force, because no picture says "valid" (plan §1 item 2, §8, binding correction 9): that word is the
  orchestrator's decision of 2026-10-19, and the operator reads the words.
- Every other organisation's certificate keeps its `404`: an unlisted company, a waiver, a sponsor
  or another supporter variant, a person's supporter certificate, a revoked or superseded
  Entitlement (the kit's `{status}` has `revoked`, but the plan's table has no company row for it),
  and an Entitlement whose record carries any other `disclosure` or no log position, which is
  answered as an unlisted one. So does a steward's. A non-production key says `test` where words are
  drawn, and an erased certificate `not found`, as before. No message names the organisation or
  states a band, an amount or a period.
- One further example, `examples/badge.v1.entitlement.example.json`
  (`Project Entitlement · verified`), validated like the main one; `check:examples` validates 59
  examples (24 of them further examples of a schema's shape).

### 1.3.0 — unreleased (2026-10-23; ops decision D182 item 1 and its dated note of 2026-10-23T20:55Z, CW-49) — **pre-release** change under versioning policy 5

- Minor, and **pre-release**: what a certificate badge's canonical messages cover moves, and the
  descriptions say so. No member, constraint, enum or example moved, and every body that validated
  still validates.
- **A company's paid certificate is never read as erased.** An erasure's tombstone is a record
  revoked at the subject's request (`subject-request`) of any type but `supporter`: a person's
  erasure, a contributor's, a steward's or a waiver's, still answers `not found` with `isError`. A
  company's paid certificate (`supporter`) is revoked under the same class by commerce when its
  payment is refunded in full or an upheld chargeback takes it back (ops decision D90's dated note of
  2026-10-23), which erases nothing, so it reads as revoked, as its verify page reads it ("Revoked on
  {date} ({class})"). The edge has read it so since website `068e68d`.
- **A listed company's revoked Entitlement has words**: `{lane} Entitlement · revoked`, coloured
  `#8a1f1f` as a revoked certificate's, whatever its revocation class. These are kit-1's own words
  (`variants.supporter.badge`: "{status} is valid, expired or revoked"), drawn exactly as the two
  company rows of 1.2.0 are; 1.2.0 left the status out because the publicity plan's table has no
  company row for it. The orchestrator's decision of 2026-10-23 (CW-49): a company's paid certificate
  once revoked reads revoked on every public surface, in the kit's form on its badge (website
  `068e68d` drew the bare `revoked`; CW-49's website follow-up draws the kit's form).
- Every other organisation's certificate keeps its `404`, an unlisted company's revoked or not, and
  so does a listed company's superseded Entitlement. The message's description no longer says a
  listed company's certificate can be erased into `not found`: a `supporter` certificate's
  revocation at the subject's request is no erasure. No message names the organisation or states a
  band, an amount or a period.

### 1.4.0 — unreleased (2026-10-27; the orchestrator's decision of 2026-10-27 on the CW-47 B follow-up; platform `c38d22f7`, website `3bdffa7`) — **pre-release** change under versioning policy 5

- Minor, and **pre-release**: a certificate badge gains one canonical message, and the descriptions
  say so. No member, constraint or enum moved, and every body that validated still validates; the
  message's `examples` gain `replaced`.
- **A superseded certificate whose record names no successor says `replaced`**, coloured `#45505c`,
  as `updated, see new` is. `certificate-record.v1` has never required `supersededBy`, and since
  platform `c38d22f7` a superseded record leaves it out when the certificate that replaced it, or a
  later one in its line, was withdrawn by its holder or has no public record. Its verify page then
  says the record does not name the certificate that replaced it, and links nothing (website
  `3bdffa7`), so `updated, see new` sent the reader to a certificate the page cannot show: a badge
  saying more than its verify page. A `supersededBy` of null names no successor either, as the verify
  page reads it (a certificate id, or none).
- **With a successor, nothing moves:** a superseded certificate whose record names the certificate
  that replaced it says `updated, see new`, as before. Which certificates have superseded words does
  not move either: a contributor's logged certificate signed with a production key, shown in full or
  status-only. A listed company's superseded Entitlement still has none and answers `404`, a
  certificate signed with a non-production key says `test` off production, and one whose record
  carries no log position says `not found`, whatever its status.
- Until the website's edge draws the word (an outline of its own beside the edge vocabulary; website
  PR #135, `2597b47`, pinned today's answer in the test to flip), the edge says `updated, see new` in
  both cases. The schema admits both bodies, so the order of pushes does not matter for the website's
  tests.

### 1.4.1 — unreleased (2026-11-07; `stats.v1` 1.4.0, the orchestrator's ruling of 2026-11-07T14:40Z on the lock-currency record's A2 design, item 6) — wording only

- A patch under policy 3. `message` said a money band may appear only "post-first-franc", the name of the counters' third
  state, which `stats.v1` 1.4.0 renames `post-first-transfer` in place. It now names that state. The description's rule (2)
  said a charity band may render only "after the first franc actually moves"; it now says after the first transfer, for the
  same reason: that transfer leaves the fees account in US dollars (D84 item 1). No value, member or rule moved, and the
  example keeps its bytes.

### 1.5.0 — unreleased (2026-12-26; ops decision D342 item 3; PS-5420) — **pre-release** change under versioning policy 5

- The badge of an unknown id says `purposesource.org` in `brightgreen`, the colour of a registered repository's badge. It said
  `not registered` in `inactive`. Whoever has just put the badge into a README sees the site's name until the repository is
  registered, and in a stranger's README the badge says nothing untrue.
- `isError` stays `true` on that body, and its description now says what it does: for such a body shields.io ignores a message or a
  colour written into the badge's address, and it sets no colour of its own.
- `status: see registry` for a suspended, quit or delisted repository, `registered`, and every word of a certificate's badge stay as
  they were. No member, type or pattern moved: a body published before stays valid, and `inactive` stays in the pattern.

## stats.v1.json

### 1.0.0 — unreleased

- Initial publication. The three-state counter machine, with the pre-launch null rule
  enforced structurally so a build cannot ship a pre-launch page carrying numbers.
- See open question 2 above.

### 1.1.0 — unreleased (2026-09-08)

- Additive. Optional `source` — `registry-v0` | `sample` | `fixture` — the envelope's plane
  label. `sample` and `fixture` declare a NON-PRODUCTION plane: a page rendering such an
  artifact is labelled sample, and a production deployment refuses to serve it (FS-10 §2 v0
  note; the edge route answers `sandbox_artifact_on_prod`). `registry-v0` is the P-M2
  production source of record. Optional, so nothing already valid becomes invalid, and the
  enum widens additively when the P-M3 producer takes a value of its own. Authority:
  **Settled 2** above.
- Where the two exceptions are written down. `badge.v1` and `certificate-policy.v1`
  deliberately do NOT gain `source`: shields.io owns the badge body, so a member of ours would
  break the endpoint contract, and the certificate policy is a rule that is byte-identical on
  every plane, so a plane label on it would assert nothing. Both borrow the declaration on
  `/registry/index/meta.json`, which is how the production guard already reads them. No signed
  payload takes the member either (`certificate.v1`, `entitlement-record.v1`,
  `ct-checkpoint.v1`) — the label is a property of the build, not of what was attested.

### 1.2.0 — unreleased (2026-09-12)

- Additive. `source` admits a fourth value, `platform` — the P-M3 producer of record, the
  platform database rendered by the index-build job. The enum only widens and the member
  stays optional, so nothing that validated stops validating and `registry-v0`, `sample`
  and `fixture` keep exactly the meanings they had. This is the widening the member's own
  description reserved ("the enum widens additively when the P-M3 producer takes a value
  of its own"), and that description now says so and says what a reader may conclude from
  the value: the P-M3 producer writes `platform` in production and `fixture` in every
  other environment, so a synthetic plane is still declared as one and the production
  guard still refuses it. No second value was added — `dev` was considered and rejected
  for exactly that reason. Authority: **Settled 2** above, and ops decision D35 of
  2026-09-10, which authorises the P-M3 build.

### 1.2.1 — unreleased (2026-09-30; ops decision D82 and its dated note of 2026-09-29)

- Wording only, a patch under policy 3: no member is added and no constraint moves.
- `projectsRegistered` gains a description: registered in D82 item 1's sense, which is every
  repository from the moment it passes the network's registration rules, whether or not its admins
  have claimed it, until it quits or is delisted (the platform's internal `detected`, `verified` and
  `suspended`); on one plane, the index meta's `totals.registered` + `totals.suspended`. The member
  had none, and the producers counted it differently: the platform's renderer counts `verified`
  only, the curated registry's builder `detected`, `verified` and `suspended`. Every
  `projectsRegistered` published so far is `null` (pre-launch), so no published value changes
  meaning.
- `detectedUnclaimed` is marked `deprecated` and is not published from D82 on; a producer omits it
  (it was never required). The dated note (c) of 2026-09-29 drops the aggregate "detected, not yet
  claimed" figure (GH-014, FS01-044, FS10-080) from every public artifact, following D82 item 3. It
  is not removed (policy 1); the pre-launch rule that holds it `null` stays and binds only a
  document that still carries it. `deprecated` is the 2020-12 annotation and constrains nothing.
- The example no longer carries `detectedUnclaimed`.

### 1.3.0 — unreleased (2026-10-24; FS-10 FS10-080, FS-06 FS06-020, ops decision D121 item 1; PS-1925) — pre-release

- `contributorsClaimed` gets a meaning: the distinct contributors credited with a share above zero by
  the Purpose Points snapshots of the newest locked month in which a repository's chosen snapshot is
  complete, each person once. No contributor claim exists, so the "claim flow" the description waited
  for never comes; the name stays. Every document a real plane published before this version carries
  `null`, so no published value changes meaning, and the type and its `minimum` are unchanged.
- **The floor, kept whole.** Published only when it is at least 5 (D121 item 1's floor for contributor
  figures) and, where a repository counted in the month is below that floor, the people whom only such
  repositories credit number at least 5 and fewer than 4 times those repositories:
  `designations-summary.v1`'s condition (2), read for people. Otherwise, and wherever nothing is
  measured and in `pre-launch`, the member is null; a month with exactly one repository below the
  floor publishes no count. Without the second condition, subtracting the records' published counts
  from this one could show a repository's count below 5. It is null as well whenever a repository
  counted in the month has no record on the same plane showing that month, so the subtraction a
  reader can do is the one condition (2) judges.
- Additive. Optional `contributorsAttribution` — `algoVersion`, `provisional`, `month` and
  `algorithmNotesUrl`, all required — the count's label as data (FS06-020), present exactly when the
  count is a number on a real plane. A new `allOf` entry refuses it beside a null or absent count and
  refuses a count below 5 beside it; a PP-v0 basis (a corrected PP-v0 version under FS06-072, such as
  `PP-v0-r2`, included: `algoVersion`'s pattern `^PP-v0([^0-9]|$)`) that carries `provisional: false`
  is refused. A second new `allOf` entry requires the basis beside a count on a plane labelled
  `platform` or `fixture`. A count without a basis is not refused on a `sample` plane, whose fictional
  count predates the basis, nor where `source` is absent or `registry-v0`.
- The top description's sentence on the P-M2 null is kept and dated, with the new meaning beside it.
- A further example, `stats.v1.post-first-franc.example.json`, shows every figure real, the count of
  57 contributors of July 2027 included. The main example is unchanged.

### 1.4.0 — unreleased (2026-11-07; ops decisions D84 item 1 and D201 item 2; the lock-currency record's A2 design, §2.4, and the orchestrator's ruling of 2026-11-07T14:40Z on it, item 6) — pre-release

- **Renamed in place:** `chfRoutedMinor` is `routedMinor`, and the third state `post-first-franc` is `post-first-transfer`.
  Since D84 the transfer total is in the currency of the months it adds, the fees account's US dollars, so neither name may
  say francs, and this is the last moment either can change in place: from the launch, Tuesday 1 December 2026, the contract
  changes only additively. The member keeps its type and its place; the three state rules moved with it and with the state.
- `routedMinor` says what it adds: the ledger's `disburse` rows, each a listed recipient's share, as a positive figure in
  minor units of `cur`; NULL, never 0, before the first transfer.
- `cur` is the currency of the months whose `disburse` rows the total adds, each month's being the currency its lock froze
  (`ledger-export.v1` 1.10.0 `currency`), and before the first transfer the fees account's. A total over months of two
  currencies is never published: the producer refuses such a plane. It said "Reporting currency for `chfRoutedMinor` (CHF;
  the final ruling is URS §21 OPEN-26)", which D84 and D201 item 2 settled.
- The description's state machine says the same, and "'CHF 0' is never rendered" reads "a zero is never rendered".
- **Pre-release (versioning rule 5), and coupled.** The schema is closed (`additionalProperties: false`), so a document
  written under 1.3.0 fails 1.4.0 and one written under 1.4.0 fails 1.3.0: the producers (the platform's renderer, the
  website's index build and its edge's pre-launch skeleton) and the readers move together, in one landing, and every plane
  renders `/stats.json` again.
- Both examples move: `routedMinor` and `cur` `USD`, and the further example is renamed
  `stats.v1.post-first-transfer.example.json` with its state; no figure changed. `edge-public.v1` 1.24.1's two examples, the
  comment in `check:openapi-examples` and `badge.v1` 1.4.1's one sentence move with them.
- `check:examples` holds the three state rules to planted documents under the new names: a figure before the first
  transfer or a missing one after it is refused, and so are the two names before 1.4.0; each rule was proved able to fail
  first.

### 1.4.1 — unreleased (2026-12-22; with `ledger-row.v1` 1.9.0; PS-2911) — wording only

- `routedMinor` is the sum of the ledger's `disburse` rows less the held shares of struck recipients that a later close
  passed on. Two closes allocated such a share, so without the deduction it would count twice.
- No property, type, enum or rule changes, and every example keeps its bytes. No ledger carries such a row yet, so no
  published figure changes meaning.

### 1.5.0 — unreleased (2026-12-23; ops orders D-391 and D-402; with `registry-index-meta.v1` 1.4.0 and `covered-organisations.v1` 1.2.0; PS-4996, PS-4980) — pre-release

- **Pre-release (versioning rule 5): `generatedAt` says that the file can wait.** From the first sale until the first
  transfer the file owes the day of that transfer. While the day is missing or has passed, the file stays as last published and
  the files beside it go on. What it says beside another file is then true of its own instant, and not of that file's newest
  version. `projectsRegistered` says so of its twin in `registry-index-meta.v1`.
- **`contributorsClaimed` counts a repository whose chosen snapshot of the month is complete and credits somebody.** The month
  is the newest locked one in which such a snapshot exists, as `repo-record.v1` 1.10.0 says of a repository's own month.
- No property, type, enum or rule changes, and every example keeps its bytes.

### 1.5.1 — unreleased (2026-12-25; ops order D-358)

- Wording only, a patch under policy 3: no member is added and no constraint moves.
- `projectsRegistered` says that a registered repository GitHub no longer shows (made private or deleted) is not counted
  while that lasts. The index has kept such a repository out of every public list and count since 20 December 2026; the
  sentence was missing. The sum with `registry-index-meta.v1`'s `totals` stays as it was.

## publish-log.v1.json

### 1.0.0 — unreleased (2026-09-12)

- Initial publication. `/meta/publish-log.json` — the publish batch records of FS10-011
  step (5), a path the FS-00 §6.2 amendment note of 2026-09-01 added to the catalogue —
  has been served since the first build with no published contract, so the gate that
  validates the artifact plane had to list it by name as unschematised and say why. This
  closes that: the artifact now has the same standing as every other path of the plane.
- TWO PRODUCERS, ONE CONTRACT, and that is the reason the shape is described the way it
  is. The P-M2 builder publishes the whole plane on every run and records one batch for
  it; the P-M3 producer appends a batch only for a run that wrote at least one path, so an
  hourly rebuild over unchanged data does not grow the document. `publishedAt` and `edge`
  are the second producer's additions and are optional, and the first producer's
  `sources`, `phase` and `sourceDigestInputs` are optional for the same reason — neither
  producer is made to carry the other's members, and both validate here.
- The required set is FS10-011's own: the envelope's `schemaVersion` and `generatedAt`,
  `batches`, and per batch the three that clause names — `batchId`, `generatedAt`,
  `paths`. A batch is the record of a publication, so `paths` carries at least one entry;
  a run that wrote nothing appends no batch rather than an empty one.
- ORDER IS POSITION, NOT IDENTIFIER, and `batchId`'s description says so outright rather
  than leaving a reader to infer it. `batches` is oldest first; the identifier is typed for
  its SHAPE alone — `evt_` and 26 lowercase Crockford characters — and no keyword can relate
  two identifiers, so a log whose identifiers do not sort into build order validates here
  exactly as one whose identifiers do. A consumer taking the newest batch by comparing them
  would therefore sometimes take the wrong one. The guarantee a reader may rely on is the
  one the document can carry: position, and the instants beside it.
- `sourceDigest` is typed as an opaque lowercase 64-hex string and its description says
  what it is opaque ABOUT. Each producer defines its own preimage over its own kind of
  input — the bytes of files read on one side, the canonical form of rows read on the
  other — so the value answers "did MY inputs change?" against the previous value of the
  same producer, and two producers' digests of one plane are never compared. Writing that
  into the contract is the point of the member being typed at all.
- ETags are typed AS SERVED, quotes included: `"` plus 32 lowercase hex characters plus
  `"`. The quotes are part of the value because they are part of HTTP's entity-tag syntax,
  and a producer that recorded the bare digest would publish a value that never matches
  the `If-None-Match` a client sends — a mismatch nothing would report.
- The `edge` block states all three handshake steps whenever it is present. It exists so a
  reader of the log never has to guess whether a step ran, and a block that named only the
  steps that ran would leave exactly that guess: `done`, `skipped` and `not-configured`
  are three different facts, and the third is a stated posture rather than a failure.
- Both the objects of counts — `sourceDigestInputs` per label and `sources` per kind — are
  open in their keys and integers in their values. Counts only, never paths: this artifact
  is published, and a path list would describe the producer's directory layout to every
  reader.
- AMENDED 2026-09-14, before release: the `paths` and `etags` path patterns admit `+` and
  `=`. Most of this plane's paths are built from a `node_id` — `/registry/repo/{node_id}.json`,
  `/badge/{node_id}.json`, `/waivers/{node_id}.json` — and GitHub's legacy node_id form is
  standard base64, whose alphabet carries both. `repo-record.v1` widened its own
  `githubNodeId` for exactly this on 2026-09-08 and said so in the member's description;
  this schema was written after that and repeated the omission, so a real plane carrying one
  legacy-keyed repository emitted artifact paths that its own publish log could not state.
  Found the day the website's artifact-schema gate began validating this file — which is
  what that gate is for, and why the entry is recorded here rather than baselined there. A
  widening of a pattern admits strictly more (policy rule 1) and the version is unreleased,
  so no number moves.

### 1.1.0 — unreleased (2026-09-15; ops decision D44)

- Additive. `$defs.batch.unlistedPaths`, an integer of at least zero: how many paths the batch
  wrote and deliberately does not list in `paths` or `etags` — the verify records of
  individual-subject certificates, which FS08-061 excludes from every index and CERT-060 makes
  private by default, and which this log, an index of every path written, listed until now. A
  count only, never an identifier; absent on a batch written before the member existed, and read
  as zero. `paths` states the exception in its description.
- Only those paths. Entitlement-record paths and corporate certificate paths stay listed. Hiding
  them would protect nothing, because the covered-organisations list (`covered-organisations.v1`)
  publishes both ids on every line and every ledger row carries `coId` and `entId`; and it would
  break something, because a plane fetch reads exactly the listed paths, so a fetched plane would
  lose its entitlement records and corporate certificate records and the pages built from them.
  Declaring every record id "not a secret" was the rejected alternative: it contradicts FS08-061
  and CERT-060 for people.
- The existing example validates unchanged, and so does the same log whose batch carries
  `unlistedPaths: 2`.

### 1.2.0 — unreleased (2026-09-15)

- Additive. `edgeStep` admits a fourth value, `failed` — the step was configured, it ran,
  and it did not succeed. The three words it had could not say that: `done` asserts
  success, `skipped` asserts a deliberate choice not to run, and `not-configured` asserts
  that the credential the step needs does not exist in the deployment. A producer whose
  handshake failed therefore had no true word, and the only shapes available to it were to
  write a false one or to omit the block that exists so a reader never has to guess.
- WHY IT IS NOT AN ERROR FOR THE BATCH, stated in the description rather than left to a
  reader. The edge steps run AFTER the artifacts are on the plane, so a failed refresh or
  purge costs edge freshness and nothing else — bounded per class by the FS-10 §12 table,
  which is a spread and not one figure: `s-maxage=300` on the short-lived records, 3600 on
  the export, the badges, the stats and the key sets, 21600 on the registry index and its
  shards, and 86400 on closed ledger months and numbered segments. The three the edge reads
  key-value-first have rows there and are still not bounded by them — when a response TTL
  expires the edge re-reads the namespace and is handed the same stale key, so nothing ends
  it until something overwrites it. The publishing run records the value here and exits 0;
  a publication that happened is not reported as one that did not.
- The enum only widens and `edge` stays optional, so nothing that validated stops
  validating and `done`, `skipped` and `not-configured` keep exactly the meanings they
  had. A consumer that switches on the member gains a fourth case; nothing published
  switches on it today. It takes a minor of its own rather than joining 1.1.0 above:
  that number records D44's `unlistedPaths`, a separate change made the same day under a
  separate authority, and policy rule 3 gives an additive change its own minor. Authority:
  FS-10 FS10-011 steps 3 and 4, and ops decision D35 of 2026-09-10.

### 1.3.0 — unreleased (2026-11-28)

- Additive. A batch may name no path and count instead. `paths` loses its `minItems: 1`, and
  `$defs.batch` gains an `if`/`then`: a batch whose `paths` is empty states `unlistedPaths` or
  the new `deletedUnlistedPaths` above zero. A batch that names nothing and counts nothing is
  refused as before, so an empty batch still never records a run that did nothing, and a batch
  that names a path reads exactly as it did.
- WHY. 1.1.0 took a person's certificate verify record out of `paths` and counted it, and
  `paths` kept at least one entry, so a run whose every write was such a path had no truthful
  batch. Naming the path breaks FS08-061; an empty `paths` broke `minItems`; appending no batch
  leaves a publication the log does not record. The case is not rare. A release that changes
  only the certificate record's body can write the records and nothing else, which on a plane
  whose certificates are all a person's is a run of unlisted writes alone; and the P-M3
  producer writes a person's share card and a contributor page's paths on runs of their own
  (this entry's fourth item). Until now that producer appended no batch for such a run and kept
  the count on its own run record. The orchestrator's word of 2026-11-25T13:56Z settled the
  shape: an empty `paths` with an explicit count.
- `$defs.batch.deletedUnlistedPaths`, an integer of at least zero: how many of a person's paths
  the run DELETED from the plane — a contributor page's document, files or login alias, and a
  person's share card — counted and never named (ops decision D82's dated note of 2026-10-13,
  which names the member and defers it to this minor). A run that only deleted appends a batch
  whose `paths` is empty and whose deletions are counted here. Optional; absent on a batch
  written before 1.3.0 and read as zero. It joins this minor rather than taking its own because
  the two are one rule for one producer: a delete-only batch is itself a batch that names
  nothing, and the producer adopts both at once, when the contract it carries admits a batch
  that names nothing and counts a deletion.
- Description only: `paths`' exception and `unlistedPaths` name every path of a person that the
  P-M3 producer counts and never names — beside the certificate verify record of 1.1.0, a
  person's share card under `/cards/` and every contributor-page path (`/p/{pid}.json`, the
  page's files under `/p/{pid}/`, `/u/k/{addressMac}.json`). `contributor-page.v1` and
  `contributor-page-alias.v1` already describe their paths as counted here and never named;
  this file's own words had stayed at 1.1.0's one kind of path. The P-M2 builder writes none of
  these, so nothing it writes moves.
- The envelope's description, `batches` and `etags` say the same in a clause each: the P-M3
  producer appends a batch for a run that wrote a path or deleted one of a person's; a build
  that wrote nothing and deleted nothing appends nothing; and a batch whose `paths` is empty has
  empty `etags`.
- `examples/publish-log.v1.count-only.example.json` shows the three shapes side by side — a
  batch that names paths and counts one, one whose only write was a person's path, and one whose
  run only deleted. `check:examples` holds the rule to planted documents edited from it: a batch
  that names nothing and counts nothing, or states no count, and a delete-only batch counting
  zero, are refused with and without `format`; leaving out the count that is not above zero, a
  batch that names one path and counts nothing, with both counts zero or left out, and the main
  example as it stands, are admitted. Authority: the orchestrator's word of 2026-11-25T13:56Z on
  this case, FS08-061, and ops decision D82's dated note of 2026-10-13.

### 1.4.0 — pre-release (2026-12-24)

- **A project's two cards are in neither member.** `/cards/repo/{node_id}.png` and `/cards/repo/{node_id}-github.png` are
  purged with the run that writes them, and are neither named in `paths` nor counted in `unlistedPaths`. Each is a drawing
  of what the repository's record already says, and that record is named. A run that wrote nothing else appends no batch.
- Why: readers add `unlistedPaths` up as certificates of people. Two cards of a project counted there would have made the
  website say that a certificate had been issued. No document already published changes its meaning: none names or counts a
  project's card.

## contributor-page-settings.v1.json

### 1.0.0 — unreleased (2026-10-06; ops decision D116 and its dated notes of ~09:40Z and ~11:50Z)

- Initial publication, **pre-release**: nothing is published under it at any phase. The person's
  private choices for their contributor page (design PROFILE-PAGE-2026-10-06 §2.1): one document
  per person, the api's private draft, frozen as an immutable version at publish. Its schema is
  published because three codebases build against it (the api, the editor and the one builder);
  the document itself never reaches the public plane, and index-build has no read of drafts.
- THE PICTURE IS THE PERSON'S FREE CHOICE (the ~11:50Z note, item 2): `picture.kind` is
  `github`, `rosette`, `monogram` or `upload`, independent of `identity.showLogin`, and the
  editor starts on `github`. This replaces the design's `avatar` member (`github | monogram |
  rosette | none`, default `rosette`): the operator named four choices and the GitHub picture as
  the start, and `none` is not among them. The GitHub picture without the login is allowed with
  the warning `page.warn.picture_identifies`.
- OWN PICTURE AND COVER UPLOADS AT LAUNCH, LEAN (the same note, reversing the ~09:40Z answer on
  the operator's word): `picture` and `cover` admit `{kind: upload, file}`, where `file` is the
  SHA-256 of the page-size file the render job made, never a URL or a storage path, resolved in
  the caller's own uploads only. `$defs.upload` states the whole rule: JPEG, PNG or WebP, or a
  GIF's first frame, recognised by its first bytes; at most 5 MB (5,242,880 bytes); never SVG;
  re-encoded in a sandbox to fixed sizes (picture 256×256 WebP and 96×96 PNG, cover 1600×400 and
  800×200 WebP, centre-cropped) so every metadata is gone, the original deleted; no review before
  publishing, a report hides first (item 4: reports reach legal@purposesource.org). The fixed
  sizes are this file's reading of "fixed sizes"; the render slice (P27) may move them in place
  while nothing is published.
- HOW LONG AN UPLOAD LIVES (items 2 and 3 of the note: "published only with the page, deleted
  when it is hidden or deleted"; "old versions of person files are deleted one day after they are
  replaced or hidden"). An upload's files live only while the current draft or the live published
  version names its hash. A version row is immutable and kept until "Delete my page", so it keeps
  the hash and never the bytes: an older version naming an upload keeps nothing alive, and nothing
  a person once published and later replaced stays in private storage for the life of the page.
  An upload no longer named loses its public copies with the document that named them and its
  private files one day later (one day after it was made, if nothing ever named it). Hiding the
  page, by the person or a steward, deletes every upload of the person at once, private files and
  public copies alike: "deleted when it is hidden" is read as the whole upload, so the draft's
  reference then answers `page.upload_invalid` until the person uploads again or picks another
  picture or cover. Delete and erasure do the same. Previous blob versions of upload files,
  private or public, go one day after they were replaced or deleted (P14g's lifecycle rule,
  extended to the private prefix). Item 3's one day is the only retention figure uploads add to
  the data map and the DPIA.
- The rest is the design's §2.1 table: `start`, three `layout`s, `theme` with eight presets and
  an optional `#rrggbb` accent, `cover` (none, eight gradient presets, solid, two-colour gradient
  at 90, 135 or 180 degrees, the rosette pattern, or an upload), `identity` with the §6.1 limits,
  three `address` shapes, `search`, the six `sections` exactly once each in page order, the
  `summary` switches, `certificates`, `repositories` and `adopter` choices, up to ten social
  `links` one per platform, one `website`, up to four `sponsors` one per platform, and the six
  `card` switches. Every member is required, so a stored document is always complete; each has
  its `default`, and `examples/contributor-page-settings.v1.defaults.example.json` is exactly
  those defaults (`check:contributor-page` holds the two together): status-only by default (the
  plan's item a and corrections 9 and 11), the anonymous address, `noindex`, the GitHub picture.
- A link is `{platform, form?, handle, instance?}`: the design's `{platform, handle, instance?}`
  plus an optional `form`, because three platforms have two shapes of handle that a handle alone
  cannot always tell apart (a YouTube channel id is a valid YouTube handle; a Discord user id is a
  valid invite code; a Facebook numeric id against a name). Absent means the platform's first
  form. The platform enums are copies of `link-platforms.v1`'s ids, asserted equal by
  `check:links`; the handle is checked here only against a coarse class per platform.
- CROSS-FIELD RULES. In the schema: the `login` and `mixed` addresses need `identity.showLogin`;
  `search` needs the `login` address; the adopter section on needs `identity.showLogin`. In the
  description, checked by the api at every save and again at publish: the links against the
  table, GitHub Sponsors naming the person's own hidden login (`own_login_hidden`), certificate
  display against the page, ownership of every id and upload, reserved and look-alike logins,
  the text rules (a lone surrogate among them, so every text is well-formed Unicode for the
  preview hash), the accent's contrast adjustment, the 16 KB limit, and check (j): while the login
  is hidden, a repository under the person's own GitHub account is refused when selected by hand
  and left out in `all` mode (`page.repository_shows_login`), because its group would print the
  login as the owner's name — the case design §2.2 already refuses for GitHub Sponsors, which the
  design did not cover for the repository list. Publishing needs the operator's eligibility (a
  credited repository, a certificate or an adopted-licence repository; the ~11:50Z note, item 1)
  and a vouched section; anyone signed in may build and preview. The description says what the two
  together mean for a person whose only fact is an adopter fact: they can publish only with the
  login shown, since the adopter section needs it and the summary counts no adopter facts.
- Repository ids (`repositories.selected`, `repositories.hidden`, `adopter.hidden`) take only a
  repository's node id, `R_…` or the legacy "010:Repository…" form, not the house pattern that
  admits any object's id, so a user's node id cannot be stored where a repository's belongs.
- A Matrix handle may not be shaped like a path: no leading `/`, no `//`, no `/` before the server,
  and no `.` or `..` segment, as `link-platforms.v1` now rules.
- NO AMOUNT SWITCHES. The design's `summary.amounts` and `repositories.amounts` (always refused
  at launch) are left out: design §8.7 rules that no schema has a member for amounts, §8.4 builds
  nothing for amounts now, and adding the member when the operator decides at the first
  disbursement is additive. `check:contributor-page` refuses a document that carries one.

### 1.0.1 — unreleased (2026-10-09; ops decision D116, slice P25)

- Wording only, a patch under policy 3: no member, value or constraint moves. `theme.accent`'s
  description settles a gap in design §4.3. The design's guard mixes the raw colour "toward the
  preset's ink" on every ground; a dark preset's ink is light, and mixed toward it on the white
  print ground a colour only loses contrast, so the design's own promise "at k = 64 the mix is the
  ink itself, which passes everywhere" failed for midnight, gold and signal in print. Each ground
  now mixes toward its own row's ink in the theme table, the print row's dark ink for print, and the
  integer arithmetic is stated exactly: floor((raw × (64 − k) + ink × k + 32) / 64) per channel.
- THE THEME TABLE. `examples/contributor-page-contrast.v1.golden.json` (specVersion 1.1.0) grows
  from the contrast matrix of the eight presets into the table both implementations read byte for
  byte (slice P25): each row gains `surface` and `rule`, every preset gains a `print` row (white
  ground, a dark ink, the print accent), the fixed status tokens are added per mode with the tone of
  every certificate status and repository listing `contributor-page.v1` can carry, and so are the
  eight cover gradients. `minimums.guard` (4.6) is the guard's threshold, and every row's ink
  reaches it on its ground and its surface, so the guard always ends. The nine rows of 1.0.0 keep
  their values. `examples/contributor-page-accent.v1.golden.json` is new: the guard's vectors,
  each preset's own accent, white, black, the grounds, greys, primaries, pairs one channel step
  apart whose k differs, and 128 cases from a seeded generator, every one recomputed by
  `check:contributor-page`, which also refuses a case decided within 1e-9 of the threshold so that
  float differences between .NET and V8 cannot split an answer.

### 1.0.2 — unreleased (2026-10-13; ops decision D138)

- Wording only, a patch under policy 3: no member, value or constraint moves. `address`'s description said
  "Whatever the shape, `/p/{pid}` always serves the page". Since D138 the permanent link serves the page
  itself for `anonymous`, and a page view of it is a temporary redirect (`302`) to the chosen address for
  `login` and `mixed`, while the edge can serve that address with the page, and the page itself until
  then; snippets, the QR and badges keep using it. `contributor-page.v1` 1.0.4 and
  `openapi/edge-public.v1.yaml` 1.11.0 say the same.

### 1.1.0 — unreleased (2026-10-15; ops decision D149 and its dated note) — pre-release

- **Pre-release** additions under policy 5, a minor bump (design CPAGE-REFINEMENTS-2026-10-15 §1.2, §9). Five
  OPTIONAL members, each absent at its default. The api writes each only when it differs from its default, so a draft
  or version stored under 1.0.x reads and serialises to the same RFC 8785 text: its `settings_sha256` holds, and a
  published page does not turn "changed" on the day the api learns the members. Every other member stays required.
  `check:contributor-page` now holds the defaults example to the required members' defaults and refuses one that
  carries an optional member, and proves the new members admitted as well as refused.
- `links[].show` (`$defs.show`): which of the platform's real logo, its name and the username a link shows; absent
  means all three, which is how a new link starts (D149 item 4). At least one, in the schema itself (`anyOf`), so the
  api, the editor and the renderer read one rule; the api answers `page.link_display_invalid` with reason
  `none_shown`. Links that show only their logo stand side by side as plain logos. Sponsorship buttons take no
  display member: they always show their words. A link to a platform whose brand's rules refuse its logo on the page
  (GitLab, Stack Overflow and DEV at this version: `mark: "neutral"` in the renderer's logo record, which the
  platform vendors as `packages/contracts/data/platform-marks.json`) must show the platform's name, because the page
  always shows it: `page.link_display_invalid` with reason `no_mark` at save, check (m) of the description. A
  platform whose logo is only not yet vendored (LinkedIn, until its own file is) is drawn with its name and not
  refused. `link-platforms.v1` is unchanged.
- `website.show` (`$defs.websiteShow`): the globe and the word "Website". It has no `handle` member, because the
  domain always shows, as the one address on the page Purpose Source does not check (design PROFILE-PAGE §5.4).
- `identity.loginShow`: the GitHub line's logo, the word "GitHub" and "@login", at least one, while `showLogin` is on.
  The "✓ Verified" chip always shows beside them, and the line is always a line of its own (design §3);
  `showLogin`'s description says the line reads "GitHub @login" with the chip.
- `linksPlacement`: `section` (the default, headed "Elsewhere") or `header`, the links together with the name, in the
  header after the bio and under the GitHub line, with no heading (design §2.3). The links section's own switch still
  decides whether links show at all.
- `theme.ground`: null, the preset's own background; a palette id of the current preset (`$defs.groundId` lists every
  id of every palette once, and which preset an id belongs to is the api's check, `page.colour_invalid` with reason
  `not_in_palette`); or `#rrggbb`, any colour, through the ground guard the description states exactly (design §5.4:
  the first k at which the colour mixed toward white or black reaches 7:1 with the mode's ink, then the derived
  surface, muted, rule and focus ring), with `page.warn.ground_adjusted` when it moved. `purpose`'s swatches are day and
  night pairs, so a `purpose` page with a swatch keeps following the visitor; an own colour fixes the mode. Choosing
  another preset resets the ground (D149 item 2): the editor sets it to null, and the api stores null for a save that
  changes the preset while carrying the stored, non-null ground unchanged, answering `page.warn.ground_reset` (check (l)
  of the description). The accent is not reset; it is adjusted again against the new rows.
- Wording: `layout`'s `paper` is a plain sheet with one hairline and no cover, and `cover` is drawn only by the
  `profile` layout (D149 item 6); `sectionId`'s `links` names its two places.
- No `language` member (D149 item 1): the page and the editor stay English only, and a language arrives as one more
  optional member when a contributor asks for one.
- THE EXAMPLES AND THE GOLDEN (piece A2, landed back to back with the platform's api). A page never saved starts
  with no cover: `cover`'s default is `{kind: "none"}` (it was the `meadow` gradient) and the defaults example says
  so; a stored draft keeps the cover it carries. `examples/contributor-page-ground.v1.golden.json` is new: the ground
  guard's rule and its vectors (33 hand-picked cases and 128 from a seeded generator, each recomputed by
  `check:contributor-page`, none decided within 1e-9 of a threshold, and the guard run over a 16-step grid of every
  channel against the renderer's figures), every preset's palette (45 rows: five swatches per preset, `purpose`'s as
  day and night pairs, each the preset's own row with only the ground changed and each reaching 4.6 for text and 3
  for the ring and the logo, so a swatch never needs adjusting), and fifteen document themes: what the one builder
  writes into `contributor-page.v1` `theme` for a preset, a ground and an accent. Two further settings examples and
  the documents the builder makes of them: `header` (the links beside the name, two icon-only links, the GitHub line
  without its word, the website without its globe, a `purpose` pair) and `own-ground` (an own colour on `purpose`, a
  link without its username).


### 1.2.0 — unreleased (2026-10-16; ops decision D163 and its dated notes) — pre-release

- **Pre-release** addition under policy 5, a minor bump (design D163-ABOUT-TEXTS-2026-10-16, version 2 and the technical
  map). `about`, the page's about block: `{on, variant, ownText, version}`. `on` is the editor's one tick, "Help visitors
  understand what this is about", on by default (D163 item 1); `variant` is our `short`, `medium` or `long` text, or the
  person's `own` words (item 2, item 4); `ownText` is kept whatever the variant and shown only with `own`; `version` is the
  version of `contributor-page-about.v1` the document was saved under. It is not one of `sections`: the block is always first,
  right under the header, so the six-section list, its reader and the editor's reordering do not move.
- ALWAYS WRITTEN. `about` is optional, so a document stored before 1.2.0 stays valid, but unlike 1.1.0's members it is never
  left out at its default, because its absence means "stored before 1.2.0": the api reads such a draft as on, Short and no
  words, writes `about` at every save, and a version stored without it builds no about block. The schema says so in a new
  `x-psn.alwaysWritten`, and `check:contributor-page` holds the defaults example to it: `about` at its default, `version`
  the texts' `current`.
- THE API OWNS `version` (check (n) of the description): it sets it to the texts' `current` at every save, whatever was sent
  (the editor may echo it or leave it out), and when it reads a draft, so the editor previews the current words; a published
  version keeps the one it was frozen with, so its page keeps its words until the person publishes again.
- OWN WORDS ARE CHECKED LIKE THE BIO (D163 item 4): at most 600 code points and five line breaks, plain text, never linked,
  through the bio's text rules in the bio's order, refused as `page.text_invalid` at `/about/ownText` with the rule's reason.
  `own` with no words is stored, and the page shows the Short text until words exist. Own words a newer rule refuses fail the
  stored read as a refused bio does, but the store's readers (the api's draft and version reads, the stewards' read,
  index-build's rebuild) then read the document as the editor's input with those words taken as none: the person keeps the
  rest of their draft, a published page is rebuilt rather than withheld, and the builder shows Short in their place.
- Examples: the defaults example carries `about` at its default; two further examples, `about` (our Medium text on the
  commonest launch page, the summary and one status-only certificate) and `about-own` (own words of about 300 characters with
  one line break, on a page that shows the login, its certificates, repositories and adopter items).

### 1.3.0 — unreleased (2026-10-17; ops decision D165) — pre-release

- **Pre-release** addition under policy 5, a minor bump. `cards`, `{icon?, ownNames?, otherNames?}`, right after `adopter`:
  the owner's two choices for the page's project and repository cards (D165 item 3), now that the credited projects, the
  licence adopter's repositories and the certificates are drawn as a matrix of cards, never collapsed, which a visitor may
  switch to a list (items 1, 2 and 4; `contributor-page.v1` `cards`). `icon` is `owner` (on an own repository the page's own
  header picture, on another owner's a monogram tile of the owner's first letter), `github` (the GitHub mark) or `none`;
  `ownNames` and `otherNames` are `name` or `owner/name`, for a repository under the person's own GitHub account and for one
  of any other owner, an organisation or another person. A certificate's card takes neither choice.
- DEFAULTS (D165 item 3, the orchestrator's): `owner`, `name` (the page is already that person's) and `owner/name`. They
  hold until the editor offers the two choices (item 5).
- LEFT OUT AT ITS DEFAULT, MEMBER BY MEMBER, as 1.1.0's members are: `cards` and each of its members are optional; the api
  writes `cards` only when a member differs from its default, and then only those members, so a document stored before 1.3.0
  reads and serialises to the same bytes and keeps its `settings_sha256` (a published page stays "published"). An unknown
  member or value is `page.settings_invalid` at its path. Not in `x-psn.alwaysWritten`: its absence means the defaults, not an
  older document.
- No new reach for the login: no own repository is listed while it is hidden (check (j)), so `owner/name` never prints a
  hidden login, and `owner` draws only the person's own header picture, never another account's, and nothing fetched from
  GitHub (another owner's own picture needs the server to copy it at publish, a later phase).
- Example: `cards` (the GitHub mark, other owners' repositories by their name alone, `ownNames` left out at its default), on
  a page that shows the login with an own repository, two organisations' and adopter items. The other examples keep their
  bytes.

### 1.3.1 — unreleased (2026-10-20; ops decision D178 item 4) — wording only

- Wording only, a patch under policy 3: no member, value or constraint moves, and no stored document changes. `website`'s
  description said it is shown with `rel="me nofollow ugc noopener noreferrer"`. Since D178 item 4 its link opens the
  edge's heads-up page in a new tab, which shows the domain and the whole address first, and the page names the website
  itself in `<link rel="me">` (`contributor-page.v1` 1.4.1).

### 1.4.0 — unreleased (2026-10-19; ops decision D160 item 3) — pre-release

- **Pre-release** under policy 5, a minor bump: no member, value or shape moves, and the api refuses more. A certificate's
  display is one choice in three steps, Private, Public link and On my page (D160 item 3), and a page lists only what its
  holder put On my page (guard (a)), in `all-eligible` as in `selected`, and still only in the display that matches the page.
  So `all-eligible` never lists a certificate its holder has not put there, an automatic yearly certificate included, which
  starts Private. `certificates`' description says so.
- Check (c) refuses, at every save and again at publish, one of the caller's own contributor participation certificates in
  `certificates.selected` that its holder has not put On my page: `page.certificate_not_on_my_page`, whatever its display,
  since choosing On my page writes the display that matches the page. A cid that is not the caller's keeps
  `page.certificate_not_allowed`, as an unknown one does, and so does one On my page in the other display. Where the step is
  kept (the holder's own display events) is the platform's, never a member of this document.
- No document changes shape: a settings document stored before 1.4.0 reads and serialises to the same bytes and keeps its
  `settings_sha256`. A published version whose `selected` names a certificate not On my page is built without it, as the
  builder drops whatever the facts no longer allow, and a later save or publish of such a draft is refused until the person
  takes it out or puts it On my page. The examples keep their bytes.

### 1.4.1 — unreleased (2026-10-21; ops decision D165 item 3, the organisation's picture) — wording only

- Wording only, a patch under policy 3: no member, value or constraint moves, and no stored document changes. `cards.icon`'s
  description said that `owner` draws a monogram tile for every other owner and that no organisation's or other person's own
  picture is drawn. From `contributor-page.v1` 1.5.0 the same choice draws an organisation's own picture where GitHub's own
  answer for the repository says its owner is an organisation (the copy the render job makes at publish, never fetched by the
  page), and the tile otherwise; no other person's picture is drawn.

### 1.5.0 — unreleased (2026-10-28; ops decision D186 items 1 and 2) — pre-release

- **Pre-release** addition under policy 5, a minor bump. `listings`, `{certificates?: {view?, visitorToggle?}, repositories?:
  {view?, visitorToggle?}}`, right after `cards`: the owner's four choices for the page's two kinds of list (D186 items 1 and 2,
  the operator: "default certificate listing (matrix / list), matrix by default, default repo listing (matrix / list) list by
  default, and for both: show or not the toggle to the user (both off by default)"). `view` is `matrix` or `list`, one list of
  views for both listings; `visitorToggle` is "Show the matrix/list toggle to visitors". `certificates` is the certificates
  section; `repositories` is the credited projects and the licence adopter's repositories together, the page's two lists of
  repositories, so they always read alike (the operator named one repository listing).
- DEFAULTS (D186): the certificates `matrix`, the repositories `list`, and both toggles off. Off, visitors see only the owner's
  view and no toggle; on, they get the toggle as the page drew it since 1.3.0, starting on the owner's view. They hold until the
  editor offers the four choices (D186 item 1).
- LEFT OUT AT ITS DEFAULT, MEMBER BY MEMBER, as `cards` is: `listings`, each listing and each member are optional; the api writes
  `listings` only when a value differs from its default, and then only those listings and members, so a document stored before
  1.5.0 reads and serialises to the same bytes and keeps its `settings_sha256` (a published page stays "published"). An unknown
  member or value is `page.settings_invalid` at its path. Not in `x-psn.alwaysWritten`: its absence means the defaults.
- `cards`' description no longer says that a visitor may always switch a list to the other view: the view and the toggle are the
  owner's (`listings`).
- Example: `listings` (the cards settings with the certificates as a list and the repositories as a matrix that visitors may
  switch), stored as the api stores it. The other examples keep their bytes. `check:contributor-page` holds both schemas' defaults
  to D186's, the settings examples and the page examples to their stored and built forms, the build golden's vectors BL-1 to BL-7
  to its own reading of the builder's rule, the two lists of views to agree, and 12 refusals and 6 admissions (both schemas), each
  proved able to fail.

### 1.6.0 — unreleased (2026-10-29; ops decision D189 and its dated note of 2026-10-29T10:0xZ) — pre-release

- **Pre-release** addition under policy 5, a minor bump. `sponsorsPlacement`, `section` | `header`, right after `sponsors`:
  where the support buttons show, the second of the operator's two additions when they approved the page editor's preview
  (D189's dated note: Support gets the Links section's placement choice, in its own section or together with the name at the
  top). It mirrors `linksPlacement` member for member: `section`, the default, keeps the buttons in their own section headed
  "Support {name} directly", where `sections` puts it; `header` puts them together with the name, in the header after the bio
  and after the links when `linksPlacement` puts those there too, with no heading, the section's place in `sections` then
  ignored. The fixed line under the buttons (design §5.3) goes with them in either place. The section's own switch still
  decides whether they show, and in either place they are never printed and never on the card.
- LEFT OUT AT ITS DEFAULT, as `linksPlacement` is: optional, absent means `section`, and the api writes it only as `header`,
  so a document stored before 1.6.0 reads and serialises to the same bytes and keeps its `settings_sha256` (a published page
  stays "published"). Any other value, or another type, is `page.settings_invalid` at `/sponsorsPlacement`. Not in
  `x-psn.alwaysWritten`: its absence means `section`.
- Wording: `sectionId`'s `sponsors` names its two places, and the description's paragraph on the optional members names
  `sponsorsPlacement`, and `listings` (1.5.0), which it had left out.
- Example: `sponsors-header` (one link and one GitHub Sponsors button, both together with the name on the `profile` layout, the
  sponsors section second in `sections`), stored as the api stores it, `sponsorsPlacement` right after `sponsors`. The other
  examples keep their bytes. `check:contributor-page` holds the member to the links' two places with `section` its default,
  optional and never always written, a settings example to its stored form (only `header`, right after `sponsors`), the build
  golden's vectors SP-1 to SP-4 to its own reading of the builder's rule, and 5 refusals and 3 admissions, each proved able to
  fail.

### 1.7.0 — unreleased (2026-11-14; ops decisions D206 item 3, D203 item 4 and D206 item 2) — pre-release

- **Pre-release** addition under policy 5, a minor bump: two optional members, and no constraint moves for a document stored
  before, so every stored draft and version stays valid and keeps its bytes and its `settings_sha256`.
- ONE DISPLAY FOR ALL LINKS (D206 item 3, the operator's ruling: "one icon · label · username choice for all links, as the
  GitHub line has, not one per link"). `linksShow`, of `$defs.show` (the logo, the name, the username; at least one), right
  after `linksPlacement`. The website follows its logo and name and always shows its domain. Per-link `show` and
  `website.show` stay in the schema for what was stored before; the editor no longer writes them.
- THE ONE RULE for what a page's links show, the builder's and the editor's alike: `linksShow` where the document carries it;
  else the first link's `show` (absent: all three), so an existing page keeps the look of its first link; else, with no link,
  the website's two parts beside its domain; else the logo and the name, as a new page starts (D206 item 3's two defaults).
  The builder writes that one display on every link's item and the website's item from its logo and name.
- NO DEFAULT, AND WRITTEN WHATEVER ITS VALUE: absent means "stored before 1.7.0, or the links not changed since", which no
  default could say. The api writes it whenever the settings carry it, all three included, and never adds it on a read. Not
  in `x-psn.alwaysWritten`.
- A FOURTH CROSS-FIELD RULE in the schema: a document that carries `linksShow` carries no `links[].show` and no
  `website.show`. At save each such member is refused where it stands (`page.link_display_invalid`, reason
  `per_link_retired`); `linksShow` that shows nothing is `none_shown` at `/linksShow`. Check (m)'s `no_mark` stays for a
  per-link `show` alone: `linksShow` is never refused for a platform whose brand refuses its logo, because the builder writes
  that link's item with its name whatever the choice says. The description's checks gain (o).
- NEW CERTIFICATES ADDED AUTOMATICALLY (D203 item 4: "i want users to have the choice to set new certificates to
  automatically appear on their public page"; D206 item 2: on by default). `certificates.addNew`, a boolean, right after
  `mode`. It acts only through a PUBLISHED version that lists all eligible certificates, shows its Certificates section and
  carries `addNew: true`, while full display is open: each new certificate then starts at On my page instead of Private, in
  the display the published page has (`full` with the GitHub login, `status-only` without). One that names a project the
  page's `repositories` choice leaves out is skipped. Nothing is written for a certificate that exists already.
- THREE STATES BY ABSENCE, NO DEFAULT: `true` or `false` is what the person's editor saved; absent is a document stored
  before 1.7.0, on which the rule does not act. The editor shows such a draft with the switch on, and its next save writes
  `true`. Refused beside `mode: selected` (a second `allOf` of `certificates`; check (p)), whatever its value. The builder
  does not read it for the document, so no byte of a public document and no preview hash moves with it.
- Wording: `certificates` no longer says that a yearly certificate always starts Private; `links[].show` and `website` say
  what 1.7.0 leaves of them; the paragraph on optional members names the two members and why they have no default; the
  description counts four cross-field rules.
- Examples: `links-show` (three links, GitLab among them, and a website, with `linksShow` the logo alone) and `add-new` (a
  page that lists all eligible certificates with `addNew: true`), each stored as the api stores it. The `header` and
  `own-ground` settings examples keep their bytes: they are the form stored before 1.7.0, with a look per link. Their page
  examples move with the rule (see `contributor-page.v1.json` 1.10.1). The build golden (its 1.8.0) gains `linksShow`, LS-1
  to LS-12, and `addNew`, AN-1 to AN-17.
- `check:contributor-page` holds `linksShow` to `$defs.show`, optional, never always written and without a default, absent
  from the public document; a settings example to its stored form; every page example and preview vector to one display on
  all its links, the website following; `certificates.addNew` to a boolean without a default, stored right after `mode`; both
  lists of vectors to its own reading of the two rules, every case exercised; and 11 refusals and 8 admissions. 54 breaks of
  its own, each proved able to fail.

### 1.8.0 — unreleased (2026-12-23; ops decision D319) — pre-release

- **Pre-release** addition under policy 5, a minor bump: the charitable causes on a person's page, on by default. The
  operator's word of 2026-12-23: the public page "has no charity in it", and the section is to be on by default, to show every
  cause, and to be the person's to change. Design `CAUSES-SECTION-2026-12-23`.
- `sections` lists SEVEN sections. `causes` is new, stands FIRST by default and is on; it moves and switches off like the
  others. `sectionId` gains it last, so the first four stay the vouched ones, and it is not one of them.
- SIX SECTIONS STAY READABLE (the description's new paragraph): a document stored before 1.8.0 lists the six others and stays
  valid. Read as a draft, the causes section is put first and on, so a person sees it the next time they look; read as a
  published version, first and off, so a page already public stays exactly as it was published until its owner publishes
  again. Reading stores and publishes nothing. This is the one exception to "a missing section id is added as off". A page
  published before 1.8.0 so has one change waiting: that is meant, unlike 1.1.0 to 1.7.0, whose members never made one. So
  whether a page has changes is asked of the draft and the version as read, never of their stored bytes or their
  `settings_sha256`. A save of six sections that carries `causes` keeps its choices (the build golden's CS-10).
- `causes`: `look` (`pictures`, `together`, `names`), `heading` (`help`, `heart`, `good`), `sentence` and `show`, a selection
  of the seven causes (the new `$defs.cause`), at least one, in their fixed order. LEFT OUT AT ITS DEFAULT, MEMBER BY MEMBER,
  as `listings` is, right after it; the defaults are the pictures, "Causes this work can help", the sentence and all seven.
  Anything else is `page.settings_invalid` at its path. The person chooses among our words and pictures and writes none.
- Examples: `defaults` lists the seven sections; four further examples: the section at its default (`causes`), as one wide
  picture with three causes (`causes-together`), as names alone at the page's end (`causes-names`) and with one cause only
  (`causes-one`). The ten earlier examples keep their bytes: they are the documents stored before 1.8.0.
- `check:contributor-page` holds the defaults to the decision, the seven and the six, the stored form, the fixed order (which a
  schema cannot say), each pair of a settings and a page example to one another, the build golden's `causes` vectors to its own
  reading of the two rules, 15 refusals and 18 admissions here, each check proved able to fail.

## contributor-page.v1.json

### 1.11.0 — unreleased (2026-12-23; ops decision D319) — pre-release

- **Pre-release** addition under policy 5, a minor bump: every document written under 1.10.x stays valid. One more section,
  `causesSection` (`{id: "causes", look, heading, sentence, show}`, all always written): the charitable causes the work can
  help, each a link to its place on the website's causes page. The one builder writes it from the settings' `causes`
  (`contributor-page-settings.v1` 1.8.0), resolved, wherever the settings switch it on; `sections` takes seven.
- NOT VOUCHED: a published page still shows at least one of the four. Never on the card, never in `autoUpdated`.
- NO CHARITY IS NAMED on a person's page, no amount, and nothing that says who chose where money goes. The words are the
  renderer's and the slugs the document's; a renderer that does not know a value leaves the whole section out and says so,
  and never puts other words in its place. So a renderer before 1.11.0, which knows no such section, leaves it out too.
- A page built from a version stored before the settings' 1.8.0 has no such section, so every published page keeps its bytes,
  and so do the eleven earlier examples and the preview vectors PV-1 to PV-10. New: four examples, one per look and one with
  a single cause, and PV-11 and PV-12, which pin the section at its default and as an owner changed it.
- `x-psn.producer`: what the preview of an account with nothing credited may hold, now the causes section alone.
- `check:contributor-page`: the same gate as the settings' entry says; 15 refusals and 14 admissions here.

### 1.10.2 — unreleased (2026-12-23; PS-5030) — wording only

- Wording only, a patch under policy 3: `x-psn.phase` no longer says that nothing is published under this contract and
  that the api and the editor do not exist yet. Both exist. What it says of production's switch stays. No member, value or
  constraint moves.

### 1.10.1 — unreleased (2026-11-14; ops decisions D203 item 4 and D206 items 2 and 3) — wording only

- Wording only, a patch bump: no member, no constraint and no vector's hash moves.
- `certificatesSection`, WHAT IS LISTED: On my page is its holder's own choice either way, a press for that certificate or,
  from the settings' 1.7.0, the setting `certificates.addNew` of a page they published; the document never says which.
- `autoUpdated`: "Nothing else changes until the person publishes again" left out a certificate put On my page after the
  publish, by a press or by the setting, which a page that lists all eligible certificates lists at its next build. It says
  so now.
- `linksSection`: an item's `show` and the website's say that from the settings' 1.7.0 (ops decision D206 item 3) the one
  builder writes ONE display on every link of a page, with the name added on a platform whose brand refuses its logo, and the
  website's two parts from it. The document's shape does not change: each item keeps its `show`.
- Examples: the `header` page example draws its third link and its website as its first link is drawn (the logo alone; the
  website with its globe), and the `own-ground` one draws its second link as its first (the logo and the name). Both are the
  builder's documents from the same settings, which keep their bytes: "existing pages keep the look of their first link".
  Neither is a preview vector, so no hash moves.

### 1.10.0 — unreleased (2026-11-08; ops decision D202 items 1 and 2) — pre-release

- **Pre-release** change under policy 5, a minor bump: what the one builder lists in `certificatesSection` narrows, and no
  constraint moves, so every document written under 1.9.x stays valid and a renderer draws it as before. The operator's word of
  2026-11-08, "certificates proposals: go", on the orchestrator's three-rule proposal; item 3 (On my page in the request) is the
  platform's and asks nothing of this schema.
- VALID ONLY (item 1): the one builder lists a certificate only while its record's status is `valid`. A `revoked`, `superseded` or
  `expired` certificate is never listed, whatever its period. This amends ops decision D137 item 4 (a revoked certificate listed
  with its "Revoked" chip and without its projects) and the orchestrator's order of 2026-10-27 on PS-2455 (a superseded one as
  "Updated, see new"). Its own verify page keeps its true status for anyone who holds its id or link, so nothing is hidden from a
  verifier; a participation certificate's dates are the period it attests, never an expiry, and nothing writes `expired` for one,
  so a page keeps its whole range over time.
- NO NESTED CARDS (item 2): of the certificates the page would list (valid, On my page, in the page's display and, by hand,
  chosen), the builder lists only the ones whose period no other of them contains, compared by the months each item names
  (`months`). So where a month's certificate lies inside its year's, and both inside all the time credited, the page lists the
  all-time certificate alone; two periods that overlap without one containing the other are both listed, as a year's certificate
  is beside an all-time one that starts after that year's January and ends after its December. One certificate per person and
  period is in service (FS08-121), so two equal periods do not occur; were two read, the one with the greater `cid`, the newer,
  would be listed. An item that names no months is compared with none. The order and the limit of 50 apply after the rule. A
  certificate left off stays valid, checkable and on its holder's own certificates screen; the summary's `certificates` counts
  only what the section lists.
- KEPT FOR WHAT WAS BUILT BEFORE: `status` keeps its four values and the item keeps 1.7.0's `successorNamed`, so a document built
  before 1.10.0 still validates. From 1.10.0 the builder writes only `valid` and no `successorNamed`. `certificatesSection` gains
  WHAT IS LISTED; its first paragraph, THE SUCCESSOR, `status`, `successorNamed`, the summary's `certificates` and `autoUpdated`'s
  `certificate-status` say what 1.10.0 lists (a certificate that leaves `valid` leaves the section, and one it contained is listed
  again where no other listed certificate contains it). The renderer's chips for the other three statuses stay, for those bytes.
- Examples: the page examples that listed a certificate `expired` (the named, `anonymous`, `header`, `own-ground`, `cards`,
  `listings` and `sponsors-header` ones) list it `valid`, their documents the builder's from the same facts with a valid
  certificate; PV-1, PV-2, PV-6, PV-9 and PV-10 are recomputed with them (the preview golden's 1.8.0), and every other example and
  vector keeps its bytes. No example or vector listed a revoked, superseded or nested certificate. The build golden (its 1.7.0)
  gains the `certificates` vectors CL-1 to CL-15: the operator's dev case (February, February–March, February–April revoked,
  February–May superseded, February–May valid, February–June: February–June alone), each other status, a month inside all the time
  credited, a year beside an all-time certificate that does not contain it, an overlap without containment, two equal periods,
  three periods nested, a container off the page and one in the other display, both choices by hand, a period by its years alone
  and one whose dates contradict its years, a page without the login, and nothing to list. The theme table
  (`contributor-page-contrast.v1.golden.json`) keeps a tone for every status, and the about golden keeps its revoked and superseded
  sentences: both are a reader's, for every document this schema admits.
- `check:contributor-page` holds the page schema to the four statuses and `successorNamed`; every certificate item of every page
  example and preview vector to `valid`, no `successorNamed` and no period inside another item's; some preview vector to listing a
  certificate; and the build golden's `certificates` vectors to its own reading of the listing, every case exercised. Its refusal of
  `successorNamed` beside `expired` states that status itself now, since the named example lists its certificate `valid`. 21 breaks
  of its own, each proved able to fail. README names the build golden's new vectors.

### 1.9.0 — unreleased (2026-10-29; ops decision D189 and its dated note of 2026-10-29T10:0xZ) — pre-release

- **Pre-release** addition under policy 5, a minor bump, optional: every document written under 1.8.x stays valid, and a
  renderer before 1.9.0 ignores the new member, as it ignores every unknown member, and draws the support buttons in their own
  section as before. `sponsorsPlacement`, right after `linksPlacement`: the settings' `sponsorsPlacement`
  (`contributor-page-settings.v1` 1.6.0), where the support buttons show.
- WRITTEN ONLY AS `header`, as `linksPlacement` is, and this schema admits `header` alone: `section`, the settings' default,
  is never written. So a page whose owner keeps the default, every earlier example and preview vector, and the platform's
  builder tests keep their bytes and their hashes on either side of the builder's change; `page.preview_changed` never fires
  for a page only because the platform learns the member. Written whatever sections the page shows, as `linksPlacement` is;
  inside the preview hash like every member, so a placement changed after the preview answers `page.preview_changed`.
- WITH `header`, the sponsors section, which keeps its shape and its place in `sections`, is drawn together with the name: in
  the header after the bio, after the links when those stand there too, with no heading (its list of buttons still named
  "Support {name} directly" for assistive technology), the buttons and then the fixed line, centred as the rest of the header
  is in the `profile` layout; its place in the order is ignored. Absent, it is drawn where `sections` puts it, headed "Support
  {name} directly", as before. In either place it is never printed and never drawn on the card (`sponsorsPlacement`'s and
  `sponsorsSection`'s descriptions). The operator's addition came after the approved preview and has no picture of its own,
  so its look copies the links' approved one: no heading, after the links, centred with the header (the orchestrator's
  defaults).
- Examples: `sponsors-header`, the document the one builder makes of that settings example (`sponsorsPlacement` right after
  `linksPlacement`, the sponsors section second in `sections`, after the summary), and PV-10, its preview vector, so the hash
  pins the member. PV-1 to PV-9 and every other example keep their bytes. The build golden (its 1.6.0) gains the vectors SP-1
  to SP-4: `header` written, `section` stated and no member left out, and `header` written with the sponsors section off, as
  `linksPlacement` is. The preview golden is its 1.7.0. `check:contributor-page` holds the document's member to `header` alone,
  written right after `linksPlacement` (or where that would stand) and right before `listings` or `cards` in every page example
  and preview vector, some vector to drawing the links and the support buttons both with the name, and 5 refusals and 2
  admissions of its own, each proved able to fail.

### 1.8.0 — unreleased (2026-10-28; ops decision D186 items 1 and 2) — pre-release

- **Pre-release** addition under policy 5, a minor bump, optional: every document written under 1.7.x stays valid. `listings`,
  `{certificates?: {view?, visitorToggle?}, repositories?: {view?, visitorToggle?}}`, right before `cards`: the settings'
  `listings` (`contributor-page-settings.v1` 1.5.0), the view each kind of list opens in (`matrix` or `list`) and whether
  visitors get the matrix and list toggle. `certificates` governs the certificates section; `repositories` governs the credited
  projects and the licence adopter's repositories alike.
- WRITTEN ONLY WHERE IT DIFFERS, unlike `cards` and as 1.1.0's `linksPlacement`: the one builder writes `listings` only when one of
  its four values differs from its default, and then only those listings and members, leaving out a value the settings state at
  its default. So a page whose owner keeps the defaults, every earlier example and preview vector, and the platform's builder
  tests keep their bytes and their hashes on either side of the builder's change; `page.preview_changed` never fires for a page
  only because the platform learns the member.
- ABSENT MEANS THE DEFAULTS AND NO TOGGLE (D186, the orchestrator's default): the certificates as a matrix, the repositories as a
  list, and no toggle on either. A document built before 1.8.0 is drawn so: its three toggles go, and on a screen of 720 px and
  wider its projects and licence repositories open as the list (a phone already drew every list as the list, ops decision D168
  item 2). No fact, link or word moves.
- HOW A LISTING IS DRAWN (`listings`' description, and a sentence in `cards`' and in each of the three sections'): `view` is the
  view the list opens in; with `visitorToggle` false or absent the page draws that view alone, with no toggle and no input; with
  it true the heading carries the page's quiet toggle, which starts on `view`, works without script, is reachable and visibly
  focused by keyboard, and stores nothing. Below the page's phone width every list is the list with no toggle, whatever
  `listings` says; the printed form draws no toggle and every list in one column.
- Examples: `listings` (the cards page with the certificates as a list and the repositories as a matrix that visitors may
  switch), and PV-9, its preview vector, so the hash pins the member. PV-1 to PV-8 and every other example keep their bytes. The
  build golden (its 1.5.0) gains the vectors BL-1 to BL-7: no choice, each value other than its default, all four, and defaults
  stated beside a choice and alone, which the builder leaves out. The preview golden is its 1.6.0.

### 1.7.0 — unreleased (2026-10-27; a superseded certificate that names no successor, the orchestrator's decision of 2026-10-27 on the CW-47 B follow-up, its second item; platform `c38d22f7`) — pre-release

- **Pre-release** addition under policy 5, a minor bump, optional: every document written under 1.6.x stays valid, and a
  renderer before 1.7.0 ignores the new member, as it ignores every unknown member, and draws a superseded item as before. A
  certificate item (`certificatesSection.items[]`) whose `status` is `superseded`, and no other, may carry `successorNamed`, a
  boolean, right after `status`: whether its public record (`certs/{cid}.json`, `certificate-record.v1`) names the certificate
  that replaced it in `supersededBy`. The schema refuses it beside any other status.
- WHY. Since platform `c38d22f7` (CW-47 B) a superseded record leaves `supersededBy` out when the certificate that replaced it,
  or a later one in its line, was withdrawn by its holder or has no public record of its own; its verify page then names no
  successor and links nothing (website `3bdffa7`), and its badge says `replaced` (`badge.v1` 1.4.0). The page's chip still read
  "Updated, see new" in that case, because the item carried nothing about a successor: a chip saying more than its verify page.
- THE WORDS (`certificatesSection`, THE SUCCESSOR): `successorNamed` false draws the chip "Replaced", in the neutral tone of
  "Updated, see new", with no link. True, or an item without the member (built before 1.7.0), draws "Updated, see new" as
  before, "see new" opening the item's own verify page. With a successor named, no rendered byte moves.
- The one builder writes it on every superseded item from 1.7.0, true or false, by the same reading of the certificate's line
  of successors that decides the record's `supersededBy`, so the page and the record cannot disagree. It moves with the status
  (`certificate-status` in `autoUpdated`, whose description now says so). It is a boolean, never an id: the page still names
  no successor, as before.
- No example and no preview vector moves: none lists a superseded certificate, and every one of them is a document the
  platform's builder tests pin today, so the platform's tests stay green on either side of its builder change. The preview
  hash covers the member as it covers every member (its reduction names it nowhere). `check:contributor-page` adds 8
  refusals (the member beside `valid`, `expired` and `revoked`, as a string, as null, the successor's id in its place, and the
  member on a project's row and in the summary) and 3 admissions (a superseded item without it, with it true and with it
  false), each proved able to fail.

### 1.6.0 — unreleased (2026-10-26; a certificate's period by its months, the orchestrator's answer of 2026-10-21T20:26Z) — pre-release

- **Pre-release** addition under policy 5, a minor bump, optional: every document written under 1.5.x stays valid, and a
  renderer before 1.6.0 ignores the new member, as it ignores every unknown member, and names the period by its years. A
  certificate item (`certificatesSection.items[]`), and only a certificate item, may carry `months`, `{from, to}`, right
  after `years`: both required, each `YYYY-MM`, `from` the month of the record's `period.validFrom` and `to` the month of its
  `period.validUntil` (`certificate-record.v1`). By their years alone a month's certificate and the year's read alike
  ("2026"); the months tell them apart.
- The one builder writes it on every certificate item from now on, and a reader of an item without it, built before, names
  the period by its years, as before. `from` is no later than `to`, and each lies in the year `years` names on its side:
  check:contributor-page holds both, which a schema cannot. `years`, `$defs.years` and every other fact stay years only
  (design §8.1: never a month of the monthly credit records). Every public record already states its period, status-only
  records included, so the page names nothing its verify page does not.
- THE WORDS (`certificatesSection`, THE PERIOD): a whole calendar year reads "2026"; one month "February 2026"; months within
  one year "February–March 2026"; months across years "November 2026–January 2027". A period is always whole locked months, a
  whole year or all-time, so no form names a day. The card's period and its status chip ("Verified: attests participation in
  {period}") use them, and the verify page's verdict on a contributor's certificate uses the same words, from the record's own
  `period`. WHAT IT NEVER CARRIES names this one member called `months`, and `status` says "{period}" where it said "{year}".
- The page examples that list a certificate carry `months` (their documents are the builder's), one period per certificate:
  the year's (`2026-01` to `2026-12`, "2026") in the named, `header`, `about-own` and `cards` examples, a month's in
  `anonymous` and `own-ground` (`2026-09`) and in `cards` (`2027-01`), and part of a year in `about` (`2026-02` to `2026-03`).
  So do PV-1, PV-2 and PV-4 to PV-6, recomputed; PV-3, PV-7 and PV-8 list no certificate and keep their bytes. The preview
  golden (its 1.5.0). `check:contributor-page` holds on every page example and vector that each certificate item carries
  `months`, in order and in its years, and that some vector carries a period that is not one whole calendar year; its `never`
  rule admits this one member by its place and still refuses `months` anywhere else, or a refused name inside it; and it adds
  9 refusals (a day, a thirteenth month, a month before 2026, a number, `from` alone, a member of their own, the period as
  words, `months` on a project's row and in the summary) and 2 admissions (an item without `months`, a period across two
  years), each proved able to fail.

### 1.5.0 — unreleased (2026-10-21; ops decision D165 item 3, the organisation's picture) — pre-release

- **Pre-release** addition under policy 5, a minor bump, optional: every document written under 1.4.x stays valid, and a
  renderer before 1.5.0 ignores the new member, as it ignores every unknown member, and draws the tile. A repository group
  (`repositoriesSection.groups[]`) and a licence adopter item (`adopterSection.items[]`) may carry `picture`,
  `$defs.organisationPicture`, `{h16}`: the organisation's own GitHub picture as our copy `p/{pid}/o-{h16}-96.png`, a 96-pixel
  PNG whose `h16` is its own bytes', drawn on that owner's cards in place of the monogram tile (D165 item 3: "the project's
  owner or organisation picture"; the orchestrator's CW-41 and its answer of 2026-10-18T09:25Z).
- WHOSE (`$defs.organisationPicture` states the rule): only an organisation's, by GitHub's own answer for every repository the
  document shows under that login, in the projects' and the licence adopter's sections together (the owner's `__typename`,
  stored per repository with the owner's node id, never guessed from a login or an id), all one organisation under that very
  login; never the page owner's own login, and only while `cards.icon` is `owner`. A repository owned by any other user keeps
  the tile: that is another person, who chose nothing here. One login carries one `h16` on the whole page, and an answer that
  is missing, a `User`, or stale (a login that moved) leaves the tile.
- HOW IT GETS THERE: the render job fetches the picture from GitHub's picture host alone (`org.avatar.requested`, the
  sibling of the owner's `page.avatar.requested`), keeps its first frame cropped to the centre square and re-encodes it with
  no metadata; index-build copies it beside the document, and the edge serves it only while the live document names it.
  Nothing is fetched from GitHub when a page is viewed: a public page's `img-src` stays `'self'`.
- `autoUpdated` gains `organisation-pictures`, written from the settings alone (the cards' icon `owner`, and the projects
  section, or the adopter section with the login shown, switched on), so a copy that appears, or a new one after the
  organisation changes its picture, needs no new preview, and the preview hash never moves with what GitHub answers. The
  schema holds that it is written only with `cards.icon` `owner`. THE PREVIEW HASH gains step (4): every group's and adopter
  item's `picture` is removed, since the private preview names none (the api copies nothing).
- FILES names `o-{h16}-96.png`; `cards`, `repositoriesSection` and `adopterSection` say how the icon is chosen, and `cards`
  no longer says that no other account's picture is drawn: no other person's is; `$defs.h16` names the new drawing.
- The named and `about-own` examples gain `organisation-pictures` (their documents are the builder's), and so do PV-1, PV-3
  and PV-5, recomputed; the other examples and vectors keep their bytes. A further example, `organisation-pictures` (an
  organisation's copy on its group and its adopter item, a person's group and the page owner's own beside it), and PV-8, its
  preview vector, whose preimage drops both pictures. The preview golden (its 1.4.0) and the build golden (its 1.4.0), which
  gains the vectors BO-1 to BO-9: a copy named and one not drawn yet, the icon off, an answer missing, two owners, a login that
  moved, the person's own login, both sections at once, a folded case, and a person's repository. `check:contributor-page`
  holds on every page example and vector that a picture stands only with `organisation-pictures`, never on the document's own
  login, and with one `h16` per login; answers the BO vectors by its own reading of the judgment, and refuses a person's node id
  in any expected entry; and adds 6 refusals (a picture as an address, as a bare string, with an upper-case `h16`, with no `h16`,
  naming its owner's node id, and `organisation-pictures` under the GitHub mark) and 3 admissions (`organisation-pictures` with
  no copy named yet, a copy on an adopter item alone, no `cards` member), each proved able to fail.

### 1.4.1 — unreleased (2026-10-20; ops decision D178 item 4) — wording only

- Wording only, a patch under policy 3: no member, value or constraint moves, and the builder's vectors do not change.
  `linksSection` said every link carries `rel="nofollow ugc noopener noreferrer"`, "plus `me` for Mastodon and the
  website", and no `target`. Since D178 item 4 that holds for the platform links, which go to the platforms' own domains
  and open directly. The website, the one link that may name any domain, opens the edge's heads-up page at the address the
  page is served at followed by `/leave`, in a new tab (`target="_blank"`, `rel="nofollow noopener noreferrer"`); that page
  shows the domain and the whole address before the reader goes on, and the page names the website itself in a
  `<link rel="me">` in its head (`openapi/edge-public.v1.yaml` 1.12.0).

### 1.4.0 — unreleased (2026-10-18; ops decision D168 item 3) — pre-release

- **Pre-release** addition under policy 5, a minor bump, optional: every document written under 1.3.x stays valid. Each
  licence adopter item may carry `since` and `until`, both `$defs.year`, written after `evidence`, and `until` only beside
  `since` (`dependentRequired`).
- `since` is the UTC year of the item's own evidence on GitHub: its pull request's merge (`merged-pr`) or its commit's
  committed date (`direct-commit`). The order asked for it "required from 1.4.0", but a document carries `schemaVersion` 1
  and no minor, so a required member would refuse every document written before it, the website's pinned 1.0.4 to 1.3.0
  fixtures among them. It is optional instead, and the description says a 1.4.0 builder writes it wherever the evidence
  date is stored; an item without it shows no year, never a guessed one.
- LEFT means a quit (FS-02 T5): the LICENSE changed away from the Purpose Source License, its text removed or replaced as
  the licence watcher finds it (FS02-042's `quit` and `quit-file-deleted`). A repository that quit, which dropped out of
  the section before 1.4.0, stays listed with `until`, the UTC year of the registry's recorded quit event, and only with
  both years in order. A delisting (T7, for cause), a suspension (gone, blocked, archived or private), a quit with no
  recorded date (a registry-v0 import), a quit recorded before the evidence and a leave whose evidence date is not stored
  drop the item as before: an `until` there would say the repository left the licence when it did not, and a page never
  shows a repository that left as though it were still under the licence. A restore (T8) carries `since` alone, and a
  repository of the Association's own is never listed (ops decision D167). The renderer draws "Since 2026",
  "2026–2027" (one year where both are the same) or nothing; `cards`' description names the years among a licence
  repository card's facts.
- A further example, `adopter-years` (a dated merge, a repository that quit, an undated fact and a dated direct commit, the
  section alone on its page), and PV-7, its preview vector; the preview golden (its 1.3.0) keeps PV-1 to PV-6's bytes, since
  their facts carry no date. The build golden (its 1.3.0) gains the vectors BY-1 to BY-9: dated, undated, left over two
  years and within one, not left, a leave with no evidence date, a quit before the evidence, a restore, and the person's
  hide, an evidence no link rebuilds and the first fact per repository. `check:contributor-page` holds the order of the two
  years on every page example and vector, answers the BY vectors by its own reading of the rule, and adds 6 refusals
  (`until` without `since`, a year before 2026, a month, an instant, a fraction, a marker of a leave) and 3 admissions, each
  proved able to fail.

### 1.3.0 — unreleased (2026-10-17; ops decision D165) — pre-release

- **Pre-release** addition under policy 5, a minor bump, optional: every document written under 1.2.x stays valid. `cards`,
  `{icon, ownNames, otherNames}`, right before `sections`: the settings' `cards` resolved. Unlike 1.1.0's members, the builder
  writes it on EVERY document, with all three members, each the settings' choice or its default, so a published page keeps
  the choices it was previewed with even if a default later moves; the renderer reads an absent `cards` (a document built
  before 1.3.0), or an absent member, as its default. Inside the preview hash; not a section, never on the card, never in
  `autoUpdated`.
- HOW THE THREE LISTS ARE DRAWN (D165 items 1, 2 and 4), in `cards`' description and a sentence in each section's: the
  credited projects, the licence adopter's repositories and the certificates are never collapsed; each is a matrix of cards
  by default, with a quiet grid and list toggle per section that works without script and stores nothing. Project and
  repository cards carry the icon and the name `cards` chooses, an own repository being one whose owner is the document's
  `login` (compared without regard to case); a certificate card is a small certificate sheet ("Contributor certificate", the
  period large, the status line, the projects a `full` item names by their full names, "Check this certificate" and the id).
  No fact, link, word rule or safety check moves.
- THE BYTES OF THE EARLIER EXAMPLES AND PREVIEW VECTORS MOVE (pre-release, policy 5): the six page examples and PV-1 to PV-5
  are the builder's documents, and the builder now writes the member on every one, so each carries the defaults right before
  `sections`, and the preview golden (its 1.2.0) recomputes their preimages, texts and hashes. A further example, `cards`, and
  PV-6 carry the GitHub mark and every repository named alone; the build golden (its 1.2.0) gains the vectors BC-1 to BC-6
  (no choice, one, two and all three chosen, and the defaults stated). `check:contributor-page` holds every page example and
  vector to the member and its place, both schemas' defaults to D165's, the settings examples to the stored form, the two
  lists of each choice to agree, and 10 refusals (a fourth icon, a name form of its own, an unknown member, another shape, the
  viewer's toggle stored in the document) and 6 admissions, each proved able to fail.

### 1.2.0 — unreleased (2026-10-16; ops decision D163 and its dated notes) — pre-release

- **Pre-release** addition under policy 5, a minor bump, optional: every document written under 1.1.x stays valid. `about`,
  `{variant, version, text?}`, written right after `identity` only while the person's tick is on; absent, the page has no
  about block (the tick is off, or the version was saved before 1.2.0). `variant` is as built: the settings' `own` with no
  words, or with words the text rules refuse at this build, is built as `short`. `text`, the person's own words exactly as
  stored (at most 600 code points and five line breaks), is present with `own` and only then.
- The block is drawn first, right under the header, before `sections`. It is not a section: never vouched, never on the card,
  never in `autoUpdated`; its words are `contributor-page-about.v1`'s at `version`, pinned with the published version, and it
  is inside the preview hash like every member. The renderer composes the proof sentence and the invite at every render from
  the document's own sections and withholds the invite where certificates are not issued on the document's plane (D160
  item 8; production, and the public sample, which is drawn on production too), as `contributor-page-about.v1` describes; a
  renderer without the version leaves the block out. WHAT A READER CHECKS
  says the block is Purpose Source's explanation, or the owner's own words followed by ours, not a fact Purpose Source checks.
- Two further examples, the documents the builder makes of the settings' `about` and `about-own` examples; the preview
  golden's PV-4 (Medium) and PV-5 (own words with a line break); and the build golden's `about` vectors BA-1 to BA-5: the tick
  off writes nothing, own with no words and own with refused words write Short, accepted words are written as stored, and
  own words kept under Medium never reach the document. The three earlier examples and PV-1 to PV-3 keep their bytes.

### 1.1.0 — unreleased (2026-10-15; ops decision D149 and its dated note) — pre-release

- **Pre-release** additions under policy 5, a minor bump (design CPAGE-REFINEMENTS-2026-10-15 §1-§3, §5.6, §9), all
  optional: every document written under 1.0.x stays valid, and the renderer reads an absent member as its default.
- `loginShow` (written only with `login`, and only when it is not all three; `dependentRequired` holds the first),
  `linksPlacement` (written only when it is `header`: the links section, which keeps its shape and its place in
  `sections`, is then drawn in the header under the GitHub line with no heading), and `show` on each link item and on
  the website, as the settings' members of the same names.
- `theme.ground` = `{raw, light, dark?}`, each row `{mode, ground, surface, ink, muted, rule, focus}`
  (`$defs.groundRow`): `raw` is the settings' value as stored, `light` the page's own row whatever its mode, and `dark`
  is present only for a `purpose` palette pair, whose day row is then light and whose `raw` is a palette id. With a
  ground, `theme.accent` is required, so the renderer never has to choose one, and its `dark` follows the rows: the
  rule "if `purpose` then `dark`" becomes "if `purpose` and (no ground, or a ground with `dark`) then `dark`". A night
  row on another preset, a `purpose` swatch without its night row and a night row under an own colour are refused.
  The accent's description says how the builder adjusts it against a ground: from the person's own accent, or from
  the preset's own accent for each row where they chose none.
- Descriptions follow D149: the login line reads "GitHub @login" with the "✓ Verified" chip, always on a line of its
  own; each link is drawn with its platform's real logo in plain black or white, never the accent, with the parts its
  `show` names; icon-only links stand side by side as plain logos; the sentence under the links ("added by the page
  owner, only the GitHub account is verified") is gone, because the chip on GitHub alone and the fixed footer carry
  its meaning; sponsorship buttons carry their platform's real logo, or their words alone where no logo is confirmed;
  the cover is drawn only by the `profile` layout; and the accent's `raw` no longer tints a ring round the picture.
  `theme`'s description says what a failed ground row falls back to: the preset's light row alone, or `purpose`'s
  two rows where the ground was a palette pair.

### 1.0.4 — unreleased (2026-10-13; ops decision D138)

- Wording only, a patch under policy 3: no member, value or constraint moves. `address`'s description said
  "`/p/{pid}` always serves the page". Since D138 the edge serves the page there while `address` is
  `anonymous`, and while it is `login` or `mixed` a page view of `/p/{pid}` answers a temporary redirect
  (`302`, never `301` or `308`) to that address, the page's canonical one, and its card view is never
  redirected. Where the edge cannot serve that address with this page (its login alias not yet published,
  or naming another page), `/p/{pid}` keeps serving the page itself. The `/u/` addresses keep their rule:
  served only while this names them, otherwise `404`, never a redirect.

### 1.0.3 — unreleased (2026-10-13; ops decision D137 item 4) — wording only

- Wording only, a patch under policy 3: no member, value or constraint moves, and the builder's
  vectors (`examples/contributor-page-preview.v1.golden.json`,
  `examples/contributor-page-build.v1.golden.json`) do not change. The operator's rule (D137 item
  4) is that "Credited" is said only where a credited contribution stands behind it. The
  descriptions now say how the one builder applies it:
- `summarySection`: a repository's years are credited years only. The monthly records' years win
  wherever they answer for a repository; a valid or clock-expired participation certificate of one
  calendar year adds that year to each of its projects; one that spans years (all-time, which runs
  to the newest locked month, credited or not) adds its span only to a project nothing else
  answers for, so it never widens a repository's credited years (an all-time certificate over
  2026–2028 had made a repository credited in 2026 alone read "Credited 2026–2028"). Certificates
  stay the durable record design §8.1 makes them: "a year stays only while the monthly records
  hold it, or for good when a certificate covers it" still holds. `since` is the earliest year of
  the repositories the page shows, never a listed certificate's own first year (a revoked one's
  may never have been credited), and is absent when the page shows none. `certificates` leaves
  out a revoked certificate whose credit never stood.
- `certificatesSection`: on a page that shows the login every item is `full` and lists its
  projects, except a certificate revoked as `issuance-error` or `fraud-misrepresentation`, or
  revoked with no class or one the builder does not know, which is listed with its years and its
  "Revoked" chip and no `repos`, and is counted in no total. The verify page draws the same
  record without its projects (website `creditWithdrawn`), so the page never names a project the
  face it links to withholds. A revocation the holder asked for, a project's delisting, a waiver's
  end or a key's replacement leave the credit standing, and those items list their projects as
  before. `repos`' description says so, and `repositoriesSection` says its years are credited
  years only.

### 1.0.2 — unreleased (2026-10-13; ops decision D116 and its dated note of ~11:50Z; slice P26)

- Wording only, a patch under policy 3: no member, value or constraint moves. `x-psn.producer` gains
  one sentence: until the person can publish, the private preview's document may hold no vouched
  section, or no section at all (`sections: []`, which the one builder writes for the default
  settings of an account with nothing credited and no certificate). Anyone signed in may build and
  preview a page (item 1 of the dated note); the vouched rule is publishing's (design §2.2), so the
  api answers such a preview with `preview.vouched` false and refuses to publish it, and `sections`
  (`minItems` 1 and a vouched section) still binds every published document. The website's
  renderer draws such a preview under its band and refuses it on every public answer (the review of
  slice P26: the preview answered `500` for every new account).

### 1.0.1 — unreleased (2026-10-09; ops decision D116, slice P25)

- Wording only, a patch under policy 3: no member, value or constraint moves. `theme`'s description
  said the renderer checks each adjusted colour "against its ground" and falls back "to the preset's
  own accent". It checks the row's ground and surface in the theme table
  (`examples/contributor-page-contrast.v1.golden.json` 1.1.0) and falls back on that ground alone to
  the row's own accent, the print row's for print: a dark preset's own accent is about 2:1 on the
  white print ground, so the old words, read literally, would print an unreadable link.

### 1.0.0 — unreleased (2026-10-06; ops decision D116 and its dated notes of ~09:40Z and ~11:50Z)

- Initial publication, **pre-release**: nothing is published under it yet. The public document of
  one published contributor page, which `jobs.index-build` writes unlisted at `p/{pid}.json` and
  the website edge renders as HTML at `/p/{pid}`, `/u/{login}` or `/u/{login}/{pid}` (design
  §4). It replaces the plan's `contributor-page.v1` draft of 2026-10-05, which was never pushed:
  the name is kept, as the design's correction 21 rules, and the shape is the design's.
- NO `subId` (the plan's correction 11; design correction 5), no points, shares, bands, ranks,
  percentiles, months or amounts (§8.7), no draft, no claim status (`listing` is `registered` or
  `no-longer-registered`), facts as years only. The GitHub picture's source address names the
  person's numeric id, so it never enters the document: a picture is `{kind, h16?, letters?}`,
  our own re-encoded files named by `h16`. `check:contributor-page` scans the three page schemas
  for banned member names and every page example and vector for currency figures, person node
  ids and GitHub's picture host, and proves each scan can fail.
- SECTIONS AS OBJECTS, IN THE PERSON'S ORDER. `sections` carries only the sections that are on
  and have something to show, each with its content: the summary counts (each at least one,
  computed over what the page shows), the certificates (`full` with the projects on a page that
  shows the login, `status-only` on one that does not — enforced by the schema), the repositories
  grouped by owner with their years, the adopter items with their GitHub evidence (merged pull
  request or direct commit), the links with the website, and the sponsorship buttons. Every link
  and sponsorship item carries the `url` rebuilt from `link-platforms.v1` (strict output); a
  published page shows at least one vouched section (summary, certificates, repositories or
  adopter), each section at most once.
- THE PREVIEW HASH, DEFINED EXACTLY (§3.6): SHA-256 over the UTF-8 bytes of the RFC 8785 text of
  the document less `generatedAt`, `versionId` and `card.h16`, with a GitHub picture reduced to
  `{"kind":"github"}`. The design said "without `generatedAt` and `versionId`, and with the
  picture reduced to `{kind}`"; two refinements follow from facts the design did not yet have.
  `card.h16` is dropped because the card is drawn from the published document, so no preview can
  know it. An uploaded picture or cover keeps its `h16`, because uploads came into launch after
  the design (the ~11:50Z note), and the person must publish the very file they previewed; only
  the GitHub picture, which the person may change on GitHub at any time and which is listed in
  `autoUpdated`, is reduced. `examples/contributor-page-preview.v1.golden.json` holds three
  worked vectors. Every string of the preimage is well-formed Unicode (I-JSON, as RFC 8785
  assumes): a lone surrogate is refused at save and would fail the builder rather than be
  serialised, because each serialiser writes it differently; the gate refuses one in a vector.
- NO LOGIN THE PERSON DID NOT CHOOSE TO SHOW. Without `login`, the repositories section has no
  group under the person's own account, and the summary's counts leave such repositories out:
  the group's name would be the login. The document cannot show this rule, because the login it
  compares with is what the document leaves out, so `examples/contributor-page-build.v1.golden.json`
  holds five vectors of the builder's rule (left out in `all` mode, refused when selected, listed
  when the login is shown, compared without regard to case, a section with nothing left), which
  `check:contributor-page` runs through its own reading of the rule.
- NO DATE FINER THAN A DAY. `versionId` is 130 random bits, never a ULID, which would date each
  publish to the millisecond on the public `/v1/p/{pid}/version`. `generatedAt` is truncated to
  its UTC day (the schema requires `T00:00:00Z`): it is derived from the rows the build read, the
  version row among them, and anyone holding the pid can read the document at storage; the print
  footer shows the day anyway, so the day is accepted and nothing finer is published.
- Repository node ids (repositories, adopter items, a full certificate's projects) take only a
  repository's id, `R_…` or the legacy "010:Repository…" form: this is the one document that must
  never carry the person's own id, and the house pattern also admits a user's. The gate's scan for
  a person's node id now catches the legacy "04:User…" form as well as `U_…`.
- A link's `handle` carries the settings' coarse character class per platform, so a bidi control
  or a slash cannot reach the link text, and the renderer draws a link or sponsorship button only
  when it rebuilds exactly the item's `url` from `{platform, form, handle, instance}`, so the text
  and the address can never name two accounts.
- The card's elements are carried already reduced to what the page shows (the schema refuses a
  card showing the login, the summary, the adopter line or the platform marks of a page that does
  not), with `h16` naming its five files once drawn. `autoUpdated` lists what may change after
  publishing without a new preview. `factsAsOf` is the network's last locked month read, or null.
- `x-psn.authoritative` is false: the certificate records and the registry govern the facts the
  page shows, and the fixed footer says Purpose Source checks those facts, not the owner's words
  or links.

## contributor-page-alias.v1.json

### 1.0.0 — unreleased (2026-10-06; ops decision D116 item 2 and its dated note of ~09:40Z)

- Initial publication, **pre-release**: nothing is published under it yet. `{schemaVersion, pid}`
  at `u/k/{addressMac}.json`, written only while a page is public under the `login` address, so
  the edge can serve `/u/{login}` (design §4.1, §7.1-§7.4). No public file is keyed by a login
  (the plan's correction 3): the MAC is HMAC-SHA256 under `PSN_PAGE_ALIAS_KEY` over
  `u-login:{lower-case login}`, the first 26 characters of its lower-case unpadded base32, and the
  container cannot be listed.
- The description states the edge's use (200 only for a `login`-shape page whose login matches;
  every other outcome the same 404 as a page that never existed, the plan's correction 4), the
  retirement of a renamed login's address for good, kept only as a MAC, and who may have one
  (`link-platforms.v1` `reservedLogins` and the look-alike fold of `text.skeletonTerm`).
- Like the badge body, it carries no `generatedAt`: its bytes change only when the page's
  permanent id does, and an instant would date the person's choice of the login address.
- THE KEY'S FORM AND WORKED VECTORS. `PSN_PAGE_ALIAS_KEY` is 32 random bytes held as 64
  lower-case hex characters, and the HMAC key is always the decoded bytes, so the api (C#) and the
  edge (JavaScript) cannot key it differently. `examples/contributor-page-alias.v1.golden.json`
  holds four vectors under a published test key (never the real one) — the login of the named
  page example, the same login in mixed case, the shortest and the longest login — each with the
  message, the digest before base32 and the MAC, because if the two implementations disagree by
  one character every login address answers 404. `check:contributor-page` recomputes them.

### 1.0.1 — unreleased (2026-10-13; ops decision D138)

- Wording only, a patch under policy 3: no member, value or constraint moves. The description says the
  edge also reads the alias for a page view of the permanent link `/p/{pid}` of a `login`-shape page, and
  answers `302` to `/u/{login}` only while the alias names that pid (otherwise the page itself, at
  `/p/{pid}`). RENAMES AND RETIREMENT gains the order of writes for index-build (P14g): a login's alias is
  written before the document that names the login at the `login` address, and deleted only after no
  document names it there (a rename: new alias, document, old alias deleted; a hide, a switch away from
  `login` or an erasure: document first, then alias), so the edge never meets a published `login`-shape
  document without its alias and the redirect never pauses during a rename. `openapi/edge-public.v1.yaml`
  1.11.0 and `contributor-page.v1` 1.0.4 say the same of the redirect.

### 1.0.2 — unreleased (2026-12-23; PS-5030) — wording only

- Wording only, a patch under policy 3: `x-psn.phase` no longer says that nothing is published under this contract. No
  member, value or constraint moves.

## link-platforms.v1.json

### 1.0.0 — unreleased (2026-10-06; ops decision D116 item 1 and its dated note of ~09:40Z)

- Initial publication, **pre-release**: nothing reads it yet. The pinned table every link on a
  contributor page is checked against and rebuilt from (design §5), published as DATA the way the
  category menu is: `examples/link-platforms.v1.example.json` IS the table, byte for byte, for the
  platform and the website edge to vendor and pin by SHA-256. The design named the file
  `spec/data/link-platforms.v1.json`; this repository publishes data as the example of its schema
  (`category-menu.v1`), so the example is the publication and no new directory was made.
- THIRTY PLATFORMS. GitHub, the one `verified` platform, never typed (the header link from the
  sign-in, shown only with "Show my login"); twenty-one social platforms — the design's sixteen
  and the operator's five, Discord, Matrix, Twitch, Reddit and Telegram (the ~09:40Z note); and
  the eight sponsorship platforms: GitHub Sponsors, Open Collective, Patreon, Ko-fi, Buy Me a
  Coffee, Liberapay, PayPal.me and Polar, as our own buttons. Each has its exact hosts (never
  matched by suffix), its forms (how a pasted address yields the handle, the handle's grammar,
  the address it is rebuilt as), its reserved words and its refused paths. Twelve rules the
  platforms publish nowhere are marked `provisional`, as the design asks.
- THE STEPS ARE THE CONTRACT. The schema's description states the seven steps for a link and the
  steps for the one personal website (§5.1, §5.4) precisely enough to implement twice: clean-up,
  refused schemes, URL or handle, the URL's characters, scheme, userinfo, dot segments, WHATWG
  parse, port, exact host, refused paths, the match rules, the bare handle, the reserved words
  and checks, and the rebuild. Thirty refusal codes, the `reason` of `page.link_invalid` and
  `page.website_invalid`, are in `$defs.refusalCode`. Four refinements of §5.1 were needed to make
  the steps deterministic across .NET and JavaScript: the ends are trimmed of ASCII whitespace
  only and any remaining White_Space refuses (the engines' trims differ); a URL is refused if any
  character falls outside RFC 3986's sets, as §5.4 already ruled for the website; dot segments
  and `%2e` are refused in the raw path rather than resolved by the parser; and a scheme on a
  refused list (`javascript`, `data`, …) is refused before anything else is read. A `%` in the raw
  authority is refused too, for links and the website alike (`character_not_allowed`), as an `@`
  is: a WHATWG parser decodes a percent-encoded host (`https://%78.com/` is `x.com`), and refusing
  it before any parser runs closes one more window in which .NET and JavaScript could read one
  input as two hosts. The website's input is ASCII too, so an IDN host is entered as its A-label
  and shown as Unicode only for a script on `website.displayScripts`.
- ONE RECORDED EXCEPTION, MATRIX. Design §5.1 says a handle never holds `/`, while §5.2's Matrix
  row admits `/`, `=` and `+` in a user id's local part, as the Matrix specification does. The
  table keeps §5.2's grammar and records the exception as its own ruling (the id is rebuilt only
  inside matrix.to's fragment, which no server receives as a path), and closes what made it look
  like a path: the local part may not start or end with `/`, hold `//`, or have a `.` or `..`
  segment. Golden cases L182-L188 pin both sides.
- THE MASTODON ALLOWLIST (§5.5, twenty-one instances), the refused special-use top-level labels,
  the website's redirector list and our own domain, the impersonation terms of §6.2 and the
  reserved logins of §7.4 are in the table too, so a steward adjusts each by a data change.
- Every pattern is in a portable subset (anchored, ASCII classes, lookahead, the one named group
  `h`; never `\d`, `\w`, `\s`, `\b`, `\p`, lookbehind, inline flags or backreferences), which the
  schema enforces and `check:links` compiles. `examples/link-rules.v1.golden.json` holds 240
  shared cases (190 links and 50 websites, the hostile ones tagged: IDN look-alikes in Unicode and
  in punycode, `javascript:` and `data:`, userinfo, ports, path traversal plain and encoded,
  backslashes, open redirects, bidi and zero-width characters, IP literals in every IPv4 spelling,
  percent-encoded hosts, path-shaped Matrix ids, our own name and its digit look-alikes), pinned
  to the table's SHA-256. The design sized the
  file at about 300 cases; slice P24 adds the rest, starting with ten real handles for every
  provisional platform.
- `check:links` (new) holds the table to what its shape cannot say and runs every golden case
  through `scripts/lib/link-rules.mjs`, the gate's own reading of the steps (not the platform's
  pipeline), proving each rule able to fail first.

*Dated note, 2026-11-25 (ops decision D245): the dashboard moves to `my.purposesource.org`, and
dev's to `dev-my.purposesource.org`; the old names stay ours. Two golden cases are added, W051 and
W052, which refuse both new names as `own_domain`, and W042 keeps refusing the old
`app.purposesource.org`. The table does not change (`website.ownDomains` holds the apex, which
covers every name under it), so `tableSha256` stays; the golden file's own SHA-256 moves, and the
platform's and the website's vendored copies and pins move with it.*

### 1.0.1 — unreleased (2026-12-23; PS-5030) — wording only

- Wording only, a patch under policy 3: `x-psn.phase` said that nothing reads the table yet. The api's save check,
  index-build's rebuild and the edge's check read it. No member, value or constraint moves. The table keeps its bytes.

## contributor-page-about.v1.json

### 1.0.1 — unreleased (2026-12-23; PS-5030) — wording only

- Wording only, a patch under policy 3: `x-psn.phase` said that nothing reads the texts yet. The api's save, the page
  editor and the edge's about block read them. No member, value or constraint moves. The texts, their versions and their
  digests stay as they are.

### 1.0.0 — unreleased (2026-10-16; ops decision D163 and its dated notes) — pre-release

- Initial publication, **pre-release**: our versioned words for the contributor page's about block, published as DATA the
  way the link table is: `examples/contributor-page-about.v1.example.json` IS the texts, byte for byte, for the platform
  (`packages/contracts/data/contributor-page-about.v1.json`: the api stamps `current`, the editor shows the texts) and the
  website edge (the renderer draws them) to vendor and pin by SHA-256.
- VERSION 1 is version 2 of design D163-ABOUT-TEXTS-2026-10-16, claim-checked (`wf_6acc77eb-435`): the heading "The purpose
  behind this work"; Short and Medium as one paragraph each, Long as three; the proof sentence's frame "Further down, you will
  find {list}: proof of my part in this work." with its seven noun forms (certificates, the projects that credited me, how
  many projects credited me, the repositories where I adopted Purpose Source, singular and plural); the invite's two forms,
  with and without "too", linking "earn certificates for your own work" to /for/contributors; the own words' heading "What
  Purpose Source means to me" and our one line after them; and "Learn more" to the site's root. Each text names the
  predecessor once, as ops decision D25 allows, never as a descriptor; no charity is named, no figure is printed, no
  contributor pay is promised.
- APPEND-ONLY. A version's words never change once published: each entry carries the SHA-256 of its own RFC 8785 text, and
  `check:contributor-page` holds each published version to the digest it records, so new words are a new version, stamped
  into drafts at their next save while published pages keep theirs.
- THE COMPOSITION IS THE CONTRACT. The schema's description states how a renderer draws the block from a document: the proof
  sentence from the listed valid or expired certificates (C), the repositories section (P) or the summary's projects count
  without it (Q), and the adopter items (A), always in that order, joined with "and" or a comma then "and"; none of them,
  no proof sentence; the invite's "too" only with C; the invite withheld where certificates are not issued on the document's
  plane (production until ops decision D160 item 8, and the public sample, which every site build draws, production's
  included), the block then ending with Learn more; the own words framed by our heading and line, with no proof sentence and
  no invite. `examples/contributor-page-about.v1.golden.json` (new) names each plane in `certificatesIssued` (the sample
  following production) and holds 17 sentence vectors (the eleven combinations, singular forms, revoked and superseded
  certificates left out, the fallback, the invite withheld) and 9 whole blocks, pinned to the texts' SHA-256, recomputed by
  `check:contributor-page`'s own reading of the rule; every string equals the one the texts' claim check passed.
- A `lint` member, never drawn, carries this repository's and the website's copy-lint allow markers on the line of each
  paragraph that names the predecessor.

*Dated note, 2026-12-01 (PS-3703): version 2 of the texts. Its words are version 1's but for the heading over a person's own
words, "A few thoughts in my own words", which reads as theirs; version 1's, "What Purpose Source means to me", read like one
of our own texts above words that are not ours. `current` is 2, so the api stamps version 2 into a draft at its next save,
and a page published under version 1 keeps version 1's words, its heading included, until its holder publishes again. The
schema does not change (no member caps a version), so `specVersion` stays 1.0.0; the example's bytes move, and with them its
SHA-256 and every vendored copy and pin. `check:contributor-page` records version 2's digest beside version 1's. The golden's
26 vectors stay at version 1, and AB-10 is added, AB-9's document at version 2: a vector may name its own version
(`input.version`), and every version of the texts is drawn by at least one block. The settings defaults example carries
`about.version` 2, the texts' `current`, as the gate requires.*

*Dated note, 2026-12-04 (PS-3541, ops decision D257): version 3 of the texts. Its words are version 2's but for one sentence
of Long's second paragraph, the one that names the seven areas of care: it now ends "animal welfare and charitable
research.", the name the category menu gives that area since D257. Short, Medium and the frame of a person's own words, its
heading included, read as version 2's. `current` is 3, so the api stamps version 3 into a draft at its next save, and a page
published under version 1 or 2 keeps its words until its holder publishes again. The schema does not change, so
`specVersion` stays 1.0.0; the example's bytes move, and with them its SHA-256 and every vendored copy and pin.
`check:contributor-page` records version 3's digest beside those of versions 1 and 2. AB-11 is added, AB-3's document at
version 3; every other vector stays at its version. The settings defaults example carries `about.version` 3, the texts'
`current`, as the gate requires.*

*Dated note, 2026-12-22 (PS-4841, ops decision D294): version 4 of the texts, in the licence's own words. Its words are
version 3's but for three places. Medium's paragraph and Long's second paragraph name "public schools and universities,
and public bodies" among those who use the work for free, where they named "state schools, universities and public
bodies". Long's second paragraph opens "Anyone may use, modify and share it for free.", where it read "Anyone may use,
change and share it under its licence." Long's third paragraph says "Each part of the code also becomes available under
Apache-2.0 four years after it was first public under the licence.", where it read "Each release also becomes available
under Apache-2.0 four years after its publication.": licence section 7 gives each part its own four years. Short and the
frame of a person's own words, its heading included, read as version 3's. `current` is 4, so the api stamps version 4
into a draft at its next save, and a page published under versions 1 to 3 keeps its words until its holder publishes
again. The schema does not change, so `specVersion` stays 1.0.0; the example's bytes move, and with them its SHA-256 and
every vendored copy and pin. `check:contributor-page` records version 4's digest beside the others. AB-12 and AB-13 are
added, AB-2's and AB-3's documents at version 4, one for each text whose words change; every other vector stays at its
version. The settings defaults example carries `about.version` 4, the texts' `current`, as the gate requires.*

## consultation-index.v1.json

### 1.0.0 — unreleased (2026-10-23; ops decision D143; platform migration 0098, PS-1777) — pre-release

- New, **pre-release**: the index of the board's advisory votes, at `/consultations/index.json`. One entry per vote that
  has a published version, newest opening first: its id, title and audience, whether it is a sample, its open period, and
  the newest version's number, `kind`, instant and SHA-256, with `closedAt` on a result or an answer and `withdrawnAt` on a
  withdrawal. The vote's document is `/consultations/{consultationId}.json` (`consultation.v1`), whose `sha256` is the one
  listed.
- NO FIGURE OF ANY KIND: no count of people, no turnout, no result. Every figure derived from who was asked is in the
  vote's own document, which carries the provisional label where it applies (FS06-020), so nothing here is derived from a
  contribution count.
- Regenerated whenever a vote publishes a version. Rendered by `jobs.index-build` from `consultation_publications`; a
  plane that read the table and found no vote publishes it with `consultations` empty
  (`consultation-index.v1.empty.example.json`, a production plane before the first vote), and a plane that does not carry
  the family publishes no `/consultations/` path at all. The edge does not route it in v1: the site reads it from the
  plane at build time and mirrors it under `/artifacts/consultations/`.
- `source` is required and admits `sample`, `fixture` and `platform` only; a `platform` index lists no sample vote.
- Examples: `consultation-index.v1.example.json` (a fixture plane: an open sample vote, a withdrawn one and an answered one,
  each entry's hash that of its document in the `consultation.v1` examples where one exists) and
  `consultation-index.v1.empty.example.json`. `check:consultations` (new) holds them to what the schema cannot state (each
  vote once, the order, each entry against its document, `generatedAt` after every publication).

### 1.0.1 — unreleased (2026-12-23; PS-5030) — wording only

- Wording only, a patch under policy 3. The description's last paragraph, PRE-RELEASE, goes, and `x-psn.phase` no longer
  says so either: from the public launch this contract changes by rules 1 to 3 alone. No member, value or constraint
  moves.

## consultation.v1.json

### 1.2.0 — unreleased (2026-12-22; ops order D-391, PS-4982)

- Additive. `algoVersion` admits `PP-v1.0` beside `PP-v0`: a vote that asks people who contribute can be read from the
  monthly counts of either version, and says which. The opening freezes it: a vote opened under one version names that
  version in its result, its answer or its withdrawal too, whichever version counts by then.
- `provisional` is true exactly where `algoVersion` is `PP-v0` (FS06-020), and false for a vote read from PP-v1, whose
  figures are not provisional. A vote read from PP-v1 that calls itself provisional is refused, as one read from PP-v0
  that does not still is, and so is any version outside the list.
- Every document the contract admitted it still admits, and the earlier examples keep their bytes. New example:
  `consultation.v1.pp-v1.example.json`, the announcement of a vote read from three months of PP-v1.
- `repo-record.v1` and `stats.v1` need no change: their `algoVersion` is an open pattern, and both already bind the
  provisional label to the PP-v0 versions alone.
- Wording. The description's last paragraph, PRE-RELEASE, goes, and `x-psn.phase` no longer says so either: from the public
  launch this contract changes by rules 1 to 3 alone.

### 1.1.0 — unreleased (2026-10-24; ops decision D143 item 11 and its dated note of 2026-10-19; PS-2300) — **pre-release** change under versioning policy 5

- **Pre-release (versioning rule 5).** The description's reader checks gain three counts a reader can work out, each a
  count under 5 that the small-count rule never publishes, so a document that breaks one is no longer one this contract
  describes. No keyword moves: every document the schema admitted it still admits, and the examples keep their bytes. The
  platform's api never stored such a document: its own small-count rule already holds all three.
- A numeric turnout is no more than `asked.to` − 5, where it was no more than `asked.to`. The turnout is a number only
  when at least 5 of those asked did not answer, so a larger number tells a reader that fewer than 5 did not: a turnout of
  59 of 55 to 59 says that everyone asked answered. The turnout's own description states the same bound.
- A required question's `respondents` is the numeric turnout. Every answer answers a required question, so with a
  turnout of 44, a required question answered by 41 tells a reader that 3 left it out.
- A tick-any question's options' counts together exceed its `respondents` by at least 5. Everyone who answers it ticks at
  least one choice, so the excess is the ticks beyond one per respondent, a count a reader works out; over two choices it
  is those who ticked both. With 20 respondents ticking 12 and 9, every count shown is 5 or more and 1 ticked both (ops
  decision D143's dated note of 2026-10-19). The small-count rule's paragraph now says that a question publishes its
  counts only when every count a reader can work out from them is at least 5 too.
- `check:consultations` holds the examples to the three and proves each able to fail on a planted document that breaks
  it alone. The platform's renderer refuses to publish a version that breaks any of them, as it refuses the other checks.

### 1.0.0 — unreleased (2026-10-23; ops decision D143 items 9 to 11; platform migration 0098, PS-1777) — pre-release

- New, **pre-release**: one advisory vote's newest published version, at `/consultations/{consultationId}.json`. The
  platform's api computes each version of a vote's public document once, at the act that publishes it (the opening, the
  close, the board's answer, a withdrawal of an open vote), with the small-count rule already applied, and stores it
  numbered and chained by SHA-256 in `consultation_publications`, append-only for every role. `jobs.index-build` publishes
  the newest version as `document`, the stored JSON value unchanged, with `publishedAt`, `sha256` (of `document`'s RFC 8785
  form) and `supersedesSha256` (the version it replaced; null on version 1). A version is never changed once published.
- THE FOUR KINDS. `announcement` (version 1: the questions, whom the vote asks, the people asked as a range of five, the
  open period, the board's resolution and the rule with the numbers it used); `result` (the close's turnout, whether counts
  per question are published, each question's counts in their published form, the contributors' repository figures, and
  `boardAnswer` null while the board's answer is pending, with no due date); `answer` (the result again with the board's
  answer, its date and minutes reference); `withdrawal` (the frozen facts and the board's reference for withdrawing a vote
  that was open). Each kind admits exactly its members, and every later version repeats version 1's frozen facts.
- THE SMALL-COUNT RULE IS IN THE CONTRACT (ops decision D143 item 11): the people asked only as a range of five
  (`from` a multiple of 5); a turnout `fewerThan5`, `almostAll` or a number of at least 5; counts per question only beside a
  numeric turnout of at least 10, and with `fewerThan10` or `almostAll` none; a question's counts all published or all
  withheld; a written-answer question no count, ever; every published count at least 5, and a question's respondents at
  least 10. The pairings the rule cannot produce (a turnout under 5 beside counts, `almostAll` beside a number) are refused.
- WHAT IS NEVER IN IT: no person, no list of who was asked, no ballot, no written answer, no cut by group, repository or
  signal, and for project admins neither the list of projects that qualified nor any count per project; every object is
  closed. `sample` is true exactly where the board reference starts `SAMPLE-`, the rule's admin numbers and minimum are
  null there and only there, and a `platform` document carries no sample vote. `algoVersion` is `PP-v0` and `provisional`
  true exactly where the vote asks people who contribute (FS06-020); `advisory` is always true.
- What JSON Schema cannot state is in the description: the hash, `asked.to` = `asked.from` + 4, the numbering, each
  published count naming every option once in order, the counts' sums, an optional question's "no answer", and version 1's
  facts repeated. The platform's renderer refuses a version that fails any of them and withholds every `/consultations/`
  path of the run instead (its scoped refusal), so the plane keeps what it last published there.
- Examples: `consultation.v1.example.json` (an answered vote that asked both groups: two questions published, one withheld,
  one written-answer question), `consultation.v1.announcement.example.json` and `consultation.v1.result.example.json` (the
  same vote's versions 1 and 2, chained) and `consultation.v1.withdrawal.example.json` (an admins vote withdrawn while
  open). `check:consultations` (new) holds them to what the schema cannot state, the chain and the hashes included, and
  proves the contract still refuses what must never be published and admits what a real vote holds.

## consent-campaign.v1.json

### 1.2.0 — unreleased (2026-12-22; ops decision D24, FS-09 §6's consent engine; FS09-060, FS09-061, GH-044, GH-048; platform migration 0215, PS-4904) — pre-release

- Additive. **The step kinds `completed` and `reopened`**: the last approval moves the campaign from `open` to `completed`, and
  an approval taken back moves it to `open` again. Both are the `system`'s, since the contributor whose answer it was is never
  named by a step (an `if`/`then` on each new kind; no existing step is touched). The state `completed` was in the enum from
  the start, and nothing reached it.
- Words only: a `completed` campaign is one whose every record but the `excluded` ones is `approved`; and `goodwill`, the mode
  of a repository under a permissive licence, is one an administrator can now start.
- Example: `consent-campaign.v1.completed.example.json`, a `goodwill` campaign of an MIT repository that was completed, opened
  again and completed.

### 1.1.1 — unreleased (2026-12-03) — wording only

- A patch under policy 3. The `producer` named the campaign's tables as platform migration 0109; they are 0131
  (`0131_consent_records.sql`), and 0109 is a waiver migration. The 1.0.0 heading below said the same and is corrected in
  place. No member, type or rule moves.

### 1.1.0 — unreleased (2026-11-17; ops decision D24, FS-09 §6's consent engine, slice 2b; FS09-063, GH-047; platform PS-2969) — pre-release

- Additive. **`trackingIssueUrl`**, optional: the link of the tracking issue the administrators posted in the repository from
  the text the api prepares for them (`GET …/consent-campaign/issue-text`, the engine only prepares it and the administrator
  posts it), recorded by `PUT …/consent-campaign/issue` once GitHub confirmed it names an issue of this repository and not a
  pull request; `https://github.com/{owner}/{name}/issues/{number}`, or null until recorded and once cleared. An api that
  predates it sends no member, which a reader takes as null.
- Additive. **The step kind `issue-linked`**: an administrator recorded, replaced or cleared that link. It moves no state, so
  its `from` and `to` are the same (in the description, which JSON Schema cannot state), and it is always an
  `administrator`'s (an `if`/`then` on the new kind; no existing step is touched).
- Words only: `abandoned` and `ended` now also cover an administrator's stop (`POST …/consent-campaign/abandon`), an
  `abandoned` step by an `administrator` with `ended.reason` null, which the enum already admitted; the `artifactPath` names
  the two new routes that answer the document; `fsRefs` gain FS09-063 and GH-047.
- Example: `consent-campaign.v1.issue-linked.example.json`, the open GPL-3.0 campaign of the first example after its
  administrator recorded the issue's link: the member and the step.

### 1.0.0 — unreleased (2026-10-24; ops decision D24, FS-09 §6's consent engine, slice 1; platform migration 0131, PS-2051) — pre-release

- New, **pre-release**: a repository's relicensing-consent campaign as its administrators read it, from the api's
  `GET` and `POST /v1/admin/repos/{repoNodeId}/consent-campaign`. NEVER PUBLISHED: the api answers it to the repository's
  administrators alone, checked live against GitHub at each read, and it is the shape of their own record. The campaign
  (`required` for a copyleft licence, `goodwill` for a permissive one), its state, the licence it relicenses from, the
  analysis its inventory comes from (the head commit every page was pinned to, the commit and contributor counts, and what
  the line figures are), a deferral over 50,000 commits, why the analysis ended it, the records counted by state, one
  consent record per contributor, and the steps taken.
- WHO A RECORD NAMES, in four forms: a GitHub `account` (node id and login), a `commit-identity` GitHub ties to no account
  (the name the commits give, never the address or a hash of it), an `erased` account, and a contributor `withheld` because
  they objected to taking part, whose state, scope and figures stay and whose identity never shows.
- A record's state and its reason go together (`excluded` with `bot`, `unreachable` with `no-github-account` and only for a
  commit identity, the others with none), and an identity no GitHub sign-in can answer for is never `pending`, `approved` or
  `declined`. Every object is closed.
- What JSON Schema cannot state is in the description: the counts are the records counted by state, `analysis.contributors`
  is the number of records, the steps are in order from `started`.
- Example: `consent-campaign.v1.example.json`, an open campaign of a GPL-3.0 repository: two accounts and one withheld
  contributor pending, a commit identity unreachable, a bot excluded.
- *(2026-11-16, platform PS-2924; the orchestrator's ORDER of 2026-11-13T09:08Z, item 6, C1)* **In pages**, words only, no
  member and no constraint changed: the api answers the records a page at a time, at most 100, most commits first, then by
  login or author name in byte order, then by record id. Each page is the whole document with that page's `records`, the
  same campaign, the same `counts` and every step; the next page's cursor is the api's own member beside the document
  (`next`). `counts` and `analysis.contributors` are now said to count the inventory over every page, so a reader checks
  them against the whole inventory and not against one page's `records`. The example is one page holding every record.

## consent-request.v1.json

### 1.1.0 — unreleased (2026-12-22; ops decision D24, FS-09 §6's consent engine; FS09-060, FS09-064, GH-044, GH-048; platform migration 0215, PS-4904) — pre-release

- Additive. **`campaign.mode`**, optional: `required` (a copyleft licence, which only every contributor's approval can change)
  or `goodwill` (a permissive licence, which already allows the change, so the answer is asked and not needed). An api that
  predates it sends no member, which reads as `required`: it started no other.
- In place, before the launch: **`answerable` is true while the campaign is `completed` too.** The last approval now completes
  a campaign, and an approval can be taken back until the conversion, which opens it again; until 1.1.0 a campaign never
  reached `completed` and an answer was taken and withdrawn only while it was `open`.
- Example: `consent-request.v1.completed.example.json`, the inbox item of the last contributor to approve a `goodwill` campaign.

### 1.0.0 — unreleased (2026-11-17; ops decision D24, FS-09 §6's consent engine, slice 2a; FS09-064, FS04-055; platform migration 0164, PS-2968) — pre-release

- New, **pre-release**: a relicensing-consent campaign as one contributor it lists reads it, from the api's
  `GET /v1/consents/campaigns/{campaignId}` (the consent page: `campaign`, `record` and `words`) and each item of
  `GET /v1/me/consents` (the inbox: `campaign`, `record` and `answerable`). NEVER PUBLISHED: the api answers it to the
  signed-in contributor alone, about their own record, found by their GitHub account.
- The campaign carries no record of anybody and no login: its repository, the licence it relicenses from, its state
  (`open`, `frozen`, `completed`, `converted` or `abandoned`; a campaign still being set up is never answered) and its
  records counted by state. The record is the caller's own: their login as the analysis listed it, their commits, GitHub's
  approximate line figures, the scope of their code, and their answer (`pending`, `approved` or `declined`), or null when
  the campaign does not list their account.
- `words` is the approval sentence in force for the repository, exactly as the page shows it, with its version and the
  SHA-256 of its UTF-8 bytes, which an approval sends back and the platform records with it: a record never claims a text
  the person was not shown. A document carries `words` (the page) or `answerable` (an inbox item), never both.
- What JSON Schema cannot state is in the description: the counts include the caller's record, `words.sha256` is the
  SHA-256 of `words.approve`, and `answerable` is true exactly while the campaign is `open`.
- Examples, one per state of the caller's record: `consent-request.v1.example.json` (pending, the page),
  `consent-request.v1.approved.example.json` (approved, the page), `consent-request.v1.declined.example.json` (declined,
  an inbox item of an open campaign) and `consent-request.v1.null.example.json` (the page for an account the campaign does
  not list).

## vesting-snapshot.v1.json

### 1.0.0 — unreleased (2026-10-26; FS-05 §7, FS05-061, as D49 and D50 amended it; platform PS-1921; the orchestrator's answers of 2026-10-25T13:22Z and 15:24Z) — pre-release

- New, **pre-release**: FS05-061's vesting snapshot, the signed record of one ended term that an organisation keeps. The
  file describes the DECODED PAYLOAD of a compact ES256 JWS with the protected header `{alg: ES256, kid, typ:
  "psn-vesting+jws"}`: the short form of the media type, as RFC 7515 §4.1.9 allows and the signer writes it
  (`PayloadFamily.VestingSnapshot`). NEVER PUBLISHED on the artifact plane and never logged: the api serves the token to
  the holder organisation's members at `GET /v1/orgs/{coId}/entitlements/{entId}/vesting-snapshot/token`, as
  `application/jose`.
- Exactly the payload PS-1921 builds: the producer's eight members (`schemaVersion` 1, `entId`, `subject {coId,
  legalName}`, `lane`, `scope`, `vestedWindows`, `rule`, `basis`) and the signer's two (`generatedAt`, `kid`), all ten
  required and nothing else admitted, as the body check the producer and the signer share refuses any other member
  (`VestingSnapshotBody`). The ids take `entitlement-record.v1`'s shapes; `rule` is a constant, D50's words as
  `Vesting.RuleString` holds them; `basis` names one payment per window, each once.
- `generatedAt` reads "When this record was signed": the second the signer signs at, in FS-00 §6.1's whole-second UTC
  form, which its key-window gate judges before the key is used, and the instant a verifier judges the key at. It is
  never the term's end, which the last window's `to` states (the 13:22Z answer: a term signed the day after it ended,
  as FS05-061's example reads).
- `scope` is `entitlement-record.v1`'s scope object, copied into `$defs` with its `githubNodeId` so the file validates
  on its own (the 13:22Z answer, PS-1921's review item 3). The lane decides its kind (D42): a Project's is `project`, a
  Portfolio's `portfolio`, a Pass's `network`.
- What JSON Schema cannot state is in the description: the windows run in order of their ends, each `from` on or before
  its `to`, and `basis` follows the windows' order.
- Examples: `vesting-snapshot.v1.example.json`, FS05-061's own (a Project term from 2027-01-05 to 2028-01-04, signed at
  `2028-01-05T00:00:00Z` under `psn-prod-2028-1`), with its `scope` as the scope object and its `rule` in D50's words; and
  `vesting-snapshot.v1.renewed.example.json`, a Pass renewed once, whose record lists both terms the day after the second
  ended, signed by the key active then.
- Its signature profile makes it the fourth family the published verifiers date: `jwks.v1` 1.1.0 lists it in
  `x-psn.keyVerdict.signingInstant`, and `edge-public.v1` 1.17.1's `getJwks` names its `typ`. Nothing is mirrored: the
  platform's `packages/contracts` mirrors no snapshot, so no platform hash moves.

### 1.0.1 — unreleased (2026-12-19; ops decision D48 item 5; the operator's words of 2026-12-18) — wording only

- A patch under policy 3, the same wording move as `entitlement-record.v1` 1.3.2, whose scope object this file
  copies. `$defs.scope`'s description now reads "a Pass covers every work under the Purpose Source License, whether
  or not it is in the Purpose Source registry" (it said "every registered repository").
- No member, type, constraint or example changes; `x-psn` moved only its version. Nothing mirrors this file by
  hash.

### 1.0.2 — unreleased (2026-12-23; PS-5030) — wording only

- Wording only, a patch under policy 3: `x-psn.phase` no longer says that nothing is produced under this contract and that
  the platform's composer has not landed. It has. No member, value or constraint moves.

## openapi/edge-public.v1.yaml

The API description's own section. It is not a schema file, so the per-schema rules above
address it only by analogy: `info.version` versions the API SURFACE — routes, status codes,
caching classes, error codes — while the component schemas under it describe response
bodies. Until the public launch policy 5 governs it too; the levels below still say which kind
of change each entry was.

### 1.0.1 — unreleased (2026-09-08)

- Additive, and a correction rather than a new capability: the two components below now
  describe bodies that are ALREADY served that way. No route, status code, cache class or
  error code moved, which is why this is a patch and not the minor bump rule 3 asks of an
  additive property on a schema file. Authority: **Settled 2** above — the artifact-plane
  authority question settled by the recorded ruling **Q b0443041**, whose instrument is the
  dated FS-00 §6.2 amendment note; the placement of the `Jwks` part in this entry rather
  than in the envelope entry above it is the recorded ruling **Q 3bf2f667**.
- `Jwks` gains optional `schemaVersion` (`const: 1`) and `generatedAt` (`date-time`). These
  are the FS-00 §6.2 envelope, and the published key set has carried them from the first
  build — the component was `additionalProperties: false` with `required: [keys]`, so it
  REJECTED the very document it documents, and a consumer who validated against it would
  have refused the real `/jwks.json` and been right to. `required` stays `[keys]` alone:
  the same body is also minted by the edge Worker from its own bundle when storage holds
  nothing, and a key set is worth serving with fewer envelope members than not at all.
  `generatedAt` is never guessed — a deployment with no build instant to state omits it.
- `Jwks` gains optional `source` (the envelope enum, identical to the schema files' member)
  and optional `sandbox` (`boolean`). `sandbox` is `true` on `/sandbox/jwks.json` and
  nowhere else: FS08-103 requires sandbox material to be marked in every response body, and
  until now that marker had no home in the contract. It is ABSENT rather than `false` on
  the production set — which document a key set is decides that, and a flag asserting it
  could be copied onto a set that is not this one.
- `DomainIndex` gains optional `source`, the same enum. The published index has carried the
  label since the plane began declaring it.
- The `oneActiveKey` example gains `schemaVersion: 1` and a `generatedAt` so the envelope is
  visible where a reader looks first; the two keys and their windows are unchanged. The
  sandbox operation, which had no example at all, gains one that shows `sandbox: true` — the
  marker its own description promises. Both are validated by the examples gate.
- The `kid` pattern is untouched: `^psn-(dev|prod|sandbox)-[0-9]{4}-[0-9]+$` stands, and the
  fixture key set was renamed to match it rather than the pattern widened to admit a retired
  environment token.

### 1.0.2 — unreleased (2026-09-12)

- Additive, and a patch for the same reason 1.0.1 was one: no route, status code, cache
  class or error code moved. Two of the three changes below describe bodies that are
  ALREADY served that way, and the third types two members a recorded decision has already
  assigned to this route.
- `Jwks.source` and `DomainIndex.source` admit `platform`, the P-M3 producer of record —
  the same widening the nine schema files take in this release, in the same words, so the
  envelope member means one thing across both halves of the contract set.
- `Meta` gains seven OPTIONAL members and loses nothing. Five of them the deployment has
  been publishing all along while this component, `additionalProperties: false` at every
  level, rejected them: `env`, `api`, `rateLimits`, `verifyAt` and `contracts.errorCodes`.
  A consumer validating a real `/v1/meta` body against the published contract refused it,
  and was right to — the contract was wrong about the body, not the body about the
  contract. The other two, `publishedAt` and `stale`, are put on this same route by a
  recorded decision of 2026-09-12 and are typed before they are served: the shapes are
  already specified, and a closed object would otherwise be amended twice for one
  decision. `required` is untouched, so every body that validated still validates, and the
  component's published example is unchanged and still passes the examples gate.
- `env` is a plain string and not an enum of the three deployments that exist today. It is
  a published health key — the production availability check specified for this route
  asserts `edgeVersion` present and `env` equal to `prod`, at its highest paging class — and
  naming a fourth deployment is a configuration act that should not need an amendment
  here. `api` IS an enum: `proxied`, `disabled` and `unconfigured` are the contract's own
  three states, and `unconfigured` exists so that a defect is reported rather than hidden
  behind a word that sounds like it works.
- `rateLimits` is closed at its own level and open in its `classes` map, which is where a
  limit class legitimately arrives. Each class states `limit`, `periodSeconds` and
  `routes`, the three members the published table emits — not `binding`, which names an
  internal resource and is not published. `enforced` is typed because it is the honest
  half of the table: a deployment with the limiter switched off publishes the figures and
  says it is not applying them.
- `coverage` is untouched, and `coverage.available` was deliberately NOT added. Which
  phase-gated routes are switched on is what `routes` already carries, in the map shape
  this component has always defined and its own example already shows.

### 1.0.3 — unreleased (2026-09-15; ops decision D42)

- Wording and examples only; no route, status code, cache class or error code moved. The coverage
  example `yesViaProject` is summarised as "Covered by a Project term whose scope names this
  repository" (it said "that declared this repository", the conflation `entitlement-record.v1`
  1.1.1 corrects). The ledger month JSON and CSV examples carry the new `scope` member of
  `ledger-row.v1` 1.5.0 and `ledger-export.v1` 1.6.0; the CSV header gains the `scope` column
  after `repoNodeId`.

### 1.1.0 — unreleased (2026-09-28; the allocation key's publication)

- Additive, and a minor bump rather than a patch like the three entries above, because this is
  new API surface: two GET operations serve the two artifacts FS-00 §6.2's dated note of
  2026-09-28 adds to the catalog. `getAllocationKeyIndex` at `/v1/allocation-keys/index.json`
  answers `allocation-keys.v1`, and `getAllocationKey` at `/v1/allocation-keys/{month}.json`
  answers `allocation-key.v1`. The plane paths are `/allocation-keys/index.json` and
  `/allocation-keys/{YYYY-MM}.json`, outside `ledger/`, which the platform's index build reads as
  months. No existing route, status code, cache class or error code moved.
- Both are `x-psn-phase: P-M3`, and the phase list in `info.description` says so: the producer is
  the platform's index build, and until its first run writes the index both routes answer `404`.
  Both carry a new tag, `allocation-keys`, because the key is neither the ledger nor its chain.
- Both are cached 300 s, the key document included, although it is written once. The edge reads
  the plane with the route's class as the lifetime of its own store read, and an absent document
  is held for that lifetime like a present one. So a month asked for before its key was written
  would keep answering `404` for as long as the class after the key was published: for a day at
  the closed-ledger-month class. 300 s bounds that to the five minutes the description already
  publishes as the propagation bound. The class moves to 86400 s only once a `404` cached before
  the first write is ruled out (ops `design/money-policy/KEY-PUBLICATION-PLAN-2026-09-28.md`
  §2.2).
- Errors: `404` for the index before it has been built and for a month with no released key,
  `429`, and `503`. `404` is listed on the index as well, unlike the other regenerated documents,
  because the index is emitted only from the first index-build run after the key renderer ships.
- The examples are the development plane's (`source: fixture`, `dev-api.purposesource.org`,
  `SAMPLE-` references), copied member for member from `examples/allocation-key.v1.example.json`,
  `examples/allocation-keys.v1.example.json` and `examples/allocation-keys.v1.late-and-void.example.json`,
  whose hashes, order, dates and agreement `check:allocation-keys` holds. No production key
  exists to show. The index adds one more, `beforeFirstRelease`, with `keys` empty. The examples
  gate validates all four against the schemas.
- `redocly.yaml`'s list of literal and template paths that overlap by design gains
  `/v1/allocation-keys/index.json` and `/v1/allocation-keys/{month}.json`; `no-ambiguous-paths`
  stays off for the reason recorded there.

### 1.1.1 — unreleased (2026-09-29; the legacy repository node id at the edge)

- Additive, a patch like 1.0.1 to 1.0.3: no route, status code, cache class or error code moved.
  The six repository node id patterns — the coverage query's and body's `repo`, the badge's, the
  registry record's and the waivers' `nodeId`, and the coverage answer's `basis.repo.nodeId` —
  widen from `^[A-Za-z0-9_-]{4,128}$` to the contract set's `githubNodeId`,
  `^([A-Za-z0-9_-]{4,128}|MDEwOlJlcG9zaXRvcnk[A-Za-z0-9+/=]{1,96})$`, the pattern the eleven schema
  files took on 2026-09-08. Pure widening; every value that validated still validates.
- Why now: the registry keys a repository created before GitHub's id migration by its legacy id
  (`MDEw…=`, `registry-v0-record.v1` accepts it), the plane names its badge, record and waivers
  with that id raw, and on 2026-09-29 the edge began serving them (website `edge-legacy-node-ids`).
  DimitrieVatra/Pie-Scanner's README badge, `MDEwOlJlcG9zaXRvcnkyNTIxMTYxMDk=`, rendered "custom
  badge | resource not found" until then. A client generated from 1.1.0 would still refuse that
  id, and a coverage answer about such a repository carried a `basis.repo.nodeId` 1.1.0 forbade.
- NOT closed to `registry-v0-record.v1`'s narrower first alternative (`R_[A-Za-z0-9_-]{6,118}`),
  for the reason the 2026-09-08 entry gives: that would tighten. The three repository-keyed path
  parameters say instead, in their descriptions, what the edge refuses before a read: anything but
  `R_` and 6 to 118 characters, or the legacy form spelled canonically with its `=` (`%3D` read as
  `=`, no other escape decoded) — `400 invalid_repo_id` on the badge, `404 artifact_not_found` on
  the record and waiver passthroughs. The coverage `repo` keeps its published opaque form beside
  the legacy one, as the edge does.

### 1.1.2 — unreleased (2026-09-30; ops decision D82 and its dated note of 2026-09-29)

- Additive, a patch like 1.1.1: no route, status code, cache class or error code moved.
- `CoverageBasis.repo.repoState` admits `registered`, as `repo-record.v1` 1.4.0 does. cov-v1 reports
  the record's state without branching on it, so once the renderer publishes `registered` (D82's
  dated note (d) of 2026-09-29) the edge's answer carries it, and a client generated from 1.1.1
  would refuse that answer. `coverage/cov-v1.ts` is NOT changed: its `PublishedRepoState` type
  predates D82, and the module stays byte-identical for every reader who pinned its digest; the
  component's description says so. Typing the state and answering D48 item 5 is left to the
  function's next change (D82 item 10), which came on 2026-09-30 (`coverage/cov-v1.ts` 1.1.0).
- The badge route says every registered repository's badge says "registered" unless it is
  suspended (D82 item 5). The index meta route no longer says detected-but-unclaimed repositories
  are "counted here and listed nowhere"; it says every registered repository is listed and counted
  once, in `totals.registered` or, while suspended, in `totals.suspended`, and that no count
  separates claimed from unclaimed (D82 items 1 and 3, dated note (c)).
- Examples: every `state`/`repoState` of `verified` becomes `registered` — the six coverage answers,
  the shard, the export, the repo record (its example key renamed
  `registered`) and the change feed. The meta example's totals carry `registered` and neither
  `verified` nor `detected`, and both counters examples lose `detectedUnclaimed`. The examples gate
  validates all 45.

### 1.2.0 — unreleased (2026-09-30; ops decisions D48 item 5 and D82 item 10)

- Minor. The schema change is additive under versioning policy 1: one enum value and one
  optional member, and no route, status code, cache class or error code moved. The behaviour
  change is wider than that: the same GET that answered `404 repo_not_registered` (a Pass holder
  asking about a repository with no published record) now answers `200` with `yes-via-pass`. An
  existing request changing its answer is more than policy 1 allows inside a version, and it is
  taken under policy 5: the coverage route has never answered on production (FS10-021;
  production's route set leaves it out), so no answer anyone was given there changes. From the
  route's first production answer, a change like this one needs a new versioned URL.
- The coverage route is answered by the function as changed on 2026-09-30 (`coverage/cov-v1.ts`
  1.1.0, its own section below), published then beside the first text under the next version
  name. `basis.algoVersion` names the function in every answer, and `/v1/meta`'s `coverage`
  object keeps its two members and reports the module the deployment runs. *(Wording of this entry adjusted 2026-10-12, ops decision D136: the function it named was published then under the next version name, and is `cov-v1` again from `coverage/cov-v1.ts` 1.2.0.)*
- `CoverageBasis.repo.repoState` admits `no-record`: no record is published under the node id
  asked about, and the answer is a Pass's. A Pass covers any work under the licence, whether or
  not it is in the Purpose Source registry (D48 item 5), so an organisation holding a Pass inside
  its term is answered `yes-via-pass` about a repository with no record, where the first text left the caller's
  `404 repo_not_registered`. `no-record` is what the edge found, not a registry state: the
  repository may be registered and not yet published (the publish lag, or a record the producers
  do not write yet), or not under the licence at all, and the answer checks neither. It was named
  for that before first publication; `unregistered` would have said more than the edge knows.
  Every other organisation still gets `repo_not_registered`; the code keeps its meaning (no
  registry record for the repository) and is answered in fewer cases.
  *(Wording of this entry adjusted 2026-12-19, the operator's words of 2026-12-18: the sentence on what a Pass
  covers names the registry. Nothing it records moved.)*
- `CoverageBasis` gains the optional `reason`, enum `[pass-any-work]`, present only on such an
  answer, so a reader sees why a repository with no record is covered without inferring it.
- `getCoverage`'s description says both, and that a registered repository is answered the same
  whether or not its admins have claimed it (D82 item 1). The `NotFound` response's description
  and its `repoNotRegistered` example summary say the same: no record, and no Pass inside its term. The changed function reports a `verified`
  record as `registered` (D82's dated note (d)), and `repoState`'s description says so.
- Examples: the seven coverage and meta examples name the changed function in `algoVersion`; the
  GET form gains `yesViaPassNoRecord`. The examples gate validates all 46.

### 1.2.1 — unreleased (2026-10-01; ops decisions D91 item 3 and D93 item 1)

- Wording only, a patch like 1.1.2: no route, status code, cache class, error code or enum value
  moved. The direct donation route and its credential, the Donation Entitlement, were dropped on
  2026-10-01 before the route opened (D91 item 3), and D93 item 1 asks this repository to mark the
  coverage answer `yes-via-donation` retired, never returned.
- `CoverageAnswer` says so: no Donation Entitlement is issued, so no published entitlement record
  carries the `donation` term the function's donation step looks for. The value is NOT removed
  from the enumeration. Keeping it is the smallest change and leaves everything published as it
  was: the set of eight is frozen (FS-00 §6.3) and `CoverageAnswer` promises a client that the
  eight will not change under it; `/v1/meta` lists all eight in `contracts.answerEnum`; both
  pinned coverage modules name and compute the value; `check:vectors` asks for all eight; and a
  client with an exhaustive switch over the eight keeps compiling. `CoverageBasis.entitlement.lane`
  says the same of `donation`, `Meta.contracts.answerEnum` says the list keeps a value that is never
  returned, and `getCoverage` points at `CoverageAnswer`.
- The coverage modules and their vector files are not changed: `check:module` pins their digests
  and the edge mirrors the module it runs. The donation step stays: VEC-11 keeps testing it, and
  V2-17 keeps testing that a donation term does not reach a work with no record, so the published
  code is still tested as published;
  `check:vectors` still asks for all eight answers for the same reason. No example moved:
  `check:openapi-examples` validates the same 46.

### 1.2.2 — unreleased (2026-10-01; PS-870 item 7)

- Examples only, a patch: no route, status code, cache class, error code or schema moved.
  `getAllocationKey`'s `januaryKey` example is `allocation-key.v1`'s rebuilt example (1.2.0:
  `listVersion`, `weights`, the key they give, the approved text and its hash), and
  `getAllocationKeyIndex`'s `threeKeys` entry for 2027-01 carries the new hash.
  `check:openapi-examples` validates the same 46.
- The Recipient List's two edge routes, `/v1/recipient-list/{version}.json` and
  `/v1/recipient-list/index.json` (FS-00 §6.2, the dated note of 2026-10-01), are not described
  here yet.

### 1.3.0 — unreleased (2026-10-06; ops decision D116 and its dated notes; design PROFILE-PAGE-2026-10-06 §3.4, §4.7, §4.9)

- Minor: three new routes, one new component, one new error code; nothing that existed moved.
  All three routes are the contributor page's and P-M3 (the phase list in `info.description`
  says why: nothing is published under them until a person publishes a page, and production
  publishes none until its publishing switch is on). The edge serves none of them yet; slice P13
  builds them against this description.
- `GET /v1/p/{pid}/version` answers `PageVersion` (`schemaVersion`, `pid`, `versionId`, nothing
  that names or dates the person: `versionId` is random bits, never a ULID, whose leading
  characters would be a millisecond timestamp of the publish), `no-store` and `noindex`, from the
  live page document. The
  dashboard polls it after Publish and after Hide (design §3.4). Every page that is not public —
  unknown, hidden, deleted, erased, replaced by a new permanent link, or on a non-production
  plane on production — answers the same `404 page_not_found` (the plan's correction 4), which is
  the one code added to `ErrorEnvelope.error.code`, additively.
- `GET /cards/p/{cardFile}` serves the page's card as PNG in its five files — `{pid}.png`,
  `@2x`, `-dark`, `-dark@2x` and `-og` with `?v=` — through the live document only, with the
  headers of design §4.9 (no `stale-if-error`; `noindex`; CORS and CORP open for the share sheet;
  a sandboxing CSP). Every pid with no public page, a wrong `v` and an undrawn card answer `200`
  with one neutral image, the same bytes in every case.
- `GET /badge/p/{pid}.svg` serves the flat person badge (plan §2.2), with the same neutral answer
  ("no public page") for every pid with no public page, cached like the card. The plan's person
  card badges (`-card.svg`, `-card-dark.svg`) are not described: design §4.9 replaces them with
  the PNG card. The plan's shields-format `/badge/p/{pid}.json` is not described either: its words
  would be a `badge.v1` description change, and the plan put it first in its cut order, so it waits
  for slice P13's decision.
- Nothing under `/v1/contributors/*` was described, so nothing was dropped: the plan's
  `/v1/contributors/{login}` and `/v1/p/{pid}` (the document as JSON) never reached this file, and
  the design retires both (the edge renders the page from the document instead).
- Checked before the routes were added: neither the website's tests nor the platform's compare
  this description's paths with what the edge serves. The website reads `components.schemas` only
  (`Meta` in `workers/edge/test/meta.test.ts`; `DomainIndex`, `Jwks` and `CtCheckpointArtifact` in
  `scripts/check-artifacts-schema.mjs`), and so does the platform (`SpecCheckout.cs`); none of
  them is touched here. `check:openapi-examples` validates 50 examples (46 before).

### 1.4.0 — unreleased (2026-10-08; ops decision D117 §6, FS-00 §6.2's dated note of 2026-10-08)

- Additive, a minor bump like 1.1.0: one new GET operation serves the artifact
  `designations-summary.v1` 1.0.0 adds, and nothing that existed moved. `getDesignationsSummary` at
  `/v1/designations/{month}.json` answers `designations-summary.v1`. The plane path is
  `/designations/{YYYY-MM}.json`, outside `ledger/`, as the allocation key's is; platform
  `d6b3b35d`'s index build writes it and its purge list already names the edge path.
- `x-psn-phase: P-M3`, and the phase list in `info.description` says so: the producer is the
  platform's index build, and a month no run rendered answers `404`. A new tag, `designations`,
  because the summary is neither the ledger nor the allocation key.
- Cached 300 s, the allocation keys' class: the document is re-rendered on every index-build run for
  the plane's month, so it changes within its month, and a `404` read before a month's first run is
  not held for longer than that. A past month's document stays as last rendered.
- The description says what the schema's own rule says and nothing more: `projects` is always
  present, `contributors` is absent below the floor (5), the number of distinct contributors is never
  published, and nothing names a person.
- Errors: `404` for a month with no document, `429`, and `503`, as the allocation key's month.
- The two examples are `examples/designations-summary.v1.example.json` (`withContributors`, a
  fixture month with both halves) and `examples/designations-summary.v1.below-floor.example.json`
  (`belowFloor`, a sample month with the contributors' half absent), copied member for member, as
  `getAllocationKey` inlines its example. `check:openapi-examples` validates 52 examples (50
  before). `redocly.yaml` is untouched: the route has no literal sibling to overlap.
- The website's tests still read `components.schemas` only, as 1.3.0 found, so none of them
  compares this description's paths with what the edge serves. The edge serves the route from
  website branch `edge-designations`.

### 1.5.0 — unreleased (2026-10-11; FS-00 §6.2's dated note of 2026-10-01; PS-870 item 5)

- Additive, a minor bump like 1.1.0: two GET operations serve the two artifacts FS-00 §6.2's dated
  note of 2026-10-01 adds to the catalog, and nothing that existed moved. `getRecipientListIndex` at
  `/v1/recipient-list/index.json` answers `recipient-lists.v1`, and `getRecipientListVersion` at
  `/v1/recipient-list/{version}.json` answers `recipient-list.v1`; `{version}` takes the contracts'
  token grammar, `^v[0-9]+(\.[0-9]+)?$` (`v2`, `v1.3`; the founding List is `v1.0`). The plane paths
  are `/recipient-list/index.json` and `/recipient-list/{version}.json`, outside `ledger/`, as the
  allocation key's are; platform `02d4f698`'s index build writes both and its purge names the edge
  paths, and website `ce8500a` serves them. 1.2.2's note that the two routes were not described here
  yet no longer holds.
- Both are `x-psn-phase: P-M3`, and the phase list in `info.description` says so: the producer is
  the platform's index build, both answer `404` until its first run writes the index, and a version
  no run has written answers `404` after that. A new tag, `recipient-list`, because the List is
  neither the ledger nor the allocation key.
- Both are cached 300 s, the version document included although it is written once, for the
  allocation key's reason (1.1.0): a `404` read before a version's first write is not held for
  longer than that. The edge holds both at 300 s, in its route table and in its mirror lifetimes.
- The descriptions say what the schemas say and nothing more: the index has no `adopted` status,
  keeps every entry whatever became of it, is published with both arrays empty before the first
  release, and lists every removal under statutes Art. 7(6) with its ground; the version document
  maps the released body and never carries it verbatim, publishes no screening record, and carries
  no publication date and no notice, which the index states once a steward has recorded the version.
  Both say the board's published List governs.
- Errors: `404` for the index before it has been built and for a version with no document, `429`,
  and `503`, as the allocation keys'.
- The examples are the development plane's (`source: fixture`, `dev-api.purposesource.org`,
  `SAMPLE-` references), copied member for member, as `getAllocationKey` inlines its example: the
  index's `fiveVersions` is `examples/recipient-lists.v1.example.json`, and the version's
  `firstVersion` (`v0`, every entry `pending`) and `activations` (`v1`, every entry `active`) are
  `examples/recipient-list.v1.founding.example.json` and `examples/recipient-list.v1.example.json`,
  the two documents the index example's `recorded` entries name. The index adds one more,
  `beforeFirstRelease`, with both arrays empty, as the key index does. `check:openapi-examples`
  validates 56 examples (52 before).
- `redocly.yaml`'s list of literal and template paths that overlap by design gains
  `/v1/recipient-list/index.json` and `/v1/recipient-list/{version}.json`; `no-ambiguous-paths`
  stays off for the reason recorded there.

### 1.6.0 — unreleased (2026-10-12; ops decision D116; design PROFILE-PAGE-2026-10-06 §4.9; the review of slice P13a)

- Minor, and **pre-release** (policy 5: nothing is published under these routes yet): two status
  codes are added to the contributor page's routes and one sentence of 1.3.0 is corrected, so the
  description says what the edge built in slice P13a answers. No route, cache class or error code
  moved.
- `getContributorPageCard` gains `302`: a page that IS public and whose card is not drawn yet (no
  `card.h16`), or whose card file cannot be read (an outage), redirects to the site's generic
  1200×630 card, `no-store`, with `noindex`. **1.3.0's sentence that "a card not drawn yet" answers
  `200` with the neutral image is withdrawn**: that image says "This contributor page is not
  public", which is false of a public page, and `contributor-page.v1` already said the card URLs
  answer the generic card until `card.h16` is present. The neutral image's cases are now an
  unknown, hidden, deleted or erased page and a wrong `v`, unchanged in bytes and headers.
- `getContributorPageBadge` gains `503 artifacts_unavailable` (the shared response), `no-store`:
  on a storage outage the badge route answers the error rather than the neutral badge, because "no
  public page" asserts something an outage cannot know and a shared cache would keep saying it for
  an hour. `getContributorPageVersion` already listed its `503`.
- The website's edge test of these routes now reads the three operations' response codes from this
  description and holds them to what the edge answers, so 1.3.0's finding that no test compares
  this description with the edge no longer holds for these three routes. The edge serves them from
  website branch `p13-person-edge`; push this file first. `check:openapi-examples` validates the
  same 56 examples (no example was added: a `302` and a `503` carry no body).

### 1.7.0 — unreleased (2026-10-12; ops decision D136) — **pre-release** change under versioning policy 5

- Minor, and **pre-release**: nothing public gets a second version before the public launch, and
  the coverage function folded back into `cov-v1` (`coverage/cov-v1.ts` 1.2.0). No route, status
  code, cache class, error code, schema member or enum value moved.
- One function, one name. `getCoverage`'s description names `cov-v1` and no second module;
  `CoverageBasis.algoVersion` says `cov-v1`, that it changes in place under that name until the
  launch, each change dated in this changelog, and that from the launch a published version is
  never edited; `repoState`'s and `reason`'s descriptions and the `NotFound` response's no longer
  name a second function, and `repoState` says why `verified` stays listed (answers given before
  2026-09-30 could carry it). 1.2.0's sentence that named a second function "from API 1.2.0, and
  `cov-v1` before it" is withdrawn.
- Examples: the eight coverage and meta examples that named the second function say
  `algoVersion: cov-v1`. `getRecipientListIndex`'s `fiveVersions` example releases `v1.3`, not a
  second major, for July 2027, as `recipient-lists.v1`'s example now does: no Recipient List token
  leaves v1 before the launch. It sorts after `v1.2`, so the example's order is unchanged.
  `check:openapi-examples` validates the same 56.

### 1.8.0 — unreleased (2026-10-13; ops decision D115 and its dated note of 2026-10-12T14:06Z, slice P13b) — **pre-release** change under versioning policy 5

- Minor, and **pre-release**: four GET operations and one tag are added, and nothing that existed
  moved. They are the rest of the plan's P13 (ops `design/contributor-publicity/PLAN-2026-10-05.md`
  §2.2, §2.4, §2.7, §5 "edge"), which the dated note split off as P13b. The website's edge serves
  them from branch `p13b`; push this file first.
- `getCertificateBadge` at `/badge/cert/{badgeFile}`: the flat badge `{cid}.svg`, the card badge
  `{cid}-card.svg` and `{cid}-card-dark.svg`, and `{cid}.json` in `badge.v1` (1.1.0 documents its
  messages). Drawn from the certificate record on each cache miss; nothing a status-only record
  withholds is drawn (its card counts no projects). Every certificate that is not published (an
  unknown or malformed id, an erased record) answers `200` with one `not found` badge, the same
  bytes each time. An organisation's or a steward's certificate answers `404`: no badge words are
  drawn for it yet. `400` on production for a non-production plane or key, `503` on an outage
  (never `not found`), `noindex`, and the plan's cache line with `stale-if-error`. P-M3.
- `getRepositoryBadge` at `/badge/repo/{badgeFile}`: the repository badge's own look inside v1,
  as the D136 fold-back plan (§8) says, flat and card, light and dark, from the same artifact and
  delist set as `getBadge`, which stays. Its words are binding correction 12's: `registered`,
  `status: see registry` for suspended, quit or delisted, `not registered` for an unknown id. The
  card adds the repository's name and licence version from its registry record while registered.
  P-M2, like the endpoint body.
- `getCertificateCard` at `/cards/{cardFile}`: the 1200×630 card at `cards/{cid}.png` that
  platform slice P12 copies for a person's certificate shown in full, served only while the
  record is shown in full. `v` takes exactly the eight values `{status}-{display}-v1` that P12
  purges; any of them serves the current card, and any other query is not served one. Every request
  with no servable card answers `302` to the generic site card, `no-store`, as
  `getContributorPageCard` does for an undrawn card. P-M3.
- `getRepositoryCard` at `/cards/repo/{cardFile}`: `{nodeId}.png` and `{nodeId}-github.png`
  (P07 build plan, row P16a) from `cards/repo/…` on the plane, with the same generic fallback and a
  delisted repository's card never served. The platform's index build does not copy repository
  cards yet (its `CardCopies` copies a person's card only), so every repository answers the
  fallback until it does. P-M3.
- *(Same day, from the slice's review; still 1.8.0, unreleased.)* Five corrections, no operation
  added or removed:
  - `getCertificateCard` serves a card only for a record that is `valid` or `expired` by the clock
    (one card serves both). A revoked or superseded certificate answers the generic card: the
    platform's index build leaves the card drawn before a status change on the plane until it
    copies the new variant (`CardCopies` leaves a card whose inputs are not current where it is),
    and indefinitely if that render is refused, so the old card, with the holder's login on it,
    could otherwise be served under a revoked record. The revoked and superseded variants are
    served once the platform deletes or overwrites the card whenever the status moves.
  - The card's query is read as sent: only the bare address and `?v=` with exactly one of the eight
    values are served a card, so `?v=…&`, `?&v=…`, `?%76=…` and `?v=valid%2Dfull-v1`, which parse
    to the same `v` and which no purge names, are not. The description states the real bound
    without a purge (about 75 minutes of shared caches) instead of "no cached copy outlives a
    purge".
  - The certificate card is counted with `/v1/verify/{certId}` against the verify limit, as the
    publicity plan's §5 sets the cards bucket at the verify numbers; it was in the badge class
    (600 a minute), twenty times the record route's anti-scraping figure for an image that carries
    a full record's login. The badges and the repository's cards stay in the badge class.
  - `getCertificateBadge`: every erased certificate, of any class, answers `not found`; the `200`
    text says a change shows within about an hour, or later while the edge answers errors (it said
    "within the hour", which `stale-while-revalidate` and `stale-if-error` do not promise).
  - `getRepositoryCard` serves a card only while the repository's badge says `registered`: an id
    with no published badge (never registered, or removed) or a neutral one answers the generic
    card whatever is in storage.
- A new tag, `cards`; the `badges` tag's description covers the SVG badges. The phase list in
  `info.description` names the new P-M3 routes. `check:openapi-examples` validates 67 examples
  (56 before: the four certificate badge bodies and seven error envelopes).

### 1.9.0 — unreleased (2026-10-13; ops decision D116; design PROFILE-PAGE-2026-10-06 §4.1, §7.1, §3.3; slice P26) — **pre-release** change under versioning policy 5

- Minor, and **pre-release**: the description says what this host now does with the contributor
  page's own paths. No operation, status code of an operation, cache class, error code, schema
  member or enum value moved.
- `info.description` gains "Contributor pages are not routes of this API": the page is HTML the
  same worker draws on the site host at `/p/{pid}`, `/u/{login}` and `/u/{login}/{pid}` (with its
  stylesheet and fonts under `/u/_a/` and its pictures under `/p/{pid}/`); on this host every `/p/*`
  and `/u/*` path answers `301` to the site host, decided without a read (design §7.1: "On the api
  host, /u/* and /p/* answer 301 to the site host, except the preview route"). Until slice P26 those
  paths fell through to the passthrough's `404 artifact_not_found`. The owner's private preview,
  `/v1/me/page/preview` (§3.3), needs a session and is the authenticated family's, so it is named and
  not described.
- The `contributor-pages` tag says the same in one clause.
- `/v1/meta`'s `rateLimits.classes` gains a `pages` class (120 a minute per address, the design's
  `RL_PAGES`) on the deployments that serve the pages. `Meta.rateLimits.classes` is an open map
  ("a class arrives by being deployed"), so the component does not change.
- The description does not gate the website's tests, so the order of pushes does not matter for
  them. `check:openapi-examples` validates the same 67 examples.

### 1.10.0 — unreleased (2026-10-13; ops decision D137 item 4) — **pre-release** change under versioning policy 5

- Minor, and **pre-release**: what a status-only certificate's card badge draws changes, so a
  documented response body changes. No operation, status code, cache class, error code, schema
  member or enum value moved, and `badge.v1` does not change: the flat badge and the `.json` still
  say `credited {years}`, `verified {years}`, `revoked`, `updated, see new`, `not found` or `test`.
- `getCertificateBadge`: a status-only certificate's card (`{cid}-card.svg`, `{cid}-card-dark.svg`)
  no longer reads `Credited contributor` and no longer draws the rosette. It reads `Purpose Source`
  over `verified · {years}` (`verified` alone when the period does not read) and `Live status from
  purposesource.org`, its flat badge's own words.
  The operator's rule (D137 item 4) is that "Credited contributor" is said only where a credited
  contribution stands behind it and the surface ties it to the person who earned it: a badge names
  nobody, so anyone can embed another holder's, and a status-only record's verify page cannot name
  the holder either. A certificate shown in full keeps `Credited contributor`, its count of
  projects and the rosette: the verify page it links to names the holder. The description now
  spells out both cards' lines; until this entry it named only the flat badge's words.
- `check:openapi-examples` validates the same 67 examples.

### 1.11.0 — unreleased (2026-10-13; ops decision D138; design PROFILE-PAGE-2026-10-06 §7.1 and its dated note of 2026-10-13) — **pre-release** change under versioning policy 5

- Minor, and **pre-release**: the site host's answer at the permanent link changes for two of the three
  address shapes, in place. No operation, status code of an operation, cache class, error code, schema
  member or enum value of this API moved: the page is not a route of this API (1.9.0), and this host's
  `301` for every `/p/*` and `/u/*` path is unchanged.
- `info.description`'s "Contributor pages are not routes of this API" says what the site host now answers
  at `/p/{pid}`. While the person chose the anonymous address, the page itself, as before. While they chose
  the login address `/u/{login}` or the mixed address `/u/{login}/{pid}`, a page view answers `302` with
  `Location` set to exactly that address, the page's canonical one (so a login address that fell back,
  design §7.3 and §7.4, is followed to the address the page has), built from the deployment's own page
  origin and the published document, never from the request; no body, the page's `Cache-Control: public,
  max-age=60`, and `X-Robots-Tag: noindex, nofollow`. Temporary, never `301` or `308`: browsers keep a
  permanent redirect for ever, and after a rename or a switch to anonymous the permanent link would send
  people to a dead address. The card view (`?view=card`), the page's pictures, the private preview and
  every `/u/` address are never redirected (a retired or old login address stays the not-found page), and
  every page that is not public answers the same `404` at `/p/{pid}` as before. QR codes, snippets, badges
  and cards keep naming `/p/{pid}`.
- `contributor-page.v1` 1.0.4 and `contributor-page-settings.v1` 1.0.2 say the same of `address`, wording
  only, and `contributor-page-alias.v1` 1.0.1 says the edge reads the alias for it. Where the edge cannot
  serve the chosen address with this page, for example while its login alias is not yet published or names
  another page, the permanent link keeps serving the page itself: the redirect never leads to the not-found
  page or to another person's page. The description does not gate the website's tests, so the order of
  pushes does not matter for them. `check:openapi-examples` validates the same 67 examples.

### 1.11.1 — unreleased (2026-10-14; ops decision D140, the live-samples plan §6.1, slice L8) — wording only

- Patch: one sentence in `info.description`'s "Contributor pages are not routes of this API", beside the
  owner's page preview. The person's certificate preview, `/v1/me/certificate-preview/{file}` (`card`,
  `picture`, `badge.svg`, `badge-card.svg`, `badge-card-dark.svg`), belongs to the authenticated family like
  the page preview and is not described here: the same worker draws it, marked `PREVIEW` and never issued,
  from the application's `GET /v1/me/certificates/participation/preview` for the caller's session alone,
  answers `private, no-store`, is framed by the dashboard alone, and refuses a query outside that read's
  grammar with `400 invalid_query`, an envelope code of the worker's that no route of this API returns. No
  operation, status code of an operation, cache class, error code of this API, schema member or enum value
  moved. The description does not gate the website's tests, so the order of pushes does not matter for them.
  `check:openapi-examples` validates the same 67 examples.
- The same paragraph names the certificate preview's sibling (slice L13), the repository preview
  `/v1/me/repo-preview/{card|card-github|badge.svg|badge-card.svg|badge-card-dark.svg}?repo={nodeId}`: the same
  worker draws it, marked `PREVIEW`, from the application's `GET /v1/admin/repos/candidates` for the caller's
  session, only for a repository that read lists as adoptable and with the name it gives, never one from the
  request. Same headers, framing and `400 invalid_query`. Wording only, like the line above.

### 1.11.2 — unreleased (2026-10-19; PS-1949's review, the orchestrator's follow-up, website `aa049f4` and `1ab7eea`) — wording only

- Patch: `getCertificateBadge` and `getCertificateCard` say what the edge does since website `aa049f4`. A contributor's
  certificate is credited (badge `credited {years}`, its own card) only when its published record is shown in full
  (`disclosure` is `full` or absent; any other value names nobody) and carries its transparency-log position (`ct`
  with integer `seq` and `segment`). A logged record with any other display answers like a status-only one:
  `verified {years}` and the generic card. The platform writes `ct` in the issuance transaction, so a published
  production record always has it; the rule closes the gap for an imported or anomalous record. No operation, status
  code, cache class, error code, schema member or enum value moved. The description does not gate the website's tests.
- Amended the same day (website `1ab7eea`, the orchestrator's decision that a badge never claims more than its verify
  page): `getCertificateBadge` says that a contributor's certificate whose record has no transparency-log position
  answers the same `not found` badge as an unknown certificate (the same bytes; the `.json` carries `isError: true`),
  whatever its status and display, because its verify page says it is not verified; the verified sentence no longer
  lists "with no log position". A certificate signed with a non-production key still says `test` off production. The
  card's wording is unchanged (such a record already gets the generic card). Still 1.11.2, unreleased, and still
  wording only: no operation, status code, cache class, error code, schema member or enum value moved. Its review
  made the position read as the edge reads it (integer `seq` and `segment`, each at least 0, as the record's schema
  requires) and named the same case in the `200` response's description and the `notFound` example's summary.

### 1.12.0 — unreleased (2026-10-20; ops decision D178 item 4) — **pre-release** change under versioning policy 5

- Minor, and **pre-release**: the site host gains a heads-up page at each of the contributor page's three addresses, and
  the page's website link opens it, in place. No operation, status code of an operation, cache class, error code, schema
  member or enum value of this API moved: the page is not a route of this API (1.9.0), and this host's `301` for every
  `/p/*` and `/u/*` path is unchanged (a heads-up path goes to the site host like any other).
- `info.description`'s "Contributor pages are not routes of this API" names the heads-up page, `{address}/leave`:
  `/p/{pid}/leave`, `/u/{login}/leave` and `/u/{login}/{pid}/leave`. The operator's rule (D178 item 4) is that a link on a
  person's page that leaves for a domain not on an approved list shows the domain and the address before it opens. The
  approved list is the platforms the page already draws, the social platforms and the eight sponsorship platforms of
  `link-platforms.v1`, whose links are rebuilt on each platform's own domain and open directly. The one link that may name
  any domain is the person's website, which now opens the heads-up page in a new tab. That page answers for exactly the
  page its address answers, and only while the page has a website; it shows the domain as the page shows it (an
  internationalised name in Unicode only where the page would, otherwise its A-labels) and the whole address, with
  "Continue to the website" in the same tab (the domain is written large above it) and "Back to {name}'s page". Its only destination is the published page's own
  website: it reads nothing of the request but its path, so it is no open redirect. It carries the page's headers (no
  script, `X-Frame-Options: DENY`, `Cache-Control: public, max-age=60`) with `X-Robots-Tag: noindex, nofollow` on every
  address, and every other case is the same `404` as a page that does not exist. The page names the website itself in a
  `<link rel="me">` in its head, so rel-me verification still finds the address.
- `contributor-page.v1` 1.4.1 and `contributor-page-settings.v1` 1.3.1 say the same of the website's link, wording only.
  The description does not gate the website's tests, so the order of pushes does not matter for them.
  `check:openapi-examples` validates the same 67 examples.

### 1.13.0 — unreleased (2026-10-20; ops decision D115's dated note of 2026-10-13T07:01Z item 1) — **pre-release** change under versioning policy 5

- Minor, and **pre-release**: `getCertificateBadge` answers a listed company's certificate with its badge
  instead of `404`, so a documented response changes. No operation, status code of an operation, cache
  class, error code, schema member or enum value moved; `badge.v1` 1.2.0 documents the new messages.
- A listed company's Entitlement (a `supporter.entitlement` certificate shown in full and logged, by
  1.11.2's rule for a credited contributor's) says the claim kit's badge words after the label:
  `{lane} Entitlement · verified` while `valid`, `{lane} Entitlement · expired` once expired by the
  clock, `{lane}` being `Project`, `Portfolio` or `Pass`. Its card reads `Purpose Source` over the same
  words and the live line, typographic, with no rosette, and it names no organisation, band, amount or
  period. These are the publicity plan's two company rows (§2.2), which slice P13b left for a
  follow-up; `verified` stands for the kit's `valid` by the orchestrator's decision of 2026-10-19, a
  word the operator reads.
- Every other organisation's certificate (an unlisted company, a waiver, a sponsor or another supporter
  variant, a person's supporter certificate, a revoked or superseded Entitlement, an Entitlement with
  any other `disclosure` or no log position) and a steward's still answer `404 artifact_not_found`, and
  the `404`'s description says which. Two examples are added to the `200`, `entitlement` and
  `entitlementExpired`. Push this file before the website's edge change, whose specs read `badge.v1`'s
  new further example from the published spec. `check:openapi-examples` validates 69 examples (67
  before).

### 1.13.1 — unreleased (2026-10-21; ops decision D73 item 1, the certificate log mirror plan's slice 4) — wording only

- Patch: `getCtCheckpoint`'s description said the checkpoint is mirrored into a public git repository
  "where the commit history is an independent medium we do not control the timestamps of". It is not.
  The repository is ours, and its commit dates are written by the mirror's own workflow, so they prove
  nothing about time. What lies outside the Association's control is Software Heritage's archive of the
  repository (D73 item 1), and Software Heritage's visit date, which the mirror records beside each
  checkpoint, is the independent clock. The description now says so, as the mirror repository's own
  README does. No operation, status code, cache class, error code, schema member or enum value moved.
  The description does not gate the website's tests, so the order of pushes does not matter for them.
  `check:openapi-examples` validates the same 69 examples.

### 1.14.0 — unreleased (2026-10-22; ops decisions D150, D151 and D154; design `design/readme-kit-2026-10-15` §3.5 and §6.2, slices W3 and C1) — **pre-release** change under versioning policy 5

- Minor, and **pre-release**: `getRepositoryBadge` names the README cards, which the edge has drawn under the same route
  since the kit's slice W2, behind a switch. No operation, status code, error code, schema member or enum value moved:
  the `badgeFile` parameter's pattern and description name the twelve card suffixes, the description says what a card
  draws, and the `200` response gains the cards' two cache lines.
- Twelve names per repository, `{nodeId}-(top|showcase)(-picture|-noicon)?(-dark)?.svg`: the top form (440×84, for the
  top of a README) and the full card (440×255, or 440×233 without its line on contributor certificates, for a README's
  License section), each with Purpose Source's mark, the repository owner's GitHub picture or no icon, light and dark.
  A card says what the badge decides, from the same two reads: a registered repository's card draws its owner and name
  from its registry record, the licence's name, and on the full card the licence's version and the month it became
  registered; a suspended, quit or delisted repository, an outage and a registered repository whose record cannot be
  read get the slim neutral strip; an unknown id gets the strip "Shows here once this repository is registered", at
  `200`. The owner's picture is fetched by the edge from GitHub by the record's owner id and embedded; the card is drawn
  without it when GitHub does not give it or the owner objected. The mark stands only beside the words "Purpose Source
  License" (D151 item 2), the one exception the description now states to the text-only rule of the repository's
  badges. The cache lines are the badge's, except the unknown strip's `max-age=60, s-maxage=60` and, for a card drawn
  without what it should show, `max-age=300, s-maxage=300` (design §3.5).
- **Where the deployment's README card switch is off, as production's is, a card name is read as before the cards
  existed**: as the flat badge of a node id that ends in the card's suffix, `not registered` for an id in the current
  form and `400 invalid_repo_id` for a legacy one. The description says so, and so does the phase list in
  `info.description`. Nothing writes a card before its deployment serves them: the adoption pull request's README kit
  and both badge kits follow the same switch.
- The badge kit's golden, `examples/repo-badge-kit.v1.json`, names them in the same release (design §6.2: one
  coordinated step). `input` gains `nameWithOwner`, which the card's alt text names, and `kit` gains `readme`: per form,
  `top` and `showcase`, its three icons' light and dark addresses (`mark`, `picture`, `noicon`; `url`, `darkUrl`) and
  `section`, the marked part the adoption tool writes for it, with Purpose Source's mark and the contributors' line,
  byte for byte, its fingerprint included, so a part pasted by hand is one the tool knows as its own. The dashboard's
  kit and the registry page's are held to it member for member, and each offers the README card only where its
  deployment's edge serves the cards. The website's and the platform's halves read the golden from this repository's
  main, so the three land together, this file first. `check:openapi-examples` validates the same 69 examples.

### 1.15.0 — unreleased (2026-10-22; FS-08 §11 and its dated note of 2026-09-26; the go-live backlog's GLB:1067, PS-2080) — **pre-release** change under versioning policy 5

- Minor, and **pre-release**: the `Jwks` component refuses key sets it admitted, so a published contract tightens. No
  operation, status code, cache class, error code, schema member or enum value moved.
- **A production key states its standing**: every `psn-prod-` key now REQUIRES `psn:status` and `psn:validityWindow`
  (`allOf`), a key states both or neither (`dependentRequired`), and a `retired` or `compromised` key states where its
  window ends. Every public verifier already refuses each of these, every producer already writes them, and every key
  set published so far (the committed production set, the platform's, the sample plane's test keys stating neither)
  still validates. The two `psn:` members and `notAfter` gain descriptions, the last with the compromised key's reading
  as the published verifiers apply it.
- **The verdict**: `getJwks` describes how a verifier judges a signature against the set, in the verifiers' order, with
  every code, `typ_unknown` among them: a token whose protected-header `typ` no contract dates cannot be placed in a
  window, so its signature is not accepted and nothing is asserted either way. The codes and their classes, and the
  claim each `typ` is dated by, are `jwks.v1.json`'s `x-psn.keyVerdict`. `getSandboxJwks` says the same rule applies.
  A compromised key's token dated at or after its `notAfter` is step 4's `signed_after_compromise`, never step 3's
  `signed_after_window`, as the website's `key-window.mjs` decides it.
- `schemas/jwks.v1.json` (new) is the component as a file; `check:jwks` holds the two equal. The component's members,
  constants and kid pattern did not move, so the website's tests that hold its readers to the component
  (`tests/unit/jwks.test.mjs`) and its plane gate stay as they are; the platform validates its rendered set against the
  same component. One example is added to `getJwks`'s `200`, `afterCompromise`, and `check:openapi-examples` validates
  70 examples (69 before).

### 1.16.0 — unreleased (2026-10-23; ops decision D182 item 1 and its dated note of 2026-10-23T20:55Z, CW-49) — **pre-release** change under versioning policy 5

- Minor, and **pre-release**: `getCertificateBadge` answers two kinds of record differently from what
  1.13.0 described, so documented responses change. No operation, status code of an operation, cache
  class, error code, schema member, enum value or example moved; `badge.v1` 1.3.0 documents the
  messages. The edge has read a `supporter` certificate's revocation so since website `068e68d`
  (CW-49's website half), and draws the kit's form with CW-49's website follow-up; this release
  makes the description true of both.
- **A company's paid certificate is no erasure.** "Any certificate whose record was erased (a
  revocation at the subject's request, whatever the certificate's class)" now reads: a record revoked
  at the subject's request (`subject-request`) of any type but `supporter`. A person's erasure (a
  contributor's, a steward's, a waiver's) still answers the `not found` badge, the same bytes as an
  unknown id. A company's paid certificate (`supporter`) revoked under that class, which commerce
  writes at a full refund or an upheld chargeback (ops decision D90's dated note of 2026-10-23),
  reads as revoked, as its verify page does.
- **A listed company's revoked Entitlement says `{lane} Entitlement · revoked`**, whatever its
  revocation class, instead of `404`: kit-1's own badge words (its `{status}` is valid, expired or
  revoked), drawn as the two company rows are, its card `Purpose Source` over the same words and the
  live line. Its verify page says "Revoked on {date} ({class})", so the badge claims no more than the
  page. An unlisted company's certificate, revoked or not, and a listed company's superseded
  Entitlement still answer `404 artifact_not_found`, and the `404`'s description says which, and
  which records are erased.
- The description does not gate the website's tests, so the order of pushes does not matter for
  them. `check:openapi-examples` validates the same 70 examples.

### 1.17.0 — unreleased (2026-10-24; `fees-account-statement.v1` 1.0.0, FS-00 §6.2's dated note of 2026-10-22)

- Additive, a minor bump like 1.4.0: one new GET operation serves the artifact `fees-account-statement.v1` 1.0.0
  describes, and nothing that existed moved. `getFeesAccountStatement` at `/v1/fees-account/{month}.json` answers
  `fees-account-statement.v1`. The plane path is `/fees-account/{YYYY-MM}.json`, outside `ledger/`, as the designations
  summary's is; FS-00 §6.2's note of 2026-10-22 adopted it and named this route, and the platform's index build writes it,
  with its purge naming the edge path.
- `x-psn-phase: P-M3`, and the phase list in `info.description` says so: the producer is the platform's index build, and a
  month whose statement no run has written answers `404`. A new tag, `fees-account`, because the statement is neither the
  ledger nor the allocation key.
- Cached 300 s, the designations summary's class: a locked month's document is regenerated in two cases (a line the bank
  delivers after the lock, a first class after the lock), and a `404` read before a month's first statement is not held
  for longer than that.
- The description says what the schema says and nothing more: the balances and the lines that bridge them, one document
  per locked month from the account's opening month, a month without movement included, the withheld months and the
  document a month withheld after its publication keeps, the two cases that change a document, `generatedAt` as the
  document's own instant, never shrinking, and nothing that identifies a payer or a natural person. *(Amended in place
  on 2026-10-25, 1.17.0 being unreleased, with `fees-account-statement.v1` 1.0.0's balances (PS-2299): as first written it
  said one document per locked month with a booked line, and that until the balances joined the production plane
  published no month's statement and every month answered `404` there. The `lateLine` example gained the four members.)*
- Errors: `404` for a month with no document, `429`, and `503`, as the designations summary's.
- The one example, `lateLine`, is `examples/fees-account-statement.v1.late-line.example.json`, copied member for member:
  `check:openapi-examples` validates 71 examples (70 before).
- `.redocly.lint-ignore.yaml` (new) ignores one problem, at one pointer: Redocly's `struct` rule on the schema's
  personnel rule, `then: false` (`#/$defs/line/allOf/1/then`), which `lint:openapi` reaches now that a route references
  the schema. JSON Schema 2020-12, OpenAPI 3.1's dialect, admits a boolean schema there, and Redocly types `then` as an
  object only. The schema is unchanged, `struct` stays on everywhere else, and the file says why.

### 1.17.1 — unreleased (2026-10-26; `vesting-snapshot.v1` 1.0.0, FS05-061, PS-1921)

- Wording only; no operation, status code, cache class, error code, schema member or example moved. `getJwks`'s step 3
  names the fourth family a reader holding only the token can date: `psn-vesting+jws`, a vesting snapshot, dated by
  `generatedAt`, the second it was signed (`vesting-snapshot.v1`), written in the short form of the media type, as
  RFC 7515 §4.1.9 allows and its signer writes it. Until now such a token was `typ_unknown`. `jwks.v1` 1.1.0 lists the
  same row in `x-psn.keyVerdict`, and `check:jwks` holds the two to each other. `check:openapi-examples` validates the
  same 71 examples.

### 1.18.0 — unreleased (2026-10-26; ops decision D90 item 5, FS-00 §6.4's dated note of 2026-10-26; GLB:916, PS-2067)

- Additive, a minor bump: the `Jwks` component's `psn:status` enum gains `pending`, a key published ahead of its
  cut-over and entitled to sign at no instant. No operation, status code, cache class, error code or schema member moved,
  and every key set the component admitted it still admits. The component's description gains a paragraph saying what
  the value means, and `psn:status`, `psn:validityWindow` and `notAfter` say how a pending key's window reads.
- `getJwks` step 4: a `pending` key accepts nothing; a token under it that reaches the step is `key_pending`, in the
  key-set class, because the platform signs only under the active key and the current set settles a token judged
  against an older one. `jwks.v1` 1.2.0 publishes the code in `x-psn.keyVerdict`; `check:jwks` holds the two together.
- One example is added to `getJwks`'s `200`, `rotationSoak`: a week before a scheduled cut-over, the next key published
  and pending. `check:openapi-examples` validates 72 examples (71 before).
- The website's tests read the component's members, constants, kid pattern and source enum, none of which moved; the
  platform validates its rendered set against the component, and a wider enum refuses nothing it rendered.
- Wording: the component's description said `schemas/jwks.v1.json` "(1.15.0)", which read as that file's version (it is
  1.2.0 now); it means the file has been this component since this description's 1.15.0, and now says so.

### 1.19.0 — unreleased (2026-10-27; the orchestrator's decision of 2026-10-27 on the CW-47 B follow-up, platform `c38d22f7`; ops decision D71 item 4, PS-2007) — **pre-release** change under versioning policy 5

- Minor, and **pre-release**: `getCertificateBadge` answers a superseded certificate whose record
  names no successor with a word of its own, so a documented response changes. No operation, status
  code of an operation, cache class, error code, schema member, enum value or example moved;
  `badge.v1` 1.4.0 documents the message.
- **`replaced`** for a superseded certificate whose record names no successor (`supersededBy` absent
  or null: since platform `c38d22f7` the record leaves it out when the certificate that replaced it,
  or a later one in its line, was withdrawn by its holder or has no public record), in the colour of
  `updated, see new`. Its verify page links no successor (website `3bdffa7`), and `updated, see new`
  would send the reader to one. A record that names its successor still says `updated, see new`, in
  the same bytes.
- **Wording, `getCtCheckpoint`:** "Published monthly" now reads "Published monthly, and for each batch
  that records a waiver" (ops decision D71 item 4; the platform's `ct-publish` signs one checkpoint per
  run for every batch recorded since the last, PS-2007). No status code, cache class or example moved;
  `ct-checkpoint.v1` 1.0.1 says the same of the payload.
- The website's tests read this file's status codes for the badge and card routes, which did not
  move, and validate badge bodies against `badge.v1`, which admits both words, so the order of pushes
  does not matter for them. `check:openapi-examples` validates the same 72 examples.

### 1.20.0 — unreleased (2026-10-28; ops decision D65 item 5, FS-00 §6.3's dated note of 2026-10-28; GO-LIVE list 3 item 1.4, L3-10, PS-1913)

- Additive, a minor bump: one operation, `postWaiverCertificateCoverage`, at
  `POST /v1/coverage/waiver-certificate`, with two components, four error codes and nine
  examples. No other operation, status code, cache class, schema member or example moved, and
  `getCoverage`, `postCoverage`, `CoverageResponse` and `cov-v1` are unchanged.
- **Why.** D65 item 5 asks, before the first masked waiver, that "the coverage check works from
  the company's own certificate". A masked waiver's public entry carries no name and no domain
  (D66 item 3), and stops carrying the company id (PS-2205, the orchestrator's word of
  2026-10-21 on L2.3-03), so `cov-v1`, which matches a waiver by `beneficiary.coId` or a verified
  domain, cannot reach it. The certificate the company holds names the waiver
  (`factRefs.wvrId`), and the waiver's entry names the certificate (`record.certId`, and the log
  entry at `record.issueSeq` whose `h` is its SHA-256, `waiver.v1` 1.3.0).
- **The request** is the certificate, in its compact serialisation (`application/jose`) or its
  flattened JSON serialisation (`application/jose+json`, RFC 7515 §7.2.2), told apart by the
  first character, at most 16384 bytes. POST only and never cached: a certificate names its
  company, so it never travels in a URL.
- **The checks**, in order: a waiver certificate in the certificate profile; its signature under
  the key its `kid` names in `/jwks.json`, judged by `getJwks`'s key-window rule at its `iat`;
  the repository's published record; the waiver entry tied to the certificate (`record.certId`
  and the log's `issue` entry where the entry carries `record`, `beneficiary.coId` where it
  carries one); and `cov-v1`'s test for a waiver in force (FS-10 §4.3 step 2). The
  certificate's own `period` is not read (CERT-041), nor is the company's entitlement record:
  the answer is the waiver's.
- **The log** is read at `ct/{n}.json`, and at `ct/latest.json` when that copy does not reach
  `record.issueSeq`: the open segment grows in place at its number, and a copy of it can
  predate an entry the waiver document already names. A log that, as read, does not reach the
  entry yet is `503 artifacts_unavailable`, never `cert_not_in_ct_log`, which is kept for an
  entry at `issueSeq` that is not this certificate's issue entry. An entry published before
  recording (development planes only) is tied by `beneficiary.coId` alone, and is answered `no`
  under a key published `compromised`, because only the log shows such bytes were issued.
- **The answer binds to the bytes sent.** It is about the company the presented certificate
  names, which the client reads from the bytes it sent (`basis.certificate.jwsSha256`); the
  route does not establish who presented them.
- **The answer**, `WaiverCertificateCoverageResponse`: `yes-via-waiver` or `no`, with the words
  of `CoverageResponse` where they mean the same (`answer`, `basis.repo`, `basis.waiver.wvrId`
  and `grantedAt`, `basis.note`, `asOf`, `proof` of type `waiver-record`), and
  `basis.certificate` (`cid`, `jwsSha256`, `kid`, and `keyWarning` for a certificate signed
  before its key's compromise) in place of `basis.company`. It names no company: everything in
  it is on the public waiver entry or in the log. `basis.waiver` may carry `revokedAt` and
  `withdrawnAt`, `waiver.v1`'s words.
- **The refusals**, each a new code in `ErrorEnvelope`: `malformed_certificate` (`400`),
  `payload_too_large` (`413`), `certificate_invalid` (`422`, the token's fault: the verify
  page's INVALID) and `certificate_unverifiable` (`409`, the key set's fault: its CANNOT
  VALIDATE). Two existing codes answer here too: `cert_not_in_ct_log` (`409`) for a
  certificate whose bytes the log did not record where the entry says, and
  `repo_not_registered` (`404`), as `cov-v1` answers a waiver for a work with no record.
- `x-psn-phase: P-M3`, as `getCoverage`; the phase list in `info.description` names both
  coverage endpoints.
- **Vectors:** `coverage/waiver-certificate-vectors.json` (new), 40 vectors over real
  certificates signed with the published fixture key `psn-dev-2026-1`: a named and a masked
  waiver (with and without `coId`), both serialisations, a certificate whose period ended, a
  revoked, a withdrawn and a recording waiver, the recording and revocation boundaries, a
  retired, pending and compromised key on both sides of its window, an unknown and an
  ambiguous `kid`, a forgery, a hash the log did not record, an older copy of the open segment
  read past at `ct/latest.json`, a log that does not reach the entry yet, an entry naming
  another certificate or organisation, an entry published before recording (tied by its
  company id, and not under a compromised key), a repository with no record, the size bound on
  both sides, and six malformed bodies, a validly signed supporter certificate among them.
  `npm run check:certificate-vectors` (new, in `npm test`) validates each fixture against its
  schema, each payload against `certificate.v1`, each signature, and each expected answer
  against the component, and fails on an answer that names a certificate's subject. The
  website's `workers/edge/test/waiver-certificate.test.ts` drives every vector through the
  route, and its `scripts/waiver-certificate-vectors.mjs` writes this file.
- `check:openapi-examples` validates 81 examples (72 before).

### 1.21.0 — unreleased (2026-10-30; the orchestrator's promise to the operator of 2026-10-30, "a first publish should wait for its own card"; design PROFILE-PAGE-2026-10-06 §3.4, §4.8 and correction 4)

- Additive, a minor bump: `PageVersion` gains one optional, nullable member, `card`, and
  `getContributorPageVersion` gains one example. No operation, status code, cache class, error
  code or other member moved; the route stays `no-store` and still names nobody.
- **Why.** Publishing never waits for the render job (the design's correction 4, which stands):
  index-build writes the page document at once, asks the render job for the page's card, and
  names the drawn files in the document (`contributor-page.v1` `card.h16`) on a later run, a
  minute or two on. Until then the page's `og:image` is the site's generic card, and a link
  shared in that window keeps the generic card in that message's preview. The dashboard could
  not tell the person: it polled this route for `versionId` alone, and nothing it reads said
  whether the card was drawn. The wait therefore lives in the dashboard, which keeps asking
  after the version appears, for at most five minutes from the publish, says until then that
  the link preview is being drawn, and shows the page's own card once `card` names it.
- **What it carries.** The first eight hex characters of the served document's `card.h16`: the
  `v` of the page's `og:image` address (`/cards/p/{pid}-og.png?v={card}`, design §4.8), the one
  value `getContributorPageCard` admits; `null` while the document names no card. Nothing new
  is disclosed: the page's own head carries the same characters for anyone who reads it, and
  they date nothing. The `v` parameter's description names the member.
- **Optional, on purpose.** An edge older than 1.21.0 answers without `card` (production's,
  until the website's next release), and a reader takes the absence as saying nothing about the
  card: the dashboard then behaves exactly as before. So this file may land before the edge
  that sends the member, and must: `PageVersion` is closed (`additionalProperties: false`), and
  the website's edge test validates the route's body against it from a spec checkout. Push this
  file first.
- The route's `200` gains the example `cardNotDrawnYet` (the anonymous example page's `pid` and
  `versionId`; its document names no card), and `published` gains `card` `78169a78`, the named
  example page's. `check:openapi-examples` validates 82 examples (81 before).
- `coverage/waiver-certificate-vectors.json` moves its `specVersion` to `1.21.0`, as
  `check:certificate-vectors` holds it to this file's `info.version`; no vector, certificate or
  answer moved. The website's `scripts/waiver-certificate-vectors.mjs`, which writes that file,
  says `1.21.0` too (website branch `orc-og-wait`), so a run of it still writes these bytes.

### 1.22.0 — unreleased (2026-10-30; `transfers.v1` 1.0.0, FS-00 §6.2's dated note of 2026-10-30, ops decision D64 item 1; L3-02's follow-up, PS-2585)

- Additive, a minor bump like 1.17.0: one new GET operation serves the artifact `transfers.v1` 1.0.0 describes, and
  nothing that existed moved. 1.21.0 is the version route's `card`, so this route takes the next number.
  `getTransfersRecord` at `/v1/transfers/{month}.json` answers `transfers.v1`. The plane path
  is `/transfers/{YYYY-MM}.json`, outside `ledger/`, as the fees account's statement's is; FS-00 §6.2's note of 2026-10-30
  adopted it, and the platform's index build writes it, with its purge naming this route.
- `x-psn-phase: P-M3`, and the phase list in `info.description` says so: the producer is the platform's index build, and a
  month whose record no run has written answers `404`. A new tag, `transfers`, because the record is neither the ledger,
  whose export names the frozen document it links to, nor the fees account's statement, whose debit lines it dates.
- Cached 300 s, the fees account's statement's class: a month's record is rewritten when one of its transfers is executed
  or comes back or a receipt arrives, and a `404` read before a month's first record is not held for longer than that.
- The description says what the schema says and nothing more: one row per listed recipient the month's allocation gave a
  share to, the link to the frozen cost-support document by the SHA-256 of its bytes, one document per locked month with an
  executed transfer and never before the month's export, the months with no document and the document a month withheld
  after its publication keeps, the three cases that change a row, `generatedAt` as the document's own instant, and nothing
  that names a person or an account. It says what the schema's case that `generatedAt` cannot date means for a client: a
  return, or a receipt dated before something the document already shows, changes the bytes and the `ETag` without moving
  `Last-Modified`, so a client polls with `If-None-Match`, as this description's introduction already asks.
- Errors: `404` for a month with no record, `429`, and `503`, as the fees account's statement's.
- Two examples: `firstPublished` is `examples/transfers.v1.example.json` and `regenerated` is
  `examples/transfers.v1.returned.example.json`, each copied member for member, so the route shows one month's record as
  first published and as regenerated. `check:openapi-examples` validates 84 examples (82 before).
- `coverage/waiver-certificate-vectors.json` names this version, `specVersion` 1.22.0, as `check:certificate-vectors`
  requires of it. No vector, certificate or key set moved, and the website's generator
  (`scripts/waiver-certificate-vectors.mjs`, which names the same version) writes the same bytes.
- The website's edge serves the route (its allow-list, the same 300 s on the response and on the mirror read, the public
  family and the `artifacts` rate-limit class). Its tests do not read this file, so the order of pushes does not matter
  for them.

### 1.23.0 — unreleased (2026-11-01; the verify page's skeptic of 2026-11-01 and its second round, website PRs 179 and 180 and branch `orc-verify-round2`) — **pre-release** change under versioning policy 5

- Minor, and **pre-release**: caching classes move, and one route stops promising what the log never did. No operation,
  status code, error code, schema member or body example moved.
- **`getCtSegment` serves the open segment too.** It said "One closed transparency-log segment" and "Cached 86400 s". The
  producer has always written the OPEN segment at its number as well, rewriting it there on every append until it
  closes at ten thousand entries (`ct-segment.v1`, FS08-111), so the route never served closed segments alone, and an
  edge that held every number a day held the open one a day behind the log: a certificate logged since then read as
  not yet logged to a reader of `/ct/{n}.json` (the verify page, the log's mirror, anyone checking by hand). Since
  website PR 180 the edge answers the open segment at its number as it answers `/ct/latest.json`, 300 s, and a closed
  one 86400 s, telling them apart by the segment's own entry count, with no second read. The summary, the description
  and the `200` say so, and that a numbered segment is to be kept as immutable only once it is closed. It is the
  segment `/ct/latest.json` serves, without the `closed` and `generatedAt` members the producer never writes into a
  numbered segment, whose bytes the next segment hashes. Pre-release because a reader that took the old words at
  their face and kept every numbered segment for good would now be wrong about the open one.
- **A browser's lifetime, stated.** `info.description` says that every document a cache may keep states `max-age=0`
  beside the shared caches' `s-maxage`, the "Cached" time each route gives: a browser keeps its copy and asks again
  before each use, answered `304` while nothing changed. With a `Last-Modified` and no `max-age`, a browser may keep a
  document by heuristic for about a tenth of its age (RFC 9111 §4.2.2): a certificate's record a month old for three
  days, past its revocation. The edge states it on every document of the read plane since website PR 180, and on the
  coverage answer from `orc-verify-round2`, so `getCoverage`'s `200` says so and its `Cache-Control` example is
  `public, max-age=0, s-maxage=300`: its 300 s in shared caches are the whole of the five-minute propagation bound,
  and a browser adds nothing to them.
- `getBadge` states its browser time, five minutes (`max-age=300`), as the certificate and repository badges and the
  cards already do, beside its shared lines, which do not move (3600 s, `stale-while-revalidate` 24 h, `stale-if-error`
  7 days): the badge names a repository and nobody. Its `200` gains the `Cache-Control` header those badges declare.
- `coverage/waiver-certificate-vectors.json` names this version, `specVersion` 1.23.0, as `check:certificate-vectors`
  requires of it. No vector, certificate or key set moved. The website's generator (`scripts/waiver-certificate-vectors.mjs`,
  which names the same version on `orc-verify-round2`) writes this file again but for its ES256 signatures, which it
  makes anew on every run, and the hashes taken over them.
- Nothing mirrors this file byte for byte. The website's tests read its status codes and components, none of which
  moved, so the order of pushes does not matter for them; land this before the website's edge change all the same, so
  the description says what that edge does from its first deploy. `check:openapi-examples` validates the same 84
  examples.

### 1.24.0 — unreleased (2026-11-02; `transfers.v1` 1.1.0, ops decisions D64 item 1 and D177 items 2 and 3) — **pre-release** change under versioning policy 5

- Minor, and **pre-release**, with the record it serves: `getTransfersRecord` answers `transfers.v1` 1.1.0, whose
  `transferred` row must now carry what it paid and its charges. No operation, status code, error code, cache class or
  parameter moved, and the route still names nobody.
- The description says what 1.1.0 adds: a share held back, with its day and one of four generic grounds, never the cause
  behind it (a recipient struck from the List after the month's close reads `struck (Art. 7 Abs. 6)`, ops decision D177
  item 3); and on a transfer, what it paid in the currency of the recipient's account and at which rate, its charges as
  its debit line booked them, and the mark «Einzelauslösung». A row now changes in five cases: a share held back or its
  hold ending, and an attempt prepared or abandoned, are among them, the last a case 1.22.0's description did not name. A
  return, an abandoned attempt and a receipt dated earlier are the changes `generatedAt` cannot date, so they move the
  `ETag` and not `Last-Modified`; the end of a hold, dated by the attempt whose preparing ends it, moves both. A share
  whose recipient is struck is never said to be owed again. The tag `transfers` says the same in brief.
- The two examples follow `transfers.v1`'s, member for member: `firstPublished` with the 1 December run released by one
  board member alone and two transfers paid in EUR and GBP, and `regenerated` with the returned transfer's share held back,
  `transfer returned`. `check:openapi-examples` validates the same 84 examples.
- `coverage/waiver-certificate-vectors.json` names this version, `specVersion` 1.24.0, as `check:certificate-vectors`
  requires of it. No vector, certificate or key set moved, and the website's generator (`scripts/waiver-certificate-vectors.mjs`,
  which names the same version in the website's change beside this one) writes these bytes again, byte for byte.
- The website's edge tests do not read the route's examples, so the order of pushes does not matter for them.

### 1.24.1 — unreleased (2026-11-07; `stats.v1` 1.4.0, ops decisions D84 item 1 and D201 item 2) — examples and wording only

- A patch: no operation, status code, error code, cache class, parameter or schema reference moved. `getStats` answers
  `stats.v1` by `$ref`, which 1.4.0 changes in place.
- `getStats`'s two examples, `preLaunch` and `launched`, write the money figure under its new name, `routedMinor`, and `cur`
  `USD`, the fees account's currency, which the counter names before the first transfer. They wrote `chfRoutedMinor` and
  `CHF`. The description names the third state `post-first-transfer`, the money figure's member and its currency, and says
  that a zero is never rendered, where it said "CHF 0". `check:openapi-examples` validates the same 84 examples.
- `coverage/waiver-certificate-vectors.json` names this version, `specVersion` 1.24.1, as `check:certificate-vectors`
  requires of it. No vector, certificate or key set moved; the website's generator (`scripts/waiver-certificate-vectors.mjs`)
  names the same version in the website's change beside this one, so it writes these bytes again, byte for byte.

### 1.25.0 — unreleased (2026-11-08; `cost-support.v1`'s path, FS-00 §6.2's amendment note of 2026-11-05; the go-live backlog's GLB:95, PS-2040)

- Additive, a minor bump like 1.22.0: one new GET operation serves the artifact `cost-support.v1` describes, and nothing
  that existed moved. 1.24.1 is the counters' new names, so this route takes the next number.
  `getCostSupportDocument` at `/v1/ledger/{month}.cost-support.json` answers `cost-support.v1`: each locked month's
  frozen document, at the plane path `/ledger/{YYYY}-{MM}.cost-support.json` beside the month's export, which
  `cost-support.v1` 1.6.1's `x-psn.artifactPath` states and FS-00 §6.2's note of 2026-11-05 adopted. The platform's index
  build writes it, and its purge already names this route.
- Under the `ledger` tag, inside the ledger's own family, because the document sits beside the month's export, which names
  it; the tag's description now says so. `x-psn-phase: P-M3`, and the phase list in `info.description` says so too: the
  producer is the platform's index build, and a month whose document no run has published answers `404`.
- Cached 300 s, the allocation keys' class, not the export's day: the document is written once, but an open month has none,
  and a `404` read before a month's lock is not held for longer than that.
- The description says what the schema and the producer line say and nothing more: the bytes the lock froze, never edited,
  archived before the month's export and published verbatim once the month is archived; the export's
  `batch.costSupportSha256` and the transfers record's `costSupportSha256` name the document by the SHA-256 of its exact
  bytes, so a reader hashes the bytes served, never a re-serialisation of them; the months with no document; and a
  published document that is never rewritten, so its `ETag` never moves.
- Errors: `404` for a month with no document, `429`, and `503`, as the transfers record's.
- One example: `creditMonth` is `examples/cost-support.v1.credit-month.example.json`, copied member for member, the
  document whose exact bytes `examples/ledger-export.v1.credit-month.example.json` and both transfers examples name by their
  SHA-256, so the route shows the document `getTransfersRecord`'s examples link to. `check:openapi-examples` validates 85
  examples (84 before).
- `coverage/waiver-certificate-vectors.json` names this version, `specVersion` 1.25.0, as `check:certificate-vectors`
  requires of it. No vector, certificate or key set moved, and the website's generator (`scripts/waiver-certificate-vectors.mjs`,
  which names the same version in the website's change beside this one) writes these bytes again, byte for byte.
- The website's edge serves the route: its allow-list, and the same 300 s on the response and on the mirror read. The
  `/v1/ledger/` family and the `artifacts` rate-limit class carry it already. The edge's tests do not read this file's
  routes, so the order of pushes does not matter for them.

### 1.26.0 — unreleased (2026-11-10; FS08-104, the go-live backlog's GLB:1067: "a reference from each key"; PS-2080)

- Minor, additive: the `Jwks` component's key entry gains a member, `psn:incidents`, on a compromised key only: the paths
  of its incident lists, as `jwks.v1` 1.3.0 describes. `afterCompromise` names its list, and `getJwks`'s verdict tells a
  reader warned about a compromised key's token to check the lists the key names. No operation, status code, cache class
  or error code moved, and `check:openapi-examples` validates the same 85 examples.
- `coverage/waiver-certificate-vectors.json` names this version, `specVersion` 1.26.0, as `check:certificate-vectors`
  requires of it. No vector, certificate or key set moved, and the website's generator (`scripts/waiver-certificate-vectors.mjs`,
  which names the same version in the website's change beside this one) writes these bytes again, byte for byte.
- **The website's key-set readers move with it.** Its tests hold the members a published entry may carry
  (`src/lib/key-window.mjs` `PUBLISHED_KEY_MEMBERS`) to this component's key members (`tests/unit/jwks.test.mjs`), and
  its build gate, its production edge and its live check refuse an entry carrying any other member. So that list gains
  `psn:incidents` in the same step, right behind this file (with `COMMITTED_KEY_MEMBERS`, which
  `tests/unit/key-window.test.mjs` holds to it), or the website's unit suite fails at its next run against this
  repository's main. The platform's renderer emits the member already (`ArtifactRenderer.Trust.cs`,
  from the incidents migration `0121` records), and its artifact tests validate the rendered set against this
  component, the compromised key's lists included, unchanged.

### 1.26.1 — unreleased (2026-11-10; `ledger-chain.v1` 1.2.1, the orchestrator's answer of 2026-11-06T19:15Z on PS-2032, point 4; PS-2773) — examples only

- A patch: no operation, status code, error code, cache class, parameter or schema reference moved. `getLedgerChain`
  answers `ledger-chain.v1` by `$ref`, whose 1.2.1 says which months the chain lists.
- `getLedgerChain`'s `genesis` example listed no month (`months: []`). Before the ledger's first row both producers list
  the current month alone, so the example now does, in the members and order of `oneMonth`'s entry: `2027-05`, the
  month of its `generatedAt`, with the digest of no rows (`4f53cda1…`, the SHA-256 of `[]`), the genesis head,
  `rowCount` 0, `locked` false, `lockedAt` null and its export's address. Its summary and every other member are
  unchanged. `check:openapi-examples` validates the same 85 examples.
- `coverage/waiver-certificate-vectors.json` names this version, `specVersion` 1.26.1, as `check:certificate-vectors`
  requires of it. No vector, certificate or key set moved; the website's generator (`scripts/waiver-certificate-vectors.mjs`)
  names the same version in the website's change beside this one, so it writes these bytes again, byte for byte.

### 1.27.0 — unreleased (2026-11-16; `transfers.v1` 1.2.0; PS-2945) — **pre-release** change under versioning policy 5

- Minor, and **pre-release**, with the record it serves: `getTransfersRecord` answers `transfers.v1` 1.2.0, whose `status`
  gains `paid-without-signoffs`. No operation, status code, error code, cache class or parameter moved, and the route still
  names nobody.
- The description says what 1.2.0 adds: a share paid by a debit made before two people had signed it off, with the day
  that debit was booked and its line by the bank's reference, and no identifier, as the fees account's statement records
  the debit as an incident (`debit-without-signoffs`) and its line carries none; the share is owed no further transfer and
  is not a transfer as the Association's records make one. A row now changes in six cases, and the cache paragraph names
  the new one. The tag `transfers` says the same in brief.
- The route's two examples are unchanged; `check:openapi-examples` validates the same 85 examples.
- `coverage/waiver-certificate-vectors.json` names this version, `specVersion` 1.27.0, as `check:certificate-vectors`
  requires of it. No vector, certificate or key set moved; the website's generator (`scripts/waiver-certificate-vectors.mjs`)
  names the same version in the website's change beside this one, so it writes these bytes again, byte for byte.

### 1.27.1 — unreleased (2026-11-18; `transfers.v1` 1.3.0; PS-3181) — **pre-release** change under versioning policy 5

- Patch: wording, with the record it serves. `getTransfersRecord` answers `transfers.v1` 1.3.0: a locked month with a share
  paid before two people had signed it off has a document though none of its transfers was executed, and such a share
  stays so until that debit's return is recorded, when it is owed again. The route's description and the tag `transfers`
  say so. No operation, status code, error code, cache class, parameter or example moved.
- `coverage/waiver-certificate-vectors.json` names this version, `specVersion` 1.27.1, as `check:certificate-vectors`
  requires of it. No vector, certificate or key set moved; the website's generator (`scripts/waiver-certificate-vectors.mjs`)
  names the same version in the website's change beside this one, so it writes these bytes again, byte for byte.

### 1.27.2 — unreleased (2026-12-02; `ledger-export.v1` 1.9.0's header rule; PS-337) — examples and wording only

- A patch: no operation, status code, error code, cache class, parameter or schema reference moved. `getLedgerMonthCsv`'s
  `intakeOnly` example carried only the members its one row has, 24 columns. Since `ledger-export.v1` 1.9.0 the CSV twin's
  header is `$defs.exportRow`'s members in their order, the five credit-month columns only on a month whose export says
  `poolBasis` `credit-month`, and both producers write it so: a month like this one has 35 columns, and a member a row does
  not carry is an empty cell. The example now carries the 35, the eleven its row does not carry empty (`ppSnapshotId` to
  `note`, and `monthDigest`). Every cell its row carries is unchanged, and so is the JSON twin. The media type's description
  says the header rule.
- `check:openapi-examples` now holds every `text/csv` example to the JSON example of the same name at its twin route. A CSV
  example's schema is `type: string`, so the validation passed any text, and nothing compared the two: the header is the
  contract's rule, one line per row in its order, each cell the row's member as text (empty where the row does not carry it,
  an object as its RFC 8785 text), quoted only where RFC 4180 needs it, no member of a row without a column, and every line
  keeps `ledger-row.v1`'s `dependentRequired`, so a rate travels with its source and day. A CSV example with no JSON twin of
  its name, or whose twin's contract has no header rule there, fails rather than passes. Each rule is held to planted cases
  in a pair of the script's own, refusals it must flag and admissions it must pass (two rows, a credit-month month, a row
  with no converted amount), never to the examples, so an example of any shape is judged by the rules alone; a deleted
  column is named.
- `coverage/waiver-certificate-vectors.json` names this version, `specVersion` 1.27.2, as `check:certificate-vectors`
  requires of it. No vector, certificate or key set moved; the website's generator (`scripts/waiver-certificate-vectors.mjs`)
  names the same version in the website's change beside this one, so it writes these bytes again, byte for byte.

### 1.27.3 — unreleased (2026-12-04; `ct-checkpoint.v1` 1.0.2; FS08-002's per-batch checkpoints, PS-3319) — wording only

- A patch: no operation, status code, error code, cache class, parameter, schema reference or example moved.
- **Wording, `getCtCheckpoint`:** "Published monthly, and for each batch that records a waiver (ops decision D71 item 4)"
  now reads "Published monthly, and for each batch of log entries of any kind (FS08-002, PS-3319; ops decision D71 item 4
  first asked it for the batches that record a waiver)". Since PS-3319 the platform's `ct-publish` signs one checkpoint per
  run for every entry, of any kind, appended since the last. `ct-checkpoint.v1` 1.0.2 says the same of the payload.
  `check:openapi-examples` validates the same 85 examples.
- `coverage/waiver-certificate-vectors.json` names this version, `specVersion` 1.27.3, as `check:certificate-vectors`
  requires of it. No vector, certificate or key set moved; the website's generator (`scripts/waiver-certificate-vectors.mjs`)
  names the same version in the website's change beside this one, so it writes these bytes again, byte for byte.

### 1.28.0 — unreleased (2026-12-05; FS08-110's dated note of 2026-12-03, URS §21 OPEN-37 answered; `ct-proof.v1` 1.0.0, `ct-checkpoint.v1` 1.1.0; PS-3321)

- Two routes, both answering `ct-proof.v1`. `getCtInclusionProof` is `/ct/proof/inclusion/{seq}.json`: the entry at `seq`
  in the tree of the first signed checkpoint that covers it. `getCtConsistencyProof` is
  `/ct/proof/consistency/{treeSize}.json`: from the checkpoint of `treeSize` entries to the next. Both are `404` while
  absent and cached for a day when present, since every version of either file is a valid proof.
- `getCtCheckpoint` gains the example `treeCheckpoint`, whose payload carries `treeSize` and `rootHash`. The component is
  unchanged: its `payload` references `ct-checkpoint.v1`, which admits the two members from 1.1.0.
- `coverage/waiver-certificate-vectors.json` names this version, as `check:certificate-vectors` requires of it. No vector,
  certificate or key set moved; the website's generator (`scripts/waiver-certificate-vectors.mjs`) names the same version
  in the website's change beside this one, so it writes these bytes again, byte for byte.

### 1.29.0 — unreleased (2026-12-06; the description says what the edge answers; PS-168, PS-2184, PS-475)

- Three routes the edge already serves gain their operations, each with its schema's own example document.
  `getCertificatePolicy` is `/certs/policy/latest.json` (`certificate-policy.v1`, cached an hour). `getPublishLog` is
  `/meta/publish-log.json` (`publish-log.v1`, five minutes). `getCtIncidentList` is `/ct/incident-{date}.json`
  (`key-incidents.v1`, a day; P-M3, and `404` for every date until a key is compromised).
- `ErrorEnvelope`'s `code` gains the five codes the edge answers with and the enumeration lacked: `route_not_enabled`
  (`404`, a route the deployment has not switched on) and `method_not_allowed` (`405`), the router's own answers;
  `invalid_query` (`400`), the change feed's answer to a `cursor` outside its grammar; and FS11-093's
  `origin_direct_denied` (`403`) and `service_degraded` (`503`), which only paths outside this document answer. The
  enumeration is now the edge's whole code space, the list `/v1/meta` publishes in `contracts.errorCodes`.
- Status codes the edge answers and the operations did not list: `404` on the artifact routes whose file may not be
  published yet, on the sandbox key set and on the change feed, and `429` on the artifact routes that are metered like
  every other. `NotFound` names `artifact_not_found` and `route_not_enabled`, with an example of each.
- Wording. The caching paragraph says that the `ETag` is taken from the artifact's bytes (it read as if it equalled
  `generatedAt`) and that `Last-Modified` comes with an artifact that states its `generatedAt`. The errors paragraph
  says how the router answers a route that is off, a method a route does not take, and a path that is no route. The
  apex paragraph names the aliases this host answers (`/v1/jwks.json`, `/v1/stats.json`, `/meta`) and says that
  `/registry.json`, `/transparency.json` and `/schedule.json` are the site's redirects, not this worker's routes.
- `coverage/waiver-certificate-vectors.json` names this version, as `check:certificate-vectors` requires of it. No
  vector, certificate or key set moved; the website's generator names the same version in the website's change beside
  this one.

### 1.30.0 — unreleased (2026-12-08; `ct-proof.v1` 1.1.0; PS-3857, PS-3927)

- Two routes, both answering `ct-proof.v1`. `getCtMonthEndProof` is `/ct/proof/month-end/{treeSize}.json`: from the checkpoint of
  `treeSize` entries to the smallest month's end above it, cached for a day as the other proof files are. `getCtLatestProof` is
  `/ct/proof/latest/{month}.json`: from the end of a closed month to the newest signed checkpoint, cached 300 s as
  `/ct/checkpoint-latest.json` is, since it is written again whenever a larger size is committed. Both are `404` while absent.
  Their examples are `ct-proof.v1.month-end.example.json` and `ct-proof.v1.latest.example.json`, and `check:ct-proof` holds them
  to those files.
- `coverage/waiver-certificate-vectors.json` names this version, as `check:certificate-vectors` requires of it. No vector,
  certificate or key set moved; the website's generator (`scripts/waiver-certificate-vectors.mjs`) names the same version in the
  website's change beside this one, so it writes these bytes again, byte for byte.

### 1.30.1 — unreleased (2026-12-11; wording only; `ct-proof.v1` 1.2.0; PS-4120)

- The two month-file descriptions state the walk's start as `ct-proof.v1` 1.2.0's one rule: from every pair held, the start
  included, the month's `latest/` file where it leads on, else `month-end/{treeSize}`, else `consistency/{treeSize}`. A
  reader who holds a closed month's end — the last included — takes its month's `latest/` file alone;
  `getCtMonthEndProof` stays two files at most from any other size older than the open month. No route, parameter, response
  or component moves.
- `coverage/waiver-certificate-vectors.json` names this version, as `check:certificate-vectors` requires of it. No vector,
  certificate or key set moved; the website's generator (`scripts/waiver-certificate-vectors.mjs`) names the same version in
  the website's change beside this one, so it writes these bytes again, byte for byte.

### 1.31.0 — unreleased (2026-12-13; the orchestrator's word of 2026-12-13T16:22Z on audit 7's EDGE-2; design PROFILE-PAGE-2026-10-06 §4.9; PS-4298, PS-4523) — **pre-release** change under versioning policy 5

- Minor, and **pre-release** (policy 5): what one request to `getContributorPageCard` is answered with changes in place. No
  operation, status code, cache class, error code, parameter, schema member or example moved: the `302` the route has listed
  since 1.6.0 gains a second case, and its `Location` header gains a description and widens from `uri` to `uri-reference`.
- **A public page asked with a `v` that is not its current one answers a `302` to the same file at its current `v`**,
  `no-store`: another value, an older card's, an empty one, or more than one, on any of the five files. It answered `200`
  with the neutral image, "This contributor page is not public", which is false of a public page: embedded anywhere, or
  fetched again after a new card by a link preview that kept the older card's address, it said so from this host. While the
  page's card is not drawn, every `v` gets the generic card, as a request without one does (1.6.0). **1.6.0's "a wrong `v`"
  among the neutral image's cases is withdrawn.** Those cases are an unknown, hidden, deleted or erased page, whatever its
  `v`, unchanged in bytes and headers, and both of the description's reasons for the image still hold: no embed shows a
  broken image, and no probe tells a withdrawn page from one that never existed. The redirect tells nothing new either: the
  same file asked without `v` already answers a public page's card, and the current `v` is in the page's own `og:image`.
- **The redirect.** Its location is a relative reference, the file name the route matched and the live page document's `v`,
  and nothing else the request carried, so it leads only to this host's own card. It is `no-store`: the current `v` moves
  with every new card, so a kept redirect could point at a replaced card, or loop with a fresh one when a card returns to an
  earlier drawing (`card.h16` names the drawing's bytes); and a page hidden since must answer the neutral image at once,
  which no purge can arrange for every `v`. An edge older than this version still answers the neutral image; the website's
  edge test holds these answers, and the route's listed status codes, to the edge.
- `coverage/waiver-certificate-vectors.json` names this version, as `check:certificate-vectors` requires of it. No vector,
  certificate or key set moved; the website's generator (`scripts/waiver-certificate-vectors.mjs`) names the same version in
  the website's change beside this one, so it writes these bytes again, byte for byte.

### 1.31.1 — unreleased (2026-12-17; wording only; the orchestrator's word of 2026-12-13T17:59Z on PS-4290, its note's point 5; PS-4534)

- `Meta.verifyAt` says whose page it is: the `/verify` page of THIS DEPLOYMENT's own site — production's
  `https://purposesource.org/verify` on production, and on a deployment that names no site of its own, so the member never
  falls silent. The member's type, format and example are untouched, and production's published value does not move, its own
  site being that page's host. What moves is dev's answer, in the website change beside this one, where the edge reads the
  site exactly as the certificate badges read it (PS-4290): until then a dev self-description sent a human to another
  deployment's page. The existing sentence — published so a certificate's holder can check "this deployment names the same
  one" — keeps its sense and gains its reading: on the deployment that issued the certificate the two match, and a mismatch
  says the holder is asking a different deployment. No route, status code, cache class, error code, parameter, schema member
  or example moved.
- `coverage/waiver-certificate-vectors.json` names this version, as `check:certificate-vectors` requires of it. No vector,
  certificate or key set moved; the website's generator (`scripts/waiver-certificate-vectors.mjs`) names the same version in
  the website's change beside this one, so it writes these bytes again, byte for byte.

### 1.31.2 — unreleased (2026-12-17; wording only; the orchestrator's word of 2026-12-13T17:59Z on PS-4290's point 6; PS-4290, PS-4535)

- `getCertificateBadge`'s description said that every word of a badge is pre-outlined and that every card's last line is
  `Live status from purposesource.org`. Since the edge change of PS-4290, a certificate card's live line names its own
  deployment's site, drawn as live text where that site is not production's: a deployment's site is configuration, not an
  outlined word. The two sentences now say so — the live line names the live status on the deployment's site; on
  production it is `Live status from purposesource.org`, byte for byte as before. No route, operation, parameter,
  response, status code, cache class, error code, schema or example moves.
- `getRepositoryBadge`'s description said that the badge is drawn with every word pre-outlined, but the card's repository
  name has always been live text, and since the edge change of PS-4290 the card's live line is live text too where it
  names a site other than production's. The description now says that every fixed word is pre-outlined and names those
  two as live text; nothing else in it moves.
- `coverage/waiver-certificate-vectors.json` names this version, as `check:certificate-vectors` requires of it. No
  vector, certificate or key set moved. The website's generator (`scripts/waiver-certificate-vectors.mjs`) still names
  1.31.1 — it is run by hand, not a gate — and its one version line moves with the next website change that
  touches it (no website mail goes with this one).

### 1.31.3 — unreleased (2026-12-18; wording only; the operator's word of 2026-12-18, "badge: black with mark")

- `getRepositoryBadge`'s description said that the repository badges are text only, with no mark. Since the website
  change of the same day, the flat badge, `{nodeId}.svg`, carries Purpose Source's mark in front of the words
  "purpose source", on the same near-black as GitHub's own workflow badge, in every state. The card badge stays text
  only. The description now says so, and says that the README cards, like the flat badge, are an exception to the
  text-only rule. No route, operation, parameter, response, status code, cache class, error code, schema or example
  moves: every badge keeps its address, its words, its accessible name and its cache line.
- `coverage/waiver-certificate-vectors.json` names this version, as `check:certificate-vectors` requires of it. No
  vector, certificate or key set moved. The website's generator still names 1.31.1, as the entry above says.

### 1.32.0 — unreleased (2026-12-19; the orchestrator's word of 2026-12-16T10:01Z on PS-4523's landing, its finding 2; PS-4552)

- **The card routes' `302` answers carry `Cross-Origin-Resource-Policy: cross-origin`, named in each `302`'s header
  list**: `getContributorPageCard` (the generic card and the current-`v` redirect alike), `getCertificateCard` and
  `getRepositoryCard`. The images themselves have said `cross-origin` from the start; the redirects to them said
  nothing. Browsers run the CORP check on every response of an image load, the redirect included (Fetch, HTTP
  fetch, before the redirect is followed), so a page under `Cross-Origin-Embedder-Policy: require-corp` embedding a
  card address that answers a redirect — a card not drawn yet, an outage, a public page's card asked with a `v`
  that is not the current one (1.31.0) — was blocked at the redirect itself, whatever its target would have said.
  The card files all carry the policy, so the current-`v` redirect now loads end to end on such a page; the generic
  card's target is the site's own asset, whose headers are the site's, not this contract's. Minor and additive
  (rules 1 and 3): one response header is added to three listed `302`s; no operation, status code, cache class,
  error code, parameter, schema member or example moves, and nothing is removed or narrowed.
- `coverage/waiver-certificate-vectors.json` names this version, as `check:certificate-vectors` requires of it. No
  vector, certificate or key set moved; the website's generator (`scripts/waiver-certificate-vectors.mjs`), which
  had stayed at 1.31.1 (as 1.31.2's entry says), names this version in the website change beside this one, so a
  run of it writes these bytes again, byte for byte.

### 1.32.1 — unreleased (2026-12-19; wording only; ops decision D48 item 5; the operator's words of 2026-12-18)

- `getCoverage`'s description and `CoverageBasis.reason`'s said that a Pass covers any work under the licence, with
  words that did not say which registry the work may be missing from. The operator asked that they name it: both now
  say "whether or not it is in the Purpose Source registry". What the answer checks does not move: `no-record` says
  only that no record is published under the node id asked about.
- `getCertificatePolicy`'s example follows `examples/certificate-policy.v1.example.json`: the payment certificate's
  permitted claim ends "or every work under the Purpose Source License for a Pass" (it said "or every registered
  repository for a Pass"), as the policy the website publishes says.
- No route, operation, parameter, response, status code, cache class, error code or schema member moves.
- `coverage/waiver-certificate-vectors.json` names this version, as `check:certificate-vectors` requires of it. No
  vector, certificate or key set moved; the website's generator (`scripts/waiver-certificate-vectors.mjs`) names
  this version in the website change beside this one, so a run of it writes these bytes again, byte for byte.

### 1.32.2 — unreleased (2026-12-23; wording only; `transfers.v1` 1.5.0; PS-2911)

- `getTransfers` says in how many cases a published row changes: seven, where it said six. A later close can pass the held
  share of a struck recipient on to other recipients, and the struck recipient's row then gains the note that names that
  close. The paragraph on when the file is written again names the case too.
- No route, operation, parameter, response, status code, cache class, error code or schema member moves.
- `coverage/waiver-certificate-vectors.json` names this version, as `check:certificate-vectors` requires of it. No vector,
  certificate or key set moved.
- The two paragraphs on the README cards no longer say that production's switch is off. Production has drawn the cards since
  2026-12-14.
- `getCertificatePolicy`'s example follows `examples/certificate-policy.v1.example.json`: the preconditions of the waiver
  certificate and of the certificate of a registered size end where they are complete. They no longer add that no waiver has
  been granted and that no size registration can be recorded. The reason why no steward certificate is issued no longer adds
  that no ledger row exists. No permitted or prohibited claim moves, and `policyVersion` stays 1.

### 1.33.0 — unreleased (2026-12-26; `badge.v1` 1.5.0; ops decision D342 item 3; PS-5420) — **pre-release** change under versioning policy 5

- `getBadge`: an unknown id's body says `purposesource.org` in `brightgreen`, as `badge.v1` 1.5.0 does, and the example follows. It
  said `not registered` in `inactive`.
- `getRepositoryBadge`: the flat badge of an unknown id says `purposesource.org`. Its 420×88 card and its README strip say "The licence
  that supports charities" with purposesource.org. The strip said "Shows here once this repository is registered". They speak of the
  licence and never of the repository, so they are true in any README.
- A suspended, quit or delisted repository, an outage and every registered repository are answered as before.
- No route, operation, parameter, status code, cache class, error code or schema member moves.
- `coverage/waiver-certificate-vectors.json` names this version, as `check:certificate-vectors` requires of it. No vector, certificate or
  key set moved.

## coverage/cov-v1.ts

The published coverage function, versioned together with its vectors (`coverage/vectors.json`)
and its runner (`coverage/cov-v1.test.ts`). `scripts/check-coverage-module.mjs` pins the module's
SHA-256, so an edit fails the gate unless the pin moves with it in the same commit. Every digest
the edge has served, and the text behind it:

- `96b19df421e4c3d8b719de736640133c3c2376dbc92045f13b83384c0184267a`, served 2026-09-17 to
  2026-09-30: the first text (1.0.0).
- `a2c5f1174b1bf346b28d8e6d6e1e225d30569a19f8779cad2accb8aa4e313ebb`, served from 2026-09-30:
  1.1.0's function, published then as a separate module beside the first text under the next
  version name (1.2.0 folds it back).
- `d1a3a4cba8e448d358dc9dfde8f150d76174584fdb4aa8391087331c5d78fe33`, from the edge's next deploy: the same function under this name (1.2.0).
- `4482b3df50286828f21da44a2804185b760e67c56c74253f19ca58ac764ee7ad`, from the edge's next deploy after 2026-11-05: the same
  function, with the waiver beneficiary typed as `waiver.v1` publishes it (1.2.1).
- `c0bc14dce6c012443455335a2a83f0a85aaec1ffd6fc601c7236b9cdf38d2606`, from the edge's next deploy after 2026-12-19: the same
  function, with four doc comments that name the registry (1.2.2).

Until the public launch the function changes in place, with a dated entry here (ops decision
D136). From the launch a published version is never edited: a change in behaviour is the next
version beside this file, and its pin never moves.

### 1.0.0 — unreleased (2026-09-17)

- The first text, published with the scaffold (0.1.0 above): the eight answers of FS-00 §6.3 in
  FS-10 §4.3's step order, and 25 vectors, VEC-01 to VEC-25. A repository with no published
  record was the caller's `404 repo_not_registered`, and a missing repository record threw
  `CoverageInputError` with code `repo_not_registered`. The edge published this module's digest
  at `/v1/meta` from 2026-09-17 (FS-10 §4.6's dated note).

### 1.1.0 — unreleased (2026-09-30; ops decisions D48 item 5 and D82 items 1, 3 and 10, and D82's dated note (d) of 2026-09-29)

- Three answers change. They were first published as a separate module beside the first text,
  with its own vector file and runner, under the next version name; 1.2.0 folds them into this
  file, which is where they are described.
- **A Pass covers any work under the licence, whether or not it is in the Purpose Source
  registry** (D48 item 5: "Coverage
  attaches to the licence, not to registration"; D82 item 10: "… a Pass covers any work under
  the licence; a registered but unclaimed repository is no longer `404 repo_not_registered`").
  The caller passes `{ nodeId, state: 'no-record' }` when the repository has no published
  record. An organisation holding a Pass inside its term (status `active`,
  `periodStart <= now <= periodEnd`, picked by step 5a's rule) is answered `yes-via-pass`, with
  `basis.repo.repoState: 'no-record'`, `basis.reason: 'pass-any-work'` and the entitlement-JWS
  proof. `no-record` says only that no record is published under the node id: the repository
  may be registered and not yet published, or not under the licence at all, and the answer
  checks neither. Every other organisation gets `repo_not_registered`, now RETURNED as
  `{ error, algoVersion, repo }` instead of the first text's thrown `CoverageInputError`, because
  it is a fact about the repository and not a skipped step; `isRepoNotRegistered` narrows it,
  and `coverage()`'s return type is the union `CoverageOutcome`. A missing repository argument
  still throws, now with code `repo_input_missing` (the first text threw it with code
  `repo_not_registered`, which is now the returned outcome).
- Deliberately NOT widened, because D82 item 10 asks for the Pass ("… a Pass covers any work
  under the licence"): for a work with no record, a Project naming other repositories (V2-04)
  or this very node id (V2-20), a Portfolio (V2-16, no record so no owner to match), a donation
  term scoped to the whole network (V2-17), a suspended, void, grace-window or not-yet-started
  Pass (V2-06, V2-18, V2-07, V2-19), a threshold self-certification (V2-08), a waiver (V2-09;
  the list passed is not read) and no company record (V2-05) each keep the first text's
  outcome, `repo_not_registered`. D48 item 5 is worded more widely ("an Entitlement covers the
  software it names, or every work licensed under these terms if it says so") and would reach
  some of them; answering them without a record would be a further change in behaviour.
- **A registered repository is one thing, claimed or not** (D82 items 1 and 3). Nothing in the
  function reads a claim; the vectors V2-10 to V2-13 run a record published for a repository its
  admins never claimed and get the answers any registered repository gets, `no` included.
- **One public state** (D82's dated note (d)). `basis.repo.repoState` reports `registered` for a
  record that says `registered` or the older `verified`; `suspended`, `quit` and `delisted` as
  before (V2-14, V2-15, V2-21 and VEC-24). The types say it: `RecordRepoState` is what a record
  carries, `PublishedRepoState` what an answer reports, and it has no `verified`.
- Everything else is the first text's, line for line and in the same order. All 25 of its
  vectors were carried with the same ids, the same inputs and the same answers, and a test
  proved that only `basis.algoVersion` and the `verified` token moved. VEC-01's description says
  a Pass covers every work under the licence rather than every registered repository. The eight
  answers are unchanged.
- The doc comment of `Scope.repos` says what `entitlement-record.v1` 1.1.1 says — the term's paid
  coverage, one repository for a Project bought under D42 — instead of the first text's "Declared
  repository node_ids … min 1, cap 50 — COM-018", which the 1.1.1 entry above kept as history
  until this change.
- Vectors: 46, the first text's 25 and 21 new (V2-01 to V2-21), 11 of which expect
  `repo_not_registered`; one new fixture, a `quit` record. The runner checks that each kind of
  organisation named above has its vector.
- Gates: `check:module` checks each module (no imports, no clock, one version per file) and pins
  and prints its digest; `check:vectors` validates the vector inputs and allows
  `repo_not_registered` only for a vector with no record whose node id is no fixture's;
  `test:coverage` runs the runner.

*Dated note, 2026-10-26 (ops decision D68 item 8; `waiver.v1` 1.3.0; PS-2082): five vectors join,
S1-01 to S1-05, and the function does not change (its bytes and its pin are the same, so the edge
serves the same digest). A waiver covers from its published `grantedAt`, the `ts` of its log
`record` entry in whole seconds: one millisecond before it the answer is `no` (S1-01), at it
`yes-via-waiver` (S1-02); one millisecond before `revokedAt` still `yes-via-waiver` (S1-03), at it
`no` (S1-04). A waiver in `recording[]` covers nobody (S1-05), because the caller passes
`waivers[]` alone. `vectors.json` keeps `specVersion` 1.2.0, the function's.*

*Dated note, 2026-10-26 (ops decision D66 item 3; `waiver.v1` 1.4.0; PS-2009): two vectors join,
W1-01 and W1-02, and the function does not change (it never reads `name`). A masked waiver carries
no name and no domain and, for now, keeps its company id: it is matched by `coId` (W1-01) and never
by a domain (W1-02). PS-2205 changes W1-01 in place when the id leaves a masked entry.*

*Dated note, 2026-10-26 (FS-12 §9.8 step 3; `waiver.v1` 1.5.0; PS-2059): one vector joins, UR-01, and
the function does not change: a waiver under review covers exactly as it would without the
annotation, because coverage changes only through `revokedAt`.*

*Dated note, 2026-10-01 (ops decisions D91 item 3 and D93 item 1): `yes-via-donation` is retired and
never returned, because no Donation Entitlement is issued. The module is not edited for it and its
digest stays pinned; its step 7 answers only for a `donation` term, which no published
entitlement record carries. The API description says so from `openapi/edge-public.v1.yaml` 1.2.1.*

### 1.2.0 — unreleased (2026-10-12; ops decision D136) — **pre-release** change under versioning policy 5

- 1.1.0's function is this file's function. D136: nothing public gets a second version before
  the public launch, and an existing one folds back into its v1, in place. 1.1.0 had been
  published as a separate module beside the first text, under the next version name, with its
  own vector file and runner; all three are deleted, and their content moves here.
- `cov-v1.ts` takes 1.1.0's code, with `ALGO_VERSION` `cov-v1` and a header that states the
  rule: the function changes in place until the launch, and from the launch a change is the
  next version beside this file. The module served from 2026-09-30 (`a2c5f117…`) is this text
  with its version string and its comments changed, so every answer it gave is this file's
  answer with `basis.algoVersion` saying `cov-v1`. `96b19df4…`, served 2026-09-17 to 2026-09-30,
  is 1.0.0's text, kept in this repository's history.
- `vectors.json` takes the 46 vectors, with `algoVersion` `cov-v1` in the file and in every
  expected result, `specVersion` 1.2.0, and no `carriedFrom` member (one file, nothing to carry
  from; `check:vectors` now refuses the member). The first 25 are the first text's, with the
  same ids, inputs and answers; in their expected results only the reported `verified` token
  differs from 1.0.0's file. Four descriptions that named a version now say "the first text".
- `cov-v1.test.ts` runs the 46. The carry check gives way to a check that the first text's 25
  vectors are the first 25, in order; 1.0.0's check that an omitted digest is omitted, never
  fabricated, is kept.
- `check:module` pins one module, `d1a3a4cba8e448d358dc9dfde8f150d76174584fdb4aa8391087331c5d78fe33`, and its messages say that a change in place moves
  the pin until the launch; `check:vectors` reads one file; `test:coverage` runs one runner.
- No answer changes but for its version string. A deployment reports `cov-v1` and the new
  digest at `/v1/meta` from its next deploy; the edge's mirror in the website repository
  (`workers/edge/src/coverage/cov-v1.ts`) moves with it, and its CI reads this file. The
  coverage route is not in production's route set, so no production answer changes. The API
  description says so from `openapi/edge-public.v1.yaml` 1.7.0.

### 1.2.1 — unreleased (2026-11-05; `waiver.v1` 1.5.2; the orchestrator's answer of 2026-10-28T06:51Z on ORC-37 W5, its R6; PS-2205)

- Types only; no answer moved, and no step reads anything it did not read before. `WaiverBeneficiary`
  gains `display?: 'named' | 'masked'`, and its `name` is optional, as `waiver.v1` has published them
  since 1.4.0: a masked entry carries no name. A doc comment on the interface says what the function
  reads of a beneficiary (`coId` and `domain`, never `display` or `name`) and what a masked entry
  carries. The bytes moved, so the pin moves (`check:module`), and so do the edge's mirror in the
  website repository (`workers/edge/src/coverage/cov-v1.ts`, byte for byte, FS10-020) and the digest
  it publishes at `/v1/meta` (`workers/edge/src/coverage/digest.ts`), in the same change: the
  website's CI reads this file.
- Vectors: W1-01 and W1-02 change in place with `waiver.v1` 1.5.2. A masked entry carries no company
  id, so the company W1-01 waives, asking by its own id, is answered `no` (it was `yes-via-waiver`),
  and W1-02's entry drops the other company's id it carried. W1-01's id names what it shows now,
  `W1-01-masked-waiver-matches-no-company`; the 54 vectors keep their order. `vectors.json` takes
  `specVersion` 1.2.1, the function's.

### 1.2.2 — unreleased (2026-12-19; ops decision D48 item 5; the operator's words of 2026-12-18) — comments only

- Comments only; no answer moved, and no line of code. Four doc comments said that a Pass covers any work under the
  licence with words that did not say which registry the work may be missing from. The operator asked that they name
  it, and they now say "whether or not it is in the Purpose Source registry". The bytes moved, so the pin moves
  (`check:module`), and so do the edge's mirror in the website repository (`workers/edge/src/coverage/cov-v1.ts`, byte
  for byte, FS10-020) and the digest it publishes at `/v1/meta` (`workers/edge/src/coverage/digest.ts`), in the same
  change: the website's CI reads this file. Until the edge's next deploy a deployment still reports 1.2.1's digest,
  `4482b3df…`, which this file no longer pins.
- Vectors: VEC-01's and V2-01's descriptions say the same; no input, expectation, id or order moved. `vectors.json`
  takes `specVersion` 1.2.2, the function's. The runner's test of a malformed date says what it checks: a
  repository with or without a published record.
- The headline of 1.1.0's entry above, the same sentence in `coverage/README.md` and the repository's README are
  worded the same way. What they record does not move.
