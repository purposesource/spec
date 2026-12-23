#!/usr/bin/env node
/**
 * Gate: every schema has an example, and every example validates against its schema.
 *
 * The examples are not decoration. They are the fixtures the other repositories build
 * against: the index-build job's output is checked against these schemas, and its authors
 * need one known-good instance per artifact class to work from. An example that has
 * drifted out of validity is worse than no example, because someone will copy it.
 *
 * The mapping is by filename, deliberately rigid so nothing can be half-wired:
 *
 *   schemas/badge.v1.json  ->  examples/badge.v1.example.json
 *   schemas/purpose-yml.v1.json  ->  examples/purpose-yml.v1.example.yaml
 *
 * A YAML example is used wherever the real artifact IS YAML — the optional manifest and
 * the curated registry record — because an example in the wrong serialisation is an
 * example nobody can copy. It is parsed and then validated against the same JSON Schema.
 *
 * A CSV example is used wherever the real file IS CSV — the compliance export — for the
 * same reason. Its schema describes ONE LINE, as a record keyed by the header, and names
 * that header, in its order, in `x-psn.csvHeader`. The example's first line must be that
 * header, and every other line is validated as one record (`scripts/lib/csv.mjs` reads it):
 *
 *   schemas/purpose-licenses.v1.json  ->  examples/purpose-licenses.v1.example.csv
 *
 * ONE RULE ACROSS MEMBERS (added 2026-11-27: `publish-log.v1`). `generatedAt` is derived from the
 * build's inputs and `sourceDigest` is the hash of those inputs, so a batch whose `sourceDigest` equals
 * the envelope's carries the envelope's `generatedAt`. No keyword can relate a root member to a member
 * of an array element, so an example whose envelope stands an hour after the batch carrying its digest
 * satisfies every keyword, as the main example did when it was first written. Every publish-log example
 * is held to the rule here, and the rule to planted documents, that first example among them.
 *
 * A schema whose shape has a state its main example cannot show at the same time may carry
 * FURTHER EXAMPLES, named with that state between the schema's key and `.example` (added for
 * ops decision D44):
 *
 *   schemas/certificate-record.v1.json  ->  examples/certificate-record.v1.status-only.example.json
 *   schemas/certificate.v1.json         ->  examples/certificate.v1.sponsorship.example.json
 *
 * Each is validated exactly like the main one, and every `*.example.json`, `*.example.yaml` or
 * `*.example.csv` file must belong to a schema: an example no gate validates is the drifted
 * example this gate exists to prevent.
 *
 * THE CERTIFICATE'S THREE ISSUER-WRITTEN BOUNDS (added 2026-11-27: `certificate.v1` 1.9.0). `iss` takes
 * at most 128 characters, `verify` at most 2048 and `amountMinor` at most 2^53 - 1. The examples sit far
 * inside all three, so each bound is held to planted documents one edit from the main example: refused
 * one past it, with and without `format`, and admitted exactly at it.
 *
 * TWO CURRENCIES, ONE RATE A MONTH (added 2026-11-07: `cost-support.v1` 1.7.0, `ledger-export.v1`
 * 1.10.0 and `stats.v1` 1.4.0; ops decisions D84 item 1 and D201 item 2). A table that counts in
 * the fees account's currency and keeps its reserve line in the reserve account's carries the
 * month's rate, its day and its source, and each movement that always crosses the two currencies
 * carries the bank's exchange. An example can only show that the contract admits such a table; that
 * it still REFUSES one without them is held to planted documents, each one edit away from an example
 * the contract admits, and each refusal must stand with every `format` keyword removed as well, so a
 * validator that ignores `format` refuses it too. The admissions prove the rules are no wider than
 * they say: a document without `reserve.currency` reads as it was written. The same holds for the
 * export's `policy.reserveTargetCurrency`, and for the counter's money rules, which moved with
 * `stats.v1`'s renamed member and state and must still bite under the new names.
 *
 * THE TEN MEMBERS EVERY EXPORT ROW CARRIES (added 2026-12-22: `ledger-export.v1` 1.13.0). Every example row already
 * carries the ten members `ledger-row.v1` requires, so the examples cannot show that a row without one is now refused:
 * planted documents edited from the main export hold it, on an intake row and on a narrative row. The admissions prove the
 * rule is no wider than the ten: `date` and a captured rate, which only some rows carry, stay optional, and the export row is
 * still a superset of the row: `ledger-row.v1`'s own example, its `date` added, is a row of the export.
 *
 * THE MEMBERS A ROW'S TYPE REQUIRES (added 2026-12-22: `ledger-export.v1` 1.16.0). The required halves of
 * `ledger-row.v1`'s per-type conditions are mirrored onto the export row, and every conditioned row of the credit-month
 * example already carries its members, so the examples cannot show the refusals: planted documents edited from that
 * export hold them, one per condition and member. The example has no `pool-carry` row, so one is built from its own
 * close and its document admitted whole before each strip is refused; `hardship-pay` is struck and never written again,
 * but it stays a value of the published enum, so a document written earlier may carry one and the condition is held on
 * the retention row retyped. The admissions prove the rule is no wider than the conditions: an intake row without
 * `externalKey` and a narrative row without `note` stay admitted.
 *
 * A BATCH THAT NAMES NO RECIPIENT LIST VERSION (added 2026-11-08: `ledger-export.v1` 1.11.0; ops decision
 * D200 item 3). No example carries one, because the credit-month export's close carries payouts; that the
 * contract admits such a batch only on a credit month that carries none of the key's three row types and
 * no `disburse` row is held to planted documents edited from that export into a month whose close carries
 * no payout, each refusal one row or the basis away from the admitted month.
 *
 * A COMPROMISE ANNOTATION (added 2026-11-27: `ct-segment.v1` 1.5.0; FS-12 §9.2 step 4). The log's `status`
 * entry carries `compromisedKid` when, and only when, it annotates an entry logged inside a compromised key's
 * exposure window. The example shows one; that the member is refused on every other kind, beside a null `ref`
 * and on a sandbox or malformed key id, is held to planted documents one edit away from it.
 *
 * A HELD SHARE'S RE-ENTRY (added 2026-12-22: `ledger-row.v1` 1.9.0). The key `hold:` belongs to one row alone, the positive
 * `adjustment` by which a close passes a struck recipient's held share on. The example shows one; that the key is refused
 * on any other row, and that row without any fact a reader checks it by, is held to planted documents one edit away.
 *
 * Run: node scripts/check-examples.mjs
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { csvTable } from './lib/csv.mjs';
import { EXAMPLE_DIR, SCHEMA_DIR, createAjv, createValidatorWithAllSchemas, readJson, readYamlFile, schemaKey, fail } from './lib/spec.mjs';

const { ajv, schemas } = createValidatorWithAllSchemas();
const problems = [];
let checked = 0;
let further = 0;
let csvLines = 0;

const EXAMPLE_FILE = /\.example\.(?:json|yaml|csv)$/;
const exampleFiles = existsSync(EXAMPLE_DIR) ? readdirSync(EXAMPLE_DIR).filter((name) => EXAMPLE_FILE.test(name)).sort() : [];
/** Every example file some schema claimed; whatever is left over belongs to no schema. */
const claimed = new Set();

