function binom(n, r) { if (r < 0 || r > n) return 0; let x = 1; for (let i = 1; i <= r; i++) x = x * (n - r + i) / i; return Math.round(x); }
function mobius(n) { let m = 1; for (let p = 2; p * p <= n; p++) if (n % p === 0) { n /= p; if (n % p === 0) return 0; m = -m; } if (n > 1) m = -m; return m; }
function dimLie(k, D) { let s = 0; for (let e = 1; e <= k; e++) if (k % e === 0 && D % e === 0) s += mobius(e) * binom(D / e + 2 * k / e - 1, 2 * k / e - 1); return s / k; }
function dimN(k, D) { let s = 0; for (let f = 1; k % f === 0 && D % f === 0 && f <= k; f *= 2) s += dimLie(k / f, D / f); return s; }
function targetDim(k, D) { const r = (j) => (j === 0 ? 1 : j === 1 ? 2 : 3); let f = [1]; for (let t = 0; t <= k; t++) { const g = new Array(D + 1).fill(0); for (let i = 0; i < f.length; i++) for (let j = 0; i + j <= D; j++) g[i + j] += f[i] * r(j); f = g; } return f[D]; }
for (const m of [15,16]) for (let k = 3; k < m; k++) { const D = m - k; console.log(m, k, D, dimN(k, D), targetDim(k, D), (dimN(k,D)**2*targetDim(k,D)/64/1e9).toFixed(1)); }
