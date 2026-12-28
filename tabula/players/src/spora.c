// A player for Spora on square boards: Monte Carlo tree search, guided by what it learned from its own games.
//
// The search sees every step of a turn as a move of its own, as the script does: drop, choose a stack, sow. Patterns of the points
// around a pick say how good it is (the policy), and patterns of the whole board say who is ahead (the value). There are no random games,
// because this value foretells the winner better. spora_train.c learns both.
#include "player.h"
#include "spora_rules.h"
SETTING(PUCT, .8f)        // how strongly the search looks first at moves that the policy likes
SETTING(FIRST, 0)         // a move nobody has tried is expected to be this much worse than its position
SETTING(SOFT, 1)          // below 1, the policy in the tree is less sure

// ---------------------------------------------------------------- patterns
// Seen by the player to move: a site is off the board, empty, mine or theirs. Patterns that are turned or mirrored count as the same.
enum { OFF, EMPTY, MINE, THEIRS };
static u16 ring_id[1 << 16], cross_id[1 << 12]; static i32 rings, crosses;       // ring: the 8 sites around, 2 bits each; cross: the 4 neighbors with heights, 3 bits each
static u32 turned(u32 code, i32 n, i32 bits, i32 mirror) {      // by one place, or mirrored
  u32 r = 0, mask = (1u << bits) - 1; for (i32 i = 0; i < n; i++) r |= (code >> bits * i & mask) << bits * (mirror ? (n - i) % n : (i + n / 4) % n); return r;
}
static i32 number_patterns(u16 *id, i32 n, i32 bits) {          // gives each pattern the number of its class
  i32 all = 1 << n * bits, count = 0; for (i32 c = 0; c < all; c++) id[c] = 65535;
  for (i32 c = 0; c < all; c++) if (id[c] == 65535) { u32 v = c; for (i32 m = 0; m < 2; m++) { for (i32 r = 0; r < 4; r++) { id[v] = count; v = turned(v, n, bits, 0); } v = turned(v, n, bits, 1); } count++; } return count;
}
static i16 around[SITES][8], beyond[SITES][4];   // the 8 sites around, in a circle from the right; and the 4 at distance 2; off the board: the site number `sites`
static u8 edge_kind[SITES]; enum { EDGES = 15 };
static void set_patterns(void) {
  static const i8 DX[8] = { 1, 1, 0, -1, -1, -1, 0, 1 }, DY[8] = { 0, 1, 1, 1, 0, -1, -1, -1 };
  if (!rings) { rings = number_patterns(ring_id, 8, 2); crosses = number_patterns(cross_id, 4, 3); }
  for (i32 s = 0; s < sites; s++) {
    i32 x = s % width, y = s / width; for (i32 d = 0; d < 8; d++) { i32 u = x + DX[d], v = y + DY[d]; around[s][d] = u >= 0 && v >= 0 && u < width && v < width ? u + v * width : sites; if (d & 1) continue; u += DX[d]; v += DY[d]; beyond[s][d / 2] = u >= 0 && v >= 0 && u < width && v < width ? u + v * width : sites; }
    i32 a = x < width - 1 - x ? x : width - 1 - x, b = y < width - 1 - y ? y : width - 1 - y; if (a > b) { i32 t = a; a = b; b = t; } if (a > 4) a = 4; if (b > 4) b = 4; edge_kind[s] = b * (b + 1) / 2 + a;
  }
}
static u8 color[SITES + 1], tall[SITES + 1];     // the position as the player to move sees it: OFF ... THEIRS; and with heights 1, 2, 3 or more: 0 off, 1 empty, 2 to 4 mine, 5 to 7 theirs
static u16 ring_code[SITES + 8], star_code[SITES + 8], cross_code[SITES + 8];     // the patterns around all sites, worked out for a row at a time
static void see(const State *S, i32 me) {
  enum { WIDE = 25 + 4 }; static u16 c[WIDE * WIDE], h[WIDE * WIDE]; static i32 was; if (was != width) { was = width; memset(c, 0, sizeof c); memset(h, 0, sizeof h); }      // with two rows of nothing around
  for (i32 y = 0, s = 0; y < width; y++) { u16 *restrict cr = c + (y + 2) * WIDE + 2, *restrict hr = h + (y + 2) * WIDE + 2; const i8 *own = S->own + s; const u8 *high = S->height + s; u8 *restrict co = color + s, *restrict ta = tall + s; for (i32 x = 0; x < width; x++) { i32 o = own[x], k = high[x], v = !o ? EMPTY : o == me ? MINE : THEIRS, g = !o ? 1 : (o == me ? 1 : 4) + (k > 2 ? 3 : k); co[x] = v; ta[x] = g; cr[x] = v; hr[x] = g; } s += width; }
  color[sites] = tall[sites] = 0;
  for (i32 y = 0, s = 0; y < width; y++, s += width) {
    const u16 *restrict a = c + (y + 2) * WIDE + 2, *restrict b = h + (y + 2) * WIDE + 2; u16 *restrict r = ring_code + s, *restrict t = star_code + s, *restrict q = cross_code + s;
    for (i32 x = 0; x < width; x++) r[x] = a[x + 1] | a[x + 1 + WIDE] << 2 | a[x + WIDE] << 4 | a[x - 1 + WIDE] << 6 | a[x - 1] << 8 | a[x - 1 - WIDE] << 10 | a[x - WIDE] << 12 | a[x + 1 - WIDE] << 14;
    for (i32 x = 0; x < width; x++) t[x] = a[x + 2] | a[x + 1] << 2 | a[x + 2 * WIDE] << 4 | a[x + WIDE] << 6 | a[x - 2] << 8 | a[x - 1] << 10 | a[x - 2 * WIDE] << 12 | a[x - WIDE] << 14;
    for (i32 x = 0; x < width; x++) q[x] = b[x + 1] | b[x + WIDE] << 3 | b[x - 1] << 6 | b[x - WIDE] << 9;
  }
}
static inline i32 ring_at(i32 s) { return ring_id[ring_code[s]]; }
static inline i32 cross_at(i32 s) { return cross_id[cross_code[s]]; }
static inline i32 star_at(i32 s) { return ring_id[star_code[s]]; }        // straight ahead, two sites each way; it turns like a ring
static i32 region_at(i32 s, i32 me) {            // what the empty region of this point means for the groups: 0 to 1079
  i32 p = part[s]; if (part_own[p]) return 0; i32 n = part_at[p + 1] - part_at[p], size = n < 4 ? n - 1 : n < 7 ? 3 : n < 16 ? 4 : 5, free = 0, needs[3] = { 0, 0, 0 };
  for (i32 d = 0; d < 4; d++) { i32 t = near[s][d]; if (t < 0) continue; if (part[t] == p) free++; else { i32 g = part[t]; if (part_own[g] && links[g] == 1 && touched[p][part_own[g]] == 2) needs[part_own[g]] = 1; } }
  return (((size * 5 + free) * 3 + touched[p][me]) * 3 + touched[p][3 - me]) * 4 + needs[me] * 2 + needs[3 - me];
}

