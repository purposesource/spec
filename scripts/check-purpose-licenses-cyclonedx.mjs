#!/usr/bin/env node
/**
 * Gate: the SBOM-compatible listing is the compliance export's lines and nothing else, and its profile still refuses what
 * the file must never hold.
 *
 * `purpose-licenses-cyclonedx.v1` is the file FS-04 FS04-067 calls `/exports/sbom`: the lines of `purpose-licenses.csv`
 * (`purpose-licenses.v1`) as a CycloneDX 1.6 JSON file, one component per line. JSON Schema can say what a component holds.
 * It cannot say that the components are the CSV's lines, one each and in the CSV's order, that each member is derived from
 * its line, or that the file has one form, so this gate holds the profile and the examples to them:
 *
 *   THE COLUMNS (`schemas/purpose-licenses-cyclonedx.v1.json`)
 *     each of the thirteen columns' rules in `$defs`, and `none` and `day`, is purpose-licenses.v1's own, member for
 *     member; a component's `properties` are exactly the thirteen fields, named `purposesource:` + the column, in the
 *     header's order, each held to its column's rule. So a change to one contract's column that the other does not make
 *     is red here, in the same run.
 *
 *   THE FILE (`examples/purpose-licenses-cyclonedx.v1*.example.json`)
 *     twin      each example has its CSV twin, `examples/purpose-licenses.v1*.example.csv` of the same state;
 *     lines     its components are that file's lines, one each and in its order, each component the line's image by
 *               the mapping below, and its bytes are that document as the api writes it: every character printable ASCII
 *               or a line feed, no byte-order mark, members in the profile's order, two spaces of indentation, a final
 *               line feed;
 *     one each  no two components share a `bom-ref`;
 *     lines too each component's `properties`, read as a record keyed by the column, is a line purpose-licenses.v1
 *               admits.
 *   Each rule is held to planted files it must flag.
 *
 *   THE MAPPING. `bom-ref` is `entId`; `type` `application`; the one licence expression `LicenseRef-PurposeSource-1.0`.
 *   Where the line names its repository by name, `group` and `name` are the name's owner and repository, `purl` is
 *   `pkg:github/{owner}/{name}` in lower case and the one `vcs` reference is `https://github.com/{owner}/{name}`. Where it
 *   names its repository by id alone, `name` is the id and there is no `group`, `purl` or reference; where it names none,
 *   `name` is the `entId`. The mapping's image of every example line, and of a repository renamed in mixed case, a name
 *   with a dot and an owner with a double or a trailing hyphen, must be admitted by the profile.
 *
 *   REFUSALS. The profile still refuses, by its own keywords: a serial number, a `metadata` block (a timestamp, a
 *   supplier), another format, CycloneDX version, BOM version or `$schema`, and any other top-level member; a component of
 *   another type, without its `bom-ref` or with one that is no Entitlement id, with an empty name, or with any member
 *   CycloneDX defines that the file never holds (a supplier, a copyright, a version); another licence, a second one, a
 *   licence by id, or a licence's `licensing` block, which names a licensee and a purchaser; a purl in upper case, of
 *   another type or with a version, an address on another host, a reference of another type or a second one; an owner
 *   beginning with a hyphen or longer than 39 characters, in the owner, the purl, the address and the field, each alone; a
 *   named repository missing its owner, purl or address, and any of the three where the line names none by name; a
 *   property the header does not name (an amount, a payer, a coverage answer), a field missing, two swapped, one without
 *   the prefix or without its value; each column's own refusals; and the six joining rules of purpose-licenses.v1. It
 *   still admits a Portfolio, a pending purchase with no sub-state, a test-mode Entitlement, a repository renamed in mixed
 *   case, a name with a dot, an owner with a double or a trailing hyphen (older GitHub logins carry both) and one of 39
 *   characters. Each refusal and admission holds twice: where `format` is asserted, and where it is an annotation, as
 *   draft 2020-12 has it by default, except 30 February, which only an asserted `format` can see.
 *
 * Run: node scripts/check-purpose-licenses-cyclonedx.mjs
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { isDeepStrictEqual } from 'node:util';

import { csvTable } from './lib/csv.mjs';
import { EXAMPLE_DIR, SCHEMA_DIR, createAjv, createValidatorWithAllSchemas, readJson, fail } from './lib/spec.mjs';

const KEY = 'purpose-licenses-cyclonedx.v1';
const CSV_KEY = 'purpose-licenses.v1';
const PREFIX = 'purposesource:';
const CDX_SCHEMA = 'http://cyclonedx.org/schema/bom-1.6.schema.json';
const LICENCE = 'LicenseRef-PurposeSource-1.0';

const problems = [];
const profile = readJson(join(SCHEMA_DIR, `${KEY}.json`));
const lines = readJson(join(SCHEMA_DIR, `${CSV_KEY}.json`));
const { ajv } = createValidatorWithAllSchemas();
const validateFile = ajv.getSchema(profile.$id);
const validateLine = ajv.getSchema(lines.$id);
if (!validateFile || !validateLine) fail([`${KEY} or ${CSV_KEY} did not resolve by $id`], '');
const header = lines['x-psn']?.csvHeader;
if (!Array.isArray(header)) fail([`${CSV_KEY} names no x-psn.csvHeader`], '');

/** The same profile as a validator that takes `format` as an annotation reads it (draft 2020-12's default). */
const withoutFormats = (node) => {
  if (Array.isArray(node)) return node.map(withoutFormats);
  if (node === null || typeof node !== 'object') return node;
  return Object.fromEntries(Object.entries(node).filter(([key]) => key !== 'format').map(([key, value]) => [key, withoutFormats(value)]));
};
const validateFileFormatBlind = createAjv().compile(withoutFormats(profile));

