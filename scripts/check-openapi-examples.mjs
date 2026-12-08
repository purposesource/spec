#!/usr/bin/env node
/**
 * Gate: every example in the API description validates against its own schema.
 *
 * WHY THIS EXISTS INSTEAD OF THE LINTER'S OWN RULE
 * ------------------------------------------------
 * Redocly ships `no-invalid-media-type-examples`, which does exactly this job, and it is
 * switched off in redocly.yaml. Not because the rule is unwelcome — because its validator
 * mis-scopes `unevaluatedProperties` inside `if`/`then` branches and reports a false
 * failure for every conditionally-constrained artifact we publish.
 *
 * The reproduction, so nobody has to take that on trust: take `schemas/stats.v1.json`,
 * inject `unevaluatedProperties: false` into each `allOf[i].then`, and validate the
 * pre-launch example. Under JSON Schema 2020-12, `unevaluatedProperties` inside a
 * subschema sees only the annotations produced *within that subschema* — so every
 * property declared at the object root becomes "unevaluated" and the example fails, one
 * error per field. That is precisely the error list the linter produces, and it is
 * exactly what our conditional rules look like:
 *
 *     allOf: [{ if: { properties: { state: { const: pre-launch } } },
 *               then: { properties: { routedMinor: { const: null } } } }]
 *
 * Rather than restructure correct schemas to satisfy an incorrect check, or shrug and
 * lose the guarantee, this script keeps the guarantee with a conformant validator: the
 * same ajv 2020-12 instance the schema and example gates use.
 *
 * WHAT IT CHECKS
 * --------------
 * Every named example under `responses.*.content.*.examples.*.value` and
 * `requestBody.content.*.examples.*.value`, against whichever schema that media type
 * declares — an external artifact schema, a component schema, or an inline one.
 *
 * THE CSV TWINS
 * -------------
 * A `text/csv` example declares `type: string`, so the check above passes any text at all. Its content is held here
 * instead, to the JSON example of the same name at the twin route (`….csv` beside `….json`), because the description
 * promises the two carry the same rows. The CSV example must be exactly what the producers write from that JSON example:
 *
 *   header   the declaring contract's header rule. For `ledger-export.v1`: `$defs.exportRow`'s members in their order,
 *            the five 1.9.0 appended (`assignedLedId` to `movement`) only on a month that says `poolBasis` `credit-month`;
 *   rows     one line per row of the JSON example, in its order;
 *   cells    each the row's member as text: empty where the row does not carry it or it is null, an object as its
 *            RFC 8785 text, anything else as its JSON value's text; quoted only where RFC 4180 needs it;
 *   members  every member of a JSON row has a column, so none is dropped in the flat rendering;
 *   rules    each line keeps the row contract's `dependentRequired` (`ledger-row.v1`): a rate with its source and day,
 *            a source amount with its currency and rate.
 * A CSV example with no JSON twin of its name, or whose twin's contract has no header rule here, is a failure, not a
 * skip. CSV examples are read under `paths`, from a media type's `examples` (a singular `example` is not read).
 * Each rule is held to planted cases in a pair of this script's own, never in the description's examples, so an
 * example of any shape is judged by the rules alone: texts the rules must flag (a deleted column must be named),
 * texts they must pass (two rows, a credit-month month, a month naming no poolBasis, a row in the ledger's own
 * currency, a note across two lines), pairings they must refuse, and pairs they must prove by name with the twin
 * rules.
 *
 * Run: node scripts/check-openapi-examples.mjs
 */
import { join } from 'node:path';

import { parseCsv } from './lib/csv.mjs';
import { ROOT, SCHEMA_DIR, config, createValidatorWithAllSchemas, readJson, readYamlFile, fail } from './lib/spec.mjs';

const cfg = config();
const doc = readYamlFile(join(ROOT, 'openapi', 'edge-public.v1.yaml'));
const { ajv } = createValidatorWithAllSchemas();

