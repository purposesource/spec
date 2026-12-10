/**
 * The transparency log's Merkle tree, as `ct-proof.v1` and `ct-checkpoint.v1` 1.1.0 define it: RFC 6962 §2.1, over the
 * log's entries in `seq` order.
 *
 *   leaf input   the UTF-8 bytes of the RFC 8785 (JCS) form of one entry, exactly as its segment publishes it
 *   leaf hash    SHA-256(0x00 || leaf input)
 *   node hash    SHA-256(0x01 || left || right)
 *   MTH(D[n])    SHA-256() for n = 0; the leaf hash for n = 1; otherwise, with k the largest power of two below n,
 *                the node hash of MTH(D[0:k]) and MTH(D[k:n])
 *   PATH(m, D[n])   the audit path of leaf m (§2.1.1), deepest sibling first
 *   PROOF(m, D[n])  the consistency proof of the first m leaves against all n (§2.1.2)
 *
 * The verifiers are RFC 9162's (§2.1.3.2 and §2.1.4.2), which check the same proofs without rebuilding the tree, for
 * every tree size a safe integer holds (the gate holds them past 2^32, where a 32-bit `&` would misread a size). This
 * module is the reference the gate (`scripts/check-ct-proof.mjs`) holds the published vectors to, and the one a reader
 * may copy: it has no dependency beyond node:crypto, and it builds each tree from its leaves on every call, so it is
 * meant for vectors and documents, not for a log of thousands of entries.
 *
 * `walkToNewest`, at the end, is the reader's walk over the published consistency files (`ct-proof.v1` 1.2.0): from the
 * pair the reader holds to the newest checkpoint, by the month files where they lead — `latest/` for the month of each
 * pair's signed `asOf`, the start included, else `month-end/` for the size — and one consistency file at a time where
 * they do not.
 */
import { createHash } from 'node:crypto';

const sha256 = (...parts) => {
  const hash = createHash('sha256');
  for (const part of parts) hash.update(part);
  return hash.digest();
};

/** RFC 8785 (JCS) for the JSON values a log entry holds. A number that is not a safe integer is refused, never spelt. */
export function jcs(value) {
  if (value === null || typeof value === 'boolean' || typeof value === 'string') return JSON.stringify(value);
  if (typeof value === 'number') {
    if (!Number.isSafeInteger(value)) throw new Error(`jcs: ${value} is not an integer this log writes`);
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) return `[${value.map(jcs).join(',')}]`;
  if (typeof value === 'object') {
    // Default sort compares UTF-16 code units, which is RFC 8785 §3.2.3's member order.
    return `{${Object.keys(value)
      .sort()
      .map((key) => `${JSON.stringify(key)}:${jcs(value[key])}`)
      .join(',')}}`;
  }
  throw new Error(`jcs: a ${typeof value} is not a JSON value`);
}

/** The leaf input of one log entry: its JCS form, as UTF-8 bytes. */
export const entryLeafInput = (entry) => Buffer.from(jcs(entry), 'utf8');

export const leafHash = (input) => sha256(Buffer.from([0x00]), input);
export const nodeHash = (left, right) => sha256(Buffer.from([0x01]), left, right);

/** The largest power of two strictly below n (n > 1). */
const split = (n) => {
  let k = 1;
  while (k * 2 < n) k *= 2;
  return k;
};

/** MTH over leaf hashes (not leaf inputs): RFC 6962 §2.1. */
export function treeHash(leaves) {
  if (leaves.length === 0) return sha256();
  if (leaves.length === 1) return leaves[0];
  const k = split(leaves.length);
  return nodeHash(treeHash(leaves.slice(0, k)), treeHash(leaves.slice(k)));
}

