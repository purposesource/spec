#!/usr/bin/env node
/**
 * Gate: a cost-support document's arithmetic holds in every example, and a month whose pool is below 0 is refused when it
 * is carried wrong (`cost-support.v1` 1.8.0, `ledger-row.v1` 1.7.0).
 *
 * JSON Schema cannot say that a total is the sum of its array or that one member is a sum of others. `cost-support.v1`
 * states those identities in its description, as THE ARITHMETIC A READER CHECKS, so this gate holds every example to them:
 *
 *   identity (1)       `chargedToFeesMinor` = max(0, `directCostsTotalMinor` − `supportTotalMinor` −
 *                      `reserveAdvanceTotalMinor`) + `deferredChargesTotalMinor` − `mandatoryExcessMinor`;
 *   identity (2)       `supportTotalMinor` + `reserveAdvanceTotalMinor` ≤ `directCostsTotalMinor`;
 *   identity (3)       `passedOnMinor` = `purposeFeesNetMinor` + `poolCarryInMinor` − `poolCarryOutMinor` −
 *                      `chargedToFeesMinor` − `reserveRetentionMinor` − `mandatoryExcessMinor` − `heldBackOutMinor` +
 *                      `heldBackInMinor` + `interestMinor` (− `hardshipPayMinor` on a document that still carries the struck
 *                      member);
 *   identity (5)       each total is the sum of its array;
 *   identity (6)       where `payouts[]` is present, `purposeFeesNetMinor` is Σ (`netMinor` − `heldMinor`), and each
 *                      `transferDueBy` is `creditedOn` plus `deadlineDays` days;
 *   identity (10)      the pool is `purposeFeesNetMinor` + `poolCarryInMinor`; `poolCarryOutMinor` is that pool where it is
 *                      below 0 and absent otherwise; charges, retention, the excess for mandatory payments and the amount
 *                      held back never exceed max(0, pool) + `heldBackInMinor`, and retention alone never max(0, pool);
 *   across documents   an example that carries a pool in (`poolCarryInMinor`) has an example of the calendar month before
 *                      whose `poolCarryOutMinor` is the same figure.
 *
 * Identity (4), the month's transfers, is `check:transfers`'. The year's cap is not tested here: after a month whose pool is
 * below 0 a month that charges nothing may stand above the cap of the year so far, which is a fact of the year and never a
 * failure of that month (`yearRunningTotalMinor`). Identities (7) to (9), the reserve's own currency (1.7.0), are not tested
 * here either, nor that a month's `heldBackInMinor` is the whole `heldBackOutMinor` of the month locked before it (1.11.0),
 * which takes two files.
 *
 * PLANTS. Each planted document changes the January or February 2028 example in one way and must be refused by the rule
 * named beside it: the schema's own keyword, found by the conditional it sits in, or one of the identities above. A plant
 * may break a second rule too; the gate fails when the named one is not among those that refuse it. The `pool-carry` row
 * example is held the same way to its 1.7.0 conditional, and its `rowHash` recomputes from the row and its stated
 * `prevHash` (FS07-040: SHA-256 of `prevHash` and the RFC 8785 text of the row without its two chain members). Two
 * admissions stand beside them, a month below 0 that passes its interest on alone and a month that carries a pool in and
 * stays below 0, which carries its whole pool on; and February read with no carry must break identity (3), so the identity
 * is shown to count the carry.
 *
 * THE YEAR THAT GOES OVER ITS CAP (1.11.0). Five months are built here from the February 2028 example and must be admitted.
 * December 2028 holds back 80000 for a payment due in February, and January 2029 takes the 80000 up and holds them back again.
 * February charges 30000 of the payment inside the cap and 50000 above it. March and April carry an excess because the other
 * direct costs stay charged up to the cap, and at the end of April the excess of the year is the 80000 of its one mandatory
 * payment. The payment stands under a class of today's list, because the list has none for it yet; no rule here reads the
 * class. For the same reason no file under examples/ shows such a month yet.
 *
 * Run: node scripts/check-cost-support.mjs
 */
