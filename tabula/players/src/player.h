// What every player in C needs: the API of docs/players.md, text, memory, random numbers and a clock.
// There is no C library here: build.sh compiles each player on its own for wasm32.
#pragma once
#include <stddef.h>
#ifdef __wasm__
#include <wasm_simd128.h>
#endif
typedef unsigned char u8; typedef unsigned short u16; typedef unsigned int u32; typedef unsigned long long u64;
typedef signed char i8; typedef short i16; typedef int i32; typedef long long i64; typedef float f32; typedef double f64;
// Outside of WebAssembly this is part of compiler/tabulac.c, which plays games to learn from. There the heap is one large block.
#ifdef __wasm__
#define EXPORT(name) __attribute__((export_name(#name))) name
#define EXPORT_(type, name) type EXPORT(name)
#define IMPORT(name) __attribute__((import_module("env"), import_name(#name))) name
f64 IMPORT(now)(void);
void IMPORT(report)(const char *text, i32 length);

// ---------------------------------------------------------------- memory
void *memcpy(void *d, const void *s, unsigned long n) { __asm__("local.get %0\nlocal.get %1\nlocal.get %2\nmemory.copy 0, 0" :: "r"(d), "r"(s), "r"(n)); return d; }
void *memset(void *d, int v, unsigned long n) { __asm__("local.get %0\nlocal.get %1\nlocal.get %2\nmemory.fill 0" :: "r"(d), "r"(v), "r"(n)); return d; }
// The same for new memory from take(), which has room up to a multiple of 64 bytes. For a few hundred bytes these are much faster.
static inline void copy_block(void *d, const void *s, u32 n) { for (u32 i = 0; i < n; i += 16) wasm_v128_store((u8 *)d + i, wasm_v128_load((const u8 *)s + i)); }
static inline void clear_block(void *d, u32 n) { if (n > 4096) { memset(d, 0, n); return; } for (u32 i = 0; i < n; i += 16) wasm_v128_store((u8 *)d + i, wasm_i32x4_splat(0)); }
extern u8 __heap_base;
#ifndef HEAP_START
#define HEAP_START (u32)&__heap_base
#endif
static u32 heap_at, heap_end;
#define AT(v) (void *)(v)                        // a value that is an address, as a pointer; and back
#define REF(p) ((V)(p))
enum { BEYOND = 256 };                           // reading 16 sites at a time may look a little past the end of a block, so the memory goes on that far
static void *take(u32 bytes, u32 limit) {        // new memory, set to 0 only the first time it is used; null if the heap would pass limit bytes
  if (!heap_at) { heap_at = (HEAP_START + 63) & ~63u; heap_end = __builtin_wasm_memory_size(0) << 16; }
  u32 at = heap_at, end = at + ((bytes + 63) & ~63u); if (end > limit) return 0;
  while (end + BEYOND > heap_end) {
    u32 pages = (end + BEYOND - heap_end + 65535) >> 16; if (pages < 64) pages = 64;
    if (__builtin_wasm_memory_grow(0, pages) == (unsigned long)-1) return 0;
    heap_end += pages << 16;
  }
  heap_at = end; return (void *)at;
}

#else
#define EXPORT_(type, name) static type name
static f64 now(void) { struct timespec t; timespec_get(&t, TIME_UTC); return t.tv_sec * 1e3 + t.tv_nsec / 1e6; }      // milliseconds
static void report(const char *text, i32 length) { (void)text; (void)length; }
static u8 *heap_0; static u32 heap_at;
#define AT(v) (void *)(heap_0 + (v))
#define REF(p) ((V)((u8 *)(p) - heap_0))
static void *take(u32 bytes, u32 limit) {
  if (!heap_0) { u8 *p = calloc(1, (size_t)limit + 128); if (!p) { fputs("tabulac: there is not enough memory\n", stderr); exit(1); } heap_0 = p + (64 - (size_t)p % 64); heap_at = 64; }
  u32 at = heap_at, end = at + ((bytes + 63) & ~63u); if (end > limit) return 0; heap_at = end; return heap_0 + at;
}
static inline void copy_block(void *d, const void *s, u32 n) { memcpy(d, s, n); }
static inline void clear_block(void *d, u32 n) { memset(d, 0, n); }
#endif