/** PATH(m, D[n]) over leaf hashes: §2.1.1, deepest sibling first. */
export function auditPath(m, leaves) {
  const n = leaves.length;
  if (!(m >= 0 && m < n)) throw new Error(`auditPath: leaf ${m} is not in a tree of ${n}`);
  if (n === 1) return [];
  const k = split(n);
  return m < k
    ? [...auditPath(m, leaves.slice(0, k)), treeHash(leaves.slice(k))]
    : [...auditPath(m - k, leaves.slice(k)), treeHash(leaves.slice(0, k))];
}

function subproof(m, leaves, whole) {
  const n = leaves.length;
  if (m === n) return whole ? [] : [treeHash(leaves)];
  const k = split(n);
  return m <= k
    ? [...subproof(m, leaves.slice(0, k), whole), treeHash(leaves.slice(k))]
    : [...subproof(m - k, leaves.slice(k), false), treeHash(leaves.slice(0, k))];
}

/** PROOF(m, D[n]) over leaf hashes: §2.1.2, for 0 < m <= n (empty when m = n). */
export function consistencyProof(m, leaves) {
  if (!(m > 0 && m <= leaves.length)) throw new Error(`consistencyProof: ${m} is not a first size for a tree of ${leaves.length}`);
  return subproof(m, leaves, true);
}

const equal = (a, b) => Buffer.compare(Buffer.from(a), Buffer.from(b)) === 0;

/**
 * Whether n is an exact power of two. By halving, never by `n & (n - 1)`: JavaScript's bitwise operators read 32 bits, so
 * that test calls 2^32 + 2 a power of two. Anything not above 0 is no power of two and is answered first, since halving 0
 * gives 0 for ever: `verifyConsistency` asks only of a size above 0, but a reader may copy the test. Exported for the gate.
 */
export const isPowerOfTwo = (n) => {
  if (!(n > 0)) return false;
  let m = n;
  while (m % 2 === 0) m /= 2;
  return m === 1;
};

/** RFC 9162 §2.1.3.2: whether `path` proves leaf hash `leaf` at `index` in the tree of `size` whose root is `root`. */
export function verifyInclusion(index, size, leaf, path, root) {
  if (!(Number.isSafeInteger(index) && Number.isSafeInteger(size) && index >= 0 && index < size)) return false;
  let fn = index;
  let sn = size - 1;
  let r = Buffer.from(leaf);
  for (const p of path) {
    if (sn === 0) return false;
    if (fn % 2 === 1 || fn === sn) {
      r = nodeHash(p, r);
      while (fn % 2 === 0 && fn !== 0) {
        fn = Math.floor(fn / 2);
        sn = Math.floor(sn / 2);
      }
    } else {
      r = nodeHash(r, p);
    }
    fn = Math.floor(fn / 2);
    sn = Math.floor(sn / 2);
  }
  return sn === 0 && equal(r, root);
}

/** RFC 9162 §2.1.4.2: whether `proof` shows the tree of `second` leaves (root `secondRoot`) extends the first `first` (root `firstRoot`). */
export function verifyConsistency(first, second, firstRoot, secondRoot, proof) {
  if (!(Number.isSafeInteger(first) && Number.isSafeInteger(second) && first > 0 && first <= second)) return false;
  if (first === second) return proof.length === 0 && equal(firstRoot, secondRoot);
  if (proof.length === 0) return false;
  const path = isPowerOfTwo(first) ? [Buffer.from(firstRoot), ...proof] : [...proof];
  let fn = first - 1;
  let sn = second - 1;
  while (fn % 2 === 1) {
    fn = Math.floor(fn / 2);
    sn = Math.floor(sn / 2);
  }
  let fr = Buffer.from(path[0]);
  let sr = Buffer.from(path[0]);
  for (const c of path.slice(1)) {
    if (sn === 0) return false;
    if (fn % 2 === 1 || fn === sn) {
      fr = nodeHash(c, fr);
      sr = nodeHash(c, sr);
      while (fn % 2 === 0 && fn !== 0) {
        fn = Math.floor(fn / 2);
        sn = Math.floor(sn / 2);
      }
    } else {
      sr = nodeHash(sr, c);
    }
    fn = Math.floor(fn / 2);
    sn = Math.floor(sn / 2);
  }
  return sn === 0 && equal(fr, firstRoot) && equal(sr, secondRoot);
}