const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * What an example holds to validate, each with where it is: a JSON or YAML example is one document, and a CSV
 * example is one record per line after its header, keyed by the header its schema names.
 */
function readExample(name, schema) {
  const path = join(EXAMPLE_DIR, name);
  if (name.endsWith('.yaml')) return [{ at: `examples/${name}`, instance: readYamlFile(path) }];
  if (!name.endsWith('.csv')) return [{ at: `examples/${name}`, instance: readJson(path) }];

  const header = schema['x-psn']?.csvHeader;
  if (!Array.isArray(header) || header.length === 0) {
    problems.push(`examples/${name}: a CSV example, and its schema names no header in x-psn.csvHeader to read it by`);
    return [];
  }
  const table = csvTable(readFileSync(path, 'utf8'), header);
  for (const problem of table.problems) problems.push(`examples/${name}: ${problem}`);
  csvLines += table.rows.length;
  return table.rows.map((instance, index) => ({ at: `examples/${name} line ${table.lines[index]}`, instance }));
}

function report(validate, name, schema) {
  checked += 1;
  for (const { at, instance } of readExample(name, schema)) {
    if (!validate(instance)) {
      for (const error of validate.errors ?? []) {
        const path = error.instancePath === '' ? '(root)' : error.instancePath;
        problems.push(`${at}: ${path} ${error.message} ${JSON.stringify(error.params)}`);
      }
    }
  }
}

for (const { file, json } of schemas) {
  const key = schemaKey(file);
  const jsonExample = `${key}.example.json`;
  const yamlExample = `${key}.example.yaml`;
  const csvExample = `${key}.example.csv`;

  let mainExample = null;
  if (existsSync(join(EXAMPLE_DIR, jsonExample))) {
    mainExample = jsonExample;
  } else if (existsSync(join(EXAMPLE_DIR, yamlExample))) {
    mainExample = yamlExample;
  } else if (existsSync(join(EXAMPLE_DIR, csvExample))) {
    mainExample = csvExample;
  } else {
    problems.push(
      `schemas/${file}: no example. Add examples/${key}.example.json — every artifact class ` +
        `owes one known-good instance (VS-05).`,
    );
  }

  const furtherExample = new RegExp(`^${escapeRegExp(key)}\\.([a-z0-9][a-z0-9-]*)\\.example\\.(?:json|yaml|csv)$`);
  const furtherExamples = exampleFiles.filter((name) => furtherExample.test(name));

  if (mainExample) claimed.add(mainExample);
  for (const name of furtherExamples) claimed.add(name);

  const validate = ajv.getSchema(json.$id);
  if (!validate) {
    problems.push(`schemas/${file}: could not be resolved by $id ${json.$id}`);
    continue;
  }

  if (mainExample) report(validate, mainExample, json);
  for (const name of furtherExamples) {
    further += 1;
    report(validate, name, json);
  }
}

for (const name of exampleFiles) {
  if (!claimed.has(name)) {
    problems.push(
      `examples/${name}: belongs to no schema. An example is named {schema key}.example.json, or ` +
        '{schema key}.{state}.example.json for a further example of the same schema; one that no ' +
        'gate validates is exactly the drifted example somebody copies.',
    );
  }
}

/* ------------------------------------------------------------- planted documents: what a contract still refuses */

/** The schema with every `format` keyword removed: the reading a validator that ignores `format` gives. */
const withoutFormats = (node) => {
  if (Array.isArray(node)) return node.map(withoutFormats);
  if (node && typeof node === 'object') {
    return Object.fromEntries(
      Object.entries(node)
        .filter(([key, value]) => !(key === 'format' && typeof value === 'string'))
        .map(([key, value]) => [key, withoutFormats(value)]),
    );
  }
  return node;
};
const clone = (doc) => JSON.parse(JSON.stringify(doc));
/** A copy of `doc` with `change` applied to it. */
const edit = (doc, change) => {
  const copy = clone(doc);
  change(copy);
  return copy;
};
/** `target` without `members`, in place. */
const strip = (target, members) => {
  for (const member of members) delete target[member];
  return target;
};

const planted = [];
/**
 * Holds one contract to its plants: each refusal is refused by the contract as published and with every `format` keyword
 * removed, each refusal by `format` alone by the contract as published, and each admission is admitted both ways.
 */
function holdToPlants(schemaFile, { refuse, refuseByFormatOnly = [], admit }) {
  const json = readJson(join(SCHEMA_DIR, schemaFile));
  const published = ajv.getSchema(json.$id);
  const loose = createAjv().compile(withoutFormats(json));
  const key = schemaKey(schemaFile);
  for (const [what, doc] of refuse) {
    if (published(doc)) problems.push(`${key}: admits ${what}`);
    if (loose(doc)) problems.push(`${key} without format: admits ${what}`);
  }
  for (const [what, doc] of refuseByFormatOnly) {
    if (published(doc)) problems.push(`${key}: admits ${what}`);
  }
  for (const [what, doc] of admit) {
    if (!published(doc)) problems.push(`${key}: refuses ${what} — ${JSON.stringify(published.errors?.[0] ?? {})}`);
    if (!loose(doc)) problems.push(`${key} without format: refuses ${what} — ${JSON.stringify(loose.errors?.[0] ?? {})}`);
  }
  planted.push(`${key}: ${refuse.length} refusals with and without format, ${refuseByFormatOnly.length} by format alone, ${admit.length} admissions`);
}

/* certificate.v1 1.9.0: the issuer, the verify address and the amount each have a bound. The plants edit the main example, a
   supporter certificate that carries all three; each address is a valid URI of exactly the stated length. */
const certificate = readJson(join(EXAMPLE_DIR, 'certificate.v1.example.json'));
/** A URI of exactly `length` characters that begins with `origin`. */
const uriOf = (origin, length) => `${origin}/${'a'.repeat(length - origin.length - 1)}`;
const ISSUER_ORIGIN = 'https://api.purposesource.org';
const VERIFY_ORIGIN = 'https://purposesource.org/verify';
const MAX_SAFE = Number.MAX_SAFE_INTEGER; // 2^53 - 1; 2^53 itself is exact as a double, so the plant past it is too
holdToPlants('certificate.v1.json', {
  refuse: [
    ['an issuer of 129 characters', edit(certificate, (d) => { d.iss = uriOf(ISSUER_ORIGIN, 129); })],
    ['a verify address of 2049 characters', edit(certificate, (d) => { d.verify = uriOf(VERIFY_ORIGIN, 2049); })],
    ['an amount of 2^53 minor units', edit(certificate, (d) => { d.amountMinor = MAX_SAFE + 1; })],
  ],
  admit: [
    ['the main example as it stands', certificate],
    ['an issuer of 128 characters', edit(certificate, (d) => { d.iss = uriOf(ISSUER_ORIGIN, 128); })],
    ['a verify address of 2048 characters', edit(certificate, (d) => { d.verify = uriOf(VERIFY_ORIGIN, 2048); })],
    ['an amount of 2^53 - 1 minor units', edit(certificate, (d) => { d.amountMinor = MAX_SAFE; })],
  ],
});

