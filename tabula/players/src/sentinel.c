// A player for Sentinel: alpha-beta search, with a small neural network that judges positions. It learned from its own games (sentinel_train.c).
#include "player.h"
#include "sentinel_rules.h"
SETTING(REDUCE, 2)        // late moves are searched less deeply
SETTING(PASSING, 1)       // a position that is good even after passing needs no closer look
SETTING(EXTEND, 1)        // a player who must act now gets one more move

static f32 power_of_e(f32 x) { if (x < -40) x = -40; if (x > 40) x = 40; x *= 1.442695f; i32 e = (i32)(x + 100) - 100; x -= e; union { u32 i; f32 f; } u = { (u32)(e + 127) << 23 }; return u.f * (1 + x * (.6951f + x * (.2262f + x * .0787f))); }

// ---------------------------------------------------------------- the network
// Each player sees the board from the own side. What counts are the pieces on their squares and the four squares of each line from the centre together.
// The features change little from one position to the next, so their sums are kept and only corrected.
enum { H = 32, H2 = 16, PIECES = SQUARES * 10, RAYS = 8 * 625, FEATURES = PIECES + RAYS };
typedef struct { f32 of[FEATURES][H], bias[H], mix[H2][2 * H], bias2[H2], out[H2], guards[81], out_bias; } Net;
static Net *net;
static i8 summed[SQUARES]; static f32 sums[2][H]; static i32 sums_age; static u16 ray_code[2][8];       // the position whose sums are here, seen by White and by Black
static f32 joined[2 * H], mixed[H2];             // of the last judged position, for learning
static inline i32 piece_feature(i32 s, i32 v, i32 who) { if (who) { s = SQUARES - WIDTH - s / WIDTH * WIDTH + s % WIDTH; v = -v; } i32 h = v < 0 ? -v : v; return s * 10 + (v < 0) * 5 + (h > 5 ? 5 : h) - 1; }
static const u8 TURNED[8] = { 6, 5, 4, 3, 2, 1, 0, 7 };          // directions as Black sees them
static i32 code_of(const i8 *at, i32 d, i32 who) { i32 step = DX[d] + WIDTH * DY[d], c = 0; for (i32 k = 0, s = CENTRE + 4 * step; k < 4; k++, s -= step) { i32 v = who ? -at[s] : at[s]; c = c * 5 + (!v ? 0 : v == 1 ? 1 : v > 1 ? 2 : v == -1 ? 3 : 4); } return c; }
static inline void add_feature(f32 *restrict a, i32 f, f32 sign) { const f32 *restrict x = net->of[f]; for (i32 k = 0; k < H; k++) a[k] += sign * x[k]; }
static void correct_sums(const i8 *at) {
  if (!sums_age--) { sums_age = 5000; memset(summed, 0, SQUARES); for (i32 p = 0; p < 2; p++) { for (i32 k = 0; k < H; k++) sums[p][k] = net->bias[k]; for (i32 d = 0; d < 8; d++) { ray_code[p][d] = 0; add_feature(sums[p], PIECES + (p ? TURNED[d] : d) * 625, 1); } } }
  u32 rays = 0; for (i32 s = 0; s < SQUARES; s++) if (summed[s] != at[s]) {
    if (ray_of[s] >= 0) rays |= 1u << ray_of[s]; for (i32 p = 0; p < 2; p++) { i32 a = summed[s] ? piece_feature(s, summed[s], p) : -1, b = at[s] ? piece_feature(s, at[s], p) : -1; if (a == b) continue; if (a >= 0) add_feature(sums[p], a, -1); if (b >= 0) add_feature(sums[p], b, 1); } summed[s] = at[s];
  }
  for (; rays; rays &= rays - 1) { i32 d = __builtin_ctz(rays); for (i32 p = 0; p < 2; p++) { i32 c = code_of(at, d, p), r = PIECES + (p ? TURNED[d] : d) * 625; if (c == ray_code[p][d]) continue; add_feature(sums[p], r + ray_code[p][d], -1); add_feature(sums[p], r + c, 1); ray_code[p][d] = c; } }
}
static inline f32 clip(f32 x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
static f32 judge(const State *S, const i32 *guards) {            // for the player to move, as the logarithm of the odds
  correct_sums(S->at); const f32 *a = sums[S->turn], *b = sums[S->turn ^ 1]; for (i32 k = 0; k < H; k++) { joined[k] = clip(a[k]); joined[H + k] = clip(b[k]); }
  f32 x = net->out_bias + net->guards[guards[S->turn] * 9 + guards[S->turn ^ 1]]; for (i32 j = 0; j < H2; j++) { f32 y = net->bias2[j]; const f32 *restrict m = net->mix[j]; for (i32 k = 0; k < 2 * H; k++) y += m[k] * joined[k]; mixed[j] = y; x += clip(y) * net->out[j]; } return x;
}

// ---------------------------------------------------------------- the search
enum { WIN = 30000, SURE = 29000, DEEPEST = 100, TABLE = 1 << 20, PAST = 2000 };
typedef struct { u64 key; i16 value; Move move; i8 depth; u8 bound; u16 spare; } Entry;          // bound: 1 at least, 2 at most, 3 exact
static Entry *table; static u64 past[PAST]; static i32 past_count; static u64 line[DEEPEST + 2]; static Move killer[DEEPEST + 2][2], best_line[DEEPEST + 2][DEEPEST + 2]; static i32 best_length[DEEPEST + 2];
static i32 history[2][SQUARES][128]; static u64 positions, most_positions; static f64 deadline; static i32 stop;
static i32 make_room(void) { if (!table) table = take(sizeof(Entry) * TABLE, 0x40000000u); return table != 0; }
static i32 captured(const State *S, Move m) {    // how many stones of the opponent it takes
  i32 s = FROM(m), side = SIDE(S), h = S->at[s] * side, t = TARGET(m), n = 0; if (h == 1) return t != OFF && S->at[t] * side < 0 ? -S->at[t] * side : 0;
  i32 step = DX[t] + WIDTH * DY[t]; for (i32 k = 0, q = s + step; k <= h; k++, q += step) if (S->at[q] * side < 0) n -= S->at[q] * side; return n;
}
static i32 look(const State *S, i32 depth, i32 alpha, i32 beta, i32 ply, i32 passed) {
  best_length[ply] = 0; if (!(++positions & 1023) && now() > deadline || positions > most_positions) stop = 1; if (stop) return 0;
  if (ply) { for (i32 i = ply - 2; i >= 0; i -= 2) if (line[i] == S->key) return 0; for (i32 i = past_count - 1; i >= 0 && i > past_count - 60; i--) if (past[i] == S->key) return 0; } line[ply] = S->key;
  i32 g[2]; count_guards(S->at, g); i32 me = S->turn, urgent = g[me ^ 1] >= 5 || !g[me]; if (urgent && EXTEND > 0 && depth >= 0) depth++; if (ply >= DEEPEST) return (i32)(100 * judge(S, g));
  Entry *e = &table[S->key & TABLE - 1]; Move first = 0; i32 exact = beta - alpha > 1;
  if (e->key == S->key) { first = e->move; i32 v = e->value; if (v > SURE) v -= ply; if (v < -SURE) v += ply; if (e->depth >= depth && ply && !exact && (e->bound & 1 && v >= beta || e->bound & 2 && v <= alpha)) return v; }
  i32 rest = depth <= 0, best = -WIN + ply, still = 0, old = alpha;
  if (!urgent) {
    f32 x = 100 * judge(S, g); still = x > 20000 ? 20000 : x < -20000 ? -20000 : (i32)x; if (rest) { best = still; if (best >= beta) return best; if (best > alpha) alpha = best; }
    if (PASSING > 0 && !rest && !exact && !passed && depth >= 3 && still >= beta && S->ply == 3 && beta > -SURE) { State T = *S; T.turn ^= 1; T.key ^= turn_key; i32 v = -look(&T, depth - 3 - depth / 6, -beta, -beta + 1, ply + 1, 1); if (stop) return 0; if (v >= beta) return v > SURE ? beta : v; }
  }
  Move list[MOVES]; i32 worth[MOVES], n = list_moves(S, list), kept = 0; if (!n) return -WIN + ply;
  for (i32 i = 0; i < n; i++) { Move m = list[i]; i32 c = captured(S, m); if (rest && !urgent && !c) continue; worth[kept] = m == first ? 1 << 30 : c ? (1 << 24) + c * 256 - (S->at[FROM(m)] * SIDE(S)) : m == killer[ply][0] ? 1 << 23 : m == killer[ply][1] ? 1 << 22 : history[me][FROM(m)][TARGET(m)]; list[kept++] = m; }
  Move top = 0; for (i32 i = 0; i < kept; i++) {
    i32 k = i; for (i32 j = i + 1; j < kept; j++) if (worth[j] > worth[k]) k = j; Move m = list[k]; i32 value = worth[k]; list[k] = list[i]; worth[k] = worth[i]; list[i] = m; worth[i] = value;
    State T = *S; move_pieces(&T, m); i32 r = result_after(&T), v; if (r) { v = r == me + 1 ? WIN - ply - 1 : -WIN + ply + 1; best_length[ply + 1] = 0; }
    else {
      i32 next = depth - 1, less = 0; if (REDUCE > 0 && depth >= 3 && i >= 3 && !urgent && value < 1 << 22) { less = 1 + (i >= 10) + (depth >= 6) + (REDUCE > 1 && i >= 6); if (exact && less > 1) less--; }
      if (!i) v = -look(&T, next, -beta, -alpha, ply + 1, 0); else { v = -look(&T, next - less, -alpha - 1, -alpha, ply + 1, 0); if (v > alpha && less) v = -look(&T, next, -alpha - 1, -alpha, ply + 1, 0); if (v > alpha && v < beta) v = -look(&T, next, -beta, -alpha, ply + 1, 0); }
    }
    if (stop) return 0; if (v > best) { best = v; if (v > alpha || !top) top = m; }
    if (v > alpha) { alpha = v; best_line[ply][0] = m; i32 l = best_length[ply + 1]; for (i32 j = 0; j < l; j++) best_line[ply][j + 1] = best_line[ply + 1][j]; best_length[ply] = l + 1; if (v >= beta) { if (value < 1 << 24) { if (killer[ply][0] != m) { killer[ply][1] = killer[ply][0]; killer[ply][0] = m; } i32 *q = &history[me][FROM(m)][TARGET(m)]; if (depth > 0) *q += depth * depth; if (*q > 1 << 20) for (i32 a = 0; a < SQUARES; a++) for (i32 b = 0; b < 128; b++) history[me][a][b] >>= 1; } break; } }
  }
  if (depth > e->depth - 4 || e->key != S->key) { i32 v = best > SURE ? best + ply : best < -SURE ? best - ply : best; *e = (Entry){ S->key, v, top ? top : first, depth < 0 ? 0 : depth, best >= beta ? 1 : best > old ? 3 : 2, 0 }; } return best;
}
static void tell(i32 depth, i32 value);
static Move think(const State *S, i32 deepest, i32 *value) {     // until the deadline, or so many positions, or so deep
  static Move list[MOVES]; i32 n = list_moves(S, list), v = 0; Move best = list[0]; positions = 0; stop = 0; memset(killer, 0, sizeof killer); for (i32 a = 0; a < SQUARES; a++) for (i32 b = 0; b < 128; b++) { history[0][a][b] >>= 3; history[1][a][b] >>= 3; }
  for (i32 d = 1; d <= deepest && !stop; d++) {
    i32 w = 40, a = d > 4 ? v - w : -WIN, b = d > 4 ? v + w : WIN; for (;;) { i32 x = look(S, d, a, b, 0, 0); if (stop) { if (best_length[0] && x > a) best = best_line[0][0]; break; } if (x <= a && a > -WIN) { w *= 4; a = w > 1000 ? -WIN : x - w; continue; } if (x >= b && b < WIN) { best = best_line[0][0]; w *= 4; b = w > 1000 ? WIN : x + w; continue; } v = x; if (best_length[0]) best = best_line[0][0]; break; }
    if (stop) break; tell(d, v); if (v > SURE || v < -SURE && d > 30 || n == 1 && d >= 4) break; if (v < -SURE && WIN + v <= d) break;
  } if (value) *value = v; return best;
}

// ---------------------------------------------------------------- the player
#ifndef TRAIN
#include "sentinel_weights.h"
static i32 digit(const char **s) { i32 c = *(*s)++; return c - 35 - (c > 63) - (c > 92); }
static u32 next_number(const char **s) { u32 n = 0, k = 1; for (;;) { i32 d = digit(s); if (d < 45) return n + k * d; n += k * (d - 45); k *= 45; } }
static void read_weights(f32 *to, const char *s) { while (*s) if (*s == ' ') { s++; to += next_number(&s); } else { u32 n = next_number(&s); *to++ = (n & 1 ? -(i32)(n + 1 >> 1) : (i32)(n >> 1)) * .001f; } }
static i32 ready;
static void prepare(void) { static Net learned; set_board(); net = &learned; read_weights((f32 *)net, WEIGHT_TEXT); ready = 1; }
static State asked; static Move listed[MOVES]; static char *long_text;
static void out_square(i32 s) { out_char('('); out_int(s % WIDTH); out_char(' '); out_int(s / WIDTH); out_char(')'); }
static void out_move(const State *S, Move m) { i32 s = FROM(m), t = TARGET(m), h = S->at[s]; out_square(s); out_char(' '); if (h == 1 || h == -1) { if (t == OFF) out(":off-the-board"); else out_square(t); } else { out_char('('); out_int(DX[t]); out_char(' '); out_int(DY[t]); out_char(')'); } }
static const char *read_request(void) {          // plays the moves in the buffer; returns the reason if that fails
  if (!ready) prepare(); first_position(&asked); const char *s = in_text; if (!s) return "there is no request"; past_count = 0;
  while ((s = next_line(s)) && *s) {
    if (asked.over) return "the game is over"; i32 n = list_moves(&asked, listed), k = 0; for (; k < n; k++) { out_start(); out_move(&asked, listed[k]); if (starts(s, out_text) && (s[out_len] == '\n' || !s[out_len])) break; }
    if (k == n) return "a move of the game is not legal"; if (past_count < PAST) past[past_count++] = asked.key; play(&asked, listed[k]);
  } return 0;
}
static void tell(i32 depth, i32 value) {         // how it goes: the value is for the player to move
  out_start(); if (value > SURE) { out("wins in "); out_int((WIN - value + 1) / 2); } else if (value < -SURE) { out("loses in "); out_int((WIN + value + 1) / 2); } else { out_fixed(100 / (1 + power_of_e(-value * .01f)), 0); out("% wins"); }
  out(", depth "); out_int(depth); out(", "); out_count(positions); out(" positions"); State S = asked; static Move list[MOVES]; for (i32 i = 0; i < best_length[0] && i < 5; i++) { i32 n = list_moves(&S, list), k = 0; while (k < n && list[k] != best_line[0][i]) k++; if (k == n) break; out(", "); out_move(&S, list[k]); play(&S, list[k]); if (S.over) break; } out_report();
}
const char *EXPORT(info)(void) { return "api 1\nname Sentinel\nabout Alpha-beta search, with a small neural network that learned from its own games.\ngame sentinel\nplayers Black White\nsites 81\nmoves 15"; }
const char *EXPORT(load)(void) { const char *s = in_text; i32 n = 0; for (i32 i = 0; i < 2 && s; i++) s = next_line(s); if (s) next_int(s, &n); if (n != SQUARES) return "it plays Sentinel on the board of 9x9"; if (!ready) prepare(); return ""; }
const char *EXPORT(legal)(void) {
  if (read_request() || asked.over) return ""; i32 n = list_moves(&asked, listed); if (!long_text) long_text = take(MOVES * 24, 0xffffffffu); char *o = long_text;
  for (i32 i = 0; i < n; i++) { if (i) *o++ = '\n'; out_start(); out_move(&asked, listed[i]); memcpy(o, out_text, out_len); o += out_len; } *o = 0; return long_text;
}
const char *EXPORT(choose)(f64 ms, i32 seed) {
  f64 start = now(); const char *no = read_request(); if (!no && asked.over) no = "the game is over"; if (no) { out_start(); out("? "); out(no); return out_text; }
  seed_rng(seed); if (!make_room()) return "? there is not enough memory"; f64 spare = ms * .05; deadline = start + ms - (spare < 5 ? 5 : spare > 100 ? 100 : spare); most_positions = ~0ull; i32 value; Move m = think(&asked, DEEPEST - 10, &value); out_start(); out_move(&asked, m); return out_text;
}
#endif