const sameList = (a, b) => Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((v, k) => v === b[k]);

/* ----------------------------------------------------------------------------- the columns */

/** What the column rule finds in a profile: purpose-licenses.v1's thirteen rules, copied whole, and the fields' tuple. */
const columnProblems = (doc) => {
  const found = [];
  for (const column of header) {
    if (!isDeepStrictEqual(doc.$defs?.[column], lines.properties[column])) {
      found.push(`$defs.${column} is not ${CSV_KEY}'s column ${column}, member for member`);
    }
  }
  for (const def of ['none', 'day']) {
    if (!isDeepStrictEqual(doc.$defs?.[def], lines.$defs[def])) found.push(`$defs.${def} is not ${CSV_KEY}'s $defs.${def}`);
  }
  const tuple = doc.$defs?.component?.properties?.properties;
  const items = tuple?.prefixItems ?? [];
  if (!sameList(items.map((item) => item?.properties?.name?.const), header.map((column) => PREFIX + column))) {
    found.push(`a component's properties are not ${JSON.stringify(header.map((column) => PREFIX + column))}, in that order`);
  }
  if (!sameList(items.map((item) => item?.properties?.value?.$ref), header.map((column) => `#/$defs/${column}`))) {
    found.push('a field is not held to its own column\'s rule');
  }
  if (tuple?.items !== false || tuple?.minItems !== header.length) {
    found.push(`a component's properties admit other than the ${header.length} fields`);
  }
  return found;
};

problems.push(...columnProblems(profile).map((p) => `schemas/${KEY}.json: ${p}`));

const widened = structuredClone(profile);
widened.$defs.band.anyOf[1].pattern = '^.*$';
const renamed = structuredClone(profile);
renamed.$defs.component.properties.properties.prefixItems[11].properties.name.const = `${PREFIX}price`;
const opened = structuredClone(profile);
delete opened.$defs.component.properties.properties.items;
const plainDay = structuredClone(profile);
delete plainDay.$defs.day.format;
for (const [what, doc] of [
  ['a band rule wider than the CSV\'s', widened],
  ['a field renamed', renamed],
  ['the fields open to more', opened],
  ['a day without its calendar', plainDay],
]) {
  if (columnProblems(doc).length === 0) problems.push(`the column rule passes ${what}`);
}

/* ------------------------------------------------------------------------------- the file */