/* cost-support.v1 1.7.0: the table in the fees account's currency, the reserve line in the reserve account's, one rate a month.
   Every plant is one edit away from the fees-currency example, a USD table for 2027-02 whose reserve is in CHF. */
const feesCurrency = readJson(join(EXAMPLE_DIR, 'cost-support.v1.fees-currency.example.json'));
const RATE_MEMBERS = ['rate', 'rateDate', 'rateSource'];
const EXCHANGE = ['srcAmountMinor', 'srcCurrency', 'fxRate', 'fxSource', 'fxDate'];
const INVOICE_MEMBERS = ['invoiceAmountMinor', 'invoiceCurrency', 'invoiceRate'];
/** The example's one movement: January's retention, sent in US dollars, booked in francs. */
const retention = (d) => d.reserve.movements.find((m) => m.kind === 'retention-from-fees');
/** The example's invoice in euros, which a supporter settled: converted on paper. */
const inEuros = (d) => d.directCosts.find((c) => c.invoiceCurrency === 'EUR');
/** A document of the example's month whose reserve names no currency and which carries no rate. */
const oneCurrency = (d) => {
  strip(d, RATE_MEMBERS);
  delete d.reserve.currency;
};
/** A refill of an advance of January, paid back in US dollars and booked in francs at the bank's rate. */
const refill = (more = {}) => ({
  amountMinor: 1712,
  kind: 'refill-from-fees',
  date: '2027-02-17',
  invoiceRef: 'INV-STATUS-2027-01-0004',
  advancedIn: '2027-01',
  srcAmountMinor: 2000,
  srcCurrency: 'USD',
  fxRate: '0.856',
  fxSource: "The reserve account's statement line STMT-RES-2027-02-0002",
  fxDate: '2027-02-17',
  ...more,
});
/** An advance of a USD invoice for which the bank changed the reserve's francs into the dollars it paid out. */
const exchangedAdvance = (more = {}) => ({
  amountMinor: -8615,
  kind: 'direct-cost-out',
  date: '2027-02-12',
  invoiceRef: 'INV-STATUS-2027-02-0005',
  advancedIn: '2027-02',
  srcAmountMinor: 10000,
  srcCurrency: 'USD',
  fxRate: '0.8615',
  fxSource: "The reserve account's statement line STMT-RES-2027-02-0003",
  fxDate: '2027-02-12',
  ...more,
});
/** Income a sponsor paid in US dollars, which the reserve account booked in francs. */
const exchangedIncome = (more = {}) => ({
  amountMinor: 8535,
  kind: 'unrestricted-income',
  date: '2027-02-19',
  srcAmountMinor: 10000,
  srcCurrency: 'USD',
  fxRate: '0.8535',
  fxSource: "The reserve account's statement line STMT-RES-2027-02-0004",
  fxDate: '2027-02-19',
  ...more,
});
const adding = (movement) => edit(feesCurrency, (d) => { d.reserve.movements.push(movement); });