// ---------------------------------------------------------------- text
static char *in_text; static u32 in_size;        // what the host wrote
#ifdef __wasm__
char *EXPORT(buffer)(u32 size) { if (size > in_size) { in_text = take(size * 2, 0xffffffffu); in_size = size * 2; } return in_text; }
#endif
static char out_text[8192]; static u32 out_len;  // what goes back
static void out_start(void) { out_len = 0; out_text[0] = 0; }
static void out_char(char c) { if (out_len < sizeof out_text - 1) { out_text[out_len++] = c; out_text[out_len] = 0; } }
static void out(const char *s) { while (*s) out_char(*s++); }
static void out_int(i64 n) { char t[24]; i32 k = 0; if (n < 0) { out_char('-'); n = -n; } do t[k++] = '0' + n % 10; while (n /= 10); while (k) out_char(t[--k]); }
static void out_fixed(f64 v, i32 digits) { if (v < 0) { out_char('-'); v = -v; } i64 p = 1; for (i32 i = 0; i < digits; i++) p *= 10; i64 n = (i64)(v * p + .5); out_int(n / p); if (digits) { out_char('.'); for (n %= p; p > 1;) { p /= 10; out_char('0' + n / p % 10); } } }
static void out_count(u64 n) { if (n < 10000) out_int(n); else if (n < 1000000) { out_fixed(n / 1e3, 0); out(" k"); } else { out_fixed(n / 1e6, 1); out(" M"); } }
static void out_report(void) { report(out_text, out_len); }
static const char *line_end(const char *s) { while (*s && *s != '\n') s++; return s; }
static const char *next_line(const char *s) { s = line_end(s); return *s ? s + 1 : 0; }      // null after the last one
static const char *next_int(const char *s, i32 *n) {      // the next number on this line; null if there is none
  while (*s && *s != '\n' && !(*s >= '0' && *s <= '9')) s++;
  if (!*s || *s == '\n') return 0;
  i32 minus = s[-1] == '-', v = 0; while (*s >= '0' && *s <= '9') v = v * 10 + *s++ - '0';
  *n = minus ? -v : v; return s;
}
static inline i32 starts(const char *s, const char *with) { while (*with) if (*s++ != *with++) return 0; return 1; }

// ---------------------------------------------------------------- numbers
static u64 rng = 0x9e3779b97f4a7c15ull;
static inline u32 rnd(void) { rng ^= rng << 13; rng ^= rng >> 7; rng ^= rng << 17; return rng >> 32; }
static inline u32 below(u32 n) { return (u64)rnd() * n >> 32; }
static void seed_rng(i32 seed) { rng = (u64)(u32)seed * 0x9e3779b97f4a7c15ull ^ 0x2545f4914f6cdd1dull; if (!rng) rng = 1; for (i32 i = 0; i < 8; i++) rnd(); }
#ifdef __wasm__
static inline f32 square_root(f32 x) { return __builtin_sqrtf(x); }
#else
static inline f32 square_root(f32 x) { if (x <= 0) return 0; union { f32 f; u32 i; } v = { x }; v.i = (v.i >> 1) + 0x1fbd1df5; f32 y = v.f; y = .5f * (y + x / y); return .5f * (y + x / y); }      // so that no other library is needed
#endif
static inline f32 ln(f32 x) {                           // good to about 0.0001
  union { f32 f; u32 i; } v = { x }; i32 e = (i32)(v.i >> 23) - 127; v.i = (v.i & 0x7fffff) | 0x3f800000; f32 m = v.f, t = (m - 1) / (m + 1), q = t * t;
  return e * .69314718f + 2 * t * (1 + q * (.33333333f + q * (.2f + q * .14285714f)));
}

// ---------------------------------------------------------------- settings that a match can change; only in builds for testing
#if defined TUNE || !defined __wasm__
#define SETTING(name, value) static f32 name = value;
#else
#define SETTING(name, value) static const f32 name = value;
#endif
