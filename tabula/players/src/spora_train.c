// Learns the weights of spora.c from its own games, on 4 processors of a Linux computer. This made the weights that are here, in 34 minutes, in smaller steps:
//   clang -O3 -march=native -w -o spora_train spora_train.c -lm
//   ./spora_train quick 360 1.bin && ./spora_train search 820 2.bin 1.bin && VALUE_RATE=.02 RATE=.004 TRIES=250 ./spora_train search 330 3.bin 2.bin a
//   ./spora_train fit 25 4.bin 3.bin a && VALUE_RATE=0 RATE=.008 ./spora_train search 420 5.bin 4.bin b && ./spora_train fit 60 6.bin 5.bin a b
// The policy serves boards of all sizes. For 13x13 with 99 pieces only the value was learned again, from positions of games there, in about 25 minutes.
// Who wins a long game says little about one position, so it believes the search more (SHARE):
//   export SIZE=13 PIECES=99; RATE=.01 VALUE_RATE=.01 TRIES=500 ./spora_train search 500 7.bin 6.bin c; RATE=.006 VALUE_RATE=0 TRIES=2000 ./spora_train search 540 8.bin 6.bin d
//   RATE=.005 VALUE_RATE=0 TRIES=2000 ./spora_train search 560 9.bin 8.bin e; SHARE=.9 VALUE_RATE=.01 ./spora_train fit 90 10.bin 6.bin c d e
//   ./spora_train text spora_weights.h 6.bin 10.bin && sh ../build.sh
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>
#include <unistd.h>
#include <sys/mman.h>
#include <sys/wait.h>
#define TRAIN
#include "spora.c"
static void record(i32 chosen);
static i32 draw(f32 heat) { weigh_options(heat); f32 x = (rnd() >> 8) * (1.f / (1 << 24)); i32 i = 0; for (; i < options - 1; i++) if ((x -= option[i].chance) < 0) break; record(i); return i; }

// ---------------------------------------------------------------- random games
static void random_step(State *S, f32 heat) {    // the next step, by the chances of the policy
  i32 me = S->turn + 1; last_site = S->last;
  if (S->source < 0 && S->dropped == NOT_YET) {
    if (!S->reserve[me - 1]) { play(S, MOVE(NO_DROP, 0, 0)); return; } if (stale) find_life(S); see(S, me); drop_options(S); if (!options) { play(S, MOVE(NO_DROP, 0, 0)); return; }
    for (i32 tries = 0;; tries++) {
      i32 i = draw(heat), s = option[i].what;
      if (!S->own[s]) { State T; copy_position(&T, S); T.own[s] = me; settle(&T); if (T.own[s] != me) { stale = 1; if (options == 1 || tries > 20) { Move list[MOVES]; i32 n = list_moves(S, list); play(S, list[below(n)]); stale = 1; return; } find_life(S); drop_options(S); for (i32 k = 0; k < options; k++) if (option[k].what == s) { option[k] = option[--options]; break; } continue; } stale = 1; find_life(S); }
      size_options(S, s); i32 k = option[draw(heat)].what; play(S, MOVE(DROP, s, k)); return;
    }
  }
  if (S->source < 0) { see(S, me); take_options(S); i32 x = option[draw(heat)].what; play(S, x < 0 ? MOVE(DONE, 0, 0) : MOVE(CHOOSE, x / 8, x % 8)); return; }
  static State before; if (!S->laid) copy_position(&before, S); path_options(S);
  if (options) { i32 d = option[draw(heat)].what; sow_step(S, d); return; }
  Move list[200]; copy_position(S, &before); stale = 1; i32 n = list_moves(S, list); stale = 1; play(S, n > 1 ? list[below(n - 1)] : list[0]);        // no way on: any other path, or none
}