holdToPlants('cost-support.v1.json', {
  refuse: [
    ["a reserve line in its own currency without the month's rate, its day and its source", edit(feesCurrency, (d) => strip(d, RATE_MEMBERS))],
    ["a reserve line in its own currency without the month's rate", edit(feesCurrency, (d) => strip(d, ['rate']))],
    ["the month's rate without its day", edit(feesCurrency, (d) => strip(d, ['rateDate']))],
    ["the month's rate without its source", edit(feesCurrency, (d) => strip(d, ['rateSource']))],
    ["a rate's day alone, on a document whose reserve names no currency", edit(feesCurrency, (d) => { oneCurrency(d); d.rateDate = feesCurrency.rateDate; })],
    ["a rate's source alone, on a document whose reserve names no currency", edit(feesCurrency, (d) => { oneCurrency(d); d.rateSource = clone(feesCurrency.rateSource); })],
    ['a rate of seven places', edit(feesCurrency, (d) => { d.rate = '0.8640552'; })],
    ['a rate as a number', edit(feesCurrency, (d) => { d.rate = 0.864055; })],
    ['a rate with a sign', edit(feesCurrency, (d) => { d.rate = '-0.864055'; })],
    ['a rate with an exponent', edit(feesCurrency, (d) => { d.rate = '8.64055e-1'; })],
    ['a rate with a comma', edit(feesCurrency, (d) => { d.rate = '0,864055'; })],
    ['a source of another name', edit(feesCurrency, (d) => { d.rateSource.name = 'ECB reference rates'; })],
    ['a source without its quotes', edit(feesCurrency, (d) => strip(d.rateSource, ['perEuro']))],
    ['a source with no quote', edit(feesCurrency, (d) => { d.rateSource.perEuro = {}; })],
    ['a quote as a number', edit(feesCurrency, (d) => { d.rateSource.perEuro.USD = 1.085; })],
    ['a quote with a comma', edit(feesCurrency, (d) => { d.rateSource.perEuro.CHF = '0,9375'; })],
    ['a quote under a currency code in lowercase', edit(feesCurrency, (d) => { d.rateSource.perEuro = { usd: '1.0850', CHF: '0.9375' }; })],
    ['a member of the source no rule names', edit(feesCurrency, (d) => { d.rateSource.url = 'https://www.ecb.europa.eu/'; })],
    ['a reserve currency in lowercase', edit(feesCurrency, (d) => { d.reserve.currency = 'chf'; })],
    ["a retention without the bank's exchange, under a reserve currency", edit(feesCurrency, (d) => strip(retention(d), [...EXCHANGE, 'retainedIn']))],
    ["a retention without its exchange's other side, under a reserve currency", edit(feesCurrency, (d) => strip(retention(d), ['srcAmountMinor']))],
    ['a retention without the month it receives, under a reserve currency', edit(feesCurrency, (d) => strip(retention(d), ['retainedIn']))],
    ["a retention without the bank's day, under a reserve currency", edit(feesCurrency, (d) => strip(retention(d), ['fxDate']))],
    ["a refill without the bank's exchange, under a reserve currency", adding(strip(refill(), EXCHANGE))],
    ["a refill without the bank's source, under a reserve currency", adding(strip(refill(), ['fxSource']))],
    ['the month a retention receives, on a direct-cost-out', adding(exchangedAdvance({ retainedIn: '2027-01' }))],
    ['the month a retention receives, on a refill', adding(refill({ retainedIn: '2027-01' }))],
    ['the month a retention receives, on unrestricted income', adding(exchangedIncome({ retainedIn: '2027-01' }))],
    ["the month a retention receives without the exchange, on a document whose reserve names no currency", edit(feesCurrency, (d) => { oneCurrency(d); strip(retention(d), EXCHANGE); })],
    ["the bank's rate without its source", adding(strip(exchangedIncome(), ['fxSource']))],
    ["the bank's rate without its day", adding(strip(exchangedIncome(), ['fxDate']))],
    ["the bank's rate without the exchange's other side", adding(strip(exchangedIncome(), ['srcAmountMinor', 'srcCurrency']))],
    ["an exchange's other side without its currency", adding(strip(exchangedIncome(), ['srcCurrency']))],
    ["an exchange's other side without the bank's rate", adding(strip(exchangedIncome(), ['fxRate', 'fxSource', 'fxDate']))],
    ["an exchange's currency alone", adding(strip(exchangedIncome(), ['srcAmountMinor', 'fxRate', 'fxSource', 'fxDate']))],
    ["an exchange's other side of 0", adding(exchangedIncome({ srcAmountMinor: 0 }))],
    ["an exchange's other side in fractions of a minor unit", adding(exchangedIncome({ srcAmountMinor: 10000.5 }))],
    ["an exchange's currency in lowercase", adding(exchangedIncome({ srcCurrency: 'usd' }))],
    ["the bank's rate as a number", adding(exchangedIncome({ fxRate: 0.8535 }))],
    ["the bank's rate with a comma", adding(exchangedIncome({ fxRate: '0,8535' }))],
    ['an empty source sentence', adding(exchangedIncome({ fxSource: '' }))],
    ['a source sentence of more than 200 characters', adding(exchangedIncome({ fxSource: 'S'.repeat(201) }))],
    ['the month a retention receives, not a month', edit(feesCurrency, (d) => { retention(d).retainedIn = '2027-13'; })],
    ["an invoice's own currency without its rate", edit(feesCurrency, (d) => strip(inEuros(d), ['invoiceRate']))],
    ["an invoice's own amount without its currency", edit(feesCurrency, (d) => strip(inEuros(d), ['invoiceCurrency']))],
    ["an invoice's rate without its own amount", edit(feesCurrency, (d) => strip(inEuros(d), ['invoiceAmountMinor']))],
    ["an invoice's own amount alone", edit(feesCurrency, (d) => strip(inEuros(d), ['invoiceCurrency', 'invoiceRate']))],
    ["an invoice's own amount of 0", edit(feesCurrency, (d) => { inEuros(d).invoiceAmountMinor = 0; })],
    ["an invoice's rate of seven places", edit(feesCurrency, (d) => { inEuros(d).invoiceRate = '0.9216589'; })],
    ["an invoice's rate as a number", edit(feesCurrency, (d) => { inEuros(d).invoiceRate = 0.921658; })],
    ["an invoice's own currency in lowercase", edit(feesCurrency, (d) => { inEuros(d).invoiceCurrency = 'eur'; })],
  ],
  refuseByFormatOnly: [
    ['a rate of the 30th of February', edit(feesCurrency, (d) => { d.rateDate = '2027-02-30'; })],
    ['an exchange booked on the 30th of February', edit(feesCurrency, (d) => { retention(d).fxDate = '2027-02-30'; })],
  ],
  admit: [
    ['a table in the fees account\'s currency with its reserve in francs (the fees-currency example as it stands)', feesCurrency],
    ['the same month in the shape a document before 1.7.0 has: no reserve currency, no rate, no exchange, no invoice of another currency', edit(feesCurrency, (d) => {
      oneCurrency(d);
      strip(retention(d), [...EXCHANGE, 'retainedIn']);
      for (const invoice of d.directCosts) strip(invoice, INVOICE_MEMBERS);
    })],
    ['an invoice in francs the fees account paid, at its debit, on a document whose reserve names no currency', edit(feesCurrency, (d) => {
      oneCurrency(d);
      strip(retention(d), [...EXCHANGE, 'retainedIn']);
      strip(inEuros(d), INVOICE_MEMBERS);
    })],
    ['a refill paid back across the two currencies', adding(refill())],
    ['an advance the bank exchanged into the table\'s currency', adding(exchangedAdvance())],
    ['an advance the reserve paid in its own currency, with no exchange', adding(strip(exchangedAdvance({ amountMinor: -1900 }), EXCHANGE))],
    ['unrestricted income the bank exchanged', adding(exchangedIncome())],
    ['unrestricted income in the reserve\'s own currency, with no exchange', adding(strip(exchangedIncome({ amountMinor: 5000 }), EXCHANGE))],
  ],
});

/* cost-support.v1 1.9.0 (ops decision D273, 2026-12-05; PS-3516): a rate of zero is refused. The lookahead `(?![0.]+$)` stands
   right after the `^` of each rate member's published form, and the form itself is unchanged. No example carries a rate or a
   quote of zero, so each plant sets one member of the fees-currency example: the month's rate and an invoice's rate, on the form
   of six places, and a quote and the bank's rate of a reserve movement, on the open form (a transfer's rate is held to the same
   plants by check:transfers). The refusals are each spelling of zero with one to three digits before the point and none, or one
   up to the form's places, after it: 21 on the six-place form, and 30 on the open one, counted to nine places. The admissions
   are the smallest rate those places can write, a leading zero, which the form keeps, and a whole rate written with a zero
   fraction. So a rule that moved anything but zero refuses or admits one of them, and the plants above (a sign, an exponent, a
   comma, seven places) still stand. */
/** Every spelling of zero with one to three digits before the point and no fraction, or one of one to `places` digits. */
const zeroSpellings = (places) =>
  ['0', '00', '000'].flatMap((whole) => ['', ...Array.from({ length: places }, (_, n) => `.${'0'.repeat(n + 1)}`)].map((fraction) => whole + fraction));
/** [what, the places its spellings of zero run to, the smallest rate those places can write, how a plant sets the member]. */
const RATE_PLANTS = [
  ["the month's rate", 6, '0.000001', (d, rate) => { d.rate = rate; }],
  ["an invoice's rate", 6, '0.000001', (d, rate) => { inEuros(d).invoiceRate = rate; }],
  ['a quote', 9, '0.000000001', (d, rate) => { d.rateSource.perEuro.CHF = rate; }],
  ["the bank's rate of a reserve movement", 9, '0.000000001', (d, rate) => { retention(d).fxRate = rate; }],
];
const atRate = (set, rate) => edit(feesCurrency, (d) => set(d, rate));
holdToPlants('cost-support.v1.json', {
  refuse: RATE_PLANTS.flatMap(([what, places, , set]) => zeroSpellings(places).map((zero) => [`${what} of zero, spelled ${zero}`, atRate(set, zero)])),
  admit: RATE_PLANTS.flatMap(([what, , smallest, set]) => [
    [`${what} at ${smallest}, the smallest its places can write`, atRate(set, smallest)],
    [`${what} with a leading zero, which the form keeps (00.5)`, atRate(set, '00.5')],
    [`${what} written whole with a zero fraction (1.0)`, atRate(set, '1.0')],
  ]),
});

