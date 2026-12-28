// The second kind of search of compiled players: alpha-beta, for any game of two players whose moves have no chance in them.
// Part of general_search.h, for compiled players and for the compiler.
//
// It looks at all lines of play one move deeper each time, and leaves out what cannot change the result. The learned value (general_learned.h)
// judges the positions where it stops. What was learned about picks says which moves to look at first; late moves are looked at less deeply.
SETTING(LATE, 1)          // look less deeply at late moves
enum { DEEP_WIN = 1000000, DEEP_SURE = DEEP_WIN - 2000, KNOWN_LINES = 1 << 18, DEEPEST = 60 };
typedef struct { u32 check; i32 value; i16 move; i8 depth, kind; } Line;      // kind: 0: exactly value, 1: at least, -1: at most
static Line line_table[KNOWN_LINES]; static f32 order_table[2][HABITS]; static i32 deep_stopped, deep_depth, deep_value; static u64 deep_keys[256], deep_most;      // deep_most: how many positions it may look at; 0: until the time is over
static void (*deep_lesson)(const State *S, i32 value, i32 kind);      // while learning: called for each position whose value has been searched
static u32 whole_code(V v) {                     // the same for equal values, wherever they are
  if (!IS_OBJ(v)) return mix(v + 1); Obj *o = OBJ(v); if (o->type == FRACTION) return mix((u32)(((Fraction *)o)->number * 1024)); if (o->type > WHOLE) return 9; if (o->type == WHOLE) o = set_of(v);
  u32 h = o->type * 77 + 5; if (o->type == BITS) for (i32 i = 0; i < site_words; i++) h = mix(h ^ o->item[i]) + i; else if (o->type == SET) for (i32 i = 0; i < o->count; i++) h += mix(whole_code(o->item[i])); else for (i32 i = 0; i < o->count; i++) h = mix(h ^ whole_code(o->item[i])) + i; return h;
}
static u64 key_of_state(const State *S) {
  u64 h = whole_code(S->turn) + 1; for (i32 i = 0; i < slots; i++) { V v = S->v[i]; h = (h ^ (IS_OBJ(v) ? whole_code(v) ^ 0x80000000u : v)) * 0x9e3779b97f4a7c15ull; h ^= h >> 29; } return h;
}
static void count_pieces(const State *S, i32 *own) { own[0] = own[1] = 0; for (i32 i = 0; i < slots; i++) { V o = owner_of(S->v[i]); if (o == player[0]) own[0]++; else if (o == player[1]) own[1]++; } }
static i32 deep_judge(State *S) {                // for the player to move
  i32 who = player_index(S->turn); look_at(S); f32 x = STEEP * ahead(who); if (PIECES > 0) { weigh(S); x += PIECES * (pieces[0] - pieces[1]); } if (who) x = -x; return (i32)((x > 50 ? 50 : x < -50 ? -50 : x) * 1000);
}
static i32 deep_result(V r, V me, i32 ply) { i32 w = player_index(r); return w >= player_count ? 0 : player[w] == me ? DEEP_WIN - ply : ply - DEEP_WIN; }
typedef struct { i32 n; f32 *score; u16 *nth; } Order;
static Order in_order(const Moves *all, State *S, i32 last, i32 first) {      // the likely moves first
  i32 n = all->count, who = player_index(S->turn); Order o = { n, get(4 * n + 4), get(2 * n + 4) }; look_at(S); last_site = last;
  for (i32 i = 0; i < n; i++) {
    const Move *a = &all->list[i]; f32 x = order_table[who][key_of(a->pick, a->picks) & HABITS - 1]; i32 before = -1; for (i32 k = 0; k < a->picks; k++) { x += pick_score(who, a->pick[a->picks + k], a->pick[k], before); before = site_of(a->pick[k]); }
    o.score[i] = i == first ? 1e9f : x; o.nth[i] = i;
  }
  return o;
}
static i32 next_in_order(Order *o, i32 i) {      // puts the best of the rest at place i
  i32 b = i; for (i32 k = i + 1; k < o->n; k++) if (o->score[o->nth[k]] > o->score[o->nth[b]]) b = k; u16 t = o->nth[i]; o->nth[i] = o->nth[b]; o->nth[b] = t; return o->nth[i];
}
static i32 last_of(const Move *a) { return a->picks ? site_of(a->pick[a->picks - 1]) : -1; }
static i32 deep(State *S, i32 depth, i32 alpha, i32 beta, i32 ply, i32 last) {      // the value for the player to move
  games++; if (deep_stopped || deep_most && games > deep_most || now() > out_of_time) { deep_stopped = 1; return 0; } if (depth <= 0) return deep_judge(S); V me = S->turn; i32 who = player_index(me), start = alpha, best = -DEEP_WIN * 2, first = -1, best_at = -1; Mark m = mark();
  u64 key = key_of_state(S); for (i32 i = ply - 2; i >= 0; i--) if (deep_keys[i] == key) return 0; deep_keys[ply] = key; Line *line = &line_table[key & KNOWN_LINES - 1];
  if (line->check == (u32)(key >> 32)) { first = line->move; i32 v = line->value; if (line->depth >= depth && (!line->kind || (line->kind > 0 ? v >= beta : v <= alpha))) return v; }
  Moves all = all_moves(S, me); if (trouble || now() > out_of_time) { deep_stopped = 1; back_to(m); return 0; } i32 n = all.count; if (!n) { back_to(m); return 0; }
  Order o = in_order(&all, S, last, first); i32 own[2], left[2]; count_pieces(S, own);
  for (i32 i = 0; i < n; i++) {
    i32 at = next_in_order(&o, i); Move *a = &all.list[at]; Mark before = mark(); i32 v;
    V r = result_of(a->S, me); if (r) v = deep_result(r, me, ply + 1);
    else {
      State *T = commit(a->S, me); i32 turn = T->turn != me, l = last_of(a), next = depth - 1, less = 0;
      #define LOOK(d, lo, hi) (turn ? -deep(T, d, -(hi), -(lo), ply + 1, l) : deep(T, d, lo, hi, ply + 1, l))
      if (LATE > 0 && depth > 1 && i >= 3) { count_pieces(a->S, left); if (left[1 - who] >= own[1 - who]) less = 1 + (i >= 12) + (depth > 5 && i >= 6); }      // but not at captures
      if (!i || beta - alpha == 1 && !less) v = LOOK(next, alpha, beta); else { v = LOOK(next - less < 0 ? 0 : next - less, alpha, alpha + 1); if (v > alpha && (less || v < beta)) v = LOOK(next, alpha, beta); }
    }
    back_to(before); if (deep_stopped || trouble) { deep_stopped = 1; back_to(m); return 0; }
    if (v > best) { best = v; best_at = at; if (v > alpha) alpha = v; if (alpha >= beta) { f32 *h = &order_table[who][key_of(a->pick, a->picks) & HABITS - 1]; *h += (4 - *h) * .02f * depth; break; } }
    else { f32 *h = &order_table[who][key_of(a->pick, a->picks) & HABITS - 1]; *h -= *h * .01f; }
  }
  if (deep_lesson) deep_lesson(S, best, best >= beta ? 1 : best <= start ? -1 : 0);
  back_to(m); *line = (Line){ (u32)(key >> 32), best, best_at, depth, best >= beta ? 1 : best <= start ? -1 : 0 }; return best;
}
static Child *deep_think(void) {                 // root has its moves. Returns the best one
  memset(line_table, 0, sizeof line_table); memset(order_table, 0, sizeof order_table);
  i32 n = root->count; Child **order_ = get(sizeof(Child *) * n); State **after = get(sizeof(State *) * n); V me = player[root->who]; deep_stopped = deep_depth = deep_value = 0; deep_keys[0] = key_of_state(root->S);
  look_at(root->S); last_site = root->last; Moves all = all_moves(root->S, me); if (trouble) return 0; if (all.count != n) return root->child;
  Order o = in_order(&all, root->S, root->last, -1); for (i32 i = 0; i < n; i++) { i32 k = next_in_order(&o, i); order_[i] = &root->child[k]; after[i] = all.list[k].S; }
  Child *best = order_[0]; f64 begun = now(), next = begun + 250;
  for (i32 depth = 1; depth <= DEEPEST && !deep_stopped; depth++) {
    i32 alpha = -DEEP_WIN * 2, top = 0;
    for (i32 i = 0; i < n; i++) {
      Child *c = order_[i]; Mark before = mark(); i32 v; V r = c->over && c->over != NO_VALUE ? c->over : result_of(after[i], me); if (trouble) return 0;
      if (r) v = deep_result(r, me, 1);
      else {
        State *T = commit(after[i], me); i32 turn = T->turn != me, l = c->picks ? site_of(c->pick[c->picks - 1]) : -1, ply = 0, beta = DEEP_WIN * 2;
        if (!i) v = LOOK(depth - 1, alpha, beta); else { v = LOOK(depth - 1, alpha, alpha + 1); if (v > alpha) v = LOOK(depth - 1, alpha, beta); }
      }
      back_to(before); if (deep_stopped) break; if (v > alpha) { alpha = v; top = i; best = c; deep_value = v; }
      if (top == i && i) { State *s = after[i]; for (i32 k = i; k; k--) { order_[k] = order_[k - 1]; after[k] = after[k - 1]; } order_[0] = c; after[0] = s; top = 0; }
    }
    if (!deep_stopped) deep_depth = depth; if (alpha > DEEP_SURE || !deep_stopped && alpha < -DEEP_SURE) break; if (now() > next) { tell(); next = now() + 250; }
  }
  return trouble ? 0 : best;
}
