// The compiler plays the game against itself, and learns from the results. Part of tabulac.c.
//
// First come very many quick games, in which each pick is drawn by chance, with the chances that were learned so far. After a game,
// the picks of a player who did better than expected become more likely, and the others less (policy gradients, with the learned
// value of the position as what was expected). From the same games it learns who is ahead in a position (logistic regression).
#if defined __unix__ || defined __APPLE__
#include <sys/mman.h>
#include <sys/wait.h>
#include <unistd.h>
#define PROCESSES
#endif

// All processes work on the same weights at the same time, without waiting for each other. That does no harm: each change is small.
static void *shared_memory(size_t bytes) {
  #ifdef PROCESSES
  void *p = mmap(0, bytes, PROT_READ | PROT_WRITE, MAP_SHARED | MAP_ANON, -1, 0); if (p == MAP_FAILED) stop_now("there is not enough memory", 0); return p;
  #else
  void *p = calloc(1, bytes); if (!p) stop_now("there is not enough memory", 0); return p;
  #endif
}
typedef struct { f64 games, turns, finished, drawn, wins, loss, seen, all, chances, points, played; } Tally;
static Tally *tally;                             // one for each process
static f32 pick_rate = .05f, MEMORY = .97f; static i32 longest_game = 600;

// ---------------------------------------------------------------- how close is a player to winning?
// For games that end by chance hardly ever. The rule for the end is read as a matter of degree: a set that is nearly equal to
// another, most members of a set, few of something that should be gone.
static f32 degree(const Node *a, State *S, V me, Env *env);
typedef struct { Loop loop; f32 best, sum; i32 n; } Degrees;
static i32 step_degree(Loop *l, Env *env) {      // for (null? (for ... x)): x is there if its condition holds
  Degrees *d = (Degrees *)l; const Node *b = l->a->a[l->to]; f32 x = b->op == IF && b->a[2]->op == CONST && !b->a[2]->value ? degree(b->a[0], l->S, l->me, env) : eval(b, l->S, l->me, env) != NONE; d->sum += x; d->n++; if (x > d->best) d->best = x; return d->n > 3000;
}
static i32 *far; static i32 farthest;            // for each site, how many steps it is from the nearest of some sites
static void measure(const u8 *from) {
  static i32 *queue; if (!far) { far = malloc(4 * site_count + 4); queue = malloc(4 * site_count + 4); if (!far || !queue) stop_now("there is not enough memory", 0); u8 *one = calloc(1, site_count + 1); one[0] = 1; measure(one); for (i32 i = 0; i < site_count; i++) if (far[i] > farthest) farthest = far[i]; free(one); }
  i32 n = 0; for (i32 i = 0; i < site_count; i++) if (from[i]) { far[i] = 0; queue[n++] = i; } else far[i] = -1;
  for (i32 k = 0; k < n; k++) for (i32 j = 0; j < near_count; j++) { i32 s = near_sites[queue[k]][j]; if (s < site_count && far[s] < 0) { far[s] = far[queue[k]] + 1; queue[n++] = s; } }
}
static f32 nearly_equal(V v, V w) {              // two sets of sites: how many members do they share, and how far is it from the others in v to what w still lacks?
  static u8 *in; if (!in) in = malloc(3 * site_count + 3); if (!in) return 0; u8 *lacks = in + site_count, *extra = lacks + site_count; i32 same_ = 0, more = 0, open = 0;
  for (i32 i = 0; i < site_count; i++) { i32 a = is_in(site_value[i], v), b = is_in(site_value[i], w); same_ += a && b; more += extra[i] = a && !b; open += lacks[i] = b && !a; } i32 all = same_ + (more > open ? more : open); if (!all) return 1;
  f32 sum = same_; if (open && more) { measure(lacks); for (i32 i = 0; i < site_count; i++) if (extra[i] && far[i] >= 0) sum += .8f * (1 - (f32)far[i] / (farthest + 1)); } return sum / all * .98f;
}
static f32 degree(const Node *a, State *S, V me, Env *env) {
  switch (a->op) {
    case ONCE: return degree(a->a[0], S, me, env);
    case NOT: if (a->a[0]->op == NO_FOR) { Degrees d = { { a->a[0], S, me, step_degree, a->a[0]->n - 1 } }; loop(&d.loop, 0, env); return d.best; } return 1 - degree(a->a[0], S, me, env);
    case NO_FOR: { Degrees d = { { a, S, me, step_degree, a->n - 1 } }; loop(&d.loop, 0, env); return d.n ? 1 - d.sum / d.n : 1; }
    case IF: {
      const Node *x = a->a[1], *y = a->a[2]; f32 c = degree(a->a[0], S, me, env);
      if (x->op == CONST && x->value == v_true) { f32 d = degree(y, S, me, env); return c > d ? c : d; }      // or
      if (y->op == CONST && y->value == v_false) return truthy(eval(a->a[0], S, me, env)) ? (1 + degree(x, S, me, env)) / 2 : c / 2;      // and
      return degree(truthy(eval(a->a[0], S, me, env)) ? x : y, S, me, env);
    }
    case LET: { Env e[a->n]; for (i32 i = 0; i < a->n - 1; i++) { e[i].v = eval(a->a[i], S, me, env); e[i].up = env; env = &e[i]; } return degree(a->a[a->n - 1], S, me, env); }
    case AS: return degree(a->a[1], S, eval(a->a[0], S, me, env), env);
    case CALL: if (is_truth(a)) { Env e[a->n + 1], *in = 0; for (i32 i = 0; i < a->n; i++) { e[i].v = eval(a->a[i], S, me, env); e[i].up = in; in = &e[i]; } return degree(a->code->body, S, me, in); } break;
    case IS_NULL: { V v = eval(a->a[0], S, me, env); return 1.f / (1 + count(v)); }
    case EQUAL: {
      V v = eval(a->a[0], S, me, env), w = eval(a->a[1], S, me, env); if (is_number(v) && is_number(w)) { f64 d = num(v) - num(w); return (f32)(1 / (1 + (d < 0 ? -d : d))); }
      i32 t = TYPE(v), u = TYPE(w); if (t == BITS && u == BITS) return same(v, w) ? 1 : nearly_equal(v, w); if ((t == BITS || t == SET) && (u == BITS || u == SET)) { f32 both = count(common(v, w, 1)), all = count(v) + count(w) - both; return all ? both / all : 1; } return same(v, w);
    }
    case LESS: case MORE: case AT_MOST: case AT_LEAST: {
      V v = eval(a->a[0], S, me, env), w = eval(a->a[1], S, me, env); if (compare(a->op, v, w)) return 1; if (!is_number(v) || !is_number(w)) return 0;
      f64 x = num(v), y = num(w), d = x < y ? y - x : x - y, top = x < 0 ? -x : x; if (y > top) top = y; if (-y > top) top = -y; return (f32)(1 - (d + .5) / (top + 1)) * .95f;
    }
  }
  return truthy(eval(a, S, me, env));
}
static f32 closest(const Node *a, State *S, V me, Env *env, V winner) {      // how far the end rule is from giving this winner
  switch (a->op) {
    case IF: { f32 rest = closest(a->a[2], S, me, env, winner), here = closest(a->a[1], S, me, env, winner); if (here > 0) here *= degree(a->a[0], S, me, env); return here > rest ? here : rest; }
    case LET: { Env e[a->n]; for (i32 i = 0; i < a->n - 1; i++) { e[i].v = eval(a->a[i], S, me, env); e[i].up = env; env = &e[i]; } return closest(a->a[a->n - 1], S, me, env, winner); }
    case CALL: { Env e[a->n + 1], *in = 0; for (i32 i = 0; i < a->n; i++) { e[i].v = eval(a->a[i], S, me, env); e[i].up = in; in = &e[i]; } return closest(a->code->body, S, me, in, winner); }
  }
  return eval(a, S, me, env) == winner;
}
static f32 progress(State *S, i32 who) {         // of a player, from 0 to 1; S: a position to move in
  f32 best = 0; for (i32 i = 0; i < player_count; i++) { f32 x = closest(end_node, with_turn(S, player[(i + 1) % player_count]), player[i], 0, player[who]); if (x > best) best = x; } if (trouble) { trouble = 0; return 0; } return best;
}

