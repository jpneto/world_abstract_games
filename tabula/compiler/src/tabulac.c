// tabulac: compiles the script of a game (.tbl) to a computer player (.wasm) for the Tabula IDE.
//
//   cc -O2 -o tabulac tabulac.c        any C compiler will do; nothing else is needed, also not to run it
//   ./tabulac my-game.tbl              trains for 10 minutes and writes my-game.wasm; open it in the IDE with "Open player..."
//
// How it works. A player consists of a common part and of code for one game. The common part (players/src/general.c, compiled to
// WebAssembly beforehand and contained in this program) has the search, the sets, the positions and the moves. This program reads the
// script with the same code as the common part does (general_script.h), so both get the same trees for the rules; then it writes one
// WebAssembly function for every place in the trees where a value is worked out, adds these functions to the common part, and adds the
// script itself, stripped of comments and of modules that the game does not use. When the player starts, it reads the script, works
// out the board, and puts the functions into the trees (attach() in general_compiled.h).
#define _CRT_SECURE_NO_WARNINGS
#define _DEFAULT_SOURCE
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdint.h>
#include <time.h>
#ifdef __GNUC__
#pragma GCC diagnostic ignored "-Wunused-function"
#pragma GCC diagnostic ignored "-Wunused-variable"
#endif

static void stop_now(const char *what, const char *more) { fprintf(stderr, "tabulac: %s%s%s\n", what, more ? ": " : "", more ? more : ""); exit(1); }
static void *memory(size_t bytes) { void *p = calloc(1, bytes ? bytes : 1); if (!p) stop_now("there is not enough memory", 0); return p; }      // never given back: the program ends soon
#include "../../players/src/general.c"           // plays the game, to learn from it; and it has the trees that are compiled here

static i32 is_truth(const Node *a);
#include "train.h"
#include "tabulac_data.h"                        // runtime[], library[], all_games[]: made by build.sh

// ---------------------------------------------------------------- bytes
typedef struct { u8 *at; size_t n, room; } Bytes;
static void byte(Bytes *b, u32 v) { if (b->n == b->room) { b->room = b->room * 2 + 64; if (!(b->at = realloc(b->at, b->room))) stop_now("there is not enough memory", 0); } b->at[b->n++] = (u8)v; }
static void bytes(Bytes *b, const void *p, size_t n) { for (size_t i = 0; i < n; i++) byte(b, ((const u8 *)p)[i]); }
static void leb(Bytes *b, u32 v) { do byte(b, (v & 127) | (v > 127 ? 128 : 0)); while (v >>= 7); }
static void signed_leb(Bytes *b, i32 v) { for (;;) { i32 low = v & 127; v = v < 0 ? ~(~v >> 7) : v >> 7; if (v == 0 && !(low & 64) || v == -1 && low & 64) { byte(b, low); return; } byte(b, low | 128); } }
static void word32(Bytes *b, u32 v) { for (i32 i = 0; i < 4; i++) byte(b, v >> 8 * i & 255); }
static void section(Bytes *out, i32 id, const Bytes *b) { byte(out, id); leb(out, (u32)b->n); bytes(out, b->at, b->n); }

// ---------------------------------------------------------------- the common part, a WebAssembly module
typedef struct { const u8 *at, *end; } Part;
static Part part[13]; static i32 type_count, import_count, function_count, table_min;
static u32 read_leb(const u8 **p) { u32 v = 0; for (i32 s = 0;; s += 7) { u8 b = *(*p)++; v |= (u32)(b & 127) << s; if (b < 128) return v; } }
static struct { const char *name; i32 len, kind, index; } exported[200]; static i32 exports_count; static u32 global_value[100];
static void read_runtime(void) {
  const u8 *p = runtime + 8, *end = runtime + sizeof runtime;
  while (p < end) { i32 id = *p++; u32 n = read_leb(&p); if (id < 13) { part[id].at = p; part[id].end = p + n; } p += n; }
  p = part[1].at; type_count = read_leb(&p); p = part[2].at; import_count = read_leb(&p); p = part[3].at; function_count = read_leb(&p);
  p = part[4].at + 2; i32 flags = *p++; (void)flags; table_min = read_leb(&p);
  p = part[6].at; i32 n = read_leb(&p); for (i32 i = 0; i < n; i++) { p += 3; global_value[i] = read_leb(&p); p++; }       // each is an i32 with a constant: an address
  p = part[7].at; exports_count = read_leb(&p); for (i32 i = 0; i < exports_count; i++) { exported[i].len = read_leb(&p); exported[i].name = (const char *)p; p += exported[i].len; exported[i].kind = *p++; exported[i].index = read_leb(&p); }
}
static i32 find_export(const char *name, i32 kind) { i32 n = (i32)strlen(name); for (i32 i = 0; i < exports_count; i++) if (exported[i].kind == kind && exported[i].len == n && !memcmp(exported[i].name, name, n)) return exported[i].index; stop_now("the common part lacks something", name); return 0; }
static u32 address(const char *name) { return global_value[find_export(name, 3)]; }

// ---------------------------------------------------------------- writing one function
// Everything is an i32: a value (as in general.c), a truth value 0 or 1, the number of a site, or an address.
typedef struct { Bytes code; i32 locals, depth; } Function;
static Function *f;                              // the one being written
static i32 AT_CODES, AT_KEPT, AT_SCRATCH, AT_SLOTS, AT_SITES, AT_WORDS, AT_FORGETS, first_function;
enum { UNREACHABLE = 0, BLOCK = 2, LOOP, IF_, ELSE, END = 0x0b, BR, BR_IF, CALL_ = 0x10, DROP = 0x1a, SELECT, GET = 0x20, SET_, TEE, LOAD = 0x28, LOAD8 = 0x2d, LOAD16 = 0x2e, STORE = 0x36, CONST_ = 0x41, EQZ = 0x45, EQ, NE, LT, LT_U, GT, GT_U, LE, LE_U, GE, GE_U,
  CTZ = 0x68, ADD = 0x6a, SUB, MUL, AND = 0x71, OR, XOR, SHL, SHR };
