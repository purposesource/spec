#!/usr/bin/env node
/**
 * Gate: the transparency log's Merkle tree computes what RFC 6962 publishes, and the proofs this repository shows are
 * proofs (`ct-proof.v1`, `ct-checkpoint.v1` 1.1.0; FS08-110's dated note of 2026-12-03, URS §21 OPEN-37).
 *
 * `scripts/lib/merkle.mjs` is the reference: RFC 6962 §2.1's tree hash, audit path and consistency proof, and RFC 9162's
 * two verifiers. `examples/ct-proof.v1.golden.json` holds the vectors both implementations run. This gate holds the
 * module to the vectors and the vectors to their sources, and it asserts:
 *
 *   1. THE REFERENCE TREE. The eight leaves the Certificate Transparency reference implementation tests RFC 6962 with:
 *      every root from one leaf to eight and the empty tree's, and each audit path and consistency proof the vectors
 *      list, computed by the module equal to the vector, accepted by the verifier, and refused by it once planted:
 *      a bit flipped in any node, two nodes swapped, a node dropped or added, the leaf's index moved, a consistency
 *      proof read backwards, or a root that is not the tree's. No plant moves a size alone: a size is bound to its root
 *      by the signed checkpoint, and for many sizes a path has the same shape in the next tree;
 *   2. RFC 6962 §2.1.3's OWN EXAMPLE, the tree of seven leaves it draws: each named node is the tree hash of the
 *      leaves under it, and the module's audit paths for d0, d3, d4 and d6 and its consistency proofs from three,
 *      four and six leaves are exactly the node lists the section prints;
 *   3. THE LOG'S LEAF RULE, over the four entries of `ct-segment.v1.example.json`: each leaf input is the entry's
 *      RFC 8785 form, and every root, audit path and consistency proof of those four leaves is the vector's;
 *   4. THE EXAMPLES PROVE WHAT THEY SAY. The checkpoint that carries the tree commits to `headSeq` + 1 entries and to
 *      their root; each proof's checkpoint token decodes to a `ct-checkpoint.v1` payload whose `treeSize` and
 *      `rootHash` are the copies beside it; the inclusion proof's leaf hash is its entry's, and both proofs verify.
 *      The signatures are placeholders, as every example token in this repository is, and are not checked;
 *   5. WHAT THE CONTRACTS STILL REFUSE: half a tree in a checkpoint, a size of 0, a proof of one kind carrying the
 *      other's members, an empty consistency path, a token-less checkpoint, an instant with a fraction;
 *   6. THE VERIFIERS PAST 2^32, where JavaScript's 32-bit bitwise operators would misread a size: the true proofs RFC 6962's
 *      own recursion writes for sizes up to the largest safe integer are accepted, and the same plants are refused, another
 *      index and another root among them. The module's power-of-two test, which the consistency verifier asks, answers 0
 *      with false and returns: halving 0 never ends, so the call runs under a time bound, and one that does not return fails.
 *
 * Run: node scripts/check-ct-proof.mjs
 */
import { join } from 'node:path';
import { runInNewContext } from 'node:vm';

import { EXAMPLE_DIR, config, createValidatorWithAllSchemas, readJson, fail } from './lib/spec.mjs';
import {
  auditPath,
  consistencyProof,
  entryLeafInput,
  hex,
  isPowerOfTwo,
  jcs,
  leafHash,
  nodeHash,
  treeHash,
  unhex,
  verifyConsistency,
  verifyInclusion,
} from './lib/merkle.mjs';

const cfg = config();
const { ajv } = createValidatorWithAllSchemas();
const problems = [];
let checks = 0;

function expect(holds, message) {
  checks += 1;
  if (!holds) problems.push(message);
}

const validate = {
  checkpoint: ajv.getSchema(`${cfg.schemaBaseUrl}/ct-checkpoint.v1.json`),
  proof: ajv.getSchema(`${cfg.schemaBaseUrl}/ct-proof.v1.json`),
};
for (const [name, validator] of Object.entries(validate)) {
  if (!validator) problems.push(`could not resolve the ${name} schema by $id`);
}
if (problems.length > 0) fail(problems, '');