// ---------------------------------------------------------------- learning from quick games: policy gradients, with the value as the baseline
typedef struct { i32 first, n, chosen, turn, who; } Decision;
static Option kept[1 << 18]; static Decision decision[4000]; static i32 kept_count, decisions, recording, turn_number;
static void record(i32 chosen) { if (!recording || options < 2 || decisions == 4000 || kept_count + options > 1 << 18) return; memcpy(kept + kept_count, option, sizeof(Option) * options); decision[decisions++] = (Decision){ kept_count, options, chosen, turn_number, recording - 1 }; kept_count += options; }
static void *shared(size_t n) { return mmap(0, n, PROT_READ | PROT_WRITE, MAP_SHARED | MAP_ANON, -1, 0); }
typedef struct { f64 games, steps, black, loss, seen; } Tally; static Tally *tally;
static f32 value_rate, pick_rate, MEMORY = .97f; enum { MOST = 1500 };
static void learn_value(const State *S, f32 target, Tally *t) { f32 p = value_of(S), g = (target - p) * value_rate; f32 *all = (f32 *)w; t->loss += (target - p) * (target - p); t->seen++; for (i32 i = 0; i < value_parts; i++) all[value_part[i]] += g; }
static void quick_game(Tally *t, i32 learn) {
  static State seen[MOST]; static f32 expect[MOST + 1], gain[MOST + 1]; State S; first_position(&S); stale = 1; i32 n = 0, blind = rnd() % 2 ? below(12) : 0; kept_count = decisions = 0;
  for (; n < MOST && !S.over; n++) {
    seen[n] = S; if (learn) { f32 v = value_of(&S); expect[n] = S.turn ? 1 - v : v; } turn_number = n; recording = learn && n >= blind ? S.turn + 1 : 0;
    if (n < blind) { Move list[MOVES]; i32 m = list_moves(&S, list); play(&S, list[below(m)]); stale = 1; } else random_step(&S, learn && rnd() % 4 == 0 ? .6f : 1);
  }
  f32 result = S.over == 1 ? 1 : S.over == 2 ? 0 : .5f; t->games++; t->steps += n; t->black += result; if (!learn) return;
  f32 later = result; gain[n] = 0; for (i32 i = n - 1; i >= 0; i--) { gain[i] = later - expect[i] + MEMORY * gain[i + 1]; later = expect[i]; }
  f32 *all = (f32 *)w; for (i32 i = 0; i < decisions; i++) { Decision *d = &decision[i]; f32 g = pick_rate * (d->who ? -gain[d->turn] : gain[d->turn]); for (i32 k = 0; k < d->n; k++) { Option *o = &kept[d->first + k]; f32 x = g * ((k == d->chosen) - o->chance); if (x < 1e-6f && x > -1e-6f) continue; for (i32 j = 0; j < PARTS; j++) all[o->part[j]] += x; } }
  w->nothing = 0; for (i32 k = 0; k < 6 && n > blind; k++) { State *P = &seen[blind + below(n - blind)]; stale = 1; learn_value(P, P->turn ? 1 - result : result, t); }
}
static f32 *mean; static i32 averaged; enum { ALL = sizeof(Weights) / 4 };
static void save(const char *file, const f32 *v) { FILE *f = fopen(file, "wb"); fwrite(v, 4, ALL, f); fclose(f); }
static i32 load_weights(const char *file, Weights *v) { FILE *f = fopen(file, "rb"); if (!f) return 0; size_t n = fread(v, 4, ALL, f); fclose(f); return n > 0; }
// ---------------------------------------------------------------- learning from games played with the search
// Every position is kept with how often the search tried each move. The policy learns to foretell that, and the value to foretell the
// result, half as the search saw it and half as the game ended. Each process learns from its own last positions, a few times from each.
enum { KEEP = 60000, TRIED = 48, BYTES = 160 };
typedef struct { u8 position[BYTES]; Move move[TRIED]; u16 tries[TRIED]; i32 n; f32 q, target; } Sample;
static Sample *sample; static i64 samples; static f32 SHARE = .5f; static i32 TRIES = 400;
static void keep(const Node *t, i32 at) {
  Sample *s = &sample[samples++ % KEEP]; memcpy(s->position, kept_position + (u64)at * packed, packed); s->n = 0; s->q = t->solved ? result_for(t->solved, 0) : t->who ? 1 - t->wins / t->visits : t->wins / t->visits;
  for (i32 i = 0; i < t->open; i++) { const Child *c = &child[t->first + i]; i32 g = c->games; if (c->over) { if (c->over == t->who + 1) { s->n = 1; s->move[0] = c->move; s->tries[0] = 1; break; } if (t->solved) { s->n = 0; break; } } if (!g) continue; i32 k = s->n; if (k == TRIED) { k = 0; for (i32 j = 1; j < TRIED; j++) if (s->tries[j] < s->tries[k]) k = j; if (s->tries[k] >= g) continue; } else s->n++; s->move[k] = c->move; s->tries[k] = g; }
}
static f32 aim[SITES * 4 + 8];
static f64 policy_loss, policy_seen;
static void learn_options(f32 rate) {            // aim: the wanted chance of each option, summing to 1
  weigh_options(1); f32 *all = (f32 *)w; for (i32 i = 0; i < options; i++) { f32 x = rate * (aim[i] - option[i].chance); for (i32 j = 0; j < PARTS; j++) all[option[i].part[j]] += x; if (aim[i] > 0) policy_loss -= aim[i] * __builtin_log(option[i].chance + 1e-9) * rate; } policy_seen += rate; w->nothing = 0;
}
static void learn_sample(const Sample *s, Tally *t) {
  State S; unpack(&S, s->position); stale = 1; learn_value(&S, S.turn ? 1 - s->target : s->target, t); w->nothing = 0; if (!s->n) return; f32 all = 0; for (i32 i = 0; i < s->n; i++) all += s->tries[i]; i32 me = S.turn + 1; last_site = S.last; stale = 1;
  if (S.source >= 0) { path_options(&S); for (i32 i = 0; i < options; i++) { aim[i] = 0; for (i32 k = 0; k < s->n; k++) if (PIECES(s->move[k]) == option[i].what) aim[i] += s->tries[k] / all; } learn_options(pick_rate); return; }
  if (S.dropped != NOT_YET) { see(&S, me); take_options(&S); for (i32 i = 0; i < options; i++) { i32 x = option[i].what; Move m = x < 0 ? MOVE(DONE, 0, 0) : MOVE(CHOOSE, x / 8, x % 8); aim[i] = 0; for (i32 k = 0; k < s->n; k++) if (s->move[k] == m) aim[i] += s->tries[k] / all; } learn_options(pick_rate); return; }
  if (KIND(s->move[0]) != DROP) return; find_life(&S); see(&S, me); drop_options(&S); i32 site_[TRIED], n = 0; f32 share[TRIED];
  for (i32 i = 0; i < options; i++) { aim[i] = 0; for (i32 k = 0; k < s->n; k++) if (SITE(s->move[k]) == option[i].what) aim[i] += s->tries[k] / all; if (aim[i] > 0) { site_[n] = option[i].what; share[n++] = aim[i]; } } learn_options(pick_rate);
  for (i32 j = 0; j < n; j++) { size_options(&S, site_[j]); for (i32 i = 0; i < options; i++) { aim[i] = 0; for (i32 k = 0; k < s->n; k++) if (SITE(s->move[k]) == site_[j] && PIECES(s->move[k]) == option[i].what) aim[i] += s->tries[k] / all / share[j]; } learn_options(pick_rate * share[j]); }
}
static FILE *dump;                               // where positions are stored
static void searched_game(Tally *t) {
  State S; first_position(&S); i32 steps = 0, blind = rnd() % 3 ? below(10) : 0, loose = 4 + below(30); i64 from = samples; stale = 1;
  while (!S.over && steps < 1500) {
    Move m; if (steps++ < blind) { random_step(&S, .5f); while (S.laid && !S.over) random_step(&S, .5f); stale = 1; continue; }
    deadline = 1e30; m = think(&S, S.source >= 0 ? TRIES / 2 : TRIES); const Node *n = &node[0];
    if (n->visits > 20) keep(n, 0); if (S.source >= 0) { i32 at = 0; for (i32 i = 0; i < S.hand; i++) { if (KIND(m) != SOW) break; Move d = MOVE(STEP, 0, m >> 2 * i & 3); const Node *p = &node[at]; at = -1; for (i32 k = 0; k < p->open; k++) if (child[p->first + k].move == d) at = child[p->first + k].next; if (at <= 0) break; if (node[at].visits > 30) keep(&node[at], at); } }
    else if (steps < loose && !n->solved) { f32 all = 0, x; for (i32 i = 0; i < n->open; i++) all += child[n->first + i].games; x = all * (rnd() >> 8) / (1 << 24); for (i32 i = 0; i < n->open; i++) { Child *c = &child[n->first + i]; if (c->games > 0 && (x -= c->games) < 0) { m = c->move; break; } } }
    stale = 1; play(&S, m); stale = 1;
  }
  f32 result = S.over == 1 ? 1 : S.over == 2 ? 0 : .5f; t->games++; t->steps += steps; t->black += result; if (samples - from > KEEP) from = samples - KEEP; for (i64 i = from; i < samples; i++) { Sample *s = &sample[i % KEEP]; s->target = SHARE * s->q + (1 - SHARE) * result; if (dump) { fwrite(s->position, 1, packed, dump); f32 x[2] = { s->q, result }; fwrite(x, 4, 2, dump); } }
  i32 fresh = samples - from, have = samples < KEEP ? samples : KEEP; for (i32 i = 0; i < fresh * 4; i++) learn_sample(&sample[below(have)], t);
}