enum { NOTHING_ = 0x40, I32 = 0x7f };
static void op(i32 o) { byte(&f->code, o); }
static void num_(i32 v) { op(CONST_); signed_leb(&f->code, v); }
static void get_(i32 l) { op(GET); leb(&f->code, l); }
static void set_(i32 l) { op(SET_); leb(&f->code, l); }
static void tee(i32 l) { op(TEE); leb(&f->code, l); }
static i32 local(void) { return f->locals++; }
static i32 kept_in(void) { i32 l = local(); set_(l); return l; }       // moves the top of the stack to a new variable
static void load_code(i32 offset) { op(LOAD); byte(&f->code, 2); leb(&f->code, offset); }
static void load_byte(i32 offset) { op(LOAD8); byte(&f->code, 0); leb(&f->code, offset); }
static void load_short(i32 offset) { op(LOAD16); byte(&f->code, 1); leb(&f->code, offset); }
static void store(i32 offset) { op(STORE); byte(&f->code, 2); leb(&f->code, offset); }
static void begin_(i32 kind, i32 type) { op(kind); byte(&f->code, type); f->depth++; }
static void else_(void) { op(ELSE); }
static void end_(void) { op(END); f->depth--; }
static void jump(i32 kind, i32 to) { op(kind); leb(&f->code, f->depth - to); }      // to: the depth just inside the block
static void call_index(i32 i) { op(CALL_); leb(&f->code, i); }
static void help(const char *name) { call_index(find_export(name, 0)); }

enum { AT_TURN = 12, AT_VALUES = 32, AT_COUNT = 8, AT_ITEMS = 12, AT_SITE = 4, AT_BY_SITE = 36, T_TUPLE = 1, T_PIECE = 2, T_BITS = 3 };      // checked in general_compiled.h
typedef struct Bound { struct Bound *up; i32 value, site, *part; } Bound;       // a variable: where its value is, and the number of the site it is, if known (or -1); part: a tuple kept in parts_
typedef struct { i32 S, me, env; Bound *vars; } Place;                   // variables with the position, the player, and what was bound outside of this function (or -1)
static Bound *with(Bound *up, i32 value, i32 site) { Bound *b = memory(sizeof(Bound)); b->up = up; b->value = value; b->site = site; return b; }
static void value_code(const Node *a, Place p); static void truth_code(const Node *a, Place p);

static i32 is_set(const Node *a) { switch (a->op) { case FOR: case FILTER: case CLOSE: case MAKE_SET: case UNION: case MEET: case WITHOUT: case RANGE: return 1; } return 0; }
static i32 is_truth(const Node *a) {             // is it always true or false?
  switch (a->op) {
    case EQUAL: case DIFFERENT: case NOT: case LESS: case MORE: case AT_MOST: case AT_LEAST: case IS_NULL: case IS_IN: case SAME_THEN: case NO_COMMON: case NO_FOR: case NO_AFTER: return 1;
    case CONST: return a->value == v_true || a->value == v_false; case IF: return is_truth(a->a[1]) && is_truth(a->a[2]); case LET: case AS: case UNDER: return is_truth(a->a[a->n - 1]); case CALL: return is_truth(a->code->body);
  } return 0;
}
static i32 no_object(const Node *a) { switch (a->op) { case CONST: return !IS_OBJ(a->value); case ME: case TURN: case OWNER: case SIZE: return 1; } return is_truth(a); }
static i32 only_copy(const Node *a) { return no_object(a) || a->op == READ || a->op == KIND || a->op == MAKE_TUPLE || a->op == MAKE_PIECE; }      // equal values are the same value

static void is_bits(i32 v, i32 surely_set) {     // is the value of the local v a set of sites as bits?
  if (surely_set) { get_(v); load_byte(0); num_(T_BITS); op(EQ); return; }
  get_(v); num_(3); op(AND); begin_(IF_, I32); num_(0); else_(); get_(v); load_byte(0); num_(T_BITS); op(EQ); end_();
}
static void site_from(i32 v) {                   // the number of the site that the local v holds
  get_(v); num_(3); op(AND); get_(v); op(EQZ); op(OR); begin_(IF_, I32); get_(v); help("h_site"); else_(); get_(v); load_short(AT_SITE); end_();
}
static Bound *variable(const Node *a, Place p, i32 *out) { Bound *b = p.vars; i32 d = a->away; for (; b && d; b = b->up) d--; *out = d; return b; }
static i32 simple_local(const Node *a, Place p) { i32 d; Bound *b; return a->op == LOCAL && (b = variable(a, p, &d)) && !b->part ? b->value : -1; }
static i32 in_local(const Node *a, Place p) { i32 l = simple_local(a, p); if (l >= 0) return l; value_code(a, p); return kept_in(); }       // the variable that has the value of a
static i32 site_in_local(const Node *a, Place p, i32 v) { i32 d; Bound *b; if (a->op == LOCAL && (b = variable(a, p, &d)) && !b->part && b->site >= 0) return b->site; site_from(v); return kept_in(); }
static void arguments(const Node *a, i32 from, Place p) {       // puts the parts of a into scratch
  i32 n = a->n - from, *l = memory(sizeof(i32) * (n + 1)); for (i32 i = 0; i < n; i++) l[i] = in_local(a->a[from + i], p); for (i32 i = 0; i < n; i++) { num_(AT_SCRATCH + 4 * i); get_(l[i]); store(0); }
}
static void whole_value(const Bound *b) {
  if (!b->part) { get_(b->value); return; } i32 n = b->site; for (i32 i = 0; i < n; i++) { num_(AT_SCRATCH + 4 * i); get_(b->part[i]); store(0); } num_(n); help("h_tuple");      // here site is the number of parts
}
static void environment(Bound *b, Place p) {     // the variables, as general.c wants them
  if (!b) { if (p.env >= 0) get_(p.env); else num_(0); return; } whole_value(b); environment(b->up, p); help("h_env");
}
static void kept_value(i32 k) { i32 t = local(); num_(AT_KEPT + 4 * (k - 1)); load_code(0); tee(t); num_(NO_VALUE); op(EQ); begin_(IF_, I32); num_(k); help("h_keep"); else_(); get_(t); end_(); }
static void both_numbers(i32 a, i32 b) { get_(a); get_(b); op(AND); num_(3); op(AND); num_(1); op(EQ); }