const golden = readJson(join(EXAMPLE_DIR, 'ct-proof.v1.golden.json'));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/* ------------------------------------------------------------------- planted proofs: what a verifier refuses */

/** Every way this gate plants a wrong proof: each must be refused by the verifier that accepts the true one. */
function plantedPaths(path) {
  const planted = [];
  path.forEach((node, at) => {
    const flipped = Buffer.from(node);
    flipped[at % flipped.length] ^= 0x01;
    planted.push([`node ${at} with one bit flipped`, path.map((n, i) => (i === at ? flipped : n))]);
    planted.push([`node ${at} dropped`, path.filter((_, i) => i !== at)]);
  });
  for (let at = 0; at + 1 < path.length; at += 1) {
    if (Buffer.compare(path[at], path[at + 1]) !== 0) {
      planted.push([`nodes ${at} and ${at + 1} swapped`, path.map((n, i) => (i === at ? path[at + 1] : i === at + 1 ? path[at] : n))]);
    }
  }
  planted.push(['a node added', [...path, leafHash(Buffer.from('planted'))]]);
  return planted;
}

function holdInclusion(label, leaves, index, size, expectedPath) {
  const tree = leaves.slice(0, size);
  const root = treeHash(tree);
  const path = auditPath(index, tree);
  expect(same(path.map(hex), expectedPath), `${label}: PATH(${index}, D[${size}]) is ${path.map(hex)}, the vector says ${expectedPath}`);
  expect(verifyInclusion(index, size, tree[index], path, root), `${label}: the verifier refuses the true audit path of leaf ${index} in ${size}`);
  for (const [how, planted] of plantedPaths(path)) {
    expect(!verifyInclusion(index, size, tree[index], planted, root), `${label}: the verifier accepts the audit path of leaf ${index} in ${size} with ${how}`);
  }
  if (size > 1) {
    const other = (index + 1) % size;
    expect(!verifyInclusion(other, size, tree[index], path, root), `${label}: the verifier accepts leaf ${index}'s path at index ${other}`);
  }
  // No plant moves the size alone: for many sizes the path of one leaf has the same shape in the next tree, and a size is
  // bound to its root by the signed checkpoint, never by the path. A path one node short or long is planted above.
  expect(!verifyInclusion(index, size, tree[index], path, leafHash(Buffer.from('another root'))), `${label}: the verifier accepts leaf ${index}'s path against another root`);
  expect(!verifyInclusion(size, size, tree[index], path, root), `${label}: the verifier accepts an index at the tree's size`);
}

function holdConsistency(label, leaves, first, second, expectedPath) {
  const firstRoot = treeHash(leaves.slice(0, first));
  const secondRoot = treeHash(leaves.slice(0, second));
  const proof = consistencyProof(first, leaves.slice(0, second));
  expect(same(proof.map(hex), expectedPath), `${label}: PROOF(${first}, D[${second}]) is ${proof.map(hex)}, the vector says ${expectedPath}`);
  expect(verifyConsistency(first, second, firstRoot, secondRoot, proof), `${label}: the verifier refuses the true proof from ${first} to ${second}`);
  if (first === second) return;
  for (const [how, planted] of plantedPaths(proof)) {
    expect(!verifyConsistency(first, second, firstRoot, secondRoot, planted), `${label}: the verifier accepts the proof from ${first} to ${second} with ${how}`);
  }
  const otherRoot = leafHash(Buffer.from('another root'));
  expect(!verifyConsistency(first, second, otherRoot, secondRoot, proof), `${label}: the verifier accepts the proof from ${first} to ${second} with another first root`);
  expect(!verifyConsistency(first, second, firstRoot, otherRoot, proof), `${label}: the verifier accepts the proof from ${first} to ${second} with another second root`);
  // As for an audit path, no plant moves a size alone: the signed checkpoint binds each size to its root.
  expect(!verifyConsistency(first, second, firstRoot, secondRoot, []), `${label}: the verifier accepts an empty proof from ${first} to ${second}`);
  expect(!verifyConsistency(second, first, secondRoot, firstRoot, proof), `${label}: the verifier accepts the proof from ${first} to ${second} read backwards`);
}

