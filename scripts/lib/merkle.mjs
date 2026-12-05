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