import { createHash } from 'node:crypto';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';

import { EXAMPLE_DIR, createValidatorWithAllSchemas, readJson, fail } from './lib/spec.mjs';

const problems = [];
const BASE = 'https://purposesource.org/spec/schemas';
const { ajv } = createValidatorWithAllSchemas();
const costSchema = ajv.getSchema(`${BASE}/cost-support.v1.json`);
const rowSchema = ajv.getSchema(`${BASE}/ledger-row.v1.json`);
if (!costSchema || !rowSchema) {
  fail(['cost-support.v1 or ledger-row.v1 did not resolve by $id'], '');
}

/* ------------------------------------------------------------------------ the rules, by name */

/** The index in `allOf` of the one conditional `test` finds, so a reordered `allOf` still names the same rule. */
const conditionalAt = (schema, what, test) => {
  const found = schema.allOf.map((c, i) => (test(c) ? i : -1)).filter((i) => i >= 0);
  if (found.length !== 1) fail([`${what}: ${found.length} conditionals match, where exactly one was expected`], '');
  return found[0];
};
const sameJson = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const COST_CONDITIONALS = [
  ['the first conditional', conditionalAt(costSchema.schema, 'cost-support.v1', (c) => sameJson(c.if, { required: ['poolCarryOutMinor'] }))],
  ['the second conditional', conditionalAt(costSchema.schema, 'cost-support.v1', (c) => sameJson(c.if, { required: ['poolCarryInMinor'] }))],
  ['the third conditional', conditionalAt(costSchema.schema, 'cost-support.v1', (c) => c.if?.properties?.purposeFeesNetMinor?.exclusiveMaximum === 0)],
];
const ROW_CONDITIONALS = [
  ['the 1.7.0 conditional', conditionalAt(rowSchema.schema, 'ledger-row.v1', (c) => c.if?.properties?.type?.const === 'pool-carry')],
];

/** What the schema refuses in `doc`, each error named by the conditional it sits in, or by its keyword. */
const schemaRules = (validate, doc, conditionals) => {
  if (validate(doc)) return [];
  return validate.errors.map((e) => {
    const detail = `${e.instancePath || '/'} ${e.message}`;
    for (const [rule, index] of conditionals) {
      if (e.schemaPath.startsWith(`#/allOf/${index}/`)) return { rule, detail };
    }
    if (e.keyword === 'minimum') return { rule: "the schema's minimum", detail };
    return { rule: `the schema (${e.keyword})`, detail };
  });
};

const value = (v) => (typeof v === 'number' ? v : 0);
const total = (items, member) => (items ?? []).reduce((sum, item) => sum + value(item[member]), 0);
const addDays = (day, days) => new Date(Date.parse(`${day}T00:00:00Z`) + days * 86400000).toISOString().slice(0, 10);

