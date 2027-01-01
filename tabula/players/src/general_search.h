// The player for any game: Monte Carlo tree search over the positions of general.c. Included at its end.
SETTING(EXPLORE, .1f)     // weight of the term for exploration
SETTING(SHARE, 200)       // how many of its own games a move needs before they count as much as the games it shares with others
SETTING(LONGEST, 600)     // a random game stops after so many moves, as a draw
SETTING(SHORT, 12)        // or after so many, if the pieces can tell who is ahead
SETTING(WORTH, .2f)       // how much it means to be ahead by the smallest piece

static f32 reward[16];                           // of the game just finished, for each player: 1 for a win, a share of it otherwise
static void set_reward(V r) {
  for (i32 i = 0; i < player_count; i++) reward[i] = 1.f / player_count; i32 p = player_index(r); if (p < player_count) for (i32 i = 0; i < player_count; i++) reward[i] = i == p;
  else if (TYPE(r) == SET || TYPE(r) == BITS || TYPE(r) == TUPLE) { i32 c = 0; for (i32 i = 0; i < player_count; i++) c += reward[i] = has(r, player[i]); if (c) for (i32 i = 0; i < player_count; i++) reward[i] /= c; }
}

// ---------------------------------------------------------------- who has the better pieces?
// In games of movement, random moves can go on for hundreds of turns. There a game is stopped early, and judged by the pieces.
// A kind of piece is worth about as much as the moves it offers on average, counted while the player warms up. In the same
// games the player checks that having more is good at all: in some games one wins by losing pieces.
enum { KINDS = 64 };
static struct { V what; f32 seen, moves, value; } kind[KINDS]; static i32 kinds; static f32 good_ahead, all_ahead; static i32 can_judge;
static i32 kind_of(V v) { for (i32 i = 0; i < kinds; i++) if (kind[i].what == v) return i; if (kinds == KINDS) return -1; kind[kinds].what = v; return kinds++; }
static void study(State *S) {                    // counts the pieces of the player to move, and their moves
  V me = S->turn; Moves m = all_moves(S, me); if (trouble) return; Var *v = vars; for (; v && !v->by_site && !(v->binders == 2 && site_of(v->key[0]) >= 0); v = v->next) {} if (!v) return;      // the first state on sites is the board
  static i32 from[2000]; for (i32 i = 0; i < site_count; i++) from[i] = 0; for (i32 i = 0; i < m.count; i++) if (m.list[i].picks > 1) { i32 s = site_of(m.list[i].pick[0]); if (s >= 0) from[s]++; }
  for (i32 i = 0; i < v->size; i++) { V p = S->v[v->first + i]; i32 s = site_of(v->key[i * v->binders]), k; if (owner_of(p) != me || s < 0 || (k = kind_of(p)) < 0) continue; kind[k].seen++; kind[k].moves += from[s]; }
}
static f32 pieces[16];
static void weigh(State *S) {                    // the worth of the pieces of each player
  for (i32 i = 0; i < player_count; i++) pieces[i] = 0;
  for (Var *v = vars; v; v = v->next) if (v->binders) for (i32 i = 0; i < v->size; i++) {
    V p = S->v[v->first + i]; if (IS_INT(p) && v->binders == 2 && INT(p) > 0) {          // pieces in hand: (hand player kind)
      for (i32 k = 0; k < kinds; k++) { V w = kind[k].what; if (TYPE(w) == PIECE && OBJ(w)->item[0] == v->key[i * 2] && OBJ(w)->item[1] == v->key[i * 2 + 1]) pieces[player_index(v->key[i * 2])] += INT(p) * kind[k].value; } continue; }
    V o = owner_of(p); if (!o) continue; i32 w = player_index(o); for (i32 k = 0; k < kinds; k++) if (kind[k].what == p) { pieces[w] += kind[k].value; break; }
  }
}
static void judge(State *S) {
  weigh(S); f32 top = -1e9f, sum = 0; for (i32 i = 0; i < player_count; i++) if (pieces[i] > top) top = pieces[i];
  for (i32 i = 0; i < player_count; i++) { f32 x = 1 + (pieces[i] - top) * WORTH / 64; if (x < 0) x = 0; for (i32 k = 0; k < 6; k++) x *= x; sum += reward[i] = x; } for (i32 i = 0; i < player_count; i++) reward[i] /= sum;      // about exp(WORTH * difference)
}

