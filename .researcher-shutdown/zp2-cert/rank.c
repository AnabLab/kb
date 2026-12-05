// GF(2) rank of a dense matrix file: uint32 n, uint32 ncols, then n rows of ceil(ncols/32) uint32 words
// (little-endian; column c is bit c&31 of word c>>5). Batched elimination, parallel over rows of a batch.
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <string.h>
#include <omp.h>

int main(int argc, char **argv) {
  FILE *f = fopen(argv[1], "rb");
  if (!f) { perror("open"); return 1; }
  uint32_t n, nc;
  if (fread(&n, 4, 1, f) != 1 || fread(&nc, 4, 1, f) != 1) return 1;
  size_t W32 = (nc + 31) / 32, W = (W32 + 1) / 2;
  uint64_t *M = calloc((size_t)n * W, 8);
  for (size_t i = 0; i < n; i++) if (fread((uint32_t *)(M + i * W), 4, W32, f) != W32) { fprintf(stderr, "short read\n"); return 1; }
  fclose(f);
  int64_t *pivAt = malloc((size_t)W * 64 * sizeof(int64_t));
  for (size_t c = 0; c < W * 64; c++) pivAt[c] = -1;
  uint32_t *pivCols = malloc((size_t)n * sizeof(uint32_t)); // frozen pivot columns, kept sorted
  size_t npiv = 0, rank = 0;
  const size_t B = 2048;
  for (size_t s = 0; s < n; s += B) {
    size_t e = s + B < n ? s + B : n;
    // phase 1: reduce every row of the batch against the frozen pivots, in increasing column order
    #pragma omp parallel for schedule(static)
    for (size_t i = s; i < e; i++) {
      uint64_t *r = M + i * W;
      for (size_t t = 0; t < npiv; t++) {
        uint32_t c = pivCols[t];
        if ((r[c >> 6] >> (c & 63)) & 1) {
          const uint64_t *p = M + (size_t)pivAt[c] * W;
          for (size_t w = c >> 6; w < W; w++) r[w] ^= p[w];
        }
      }
    }
    // phase 2: sequential elimination inside the batch (frozen pivot columns no longer occur)
    size_t newStart = npiv;
    for (size_t i = s; i < e; i++) {
      uint64_t *r = M + i * W;
      for (size_t w = 0; w < W; w++) {
        while (r[w]) {
          uint32_t c = (uint32_t)(w * 64 + __builtin_ctzll(r[w]));
          int64_t pi = pivAt[c];
          if (pi < 0) { pivAt[c] = (int64_t)i; pivCols[npiv++] = c; rank++; goto next; }
          const uint64_t *p = M + (size_t)pi * W;
          for (size_t u = w; u < W; u++) r[u] ^= p[u];
        }
      }
      next:;
    }
    // keep frozen pivot columns sorted: merge the new ones in
    size_t nn = npiv - newStart;
    if (nn) {
      uint32_t *tmp = malloc(npiv * sizeof(uint32_t));
      // sort new ones (insertion into a copy via qsort)
      int cmp(const void *a, const void *b) { uint32_t x = *(const uint32_t *)a, y = *(const uint32_t *)b; return x < y ? -1 : x > y; }
      qsort(pivCols + newStart, nn, sizeof(uint32_t), cmp);
      size_t a = 0, b = newStart, o = 0;
      while (a < newStart && b < npiv) tmp[o++] = pivCols[a] < pivCols[b] ? pivCols[a++] : pivCols[b++];
      while (a < newStart) tmp[o++] = pivCols[a++];
      while (b < npiv) tmp[o++] = pivCols[b++];
      memcpy(pivCols, tmp, npiv * sizeof(uint32_t)); free(tmp);
    }
    fprintf(stderr, "\r%zu/%u rows, rank %zu", e, n, rank);
  }
  fprintf(stderr, "\n");
  printf("%zu %u %zu\n", (size_t)n, nc, rank);
  return 0;
}
