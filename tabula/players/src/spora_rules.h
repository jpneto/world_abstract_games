// The rules of Spora (games/territory/spora.tbl) in C, for square boards of up to 25x25. Included by spora.c.
// A turn has up to three steps, and each of them is a move of its own in the script: drop pieces on a point; choose a stack and
// how many of its pieces to sow, or end the turn; sow them along a path, or end the turn.
enum { SITES = 625, WORDS = (SITES + 63) / 64, TALLEST = 4 };
static i32 width = 9, sites = 81, each = 48; static f32 komi = 3.5f;
static i16 near[SITES][4];                       // the neighbors right, up, left and below; or -1
typedef struct { i8 own[SITES]; u8 height[SITES]; u64 closed[WORDS]; i16 reserve[2], dropped, source, last, at; u8 split[2], passes, turn, hand, laid; i8 over; } State;      // own: 0, 1 for Black, 2 for White. dropped: a site, NOT_YET, or NOTHING. at, laid: while sowing step by step, the last point and how many pieces have been laid. last: where the opponent of the player to move placed something last, or -1. over: 0, 1 or 2 for the winner, 3 for a draw
enum { NOT_YET = -1, NOTHING = -2 };
typedef u32 Move; enum { DROP, NO_DROP, CHOOSE, DONE, SOW, STEP };       // kind << 28 | site << 8 | pieces; for SOW the lowest 8 bits are up to four directions; STEP is one of them, only for the search
#define MOVE(kind, site, n) ((u32)(kind) << 28 | (u32)(site) << 8 | (n))
#define KIND(m) ((m) >> 28)
#define SITE(m) ((m) >> 8 & 0xfffff)
#define PIECES(m) ((m) & 255)
#define IS_CLOSED(S, s) ((S)->closed[(s) >> 6] >> ((s) & 63) & 1)
#define CLOSE(S, s) ((S)->closed[(s) >> 6] |= 1ull << ((s) & 63))
static void copy_position(State *to, const State *from) {        // only as much as this board needs
  memcpy(to->own, from->own, sites); memcpy(to->height, from->height, sites); memcpy(to->closed, from->closed, sizeof(State) - offsetof(State, closed));
}
static void set_board(i32 w, i32 pieces) {
  width = w; sites = w * w; each = pieces; for (i32 s = 0; s < sites; s++) { i32 x = s % w, y = s / w; near[s][0] = x < w - 1 ? s + 1 : -1; near[s][1] = y < w - 1 ? s + w : -1; near[s][2] = x ? s - 1 : -1; near[s][3] = y ? s - w : -1; }
}
static void first_position(State *S) { memset(S, 0, sizeof *S); S->reserve[0] = S->reserve[1] = each; S->dropped = S->source = S->last = NOT_YET; }