// OpenAPI permits a handful of annotation keywords inside a Schema Object that plain
// JSON Schema does not know. They affect nothing; teach the validator to ignore them
// rather than loosening strict mode, which is what catches a genuinely typo'd keyword.
for (const keyword of ['example', 'xml', 'externalDocs', 'discriminator', 'deprecated']) {
  try {
    ajv.addKeyword({ keyword });
  } catch {
    // Already known to this dialect (`deprecated` is standard in 2020-12). Fine.
  }
}

const CONTAINER_ID = 'urn:purposesource:openapi:components';

/**
 * Rewrite the two reference styles the API description uses into absolute ones the
 * validator can resolve: component references become container references, and the
 * relative file references become the schemas' own published `$id`s. Both must be
 * absolute, because a URN base cannot resolve a relative path.
 */
function rewriteRefs(node) {
  if (Array.isArray(node)) return node.map(rewriteRefs);
  if (node && typeof node === 'object') {
    const out = {};
    for (const [key, value] of Object.entries(node)) {
      if (key === '$ref' && typeof value === 'string' && value.startsWith('#/components/schemas/')) {
        out[key] = `${CONTAINER_ID}#/$defs/${value.slice('#/components/schemas/'.length)}`;
      } else if (key === '$ref' && typeof value === 'string' && value.startsWith('../schemas/')) {
        out[key] = `${cfg.schemaBaseUrl}/${value.slice('../schemas/'.length)}`;
      } else {
        out[key] = rewriteRefs(value);
      }
    }
    return out;
  }
  return node;
}

const componentSchemas = doc?.components?.schemas ?? {};
ajv.addSchema({ $id: CONTAINER_ID, $defs: rewriteRefs(componentSchemas) });

const problems = [];
let checked = 0;

/** Resolve the validator for one media type's `schema`, or null when there is none. */
function validatorFor(schema, where) {
  if (!schema || typeof schema !== 'object') return null;

  if (typeof schema.$ref === 'string') {
    const ref = schema.$ref;
    if (ref.startsWith('../schemas/')) {
      const id = `${cfg.schemaBaseUrl}/${ref.slice('../schemas/'.length)}`;
      const validate = ajv.getSchema(id);
      if (!validate) problems.push(`${where}: $ref ${ref} does not resolve to a published schema ($id ${id})`);
      return validate ?? null;
    }
    if (ref.startsWith('#/components/schemas/')) {
      try {
        return ajv.compile(rewriteRefs({ $ref: ref }));
      } catch (error) {
        problems.push(`${where}: component schema ${ref} does not compile — ${error.message}`);
        return null;
      }
    }
    problems.push(`${where}: unexpected $ref target ${ref}`);
    return null;
  }

  try {
    return ajv.compile(rewriteRefs(schema));
  } catch (error) {
    problems.push(`${where}: inline schema does not compile — ${error.message}`);
    return null;
  }
}

function checkContent(content, where) {
  for (const [mediaType, media] of Object.entries(content ?? {})) {
    const examples = media?.examples;
    if (!examples || typeof examples !== 'object') continue;
    const validate = validatorFor(media.schema, `${where} ${mediaType}`);
    if (!validate) continue;
    for (const [name, example] of Object.entries(examples)) {
      if (!example || !('value' in example)) continue;
      checked += 1;
      if (!validate(example.value)) {
        for (const error of validate.errors ?? []) {
          const at = error.instancePath === '' ? '(root)' : error.instancePath;
          problems.push(`${where} ${mediaType} example "${name}": ${at} ${error.message} ${JSON.stringify(error.params)}`);
        }
      }
    }
  }
}

const METHODS = ['get', 'put', 'post', 'delete', 'patch', 'head', 'options', 'trace'];

for (const [path, item] of Object.entries(doc?.paths ?? {})) {
  for (const method of METHODS) {
    const operation = item?.[method];
    if (!operation) continue;
    const label = `${method.toUpperCase()} ${path}`;
    if (operation.requestBody?.content) checkContent(operation.requestBody.content, `${label} requestBody`);
    for (const [status, response] of Object.entries(operation.responses ?? {})) {
      if (response?.content) checkContent(response.content, `${label} ${status}`);
    }
  }
}

