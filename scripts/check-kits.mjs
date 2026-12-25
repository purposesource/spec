#!/usr/bin/env node
/**
 * Gate: every published claim-language kit is a valid, correctly addressed, figure-free document.
 *
 * A kit is the one document that tells an organisation what it may say in public about a
 * certificate it holds, and it is contractually binding on the holder (CERT-053). That makes
 * it copy AND contract at the same time, which is why it gets a gate of its own rather than
 * riding on the schema check:
 *
 *   1. `kits/` is not empty. A gate over an empty directory passes forever and proves nothing.
 *   2. EVERY KIT VALIDATES AGAINST THE SHAPE ITS OWN `schemaVersion` NAMES: 1 is
 *      `schemas/claim-kit.v1.json`, the one kit shape. A kit naming any other shape is refused,
 *      never validated against a guess. Until the public launch the shape changes in place (on
 *      2026-10-12 it took ops decision D44's lines, templates and badge; ops decision D136); from
 *      the launch a breaking change of the kit's shape is a new schema file (versioning policy 2),
 *      and this dispatch is where the shapes would meet.
 *   3. THE NAME AND THE URL AGREE. `kits/kit-{n}.json` carries `kitVersion: "kit-{n}"` and is
 *      published at `{siteBaseUrl}/kits/v{n}` — the file name carries the document's identifier
 *      (the `{family}-{n}` grammar of `att-1` and `ent-terms-1`) and the URL carries the site's
 *      permalink token. Both halves are derived from spec.config.json here, so a domain or org
 *      rename is one edit and a test run rather than a hunt.
 *   4. EVERY CLAIM ENDS WITH THE EXCLUSIVE-VERIFICATION SENTENCE, spelled from spec.config.json
 *      (CERT-027): every line whose `use` is not `clause` (a clause is words added inside a line), but for
 *      an organisation's `free` line (an opinion, which claims nothing; 1.5.0, rule 10),
 *      and every contributor template, a contributor variant's volunteer word set included (1.3.0), and the
 *      document's own `verify` member is that sentence. An organisation's ready text may end as it likes
 *      (1.4.0, ops decision D331): it is written to be changed. The schemas pin the sentence too; this asserts it against
 *      the configured host rather than against a literal, which is the half a rename would break.
 *   5. NO CURRENCY FIGURE, ANYWHERE IN THE DOCUMENT. A kit publishes a pattern with braced
 *      placeholders, never one organisation's filled-in claim, and a figure inside a document the
 *      renderer embeds into every certificate would be a number about somebody else's purchase.
 *      The regular expression is the website's currency lint verbatim, deliberately: the two
 *      repositories publish the same document and must not disagree about what a figure is.
 *   6. A KIT STATES THE PLEDGE ONCE. `pledge.text` is the only place a kit says where a
 *      Purpose Fee goes, and a line reaches it only through the `{pledge}` placeholder. The same
 *      text anywhere else in the file would be a restated pledge, which is exactly what the kit
 *      forbids its holders to write. (Byte-equality with the canonical pledge of statutes Art. 5(5)
 *      is held by the publishing repository's tests: this repository does not carry the pledge.)
 *   7. EACH EXAMPLE IS ITS PUBLISHED KIT, byte for byte, not a hand-written imitation of one:
 *      `examples/claim-kit.v1.example.json` is `kits/kit-1.json`. Kit wording is claim language
 *      under the claim rules; an example that drifted from the real document is exactly the file
 *      somebody copies into a press release. (Same precedent as `category-menu.v1.example.json`,
 *      where the example IS the published artifact.) Until 2026-10-23 a further example,
 *      `examples/claim-kit.v1.contributor.example.json`, showed the contributor variant with sample
 *      words, because no kit carried it; kit-1 carries it since (ops decision D181, PS-2006), so that
 *      example is gone and a published kit's note never opens "SAMPLE — ": a kit's words are its words.
 *   8. THE CONTRIBUTOR VARIANT'S SHAPE IS PROVED BOTH WAYS over every kit that carries the variant
 *      (kit-1 since 2026-10-23; a gate over no such kit is refused, since it would prove nothing). A
 *      contributor share template is admitted, in either word set, and so is a sponsor variant beside
 *      the contributor's. A face missing one of the renderer's words, with a word of its own, an
 *      empty word, a placeholder its word is not filled with, a money line without its figure or a
 *      share line without its share is refused; so are a contributor variant without a face, without
 *      its volunteer words, for another class too, with a badge or with no prohibition, a volunteer
 *      word set without a share line, with a member of its own, without its base line or with a line
 *      that does not end with the verification sentence, a face or a volunteer word set on any other
 *      variant, and `{login}` or `{projects}` in another variant's lines or templates. Since 1.4.0 the
 *      supporter variant may name `{project}`, end a ready text as it likes, and leave out its `binding`
 *      and the two rules on words about money; `{project}` anywhere else, a contributor variant without
 *      its `binding` and a contributor template without the verification sentence are refused. Since 1.5.0
 *      the gate of a line that states a figure takes a second name, the supporter variant a `free` line,
 *      and a ready text a `title` and a `language`. A `free` line anywhere else, one with a placeholder, a
 *      digit or a gate, the gate's second name where no line may name `{figure}`, and a title or a language
 *      out of its form are refused, and so is any other line without the verification sentence. Each refusal
 *      must come from the member it is about: a document refused for some other reason proves nothing.
 *   9. ONLY KIT-1 OPENS A LINE ON A `disburse` ROW. That row of the ledger is a recipient's share as
 *      the month's close allocated it, written before any money leaves, so a line that says "was
 *      transferred" would open too early. A kit after kit-1 names the gate
 *      `figure-issued-after-transferred-row` (claim-kit.v1 1.5.0). The schema still takes both names,
 *      because kit-1 is published and stays as it is.
 *  10. AN OPINION NAMES NO CERTIFICATE, NO LICENCE YEAR AND NO FIGURE (claim-kit.v1 1.5.0, ops order
 *      D-582). A `free` line is the one line that sends nobody to the verification address, so it may
 *      hold nothing that is checked there. The schema refuses it a placeholder and a digit; this rule
 *      refuses the words for a certificate, a licence, an Entitlement, a Pass, a year, a verification
 *      and a currency. A number written out as a word is left to whoever reads the kit.
 *
 * The document rules (2 to 6, 9 and 10) are proved able to fail: the self-test at the end runs each of them
 * against a document that breaks it, so a rule that stopped matching cannot sit here looking green.
 *
 * Run: node scripts/check-kits.mjs
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { ROOT, EXAMPLE_DIR, config, createValidatorWithAllSchemas, fail } from './lib/spec.mjs';

const KIT_DIR = join(ROOT, 'kits');

/** Rule 9: the gate's first name, which kit-1 alone may carry, and the name every later kit gives it. */
const FIRST_GATE = 'figure-issued-after-disbursed-row';
const TRANSFER_GATE = 'figure-issued-after-transferred-row';