/* ------------------------------------------------------------------------- 1. the reference tree */

const reference = golden.reference;
const referenceLeaves = reference.leafInputs.map((input) => leafHash(unhex(input)));
expect(reference.leafInputs.length === 8, `reference: ${reference.leafInputs.length} leaf inputs, and the reference tree has eight`);
expect(hex(treeHash([])) === reference.emptyTreeHash, `reference: the empty tree hashes to ${hex(treeHash([]))}, the vector says ${reference.emptyTreeHash}`);
expect(reference.roots.length === 8, 'reference: the roots of the trees of one to eight leaves are not all listed');
for (const { treeSize, rootHash } of reference.roots) {
  const root = hex(treeHash(referenceLeaves.slice(0, treeSize)));
  expect(root === rootHash, `reference: MTH(D[${treeSize}]) is ${root}, the vector says ${rootHash}`);
}
for (const { leafIndex, treeSize, auditPath: expected } of reference.inclusion) holdInclusion('reference', referenceLeaves, leafIndex, treeSize, expected);
for (const { first, second, consistencyPath: expected } of reference.consistency) holdConsistency('reference', referenceLeaves, first, second, expected);

// Every leaf in every tree of the reference leaves round-trips, and every first size in every second: the vectors
// above are the published ones, and these are the cases between them.
for (let size = 1; size <= referenceLeaves.length; size += 1) {
  const tree = referenceLeaves.slice(0, size);
  const root = treeHash(tree);
  for (let index = 0; index < size; index += 1) {
    expect(verifyInclusion(index, size, tree[index], auditPath(index, tree), root), `reference: leaf ${index} in ${size} does not round-trip`);
  }
  for (let first = 1; first <= size; first += 1) {
    expect(
      verifyConsistency(first, size, treeHash(tree.slice(0, first)), root, consistencyProof(first, tree)),
      `reference: the proof from ${first} to ${size} does not round-trip`,
    );
  }
}

/* -------------------------------------------------------------------- 2. RFC 6962 §2.1.3's own tree */

const example = golden.rfc6962Example;
const seven = referenceLeaves.slice(0, 7);
const nodeName = new Map();
for (const [name, { from, to, hash }] of Object.entries(example.nodes)) {
  const computed = hex(treeHash(seven.slice(from, to)));
  expect(computed === hash, `RFC 6962 §2.1.3: node ${name} [${from}, ${to}) hashes to ${computed}, the vector says ${hash}`);
  nodeName.set(computed, name);
}
expect(example.nodes.hash.from === 0 && example.nodes.hash.to === 7, 'RFC 6962 §2.1.3: `hash` is not the whole tree of seven leaves');
const named = (list) => list.map((node) => nodeName.get(hex(node)) ?? `(unnamed ${hex(node).slice(0, 12)}…)`);
expect(example.auditPaths.length === 4, 'RFC 6962 §2.1.3: the section lists four audit paths');
for (const { leaf, leafIndex, path } of example.auditPaths) {
  const got = named(auditPath(leafIndex, seven));
  expect(same(got, path), `RFC 6962 §2.1.3: the audit path for ${leaf} is [${got}], and the section prints [${path}]`);
  expect(
    verifyInclusion(leafIndex, 7, seven[leafIndex], path.map((name) => unhex(example.nodes[name].hash)), unhex(example.nodes.hash.hash)),
    `RFC 6962 §2.1.3: the section's audit path for ${leaf} does not verify`,
  );
}
expect(example.consistencyProofs.length === 3, 'RFC 6962 §2.1.3: the section lists three consistency proofs');
for (const { name, first, second, proof } of example.consistencyProofs) {
  const got = named(consistencyProof(first, seven));
  expect(second === 7, `RFC 6962 §2.1.3: ${name}'s proof is against the tree of seven`);
  expect(same(got, proof), `RFC 6962 §2.1.3: PROOF(${first}, D[7]) between ${name} and hash is [${got}], and the section prints [${proof}]`);
  expect(
    verifyConsistency(first, 7, treeHash(seven.slice(0, first)), unhex(example.nodes.hash.hash), proof.map((node) => unhex(example.nodes[node].hash))),
    `RFC 6962 §2.1.3: the section's proof between ${name} and hash does not verify`,
  );
}