// ---------------------------------------------------------------- learning the value again from stored positions
static u8 *stored; static i64 stored_count; static i32 stored_size;
static void read_positions(const char *name) { for (i32 i = 0; i < 4; i++) { char file[200]; snprintf(file, 200, "%s.%d", name, i); FILE *f = fopen(file, "rb"); if (!f) continue; fseek(f, 0, SEEK_END); i64 n = ftell(f) / stored_size; rewind(f); stored = realloc(stored, (stored_count + n) * stored_size); stored_count += fread(stored + stored_count * stored_size, stored_size, n, f); fclose(f); } }
static f32 load_position(i64 i, State *S) { const u8 *q = stored + i * stored_size; f32 x[2]; unpack(S, q); memcpy(x, q + packed, 8); stale = 1; f32 aim = SHARE * x[0] + (1 - SHARE) * x[1]; return S->turn ? 1 - aim : aim; }
static void show_error(i64 from) { f64 all = 0; State S; for (i64 i = from; i < stored_count; i++) { f32 aim = load_position(i, &S), d = value_of(&S) - aim; all += d * d; } printf("error in positions that it does not learn from: %.5f\n", all / (stored_count - from)); }

static void write_text(const char *file, const char *name, i32 from) {       // the weights as spora.c reads them: numbers of digits from 0 to 44, and 45 more in all but the last digit
  FILE *f = fopen(file, from ? "a" : "w"); i32 column = 0; const f32 *v = (const f32 *)w; fprintf(f, "// Written by spora_train.c: the weights of spora.c times 1000, see prepare(). A space and a number: so many zeros.\nstatic const char %s[] =", name);
  #define PUT(c) do { if (!(column++ % 160)) fputs(column == 1 ? "\n\"" : "\"\n\"", f); fputc(c, f); } while (0)
  #define DIGIT(d) do { i32 c = (d) + 35; if (c >= 63) c++; if (c >= 92) c++; PUT(c); } while (0)
  for (i32 i = from; i < ALL;) {
    i32 q = (i32)(v[i] * 1000 + (v[i] < 0 ? -.5f : .5f)); u32 n = q > 0 ? 2 * q : -2 * q - 1; if (q) i++; else { for (n = 0; i < ALL && (i32)(v[i] * 1000 + (v[i] < 0 ? -.5f : .5f)) == 0; i++) n++; PUT(' '); }
    for (; n >= 45; n /= 45) DIGIT(45 + n % 45); DIGIT(n);
  } fputs("\";\n", f); fclose(f);
}