// ---------------------------------------------------------------- random games
typedef struct { u32 key; u16 habit[6]; i8 who, picks; } Played;         // a move of this game
static Played played[2000]; static i32 played_count;
static u32 key_of(const V *pick, i32 n) { return hash_args(pick, n) | 1; }
static void remember(V me) {                     // the move whose picks were just made
  if (played_count == 2000) return; Played *p = &played[played_count++]; p->who = player_index(me); p->key = key_of(picks, pick_count); i32 n = pick_count; p->picks = n < 6 ? n : 6; for (pick_count = 0; pick_count < p->picks; pick_count++) p->habit[pick_count] = habit_of(picks[pick_count], me); pick_count = n;
}
#ifdef LEARNED
static void set_expected(State *S) { f32 x = expected(S, player_index(S->turn)); reward[0] = x; reward[1] = 1 - x; }
#else
enum { CUT = 1000 };
#endif
static i32 random_game(State *S) {               // S: a position to move in. Sets reward; returns 0 if there was no time
  Mark start = mark();
  for (i32 i = 0; i < (i32)LONGEST; i++) {
    #ifdef LEARNED
    if (i >= (i32)CUT && player_count == 2) { set_expected(S); return 1; } if (POLICY > 0) look_at(S);
    #endif
    if (can_judge && CUT >= 1000 && i >= (i32)SHORT) { judge(S); return 1; }
    if (now() > out_of_time) return 0; V me = S->turn; State *T = random_move(S, me); if (trouble) return 0; if (!T) break;
    #ifdef LEARNED
    last_site = pick_count ? site_of(picks[pick_count - 1]) : -1;
    #endif
    remember(me); V r = result_of(T, me); if (r) { set_reward(r); return 1; } S = tidy(commit(T, me), start);
  }
  set_reward(v_draw); return 1;
}
static void learn_habits(void) {
  for (i32 i = 0; i < played_count; i++) { Played *p = &played[i]; for (i32 k = 0; k < p->picks; k++) { f32 *h = habit[p->habit[k]]; if (h[0] > 500) { h[0] *= .5f; h[1] *= .5f; } h[0] += 1; h[1] += reward[p->who]; } }
}

