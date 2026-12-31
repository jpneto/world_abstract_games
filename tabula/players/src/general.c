// Plays any game written in Tabula: it reads the script itself. This file is the interpreter, a port of engine/tabula.js made
// for speed; general_search.h is the player. The IDE has already checked the script, so errors are not explained here.
//
// Three things make it fast: a set of sites is a set of bits; what depends only on the board is worked out once; and all
// values of a random game live in one block of memory, which is given back in one step when the game is over.
#if defined COMPILED || !defined __wasm__
#define LEARNED
#endif
#ifdef COMPILED                                  // the common part of all players made by compiler/tabulac.c, which fills this in
volatile struct { unsigned heap, script, functions, codes, entries, kept, odds, fingerprint, learned; } embedded = { 0 };
#define SHARED
#define HEAP_START (embedded.heap ? embedded.heap : (u32)&__heap_base)
#endif
#include "player.h"

static const char *trouble;                      // the first thing that went wrong
static i32 fail(const char *why) { if (!trouble) trouble = why; return 0; }

// ---------------------------------------------------------------- memory that can be given back
// back_to(mark) frees everything taken since the mark, and undoes the changes that were noted with note(). Tables may
// therefore point to new values: their entries go away together with these values.
enum { HEAP = 300 << 20, NOTES = 1 << 20 };
typedef struct { u32 heap, notes; } Mark;
typedef struct { void *at; size_t old; u32 size; } Noted; static Noted *noted; static u32 notes; static i32 notes_lost;
static inline void note_(void *at, u32 size) { if (notes == NOTES) { notes_lost = 1; return; } Noted *n = &noted[notes++]; n->at = at; n->size = size; n->old = size == 4 ? *(u32 *)at : (size_t)*(void **)at; }
#define note(at) note_(at, sizeof *(at))         // a number or a pointer
static void *get(u32 bytes) { void *p = take(bytes, HEAP); if (!p) { fail("this game needs too much memory"); heap_at -= heap_at > (48u << 20) ? 32u << 20 : 0; p = take(bytes, HEAP); } return p; }
static void *blank(u32 bytes) { void *p = get(bytes); clear_block(p, bytes); return p; }
static Mark mark(void) { return (Mark){ heap_at, notes }; }
static void back_to(Mark m) { while (notes > m.notes) { Noted *n = &noted[--notes]; if (n->size == 4) *(u32 *)n->at = (u32)n->old; else *(void **)n->at = (void *)n->old; } heap_at = m.heap; }

#include "general_script.h"
static V number(f64 x), canon(V v); static V constant_number(f64 x) { return canon(number(x)); }

// ---------------------------------------------------------------- values
// Numbers, names and none are described in general_script.h; anything else is the address of an object. Tuples and the members of sets exist only once, so they are equal if they are the same.
enum { FRACTION, TUPLE, PIECE, BITS, SET, WHOLE, STATE };       // BITS: a set of sites; WHOLE: all contents of one state variable
typedef struct { u8 type, unique, sorted; i16 site; i32 count; V item[]; } Obj;                     // for BITS, item holds the bits, and count is -1 until it is needed
typedef struct { u8 type, unique, sorted; i16 site; f64 number; } Fraction;
typedef struct State State; typedef struct Hist { State *at; struct Hist *up; i32 count; V all; } Hist;       // the positions at the start of each turn
struct Cached { struct Cached *next; i32 code; V me, a, b, value; };
struct State { u8 type, unique, sorted; i16 site; i32 count; V turn, to; Hist *hist; V *memo; struct Cached **cache; V v[]; };       // to: who moves next, if (turn-to p) said so
typedef struct { u8 type, unique, sorted; i16 site; i32 count; State *of; i32 var, first; V set; } Whole;
#define OBJ(v) ((Obj *)AT(v))
#define TYPE(v) (IS_OBJ(v) ? OBJ(v)->type : 255)
#define IS_TUPLE(v) (TYPE(v) == TUPLE || TYPE(v) == PIECE)
#define TRUTH(b) ((b) ? v_true : v_false)
static i32 site_count; SHARED i32 site_words; SHARED V *site_value; static i32 odd_sites;       // odd_sites: some sites are not tuples
static i32 slots;                                // how many numbers hold one position

static V number(f64 x) {
  i32 i = (i32)x; if (i == x && i < 1 << 28 && i > -(1 << 28)) return WHOLE_NUMBER(i);
  Fraction *f = get(sizeof(Fraction)); f->type = FRACTION; f->unique = 0; f->site = -1; f->number = x; return REF(f);
}
static i32 is_number(V v) { return IS_INT(v) || TYPE(v) == FRACTION; }
static f64 num(V v) { return IS_INT(v) ? INT(v) : TYPE(v) == FRACTION ? ((Fraction *)AT(v))->number : fail("a number is missing"); }
static i32 site_of(V v) {                        // its place in the order of the sites, or -1
  if (IS_OBJ(v)) return OBJ(v)->site; if (odd_sites) for (i32 i = 0; i < site_count; i++) if (site_value[i] == v) return i; return -1;
}
static inline u32 mix(u32 h) { h *= 0x9e3779b1u; return h ^ h >> 15; }

enum { UNIQUE = 1 << 19 };
static u32 *unique_table, unique_count;       // all tuples, and the sets that are members of something
static V keep_unique(u32 at, V v) { note(&unique_count); if (++unique_count > UNIQUE * 3 / 4) fail("this game has too many different values"); note(&unique_table[at]); unique_table[at] = v; return v; }
static V tuple(i32 type, i32 n, const V *item) {
  V a[n + 1]; u32 h = type * 77 + n; for (i32 i = 0; i < n; i++) { a[i] = canon(item[i]); h = mix(h ^ a[i]) + i; }
  for (h = mix(h);; h++) {
    V v = unique_table[h &= UNIQUE - 1]; if (!v) break; Obj *o = OBJ(v); if (o->type != type || o->count != n) continue;
    i32 i = 0; while (i < n && o->item[i] == a[i]) i++; if (i == n) return v;
  }
  Obj *o = get(sizeof(Obj) + 4 * n); o->type = type; o->unique = 1; o->site = -1; o->count = n; for (i32 i = 0; i < n; i++) o->item[i] = a[i];
  return keep_unique(h, REF(o));
}
static V pair(V a, V b) { V t[2] = { a, b }; return tuple(TUPLE, 2, t); }

