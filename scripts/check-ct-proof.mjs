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
 *      with false and returns: halving 0 never ends, so the call runs under a time bound, and one that does not return fails;
 *   7. THE MONTH FILES AND THE READER'S WALK (1.1.0), over `examples/ct-proof.v1.walk.golden.json`: a modelled log whose
 *      checkpoints commit what ct-publish commits and whose tokens sign exactly that. Replayed in signing order, the files this
 *      gate's own reading of the rules gives after each signing are the vectors' (the months' ends, the newest size, every file
 *      written and every path no longer rendered); every version of every file has a larger second tree, verifies, and is a
 *      document the contract admits; no path stops being rendered but a `latest/` file whose month ends at the newest size.
 *      The cases are held by name: a month's last checkpoint signed late across its close writes again the files that led to
 *      the old end and the month's `latest/` file; a month's first signed late writes consistency files only; a size signed
 *      two days late between two others gains its own `month-end/` file and nothing more; a quiet month ends above the month
 *      before, another at its size, with one pair under two names; a month that ends at the newest size has no `latest/` file,
 *      and the one a late signing left published stays, leading to the newest pair. The reference walk (`walkToNewest`) takes
 *      the vectors' files from every committed size, each pair held with the signed `asOf` of the checkpoint the proofs name
 *      for it, or of the walk's own `held`: two files at most from a size older than the open month, and from a closed
 *      month's end, the last included, that month's `latest/` file alone. It goes on from a replaced `month-end/` file the
 *      edge may still serve and from a newest checkpoint held that is older than the files, a `latest/` file that then leads
 *      past the newest held falling to `month-end/{size}`, else `consistency/{size}`: over every signing, from every size
 *      committed then, it reaches the newest checkpoint of one signing over the files of the next, and a `get` answering
 *      null for a file not published is read as one answering undefined. The controls, from a reader who kept no `asOf`,
 *      whose start therefore names no `latest/` file: a `month-end/` file whose path leads one size past its month's end
 *      while it claims the end's root is refused by the verifier and the walk; one
 *      that leads, truly, to a size that is no month's end only makes the walk longer; and one whose second is its first, the
 *      equal sizes the contract forbids, is refused. The two examples of the month files are the vectors' documents, and the
 *      two routes of `edge-public.v1` carry them.
 *
 * Run: node scripts/check-ct-proof.mjs
 */
import { join } from 'node:path';
import { runInNewContext } from 'node:vm';

import { EXAMPLE_DIR, ROOT, config, createValidatorWithAllSchemas, readJson, readYamlFile, fail } from './lib/spec.mjs';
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
  walkToNewest,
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

/* ------------------------------------------------------- 7. the month files and the reader's walk (1.1.0) */

const months = readJson(join(EXAMPLE_DIR, 'ct-proof.v1.walk.golden.json'));
const monthLeaves = months.log.map((entry) => leafHash(entryLeafInput(entry)));
const checkpointOf = new Map(months.checkpoints.map((checkpoint) => [checkpoint.id, checkpoint]));
const sizeOf = (id) => checkpointOf.get(id)?.treeSize;
const byKey = (object) => JSON.stringify(Object.entries(object ?? {}).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)));

/** A token's payload as a reader holds it once the signature verifies: here the signature is a placeholder and is not checked. */
function signedPayload(jws) {
  const payload = decoded(String(jws).split('.')[1] ?? '');
  return payload !== null && validate.checkpoint(payload) ? payload : null;
}