/* ---------------------------------------------------------------------- 3. the log's own leaf rule */

const segment = readJson(join(EXAMPLE_DIR, 'ct-segment.v1.example.json'));
const logLeaves = segment.entries.map((entry) => leafHash(entryLeafInput(entry)));
const log = golden.logEntries;
expect(log.leaves.length === segment.entries.length, `log entries: the vectors carry ${log.leaves.length} leaves and the segment example ${segment.entries.length} entries`);
segment.entries.forEach((entry, at) => {
  const vector = log.leaves[at] ?? {};
  expect(vector.seq === entry.seq, `log entries: leaf ${at} names seq ${vector.seq}, the segment's entry ${entry.seq}`);
  expect(vector.leafInput === jcs(entry), `log entries: seq ${entry.seq}'s leaf input is not the JCS form of the entry as the segment publishes it`);
  expect(vector.leafHash === hex(logLeaves[at]), `log entries: seq ${entry.seq}'s leaf hash is ${hex(logLeaves[at])}, the vector says ${vector.leafHash}`);
  // The leaf input is the entry's own members and no others: the segment publishes six, `seq` among them.
  expect(Object.keys(JSON.parse(vector.leafInput ?? '{}')).sort().join() === 'h,kind,ref,seq,ts,typ', `log entries: seq ${entry.seq}'s leaf input does not carry the six members a segment entry has`);
});
for (const { treeSize, rootHash } of log.roots) {
  const root = hex(treeHash(logLeaves.slice(0, treeSize)));
  expect(root === rootHash, `log entries: the root of the first ${treeSize} is ${root}, the vector says ${rootHash}`);
}
expect(log.inclusion.length === 10, `log entries: ${log.inclusion.length} audit paths, and four leaves have ten (each leaf in each tree that holds it)`);
for (const { leafIndex, treeSize, auditPath: expected } of log.inclusion) holdInclusion('log entries', logLeaves, leafIndex, treeSize, expected);
expect(log.consistency.length === 6, `log entries: ${log.consistency.length} consistency proofs, and four leaves have six (each first size in each larger tree)`);
for (const { first, second, consistencyPath: expected } of log.consistency) holdConsistency('log entries', logLeaves, first, second, expected);

/* ------------------------------------------------------------------ 4. the examples prove what they say */

function decoded(segmentText) {
  try {
    return JSON.parse(Buffer.from(segmentText, 'base64url').toString('utf8'));
  } catch {
    return null;
  }
}

