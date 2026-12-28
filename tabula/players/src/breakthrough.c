// Breakthrough on 8x8, with two rows of pieces each. Alpha-beta search; see docs/players.md for the calls at the end.
// The board is always seen by the player to move, who moves up: me and opp are sets of squares, bit y * 8 + x.
#include "player.h"

SETTING(REDUCE, 1)        // search late moves less deeply first
SETTING(QUIET, 1)         // follow captures at the end of the search
SETTING(MARGIN, 150)      // a capture is not worth a look if it is still this far from being useful

typedef union { u64 s[2]; v128_t v; } Board;     // s[0]: me, s[1]: opp
#define ROW(y) (0xffull << 8 * (y))
#define LEFT 0x0101010101010101ull
#define RIGHT 0x8080808080808080ull
enum { WIN = 30000, SURE = 29000, MAXPLY = 120 };
static const Board START = { { 0xffff, 0xffffull << 48 } };

static inline Board turned(Board b) { b.v = wasm_i8x16_shuffle(b.v, b.v, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0); return b; }      // the same board, seen by the other player
static inline u64 targets(u64 me, u64 opp, i32 d) { return d == 0 ? (me & ~LEFT) << 7 & ~me : d == 1 ? me << 8 & ~(me | opp) : (me & ~RIGHT) << 9 & ~me; }
// A move is from * 3 + d, with d = 0 for up and left, 1 for up, 2 for up and right.
#define TO(m) ((m) / 3 + 7 + (m) % 3)
static inline Board after(Board b, i32 m) { u64 to = 1ull << TO(m); b.s[0] = (b.s[0] ^ 1ull << m / 3) | to; b.s[1] &= ~to; return turned(b); }
static inline u64 below_cone(u64 s) {            // all squares from which a square of s is straight or diagonally ahead, at any angle up to 45 degrees
  u64 all = 0; for (i32 i = 0; i < 7; i++) { s = (s | (s & ~LEFT) >> 1 | (s & ~RIGHT) << 1) >> 8; all |= s; s = all; } return all;
}
static inline i32 top_row(u64 s) { return 7 - (__builtin_clzll(s) >> 3); }

// ---------------------------------------------------------------- the value of a position
static const i16 row_value[8] = { 112, 100, 104, 114, 134, 172, 240, 0 };
#if __has_include("breakthrough_weights.h")
// A sum over all blocks of 4x2 squares. Each block looks up its pattern in a table learned from games of the player
// against itself (breakthrough_train.js). Blocks on the right use the table of their mirror image on the left.
#include "breakthrough_weights.h"                // static const i8 weights[7][3][6561], and SCALE: how many points a unit is worth
static u16 power[256], mirrored[256]; static i32 powers_made;     // a set of 8 squares as a number with digits 0 and 1 in base 3
static void make_powers(void) {
  for (i32 i = 0; i < 256; i++) { i32 a = 0, b = 0, p = 1; for (i32 k = 0; k < 8; k++, p *= 3) { if (i >> k & 1) a += p; if (i >> (k ^ 3) & 1) b += p; } power[i] = a; mirrored[i] = b; }
  powers_made = 1;
}
static i32 evaluate(Board b) {
  i32 v = 0; u64 me = b.s[0], opp = b.s[1]; if (!powers_made) make_powers();
  for (i32 y = 0; y < 7; y++) {
    u32 m = me >> 8 * y & 0xffff, o = opp >> 8 * y & 0xffff; if (!(m | o)) continue;      // an empty block counts 0
    #define BLOCK(s, x) ((s) >> (x) & 15 | (s) >> ((x) + 4) & 240)
    for (i32 x = 0; x < 3; x++) v += weights[y][x][power[BLOCK(m, x)] + 2 * power[BLOCK(o, x)]];
    for (i32 x = 3; x < 5; x++) v += weights[y][4 - x][mirrored[BLOCK(m, x)] + 2 * mirrored[BLOCK(o, x)]];
  }
  return v * SCALE;
}
#else
static i32 evaluate(Board b) {
  i32 v = 0; u64 me = b.s[0], opp = b.s[1];
  for (i32 y = 0; y < 7; y++) v += row_value[y] * (__builtin_popcountll(me & ROW(y)) - __builtin_popcountll(opp & ROW(7 - y)));
  u64 mine = (me & ~LEFT) << 7 | (me & ~RIGHT) << 9, his = (opp & ~LEFT) >> 9 | (opp & ~RIGHT) >> 7;
  v += 6 * (__builtin_popcountll(me & mine) - __builtin_popcountll(opp & his));
  v += 10;                                       // the move
  return v;
}
#endif

