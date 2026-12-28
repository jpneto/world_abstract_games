// The rules of Bluestone (games/territory/bluestone.tbl) in C, for sides of 2 to 9. Included by bluestone.c.
// A turn is one or two stones, and each of them is a move of its own in the script. An own stone never hurts: what a player may reach does
// not shrink with it. So the search passes, or leaves out the second stone, only if there is nothing to place.
enum { MOST_SIDE = 9, POINTS = 1 + 5 * MOST_SIDE * (MOST_SIDE + 1) / 2, ENOUGH = 4 };
enum { NONE, BLACK, WHITE, BLUE }; enum { PASS = -1, STOP = -2, NO_STONE = -1 };
static i32 side, points, rim; static i16 ring_of[POINTS], place_of[POINTS];
static i16 near[POINTS][6]; static u8 near_count[POINTS];        // the neighbors in a circle; blue ones, which lie outside, are the point number `points`
static u64 blue_at[POINTS + 1];                                  // the blue stones next to a point
typedef struct { u8 own[POINTS + 1]; u8 turn, passes, over, opening; i16 first, last[4]; } State;       // turn: 0 or 1. over: 0, 1 or 2 for the winner, 3 for a draw. first: the first stone of this turn. last: the last stones, the newest first
static i32 number_of(i32 r, i32 p) { return r ? 1 + 5 * r * (r - 1) / 2 + (p % (5 * r) + 5 * r) % (5 * r) : 0; }
static void where(i32 r, i32 p, f32 *x, f32 *y) {                // r may be side + 1: a blue stone
  static const f32 X[5] = { 0, .951f, .588f, -.588f, -.951f }, Y[5] = { 1, .309f, -.809f, -.809f, .309f }; if (!r) { *x = *y = 0; return; }
  i32 t = p / r % 5, u = (t + 1) % 5; f32 f = (f32)(p % r) / r; *x = r * (X[t] * (1 - f) + X[u] * f); *y = r * (Y[t] * (1 - f) + Y[u] * f);
}
static void set_board(i32 n) {
  side = n; rim = 5 * n; points = 1 + 5 * n * (n + 1) / 2; for (i32 r = 0; r <= n; r++) for (i32 p = 0; p < (r ? 5 * r : 1); p++) { i32 s = number_of(r, p); ring_of[s] = r; place_of[s] = p; }
  for (i32 s = 0; s < points; s++) {
    i32 r = ring_of[s], p = place_of[s], k = 0, m = r ? r : 1, t = p / m, o = p % m; f32 x[8], y[8], x0, y0; i16 to[8]; blue_at[s] = 0; where(r, p, &x0, &y0);
    #define ADD(rr, pp) do { i32 r_ = (rr), p_ = (pp); p_ = r_ ? (p_ % (5 * r_) + 5 * r_) % (5 * r_) : 0; to[k] = number_of(r_, p_); where(r_, p_, &x[k], &y[k]); k++; } while (0)
    if (!r) for (i32 i = 0; i < 5; i++) ADD(1, i);
    else {
      ADD(r, p + 1); ADD(r, p - 1); i32 in = t * (r - 1) + o, up = t * (r + 1) + o; ADD(r - 1, in); if (o) ADD(r - 1, in - 1);
      if (r < n) { if (!o) ADD(r + 1, up - 1); ADD(r + 1, up); ADD(r + 1, up + 1); }
      else for (i32 i = 0; i < 2; i++) { i32 b = (p - i + rim) % rim; f32 xa, ya, xb, yb; where(n, b, &xa, &ya); where(n, (b + 1) % rim, &xb, &yb); blue_at[s] |= 1ull << b; to[k] = points; x[k] = (xa + xb) * .5f * (1 + .9f / n); y[k++] = (ya + yb) * .5f * (1 + .9f / n); }
    }
    for (i32 i = 0; i < k; i++) { x[i] -= x0; y[i] -= y0; }      // in a circle: by angle, without trigonometry
    for (i32 i = 1; i < k; i++) for (i32 j = i; j > 0; j--) {
      i32 a = y[j] < 0 || y[j] == 0 && x[j] < 0, b = y[j - 1] < 0 || y[j - 1] == 0 && x[j - 1] < 0; if (a > b || a == b && x[j - 1] * y[j] - y[j - 1] * x[j] >= 0) break;
      f32 f = x[j]; x[j] = x[j - 1]; x[j - 1] = f; f = y[j]; y[j] = y[j - 1]; y[j - 1] = f; i16 q = to[j]; to[j] = to[j - 1]; to[j - 1] = q;
    }
    near_count[s] = k; for (i32 i = 0; i < 6; i++) near[s][i] = i < k ? to[i] : points;
  }
}
static void first_position(State *S) { memset(S, 0, sizeof *S); S->own[points] = BLUE; S->opening = 1; S->first = NO_STONE; for (i32 i = 0; i < 4; i++) S->last[i] = NO_STONE; }
static inline i32 bits_in(u64 x) { return __builtin_popcountll(x); }

