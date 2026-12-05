// Rank certificate: unipotent detection in G = Z_2^2 * Z_2 (AnabLab kb, issue 647).
// Usage: node zp2cert.mjs MAXM [DUMP_ROWS]
// For each k >= 1 and m <= MAXM: a basis of V_m^(k) in difference coordinates (Lemmas B, C),
// then the rank over F_2 of the run-reduced test matrix (steps 2, 3). Blocks with at least
// DUMP_ROWS rows are written to exact-m<m>-k<k>.bin for rank2.c instead (sparse format:
// uint32 n, uint32 ncols, then per row uint32 count and that many uint32 column indices).
import fs from 'node:fs';
const MAXM = +process.argv[2] || 12;
const DUMP_ROWS = +(process.argv[3] || Infinity);

// A monomial in d_1..d_k is a string of 2k chars: char code 48 + exponent of d_l', then of d_l''.
// The product of monomials is string concatenation (Lemma C). A polynomial is a Set of monomials.
const toggle = (s, x) => (s.has(x) ? s.delete(x) : s.add(x));
const bracket = (P, Q) => { const R = new Set(); for (const a of P) for (const b of Q) { toggle(R, a + b); toggle(R, b + a); } return R; };
const square = (P) => { const R = new Set(); for (const a of P) for (const b of P) toggle(R, a + b); return R; };
const xDegree = (mono) => { let s = 0; for (let i = 0; i < mono.length; i += 2) s += mono.charCodeAt(i) - 48; return s; };

// Incremental Gaussian elimination over F_2. Stored rows have distinct lowest set bits. A new row is
// reduced in increasing column order, so XOR with the row of pivot column c changes only columns > c.
function independentSubset(sets) {
  const col = new Map();
  for (const s of sets) for (const t of s) if (!col.has(t)) col.set(t, col.size);
  const W = (col.size + 31) >>> 5, pivAt = new Array(col.size), keep = [];
  sets.forEach((s, i) => {
    const v = new Uint32Array(W);
    for (const t of s) { const c = col.get(t); v[c >>> 5] ^= 1 << (c & 31); }
    for (let w = 0; w < W; w++) while (v[w] !== 0) {
      const c = (w << 5) + (31 - Math.clz32(v[w] & -v[w])), p = pivAt[c];
      if (p === undefined) { pivAt[c] = v; keep.push(i); return; }
      for (let u = w; u < W; u++) v[u] ^= p[u];
    }
  });
  return keep;
}

// Step 2: red(Phi(a_0 + a_1, ..., a_{k-1} + a_k)). A reduced monomial is coded run by run:
// run degree j and type 0 (Y^j, or 1 if j = 0), 1 (X^j) or 2 (X Y^(j-1)).
const runCode = (x, y) => String.fromCharCode(48 + 3 * (x + y) + (x === 0 ? 0 : y === 0 ? 1 : 2));
let memo = new Map();
function monoImage(mono) {
  let r = memo.get(mono); if (r) return r;
  const k = mono.length / 2, a = [], b = [];
  for (let l = 0; l < k; l++) { a.push(mono.charCodeAt(2 * l) - 48); b.push(mono.charCodeAt(2 * l + 1) - 48); }
  r = new Set();
  const rx = new Array(k + 1).fill(0), ry = new Array(k + 1).fill(0);
  const rec = (l) => { // factor l is (X_l + X_{l+1})^a[l] (Y_l + Y_{l+1})^b[l]; Lucas: sum over bit-subsets
    if (l === k) { let key = ''; for (let t = 0; t <= k; t++) key += runCode(rx[t], ry[t]); toggle(r, key); return; }
    for (let i = a[l]; ; i = (i - 1) & a[l]) {
      for (let j = b[l]; ; j = (j - 1) & b[l]) {
        rx[l] += i; ry[l] += j; rx[l + 1] += a[l] - i; ry[l + 1] += b[l] - j;
        rec(l + 1);
        rx[l] -= i; ry[l] -= j; rx[l + 1] -= a[l] - i; ry[l + 1] -= b[l] - j;
        if (j === 0) break;
      }
      if (i === 0) break;
    }
  };
  rec(0); memo.set(mono, r); return r;
}
const image = (P) => { const R = new Set(); for (const m of P) for (const t of monoImage(m)) toggle(R, t); return R; };

const B = []; // B[k][D]: basis of V^(k) in degree m = k + D
const dims = {};
let allOk = true;
for (let k = 1; k <= MAXM; k++) {
  B[k] = [];
  for (let D = 0; k + D <= MAXM; D++) {
    const m = k + D;
    let basis = [];
    if (k === 1) for (let a = 0; a <= D; a++) basis.push(new Set([String.fromCharCode(48 + a, 48 + D - a)]));
    else { // step 1: spanning set of Lemma B(b), grouped by number of letters X, then elimination
      const cand = new Map();
      const add = (S) => { if (!S.size) return; const A = xDegree(S.values().next().value); if (!cand.has(A)) cand.set(A, []); cand.get(A).push(S); };
      for (let j = 0; j <= D; j++) for (const l of B[1][j]) for (const Q of B[k - 1][D - j]) add(bracket(l, Q));
      if (k % 2 === 0 && D % 2 === 0) for (const P of B[k / 2][D / 2]) add(square(P));
      for (const A of [...cand.keys()].sort((x, y) => x - y)) { const L = cand.get(A); for (const i of independentSubset(L)) basis.push(L[i]); }
    }
    B[k][D] = basis; dims[m] = (dims[m] || 0) + basis.length;
    let result;
    if (basis.length >= DUMP_ROWS) {
      const file = `exact-m${m}-k${k}.bin`, fd = fs.openSync(file, 'w'), col = new Map();
      fs.writeSync(fd, new Uint32Array([basis.length, 0]));
      for (const P of basis) {
        const img = image(P), v = new Uint32Array(img.size + 1); v[0] = img.size; let j = 1;
        for (const t of img) { let c = col.get(t); if (c === undefined) col.set(t, (c = col.size)); v[j++] = c; }
        fs.writeSync(fd, v);
      }
      fs.writeSync(fd, new Uint32Array([col.size]), 0, 4, 4); fs.closeSync(fd);
      result = `written to ${file} (${col.size} columns); run ./rank2 ${file}`;
    } else {
      const rank = independentSubset(basis.map(image)).length;
      if (rank !== basis.length) allOk = false;
      result = `rank ${rank} ${rank === basis.length ? 'FULL' : 'DEFICIENT'}`;
    }
    console.log(`m=${m} k=${k} dim=${basis.length} ${result}`);
    memo = new Map();
  }
}
const ms = Object.keys(dims).map(Number).sort((x, y) => x - y);
console.log('dim V_m for m = 1..' + MAXM + ' (k = 0 adds 2 when m is a power of 2):', ms.map((m) => dims[m] + ((m & (m - 1)) === 0 ? 2 : 0)).join(', '));
console.log(allOk ? 'every block computed in JavaScript has full rank' : 'SOME BLOCK IS DEFICIENT');
