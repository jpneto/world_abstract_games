// A player for Bluestone with sides of 2 to 9: Monte Carlo tree search, guided by what it learned from its own games.
//
// Each stone is a step of its own in the tree. Random games fill the board and answer cuts into bridges; at the end, groups that touch too few
// blue stones go to those around them. Patterns of the stones around a point (the policy, learned by bluestone_train.c) say which points come first.
#include "player.h"
#include "bluestone_rules.h"
SETTING(PUCT, .6f)        // how strongly the search looks first at points that the policy likes
SETTING(FIRST, 0)         // a point nobody has tried is expected to be this much worse than its position
SETTING(RAVE, 300)        // so many games of a point count as much as what other games say about a stone there
SETTING(BRIDGE, 1)        // random games answer cuts into bridges
SETTING(CHOICE, 3)        // random games take the best looking of so many random points
SETTING(SOFT, 1)          // below 1, the policy is less sure
SETTING(OPEN, 4)          // a position gets its own node after so many games
// ---------------------------------------------------------------- patterns
// Seen by the player to move: a point is empty, mine, theirs or blue. Patterns that are turned or mirrored count as the same.
static u16 six_id[1 << 12]; static i32 sixes;                    // six points around, 2 bits each
static i16 beyond[POINTS][6], bridge[POINTS][6];                 // two steps straight on; and where a bridge past the neighbors d and d + 1 leads
static u8 apart[POINTS][POINTS];                                 // how two points lie: 1 neighbors, 2 a bridge, 3 two steps straight on, then 4 for three steps, 5 for four, 0 for more
static u8 spot[POINTS];                                          // the ring, seen from the rim, and how far from the corner
enum { SPOTS = 5 * 5 };
static i32 other_neighbor(i32 a, i32 b, i32 not_) { for (i32 i = 0; i < 6; i++) for (i32 j = 0; j < 6; j++) if (near[a][i] == near[b][j] && near[a][i] != points && near[a][i] != not_) return near[a][i]; return points; }
static void set_patterns(void) {
  if (!sixes) { for (i32 c = 0; c < 4096; c++) six_id[c] = 65535; for (i32 c = 0; c < 4096; c++) if (six_id[c] == 65535) { u32 v = c; for (i32 m = 0; m < 2; m++) { for (i32 r = 0; r < 6; r++) { six_id[v] = sixes; v = v >> 2 | (v & 3) << 10; } u32 x = 0; for (i32 i = 0; i < 6; i++) x |= (v >> 2 * i & 3) << 2 * (5 - i); v = x; } sixes++; } }
  for (i32 s = 0; s < points; s++) {
    i32 n = near_count[s], o = place_of[s] % (ring_of[s] ? ring_of[s] : 1), r = side - ring_of[s]; if (ring_of[s] - o < o) o = ring_of[s] - o; spot[s] = (r > 4 ? 4 : r) * 5 + (o > 4 ? 4 : o);
    for (i32 d = 0; d < 6; d++) {
      i32 a = near[s][d], b = near[s][d + 1 < n ? d + 1 : 0]; bridge[s][d] = beyond[s][d] = points; if (d >= n || a == points) continue; if (b != points) bridge[s][d] = other_neighbor(a, b, s);
      i32 m = near_count[a], k = 0; while (near[a][k] != s) k++; beyond[s][d] = near[a][(k + m / 2) % m];
    }
  }
  for (i32 s = 0; s < points; s++) { i16 todo[POINTS]; u8 far[POINTS]; memset(far, 255, points); i32 n = 0; todo[n++] = s; far[s] = 0; for (i32 k = 0; k < n; k++) for (i32 d = 0; d < near_count[todo[k]]; d++) { i32 t = near[todo[k]][d]; if (t < points && far[t] == 255) { far[t] = far[todo[k]] + 1; todo[n++] = t; } }
    for (i32 t = 0; t < points; t++) { i32 f = far[t]; apart[s][t] = f < 2 ? f : f == 2 ? 3 : f < 5 ? f + 1 : 0; } }
  for (i32 s = 0; s < points; s++) for (i32 d = 0; d < 6; d++) if (bridge[s][d] < points && apart[s][bridge[s][d]] == 3) apart[s][bridge[s][d]] = 2;
}
static u8 color[POINTS + 1]; enum { MINE = 1, THEIRS = 2 };      // 0 empty, 3 blue
static i16 group_of[POINTS]; static u64 group_blue[POINTS];