/* publish-log.v1: one rule across members, which no keyword can state. `generatedAt` is derived from the build's inputs, never
   from a clock, and `sourceDigest` is the hash of those inputs, so a batch whose `sourceDigest` equals the envelope's carries the
   envelope's `generatedAt`, the same value ("unchanged data produces unchanged bytes"). An envelope or a batch with no digest says
   nothing, and two digests that differ imply nothing about the instants. Two producers' digests are never expected to be equal, so
   an equal pair is one producer's reading of one set of inputs. Every publish-log example is held to the rule, and the rule to
   planted documents edited from the main example, whose envelope is its newest batch's. The schema admits each of them, so it is
   the rule and no keyword that tells them apart. */
const digestInstantProblems = (doc, at) => {
  if (doc.sourceDigest === undefined) return [];
  return (doc.batches ?? []).flatMap((batch, index) =>
    batch.sourceDigest === doc.sourceDigest && batch.generatedAt !== doc.generatedAt
      ? [`${at}: batches[${index}] carries the envelope's sourceDigest and generatedAt ${batch.generatedAt}, and the envelope's generatedAt is ${doc.generatedAt}`]
      : [],
  );
};
const publishLogFiles = exampleFiles.filter((name) => name.startsWith('publish-log.v1.') && name.endsWith('.example.json'));
let digestShared = 0;
for (const name of publishLogFiles) {
  const doc = readJson(join(EXAMPLE_DIR, name));
  problems.push(...digestInstantProblems(doc, `examples/${name}`));
  if (doc.sourceDigest !== undefined && (doc.batches ?? []).some((batch) => batch.sourceDigest === doc.sourceDigest)) digestShared += 1;
}
if (digestShared === 0) problems.push("publish-log.v1: no example carries a batch with the envelope's sourceDigest, so the digest rule holds of none");

const publishLog = readJson(join(EXAMPLE_DIR, 'publish-log.v1.example.json'));
const admitsPublishLog = ajv.getSchema(readJson(join(SCHEMA_DIR, 'publish-log.v1.json')).$id);
const newestBatch = (d) => d.batches[d.batches.length - 1];
/** `instant` moved by `seconds`, spelled to the second as the examples spell it. */
const shifted = (instant, seconds) => new Date(Date.parse(instant) + seconds * 1000).toISOString().replace(/\.000Z$/, 'Z');
const digestMustFlag = [
  // The main example as it was first written, the envelope moved and its newest batch not.
  ['an envelope an hour after the newest batch, which carries its digest', edit(publishLog, (d) => { d.generatedAt = shifted(d.generatedAt, 3600); })],
  ["an older batch carrying the envelope's digest at its own instant", edit(publishLog, (d) => { d.batches[0].sourceDigest = d.sourceDigest; })],
];
const digestMustPass = [
  ['an envelope and its newest batch with no digest, an hour apart', edit(publishLog, (d) => {
    delete d.sourceDigest;
    delete newestBatch(d).sourceDigest;
    d.generatedAt = shifted(d.generatedAt, 3600);
  })],
  ['a newest batch with no digest, an hour before the envelope', edit(publishLog, (d) => { delete newestBatch(d).sourceDigest; d.generatedAt = shifted(d.generatedAt, 3600); })],
  ['a later batch publishing the same inputs again: their digest and instant, a later publishedAt', edit(publishLog, (d) => {
    d.batches.push({ ...clone(newestBatch(d)), batchId: 'evt_01jfcq5r8t2w4y7z0a3b6d9f1j', publishedAt: shifted(d.generatedAt, 7200) });
  })],
];
for (const [what, doc] of [...digestMustFlag, ...digestMustPass]) {
  if (!admitsPublishLog(doc)) problems.push(`publish-log.v1: refuses the planted ${what} — ${JSON.stringify(admitsPublishLog.errors?.[0] ?? {})}`);
}
for (const [what, doc] of digestMustFlag) {
  if (digestInstantProblems(doc, 'planted').length === 0) problems.push(`publish-log.v1: the digest rule passes ${what}`);
}
for (const [what, doc] of digestMustPass) {
  const found = digestInstantProblems(doc, 'planted');
  if (found.length > 0) problems.push(`publish-log.v1: the digest rule flags ${what} (${found[0]})`);
}
planted.push(`publish-log.v1: the digest rule holds ${publishLogFiles.length} example(s), flags ${digestMustFlag.length} planted documents and passes ${digestMustPass.length}`);

/* ledger-export.v1 1.10.0: a month whose frozen table keeps its reserve in the reserve account's currency names that currency
   beside the target. The plants edit the credit-month export, the one example that carries a policy block. */
const creditExport = readJson(join(EXAMPLE_DIR, 'ledger-export.v1.credit-month.example.json'));
const inDollars = (d) => {
  d.currency = 'USD';
  d.policy.reserveTargetCurrency = 'CHF';
};
/* ledger-export.v1 1.11.0: a batch names no Recipient List version only on a credit month whose close carries no payout, passes no
   interest on and pays nobody. `noPayout` is the credit-month export made such a month: its batch's version and every row of the four
   kinds removed. Each refusal puts one row of one kind back, from the export as it stands, or takes the basis away. */
const LIST_ROW_TYPES = ['payout-assign', 'payout-setoff', 'interest-in', 'disburse'];
const noPayout = edit(creditExport, (d) => {
  delete d.batch.recipientListVersion;
  d.rows = d.rows.filter((row) => !LIST_ROW_TYPES.includes(row.type));
});
const withRowOf = (type) => edit(noPayout, (d) => {
  d.rows.splice(d.rows.length - 1, 0, clone(creditExport.rows.find((row) => row.type === type)));
});
/* ledger-export.v1 1.13.0 (PS-333): an export row carries the ten members every row carries, the ten `ledger-row.v1` requires,
   and no more is required of it. The plants edit the main export: its first row is the one intake row with a captured rate, its
   second a narrative row. */
const mainExport = readJson(join(EXAMPLE_DIR, 'ledger-export.v1.example.json'));
const hashedRow = readJson(join(EXAMPLE_DIR, 'ledger-row.v1.example.json'));
/** The five of the ten that 1.12.0's export row could leave out. */
const NEWLY_REQUIRED = ['month', 'currency', 'emittingJob', 'createdAt', 'prevHash'];
const CAPTURED_RATE = ['srcAmountMinor', 'srcCurrency', 'fxRate', 'fxSource', 'fxDate'];
/** The main export with `change` applied to its row at `index` (0: the intake row with a rate; 1: the month note). */
const exportRowEdited = (change, index = 0) => edit(mainExport, (d) => change(d.rows[index]));
/* ledger-export.v1 1.16.0 (PS-3933): per row type, the export row requires the members the row contract's own conditions
   require — the required halves of `ledger-row.v1`'s `allOf`, value rules not mirrored. The plants edit the credit-month
   export, whose close carries every conditioned type but `pool-carry`; that row is built from the close itself, on the
   month-lock row's members, and its document is admitted whole so each strip is refused for the stripped member alone. */
