#!/usr/bin/env node
/**
 * Gate: the examples that verify a signed licence record offline (examples/verify, in Python, Go
 * and .NET) give the published verdict, all three the same one.
 *
 * Somebody will copy these files into the tool that decides whether their company holds a licence,
 * so they are run here as that company would run them, over:
 *
 *   THE FROZEN VECTORS  every certificate of coverage/waiver-certificate-vectors.json, and the first
 *                       of them under every key set of that file;
 *   THE SAMPLE RECORD   examples/verify/sample: verified as it is, and refused with one character
 *                       changed (one in 25, and the first and last of each part), added or missing,
 *                       and under a key set that does not carry its key;
 *   THE WHOLE RULE      tokens signed here with a key made for this run, so that every code of
 *                       `x-psn.keyVerdict` in schemas/jwks.v1.json, every signing-instant claim and
 *                       both ends of a key's window are reached; and tokens written to break a
 *                       reader, which must be refused and not crash it.
 *
 * An accepted token must print the exact bytes that were signed, and a refused one must print none.
 * The sample itself is held to its contract: the payload to entitlement-record.v1, its key set to
 * the frozen vectors' own. The comparison is proved able to fail first.
 *
 * WHAT IT NEEDS. Python 3.11 with `cryptography`, Go 1.21 and the .NET 10 SDK. A language that is not
 * installed prints a `skip  verify-examples (…)` line and is not counted; where `CI` is set it is a
 * failure, so a green pipeline has run all three. This package gains no dependency for them.
 *
 * The sample was signed once, with the website's fixture key `psn-dev-2026-1`, whose private half is
 * published on purpose. A signature is random, so the file is kept and never written again here.
 *
 * Run: node scripts/check-verify-examples.mjs
 */
import { spawnSync } from 'node:child_process';
import { generateKeyPairSync, sign } from 'node:crypto';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { EXAMPLE_DIR, ROOT, config, createValidatorWithAllSchemas, fail, readJson } from './lib/spec.mjs';

const VERIFY_DIR = join(EXAMPLE_DIR, 'verify');
const problems = [];
const cases = [];

/** One token under one key set, and the code it must get; ANY_REFUSAL where the code may differ by language. */
const ANY_REFUSAL = 'any refusal';
const add = (id, keySet, token, want) => cases.push({ id, keySet, token, want });

const vectors = readJson(join(ROOT, 'coverage', 'waiver-certificate-vectors.json'));
const { codes, signingInstant } = readJson(join(ROOT, 'schemas', 'jwks.v1.json'))['x-psn'].keyVerdict;
const accepts = (code) => codes[code] === 'accept' || codes[code] === 'warn';
const payloadBytes = (token) => Buffer.from(token.split('.')[1], 'base64url');

/* ----------------------------------------------------------------------- the frozen vectors */

const FROZEN = [
  ['waiver', 'active', 'key_active'],
  ['waiver', 'retired', 'key_retired'],
  ['waiver', 'pending', 'key_pending'],
  ['waiver', 'compromisedEarly', 'signed_after_compromise'],
  ['waiver', 'compromisedLate', 'key_compromised_before'],
  ['waiver', 'unmanaged', 'key_test_unmanaged'],
  ['waiver', 'otherKey', 'kid_unknown'],
  ['waiver', 'ambiguous', 'kid_ambiguous'],
  ['periodEnded', 'active', 'key_active'],
  ['issuedLate', 'active', 'key_active'],
  ['issuedLate', 'retired', 'signed_after_window'],
  ['supporter', 'active', 'key_active'],
  ['tampered', 'active', 'signature_invalid'],
  ['algNone', 'active', 'alg_unsupported'],
];
for (const [certificate, keySet, want] of FROZEN) {
  add(`frozen ${certificate} under ${keySet}`, vectors.keySets[keySet], vectors.certificates[certificate].jws, want);
}
for (const name of Object.keys(vectors.certificates)) {
  if (!FROZEN.some(([certificate]) => certificate === name)) problems.push(`the frozen certificate ${name} is run by no example`);
}
for (const name of Object.keys(vectors.keySets)) {
  if (!FROZEN.some(([, keySet]) => keySet === name)) problems.push(`the frozen key set ${name} is run by no example`);
}

/* ------------------------------------------------------------------------ the sample record */

const sample = readFileSync(join(VERIFY_DIR, 'sample', 'licence-record.jws'), 'utf8').trim();
const sampleKeys = readJson(join(VERIFY_DIR, 'sample', 'jwks.json'));

