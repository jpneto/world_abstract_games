// Hex on a rhombus of 3x3 to 16x16, with the swap rule. Black joins y = 0 and y = n-1, White joins x = 0 and x = n-1.
// Monte Carlo tree search with RAVE; see docs/players.md for the calls at the end.
#include "player.h"

#ifndef HEAP_LIMIT
#define HEAP_LIMIT (256u << 20)
#endif
SETTING(EXPAND, 20)       // visits to a move before it gets a node of its own
SETTING(EXPLORE, 0)       // weight of the usual term for exploration; the shared statistics explore enough
SETTING(RAVE_BIAS, .0005f)// how soon the search trusts a move's own games more than the shared ones
SETTING(PRIOR, 4)         // imaginary shared games that each move starts with
SETTING(BRIDGES, 1)       // answer an intrusion into a bridge in the random games
SETTING(FILL, 1)          // leave out dead and captured cells
SETTING(DOMINATED, 1)     // leave out moves that a neighbour makes pointless
SETTING(GUESS, 1)         // weight of the move's learned probability
SETTING(LINKS_AT, 500)    // visits to a position before the search looks for connections that cannot be stopped
SETTING(FULL_LINKS, 4)    // how many of each kind it keeps between two points
SETTING(HALF_LINKS, 8)
SETTING(LINK_WORK, 100000)// how many steps it takes at most in one position, for each colour

enum { EMPTY, BLACK, WHITE, MAXN = 16, MAXC = MAXN * MAXN, MAXP = (MAXN + 2) * (MAXN + 2) };
#define OTHER(c) (3 - (c))

// ---------------------------------------------------------------- the board
// Boards have a border of one cell: black above and below, white on the left and right. The directions go round a cell.
static i32 n, cells, stride, lanes, dir[12];     // lanes: cells, rounded up to a multiple of 8
static u16 pad_of[MAXC]; static u16 cell_of[MAXP];
static u8 blank[MAXP];

static void set_size(i32 size) {
  n = size; cells = n * n; stride = n + 2; lanes = (cells + 7) & ~7;
  i32 d[6] = { 1, stride, stride - 1, -1, -stride, 1 - stride }; for (i32 i = 0; i < 12; i++) dir[i] = d[i % 6];
  for (i32 y = -1; y <= n; y++) for (i32 x = -1; x <= n; x++) {
    i32 p = (y + 1) * stride + x + 1, in = x >= 0 && y >= 0 && x < n && y < n;
    blank[p] = in ? EMPTY : (x < 0 || x == n) && (y >= 0 && y < n) ? WHITE : x == n && y < 0 ? WHITE : BLACK;
    cell_of[p] = in ? y * n + x : MAXC - 1; if (in) pad_of[y * n + x] = p;
  }
}
static i32 winner(const u8 *b) {                 // of a full board: walk along the border between the colours, from one corner
  i32 black = 1, k = 2, bottom = (n + 1) * stride;      // the white cell beside it is black + dir[k]
  for (;;) {
    i32 t = black + dir[k + 5 - (k ? 6 : 0)];    // the cell ahead touches both: black + dir[k - 1]
    if (b[t] == BLACK) { black = t; if (t >= bottom) return BLACK; k = k == 5 ? 0 : k + 1; }
    else { if (t % stride == n + 1) return WHITE; k = k == 0 ? 5 : k - 1; }
  }
}
static i32 connected(const u8 *b, i32 c) {       // has c joined its sides?
  static u16 todo[MAXP]; static u8 seen[MAXP]; i32 m = 0; memset(seen, 0, stride * stride);
  for (i32 i = 0; i < n; i++) { i32 p = c == BLACK ? stride + 1 + i : stride * (i + 1) + 1; if (b[p] == c) { seen[p] = 1; todo[m++] = p; } }
  while (m) {
    i32 p = todo[--m]; if (c == BLACK ? p > stride * n : p % stride == n) return 1;
    for (i32 k = 0; k < 6; k++) { i32 q = p + dir[k]; if (b[q] == c && !seen[q] && blank[q] == EMPTY) { seen[q] = 1; todo[m++] = q; } }
  }
  return 0;
}