const rowOfType = (d, type) => d.rows.find((row) => row.type === type);
const creditRowEdited = (type, change) => edit(creditExport, (d) => change(rowOfType(d, type)));
/** The per-type required members 1.16.0 mirrors, over the conditioned types the credit-month example carries. */
const PER_TYPE_REQUIRED = [
  ['month-lock', ['monthDigest']],
  ['reserve-retention', ['note']],
  ['payout-assign', ['assignedLedId', 'assignedMonth', 'assignedAmountMinor', 'payoutRef', 'externalKey']],
  ['payout-setoff', ['payoutRef', 'movement', 'externalKey']],
  ['interest-in', ['externalKey']],
];
const withCarry = edit(creditExport, (d) => {
  d.rows.splice(d.rows.length - 1, 0, {
    ledId: 'led_01hzpqcarry000000000000000',
    month: d.month,
    seq: 428,
    type: 'pool-carry',
    date: '2027-12-01',
    amountMinor: 0,
    currency: d.currency,
    assignedMonth: '2027-10',
    assignedAmountMinor: -1250,
    externalKey: 'car:2027-10',
    note: 'Carries the pool of 2027-10, below zero, into this close (FS07-020).',
    emittingJob: 'jobs.allocator',
    createdAt: '2027-12-01T09:10:00Z',
    prevHash: '3a138cbd0e46f81b30c4f8d08e139ce42929ddbc29908a8e10698f0700f8a797',
    rowHash: '28716eb711e51ebec1fe397ef9a3beaa547eb906bd8e61207da7422c6f241829',
  });
});
const carryEdited = (change) => edit(withCarry, (d) => change(rowOfType(d, 'pool-carry')));
holdToPlants('ledger-export.v1.json', {
  refuse: [
    ["a reserve target's currency without the target", edit(creditExport, (d) => { inDollars(d); delete d.policy.reserveTargetMinor; })],
    ["a reserve target's currency in lowercase", edit(creditExport, (d) => { inDollars(d); d.policy.reserveTargetCurrency = 'chf'; })],
    ...LIST_ROW_TYPES.map((type) => [`a batch that names no Recipient List version beside a \`${type}\` row`, withRowOf(type)]),
    ['a batch that names no Recipient List version on a month that names no pool basis', edit(noPayout, (d) => { delete d.poolBasis; })],
    ['a batch that names no Recipient List version on a settlement month', edit(noPayout, (d) => { d.poolBasis = 'settlement-month'; })],
    ...NEWLY_REQUIRED.map((member) => [`an export row without \`${member}\``, exportRowEdited((r) => strip(r, [member]))]),
    ['an intake export row without all five members 1.12.0 left optional', exportRowEdited((r) => strip(r, NEWLY_REQUIRED))],
    ['a narrative export row without all five members 1.12.0 left optional', exportRowEdited((r) => strip(r, NEWLY_REQUIRED), 1)],
    ...PER_TYPE_REQUIRED.flatMap(([type, members]) => members.map((member) =>
      [`a \`${type}\` row without \`${member}\``, creditRowEdited(type, (r) => strip(r, [member]))])),
    ['a `hardship-pay` row without `note` (the retention row retyped: the struck type stays a published value)',
      creditRowEdited('reserve-retention', (r) => { r.type = 'hardship-pay'; strip(r, ['note']); })],
    ...['assignedMonth', 'assignedAmountMinor', 'externalKey'].map((member) =>
      [`a \`pool-carry\` row without \`${member}\``, carryEdited((r) => strip(r, [member]))]),
  ],
  admit: [
    ["a month locked in the fees account's currency, its reserve target in the reserve account's", edit(creditExport, inDollars)],
    ['a policy block as 1.9.1 wrote it (the credit-month example as it stands)', creditExport],
    ['a credit month whose close carries no payout, its batch naming no Recipient List version', noPayout],
    ['the same month naming a version', edit(noPayout, (d) => { d.batch.recipientListVersion = creditExport.batch.recipientListVersion; })],
    ['an open month as the main example stands', mainExport],
    ["`ledger-row.v1`'s own example as an export row, its date added", edit(mainExport, (d) => { d.rows[0] = { ...clone(hashedRow), date: '2027-06-01' }; })],
    ['an export row without its date, which stays optional', exportRowEdited((r) => strip(r, ['date']))],
    ['an export row with no captured rate at all, which only some rows carry', exportRowEdited((r) => strip(r, CAPTURED_RATE))],
    ['a close carrying the pool of the month before: a `pool-carry` row, its three members on it', withCarry],
    ['a `hardship-pay` row with its note (the retention row retyped)', creditRowEdited('reserve-retention', (r) => { r.type = 'hardship-pay'; })],
    ['an intake row without `externalKey`, which no condition of its type names', creditRowEdited('pool-in', (r) => strip(r, ['externalKey']))],
    ['a narrative row without `note`, required only on the two D34 lines', exportRowEdited((r) => strip(r, ['note']), 1)],
  ],
});

/* ledger-export.v1 1.14.0 (PS-341, PS-3538): the export row pairs a captured exchange as `ledger-row.v1` does (`dependentRequired`): a source
   amount needs its currency and its rate, and a rate needs its source and its day. No example can show that a row without them is
   refused, so each plant makes one edit to a row of the main export: its first row, the one intake row with a captured rate, or its
   month note. The same edits, made to the same rows read as hashed rows (without the export-only `date`), are held to the row
   contract too: each refusal is one `ledger-row.v1` makes, and each admission one it makes. The refusals take away each member
   the rule pairs; the admissions carry each member without every member the row does not pair it with, so a rule that pairs any
   two members the row leaves unpaired refuses one of them. */
