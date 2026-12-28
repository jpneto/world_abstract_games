// The functions that the code made by compiler/tabulac.c calls, and what ties that code to the trees of general.c.
// Part of general.c when it is built with -DCOMPILED.
_Static_assert(offsetof(Obj, type) == 0 && offsetof(Obj, unique) == 1 && offsetof(Obj, site) == 4 && offsetof(Obj, count) == 8 && offsetof(Obj, item) == 12 && BITS == 3 && STATE == 6, "tabulac.c knows these places");
_Static_assert(offsetof(State, turn) == 12 && offsetof(State, v) == 32 && offsetof(Code, by_site) == 36 && offsetof(Env, up) == 4, "tabulac.c knows these places");
V scratch[1100], kept_value[sizeof kept_list / 4]; i16 *site_slots[256];      // scratch: arguments; site_slots: for each state on sites, where it is kept
static Var *var_list[256];
static void attach(Node *end, Node *move) {      // puts the compiled functions into the trees
  list_all(end, move); if (trouble) return;
  for (Var *v = vars; v; v = v->next) { if (v->id >= 256) { fail("too many states"); return; } var_list[v->id] = v; site_slots[v->id] = v->by_site; }
  for (i32 i = 0; i < kept; i++) kept_value[i] = NO_VALUE;
  if (codes != embedded.codes || entries != embedded.entries || kept != embedded.kept || odds != embedded.odds || fingerprint != embedded.fingerprint) { fail("this player was not compiled correctly"); return; }
  for (i32 i = 0; i < codes; i++) { Node *b = code_list[i]->body; if (b->op != CONST && b->op != ONCE && b->op != AFTER && b->op != NO_AFTER) b->fn = (void *)(embedded.functions + i); }      // the exceptions are what compiled code asks general.c for
  for (i32 i = 0; i < entries; i++) entry_list[i]->fn = (void *)(embedded.functions + codes + i);
}
static V keep(i32 k) { V v = eval(kept_list[k - 1], 0, 0, 0); note(&kept_value[k - 1]); return kept_value[k - 1] = v; }
V EXPORT(h_keep)(i32 k) { V v = kept_value[k - 1]; return v == NO_VALUE ? keep(k) : v; }
V EXPORT(h_call)(i32 k, State *S, V me) { Code *c = code_list[k - 1]; Env e[c->params + 1]; for (i32 i = 0; i < c->params; i++) { e[i].v = scratch[i]; e[i].up = i ? &e[i - 1] : 0; } return call_with(c, S, me, e); }
i32 forgets[sizeof code_list / 4];               // functions whose results are not worth remembering, as they are hardly ever asked for again
static void stop_remembering(void) { for (i32 i = 0; i < codes; i++) { Code *c = code_list[i]; forgets[i] = c->asked > 200 && c->found < c->asked / 4; } }
enum { PAIRS = 1 << 15 }; static V pair_table[PAIRS][4];      // results of functions of two arguments that depend only on the board, such as (step d s)
V EXPORT(h_call_2)(i32 k, State *S, V me, V a, V b) {
  V *t = pair_table[mix(a * 31 ^ b ^ (u32)k << 20) & PAIRS - 1]; if (t[1] == a && t[2] == b && t[0] == k) return t[3];
  scratch[0] = a; scratch[1] = b; V v = h_call(k, S, me); if (t[0] || trouble || IS_OBJ(a) && !OBJ(a)->unique || IS_OBJ(b) && !OBJ(b)->unique) return v;
  for (i32 i = 0; i < 4; i++) note(&t[i]); t[0] = k; t[1] = a; t[2] = b; t[3] = v; return v;
}
V EXPORT(h_odd)(i32 k, State *S, V me, Env *env) { return eval(odd_list[k - 1], S, me, env); }
Env *EXPORT(h_env)(V v, Env *up) { Env *e = get(sizeof(Env)); e->v = v; e->up = up; return e; }
V EXPORT(h_tuple)(i32 n) { return tuple(TUPLE, n, scratch); }
V EXPORT(h_set)(i32 n) { V v[n + 1]; memcpy(v, scratch, 4 * n); Builder b = { 0 }; for (i32 i = 0; i < n; i++) if (v[i]) grow(&b, v[i]); return built(&b); }
V EXPORT(h_union)(i32 n) { V v[n + 1]; memcpy(v, scratch, 4 * n); Builder b = { 0 }; for (i32 i = 0; i < n; i++) add_all(&b, v[i]); return built(&b); }
V EXPORT(h_range)(i32 n) { return range(n, scratch); }
V EXPORT(h_common)(V v, V w, i32 meet) { return common(v, w, meet); }
V EXPORT(h_piece)(V a, V b) { V v[2] = { a, b }; return tuple(PIECE, 2, v); }
V EXPORT(h_kind)(V v) { return kind_part(v); }
V EXPORT(h_owner)(V v) { return owner_of(v); }
V EXPORT(h_add)(i32 op, V a, V b) { return arithmetic(op, a, b); }
V EXPORT(h_negative)(V v) { return negative(v); }
V EXPORT(h_product)(V a, V b) { return product(a, b); }
V EXPORT(h_divided)(i32 op, V a, V b) { return divided(op, a, b); }
V EXPORT(h_extreme)(i32 op, V s) { return extreme(op, s); }
V EXPORT(h_better)(i32 op, V a, V b) { return better(op, a, b); }
V EXPORT(h_nth)(V v, V k) { return nth(v, k); }
V EXPORT(h_nth_past)(State *S, V k) { return nth_past(S, k); }
V EXPORT(h_past)(State *S) { return past_of(S); }
i32 EXPORT(h_turns)(State *S) { return S->hist->count; }
V EXPORT(h_the)(V v) { return the_one(v); }
i32 EXPORT(h_compare)(i32 op, V a, V b) { return compare(op, a, b); }
i32 EXPORT(h_same)(V a, V b) { return same(a, b); }
i32 EXPORT(h_truthy)(V v) { return truthy(v); }
i32 EXPORT(h_count)(V v) { return count(v); }
i32 EXPORT(h_no_members)(V v) { return no_members(v); }
i32 EXPORT(h_nothing_common)(V v, V w) { return nothing_common(v, w); }
i32 EXPORT(h_is_in)(V v, V s) { return is_in(v, s); }
i32 EXPORT(h_same_then)(State *S, V s, i32 var) { return same_then(S, s, var < 0 ? 0 : var_list[var]); }
State *EXPORT(h_state)(State *S, V s) { if (TYPE(s) == STATE) return (State *)s; fail("under needs a position"); return S; }
V EXPORT(h_whole)(State *S, i32 var) { const Var *v = var_list[var]; Whole *w = get(sizeof(Whole)); w->type = WHOLE; w->unique = 0; w->site = -1; w->of = S; w->var = v->id; w->first = v->first; w->count = v->size; w->set = 0; return (V)w; }
V EXPORT(h_read)(State *S, i32 var, i32 n) { V k[n + 1]; for (i32 i = 0; i < n; i++) k[i] = canon(scratch[i]); i32 s = slot(var_list[var], k); return s < 0 ? NONE : S->v[s]; }
i32 EXPORT(h_site)(V v) { return site_of(v); }
// loops: over the bits of a set of sites, or over a list, which h_list makes of anything else
Obj *EXPORT(h_list)(V set, i32 in_order) { static Obj none; Obj *o = in_order && set ? ordered(set) : members(set, 0); return o ? o : &none; }
Obj *EXPORT(h_bits)(void) { return no_bits(); }
Builder *EXPORT(h_builder)(void) { return blank(sizeof(Builder)); }
void EXPORT(h_add_all)(Builder *b, V s) { add_all(b, s); }
void EXPORT(h_grow)(Builder *b, V v) { grow(b, v); }
V EXPORT(h_built)(Builder *b) { return built(b); }
V EXPORT(h_filter)(State *S, V set, i32 var, V key, i32 how) {      // the members for which a state is key; how: 1: rather is not key; 2: rather its owner is key
  key = canon(key); Var *r = var_list[var]; Obj *o = members(set, 0); i32 want = !(how & 1); Builder b = { 0 }; if (!o) return built(&b);
  if (o->type == BITS && r->by_site) return matching(S, o, r, key, want, how >> 1);
  if (o->type == BITS) o = ordered(set); for (i32 i = 0; i < o->count; i++) { V k = o->item[i]; i32 s = slot(r, &k); V v = s < 0 ? NONE : S->v[s]; if (how & 2) v = owner_of(v); if ((v == key) == want) grow(&b, k); } return built(&b);
}
// close: a flood over sites, or a growing list if something else turns up
typedef struct { Builder b; Obj *todo; V within; i32 next; } Flood;
Flood *EXPORT(h_flood)(V seed, V within, i32 limited) {      // limited: every step stays within a set
  Flood *f = blank(sizeof(Flood)); add_all(&f->b, seed); f->within = limited ? within ? within : (V)h_bits() : 0; if (f->b.bits && !f->b.list) f->todo = same_bits(f->b.bits); return f;
}
static inline V flood_next(Flood *f) {
  if (trouble) return NONE; if (f->b.list) return f->next < f->b.list->count ? f->b.list->item[f->next++] : NONE; if (!f->todo) return NONE;
  for (i32 w = 0; w < site_words; w++) { u32 t = f->todo->item[w]; if (t) { f->todo->item[w] = t & t - 1; return site_value[w * 32 + __builtin_ctz(t)]; } } return NONE;
}
static inline void flood_add(Flood *f, V z) {
  if (!z) return; const u32 *in = TYPE(f->within) == BITS ? OBJ(f->within)->item : 0; if (f->within && !(in && TYPE(z) == BITS)) { z = common(z, f->within, 1); in = 0; }
  if (TYPE(z) == BITS && !f->b.list) for (i32 i = 0; i < site_words; i++) { u32 n = OBJ(z)->item[i] & ~f->b.bits->item[i]; if (in) n &= in[i]; f->b.bits->item[i] |= n; f->todo->item[i] |= n; }
  else {
    if (in) z = common(z, f->within, 1); if (f->b.list) { add_all(&f->b, z); return; } Obj *o = members(z, 0);
    for (i32 k = 0; o && k < o->count; k++) { i32 s = site_of(o->item[k]); if (s < 0) { add_all(&f->b, z); f->next = 0; return; } if (!HAS_BIT(f->b.bits, s)) { ADD_BIT(f->b.bits, s); ADD_BIT(f->todo, s); } }
  }
}
V EXPORT(h_flood_next)(Flood *f) { return flood_next(f); }
void EXPORT(h_flood_add)(Flood *f, V z) { flood_add(f, z); }
V EXPORT(h_flooded)(Flood *f) { return built(&f->b); }
V EXPORT(h_flood_all)(V seed, V within, i32 limited, i32 k) {      // when a step is a function of the board, such as the neighbors
  Flood *f = h_flood(seed, within, limited); Code *c = code_list[k - 1];
  for (V v; (v = flood_next(f));) { i32 s = site_of(v); V z = s >= 0 && c->by_site ? c->by_site[s] : 0; if (!z) { scratch[0] = v; z = h_call(k, 0, 0); } flood_add(f, z == NO_VALUE ? NONE : z); }
  return built(&f->b);
}