// ---------------------------------------------------------------- one quick game, and what it teaches
static State *seen_position[4000]; static f32 expectation[4000]; static f32 weight_scale;
static f32 *site_seen;                            // for each weight: how much it has been pulled already. The more, the smaller its next steps are
static inline f32 one_over_root(f32 x) { union { f32 f; u32 i; } u = { x }; u.i = 0x5f3759df - (u.i >> 1); return u.f * (1.5f - .5f * x * u.f * u.f); }      // good to 2 in 1000
static inline void pull(u32 x, f32 g, f32 rate) { u32 i = SITE_PART(x); site_seen[i] += g * g; site_weight[i] += rate * g * one_over_root(site_seen[i]); }
static void start_pulling(f32 seen) { if (!site_seen) site_seen = shared_memory(4 * SITE_WEIGHTS); for (i32 i = 0; i < SITE_WEIGHTS; i++) site_seen[i] = seen; }
static void pull_all(i32 turn, f32 g, f32 rate) { // the weights of the position last looked at
  pull(turn + 1, g, rate); for (i32 i = 0; i < site_count; i++) { pull(look_full[i] * 0x1b873593 + i, g, rate); pull(around(i) + turn * 0x3c6ef372, g, rate); pull(look[i] * 0x7fb5d329 + 7, g, rate); }
  for (i32 i = 0; i < counters; i++) pull(look_counters[i][0] * 1009 + look_counters[i][1] + 0x10000000, g, rate);
  if (has_groups) { u32 part[GROUP_PARTS]; i32 n = parts_of_groups(turn, part); for (i32 i = 0; i < n; i++) pull(part[i], g, rate); }
}
static void teach_value(const State *S, f32 target, Tally *t) { i32 turn = player_index(S->turn); look_at(S); f32 g = target - squash(ahead(turn)); t->loss += g * g; t->seen++; pull_all(turn, g, weight_scale); }
static i32 segment;                              // if games hardly ever end: learn after so many turns already, from the progress until then
static i32 judge_draws;                          // if most games are drawn: a draw is better for the player who came closer to winning
static void set_progress(State *S, f32 trust);
static void learn_from(i32 from, i32 to, Tally *t) {     // the turns from ... to - 1 led to reward
  static f32 gain[4001]; f32 later = reward[0]; gain[to] = 0; if (player_count == 2) for (i32 i = to - 1; i >= from; i--) { gain[i] = later - expectation[i] + MEMORY * gain[i + 1]; later = expectation[i]; }      // what player 0 gained from here on, the next turns above all
  for (i32 i = 0; i < decision_count; i++) {
    Decision *d = &decisions[i]; if (d->chosen < 0) continue; f32 g = player_count == 2 ? d->who ? -gain[d->turn] : gain[d->turn] : reward[d->who] - expectation[d->turn], *w = pick_weight[d->who]; g *= pick_rate;
    for (i32 k = 0; k < d->n; k++) { Option *o = &options[d->first + k]; f32 x = g * ((k == d->chosen) - o->chance); if (x < 1e-6f && x > -1e-6f) continue; for (i32 j = 0; j < o->parts; j++) w[o->part[j]] += x; }
  }
  if (player_count == 2) for (i32 k = 0; k < 1 + (to - from) / 12 && k < 8; k++) {
    State *S = seen_position[from + below(to - from)]; f32 result = reward[0]; if (segment) { set_progress(S, 0); result = (result + reward[0]) / 2; reward[0] = result * 2 - reward[0]; } teach_value(S, result, t);      // in long games, also how far it has come by then
  }
  decision_count = option_count = 0;
}
static void set_progress(State *S, f32 trust) {             // the game has not ended: who has come further, and who seems to be ahead?
  static f32 usual = .5f; set_reward(v_draw); if (player_count != 2) return; f32 a = progress(S, 0), b = progress(S, 1), d = ln(a + .01f) - ln(b + .01f); if (d) usual += .02f * ((d < 0 ? -d : d) - usual); if (usual < .01f) usual = .01f;
  look_at(S); reward[0] = squash(1.2f * d / usual + trust * ahead(player_index(S->turn))); reward[1] = 1 - reward[0];      // a usual difference means a chance of about 3 in 4
}
static i32 quick_game(Tally *t, i32 learn) {
  Mark m = mark(); State *S = deal(0); i32 n = 0, ended = 0, before_ = chances; decision_count = option_count = 0; recording = learn; last_site = -1; i32 from = 0, blind = learn && rnd() % 2 ? below(12) : 0;      // half of the games begin with a few moves by pure chance, for variety
  for (; n < longest_game && !trouble && heap_at < HEAP / 4 * 3; n++) {
    if (segment && learn && n > blind && n - from == segment) { set_progress(S, .5f); recording = 0; learn_from(from, n, t); recording = 1; from = n; }
    if (n == blind) { from = n; recording = learn; POLICY = learn && rnd() % 4 == 0 ? .6f : 1; } else if (n < blind) { recording = 0; POLICY = 0; }
    V me = S->turn; turn_number = n; look_at(S); seen_position[n] = S; expectation[n] = player_count == 2 ? squash(ahead(player_index(me))) : 1.f / player_count;
    State *T = random_move(S, me); if (!T || trouble) break; last_site = pick_count ? site_of(picks[pick_count - 1]) : -1; V r = result_of(T, me); if (r) { set_reward(r); ended = 1; n++; if (reward[0] == .5f) { t->drawn++; if (judge_draws) set_progress(commit(T, me), 0); } break; } S = commit(T, me);
    State *same_ = tidy(S, m); if (same_ != S) { S = same_; i32 k = n; for (Hist *h = S->hist->up; h && k >= 0; h = h->up) seen_position[k--] = h->at; }
  }
  recording = 0; POLICY = 1; t->games++; t->all++; t->turns += n; t->finished += ended; if (trouble) { trouble = 0; back_to(m); return 0; }
  if (!ended) { if (n >= longest_game) set_progress(S, .5f); else set_reward(v_draw); }
  t->wins += reward[0]; t->chances += chances - before_; if (learn && n > from) learn_from(from, n, t);
  back_to(m); return ended;
}