const pairedExport = readJson(join(EXAMPLE_DIR, 'ledger-export.v1.example.json'));
/** [what, the row of the main export it edits (0: the intake row with a captured rate; 1: the month note), the edit]. */
const UNPAIRED = [
  ['a row with a rate and no source', 0, (r) => strip(r, ['fxSource'])],
  ['a row with a rate and no day', 0, (r) => strip(r, ['fxDate'])],
  ['a row with a rate and neither its source nor its day', 0, (r) => strip(r, ['fxSource', 'fxDate'])],
  ['a row with a rate alone', 0, (r) => strip(r, ['srcAmountMinor', 'srcCurrency', 'fxSource', 'fxDate'])],
  ['a row with a source amount and no rate', 0, (r) => strip(r, ['fxRate', 'fxSource', 'fxDate'])],
  ['a row with a source amount and no currency', 0, (r) => strip(r, ['srcCurrency'])],
  ['a row with a source amount alone', 0, (r) => strip(r, ['srcCurrency', 'fxRate', 'fxSource', 'fxDate'])],
  ['a month note with a rate alone', 1, (r) => { r.fxRate = '0.9'; }],
];
const PAIRED = [
  ['a row with its captured exchange whole (the main example as it stands)', 0, () => {}],
  ['a row with no captured exchange', 0, (r) => strip(r, EXCHANGE)],
  ['a row with a rate, its source and its day, and no source amount', 0, (r) => strip(r, ['srcAmountMinor', 'srcCurrency'])],
  ['a row with a source currency alone', 0, (r) => strip(r, ['srcAmountMinor', 'fxRate', 'fxSource', 'fxDate'])],
  ['a row with a rate source alone', 0, (r) => strip(r, ['srcAmountMinor', 'srcCurrency', 'fxRate', 'fxDate'])],
  ['a row with a rate day alone', 0, (r) => strip(r, ['srcAmountMinor', 'srcCurrency', 'fxRate', 'fxSource'])],
  ['a month note with no captured exchange (the main example as it stands)', 1, () => {}],
];
const onExport = ([what, index, change]) => [what, edit(pairedExport, (d) => change(d.rows[index]))];
const onHashedRow = ([what, index, change]) => [what, edit(pairedExport.rows[index], (r) => change(strip(r, ['date'])))];
holdToPlants('ledger-export.v1.json', { refuse: UNPAIRED.map(onExport), admit: PAIRED.map(onExport) });
holdToPlants('ledger-row.v1.json', { refuse: UNPAIRED.map(onHashedRow), admit: PAIRED.map(onHashedRow) });

/* ledger-row.v1 1.8.0 and ledger-export.v1 1.15.0 (ops decision D273, 2026-12-05; PS-3886): a rate of zero is refused. The
   lookahead `(?![0.]+$)` stands right after the `^` of the form the rate has had since 1.4.0, and the form itself is unchanged.
   No example carries a rate of zero, so each plant sets the rate of the one row with a captured exchange: `ledger-row.v1`'s
   example, and the main export's intake row. The refusals are each spelling of zero the form admitted, and nine places, which
   it never did; the admissions are the smallest rate eight places can write, the examples' own, a whole rate with a zero
   fraction, a leading zero and eight places. So a rule that moved anything but zero (a zero fraction or a leading zero
   refused, a ninth place admitted) refuses or admits one of them. */
const rateRow = readJson(join(EXAMPLE_DIR, 'ledger-row.v1.example.json'));
const rateExport = readJson(join(EXAMPLE_DIR, 'ledger-export.v1.example.json'));
/** [what, the rate the plant carries]. */
const RATE_REFUSED = [
  ...['0.0', '0.00000000', '00.0', '000.000'].map((rate) => [`a rate of zero, spelled ${rate}`, rate]),
  ['a rate of nine places, which the form never admitted', '0.000000001'],
];
const RATE_ADMITTED = [
  ['the smallest rate eight places can write', '0.00000001'],
  ["the examples' own rate", '0.9'],
  ['a whole rate, written with a zero fraction', '1.0'],
  ['a rate with a leading zero, which the form keeps', '00.5'],
  ['a rate of eight places', '10.12345678'],
];
const rateOnRow = ([what, rate]) => [what, edit(rateRow, (r) => { r.fxRate = rate; })];
const rateOnExportRow = ([what, rate]) => [what, edit(rateExport, (d) => { d.rows[0].fxRate = rate; })];
holdToPlants('ledger-row.v1.json', { refuse: RATE_REFUSED.map(rateOnRow), admit: RATE_ADMITTED.map(rateOnRow) });
holdToPlants('ledger-export.v1.json', { refuse: RATE_REFUSED.map(rateOnExportRow), admit: RATE_ADMITTED.map(rateOnExportRow) });

/* ledger-row.v1 1.9.0: a key that starts with `hold:` belongs to a held share's re-entry alone. The refusals each take one fact away
   from the example, or put the key on a row that is none; the admissions show the rule reads the key and nothing else: a negative
   `adjustment` keyed as intake keys one is untouched. */
const reentry = readJson(join(EXAMPLE_DIR, 'ledger-row.v1.held-share.example.json'));
holdToPlants('ledger-row.v1.json', {
  refuse: [
    ...['correctsLedId', 'recipientId', 'categoryFundId', 'batchId', 'note'].map((member) => [`a held share's re-entry with no ${member}`, edit(reentry, (d) => { delete d[member]; })]),
    ["a held share's re-entry below 0", edit(reentry, (d) => { d.amountMinor = -d.amountMinor; })],
    ["a held share's re-entry of 0", edit(reentry, (d) => { d.amountMinor = 0; })],
    ["a held share's re-entry that names a purchase", edit(reentry, (d) => { d.entId = 'ent_01jh0y4e1np5s9zb7t2x6v8a1d'; })],
    ["a held share's re-entry that names a repository", edit(reentry, (d) => { d.repoNodeId = 'R_kgDOAbc123'; })],
    ['the key hold: with no hold behind it', edit(reentry, (d) => { d.externalKey = 'hold:2028-02'; })],
    ...['disburse', 'pool-in', 'refund-out', 'month-note'].map((type) => [`the key hold: on a \`${type}\` row`, edit(reentry, (d) => { d.type = type; })]),
  ],
  admit: [
    ["a held share's re-entry (the held-share example as it stands)", reentry],
    ['a correction of another kind, negative, under its own key', edit(reentry, (d) => {
      d.amountMinor = -d.amountMinor;
      d.externalKey = 'paddle:adj_01kqj2jwgq37p8g7t86bzykygw';
      delete d.recipientId;
      delete d.categoryFundId;
      delete d.batchId;
    })],
  ],
});

/* The same five members on the export row (ledger-export.v1 1.17.0): the example as a row of the credit-month export, its `date`
   added. The export mirrors what the row contract requires there, not the values it holds. */
const reentryExport = edit(readJson(join(EXAMPLE_DIR, 'ledger-export.v1.credit-month.example.json')), (d) => {
  d.rows.push({ ...structuredClone(reentry), date: reentry.createdAt.slice(0, 10) });
});
holdToPlants('ledger-export.v1.json', {
  refuse: ['correctsLedId', 'recipientId', 'categoryFundId', 'batchId', 'note'].map((member) => [
    `an export whose held share's re-entry has no ${member}`,
    edit(reentryExport, (d) => { delete d.rows.at(-1)[member]; }),
  ]),
  admit: [["an export with a held share's re-entry whole", reentryExport]],
});

/* stats.v1 1.4.0: the money member is `routedMinor` and the third state `post-first-transfer`, both renamed in place. The three
   state rules moved with them, and a rule left behind on the old name would constrain nothing, so each must still bite under
   the new names. The plants edit the two examples. */