const validateRecord = createValidatorWithAllSchemas().ajv.getSchema(`${config().schemaBaseUrl}/entitlement-record.v1.json`);
if (!validateRecord(JSON.parse(payloadBytes(sample).toString('utf8')))) {
  problems.push(`examples/verify/sample/licence-record.jws is no entitlement-record.v1: ${JSON.stringify(validateRecord.errors)}`);
}
if (JSON.stringify(sampleKeys) !== JSON.stringify(vectors.keySets.active)) {
  problems.push('examples/verify/sample/jwks.json is not the key set `active` of coverage/waiver-certificate-vectors.json');
}

add('the sample record', sampleKeys, sample, 'key_active');
add('the sample record under a key set without its key', vectors.keySets.otherKey, sample, 'kid_unknown');
// The next character of the alphabet, so that the change stays base64url. In the signature's last
// character it moves only bits that carry nothing, which a lenient decoder reads as no change at all.
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const ends = [...sample.matchAll(/\.|$/g)].flatMap(({ index }) => [index - 1, index, index + 1]);
const places = [...sample].map((_, i) => i).filter((i) => i % 25 === 0 || ends.includes(i));
for (const i of places) {
  const next = ALPHABET[(ALPHABET.indexOf(sample[i]) + 1) % ALPHABET.length];
  add(`the sample record, character ${i} changed`, sampleKeys, sample.slice(0, i) + next + sample.slice(i + 1), ANY_REFUSAL);
}
add('the sample record, one character short', sampleKeys, sample.slice(0, -1), 'token_malformed');
add('the sample record, one character long', sampleKeys, `${sample}A`, 'signature_invalid');
add('the sample record, padded', sampleKeys, `${sample}==`, 'token_malformed');
add('the sample record, a line break in its signature', sampleKeys, `${sample.slice(0, -4)}\n${sample.slice(-4)}`, 'token_malformed');

/* --------------------------------------------------------------------------- the whole rule */

const { privateKey, publicKey } = generateKeyPairSync('ec', { namedCurve: 'P-256' });
const { x, y } = publicKey.export({ format: 'jwk' });
const b64u = (value) => Buffer.from(typeof value === 'string' ? value : JSON.stringify(value)).toString('base64url');
const signed = (header, payload) => {
  const text = `${b64u(header)}.${b64u(payload)}`;
  return `${text}.${sign('sha256', Buffer.from(text), { key: privateKey, dsaEncoding: 'ieee-p1363' }).toString('base64url')}`;
};

const OPENS = '2027-01-01T00:00:00Z';
const INSIDE = '2027-03-01T00:00:00Z';
const CLOSES = '2027-07-01T00:00:00Z';

/**
 * One key set carries every key below, each under a kid of its own, as a published set carries every
 * key ever used. A member given as undefined is left out.
 */
const allKeys = { keys: [] };
function key(changes = {}, kid = `psn-prod-2027-${allKeys.keys.length + 1}`) {
  const window = { notBefore: OPENS, notAfter: null };
  allKeys.keys.push({ kty: 'EC', crv: 'P-256', x, y, kid, use: 'sig', alg: 'ES256', 'psn:status': 'active', 'psn:validityWindow': window, ...changes });
  return kid;
}
const standing = (status, notBefore, notAfter) => key({ 'psn:status': status, 'psn:validityWindow': { notBefore, notAfter } });
const rule = (id, token, want) => add(id, allKeys, token, want);
const record = (kid, generatedAt = INSIDE) => signed({ alg: 'ES256', kid }, { schemaVersion: 1, generatedAt });

const active = key();
const HEADER = { alg: 'ES256', kid: active };
const CERTIFICATE = { ...HEADER, typ: 'application/psn-cert+jws' };
const CLAIM_VALUES = { iat: Date.parse(INSIDE) / 1000, asOf: INSIDE, generatedAt: INSIDE };
for (const { typ, contract, claim } of signingInstant) {
  const header = typ === null ? HEADER : { ...HEADER, typ };
  rule(`${contract}, dated by ${claim}`, signed(header, { [claim]: CLAIM_VALUES[claim] }), 'key_active');
  const others = Object.fromEntries(Object.entries(CLAIM_VALUES).filter(([name]) => name !== claim));
  rule(`${contract}, without ${claim}`, signed(header, others), 'signed_at_missing');
}