// ---------------------------------------------------------------- matches with the whole search
enum { SETTINGS = 7 }; typedef struct { f32 v[SETTINGS]; const char *name; i32 of, trial; } Style;      // of: which learned value it uses: 0: that of the quick games, 1: that of the games with some thought, 2: none, only the pieces
static const Style UNTRAINED = { { 0, 0, 0, 0, 1000 }, "untrained" };
static f32 *values[2], steep_of[2] = { 1, 1 }, learned_pieces;
// Two learners that compete for a while: one sees groups and distances (general_groups.h), the other does not.
typedef struct { f32 *pick[2], *site, *seen; i32 groups; } Learner; static Learner learner[2];
static void take_over(const Learner *l) { pick_weight[0] = l->pick[0]; pick_weight[1] = l->pick[1]; site_weight = l->site; site_seen = l->seen; has_groups = l->groups; }
static void use(const Style *s) { if (s->trial) take_over(&learner[s->trial - 1]); for (i32 i = 0; i < SETTINGS; i++) *learned_setting[i] = s->v[i]; if (values[1]) { site_weight = values[s->of % 2]; STEEP = s->of == 2 ? 0 : steep_of[s->of]; PIECES = s->of == 2 ? .2f : learned_pieces; } }
typedef struct { f32 learned, pieces, result; } Sample; enum { SAMPLES = 100000 };
enum { LONGEST_MATCH = 240 }; static Sample *samples; static i32 sample_count;                             // of this process, if wanted: positions of these games
static f32 match_game(const Style *a, const Style *b, f64 ms, i32 k) {       // the share of a; in odd games b begins
  static f32 (*own[2])[2]; for (i32 i = 0; i < 2; i++) { if (!own[i]) own[i] = malloc(8 * HABITS); memset(own[i], 0, 8 * HABITS); } f32 (*kept_habit)[2] = habit; Mark m = mark(); seed_rng(k / 2 * 7919u + 17); State *S = deal(0); i32 last = -1; set_reward(v_draw); static char text[4000]; i32 first_sample = sample_count, n = 0;
  for (; n < LONGEST_MATCH && !trouble; n++) {
    V me = S->turn, r; State *T; i32 mine = (player_index(me) + k) % 2 == 0;
    if (samples && n > 3 && sample_count < SAMPLES - 1) { look_at(S); weigh(S); samples[sample_count++] = (Sample){ ahead(player_index(me)), pieces[0] - pieces[1], 0 }; }
    if (n < 2) { use(&UNTRAINED); T = random_move(S, me); if (!T) break; last = pick_count ? site_of(picks[pick_count - 1]) : -1; if (n == 1) seed_rng(k * 104729u + 5); }
    else {
      use(mine ? a : b); habit = own[mine]; Mark before = mark(); position = S; last_of_request = last; Child *c = think(now(), ms); if (!c || trouble) break; Text w = { text, text + sizeof text - 1 }; Move move = { 0, c->pick, c->picks, c->nth }; write_move(&w, &move); *w.at = 0; back_to(before);
      out_of_time = 1e300; T = named_move(S, me, text); if (!T) { fail("a move was lost"); break; } last = named_last;
    }
    r = result_of(T, me); if (r) { set_reward(r); break; } S = tidy(commit(T, me), m); if (heap_at > HEAP / 4 * 2) { n = LONGEST_MATCH; break; }
  }
  if (n >= LONGEST_MATCH && !trouble) set_progress(S, 0);      // not decided: who came closer to winning?
  habit = kept_habit; out_of_time = 1e300; if (trouble) { trouble = 0; set_reward(v_draw); } f32 x = reward[k % 2]; for (i32 i = first_sample; i < sample_count; i++) samples[i].result = reward[0]; back_to(m); return x;
}