// sets
static Obj *new_bits(void) { Obj *o = get(sizeof(Obj) + 4 * site_words); o->type = BITS; o->unique = 0; o->site = -1; o->count = -1; return o; }
static inline Obj *no_bits(void) { Obj *o = new_bits(); for (i32 i = 0; i < site_words; i++) o->item[i] = 0; return o; }
static inline Obj *same_bits(const Obj *a) { Obj *o = new_bits(); for (i32 i = 0; i < site_words; i++) o->item[i] = a->item[i]; return o; }
#define HAS_BIT(o, i) ((o)->item[(i) >> 5] >> ((i) & 31) & 1)
#define ADD_BIT(o, i) ((o)->item[(i) >> 5] |= 1u << ((i) & 31))
#define EACH_BIT(i, o) for (i32 w_ = 0; w_ < site_words; w_++) for (u32 b_ = (o)->item[w_], i; b_ && ((i = w_ * 32 + __builtin_ctz(b_)), 1); b_ &= b_ - 1)
static V whole_set(Whole *w);
static Obj *set_of(V v) { return TYPE(v) == WHOLE ? OBJ(whole_set((Whole *)AT(v))) : OBJ(v); }
static i32 count(V v) {
  if (!v) return 0; if (!IS_OBJ(v)) return fail("a set is missing"); Obj *o = OBJ(v); if (o->type == FRACTION || o->type == STATE) return fail("a set is missing");
  if (o->type == BITS && o->count < 0) { i32 n = 0; for (i32 i = 0; i < site_words; i++) n += __builtin_popcount(o->item[i]); o->count = n; } return o->count;
}
typedef struct { Obj *bits, *list; i32 room; } Builder;  // collects the members of a new set: as bits while all of them are sites
static inline void grow(Builder *b, V v) {       // v is not none
  i32 s;
  if (!b->list) {
    if (site_count && (s = site_of(v)) >= 0) { if (!b->bits) b->bits = no_bits(); ADD_BIT(b->bits, s); return; }
    b->room = 16 + (b->bits ? count(REF(b->bits)) : 0); if (b->bits) b->bits->count = -1; b->list = get(sizeof(Obj) + 4 * b->room); b->list->type = SET; b->list->unique = b->list->sorted = 0; b->list->site = -1; b->list->count = 0;
    if (b->bits) EACH_BIT(i, b->bits) b->list->item[b->list->count++] = site_value[i];
  }
  v = canon(v); Obj *l = b->list; for (i32 i = 0; i < l->count; i++) if (l->item[i] == v) return;
  if (l->count == b->room) { Obj *m = get(sizeof(Obj) + 8 * b->room); memcpy(m, l, sizeof(Obj) + 4 * l->count); b->list = l = m; b->room *= 2; }
  l->item[l->count++] = v;
}
static V nothing;                                // the empty set, when there are no sites yet
static V built(Builder *b) {
  if (b->list) return REF(b->list); if (b->bits) return REF(b->bits);
  if (site_count) { Obj *o = no_bits(); o->count = 0; return REF(o); } return nothing;
}
static void add_all(Builder *b, V s) {           // the members of a set or tuple
  if (!s) return; if (!IS_OBJ(s)) { fail("a set is missing"); return; } Obj *o = set_of(s);
  if (o->type == BITS && !b->list) { if (!b->bits) b->bits = same_bits(o); else for (i32 i = 0; i < site_words; i++) b->bits->item[i] |= o->item[i]; }
  else if (o->type == BITS) EACH_BIT(i, o) grow(b, site_value[i]); else if (o->type == STATE || o->type == FRACTION) fail("a set is missing"); else for (i32 i = 0; i < o->count; i++) if (o->item[i]) grow(b, o->item[i]);
}
static i32 has(V set, V v) {                     // v is not a set, or it is unique
  if (!set) return 0; if (!IS_OBJ(set)) return fail("a set is missing"); Obj *o = set_of(set);
  if (o->type == BITS) { i32 s = site_of(v); return s >= 0 && HAS_BIT(o, s); }
  for (i32 i = 0; i < o->count; i++) if (o->item[i] == v) return 1; return 0;
}
static i32 same(V a, V b);
static V canon(V v) {                            // the one copy that stands for all equal values
  if (!IS_OBJ(v) || OBJ(v)->unique) return v; Obj *o = OBJ(v);
  if (o->type == STATE || o->type == TUPLE) return v;    // positions, and tuples of positions, are only themselves
  if (o->type == WHOLE) return canon(REF(set_of(v)));
  u32 h = o->type; if (o->type == FRACTION) h = mix((u32)(((Fraction *)o)->number * 1024)); else if (o->type == BITS) for (i32 i = 0; i < site_words; i++) h = mix(h ^ o->item[i]) + i; else for (i32 i = 0; i < o->count; i++) h += mix(o->item[i]);
  for (h = mix(h);; h++) { V u = unique_table[h &= UNIQUE - 1]; if (!u) break; if (OBJ(u)->type == o->type && same(u, v)) return u; }
  note((u32 *)o); o->unique = 1; return keep_unique(h, v);
}
static i32 same(V a, V b) {
  if (a == b) return 1; if (!IS_OBJ(a) || !IS_OBJ(b)) return 0; Obj *p = OBJ(a), *q = OBJ(b);
  if (p->type == STATE) { State *s = (State *)p, *t = (State *)q; if (q->type != STATE || s->turn != t->turn || s->to != t->to) return 0; for (i32 i = 0; i < slots; i++) if (s->v[i] != t->v[i]) return 0; return 1; }
  if (p->type == FRACTION) return q->type == FRACTION && ((Fraction *)p)->number == ((Fraction *)q)->number;
  if (p->type == TUPLE || p->type == PIECE) { if (p->type != q->type || p->unique && q->unique || p->count != q->count) return 0; for (i32 i = 0; i < p->count; i++) if (!same(p->item[i], q->item[i])) return 0; return 1; }
  if (q->type < BITS || q->type > WHOLE) return 0;
  if (p->type == WHOLE && q->type == WHOLE && ((Whole *)p)->var == ((Whole *)q)->var) { Whole *w = (Whole *)p; const V *x = w->of->v + w->first, *y = ((Whole *)q)->of->v + w->first; for (i32 i = 0; i < w->count; i++) if (x[i] != y[i]) return 0; return 1; }
  p = set_of(a); q = set_of(b); if (p->type == BITS && q->type == BITS) { for (i32 i = 0; i < site_words; i++) if (p->item[i] != q->item[i]) return 0; return 1; }
  if (count(REF(p)) != count(REF(q))) return 0; if (p->type == BITS) { Obj *t = p; p = q; q = t; } for (i32 i = 0; i < p->count; i++) if (!has(REF(q), p->item[i])) return 0; return 1;
}
static Obj *ordered(V v);
static i32 rank(V v) { return v == v_true || v == v_false ? 0 : is_number(v) ? 1 : IS_NAME(v) || !v ? 2 : IS_TUPLE(v) ? 3 : TYPE(v) == STATE ? 5 : 4; }
static i32 order(V a, V b) {                     // the canonical order of the interpreters
  if (a == b) return 0; i32 r = rank(a), q = rank(b); if (r != q) return r - q;
  if (r == 0) return a == v_false ? -1 : 1; if (r == 1) { f64 x = num(a), y = num(b); return x < y ? -1 : x > y; } if (r == 2) return text_order(name_text[a >> 2], name_text[b >> 2]); if (r == 5) return 0;
  Obj *x = r == 3 ? OBJ(a) : ordered(a), *y = r == 3 ? OBJ(b) : ordered(b); if (x->count != y->count) return x->count - y->count;
  for (i32 i = 0; i < x->count; i++) { i32 c = order(x->item[i], y->item[i]); if (c) return c; } return 0;
}
static void sort(V *a, i32 n) {                  // by merging, so that long lists do not take long
  if (n < 9) { for (i32 i = 1; i < n; i++) { V v = a[i]; i32 j = i; while (j && order(a[j - 1], v) > 0) { a[j] = a[j - 1]; j--; } a[j] = v; } return; }
  i32 h = n / 2; sort(a, h); sort(a + h, n - h); V *t = get(4 * h); memcpy(t, a, 4 * h);
  for (i32 i = 0, j = h, k = 0; i < h;) a[k++] = j < n && order(a[j], t[i]) < 0 ? a[j++] : t[i++];
}
static Obj *ordered(V v) {                       // the members as a list, in order
  if (!v) return OBJ(nothing); if (!IS_OBJ(v)) { fail("a set is missing"); return OBJ(nothing); } Obj *o = set_of(v); if (o->type == TUPLE || o->type == PIECE) return o;
  if (o->type == BITS) { Obj *l = get(sizeof(Obj) + 4 * count(REF(o))); l->type = SET; l->unique = 0; l->sorted = 1; l->site = -1; l->count = 0; EACH_BIT(i, o) l->item[l->count++] = site_value[i]; return l; }
  if (o->type != SET) { fail("a set is missing"); return OBJ(nothing); } if (!o->sorted) { sort(o->item, o->count); o->sorted = 1; } return o;
}
static i32 truthy(V v) { if (v == v_true) return 1; if (!v || v == v_false || v == WHOLE_NUMBER(0)) return 0; i32 t = TYPE(v); return t == 255 || t == FRACTION || t == STATE ? 1 : count(v) > 0; }

// text, exactly as the interpreters write it
typedef struct { char *at, *end; } Text;
static void put_char(Text *t, char c) { if (t->at < t->end) *t->at++ = c; }
static void put_text(Text *t, const char *s) { while (*s) put_char(t, *s++); }
static void put_number(Text *t, f64 x) {
  if (x < 0) { put_char(t, '-'); x = -x; } char d[24]; i32 n = 0; i64 w = (i64)x; f64 rest = x - w; do d[n++] = '0' + w % 10; while (w /= 10); while (n) put_char(t, d[--n]);
  if (rest > 0) { put_char(t, '.'); for (i32 i = 0; i < 15 && rest > 1e-9; i++) { rest *= 10; i32 k = (i32)(rest + 1e-7); put_char(t, '0' + k); rest -= k; } }
}
static void write_value(Text *t, V v) {
  if (!v) put_text(t, "none"); else if (is_number(v)) put_number(t, num(v)); else if (IS_NAME(v)) put_text(t, name_text[v >> 2]);
  else if (TYPE(v) == PIECE) { write_value(t, OBJ(v)->item[0]); put_char(t, ' '); write_value(t, OBJ(v)->item[1]); }
  else if (TYPE(v) == STATE) put_text(t, "a position");
  else { i32 tup = TYPE(v) == TUPLE; Obj *o = tup ? OBJ(v) : ordered(v); put_char(t, tup ? '(' : '{'); for (i32 i = 0; i < o->count; i++) { if (i) put_char(t, ' '); write_value(t, o->item[i]); } put_char(t, tup ? ')' : '}'); }
}