rule('no kid', signed({ alg: 'ES256' }, CLAIM_VALUES), 'kid_missing');
rule('a header naming its kid in capitals', signed({ alg: 'ES256', KID: active }, CLAIM_VALUES), 'kid_missing');
rule('another algorithm', signed({ ...HEADER, alg: 'HS256' }, CLAIM_VALUES), 'alg_unsupported');
rule('a critical extension', signed({ ...HEADER, crit: ['exp'], exp: 1 }, CLAIM_VALUES), 'token_malformed');
rule('a typ no contract dates', signed({ ...HEADER, typ: 'JWT' }, CLAIM_VALUES), 'typ_unknown');
rule('a typ of null', signed({ ...HEADER, typ: null }, CLAIM_VALUES), 'typ_unknown');
rule('a date without its offset', record(active, '2027-03-01T00:00:00'), 'signed_at_missing');
rule('a certificate dated by a string', signed(CERTIFICATE, { iat: '1803859200' }), 'signed_at_missing');
rule('a certificate dated by true', signed(CERTIFICATE, { iat: true }), 'signed_at_missing');

const retired = standing('retired', OPENS, CLOSES);
rule('at the instant the window opens', record(retired, OPENS), 'key_retired');
rule('a second before the window opens', record(retired, '2026-12-31T23:59:59Z'), 'signed_before_window');
rule('a second before the window closes', record(retired, '2027-06-30T23:59:59Z'), 'key_retired');
rule('at the instant the window closes', record(retired, CLOSES), 'signed_after_window');
rule('at that instant in another zone', record(retired, '2027-07-01T02:00:00+02:00'), 'signed_after_window');
rule('a second before it, in another zone', record(retired, '2027-07-01T01:59:59.000+02:00'), 'key_retired');
const compromised = standing('compromised', OPENS, CLOSES);
rule('before the window of a compromised key closed', record(compromised, '2027-06-30T23:59:59Z'), 'key_compromised_before');
rule('at the instant it closed', record(compromised, CLOSES), 'signed_after_compromise');
rule('under a pending key', record(standing('pending', OPENS, null)), 'key_pending');
rule('before the window of a pending key', record(standing('pending', CLOSES, null)), 'signed_before_window');

rule('a key of another curve', record(key({ crv: 'P-384' })), 'key_unusable');
rule('a key for encryption', record(key({ use: 'enc' })), 'key_unusable');
rule('a key without y', record(key({ y: undefined })), 'key_unusable');
rule('a key with a padded x', record(key({ x: `${x}=` })), 'key_unusable');
rule('a point off the curve', record(key({ y: x })), 'key_unusable');
rule('a production key without its standing', record(key({ 'psn:status': undefined, 'psn:validityWindow': undefined })), 'key_status_missing');
rule('a test key with a window and no status', record(key({ 'psn:status': undefined }, 'psn-dev-2027-1')), 'key_status_missing');
rule('a test key with a status of null and no window', record(key({ 'psn:status': null, 'psn:validityWindow': undefined }, 'psn-dev-2027-2')), 'key_status_unknown');
rule('a status of another word', record(key({ 'psn:status': 'revoked' })), 'key_status_unknown');
rule('a status without a window', record(key({ 'psn:validityWindow': undefined })), 'key_window_missing');
rule('a window that closes before it opens', record(standing('active', CLOSES, OPENS)), 'key_window_malformed');
rule('a window that opens on a day, not at an instant', record(standing('active', '2027-01-01', null)), 'key_window_malformed');
rule('a retired key with an open window', record(standing('retired', OPENS, null)), 'retired_key_open_window');
rule('a compromised key with an open window', record(standing('compromised', OPENS, null)), 'compromise_instant_missing');
rule('two keys under one kid', record(key({}, key())), 'kid_ambiguous');
add('a key set without keys', {}, record(active), 'kid_unknown');
add('another key under the same kid', sampleKeys, record('psn-dev-2026-1'), 'signature_invalid');

const unsigned = record(active).split('.').slice(0, 2).join('.');
const der = sign('sha256', Buffer.from(unsigned), privateKey).toString('base64url');
rule('an empty signature', `${unsigned}.`, 'token_malformed');
rule('a signature of zeros', `${unsigned}.${b64u('\0'.repeat(64))}`, 'signature_invalid');
rule('a signature in DER', `${unsigned}.${der}`, 'signature_invalid');
rule('nothing at all', '', 'token_malformed');
rule('a web page', '<!doctype html><title>Not found</title>', 'token_malformed');
rule('a payload that is a list', signed(HEADER, [1]), 'token_malformed');
rule('a payload that is not JSON', signed(HEADER, 'generatedAt'), 'token_malformed');
rule('a payload 100,000 lists deep', signed(HEADER, `{"generatedAt":"${INSIDE}","a":${'['.repeat(100_000)}${']'.repeat(100_000)}}`), ANY_REFUSAL);
rule('a kid that is half a surrogate pair', signed('{"alg":"ES256","kid":"\\ud800"}', CLAIM_VALUES), ANY_REFUSAL);
rule('a date past every calendar', signed(CERTIFICATE, '{"iat":1e999}'), ANY_REFUSAL);

