// The player that small.py makes: it finds the position in a table and answers with the move given there.
// table.h has INFO, first[] (the first move of each position), best[] and move[] (its text, and the next position, or -1 if the game is over).
#include "table.h"
#define EXPORT(name) __attribute__((export_name(#name))) name

extern unsigned char __heap_base;                // all memory after this address is free
static char *request; static unsigned room;
char *EXPORT(buffer)(unsigned size) {            // room for the request
  if (size > room) {
    room = size * 2; request = (char *)&__heap_base; unsigned need = (unsigned)request + room, have = __builtin_wasm_memory_size(0) << 16;
    if (need > have && __builtin_wasm_memory_grow(0, (need - have + 65535) >> 16) == (unsigned long)-1) return 0;
  }
  return request;
}
const char *EXPORT(info)(void) { return INFO; }

static const char *next_line(const char *s) { while (*s && *s != '\n') s++; return *s ? s + 1 : 0; }
static int same_line(const char *a, const char *b) { while (*a && *a == *b) a++, b++; return !*a && (!*b || *b == '\n'); }
static int position(void) {                      // after the moves of the request: its number, -1 if the game is over, -2 if a move is not legal
  int at = 0; const char *s = request;           // line 1 is the setup, which these games don't have
  while ((s = next_line(s)) && *s) { if (at < 0) return -2; int i = first[at]; while (i < first[at + 1] && !same_line(move[i].text, s)) i++; if (i == first[at + 1]) return -2; at = move[i].to; }
  return at;
}
const char *EXPORT(choose)(double ms, int seed) {
  int at = position(); return at == -2 ? "? that is not a game by these rules" : at == -1 || first[at] == first[at + 1] ? "? the game is over" : move[first[at] + best[at]].text;
}
const char *EXPORT(legal)(void) {
  static char out[1 << 16]; char *o = out, *end = out + sizeof out - 1; int at = position();
  if (at >= 0) for (int i = first[at]; i < first[at + 1]; i++) { if (o > out && o < end) *o++ = '\n'; for (const char *s = move[i].text; *s && o < end; s++) *o++ = *s; }
  *o = 0; return out;
}