/** The identities (1), (2), (3), (5), (6) and (10) that `doc` breaks, each by its number. */
const identityRules = (doc) => {
  const found = [];
  const say = (rule, detail) => found.push({ rule, detail });
  const costs = doc.directCostsTotalMinor;
  const support = doc.supportTotalMinor;
  const advanced = value(doc.reserveAdvanceTotalMinor);
  const deferred = value(doc.deferredChargesTotalMinor);
  const fees = doc.purposeFeesNetMinor;
  const carryIn = value(doc.poolCarryInMinor);
  const carryOut = value(doc.poolCarryOutMinor);
  const charged = doc.chargedToFeesMinor;
  const retained = doc.reserveRetentionMinor;
  const excess = value(doc.mandatoryExcessMinor);
  const heldIn = value(doc.heldBackInMinor);
  const heldOut = value(doc.heldBackOutMinor);

  const wantCharged = Math.max(0, costs - support - advanced) + deferred - excess;
  if (charged !== wantCharged) {
    say('identity (1)', `chargedToFeesMinor is ${charged}, where max(0, ${costs} − ${support} − ${advanced}) + ${deferred} − ${excess} is ${wantCharged}`);
  }
  if (support + advanced > costs) {
    say('identity (2)', `supportTotalMinor ${support} + reserveAdvanceTotalMinor ${advanced} is more than directCostsTotalMinor ${costs}`);
  }
  const wantPassed =
    fees + carryIn - carryOut - charged - retained - excess - heldOut + heldIn + value(doc.interestMinor) - value(doc.hardshipPayMinor);
  if (doc.passedOnMinor !== wantPassed) {
    say(
      'identity (3)',
      `passedOnMinor is ${doc.passedOnMinor}, where ${fees} + ${carryIn} − ${carryOut} − ${charged} − ${retained} − ${excess} − ${heldOut} + ` +
        `${heldIn} + ${value(doc.interestMinor)} is ${wantPassed}`,
    );
  }
  const sums = [
    ['directCostsTotalMinor', costs, total(doc.directCosts, 'amountMinor')],
    ['supportTotalMinor', support, total(doc.supporters, 'amountMinor')],
    ['reserveAdvanceTotalMinor', advanced, total(doc.directCosts, 'reserveAdvanceMinor')],
    ['deferredChargesTotalMinor', deferred, total(doc.deferredCharges, 'amountMinor')],
  ];
  for (const [member, written, summed] of sums) {
    if (written !== summed) say('identity (5)', `${member} is ${written}, where its array sums to ${summed}`);
  }
  if (Array.isArray(doc.payouts)) {
    const summed = doc.payouts.reduce((sum, p) => sum + p.netMinor - value(p.heldMinor), 0);
    if (fees !== summed) say('identity (6)', `purposeFeesNetMinor is ${fees}, where Σ (netMinor − heldMinor) is ${summed}`);
    for (const p of doc.payouts) {
      const due = addDays(p.creditedOn, p.deadlineDays);
      if (p.transferDueBy !== due) say('identity (6)', `${p.payoutRef}'s transferDueBy is ${p.transferDueBy}, where ${p.creditedOn} + ${p.deadlineDays} days is ${due}`);
    }
  }
  const pool = fees + carryIn;
  if (pool < 0 && doc.poolCarryOutMinor !== pool) {
    say('identity (10)', `the pool is ${pool}, below 0, and poolCarryOutMinor is ${doc.poolCarryOutMinor ?? 'absent'}`);
  }
  if (pool >= 0 && doc.poolCarryOutMinor !== undefined) {
    say('identity (10)', `the pool is ${pool}, not below 0, and poolCarryOutMinor is ${doc.poolCarryOutMinor}`);
  }
  const leaves = charged + retained + excess + heldOut;
  if (leaves > Math.max(0, pool) + heldIn) {
    say(
      'identity (10)',
      `chargedToFeesMinor + reserveRetentionMinor + mandatoryExcessMinor + heldBackOutMinor is ${leaves}, more than the pool's ` +
        `max(0, ${pool}) and the ${heldIn} taken up again`,
    );
  }
  if (retained > Math.max(0, pool)) {
    say('identity (10)', `reserveRetentionMinor alone is ${retained}, more than the pool's max(0, ${pool})`);
  }
  return found;
};

const monthBefore = (month) => {
  const [year, number] = month.split('-').map(Number);
  return number === 1 ? `${year - 1}-12` : `${year}-${String(number - 1).padStart(2, '0')}`;
};

/** An example that carries a pool in, against the examples of the calendar month before. */
const acrossRules = (doc, all) => {
  if (doc.poolCarryInMinor === undefined) return [];
  const before = monthBefore(doc.month);
  const earlier = all.filter((other) => other.month === before);
  if (earlier.length === 0) {
    return [{ rule: 'across documents', detail: `${doc.month} carries ${doc.poolCarryInMinor} in, and no example is of ${before}` }];
  }
  if (!earlier.some((other) => other.poolCarryOutMinor === doc.poolCarryInMinor)) {
    const outs = earlier.map((other) => other.poolCarryOutMinor ?? 'absent').join(', ');
    return [{ rule: 'across documents', detail: `${doc.month} carries ${doc.poolCarryInMinor} in, and ${before}'s poolCarryOutMinor is ${outs}` }];
  }
  return [];
};