for (const code of Object.keys(codes)) {
  if (!cases.some(({ want }) => want === code)) problems.push(`no token here gets the published code ${code}`);
}

/* --------------------------------------------------------------------------- the comparison */

/** What is wrong with the lines an example printed for these cases, one phrase each. */
function wrongAnswers(run, names, output) {
  const lines = output.toString('utf8').split('\n');
  if (lines.pop() !== '' || lines.length !== run.length) return [`printed ${lines.length} whole lines for ${run.length} tokens`];
  return run.flatMap(({ id, token, want }, i) => {
    const [answer, code, name, ...payload] = lines[i].split('\t');
    if (name !== names[i]) return [`${id}: its line names ${JSON.stringify(name)}`];
    if (!accepts(want)) {
      return answer === 'REFUSED' && !accepts(code) && (want === ANY_REFUSAL || code === want) && payload.length === 0
        ? []
        : [`${id}: must be refused (${want}) and print no payload; it printed ${JSON.stringify(lines[i].slice(0, 120))}`];
    }
    return answer === 'verified' && code === want && payload.join('\t') === payloadBytes(token).toString('utf8')
      ? []
      : [`${id}: must be verified (${want}) with the payload that was signed; it printed ${JSON.stringify(lines[i].slice(0, 120))}`];
  });
}

const good = { id: 'good', token: sample, want: 'key_active' };
const bad = { id: 'bad', token: sample, want: 'signature_invalid' };
const text = payloadBytes(sample).toString('utf8');
const planted = [
  ['an example that verifies everything', `verified\tkey_active\t0\t${text}\nverified\tkey_active\t1\t${text}\n`],
  ['an example that refuses everything', 'REFUSED\tsignature_invalid\t0\nREFUSED\tsignature_invalid\t1\n'],
  ['an example that stops at the first refusal', `verified\tkey_active\t0\t${text}\n`],
  ['an example that prints a refused payload', `verified\tkey_active\t0\t${text}\nREFUSED\tsignature_invalid\t1\t${text}\n`],
  ['an example that prints another payload', 'verified\tkey_active\t0\t{}\nREFUSED\tsignature_invalid\t1\n'],
  ['an example that gives another reason', `verified\tkey_active\t0\t${text}\nREFUSED\tkid_unknown\t1\n`],
];
for (const [what, output] of planted) {
  if (wrongAnswers([good, bad], ['0', '1'], output).length === 0) problems.push(`the comparison passes ${what}`);
}
if (wrongAnswers([good, bad], ['0', '1'], `verified\tkey_active\t0\t${text}\nREFUSED\tsignature_invalid\t1\n`).length > 0) {
  problems.push('the comparison refuses the right answers');
}
if (problems.length > 0) fail(problems, '');

/* ----------------------------------------------------------------------------- the examples */

const run = (command, args, options = {}) =>
  spawnSync(command, args, { windowsHide: true, timeout: 900_000, maxBuffer: 1 << 28, ...options });
const said = (result) => (result.error?.message ?? `${result.stderr}${result.stdout}`).trim().slice(0, 1500);

/**
 * How each language is found and built. `find` gives the installed tool, or null. `build` gets a copy
 * of the example in a directory of its own, so nothing is ever built inside the repository and the
 * copy proves that the example needs no other file of it; it gives the command to run.
 */
const LANGUAGES = [
  {
    name: 'Python',
    needs: 'Python 3.11 with the cryptography package',
    find: () =>
      [process.env.PYTHON, 'python3', 'python'].filter(Boolean).find(
        (command) => run(command, ['-c', 'import sys, cryptography; sys.exit(sys.version_info < (3, 11))']).status === 0,
      ),
    build: (dir, python) => ({ command: python, args: [join(dir, 'verify_record.py')] }),
  },
  {
    name: 'Go',
    needs: 'Go 1.21',
    find: () => (run('go', ['version']).status === 0 ? 'go' : null),
    build(dir) {
      const binary = join(dir, process.platform === 'win32' ? 'verify-record.exe' : 'verify-record');
      const env = { ...process.env, GOTOOLCHAIN: 'local', GOWORK: 'off', GOFLAGS: '' };
      const built = run('go', ['build', '-o', binary, '.'], { cwd: dir, env });
      if (built.status !== 0) return { problem: `go build: ${said(built)}` };
      return { command: binary, args: [] };
    },
  },
  {
    name: '.NET',
    needs: 'the .NET 10 SDK',
    find: () => (/^[1-9][0-9]\./m.test(String(run('dotnet', ['--list-sdks']).stdout ?? '')) ? 'dotnet' : null),
    build(dir) {
      const env = { ...process.env, DOTNET_CLI_TELEMETRY_OPTOUT: '1', DOTNET_NOLOGO: '1' };
      const built = run('dotnet', ['build', '-c', 'Release', '-o', join(dir, 'out'), '--disable-build-servers', '-nodeReuse:false'], { cwd: dir, env });
      if (built.status !== 0) return { problem: `dotnet build: ${said(built)}` };
      return { command: 'dotnet', args: [join(dir, 'out', 'VerifyRecord.dll')] };
    },
  },
];