// ---------------------------------------------------------------- running it: values
#ifdef PROFILE
static Code *current; static void restore_code(void *p) { current = *(Code **)p; }
#endif
typedef struct Env { V v; struct Env *up; } Env;
typedef struct Then { i32 (*go)(struct Then *, State *); } Then;       // what follows an action; it returns 1 to stop looking for more
static V eval(const Node *a, State *S, V me, Env *env);
static i32 run(const Node *a, State *S, V me, Env *env, Then *then);
static i32 player_index(V p) { for (i32 i = 0; i < player_count; i++) if (player[i] == p) return i; return player_count; }
static u32 hash_args(const V *a, i32 n) { u32 h = n; for (i32 i = 0; i < n; i++) h = mix(h ^ a[i]) + 1; return h; }
static i32 slot(const Var *v, const V *arg) {    // where in a position this state is kept, or -1
  if (!v->binders) return v->first; if (v->by_site) { i32 s = site_of(arg[0]); return s < 0 ? -1 : v->by_site[s]; }
  for (u32 h = hash_args(arg, v->binders);; h++) { u32 k = v->table[h &= v->table_size - 1]; if (!k) return -1; const V *key = v->key + (k - 1) * v->binders; i32 i = 0; while (i < v->binders && key[i] == arg[i]) i++; if (i == v->binders) return v->first + k - 1; }
}
static V whole_set(Whole *w) {                   // as tuples (key value), where the key is a tuple too
  if (w->set) return w->set; Var *v = 0; for (v = vars; v->id != w->var;) v = v->next; Builder b = { 0 };
  for (i32 i = 0; i < v->size; i++) grow(&b, pair(tuple(TUPLE, v->binders, v->key + i * v->binders), w->of->v[v->first + i])); note(&w->set); return w->set = built(&b);
}
static Obj *members(V v, V *one) {               // for loops in any order: a set of bits, a list, or null for nothing
  if (!v) return 0; if (!IS_OBJ(v)) { fail("a set is missing"); return 0; } Obj *o = set_of(v); if (o->type == STATE || o->type == FRACTION) { fail("a set is missing"); return 0; } return o;
}
static V past_of(State *S) {
  Hist *h = S->hist; if (h->all) return h->all; Obj *o = get(sizeof(Obj) + 4 * h->count); o->type = TUPLE; o->unique = 0; o->site = -1; o->count = h->count; i32 i = h->count; for (Hist *p = h; p; p = p->up) o->item[--i] = REF(p->at); note(&h->all); return h->all = REF(o);
}
// Loops over the binders of a: a->a[from] ... a->a[to - 1] are the sets. step does the body; it returns 1 to stop.
typedef struct Loop { const Node *a; State *S; V me; i32 (*step)(struct Loop *, Env *); i32 to, in_order; V value; Builder *out; State *target; u8 *done; } Loop;
static i32 loop(Loop *l, i32 i, Env *env) {
  if (i == l->to) return l->step(l, env); V set = eval(l->a->a[i], l->S, l->me, env); Env e = { 0, env };
  Obj *o = l->in_order && TYPE(set) != BITS && set ? ordered(set) : members(set, 0); if (!o) return 0;
  if (o->type == BITS) { EACH_BIT(k, o) { e.v = site_value[k]; if (loop(l, i + 1, &e)) return 1; } return 0; }
  for (i32 k = 0; k < o->count && !trouble; k++) { e.v = o->item[k]; if (loop(l, i + 1, &e)) return 1; } return 0;
}
static i32 step_for(Loop *l, Env *env) { V v = eval(l->a->a[l->to], l->S, l->me, env); if (v) grow(l->out, v); return 0; }
static i32 step_filter(Loop *l, Env *env) { if (truthy(eval(l->a->a[1], l->S, l->me, env))) grow(l->out, env->v); return 0; }
static V owner_of(V v) { if (TYPE(v) == PIECE) return OBJ(v)->item[0]; return IS_NAME(v) && player_index(v) < player_count ? v : NONE; }
static V matching(State *S, const Obj *in_, const Var *r, V key, i32 want, i32 whose) {      // the sites in in_ that hold key, or a piece of the player key; or, if not want, the others
  Obj *out_ = new_bits(); const i16 *at = r->by_site; i32 quick = r->in_row && (!whose || player_index(key) < player_count);
  #ifdef __wasm__
  const v128_t k4 = wasm_i32x4_splat(key);
  #endif
  for (i32 w = 0; w < site_words; w++) {
    u32 in = in_->item[w], got = 0; if (!in) { out_->item[w] = 0; continue; }
    #ifdef __wasm__
    if (quick) {                                 // 16 sites at a time
      const V *v = S->v + r->first + w * 32; u32 objects = 0;
      for (i32 i = 0; i < 32; i += 16) {
        v128_t a = wasm_v128_load(v + i), b = wasm_v128_load(v + i + 4), c = wasm_v128_load(v + i + 8), d = wasm_v128_load(v + i + 12);
        #define FOUR(x) wasm_i8x16_narrow_i16x8(wasm_i16x8_narrow_i32x4(x(a), x(b)), wasm_i16x8_narrow_i32x4(x(c), x(d)))
        #define IS_KEY(x) wasm_i32x4_eq(x, k4)
        #define IS_OBJECT(x) wasm_i32x4_eq(wasm_v128_and(x, wasm_i32x4_splat(3)), wasm_i32x4_splat(0))
        got |= (u32)wasm_i8x16_bitmask(FOUR(IS_KEY)) << i; if (whose) objects |= (u32)wasm_i8x16_bitmask(FOUR(IS_OBJECT)) << i;
      }
      for (objects &= in; objects; objects &= objects - 1) { i32 b = __builtin_ctz(objects); if (TYPE(v[b]) == PIECE && OBJ(v[b])->item[0] == key) got |= 1u << b; } out_->item[w] = in & (want ? got : ~got);
      continue;
    }
    #endif
    for (; in; in &= in - 1) { i32 b = __builtin_ctz(in), s = at[w * 32 + b]; V v = s < 0 ? NONE : S->v[s]; if (whose) v = owner_of(v); got |= (u32)((v == key) == want) << b; } out_->item[w] = got;
  }
  return REF(out_);
}
static V filter(const Node *a, State *S, V me, Env *env) {       // the members of a set for which something is true
  const Node *c = a->a[1]; i32 no = 0; while (c->op == NOT) { c = c->a[0]; no = !no; }
  if (c->op == EQUAL || c->op == DIFFERENT) {    // the commonest test, on what a site holds or whose it is, goes without the interpreter
    const Node *x = c->a[0], *y = c->a[1]; if (uses(y, 0)) { const Node *t = x; x = y; y = t; } const Node *r = x->op == OWNER ? x->a[0] : x;
    if (r->op == READ && r->var->by_site && r->n == 1 && r->a[0]->op == LOCAL && !r->a[0]->away && !uses(y, 0)) {
      V set = eval(a->a[0], S, me, env); if (TYPE(set) == BITS) {
Env e = { 0, env }; V k = canon(eval(y, S, me, &e)); return matching(S, OBJ(set), r->var, k, (c->op == EQUAL) != no, x != r);
      }
    }
  }
  Builder b = { 0 }; Loop l = { a, S, me, step_filter, 1 }; l.out = &b; loop(&l, 0, env); return built(&b);
}
static i32 step_none(Loop *l, Env *env) { return eval(l->a->a[l->to], l->S, l->me, env) != NONE; }
static i32 step_fold(Loop *l, Env *env) { Env e = { l->value, env }; l->value = eval(l->a->a[l->to], l->S, l->me, &e); return 0; }