// Loops over the sets a->a[from] ... a->a[to - 1]. The numbers of a range are counted; the bits of a set are taken one by one; for
// anything else general.c makes a list. body writes what is done for each
// member; out is the depth to jump to in order to stop; bits says whether the sites come as bits (-1: never).
typedef struct Loops { const Node *a; i32 to, in_order, out, result, bits, *part; void (*start)(struct Loops *); void (*body)(struct Loops *, Place); } Loops;
static void loops_code(Loops *l, i32 i, Place p) {
  if (i == l->to) { l->body(l, p); return; }
  const Node *s = l->a->a[i]; i32 counted = s->op == RANGE && s->n < 3, set = local(), quick = local(), at = local(), end = local(), left = local(), v = local(), site = counted ? -1 : local();
  if (counted) {
    if (s->n == 1) num_(WHOLE_NUMBER(0)); else value_code(s->a[0], p); set_(at); value_code(s->a[s->n - 1], p); set_(end); both_numbers(at, end); tee(quick); op(EQZ);
    begin_(IF_, NOTHING_); i32 k = 0; if (s->n == 2) { num_(AT_SCRATCH); get_(at); store(0); k = 1; } num_(AT_SCRATCH + 4 * k); get_(end); store(0); num_(s->n); help("h_range"); num_(l->in_order); help("h_list"); tee(set); load_code(AT_COUNT); set_(end); num_(0); set_(at); end_();
  } else {
    value_code(s, p); set_(set); is_bits(set, is_set(s)); tee(quick); begin_(IF_, NOTHING_); num_(AT_WORDS); load_code(0); set_(end); else_(); get_(set); num_(l->in_order); help("h_list"); tee(set); load_code(AT_COUNT); set_(end); end_(); num_(0); set_(at); num_(0); set_(left);
  }
  l->bits = counted ? -1 : quick; if (l->start) l->start(l);
  begin_(BLOCK, NOTHING_); i32 out = f->depth; if (i == 0 || l->out < 0) l->out = out; begin_(LOOP, NOTHING_); i32 again = f->depth;
  get_(quick); begin_(IF_, NOTHING_);
  if (counted) { get_(at); get_(end); op(GE); jump(BR_IF, out); get_(at); set_(v); get_(at); num_(4); op(ADD); set_(at); }
  else {
    begin_(BLOCK, NOTHING_); i32 found = f->depth; begin_(LOOP, NOTHING_); i32 look = f->depth; get_(left); jump(BR_IF, found); get_(at); get_(end); op(GE); jump(BR_IF, out);
    get_(set); get_(at); num_(2); op(SHL); op(ADD); load_code(AT_ITEMS); set_(left); get_(at); num_(1); op(ADD); set_(at); jump(BR, look); end_(); end_();
    get_(at); num_(1); op(SUB); num_(5); op(SHL); get_(left); op(CTZ); op(ADD); tee(site); num_(2); op(SHL); num_(AT_SITES); load_code(0); op(ADD); load_code(0); set_(v); get_(left); get_(left); num_(1); op(SUB); op(AND); set_(left);
  }
  else_(); get_(at); get_(end); op(GE); jump(BR_IF, out); get_(set); get_(at); num_(2); op(SHL); op(ADD); load_code(AT_ITEMS); set_(v); get_(at); num_(1); op(ADD); set_(at); if (!counted) { site_from(v); set_(site); } end_();
  Place q = p; q.vars = with(p.vars, v, site); loops_code(l, i + 1, q); jump(BR, again); end_(); end_();
}
static void body_for(Loops *l, Place p) { value_code(l->a->a[l->to], p); i32 v = kept_in(); get_(v); begin_(IF_, NOTHING_); get_(l->result); get_(v); help("h_grow"); end_(); }
static void body_none(Loops *l, Place p) { value_code(l->a->a[l->to], p); begin_(IF_, NOTHING_); num_(0); set_(l->result); jump(BR, l->out); end_(); }
static void body_fold(Loops *l, Place p) { p.vars = with(p.vars, l->result, -1); value_code(l->a->a[l->to], p); set_(l->result); }
static void body_join(Loops *l, Place p) {       // (fold (acc ...) ... (union acc e)): add e to the set that is being built
  const Node *u = l->a->a[l->to]; p.vars = with(p.vars, l->result, -1); for (i32 i = 0; i < u->n; i++) if (!(u->a[i]->op == LOCAL && !u->a[i]->away)) { get_(l->result); value_code(u->a[i], p); help("h_add_all"); }
}
static i32 joins(const Node *a) {
  const Node *u = a->a[a->n - 1]; i32 own = 0; if (u->op != UNION) return 0; for (i32 i = 0; i < u->n; i++) if (u->a[i]->op == LOCAL && !u->a[i]->away) own++; else if (uses(u->a[i], 0)) return 0; return own == 1;
}
// A fold that carries a tuple keeps its parts in variables of their own, as long as every step ends with a new tuple or the old one.
static i32 tuple_size(const Node *a) { if (a->op == ONCE) a = a->a[0]; return a->op == MAKE_TUPLE ? a->n : 0; }
static i32 gives_tuple(const Node *a, i32 away, i32 n) { return a->op == LOCAL ? a->away == away : a->op == MAKE_TUPLE ? a->n == n : a->op == IF ? gives_tuple(a->a[1], away, n) && gives_tuple(a->a[2], away, n) : a->op == LET ? gives_tuple(a->a[a->n - 1], away + a->n - 1, n) : 0; }
static void set_parts(const Node *a, Place p, const i32 *part) {
  if (a->op == IF) { truth_code(a->a[0], p); begin_(IF_, NOTHING_); set_parts(a->a[1], p, part); else_(); set_parts(a->a[2], p, part); end_(); }
  else if (a->op == LET) { for (i32 i = 0; i < a->n - 1; i++) { value_code(a->a[i], p); p.vars = with(p.vars, kept_in(), -1); } set_parts(a->a[a->n - 1], p, part); }
  else if (a->op == MAKE_TUPLE) { for (i32 i = 0; i < a->n; i++) value_code(a->a[i], p); for (i32 i = a->n - 1; i >= 0; i--) set_(part[i]); }
}
static void body_parts(Loops *l, Place p) { p.vars = with(p.vars, -1, l->result); p.vars->part = l->part; set_parts(l->a->a[l->to], p, l->part); }
static void fold_code(const Node *a, Place p, i32 wanted) {       // wanted: only this part of the tuple; or -1
  Loops l = { a, a->n - 1, 1, -1, 0 }; i32 n = tuple_size(a->a[0]);
  if (joins(a)) { l.in_order = 0; l.result = local(); l.body = body_join; help("h_builder"); set_(l.result); get_(l.result); value_code(a->a[0], p); help("h_add_all"); loops_code(&l, 1, p); get_(l.result); help("h_built"); }
  else if (n && wanted < n && gives_tuple(a->a[a->n - 1], 0, n)) {
    l.result = n; l.part = memory(sizeof(i32) * n); l.body = body_parts; value_code(a->a[0], p); i32 t = kept_in(); for (i32 i = 0; i < n; i++) { l.part[i] = local(); get_(t); load_code(AT_ITEMS + 4 * i); set_(l.part[i]); }
    loops_code(&l, 1, p); if (wanted >= 0) { get_(l.part[wanted]); return; } Bound b = { 0, -1, n, l.part }; whole_value(&b); return;
  } else { l.result = local(); l.body = body_fold; value_code(a->a[0], p); set_(l.result); loops_code(&l, 1, p); get_(l.result); }
  if (wanted >= 0) { num_(WHOLE_NUMBER(wanted)); help("h_nth"); }
}
static void start_filter(Loops *l) { if (l->bits >= 0) { get_(l->bits); begin_(IF_, I32); help("h_bits"); else_(); } help("h_builder"); if (l->bits >= 0) end_(); set_(l->result); }
static void body_filter(Loops *l, Place p) {     // a bit for a site, otherwise a member of a list
  i32 s = p.vars->site; truth_code(l->a->a[1], p); begin_(IF_, NOTHING_);
  if (l->bits >= 0) { get_(l->bits); begin_(IF_, NOTHING_); get_(l->result); get_(s); num_(5); op(SHR); num_(2); op(SHL); op(ADD); i32 w = kept_in(); get_(w); get_(w); load_code(AT_ITEMS); num_(1); get_(s); op(SHL); op(OR); store(AT_ITEMS); else_(); }
  get_(l->result); get_(p.vars->value); help("h_grow"); if (l->bits >= 0) end_(); end_();
}
static void filter_code(const Node *a, Place p) {
  const Node *c = a->a[1]; i32 no = 0; while (c->op == NOT) { c = c->a[0]; no = !no; }
  if (c->op == EQUAL || c->op == DIFFERENT) {    // the commonest test: what a site holds, or whose it is
    const Node *x = c->a[0], *y = c->a[1]; if (uses(y, 0)) { const Node *t = x; x = y; y = t; } const Node *r = x->op == OWNER ? x->a[0] : x;
    if (r->op == READ && r->n == 1 && r->a[0]->op == LOCAL && !r->a[0]->away && !uses(y, 0)) {
      i32 set = in_local(a->a[0], p); get_(p.S); get_(set); num_(r->var->id); Place q = p; q.vars = with(p.vars, set, -1); value_code(y, q); num_(((c->op == EQUAL) == no) | (x != r) << 1); help("h_filter"); return;
    }
  }
  Loops l = { a, 1, 0, -1, local() }; l.body = body_filter;
  l.start = start_filter; loops_code(&l, 0, p); if (l.bits < 0) { get_(l.result); help("h_built"); return; }
  get_(l.bits); begin_(IF_, I32); get_(l.result); else_(); get_(l.result); help("h_built"); end_();
}
static void flood_code(const Node *a, Place p) {
  const Node *body = a->a[1], *within = 0; if (body->op == MEET) { if (!uses(body->a[1], 0)) { within = body->a[1]; body = body->a[0]; } else if (!uses(body->a[0], 0)) { within = body->a[0]; body = body->a[1]; } }
  value_code(a->a[0], p); i32 seed = kept_in(), v = local(); Place q = p; q.vars = with(p.vars, v, -1); get_(seed); if (within) value_code(within, q); else num_(0); num_(within != 0);
  if (body->op == CALL && body->n == 1 && body->a[0]->op == LOCAL && !body->a[0]->away && !body->code->dynamic) { num_(body->code->index); help("h_flood_all"); return; }
  help("h_flood"); i32 fl = kept_in(); begin_(BLOCK, NOTHING_); i32 out = f->depth; begin_(LOOP, NOTHING_); i32 again = f->depth;
  get_(fl); help("h_flood_next"); tee(v); op(EQZ); jump(BR_IF, out); get_(fl); value_code(body, q); help("h_flood_add"); jump(BR, again); end_(); end_(); get_(fl); help("h_flooded");
}
static void known_or(i32 t) { get_(t); num_(NO_VALUE); op(EQ); begin_(IF_, I32); num_(0); else_(); get_(t); end_(); }
static void call_(const Node *a, Place p) {
  const Code *c = a->code; i32 k = c->index;
  if (!c->dynamic && a->n < 2) {                 // it depends only on the board: look into the table of results
    i32 t = local(), table = local(), v = a->n ? in_local(a->a[0], p) : -1, s = a->n ? site_in_local(a->a[0], p, v) : -1;
    num_(0); set_(t); num_(AT_CODES + 4 * (k - 1)); load_code(0); load_code(AT_BY_SITE); set_(table); get_(table); if (a->n) { op(EQZ); get_(s); num_(0); op(LT); op(OR); op(EQZ); }
    begin_(IF_, NOTHING_); get_(table); if (a->n) { get_(s); num_(2); op(SHL); op(ADD); } load_code(0); set_(t); end_();
    get_(t); begin_(IF_, I32); known_or(t); else_(); if (a->n) { num_(AT_SCRATCH); get_(v); store(0); } num_(k); get_(p.S); get_(p.me); help("h_call"); end_(); return;
  }
  if (!c->dynamic && a->n == 2) { num_(k); get_(p.S); get_(p.me); value_code(a->a[0], p); value_code(a->a[1], p); help("h_call_2"); return; }
  if (!c->dynamic || c->loops && !a->n) { arguments(a, 0, p); num_(k); get_(p.S); get_(p.me); help("h_call"); return; }      // general.c remembers these
  if (c->loops && a->n < 3) {                    // and these too, unless that turns out not to help
    i32 l[2] = { 0 }; for (i32 i = 0; i < a->n; i++) l[i] = in_local(a->a[i], p); num_(AT_FORGETS + 4 * (k - 1)); load_code(0); begin_(IF_, I32); get_(p.S); get_(p.me); for (i32 i = 0; i < a->n; i++) get_(l[i]); call_index(first_function + k - 1);
    else_(); for (i32 i = 0; i < a->n; i++) { num_(AT_SCRATCH + 4 * i); get_(l[i]); store(0); } num_(k); get_(p.S); get_(p.me); help("h_call"); end_(); return;
  }
  get_(p.S); get_(p.me); for (i32 i = 0; i < a->n; i++) value_code(a->a[i], p); call_index(first_function + k - 1);
}
static void read_state(const Node *a, Place p) {
  if (a->n != 1) { arguments(a, 0, p); get_(p.S); num_(a->var->id); num_(a->n); help("h_read"); return; }
  i32 v = in_local(a->a[0], p), s = site_in_local(a->a[0], p, v), slots_ = local(), at = local();
  num_(AT_SLOTS + 4 * a->var->id); load_code(0); tee(slots_); begin_(IF_, I32);
  get_(s); num_(0); op(LT); begin_(IF_, I32); num_(0); else_(); get_(slots_); get_(s); num_(1); op(SHL); op(ADD); load_short(0); tee(at); num_(0); op(LT); begin_(IF_, I32); num_(0); else_(); get_(p.S); get_(at); num_(2); op(SHL); op(ADD); load_code(AT_VALUES); end_(); end_();
  else_(); num_(AT_SCRATCH); get_(v); store(0); get_(p.S); num_(a->var->id); num_(1); help("h_read"); end_();
}
static void sum_code(i32 plus, i32 a, i32 b) {        // whole numbers have the bits 01 at the end
  both_numbers(a, b); begin_(IF_, I32); get_(a); get_(b); op(plus ? ADD : SUB); num_(plus ? -1 : 1); op(ADD); else_(); num_(plus ? PLUS : MINUS); get_(a); get_(b); help("h_add"); end_();
}
static void value_code(const Node *a, Place p) {      // writes code that leaves the value of a on the stack
  if (is_truth(a) && a->op != CONST && a->op != CALL && a->op != NO_AFTER) { num_(v_true); num_(v_false); truth_code(a, p); op(SELECT); return; }
  switch (a->op) {
    case CONST: if (IS_OBJ(a->value)) kept_value(a->index); else num_(a->value); return;
    case ONCE: kept_value(a->index); return;
    case LOCAL: { i32 d; Bound *b = variable(a, p, &d); if (b) { whole_value(b); return; } get_(p.env); for (; d; d--) load_code(4); load_code(0); return; }
    case ME: get_(p.me); return;
    case TURN: get_(p.S); load_code(AT_TURN); return;
    case PAST: get_(p.S); help("h_past"); return;
    case ALL_OF: get_(p.S); num_(a->var->id); help("h_whole"); return;
    case READ: read_state(a, p); return;
    case IF: truth_code(a->a[0], p); begin_(IF_, I32); value_code(a->a[1], p); else_(); value_code(a->a[2], p); end_(); return;
    case LET: for (i32 i = 0; i < a->n - 1; i++) { value_code(a->a[i], p); p.vars = with(p.vars, kept_in(), -1); } value_code(a->a[a->n - 1], p); return;
    case FOR: { Loops l = { a, a->n - 1, 0, -1, local() }; l.body = body_for; help("h_builder"); set_(l.result); loops_code(&l, 0, p); get_(l.result); help("h_built"); return; }
    case FILTER: filter_code(a, p); return;
    case FOLD: fold_code(a, p, -1); return;
    case CLOSE: flood_code(a, p); return;
    case AS: value_code(a->a[0], p); p.me = kept_in(); value_code(a->a[1], p); return;
    case UNDER: get_(p.S); value_code(a->a[0], p); help("h_state"); p.S = kept_in(); value_code(a->a[1], p); return;
    case AFTER: case NO_AFTER: num_(a->index); get_(p.S); get_(p.me); environment(p.vars, p); help("h_odd"); return;
    case CALL: call_(a, p); return;
    case PLUS: case MINUS: {
      if (a->n == 1) { value_code(a->a[0], p); if (a->op == MINUS) help("h_negative"); return; }
      i32 x = in_local(a->a[0], p); for (i32 i = 1; i < a->n; i++) { i32 y = in_local(a->a[i], p); sum_code(a->op == PLUS, x, y); if (i < a->n - 1) x = kept_in(); } return;
    }
    case TIMES: value_code(a->a[0], p); value_code(a->a[1], p); help("h_product"); return;
    case MOD: case QUOT: num_(a->op); value_code(a->a[0], p); value_code(a->a[1], p); help("h_divided"); return;
    case MIN: case MAX: if (a->n == 1) { num_(a->op); value_code(a->a[0], p); help("h_extreme"); return; } for (i32 i = 1; i < a->n; i++) num_(a->op); value_code(a->a[0], p); for (i32 i = 1; i < a->n; i++) { value_code(a->a[i], p); help("h_better"); } return;
    case MAKE_SET: arguments(a, 0, p); num_(a->n); help("h_set"); return;
    case MAKE_TUPLE: arguments(a, 0, p); num_(a->n); help("h_tuple"); return;
    case UNION: arguments(a, 0, p); num_(a->n); help("h_union"); return;
    case RANGE: arguments(a, 0, p); num_(a->n); help("h_range"); return;
    case MEET: case WITHOUT: value_code(a->a[0], p); value_code(a->a[1], p); num_(a->op == MEET); help("h_common"); return;
    case SIZE: if (a->a[0]->op == PAST) { get_(p.S); help("h_turns"); } else { value_code(a->a[0], p); help("h_count"); } num_(2); op(SHL); num_(1); op(OR); return;
    case NTH: {
      const Node *k = a->a[1]; if (a->a[0]->op == PAST) { get_(p.S); value_code(k, p); help("h_nth_past"); return; }
      if (k->op == CONST && IS_INT(k->value) && INT(k->value) >= 0) {
        i32 d, i = INT(k->value); Bound *b; if (a->a[0]->op == FOLD) { fold_code(a->a[0], p, i); return; } if (a->a[0]->op == LOCAL && (b = variable(a->a[0], p, &d)) && b->part && i < b->site) { get_(b->part[i]); return; }
      }
      else { value_code(a->a[0], p); value_code(k, p); help("h_nth"); return; }
      i32 v = in_local(a->a[0], p), i = INT(k->value); get_(v); num_(3); op(AND); begin_(IF_, I32); num_(0); else_(); get_(v); load_byte(0); num_(1); op(SUB); num_(2); op(LT_U); num_(i); get_(v); load_code(AT_COUNT); op(LT); op(AND); end_();
      begin_(IF_, I32); get_(v); load_code(AT_ITEMS + 4 * i); else_(); get_(v); num_(k->value); help("h_nth"); end_(); return;
    }
    case THE: value_code(a->a[0], p); help("h_the"); return;
    case MAKE_PIECE: value_code(a->a[0], p); value_code(a->a[1], p); help("h_piece"); return;
    case KIND: value_code(a->a[0], p); help("h_kind"); return;
    case OWNER: {                                // a player is its own owner; otherwise it is the first part of a piece
      i32 v = in_local(a->a[0], p); get_(v); num_(3); op(AND); begin_(IF_, I32); get_(v); num_(0); num_(0); for (i32 i = 0; i < player_count; i++) { get_(v); num_(player[i]); op(EQ); op(OR); } op(SELECT);
      else_(); get_(v); load_byte(0); num_(T_PIECE); op(EQ); begin_(IF_, I32); get_(v); load_code(AT_ITEMS); else_(); num_(0); end_(); end_(); return;
    }
  }
  stop_now("something cannot be compiled", 0);
}
static void truth_code(const Node *a, Place p) {      // writes code that leaves 1 if a is true and 0 if not
  switch (a->op) {
    case CONST: if (!IS_OBJ(a->value)) { num_(!(a->value == NONE || a->value == v_false || a->value == WHOLE_NUMBER(0))); return; } break;
    case NOT: truth_code(a->a[0], p); op(EQZ); return;
    case EQUAL: case DIFFERENT: {
      const Node *x = a->a[0], *y = a->a[1]; if (no_object(x) || no_object(y) || only_copy(x) && only_copy(y)) { value_code(x, p); value_code(y, p); op(a->op == EQUAL ? EQ : NE); return; }
      i32 v = in_local(x, p), w = in_local(y, p); get_(v); get_(w); op(EQ); begin_(IF_, I32); num_(1); else_(); get_(v); get_(w); op(OR); num_(3); op(AND); begin_(IF_, I32); num_(0); else_(); get_(v); get_(w); help("h_same"); end_(); end_(); if (a->op == DIFFERENT) op(EQZ); return;
    }
    case LESS: case MORE: case AT_MOST: case AT_LEAST: { i32 v = in_local(a->a[0], p), w = in_local(a->a[1], p); both_numbers(v, w); begin_(IF_, I32); get_(v); get_(w); op(a->op == LESS ? LT : a->op == MORE ? GT : a->op == AT_MOST ? LE : GE); else_(); num_(a->op); get_(v); get_(w); help("h_compare"); end_(); return; }
    case IS_NULL: value_code(a->a[0], p); help("h_no_members"); return;
    case NO_COMMON: value_code(a->a[0], p); value_code(a->a[1], p); help("h_nothing_common"); return;
    case SAME_THEN: get_(p.S); value_code(a->a[0], p); num_(a->var ? a->var->id : -1); help("h_same_then"); return;
    case IS_IN: {
      i32 v = in_local(a->a[0], p), set = in_local(a->a[1], p); is_bits(set, is_set(a->a[1])); begin_(IF_, I32); i32 s = site_in_local(a->a[0], p, v);
      get_(s); num_(0); op(LT); begin_(IF_, I32); num_(0); else_(); get_(set); get_(s); num_(5); op(SHR); num_(2); op(SHL); op(ADD); load_code(AT_ITEMS); get_(s); op(0x76); num_(1); op(AND); end_();
      else_(); get_(v); get_(set); help("h_is_in"); end_(); return;
    }
    case NO_FOR: { Loops l = { a, a->n - 1, 0, -1, local() }; l.body = body_none; num_(1); set_(l.result); loops_code(&l, 0, p); get_(l.result); return; }
    case IF: truth_code(a->a[0], p); begin_(IF_, I32); truth_code(a->a[1], p); else_(); truth_code(a->a[2], p); end_(); return;
    case LET: for (i32 i = 0; i < a->n - 1; i++) { value_code(a->a[i], p); p.vars = with(p.vars, kept_in(), -1); } truth_code(a->a[a->n - 1], p); return;
    case AS: value_code(a->a[0], p); p.me = kept_in(); truth_code(a->a[1], p); return;
    case UNDER: get_(p.S); value_code(a->a[0], p); help("h_state"); p.S = kept_in(); truth_code(a->a[1], p); return;
  }
  value_code(a, p); if (is_truth(a)) { num_(v_true); op(EQ); return; }
  i32 v = kept_in(); get_(v); num_(v_true); op(EQ); begin_(IF_, I32); num_(1); else_(); get_(v); num_(v_false); op(EQ); get_(v); op(EQZ); op(OR); begin_(IF_, I32); num_(0); else_(); get_(v); help("h_truthy"); end_(); end_();
}