const costRules = (doc, all) => [...schemaRules(costSchema, doc, COST_CONDITIONALS), ...identityRules(doc), ...acrossRules(doc, all)];

/* ---------------------------------------------------------------------------- the examples */

const files = readdirSync(EXAMPLE_DIR)
  .filter((name) => name.startsWith('cost-support.v1') && name.endsWith('.example.json'))
  .sort();
const examples = files.map((name) => ({ name, doc: readJson(join(EXAMPLE_DIR, name)) }));
const docs = examples.map((e) => e.doc);
for (const { name, doc } of examples) {
  for (const { rule, detail } of costRules(doc, docs)) problems.push(`${name}: ${rule}: ${detail}`);
}
const carriedOut = docs.filter((d) => d.poolCarryOutMinor !== undefined).length;
const carriedIn = docs.filter((d) => d.poolCarryInMinor !== undefined).length;

const exampleOf = (month) => {
  const found = examples.filter((e) => e.doc.month === month);
  if (found.length !== 1) fail([`expected exactly one cost-support.v1 example of ${month}, found ${found.length}`], '');
  return found[0].doc;
};
const january = exampleOf('2028-01');
const february = exampleOf('2028-02');
const planted = (base, edit) => {
  const doc = structuredClone(base);
  edit(doc);
  return doc;
};

/* ------------------------------------------------------------- the year that goes over its cap */

const GROUND = "SAMPLE: a tax authority's decision of 4 December 2028 sets 80000 the Association itself owes by law, due on 12 February 2029.";
/** A month of `fees` with the 2400 of hosting that February 2028 has, 5 percent retained and 80000 held back. */
const holdingBack = (month, fees, running, passedOn) =>
  planted(february, (d) => {
    d.month = month;
    d.financialYear = month.slice(0, 4);
    d.payouts[0].creditMonth = month;
    d.payouts[0].netMinor = fees;
    d.purposeFeesNetMinor = fees;
    delete d.poolCarryInMinor;
    d.yearRunningTotalMinor = running;
    d.reserveRetentionMinor = fees / 20;
    d.heldBackOutMinor = 80000;
    d.heldBackOutGround = GROUND;
    d.passedOnMinor = passedOn;
    d.transfers = [];
  });
const holding = holdingBack('2028-12', 300000, 26400, 202600);
const carrying = planted(holdingBack('2029-01', 116000, 2400, 107800), (d) => { d.heldBackInMinor = 80000; });
/** One month of 2029, from January's: its fees, its direct costs beside the 2400 of hosting, and the lines its close writes. */
const monthOf2029 = (month, { fees, costs, supported = 0, charged, running, retained, excess, heldIn, passedOn }) =>
  planted(carrying, (d) => {
    d.month = month;
    d.payouts[0].creditMonth = month;
    d.payouts[0].netMinor = fees;
    d.purposeFeesNetMinor = fees;
    for (const [invoiceRef, amountMinor] of costs) d.directCosts.push({ ...d.directCosts[0], invoiceRef, amountMinor });
    d.directCostsTotalMinor = total(d.directCosts, 'amountMinor');
    if (supported > 0) {
      d.supporters = [{ name: 'SAMPLE — Supporter', amountMinor: supported, evidence: [{ kind: 'supporter-payment', ref: 'SAMPLE-PAY-0001' }] }];
      d.supportTotalMinor = supported;
    }
    d.chargedToFeesMinor = charged;
    d.yearRunningTotalMinor = running;
    d.reserveRetentionMinor = retained;
    d.mandatoryExcessMinor = excess;
    d.mandatoryExcessGround = GROUND;
    if (heldIn === undefined) delete d.heldBackInMinor;
    delete d.heldBackOutMinor;
    delete d.heldBackOutGround;
    d.passedOnMinor = passedOn;
  });