// ---------------------------------------------------------------- weights
enum { RINGS = 8800, CROSSES = 700, REGIONS = 1080, WAYS = 625 };
typedef struct {
  f32 drop_ring[RINGS], drop_star[RINGS], drop_cross[2 * CROSSES * 4], drop_region[REGIONS], drop_edge[EDGES * 4], drop_way[WAYS];       // where to drop
  f32 size_cross[4][CROSSES * 4], size_region[4][REGIONS], size_stage[4][4 * 16];                                                       // how many pieces
  f32 take_cross[16][CROSSES], take_ring[RINGS], take_way[WAYS], take_stage[16 * 16], stop[64];                                          // which stack to sow, how much of it, or none
  f32 path_cross[4][CROSSES * 8], path_ring[RINGS], path_region[REGIONS], path_way[WAYS];                                               // where to go
  f32 site_ring[3 * RINGS], site_cross[8 * CROSSES], site_star[3 * RINGS], site_edge[3 * EDGES], reserves[4 * 49], lead[41], phase[16], nothing;                    // who is ahead
  f32 group_life[2 * 5 * 6 * 6], region_life[6 * 4 * 4];                                                                                  // how safe the groups are, and what the empty regions mean
} Weights;
static Weights *w;
static i32 last_site;                            // S->last, for the options
static i32 way_to(i32 s) { if (last_site < 0) return 0; i32 x = s % width - last_site % width, y = s / width - last_site / width; x = x < 0 ? -x : x; y = y < 0 ? -y : y; if (x < y) { i32 t = x; x = y; y = t; } return x > 5 ? 1 : 2 + x * (x + 1) / 2 + y; }
static i32 stage_of(const State *S) { return S->reserve[S->turn] * 15 / each; }      // 0 to 15
static f32 power_of_e(f32 x) { if (x < -40) x = -40; if (x > 40) x = 40; x *= 1.442695f; i32 e = (i32)(x + 100) - 100; x -= e; union { u32 i; f32 f; } u = { (u32)(e + 127) << 23 }; return u.f * (1 + x * (.6951f + x * (.2262f + x * .0787f))); }
static f32 squash(f32 x) { return 1 / (1 + power_of_e(-x)); }