/** A proof's checkpoint: its token decodes to a 1.1.0 payload the contract admits, which the copies beside it repeat. */
function holdCheckpoint(where, checkpoint) {
  const [protectedHeader, payloadText] = checkpoint.jws.split('.');
  const header = decoded(protectedHeader);
  const payload = decoded(payloadText);
  expect(header?.alg === 'ES256' && header?.typ === 'application/psn-ct-checkpoint+jws', `${where}: the token's header is not a checkpoint's (alg ES256, typ application/psn-ct-checkpoint+jws)`);
  expect(payload !== null && validate.checkpoint(payload), `${where}: the token's payload is not a ct-checkpoint.v1 payload (${JSON.stringify(validate.checkpoint.errors ?? [])})`);
  if (payload === null) return null;
  expect(header?.kid === payload.kid, `${where}: the header names kid ${header?.kid} and the payload echoes ${payload.kid}`);
  expect(payload.jws === undefined, `${where}: the payload carries a token`);
  expect(payload.treeSize === checkpoint.treeSize && payload.rootHash === checkpoint.rootHash, `${where}: the copies say ${checkpoint.treeSize} and ${checkpoint.rootHash}, the signed payload ${payload.treeSize} and ${payload.rootHash}`);
  expect(payload.treeSize === payload.headSeq + 1, `${where}: the payload's treeSize ${payload.treeSize} is not headSeq ${payload.headSeq} + 1`);
  expect(payload.rootHash === hex(treeHash(logLeaves.slice(0, payload.treeSize))), `${where}: the payload's rootHash is not the root of the segment example's first ${payload.treeSize} entries`);
  return payload;
}

const treeCheckpoint = readJson(join(EXAMPLE_DIR, 'ct-checkpoint.v1.tree.example.json'));
expect(validate.checkpoint(treeCheckpoint), 'ct-checkpoint.v1.tree.example.json is not a ct-checkpoint.v1 payload');
expect(treeCheckpoint.treeSize === treeCheckpoint.headSeq + 1, 'ct-checkpoint.v1.tree.example.json: treeSize is not headSeq + 1');
expect(treeCheckpoint.rootHash === hex(treeHash(logLeaves.slice(0, treeCheckpoint.treeSize))), "ct-checkpoint.v1.tree.example.json: rootHash is not the root of the segment example's entries it covers");

const inclusion = readJson(join(EXAMPLE_DIR, 'ct-proof.v1.example.json'));
expect(inclusion.proof === 'inclusion' && validate.proof(inclusion), 'ct-proof.v1.example.json is not an inclusion proof the contract admits');
const inclusionPayload = holdCheckpoint('ct-proof.v1.example.json checkpoint', inclusion.checkpoint);
expect(inclusion.seq < inclusion.checkpoint.treeSize, 'ct-proof.v1.example.json: seq is not inside the tree its checkpoint commits to');
expect(inclusion.leafHash === hex(logLeaves[inclusion.seq]), "ct-proof.v1.example.json: leafHash is not the leaf hash of the segment example's entry at its seq");
expect(
  verifyInclusion(inclusion.seq, inclusion.checkpoint.treeSize, logLeaves[inclusion.seq], inclusion.auditPath.map(unhex), unhex(inclusionPayload?.rootHash ?? '')),
  'ct-proof.v1.example.json: the audit path does not prove its entry against the SIGNED root',
);

const consistency = readJson(join(EXAMPLE_DIR, 'ct-proof.v1.consistency.example.json'));
expect(consistency.proof === 'consistency' && validate.proof(consistency), 'ct-proof.v1.consistency.example.json is not a consistency proof the contract admits');
const firstPayload = holdCheckpoint('ct-proof.v1.consistency.example.json first', consistency.first);
const secondPayload = holdCheckpoint('ct-proof.v1.consistency.example.json second', consistency.second);
expect(consistency.first.treeSize < consistency.second.treeSize, 'ct-proof.v1.consistency.example.json: the second tree is not larger than the first');
expect(
  verifyConsistency(
    consistency.first.treeSize,
    consistency.second.treeSize,
    unhex(firstPayload?.rootHash ?? ''),
    unhex(secondPayload?.rootHash ?? ''),
    consistency.consistencyPath.map(unhex),
  ),
  'ct-proof.v1.consistency.example.json: the path does not prove the second SIGNED root extends the first',
);
expect(secondPayload !== null && jcs(secondPayload) === jcs(treeCheckpoint), 'ct-proof.v1.consistency.example.json: the second checkpoint is not ct-checkpoint.v1.tree.example.json');
expect(consistency.first.jws === inclusion.checkpoint.jws, 'the inclusion example is not against the first checkpoint of the consistency example (the first one that covers its entry)');