/** The image of one CSV line: the mapping the profile's description states. */
const componentOf = (record) => {
  const component = { type: 'application', 'bom-ref': record.entId };
  const slash = record.repoNameWithOwner.indexOf('/');
  const owner = slash > 0 ? record.repoNameWithOwner.slice(0, slash) : null;
  const repo = slash > 0 ? record.repoNameWithOwner.slice(slash + 1) : null;
  if (owner !== null) component.group = owner;
  component.name = repo ?? (record.repoNodeId || record.entId);
  component.licenses = [{ expression: LICENCE }];
  if (owner !== null) {
    component.purl = `pkg:github/${owner.toLowerCase()}/${repo.toLowerCase()}`;
    component.externalReferences = [{ type: 'vcs', url: `https://github.com/${owner}/${repo}` }];
  }
  component.properties = header.map((column) => ({ name: PREFIX + column, value: record[column] }));
  return component;
};

/** The whole file the lines make, as the api writes it. */
const fileOf = (records) =>
  `${JSON.stringify({ $schema: CDX_SCHEMA, bomFormat: 'CycloneDX', specVersion: '1.6', version: 1, components: records.map(componentOf) }, null, 2)}\n`;

/** A component's fields, as the record a CSV reader keys by the header. */
const recordOf = (component) =>
  Object.fromEntries((component.properties ?? []).map((p) => [String(p.name).slice(PREFIX.length), p.value]));

/** What the file rules find in one JSON text, against the CSV text it must be the image of. */
const fileProblems = (text, csvText, at) => {
  const found = [];
  for (let k = 0; k < text.length; k += 1) {
    const code = text.charCodeAt(k);
    if (code !== 0x0a && (code < 0x20 || code > 0x7e)) {
      found.push(`${at}: character ${k + 1} (U+${code.toString(16).toUpperCase().padStart(4, '0')}) is not printable ASCII`);
      break;
    }
  }
  const table = csvTable(csvText, header);
  found.push(...table.problems.map((p) => `${at}'s CSV twin: ${p}`));
  let doc;
  try {
    doc = JSON.parse(text);
  } catch (error) {
    found.push(`${at}: not JSON (${error.message})`);
    return { found, components: 0 };
  }
  if (!validateFile(doc)) found.push(`${at}: ${ajv.errorsText(validateFile.errors)}`);
  const components = Array.isArray(doc.components) ? doc.components : [];
  if (components.length !== table.rows.length) {
    found.push(`${at}: ${components.length} component(s) for the CSV's ${table.rows.length} line(s)`);
  }
  const seen = new Map();
  components.forEach((component, index) => {
    const where = `${at} component ${index + 1}`;
    const row = table.rows[index];
    if (row !== undefined && !isDeepStrictEqual(component, componentOf(row))) {
      found.push(`${where} (${component['bom-ref']}) is not the image of the CSV's line ${table.lines[index]} (${row.entId})`);
    }
    if (seen.has(component['bom-ref'])) found.push(`${where}: bom-ref ${component['bom-ref']} is component ${seen.get(component['bom-ref'])}'s too`);
    else seen.set(component['bom-ref'], index + 1);
    const record = recordOf(component);
    if (!validateLine(record)) found.push(`${where}: its fields are a line ${CSV_KEY} refuses: ${ajv.errorsText(validateLine.errors)}`);
  });
  if (found.length === 0 && text !== fileOf(table.rows)) {
    found.push(`${at}: the right document in another form (member order, indentation, line ends or a final line feed)`);
  }
  return { found, components: components.length };
};