// ---------------------------------------------------------------- areas
static i16 flooded[POINTS]; static u32 seen_at[POINTS + 1], seen_now;        // the points of the last flood
static i32 flood(const u8 *own, i32 from, i32 wall, i32 enough) {            // all that can be reached without points of `wall` and blue stones; returns how many, or 0 as soon as it meets enough blue stones
  if (!++seen_now) { memset(seen_at, 0, sizeof seen_at); seen_now = 1; } i32 n = 0; u64 blue = 0; flooded[n++] = from; seen_at[from] = seen_now; seen_at[points] = seen_now;
  for (i32 k = 0; k < n; k++) { i32 s = flooded[k]; blue |= blue_at[s]; if (bits_in(blue) >= enough) return 0; for (i32 d = 0; d < 6; d++) { i32 t = near[s][d]; if (seen_at[t] != seen_now && own[t] != wall) { seen_at[t] = seen_now; flooded[n++] = t; } } } return n;
}
static i32 put_stone(State *S, i32 s) {          // for the player to move, with captures; returns how many. Whether the stone may stand there, stands() says
  i32 me = S->turn + 1, opp = 3 - me, taken = 0, n = near_count[s], arcs = 0; S->own[s] = me;
  for (i32 d = 0; d < n; d++) { i32 a = S->own[near[s][d]], b = S->own[near[s][d + 1 < n ? d + 1 : 0]]; arcs += (a == opp || a == NONE) && (b == me || b == BLUE); }
  if (arcs < 2 && !blue_at[s]) return 0;         // the area of the opponent still holds together
  for (i32 d = 0; d < n; d++) { i32 t = near[s][d]; if (S->own[t] != opp && S->own[t] != NONE) continue; i32 k = flood(S->own, t, me, ENOUGH); for (i32 i = 0; i < k; i++) if (S->own[flooded[i]] == opp) { S->own[flooded[i]] = NONE; taken++; } } return taken;
}
static i32 stands(const State *S, i32 s) {       // may the player to move place a stone on this empty point?
  i32 opp = 2 - S->turn; if (!flood(S->own, s, opp, ENOUGH)) return 1; State T = *S; return put_stone(&T, s) && !flood(T.own, s, opp, ENOUGH);
}
static i32 list_stones_(const State *S, i16 *out, i32 most) {    // at most so many of the points where the player to move may place a stone; the second one of a turn not next to the group of the first
  static u8 off[POINTS]; i32 n = 0, me = S->turn + 1; memset(off, 0, points);
  if (S->first >= 0) { i16 *group = flooded; if (!++seen_now) { memset(seen_at, 0, sizeof seen_at); seen_now = 1; } i32 m = 0; group[m++] = S->first; seen_at[S->first] = seen_now; seen_at[points] = seen_now; for (i32 k = 0; k < m; k++) for (i32 d = 0; d < 6; d++) { i32 t = near[group[k]][d]; if (seen_at[t] == seen_now) continue; if (S->own[t] == me) { seen_at[t] = seen_now; group[m++] = t; } else if (t < points) off[t] = 1; } }
  static u8 good[POINTS]; memset(good, 0, points);               // whole areas with enough blue stones at once
  for (i32 s = 0; s < points; s++) if (!S->own[s] && !off[s]) { if (!good[s]) { if (most == 1 && !flood(S->own, s, 3 - me, ENOUGH)) { out[0] = s; return 1; } i32 k = flood(S->own, s, 3 - me, 99); u64 b = 0; for (i32 i = 0; i < k; i++) b |= blue_at[flooded[i]]; i32 v = bits_in(b) >= ENOUGH ? 1 : 2; for (i32 i = 0; i < k; i++) good[flooded[i]] = v; } if (good[s] == 1 || stands(S, s)) { out[n++] = s; if (n == most) return n; } } return n;
}
static i32 list_stones(const State *S, i16 *out) { return list_stones_(S, out, POINTS); }
static i32 winner(const u8 *own) {               // of a finished board: the best group, then the second best...
  static u8 done[POINTS]; memset(done, 0, points); i32 more[64] = { 0 }, top = 0;
  for (i32 s = 0; s < points; s++) if (!done[s] && own[s]) { u64 b = 0; i32 m = 0, c = own[s]; static i16 todo[POINTS]; todo[m++] = s; done[s] = 1; for (i32 i = 0; i < m; i++) { b |= blue_at[todo[i]]; for (i32 d = 0; d < 6; d++) { i32 t = near[todo[i]][d]; if (t < points && !done[t] && own[t] == c) { done[t] = 1; todo[m++] = t; } } } i32 v = bits_in(b); more[v] += c == BLACK ? 1 : -1; if (v > top) top = v; }
  for (; top > 0; top--) if (more[top]) return more[top] > 0 ? 1 : 2; return 3;
}
static void end_turn(State *S) { S->turn ^= 1; S->first = NO_STONE; }
static void play(State *S, i32 s) {              // a legal move: a point, PASS, or STOP after the first stone
  if (s == PASS) { S->opening = 0; if (++S->passes == 2) S->over = winner(S->own); end_turn(S); return; } if (s == STOP) { end_turn(S); return; }
  put_stone(S, s); S->last[3] = S->last[2]; S->last[2] = S->last[1]; S->last[1] = S->last[0]; S->last[0] = s; if (S->first < 0) S->passes = 0;
  i32 single = S->opening || S->first >= 0; S->opening = 0; if (!single) { S->first = s; i16 one[1]; single = !list_stones_(S, one, 1); } if (single) end_turn(S);
  i32 room = 0; for (i32 i = 0; i < points; i++) room |= !S->own[i]; if (!room) S->over = winner(S->own);
}