export const hex = (bytes) => Buffer.from(bytes).toString('hex');
export const unhex = (text) => Buffer.from(text, 'hex');

/* ------------------------------------------------------------------------------------------ the reader's walk */

/** A signed pair as a checkpoint commits to it, or null where the payload carries none a proof may name. */
const pairOf = (payload) =>
  payload !== null &&
  typeof payload === 'object' &&
  Number.isSafeInteger(payload.treeSize) &&
  payload.treeSize > 0 &&
  typeof payload.rootHash === 'string' &&
  /^[0-9a-f]{64}$/.test(payload.rootHash)
    ? { treeSize: payload.treeSize, rootHash: payload.rootHash }
    : null;

const samePair = (a, b) => a !== null && b !== null && a.treeSize === b.treeSize && a.rootHash === b.rootHash;

/** The UTC month (`YYYY-MM`) of a signed `asOf`, or null where it is no instant. */
const monthOf = (asOf) => {
  const at = typeof asOf === 'string' ? new Date(asOf) : null;
  if (at === null || Number.isNaN(at.getTime())) return null;
  return `${String(at.getUTCFullYear()).padStart(4, '0')}-${String(at.getUTCMonth() + 1).padStart(2, '0')}`;
};

/**
 * THE READER'S WALK (`ct-proof.v1` 1.2.0) from the pair a reader holds to the newest checkpoint it holds, over the
 * published consistency files, each held as a consistency proof:
 *
 *   1. From every pair held, the start included, take `/ct/proof/latest/{YYYY-MM}.json`, the month of the pair's signed
 *      `asOf`, where it leads on (below), else `/ct/proof/month-end/{S}.json` where it leads on, else
 *      `/ct/proof/consistency/{S}.json`, S being the tree size of the pair. At the start the `asOf` is the one the
 *      reader's own verified checkpoint signs; after each file it is the one the file's `second` signs.
 *   2. Hold each file: both tokens verify, the SIGNED pair (`treeSize`, `rootHash`) of `first` is the pair held (the pair,
 *      never the token, which may be another checkpoint's of the same size), the tree of `second` is larger, and the path
 *      proves the second signed root extends the first (`verifyConsistency`).
 *   3. Stop where the pair reached is the newest checkpoint's.
 *
 * A month file LEADS ON where it is published, its `first` signs the pair held, and its `second` signs no tree larger
 * than the newest checkpoint held. Two things make one that does not. A `month-end/` file replaced by a late signing, which the
 * edge may still serve for a day, leads to a size that is no longer its month's end, so the file after it starts elsewhere.
 * And the edge holds `/ct/checkpoint-latest.json` and each `latest/` file five minutes, in caches filled apart, so for a while
 * after a checkpoint is signed a `latest/` file, or a `month-end/` file at a month's close, can lead past the newest checkpoint
 * a reader read a moment earlier. Either way the walk goes on by the next name of the rule, the consistency file last, which
 * leads to the next committed size and so never past the newest checkpoint held: a file that still leads past it is refused,
 * for the log and that checkpoint then disagree.
 *
 * Every file it takes makes the tree larger, so the walk ends; verified files compose, so whichever it took, together they
 * prove the newest tree extends the tree of S. It is never longer than a walk without the `latest/` and `month-end/` names,
 * and a reader who holds a closed month's end takes that month's `latest/` file alone. Which checkpoints are a month's end is
 * the producer's choice and nothing the walk trusts: a wrong choice can make the walk longer, never make it pass a file the
 * verifier refuses.
 *
 * @param {object} reader
 * @param {{treeSize: number, rootHash: string, asOf?: string}} reader.held the pair the reader holds, from a checkpoint it
 *   verified, with that checkpoint's signed `asOf` where the reader kept it: the start's `latest/` file is named by its
 *   month, and without it the start has no `latest/` name and begins at `month-end/{S}`
 * @param {{treeSize: number, rootHash: string}} reader.newest the pair `/ct/checkpoint-latest.json` signs
 * @param {(path: string) => unknown} reader.get      the document published at a path, or undefined or null where none is,
 *   as a fetch wrapper answers a 404; it may answer a promise
 * @param {(jws: string) => object | null} reader.payloadOf a token's payload once its signature verifies against
 *   `/jwks.json`, or null: every size, root and instant the walk reads comes from it, never from the copies beside a token
 * @returns {Promise<{ok: boolean, files: string[], reason?: string}>} the paths taken, and why the walk stopped short
 */
