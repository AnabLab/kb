// Rank certificate for unipotent detection in G = Z_2^2 * Z_2 (issue 647).
// Usage: node cert.mjs MAXM [fast]
// Elements of the Z-ideal part N of the restricted Lie algebra are stored in
// difference coordinates: a monomial in d_1..d_k (d_l = (d_l', d_l'')) is a string
// of 2k characters, char code 48 + exponent; the concatenation product of R-bar
// with k1 and k2 letters Z is string concatenation (formula (K)).
const MAXM = +process.argv[2] || 12;
const FAST = process.argv[3] === "fast";
const MAXK = +process.argv[4] || 99;

const toggle = (s, x) => (s.has(x) ? s.delete(x) : s.add(x));
function bracket(P, Q) {
  const R = new Set();
  for (const a of P) for (const b of Q) { toggle(R, a + b); toggle(R, b + a); }
  return R;
}
function square(P) {
  const R = new Set();
  for (const a of P) for (const b of P) toggle(R, a + b);
  return R;
}
const dprime = (mono) => { let s = 0; for (let i = 0; i < mono.length; i += 2) s += mono.charCodeAt(i) - 48; return s; };

// ---- incremental GF(2) row reduction ----
class Reducer {
  constructor() { this.col = new Map(); this.rows = []; this.piv = []; this.words = 0; }
  index(keys) { for (const k of keys) if (!this.col.has(k)) this.col.set(k, this.col.size); }
  vec(keys, W) { const v = new Uint32Array(W); for (const k of keys) { const c = this.col.get(k); v[c >>> 5] ^= 1 << (c & 31); } return v; }
}
// rank of a list of key-sets, with optional early exit; returns indices of independent ones
function independent(sets) {
  const col = new Map();
  for (const s of sets) for (const k of s) if (!col.has(k)) col.set(k, col.size);
  const W = (col.size + 31) >>> 5;
  const piv = []; const pivc = []; const keep = [];
  for (let i = 0; i < sets.length; i++) {
    const v = new Uint32Array(W);
    for (const k of sets[i]) { const c = col.get(k); v[c >>> 5] ^= 1 << (c & 31); }
    for (let j = 0; j < piv.length; j++) {
      const c = pivc[j];
      if ((v[c >>> 5] >>> (c & 31)) & 1) { const p = piv[j]; for (let w = c >>> 5; w < W; w++) v[w] ^= p[w]; }
    }
    let c = -1;
    for (let w = 0; w < W; w++) if (v[w]) { c = (w << 5) + (31 - Math.clz32(v[w] & -v[w])); break; }
    if (c < 0) continue;
    piv.push(v); pivc.push(c); keep.push(i);
  }
  return { keep, cols: col.size };
}

// ---- predicted dimensions (Witt/necklace formula, then 2-power closure) ----
function binom(n, r) { if (r < 0 || r > n) return 0; let x = 1; for (let i = 1; i <= r; i++) x = x * (n - r + i) / i; return Math.round(x); }
function mobius(n) { let m = 1; for (let p = 2; p * p <= n; p++) if (n % p === 0) { n /= p; if (n % p === 0) return 0; m = -m; } if (n > 1) m = -m; return m; }
function dimLie(k, D) { // free Lie algebra on generators w_{a,b} of weight a+b, length k, weight D
  let s = 0;
  for (let e = 1; e <= k; e++) if (k % e === 0 && D % e === 0) s += mobius(e) * binom(D / e + 2 * k / e - 1, 2 * k / e - 1);
  return s / k;
}
function dimN(k, D) { let s = 0; for (let f = 1; k % f === 0 && D % f === 0 && f <= k; f *= 2) s += dimLie(k / f, D / f); return s; }