const exampleFiles = readdirSync(EXAMPLE_DIR).filter((file) => file.startsWith(`${KEY}.`) && file.endsWith('.example.json')).sort();
const twinOf = (file) => `${CSV_KEY}${file.slice(KEY.length, -'.json'.length)}.csv`;
let exampleComponents = 0;
for (const file of exampleFiles) {
  const twin = twinOf(file);
  if (!existsSync(join(EXAMPLE_DIR, twin))) {
    problems.push(`examples/${file}: no CSV twin examples/${twin}`);
    continue;
  }
  const { found, components } = fileProblems(
    readFileSync(join(EXAMPLE_DIR, file), 'utf8'),
    readFileSync(join(EXAMPLE_DIR, twin), 'utf8'),
    `examples/${file}`,
  );
  problems.push(...found);
  exampleComponents += components;
}
if (!exampleFiles.includes(`${KEY}.example.json`)) problems.push(`examples/${KEY}.example.json is missing`);
if (!exampleFiles.includes(`${KEY}.empty.example.json`)) problems.push(`examples/${KEY}.empty.example.json (no Entitlement) is missing`);

const mainText = readFileSync(join(EXAMPLE_DIR, `${KEY}.example.json`), 'utf8');
const mainCsv = readFileSync(join(EXAMPLE_DIR, `${CSV_KEY}.example.csv`), 'utf8');
const base = JSON.parse(mainText);
const planted = (fn) => {
  const doc = structuredClone(base);
  fn(doc);
  return `${JSON.stringify(doc, null, 2)}\n`;
};
const mustFlag = [
  ['the components in another order', planted((d) => { d.components.reverse(); })],
  ['a line with no component', planted((d) => { d.components.pop(); })],
  ['a component for no line', planted((d) => { d.components.push(structuredClone(d.components[0])); })],
  ['two components sharing a bom-ref', planted((d) => { d.components[1]['bom-ref'] = d.components[0]['bom-ref']; })],
  ['a name that is the id where the line names the repository by name', planted((d) => { d.components[0].name = 'R_kgDOSMPL0003'; })],
  ['the entId as the name of a repository named by its id', planted((d) => { d.components[2].name = d.components[2]['bom-ref']; })],
  ['a field changed from its line', planted((d) => { d.components[4].properties[9].value = 'false'; })],
  ['an address in lower case where the name is not', planted((d) => {
    d.components[0].properties[3].value = 'Example-Maintainers/cell-renderer';
    d.components[0].group = 'Example-Maintainers';
    d.components[0].externalReferences[0].url = 'https://github.com/example-maintainers/cell-renderer';
  })],
  ['carriage returns', mainText.replace(/\n/g, '\r\n')],
  ['a byte-order mark', `﻿${mainText}`],
  ['no final line feed', mainText.slice(0, -1)],
  ['compact JSON', `${JSON.stringify(base)}\n`],
  ['four spaces of indentation', `${JSON.stringify(base, null, 4)}\n`],
  ['members in another order', `${JSON.stringify({ bomFormat: base.bomFormat, $schema: base.$schema, specVersion: base.specVersion, version: base.version, components: base.components }, null, 2)}\n`],
  ['a character outside ASCII', mainText.replace('cell-renderer"', 'cell-rendérer"')],
];
for (const [what, text] of mustFlag) {
  if (fileProblems(text, mainCsv, 'planted').found.length === 0) problems.push(`the file rules pass ${what}`);
}

// The mapping on names the examples do not hold: a repository renamed in mixed case, a name with a dot, and owners with a
// double and a trailing hyphen, which GitHub serves for older logins. Each image must be admitted by the profile, so a
// mapping that kept the purl's case (which the `github` type forbids) is red here.
const mainRows = csvTable(mainCsv, header).rows;
const mappedLines = [
  ...mainRows,
  { ...mainRows[4], repoNameWithOwner: 'Example-Org/Formula-Engine' },
  { ...mainRows[4], repoNameWithOwner: 'example-maintainers/formula.engine' },
  { ...mainRows[4], repoNameWithOwner: 'octo--org/x' },
  { ...mainRows[4], repoNameWithOwner: 'octo-/x' },
];
for (const record of mappedLines) {
  const image = { $schema: CDX_SCHEMA, bomFormat: 'CycloneDX', specVersion: '1.6', version: 1, components: [componentOf(record)] };
  if (!validateFile(image)) {
    problems.push(`the mapping's image of ${record.entId} (${record.repoNameWithOwner || 'no name'}) is refused: ${ajv.errorsText(validateFile.errors)}`);
  }
}