/* ------------------------------------------------------------- 5. what the contracts still refuse */

const refused = [
  ['checkpoint', 'a checkpoint with treeSize and no rootHash', (() => { const { rootHash, ...rest } = treeCheckpoint; return rest; })()],
  ['checkpoint', 'a checkpoint with rootHash and no treeSize', (() => { const { treeSize, ...rest } = treeCheckpoint; return rest; })()],
  ['checkpoint', 'a checkpoint whose tree holds no entry', { ...treeCheckpoint, treeSize: 0 }],
  ['checkpoint', 'a checkpoint whose root is upper-case hex', { ...treeCheckpoint, rootHash: treeCheckpoint.rootHash.toUpperCase() }],
  ['proof', 'an inclusion proof without its checkpoint', (() => { const { checkpoint, ...rest } = inclusion; return rest; })()],
  ['proof', 'an inclusion proof carrying a consistency path', { ...inclusion, consistencyPath: inclusion.auditPath }],
  ['proof', 'an inclusion proof named a consistency proof', { ...inclusion, proof: 'consistency' }],
  ['proof', 'a consistency proof with an empty path', { ...consistency, consistencyPath: [] }],
  ['proof', 'a consistency proof carrying an audit path', { ...consistency, auditPath: consistency.consistencyPath }],
  ['proof', "a checkpoint without its token", { ...inclusion, checkpoint: { treeSize: inclusion.checkpoint.treeSize, rootHash: inclusion.checkpoint.rootHash } }],
  ['proof', 'a checkpoint whose token is two segments', { ...inclusion, checkpoint: { ...inclusion.checkpoint, jws: inclusion.checkpoint.jws.split('.').slice(0, 2).join('.') } }],
  ['proof', 'a proof whose instant has a fraction', { ...inclusion, generatedAt: '2027-04-01T00:02:09.5Z' }],
  ['proof', 'a proof of another schema version', { ...inclusion, schemaVersion: 2 }],
  ['proof', 'a proof with a source label', { ...inclusion, source: 'platform' }],
];
for (const [contract, what, document] of refused) {
  expect(!validate[contract](document), `${contract === 'proof' ? 'ct-proof.v1' : 'ct-checkpoint.v1'} admits ${what}`);
}
// And the checkpoint signed before 1.1.0 stays valid as it was signed.
expect(validate.checkpoint(readJson(join(EXAMPLE_DIR, 'ct-checkpoint.v1.example.json'))), 'ct-checkpoint.v1 refuses a checkpoint signed before the tree (its first example)');

/* ---------------------------------------------------------------------- 6. the verifiers past 2^32 */

// No log here is near 2^32 entries, but a reader copies the verifiers, and a size past 2^32 is where a 32-bit `&` misreads
// one: `first & (first - 1)` called 4294967298 a power of two and refused the true proof from it to 4294967299. A tree of
// that size is never built: every range a proof does not split is one node, hashed from its bounds, and the proof and both
// roots are composed from those nodes by RFC 6962 §2.1's own recursion, exactly as the module composes them over leaves.
const subtree = (from, to) => leafHash(Buffer.from(`the subtree [${from}, ${to})`));
const below = (n) => {
  let k = 1;
  while (k * 2 < n) k *= 2;
  return k;
};

/** PATH(m, D[from:to]) of the leaf at m, with MTH(D[from:to]): §2.1.1's recursion. */
function farPath(m, from, to) {
  if (to - from === 1) return { path: [], root: subtree(from, to) };
  const k = below(to - from);
  if (m < k) {
    const left = farPath(m, from, from + k);
    const right = subtree(from + k, to);
    return { path: [...left.path, right], root: nodeHash(left.root, right) };
  }
  const right = farPath(m - k, from + k, to);
  const left = subtree(from, from + k);
  return { path: [...right.path, left], root: nodeHash(left, right.root) };
}