// ---------------------------------------------------------------- positions seen before
typedef struct { u32 check; i16 value; u8 depth, kind; u16 move, age; u32 pad; } Entry;      // kind: 1 exact, 2 at least, 3 at most
enum { ENTRIES = 1 << 21 };
static Entry *table; static u16 age;
static inline u64 hash(Board b) { u64 h = b.s[0] * 0x9e3779b97f4a7c15ull; h ^= h >> 32; h = (h + b.s[1]) * 0xd6e8feb86659fd93ull; h ^= h >> 32; h *= 0xd6e8feb86659fd93ull; return h ^ h >> 32; }

// ---------------------------------------------------------------- search
static u64 positions; static u32 visits; static f64 deadline; static i32 stopped; static i32 history[2][192], killer[MAXPLY + 8][2];
static i32 quiet(Board b, i32 alpha, i32 beta, i32 ply);

static i32 decided(Board b, i32 ply, u64 *threat) {      // a certain result, or 0; threat: the piece that must be captured now
  u64 me = b.s[0], opp = b.s[1]; *threat = 0;
  if (!opp) return WIN - ply; if (!me) return -(WIN - ply);
  if (me & ROW(6)) return WIN - ply - 1;
  u64 t = opp & ROW(1);
  if (t) {
    if (t & (t - 1)) return -(WIN - ply - 2);
    if (!(((t & ~LEFT) >> 9 | (t & ~RIGHT) >> 7) & me)) return -(WIN - ply - 2);
    *threat = t; return 0;
  }
  // a piece with no opponent anywhere ahead of it cannot be stopped; does it arrive first?
  i32 mine = 7 - top_row(me), his = __builtin_ctzll(opp) >> 3;       // moves that the foremost pieces need
  u64 free = me & ~below_cone(opp); if (free) { i32 d = 7 - top_row(free); if (d <= his) return WIN - ply - 2 * d + 1; }
  Board o = turned(b); free = o.s[0] & ~below_cone(o.s[1]); if (free) { i32 d = 7 - top_row(free); if (d < mine) return -(WIN - ply - 2 * d); }
  return 0;
}
static i32 moves(Board b, u64 threat, u16 *out) {
  i32 m = 0; for (i32 d = 0; d < 3; d++) { u64 t = targets(b.s[0], b.s[1], d); if (threat) t &= threat; for (; t; t &= t - 1) out[m++] = (__builtin_ctzll(t) - 7 - d) * 3 + d; }
  return m;
}
static i32 search(Board b, i32 alpha, i32 beta, i32 depth, i32 ply, i32 *best_move) {
  u64 threat; i32 v = decided(b, ply, &threat); positions++;
  if (v && ply) return v;
  if (threat) depth++;                           // an answer that is forced costs no depth
  if (depth <= 0 || ply >= MAXPLY) return QUIET ? quiet(b, alpha, beta, ply) : evaluate(b);
  if (!(++visits & 255) && now() >= deadline) stopped = 1;
  if (stopped) return 0;
  u64 h = hash(b); Entry *e = &table[h & ENTRIES - 1]; u32 check = h >> 32; i32 first = -1;
  if (e->check == check && e->kind) {
    first = e->move; i32 s = e->value; if (s > SURE) s -= ply; if (s < -SURE) s += ply;
    if (ply && e->depth >= depth && (e->kind == 1 || (e->kind == 2 ? s >= beta : s <= alpha))) return s;
  }
  u16 list[64]; i32 score[64], m = moves(b, ply ? threat : 0, list), low = alpha, best = -WIN - 1, move = -1; if (!m) return -(WIN - ply);
  for (i32 i = 0; i < m; i++) {
    i32 k = list[i], to = TO(k); u64 t = 1ull << to; i32 taken = (b.s[1] & t) != 0;
    score[i] = k == first ? 1 << 30 : taken ? (1 << 24) + (8 - (to >> 3)) * 1024 + (to >> 3) : k == killer[ply][0] ? 1 << 23 : k == killer[ply][1] ? (1 << 23) - 1 : history[ply & 1][k];
  }
  for (i32 i = 0; i < m; i++) {
    i32 j = i; for (i32 k = i + 1; k < m; k++) if (score[k] > score[j]) j = k;
    i32 k = list[j], s = score[j]; list[j] = list[i]; score[j] = score[i];
    Board c = after(b, k); i32 less = 1;
    if (REDUCE && depth >= 3 && i >= 4 && s < 1 << 22 && !threat && TO(k) < 40) less += 1 + (i >= 12) + (depth >= 8);
    i32 r = i ? -search(c, -alpha - 1, -alpha, depth - less, ply + 1, 0) : -search(c, -beta, -alpha, depth - 1, ply + 1, 0);
    if (i && less > 1 && r > alpha && !stopped) r = -search(c, -alpha - 1, -alpha, depth - 1, ply + 1, 0);
    if (i && r > alpha && r < beta && !stopped) r = -search(c, -beta, -alpha, depth - 1, ply + 1, 0);
    if (stopped) break;
    if (r > best) { best = r; move = k; if (best_move) *best_move = k; }
    if (r > alpha) alpha = r;
    if (alpha >= beta) {
      if (!(b.s[1] >> TO(k) & 1)) {
        if (killer[ply][0] != k) { killer[ply][1] = killer[ply][0]; killer[ply][0] = k; }
        if ((history[ply & 1][k] += depth * depth) > 1 << 22) for (i32 x = 0; x < 192; x++) { history[0][x] >>= 1; history[1][x] >>= 1; }
      }
      break;
    }
  }
  if (stopped) return best;
  if (e->age != age || e->depth <= depth || e->check == check) { i32 s = best; if (s > SURE) s += ply; if (s < -SURE) s -= ply; *e = (Entry){ check, s, depth, best >= beta ? 2 : best > low ? 1 : 3, move, age }; }
  return best;
}
static i32 quiet(Board b, i32 alpha, i32 beta, i32 ply) {
  u64 threat; positions++; i32 v = decided(b, ply, &threat); if (v) return v; if (ply >= MAXPLY) return evaluate(b);
  i32 best = threat ? -WIN : evaluate(b); if (best >= beta) return best; if (best > alpha) alpha = best;
  u64 aims = threat ? threat : b.s[1];           // captures, the most advanced pieces first
  while (aims) {
    u64 t = aims & -aims; aims ^= t; i32 to = __builtin_ctzll(t);
    u64 from = ((t & ~LEFT) >> 9 | (t & ~RIGHT) >> 7) & b.s[0]; if (!from) continue;
    if (!threat && best + row_value[7 - (to >> 3)] + (i32)MARGIN < alpha) continue;
    for (; from; from &= from - 1) {
      i32 f = __builtin_ctzll(from), r = -quiet(after(b, f * 3 + to - f - 7), -beta, -alpha, ply + 1);
      if (r > best) best = r; if (r > alpha) alpha = r; if (alpha >= beta) return best;
    }
  }
  return best;
}