// ---------------------------------------------------------------- groups and empty regions
static i16 part[SITES], part_at[SITES + 1], part_member[SITES], parts; static u8 part_own[SITES];         // of each site; the members of part p are part_member[part_at[p]...]
static void find_parts(const State *S) {         // site by site: join it with the left and the lower neighbor, then number what belongs together
  static i16 root[SITES]; const i8 *own = S->own;
  for (i32 s = 0, y = 0; y < width; y++) for (i32 x = 0; x < width; x++, s++) {
    i32 c = own[s], a = x && own[s - 1] == c ? root[s - 1] : -1, b = y && own[s - width] == c ? root[s - width] : -1; if (a < 0) { root[s] = b < 0 ? s : b; continue; } while (root[a] != a) a = root[a];
    if (b >= 0) { while (root[b] != b) b = root[b]; if (b < a) { root[a] = b; a = b; } else root[b] = a; } root[s] = a;
  }
  parts = 0; for (i32 s = 0; s < sites; s++) { i32 r = root[s]; if (r == s) { part_own[parts] = own[s]; part_at[parts] = 0; part[s] = parts++; } else part[s] = part[r]; part_at[part[s]]++; }
  i32 n = 0; for (i32 p = 0; p < parts; p++) { n += part_at[p]; part_at[p] = n; } part_at[parts] = n; for (i32 s = sites - 1; s >= 0; s--) part_member[--part_at[part[s]]] = s;
}
static u8 alive[SITES], links[SITES], touched[SITES][3]; static i16 meets[SITES][3]; static i32 groups_of[3];         // of a group: in how many regions it meets another one; of a region: groups of each color, up to 2; meets: how many exactly
static i32 stale = 1;                            // have the stones changed since then?
static u32 met[SITES][SITES], met_now; static i16 first_met[SITES][3];
static inline void meet(i32 p, i32 g) {          // region p and group g are next to each other
  if (met[p][g] == met_now) return; met[p][g] = met_now; i32 c = part_own[g], n = ++meets[p][c]; if (n == 1) { first_met[p][c] = g; touched[p][c] = 1; return; }
  if (n == 2) { i32 f = first_met[p][c]; touched[p][c] = 2; links[f]++; alive[f] = 1; } links[g]++; alive[g] = 1;
}
static void find_life(const State *S) {          // a group lives if an empty region touches it and another group of its color
  stale = 0; find_parts(S); groups_of[1] = groups_of[2] = 0; for (i32 p = 0; p < parts; p++) { alive[p] = links[p] = touched[p][1] = touched[p][2] = 0; meets[p][1] = meets[p][2] = 0; groups_of[part_own[p]]++; }
  if (!++met_now) { memset(met, 0, sizeof met); met_now = 1; } const i8 *own = S->own;
  for (i32 s = 0, y = 0; y < width; y++) for (i32 x = 0; x < width; x++, s++) {
    i32 c = own[s]; if (x && !own[s - 1] != !c) { if (c) meet(part[s - 1], part[s]); else meet(part[s], part[s - 1]); } if (y && !own[s - width] != !c) { if (c) meet(part[s - width], part[s]); else meet(part[s], part[s - width]); }
  }
}
static i32 remove_dead(State *S, i32 c) {        // returns how many stacks
  if (!S->split[c - 1]) return 0; i32 n = 0; for (i32 p = 0; p < parts; p++) if (part_own[p] == c && !alive[p]) for (i32 k = part_at[p]; k < part_at[p + 1]; k++) { i32 s = part_member[k]; S->own[s] = 0; S->height[s] = 0; CLOSE(S, s); n++; } return n;
}
static i32 lost[2];                              // stacks that the last settle() took from the opponent of the player to move, and from that player
static void settle(State *S) {
  i32 me = S->turn + 1, opp = 3 - me; find_life(S); for (i32 c = 1; c < 3; c++) if (groups_of[c] > 1) S->split[c - 1] = 1;
  if ((lost[0] = remove_dead(S, opp))) find_life(S); lost[1] = remove_dead(S, me); if (lost[1]) stale = 1;
}
static void count_area(const State *S, i32 *area) {
  find_parts(S); area[1] = area[2] = 0; for (i32 p = 0; p < parts; p++) {
    i32 n = part_at[p + 1] - part_at[p], c = part_own[p]; if (!c) for (i32 k = part_at[p]; k < part_at[p + 1]; k++) for (i32 d = 0; d < 4; d++) { i32 t = near[part_member[k]][d]; if (t >= 0) c |= S->own[t]; } if (c == 1 || c == 2) area[c] += n;
  }
}