static V arithmetic(i32 op, V a, V b) {
  if (!a || !b) return NONE; if (IS_INT(a) && IS_INT(b)) return WHOLE_NUMBER(op == PLUS ? INT(a) + INT(b) : INT(a) - INT(b));
  if (IS_TUPLE(a)) { if (!IS_TUPLE(b)) { fail("a tuple and a number cannot be added"); return NONE; } Obj *x = OBJ(a), *y = OBJ(b); i32 n = x->count < y->count ? x->count : y->count; V r[n + 1]; for (i32 i = 0; i < n; i++) r[i] = arithmetic(op, x->item[i], y->item[i]); return tuple(TUPLE, n, r); }
  f64 x = num(a), y = num(b); return number(op == PLUS ? x + y : x - y);
}
static f64 whole_part(f64 x) { f64 w = (f64)(i64)x; return w > x ? w - 1 : w; }
// the functions of the language, for eval below and for compiled players
static V negative(V v) { if (!v) return v; if (!IS_TUPLE(v)) return arithmetic(MINUS, WHOLE_NUMBER(0), v); i32 n = OBJ(v)->count; V z[n + 1]; for (i32 i = 0; i < n; i++) z[i] = WHOLE_NUMBER(0); return arithmetic(MINUS, tuple(TUPLE, n, z), v); }
static V product(V v, V w) { return !v || !w ? NONE : number(num(v) * num(w)); }
static V divided(i32 op, V v, V w) { if (!v || !w) return NONE; f64 x = num(v), y = num(w); if (!y) { fail("division by zero"); return NONE; } f64 q = whole_part(x / y); return number(op == QUOT ? q : x - q * y); }
static V extreme(i32 op, V s) {                  // min or max of a set
  if (!s) return NONE; V best = NONE; Obj *o = ordered(s); if (!o->count) { fail("min or max of nothing"); return NONE; } if (TYPE(REF(o)) == SET) return o->item[op == MIN ? 0 : o->count - 1];
  for (i32 i = 0; i < o->count; i++) if (!i || (op == MIN ? order(o->item[i], best) < 0 : order(o->item[i], best) > 0)) best = o->item[i]; return best;
}
static V better(i32 op, V a, V b) { return !a || !b ? NONE : (op == MIN ? order(b, a) < 0 : order(b, a) > 0) ? b : a; }
static i32 compare(i32 op, V v, V w) { if (!v || !w) return 0; i32 c = IS_INT(v) && IS_INT(w) ? INT(v) - INT(w) : order(v, w); return op == LESS ? c < 0 : op == MORE ? c > 0 : op == AT_MOST ? c <= 0 : c >= 0; }
static V common(V v, V w, i32 meet) {            // meet, or minus
  Builder b = { 0 }; Obj *o = members(v, 0), *q = members(w, 0); if (!o) return built(&b); if (!q) return meet ? built(&b) : (add_all(&b, v), built(&b));
  if (o->type == BITS && q->type == BITS) { Obj *r = new_bits(); for (i32 i = 0; i < site_words; i++) r->item[i] = o->item[i] & (meet ? q->item[i] : ~q->item[i]); return REF(r); }
  if (o->type == BITS) { EACH_BIT(k, o) if (has(REF(q), site_value[k]) == meet) grow(&b, site_value[k]); } else for (i32 i = 0; i < o->count; i++) if (o->item[i] && has(REF(q), canon(o->item[i])) == meet) grow(&b, o->item[i]); return built(&b);
}
static i32 no_members(V v) { if (TYPE(v) == BITS && OBJ(v)->count < 0) { for (i32 i = 0; i < site_words; i++) if (OBJ(v)->item[i]) return 0; return 1; } return !count(v); }
static i32 is_in(V v, V s) { v = canon(v); if (!s) return 0; if (IS_TUPLE(s) && !OBJ(s)->unique) { for (i32 i = 0; i < OBJ(s)->count; i++) if (same(OBJ(s)->item[i], v)) return 1; return 0; } return has(s, v); }
static V nth_past(State *S, V k) { i32 i = (i32)num(k), n = S->hist->count; if (i < 0) i += n; if (i < 0 || i >= n) { fail("nth goes too far"); return NONE; } Hist *h = S->hist; while (h->count > i + 1) h = h->up; return REF(h->at); }
static V nth(V v, V k) { if (!v || !k) return NONE; if (!IS_TUPLE(v)) { fail("nth needs a tuple"); return NONE; } i32 i = (i32)num(k); if (i < 0) i += OBJ(v)->count; if (i < 0 || i >= OBJ(v)->count) { fail("nth goes too far"); return NONE; } return OBJ(v)->item[i]; }
static V the_one(V v) { i32 n = count(v); if (!n) return NONE; if (n > 1) { fail("the needs one member"); return NONE; } Obj *o = set_of(v); if (o->type != BITS) return o->item[0]; EACH_BIT(k, o) return site_value[k]; return NONE; }
static V range(i32 n, const V *v) { f64 x[3] = { 0, 0, 1 }; if (n == 1) x[1] = num(v[0]); else for (i32 i = 0; i < n; i++) x[i] = num(v[i]); if (!x[2]) { fail("division by zero"); return NONE; } Builder b = { 0 }; for (f64 i = x[0]; x[2] > 0 ? i < x[1] : i > x[1]; i += x[2]) grow(&b, number(i)); return built(&b); }
static V kind_part(V v) { return TYPE(v) == PIECE ? OBJ(v)->item[1] : NONE; }
static i32 same_then(State *S, V s, const Var *var) {
  if (TYPE(s) != STATE) return fail("under needs a position"); State *T = (State *)AT(s); if (!var) return S->turn == T->turn;
  const V *x = S->v + var->first, *y = T->v + var->first; for (i32 i = 0; i < var->size; i++) if (x[i] != y[i]) return 0; return 1;
}
static i32 nothing_common(V v, V w) {
  if (!v || !w) return 1; if (TYPE(v) == BITS && TYPE(w) == BITS) { for (i32 i = 0; i < site_words; i++) if (OBJ(v)->item[i] & OBJ(w)->item[i]) return 0; return 1; }
  Obj *o = members(v, 0), *q = members(w, 0); if (!o || !q) return 1; if (o->type == BITS) { EACH_BIT(k, o) if (has(REF(q), site_value[k])) return 0; } else for (i32 i = 0; i < o->count; i++) if (has(REF(q), canon(o->item[i]))) return 0; return 1;
}
enum { KNOWN = 1 << 17 }; static V (*known)[6]; static u32 known_count;     // results of functions of up to three tuples or numbers
static V call_with(Code *c, State *S, V me, Env *e);
static V call_code(const Node *a, State *S, V me, Env *env) {
  Env e[a->n + 1]; Env *in = 0; for (i32 i = 0; i < a->n; i++) { e[i].v = eval(a->a[i], S, me, env); e[i].up = in; in = &e[i]; } return call_with(a->code, S, me, e);
}
static V call_with(Code *c, State *S, V me, Env *e) {      // e: the arguments, each linked to the one before
  Env *in = c->params ? e + c->params - 1 : 0;
#ifdef PROFILE
  struct Restore { Code *was; } keep_ __attribute__((cleanup(restore_code))) = { current }; current = c; c->calls++;
#endif
  if (!c->dynamic) {                             // it depends only on the board: remember the result
    if (!c->params) { if (!c->by_site) { note(&c->by_site); c->by_site = blank(4); } V *at = c->by_site; if (*at) return *at == NO_VALUE ? NONE : *at; V v = eval(c->body, S, me, 0); note(at); *at = v ? v : NO_VALUE; return v; }
    i32 s = c->params == 1 && site_count ? site_of(e[0].v) : -1;
    if (s >= 0) { if (!c->by_site) { note(&c->by_site); c->by_site = blank(4 * site_count); } V *at = &c->by_site[s]; if (*at) return *at == NO_VALUE ? NONE : *at; V v = eval(c->body, S, me, in); note(at); *at = v ? v : NO_VALUE; return v; }
    if (c->params > 3) return eval(c->body, S, me, in);
    V key[4] = { c->id }; for (i32 i = 0; i < c->params; i++) { V v = e[i].v; if (IS_OBJ(v) && !(OBJ(v)->unique && OBJ(v)->type <= PIECE)) return eval(c->body, S, me, in); key[i + 1] = v; }
    u32 h = hash_args(key, 4); for (;; h++) { V *k = known[h &= KNOWN - 1]; if (!k[5]) break; if (k[0] == key[0] && k[1] == key[1] && k[2] == key[2] && k[3] == key[3]) return k[4]; }
    V v = eval(c->body, S, me, in); if (known_count > KNOWN / 2) return v; h = hash_args(key, 4); while (known[h &= KNOWN - 1][5]) h++; V *k = known[h]; note(&k[5]); for (i32 i = 0; i < 4; i++) k[i] = key[i]; k[4] = v; k[5] = 1; note(&known_count); known_count++; return v;
  }
  if (!c->loops || c->params > 2) return eval(c->body, S, me, in);
  if (!c->params) {                              // worked out once for each position and player
    if (!S->memo) { note(&S->memo); S->memo = blank(4 * code_count * (player_count + 1)); } V *at = &S->memo[c->id * (player_count + 1) + player_index(me)]; if (*at) return *at == NO_VALUE ? NONE : *at; V v = eval(c->body, S, me, 0); note(at); *at = v ? v : NO_VALUE; return v;
  }
  V p = e[0].v, q = c->params > 1 ? e[1].v : 0; if (!S->cache) { note(&S->cache); S->cache = blank(sizeof(void *) * 32); } struct Cached **bucket = &S->cache[(mix(p ^ q * 31) + c->id * 7 + me) & 31];
  c->asked++; for (struct Cached *k = *bucket; k; k = k->next) if (k->code == c->id && k->a == p && k->b == q && k->me == me) { c->found++; return k->value; }
  V v = eval(c->body, S, me, in); struct Cached *k = get(sizeof(struct Cached)); *k = (struct Cached){ *bucket, c->id, me, p, q, v }; note(bucket); *bucket = k; return v;
}
typedef struct { Then then; State **list; i32 count, room; } Collect;
static i32 collect(Then *t, State *S) {          // different positions only
  Collect *c = (Collect *)t; for (i32 i = 0; i < c->count; i++) if (same(REF(c->list[i]), REF(S))) return 0;
  if (c->count == c->room) { State **l = get(sizeof(State *) * (2 * c->room + 8)); memcpy(l, c->list, sizeof(State *) * c->count); c->list = l; c->room = c->room * 2 + 8; } c->list[c->count++] = S; return 0;
}
static i32 stop(Then *t, State *S) { return 1; }
enum { EVERY, RANDOM, TOLD, GIVEN }; static i32 mode;    // how picks are made: all in order, one at random, those in the text told, or the values given
static const V *given; static i32 givens;
#ifdef PROFILE
static u32 op_count[80];
#endif
static V eval(const Node *a, State *S, V me, Env *env) {
#ifdef PROFILE
  if (current) current->evals++; op_count[a->op]++;
#endif
  #ifdef COMPILED
  if (a->fn) return ((V (*)(State *, V, Env *))a->fn)(S, me, env);
  #endif
  #define E(i) eval(a->a[i], S, me, env)
  switch (a->op) {
    case CONST: return a->value;
    case LOCAL: { for (i32 d = a->away; d; d--) env = env->up; return env->v; }
    case ME: return me;
    case TURN: return S->turn;
    case PAST: return past_of(S);
    case ONCE: { Node *o = (Node *)a; if (o->value == NO_VALUE) { V v = E(0); note(&o->value); o->value = v; } return o->value; }
    case ALL_OF: { Whole *w = get(sizeof(Whole)); w->type = WHOLE; w->unique = 0; w->site = -1; w->of = S; w->var = a->var->id; w->first = a->var->first; w->count = a->var->size; w->set = 0; return REF(w); }
    case READ: {
      if (a->n == 1 && a->var->by_site) { V v = E(0); i32 s = site_of(v); if (s < 0) return NONE; s = a->var->by_site[s]; return s < 0 ? NONE : S->v[s]; }
      V k[a->n + 1]; for (i32 i = 0; i < a->n; i++) k[i] = canon(E(i)); i32 s = slot(a->var, k); return s < 0 ? NONE : S->v[s];
    }
    case IF: return truthy(E(0)) ? E(1) : E(2);
    case LET: { Env e[a->n]; for (i32 i = 0; i < a->n - 1; i++) { e[i].v = eval(a->a[i], S, me, env); e[i].up = env; env = &e[i]; } return eval(a->a[a->n - 1], S, me, env); }
    case FOR: { Builder b = { 0 }; Loop l = { a, S, me, step_for, a->n - 1 }; l.out = &b; loop(&l, 0, env); return built(&b); }
    case FILTER: return filter(a, S, me, env);
    case NO_FOR: { Loop l = { a, S, me, step_none, a->n - 1 }; return TRUTH(!loop(&l, 0, env)); }
    case FOLD: { Loop l = { a, S, me, step_fold, a->n - 1, 1, E(0) }; loop(&l, 1, env); return l.value; }
    case CLOSE: {
      V seed = E(0); Builder b = { 0 }; add_all(&b, seed); Env e = { 0, env };
      if (b.bits && !b.list) {                   // a flood over sites
        Obj *todo = same_bits(b.bits); i32 more = 1; const Node *body = a->a[1]; const u32 *within = 0;
        if (body->op == MEET && !uses(body->a[1], 0)) { V m = eval(body->a[1], S, me, &e); if (TYPE(m) == BITS) { within = OBJ(m)->item; body = body->a[0]; } }      // stay within a set that is always the same
        while (more && !b.list) {
          more = 0;
          for (i32 w = 0; w < site_words && !b.list; w++) while (todo->item[w] && !b.list) {
            u32 bit = todo->item[w] & -todo->item[w]; todo->item[w] ^= bit; e.v = site_value[w * 32 + __builtin_ctz(bit)]; V z = eval(body, S, me, &e); if (!z) continue;
            if (TYPE(z) == BITS) { for (i32 i = 0; i < site_words; i++) { u32 new_ = OBJ(z)->item[i] & ~b.bits->item[i]; if (within) new_ &= within[i]; if (new_) { b.bits->item[i] |= new_; todo->item[i] |= new_; if (i < w) more = 1; } } }
            else { Obj *o = members(z, 0); for (i32 k = 0; o && k < o->count; k++) { i32 s = site_of(o->item[k]); if (s < 0) { if (within) continue; grow(&b, o->item[k]); break; } if (within && !(within[s >> 5] >> (s & 31) & 1)) continue; if (!HAS_BIT(b.bits, s)) { ADD_BIT(b.bits, s); ADD_BIT(todo, s); if (s >> 5 < w) more = 1; } } }
          }
        }
        if (!b.list) return REF(b.bits);
      }
      if (!b.list) return built(&b); for (i32 i = 0; i < b.list->count && !trouble; i++) { e.v = b.list->item[i]; add_all(&b, eval(a->a[1], S, me, &e)); } return REF(b.list);
    }
    case AS: { V p = E(0); return eval(a->a[1], S, p, env); }
    case UNDER: { V s = E(0); if (TYPE(s) != STATE) { fail("under needs a position"); return NONE; } return eval(a->a[1], (State *)AT(s), me, env); }
    case AFTER: { Collect c = { { collect } }; i32 was = mode; mode = EVERY; run(a->a[0], S, me, env, &c.then); mode = was; Obj *o = get(sizeof(Obj) + 4 * c.count); o->type = TUPLE; o->unique = 0; o->site = -1; o->count = c.count; for (i32 i = 0; i < c.count; i++) o->item[i] = REF(c.list[i]); return REF(o); }
    case NO_AFTER: { Then t = { stop }; i32 was = mode; mode = EVERY; i32 any = run(a->a[0], S, me, env, &t); mode = was; return TRUTH(!any); }
    case CALL: return call_code(a, S, me, env);
    case PLUS: { V v = E(0); for (i32 i = 1; i < a->n; i++) v = arithmetic(PLUS, v, E(i)); return v; }
    case MINUS: { V v = E(0); if (a->n == 1) return negative(v); for (i32 i = 1; i < a->n; i++) v = arithmetic(MINUS, v, E(i)); return v; }
    case TIMES: { V v = E(0); return product(v, E(1)); }
    case MOD: case QUOT: { V v = E(0); return divided(a->op, v, E(1)); }
    case MIN: case MAX: { if (a->n == 1) return extreme(a->op, E(0)); V best = E(0); for (i32 i = 1; i < a->n && best; i++) best = better(a->op, best, E(i)); return best; }
    case EQUAL: { V v = E(0); return TRUTH(same(v, E(1))); }
    case DIFFERENT: { V v = E(0); return TRUTH(!same(v, E(1))); }
    case NOT: return TRUTH(!truthy(E(0)));
    case LESS: case MORE: case AT_MOST: case AT_LEAST: { V v = E(0); return TRUTH(compare(a->op, v, E(1))); }
    case MAKE_SET: { Builder b = { 0 }; for (i32 i = 0; i < a->n; i++) { V v = E(i); if (v) grow(&b, v); } return built(&b); }
    case MAKE_TUPLE: { V v[a->n + 1]; for (i32 i = 0; i < a->n; i++) v[i] = E(i); return tuple(TUPLE, a->n, v); }
    case UNION: { Builder b = { 0 }; for (i32 i = 0; i < a->n; i++) add_all(&b, E(i)); return built(&b); }
    case MEET: case WITHOUT: { V v = E(0); return common(v, E(1), a->op == MEET); }
    case SIZE: if (a->a[0]->op == PAST) return WHOLE_NUMBER(S->hist->count); return WHOLE_NUMBER(count(E(0)));
    case IS_NULL: return TRUTH(no_members(E(0)));
    case IS_IN: { V v = E(0); return TRUTH(is_in(v, E(1))); }
    case NTH: if (a->a[0]->op == PAST) return nth_past(S, E(1)); V v = E(0); return nth(v, E(1));
    case THE: return the_one(E(0));
    case RANGE: { V v[3]; for (i32 i = 0; i < a->n; i++) v[i] = E(i); return range(a->n, v); }
    case MAKE_PIECE: { V v[2] = { E(0), E(1) }; return tuple(PIECE, 2, v); }
    case KIND: return kind_part(E(0));
    case OWNER: return owner_of(E(0));
    case SAME_THEN: return TRUTH(same_then(S, E(0), a->var));
    case NO_COMMON: { V v = E(0); return TRUTH(nothing_common(v, E(1))); }
  }
  fail("something has no value"); return NONE;
}