// 7a. The log is a log; each checkpoint commits what ct-publish commits at its asOf, every entry stamped before it, and its token
// signs exactly that, over the vectors' own leaves.
months.log.forEach((entry, at) => {
  expect(entry.seq === at && Object.keys(entry).sort().join() === 'h,kind,ref,seq,ts,typ', `walk vectors: log entry ${at} is not a segment's entry at seq ${at}`);
  expect(at === 0 || months.log[at - 1].ts <= entry.ts, `walk vectors: log entry ${at} is stamped before the entry above it`);
});
months.checkpoints.forEach((checkpoint, at) => {
  const where = `walk vectors: checkpoint ${checkpoint.id}`;
  const header = decoded(checkpoint.jws.split('.')[0]);
  const payload = signedPayload(checkpoint.jws);
  expect(header?.alg === 'ES256' && header?.typ === 'application/psn-ct-checkpoint+jws', `${where}: the token's header is not a checkpoint's`);
  expect(payload !== null, `${where}: the token's payload is not a ct-checkpoint.v1 payload`);
  expect(
    payload?.asOf === checkpoint.asOf && payload?.treeSize === checkpoint.treeSize && payload?.rootHash === checkpoint.rootHash && payload?.headSeq === checkpoint.treeSize - 1,
    `${where}: the copies beside the token are not its signed asOf, treeSize and rootHash`,
  );
  expect(checkpoint.treeSize === months.log.filter((entry) => entry.ts < checkpoint.asOf).length, `${where}: it does not commit exactly the entries stamped before its asOf`);
  expect(checkpoint.rootHash === hex(treeHash(monthLeaves.slice(0, checkpoint.treeSize))), `${where}: its rootHash is not the root of the log's first ${checkpoint.treeSize} entries`);
  expect(checkpoint.signedAt > checkpoint.asOf, `${where}: it is signed before the instant it commits to`);
  const earlier = months.checkpoints[at - 1];
  expect(at === 0 || earlier.asOf < checkpoint.asOf, `${where}: the checkpoints are not in publication order (asOf)`);
});

/** One UTC month's first instant, the next month's, and its name. */
const monthStart = (ms) => Date.UTC(new Date(ms).getUTCFullYear(), new Date(ms).getUTCMonth(), 1);
const nextMonth = (ms) => Date.UTC(new Date(ms).getUTCFullYear(), new Date(ms).getUTCMonth() + 1, 1);
const monthName = (ms) => new Date(ms).toISOString().slice(0, 7);

/**
 * The files ct-proof.v1 gives for the signed checkpoints proofs may name, by this gate's own reading of the contract: path to the ids
 * of its first and second checkpoints, beside the closed months' ends, the newest committed size, and the checkpoint each size names.
 */
function filesFor(signed) {
  const named = new Map();
  for (const checkpoint of [...signed].sort((a, b) => (a.asOf < b.asOf ? -1 : a.asOf > b.asOf ? 1 : a.id < b.id ? -1 : 1))) {
    if (!named.has(checkpoint.treeSize)) named.set(checkpoint.treeSize, checkpoint); // the earliest by asOf
  }
  const sizes = [...named.keys()].sort((a, b) => a - b);
  const files = new Map();
  for (let at = 0; at + 1 < sizes.length; at += 1) {
    files.set(`/ct/proof/consistency/${sizes[at]}.json`, [named.get(sizes[at]).id, named.get(sizes[at + 1]).id]);
  }
  const instants = signed.map((checkpoint) => Date.parse(checkpoint.asOf));
  const ends = new Map();
  for (let start = monthStart(Math.min(...instants)); nextMonth(start) <= Math.max(...instants); start = nextMonth(start)) {
    const before = signed.filter((checkpoint) => Date.parse(checkpoint.asOf) < nextMonth(start));
    if (before.length > 0) ends.set(monthName(start), Math.max(...before.map((checkpoint) => checkpoint.treeSize)));
  }
  const endSizes = [...new Set(ends.values())].sort((a, b) => a - b);
  for (const size of sizes) {
    const end = endSizes.find((candidate) => candidate > size);
    if (end !== undefined) files.set(`/ct/proof/month-end/${size}.json`, [named.get(size).id, named.get(end).id]);
  }
  const newest = named.get(sizes.at(-1));
  for (const [month, end] of ends) {
    if (end < newest.treeSize) files.set(`/ct/proof/latest/${month}.json`, [named.get(end).id, newest.id]);
  }
  return { files, ends, newest, sizes, named };
}

/** The consistency document a file is, from the ids of its two checkpoints, as the plane writes it. */
function documentOf([firstId, secondId]) {
  const reference = (checkpoint) => ({ treeSize: checkpoint.treeSize, rootHash: checkpoint.rootHash, jws: checkpoint.jws });
  const first = checkpointOf.get(firstId);
  const second = checkpointOf.get(secondId);
  return {
    schemaVersion: 1,
    generatedAt: second.signedAt,
    proof: 'consistency',
    first: reference(first),
    second: reference(second),
    consistencyPath: consistencyProof(first.treeSize, monthLeaves.slice(0, second.treeSize)).map(hex),
  };
}