// A choice is drawn from options; each has a few parts, places in w, whose sum is its score. While learning, choices are recorded.
enum { PARTS = 6 }; typedef struct { u32 part[PARTS]; i32 what; f32 chance; } Option;
static Option option[SITES * 4 + 8]; static i32 options;
#define PLACE(f) ((u32)(&w->f - (f32 *)w))
static Option *add_option(i32 what) { Option *o = &option[options++]; o->what = what; for (i32 i = 0; i < PARTS; i++) o->part[i] = PLACE(nothing); return o; }      // a weight that stays 0
static void weigh_options(f32 heat) {            // turns the scores into chances
  const f32 *all = (const f32 *)w; f32 top = -1e9f, sum = 0; for (i32 i = 0; i < options; i++) { Option *o = &option[i]; f32 x = 0; for (i32 k = 0; k < PARTS; k++) x += all[o->part[k]]; o->chance = x *= heat; if (x > top) top = x; }
  for (i32 i = 0; i < options; i++) sum += option[i].chance = power_of_e(option[i].chance - top); sum = 1 / sum; for (i32 i = 0; i < options; i++) option[i].chance *= sum;
}
static void drop_options(const State *S) {       // the points; see() and find_life() come first
  i32 me = S->turn + 1; options = 0; i32 stage = stage_of(S) / 4;
  for (i32 s = 0; s < sites; s++) if (can_drop(S, s)) {
    Option *o = add_option(s); i32 own = S->own[s] != 0, h = S->height[s]; o->part[0] = PLACE(drop_cross[(own ? h : 0) * CROSSES + cross_at(s)]); o->part[1] = PLACE(drop_way[way_to(s)]); o->part[2] = PLACE(drop_edge[edge_kind[s] * 4 + stage]);
    if (!own) { o->part[3] = PLACE(drop_ring[ring_at(s)]); o->part[4] = PLACE(drop_star[star_at(s)]); o->part[5] = PLACE(drop_region[region_at(s, me)]); }
  }
}
static void size_options(const State *S, i32 s) {
  i32 have = S->reserve[S->turn], h = S->own[s] ? S->height[s] : 0, cross = h * CROSSES + cross_at(s), region = h ? -1 : region_at(s, S->turn + 1), st = h * 16 + stage_of(S); options = 0;
  for (i32 k = 1; k <= have && k <= TALLEST - h; k++) { Option *o = add_option(k); o->part[0] = PLACE(size_cross[k - 1][cross]); o->part[1] = PLACE(size_stage[k - 1][st]); if (!h) o->part[2] = PLACE(size_region[k - 1][region]); }
}
static void take_options(const State *S) {       // what: site * 8 + pieces, or -1 to stop
  static const u8 COMBO[5][5] = { { 0 }, { 0, 0 }, { 0, 1, 2 }, { 0, 3, 4, 5 }, { 0, 6, 7, 8, 9 } }; options = 0; Option *o = add_option(-1); o->part[0] = PLACE(stop[(S->dropped == NOTHING) * 32 + S->passes * 16 + stage_of(S)]);
  i32 me = S->turn + 1, stage = stage_of(S); for (i32 s = 0; s < sites; s++) if (S->own[s] == me && s != S->dropped) {
    i32 h = S->height[s], cross = cross_at(s), ring = ring_at(s), way = way_to(s); for (i32 k = 1; k <= h; k++) { i32 c = COMBO[h][k]; o = add_option(s * 8 + k); o->part[0] = PLACE(take_cross[c][cross]); o->part[1] = PLACE(take_ring[ring]); o->part[2] = PLACE(take_way[way]); o->part[3] = PLACE(take_stage[c * 16 + stage]); }
  }
}
static void path_options(const State *from) {    // what: the direction of the next step
  static State lifted; const State *S = from; if (!S->laid) { copy_position(&lifted, S); lift(&lifted); S = &lifted; } if (stale) find_life(S); see(S, S->turn + 1); last_site = S->last;
  options = 0; for (i32 d = 0; d < 4; d++) { i32 t = near[S->at][d]; if (t < 0 || !may_sow(S, t, S->hand, S->laid)) continue; Option *o = add_option(d); o->part[0] = PLACE(path_cross[S->hand - 1][tall[t] * CROSSES + cross_at(t)]); o->part[1] = PLACE(path_ring[ring_at(t)]); o->part[2] = PLACE(path_way[way_to(t)]); if (!S->own[t]) o->part[3] = PLACE(path_region[region_at(t, S->turn + 1)]); }
}