// ---------------------------------------------------------------- running it: actions
static V picks[512]; static i32 pick_count;      // the picks made so far
static i32 chances;                              // how often chance has decided something
static const char *told;                         // the rest of the text that says what to pick
static State *copy_state(State *S) { State *T = get(sizeof(State) + 4 * slots); copy_block(T, S, sizeof(State) + 4 * slots); T->memo = 0; T->cache = 0; return T; }
static i32 step_put(Loop *l, Env *env) {
  const Node *a = l->a; i32 bs = a->away, ks = a->n - bs - 1; V k[ks + 1]; for (i32 i = 0; i < ks; i++) k[i] = canon(eval(a->a[bs + i], l->S, l->me, env));
  i32 s = slot(a->var, k); if (s < 0) { fail("put outside the board"); return 1; } l->target->v[s] = canon(eval(a->a[a->n - 1], l->S, l->me, env)); return 0;
}
static i32 tells(V v) {                          // does the text go on with v? Returns the length, or -1
  char t[2000]; Text w = { t, t + sizeof t - 1 }; write_value(&w, v); *w.at = 0; const char *s = told; if (*s == ' ') s++; i32 n = 0; while (t[n] && t[n] == s[n]) n++;
  return !t[n] && (!s[n] || s[n] == ' ' || s[n] == '\n') ? s + n - told : -1;
}
typedef struct { Then then; const Node *a; i32 i; V me; Env *env; Then *next; } DoThen;
static i32 go_on(Then *t, State *S) { DoThen *d = (DoThen *)t; if (d->i == d->a->n - 1) return run(d->a->a[d->i], S, d->me, d->env, d->next); DoThen e = *d; e.i++; return run(d->a->a[d->i], S, d->me, d->env, &e.then); }
// In random games, a pick that has gone well so far is taken more often: the best of a few drawn at random.
SETTING(DRAWS, 3)
enum { HABITS = 1 << 14 }; static f32 (*habit)[2];       // for a pick after the picks before it: how often it was made, and the reward
static u32 habit_of(V v, V me) { u32 h = me; for (i32 i = 0; i < pick_count; i++) h = mix(h ^ picks[i]) + 1; return mix(h ^ v) & HABITS - 1; }
#ifdef LEARNED
#include "general_learned.h"
#endif
static i32 favourite(const V *option, i32 n, V me) {
  i32 best = below(n); if (DRAWS < 2 || n < 2) return best; f32 top = -1;
  for (i32 i = 0; i < (i32)DRAWS; i++) { i32 k = i ? below(n) : best; const f32 *h = habit[habit_of(option[k], me)]; f32 v = (h[1] + 1) / (h[0] + 2); if (v > top) { top = v; best = k; } } return best;
}
static i32 choose_from(const Node *a, i32 i, State *S, V me, Env *env, Then *then) {      // the binders of a pick from i on
  if (i == a->n - 1) return run(a->a[i], S, me, env, then); V set = eval(a->a[i], S, me, env); if (!set) return 0; Obj *o = ordered(set); i32 n = o->count; if (!n || trouble) return 0; Env e = { 0, env }; if (pick_count >= 500) return fail("a move is too long");
  if (mode == EVERY && !a->value) {
    #ifdef LEARNED
    pick_tag[pick_count] = a->index * 8 + i;
    #endif
    for (i32 k = 0; k < n && !trouble; k++) { picks[pick_count++] = e.v = o->item[k]; i32 r = choose_from(a, i + 1, S, me, &e, then); pick_count--; if (r) return 1; } return 0; }
  if (mode == TOLD) { const char *was = told; for (i32 k = 0; k < n && !trouble; k++) { i32 len = tells(o->item[k]); if (len < 0) continue; told += len; picks[pick_count++] = e.v = o->item[k]; i32 r = choose_from(a, i + 1, S, me, &e, then); pick_count--; told = was; if (r) return 1; } return 0; }
  if (mode == GIVEN) { if (pick_count >= givens) return 0; V v = given[pick_count]; i32 k = 0; while (k < n && !same(o->item[k], v)) k++; if (k == n) return 0; picks[pick_count++] = e.v = o->item[k]; i32 r = choose_from(a, i + 1, S, me, &e, then); pick_count--; return r; }
  if (a->value) { chances++; e.v = o->item[below(n)]; return choose_from(a, i + 1, S, me, &e, then); }       // chance has one try
  V *left = get(4 * n); memcpy(left, o->item, 4 * n);
  #ifdef LEARNED
  if (POLICY > 0 && n <= 4096) {                 // what was learned about picks decides, by chance
    #ifndef __wasm__
    Decision *d = recording && n > 1 ? decision(player_index(me), n) : 0;
    #endif
    i32 who = player_index(me), before = previous_site(); u32 tag = pick_tag[pick_count] = a->index * 8 + i; f32 sum = 0, last_score; f32 mine[n];
    if (n > 1) for (i32 k = 0; k < n; k++) { 
      #ifndef __wasm__
      if (d) { u32 part[PICK_PARTS]; Option *o = &options[d->first + k]; o->parts = parts_of_pick(tag, left[k], before, part); last_score = 0; for (i32 j = 0; j < o->parts; j++) last_score += pick_weight[who][o->part[j] = part[j]]; } else
      #endif
      last_score = pick_score(who, tag, left[k], before); f32 x = POLICY * last_score; if (HABIT > 0) { const f32 *h = habit[habit_of(left[k], me)]; x += HABIT * (h[1] + 1) / (h[0] + 2); } sum += mine[k] = power_of_e(x); }
    #ifndef __wasm__
    if (d) for (i32 k = 0; k < n; k++) options[d->first + k].chance = mine[k] / sum;
    i32 nth[n]; for (i32 k = 0; k < n; k++) nth[k] = k;
    #endif
    while (n && !trouble) {
      i32 k = 0; if (n > 1) { f32 x = (rnd() >> 8) * (1.f / 16777216) * sum; while (k < n - 1 && (x -= mine[k]) >= 0) k++; }
      #ifndef __wasm__
      if (d) { d->chosen = nth[k]; nth[k] = nth[n - 1]; }
      #endif
      picks[pick_count++] = e.v = left[k]; if (n > 1) { sum -= mine[k]; mine[k] = mine[n - 1]; } left[k] = left[--n]; i32 r = choose_from(a, i + 1, S, me, &e, then); if (r) return 1; pick_count--;
    }
    #ifndef __wasm__
    if (d) d->chosen = -1;
    #endif
    return 0;
  }
  #endif
  while (n && !trouble) { i32 k = favourite(left, n, me); picks[pick_count++] = e.v = left[k]; left[k] = left[--n]; i32 r = choose_from(a, i + 1, S, me, &e, then); if (r) return 1; pick_count--; } return 0;       // on success the picks stay
}
static i32 width(const Node *a, State *S, V me, Env *env) {      // about how many moves an action offers, seen from its first pick; at least 1 unless there are none
  switch (a->op) {
    case NO_MOVE: return 0;
    case IF: return width(a->a[truthy(E(0)) ? 1 : 2], S, me, env);
    case LET: { Env e[a->n]; for (i32 i = 0; i < a->n - 1; i++) { e[i].v = eval(a->a[i], S, me, env); e[i].up = env; env = &e[i]; } return width(a->a[a->n - 1], S, me, env); }
    case PICK: return count(E(0));
    case EITHER: { i32 n = 0; for (i32 i = 0; i < a->n; i++) n += width(a->a[i], S, me, env); return n; }
    case DO: for (i32 i = 0; i < a->n; i++) { i32 op = a->a[i]->op; if (op == PUT || op == TURN_TO || op == REPEAT) return 1; if (op == DO && !a->a[i]->n) continue; i32 n = width(a->a[i], S, me, env); if (n != 1 || op == PICK || op == CALL) return n; } return 1;
    case CALL: { Env e[a->n + 1], *in = 0; for (i32 i = 0; i < a->n; i++) { e[i].v = eval(a->a[i], S, me, env); e[i].up = in; in = &e[i]; } return width(a->code->body, S, me, in); }
  }
  return 1;
}
typedef struct Seen { State *S; struct Seen *up; } Seen;
typedef struct { Then then; const Node *a; V me; Env *env; Then *next; Seen *seen; } RepeatThen;
static i32 repeat_from(const Node *a, State *S, V me, Env *env, Then *next, Seen *seen);
static i32 repeat_step(Then *t, State *S) { RepeatThen *r = (RepeatThen *)t; for (Seen *s = r->seen; s; s = s->up) if (same(REF(s->S), REF(S))) return 0; return repeat_from(r->a, S, r->me, r->env, r->next, r->seen); }
static i32 repeat_from(const Node *a, State *S, V me, Env *env, Then *next, Seen *seen) {
  Seen now_ = { S, seen }; RepeatThen r = { { repeat_step }, a, me, env, next, &now_ }; i32 late = mode == RANDOM && rnd() % 4;
  if (!late && next->go(next, S)) return 1; if (run(a, S, me, env, &r.then)) return 1; return late ? next->go(next, S) : 0;
}
typedef struct { Then then; Seen *seen; State *got; i32 picks; V made[64]; const char *told; } FirstNew;
static i32 first_new(Then *t, State *S) { FirstNew *f = (FirstNew *)t; for (Seen *s = f->seen; s; s = s->up) if (same(REF(s->S), REF(S))) return 0; f->got = S; f->told = told; return 1; }
static i32 run(const Node *a, State *S, V me, Env *env, Then *then) {
  if (trouble) return 0;
  switch (a->op) {
    case NO_MOVE: return 0;
    case CALL: { Env e[a->n + 1], *in = 0; for (i32 i = 0; i < a->n; i++) { e[i].v = eval(a->a[i], S, me, env); e[i].up = in; in = &e[i]; } return run(a->code->body, S, me, in, then); }
    case IF: return run(a->a[truthy(E(0)) ? 1 : 2], S, me, env, then);
    case LET: { Env e[a->n]; for (i32 i = 0; i < a->n - 1; i++) { e[i].v = eval(a->a[i], S, me, env); e[i].up = env; env = &e[i]; } return run(a->a[a->n - 1], S, me, env, then); }
    case PUT: { Loop l = { a, S, me, step_put, a->away }; l.target = copy_state(S); loop(&l, 0, env); return trouble ? 0 : then->go(then, l.target); }
    case DO: { if (!a->n) return then->go(then, S); DoThen d = { { go_on }, a, 0, me, env, then }; return go_on(&d.then, S); }
    case PICK: return choose_from(a, 0, S, me, env, then);
    case TURN_TO: { State *T = copy_state(S); T->to = E(0); return then->go(then, T); }
    case EITHER: {
      if (a->value) {                            // chance: the picks are the numbers of the parts
        chances++; if (!a->n) return 0; i32 k = 0; const char *was = told; if (mode == TOLD) { i32 len = -1; for (k = 0; k < a->n && (len = tells(WHOLE_NUMBER(k))) < 0; k++) {} if (len < 0) return 0; told += len; } else k = below(a->n);
        i32 r = run(a->a[k], S, me, env, then); if (!r) told = was; return r;
      }
      if (mode != RANDOM) { for (i32 i = 0; i < a->n; i++) if (run(a->a[i], S, me, env, then)) return 1; return 0; }
      i32 w[a->n + 1], sum = 0; for (i32 i = 0; i < a->n; i++) sum += w[i] = width(a->a[i], S, me, env);
      while (sum > 0) { i32 r = below(sum), i = 0; while (r >= w[i]) r -= w[i++]; if (run(a->a[i], S, me, env, then)) return 1; sum -= w[i]; w[i] = 0; } return 0;
    }
    case REPEAT: {
      if (!a->value) return repeat_from(a->a[0], S, me, env, then, 0);
      chances++; Seen *seen = get(sizeof(Seen)); *seen = (Seen){ S, 0 };      // chance goes on until nothing more is possible
      for (;;) { FirstNew f = { { first_new }, seen }; if (!run(a->a[0], S, me, env, &f.then) || !f.got) break; S = f.got; if (mode == TOLD) told = f.told; Seen *s = get(sizeof(Seen)); *s = (Seen){ S, seen }; seen = s; }
      return then->go(then, S);
    }
  }
  return fail("something is not an action");
}