// ---------------------------------------------------------------- requests
static Board board; static i32 black, over;      // is Black to move? is the game over?
static i32 read_request(void) {
  board = START; black = 1; over = 0;
  for (const char *s = next_line(in_text); s && *s; s = next_line(s)) {
    i32 v[4]; const char *t = s; for (i32 i = 0; i < 4; i++) if (!(t = next_int(t, &v[i])) || v[i] < 0 || v[i] > 7) return 0;
    if (!black) { v[1] = 7 - v[1]; v[3] = 7 - v[3]; }
    i32 d = v[2] - v[0] + 1; if (over || v[3] != v[1] + 1 || d < 0 || d > 2 || !(board.s[0] >> (v[1] * 8 + v[0]) & 1) || !(targets(board.s[0], board.s[1], d) >> (v[3] * 8 + v[2]) & 1)) return 0;
    board = after(board, (v[1] * 8 + v[0]) * 3 + d); black = !black; u16 list[64]; over = (board.s[1] & ROW(0)) != 0 || !moves(board, 0, list);
  }
  return 1;
}
static void out_square(i32 s, i32 b) { out_char('('); out_int(s & 7); out_char(' '); out_int(b ? s >> 3 : 7 - (s >> 3)); out_char(')'); }
static void out_move(i32 m, i32 b) { out_square(m / 3, b); out_char(' '); out_square(TO(m), b); }
static void tell(i32 depth, i32 v) {
  out_start(); if (v > SURE) { out("a sure win in "); out_int((WIN - v + 1) / 2); } else if (v < -SURE) { out("a lost position, "); out_int((WIN + v) / 2); out(" moves to go"); }
  else { out("depth "); out_int(depth); out(v < 0 ? ", " : ", +"); out_fixed(v / 100., 1); }
  out(", "); out_count(positions); out(" positions,");
  Board b = board; i32 side = black; for (i32 i = 0; i < 5; i++) { u64 h = hash(b); Entry *e = &table[h & ENTRIES - 1]; if (!e->kind || e->check != h >> 32) break; out_char(' '); out_move(e->move, side); b = after(b, e->move); side = !side; if (b.s[1] & ROW(0)) break; }
  out_report();
}
const char *EXPORT(choose)(f64 ms, i32 seed) {
  f64 start = now(); if (!read_request()) return "? this is not a game of Breakthrough on 8x8"; if (over) return "? the game is over";
  if (!table) { table = take(ENTRIES * sizeof(Entry), 0xffffffffu); if (!table) return "? no memory"; }
  deadline = start + ms * .97 - 2; stopped = 0; positions = 0; age++; memset(killer, 0, sizeof killer); for (i32 i = 0; i < 192; i++) { history[0][i] >>= 3; history[1][i] >>= 3; }
  u16 list[64]; i32 m = moves(board, 0, list), best = -1; seed_rng(seed);
  for (i32 i = 0; i < m; i++) if (list[i] / 3 + 7 + list[i] % 3 >= 56) best = list[i];
  for (i32 d = 1; best < 0 || d < MAXPLY; d++) {
    if (m == 1 || TO(best) >= 56 && best >= 0) { if (best < 0) best = list[0]; else tell(1, WIN - 1); break; }
    i32 k = -1, v = search(board, -WIN - 1, WIN + 1, d, 0, &k); if (k >= 0) best = k;
    if (stopped) break; tell(d, v); if (v > SURE || v < -SURE) break;
    if (now() - start > ms * .6) break;          // the next depth would not be finished
  }
  if (best < 0) best = list[below(m)];
  out_start(); out_move(best, black); return out_text;
}
const char *EXPORT(legal)(void) {
  out_start(); if (!read_request() || over) return out_text;
  u16 list[64]; i32 m = moves(board, 0, list); for (i32 i = 0; i < m; i++) { if (i) out_char('\n'); out_move(list[i], black); }
  return out_text;
}
const char *EXPORT(load)(void) {
  const char *s = in_text; for (i32 i = 0; i < 2 && s; i++) s = next_line(s); i32 sites = 0; if (s) next_int(s, &sites);
  return sites == 64 ? "" : "This player needs a board of 8x8";
}
const char *EXPORT(info)(void) { return "api 1\nname Breakthrough\nabout Alpha-beta search for Breakthrough on 8x8.\ngame breakthrough\nplayers Black White\nsites 64\nmoves 22"; }
#ifdef TRAIN
// Games of the player against itself, for src/breakthrough_train.js: each record is a position, seen by the player to move, and 1 if that player won.
typedef struct { Board b; i32 won, score, pad[2]; } Record;
i32 EXPORT(self_play)(Record *out, i32 room, i32 seed, i32 depth) {
  if (!table) table = take(ENTRIES * sizeof(Entry), 0xffffffffu); seed_rng(seed); deadline = 1e300; i32 m = 0;
  while (m + 200 < room) {
    Board b = START; i32 first = m, ply = 0, opening = 4 + below(14); u16 list[64];
    for (;; ply++) {
      i32 c = moves(b, 0, list); if (!c || b.s[1] & ROW(0)) break;      // the player to move has lost
      i32 k = -1; u64 threat;
      if (ply < opening || !below(40)) k = list[below(c)];
      else {
        positions = 0; age++; stopped = 0; i32 v = 0; for (i32 d = 1; d <= depth; d++) v = search(b, -WIN - 1, WIN + 1, d, 0, &k);
        if (!decided(b, 1, &threat) && !threat) { out[m].b = b; out[m].won = ply; out[m++].score = v; }
      }
      b = after(b, k);
    }
    for (i32 i = first; i < m; i++) out[i].won = (out[i].won ^ ply) & 1;
  }
  return m;
}
void *EXPORT(room)(i32 bytes) { return take(bytes, 0xffffffffu); }
#endif
#ifdef TUNE
void EXPORT(tune)(i32 i, f32 v) { f32 *all[] = { &REDUCE, &QUIET, &MARGIN }; *all[i] = v; }
#endif