// ---------------------------------------------------------------- the player
static void finished(Bytes *code, Bytes *types, i32 params) {     // adds the function to the module
  Bytes b = { 0 }; i32 extra = f->locals - params; if (extra) { leb(&b, 1); leb(&b, extra); byte(&b, I32); } else leb(&b, 0); bytes(&b, f->code.at, f->code.n); byte(&b, END);
  leb(code, (u32)b.n); bytes(code, b.at, b.n); leb(types, type_count + params); free(b.at); free(f->code.at);
}
static Bytes compile_player(const char *text, size_t length_, const u8 *learned, u32 learned_bytes) {
  AT_CODES = address("code_list"); AT_KEPT = address("kept_value"); AT_SCRATCH = address("scratch"); AT_SLOTS = address("site_slots"); AT_SITES = address("site_value"); AT_WORDS = address("site_words"); AT_FORGETS = address("forgets");
  Bytes code = { 0 }, types = { 0 }, out = { 0 }, b; first_function = import_count + function_count; i32 most = 3;
  for (i32 i = 0; i < codes; i++) {              // the definitions
    Code *c = code_list[i]; Function g = { { 0 } }; f = &g; f->locals = c->params + 2; Place p = { 0, 1, -1, 0 }; for (i32 k = 0; k < c->params; k++) p.vars = with(p.vars, k + 2, -1); value_code(c->body, p); finished(&code, &types, c->params + 2); if (c->params + 2 > most) most = c->params + 2;
  }
  for (i32 i = 0; i < codes; i++) {              // the same for general.c, which has the arguments in a list
    Code *c = code_list[i]; Function g = { { 0 } }; f = &g; f->locals = 3; get_(0); get_(1); for (i32 k = 0; k < c->params; k++) { get_(2); num_(8 * (c->params - 1 - k)); op(SUB); load_code(0); } call_index(first_function + i); finished(&code, &types, 3);
  }
  for (i32 i = 0; i < entries; i++) { Function g = { { 0 } }; f = &g; f->locals = 3; Place p = { 0, 1, 2, 0 }; value_code(entry_list[i], p); finished(&code, &types, 3); }      // the values inside of actions
  i32 added = 2 * codes + entries, slots_ = codes + entries; u32 text_at = address("__heap_base"), learned_at = (u32)((text_at + length_ + 64) & ~63u), heap = (learned_at + learned_bytes + 63) & ~63u; const u8 *p;
  bytes(&out, "\0asm\1\0\0\0", 8);
  b = (Bytes){ 0 }; leb(&b, type_count + most + 1); p = part[1].at; read_leb(&p); bytes(&b, p, part[1].end - p); for (i32 i = 0; i <= most; i++) { byte(&b, 0x60); leb(&b, i); for (i32 k = 0; k < i; k++) byte(&b, I32); leb(&b, 1); byte(&b, I32); } section(&out, 1, &b);
  b = (Bytes){ 0 }; bytes(&b, part[2].at, part[2].end - part[2].at); section(&out, 2, &b);
  b = (Bytes){ 0 }; leb(&b, function_count + added); p = part[3].at; read_leb(&p); bytes(&b, p, part[3].end - p); bytes(&b, types.at, types.n); section(&out, 3, &b);
  b = (Bytes){ 0 }; leb(&b, 1); byte(&b, 0x70); leb(&b, 0); leb(&b, table_min + slots_); section(&out, 4, &b);
  b = (Bytes){ 0 }; p = part[5].at + 2; u32 pages = read_leb(&p), need = (heap + 65535) >> 16; leb(&b, 1); leb(&b, 0); leb(&b, pages > need ? pages : need); section(&out, 5, &b);
  b = (Bytes){ 0 }; bytes(&b, part[6].at, part[6].end - part[6].at); section(&out, 6, &b);
  static const char *const API[] = { "buffer", "info", "load", "legal", "choose", "trial" }; b = (Bytes){ 0 }; leb(&b, 7); leb(&b, 6); bytes(&b, "memory", 6); byte(&b, 2); leb(&b, 0);
  for (i32 i = 0; i < 6; i++) { leb(&b, (u32)strlen(API[i])); bytes(&b, API[i], strlen(API[i])); byte(&b, 0); leb(&b, find_export(API[i], 0)); } section(&out, 7, &b);
  b = (Bytes){ 0 }; p = part[9].at; leb(&b, read_leb(&p) + 1); bytes(&b, p, part[9].end - p); leb(&b, 0); byte(&b, CONST_); signed_leb(&b, table_min); byte(&b, END); leb(&b, slots_); for (i32 i = 0; i < slots_; i++) leb(&b, first_function + codes + i); section(&out, 9, &b);
  b = (Bytes){ 0 }; p = part[10].at; leb(&b, read_leb(&p) + added); bytes(&b, p, part[10].end - p); bytes(&b, code.at, code.n); section(&out, 10, &b);
  Bytes e = { 0 }; word32(&e, heap); word32(&e, text_at); word32(&e, table_min); word32(&e, codes); word32(&e, entries); word32(&e, kept); word32(&e, odds); word32(&e, fingerprint); word32(&e, learned_bytes ? learned_at : 0);
  b = (Bytes){ 0 }; p = part[11].at; leb(&b, read_leb(&p) + 2 + (learned_bytes > 0)); bytes(&b, p, part[11].end - p); leb(&b, 0); byte(&b, CONST_); signed_leb(&b, address("embedded")); byte(&b, END); leb(&b, (u32)e.n); bytes(&b, e.at, e.n);
  leb(&b, 0); byte(&b, CONST_); signed_leb(&b, text_at); byte(&b, END); leb(&b, (u32)length_ + 1); bytes(&b, text, length_ + 1);
  if (learned_bytes) { leb(&b, 0); byte(&b, CONST_); signed_leb(&b, learned_at); byte(&b, END); leb(&b, learned_bytes); bytes(&b, learned, learned_bytes); } section(&out, 11, &b); return out;
}