// ---------------------------------------------------------------- moves
static void pass_turn(State *S) { S->turn ^= 1; S->dropped = S->source = NOT_YET; S->hand = S->laid = 0; for (i32 i = 0; i < WORDS; i++) S->closed[i] = 0; }
static void check_end(State *S, i32 me) {        // me: 1 or 2, who has just moved
  i32 n[3] = { 0, 0, 0 }; for (i32 s = 0; s < sites; s++) n[S->own[s]]++; i32 opp = 3 - me;
  if (!n[opp] && S->reserve[opp - 1] < each) S->over = me; else if (!n[me] && S->reserve[me - 1] < each) S->over = opp;
  else if (S->passes == 2 || !S->reserve[0] && !S->reserve[1]) { i32 a[3]; count_area(S, a); f32 d = a[1] - a[2] - komi; S->over = d > 0 ? 1 : d < 0 ? 2 : 3; }
}
static i32 can_drop(const State *S, i32 s) { i32 c = S->own[s]; return c != 2 - S->turn && S->height[s] < TALLEST; }
static i32 drop_surely_stands(const State *S, i32 s) {      // the same for most points, at once; it needs find_life() for this position
  i32 me = S->turn + 1, own[4], n = 0, p = part[s]; for (i32 d = 0; d < 4; d++) { i32 t = near[s][d]; if (t < 0 || S->own[t] != me) continue; i32 g = part[t], k = 0; while (k < n && own[k] != g) k++; if (k == n) own[n++] = g; }
  if (!S->split[me - 1] && groups_of[me] <= n) return 1;            // the only group so far
  if (meets[p][me] <= n) return 0;                                            // another group must be at this region,
  i32 pieces = 0; for (i32 d = 0; d < 4; d++) {                               // and the rest of the region must hold together: seen from the sites around
    i32 a = near[s][d], b = near[s][(d + 1) & 3]; if (a < 0 || S->own[a]) continue; i32 c = b < 0 || S->own[b] ? -1 : near[a][(d + 1) & 3]; if (c < 0 || S->own[c]) pieces++;
  }
  return pieces == 1 || pieces == 0 && part_at[p + 1] - part_at[p] > 1;
}
static i32 drop_stands(const State *S, i32 s) {  // is the stack still there after dropping on this empty point?
  if (stale) find_life(S); if (drop_surely_stands(S, s)) return 1;
  State T; copy_position(&T, S); T.own[s] = S->turn + 1; settle(&T); find_life(S); return T.own[s] == S->turn + 1;
}
static i32 may_sow(const State *S, i32 s, i32 hand, i32 laid) {
  if (IS_CLOSED(S, s) || s == S->source && laid != 3) return 0; return S->own[s] == S->turn + 1 ? S->height[s] < TALLEST : hand >= 2 * S->height[s];
}
static void lift(State *S) { i32 s = S->source; S->height[s] -= S->hand; if (!S->height[s]) { S->own[s] = 0; stale = 1; } }
static void lay(State *S, i32 s) {               // the points of the path are marked as closed too: neither can be entered again in this turn
  CLOSE(S, s); if (S->own[s] == S->turn + 1) S->height[s]++; else { S->own[s] = S->turn + 1; S->height[s] = 1; settle(S); }
}
static i32 list_paths(const State *S, i32 at, i32 hand, i32 laid, u32 code, Move *out) {
  if (!hand) { *out = MOVE(SOW, S->source, code); return 1; } i32 n = 0;
  for (i32 d = 0; d < 4; d++) { i32 t = near[at][d]; if (t < 0 || !may_sow(S, t, hand, laid)) continue; State T; copy_position(&T, S); lay(&T, t); n += list_paths(&T, t, hand - 1, laid + 1, code | d << 2 * laid, out + n); } return n;
}
enum { MOVES = SITES * 4 + 200 };
static i32 list_moves(const State *S, Move *out) {
  i32 n = 0, me = S->turn + 1;
  if (S->source >= 0) { State T; copy_position(&T, S); lift(&T); n = list_paths(&T, S->source, S->hand, 0, 0, out); out[n++] = MOVE(DONE, 0, 0); return n; }
  if (S->dropped != NOT_YET) { for (i32 s = 0; s < sites; s++) if (S->own[s] == me && s != S->dropped) for (i32 k = 1; k <= S->height[s]; k++) out[n++] = MOVE(CHOOSE, s, k); out[n++] = MOVE(DONE, 0, 0); return n; }
  i32 have = S->reserve[me - 1]; stale = 1; if (have) for (i32 s = 0; s < sites; s++) if (can_drop(S, s) && (S->own[s] || drop_stands(S, s))) for (i32 k = 1; k <= have && k <= TALLEST - S->height[s]; k++) out[n++] = MOVE(DROP, s, k);
  if (!n) out[n++] = MOVE(NO_DROP, 0, 0); return n;
}
static void sow_step(State *S, i32 d) {          // one step of SOW: a tree of single steps has far fewer branches than one of whole paths
  i32 me = S->turn + 1; if (!S->laid) lift(S); S->laid++; S->hand--; S->at = near[S->at][d]; lay(S, S->at); if (S->hand) return; S->passes = 0; S->last = S->at; pass_turn(S); check_end(S, me);
}
static void play(State *S, Move m) {             // m is legal
  i32 me = S->turn + 1, last = !S->reserve[2 - me], s = SITE(m), pass = 1;
  if (KIND(m) == STEP) { sow_step(S, PIECES(m)); return; }
  switch (KIND(m)) {
    case DROP: {
      i32 fresh = !S->own[s], n = PIECES(m); S->own[s] = me; if (fresh) settle(S); S->height[s] += n; S->reserve[me - 1] -= n;
      if (last) { pass = !S->reserve[me - 1]; for (i32 i = 0; i < WORDS; i++) S->closed[i] = 0; } else { S->dropped = s; pass = 0; } if (pass) S->last = s; break;
    }
    case NO_DROP: if (last) S->passes = 2; else { S->dropped = NOTHING; pass = 0; } break;
    case CHOOSE: S->source = S->at = s; S->hand = PIECES(m); S->laid = 0; pass = 0; break;
    case DONE: S->passes = S->dropped == NOTHING ? S->passes + 1 : 0; S->last = S->dropped >= 0 ? S->dropped : -1; break;
    case SOW: { i32 at = S->source, n = S->hand; lift(S); for (i32 i = 0; i < n; i++) { at = near[at][m >> 2 * i & 3]; lay(S, at); } S->passes = 0; S->last = at; }
  }
  if (pass) pass_turn(S); check_end(S, me);
}