// ---------------------------------------------------------------- who is ahead?
enum { VALUE_PARTS = SITES * 5 + 4 }; static u32 value_part[VALUE_PARTS]; static i32 value_parts;      // seen by the player to move
static i32 bucket(i32 n) { return n < 3 ? n - 1 : n < 5 ? 2 : n < 9 ? 3 : n < 17 ? 4 : 5; }      // of a size
static i32 find_life_parts(const State *S, i32 me, i32 n) {
  static u8 widest[SITES]; for (i32 p = 0; p < parts; p++) widest[p] = 0;      // of a group: the largest region that keeps it alive
  for (i32 p = 0; p < parts; p++) if (!part_own[p]) {
    i32 b = bucket(part_at[p + 1] - part_at[p]), a = meets[p][me], c = meets[p][3 - me]; value_part[n++] = PLACE(region_life[(b * 4 + (a > 3 ? 3 : a)) * 4 + (c > 3 ? 3 : c)]);
    if (a > 1 || c > 1) for (i32 g = 0; g < parts; g++) if (met[p][g] == met_now && meets[p][part_own[g]] > 1 && b > widest[g]) widest[g] = b;
  }
  for (i32 g = 0; g < parts; g++) if (part_own[g]) { i32 o = part_own[g], l = !S->split[o - 1] ? 4 : links[g] > 3 ? 3 : links[g]; i32 k = (((o != me) * 5 + l) * 6 + bucket(part_at[g + 1] - part_at[g])) * 6 + widest[g]; value_part[n++] = PLACE(group_life[k]); } return n;
}
static void find_value_parts(const State *S) {
  i32 me = S->turn + 1, n = 0, a[3]; see(S, me); if (stale) find_life(S);
  for (i32 s = 0; s < sites; s++) { i32 c = color[s] - 1; value_part[n++] = PLACE(site_ring[c * RINGS + ring_at(s)]); value_part[n++] = PLACE(site_star[c * RINGS + star_at(s)]); value_part[n++] = PLACE(site_cross[tall[s] * CROSSES + cross_at(s)]); value_part[n++] = PLACE(site_edge[c * EDGES + edge_kind[s]]); }
  value_part[n++] = PLACE(reserves[S->reserve[S->turn] * 48 / each]); value_part[n++] = PLACE(reserves[49 + S->reserve[S->turn ^ 1] * 48 / each]); value_part[n++] = PLACE(phase[S->turn * 8 + (S->source >= 0 ? 3 + S->hand : S->dropped >= 0 ? 1 : S->dropped == NOTHING ? 2 : 0)]);
  a[1] = a[2] = 0; for (i32 p = 0; p < parts; p++) { i32 c = part_own[p], k = part_at[p + 1] - part_at[p]; if (!c) c = touched[p][1] && !touched[p][2] ? 1 : touched[p][2] && !touched[p][1] ? 2 : 0; if (c) a[c] += k; } i32 d = a[me] - a[3 - me]; d = d < -20 ? -20 : d > 20 ? 20 : d; value_part[n++] = PLACE(lead[d + 20]);
  value_parts = find_life_parts(S, me, n);
}
static f32 value_of(const State *S) { find_value_parts(S); f32 x = 0; const f32 *all = (const f32 *)w; for (i32 i = 0; i < value_parts; i++) x += all[value_part[i]]; return squash(x); }      // the chance of the player to move