#ifndef NO_MAIN
static const char USE[] = "spora_train quick <seconds> <out> [in]              learns from games of the policy alone\n"
  "spora_train search <seconds> <out> <in> [positions]  learns from games played with the search, and stores their positions\n"
  "spora_train fit <seconds> <out> <in> <positions>...  learns the value again from stored positions\n"
  "spora_train text <file.h> <in> <in13>                writes the weights for spora.c: all of the first, and the value of the second for large boards\n"
  "Settings from outside: SIZE and PIECES of the board, RATE, VALUE_RATE, TRIES, and SHARE, how much the value believes the search and not the result\n";
static f32 setting(const char *name, f32 usual) { const char *s = getenv(name); return s ? atof(s) : usual; }
int main(int c, char **v) {
  setvbuf(stdout, 0, _IOLBF, 0); set_board((i32)setting("SIZE", 9), (i32)setting("PIECES", 48)); set_patterns(); packed = (sites + 1) / 2 + tail_size() + 3 & ~3; stored_size = packed + 8; w = shared(sizeof(Weights)); mean = calloc(4, ALL); tally = shared(sizeof(Tally) * 64);
  if (c == 5 && !strcmp(v[1], "text")) { if (!load_weights(v[3], w)) return 1; write_text(v[2], "WEIGHT_TEXT", 0); if (!load_weights(v[4], w)) return 1; write_text(v[2], "LARGE_TEXT", offsetof(Weights, site_ring) / 4); return 0; }
  i32 search = c > 4 && !strcmp(v[1], "search"), fit = c > 5 && !strcmp(v[1], "fit"), quick = c > 3 && !strcmp(v[1], "quick"); if (!search && !fit && !quick || c > 4 && !load_weights(v[4], w) || packed > BYTES) { fputs(USE, stderr); return 1; }
  f64 secs = atof(v[2]), start = now(); f32 pr = setting("RATE", quick ? .05f : .02f), vr = setting("VALUE_RATE", fit ? .0006f * sites : .1f) / sites; TRIES = setting("TRIES", 400); SHARE = setting("SHARE", .5f); i64 test = 0;
  if (fit) { for (i32 i = 5; i < c; i++) read_positions(v[i]); test = stored_count - stored_count / 20; printf("%lld positions\n", stored_count); if (!test) return 1; show_error(test); start = now(); }
  for (i32 p = 0; p < 4; p++) if (!fork()) {
    seed_rng(p + 1 + (i32)start); Tally *t = &tally[p]; if (search) { make_room(); sample = malloc(sizeof(Sample) * KEEP); if (c > 5) { char name[200]; snprintf(name, 200, "%s.%d", v[5], p); dump = fopen(name, "wb"); } }
    for (;;) {
      f64 part = (now() - start) / (secs * 1000); if (part > 1) { if (dump) fclose(dump); _exit(0); } value_rate = vr * (1 - .9 * part); pick_rate = pr * (1 - .9 * part);
      if (search) searched_game(t); else if (quick) quick_game(t, 1); else for (i32 i = 0; i < 100; i++) { State S; f32 aim = load_position((u64)rnd() * test >> 32, &S); learn_value(&S, aim, t); w->nothing = 0; }
    }
  }
  f64 shown = 0; while (now() - start < secs * 1000) {
    usleep(200000); f64 part = (now() - start) / (secs * 1000); if (part > .5) { averaged++; f32 *a = (f32 *)w; for (i32 i = 0; i < ALL; i++) mean[i] += (a[i] - mean[i]) / averaged; }
    if (part > shown + .1) { shown += .1; Tally s = { 0 }; for (i32 p = 0; p < 4; p++) { s.games += tally[p].games; s.steps += tally[p].steps; s.black += tally[p].black; s.loss += tally[p].loss; s.seen += tally[p].seen; tally[p] = (Tally){ 0 }; } printf("%3.0f%%", part * 100); if (!fit) printf(" %.0f games, %.0f steps, Black wins %.0f%%,", s.games, s.steps / s.games, 100 * s.black / s.games); printf(" error %.4f\n", s.loss / s.seen); }
  }
  while (wait(0) > 0) { }
  if (fit) { show_error(test); memcpy(mean, w, sizeof(Weights)); } if (quick) for (u32 i = 0; i < offsetof(Weights, site_ring) / 4; i++) mean[i] *= .35f;       // the policy of quick games is far too sure of itself for the search
  save(v[3], mean); return 0;
}
#endif