// ---------------------------------------------------------------- the tree
typedef struct Tree Tree;
typedef struct { V *pick; i16 picks, nth; u32 key; Tree *next; f32 games, wins, shared, shared_wins; V over; i8 lost; f32 prior, guess; } Child;       // over: the result, if the move ends the game, or NO_VALUE if nobody has looked yet
struct Tree { State *S; i32 count, who, solved, last; f32 visits; Child *child; };     // count: -1 until the moves are listed; solved: 1 + the player who can force a win
static Tree *root; static u64 games; static f64 game_time, list_time; static i32 lists;     // average times
static Tree *new_tree(State *S, i32 last) { Tree *t = blank(sizeof(Tree)); t->S = S; t->last = last; t->count = -1; t->who = player_index(S->turn); return t; }
static void list_moves(Tree *t) {                // all moves, and which of them end the game
  f64 start = now(); Mark m = mark(); V me = player[t->who]; Moves all = all_moves(t->S, me); i32 n = all.count, total = 0, safe = 1; if (trouble) return;
  f64 limit = now() + (now() - start) + 1 + move_time * .02; V *over = get(4 * n + 4); Mark before = mark(); for (i32 i = 0; i < n; i++) { over[i] = i && now() > limit ? NO_VALUE : result_of(all.list[i].S, me); if (heap_at - before.heap > MUCH && !IS_OBJ(over[i])) back_to(before); total += all.list[i].picks; for (i32 k = 0; k < all.list[i].picks; k++) safe &= !IS_OBJ(all.list[i].pick[k]) || all.list[i].pick[k] < m.heap; safe &= !IS_OBJ(over[i]) || over[i] < m.heap; }
  if (trouble) return; Child *c; V *p;
  // Everything else that was made on the way can go, unless a pick is itself new. The list is written above it first, and then moved down.
  Child *c1 = get(sizeof(Child) * n + 8); V *p1 = get(4 * total + 4); memset(c1, 0, sizeof(Child) * n); total = 0;
  for (i32 i = 0; i < n; i++) { Move *a = &all.list[i]; c1[i].picks = a->picks; c1[i].nth = a->nth; c1[i].over = over[i]; for (i32 k = 0; k < a->picks; k++) p1[total++] = a->pick[k]; }
  c = c1; p = p1;
  #ifdef LEARNED
  if (PUCT > 0) {                                // how likely each move is, from its picks
    look_at(t->S); last_site = t->last; f32 sum = 0; for (i32 i = 0; i < n; i++) { Move *a = &all.list[i]; f32 x = 0; i32 before = -1; for (i32 k = 0; k < a->picks; k++) { x += pick_score(t->who, a->pick[a->picks + k], a->pick[k], before); before = site_of(a->pick[k]); } sum += c1[i].prior = power_of_e(x); } for (i32 i = 0; i < n; i++) c1[i].prior /= sum;
  }
  if (GUESS > 0 && player_count == 2) for (i32 i = 0; i < n; i++) { f32 x = expected(all.list[i].S, player_index(next_player(all.list[i].S, me))); c1[i].guess = t->who ? 1 - x : x; }
  #endif
  if (safe) { back_to(m); c = get(sizeof(Child) * n + 8); p = get(4 * total + 4); if ((u8 *)p + 4 * total <= (u8 *)c1) { memcpy(c, c1, sizeof(Child) * n); memcpy(p, p1, 4 * total); } else { memcpy(c, c1, sizeof(Child) * n); p = p1; if (heap_at < REF(p1) + 4 * total + 64) heap_at = (REF(p1) + 4 * total + 127) & ~63u; } }
  total = 0; for (i32 i = 0; i < n; i++) { c[i].pick = p + total; total += c[i].picks; c[i].key = key_of(c[i].pick, c[i].picks); if (player_index(c[i].over) == t->who) t->solved = t->who + 1; }
  t->child = c; t->count = n; list_time += now() - start; lists++;
}
static i32 best_child(Tree *t) {
  i32 best = -1; f32 top = -1e9f, l = ln(t->visits + 1);
  #ifdef LEARNED
  f32 many = square_root(t->visits + 1);
  #endif
  for (i32 i = 0; i < t->count; i++) {
    Child *c = &t->child[i]; if (c->lost) continue; if (t->solved == t->who + 1) { if (c->over && c->over != NO_VALUE ? player_index(c->over) == t->who : c->next && c->next->solved == t->who + 1) return i; continue; }
    #ifdef LEARNED
    f32 g = c->games + GUESS, w = c->wins + GUESS * c->guess, extra = PUCT * c->prior * many / (c->games + 1);
    #else
    f32 g = c->games, w = c->wins, extra = 0;
    #endif
    f32 q = g > 0 ? w / g : 0, r = (c->shared_wins + .5f) / (c->shared + 1), b = c->shared / (c->shared + g + g * c->shared / SHARE + .001f); if (g <= 0) b = 1;
    f32 v = q + b * (r - q) + extra + EXPLORE * square_root(l / (c->games + 1)) + (rnd() & 255) * 1e-5f; if (v > top) { top = v; best = i; }
  }
  return best;
}
static void solve(Tree *t) {                     // can the player to move force a win, or is every move lost?
  if (t->solved || t->count < 1) return; i32 other = 0;
  for (i32 i = 0; i < t->count; i++) {
    Child *c = &t->child[i]; i32 s = c->over ? (player_index(c->over) < player_count ? player_index(c->over) + 1 : 0) : c->next ? c->next->solved : 0;
    if (s == t->who + 1) { t->solved = s; return; } if (s) { c->lost = 1; if (!other) other = s; else if (other != s) other = -1; } else other = -1;
  }
  if (other > 0) t->solved = other; else { i32 left = 0; for (i32 i = 0; i < t->count; i++) left |= !t->child[i].lost; if (!left) for (i32 i = 0; i < t->count; i++) t->child[i].lost = 0; }
}
// What estimate() tells about the search: the share of each player in the games that began with each move, and which move led when.
static f32 *root_share; static i32 leading, led_since; enum { MARKS = 80 }; static i16 led_at[MARKS]; static i32 next_mark, mark_count;      // led_at: the leading move after 1, 2, 3 ... games, each time a quarter more
static void watch_search(void) { root_share = get(4 * root->count * player_count + 4); memset(root_share, 0, 4 * root->count * player_count); leading = -1; led_since = mark_count = 0; next_mark = 1; }
static void note_game(i32 i) {                   // a game that began with move i has been counted
  i32 n = root->visits; for (i32 k = 0; k < player_count; k++) root_share[i * player_count + k] += reward[k];
  if (leading < 0 || i != leading && root->child[i].games > root->child[leading].games) { leading = i; led_since = n; }
  if (n >= next_mark && mark_count < MARKS) { led_at[mark_count++] = leading; next_mark = n + n / 4 + 1; }
}
static Child *chosen;                            // the answer of the last call of choose, or null
static i32 forced = -1;                          // the move that the next game must begin with, or -1: see survey()
static i32 step(void) {                          // one more game; returns 0 if time or memory ran out
  static Tree *path[1000]; static i32 at[1000]; i32 depth = 0, done = 0; Tree *t = root; played_count = 0; State *S = 0;
  for (;;) {
    if (t->count < 0) { list_moves(t); if (trouble) return 0; }
    if (!t->count) { set_reward(v_draw); done = 1; path[depth] = t; break; }
    i32 i = t == root && forced >= 0 ? forced : best_child(t); if (i < 0) { t->solved = 0; for (i32 k = 0; k < t->count; k++) t->child[k].lost = 0; i = best_child(t); if (i < 0) i = 0; } Child *c = &t->child[i]; path[depth] = t; at[depth++] = i; V me = player[t->who];
    pick_count = c->picks; for (i32 k = 0; k < c->picks; k++) picks[k] = c->pick[k]; remember(me);
    if (c->over && c->over != NO_VALUE) { set_reward(c->over); done = 1; break; }
    if (!c->next) {
      f64 g = games ? game_time / games : 1, l = lists ? list_time / lists : 1; i32 wait = l > g ? (i32)(l / g) : 1; if (wait > 30) wait = 30; if (CUT < 1) wait = 1; Mark m = mark();
      S = given_move(t->S, me, c->pick, c->picks, c->nth); if (!S) { fail("a move was lost"); return 0; }
      if (c->over) { V r = c->over = result_of(S, me); if (trouble) return 0; if (r) { set_reward(r); if (!IS_OBJ(r)) back_to(m); games++; done = 1; break; } } S = commit(S, me);
      if (c->games >= wait && heap_at < (HEAP / 4 * 3)) c->next = new_tree(S, c->picks ? site_of(c->pick[c->picks - 1]) : -1); else { f64 start = now();
        #ifdef LEARNED
        f32 first = 0; if (MIX > 0 && player_count == 2) { set_expected(S); first = reward[0]; } last_site = c->picks ? site_of(c->pick[c->picks - 1]) : -1;
        #endif
        i32 ok = random_game(S); back_to(m);
        #ifdef LEARNED
        if (MIX > 0 && player_count == 2) { reward[0] += MIX * (first - reward[0]); reward[1] = 1 - reward[0]; }
        #endif
        if (!ok) return 0; game_time += now() - start; games++; done = 1; break; }
    }
    t = c->next; if (depth >= 990) { set_reward(v_draw); done = 1; break; }
    if (t->solved) { for (i32 k = 0; k < player_count; k++) reward[k] = k == t->solved - 1; done = 1; break; }
  }
  if (!done) return 0; learn_habits();
  static u32 seen[4096][2]; static u32 stamp; stamp += 16;       // which moves were made in this game, by whom: the lowest bits of the stamp are not used
  static u32 mask[4096]; i32 last = played_count;
  for (i32 d = depth - 1; d >= 0; d--) {
    Tree *a = path[d]; for (; last > d; last--) { Played *p = &played[last - 1]; u32 h = p->key & 4095; while (seen[h][0] == stamp && seen[h][1] != p->key) h = h + 1 & 4095; if (seen[h][0] != stamp) { seen[h][0] = stamp; seen[h][1] = p->key; mask[h] = 0; } mask[h] |= 1u << p->who; }
    a->visits++; Child *c = &a->child[at[d]]; f32 r = reward[a->who]; c->games++; c->wins += r;
    for (i32 i = 0; i < a->count; i++) { Child *b = &a->child[i]; u32 h = b->key & 4095; while (seen[h][0] == stamp && seen[h][1] != b->key) h = h + 1 & 4095; if (seen[h][0] == stamp && mask[h] >> a->who & 1) { b->shared++; b->shared_wins += r; } }
    solve(a);
  }
  note_game(at[0]); return 1;
}

