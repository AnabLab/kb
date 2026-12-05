// Exact GF(2) rank of a sparse 0/1 matrix file: uint32 n, uint32 ncols, then for each row:
// uint32 cnt followed by cnt distinct uint32 column indices. Dense batched elimination,
// phase 1 tiled over frozen pivots and parallel over the rows of a batch.
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <string.h>
#include <omp.h>
static int cmpu(const void *a, const void *b) { uint32_t x = *(const uint32_t *)a, y = *(const uint32_t *)b; return x < y ? -1 : x > y; }
int main(int argc, char **argv) {
  FILE *f = fopen(argv[1], "rb"); if (!f) { perror("open"); return 1; }
  uint32_t n, nc; if (fread(&n, 4, 1, f) != 1 || fread(&nc, 4, 1, f) != 1) return 1;
  size_t W = (nc + 63) / 64;
  uint64_t *M = calloc((size_t)n * W, 8); if (!M) { fprintf(stderr, "alloc\n"); return 1; }
  uint32_t *buf = malloc((size_t)nc * 4);
  for (size_t i = 0; i < n; i++) {
    uint32_t cnt; if (fread(&cnt, 4, 1, f) != 1 || fread(buf, 4, cnt, f) != cnt) { fprintf(stderr, "short read\n"); return 1; }
    uint64_t *r = M + i * W;
    for (uint32_t j = 0; j < cnt; j++) { if (buf[j] >= nc) { fprintf(stderr, "bad col\n"); return 1; } r[buf[j] >> 6] ^= 1ULL << (buf[j] & 63); }
  }
  fclose(f);
  int64_t *pivAt = malloc(W * 64 * sizeof(int64_t)); for (size_t c = 0; c < W * 64; c++) pivAt[c] = -1;
  uint32_t *pivCols = malloc((size_t)n * 4), *tmp = malloc((size_t)n * 4);
  size_t npiv = 0; const size_t B = 4096, T = 32;
  for (size_t s = 0; s < n; s += B) {
    size_t e = s + B < n ? s + B : n;
    for (size_t t0 = 0; t0 < npiv; t0 += T) {
      size_t t1 = t0 + T < npiv ? t0 + T : npiv;
      #pragma omp parallel for schedule(static)
      for (size_t i = s; i < e; i++) {
        uint64_t *r = M + i * W;
        for (size_t t = t0; t < t1; t++) {
          uint32_t c = pivCols[t];
          if ((r[c >> 6] >> (c & 63)) & 1) { const uint64_t *p = M + (size_t)pivAt[c] * W; for (size_t w = c >> 6; w < W; w++) r[w] ^= p[w]; }
        }
      }
    }
    size_t newStart = npiv;
    for (size_t i = s; i < e; i++) {
      uint64_t *r = M + i * W;
      for (size_t w = 0; w < W; w++) {
        while (r[w]) {
          uint32_t c = (uint32_t)(w * 64 + __builtin_ctzll(r[w]));
          int64_t pi = pivAt[c];
          if (pi < 0) { pivAt[c] = (int64_t)i; pivCols[npiv++] = c; goto next; }
          const uint64_t *p = M + (size_t)pi * W;
          for (size_t u = w; u < W; u++) r[u] ^= p[u];
        }
      }
      next:;
    }
    size_t nn = npiv - newStart;
    if (nn) {
      qsort(pivCols + newStart, nn, 4, cmpu);
      size_t a = 0, b = newStart, o = 0;
      while (a < newStart && b < npiv) tmp[o++] = pivCols[a] < pivCols[b] ? pivCols[a++] : pivCols[b++];
      while (a < newStart) tmp[o++] = pivCols[a++];
      while (b < npiv) tmp[o++] = pivCols[b++];
      memcpy(pivCols, tmp, npiv * 4);
    }
    fprintf(stderr, "\r%zu/%u rows, rank %zu", e, n, npiv);
  }
  fprintf(stderr, "\n");
  printf("%u %u %zu\n", n, nc, npiv);
  return 0;
}