// ---------------------------------------------------------------- cells that cannot matter
// ring(p): the colours of the six neighbours, two bits each. A cell is dead if, however its empty neighbours are filled,
// it never joins two separate groups of one colour that it would otherwise cut.
static u8 dead[4096]; static u16 ring[MAXP];
static void make_dead(void) {
  for (i32 r = 0; r < 4096; r++) {
    i32 ok = 1, empty[6], m = 0, c[6]; for (i32 k = 0; k < 6; k++) { c[k] = r >> 2 * k & 3; if (c[k] == 3) ok = 0; if (!c[k]) empty[m++] = k; }
    for (i32 f = 0; ok && f < 1 << m; f++) {
      for (i32 j = 0; j < m; j++) c[empty[j]] = f >> j & 1 ? BLACK : WHITE;
      i32 changes = 0; for (i32 k = 0; k < 6; k++) changes += c[k] != c[(k + 1) % 6]; if (changes >= 4) ok = 0;
    }
    dead[r] = ok;
  }
}
static void put(u8 *b, i32 p, i32 c) { b[p] = c; for (i32 k = 0; k < 6; k++) ring[p + dir[k]] |= c << 2 * ((k + 3) % 6); }      // the neighbour in direction k sees p in direction k + 3
static void rings(const u8 *b) { for (i32 i = 0; i < cells; i++) { i32 p = pad_of[i], r = 0; for (i32 k = 0; k < 6; k++) r |= b[p + dir[k]] << 2 * k; ring[p] = r; } }
#define SEES(p, k, c) (ring[p] | (c) << 2 * (k))
static inline i32 captured(i32 p, i32 k, i32 q, i32 c) { return dead[SEES(p, k, c)] && dead[SEES(q, (k + 3) % 6, c)]; }      // q = p + dir[k], both empty
static i32 fill(u8 *b, u16 *list) {              // fills dead cells and captured pairs; list gets cell | colour << 12
  i32 m = 0, more = 1;
  while (more) {
    more = 0;
    for (i32 i = 0; i < cells; i++) {
      i32 p = pad_of[i]; if (b[p]) continue;
      if (dead[ring[p]]) { put(b, p, BLACK); list[m++] = p | BLACK << 12; more = 1; continue; }
      for (i32 k = 0; k < 3; k++) {
        i32 q = p + dir[k]; if (b[q]) continue;
        for (i32 c = BLACK; c <= WHITE; c++) if (captured(p, k, q, c)) { put(b, p, c); put(b, q, c); list[m++] = p | c << 12; list[m++] = q | c << 12; more = 1; goto next; }
      }
      next:;
    }
  }
  return m;
}
static void dominated(const u8 *b, i32 c, u8 *out) {     // out[p] = 1 if another move of c, still in, would make p dead or captured
  memset(out, 0, stride * stride);
  for (i32 i = 0; i < cells; i++) {
    i32 p = pad_of[i]; if (b[p]) continue;
    for (i32 k = 0; k < 6 && !out[p]; k++) { i32 y = p + dir[k]; if (!b[y] && !out[y] && dead[SEES(p, k, c)]) out[p] = 1; }
    for (i32 k = 0; k < 6 && !out[p]; k++) {     // p and q become a captured pair once c has y
      i32 q = p + dir[k]; if (b[q]) continue;
      for (i32 j = 0; j < 6; j++) {
        i32 y = p + dir[j]; if (y == q || b[y] || out[y]) continue;
        i32 rp = SEES(p, k, c) | c << 2 * j, rq = SEES(q, (k + 3) % 6, c); for (i32 h = 0; h < 6; h++) if (q + dir[h] == y) rq |= c << 2 * h;
        if (dead[rp] && dead[rq]) { out[p] = 1; break; }
      }
    }
  }
}

// ---------------------------------------------------------------- connections that cannot be stopped
enum { MAX_LINKS = 1 << 15, MAX_POINTS = 255 };
static i32 E, points, link_key, link_work, links_made; static u8 linked[MAX_POINTS * MAX_POINTS], partner[MAX_POINTS][MAX_POINTS], partners[MAX_POINTS];
#define WORDS 1
#include "hex_links.h"
#undef WORDS
#define WORDS 2
#include "hex_links.h"
static i32 links(const u8 *b, i32 c, i32 stop, u8 *must) {
  i32 empty = 0; for (i32 i = 0; i < cells; i++) empty += !b[pad_of[i]];
  return empty <= 128 ? links1(b, c, stop, must) : empty < MAX_POINTS - 40 ? links2(b, c, stop, must) : 0;
}

