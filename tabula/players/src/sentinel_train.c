// Learns the network of sentinel.c from games of the player against itself, on 4 processors of a Linux computer. The one that is here took 9 minutes:
//   clang -O3 -march=native -ffast-math -w -o sentinel_train sentinel_train.c -lm
//   ./sentinel_train 60 1.bin && ./sentinel_train 480 2.bin 1.bin && ./sentinel_train text sentinel_weights.h 2.bin && sh ../build.sh
// Settings from outside: RATE, how fast it learns, and NODES, the positions searched for each move. 9 more minutes with NODES=10000 made it no stronger.
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>
#include <unistd.h>
#include <sys/mman.h>
#include <sys/wait.h>
#define TRAIN
#include "sentinel.c"
static void tell(i32 depth, i32 value) { (void)depth; (void)value; }
enum { ALL = sizeof(Net) / 4, KEEP = 200000 };
static void *shared(size_t n) { return mmap(0, n, PROT_READ | PROT_WRITE, MAP_SHARED | MAP_ANON, -1, 0); }
static i32 load_net(const char *file, Net *v) { FILE *f = fopen(file, "rb"); if (!f) return 0; size_t n = fread(v, 4, ALL, f); fclose(f); return n == ALL; }
static void save(const char *file, const f32 *v) { FILE *f = fopen(file, "wb"); fwrite(v, 4, ALL, f); fclose(f); }
static void start_net(void) {                    // it begins by counting guards; lines that never occur stay 0
  memset(net, 0, sizeof *net); for (i32 f = 0; f < PIECES; f++) for (i32 k = 0; k < H; k++) net->of[f][k] = ((rnd() >> 8) / 16777216.f - .5f) * .1f; for (i32 k = 0; k < H; k++) net->bias[k] = .3f; for (i32 j = 0; j < H2; j++) { net->bias2[j] = .4f; net->out[j] = j & 1 ? .3f : -.3f; for (i32 k = 0; k < 2 * H; k++) net->mix[j][k] = ((rnd() >> 8) / 16777216.f - .5f) * .3f; }
  for (i32 a = 0; a < 9; a++) for (i32 b = 0; b < 9; b++) net->guards[a * 9 + b] = .4f * (a - b);
}
static Net *seen; static f32 rate;               // Adagrad: what was changed much is changed more slowly
static inline void nudge(f32 *restrict v, f32 *restrict s, const f32 *restrict g, i32 n) { for (i32 k = 0; k < n; k++) { s[k] += g[k] * g[k]; v[k] += rate * g[k] / __builtin_sqrtf(s[k] + 1e-3f); } }
static f32 learn(const State *S, f32 aim) {      // one step; returns the squared error before it
  sums_age = 0; i32 guards[2]; count_guards(S->at, guards); f32 x = judge(S, guards), p = 1 / (1 + __builtin_expf(-x)), e = aim - p, up[H2], g[2 * H], z[2 * H];
  for (i32 j = 0; j < H2; j++) up[j] = mixed[j] > 0 && mixed[j] < 1 ? e * net->out[j] : 0; for (i32 k = 0; k < 2 * H; k++) { f32 y = 0; for (i32 j = 0; j < H2; j++) y += up[j] * net->mix[j][k]; g[k] = joined[k] > 0 && joined[k] < 1 ? y : 0; }
  nudge(&net->out_bias, &seen->out_bias, &e, 1); i32 q = guards[S->turn] * 9 + guards[S->turn ^ 1]; nudge(&net->guards[q], &seen->guards[q], &e, 1); for (i32 j = 0; j < H2; j++) z[j] = e * clip(mixed[j]); nudge(net->out, seen->out, z, H2); nudge(net->bias2, seen->bias2, up, H2);
  for (i32 j = 0; j < H2; j++) if (up[j] != 0) { for (i32 k = 0; k < 2 * H; k++) z[k] = up[j] * joined[k]; nudge(net->mix[j], seen->mix[j], z, 2 * H); }
  for (i32 i = 0; i < 2; i++) { i32 who = S->turn ^ i; f32 *b = g + i * H; nudge(net->bias, seen->bias, b, H); for (i32 s = 0; s < SQUARES; s++) if (S->at[s]) { i32 f = piece_feature(s, S->at[s], who); nudge(net->of[f], seen->of[f], b, H); } for (i32 d = 0; d < 8; d++) { i32 f = PIECES + (who ? TURNED[d] : d) * 625 + code_of(S->at, d, who); nudge(net->of[f], seen->of[f], b, H); } }
  return e * e;
}
typedef struct { State at; f32 search, aim; } Sample; static Sample *sample; static i64 samples;
typedef struct { f64 games, moves, white, draws, error, seen, depth; } Tally; static Tally *tally; static i32 NODES = 4000;
static f32 chance(i32 v) { return 1 / (1 + __builtin_expf(-v * .01f)); }
static void one_game(Tally *t) {
  State S; Move list[MOVES]; i64 from; for (;;) { first_position(&S); past_count = 0; i32 blind = 1 + below(10); for (i32 i = 0; i < blind && !S.over; i++) { i32 n = list_moves(&S, list); play(&S, list[below(n)]); } if (!S.over) break; } from = samples; i32 moves = 0, sure = 0;
  while (!S.over && moves < 300) {
    i32 n = list_moves(&S, list), v; Move m; deadline = 1e30; most_positions = NODES; m = think(&S, 40, &v); if (v > -SURE && v < SURE) { Sample *s = &sample[samples++ % KEEP]; s->at = S; s->search = chance(v); if (S.turn) s->search = 1 - s->search; } else if (++sure > 2 || below(4)) { S.over = (v > 0) == !S.turn ? 1 : 2; break; }
    if (moves < 16 && !below(8)) m = list[below(n)]; past[past_count++] = S.key; play(&S, m); moves++; i32 same = 0; for (i32 i = 0; i < past_count; i++) same += past[i] == S.key; if (same > 1) break;
  }
  f32 result = S.over == 1 ? 1 : S.over == 2 ? 0 : .5f; t->games++; t->moves += moves; t->white += result; t->draws += !S.over; i32 fresh = samples - from, have = samples < KEEP ? samples : KEEP; for (i64 i = from; i < samples; i++) { Sample *s = &sample[i % KEEP]; s->aim = .6f * s->search + .4f * result; }
  for (i32 i = 0; i < fresh * 12; i++) { Sample *s = &sample[below(have)]; State A = s->at; if (rnd() & 1) for (i32 y = 0; y < WIDTH; y++) for (i32 x = 0; x < WIDTH; x++) A.at[y * WIDTH + x] = s->at.at[y * WIDTH + WIDTH - 1 - x]; t->error += learn(&A, A.turn ? 1 - s->aim : s->aim); t->seen++; } sums_age = 0;
}
static void write_text(const char *file) {       // the weights as sentinel.c reads them: numbers of digits from 0 to 44, and 45 more in all but the last digit
  FILE *f = fopen(file, "w"); i32 column = 0; const f32 *v = (const f32 *)net; fputs("// Written by sentinel_train.c: the network of sentinel.c times 1000, see prepare(). A space and a number: so many zeros.\nstatic const char WEIGHT_TEXT[] =", f);
  #define PUT(c) do { if (!(column++ % 160)) fputs(column == 1 ? "\n\"" : "\"\n\"", f); fputc(c, f); } while (0)
  #define DIGIT(d) do { i32 c = (d) + 35; if (c >= 63) c++; if (c >= 92) c++; PUT(c); } while (0)
  for (i32 i = 0; i < ALL;) {
    i32 q = (i32)(v[i] * 1000 + (v[i] < 0 ? -.5f : .5f)); u32 n = q > 0 ? 2 * q : -2 * q - 1; if (q) i++; else { for (n = 0; i < ALL && (i32)(v[i] * 1000 + (v[i] < 0 ? -.5f : .5f)) == 0; i++) n++; PUT(' '); }
    for (; n >= 45; n /= 45) DIGIT(45 + n % 45); DIGIT(n);
  } fputs("\";\n", f); fclose(f);
}
int main(int c, char **v) {      // sentinel_train <seconds> <out> [in], or sentinel_train text <file.h> <in>
  setvbuf(stdout, 0, _IOLBF, 0); set_board(); net = shared(sizeof(Net)); if (c == 4 && !strcmp(v[1], "text")) { if (!load_net(v[3], net)) return 1; write_text(v[2]); return 0; } seen = shared(sizeof(Net)); f32 *mean = calloc(4, ALL); i32 averaged = 0; tally = shared(sizeof(Tally) * 4); if (c < 4 || !load_net(v[3], net)) start_net(); f64 secs = atof(v[1]), start = now(); f32 r0 = getenv("RATE") ? atof(getenv("RATE")) : .02f; if (getenv("NODES")) NODES = atoi(getenv("NODES"));
  for (i32 p = 0; p < 4; p++) if (!fork()) { seed_rng(p + 1 + (i32)start); make_room(); sample = malloc(sizeof(Sample) * KEEP); for (;;) { f64 part = (now() - start) / (secs * 1000); if (part > 1) _exit(0); rate = r0 * (1 - .95 * part); one_game(&tally[p]); if (!(rnd() & 15)) memset(table, 0, sizeof(Entry) * TABLE); } }
  f64 shown = 0; while (now() - start < secs * 1000) {
    usleep(200000); f64 part = (now() - start) / (secs * 1000); if (part > .7) { averaged++; f32 *a = (f32 *)net; for (i32 i = 0; i < ALL; i++) mean[i] += (a[i] - mean[i]) / averaged; }
    if (part > shown + .1) { shown += .1; Tally s = { 0 }; for (i32 p = 0; p < 4; p++) { s.games += tally[p].games; s.moves += tally[p].moves; s.white += tally[p].white; s.draws += tally[p].draws; s.error += tally[p].error; s.seen += tally[p].seen; tally[p] = (Tally){ 0 }; } printf("%3.0f%% %.0f games, %.0f moves, White wins %.0f%%, %.1f%% unfinished, error %.4f\n", part * 100, s.games, s.moves / s.games, 100 * s.white / s.games, 100 * s.draws / s.games, s.error / s.seen); }
  } while (wait(0) > 0) { } save(v[2], mean); return 0;
}