// February: the cap of the year so far is 15 percent of 232000, 34800. 2400 are charged in January, so 32400 are left: the
// hosting and 30000 of the payment. The other 50000 are the excess.
const overCap = monthOf2029('2029-02', {
  fees: 116000, costs: [['SAMPLE-DECISION-2028-12-04', 80000]], charged: 32400, running: 34800, retained: 5800, excess: 50000, heldIn: 80000, passedOn: 107800,
});
// March: the cap is 15 percent of 332000, 49800, which leaves 15000 for 20000 of other direct costs. They stay charged up to
// the cap, and 5000 more of the payment stand above it.
const marchOverCap = monthOf2029('2029-03', {
  fees: 100000, costs: [['INV-DOMAIN-2029-03-0002', 17600]], charged: 15000, running: 49800, retained: 5000, excess: 5000, passedOn: 75000,
});
// April: the cap is 15 percent of 432000, 64800, which leaves 15000 for 60000 of other direct costs. Of the payment, 25000 are
// not above the cap yet, so 40000 can be charged and a supporter settles the rest.
const aprilOverCap = monthOf2029('2029-04', {
  fees: 100000, costs: [['INV-REVIEW-2029-04-0002', 57600]], supported: 20000, charged: 15000, running: 64800, retained: 5000, excess: 25000, passedOn: 55000,
});

/* ------------------------------------------------------------------------------ the plants */