// ---------------------------------------------------------------- a first guess at good moves
// How likely each move is to be the best one, from what surrounds it: a softmax over sums of table entries, learned from
// games of the player against itself (hex_train.js). All is seen as if the player to move were Black.
//   shape: the six neighbours and three of the cells a bridge away; used twice, for the upper half and, turned round, the lower half
//   place: the distances to the two pairs of sides;  reply, follow: where it is, seen from the last stone and from the player's own last stone
enum { SHAPES = 19683, PLACES = 36, NEAR = 50 };
#if __has_include("hex_weights.h")
#include "hex_weights.h"                         // static const i8 shape[SHAPES], place[PLACES], reply[NEAR], follow[NEAR], and UNIT: how many are one unit of log-odds
#define HAVE_WEIGHTS 1
#else
static const i8 shape[SHAPES], place[PLACES], reply[NEAR], follow[NEAR]; enum { UNIT = 16 };
#define HAVE_WEIGHTS 0
#endif
static u16 around[2][MAXC][12]; static f32 power[256];     // around[view][i]: the neighbours of i, then the cells a bridge away; the view of White has x and y swapped
static void make_around(void) {
  static const i8 dx[12] = { 1, 0, -1, -1, 0, 1,  1, -1, -2, -1, 1, 2 }, dy[12] = { 0, 1, 1, 0, -1, -1,  1, 2, 1, -1, -2, -1 };
  for (i32 v = 0; v < 2; v++) for (i32 i = 0; i < cells; i++) for (i32 k = 0; k < 12; k++) {
    i32 x = i % n + (v ? dy[k] : dx[k]), y = i / n + (v ? dx[k] : dy[k]);
    x = x < -1 ? -1 : x > n ? n : x; y = y < -1 ? -1 : y > n ? n : y; around[v][i][k] = (y + 1) * stride + x + 1;
  }
  for (i32 i = 0; i < 256; i++) { f32 v = i, e = v / 32, t = 1 + e / 64; for (i32 k = 0; k < 6; k++) t *= t; power[i] = t; }      // close to exp(i / 32)
}
static i32 near_index(i32 i, i32 from, i32 view) {       // from: a cell or -1
  if (from < 0) return NEAR - 1; i32 x = i % n - from % n, y = i / n - from / n; if (view) { i32 t = x; x = y; y = t; }
  return x < -3 || x > 3 || y < -3 || y > 3 ? NEAR - 1 : (y + 3) * 7 + x + 3;
}
static void features(const u8 *b, i32 i, i32 side, i32 last, i32 own, i32 *f) {
  static const u16 digit[3][3] = { { 0, 1, 2 }, { 0, 2, 1 } }; const u16 *a = around[side - 1][i]; const u16 *mine = digit[side - 1]; i32 one = 0, two = 0;
  for (i32 k = 2; k >= 0; k--) { one = one * 3 + mine[b[a[6 + k]]]; two = two * 3 + mine[b[a[9 + k]]]; }
  for (i32 k = 5; k >= 0; k--) { one = one * 3 + mine[b[a[k]]]; two = two * 3 + mine[b[a[(k + 3) % 6]]]; }
  i32 x = i % n, y = i / n; if (side == WHITE) { i32 t = x; x = y; y = t; } if (x > n - 1 - x) x = n - 1 - x; if (y > n - 1 - y) y = n - 1 - y; if (x > 5) x = 5; if (y > 5) y = 5;
  f[0] = one; f[1] = two; f[2] = y * 6 + x; f[3] = near_index(i, last, side - 1); f[4] = near_index(i, own, side - 1);
}

