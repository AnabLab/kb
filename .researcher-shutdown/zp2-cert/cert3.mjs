import { createRequire } from "node:module"; const require = createRequire(import.meta.url);
// Rank certificate for unipotent detection in G = Z_2^2 * Z_2 (issue 647), version 2.
// Usage: node cert2.mjs MAXM [MINM] [MAXK]
// N^{(k)}: the part of the restricted Lie algebra with k letters Z, in difference coordinates.
// A monomial in d_1..d_k is a string of 2k chars (code 48 + exponent of d_l', d_l'').
// Concatenation product = string concatenation (formula (K)).
// Spanning set of N^{(k)}: [w, Q] with w in M (k=1 basis), Q in basis of N^{(k-1)}, and P^2, P in basis of N^{(k/2)}.
const MAXM = +process.argv[2] || 12;
const MINM = +process.argv[3] || 1; // only test reduced injectivity for blocks with m >= MINM
const MAXK = +process.argv[4] || 99;
const SKETCH_MIN_ROWS = +(process.env.SKETCH_MIN_ROWS || 3000);

const toggle = (s, x) => (s.has(x) ? s.delete(x) : s.add(x));
function bracket(P, Q) { const R = new Set(); for (const a of P) for (const b of Q) { toggle(R, a + b); toggle(R, b + a); } return R; }
function square(P) { const R = new Set(); for (const a of P) for (const b of P) toggle(R, a + b); return R; }
const dprime = (mono) => { let s = 0; for (let i = 0; i < mono.length; i += 2) s += mono.charCodeAt(i) - 48; return s; };

// GF(2) incremental elimination. Pivot rows have distinct lowest set bits; a new vector is
// reduced in increasing column order, so after XOR with the pivot of column c only columns > c change.
class Elim {
  constructor(ncols) { this.W = (ncols + 31) >>> 5; this.pivAt = new Array(ncols); this.rank = 0; }
  add(v) { // v: Uint32Array of length W; returns true if independent (and stores it)
    const W = this.W, pivAt = this.pivAt;
    for (let w = 0; w < W; w++) {
      while (v[w] !== 0) {
        const c = (w << 5) + (31 - Math.clz32(v[w] & -v[w]));
        const p = pivAt[c];
        if (p === undefined) { pivAt[c] = v; this.rank++; return true; }
        for (let u = w; u < W; u++) v[u] ^= p[u];
      }
    }
    return false;
  }
}
function fnv(str, seed) { let h = (2166136261 ^ seed) >>> 0; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h; }

// exact basis extraction: returns indices of a maximal independent subset (greedy, in order)
function basisIndices(sets) {
  const col = new Map();
  for (const s of sets) for (const k of s) if (!col.has(k)) col.set(k, col.size);
  const E = new Elim(col.size); const keep = [];
  for (let i = 0; i < sets.length; i++) {
    const v = new Uint32Array(E.W);
    for (const k of sets[i]) { const c = col.get(k); v[c >>> 5] ^= 1 << (c & 31); }
    if (E.add(v)) keep.push(i);
  }
  return keep;
}

// ---- dimensions predicted by the Witt formula (cross-check only) ----
function binom(n, r) { if (r < 0 || r > n) return 0; let x = 1; for (let i = 1; i <= r; i++) x = x * (n - r + i) / i; return Math.round(x); }
function mobius(n) { let m = 1; for (let p = 2; p * p <= n; p++) if (n % p === 0) { n /= p; if (n % p === 0) return 0; m = -m; } if (n > 1) m = -m; return m; }
function dimLie(k, D) { let s = 0; for (let e = 1; e <= k; e++) if (k % e === 0 && D % e === 0) s += mobius(e) * binom(D / e + 2 * k / e - 1, 2 * k / e - 1); return s / k; }
function dimN(k, D) { let s = 0; for (let f = 1; k % f === 0 && D % f === 0 && f <= k; f *= 2) s += dimLie(k / f, D / f); return s; }