const costPlants = [
  ['January with passedOnMinor −21000', "the schema's minimum", planted(january, (d) => { d.passedOnMinor = -21000; })],
  ['January without poolCarryOutMinor', 'the third conditional', planted(january, (d) => { delete d.poolCarryOutMinor; })],
  ['January with chargedToFeesMinor 100', 'the first conditional', planted(january, (d) => { d.chargedToFeesMinor = 100; })],
  ['January with poolCarryOutMinor −20999', 'identity (10)', planted(january, (d) => { d.poolCarryOutMinor = -20999; })],
  ['December 2028 with passedOnMinor 282600, the amount held back left in', 'identity (3)', planted(holding, (d) => { d.passedOnMinor = 282600; })],
  ['January 2029 with passedOnMinor 27800, the amount taken up left out', 'identity (3)', planted(carrying, (d) => { d.passedOnMinor = 27800; })],
  ['December 2028 holding back without its legal ground', 'the schema (dependentRequired)', planted(holding, (d) => { delete d.heldBackOutGround; })],
  ['December 2028 with a legal ground and nothing held back', 'the schema (dependentRequired)', planted(holding, (d) => { delete d.heldBackOutMinor; d.passedOnMinor = 282600; })],
  ['December 2028 holding back 0', 'the schema (exclusiveMinimum)', planted(holding, (d) => { d.heldBackOutMinor = 0; d.passedOnMinor = 282600; })],
  ['February 2029 with its excess and no legal ground', 'the schema (dependentRequired)', planted(overCap, (d) => { delete d.mandatoryExcessGround; })],
  [
    'February 2029 with the excess inside chargedToFeesMinor as well, taken off passedOnMinor twice',
    'identity (1)',
    planted(overCap, (d) => { d.chargedToFeesMinor = 82400; d.yearRunningTotalMinor = 84800; d.passedOnMinor = 57800; }),
  ],
  ['February 2029 with its excess passed on as well', 'identity (3)', planted(overCap, (d) => { d.passedOnMinor = 157800; })],
  [
    'December 2028 with 10000 of interest and 290000 held back, more than is left after the charges and the retention',
    'identity (10)',
    planted(holding, (d) => { d.interestMinor = 10000; d.heldBackOutMinor = 290000; d.passedOnMinor = 2600; }),
  ],
  [
    'February 2029 with 3000 of interest, nothing taken up and a payment of 110000, whose excess is more than the pool has left',
    'identity (10)',
    planted(overCap, (d) => {
      d.interestMinor = 3000;
      delete d.heldBackInMinor;
      d.directCosts[1].amountMinor = 110000;
      d.directCostsTotalMinor = 112400;
      d.mandatoryExcessMinor = 80000;
      d.passedOnMinor = 800;
    }),
  ],
  [
    'January 2029 with a pool of 2000 and a retention of 2100, part of it out of the amount taken up',
    'identity (10)',
    planted(carrying, (d) => {
      d.purposeFeesNetMinor = 2000;
      d.payouts[0].netMinor = 2000;
      d.directCosts = [];
      d.directCostsTotalMinor = 0;
      d.chargedToFeesMinor = 0;
      d.yearRunningTotalMinor = 0;
      d.reserveRetentionMinor = 2100;
      d.heldBackOutMinor = 79000;
      d.passedOnMinor = 900;
    }),
  ],
  [
    'January with an excess of 100 and no amount taken up',
    'the first conditional',
    planted(january, (d) => { d.mandatoryExcessMinor = 100; d.mandatoryExcessGround = 'SAMPLE'; }),
  ],
  [
    'January holding back 100 and taking nothing up',
    'the first conditional',
    planted(january, (d) => { d.heldBackOutMinor = 100; d.heldBackOutGround = 'SAMPLE'; }),
  ],
  [
    'January taking up 80000 and retaining 100 of it',
    'the first conditional',
    planted(january, (d) => { d.heldBackInMinor = 80000; d.reserveRetentionMinor = 100; d.passedOnMinor = 79900; }),
  ],
  ['February with poolCarryInMinor −20999', 'across documents', planted(february, (d) => { d.poolCarryInMinor = -20999; })],
  ['February with passedOnMinor 48088, the carry left out', 'identity (3)', planted(february, (d) => { d.passedOnMinor = 48088; })],
  [
    'February with poolCarryOutMinor −1 beside its pool of 31040, nothing charged or retained',
    'identity (10)',
    planted(february, (d) => {
      d.directCosts = [];
      d.directCostsTotalMinor = 0;
      d.chargedToFeesMinor = 0;
      d.yearRunningTotalMinor = 0;
      d.reserveRetentionMinor = 0;
      d.poolCarryOutMinor = -1;
      d.passedOnMinor = 31041;
    }),
  ],
  [
    'February with 100 of interest and an invoice of 29538 in place of the 2400',
    'identity (10)',
    planted(february, (d) => {
      d.interestMinor = 100;
      d.directCosts[0].amountMinor = 29538;
      d.directCostsTotalMinor = 29538;
      d.chargedToFeesMinor = 29538;
      d.yearRunningTotalMinor = 29538;
      d.passedOnMinor = 50;
      [13, 13, 12, 12].forEach((amount, i) => { d.transfers[i].amountMinor = amount; });
    }),
  ],
];
for (const [what, rule, doc] of costPlants) {
  const refused = costRules(doc, docs);
  if (!refused.some((r) => r.rule === rule)) {
    const named = refused.map((r) => r.rule).join(', ') || 'nothing';
    problems.push(`cost-support.v1: ${what} is not refused by ${rule} (refused by: ${named})`);
  }
}
// The interest plant breaks the bound alone: passed on stays above 0 and every other identity holds.
const interestPlant = costPlants[costPlants.length - 1][2];
if (interestPlant.passedOnMinor <= 0 || costRules(interestPlant, docs).some((r) => r.rule !== 'identity (10)')) {
  problems.push('cost-support.v1: the interest plant breaks more than identity (10)\'s bound, so it proves nothing about it');
}
// The three plants of the lines above the cap that name identity (10) break it alone, each by the bound it is built for.
for (const [what, detail] of [
  ['December 2028 with 10000 of interest', 'chargedToFeesMinor + reserveRetentionMinor + mandatoryExcessMinor'],
  ['February 2029 with 3000 of interest', 'chargedToFeesMinor + reserveRetentionMinor + mandatoryExcessMinor'],
  ['January 2029 with a pool of 2000', 'reserveRetentionMinor alone'],
]) {
  const refused = costRules(costPlants.find(([name]) => name.startsWith(what))[2], docs);
  if (refused.length !== 1 || !refused[0].detail.startsWith(detail)) {
    const named = refused.map((r) => `${r.rule} (${r.detail})`).join('; ') || 'nothing';
    problems.push(`cost-support.v1: the plant "${what}" is refused by ${named}, where "${detail}" alone must refuse it`);
  }
}
// The carried-out plant breaks identity (10)'s second half alone: a carry stated beside a pool that is not below 0, which no
// conditional of the schema and no other identity refuses.
const carriedOutPlant = costPlants.find(([what]) => what.startsWith('February with poolCarryOutMinor −1'))[2];
const carriedOutRefusals = costRules(carriedOutPlant, docs);
if (carriedOutRefusals.length !== 1 || !carriedOutRefusals[0].detail.includes('not below 0')) {
  const named = carriedOutRefusals.map((r) => `${r.rule} (${r.detail})`).join('; ') || 'nothing';
  problems.push(`cost-support.v1: the carried-out plant is refused by ${named}, where identity (10)'s second half alone must refuse it`);
}