// ---------------------------------------------------------------- the tree
// Each node has six numbers for every cell. A move that is illegal, pointless or lost has the value LOST.
typedef struct Node { struct Node *next; u32 visits; i8 proven; u8 side; u8 looked; u16 filled, key; f32 v[]; } Node;
// proven: 1 if side wins (with key - 1, if that is known), -1 if it loses
#define GAMES(t) ((t)->v)                        // games that began with this move
#define WINS(t) ((t)->v + lanes)
#define SHARED(t) ((t)->v + 2 * lanes)           // games in which side got this cell at any time
#define SHARED_WINS(t) ((t)->v + 3 * lanes)
#define LIKELY(t) ((t)->v + 4 * lanes)           // the learned probability
#define CHILD(t) ((Node **)((t)->v + 5 * lanes))
#define FILLED(t) ((u16 *)((t)->v + 6 * lanes))
#define LOST -1e30f
static u32 link_searches;
static void find_links(Node *t, const u8 *b) {   // is it decided already? If not, which moves meet every threat of the opponent?
  static u8 must[MAXC]; t->looked = 1; link_searches++;
  if (links(b, t->side, 1, must)) { t->proven = 1; t->key = link_key + 1; return; }
  i32 r = links(b, OTHER(t->side), 0, must); if (r == 2) { t->proven = -1; return; }
  if (r == 1) { i32 left = 0; for (i32 i = 0; i < cells; i++) if (!must[i]) { GAMES(t)[i] = 1; WINS(t)[i] = LOST; } else left += WINS(t)[i] > LOST / 2; if (!left) t->proven = -1; }
}
static Node *spare;                              // nodes that are no longer used
static u32 nodes;
static Node *new_node(void) {
  u32 size = sizeof(Node) + 24 * lanes + 2 * MAXC; Node *t = spare;
  if (t) spare = t->next; else t = take(size, HEAP_LIMIT);
  if (t) { memset(t, 0, size); nodes++; }
  return t;
}
static void free_tree(Node *t, Node *keep) {
  if (!t || t == keep) return;
  for (i32 i = 0; i < cells; i++) free_tree(CHILD(t)[i], keep);
  t->next = spare; spare = t; nodes--;
}
static i32 plain;                                // set to search without any proofs, to put up a fight in a lost position
static Node *expand(u8 *b, i32 side, i32 last, i32 own) {           // b: the position, with the fill of the nodes above; it gets the fill of this node too
  Node *t = new_node(); if (!t) return 0;
  static u8 out_of[MAXP]; i32 m = 0; t->side = side;
  const i32 use_fill = FILL && !plain, use_dominated = DOMINATED && use_fill;
  if (use_fill) { rings(b); m = fill(b, FILLED(t)); t->filled = m; }
  if (use_dominated) dominated(b, side, out_of);
  if (connected(b, side)) t->proven = 1; else if (connected(b, OTHER(side))) t->proven = -1;
  for (i32 i = 0; i < lanes; i++) {
    i32 p = i < cells ? pad_of[i] : 0;
    if (i >= cells || b[p] || use_dominated && out_of[p]) { GAMES(t)[i] = 1; WINS(t)[i] = LOST; }
    else { SHARED(t)[i] = PRIOR; SHARED_WINS(t)[i] = PRIOR * .5f; }
  }
  if (HAVE_WEIGHTS && GUESS > 0 && !t->proven) {
    static i32 v[MAXC]; i32 top = -10000; f32 sum = 0, *l = LIKELY(t);
    for (i32 i = 0; i < cells; i++) if (WINS(t)[i] > LOST / 2) { i32 f[5]; features(b, i, side, last, own, f); v[i] = shape[f[0]] + shape[f[1]] + place[f[2]] + reply[f[3]] + follow[f[4]]; if (v[i] > top) top = v[i]; }
    for (i32 i = 0; i < cells; i++) if (WINS(t)[i] > LOST / 2) { i32 k = 255 - (top - v[i]) * 32 / UNIT; if (k > 0) sum += l[i] = power[k]; }
    if (sum > 0) for (i32 i = 0; i < cells; i++) l[i] /= sum;
  }
  return t;
}
static i32 best_child(const Node *t) {           // the move to look at next, or -1 if all are lost
  const f32 *g = GAMES(t), *w = WINS(t), *s = SHARED(t), *sw = SHARED_WINS(t), *l = LIKELY(t); const v128_t guess = wasm_f32x4_splat(GUESS);
  const v128_t one = wasm_f32x4_splat(1), bias = wasm_f32x4_splat(RAVE_BIAS), ex = wasm_f32x4_splat(EXPLORE * EXPLORE * ln(t->visits + 1.f)), tiny = wasm_f32x4_splat(1e-6f);
  v128_t best = wasm_f32x4_splat(-1e20f), at = wasm_i32x4_splat(-1), idx = wasm_i32x4_make(0, 1, 2, 3);
  for (i32 i = 0; i < lanes; i += 4) {
    v128_t G = wasm_v128_load(g + i), S = wasm_v128_load(s + i), many = wasm_f32x4_pmax(one, G);
    v128_t q = wasm_f32x4_div(wasm_v128_load(w + i), many), r = wasm_f32x4_div(wasm_v128_load(sw + i), wasm_f32x4_add(S, tiny));
    v128_t part = wasm_f32x4_div(S, wasm_f32x4_add(wasm_f32x4_add(S, tiny), wasm_f32x4_add(G, wasm_f32x4_mul(bias, wasm_f32x4_mul(G, S)))));
    v128_t v = wasm_f32x4_add(q, wasm_f32x4_mul(part, wasm_f32x4_sub(r, q)));
    if (HAVE_WEIGHTS) v = wasm_f32x4_add(v, wasm_f32x4_div(wasm_f32x4_mul(guess, wasm_v128_load(l + i)), wasm_f32x4_sqrt(wasm_f32x4_add(G, one))));
    if (EXPLORE > 0) v = wasm_f32x4_add(v, wasm_f32x4_sqrt(wasm_f32x4_div(ex, wasm_f32x4_add(G, one))));
    v128_t up = wasm_f32x4_gt(v, best); best = wasm_v128_bitselect(v, best, up); at = wasm_v128_bitselect(idx, at, up); idx = wasm_i32x4_add(idx, wasm_i32x4_splat(4));
  }
  f32 b[4]; i32 a[4], k = 0; wasm_v128_store(b, best); wasm_v128_store(a, at);
  for (i32 i = 1; i < 4; i++) if (b[i] > b[k]) k = i;
  return a[k];
}