// ---------------------------------------------------------------- all of it
static i32 chance_moves;                         // chance has a part in the moves of this game: then alpha-beta, which looks at each move once, is of no use
static i32 processes = 1;                        // as many as there are processors
typedef struct { f32 games, points; } Score;
static f64 deadline;
// runs work in every process, with its number
static void everywhere(void (*work)(i32)) {
  fflush(stdout);
  #ifdef PROCESSES
  if (processes > 1) { for (i32 i = 0; i < processes; i++) { pid_t p = fork(); if (p < 0) stop_now("cannot start a process", 0); if (!p) { work(i); _exit(0); } } return; }
  #endif
  work(0);
}
static void wait_for_all(void) {
  #ifdef PROCESSES
  if (processes > 1) { int how, bad = 0; while (wait(&how) > 0) bad |= how; if (bad) stop_now("a process broke off while training", 0); }
  #endif
}
static f64 began, learning_time, usual_length; static f32 value_rate = .017f; static f32 *all_weights[17], *mean[17]; static i32 weight_count[17], tables, averaged;
static void average(void) { averaged++; for (i32 i = 0; i < tables; i++) for (i32 k = 0; k < weight_count[i]; k++) mean[i][k] += (all_weights[i][k] - mean[i][k]) / averaged; }
static f32 part_from, part_to = 1;                // which part of the quick games this is: the steps become smaller and smaller
static void learn(i32 me) {
  seed_rng(me * 77 + 5); f32 r = pick_rate, w = weight_scale; f64 next = began + learning_time / 2; Tally *t = &tally[me];
  while (now() < deadline) {
    f64 part = part_from + (part_to - part_from) * (now() - began) / learning_time; pick_rate = r * (f32)(1 - .9 * part); weight_scale = w * (f32)(1 - .9 * part); quick_game(t, 1);
    if (processes == 1 && now() > next) { average(); next += learning_time / 100; }
    if ((i32)t->games % 20 == 0) { segment = t->finished < t->games / 2 ? 80 : 0; judge_draws = t->drawn > t->finished / 2; if (t->games > 1000) { t->games *= .5; t->finished *= .5; t->drawn *= .5; } }
  }
}
// The quick games are weak ones. In games with some thought, how much does it mean to be ahead, and to have more pieces?
static Sample *all_samples; static i32 *samples_of; static f64 think_time;
static void play_samples(i32 me) {
  samples = all_samples + me * SAMPLES; sample_count = 0; for (i32 k = me; now() < deadline; k += processes) match_game(&UNTRAINED, &UNTRAINED, think_time, 2 * k + 1000001); samples_of[me] = sample_count; samples = 0;
}
static void fit(void) {                          // logistic regression again, with two weights. The positions of one game say little more than one, so the first guess counts as much as 20 games
  f64 w[2] = { .5, .1 }; for (i32 round = 0; round < 60; round++) {
    f64 xx = 1e-6, yy = 1e-6, g[2] = { 0 }, h[3] = { 0 }; i32 n = 0; for (i32 q = 0; q < processes; q++) for (i32 i = 0; i < samples_of[q]; i++) { Sample *s = &all_samples[q * SAMPLES + i]; f64 x = s->learned, y = s->pieces, p = squash(w[0] * x + w[1] * y), d = s->result - p, v = p * (1 - p) + .001; g[0] += d * x; g[1] += d * y; h[0] += v * x * x; h[1] += v * x * y; h[2] += v * y * y; xx += x * x; yy += y * y; n++; }
    f64 k = 20 * usual_length / (n + 1), kx = k * xx / 5, ky = k * yy / 5; g[0] -= kx * (w[0] - .5); g[1] -= ky * w[1]; h[0] += kx; h[2] += ky; f64 det = h[0] * h[2] - h[1] * h[1]; if (det < 1e-12) break;
    w[0] += .5 * (h[2] * g[0] - h[1] * g[1]) / det; w[1] += .5 * (h[0] * g[1] - h[1] * g[0]) / det; for (i32 i = 0; i < 2; i++) w[i] = w[i] < 0 ? 0 : w[i] > 8 ? 8 : w[i];
  }
  STEEP = w[0]; PIECES = w[1];
}
// The candidates: ways to use what was learned. Which is best differs from game to game, so they play a tournament.
//   POLICY HABIT PUCT GUESS CUT MIX DEEP
static const Style STYLES[] = {
  { { 0, 0, 0, 0, 1000 }, "untrained" }, { { 0, 0, 0, 4, 1000 }, "plain games, learned value for new moves" }, { { 0, 0, .5f, 8, 1000, .3f }, "plain games, learned moves first" }, { { 1, 2, 1, 3, 1000 }, "learned games" },
  { { .5f, 3, .5f, 3, 1000 }, "half learned games" }, { { 1, 1, 1, 5, 8, .3f }, "short learned games", 1 }, { { 0, 0, .5f, 5, 0 }, "no games, only the value", 1 }, { { 0, 0, .3f, 5, 4 }, "very short plain games", 1 },
  { { 0, 0, 0, 0, 1000, 0, 1 }, "alpha-beta", 1 }, { { 0, 0, 0, 0, 1000, 0, 1 }, "alpha-beta, value of the quick games" }, { { 0, 0, 0, 0, 1000, 0, 1 }, "alpha-beta, only the pieces count", 2 } };