// ---------------------------------------------------------------- which modules and games does the game need?
typedef struct { const char *from, *to, *name; i32 name_length, game, used; } Piece;      // one (module ...) or (game ...)
static Piece *parts_; static i32 piece_count;
static i32 separator(char c) { return !c || c == ' ' || c == '\n' || c == '\t' || c == '\r' || c == '(' || c == ')' || c == ';'; }
static const char *skip(const char *s) { for (;;) if (*s == ';') s = line_end(s); else if (*s && *s != '(' && *s != ')' && separator(*s)) s++; else return s; }
static const char *token_end(const char *s) { if (*s == '(' || *s == ')') return s + 1; while (!separator(*s)) s++; return s; }
static i32 same_word(const char *a, i32 n, const char *b, i32 m) { return n == m && !memcmp(a, b, n); }
static void find_pieces(const char *text, const char *file) {
  char where[300];
  for (const char *s = skip(text); *s; s = skip(s)) {
    i32 line = 1; for (const char *t = text; t < s; t++) line += *t == '\n'; if (*s != '(') { snprintf(where, sizeof where, "%s, line %d: here should be a ( of a game or module", file, line); stop_now(where, 0); }
    Piece p = { s }; i32 depth = 0, n = 0;
    do {
      if (!*s) { snprintf(where, sizeof where, "%s, line %d: a ) is missing for what begins here", file, line); stop_now(where, 0); } const char *e = token_end(s); if (*s == '(') depth++; else if (*s == ')') depth--;
      if (n == 1) { p.game = same_word(s, (i32)(e - s), "game", 4); if (!p.game && !same_word(s, (i32)(e - s), "module", 6)) { snprintf(where, sizeof where, "%s, line %d: this is neither a game nor a module", file, line); stop_now(where, 0); } }
      if ((n == 2 || n == 3) && !p.name && *s != '(') { p.name = s; p.name_length = (i32)(e - s); } n++; s = skip(e);
    } while (depth); p.to = s;
    if (!p.name) { snprintf(where, sizeof where, "%s, line %d: a name is missing", file, line); stop_now(where, 0); }
    if (!(piece_count & 63)) { parts_ = realloc(parts_, sizeof(Piece) * (piece_count + 64)); if (!parts_) stop_now("there is not enough memory", 0); } parts_[piece_count++] = p;
  }
}
static void need(Piece *p) {                     // and everything whose name occurs in it; a later one replaces an earlier one of the same name
  if (p->used) return; p->used = 1; const char *s = skip(p->from);
  for (; s < p->to; ) { const char *e = token_end(s); for (i32 game = 0; game < 2; game++) for (i32 i = piece_count - 1; i >= 0; i--) if (parts_[i].game == game && same_word(s, (i32)(e - s), parts_[i].name, parts_[i].name_length)) { need(&parts_[i]); break; } s = skip(e); }
}
static Bytes stripped(const Piece *main_) {      // line 1: the name of the game; then what it needs, without comments
  Bytes b = { 0 }; bytes(&b, main_->name, main_->name_length); byte(&b, '\n');
  for (i32 i = 0; i < piece_count; i++) if (parts_[i].used) { char last = '('; for (const char *s = skip(parts_[i].from); s < parts_[i].to;) { const char *e = token_end(s); if (last != '(' && *s != ')' && !(last == ')' && *s == '(') && *s != '(' || last != '(' && last != ')' && *s == '(') byte(&b, ' '); bytes(&b, s, e - s); last = e[-1]; s = skip(e); } byte(&b, '\n'); }
  byte(&b, 0); b.n--; return b;
}