// ---------------------------------------------------------------- weights
enum { SIXES = 430, PARTS = 16 };
typedef struct {
  f32 ring[2][3][SIXES], jump[SIXES], far[SIXES], ring_jump[SIXES][16], sector[1024], place[4][SPOTS], reply[2][3][6], reply_ring[6][SIXES], own[2][8 * 8], theirs[8 * 8], best[4][64], nothing, light[3][SIXES];
} Weights;                                                       // light: for random games
static Weights *w;
static f32 power_of_e(f32 x) { if (x < -40) x = -40; if (x > 40) x = 40; x *= 1.442695f; i32 e = (i32)(x + 100) - 100; x -= e; union { u32 i; f32 f; } u = { (u32)(e + 127) << 23 }; return u.f * (1 + x * (.6951f + x * (.2262f + x * .0787f))); }
#define PLACE(f) ((u32)(&w->f - (f32 *)w))
typedef struct { u32 part[PARTS]; i32 what; f32 chance; } Option;
static Option option[POINTS + 1]; static i32 options;
static i32 grade(u64 b) { static const u8 G[46] = { 1, 2, 3, 4, 5, 5, 6, 6, 6, 7 }; i32 n = bits_in(b); return n > 9 ? 7 : G[n]; }      // of how many blue stones a group touches: 1 to 7
static void find_options(const State *S, const i16 *move, i32 n) {
  i32 me = S->turn + 1, second = S->first >= 0, room = 0; for (i32 s = 0; s < points; s++) { i32 o = S->own[s]; color[s] = !o ? 0 : o == me ? MINE : THEIRS; room += !o; group_of[s] = -1; } color[points] = 3; i32 stage = room * 4 / (points + 1);
  i32 best[3] = { 0, 0, 0 }; for (i32 s = 0; s < points; s++) if (color[s] && group_of[s] < 0) { static i16 todo[POINTS]; i32 m = 0; u64 b = 0; todo[m++] = s; group_of[s] = s; for (i32 k = 0; k < m; k++) { b |= blue_at[todo[k]]; for (i32 d = 0; d < 6; d++) { i32 t = near[todo[k]][d]; if (t < points && group_of[t] < 0 && color[t] == color[s]) { group_of[t] = s; todo[m++] = t; } } } group_blue[s] = b; if (bits_in(b) > best[color[s]]) best[color[s]] = bits_in(b); }
  i32 a0 = second ? S->first : -1, l[3], k = 0; for (i32 i = 0; i < 4 && k < 2; i++) { i32 s = S->last[i]; if (s >= 0 && color[s] == THEIRS) l[k++] = s; } while (k < 2) l[k++] = -1; l[2] = second ? a0 : S->last[2] >= 0 && color[S->last[2]] == MINE ? S->last[2] : -1;
  options = n; for (i32 i = 0; i < n; i++) {
    Option *o = &option[i]; i32 s = o->what = move[i], q = 0; if (s < 0) { for (i32 j = 0; j < PARTS; j++) o->part[j] = PLACE(nothing); continue; }
    u32 r = 0, j = 0, f = 0; for (i32 d = 0; d < 6; d++) { r |= color[near[s][d]] << 2 * d; j |= color[bridge[s][d]] << 2 * d; f |= color[beyond[s][d]] << 2 * d; }
    i32 id = six_id[r], rows = side - ring_of[s]; o->part[q++] = PLACE(ring[second][rows > 2 ? 2 : rows][id]); o->part[q++] = PLACE(jump[six_id[j]]); o->part[q++] = PLACE(far[six_id[f]]);
    i32 mine = 0, theirs = 0; for (i32 d = 0; d < 6; d++) { mine += (j >> 2 * d & 3) == MINE; theirs += (j >> 2 * d & 3) == THEIRS; } o->part[q++] = PLACE(ring_jump[id][(mine > 3 ? 3 : mine) * 4 + (theirs > 3 ? 3 : theirs)]);
    for (i32 d = 0; d < 6; d++) { i32 e = d < 5 ? d + 1 : 0, a = color[near[s][d]], b = color[near[s][e]], x = color[beyond[s][d]], y = color[beyond[s][e]]; if (a > b || a == b && x > y) { i32 z = a; a = b; b = z; z = x; x = y; y = z; } o->part[q++] = PLACE(sector[(((a * 4 + b) * 4 + color[bridge[s][d]]) * 4 + x) * 4 + y]); }
    o->part[q++] = PLACE(place[stage][spot[s]]); i32 near_ = 0; for (i32 z = 0; z < 2; z++) { i32 v = l[z] < 0 ? 0 : apart[s][l[z]]; if (v && (!near_ || v < near_)) near_ = v; } o->part[q++] = PLACE(reply_ring[near_][id]); o->part[q++] = PLACE(reply[second][2][l[2] < 0 ? 0 : apart[s][l[2]]]);
    u64 all[3] = { 0, blue_at[s], blue_at[s] }; i32 top[3] = { 0, 0, 0 }; for (i32 d = 0; d < 6; d++) { i32 t = near[s][d]; if (t == points || !color[t]) continue; u64 b = group_blue[group_of[t]]; i32 c = color[t]; all[c] |= b; i32 v = grade(b); if (v > top[c]) top[c] = v; }
    i32 was = bits_in(all[MINE]), gain = grade(all[MINE]); o->part[q++] = PLACE(own[second][top[MINE] * 8 + gain]); o->part[q++] = PLACE(theirs[top[THEIRS] * 8 + grade(all[THEIRS])]);
    i32 lead = was - best[MINE], other = bits_in(all[THEIRS]) - best[THEIRS]; lead = lead < -3 ? 0 : lead > 4 ? 7 : lead + 3; other = other < -3 ? 0 : other > 4 ? 7 : other + 3; o->part[q++] = PLACE(best[stage][lead * 8 + other]);
  }
}
static void weigh_options(f32 heat) {            // turns the sums into chances
  const f32 *all = (const f32 *)w; f32 top = -1e9f, sum = 0; for (i32 i = 0; i < options; i++) { Option *o = &option[i]; f32 x = 0; for (i32 k = 0; k < PARTS; k++) x += all[o->part[k]]; o->chance = x *= heat; if (x > top) top = x; }
  for (i32 i = 0; i < options; i++) sum += option[i].chance = power_of_e(option[i].chance - top); sum = 1 / sum; for (i32 i = 0; i < options; i++) option[i].chance *= sum;
}
static void weigh_moves(const State *S, const i16 *move, i32 n, f32 *chance) { find_options(S, move, n); weigh_options(SOFT); for (i32 i = 0; i < n; i++) chance[i] = option[i].chance; }