// ---------------------------------------------------------------- random games
static i32 playout(u8 *b, i32 side, i32 last) {  // fills the board; returns the winner
  static u16 list[MAXC]; i32 m = 0;
  for (i32 i = 0; i < cells; i++) { i32 p = pad_of[i]; list[m] = p; m += !b[p]; }
  while (m) {
    if (BRIDGES && last) {                       // did the last stone enter a bridge of side? Then the other cell completes it
      i32 mine = 0, open = 0; for (i32 k = 0; k < 6; k++) { i32 c = b[last + dir[k]]; mine |= (c == side) << k; open |= (c == EMPTY) << k; }
      i32 hit = open & (mine << 1 | mine >> 5) & (mine >> 1 | mine << 5);
      if (hit) {
        i32 k = __builtin_ctz(hit); if ((hit & (hit - 1)) && (rnd() & 1)) k = 31 - __builtin_clz(hit);
        last += dir[k]; b[last] = side; side = OTHER(side); continue;
      }
    }
    i32 i = below(m), p = list[i]; list[i] = list[--m]; if (b[p]) continue;
    b[p] = side; last = p; side = OTHER(side);
  }
  return winner(b);
}

// ---------------------------------------------------------------- one step of the search
static Node *root; static u8 root_board[MAXP]; static i32 root_last = -1, root_own = -1;     // the last two stones before the root
static u64 games;
static i32 result_of(const Node *t) { return t->proven > 0 ? t->side : OTHER(t->side); }
static void step(void) {
  static u8 b[MAXP]; static Node *path[MAXC + 1]; static i32 moves[MAXC + 1];
  i32 depth = 0, last = 0, won = 0; Node *t = root; memcpy(b, root_board, stride * stride);
  for (;;) {
    path[depth] = t; i32 i = best_child(t); if (i < 0) { t->proven = -1; break; }
    i32 p = pad_of[i], side = t->side; moves[depth++] = i; b[p] = side; last = p; Node *c = CHILD(t)[i];
    if (!c && GAMES(t)[i] >= EXPAND) {
      c = CHILD(t)[i] = expand(b, OTHER(side), i, depth > 1 ? moves[depth - 2] : root_last);
      if (c && !c->proven) { t = c; continue; }  // its fill is on the board already
    }
    if (!c) { won = playout(b, OTHER(side), last); break; }
    path[depth] = c; if (c->proven) break;
    for (i32 j = 0; j < c->filled; j++) { i32 f = FILLED(c)[j]; b[f & 0xfff] = f >> 12; }
    t = c;
    if (!plain && !t->looked && t->visits >= LINKS_AT) { find_links(t, b); if (t->proven) break; }
  }
  if (!won) won = result_of(path[depth]);
  games++;
  for (i32 d = depth - 1; d >= 0; d--) {         // proofs go up as far as they hold
    Node *a = path[d], *c = CHILD(a)[moves[d]]; if (!c || !c->proven) break;
    if (c->proven < 0) a->proven = 1;
    else {
      WINS(a)[moves[d]] = LOST; i32 left = 0; for (i32 i = 0; i < cells && !left; i++) left = WINS(a)[i] > LOST / 2;
      if (left) break;
      a->proven = -1;
    }
  }
  static i32 got[3][MAXC]; for (i32 i = 0; i < cells; i++) { i32 c = b[pad_of[i]]; got[BLACK][i] = -(c == BLACK); got[WHITE][i] = -(c == WHITE); }
  for (i32 d = 0; d < depth; d++) {
    Node *a = path[d]; f32 win = won == a->side; a->visits++; GAMES(a)[moves[d]] += 1; WINS(a)[moves[d]] += win;
    f32 *s = SHARED(a), *sw = SHARED_WINS(a); const v128_t one = wasm_f32x4_splat(1), w = wasm_f32x4_splat(win);
    for (i32 i = 0; i < lanes; i += 4) {
      v128_t g = wasm_v128_load(got[a->side] + i);
      wasm_v128_store(s + i, wasm_f32x4_add(wasm_v128_load(s + i), wasm_v128_and(g, one)));
      wasm_v128_store(sw + i, wasm_f32x4_add(wasm_v128_load(sw + i), wasm_v128_and(g, w)));
    }
  }
}