const launched = readJson(join(EXAMPLE_DIR, 'stats.v1.example.json'));
const afterFirst = readJson(join(EXAMPLE_DIR, 'stats.v1.post-first-transfer.example.json'));
const beforeLaunch = (d) => {
  d.state = 'pre-launch';
  for (const member of ['projectsRegistered', 'contributorsClaimed', 'companiesCovered', 'routedMinor', 'firstDisbursementScheduledFor']) {
    d[member] = null;
  }
};
holdToPlants('stats.v1.json', {
  refuse: [
    ['a money figure of 0 before the launch', edit(launched, (d) => { beforeLaunch(d); d.routedMinor = 0; })],
    ['a money figure of 0 before the first transfer', edit(launched, (d) => { d.routedMinor = 0; })],
    ['no money figure after the first transfer', edit(afterFirst, (d) => { delete d.routedMinor; })],
    ['a null money figure after the first transfer', edit(afterFirst, (d) => { d.routedMinor = null; })],
    ['the money figure under its name before 1.4.0', edit(afterFirst, (d) => { d.chfRoutedMinor = d.routedMinor; delete d.routedMinor; })],
    ['the third state under its name before 1.4.0', edit(afterFirst, (d) => { d.state = 'post-first-franc'; })],
    ['a currency code in lowercase', edit(afterFirst, (d) => { d.cur = 'usd'; })],
  ],
  admit: [
    ['before the launch, every counter null', edit(launched, beforeLaunch)],
    ["before the first transfer, in the fees account's currency (the main example as it stands)", launched],
    ['after the first transfer, its total in the currency of the months it adds (the further example as it stands)', afterFirst],
  ],
});

/* ct-segment.v1 1.5.0: a `status` entry that carries `compromisedKid` is a compromise annotation (FS-12 §9.2 step 4). The member
   is the annotation's only marker, so it must be refused on every other kind, beside a null `ref`, and on any id that is not a
   logged key's; and the rule must be no wider than that. The plants edit the compromise example: entry 0 an `issue` entry,
   entry 1 its annotation. */
const compromise = readJson(join(EXAMPLE_DIR, 'ct-segment.v1.compromise.example.json'));
const annotation = (d) => d.entries[1];
holdToPlants('ct-segment.v1.json', {
  refuse: [
    ...['issue', 'revoke', 'record'].map((kind) => [`a key id on ${kind === 'issue' ? 'an' : 'a'} \`${kind}\` entry`, edit(compromise, (d) => { annotation(d).kind = kind; })]),
    ['a key id on the `issue` entry it annotates', edit(compromise, (d) => { d.entries[0].compromisedKid = annotation(d).compromisedKid; })],
    ['a compromise annotation that references nothing', edit(compromise, (d) => { annotation(d).ref = null; })],
    ['a compromise annotation naming a sandbox key, whose signatures never enter the log', edit(compromise, (d) => { annotation(d).compromisedKid = 'psn-sandbox-2027-1'; })],
    ['a compromise annotation naming no key', edit(compromise, (d) => { annotation(d).compromisedKid = null; })],
    ['a compromise annotation naming a key by anything but its kid', edit(compromise, (d) => { annotation(d).compromisedKid = 'PSN-PROD-2027-1'; })],
  ],
  admit: [
    ['a compromise annotation (the further example as it stands)', compromise],
    ['a compromise annotation naming a dev key, as a dev plane logs', edit(compromise, (d) => { annotation(d).compromisedKid = 'psn-dev-2027-1'; })],
    ['a `status` entry without it, any other change of status', edit(compromise, (d) => { delete annotation(d).compromisedKid; })],
  ],
});

/* publish-log.v1 1.3.0: a batch whose every write is a person's path, or whose run only deleted one, names no path and counts
   instead. Its `paths` may be empty only beside a count above zero, so a batch that names nothing and counts nothing, which would
   record a run that did nothing, is still refused, while a batch that names even one path needs no count. The plants edit the
   count-only example: its first batch names two paths, its second wrote one person's path and names none, its third only deleted
   three. */
const countOnlyLog = readJson(join(EXAMPLE_DIR, 'publish-log.v1.count-only.example.json'));
/** The count-only example's batch that names paths, where the rule for an empty batch does not apply. */
const namesPaths = (d) => d.batches[0];
/** The count-only example's batch whose one write was a person's path. */
const wroteUnlisted = (d) => d.batches[1];
/** The count-only example's batch whose run only deleted. */
const onlyDeleted = (d) => d.batches[2];
/** The batch that names paths, cut to the one path a run wrote when only the counter moved, its two counts zero. */
const namesOnePath = (d) => {
  const batch = namesPaths(d);
  batch.paths = ['/stats.json'];
  batch.etags = { '/stats.json': batch.etags['/stats.json'] };
  batch.unlistedPaths = 0;
  batch.deletedUnlistedPaths = 0;
  return batch;
};
holdToPlants('publish-log.v1.json', {
  refuse: [
    ['a batch that names no path and counts nothing', edit(countOnlyLog, (d) => { wroteUnlisted(d).unlistedPaths = 0; })],
    ['a batch that names no path and states no count', edit(countOnlyLog, (d) => { strip(wroteUnlisted(d), ['unlistedPaths', 'deletedUnlistedPaths']); })],
    ['a delete-only batch whose deletions count zero', edit(countOnlyLog, (d) => { onlyDeleted(d).deletedUnlistedPaths = 0; })],
    ['a negative deletion count on a batch that names paths', edit(countOnlyLog, (d) => { namesPaths(d).deletedUnlistedPaths = -1; })],
    ['a deletion count that is not a whole number', edit(countOnlyLog, (d) => { namesPaths(d).deletedUnlistedPaths = 1.5; })],
  ],
  admit: [
    ['the count-only example as it stands', countOnlyLog],
    ['a delete-only batch that leaves `unlistedPaths` out', edit(countOnlyLog, (d) => { delete onlyDeleted(d).unlistedPaths; })],
    ['a batch that names no path and leaves `deletedUnlistedPaths` out', edit(countOnlyLog, (d) => { delete wroteUnlisted(d).deletedUnlistedPaths; })],
    ['a batch that names one path and counts zero twice', edit(countOnlyLog, namesOnePath)],
    ['a batch that names one path and states no count', edit(countOnlyLog, (d) => { strip(namesOnePath(d), ['unlistedPaths', 'deletedUnlistedPaths']); })],
    ['batches that name paths and count nothing, without either count (the main example as it stands)', readJson(join(EXAMPLE_DIR, 'publish-log.v1.example.json'))],
  ],
});

fail(
  problems,
  `${checked} examples validate against their schemas (${further} of them further examples of a schema's shape); ` +
    `planted documents: ${planted.join('; ')}` +
    (csvLines > 0 ? `. The CSV examples' ${csvLines} lines validate as rows` : ''),
);