// ---------------------------------------------------------------- random games
static f32 look[2][3][1 << 12]; static u8 row_of[POINTS], back[POINTS][6];       // for each player: how good a point looks, by the six points around it. back: which neighbor of its neighbor a point is
static u8 answer[2][1 << 12];                     // for each player, which of the points around a new stone of the opponent is the other half of a bridge that it cut: a bit for each
static void set_looks(void) {                    // after a change of the weights
  for (i32 c = 0; c < 4096; c++) { i32 x = 0; for (i32 i = 0; i < 6; i++) { i32 v = c >> 2 * i & 3; x |= (v == 1 || v == 2 ? 3 - v : v) << 2 * i; } for (i32 r = 0; r < 3; r++) { look[0][r][c] = w->light[r][six_id[c]]; look[1][r][c] = w->light[r][six_id[x]]; }
    for (i32 me = 1; me < 3; me++) { i32 bits = 0; for (i32 i = 0; i < 6; i++) { i32 a = c >> 2 * (i ? i - 1 : 5) & 3, b = c >> 2 * (i < 5 ? i + 1 : 0) & 3; if (!(c >> 2 * i & 3) && (a == me && (b == me || b == BLUE) || a == BLUE && b == me)) bits |= 1 << i; } answer[me - 1][c] = bits; } }
}
static u8 filled[POINTS + 1], played_by[POINTS + 1];             // the board at the end; and who placed a stone there, before captures
static i16 before[POINTS][6]; static i32 before_count[POINTS];
static void set_random_games(void) { for (i32 s = 0; s < points; s++) { i32 n = 0; for (i32 d = 0; d < near_count[s]; d++) if (near[s][d] < s) before[s][n++] = near[s][d]; before_count[s] = n; row_of[s] = side - ring_of[s] > 2 ? 2 : side - ring_of[s]; for (i32 d = 0; d < 6; d++) { i32 a = near[s][d], k = 0; if (a < points) { while (near[a][k] != s) k++; back[s][d] = k; } } } }
static i32 judge(void) {                         // who has won the full board in `filled`; groups with too few blue stones are taken over by their neighbors
  static i16 up[POINTS], from[POINTS * 3], to[POINTS * 3]; static u64 blue[POINTS]; i32 dead = 0, borders = 0;
  #define TOP(x) ({ i32 r_ = (x); while (up[r_] != r_) { up[r_] = up[up[r_]]; r_ = up[r_]; } r_; })
  for (i32 s = 0; s < points; s++) {
    i32 c = filled[s], b = s, n = before_count[s]; up[s] = s; blue[s] = blue_at[s];
    for (i32 k = 0; k < n; k++) { i32 t = before[s][k]; if (filled[t] != c) { from[borders] = s; to[borders++] = t; continue; } i32 a = TOP(t); if (a != b) { if (a > b) { i32 z = a; a = b; b = z; } up[b] = a; blue[a] |= blue[b]; b = a; } }
  }
  for (i32 s = 0; s < points; s++) dead += up[s] == s && bits_in(blue[s]) < ENOUGH;
  for (i32 force = 0, was = -1; dead && force < 3; force += dead == was) {
    i32 left = 0; was = dead; for (i32 i = 0; i < borders; i++) {
      i32 a = TOP(from[i]), b = TOP(to[i]); if (a == b) continue; i32 x = bits_in(blue[a]) < ENOUGH, y = bits_in(blue[b]) < ENOUGH, same = filled[a] == filled[b];
      if (!same && (!(x | y) || x & y && force < 2)) { from[left] = a; to[left++] = b; continue; } if (x) { i32 z = a; a = b; b = z; } up[b] = a; blue[a] |= blue[b]; dead -= x + y - (bits_in(blue[a]) < ENOUGH);       // b joins a, and takes its color
    } borders = left;
  }
  i32 more[64] = { 0 }, top = 0; for (i32 s = 0; s < points; s++) if (up[s] == s) { i32 v = bits_in(blue[s]); more[v] += filled[s] == BLACK ? 1 : -1; if (v > top) top = v; }
  for (; top > 0; top--) if (more[top]) return more[top] > 0 ? 1 : 2; return 3;
}
static i32 random_game(const State *S) {
  if (S->over) { memset(played_by, 0, points); return S->over; }
  i16 todo[POINTS], at[POINTS]; u16 code[POINTS + 1]; i32 n = 0, choice = CHOICE; memcpy(filled, S->own, points + 1); for (i32 s = 0; s < points; s++) { if (!filled[s]) { at[s] = n; todo[n++] = s; } u32 c = 0; for (i32 d = 0; d < 6; d++) c |= filled[near[s][d]] << 2 * d; code[s] = c; }
  i32 me = S->turn + 1, left = S->first >= 0 || S->opening ? 1 : 2, new_[2], news = 0; if (S->first < 0) for (i32 i = 0; i < 2; i++) { i32 s = S->last[i]; if (s >= 0 && filled[s] == 3 - me) new_[news++] = s; } i32 mine[2], mines = 0; if (S->first >= 0) mine[mines++] = S->first;
  while (n) {
    i32 s = -1; if (BRIDGE > 0) while (news && s < 0) {          // the other half of a bridge that the last turn cut
      i32 t = new_[--news], bits = answer[me - 1][code[t]]; if (bits & bits - 1 && rnd() & 1) bits &= bits - 1; if (bits) s = near[t][__builtin_ctz(bits)];
    }
    if (s < 0) { rnd(); u64 dice = rng; s = todo[(dice >> 48) * n >> 16]; const f32 (*l)[1 << 12] = look[me - 1]; f32 v = l[row_of[s]][code[s]]; for (i32 i = 1; i < choice; i++) { dice <<= 16; i32 z = todo[(dice >> 48) * n >> 16]; f32 x = l[row_of[z]][code[z]]; if (x > v) { v = x; s = z; } } } i32 k = at[s], z = todo[--n]; todo[k] = z; at[z] = k; filled[s] = me; mine[mines++] = s; for (i32 d = 0; d < 6; d++) { i32 a = near[s][d]; code[a] |= me << 2 * back[s][d]; }
    if (!--left) { me = 3 - me; left = 2; news = mines; for (i32 i = 0; i < mines; i++) new_[i] = mine[i]; mines = 0; }
  }
  memcpy(played_by, filled, points); return judge();
}