enum { CANDIDATES = sizeof STYLES / sizeof *STYLES };
static Score (*score)[CANDIDATES][CANDIDATES]; static i32 alive[CANDIDATES], alives, stage;      // score: for each process, the games of one candidate against another
static i32 *next_pair;                            // shared: the pairs of games are handed out one by one
static i32 take_pair(void) {
  #ifdef PROCESSES
  return __sync_fetch_and_add(next_pair, 1);
  #else
  return (*next_pair)++;
  #endif
}
static void compete(i32 me) {                    // pairs of games between those that are left: everyone meets the next one in the list, then the one after that, and so on
  Score (*mine)[CANDIDATES] = score[me]; i32 done_ = 0; while (now() < deadline || !done_) {
    i32 k = take_pair(), i = k % alives, a = alive[i], b = alive[(i + 1 + k / alives % (alives - 1)) % alives]; done_ = 1;
    for (i32 j = 0; j < 2; j++) { f32 x = match_game(&STYLES[a], &STYLES[b], think_time, 2 * (stage * 100000 + k) + j); mine[a][b].games++; mine[a][b].points += x; mine[b][a].games++; mine[b][a].points += 1 - x; }
  }
}
static void rate(f64 *rating, f64 *games_, f64 *points) {      // how strong is each, by all games so far? The chance to win is squash(the difference). At first all are taken to be about equal
  static Score all[CANDIDATES][CANDIDATES]; memset(all, 0, sizeof all); for (i32 q = 0; q < processes; q++) for (i32 i = 0; i < CANDIDATES; i++) for (i32 j = 0; j < CANDIDATES; j++) { all[i][j].games += score[q][i][j].games; all[i][j].points += score[q][i][j].points; }
  for (i32 i = 0; i < CANDIDATES; i++) { rating[i] = games_[i] = points[i] = 0; for (i32 j = 0; j < CANDIDATES; j++) { games_[i] += all[i][j].games; points[i] += all[i][j].points; } }
  for (i32 round = 0; round < 500; round++) for (i32 i = 0; i < CANDIDATES; i++) { f64 g = -.3 * rating[i], h = .3; for (i32 j = 0; j < CANDIDATES; j++) if (all[i][j].games) { f64 p = squash(rating[i] - rating[j]); g += all[i][j].points - all[i][j].games * p; h += all[i][j].games * p * (1 - p); } g /= h; rating[i] += g > 1 ? 1 : g < -1 ? -1 : g; }
}
static f64 played_games;
static void teach_all(void (*work)(i32)) {       // for learning_time
  began = now(); deadline = began + learning_time; everywhere(work);
  #ifdef PROCESSES
  if (processes > 1) for (f64 next = began + learning_time / 2; now() < deadline;) { usleep(100000); if (now() > next) { average(); next += learning_time / 100; } }      // the weights that count are the average over the second half
  #endif
  wait_for_all(); if (!averaged) average(); for (i32 i = 0; i < tables; i++) memcpy(all_weights[i], mean[i], 4 * weight_count[i]);
}
// The second part: games in which both players think a little, with the search of general_deep.h. Every position that was searched teaches the value
// of the search to the learned value, and the positions of the game also teach its result.
static f32 deep_rate = .01f, deep_result_share = .5f; static i32 deep_positions = 300;
static f32 deep_now, tree_share = .03f; static i32 deep_lessons = 20;
static void teach_deep(const State *S, f32 target, f32 rate) {      // as teach_value, but with the pieces beside it
  i32 turn = player_index(S->turn); look_at(S); f32 x = ahead(turn); if (PIECES > 0) { weigh((State *)S); x += PIECES * (pieces[0] - pieces[1]); } pull_all(turn, target - squash(x), rate);
}
static void tree_lesson(const State *S, i32 value, i32 kind) {
  if (kind) { i32 v = deep_judge((State *)S); if (kind > 0 ? value <= v : value >= v) return; } f32 p = squash((value > 50000 ? 50000 : value < -50000 ? -50000 : value) * .001f); teach_deep(S, player_index(S->turn) ? 1 - p : p, deep_now * tree_share);
}
static void learn_deep(i32 me) {
  static State *at[LONGEST_MATCH]; static f32 worth[LONGEST_MATCH]; Tally *t = &tally[me]; seed_rng(me * 991 + 3); Style style = { { 0, 0, 0, 0, 1000, 0, 1 } }; f32 r = deep_rate; deep_most = deep_positions; f64 next = began + learning_time / 2;
  while (now() < deadline) {
    f32 part = (now() - began) / learning_time; deep_now = r * (1 - .9f * part); Mark m = mark(); State *S = deal(0); i32 n = 0, last = -1, blind = below(8), ended = 0; set_reward(v_draw); static char text[4000];
    if (processes == 1 && now() > next) { average(); next += learning_time / 100; }
    for (; n < LONGEST_MATCH && !trouble && heap_at < HEAP / 4 * 3; n++) {
      V me_ = S->turn; State *T; at[n] = S; worth[n] = -1; out_of_time = 1e300;
      if (n < blind || rnd() % 16 == 0) { POLICY = n < blind && rnd() % 2 ? 0 : 1; look_at(S); last_site = last; T = random_move(S, me_); if (!T) break; last = pick_count ? site_of(picks[pick_count - 1]) : -1; }
      else {
        use(&style); Mark before = mark(); position = S; last_of_request = last; deep_lesson = tree_share > 0 ? tree_lesson : 0; Child *c = think(now(), 1e6); deep_lesson = 0; if (!c || trouble) break; if (root->count > 1) { f32 p = squash((deep_value > 50000 ? 50000 : deep_value < -50000 ? -50000 : deep_value) * .001f); worth[n] = player_index(me_) ? 1 - p : p; }
        Text w = { text, text + sizeof text - 1 }; Move move = { 0, c->pick, c->picks, c->nth }; write_move(&w, &move); *w.at = 0; back_to(before); out_of_time = 1e300; T = named_move(S, me_, text); if (!T) { fail("a move was lost"); break; } last = named_last;
      }
      V r_ = result_of(T, me_); if (r_) { set_reward(r_); n++; ended = 1; break; } S = commit(T, me_);
    }
    t->all++; t->turns += n; t->finished += ended; if (trouble) { trouble = 0; back_to(m); continue; } if (!ended) set_progress(S, .5f);
    f32 z = reward[0]; for (i32 i = 0; i < n; i++) if (worth[i] >= 0) teach_deep(at[i], below(n) < deep_lessons ? worth[i] + deep_result_share * (z - worth[i]) : worth[i], deep_now); back_to(m);      // the result of a long game says little about each of its positions
  }
  deep_most = 0;
}
static Style trial_of(i32 k, i32 deep_) { return deep_ ? (Style){ { 0, 0, 0, 0, 1000, 0, 1 }, "", 0, k + 1 } : (Style){ { 1, 2, 1, 3, 1000 }, "", 0, k + 1 }; }
static void compete_eyes(i32 me) { i32 done_ = 0; while (now() < deadline || !done_) { done_ = 1; i32 k = take_pair(); Style a = trial_of(0, k & 1), b = trial_of(1, k & 1); for (i32 j = 0; j < 2; j++) { f32 x = match_game(&a, &b, think_time, 2 * (k + 700000) + j); tally[me].points += x; tally[me].played++; } } }
static void choose_eyes(void) {           // does it help to see groups? Two learners begin, one with it and one without, and play each other. The better one goes on
  f64 all = learning_time; part_from = 0; part_to = .25f; naming = 1; { Mark m = mark(); State *S = deal(0); for (i32 i = 0; i < 200; i++) { look_at(S); State *T = random_move(S, S->turn); if (!T || trouble || result_of(T, S->turn)) break; S = commit(T, S->turn); } trouble = 0; back_to(m); } naming = 0;
  for (i32 k = 0; k < 2; k++) {
    if (k) { for (i32 i = 0; i < 2; i++) pick_weight[i] = shared_memory(4 * PICK_WEIGHTS); site_weight = shared_memory(4 * SITE_WEIGHTS); site_seen = 0; start_pulling(1); has_groups = 0; } learner[k] = (Learner){ { pick_weight[0], pick_weight[1] }, site_weight, site_seen, has_groups };
    for (i32 i = 0; i < 2; i++) all_weights[i] = pick_weight[i]; all_weights[2] = site_weight; averaged = 0; for (i32 i = 0; i < tables; i++) memset(mean[i], 0, 4 * weight_count[i]); learning_time = all * .14; f32 r = pick_rate, w = weight_scale; teach_all(learn); pick_rate = r; weight_scale = w;
    for (i32 i = 0; i < processes; i++) tally[i].finished = tally[i].drawn = tally[i].games = 0;
  }
  STEEP = .5f; PIECES = 0; think_time = 40; next_pair = shared_memory(4); deadline = now() + all * .16; everywhere(compete_eyes); wait_for_all(); f64 n = 0, x = 0; for (i32 i = 0; i < processes; i++) { n += tally[i].played; x += tally[i].points; tally[i].played = tally[i].points = 0; }
  i32 best = x < n * .45; take_over(&learner[best]); want_groups = has_groups; for (i32 i = 0; i < 2; i++) all_weights[i] = pick_weight[i]; all_weights[2] = site_weight; averaged = 0; for (i32 i = 0; i < tables; i++) memset(mean[i], 0, 4 * weight_count[i]);
  printf("  seeing which stones are connected%s wins %.0f%% of %.0f games: %s\n", sides ? ", and the distance between sides," : "", 100 * x / n, n, best ? "the player does without" : "the player gets it"); part_to = 1; learning_time = all;
}
static void learn_quickly(f64 minutes) {         // the first part: quick games
  learning_time = minutes * 60000; tables = averaged = 0; notes = 0; find_neighbors(); ready = mark(); out_of_time = 1e300; POLICY = 1;
  for (i32 i = 0; i < player_count; i++) { pick_weight[i] = all_weights[tables] = shared_memory(4 * PICK_WEIGHTS); weight_count[tables++] = PICK_WEIGHTS; } site_weight = all_weights[tables] = shared_memory(4 * SITE_WEIGHTS); weight_count[tables++] = SITE_WEIGHTS;
  weight_scale = value_rate; site_seen = 0; start_pulling(1); tally = shared_memory(sizeof(Tally) * processes); for (i32 i = 0; i < tables; i++) mean[i] = calloc(4, weight_count[i]);
  if (has_groups && player_count == 2) { choose_eyes(); part_from = .25f; learning_time *= .56; }
  teach_all(learn); part_from = 0;
  f64 recent = 0, turns = 0, done = 0; played_games = 0; for (i32 i = 0; i < processes; i++) { recent += tally[i].games; done += tally[i].finished; turns += tally[i].turns; played_games += tally[i].all; chance_moves |= tally[i].chances > 0; } usual_length = turns / played_games;
  printf("  %.0f quick games, %.0f moves each; %.0f%% of the last ones came to an end\n", played_games, usual_length, 100 * done / recent);
}
static void weigh_up(f64 minutes) {              // the second part: better games, to see what the learned value means in them
  all_samples = shared_memory(sizeof(Sample) * SAMPLES * processes); samples_of = shared_memory(4 * processes); think_time = 15; deadline = now() + minutes * 60000; everywhere(play_samples); wait_for_all(); fit();
  i32 n = 0; for (i32 i = 0; i < processes; i++) n += samples_of[i]; printf("  %d positions of better games: learned value * %.2f + pieces * %.2f\n", n, STEEP, PIECES);
}
static void think_deeply(f64 minutes) {          // the third part: games with some thought, which make the learned value better
  learning_time = minutes * 60000; averaged = 0; values[0] = site_weight; steep_of[0] = STEEP; learned_pieces = PIECES; f32 *w = shared_memory(4 * SITE_WEIGHTS); for (i32 i = 0; i < SITE_WEIGHTS; i++) w[i] = site_weight[i] * STEEP; site_weight = all_weights[0] = w; weight_count[0] = SITE_WEIGHTS; tables = 1;
  free(mean[0]); mean[0] = calloc(4, SITE_WEIGHTS); STEEP = 1; start_pulling(30); memset(tally, 0, sizeof(Tally) * processes); teach_all(learn_deep);
  values[1] = w; f64 n = 0, turns = 0; for (i32 i = 0; i < processes; i++) { n += tally[i].all; turns += tally[i].turns; } played_games += n; printf("  %.0f games with some thought, %.0f moves each\n", n, turns / (n + 1e-9));
}
static const Style *best_style(f64 minutes) {    // the last part: the tournament
  score = shared_memory(sizeof *score * processes); next_pair = shared_memory(4); alives = 0; for (i32 i = 0; i < CANDIDATES; i++) if (!STYLES[i].v[6] || !chance_moves) alive[alives++] = i;
  f64 all = minutes * 60000, rating[CANDIDATES], games_[CANDIDATES], points[CANDIDATES]; think_time = all * processes / (150 * usual_length); think_time = think_time < 40 ? 40 : think_time > 200 ? 200 : think_time;
  static const f32 PART[] = { .3f, .22f, .18f, .15f, .15f }; static const i32 LEFT[] = { 8, 5, 3, 2, 1 }; f64 start = now(), until = 0; i32 all_ = alives, out_ = alives, order_[CANDIDATES];
  for (stage = 0; stage < 5; stage++) {          // the weakest leave after each round
    *next_pair = 0; until += all * PART[stage]; deadline = start + until; everywhere(compete); wait_for_all(); rate(rating, games_, points);
    for (i32 i = 1; i < alives; i++) for (i32 j = i; j && rating[alive[j]] > rating[alive[j - 1]]; j--) { i32 x = alive[j]; alive[j] = alive[j - 1]; alive[j - 1] = x; }
    while (alives > LEFT[stage]) order_[--out_] = alive[--alives];
  }
  order_[0] = alive[0]; printf("  the tournament, %.0f ms a move, best first; the chance to win against the untrained player is an estimate from all games:\n", think_time);
  for (i32 i = 0; i < all_; i++) { i32 c = order_[i]; printf("    %3.0f%%   won %4.1f of %3.0f games: %s\n", 100 * squash(rating[c] - rating[0]), points[c], games_[c], STYLES[c].name); }
  return &STYLES[alive[0]];
}
static const Style *train(f64 minutes) { learn_quickly(minutes * .28); weigh_up(minutes * .05); think_deeply(minutes * .28); return best_style(minutes * .39); }