// ---------------------------------------------------------------- requests
static i32 made[MAXC + 2], made_count;           // the game the tree belongs to
static i32 asked[MAXC + 2], asked_count, to_move; static u8 board[MAXP];
#define SWAP 1000
static i32 read_request(void) {                  // 0 if the moves are not a game of Hex on this board
  asked_count = 0; to_move = BLACK; memcpy(board, blank, MAXP);
  for (const char *s = next_line(in_text); s && *s; s = next_line(s)) {
    i32 x, y; const char *t = next_int(s, &x); if (!t || !next_int(t, &y) || x < 0 || y < 0 || x >= n || y >= n || asked_count > cells) return 0;
    i32 p = pad_of[y * n + x];
    if (starts(s, ":swap")) { if (asked_count != 1 || board[p] != BLACK) return 0; board[p] = EMPTY; board[pad_of[x * n + y]] = WHITE; asked[asked_count++] = SWAP; }
    else { if (board[p]) return 0; board[p] = to_move; asked[asked_count++] = y * n + x; }
    to_move = OTHER(to_move);
  }
  return 1;
}
static void out_cell(i32 i) { out_char('('); out_int(i % n); out_char(' '); out_int(i / n); out_char(')'); }

static void set_root(void) {                     // keep the part of the tree that still applies
  Node *t = root; i32 same = made_count <= asked_count; for (i32 i = 0; same && i < made_count; i++) same = made[i] == asked[i];
  if (t && same) for (i32 i = made_count; t && i < asked_count; i++) {
    Node *c = asked[i] == SWAP || t->proven ? 0 : CHILD(t)[asked[i]]; if (!c || c->proven) { t = 0; break; }
    root_board[pad_of[asked[i]]] = t->side; for (i32 j = 0; j < c->filled; j++) { i32 f = FILLED(c)[j]; root_board[f & 0xfff] = f >> 12; }
    t = c;
  } else t = 0;
  if (t != root) free_tree(root, t); else if (!t) free_tree(root, 0);
  i32 k = asked_count; root_last = k > 0 && asked[k - 1] != SWAP ? asked[k - 1] : -1; root_own = k > 1 && asked[k - 2] != SWAP ? asked[k - 2] : -1;
  root = t; made_count = asked_count; for (i32 i = 0; i < made_count; i++) made[i] = asked[i];
  if (!root) { memcpy(root_board, board, MAXP); root = expand(root_board, to_move, root_last, root_own); }
}
static i32 most_played(void) { i32 best = -1; f32 g = -1; for (i32 i = 0; i < cells; i++) if (WINS(root)[i] > LOST / 2 && GAMES(root)[i] > g) { g = GAMES(root)[i]; best = i; } return best; }
static f32 value_of(i32 i) { return i < 0 ? 0 : GAMES(root)[i] ? WINS(root)[i] / GAMES(root)[i] : .5f; }
static void tell(void) {
  i32 b = most_played(); out_start(); if (root->proven) out(root->proven > 0 ? "a sure win" : "a lost position"); else { out_fixed(100 * value_of(b), 0); out("% wins"); }
  out(", "); out_count(games); out(" games");
  Node *t = root, *keep = root; i32 d = 0; for (; d < 6 && t; d++) { root = t; i32 m = t->proven ? -1 : most_played(); if (m < 0 || !GAMES(t)[m]) break; out(d ? " " : ", "); out_cell(m); t = CHILD(t)[m]; } root = keep;
  out_report();
}
static i32 can_swap;                             // does the script have the swap rule?
static i32 fair_stone(void) {                    // a first stone that leaves both sides about the same chances
  static const u8 fair[] = { 15, 16, 27, 31 };   // each won 9 to 12 of 24 games of the player against itself
  if (n == 11) { i32 k = fair[below(sizeof fair)]; return rnd() & 1 ? k : cells - 1 - k; }
  i32 k = n > 4 ? (n - 2) * n + 1 : n - 1; return rnd() & 1 ? k : cells - 1 - k;
}
static i32 on_path(const u8 *b, i32 c) {         // an empty cell on a shortest way for c to join its sides through its stones on b
  static u16 cost[MAXP], from[MAXP], todo[2][MAXP * 6]; i32 m = 0, end = 0; for (i32 p = 0; p < MAXP; p++) cost[p] = 9999;
  for (i32 i = 0; i < n; i++) { i32 p = c == BLACK ? i + 1 : stride * (i + 1); cost[p] = 0; from[p] = 0; todo[0][m++] = p; }
  for (i32 d = 0; m && !end; d++) {              // todo[d & 1]: the cells at cost d
    u16 *now_ = todo[d & 1], *later = todo[~d & 1]; i32 l = 0;
    for (i32 j = 0; j < m; j++) {
      i32 p = now_[j]; if (cost[p] != d) continue;
      if (c == BLACK ? p >= stride * (n + 1) : p % stride == n + 1) { end = p; break; }
      for (i32 k = 0; k < 6; k++) {
        i32 q = p + dir[k]; if (q < 0 || q >= stride * stride || b[q] != c) continue;
        i32 e = d + (blank[q] == EMPTY && !board[q]); if (e >= cost[q]) continue;
        cost[q] = e; from[q] = p; if (e == d) now_[m++] = q; else later[l++] = q;
      }
    }
    m = l;
  }
  i32 found[MAXC], f = 0; for (i32 p = end; p; p = from[p]) if (blank[p] == EMPTY && !board[p]) found[f++] = p;
  return f ? cell_of[found[f / 2]] : -1;
}
static void think(f64 until) {                   // until the time is over or the result is certain
  f64 next = now() + 250; games = 0;
  while (!root->proven) {
    for (i32 i = 0; i < 32 && !root->proven; i++) step();
    f64 t = now(); if (t >= until) break; if (t >= next) { tell(); next = t + 250; }
  }
  tell();
}
const char *EXPORT(choose)(f64 ms, i32 seed) {
  f64 start = now(); if (!n) return "? load a board first"; if (!read_request()) return "? this is not a game of Hex on this board";
  if (connected(board, BLACK) || connected(board, WHITE)) return "? the game is over";
  seed_rng(seed); if (!asked_count && can_swap) { out_start(); out("a stone that is worth neither taking nor leaving"); out_report(); i32 k = fair_stone(); out_start(); out_cell(k); return out_text; }
  f64 until = start + ms * .97 - 2; set_root(); if (!root->proven && !plain) { find_links(root, root_board); } think(until);
  i32 best = -1;
  if (root->proven > 0) {
    if (connected(root_board, to_move)) best = on_path(root_board, to_move); else if (root->key) best = root->key - 1;
    else for (i32 i = 0; i < cells; i++) if (CHILD(root)[i] && CHILD(root)[i]->proven < 0) best = i;
  } else if (root->proven < 0) {                 // lost against perfect play: look for the move that is hardest to answer
    if (connected(root_board, OTHER(to_move))) best = on_path(root_board, OTHER(to_move));
    else {
      plain = 1; free_tree(root, 0); root = 0; made_count = 0; set_root(); f64 left = until - now(); think(now() + (left < ms * .3 ? left : ms * .3));
      best = most_played(); plain = 0; free_tree(root, 0); root = 0; made_count = 0;
      out_start(); out("a lost position, if the opponent finds everything"); out_report();
    }
  } else best = most_played();
  if (best < 0) for (i32 i = 0; i < cells; i++) if (!board[pad_of[i]]) best = i;
  if (asked_count == 1 && can_swap && (root->proven ? root->proven < 0 : value_of(best) < .505f)) { out_start(); out("swaps; "); out_fixed(root->proven ? 0 : 100 * value_of(best), 0); out("% wins without it"); out_report(); out_start(); out(":swap "); out_cell(asked[0]); return out_text; }
  out_start(); out_cell(best); return out_text;
}
const char *EXPORT(legal)(void) {
  out_start(); if (!read_request() || connected(board, BLACK) || connected(board, WHITE)) return out_text;
  if (asked_count == 1) { out(":swap "); out_cell(asked[0]); out_char('\n'); }
  for (i32 i = 0; i < cells; i++) if (!board[pad_of[i]]) { out_cell(i); out_char('\n'); }
  if (out_len) out_text[--out_len] = 0;
  return out_text;
}
const char *EXPORT(load)(void) {
  const char *s = in_text; for (i32 i = 0; i < 2 && s; i++) s = next_line(s); i32 sites = 0; if (s) next_int(s, &sites);
  for (i32 k = 3; k <= MAXN; k++) if (k * k == sites) { if (k != n) { root = spare = 0; heap_at = 0; in_size = 0; } else if (root) { free_tree(root, 0); root = 0; } made_count = 0; set_size(k); make_dead(); make_around(); can_swap = 0; for (const char *g = s; g; g = next_line(g)) if (starts(g, "(game ")) can_swap = 0; else for (const char *t = g; *t && *t != '\n' && *t != ';'; t++) can_swap |= starts(t, "swap"); return ""; }
  return "This player needs a square rhombus board of 3x3 to 16x16";
}
const char *EXPORT(info)(void) { return "api 1\nname Hex\nabout Monte Carlo tree search for Hex, on boards from 3x3 to 16x16.\ngame hex-11\nplayers Black White\nsites *\nmoves *"; }
#ifdef TRAIN
// Games of the player against itself, for hex_train.js: for each candidate its five features, for each position the number of candidates and the best one.
i32 EXPORT(self_play)(u16 *out, i32 room, i32 seed, i32 steps) {      // out: count, best, then the features; returns the length used
  i32 m = 0; seed_rng(seed); static u8 end[MAXP];
  while (m + 200 * (2 + 5 * cells) < room) {
    asked_count = 0; to_move = BLACK; memcpy(board, blank, MAXP);
    for (;;) {
      memcpy(end, board, MAXP); if (connected(end, BLACK) || connected(end, WHITE)) break;
      i32 k; if (asked_count < 1 || !below(25)) do k = below(cells); while (board[pad_of[k]]);
      else {
        set_root(); if (!root->proven) find_links(root, root_board); if (root->proven) break;
        for (i32 i = 0; i < steps && !root->proven; i++) step(); if (root->proven) break;
        k = most_played(); i32 at = m; m += 2; i32 c = 0; out[at + 1] = 9999; Node *t = root;
        for (i32 i = 0; i < cells; i++) if (!root_board[pad_of[i]] && (WINS(t)[i] > LOST / 2 || CHILD(t)[i])) { i32 f[5]; features(root_board, i, to_move, root_last, root_own, f); if (i == k) out[at + 1] = c; for (i32 j = 0; j < 5; j++) out[m++] = f[j]; c++; }
        out[at] = c; if (c < 2) m = at;
      }
      board[pad_of[k]] = to_move; to_move = OTHER(to_move); asked[asked_count++] = k;
    }
  }
  return m;
}
void *EXPORT(room)(i32 bytes) { return take(bytes, 0xffffffffu); }
void EXPORT(size)(i32 k) { set_size(k); make_dead(); make_around(); }
#endif
#ifdef TUNE
f64 EXPORT(probe)(i32 c) { read_request(); set_root(); static u8 m[MAXC]; f64 t = now(); i32 r = 0; for (i32 i = 0; i < 10; i++) r = links(root_board, c, 0, m); return (now() - t) / 10 + r * 1000 + link_work * 10000.; }
void EXPORT(tune)(i32 i, f32 v) { f32 *all[] = { &EXPAND, &EXPLORE, &RAVE_BIAS, &PRIOR, &BRIDGES, &FILL, &DOMINATED, &LINKS_AT, &FULL_LINKS, &HALF_LINKS, &LINK_WORK, &GUESS }; *all[i] = v; }
#endif