// 7b. The replay: after each signing, the rules give the vectors' files. `published` is the plane, which keeps a path once written.
const signingIds = months.signings.map((signing) => signing.id);
expect(same([...signingIds].sort(), [...checkpointOf.keys()].sort()), 'walk vectors: the signings do not sign every checkpoint once');
expect(
  signingIds.every((id, at) => at === 0 || checkpointOf.get(signingIds[at - 1]).signedAt < checkpointOf.get(id).signedAt),
  'walk vectors: the signings are not in signing order',
);
const after = new Map(); // signing id -> { files: the plane, rendered, ends, newest, sizes }
const published = new Map();
let rendered = new Map();
const signedSoFar = [];
for (const signing of months.signings) {
  signedSoFar.push(checkpointOf.get(signing.id));
  const now = filesFor(signedSoFar);
  const written = {};
  for (const [path, pair] of now.files) {
    const was = rendered.get(path);
    if (was === undefined || was[0] !== pair[0] || was[1] !== pair[1]) written[path] = pair;
  }
  const unrendered = [...rendered.keys()].filter((path) => !now.files.has(path)).sort();
  expect(byKey(written) === byKey(signing.written), `walk vectors: after ${signing.id} the rules write ${byKey(written)}, the vectors ${byKey(signing.written)}`);
  expect(same(unrendered, signing.unrendered ?? []), `walk vectors: after ${signing.id} the rules no longer render [${unrendered}], the vectors [${signing.unrendered ?? []}]`);
  expect(byKey(Object.fromEntries(now.ends)) === byKey(signing.monthEnds), `walk vectors: after ${signing.id} the months end at ${byKey(Object.fromEntries(now.ends))}, the vectors say ${byKey(signing.monthEnds)}`);
  expect(now.newest.treeSize === signing.newest, `walk vectors: after ${signing.id} the newest size is ${now.newest.treeSize}, the vectors say ${signing.newest}`);
  for (const [path, pair] of Object.entries(written)) published.set(path, pair);
  after.set(signing.id, {
    files: new Map(published),
    rendered: now.files,
    ends: now.ends,
    newest: now.newest,
    sizes: now.sizes,
    named: now.named,
    signed: new Set(signedSoFar.map((checkpoint) => checkpoint.id)),
  });
  rendered = now.files;
}

// 7c. Every version of every file: a larger second tree, a proof the verifier accepts, and a document the contract admits.
const versions = new Map();
for (const { files } of after.values()) for (const pair of files.values()) versions.set(pair.join('>'), pair);
for (const [firstId, secondId] of versions.values()) {
  const document = documentOf([firstId, secondId]);
  expect(sizeOf(secondId) > sizeOf(firstId), `walk vectors: a file leads from ${firstId} (${sizeOf(firstId)}) to ${secondId} (${sizeOf(secondId)}), no larger tree`);
  expect(validate.proof(document), `walk vectors: the file from ${firstId} to ${secondId} is not a document ct-proof.v1 admits`);
  expect(
    verifyConsistency(document.first.treeSize, document.second.treeSize, unhex(document.first.rootHash), unhex(document.second.rootHash), document.consistencyPath.map(unhex)),
    `walk vectors: the file from ${firstId} to ${secondId} does not verify`,
  );
}

// 7d. No path stops being rendered, but a latest/ file whose month ends at the newest size; by the end every path is rendered again.
for (const signing of months.signings) {
  const state = after.get(signing.id);
  for (const path of signing.unrendered ?? []) {
    const month = /^\/ct\/proof\/latest\/(\d{4}-\d{2})\.json$/.exec(path)?.[1];
    expect(month !== undefined && state.ends.get(month) === state.newest.treeSize, `walk vectors: ${path} stops being rendered after ${signing.id}, and only a latest/ file whose month ends at the newest size may`);
  }
}
const last = after.get(signingIds.at(-1));
expect([...last.files.keys()].every((path) => last.rendered.has(path)), 'walk vectors: a path once rendered is not rendered after the last signing');

// 7e. The cases, by name.
const stateBefore = (id) => after.get(signingIds[signingIds.indexOf(id) - 1]);
const signingOf = (id) => months.signings[signingIds.indexOf(id)];
const familyOf = (path) => path.split('/')[3];