// ---------------------------------------------------------------- what the player gets
static f32 rounded(const f32 *w, i32 n, f32 top, i16 *to) { f32 scale = top / 32000; for (i32 i = 0; i < n; i++) { f32 x = w[i] / scale; to[i] = (i16)(x < 0 ? x - .5f : x + .5f); } return scale; }
static f32 largest(const f32 *w, i32 n) { f32 top = 1e-6f; for (i32 i = 0; i < n; i++) { f32 x = w[i] < 0 ? -w[i] : w[i]; if (x > top) top = x; } return top; }
static u8 *learned_data(const Style *s, u32 *bytes) {     // a Learned, for read_learned() in general_learned.h; only the weights that this style uses
  use(s); i32 picks_ = s->v[0] > 0 || s->v[2] > 0 || s->v[6] > 0, sites_ = s->v[3] > 0 || s->v[4] < 1000 || s->v[5] > 0 || s->v[6] > 0 && s->of < 2; if (!picks_ && !sites_) { *bytes = 0; return 0; }
  *bytes = sizeof(Learned) + 2 * (picks_ * player_count * PICK_WEIGHTS + sites_ * SITE_WEIGHTS); Learned *l = calloc(1, *bytes); if (!l) stop_now("there is not enough memory", 0); i16 *at = (i16 *)(l + 1);
  for (i32 i = 0; i < SETTINGS; i++) l->setting[i] = s->v[i]; l->setting[SETTINGS] = STEEP; l->setting[SETTINGS + 1] = PIECES; l->games = (f32)played_games; l->groups = has_groups; for (i32 i = 0; i < 2; i++) l->color_name[i] = color_name[i];
  if (picks_) { f32 top = 0; for (i32 i = 0; i < player_count; i++) { f32 x = largest(pick_weight[i], PICK_WEIGHTS); if (x > top) top = x; } for (i32 i = 0; i < player_count; i++, at += PICK_WEIGHTS) l->pick_scale = rounded(pick_weight[i], PICK_WEIGHTS, top, at); }
  if (sites_) l->site_scale = rounded(site_weight, SITE_WEIGHTS, largest(site_weight, SITE_WEIGHTS), at); return (u8 *)l;
}