// ---------------------------------------------------------------- the tree
typedef struct { u64 key; i32 first; i32 slot; i16 count; u8 who, over; f32 visits, wins; } Node;          // wins: of the player to move
enum { NODES = 1 << 18, CHILDREN = 8 << 20, TABLE = 1 << 19 };
static Node *node; static i32 node_count, child_count, *table; static u64 games;
static i16 *move_of; static i32 *next_of; static f32 *prior_of, *games_of, *wins_of, *seen_of, *good_of;           // of the children. seen, good: games with a stone of that player there, now or later, and those that were won
static u64 zobrist[POINTS][3], turn_key; static void set_keys(void) { u64 keep = rng; rng = 88172645463325252ull; for (i32 s = 0; s < POINTS; s++) for (i32 c = 0; c < 3; c++) zobrist[s][c] = (u64)rnd() << 32 | rnd(); turn_key = (u64)rnd() << 32 | rnd(); rng = keep; }
static u64 key_of(const State *S) { u64 k = S->turn ? turn_key : 0; for (i32 s = 0; s < points; s++) if (S->own[s]) k ^= zobrist[s][S->own[s] - 1]; if (S->first >= 0) k ^= zobrist[S->first][2]; return k + S->passes * 0x9e3779b97f4a7c15ull + S->opening; }
static i32 make_room(void) {
  if (node) return 1; u32 most = 0xf0000000u; node = take(sizeof(Node) * NODES, most); table = take(4 * TABLE, most); move_of = take(2 * CHILDREN, most); next_of = take(4 * CHILDREN, most); prior_of = take(4 * CHILDREN, most); games_of = take(4 * CHILDREN, most); wins_of = take(4 * CHILDREN, most); seen_of = take(4 * CHILDREN, most); good_of = take(4 * CHILDREN, most); set_keys(); return node && table && good_of;
}
static i32 new_node(const State *S) {            // or the one that another order of the same stones led to; -1 if there is no room
  u64 key = key_of(S); u32 h = key & TABLE - 1; for (; table[h]; h = h + 1 & TABLE - 1) if (node[table[h]].key == key) return table[h];
  if (node_count == NODES || child_count + points + 1 > CHILDREN) return -1; i32 k = node_count++; if (!k) k = node_count++; table[h] = k; Node *t = &node[k]; *t = (Node){ key, child_count, h, 0, S->turn, S->over, 0, 0 }; if (S->over) return k;
  i16 *m = move_of + child_count; i32 n = list_stones(S, m); if (!n) { m[0] = S->first >= 0 ? STOP : PASS; n = 1; } t->count = n; i32 f = child_count; child_count += n; weigh_moves(S, m, n, prior_of + f);
  for (i32 i = f; i < f + n; i++) { next_of[i] = 0; games_of[i] = wins_of[i] = seen_of[i] = good_of[i] = 0; } return k;
}
static i32 pick_child(const Node *t) {
  static f32 v[POINTS + 1]; f32 base = t->visits > 0 ? t->wins / t->visits - FIRST : .5f, k = PUCT * square_root(t->visits + 1); i32 f = t->first, n = t->count; const f32 *restrict p = prior_of + f, *restrict g = games_of + f, *restrict x = wins_of + f, *restrict a = seen_of + f, *restrict b = good_of + f; const f32 bias = 1 / RAVE;
  for (i32 i = 0; i < n; i++) { f32 trust = a[i] / (a[i] + g[i] + g[i] * a[i] * bias + 1e-6f), q = (x[i] + base * .5f) / (g[i] + .5f), r = (b[i] + base * 5) / (a[i] + 5); v[i] = q + (r - q) * trust + k * p[i] / (1 + g[i]); }
  i32 best = 0; for (i32 i = 1; i < n; i++) if (v[i] > v[best]) best = i; return best;
}
static State root_state; static i32 root;
static void one_game(void) {
  static i32 path[1000], at[1000]; State S = root_state; i32 depth = 0, t = root;
  for (;;) {
    Node *n = &node[t]; path[depth] = t; if (n->over || depth > 900) { at[depth++] = -1; break; } i32 i = n->first + pick_child(n); at[depth++] = i; play(&S, move_of[i]);
    if (next_of[i]) { t = next_of[i]; continue; } if (games_of[i] + 1 < OPEN && !S.over) break; i32 k = new_node(&S); if (k < 0) break; next_of[i] = k; if (S.over || node[k].visits == 0) { path[depth] = k; at[depth++] = -1; break; } t = k;
  }
  i32 over = random_game(&S); games++; f32 r = over == 3 ? .5f : over == 1;
  for (i32 d = depth - 1; d >= 0; d--) {
    Node *n = &node[path[d]]; f32 x = n->who ? 1 - r : r; n->visits++; n->wins += x; if (at[d] >= 0) { games_of[at[d]]++; wins_of[at[d]] += x; i32 m = move_of[at[d]]; if (m >= 0) played_by[m] = n->who + 1; }
    i32 f = n->first, c = n->who + 1; f32 *restrict a = seen_of + f, *restrict b = good_of + f; const i16 *restrict m = move_of + f; if (m[0] >= 0) for (i32 i = 0; i < n->count; i++) { f32 on = played_by[m[i]] == c; a[i] += on; b[i] += on * x; }
  }
}
static f64 deadline;
static i32 find_node(const State *S) { u64 key = key_of(S); for (u32 h = key & TABLE - 1; table[h]; h = h + 1 & TABLE - 1) if (node[table[h]].key == key) return table[h]; return 0; }
static void forget(void) { for (i32 k = 1; k < node_count; k++) table[node[k].slot] = 0; node_count = child_count = 0; }
static i32 think(const State *S, i32 most, i32 go_on) {          // until the deadline, or for so many games; returns the child. go_on: with what is known from the last time, if there is room for more
  if (!go_on || node_count > NODES / 2 || child_count > CHILDREN / 2 || !find_node(S)) forget(); games = 0; root_state = *S; root = new_node(S); const Node *t = &node[root];
  if (t->count > 1) for (i32 i = 0; i < most; i++) { one_game(); if (!(i & 15) && now() > deadline) break; } i32 best = t->first; for (i32 i = t->first; i < t->first + t->count; i++) if (games_of[i] > games_of[best]) best = i; return best;
}