/** A month's last checkpoint signed late, after the month closed: its end rises, and what led to the old end leads to the new one. */
function holdLateAcrossClose(id, month) {
  const before = stateBefore(id);
  const now = after.get(id);
  const { written } = signingOf(id);
  const [oldEnd, newEnd] = [before.ends.get(month), now.ends.get(month)];
  expect(oldEnd !== undefined && newEnd === sizeOf(id) && newEnd > oldEnd, `walk vectors: ${id} does not raise ${month}'s end to its own size`);
  let replaced = 0;
  for (const [path, [, second]] of before.rendered) {
    if (familyOf(path) !== 'month-end' || sizeOf(second) !== oldEnd) continue;
    replaced += 1;
    expect(sizeOf(written[path]?.[1]) === newEnd, `walk vectors: ${path} led to ${month}'s old end and ${id} does not write it again to the new one`);
  }
  expect(replaced > 0, `walk vectors: no month-end file led to ${month}'s old end before ${id}`);
  const latest = `/ct/proof/latest/${month}.json`;
  expect(before.rendered.has(latest) && sizeOf(written[latest]?.[0]) === newEnd, `walk vectors: ${id} does not write ${latest} again from ${month}'s new end`);
}
holdLateAcrossClose('c07', '2027-02');
holdLateAcrossClose('c15', '2027-05');

// A month's first checkpoint signed after later ones of its month: a size between two others, before any month's end, so consistency
// files only. A size signed two days late between two others of a closed month: those and its own month-end file, nothing more.
expect(Object.keys(signingOf('c10').written).every((path) => familyOf(path) === 'consistency'), 'walk vectors: the late first checkpoint of May writes a file of a month family');
expect(
  same(Object.keys(signingOf('c14').written).sort(), ['/ct/proof/consistency/21.json', '/ct/proof/consistency/22.json', '/ct/proof/month-end/22.json']),
  `walk vectors: the checkpoint of May signed two days late writes [${Object.keys(signingOf('c14').written)}]`,
);

// The quiet months. March: no entry stamped in it, and it ends above February, whose last checkpoint two entries came after. April:
// no entry after March's checkpoint, so it ends at March's size, and the two months' latest files name one pair whenever both exist.
expect(!months.log.some((entry) => entry.ts.startsWith('2027-03') || entry.ts.startsWith('2027-04')), 'walk vectors: the quiet months have entries');
expect(last.ends.get('2027-03') > last.ends.get('2027-02'), 'walk vectors: March, the quiet month, does not end above February');
expect(last.ends.get('2027-04') === last.ends.get('2027-03'), 'walk vectors: April does not end at the size March ends at');
let twins = 0;
for (const { files } of after.values()) {
  const [march, april] = [files.get('/ct/proof/latest/2027-03.json'), files.get('/ct/proof/latest/2027-04.json')];
  if (march === undefined || april === undefined) continue;
  twins += 1;
  expect(march.join() === april.join(), `walk vectors: latest/2027-03 and latest/2027-04 name ${march} and ${april}, not one pair`);
}
expect(twins > 0, 'walk vectors: latest/2027-03 and latest/2027-04 are never published together');

// A month that ends at the newest size has no latest file: January when February's own checkpoint commits January's size again, March
// when April's does. And June's, which a late signing brought to the newest size, stays as last published, leading to the newest pair.
expect(!after.get('c04').rendered.has('/ct/proof/latest/2027-01.json') && after.get('c04').ends.get('2027-01') === after.get('c04').newest.treeSize, 'walk vectors: January has a latest file while it ends at the newest size');
expect(!after.get('c09').rendered.has('/ct/proof/latest/2027-03.json') && after.get('c09').ends.get('2027-03') === after.get('c09').newest.treeSize, 'walk vectors: March has a latest file while it ends at the newest size');
const stale = after.get('c19').files.get('/ct/proof/latest/2027-06.json');
expect(
  same(signingOf('c19').unrendered, ['/ct/proof/latest/2027-06.json']) && stale !== undefined && sizeOf(stale[1]) === after.get('c19').newest.treeSize,
  `walk vectors: after June's late signing its latest file is not left published, leading to the newest size (${stale})`,
);
expect(signingOf('c21').written['/ct/proof/latest/2027-06.json']?.[0] === 'c19', "walk vectors: June's latest file is not written again from June's end once a larger size is committed");

