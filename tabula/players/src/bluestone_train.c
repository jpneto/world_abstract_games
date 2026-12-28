// Learns the weights of bluestone.c from games of the player against itself, on 4 processors of a Linux computer. The policy learns to foretell
// how often the search tries each move, and `light` does the same for random games, seeing only the six points around. The weights that are here took about 20 minutes:
//   clang -O3 -march=native -ffast-math -w -o bluestone_train bluestone_train.c -lm
//   ./bluestone_train 135 1.bin && ./bluestone_train 480 2.bin 1.bin && TRIES=3000 RATE=.012 ./bluestone_train 480 3.bin 2.bin
//   ./bluestone_train text bluestone_weights.h 3.bin && sh ../build.sh
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>
#include <unistd.h>
#include <sys/mman.h>
#include <sys/wait.h>
#define TRAIN
#include "bluestone.c"
enum { ALL = sizeof(Weights) / 4, KEEP = 60000, TRIED = 40 };
static void *shared(size_t n) { return mmap(0, n, PROT_READ | PROT_WRITE, MAP_SHARED | MAP_ANON, -1, 0); }
static i32 load_weights(const char *file, Weights *v) { FILE *f = fopen(file, "rb"); if (!f) return 0; size_t n = fread(v, 4, ALL, f); fclose(f); return n > 0; }
static void save(const char *file, const f32 *v) { FILE *f = fopen(file, "wb"); fwrite(v, 4, ALL, f); fclose(f); }
typedef struct { State at; i16 move[TRIED]; f32 share[TRIED]; i32 n; } Sample;       // a position, and how often the search tried each move
typedef struct { f64 games, steps, black, loss, seen, first; } Tally; static Tally *tally;
static Sample *sample; static i64 samples; static i32 TRIES = 1000; static f32 rate;
static void keep(const State *S) {
  Sample *s = &sample[samples++ % KEEP]; s->at = *S; s->n = 0; const Node *t = &node[root]; for (i32 i = t->first; i < t->first + t->count; i++) { if (games_of[i] < 1) continue; i32 k = s->n; if (k == TRIED) { k = 0; for (i32 j = 1; j < TRIED; j++) if (s->share[j] < s->share[k]) k = j; if (s->share[k] >= games_of[i]) continue; } else s->n++; s->move[k] = move_of[i]; s->share[k] = games_of[i]; }
  f32 all = 0; for (i32 k = 0; k < s->n; k++) all += s->share[k]; for (i32 k = 0; k < s->n; k++) s->share[k] /= all;
}
static void learn_sample(const Sample *s, Tally *t, i32 test) {
  static i16 m[POINTS]; i32 n = list_stones(&s->at, m); if (n < 2) return; find_options(&s->at, m, n); weigh_options(1); f32 *all = (f32 *)w; f32 top = 0; i32 best = 0, mine = 0;
  for (i32 i = 0; i < n; i++) { f32 aim = 0; for (i32 k = 0; k < s->n; k++) if (s->move[k] == m[i]) aim = s->share[k]; if (aim > 0) t->loss -= aim * __builtin_logf(option[i].chance + 1e-9f); if (aim > top) { top = aim; best = i; } if (option[i].chance > option[mine].chance) mine = i; if (test) continue; f32 x = rate * (aim - option[i].chance); for (i32 j = 0; j < PARTS; j++) all[option[i].part[j]] += x; } w->nothing = 0;
  if (!test) { f32 e[POINTS], sum = 0; i32 id[POINTS]; for (i32 i = 0; i < n; i++) { u32 r = 0; for (i32 d = 0; d < 6; d++) r |= color[near[m[i]][d]] << 2 * d; id[i] = six_id[r]; sum += e[i] = __builtin_expf(w->light[row_of[m[i]]][id[i]]); } for (i32 i = 0; i < n; i++) { f32 aim = 0; for (i32 k = 0; k < s->n; k++) if (s->move[k] == m[i]) aim = s->share[k]; w->light[row_of[m[i]]][id[i]] += rate * (aim - e[i] / sum); } }
  t->seen++; t->first += best == mine;
}
static void searched_game(Tally *t) {
  State S; first_position(&S); i32 steps = 0, blind = 1 + below(5), loose = 2 + below(24); i64 from = samples; static i16 l[POINTS];
  while (!S.over && steps < 400) {
    if (steps++ < blind) { i32 n = list_stones(&S, l); play(&S, l[below(n)]); continue; } if (steps == blind + 1) set_looks(); i32 c = think(&S, TRIES, 0); const Node *n = &node[root]; if (n->count < 2) { play(&S, move_of[c]); continue; } f32 v = n->wins / n->visits; keep(&S);
    if (steps < loose) { f32 x = 0; for (i32 i = n->first; i < n->first + n->count; i++) x += games_of[i]; x *= (rnd() >> 8) / 16777216.f; for (i32 i = n->first; i < n->first + n->count; i++) if (games_of[i] > 0 && (x -= games_of[i]) < 0) { c = i; break; } } play(&S, move_of[c]);
    if (v < .02f || v > .98f) break;             // decided
  }
  t->games++; t->steps += steps; t->black += S.over == 1; i32 fresh = samples - from, have = samples < KEEP ? samples : KEEP; for (i32 i = 0; i < fresh * 8; i++) learn_sample(&sample[below(have)], t, 0);
}
static void write_text(const char *file) {       // the weights as bluestone.c reads them: numbers of digits from 0 to 44, and 45 more in all but the last digit
  FILE *f = fopen(file, "w"); i32 column = 0; const f32 *v = (const f32 *)w; fputs("// Written by bluestone_train.c: the weights of bluestone.c times 1000, see prepare(). A space and a number: so many zeros.\nstatic const char WEIGHT_TEXT[] =", f);
  #define PUT(c) do { if (!(column++ % 160)) fputs(column == 1 ? "\n\"" : "\"\n\"", f); fputc(c, f); } while (0)
  #define DIGIT(d) do { i32 c = (d) + 35; if (c >= 63) c++; if (c >= 92) c++; PUT(c); } while (0)
  for (i32 i = 0; i < ALL;) {
    i32 q = (i32)(v[i] * 1000 + (v[i] < 0 ? -.5f : .5f)); u32 n = q > 0 ? 2 * q : -2 * q - 1; if (q) i++; else { for (n = 0; i < ALL && (i32)(v[i] * 1000 + (v[i] < 0 ? -.5f : .5f)) == 0; i++) n++; PUT(' '); }
    for (; n >= 45; n /= 45) DIGIT(45 + n % 45); DIGIT(n);
  } fputs("\";\n", f); fclose(f);
}
int main(int c, char **v) {      // bluestone_train <seconds> <out> [in], or bluestone_train text <file.h> <in>
  setvbuf(stdout, 0, _IOLBF, 0); set_board(5); if (c == 4 && !strcmp(v[1], "text")) { w = shared(sizeof(Weights)); if (!load_weights(v[3], w)) return 1; write_text(v[2]); return 0; } set_random_games(); set_patterns(); w = shared(sizeof(Weights)); f32 *mean = calloc(4, ALL); i32 averaged = 0; tally = shared(sizeof(Tally) * 4); if (c > 3) load_weights(v[3], w); printf("%d patterns, %d weights\n", sixes, ALL);
  f64 secs = atof(v[1]), start = now(); f32 r0 = getenv("RATE") ? atof(getenv("RATE")) : .02f; if (getenv("TRIES")) TRIES = atoi(getenv("TRIES"));
  for (i32 p = 0; p < 4; p++) if (!fork()) { seed_rng(p + 1 + (i32)start); make_room(); sample = malloc(sizeof(Sample) * KEEP); deadline = 1e30; for (;;) { f64 part = (now() - start) / (secs * 1000); if (part > 1) _exit(0); rate = r0 * (1 - .9 * part); searched_game(&tally[p]); } }
  f64 shown = 0; while (now() - start < secs * 1000) {
    usleep(200000); f64 part = (now() - start) / (secs * 1000); if (part > .5) { averaged++; f32 *a = (f32 *)w; for (i32 i = 0; i < ALL; i++) mean[i] += (a[i] - mean[i]) / averaged; }
    if (part > shown + .1) { shown += .1; Tally s = { 0 }; for (i32 p = 0; p < 4; p++) { s.games += tally[p].games; s.steps += tally[p].steps; s.black += tally[p].black; s.loss += tally[p].loss; s.seen += tally[p].seen; s.first += tally[p].first; tally[p] = (Tally){ 0 }; } printf("%3.0f%% %.0f games, %.0f steps, loss %.4f, foretells the best move %.1f%%\n", part * 100, s.games, s.steps / s.games, s.loss / s.seen, 100 * s.first / s.seen); }
  } while (wait(0) > 0) { } save(v[2], mean); return 0;
}