// The shared error/rate-limit responses live under components and are referenced by
// every operation, so their examples would otherwise never be reached by the walk above.
for (const [name, response] of Object.entries(doc?.components?.responses ?? {})) {
  if (response?.content) checkContent(response.content, `components.responses.${name}`);
}

if (checked === 0) problems.push('no examples were checked — this gate would pass vacuously');

/* ------------------------------------------------------------------------------ the CSV twins */

/** RFC 8785 for the values a row holds: integers, strings, booleans, null, arrays, objects (keys in UTF-16 order). */
function jcs(value) {
  if (value === null || typeof value !== 'object') {
    if (typeof value === 'number' && !Number.isSafeInteger(value)) throw new Error(`not an integer a row admits: ${value}`);
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) return `[${value.map(jcs).join(',')}]`;
  return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${jcs(value[key])}`).join(',')}}`;
}

/** A member as its twin's cell holds it: empty when absent or null, an object as its RFC 8785 text, else its text. */
const cellText = (value) => (value === undefined || value === null ? '' : typeof value === 'object' ? jcs(value) : String(value));

/** A cell as the producers write it: quoted only where RFC 4180 needs it, an inner double quote doubled. */
const csvField = (text) => (/[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text);

/** The twin text the producers write from a header and the JSON rows: every line, the header included, ends with LF. */
const twinText = (header, rows) =>
  `${[header.join(','), ...rows.map((row) => header.map((column) => csvField(cellText(row[column]))).join(','))].join('\n')}\n`;

const exportSchema = readJson(join(SCHEMA_DIR, 'ledger-export.v1.json'));
const rowSchema = readJson(join(SCHEMA_DIR, 'ledger-row.v1.json'));
const EXPORT_ROW_MEMBERS = Object.keys(exportSchema.$defs?.exportRow?.properties ?? {});
// The members 1.9.0 appended after `rowHash`, which only a credit-month month's twin carries (its `rows` description).
const CREDIT_MONTH_MEMBERS = ['assignedLedId', 'assignedMonth', 'assignedAmountMinor', 'payoutRef', 'movement'];
if (EXPORT_ROW_MEMBERS.slice(-CREDIT_MONTH_MEMBERS.length).join(',') !== CREDIT_MONTH_MEMBERS.join(',')) {
  problems.push(
    `ledger-export.v1: $defs.exportRow's last members are not ${CREDIT_MONTH_MEMBERS.join(', ')}, which its header rule ` +
      'leaves out of a month not on the credit-month key: this gate reads that rule and must be taught the new one',
  );
}
const DEPENDENT_REQUIRED = Object.entries(rowSchema.dependentRequired ?? {});
if (DEPENDENT_REQUIRED.length === 0) problems.push('ledger-row.v1 carries no dependentRequired for the twins\' lines to keep');

/**
 * How each contract with a CSV twin reads flat, by the schema its JSON example declares: the header of one document
 * and the rows of it that become lines.
 */
const TWIN_RULES = {
  '../schemas/ledger-export.v1.json': {
    name: 'ledger-export.v1',
    header: (document) =>
      document?.poolBasis === 'credit-month' ? EXPORT_ROW_MEMBERS : EXPORT_ROW_MEMBERS.slice(0, -CREDIT_MONTH_MEMBERS.length),
    rows: (document) => (Array.isArray(document?.rows) ? document.rows : []),
  },
};

/** What the twin rules find in one CSV text against its JSON twin's document. */
function twinProblems(text, document, rule, where) {
  const found = [];
  const header = rule.header(document);
  const rows = rule.rows(document);
  const { records, lines, problems: form } = parseCsv(typeof text === 'string' ? text : '');
  found.push(...form.map((problem) => `${where}: ${problem}`));
  if (records.length === 0) return found;

  const [first, ...data] = records;
  for (const column of header.filter((name) => !first.includes(name))) {
    found.push(`${where}: the header has no \`${column}\` column, which ${rule.name}'s header rule names`);
  }
  for (const column of first.filter((name) => !header.includes(name))) {
    found.push(`${where}: the header's \`${column}\` column is not one ${rule.name}'s header rule names for this document`);
  }
  if (found.length === form.length && first.join(',') !== header.join(',')) {
    found.push(`${where}: the header is ${JSON.stringify(first.join(','))}, not ${rule.name}'s order ${JSON.stringify(header.join(','))}`);
  }
  rows.forEach((row, index) => {
    for (const member of Object.keys(row ?? {}).filter((name) => !first.includes(name))) {
      found.push(`${where}: the JSON twin's row ${index + 1} carries \`${member}\`, and the CSV has no column for it`);
    }
  });
  if (data.length !== rows.length) {
    found.push(`${where}: ${data.length} data line(s), where the JSON twin has ${rows.length} row(s)`);
  }

  data.forEach((record, index) => {
    const at = `${where} line ${lines[index + 1]}`;
    if (record.length !== first.length) {
      found.push(`${at}: ${record.length} field(s) where the header names ${first.length}`);
      return;
    }
    const flat = Object.fromEntries(first.map((column, k) => [column, record[k]]));
    const row = rows[index];
    if (row !== undefined) {
      for (const column of first.filter((name) => header.includes(name))) {
        const expected = cellText(row[column]);
        if (flat[column] !== expected) {
          found.push(`${at}: \`${column}\` is ${JSON.stringify(flat[column])}, where the JSON twin's row ${index + 1} gives ${JSON.stringify(expected)}`);
        }
      }
    }
    for (const [member, needs] of DEPENDENT_REQUIRED) {
      if (!flat[member]) continue;
      for (const need of needs.filter((name) => !flat[name])) {
        found.push(`${at}: \`${member}\` ${flat[member]} with no \`${need}\`, which ledger-row.v1's dependentRequired refuses`);
      }
    }
  });

  if (found.length === 0) {
    const expected = twinText(header, rows).split('\n');
    const k = text.split('\n').findIndex((line, j) => line !== expected[j]);
    if (k !== -1) {
      found.push(`${where} line ${k + 1}: is not the bytes the producers write from its JSON twin (${JSON.stringify(expected[k])}): a field quoted where RFC 4180 needs no quote?`);
    }
  }
  return found;
}

/** Every `text/csv` example of an API description, with the JSON example it must be the twin of. */
function csvTwinPairs(description) {
  const pairs = [];
  const found = [];
  for (const [path, item] of Object.entries(description?.paths ?? {})) {
    for (const method of METHODS) {
      for (const [status, response] of Object.entries(item?.[method]?.responses ?? {})) {
        const examples = response?.content?.['text/csv']?.examples;
        if (!examples || typeof examples !== 'object') continue;
        const label = `${method.toUpperCase()} ${path} ${status} text/csv`;
        const twinPath = path.endsWith('.csv') ? `${path.slice(0, -'.csv'.length)}.json` : null;
        const twin = twinPath ? description.paths?.[twinPath]?.[method]?.responses?.[status]?.content?.['application/json'] : undefined;
        if (!twin) {
          found.push(`${label}: no ${twinPath ?? 'JSON'} route answers ${status} with application/json, so its CSV examples have no twin to be held to`);
          continue;
        }
        const rule = TWIN_RULES[twin.schema?.$ref];
        if (!rule) {
          found.push(`${label}: no rule here reads ${JSON.stringify(twin.schema?.$ref ?? twin.schema)} flat; teach this gate its header before publishing a CSV example of it`);
          continue;
        }
        for (const [name, example] of Object.entries(examples)) {
          const json = twin.examples?.[name];
          if (!json || !('value' in json)) {
            found.push(`${label} example "${name}": ${twinPath} has no application/json example "${name}" to be its twin`);
            continue;
          }
          pairs.push({ where: `${label} example "${name}"`, text: example?.value, document: json.value, rule });
        }
      }
    }
  }
  return { pairs, found };
}

const twins = csvTwinPairs(doc);
problems.push(...twins.found);
let twinLines = 0;
for (const pair of twins.pairs) {
  problems.push(...twinProblems(pair.text, pair.document, pair.rule, pair.where));
  twinLines += pair.rule.rows(pair.document).length;
}
if (twins.pairs.length === 0) problems.push('no CSV example was held to its JSON twin — that half of this gate would pass vacuously');

/*
 * The twin rules, held to planted cases: each refusal must be flagged and each admission must pass, so no rule can pass
 * by being unable to fail, nor refuse a correct shape. They are planted in a pair of this script's own, never in the API
 * description's examples, so an example of any shape (more rows, a credit-month month, a month naming no poolBasis, a
 * row in the ledger's own currency, a note across two lines, another name) is judged by the rules alone. The pair: one
 * intake row of a settlement-month month, with a converted amount and a scope, and the text the producers write from
 * it. Returns the number of cases.
 */
function plantTwinRules() {
  const PLANT_RULE = TWIN_RULES['../schemas/ledger-export.v1.json'];
  const PLANT_ROW = {
    ledId: 'led_01jm3b7h4rs8w2ce0x5a9y1d3g',
    month: '2027-06',
    seq: 1,
    type: 'pool-in',
    date: '2027-06-01',
    amountMinor: 36000,
    currency: 'CHF',
    srcAmountMinor: 40000,
    srcCurrency: 'USD',
    fxRate: '0.9',
    fxSource: 'ECB daily',
    fxDate: '2027-06-01',
    repoNodeId: 'R_kgDOAbc123',
    scope: { kind: 'project', repos: ['R_kgDOAbc123'] },
    entId: 'ent_01jh0y4e1np5s9zb7t2x6v8a1d',
    coId: 'co_01jh0y4e1np5s9zb7t2x6v8a0d',
    lane: 'project',
    holdStatus: 'open-M+1',
    payerName: 'unnamed',
    scheduleVersion: 'v1',
    emittingJob: 'tools/record-purchases',
    createdAt: '2027-06-01T14:22:00Z',
    prevHash: '0'.repeat(64),
    rowHash: '4d7a1c0b9e8f2a3b5c6d7e8f90a1b2c3'.repeat(2),
  };
  const PLANT = { month: '2027-06', poolBasis: 'settlement-month', rows: [PLANT_ROW] };

  const edited = (edit) => {
    const copy = structuredClone(PLANT);
    edit(copy);
    return copy;
  };
  const rowEdited = (edit) => edited((document) => edit(document.rows[0]));
  const strip = (members) => rowEdited((row) => { for (const member of members) delete row[member]; });
  const twinOf = (document) => twinText(PLANT_RULE.header(document), PLANT_RULE.rows(document));

  const text = twinOf(PLANT);
  const header = PLANT_RULE.header(PLANT);
  const rowLine = (row) => header.map((column) => cellText(row[column]));
  const line = rowLine(PLANT_ROW);
  const [headerLine, firstLine] = text.split('\n');
  const csvOf = (records) => `${records.map((record) => record.map(csvField).join(',')).join('\n')}\n`;
  const without = (column) => {
    const k = header.indexOf(column);
    return csvOf([header.filter((_, j) => j !== k), line.filter((_, j) => j !== k)]);
  };
  const swapped = (a, b) => {
    const [i, j] = [header.indexOf(a), header.indexOf(b)];
    const swap = (record) => record.map((value, k) => (k === i ? record[j] : k === j ? record[i] : value));
    return csvOf([swap(header), swap(line)]);
  };
  const cell = (column, value) => csvOf([header, line.map((v, k) => (k === header.indexOf(column) ? value : v))]);
  const noSource = strip(['fxSource']);
  const noDay = strip(['fxDate']);
  const noCurrency = strip(['srcCurrency']);
  const twoRows = edited((document) => {
    document.rows.push({
      ...structuredClone(PLANT_ROW),
      ledId: 'led_01jm3b7h4rs8w2ce0x5a9y1d3h',
      seq: 2,
      prevHash: PLANT_ROW.rowHash,
      rowHash: '9e2f6a0d3c5b8e1f4a7d0c3b6e9f2a5d'.repeat(2),
    });
  });
  const secondLine = rowLine(twoRows.rows[1]);
  const secondRowCell = csvOf([header, line, secondLine.map((value, k) => (k === header.indexOf('amountMinor') ? '36001' : value))]);

  const mustFlag = [
    // [what, text, document, a word the problems must name]
    ['a column deleted (`fxSource`)', without('fxSource'), PLANT, '`fxSource`'],
    ['a column deleted (`prevHash`)', without('prevHash'), PLANT, '`prevHash`'],
    ['an empty column deleted (`note`)', without('note'), PLANT, '`note`'],
    ['two columns swapped', swapped('fxSource', 'fxDate'), PLANT, 'order'],
    ['the JSON row\'s members alone as the header', twinText(Object.keys(PLANT_ROW), PLANT.rows), PLANT, '`ppSnapshotId`'],
    ['a cell that is not its JSON value', cell('amountMinor', '36001'), PLANT, '`amountMinor`'],
    ['a second-row cell that is not its JSON value', secondRowCell, twoRows, '`amountMinor`'],
    ['a cell left empty', cell('fxSource', ''), PLANT, '`fxSource`'],
    ['a cell filled where the row has no member', cell('note', 'x'), PLANT, '`note`'],
    ['the scope in another key order', cell('scope', JSON.stringify({ repos: PLANT_ROW.scope.repos, kind: PLANT_ROW.scope.kind })), PLANT, '`scope`'],
    ['no data line', `${headerLine}\n`, PLANT, '0 data line(s)'],
    ['a data line too many', `${headerLine}\n${firstLine}\n${firstLine}\n`, PLANT, '2 data line(s)'],
    ['a field quoted where no quote is needed', text.replace(`\n${line[0]},`, `\n"${line[0]}",`), PLANT, 'needs no quote'],
    ['carriage returns before the line feeds', text.replace(/\n/g, '\r\n'), PLANT, 'carriage return'],
    ['a last line with no line feed', text.slice(0, -1), PLANT, 'line feed'],
    ['a credit-month month\'s twin without its five columns', text, edited((document) => { document.poolBasis = 'credit-month'; }), '`assignedLedId`'],
    ['a JSON row carrying a member its month\'s header has no column for', text, rowEdited((row) => { row.assignedLedId = row.ledId; }), '`assignedLedId`'],
    ['a credit-month column on a month not on that key', csvOf([[...header, 'assignedLedId'], [...line, '']]), PLANT, '`assignedLedId`'],
    ['a rate with no source, in both twins', twinOf(noSource), noSource, '`fxSource`'],
    ['a rate with no day, in both twins', twinOf(noDay), noDay, '`fxDate`'],
    ['a source amount with no currency, in both twins', twinOf(noCurrency), noCurrency, '`srcCurrency`'],
  ];
  for (const [what, plantedText, plantedDocument, word] of mustFlag) {
    const found = twinProblems(plantedText, plantedDocument, PLANT_RULE, 'planted');
    if (found.length === 0) problems.push(`the twin rules pass ${what}`);
    else if (!found.some((problem) => problem.includes(word))) {
      problems.push(`the twin rules flag ${what} without naming ${word}: ${found.join(' | ')}`);
    }
  }

  // The other way round: what the producers write passes, whatever the document's shape.
  const creditMonth = edited((document) => { document.poolBasis = 'credit-month'; });
  const ownCurrency = strip(['srcAmountMinor', 'srcCurrency', 'fxRate', 'fxSource', 'fxDate']);
  const scopeReordered = rowEdited((row) => { row.scope = Object.fromEntries(Object.entries(row.scope).reverse()); });
  const noBasis = edited((document) => { delete document.poolBasis; });
  const noteTwoLines = rowEdited((row) => { row.note = 'two\nlines'; });
  const mustPass = [
    ['the text the producers write from the planted document', text, PLANT],
    ['that text beside a JSON twin whose scope lists its keys in another order (the cell is its RFC 8785 text)', text, scopeReordered],
    ['two rows as two lines', twinOf(twoRows), twoRows],
    ['a credit-month month with its five columns', twinOf(creditMonth), creditMonth],
    ['a month that names no poolBasis: the header without the five credit-month columns', text, noBasis],
    ['a row in the ledger\'s own currency: no source amount, currency, rate, source or day', twinOf(ownCurrency), ownCurrency],
    ['a note holding a line feed, quoted as RFC 4180 writes it', twinOf(noteTwoLines), noteTwoLines],
  ];
  for (const [what, passingText, passingDocument] of mustPass) {
    const found = twinProblems(passingText, passingDocument, PLANT_RULE, 'planted');
    if (found.length !== 0) problems.push(`the twin rules flag ${what}: ${found.join(' | ')}`);
  }

  // The pairing, held to a description of this script's own: every CSV example is read, and each is paired with the
  // JSON example of its name — proved, not counted: the two pairs are run through the twin rules, and the two documents
  // are of different shapes (35 and 40 columns), so a pairing by the first name listed or by position is flagged. The
  // routes answer 206, so the twin is looked up at the CSV example's own status, not at a fixed one; and each broken
  // pairing is refused.
  const PLANT_JSON = '/planted/{month}.json';
  const PLANT_CSV = '/planted/{month}.csv';
  const PLANT_STATUS = 206;
  const answering = (mediaType, media) => ({ get: { responses: { [PLANT_STATUS]: { content: { [mediaType]: media } } } } });
  const pairingOf = (edit) => {
    const description = {
      paths: {
        [PLANT_JSON]: answering('application/json', {
          schema: { $ref: '../schemas/ledger-export.v1.json' },
          examples: { another: { value: structuredClone(creditMonth) }, planted: { value: structuredClone(PLANT) } },
        }),
        [PLANT_CSV]: answering('text/csv', {
          schema: { type: 'string' },
          examples: { planted: { value: text }, another: { value: twinOf(creditMonth) } },
        }),
      },
    };
    edit(description);
    return csvTwinPairs(description);
  };
  const jsonTwin = (description) => description.paths[PLANT_JSON].get.responses[PLANT_STATUS].content['application/json'];
  const paired = pairingOf(() => {});
  if (paired.found.length !== 0 || paired.pairs.length !== 2) {
    problems.push(`the pairing does not read every CSV example of the planted description: ${paired.found.join(' | ') || `${paired.pairs.length} pair(s), where it has 2`}`);
  }
  for (const pair of paired.pairs) {
    const found = twinProblems(pair.text, pair.document, pair.rule, 'planted');
    if (found.length !== 0) {
      problems.push(`the pairing does not pair a CSV example with the JSON example of its name (${pair.where}): ${found.join(' | ')}`);
    }
  }
  const pairing = [
    // [what, edit, a word the problems must name]
    ['a CSV example whose JSON twin has no example of its name', (description) => { delete jsonTwin(description).examples.planted; }, 'has no application/json example "planted"'],
    ['a CSV route with no JSON twin route', (description) => { delete description.paths[PLANT_JSON]; }, `no ${PLANT_JSON} route`],
    ['a JSON twin whose contract has no header rule here', (description) => { jsonTwin(description).schema = { $ref: '../schemas/stats.v1.json' }; }, 'no rule here reads'],
  ];
  for (const [what, edit, word] of pairing) {
    const { found } = pairingOf(edit);
    if (found.length === 0) problems.push(`the pairing passes ${what}`);
    else if (!found.some((problem) => problem.includes(word))) {
      problems.push(`the pairing refuses ${what} without naming ${word}: ${found.join(' | ')}`);
    }
  }
  return mustFlag.length + mustPass.length + 1 + paired.pairs.length + pairing.length;
}
const plantedCases = plantTwinRules();

const columns = twins.pairs.map((pair) => pair.rule.header(pair.document).length);
fail(
  problems,
  `${checked} API-description examples validate against their schemas; ` +
    `${twins.pairs.length} CSV example(s) are the flat twin of their JSON example: ${twinLines} row(s) of ` +
    `${[...new Set(columns)].join('/')} column(s), cell for cell, the header by ledger-export.v1's rule and every line ` +
    `keeping ledger-row.v1's dependentRequired; the twin rules hold against ${plantedCases} planted cases`,
);