// 7f. The reader's walk, the reference's, takes the vectors' files; with `newest`, from an older newest checkpoint held,
// and with `held`, holding another signed checkpoint of the size, a quiet month's among them.
const pairOf = (checkpoint) => ({ treeSize: checkpoint.treeSize, rootHash: checkpoint.rootHash });
const heldAt = (size) => ({ treeSize: size, rootHash: hex(treeHash(monthLeaves.slice(0, size))) });
/** The pair a reader holds, from a checkpoint it verified, with that checkpoint's signed asOf: the start's latest/ month. */
const heldBy = (checkpoint) => ({ treeSize: checkpoint.treeSize, rootHash: checkpoint.rootHash, asOf: checkpoint.asOf });
const servedBy = (files) => (path) => (files.has(path) ? documentOf(files.get(path)) : undefined);
for (const walk of months.walks) {
  const state = after.get(walk.after);
  const files = new Map(state.files);
  for (const [path, pair] of Object.entries(walk.served ?? {})) files.set(path, pair);
  const newest = walk.newest === undefined ? pairOf(state.newest) : heldAt(walk.newest);
  expect(walk.newest === undefined || state.sizes.includes(walk.newest), `walk vectors: the newest held from ${walk.from} after ${walk.after}, ${walk.newest}, is no committed size`);
  const held = walk.held === undefined ? state.named.get(walk.from) : checkpointOf.get(walk.held);
  expect(
    held !== undefined && held.treeSize === walk.from && state.signed.has(held.id),
    `walk vectors: the checkpoint held from ${walk.from} after ${walk.after} is not a signed checkpoint of that size`,
  );
  if (held === undefined) continue;
  const result = await walkToNewest({ held: heldBy(held), newest, get: servedBy(files), payloadOf: signedPayload });
  expect(result.ok && same(result.files, walk.files), `walk vectors: from ${walk.from} after ${walk.after} the walk takes ${JSON.stringify(result)}, the vectors [${walk.files}]`);
}
expect(months.walks.some((walk) => walk.newest !== undefined && walk.files.some((path) => path.startsWith('/ct/proof/consistency/'))), 'walk vectors: no walk from an older newest held goes on by a consistency file');
expect(
  months.walks.some((walk) => walk.held !== undefined && walk.files.some((path) => path.startsWith('/ct/proof/latest/'))),
  'walk vectors: no walk holds another signed checkpoint of its size and starts by the month of its asOf',
);

// The edge holds /ct/checkpoint-latest.json and each latest/ file five minutes, in caches filled apart, so a reader can hold the
// newest checkpoint of one signing and the files of the next. Over every signing, from every size committed then, the walk over
// the files published one signing later reaches the newest checkpoint held: a month file that leads past it is no reason to refuse.
let skewed = 0;
for (let at = 1; at < signingIds.length; at += 1) {
  const reader = after.get(signingIds[at - 1]);
  const get = servedBy(after.get(signingIds[at]).files);
  for (const from of reader.sizes) {
    skewed += 1;
    const result = await walkToNewest({ held: heldBy(reader.named.get(from)), newest: pairOf(reader.newest), get, payloadOf: signedPayload });
    expect(result.ok, `walk vectors: from ${from}, holding the newest of ${signingIds[at - 1]} over the files of ${signingIds[at]}, the walk refuses: ${result.reason}`);
  }
}
// A reader's fetch wrapper may answer null for a file not published, as for a 404: the walk reads it as undefined.
const nullGet = (path) => (last.files.has(path) ? documentOf(last.files.get(path)) : null);
for (const from of last.sizes) {
  const result = await walkToNewest({ held: heldBy(last.named.get(from)), newest: pairOf(last.newest), get: nullGet, payloadOf: signedPayload });
  expect(result.ok, `walk vectors: from ${from} after the last signing, with null for a file not published, the walk refuses: ${result.reason}`);
}
const finalWalks = months.walks.filter((walk) => walk.after === signingIds.at(-1) && walk.served === undefined && walk.newest === undefined && walk.held === undefined);
expect(same(finalWalks.map((walk) => walk.from), last.sizes), 'walk vectors: the walks after the last signing do not start at every committed size');
const lastEnd = Math.max(...last.ends.values());
const endSizes = new Set(last.ends.values());
for (const walk of finalWalks) {
  if (walk.from <= lastEnd) expect(walk.files.length <= 2, `walk vectors: from ${walk.from}, older than the open month, the walk takes ${walk.files.length} files`);
  if (endSizes.has(walk.from) && walk.from < last.newest.treeSize) {
    expect(walk.files.length === 1, `walk vectors: from the closed month's end ${walk.from} the walk takes ${walk.files.length} files, not its month's latest file alone`);
  }
}