#ifdef COMPILED
#include "general_compiled.h"
#endif

// ---------------------------------------------------------------- playing
static State *begin; static Node *move_node, *end_node, *setup_node; static i32 briefs;
static V next_player(State *S, V me) { return S->to ? S->to : player[(player_index(me) + 1) % player_count]; }
static State *with_turn(State *S, V turn) { if (S->turn == turn && !S->to) return S; State *T = copy_state(S); T->turn = turn; T->to = 0; return T; }
static State *rested(State *S, V me) {           // when the turn passes, every turn-state starts afresh; S is ours to change
  if (briefs && next_player(S, me) != me) for (Var *v = vars; v; v = v->next) if (v->brief) for (i32 i = 0; i < v->size; i++) S->v[v->first + i] = begin->v[v->first + i]; return S;
}
static State *commit(State *S, V me) { State *T = copy_state(S); T->turn = next_player(S, me); T->to = 0; Hist *h = get(sizeof(Hist)); h->at = T; h->up = S->hist; h->count = S->hist->count + 1; h->all = 0; T->hist = h; return T; }
// Long random games in which every turn makes many sets would fill the memory. tidy() keeps the positions, gives back everything
// since the mark, and then makes the positions again, with the values in them that were newer than the mark. While they are packed,
// such a value is written as the place of the mark plus 4 times its number, and it comes after all that it contains.
#ifndef MUCH
#define MUCH (24u << 20)
#endif
enum { PACKED = 1 << 17 }; static u32 (*packed)[2], packed_count, packed_from; static Obj **packed_list; static V *unpacked;       // a table: the number of each value that is packed
static u32 whole_size(const Obj *o) { return o->type == FRACTION ? sizeof(Fraction) : sizeof(Obj) + 4 * (o->type == BITS ? site_words : o->count); }
static V pack(V v) {
  if (!IS_OBJ(v) || v < packed_from) return v; Obj *o = OBJ(v); if (o->type >= WHOLE || o->type == TUPLE && !o->unique) { fail("tidy"); return v; }
  u32 h = mix(v); for (;; h++) { u32 *k = packed[h &= 2 * PACKED - 1]; if (!k[0]) break; if (k[0] == v) return packed_from + 4 * k[1]; }
  i32 parts = o->type == FRACTION || o->type == BITS ? 0 : o->count; V *part = get(4 * parts + 4); for (i32 i = 0; i < parts; i++) part[i] = pack(o->item[i]);
  Obj *c = get(whole_size(o)); if (trouble || packed_count == PACKED) { fail("tidy"); return v; } memcpy(c, o, whole_size(o)); for (i32 i = 0; i < parts; i++) c->item[i] = part[i];
  h = mix(v); while (packed[h &= 2 * PACKED - 1][0]) h++; packed[h][0] = v; packed[h][1] = packed_count; packed_list[packed_count] = c; return packed_from + 4 * packed_count++;
}
static V unpack(V v) { return IS_OBJ(v) && v >= packed_from ? unpacked[(v - packed_from) / 4] : v; }
static State *tidy(State *S, Mark m) {           // S has just been committed
  static u32 before; u32 from = before > m.heap && before <= heap_at ? before : m.heap; if (heap_at - from < MUCH && notes - m.notes < NOTES / 2) return S;
  if (trouble || heap_at > HEAP / 10 * 9) return S; i32 n = 0; u32 size = sizeof(State) + 4 * slots; Hist *old = S->hist; for (; old && REF(old) >= m.heap; old = old->up) n++; if (!n) return S;
  packed = blank(8 * 2 * PACKED); packed_list = get(sizeof(Obj *) * PACKED); unpacked = get(4 * PACKED); packed_count = 0; packed_from = m.heap;
  State **kept_ = get(sizeof(State *) * n); i32 k = n; for (Hist *h = S->hist; h != old; h = h->up) { State *T = kept_[--k] = get(size); memcpy(T, h->at, size); for (i32 i = 0; i < slots; i++) T->v[i] = pack(T->v[i]); T->turn = pack(T->turn); T->to = pack(T->to); }
  if (trouble) { if (starts(trouble, "tidy")) trouble = 0; before = heap_at; return S; }      // it stays as it was
  back_to(m); for (u32 i = 0; i < packed_count; i++) {
    Obj *c = packed_list[i]; i32 parts = c->type == FRACTION || c->type == BITS ? 0 : c->count; for (i32 j = 0; j < parts; j++) c->item[j] = unpack(c->item[j]);
    if (c->type == TUPLE || c->type == PIECE) { unpacked[i] = tuple(c->type, c->count, c->item); continue; } Obj *o = get(whole_size(c)); memcpy(o, c, whole_size(c)); o->unique = 0; unpacked[i] = c->unique ? canon(REF(o)) : REF(o);
  }
  for (i32 i = 0; i < n; i++) { State *T = get(size); memcpy(T, kept_[i], size); T->memo = 0; T->cache = 0; for (i32 j = 0; j < slots; j++) T->v[j] = unpack(T->v[j]); T->turn = unpack(T->turn); T->to = unpack(T->to); Hist *h = get(sizeof(Hist)); *h = (Hist){ T, old, old ? old->count + 1 : 1, 0 }; T->hist = old = h; S = T; }
  before = heap_at; return S;
}
static V result_of(State *S, V me) {             // S: after the move of me, before commit. None, a player, :draw or a set of players
  V r = eval(end_node, with_turn(S, next_player(S, me)), me, 0); i32 t = TYPE(r); if (t < BITS && t != TUPLE || t > WHOLE) return r; i32 n = count(r); if (!n || n == player_count) return v_draw; return n == 1 ? ordered(r)->item[0] : r;
}
typedef struct Pair { V key[4], value; struct Pair *next; } Pair;
static Pair *pairs, **pair_end; static i32 pair_count;
static i32 step_key(Loop *l, Env *env) { Pair *p = get(sizeof(Pair)); i32 n = l->to; Env *e = env; for (i32 i = n - 1; i >= 0; i--, e = e->up) p->key[i] = canon(e->v); p->value = canon(eval(l->a->a[n], l->S, 0, env)); p->next = 0; *pair_end = p; pair_end = &p->next; pair_count++; return 0; }
static void make_state(void) {                   // where each part of a position is kept, and the starting values
  static State none; none.type = STATE; none.site = -1; static Hist h; h.at = &none; h.count = 1; none.hist = &h; V start[1 << 13]; i32 total = 0;
  for (Var *v = vars; v && !trouble; v = v->next) {
    if (v->binders > 4) { fail("a state has too many arguments"); return; } Node *a = node(FOR, v->binders + 1); Scope *sc = binders(a, 0, v->binder, v->binders, 0); a->a[v->binders] = expr(v->init, sc); if (trouble) return;
    State *S = get(sizeof(State) + 4 * total); *S = none; for (i32 i = 0; i < total; i++) S->v[i] = start[i]; slots = total;
    pairs = 0; pair_end = &pairs; pair_count = 0; Loop l = { a, S, 0, step_key, v->binders, 1 }; loop(&l, 0, 0); if (total + pair_count > 1 << 13) { fail("a position is too large"); return; }
    v->first = total; v->size = pair_count; v->key = get(4 * v->binders * pair_count + 4); i32 i = 0, on_sites = v->binders == 1 && site_count; for (Pair *p = pairs; p; p = p->next, i++) { for (i32 k = 0; k < v->binders; k++) v->key[i * v->binders + k] = p->key[k]; start[total + i] = p->value; if (on_sites && site_of(p->key[0]) < 0) on_sites = 0; }
    if (on_sites) { v->by_site = get(2 * site_count); for (i = 0; i < site_count; i++) v->by_site[i] = -1; for (i = 0; i < v->size; i++) v->by_site[site_of(v->key[i])] = total + i; v->in_row = 1; for (i = 0; i < site_count; i++) v->in_row &= v->by_site[i] == total + i; }
    else if (v->binders) { v->table_size = 4; while (v->table_size < 2 * v->size) v->table_size *= 2; v->table = blank(4 * v->table_size); for (i = 0; i < v->size; i++) { u32 at = hash_args(v->key + i * v->binders, v->binders); while (v->table[at &= v->table_size - 1]) at++; v->table[at] = i + 1; } }
    total += v->size; briefs |= v->brief;
  }
  slots = total; begin = get(sizeof(State) + 4 * slots); *begin = none; for (i32 i = 0; i < slots; i++) begin->v[i] = start[i]; begin->turn = first_player; Hist *b = get(sizeof(Hist)); *b = (Hist){ begin, 0, 1, 0 }; begin->hist = b;
}
static Node *compiled(i32 n, i32 kind) { Def *d = def_named(n); if (!d) { fail("the game has no move or no end"); return node(NO_MOVE, 0); } return compile(d, kind)->body; }
static void find_sites(void) {
  Def *d = def_named(n_sites); if (!d) { fail("the game has no board"); return; } static State none; none.type = STATE; none.hist = 0; V all = eval(compile(d, 0)->body, &none, 0, 0); if (trouble) return;
  Obj *o = ordered(all); if (!o->count || o->count > 2000) { fail("the board is empty or too large"); return; } V *list = get(4 * o->count); for (i32 i = 0; i < o->count; i++) list[i] = o->item[i];
  site_value = list; site_words = (o->count + 31) >> 5; for (i32 i = 0; i < o->count; i++) if (IS_TUPLE(list[i])) OBJ(list[i])->site = i; else odd_sites = 1; site_count = o->count;
  for (Def *e = defs; e; e = e->next) e->code[0] = e->code[1] = e->code[2] = 0;       // from here on sets of sites are bits, so compile again and forget what is known
}
static void open_game(const char *game, i32 len, const char *source) {
  unique_table = blank(4 * UNIQUE); noted = get(sizeof(Noted) * NOTES); known = blank(sizeof(*known) * KNOWN); habit = blank(8 * HABITS); Obj *o = blank(sizeof(Obj)); o->type = SET; o->sorted = 1; o->site = -1; nothing = REF(o);
  if (!read_game(game, len, source)) return;
  find_sites(); if (trouble) return; make_state(); if (trouble) return;
  #ifdef LEARNED
  prepare_learned();
  #endif
 
  end_node = compiled(n_end, 0); move_node = compiled(n_move, 1); if (def_named(n_setup)) setup_node = compiled(n_setup, 2);
  #ifdef COMPILED
  if (!trouble) attach(end_node, move_node); if (!trouble && embedded.learned) read_learned((const Learned *)embedded.learned);
  #endif
}