static char *read_file(const char *path) {
  FILE *in = fopen(path, "rb"); if (!in) return 0; Bytes b = { 0 }; int c; while ((c = fgetc(in)) != EOF) byte(&b, c); fclose(in); byte(&b, 0); char *s = (char *)b.at; if (b.n > 3 && !memcmp(s, "\xef\xbb\xbf", 3)) s += 3; return s;
}
static void usage(void) {
  puts("tabulac: compiles a game written in Tabula to a computer player for the Tabula IDE.\n\n"
       "  tabulac game.tbl                 trains for 10 minutes and writes game.wasm\n"
       "  tabulac game.tbl -t 60           trains for 60 minutes; -t 0 is without training, in a second\n"
       "  tabulac game.tbl -o player.wasm  writes player.wasm\n"
       "  tabulac game.tbl -g name         for a file with several games (otherwise the first one is taken)\n"
       "  tabulac game.tbl modules.tbl     further files with your own modules or games\n"
       "  tabulac hex-11                   a game that comes with the IDE\n"
       "  tabulac game.tbl -p 2            uses 2 processors for training (otherwise all, up to 16)\n"
       "  tabulac -l                       lists these games\n\n"
       "Open the .wasm file in the IDE with \"Open player...\"."); exit(0);
}
int main(int count, char **arg) {
  const char *file = 0, *to = 0, *game = 0, *more[100]; i32 mores = 0; f64 minutes = 10;
  #ifdef PROCESSES
  processes = (i32)sysconf(_SC_NPROCESSORS_ONLN); processes = processes < 1 ? 1 : processes > 16 ? 16 : processes;
  #endif
  for (i32 i = 1; i < count; i++) {
    if (!strcmp(arg[i], "-o") && i + 1 < count) to = arg[++i]; else if (!strcmp(arg[i], "-g") && i + 1 < count) game = arg[++i];
    else if (!strcmp(arg[i], "-t") && i + 1 < count) { char *end; minutes = strtod(arg[++i], &end); if (*end || end == arg[i] || minutes < 0) stop_now("-t needs a number of minutes, not", arg[i]); }
    #ifdef PROCESSES
    else if (!strcmp(arg[i], "-p") && i + 1 < count) { processes = atoi(arg[++i]); if (processes < 1 || processes > 256) stop_now("-p needs a number of processors, not", arg[i]); }
    #endif
    else if (!strcmp(arg[i], "-l")) { find_pieces((const char *)all_games, "games"); for (i32 k = 0; k < piece_count; k++) if (parts_[k].game) printf("%.*s\n", parts_[k].name_length, parts_[k].name); return 0; }
    else if (arg[i][0] == '-') usage(); else if (!file) file = arg[i]; else if (mores < 100) more[mores++] = arg[i];
  }
  if (!file) usage(); find_pieces((const char *)library, "library"); find_pieces((const char *)all_games, "games");
  for (i32 i = 0; i < mores; i++) { char *t = read_file(more[i]); if (!t) stop_now("cannot read", more[i]); find_pieces(t, more[i]); }
  i32 before = piece_count; char *text = read_file(file); if (text) find_pieces(text, file); else { if (!game) game = file; i32 k = 0; while (k < piece_count && !(parts_[k].game && same_word(game, (i32)strlen(game), parts_[k].name, parts_[k].name_length))) k++; if (k == piece_count) stop_now("cannot read", file); before = 0; }
  Piece *main_ = 0; for (i32 i = before; i < piece_count; i++) if (parts_[i].game && (game ? same_word(game, (i32)strlen(game), parts_[i].name, parts_[i].name_length) : !main_)) main_ = &parts_[i];      // the first game, as in the IDE
  if (!main_) stop_now("there is no such game in", file);
  if (!game) for (i32 i = before, n = 0; i <= piece_count; i++) if (i == piece_count ? n : parts_[i].game && &parts_[i] != main_) { if (i == piece_count) printf(" (choose one with -g)\n"); else printf("%s%.*s", n++ ? ", " : "other games in this file: ", parts_[i].name_length, parts_[i].name); }
  for (i32 i = 0; i < piece_count; i++) if (!parts_[i].game && same_word("prelude", 7, parts_[i].name, parts_[i].name_length)) need(&parts_[i]); need(main_);
  Bytes script = stripped(main_); const char *s = (const char *)script.at;

  read_runtime(); open_game(s, main_->name_length, s + main_->name_length + 1); if (!trouble) list_all(end_node, move_node); if (trouble) stop_now(trouble, trouble_at);
  u32 learned_bytes = 0; u8 *learned = 0;
  if (minutes > 0 && player_count != 2) printf("%.*s has %d players; training is only for games of two\n", main_->name_length, main_->name, player_count);
  else if (minutes > 0) {
    printf("%.*s: training for %g minutes on %d processors\n", main_->name_length, main_->name, minutes, processes); warm_up(); if (trouble) stop_now(trouble, trouble_at);
    const Style *best = train(minutes); printf("  best: %s\n", best->name); learned = learned_data(best, &learned_bytes);
  }
  Bytes wasm = compile_player(s, script.n, learned, learned_bytes);
  char path[2000]; if (!to) { snprintf(path, sizeof path - 6, "%s", file); char *dot = strrchr(path, '.'); if (!dot || strcmp(dot, ".tbl")) dot = path + strlen(path); strcpy(dot, ".wasm"); to = path; }
  FILE *out = fopen(to, "wb"); if (!out || fwrite(wasm.at, 1, wasm.n, out) != wasm.n || fclose(out)) stop_now("cannot write", to);
  printf("%s: a player for %.*s, %u KB, with %d functions made from its rules\n", to, main_->name_length, main_->name, (unsigned)(wasm.n + 512) / 1024, codes + entries); return 0;
}