const ran = [];
const work = mkdtempSync(join(tmpdir(), 'psn-verify-'));
try {
  // One directory per key set, its tokens in files with short names: every example takes them all at once.
  const byKeySet = new Map();
  for (const item of cases) {
    const key = JSON.stringify(item.keySet);
    byKeySet.set(key, [...(byKeySet.get(key) ?? []), item]);
  }
  const batches = [...byKeySet].map(([keys, items], n) => {
    const dir = join(work, `set-${n}`);
    mkdirSync(dir);
    writeFileSync(join(dir, 'jwks.json'), keys);
    const names = items.map((_, i) => String(i));
    // The file ends with a line break, as the published one does, and the programs hand it over as it is:
    // so the function a reader copies is held to taking a record as it was downloaded.
    items.forEach(({ token }, i) => writeFileSync(join(dir, names[i]), `${token}\n`));
    return { dir, items, names, exit: items.every(({ want }) => accepts(want)) ? 0 : 1 };
  });

  for (const { name, needs, find, build } of LANGUAGES) {
    const tool = find();
    if (!tool) {
      if (process.env.CI) problems.push(`${name}: ${needs} is not installed, and in CI every example runs`);
      else console.log(`skip  verify-examples (${name}): ${needs} is not installed, so this example did not run`);
      continue;
    }
    const folder = { Python: 'python', Go: 'go', '.NET': 'dotnet' }[name];
    const dir = join(work, folder);
    cpSync(join(VERIFY_DIR, folder), dir, { recursive: true, filter: (path) => !/[\\/](?:bin|obj|__pycache__)$/.test(path) });
    const built = build(dir, tool);
    if (built.problem) {
      problems.push(`${name}: ${built.problem}`);
      continue;
    }
    const example = (args, cwd) => run(built.command, [...built.args, ...args], { cwd });
    for (const batch of batches) {
      const result = example(['jwks.json', ...batch.names], batch.dir);
      if (result.status !== batch.exit) {
        problems.push(`${name}: exit ${result.status} where ${batch.exit} was due (${batch.items[0].id} and ${batch.items.length - 1} more): ${said(result)}`);
        continue;
      }
      problems.push(...wrongAnswers(batch.items, batch.names, result.stdout).map((wrong) => `${name}: ${wrong}`));
      const warned = String(result.stderr).includes('compromised');
      if (warned !== batch.items.some(({ want }) => want === 'key_compromised_before')) {
        problems.push(`${name}: ${warned ? 'warns of a compromised key where there is none' : 'does not warn of a compromised key'} (${batch.items[0].id})`);
      }
    }
    // Not having looked is neither answer: exit 2, and no line.
    for (const args of [['jwks.json'], ['none.json', '0'], ['0', '0'], ['jwks.json', 'none']]) {
      const result = example(args, batches[0].dir);
      if (result.status !== 2 || result.stdout.length > 0) problems.push(`${name}: ${args.join(' ')} must print nothing and exit 2, not ${result.status}`);
    }
    if (name === 'Python') {
      // Nor is a missing library: Python's own exit code for it is 1, which would read as a refused record.
      const bare = join(work, 'no-cryptography');
      mkdirSync(bare);
      writeFileSync(join(bare, 'cryptography.py'), "raise ImportError('planted')");
      const args = [...built.args, 'jwks.json', '0'];
      const result = run(built.command, args, { cwd: batches[0].dir, env: { ...process.env, PYTHONPATH: bare } });
      if (result.status !== 2 || result.stdout.length > 0) problems.push(`Python: without cryptography it must print nothing and exit 2, not ${result.status}`);
    }
    ran.push(name);
  }
} finally {
  rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}

fail(problems, `${ran.length} of ${LANGUAGES.length} verification examples (${ran.join(', ') || 'none'}) give the published verdict on ${cases.length} tokens, the sample record changed in ${places.length} places among them`);