export async function walkToNewest({ held, newest, get, payloadOf }) {
  const files = [];
  const refuse = (reason) => ({ ok: false, files, reason });
  const signed = (checkpoint) =>
    checkpoint !== null && typeof checkpoint === 'object' && typeof checkpoint.jws === 'string' ? payloadOf(checkpoint.jws) : null;
  const target = pairOf(newest);
  let pair = pairOf(held);
  if (pair === null || target === null) return refuse('the pair held and the newest pair are each a tree size and a root');
  if (samePair(pair, target)) return { ok: true, files };

  /** Whether a month file leads on from the pair held: published, starting at it, and to no tree past the newest held. */
  const leadsOn = (candidate) => {
    if (candidate == null) return false;
    const to = pairOf(signed(candidate.second));
    return samePair(pairOf(signed(candidate.first)), pair) && to !== null && to.treeSize <= target.treeSize;
  };
  /** The next file from the pair held: `latest/` for `month` where it leads on, else `month-end/`, else the consistency file. */
  const next = async (month) => {
    const monthPaths = month === null ? [] : [`/ct/proof/latest/${month}.json`];
    monthPaths.push(`/ct/proof/month-end/${pair.treeSize}.json`);
    for (const monthPath of monthPaths) {
      const candidate = await get(monthPath);
      if (leadsOn(candidate)) return [monthPath, candidate];
    }
    const consistencyPath = `/ct/proof/consistency/${pair.treeSize}.json`;
    return [consistencyPath, await get(consistencyPath)];
  };

  let [path, file] = await next(monthOf(held.asOf));
  for (;;) {
    if (file == null) return refuse(`nothing leads on from tree size ${pair.treeSize}: ${path} is not published`);
    files.push(path);
    const first = signed(file?.first);
    const second = signed(file?.second);
    if (first === null || second === null) return refuse(`${path}: a checkpoint token does not verify`);
    const from = pairOf(first);
    const to = pairOf(second);
    if (!samePair(from, pair)) return refuse(`${path}: its first checkpoint does not sign the pair held, tree size ${pair.treeSize}`);
    if (to === null || !(to.treeSize > from.treeSize)) {
      return refuse(`${path}: its second checkpoint signs no tree larger than its first, of ${from.treeSize}`);
    }
    const proof = Array.isArray(file.consistencyPath) && file.consistencyPath.every((node) => /^[0-9a-f]{64}$/.test(node)) ? file.consistencyPath : null;
    if (proof === null || !verifyConsistency(from.treeSize, to.treeSize, unhex(from.rootHash), unhex(to.rootHash), proof.map(unhex))) {
      return refuse(`${path}: its path does not prove the tree of ${to.treeSize} extends the tree of ${from.treeSize}`);
    }
    pair = to;
    if (samePair(pair, target)) return { ok: true, files };
    if (!(pair.treeSize < target.treeSize)) {
      return refuse(
        `${path}: it leads to tree size ${pair.treeSize}, and the newest checkpoint held signs ${target.treeSize}, a smaller tree or ` +
          'this size with another root: the log and that checkpoint disagree',
      );
    }

    [path, file] = await next(monthOf(second.asOf));
  }
}