// ---------------------------------------------------------------- the tree
typedef struct { Move move; f32 prior, games, wins; i32 next : 28; u32 over : 4; } Child;       // wins: of the player who makes the move; over: who wins, if that is certain (3: a draw)
typedef struct { i32 first; u16 count, open; f32 visits, wins; i8 who, solved; } Node;      // open: only so many moves count so far, the last of them has not been tried; the others are less likely. solved: the player who can force a win, or 0
enum { CHILDREN = 12 << 20, NODES = 1 << 19 };
static Child *child; static Node *node; static i32 child_count, node_count; static u64 games;
static Move found[MOVES]; static f32 found_prior[MOVES]; static i32 found_count;
static void add_found(Move m, f32 p) { found[found_count] = m; found_prior[found_count++] = p; }
static void find_moves(const State *S) {         // the next steps, and how likely the policy finds them. A few drops may be illegal; none at all: a path that leads nowhere
  i32 me = S->turn + 1; found_count = 0; last_site = S->last;
  if (S->source >= 0) { stale = 1; path_options(S); weigh_options(SOFT); for (i32 i = 0; i < options; i++) add_found(MOVE(STEP, 0, option[i].what), option[i].chance); }
  else if (S->dropped != NOT_YET) { see(S, me); take_options(S); weigh_options(SOFT); for (i32 i = 0; i < options; i++) { i32 x = option[i].what; add_found(x < 0 ? MOVE(DONE, 0, 0) : MOVE(CHOOSE, x / 8, x % 8), option[i].chance); } }
  else {
    static i32 site_[SITES]; static f32 chance[SITES]; i32 n = 0;
    if (S->reserve[me - 1]) { stale = 1; find_life(S); see(S, me); drop_options(S); weigh_options(SOFT); n = options; for (i32 i = 0; i < n; i++) { site_[i] = option[i].what; chance[i] = option[i].chance; } }
    for (i32 i = 0; i < n; i++) {
      if (chance[i] < .0005f) { i32 s = site_[i], most = TALLEST - (S->own[s] ? S->height[s] : 0); if (most > S->reserve[me - 1]) most = S->reserve[me - 1]; for (i32 k = 1; k <= most; k++) add_found(MOVE(DROP, s, k), chance[i] / most); continue; }      // hardly worth a thought
      size_options(S, site_[i]); weigh_options(SOFT); for (i32 k = 0; k < options; k++) add_found(MOVE(DROP, site_[i], option[k].what), chance[i] * option[k].chance); }
    if (!found_count) add_found(MOVE(NO_DROP, 0, 0), 1);
  }
  stale = 1;
}
static u8 *kept_position; static i32 packed;     // the position of each node, two sites in a byte
static i32 tail_size(void) { return sizeof(State) - offsetof(State, reserve) + (sites + 63) / 64 * 8; }
static void pack(const State *S, u8 *to) {
  for (i32 s = 0; s < sites; s += 2) *to++ = S->own[s] * 5 + S->height[s] | (s + 1 < sites ? S->own[s + 1] * 5 + S->height[s + 1] : 0) << 4;
  i32 n = sizeof(State) - offsetof(State, reserve); memcpy(to, S->reserve, n); memcpy(to + n, S->closed, (sites + 63) / 64 * 8);
}
static void unpack(State *S, const u8 *from) {
  static const u8 OWN[16] = { 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 0 }, HEIGHT[16] = { 0, 1, 2, 3, 4, 0, 1, 2, 3, 4, 0, 1, 2, 3, 4, 0 };
  for (i32 s = 0; s < sites; s += 2) { i32 v = *from++; S->own[s] = OWN[v & 15]; S->height[s] = HEIGHT[v & 15]; if (s + 1 < sites) { S->own[s + 1] = OWN[v >> 4]; S->height[s + 1] = HEIGHT[v >> 4]; } }
  i32 n = sizeof(State) - offsetof(State, reserve); memcpy(S->reserve, from, n); memset(S->closed, 0, sizeof S->closed); memcpy(S->closed, from + n, (sites + 63) / 64 * 8);
}
static f32 result_for(i32 over, i32 who) { return over == 3 ? .5f : over == who + 1; }
static void solve(Node *t) {
  if (t->solved) return; i32 all = 0; for (i32 i = 0; i < t->count; i++) { i32 o = child[t->first + i].over; if (o == t->who + 1) { t->solved = o; return; } if (o != 2 - t->who) all = 1; } if (!all) t->solved = 2 - t->who;
}
static void open_next(Node *t) {                 // the likeliest of the moves that are left
  if (t->open == t->count) return; Child *c = child + t->first; i32 k = t->open; for (i32 i = k + 1; i < t->count; i++) if (c[i].prior > c[k].prior) k = i; Child x = c[k]; c[k] = c[t->open]; c[t->open++] = x;
}
static i32 new_node(const State *S) {            // or -1, if there is no room
  if (node_count == NODES || child_count + MOVES > CHILDREN) return -1; find_moves(S); Node *t = &node[node_count]; *t = (Node){ child_count, found_count, 0, 0, 0, S->turn, 0 }; pack(S, kept_position + (u64)node_count * packed);
  for (i32 i = 0; i < found_count; i++) child[child_count + i] = (Child){ found[i], found_prior[i], 0, 0, 0, 0 }; child_count += found_count; if (found_count) open_next(t); else solve(t); return node_count++;
}
static void drop_out(Node *t) {                  // the newest open move turned out to be illegal, and so are all drops on that point
  Child *c = child + t->first; i32 s = SITE(c[--t->open].move), n = t->open; for (i32 i = n; i < t->count; i++) if (SITE(c[i].move) != s) c[n++] = c[i]; t->count = n;
  if (!n) { c[0] = (Child){ MOVE(NO_DROP, 0, 0), 1, 0, 0, 0, 0 }; t->count = 1; } open_next(t);
}
static i32 pick_child(const Node *t) {
  f32 base = t->visits > 0 ? t->wins / t->visits - FIRST : .5f, k = PUCT * square_root(t->visits + 1), top = -1e9f; i32 best = 0; const Child *c = child + t->first;
  for (i32 i = 0; i < t->open; i++) { f32 v = (c[i].over ? result_for(c[i].over, t->who) * 2 - .5f : c[i].games > 0 ? c[i].wins / c[i].games : base) + k * c[i].prior / (1 + c[i].games); if (v > top) { top = v; best = i; } } return best;
}
static void one_game(void) {
  static i32 path[4000], at[4000]; State S; i32 depth = 0, t = 0, news = 0; f32 r;
  for (;;) {
    Node *n = &node[t]; path[depth] = t; if (n->solved) { r = result_for(n->solved, 0); at[depth++] = -1; news = 1; break; }
    i32 i = n->first + pick_child(n); Child *c = &child[i]; if (c->over) { at[depth++] = i; r = result_for(c->over, 0); break; } if (c->next && depth < 3990) { at[depth++] = i; t = c->next; continue; }
    unpack(&S, kept_position + (u64)t * packed); stale = 1; play(&S, c->move);
    if (KIND(c->move) == DROP && !c->games && S.own[SITE(c->move)] != n->who + 1) { drop_out(n); continue; } at[depth++] = i; if (c->games == 0) open_next(n);
    if (S.over) { c->over = S.over; r = result_for(S.over, 0); news = 1; break; }
    i32 k = c->games > 0 ? new_node(&S) : -1; if (k < 0) { r = value_of(&S); if (S.turn) r = 1 - r; break; }        // the first visit only values a position, the second one makes its node
    c->next = k; node[k].visits = 1; f32 x = c->wins / c->games; node[k].wins = S.turn == n->who ? x : 1 - x; t = k;
  }
  games++; for (i32 d = depth - 1; d >= 0; d--) {
    Node *n = &node[path[d]]; f32 x = n->who ? 1 - r : r; n->visits++; n->wins += x; if (at[d] < 0) continue; Child *c = &child[at[d]]; c->games++; c->wins += x;
    if (news) { if (c->next) c->over = node[c->next].solved; if (c->over) solve(n); news = n->solved; }
  }
}
static i32 best_move(const Node *t) {            // among those that were tried: others may even be illegal
  i32 best = 0; f32 top = -2; for (i32 i = 0; i < t->open; i++) { const Child *c = &child[t->first + i]; f32 v = c->over ? result_for(c->over, t->who) == 1 ? 1e9f : -.5f : c->games > 0 ? c->games + c->prior * .1f : -1; if (v > top) { top = v; best = i; } } return t->first + best;
}
static f64 deadline;
static void start_tree(const State *S) { node_count = child_count = 0; games = 0; new_node(S); }
static i32 make_room(void) { packed = (sites + 1) / 2 + tail_size() + 3 & ~3; if (!kept_position) kept_position = take(packed * NODES, 0x60000000u); if (!child) child = take(sizeof(Child) * CHILDREN, 0x60000000u); if (!node) node = take(sizeof(Node) * NODES, 0x60000000u); return kept_position && child && node; }
static Move whole_path(const State *S) {         // the best path in the tree, as one move; or the end of the turn
  static Move list[200]; State T; copy_position(&T, S); i32 t = 0, laid = 0; u32 code = 0; stale = 1; if (node[0].solved == 2 - S->turn) { i32 n = list_moves(S, list); return list[n > 1 ? below(n - 1) : 0]; }
  while (laid < S->hand) {
    i32 d = -1; if (t >= 0) { Node *n = &node[t]; if (!n->count) break; i32 b = best_move(n); if (child[b].over == 2 - S->turn) break; d = PIECES(child[b].move); t = child[b].next ? child[b].next : -1; }
    else { path_options(&T); if (!options) break; weigh_options(1); i32 b = 0; for (i32 i = 1; i < options; i++) if (option[i].chance > option[b].chance) b = i; d = option[b].what; }
    code |= (u32)d << 2 * laid++; sow_step(&T, d);
  }
  if (laid == S->hand) return MOVE(SOW, S->source, code); stale = 1; i32 n = list_moves(S, list); return list[n > 1 ? below(n - 1) : 0];
}
static Move think(const State *S, i32 most) {    // until the deadline, or for so many games
  start_tree(S); if (S->source >= 0 || node[0].count > 1) for (i32 i = 0; i < most && !node[0].solved; i++) { one_game(); if (!(i & 7) && now() > deadline) break; } return S->source >= 0 ? whole_path(S) : child[best_move(&node[0])].move;
}