const costAdmissions = [
  ['December 2028, which holds back 80000', holding],
  ['January 2029, which takes the 80000 up and holds them back again', carrying],
  ['February 2029, which charges 30000 of a payment inside the cap and 50000 above it', overCap],
  ['March 2029, whose other direct costs stay charged up to the cap beside an excess', marchOverCap],
  ['April 2029, where the excess of the year reaches its one mandatory payment', aprilOverCap],
  [
    'February 2029 with a payment of 70000 only, which passes the 10000 left of the amount held back on',
    planted(overCap, (d) => { d.directCosts[1].amountMinor = 70000; d.directCostsTotalMinor = 72400; d.mandatoryExcessMinor = 40000; d.passedOnMinor = 117800; }),
  ],
  [
    'a month below 0 that takes 80000 up, charges 30000 of a payment inside the cap and 40000 above it, and passes 10000 on',
    planted(january, (d) => {
      d.directCosts = [{ ...carrying.directCosts[0], invoiceRef: 'SAMPLE-DECISION-2028-12-04', amountMinor: 70000 }];
      d.directCostsTotalMinor = 70000;
      d.chargedToFeesMinor = 30000;
      d.yearRunningTotalMinor = 30000;
      d.mandatoryExcessMinor = 40000;
      d.mandatoryExcessGround = 'SAMPLE';
      d.heldBackInMinor = 80000;
      d.passedOnMinor = 10000;
    }),
  ],
  ['January with 40 of interest, passed on alone', planted(january, (d) => { d.interestMinor = 40; d.passedOnMinor = 40; })],
  [
    'a month that carries a pool in and stays below 0 (15000 of its own and the -21000 carried), carrying -6000 on',
    planted(february, (d) => {
      d.purposeFeesNetMinor = 15000;
      d.payouts[0].netMinor = 15000;
      d.directCosts = [];
      d.directCostsTotalMinor = 0;
      d.chargedToFeesMinor = 0;
      d.yearRunningTotalMinor = 0;
      d.reserveRetentionMinor = 0;
      d.reserveRetentionNote = january.reserveRetentionNote;
      d.poolCarryOutMinor = -6000;
      d.passedOnMinor = 0;
      d.transfers = [];
    }),
  ],
];
for (const [what, doc] of costAdmissions) {
  const refused = costRules(doc, docs);
  if (refused.length > 0) problems.push(`cost-support.v1: refuses ${what} (${refused[0].rule}: ${refused[0].detail})`);
}
// February with no carry is no admission of the schema, which the first rule above would refuse: the identities alone
// read it, and identity (3) must refuse its passed-on figure, which counts the carry.
const februaryUncarried = planted(february, (d) => { delete d.poolCarryInMinor; });
if (!identityRules(februaryUncarried).some((r) => r.rule === 'identity (3)')) {
  problems.push('cost-support.v1: February read with no carry keeps identity (3), so the identity does not count the carry');
}

