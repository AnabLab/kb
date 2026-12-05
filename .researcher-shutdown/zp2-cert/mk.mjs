import fs from 'node:fs';
const n = 5000, nc = 5100, W = (nc + 31) >>> 5;
const fd = fs.openSync('test.bin', 'w'); fs.writeSync(fd, new Uint32Array([n, nc]));
let s = 12345; const rnd = () => (s = (Math.imul(s, 1103515245) + 12345) >>> 0);
const rows = [];
for (let i = 0; i < n; i++) { let v = new Uint32Array(W); if (i % 1000 === 999) { for (let w = 0; w < W; w++) v[w] = rows[i - 7][w] ^ rows[i - 500][w] ^ rows[i-999][w]; } else crypto.getRandomValues(v); if (W*32 > nc) v[W-1] &= (1 << (nc % 32)) - 1; rows.push(v); fs.writeSync(fd, v); }
fs.closeSync(fd);