/* --------------------------------------------------------------------- what the profile refuses */

// The main example's components, by index: 0 a pending Project named by name; 1 a lapsed Pass with no term; 2 a revoked
// Project named by id alone; 4 an active Project named by name; 5 an active Pass.
const doc = (fn) => {
  const d = structuredClone(base);
  fn(d);
  return d;
};
const field = (component, column) => component.properties.find((p) => p.name === PREFIX + column);
const set = (component, column, value) => { field(component, column).value = value; };
const unname = (component) => {
  delete component.group;
  delete component.purl;
  delete component.externalReferences;
};

const mustRefuse = [
  ['a serial number', doc((d) => { d.serialNumber = 'urn:uuid:3e671687-395b-41f5-a30f-a58921a69b79'; })],
  ['a metadata block with a timestamp', doc((d) => { d.metadata = { timestamp: '2026-11-24T08:00:00Z' }; })],
  ['a metadata block naming a supplier', doc((d) => { d.metadata = { supplier: { name: 'Example AG' } }; })],
  ['a dependency graph', doc((d) => { d.dependencies = []; })],
  ['another format', doc((d) => { d.bomFormat = 'SPDX'; })],
  ['CycloneDX 1.5', doc((d) => { d.specVersion = '1.5'; })],
  ['a second BOM version', doc((d) => { d.version = 2; })],
  ['no $schema', doc((d) => { delete d.$schema; })],
  ['the $schema of CycloneDX 1.5', doc((d) => { d.$schema = 'http://cyclonedx.org/schema/bom-1.5.schema.json'; })],
  ['no components', doc((d) => { delete d.components; })],
  ['the same component twice', doc((d) => { d.components.push(structuredClone(d.components[0])); })],
  ['a component of another type', doc((d) => { d.components[0].type = 'library'; })],
  ['a component with no bom-ref', doc((d) => { delete d.components[0]['bom-ref']; })],
  ['a bom-ref that is no Entitlement id', doc((d) => { d.components[0]['bom-ref'] = 'R_kgDOSMPL0003'; })],
  ['an empty name', doc((d) => { d.components[2].name = ''; })],
  ['a supplier, who would be a payer', doc((d) => { d.components[4].supplier = { name: 'Example AG' }; })],
  ['a copyright', doc((d) => { d.components[4].copyright = 'Example AG'; })],
  ['a version', doc((d) => { d.components[4].version = '1.0.0'; })],
  ['another licence', doc((d) => { d.components[4].licenses[0].expression = 'MIT'; })],
  ['a second licence', doc((d) => { d.components[4].licenses.push({ expression: 'MIT' }); })],
  ['a licence by id', doc((d) => { d.components[4].licenses = [{ license: { id: 'Apache-2.0' } }]; })],
  ['a licence expression with a member of its own', doc((d) => { d.components[4].licenses[0].acknowledgement = 'declared'; })],
  ['a licence with its licensing terms (licensee, purchaser)', doc((d) => {
    d.components[4].licenses = [{ license: { name: 'Purpose Source License 1.0', licensing: { purchaser: { organization: { name: 'Example AG' } } } } }];
  })],
  ['a purl in upper case', doc((d) => { d.components[4].purl = 'pkg:github/Example-Maintainers/formula-engine'; })],
  ['a purl of another type', doc((d) => { d.components[4].purl = 'pkg:npm/formula-engine'; })],
  ['a purl with a version', doc((d) => { d.components[4].purl = 'pkg:github/example-maintainers/formula-engine@v1.0.0'; })],
  ['an address on another host', doc((d) => { d.components[4].externalReferences[0].url = 'https://gitlab.com/example-maintainers/formula-engine'; })],
  ['an owner beginning with a hyphen', doc((d) => { d.components[4].group = '-octo'; })],
  ['an owner of 40 characters', doc((d) => { d.components[4].group = 'o'.repeat(40); })],
  ['a purl whose owner begins with a hyphen', doc((d) => { d.components[4].purl = 'pkg:github/-octo/formula-engine'; })],
  ['a purl whose owner has 40 characters', doc((d) => { d.components[4].purl = `pkg:github/${'o'.repeat(40)}/formula-engine`; })],
  ['an address whose owner begins with a hyphen', doc((d) => { d.components[4].externalReferences[0].url = 'https://github.com/-octo/formula-engine'; })],
  ['an address whose owner has 40 characters', doc((d) => {
    d.components[4].externalReferences[0].url = `https://github.com/${'o'.repeat(40)}/formula-engine`;
  })],
  ['a field naming an owner that begins with a hyphen', doc((d) => { set(d.components[4], 'repoNameWithOwner', '-octo/formula-engine'); })],
  ['a field naming an owner of 40 characters', doc((d) => { set(d.components[4], 'repoNameWithOwner', `${'o'.repeat(40)}/formula-engine`); })],
  ['a reference of another type', doc((d) => { d.components[4].externalReferences[0].type = 'website'; })],
  ['a second reference', doc((d) => {
    d.components[4].externalReferences.push({ type: 'issue-tracker', url: 'https://github.com/example-maintainers/formula-engine/issues' });
  })],
  ['a repository named by name with no owner', doc((d) => { delete d.components[4].group; })],
  ['a repository named by name with no purl', doc((d) => { delete d.components[4].purl; })],
  ['a repository named by name with no address', doc((d) => { delete d.components[4].externalReferences; })],
  ['a purl on a repository named by its id alone', doc((d) => { d.components[2].purl = 'pkg:github/example-maintainers/sheet-tools'; })],
  ['an owner on a Pass', doc((d) => { d.components[5].group = 'example-maintainers'; })],
  ['an address on a Pass', doc((d) => {
    d.components[5].externalReferences = [{ type: 'vcs', url: 'https://github.com/example-maintainers/formula-engine' }];
  })],
  ['an amount', doc((d) => { d.components[4].properties.push({ name: `${PREFIX}amount`, value: '1425.05' }); })],
  ['a payer', doc((d) => { d.components[4].properties.push({ name: `${PREFIX}payer`, value: 'Example AG' }); })],
  ['a coverage answer', doc((d) => { d.components[4].properties.push({ name: `${PREFIX}coverage`, value: 'covered' }); })],
  ['a field missing', doc((d) => { d.components[4].properties.pop(); })],
  ['two fields swapped', doc((d) => {
    const p = d.components[4].properties;
    [p[0], p[1]] = [p[1], p[0]];
  })],
  ['a field named without the prefix', doc((d) => { d.components[4].properties[0].name = 'entId'; })],
  ['a field with no value', doc((d) => { delete d.components[4].properties[11].value; })],
  ['a field with a member of its own', doc((d) => { d.components[4].properties[11].note = 'list price'; })],
  ['the donation lane', doc((d) => { set(d.components[5], 'lane', 'donation'); })],
  ['the published record\'s `void` as a status', doc((d) => { set(d.components[4], 'status', 'void'); })],
  ['the stored hold `screening-hold`', doc((d) => { set(d.components[0], 'pendingSubstate', 'screening-hold'); })],
  ['a day in another form', doc((d) => { set(d.components[4], 'termStart', '01/06/2027'); })],
  ['30 February', doc((d) => { set(d.components[4], 'termStart', '2027-02-30'); }), 'calendar'],
  ['a formula', doc((d) => { set(d.components[4], 'band', '=1+1'); })],
  ['a band with a currency', doc((d) => { set(d.components[4], 'band', 'EUR 1-5B'); })],
  ['autoRenew `yes`', doc((d) => { set(d.components[4], 'autoRenew', 'yes'); })],
  ['sandbox `TRUE`', doc((d) => { set(d.components[4], 'sandbox', 'TRUE'); })],
  ['a Project with no repository', doc((d) => {
    set(d.components[4], 'repoNodeId', '');
    set(d.components[4], 'repoNameWithOwner', '');
    unname(d.components[4]);
  })],
  ['a Pass naming a repository', doc((d) => { set(d.components[5], 'repoNodeId', 'R_kgDOSMPL0009'); })],
  ['a name without its id', doc((d) => {
    set(d.components[5], 'repoNameWithOwner', 'example-maintainers/formula-engine');
    d.components[5].group = 'example-maintainers';
    d.components[5].purl = 'pkg:github/example-maintainers/formula-engine';
    d.components[5].externalReferences = [{ type: 'vcs', url: 'https://github.com/example-maintainers/formula-engine' }];
  })],
  ['a sub-state on an active line', doc((d) => { set(d.components[4], 'pendingSubstate', 'provisional'); })],
  ['a term with one date', doc((d) => { set(d.components[4], 'termEnd', ''); })],
  ['an active line with no term', doc((d) => {
    set(d.components[4], 'termStart', '');
    set(d.components[4], 'termEnd', '');
  })],
];
for (const [what, d, only] of mustRefuse) {
  if (validateFile(d)) problems.push(`${KEY}: admits ${what}`);
  if (only !== 'calendar' && validateFileFormatBlind(d)) problems.push(`${KEY}: admits ${what} where \`format\` is an annotation`);
  if (only === 'calendar' && !validateFileFormatBlind(d)) problems.push(`${KEY}: refuses ${what} where \`format\` is an annotation, so the rule is not the calendar's`);
}