#ifdef LEARNED
static void tell(void);
#include "general_deep.h"
#endif

// ---------------------------------------------------------------- requests
static i32 last_of_request; static State *position; static V over;           // the position of the request; over: the result, or none
static Mark ready;                               // everything after this belongs to one request
static i32 read_request(void) {
  back_to(ready); trouble = 0; root = 0; const char *s = in_text; position = deal(s); over = NONE; last_of_request = -1; if (trouble) return 0;
  while ((s = next_line(s)) && *s) { if (over) return 0; V me = position->turn; State *S = named_move(position, me, s); if (!S || trouble) return 0; last_of_request = named_last; over = result_of(S, me); position = commit(S, me); }
  return !trouble;
}
static void warm_up(void) {                      // play a little, so that what depends only on the board is known before the clock runs
  f64 start = now(); u32 from = heap_at; State *S = deal(0); all_moves(S, first_player); out_of_time = start + 700;
  f32 length = 0, ended = 0; i32 tried = 0;
  while (!trouble && now() < out_of_time && heap_at - from < 80 << 20 && notes < NOTES / 2) {
    played_count = 0; State *T = S; V r = NONE; f32 ahead[8]; i32 looks = 0, i = 0; tried++;
    for (; i < (i32)LONGEST && !r && !trouble && now() < out_of_time && heap_at - from < 80 << 20 && notes < NOTES / 2; i++) {
      if (i % 7 == 3) study(T); if (i % 16 == 15 && looks < 8) { for (i32 k = 0; k < kinds; k++) kind[k].value = 1; weigh(T); ahead[looks++] = pieces[0] - pieces[1]; }
      V me = T->turn; State *N = random_move(T, me); if (!N || trouble) break; r = result_of(N, me); T = commit(N, me);
    }
    length += i; if (r) set_reward(r); if (r && reward[0] != reward[1]) { ended++; for (i32 k = 0; k < looks; k++) { good_ahead += ahead[k] * (reward[0] - reward[1]); all_ahead += ahead[k] < 0 ? -ahead[k] : ahead[k]; } }
  }
  for (i32 k = 0; k < kinds; k++) for (i32 j = 0; j < k; j++) {      // the same piece is worth the same to all players
    V a = kind[k].what, b = kind[j].what; if (IS_OBJ(a) != IS_OBJ(b) || IS_OBJ(a) && (OBJ(a)->type != PIECE || OBJ(b)->type != PIECE || OBJ(a)->item[1] != OBJ(b)->item[1])) continue;
    kind[k].seen = kind[j].seen += kind[k].seen; kind[k].moves = kind[j].moves += kind[k].moves;
  }
  f32 least = 1e9f, moves = 0; for (i32 k = 0; k < kinds; k++) { moves += kind[k].moves; f32 v = (kind[k].moves + 1) / (kind[k].seen + 1) + .3f; if (kind[k].seen > 20 && v < least) least = v; }
  for (i32 k = 0; k < kinds; k++) { f32 v = ((kind[k].moves + least) / (kind[k].seen + 1) + .3f) / least; kind[k].value = v < 1 ? 1 : v; }
  can_judge = SHORT > 0 && moves > 0 && (ended < 2 || length / tried > 45) && (ended < 8 || good_ahead >= -.1f * all_ahead);
  #ifdef COMPILED
  stop_remembering();
  #endif
  notes = 0; ready = mark(); memset(habit, 0, 8 * HABITS);
}
#ifdef COMPILED                                  // the script is in the file; what the IDE sends to load is not needed
static i32 opened(void) { if (!begin && !trouble) { const char *s = (const char *)embedded.script; open_game(s, line_end(s) - s, next_line(s)); } return !trouble; }
EXPORT_(const char *, load)(void) { if (ready.heap) return ""; if (opened()) warm_up(); return trouble ? trouble : ""; }
EXPORT_(const char *, info)(void) {
  if (!opened()) return "api 1\nname A broken player\nabout Its script cannot be read."; const char *s = (const char *)embedded.script; Mark m = mark(); out_start();
  out("api 1\nname "); for (const char *t = s; *t != '\n'; t++) out_char(*t); out(", compiled\nabout Made by tabulac from the script of this game. "); out(embedded.learned && ((const Learned *)embedded.learned)->setting[6] > 0 ? "It searches with alpha-beta" : "The search is that of the default player"); if (embedded.learned) { out(", with what it learned in "); out_int((i64)((const Learned *)embedded.learned)->games); out(" games against itself"); } out(".\ngame "); for (const char *t = s; *t != '\n'; t++) out_char(*t);
  out("\nplayers"); for (i32 i = 0; i < player_count; i++) { out_char(' '); out(name_text[player[i] >> 2]); } out("\nsites "); out_int(site_count);
  if (setup_node) out("\nmoves *"); else { out_of_time = 1e300; out("\nmoves "); out_int(all_moves(begin, first_player).count); } back_to(m); return out_text;
}
#else
EXPORT_(const char *, load)(void) {
  if (begin || trouble) return "Open the player again for a new script";
  const char *s = in_text, *game = s; i32 len = line_end(s) - s; for (i32 i = 0; i < 4 && s; i++) s = next_line(s); if (!s) return "there is no script";
  open_game(game, len, s); if (!trouble) warm_up(); return trouble ? trouble : "";
}
#endif
EXPORT_(const char *, legal)(void) {
  out_of_time = 1e300; if (!ready.heap || !read_request() || over) return ""; Moves m = all_moves(position, position->turn); u32 room = 1 << 20; char *t = get(room); Text w = { t, t + room - 1 };
  for (i32 i = 0; i < m.count; i++) { if (i) put_char(&w, '\n'); write_move(&w, &m.list[i]); } *w.at = 0; return t;
}
// One whole game in which every legal move has the same chance, for counting: the number of turns, the legal moves of all positions
// together, and the result; or - if the game did not end. Moves that come twice count twice, as in the interpreter.
typedef struct { Then then; State *got; i32 count; } Any;
static i32 any_move(Then *t, State *S) { Any *a = (Any *)t; if (!below(++a->count)) a->got = copy_state(S); return !!trouble; }
EXPORT_(const char *, trial)(i32 seed, i32 most) {
  if (!ready.heap) return "? call load first"; back_to(ready); trouble = 0; notes_lost = 0; out_of_time = 1e300; seed_rng(seed); State *S = deal(0); i32 turns = 0; i64 sum = 0; V r = NONE; Mark start = mark();
  while (turns < most && !r && !trouble) {
    V me = S->turn; Any a = { { any_move }, 0, 0 }; mode = EVERY; pick_count = 0; run(move_node, with_turn(S, me), me, 0, &a.then); if (trouble) break; sum += a.count; if (!a.count) break;
    turns++; State *T = rested(a.got, me); r = result_of(T, me); S = tidy(commit(T, me), start);
  }
  if (notes_lost) fail("this game needs too much memory"); char t[400]; Text w = { t, t + 399 }; if (r && !trouble) write_value(&w, r); *w.at = 0; out_start(); if (trouble) { out("? "); out(trouble); } else { out_int(turns); out_char(' '); out_int(sum); out_char(' '); out(r ? t : "-"); }
  back_to(ready); trouble = 0; return out_text;
}
// How good is every legal move? The same number of games begins with each, unlike in choose, which soon leaves bad moves alone. One line for each move:
// the part of its games that the player to move won, the number of these games, and the move. At least least games for each, however long that takes.
EXPORT_(const char *, survey)(f64 ms, i32 seed, i32 least) {
  f64 start = now(); chosen = 0; if (!ready.heap) return "? call load first"; if (!read_request()) return "? this is not a game by these rules"; if (over) return "? the game is over"; seed_rng(seed);
  for (i32 i = 0; i < HABITS; i++) { habit[i][0] *= .3f; habit[i][1] *= .3f; }
  out_of_time = 1e300; move_time = ms; games = 0; game_time = list_time = 0; lists = 0; root = new_tree(position, last_of_request); list_moves(root); if (!trouble) watch_search();
  for (i32 round = 0; !trouble && (round < least || now() < start + ms); round++) for (i32 i = 0; i < root->count && !trouble; i++) { forced = i; step(); }
  forced = -1; if (trouble) return "? this position is too much for me"; u32 room = 1 << 20; char *t = get(room); if (trouble) return "? this position is too much for me"; Text w = { t, t + room - 1 };
  for (i32 i = 0; i < root->count; i++) {
    Child *c = &root->child[i]; i32 s = c->over && c->over != NO_VALUE ? (player_index(c->over) < player_count ? player_index(c->over) + 1 : 0) : c->next ? c->next->solved : 0; f32 x = s ? s == root->who + 1 : c->games ? c->wins / c->games : .5f;
    if (i) put_char(&w, '\n'); out_start(); out_fixed(x, 4); out_char(' '); out_int(c->games); out_char(' '); for (const char *o = out_text; *o; o++) put_char(&w, *o); Move m = { 0, c->pick, c->picks, c->nth }; write_move(&w, &m);
  }
  *w.at = 0; return t;
}
static Child *most_played(Tree *t) { Child *b = 0; for (i32 i = 0; i < t->count; i++) { Child *c = &t->child[i]; if (!c->lost && (!b || c->games > b->games)) b = c; } return b ? b : t->child; }
static void out_picks(Child *c) { char t[400]; Text w = { t, t + 399 }; Move m = { 0, c->pick, c->picks, c->nth }; write_move(&w, &m); *w.at = 0; out(t); }
static void tell(void) {
  #ifdef LEARNED
  if (DEEP > 0 && player_count == 2) { out_start(); if (deep_value > DEEP_SURE) out("a sure win"); else if (deep_value < -DEEP_SURE) out("a lost position"); else { out_fixed(100 * squash(deep_value * .001f), 0); out("% wins"); } out(", depth "); out_int(deep_depth); out(", "); out_count(games); out(" positions"); out_report(); return; }
  #endif
  Child *c = most_played(root); out_start(); if (root->solved == root->who + 1) out("a sure win"); else if (root->solved) out("a lost position"); else { out_fixed(c->games ? 100 * c->wins / c->games : 0, 0); out("% wins"); }
  out(", "); out_count(games); out(" games"); Tree *t = root; for (i32 d = 0; d < 4 && t && t->count > 0; d++) { c = most_played(t); if (!c->games) break; out(", "); out_picks(c); t = c->next; } out_report();
}
static Child *think(f64 start, f64 ms) {         // the best move in position, or null if there is none
  for (i32 i = 0; i < HABITS; i++) { habit[i][0] *= .3f; habit[i][1] *= .3f; }
  out_of_time = start + ms * .95 - 5; move_time = ms; games = 0; game_time = list_time = 0; lists = 0; root = new_tree(position, last_of_request); f64 next = start + 250; list_moves(root); if (trouble || !root->count) return 0; watch_search(); if (trouble) return 0;
  #ifdef LEARNED
  if (DEEP > 0 && player_count == 2) return root->count > 1 ? deep_think() : root->child;
  #endif
  if (root->count > 1) while (!root->solved && step()) { f64 t = now(); if (t > out_of_time) break; if (t > next) { tell(); next = t + 250; } }
  i32 b = -1; if (root->solved == root->who + 1) b = best_child(root); return b >= 0 ? &root->child[b] : most_played(root);
}
EXPORT_(const char *, choose)(f64 ms, i32 seed) {
  f64 start = now(); chosen = 0; if (!ready.heap) return "? call load first"; if (!read_request()) return "? this is not a game by these rules"; if (over) return "? the game is over"; seed_rng(seed);
  Child *c = think(start, ms); if (trouble) return "? this position is too much for me"; if (!c) return "? there is no legal move"; tell(); chosen = c; out_start(); out_picks(c); return out_text;
}
// What the last search found out, for programs: see docs/players.md. Nothing if there was only one move, because then it did not search.
EXPORT_(const char *, estimate)(void) {
  out_start(); if (!chosen || !root) return out_text; i32 sure = root->solved; if (!sure && chosen->over && chosen->over != NO_VALUE && player_index(chosen->over) < player_count) sure = player_index(chosen->over) + 1;
  #ifdef LEARNED
  if (DEEP > 0 && player_count == 2 && root->count > 1) {
    f32 x = squash(deep_value * .001f); if (deep_value > DEEP_SURE) sure = root->who + 1; if (deep_value < -DEEP_SURE) sure = 2 - root->who; if (root->who) x = 1 - x;
    if (!sure) { out("chances "); out_fixed(x, 4); out_char(' '); out_fixed(1 - x, 4); }
  }
  #endif
  i32 n = root->visits; Child *c = chosen; i32 at = c - root->child;
  if (sure) { out("chances"); for (i32 k = 0; k < player_count; k++) out(k == sure - 1 ? " 1" : " 0"); out("\nsure "); out(name_text[player[sure - 1] >> 2]); }
  else if (n && c->games) {                      // from all games, not only those of the best move: that one looks too good to the player who picked it
    out("chances"); for (i32 k = 0; k < player_count; k++) { f32 x = 0; for (i32 i = 0; i < root->count; i++) x += root_share[i * player_count + k]; out_char(' '); out_fixed(x / n, 4); }
  }
  if (n < 20 || !c->games) return out_text; f32 many = 0; for (i32 i = 0; i < root->count; i++) { f32 p = root->child[i].games / n; many += p * p; }
  i32 k = 0; for (i32 m = 1; k < mark_count - 1 && m + m / 4 + 1 <= n / 10; k++) m = m + m / 4 + 1; Child *e = &root->child[led_at[k]];
  out("\ngames "); out_int(n); out("\nchoices "); out_fixed(1 / many, 2); out("\nsettled "); out_fixed(leading == at ? (f32)led_since / n : 1, 4);
  out("\nvalue "); out_fixed(sure ? sure == root->who + 1 : c->wins / c->games, 4); out_char(' '); out_int(c->games); out("\nearly "); out_fixed(e == c && sure ? sure == root->who + 1 : e->lost ? 0 : e->wins / e->games, 4); out_char(' '); out_int(e->games); out_char(' '); out_picks(e); return out_text;
}
#ifndef COMPILED
EXPORT_(const char *, info)(void) { return "api 1\nname Any game\nabout Reads the script and plays any game, with one search for all.\ngame *\nplayers *\nsites *\nmoves *"; }
#endif
EXPORT_(const char *, problem)(void) { return trouble ? trouble : ""; }
EXPORT_(f64 , speed)(i32 what) { return what == 0 ? games : what == 1 ? game_time / games : what == 2 ? list_time / lists : heap_at; }
#ifdef TUNE
EXPORT_(void , tune)(i32 i, f32 v) { f32 *all[] = { &EXPLORE, &SHARE, &LONGEST, &DRAWS, &SHORT, &WORTH }; *all[i] = v; }
#endif
#ifdef TUNE
EXPORT_(const char *, judged)(void) { out_start(); out(can_judge ? "judges " : "plays on "); out_fixed(good_ahead, 1); out(" of "); out_fixed(all_ahead, 1); for (i32 i = 0; i < kinds; i++) { out(", "); char t[100]; Text w = { t, t + 99 }; write_value(&w, kind[i].what); *w.at = 0; out(t); out_char(' '); out_fixed(kind[i].value, 1); } return out_text; }
EXPORT_(const char *, outcome)(void) { out_of_time = 1e300; read_request(); out_start(); if (over) { char t[200]; Text w = { t, t + 199 }; write_value(&w, over); *w.at = 0; out(t); } return out_text; }
EXPORT_(i32 , turn)(void) { return player_index(position->turn); }
#endif
