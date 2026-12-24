#!/usr/bin/env node
/**
 * Gate: the wording rules, applied to this repository.
 *
 *   1. PLACEHOLDERS — an unsubstituted `{ORG}` or `{DOMAIN}` is refused.
 *   2. WORDING RULES — some phrasings are refused; each message names the wording to use.
 *   3. MENTIONS — a line that uses the phrase of the mention rule carries the inline allow marker.
 *   4. THE VERIFICATION SENTENCE — wherever it appears, it names the canonical host exactly.
 *
 * Before scanning, the wording rules are tested against forms they must catch and forms they
 * must admit.
 *
 * This file is the only one left out of the scan, because it holds the patterns themselves.
 *
 * Run: node scripts/check-copy.mjs
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

import { ROOT, config, fail } from './lib/spec.mjs';

const cfg = config();
const SELF = 'scripts/check-copy.mjs';
const ALLOW_MARKER = 'copy-lint-allow: mention';

const SCAN_DIRS = ['schemas', 'openapi', 'coverage', 'examples', 'kits', 'scripts', '.github'];
const SCAN_FILES = ['README.md', 'REFERENCE.md', 'CHANGELOG.md', 'NOTICE', 'redocly.yaml', 'spec.config.json', 'package.json'];
const SCAN_EXTENSIONS = ['.md', '.json', '.yaml', '.yml', '.ts', '.mjs', '.py', '.go', '.cs', '.txt', ''];

const PLACEHOLDER_RULES = [
  { pattern: /\{ORG\}|\{DOMAIN\}/, why: 'unsubstituted placeholder — substitute from spec.config.json before publishing' },
];

const CHARITY_WHY =
  'wording rule. Use "direct costs charged to Purpose Fees are capped and published to the invoice; any cost support is listed by name".';

const CLAIM_RULES = [
  {
    pattern: /nobody\s+profits/i,
    why: 'wording rule. Use "no distributable private profit".',
  },
  {
    pattern: /every\s+(franc|dollar|euro)\b/i,
    why: 'wording rule. Use "every recorded allocation and disbursement is independently reconcilable".',
  },
  {
    // At most one noun (optionally preceded by "of" / "the") between the percentage and the
    // verb; the self-test pins both sides.
    pattern: /100\s*%\s*(?:(?:of\s+)?(?:the\s+)?\w+\s+)?(?:go(?:es)?\s+)?to\s+charit/i,
    why: CHARITY_WHY,
  },
  {
    // The same without the percentage.
    pattern: /\ball\s+(?:profits?|proceeds|revenue|fees|money)\s+(?:go(?:es)?\s+)?to\s+charit/i,
    why: CHARITY_WHY,
  },
  {
    pattern: /\bno\s+CLA\b/i,
    why: 'wording rule. Use "no copyright assignment, ever".',
  },
  {
    pattern: /amnesty\s+on\s+purchase/i,
    why: 'wording rule. Use "amnesty covenants" and say whose covenants they are.',
  },
  {
    pattern: /\bfranc\s+traceable\b|\bfully\s+traceable\b/i,
    why: 'wording rule. Say what the published ledger shows.',
  },
];

const MENTION_RULE = {
  pattern: /open[\s-]source/i,
  why: `wording rule. Append the marker "${ALLOW_MARKER}" to the line of a deliberate mention.`,
};

const VERIFY_PIN = /verify only at\s+([^\s"'`,;)]+)/gi;
const expectedVerifyHost = cfg.verifyStatement.replace(/^verify only at\s+/i, '');

/* ----------------------------------------------------------------------- self-test */

// Forms the wording rules must catch, and forms they must admit.
const SELF_TEST = {
  mustMatch: [
    'nobody profits from this',
    'every franc is visible',
    '100% to charity',
    '100% of the fee goes to charity',
    '100% of profits go to charity',
    '100% of profit goes to charity',
    '100 % of profits go to charity',
    '100% revenue to charity',
    'all profits to charity',
    'all proceeds go to charity',
    'no CLA, no signup',
    'amnesty on purchase',
    'fully traceable',
  ],
  mustNotMatch: [
    '100% of profit beyond published operating needs goes to charity and to charity programmes',
    'no distributable private profit — direct costs charged to Purpose Fees are capped and published to the invoice; any cost support is listed by name',
    'every recorded allocation and disbursement is independently reconcilable',
    'no copyright assignment, ever',
    'amnesty covenants, with their scope stated',
    'the direct costs charged to Purpose Fees are capped and published; the remainder is passed on directly to the listed recipients',
  ],
};

function selfTest() {
  const found = [];
  for (const text of SELF_TEST.mustMatch) {
    if (!CLAIM_RULES.some((rule) => rule.pattern.test(text))) {
      found.push(`self-test: no wording rule matches ${JSON.stringify(text)}`);
    }
  }
  for (const text of SELF_TEST.mustNotMatch) {
    const offender = CLAIM_RULES.find((rule) => rule.pattern.test(text));
    if (offender) {
      found.push(`self-test: wording rule ${offender.pattern} matches the admitted form ${JSON.stringify(text)}`);
    }
  }
  return found;
}

const selfTestProblems = selfTest();
if (selfTestProblems.length > 0) fail(selfTestProblems, '');

function walk(dir, out = []) {
  let entries;
  try {
    entries = readdirSync(dir);
  } catch {
    return out;
  }
  for (const entry of entries) {
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      // `bin` and `obj` are what `dotnet run` leaves beside the .NET example; git ignores both.
      if (['node_modules', '.git', 'bin', 'obj'].includes(entry)) continue;
      walk(full, out);
    } else if (SCAN_EXTENSIONS.some((ext) => (ext === '' ? !entry.includes('.') : entry.endsWith(ext)))) {
      out.push(full);
    }
  }
  return out;
}

const files = [];
for (const dir of SCAN_DIRS) walk(join(ROOT, dir), files);
for (const file of SCAN_FILES) {
  try {
    statSync(join(ROOT, file));
    files.push(join(ROOT, file));
  } catch {
    // An optional file may be missing.
  }
}

const problems = [];
let mentions = 0;
let scanned = 0;

for (const path of files) {
  const rel = relative(ROOT, path).replace(/\\/g, '/');
  if (rel === SELF) continue;
  scanned += 1;

  const text = readFileSync(path, 'utf8');
  const lines = text.split(/\r?\n/);

  lines.forEach((line, index) => {
    const at = `${rel}:${index + 1}`;

    for (const rule of PLACEHOLDER_RULES) {
      if (rule.pattern.test(line)) problems.push(`${at}: placeholder — ${rule.why}\n      ${line.trim()}`);
    }
    for (const rule of CLAIM_RULES) {
      if (rule.pattern.test(line)) problems.push(`${at}: wording — ${rule.why}\n      ${line.trim()}`);
    }
    if (MENTION_RULE.pattern.test(line)) {
      if (line.includes(ALLOW_MARKER)) mentions += 1;
      else problems.push(`${at}: unmarked mention — ${MENTION_RULE.why}\n      ${line.trim()}`);
    }
  });

  for (const match of text.matchAll(VERIFY_PIN)) {
    const host = match[1].replace(/[.,]$/, '');
    if (host !== expectedVerifyHost) {
      problems.push(
        `${rel}: the exclusive-verification sentence must name ${expectedVerifyHost} exactly ` +
          `(found ${JSON.stringify(host)})`,
      );
    }
  }
}

if (scanned === 0) problems.push('nothing was scanned — this gate would pass vacuously');

fail(
  problems,
  `copy clean across ${scanned} files (${mentions} marked mention${mentions === 1 ? '' : 's'})`,
);