/** SUBPROOF(m, D[from:to], whole), with MTH of the first m leaves and of all of D[from:to]: §2.1.2's recursion. */
function farSubproof(m, from, to, whole) {
  if (m === to - from) {
    const all = subtree(from, to);
    return { proof: whole ? [] : [all], first: all, second: all };
  }
  const k = below(to - from);
  if (m <= k) {
    const left = farSubproof(m, from, from + k, whole);
    const right = subtree(from + k, to);
    return { proof: [...left.proof, right], first: left.first, second: nodeHash(left.second, right) };
  }
  const right = farSubproof(m - k, from + k, to, false);
  const left = subtree(from, from + k);
  return { proof: [...right.proof, left], first: nodeHash(left, right.first), second: nodeHash(left, right.second) };
}

const far = [
  [2 ** 32 + 2, 2 ** 32 + 3], // the shape of 6 to 7, which the 32-bit test refused
  [2 ** 32 + 1, 2 ** 33 + 5],
  [2 ** 32, 2 ** 32 + 1], // a first size that IS a power of two, whose root opens the path
  [3, 2 ** 40 + 1],
  [2 ** 52 + 6, Number.MAX_SAFE_INTEGER],
];
for (const [first, second] of far) {
  const { proof, first: firstRoot, second: secondRoot } = farSubproof(first, 0, second, true);
  expect(verifyConsistency(first, second, firstRoot, secondRoot, proof), `past 2^32: the verifier refuses the true proof from ${first} to ${second}`);
  for (const [how, planted] of plantedPaths(proof)) {
    expect(!verifyConsistency(first, second, firstRoot, secondRoot, planted), `past 2^32: the verifier accepts the proof from ${first} to ${second} with ${how}`);
  }
  expect(!verifyConsistency(first, second, leafHash(Buffer.from('another root')), secondRoot, proof), `past 2^32: the verifier accepts the proof from ${first} to ${second} with another first root`);
  expect(!verifyConsistency(first, second, firstRoot, leafHash(Buffer.from('another root')), proof), `past 2^32: the verifier accepts the proof from ${first} to ${second} with another second root`);
}
for (const [index, size] of [[2 ** 32 + 1, 2 ** 32 + 3], [5, 2 ** 33], [2 ** 52, Number.MAX_SAFE_INTEGER]]) {
  const { path, root } = farPath(index, 0, size);
  expect(verifyInclusion(index, size, subtree(index, index + 1), path, root), `past 2^32: the verifier refuses the true audit path of leaf ${index} in ${size}`);
  for (const [how, planted] of plantedPaths(path)) {
    expect(!verifyInclusion(index, size, subtree(index, index + 1), planted, root), `past 2^32: the verifier accepts the audit path of leaf ${index} in ${size} with ${how}`);
  }
  const other = (index + 1) % size;
  expect(!verifyInclusion(other, size, subtree(index, index + 1), path, root), `past 2^32: the verifier accepts the audit path of leaf ${index} in ${size} at index ${other}`);
  expect(!verifyInclusion(index, size, subtree(index, index + 1), path, leafHash(Buffer.from('another root'))), `past 2^32: the verifier accepts the audit path of leaf ${index} in ${size} against another root`);
}

// The test the consistency verifier asks whether a first size is a power of two: 0 is none, and the call returns. Halving 0
// gives 0 for ever, so the call runs where a time bound stops it, and a test that does not return fails this row instead of
// stalling the gate. The verifier never asks it of a size below 1; a reader who copies the test may.
let zero;
try {
  zero = JSON.stringify(runInNewContext('isPowerOfTwo(0)', { isPowerOfTwo }, { timeout: 5000 }));
} catch (error) {
  zero = `no answer (${error})`;
}
expect(zero === 'false', `the power-of-two test gives ${zero} for 0, and 0 is no power of two`);

fail(problems, `ct-proof: ${checks} checks hold (RFC 6962's reference tree and §2.1.3's example, the log's leaf rule, the examples, ${refused.length} refusals, ${far.length + 3} sizes past 2^32, the power-of-two test at 0)`);