// ---------------------------------------------------------------- the player
#ifndef TRAIN
#include "spora_weights.h"
static State asked; static Move listed[MOVES]; static i32 ready; static char *long_text;
static i32 digit(const char **s) { i32 c = *(*s)++; return c - 35 - (c > 63) - (c > 92); }
static u32 next_number(const char **s) { u32 n = 0, k = 1; for (;;) { i32 d = digit(s); if (d < 45) return n + k * d; n += k * (d - 45); k *= 45; } }
static void read_weights(f32 *to, const char *s) { while (*s) if (*s == ' ') { s++; to += next_number(&s); } else { u32 n = next_number(&s); *to++ = (n & 1 ? -(i32)(n + 1 >> 1) : (i32)(n >> 1)) * .001f; } }
static void prepare(void) {                      // tables for this board, and the weights from their text. Boards from 11x11 on have a value of their own, learned on 13x13
  static Weights learned; static i32 large; ready = 1; set_board(width, each); set_patterns(); if (!w) { w = &learned; read_weights((f32 *)w, WEIGHT_TEXT); } if (large == (width > 10)) return;
  large = !large; f32 *from = learned.site_ring; memset(from, 0, sizeof learned - offsetof(Weights, site_ring)); if (large) read_weights(from, LARGE_TEXT); else { memset(w, 0, sizeof learned); read_weights((f32 *)w, WEIGHT_TEXT); }
}
static void out_site(i32 s) { out_char('('); out_int(s % width); out_char(' '); out_int(s / width); out_char(')'); }
static void out_move(const State *S, Move m) {
  i32 s = SITE(m); switch (KIND(m)) {
    case DROP: case CHOOSE: out_site(s); out_char(' '); out_int(PIECES(m)); break; case NO_DROP: out(":no-drop"); break; case DONE: out(":done"); break;
    default: for (i32 i = 0, at = S->source; i < S->hand; i++) { at = near[at][m >> 2 * i & 3]; if (i) out_char(' '); out_site(at); }
  }
}
static const char *read_request(void) {          // plays the moves in the buffer; returns the reason if that fails
  if (!ready) prepare(); first_position(&asked); const char *s = in_text; if (!s) return "there is no request";
  while ((s = next_line(s)) && *s) {
    if (asked.over) return "the game is over"; i32 n = list_moves(&asked, listed), k = 0; for (; k < n; k++) { out_start(); out_move(&asked, listed[k]); if (starts(s, out_text) && (s[out_len] == '\n' || !s[out_len])) break; }
    if (k == n) return "a move of the game is not legal"; stale = 1; play(&asked, listed[k]);
  } return 0;
}
const char *EXPORT(info)(void) { return "api 1\nname Spora\nabout Monte Carlo tree search, guided by patterns that it learned from its own games.\ngame spora\nplayers Black White\nsites *\nmoves *"; }
static const char *last_after(const char *text, const char *word, const char *found) { for (const char *s = text; *s; s++) if (*s == '(' && starts(s, word)) found = s; return found; }
const char *EXPORT(load)(void) {                 // the size of the board from line 3; how many pieces, and komi, from the last script
  const char *s = in_text; i32 n = 0, pieces = 48; for (i32 i = 0; i < 2 && s; i++) s = next_line(s); if (!s || !next_int(s, &n)) return "the description of the game has no number of sites";
  i32 size = 1; while (size * size < n) size++; if (size * size != n || size < 3 || size > 25) return "it plays Spora on square boards of up to 25x25";
  for (i32 i = 0; i < 2 && s; i++) s = next_line(s); const char *game = s ? last_after(s, "(game ", 0) : 0; komi = 3.5f;
  if (game) { const char *d = last_after(game, "(def pieces-each ", 0); i32 v; if (d && next_int(d, &v)) pieces = v; if ((d = last_after(game, "(def komi ", 0))) { const char *e = next_int(d, &v); if (e) { komi = v; if (*e == '.') { f32 p = .1f; for (e++; *e >= '0' && *e <= '9'; e++, p *= .1f) komi += (*e - '0') * p; } } } }
  if (pieces < 1 || pieces > 9999) return "a number of pieces that it cannot play with"; set_board(size, pieces); prepare(); return "";
}
const char *EXPORT(legal)(void) {
  if (read_request() || asked.over) return ""; stale = 1; i32 n = list_moves(&asked, listed); if (!long_text) long_text = take(MOVES * 40, 0xffffffffu); char *o = long_text;
  for (i32 i = 0; i < n; i++) { if (i) *o++ = '\n'; out_start(); out_move(&asked, listed[i]); memcpy(o, out_text, out_len); o += out_len; } *o = 0; return long_text;
}
const char *EXPORT(choose)(f64 ms, i32 seed) {
  f64 start = now(); const char *no = read_request(); if (!no && asked.over) no = "the game is over"; if (no) { out_start(); out("? "); out(no); return out_text; }
  seed_rng(seed); if (!make_room()) return "? there is not enough memory"; stale = 1; i32 n = list_moves(&asked, listed); Move m = listed[0];
  if (n > 1) {
    f64 spare = ms * .05; deadline = start + ms - (spare < 5 ? 5 : spare > 100 ? 100 : spare); m = think(&asked, 1 << 30); stale = 1; n = list_moves(&asked, listed); i32 k = 0; while (k < n && listed[k] != m) k++; if (k == n) m = listed[0]; const Node *t = &node[0]; f32 v = t->visits > 0 ? t->wins / t->visits : .5f;
    out_start(); if (t->solved) out(t->solved == t->who + 1 ? "wins; " : "a lost position, if the opponent finds everything; "); else { out_fixed(100 * v, 0); out("% wins, "); } out_count(games); out(" positions, "); out_move(&asked, m); out_report();
  }
  out_start(); out_move(&asked, m); return out_text;
}
#endif