// ---------------------------------------------------------------- the player
#ifndef TRAIN
#include "bluestone_weights.h"
static i32 digit(const char **s) { i32 c = *(*s)++; return c - 35 - (c > 63) - (c > 92); }
static u32 next_number(const char **s) { u32 n = 0, k = 1; for (;;) { i32 d = digit(s); if (d < 45) return n + k * d; n += k * (d - 45); k *= 45; } }
static void prepare(i32 n) {                     // tables for this board, and the weights from their text
  static Weights learned; set_board(n); if (node) forget(); set_random_games(); set_patterns(); if (w) return; w = &learned; f32 *to = (f32 *)w; const char *s = WEIGHT_TEXT;
  while (*s) if (*s == ' ') { s++; to += next_number(&s); } else { u32 n = next_number(&s); *to++ = (n & 1 ? -(i32)(n + 1 >> 1) : (i32)(n >> 1)) * .001f; } set_looks();
}
static State asked; static i16 listed[POINTS + 2]; static char *long_text;
static void out_point(i32 s) { if (s == PASS) { out(":pass"); return; } if (s == STOP) { out(":done"); return; } out_char('('); out_int(ring_of[s]); out_char(' '); out_int(place_of[s]); out_char(')'); }
static i32 list_all(const State *S, i16 *to) { i32 n = 0; if (S->first < 0) to[n++] = PASS; n += list_stones(S, to + n); if (S->first >= 0) to[n++] = STOP; return n; }
static const char *read_request(void) {          // plays the moves in the buffer; returns the reason if that fails
  if (!side) return "load the game first"; first_position(&asked); const char *s = in_text; if (!s) return "there is no request";
  while ((s = next_line(s)) && *s) {
    if (asked.over) return "the game is over"; i32 n = list_all(&asked, listed), k = 0; for (; k < n; k++) { out_start(); out_point(listed[k]); if (starts(s, out_text) && (s[out_len] == '\n' || !s[out_len])) break; }
    if (k == n) return "a move of the game is not legal"; play(&asked, listed[k]);
  } return 0;
}
const char *EXPORT(info)(void) { return "api 1\nname Bluestone\nabout Monte Carlo tree search, guided by patterns that it learned from its own games.\ngame bluestone\nplayers Black White\nsites *\nmoves *"; }
const char *EXPORT(load)(void) {                 // the size of the board from line 3
  const char *s = in_text; i32 n = 0; for (i32 i = 0; i < 2 && s; i++) s = next_line(s); if (s) next_int(s, &n);
  for (i32 k = 2; k <= MOST_SIDE; k++) if (1 + 5 * k * (k + 1) / 2 + 5 * k == n) { prepare(k); return ""; } return "it plays Bluestone on boards with a side length of 2 to 9";
}
const char *EXPORT(legal)(void) {
  if (read_request() || asked.over) return ""; i32 n = list_all(&asked, listed); if (!long_text) long_text = take(POINTS * 12, 0xffffffffu); char *o = long_text;
  for (i32 i = 0; i < n; i++) { if (i) *o++ = '\n'; out_start(); out_point(listed[i]); memcpy(o, out_text, out_len); o += out_len; } *o = 0; return long_text;
}
const char *EXPORT(choose)(f64 ms, i32 seed) {
  f64 start = now(); const char *no = read_request(); if (!no && asked.over) no = "the game is over"; if (no) { out_start(); out("? "); out(no); return out_text; }
  seed_rng(seed); if (!make_room()) return "? there is not enough memory"; if (asked.passes == 1 && asked.first < 0 && winner(asked.own) == asked.turn + 1) return ":pass";      // that ends the game, and wins it
  f64 spare = ms * .05; deadline = start + ms - (spare < 5 ? 5 : spare > 100 ? 100 : spare); i32 c = think(&asked, 1 << 30, 1), m = move_of[c];
  if (games) { out_start(); out_fixed(games_of[c] > 0 ? 100 * wins_of[c] / games_of[c] : 50, 0); out("% wins, "); out_count(games); out(" games, "); out_point(m); out_report(); }
  out_start(); out_point(m); return out_text;
}
#endif