/* ----------------------------------------------------------------------- the pool-carry row */

const jcs = (v) => {
  if (Array.isArray(v)) return `[${v.map(jcs).join(',')}]`;
  if (v !== null && typeof v === 'object') {
    return `{${Object.keys(v).sort().map((k) => `${JSON.stringify(k)}:${jcs(v[k])}`).join(',')}}`;
  }
  if (typeof v === 'number' && !Number.isSafeInteger(v)) throw new Error(`not an integer the row can carry: ${v}`);
  return JSON.stringify(v);
};
const row = readJson(join(EXAMPLE_DIR, 'ledger-row.v1.pool-carry.example.json'));
if (row.type !== 'pool-carry') problems.push('ledger-row.v1.pool-carry.example.json: its type is not pool-carry');
if (!rowSchema(row)) problems.push(`ledger-row.v1.pool-carry.example.json: ${JSON.stringify(rowSchema.errors?.[0] ?? {})}`);
const { prevHash, rowHash, ...body } = row;
const recomputed = createHash('sha256').update(prevHash + jcs(body), 'utf8').digest('hex');
if (recomputed !== rowHash) {
  problems.push(`ledger-row.v1.pool-carry.example.json: rowHash ${rowHash} does not recompute from the row and its prevHash (${recomputed})`);
}
if (row.externalKey !== `car:${row.assignedMonth}` || row.assignedMonth !== monthBefore(row.month)) {
  problems.push('ledger-row.v1.pool-carry.example.json: its key is not car: and the calendar month before its own');
}
if (row.assignedAmountMinor !== january.poolCarryOutMinor || february.poolCarryInMinor !== row.assignedAmountMinor) {
  problems.push('ledger-row.v1.pool-carry.example.json: its amount is not January\'s poolCarryOutMinor and February\'s poolCarryInMinor');
}

const rowPlants = [
  ['the pool-carry row with amountMinor −21000', (r) => { r.amountMinor = -21000; }],
  ['the pool-carry row with assignedAmountMinor 0', (r) => { r.assignedAmountMinor = 0; }],
  ['the pool-carry row keyed car:2028-1', (r) => { r.externalKey = 'car:2028-1'; }],
  ['the pool-carry row with a payoutRef', (r) => { r.payoutRef = 'SAMPLE-REMIT-002803'; }],
  ['the pool-carry row with an entId', (r) => { r.entId = 'ent_01kv3w7qrzr32j6ngdr5q9x6b7'; }],
];
for (const [what, edit] of rowPlants) {
  const refused = schemaRules(rowSchema, planted(row, edit), ROW_CONDITIONALS);
  if (!refused.some((r) => r.rule === 'the 1.7.0 conditional')) {
    const named = refused.map((r) => r.rule).join(', ') || 'nothing';
    problems.push(`ledger-row.v1: ${what} is not refused by the 1.7.0 conditional (refused by: ${named})`);
  }
}

fail(
  problems,
  `cost-support: ${examples.length} example(s) keep identities (1) to (3), (5), (6) and (10) (${carriedOut} carrying a pool ` +
    `below 0 out, ${carriedIn} carrying one in, each against the month before's); ${costPlants.length} planted documents are ` +
    `refused by the rule named for each and ${costAdmissions.length} admissions stand; the pool-carry row recomputes its ` +
    `rowHash and ${rowPlants.length} planted rows are refused by its 1.7.0 conditional`,
);