// ---- run-reduced image ----
// target coordinates: one code per run l = 0..k: degree j and type (0: Y^j or empty, 1: X^j, 2: X Y^{j-1})
const runCode = (x, y) => String.fromCharCode(48 + 3 * (x + y) + (x === 0 ? 0 : y === 0 ? 1 : 2));
let imgMemo = new Map();
function monoImage(mono) {
  let r = imgMemo.get(mono); if (r) return r;
  const k = mono.length / 2; const a = [], b = [];
  for (let l = 0; l < k; l++) { a.push(mono.charCodeAt(2 * l) - 48); b.push(mono.charCodeAt(2 * l + 1) - 48); }
  r = new Set();
  const rx = new Array(k + 1).fill(0), ry = new Array(k + 1).fill(0);
  const rec = (l) => { // d_{l+1} = a_l + a_{l+1}; (s+t)^e = sum over bit-subsets i of e of s^i t^(e-i) mod 2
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
  rec(0);
  imgMemo.set(mono, r); return r;
}
function elemImage(P) { const R = new Set(); for (const m of P) for (const t of monoImage(m)) toggle(R, t); return R; }
function targetDim(k, D) { const r = (j) => (j === 0 ? 1 : j === 1 ? 2 : 3); let f = [1]; for (let t = 0; t <= k; t++) { const g = new Array(D + 1).fill(0); for (let i = 0; i < f.length; i++) for (let j = 0; i + j <= D; j++) g[i + j] += f[i] * r(j); f = g; } return f[D]; }

// rank of reduced images: exact, or a lower bound through a bucket sketch (sum of coordinates per bucket)
function reducedRank(basis, k, D) {
  const n = basis.length; if (n === 0) return { rank: 0, method: 'exact' };
  if (n < SKETCH_MIN_ROWS) {
    const imgs = basis.map(elemImage);
    return { rank: basisIndices(imgs).length, method: 'exact' };
  }
  if (process.env.DUMP_EXACT) { // write the full test matrix, sparse, for the exact C rank kernel
    const fs = require('node:fs'); const nc = targetDim(k, D); const col = new Map();
    const file = `exact-m${k + D}-k${k}-D${D}.bin`; const fd = fs.openSync(file, 'w');
    fs.writeSync(fd, new Uint32Array([n, nc]));
    for (const P of basis) {
      const img = elemImage(P); const v = new Uint32Array(img.size + 1); v[0] = img.size; let j = 1;
      for (const t of img) { let c = col.get(t); if (c === undefined) { c = col.size; col.set(t, c); } v[j++] = c; }
      fs.writeSync(fd, v);
    }
    fs.closeSync(fd);
    if (col.size > nc) throw new Error('more columns than targetDim');
    return { rank: -1, method: `dumped ${file} (${col.size} cols used)` };
  }
  if (process.env.DUMP) { // write the sketched matrix for the C rank kernel
    const fs = require('node:fs'); const seed = 1, nb = n + 64, W = (nb + 31) >>> 5;
    const file = `mat-m${k + D}-k${k}-D${D}-s${seed}.bin`; const fd = fs.openSync(file, 'w');
    fs.writeSync(fd, new Uint32Array([n, nb]));
    for (const P of basis) {
      const v = new Uint32Array(W);
      for (const t of elemImage(P)) { const c = fnv(t, seed) % nb; v[c >>> 5] ^= 1 << (c & 31); }
      fs.writeSync(fd, v);
    }
    fs.closeSync(fd);
    return { rank: -1, method: `dumped ${file}` };
  }
  for (const seed of [1, 2, 3]) {
    const nb = n + 64; const E = new Elim(nb);
    for (const P of basis) {
      const v = new Uint32Array(E.W);
      for (const t of elemImage(P)) { const c = fnv(t, seed) % nb; v[c >>> 5] ^= 1 << (c & 31); }
      E.add(v);
    }
    if (E.rank === n) return { rank: n, method: `sketch(seed=${seed},buckets=${nb})` };
    console.log(`  sketch seed ${seed} gave ${E.rank} < ${n}`);
  }
  const imgs = basis.map(elemImage);
  return { rank: basisIndices(imgs).length, method: 'exact-fallback' };
}

// ---- main ----
const B = []; const t0 = Date.now(); const T = () => ((Date.now() - t0) / 1000).toFixed(1) + 's';
const totals = new Array(MAXM + 1).fill(0);
for (let m = 1; m <= MAXM; m++) if ((m & (m - 1)) === 0) totals[m] += 2;
let fails = 0;
for (let k = 1; k <= Math.min(MAXM, MAXK); k++) {
  B[k] = [];
  for (let D = 0; k + D <= MAXM; D++) {
    let basis = [];
    if (k === 1) {
      for (let A = 0; A <= D; A++) basis.push(new Set([String.fromCharCode(48 + A, 48 + D - A)]));
    } else {
      const cand = new Map();
      const push = (S) => { if (S.size === 0) return; const A = dprime(S.values().next().value); if (!cand.has(A)) cand.set(A, []); cand.get(A).push(S); };
      for (let j = 0; j <= D; j++) for (const w of B[1][j]) for (const Q of B[k - 1][D - j]) push(bracket(w, Q));
      if (k % 2 === 0 && D % 2 === 0) for (const P of B[k / 2][D / 2]) push(square(P));
      for (const A of [...cand.keys()].sort((x, y) => x - y)) { const list = cand.get(A); for (const i of basisIndices(list)) basis.push(list[i]); cand.set(A, null); }
    }
    B[k][D] = basis;
    const m = k + D; const dim = basis.length; totals[m] += dim;
    const pred = dimN(k, D);
    const tb = T();
    if (m >= MINM) {
      const { rank, method } = reducedRank(basis, k, D);
      const ok = dim === pred && (rank === dim || rank === -1); if (!ok) fails++;
      console.log(`m=${m} k=${k} D=${D} dim=${dim} predicted=${pred} reducedRank=${rank} [${method}] targetDim=${targetDim(k, D)} ${ok ? 'OK' : 'FAIL'} basis@${tb} done@${T()}`);
    } else if (dim !== pred) { fails++; console.log(`m=${m} k=${k} D=${D} dim=${dim} predicted=${pred} FAIL(dim)`); }
    imgMemo = new Map();
  }
}
console.log('totals by degree m:', totals.slice(1).join(', '));
console.log(fails ? `${fails} FAILURES` : 'all tested blocks injective');