// ---- reduced image in the run-reduced space ----
const runCode = (x, y) => String.fromCharCode(48 + 3 * (x + y) + (x === 0 ? 0 : y === 0 ? 1 : 2));
const imgMemo = new Map();
function monoImage(mono) {
  let r = imgMemo.get(mono); if (r) return r;
  const k = mono.length / 2; const a = [], b = [];
  for (let l = 0; l < k; l++) { a.push(mono.charCodeAt(2 * l) - 48); b.push(mono.charCodeAt(2 * l + 1) - 48); }
  r = new Set();
  const rx = new Array(k + 1).fill(0), ry = new Array(k + 1).fill(0);
  // factor l (0-based) is d_{l+1} = a_l + a_{l+1}: X-part splits between runs l and l+1
  const rec = (l) => {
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
function targetDim(k, D) { // sum over compositions of D into k+1 parts of prod r(part)
  const r = (j) => (j === 0 ? 1 : j === 1 ? 2 : 3);
  let f = [1]; // poly coefficients
  for (let t = 0; t <= k; t++) { const g = new Array(D + 1).fill(0); for (let i = 0; i < f.length; i++) for (let j = 0; i + j <= D; j++) g[i + j] += f[i] * r(j); f = g; }
  return f[D];
}

// ---- main recursion ----
// B[k][D] : Map A -> array of elements (Sets), basis of N^{(k)} in weight D with d'-degree A
const B = [];
const t0 = Date.now();
const totals = new Array(MAXM + 1).fill(0);
for (let m = 1; m <= MAXM; m++) if ((m & (m - 1)) === 0) totals[m] += 2; // X^m, Y^m (k = 0)
const report = [];
for (let k = 1; k <= Math.min(MAXM, MAXK); k++) {
  B[k] = [];
  for (let D = 0; k + D <= MAXM; D++) {
    const byA = new Map();
    if (k === 1) {
      for (let A = 0; A <= D; A++) byA.set(A, [new Set([String.fromCharCode(48 + A, 48 + D - A)])]);
    } else {
      const cand = new Map();
      const push = (S) => { if (S.size === 0) return; const A = dprime(S.values().next().value); if (!cand.has(A)) cand.set(A, []); cand.get(A).push(S); };
      for (let k1 = 1; k1 <= k - 1; k1++) {
        const k2 = k - k1;
        if (FAST && k1 !== 1) continue;
        for (let D1 = 0; D1 <= D; D1++) {
          const D2 = D - D1;
          if (!FAST && (k1 > k2 || (k1 === k2 && D1 > D2))) continue;
          const L1 = [...B[k1][D1].values()].flat(), L2 = [...B[k2][D2].values()].flat();
          const same = k1 === k2 && D1 === D2;
          for (let i = 0; i < L1.length; i++) for (let j = same ? i + 1 : 0; j < L2.length; j++) push(bracket(L1[i], L2[j]));
        }
      }
      if (k % 2 === 0 && D % 2 === 0) for (const P of [...B[k / 2][D / 2].values()].flat()) push(square(P));
      for (const [A, list] of cand) { const { keep } = independent(list); byA.set(A, keep.map((i) => list[i])); }
    }
    B[k][D] = byA;
    const basis = [...byA.values()].flat();
    const dim = basis.length;
    totals[k + D] += dim;
    // reduced images
    const imgs = basis.map(elemImage);
    const { keep } = independent(imgs);
    const pred = dimN(k, D);
    report.push({ m: k + D, k, D, dim, pred, reducedRank: keep.length, target: targetDim(k, D) });
    console.log(`m=${k + D} k=${k} D=${D} dim=${dim} predicted=${pred} reducedRank=${keep.length} targetDim=${targetDim(k, D)} ${dim === pred && keep.length === dim ? 'OK' : 'FAIL'}  t=${((Date.now() - t0) / 1000).toFixed(1)}s`);
  }
}
console.log('totals by degree m:', totals.slice(1).join(', '));
const bad = report.filter((r) => r.dim !== r.pred || r.reducedRank !== r.dim);
console.log(bad.length ? 'FAILURES: ' + JSON.stringify(bad) : 'all blocks injective');