typedef struct { Then then; State *got; const char *told; } One;
static i32 take_one(Then *t, State *S) { One *o = (One *)t; if (mode == TOLD) { while (*told == ' ') told++; if (*told && *told != '\n') return 0; } o->got = S; return 1; }
static State *deal(const char *line) {           // the first position; line: the choices of chance, or null to make them here
  if (!setup_node) return begin; One o = { { take_one } };
  for (i32 i = 0; i < (line ? 1 : 100000) && !o.got && !trouble; i++) { told = line; mode = line ? TOLD : RANDOM; pick_count = 0; run(setup_node, begin, 0, 0, &o.then); } mode = EVERY;
  if (!o.got) { fail("the setup does not fit"); return begin; } State *T = copy_state(o.got); T->turn = o.got->to ? o.got->to : first_player; T->to = 0; Hist *h = get(sizeof(Hist)); *h = (Hist){ T, 0, 1, 0 }; T->hist = h; return T;
}
static f64 out_of_time, move_time;               // when to stop, and how long this move may take
typedef struct { State *S; V *pick; i32 picks, nth; } Move;      // S: the position after it, before commit; nth: 1, or more if earlier moves have the same picks
typedef struct { Then then; Move *list; i32 count, room; V me; u32 *table; i32 table_size; } Moves;
static i32 add_move(Then *t, State *S) {
  Moves *m = (Moves *)t; S = rested(copy_state(S), m->me); i32 nth = 1; u32 h = hash_args(picks, pick_count);
  for (;; h++) {                                 // the same picks may come twice, with the same result or another one
    u32 k = m->table[h &= m->table_size - 1]; if (!k) break; Move *o = &m->list[k - 1]; if (o->picks != pick_count) continue; i32 i = 0; while (i < pick_count && same(o->pick[i], picks[i])) i++; if (i < pick_count) continue; if (same(REF(o->S), REF(S))) return 0; nth++;
  }
  if (m->count == m->room) { Move *l = get(sizeof(Move) * m->room * 2); memcpy(l, m->list, sizeof(Move) * m->count); m->list = l; m->room *= 2; }
  V *p = get(8 * pick_count + 4); for (i32 i = 0; i < pick_count; i++) p[i] = canon(picks[i]);
  #ifdef LEARNED
  for (i32 i = 0; i < pick_count; i++) p[pick_count + i] = pick_tag[i];      // where the picks come from
  #endif
  m->list[m->count++] = (Move){ S, p, pick_count, nth }; if (!(m->count & 63) && now() > out_of_time) return 1; note(&m->table[h]); m->table[h] = m->count;
  if (m->count * 2 > m->table_size) { m->table_size *= 4; m->table = blank(4 * m->table_size); for (i32 i = 0; i < m->count; i++) { u32 g = hash_args(m->list[i].pick, m->list[i].picks); while (m->table[g &= m->table_size - 1]) g++; m->table[g] = i + 1; } } return 0;
}
static Moves all_moves(State *S, V me) {
  Moves m = { { add_move }, get(sizeof(Move) * 32), 0, 32, me, blank(4 * 128), 128 }; mode = EVERY; pick_count = 0; run(move_node, with_turn(S, me), me, 0, &m.then); return m;
}
typedef struct { Then then; State *list[8]; i32 count, nth; V me; } Named;
static i32 named_last = -1;                      // the last site of that move
static i32 add_named(Then *t, State *S) {        // the picks fit the text; is the text used up?
  Named *m = (Named *)t; if (mode == TOLD) { const char *s = told; while (*s == ' ') s++; if (*s && *s != '\n' && *s != '#') return 0; } else if (pick_count < givens) return 0; S = rested(copy_state(S), m->me);
  for (i32 i = 0; i < m->count; i++) if (same(REF(m->list[i]), REF(S))) return 0; m->list[m->count++] = S; named_last = pick_count ? site_of(picks[pick_count - 1]) : -1; return m->count == m->nth || m->count == 8;
}
static State *named_move(State *S, V me, const char *line) {     // the position after the move with this text, before commit; null if there is none
  Named m = { { add_named } }; m.nth = 1; m.me = me; const char *e = line_end(line); for (const char *s = line; s < e; s++) if (*s == '#') next_int(s, &m.nth); if (starts(line, "()")) line += 2;
  told = line; mode = TOLD; pick_count = 0; run(move_node, with_turn(S, me), me, 0, &m.then); mode = EVERY; return m.nth > 0 && m.count == m.nth ? m.list[m.nth - 1] : 0;
}
static State *given_move(State *S, V me, const V *pick, i32 picks_, i32 nth) { Named m = { { add_named } }; m.nth = nth; m.me = me; given = pick; givens = picks_; mode = GIVEN; pick_count = 0; run(move_node, with_turn(S, me), me, 0, &m.then); mode = EVERY; return m.count == nth ? m.list[nth - 1] : 0; }
static State *random_move(State *S, V me) { One o = { { take_one } }; mode = RANDOM; pick_count = 0; run(move_node, with_turn(S, me), me, 0, &o.then); mode = EVERY; return o.got ? rested(copy_state(o.got), me) : 0; }      // its picks are in picks
static void write_move(Text *t, const Move *m) { if (!m->picks) put_text(t, "()"); for (i32 i = 0; i < m->picks; i++) { if (i) put_char(t, ' '); write_value(t, m->pick[i]); } if (m->nth > 1) { put_text(t, " #"); put_number(t, m->nth); } }
#include "general_search.h"

#ifdef PROFILE
EXPORT_(const char *, profile)(void) { static char t[4000]; Text w = { t, t + 3990 }; for (i32 k = 0; k < 12; k++) { Code *b = 0; for (Def *d = defs; d; d = d->next) for (i32 j = 0; j < 3; j++) if (d->code[j] && (!b || d->code[j]->evals > b->evals)) b = d->code[j]; if (!b) break; put_text(&w, name_text[b->name]); put_char(&w, ' '); put_number(&w, b->evals / 1000); put_char(&w, 'k'); put_char(&w, '/'); put_number(&w, b->calls); put_text(&w, ", "); b->evals = 0; } *w.at = 0; return t; }
#endif