/** Rule 10: what a `free` line may not name, in any form of the word. */
const NOT_AN_OPINION = /(?:certif|licen[cs]|entitlement|year|verif)\p{L}*|\bpass(?:es)?\b|\p{Sc}|\b(?:CHF|EUR|USD|GBP|francs?|euros?|dollars?|pounds?)\b/iu;

/** Each example, and the published kit it must equal byte for byte. */
const EXAMPLE_PAIRS = [['claim-kit.v1.example.json', 'kit-1.json']];

/** How a sample's note opened (1.2.0 to 1.3.0's further example): words that are not published. A published kit never says it. */
const SAMPLE_MARK = 'SAMPLE — ';

/** The website's currency lint, verbatim. */
const CURRENCY_RE = /(?:CHF|EUR|USD|[$€£])\s?\d[\d.,']*/g;

const cfg = config();

/** `schemaVersion` -> the `$id` of the shape a kit declaring it is validated against. */
const KIT_SCHEMA_IDS = new Map([[1, `${cfg.schemaBaseUrl}/claim-kit.v1.json`]]);

const { ajv } = createValidatorWithAllSchemas();
const validators = new Map();
const problems = [];

for (const [version, id] of KIT_SCHEMA_IDS) {
  const validate = ajv.getSchema(id);
  if (validate) {
    validators.set(version, validate);
  } else {
    problems.push(
      `no schema is addressable at ${id} — it is the contract every kit declaring schemaVersion ${version} ` +
        'is validated against, and without it this gate would check nothing for those kits',
    );
  }
}

/**
 * Every claim a kit publishes that must end with the verification sentence, as [where, text]:
 * each line whose `use` is not `clause`, of every variant, but for an organisation's `free` line (an opinion,
 * 1.5.0), and each template of a contributor variant (an organisation's ready text may end as it likes, 1.4.0), those of a contributor
 * variant's volunteer word set among them (1.3.0, ops decision D181), which publishes lines and templates of its
 * own. A member that is not a string is the schema's to report, not this rule's.
 */
function claimsOf(kit) {
  const claims = [];
  for (const [name, variant] of Object.entries(kit?.variants ?? {})) {
    for (const [at, set] of [[`variants.${name}`, variant], [`variants.${name}.volunteer`, variant?.volunteer]]) {
      (Array.isArray(set?.lines) ? set.lines : []).forEach((line, index) => {
        const opinion = name === 'supporter' && line?.use === 'free';
        if (line?.use !== 'clause' && !opinion && typeof line?.text === 'string') {
          claims.push([`${at}.lines[${index}] (${line.id})`, line.text]);
        }
      });
      (name === 'contributor' && Array.isArray(set?.templates) ? set.templates : []).forEach((template, index) => {
        if (typeof template?.text === 'string') {
          claims.push([`${at}.templates[${index}] (${template.id})`, template.text]);
        }
      });
    }
  }
  return claims;
}

/**
 * The rules that are not the schema's, over one kit document.
 *
 * Returns problems rather than exiting, so the self-test below can drive it over documents
 * that are meant to fail. `file` is the kit's file name, which its identifier and address derive
 * from; `where` names the file read in a message.
 */
function kitProblems(file, text, kit, where = `kits/${file}`) {
  const found = [];

  const match = /^kit-([0-9]+)\.json$/.exec(file);
  if (!match) {
    found.push(
      `${where}: a kit file is named kit-{n}.json — the identifier a certificate payload pins ` +
        'as claimKitVersion (D17) is the file name, so a file nobody can derive it from is not publishable',
    );
    return found;
  }
  const n = match[1];

  if (!KIT_SCHEMA_IDS.has(kit?.schemaVersion)) {
    found.push(
      `${where}: schemaVersion ${JSON.stringify(kit?.schemaVersion)} names no published kit shape — ` +
        `${[...KIT_SCHEMA_IDS].map(([version, id]) => `${version} is ${id.split('/').pop()}`).join(', ')}. ` +
        'A kit is validated against the shape it declares, never against a guess.',
    );
  }

  if (kit?.kitVersion !== `kit-${n}`) {
    found.push(`${where}: kitVersion must be "kit-${n}" to match the file name (found ${JSON.stringify(kit?.kitVersion)})`);
  }

  const expectedPermalink = `${cfg.siteBaseUrl}/kits/v${n}`;
  if (kit?.permalink !== expectedPermalink) {
    found.push(
      `${where}: permalink must be ${expectedPermalink} (found ${JSON.stringify(kit?.permalink)}) — ` +
        `kit-${n} is published at /kits/v${n}, and both halves derive from spec.config.json`,
    );
  }

  for (const [claimAt, claim] of claimsOf(kit)) {
    if (!claim.endsWith(cfg.verifyStatement)) {
      found.push(
        `${where}: ${claimAt} must end with ${JSON.stringify(cfg.verifyStatement)} ` +
          '(CERT-027). That sentence is printed on certificates, and a claim that offers any other ' +
          'address to verify at is outside the kit.',
      );
    }
  }

  if (kit?.verify !== cfg.verifyStatement) {
    found.push(
      `${where}: verify must be ${JSON.stringify(cfg.verifyStatement)} (found ${JSON.stringify(kit?.verify)}) — ` +
        'the document states the one verification sentence it requires at the end of every claim',
    );
  }

  for (const [name, variant] of Object.entries(kit?.variants ?? {})) {
    for (const [at, set] of [[`variants.${name}`, variant], [`variants.${name}.volunteer`, variant?.volunteer]]) {
      (Array.isArray(set?.permittedNotes) ? set.permittedNotes : []).forEach((note, index) => {
        if (typeof note === 'string' && note.startsWith(SAMPLE_MARK)) {
          found.push(
            `${where}: ${at}.permittedNotes[${index}] opens ${JSON.stringify(SAMPLE_MARK)}. A kit publishes its words as ` +
              'its words: sample wording belongs in no kit, and a certificate embeds the whole document.',
          );
        }
      });
    }
  }

  for (const [name, variant] of Object.entries(kit?.variants ?? {})) {
    for (const [at, set] of [[`variants.${name}`, variant], [`variants.${name}.volunteer`, variant?.volunteer]]) {
      (Array.isArray(set?.lines) ? set.lines : []).forEach((line, index) => {
        if (n !== '1' && line?.gate?.kind === FIRST_GATE) {
          found.push(
            `${where}: ${at}.lines[${index}] (${line.id}) opens on ${FIRST_GATE}, kit-1's name for the gate. ` +
              'A `disburse` row is a share as the close allocated it, before any money leaves: name ' +
              `${TRANSFER_GATE} (claim-kit.v1 1.5.0).`,
          );
        }
        const named = line?.use === 'free' && typeof line.text === 'string' ? NOT_AN_OPINION.exec(line.text) : null;
        if (named) {
          found.push(
            `${where}: ${at}.lines[${index}] (${line.id}) is an opinion and names ${JSON.stringify(named[0])}. A \`free\` line ` +
              'ends without the verification sentence, so it names no certificate, no licence year and no figure ' +
              '(claim-kit.v1 1.5.0): what it says there belongs in a line that ends with it.',
          );
        }
      });
    }
  }

  const pledge = kit?.pledge?.text;
  if (typeof pledge === 'string' && pledge.length > 0) {
    const spelled = JSON.stringify(pledge).slice(1, -1);
    const count = text.split(spelled).length - 1;
    if (count !== 1) {
      found.push(
        `${where}: the pledge text appears ${count} times in the file. A kit states the pledge once, ` +
          'in pledge.text, and a line reaches it only through the {pledge} placeholder: a second copy is a ' +
          'restated pledge, which the kit forbids its holders to write.',
      );
    }
  }

  CURRENCY_RE.lastIndex = 0;
  const figure = CURRENCY_RE.exec(text);
  if (figure) {
    found.push(
      `${where}: currency figure ${JSON.stringify(figure[0])}. A kit publishes a pattern with braced ` +
        'placeholders, never a filled-in claim: the renderer embeds this document into every ' +
        "certificate, so a figure here is a number about somebody else's purchase.",
    );
  }

  return found;
}

/* ------------------------------------------------------------------------ the real kits */

const files = existsSync(KIT_DIR) ? readdirSync(KIT_DIR).filter((name) => name.endsWith('.json')).sort() : [];

if (files.length === 0) {
  problems.push(
    'kits/ holds no document — this gate would pass vacuously. The claim-language kit is what ' +
      'makes CERT-053 enforceable; a repository that publishes none has nothing to bind a claim to.',
  );
}

const texts = new Map();

for (const file of files) {
  const path = join(KIT_DIR, file);
  const text = readFileSync(path, 'utf8');
  texts.set(file, text);

  let kit;
  try {
    kit = JSON.parse(text);
  } catch (error) {
    problems.push(`kits/${file}: is not valid JSON — ${error.message}`);
    continue;
  }

  const validate = validators.get(kit?.schemaVersion);
  if (validate && !validate(kit)) {
    for (const error of validate.errors ?? []) {
      const at = error.instancePath === '' ? '(root)' : error.instancePath;
      problems.push(`kits/${file}: ${at} ${error.message} ${JSON.stringify(error.params)}`);
    }
  }

  problems.push(...kitProblems(file, text, kit));
}

/* ------------------------------------------------------ each example is its published kit */

for (const [exampleFile, kitFile] of EXAMPLE_PAIRS) {
  const examplePath = join(EXAMPLE_DIR, exampleFile);
  if (!existsSync(examplePath)) {
    problems.push(
      `examples/${exampleFile} is missing. Every schema owes one known-good instance (VS-05), and for ` +
        `this contract the instance is a copy of a published kit, kits/${kitFile}.`,
    );
  } else if (!texts.has(kitFile)) {
    problems.push(
      `examples/${exampleFile} is the published copy of kits/${kitFile}, which does not exist. ` +
        `Known kits: ${files.join(', ') || '(none)'}.`,
    );
  } else if (readFileSync(examplePath, 'utf8') !== texts.get(kitFile)) {
    problems.push(
      `examples/${exampleFile} is not byte-identical to kits/${kitFile}. The example for this contract ` +
        'is a PUBLISHED kit, not an imitation of one: kit wording is claim language, and an example that ' +
        'has drifted is the file somebody copies into a press release.',
    );
  }
}

/* ------------------------------------------ the contributor variant's shape, over the kits */

/**
 * Rule 8: the contributor variant's shape (claim-kit.v1 1.2.0; its volunteer word set and share line,
 * 1.3.0), proved both ways over a published kit that carries the variant (kit-1 since 2026-10-23,
 * ops decision D181).
 *
 * Every case is the kit with one thing changed, after the kit itself is shown to validate, so a
 * refusal tests the rule and not a broken kit. A refusal counts only when the validator names the
 * member and the keyword it is about: a document refused for another reason proves nothing here.
 */
function contributorShapeProblems(kit, validate, where) {
  const errorsOf = (doc) => (validate(doc) ? [] : [...(validate.errors ?? [])]);
  const first = errorsOf(kit)[0];
  if (first) {
    return {
      found: [`${where} does not validate, so no refusal over its contributor variant would prove anything — ${first.instancePath} ${first.message}`],
      admitted: 0,
      refused: 0,
    };
  }
  const verify = cfg.verifyStatement;
  /** A sponsor variant, admitted below, for the cases that need one beside the contributor's. */
  const sponsor = {
    appliesTo: ['supporter.sponsor'],
    lines: [{ id: 'sponsor', use: 'base', text: `{organisation} sponsors the Purpose Source Association for {period}. ${verify}` }],
    permittedNotes: [],
    templates: [],
    badge: null,
    prohibited: ['we support charity'],
    binding: kit.variants.supporter.binding,
  };
  /** An organisation's opinion, and a line that states a figure behind `kind` (1.5.0), each to stand first among a variant's lines. */
  const opinion = (text = 'We like the idea behind it.') => ({ id: 'opinion', use: 'free', text });
  const figure = (kind = TRANSFER_GATE, text = `The figure was transferred. ${verify}`) => ({ id: 'figure', use: 'gated', text, gate: { kind, state: 'closed' } });
  /** The kit with one thing changed: `change(variants, contributor, document)`. */
  const changed = (change) => {
    const doc = structuredClone(kit);
    change(doc.variants, doc.variants.contributor, doc);
    return doc;
  };

  const admitted = [
    ['a contributor share template naming {login} and {projects}', changed((v, c) => {
      c.templates = [{ id: 'post', channel: 'short-post', text: `{login} is a credited contributor to {projects}. ${verify}` }];
    })],
    ['a volunteer share template naming {login} and {projects}', changed((v, c) => {
      c.volunteer.templates = [{ id: 'post', channel: 'short-post', text: `{login} volunteered on {projects}. ${verify}` }];
    })],
    ['a sponsor variant beside the contributor one', changed((v) => { v.sponsor = structuredClone(sponsor); })],
    ['a supporter template naming {project} and ending as it likes', changed((v) => {
      v.supporter.templates[0].text = '{organisation} holds a yearly Purpose Source licence for {project}. purposesource.org';
    })],
    ['a supporter variant without a binding sentence and without the two rules on words about money', changed((v) => {
      delete v.supporter.binding;
      v.supporter.rules = v.supporter.rules.filter((rule) => !['pledge-words-only', 'give-back-with-money-line'].includes(rule.id));
    })],
    ['another binding sentence on the contributor variant', changed((v, c) => { c.binding = 'the enclosed kit says exactly what this certificate proves'; })],
    ['the gate\'s first name', changed((v) => { v.supporter.lines.unshift(figure(FIRST_GATE)); })],
    ['the gate\'s second name on a supporter line', changed((v) => { v.supporter.lines.unshift(figure()); })],
    ['the gate\'s second name in both contributor word sets', changed((v, c) => { c.lines.unshift(figure()); c.volunteer.lines.unshift(figure()); })],
    ['an organisation\'s opinion without the verification sentence', changed((v) => { v.supporter.lines.unshift(opinion()); })],
    ['a supporter template with a title and a language', changed((v) => { Object.assign(v.supporter.templates[0], { title: 'Von Ihnen', language: 'de' }); })],
    ...['de', 'fil', 'pt-BR', 'es-419', 'zh-Hant', 'zh-Hant-HK'].flatMap((language) => [
      [`a template in ${language}`, changed((v) => { v.supporter.templates[0].language = language; })],
      [`an approved rendering in ${language}, at both addresses`, changed((v, c, doc) => {
        doc.translations = { [language]: { approvedRendering: true, document: `https://purposesource.org/kits/v1/${language}` }, de: { approvedRendering: true, document: `https://purposesource.org/${language}/kits/v1` } };
      })],
    ]),
    ['a title of three and of sixty characters', changed((v) => {
      v.supporter.templates = ['You', 'Y'.repeat(60)].map((title, index) => ({ ...v.supporter.templates[0], id: `post-${index}`, title }));
    })],
    ['a title and a language on a template of both contributor word sets', changed((v, c) => {
      const post = { id: 'post', channel: 'short-post', title: 'Von mir', language: 'de', text: `{login}: {projects}. ${verify}` };
      c.templates = [post];
      c.volunteer.templates = [structuredClone(post)];
    })],
  ];
  const refused = [
    ['a face without the money line', '/variants/contributor/face', 'required', (v, c) => { delete c.face.moneyLine; }],
    ['a face word of its own', '/variants/contributor/face', 'additionalProperties', (v, c) => { c.face.subtitle = 'Thank you'; }],
    ['an empty face word', '/variants/contributor/face/lead', 'minLength', (v, c) => { c.face.lead = ''; }],
    ['a placeholder in a word filled with none', '/variants/contributor/face/headline', 'pattern', (v, c) => { c.face.headline = 'Credited in {period}'; }],
    ['a placeholder its word is not filled with', '/variants/contributor/face/projectMany', 'pattern', (v, c) => { c.face.projectMany = '{count} projects'; }],
    ['a money line without its figure', '/variants/contributor/face/moneyLine', 'pattern', (v, c) => { c.face.moneyLine = 'Purpose Fees passed on to listed charities in {period}'; }],
    ['a face without the share line', '/variants/contributor/face', 'required', (v, c) => { delete c.face.shareLine; }],
    ['a share line without its share', '/variants/contributor/face/shareLine', 'pattern', (v, c) => { c.face.shareLine = 'For {period}, the holder recorded a choice.'; }],
    ['a share line naming a placeholder it is not filled with', '/variants/contributor/face/shareLine', 'pattern', (v, c) => { c.face.shareLine = '{share} of {amount} was left to the Association.'; }],
    ['a contributor variant without a face', '/variants/contributor', 'required', (v, c) => { delete c.face; }],
    ['a contributor variant without its volunteer words', '/variants/contributor', 'required', (v, c) => { delete c.volunteer; }],
    ['a volunteer face without the share line', '/variants/contributor/volunteer/face', 'required', (v, c) => { delete c.volunteer.face.shareLine; }],
    ['a volunteer status-only sentence naming the holder', '/variants/contributor/volunteer/face/statusOnlyLine', 'pattern', (v, c) => { c.volunteer.face.statusOnlyLine = 'With thanks to {login}, in {period}.'; }],
    ['a volunteer word set with a member of its own', '/variants/contributor/volunteer', 'additionalProperties', (v, c) => { c.volunteer.badge = null; }],
    ['a volunteer word set without its base line', '/variants/contributor/volunteer/lines', 'contains', (v, c) => { c.volunteer.lines = c.volunteer.lines.filter((line) => line.use !== 'base'); }],
    ['a volunteer line without the verification sentence', '/variants/contributor/volunteer/lines/0/text', 'pattern', (v, c) => { c.volunteer.lines[0].text = '{login} volunteered on {projects}.'; }],
    ['a contributor variant for another class too', '/variants/contributor/appliesTo', 'const', (v, c) => { c.appliesTo.push('steward.registration'); }],
    ['a contributor variant with a badge', '/variants/contributor/badge', 'const', (v, c) => { c.badge = structuredClone(v.statusOnly.badge); }],
    ['a contributor variant with no prohibition', '/variants/contributor/prohibited', 'minItems', (v, c) => { c.prohibited = []; }],
    ['a contributor line naming a placeholder outside the set', '/variants/contributor/lines/0/text', 'pattern', (v, c) => { c.lines[0].text = `{name} is a credited contributor. ${verify}`; }],
    ['a contributor line without the verification sentence', '/variants/contributor/lines/0/text', 'pattern', (v, c) => { c.lines[0].text = '{login} is a credited contributor to {projects}.'; }],
    ['a face on the supporter variant', '/variants/supporter/face', 'false schema', (v, c) => { v.supporter.face = structuredClone(c.face); }],
    ['a face on the status-only variant', '/variants/statusOnly/face', 'false schema', (v, c) => { v.statusOnly.face = structuredClone(c.face); }],
    ['a face on a sponsor variant', '/variants/sponsor/face', 'false schema', (v, c) => { v.sponsor = { ...structuredClone(sponsor), face: structuredClone(c.face) }; }],
    ['volunteer words on the supporter variant', '/variants/supporter/volunteer', 'false schema', (v, c) => { v.supporter.volunteer = structuredClone(c.volunteer); }],
    ['volunteer words on the status-only variant', '/variants/statusOnly/volunteer', 'false schema', (v, c) => { v.statusOnly.volunteer = structuredClone(c.volunteer); }],
    ['volunteer words on a sponsor variant', '/variants/sponsor/volunteer', 'false schema', (v, c) => { v.sponsor = { ...structuredClone(sponsor), volunteer: structuredClone(c.volunteer) }; }],
    ['{login} in a supporter line', '/variants/supporter/lines/0/text', 'not', (v) => { v.supporter.lines[0].text = `{login} holds a Purpose Source {lane} Entitlement for {period}. ${verify}`; }],
    ['{projects} in a supporter template', '/variants/supporter/templates/0/text', 'not', (v) => { v.supporter.templates[0].text = `{organisation} covers {projects}. ${verify}`; }],
    ['{login} in a status-only line', '/variants/statusOnly/lines/0/text', 'not', (v) => { v.statusOnly.lines[0].text = `{login} is covered; coverage status: {status}. ${verify}`; }],
    ['{project} in a status-only line', '/variants/statusOnly/lines/0/text', 'not', (v) => { v.statusOnly.lines[0].text = `{organisation} is covered for {project}; coverage status: {status}. ${verify}`; }],
    ['{project} in a contributor line', '/variants/contributor/lines/0/text', 'not', (v, c) => { c.lines[0].text = `{login} contributed to {project}. ${verify}`; }],
    ['{project} in a volunteer template', '/variants/contributor/volunteer/templates/0/text', 'not', (v, c) => { c.volunteer.templates = [{ id: 'post', channel: 'short-post', text: `{login} volunteered on {project}. ${verify}` }]; }],
    ['a contributor template without the verification sentence', '/variants/contributor/templates/0/text', 'pattern', (v, c) => { c.templates = [{ id: 'post', channel: 'short-post', text: '{login} contributed to {projects}. purposesource.org' }]; }],
    ['a volunteer template without the verification sentence', '/variants/contributor/volunteer/templates/0/text', 'pattern', (v, c) => { c.volunteer.templates = [{ id: 'post', channel: 'short-post', text: '{login} volunteered on {projects}. purposesource.org' }]; }],
    ['a contributor variant without its binding sentence', '/variants/contributor', 'required', (v, c) => { delete c.binding; }],
    ['a placeholder in a binding sentence', '/variants/contributor/binding', 'pattern', (v, c) => { c.binding = 'the kit says what {login} may say about this'; }],
    ['a supporter variant without the rule on donations', '/variants/supporter/rules', 'contains', (v) => { v.supporter.rules = v.supporter.rules.filter((rule) => rule.id !== 'donation-framing'); }],
    ['a gate of another name', '/variants/supporter/lines/0/gate/kind', 'enum', (v) => { v.supporter.lines.unshift(figure('figure-issued')); }],
    ['the gate\'s second name on the status-only variant', '/variants/statusOnly/lines/0/gate/kind', 'not', (v) => { v.statusOnly.lines.unshift(figure()); }],
    ['the gate\'s second name on a sponsor variant', '/variants/sponsor/lines/0/gate/kind', 'not', (v) => { v.sponsor = structuredClone(sponsor); v.sponsor.lines.unshift(figure()); }],
    ['an opinion on the status-only variant', '/variants/statusOnly/lines/0/use', 'not', (v) => { v.statusOnly.lines.unshift(opinion()); }],
    ['an opinion on a sponsor variant', '/variants/sponsor/lines/0/use', 'not', (v) => { v.sponsor = structuredClone(sponsor); v.sponsor.lines.unshift(opinion()); }],
    ['an opinion among the contributor words', '/variants/contributor/lines/0/use', 'not', (v, c) => { c.lines.unshift(opinion()); }],
    ['an opinion among the volunteer words', '/variants/contributor/volunteer/lines/0/use', 'not', (v, c) => { c.volunteer.lines.unshift(opinion()); }],
    ['a placeholder in an opinion', '/variants/supporter/lines/0/text', 'pattern', (v) => { v.supporter.lines.unshift(opinion('We like {project}, and the idea behind it.')); }],
    ['a digit in an opinion', '/variants/supporter/lines/0/text', 'pattern', (v) => { v.supporter.lines.unshift(opinion('We like the idea behind it, also in 2027.')); }],
    ['an opinion without words', '/variants/supporter/lines/0/text', 'minLength', (v) => { v.supporter.lines.unshift(opinion('')); }],
    ['an opinion behind a gate', '/variants/supporter/lines/0', 'not', (v) => { v.supporter.lines.unshift({ ...figure(), ...opinion() }); }],
    ['a supporter\'s base line without the verification sentence', '/variants/supporter/lines/0/text', 'pattern', (v) => { v.supporter.lines[0].text = '{organisation} holds a Purpose Source {lane} Entitlement for {period}.'; }],
    ['a supporter\'s further line without the verification sentence', '/variants/supporter/lines/0/text', 'pattern', (v) => { v.supporter.lines.unshift({ ...opinion(), use: 'line' }); }],
    ['a line that states a figure, without the verification sentence', '/variants/supporter/lines/0/text', 'pattern', (v) => { v.supporter.lines.unshift(figure(TRANSFER_GATE, '{figure} was transferred.')); }],
    ['a title of two characters', '/variants/supporter/templates/0/title', 'minLength', (v) => { v.supporter.templates[0].title = 'Us'; }],
    ['a title of sixty-one characters', '/variants/supporter/templates/0/title', 'maxLength', (v) => { v.supporter.templates[0].title = 'Y'.repeat(61); }],
    ['a placeholder in a title', '/variants/supporter/templates/0/title', 'pattern', (v) => { v.supporter.templates[0].title = 'From {organisation}'; }],
    ['a language in capital letters', '/variants/supporter/templates/0/language', 'pattern', (v) => { v.supporter.templates[0].language = 'DE'; }],
    ...['german', 'd', 'pt-br', 'pt_BR', 'zh-hant', 'zh-HK-Hant', 'de-', 'de CH'].map((language) => [
      `a language written ${language}`, '/variants/supporter/templates/0/language', 'pattern', (v) => { v.supporter.templates[0].language = language; },
    ]),
    ['a rendering keyed by a word', '/translations', 'propertyNames', (v, c, doc) => { doc.translations = { german: { approvedRendering: true, document: 'https://purposesource.org/kits/v1/de' } }; }],
    ['a rendering at another host', '/translations/de/document', 'pattern', (v, c, doc) => { doc.translations = { de: { approvedRendering: true, document: 'https://example.org/de/kits/v1' } }; }],
    ['a rendering without its language in the address', '/translations/de/document', 'pattern', (v, c, doc) => { doc.translations = { de: { approvedRendering: true, document: 'https://purposesource.org/kits/v1' } }; }],
    ['a ready text with a title and a language on the status-only variant', '/variants/statusOnly/templates', 'maxItems', (v) => { v.statusOnly.templates = [{ ...v.supporter.templates[0], title: 'Von Ihnen', language: 'de' }]; }],
    ['a ready text with a title and a language on a sponsor variant', '/variants/sponsor/templates', 'maxItems', (v) => { v.sponsor = { ...structuredClone(sponsor), templates: [{ ...v.supporter.templates[0], title: 'Von Ihnen', language: 'de' }] }; }],
    ['{projects} in a sponsor line', '/variants/sponsor/lines/0/text', 'not', (v) => { v.sponsor = structuredClone(sponsor); v.sponsor.lines[0].text = `{organisation} sponsors {projects}. ${verify}`; }],
  ];

  const found = [];
  for (const [what, doc] of admitted) {
    const error = errorsOf(doc)[0];
    if (error) found.push(`${where}: contributor shape: ${what} was refused — ${error.instancePath} ${error.message}`);
  }
  for (const [what, path, keyword, change] of refused) {
    const errors = errorsOf(changed(change));
    if (errors.length === 0) {
      found.push(`${where}: contributor shape: ${what} was admitted — the rule is inert`);
    } else if (!errors.some((error) => error.instancePath === path && error.keyword === keyword)) {
      found.push(`${where}: contributor shape: ${what} was refused, but not by \`${keyword}\` at ${path} — ${errors[0].instancePath} ${errors[0].message}`);
    }
  }
  return { found, admitted: admitted.length, refused: refused.length };
}

const shape = { admitted: 0, refused: 0, kits: 0 };

for (const file of files) {
  let kit;
  try {
    kit = JSON.parse(texts.get(file));
  } catch {
    continue; // reported above
  }
  const validate = validators.get(kit?.schemaVersion);
  if (kit?.variants?.contributor === undefined || !validate) continue;
  const result = contributorShapeProblems(kit, validate, `kits/${file}`);
  problems.push(...result.found);
  shape.admitted += result.admitted;
  shape.refused += result.refused;
  shape.kits += 1;
}

if (shape.kits === 0) {
  problems.push(
    'no kit carries a contributor variant, so rule 8 proves nothing. kit-1 carries it since 2026-10-23 (ops decision ' +
      'D181): a contributor certificate prints its words from the kit, and a kit without them leaves the renderer none.',
  );
}

/* ------------------------------------------------------------------------- the self-test */

/**
 * Prove the document rules can fail before trusting them to pass.
 *
 * Each case is a well-formed kit with exactly one thing wrong, and the expected failure is
 * matched by a substring of the message. A rule that silently stopped matching — because a
 * field was renamed, or a regular expression was "tidied" — shows up here rather than as a
 * green gate over a document nobody checked.
 */
function selfTest() {
  const wellFormed = {
    schemaVersion: 1,
    kitVersion: 'kit-9',
    permalink: `${cfg.siteBaseUrl}/kits/v9`,
    verify: cfg.verifyStatement,
    pledge: { text: 'the one pledge sentence this test document states', source: 'self-test' },
    variants: {
      supporter: {
        lines: [
          { id: 'holder', use: 'base', text: `{organisation} holds something. ${cfg.verifyStatement}` },
          { id: 'pledge', use: 'line', text: `The pledge: “{pledge}”. ${cfg.verifyStatement}` },
          { id: 'amount', use: 'clause', text: 'Purpose Fee: {amount} for {period}.' },
        ],
        templates: [{ id: 'post', channel: 'short-post', text: `{organisation} holds something. ${cfg.verifyStatement}` }],
      },
    },
  };
  /** A copy of the well-formed document with one thing changed. */
  const changed = (change) => {
    const kit = structuredClone(wellFormed);
    change(kit);
    return kit;
  };
  /** A line that states a figure behind `kind`, and an organisation's opinion. */
  const figureLine = (kind) => ({ id: 'figure', use: 'gated', text: `{figure} was transferred. ${cfg.verifyStatement}`, gate: { kind, state: 'closed' } });
  const opinionLine = (text) => ({ id: 'opinion', use: 'free', text });
  /** A contributor variant whose own claims are well formed and whose volunteer word set takes `set`'s lines or templates. */
  const volunteerSet = (set) => ({
    lines: [{ id: 'holder', use: 'base', text: `{login} contributed to {projects}. ${cfg.verifyStatement}` }],
    templates: [],
    volunteer: { lines: [{ id: 'holder', use: 'base', text: `{login} volunteered on {projects}. ${cfg.verifyStatement}` }], templates: [], ...set },
  });

  const cases = [
    ['kit-9.json', wellFormed, null],
    ['kit-9.json', { ...wellFormed, kitVersion: 'kit-1' }, 'kitVersion must be "kit-9"'],
    ['kit-9.json', { ...wellFormed, permalink: 'https://example.invalid/kits/v9' }, 'permalink must be'],
    ['kits.json', wellFormed, 'named kit-{n}.json'],
    ['kit-9.json', { ...wellFormed, schemaVersion: 2 }, 'names no published kit shape'],
    ['kit-9.json', { ...wellFormed, schemaVersion: undefined }, 'names no published kit shape'],
    ['kit-9.json', changed((kit) => { kit.variants.supporter.lines[0].text = '{organisation} holds something.'; }), 'lines[0] (holder) must end with'],
    // An organisation's ready text may end as it likes (claim-kit.v1 1.4.0); a contributor's may not.
    ['kit-9.json', changed((kit) => { kit.variants.supporter.templates[0].text = '{organisation} holds something. purposesource.org'; }), null],
    ['kit-9.json', changed((kit) => { kit.variants.contributor = { ...volunteerSet({}), templates: [{ id: 'post', channel: 'short-post', text: 'Verify at purposesource.org/verify.' }] }; }), 'variants.contributor.templates[0] (post) must end with'],
    // A contributor variant's volunteer word set publishes claims of its own (claim-kit.v1 1.3.0, ops decision D181).
    ['kit-9.json', changed((kit) => { kit.variants.contributor = volunteerSet({ lines: [{ id: 'holder', use: 'base', text: '{login} volunteered on {projects}.' }] }); }), 'variants.contributor.volunteer.lines[0] (holder) must end with'],
    ['kit-9.json', changed((kit) => { kit.variants.contributor = volunteerSet({ templates: [{ id: 'post', channel: 'short-post', text: 'Happy to have volunteered on {projects}.' }] }); }), 'variants.contributor.volunteer.templates[0] (post) must end with'],
    ['kit-9.json', changed((kit) => { kit.verify = 'verify at purposesource.org'; }), 'verify must be'],
    // A published kit carries no sample note, in a variant's notes or in a word set's (ops decision D181, PS-2006).
    ['kit-9.json', changed((kit) => { kit.variants.supporter.permittedNotes = [`${SAMPLE_MARK}not published wording.`]; }), 'variants.supporter.permittedNotes[0] opens'],
    ['kit-9.json', changed((kit) => { kit.variants.contributor = volunteerSet({ permittedNotes: ['A note.', `${SAMPLE_MARK}not published wording.`] }); }), 'variants.contributor.volunteer.permittedNotes[1] opens'],
    // Rule 9: the gate's first name is kit-1's alone (claim-kit.v1 1.5.0), in a variant's lines and in a word set's.
    ['kit-9.json', changed((kit) => { kit.variants.supporter.lines.push(figureLine(FIRST_GATE)); }), 'variants.supporter.lines[3] (figure) opens on'],
    ['kit-9.json', changed((kit) => { kit.variants.contributor = volunteerSet({}); kit.variants.contributor.volunteer.lines.push(figureLine(FIRST_GATE)); }), 'variants.contributor.volunteer.lines[1] (figure) opens on'],
    ['kit-9.json', changed((kit) => { kit.variants.supporter.lines.push(figureLine(TRANSFER_GATE)); }), null],
    ['kit-1.json', changed((kit) => { Object.assign(kit, { kitVersion: 'kit-1', permalink: `${cfg.siteBaseUrl}/kits/v1` }); kit.variants.supporter.lines.push(figureLine(FIRST_GATE)); }), null],
    // An organisation's opinion ends as it likes (claim-kit.v1 1.5.0); nobody else's line does, whatever its `use` says.
    ...['We love the idea behind Purpose Source.', 'We\'re glad to be part of it.', 'Passionate Europeans, and compassionate ones, like it.'].map((text) => ['kit-9.json', changed((kit) => { kit.variants.supporter.lines.push(opinionLine(text)); }), null]),
    ['kit-9.json', changed((kit) => { kit.variants.statusOnly = { lines: [opinionLine('We like the idea behind it.')] }; }), 'variants.statusOnly.lines[0] (opinion) must end with'],
    ['kit-9.json', changed((kit) => { kit.variants.contributor = volunteerSet({}); kit.variants.contributor.lines.push(opinionLine('I like the idea behind it.')); }), 'variants.contributor.lines[1] (opinion) must end with'],
    // Rule 10: what an opinion may not name (claim-kit.v1 1.5.0). The same words in a line that ends with the sentence stay free.
    ...['certificate', 'Certified', 'licence', 'licensed', 'Entitlement', 'Entitlements', 'Pass', 'Passes', 'year', 'yearly', 'verified', '€', 'CHF', 'EUR', 'USD', 'GBP', 'francs', 'euros', 'dollars', 'pounds'].map((word) => [
      'kit-9.json', changed((kit) => { kit.variants.supporter.lines.push(opinionLine(`We like it, ${word} and all.`)); }), `variants.supporter.lines[3] (opinion) is an opinion and names ${JSON.stringify(word)}`,
    ]),
    ['kit-9.json', changed((kit) => { kit.variants.supporter.lines.push({ id: 'more', use: 'line', text: `Our certificate names the year of our licence. ${cfg.verifyStatement}` }); }), null],
  ];

  const found = [];
  for (const [file, kit, expected] of cases) {
    const text = JSON.stringify(kit);
    const got = kitProblems(file, text, kit);
    if (expected === null) {
      if (got.length > 0) found.push(`self-test: a well-formed kit was rejected — ${got[0]}`);
    } else if (!got.some((problem) => problem.includes(expected))) {
      found.push(`self-test: ${JSON.stringify(expected)} was not reported for ${file} — the rule is inert`);
    }
  }

  // A clause is words added inside a line, so it carries no verification sentence: the
  // well-formed document above has one, and the ending rule must leave it alone.
  if (claimsOf(wellFormed).some(([where]) => where.includes('(amount)'))) {
    found.push('self-test: a clause was treated as a claim — the ending rule would refuse every kit');
  }

  // The pledge rule is tested over the document TEXT, where a restated pledge would sit.
  const restated = JSON.stringify({ ...wellFormed, note: wellFormed.pledge.text });
  if (!kitProblems('kit-9.json', restated, wellFormed).some((problem) => problem.includes('pledge text appears 2 times'))) {
    found.push('self-test: a pledge stated twice in a kit was not reported — the pledge rule is inert');
  }

  // The currency rule is tested over the document TEXT, which is where it applies: a figure
  // can sit in a note or a prohibition, not only in a pattern.
  const withFigure = JSON.stringify({ ...wellFormed, note: 'Purpose Fee amount: USD 400' });
  if (!kitProblems('kit-9.json', withFigure, wellFormed).some((problem) => problem.includes('currency figure'))) {
    found.push('self-test: a currency figure in a kit was not reported — the figure rule is inert');
  }

  return found;
}

problems.push(...selfTest());

fail(
  problems,
  `${files.length} claim-language kit(s) validate against the shape their schemaVersion names, are addressed at ` +
    `${cfg.siteBaseUrl}/kits/, end every claim with ${JSON.stringify(cfg.verifyStatement)}, state the pledge once, ` +
    "carry no figure and no sample note; only kit-1 carries the gate's first name, and an organisation's opinion names no " +
    "certificate, licence year or figure; each example is its published kit, and the contributor variant's shape holds " +
    `${shape.refused} refusals and ${shape.admitted} admissions over ${shape.kits} kit(s) that carry it`,
);