// 7g. The controls, over the files published after the last signing, from a reader who kept no asOf: its start names no
// latest/ file and begins at month-end/{S}, so each planted month-end file is the first file the walk reads.
const finalGet = servedBy(last.files);
const newestPair = pairOf(last.newest);
const plantedAt = '/ct/proof/month-end/2.json';
const honest = documentOf(last.files.get(plantedAt));
const pastTheEnd = last.sizes.find((size) => size > honest.second.treeSize);
// The model's control: the path leads one size past the month's end while the file claims the end's signed root.
const planted = { ...honest, consistencyPath: consistencyProof(2, monthLeaves.slice(0, pastTheEnd)).map(hex) };
expect(
  !verifyConsistency(2, honest.second.treeSize, unhex(honest.first.rootHash), unhex(honest.second.rootHash), planted.consistencyPath.map(unhex)),
  `the control: the verifier accepts a month-end file whose path leads to ${pastTheEnd} while it claims the root of ${honest.second.treeSize}`,
);
const control = await walkToNewest({ held: heldAt(2), newest: newestPair, get: (path) => (path === plantedAt ? planted : finalGet(path)), payloadOf: signedPayload });
expect(!control.ok && same(control.files, [plantedAt]), `the control: the walk takes the planted ${plantedAt} (${JSON.stringify(control)})`);
// A file that leads, truly, to a size that is no month's end: the walk still ends at the newest pair, only longer, which is all a
// wrong choice of month ends can do.
const elsewhere = documentOf([last.files.get(plantedAt)[0], [...checkpointOf.values()].find((c) => c.treeSize === pastTheEnd).id]);
const longer = await walkToNewest({ held: heldAt(2), newest: newestPair, get: (path) => (path === plantedAt ? elsewhere : finalGet(path)), payloadOf: signedPayload });
expect(longer.ok && longer.files.length > 2, `the control: a true file to ${pastTheEnd}, no month's end, does not make a longer walk that ends at the newest pair (${JSON.stringify(longer)})`);
// Equal sizes: a month-end file that leads to its own size, as a rule that took a month's end "at or above" would write.
const equalAt = '/ct/proof/month-end/7.json';
const sevens = documentOf(last.files.get(equalAt));
const equal = { ...sevens, second: sevens.first, consistencyPath: [sevens.consistencyPath[0]] };
expect(validate.proof(equal), 'the control: the contract refuses an equal-sizes file by its shape, so the verifier and the walk are not what refuses it');
expect(!verifyConsistency(7, 7, unhex(equal.first.rootHash), unhex(equal.second.rootHash), equal.consistencyPath.map(unhex)), 'the control: the verifier accepts a file from 7 to 7 with a path');
const loop = await walkToNewest({ held: heldAt(7), newest: newestPair, get: (path) => (path === equalAt ? equal : finalGet(path)), payloadOf: signedPayload });
expect(!loop.ok && same(loop.files, [equalAt]) && /no tree larger/.test(loop.reason), `the control: the walk takes a file whose second is its first (${JSON.stringify(loop)})`);

// 7h. The examples of the two month families are the vectors' files, and the two routes carry them.
const monthEndExample = readJson(join(EXAMPLE_DIR, 'ct-proof.v1.month-end.example.json'));
const latestExample = readJson(join(EXAMPLE_DIR, 'ct-proof.v1.latest.example.json'));
expect(same(monthEndExample, documentOf(last.files.get('/ct/proof/month-end/17.json'))), 'ct-proof.v1.month-end.example.json is not the vectors\' /ct/proof/month-end/17.json after the last signing');
expect(same(latestExample, documentOf(last.files.get('/ct/proof/latest/2027-05.json'))), 'ct-proof.v1.latest.example.json is not the vectors\' /ct/proof/latest/2027-05.json after the last signing');
const routes = readYamlFile(join(ROOT, 'openapi/edge-public.v1.yaml')).paths;
const routeExample = (route, name) => routes[route]?.get?.responses?.['200']?.content?.['application/json']?.examples?.[name]?.value;
expect(same(routeExample('/ct/proof/month-end/{treeSize}.json', 'monthEnd'), monthEndExample), "getCtMonthEndProof's example is not ct-proof.v1.month-end.example.json");
expect(same(routeExample('/ct/proof/latest/{month}.json', 'latest'), latestExample), "getCtLatestProof's example is not ct-proof.v1.latest.example.json");

fail(
  problems,
  `ct-proof: ${checks} checks hold (RFC 6962's reference tree and §2.1.3's example, the log's leaf rule, the examples, ${refused.length} refusals, ${far.length + 3} sizes past 2^32, the power-of-two test at 0, ` +
    `the month files over ${months.signings.length} signings with ${versions.size} file versions, ${months.walks.length} walks and ${skewed} one signing behind its files, three controls)`,
);