const mustAdmit = [
  ['a Portfolio', doc((d) => { set(d.components[5], 'lane', 'portfolio'); })],
  ['a pending purchase with no sub-state', doc((d) => { set(d.components[0], 'pendingSubstate', ''); })],
  ['a test-mode Entitlement', doc((d) => { set(d.components[4], 'sandbox', 'true'); })],
  ['a repository renamed in mixed case', doc((d) => {
    set(d.components[4], 'repoNameWithOwner', 'Example-Org/Formula-Engine');
    d.components[4].group = 'Example-Org';
    d.components[4].name = 'Formula-Engine';
    d.components[4].purl = 'pkg:github/example-org/formula-engine';
    d.components[4].externalReferences[0].url = 'https://github.com/Example-Org/Formula-Engine';
  })],
  ['a name with a dot', doc((d) => {
    set(d.components[4], 'repoNameWithOwner', 'example-maintainers/formula.engine');
    d.components[4].name = 'formula.engine';
    d.components[4].purl = 'pkg:github/example-maintainers/formula.engine';
    d.components[4].externalReferences[0].url = 'https://github.com/example-maintainers/formula.engine';
  })],
  ...[
    ['an owner with a double hyphen, as older GitHub logins have', 'octo--org'],
    ['an owner with a trailing hyphen, as older GitHub logins have', 'octo-'],
    ['an owner of 39 characters', 'o'.repeat(39)],
  ].map(([what, owner]) => [what, doc((d) => {
    set(d.components[4], 'repoNameWithOwner', `${owner}/x`);
    d.components[4].group = owner;
    d.components[4].name = 'x';
    d.components[4].purl = `pkg:github/${owner}/x`;
    d.components[4].externalReferences[0].url = `https://github.com/${owner}/x`;
  })]),
  ['no Entitlement', doc((d) => { d.components = []; })],
];
for (const [what, d] of mustAdmit) {
  if (!validateFile(d)) problems.push(`${KEY}: refuses ${what} — ${ajv.errorsText(validateFile.errors)}`);
  if (!validateFileFormatBlind(d)) problems.push(`${KEY}: refuses ${what} where \`format\` is an annotation`);
}

fail(
  problems,
  `purpose-licenses-cyclonedx: the profile's columns are ${CSV_KEY}'s ${header.length} (the rule flags 4 planted profiles); ` +
    `${exampleFiles.length} example(s) are their CSV twins' lines, one component each in the CSV's order, over ` +
    `${exampleComponents} component(s); the file rules flag ${mustFlag.length} planted files; the mapping's images of ` +
    `${mappedLines.length} lines are admitted; ` +
    `${mustRefuse.length} refusals and ${mustAdmit.length} admissions stand, with \`format\` asserted and as an annotation`,
);
