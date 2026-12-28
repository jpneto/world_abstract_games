// Reads a script in Tabula and turns the rules of one game into trees of code. general.c runs these trees; the compiler
// (compiler/tabulac.c) turns them into WebAssembly. Before this file, get(bytes) and blank(bytes) have to give memory (blank: with zeros),
// and fail(text) has to note the first error in trouble.
#pragma once
#ifndef SHARED
#define SHARED static                            // for what a compiled player also reads from its own code
#endif
// ---------------------------------------------------------------- names
typedef u32 V;                                   // a value; see below
enum { NAMES = 1 << 14 };
static const char *name_text[NAMES]; static i32 name_count; static u16 name_table[NAMES * 2];
static i32 same_text(const char *a, const char *b) { while (*a && *a == *b) a++, b++; return *a == *b; }
static i32 text_order(const char *a, const char *b) { while (*a && *a == *b) a++, b++; return (i32)(u8)*a - (i32)(u8)*b; }
static i32 name_of(const char *s, i32 len) {     // the number of this name; the same text always gets the same number
  u32 h = 2166136261u; for (i32 i = 0; i < len; i++) h = (h ^ (u8)s[i]) * 16777619; h ^= h >> 15;
  for (;; h++) {
    i32 k = name_table[h &= NAMES * 2 - 1]; if (!k) break;
    const char *t = name_text[k]; i32 i = 0; while (i < len && t[i] == s[i]) i++; if (i == len && !t[i]) return k;
  }
  if (name_count >= NAMES - 1) return fail("too many names");
  char *t = get(len + 1); memcpy(t, s, len); t[len] = 0; name_text[++name_count] = t; return name_table[h] = name_count;
}
static i32 length(const char *s) { i32 n = 0; while (s[n]) n++; return n; }
static i32 name(const char *s) { return name_of(s, length(s)); }
static i32 joined_name(i32 a, const char *mid, i32 b) {
  const char *p[3] = { name_text[a], mid, name_text[b] }; char t[256]; i32 n = 0; for (i32 i = 0; i < 3; i++) for (const char *s = p[i]; *s && n < 255; s++) t[n++] = *s; return name_of(t, n);
}
static i32 fresh_name(i32 from) { static i32 count; char t[16]; i32 n = 0, c = ++count; t[n++] = '~'; while (c) { t[n++] = '0' + c % 10; c /= 10; } t[n] = 0; return joined_name(from, t, name("")); }
#define WORDS_(X) X(none) X(empty) X(me) X(past) X(turn) X(use) X(board) X(change) X(def) X(move) X(end) X(setup) X(first) X(players) X(macro) X(state) \
  X(module) X(game) X(old) X(prelude) X(sites) X(let) X(for) X(fold) X(close) X(as) X(under) X(after) X(put) X(pick) X(either) X(repeat) X(tuple) X(kind)
#define X(w) static i32 n_##w;
WORDS_(X)
#undef X
static i32 n_false, n_true, n_if, n_do, n_dots, n_as_word, n_turn_state, n_turn_to, n_null, n_Black, n_White, n_tuple;

// ---------------------------------------------------------------- reading the script
typedef struct Form { u8 type; i32 name, base, count; f64 number; struct Form **item; } Form;      // base: the name in the script, if a macro renamed it
enum { NUMBER, WORD, KEY, LIST };                // KEY: a word that begins with a colon
static Form *new_list(i32 count) { Form *f = blank(sizeof(Form)); f->type = LIST; f->count = count; f->item = blank(sizeof(Form *) * (count + 1)); return f; }
static Form *new_word(i32 name, i32 base) { Form *f = blank(sizeof(Form)); f->type = WORD; f->name = name; f->base = base; return f; }
static i32 shown(const Form *f) { return f->type == LIST ? (f->count ? shown(f->item[0]) : 0) : f->base ? f->base : f->name; }
static i32 is_word(const Form *f, i32 n) { return f->type == WORD && f->name == n; }
static Form *read_forms(const char *s) {               // everything up to the end of the text, as one list
  static Form *stack[4000]; static i32 from[200]; i32 top = 0, depth = 0; from[0] = 0;
  for (;;) {
    while (*s == ' ' || *s == '\n' || *s == '\t' || *s == '\r' || *s == ';') if (*s == ';') s = line_end(s); else s++;
    Form *f;
    if (*s == '(') { if (++depth == 200) { fail("too many parentheses"); break; } from[depth] = top; s++; continue; }
    if (!*s || *s == ')') {
      if (*s && !depth) { fail("a ) closes nothing"); break; }
      f = new_list(top - from[depth]); for (i32 i = 0; i < f->count; i++) f->item[i] = stack[from[depth] + i]; top = from[depth];
      if (!*s) return f; depth--; s++;
    } else {
      const char *t = s; while (*t && *t != ' ' && *t != '\n' && *t != '\t' && *t != '\r' && *t != '(' && *t != ')' && *t != ';') t++;
      const char *d = s + (*s == '-'); f = blank(sizeof(Form));
      if (*d >= '0' && *d <= '9') {
        f64 v = 0, p = 1; i32 point = 0, good = 1; for (; d < t; d++) if (*d == '.') point = 1; else if (*d >= '0' && *d <= '9') { v = v * 10 + *d - '0'; if (point) p *= 10; } else good = 0;
        f->type = good ? NUMBER : WORD; f->number = *s == '-' ? -v / p : v / p;
      } else f->type = *s == ':' ? KEY : WORD;
      if (f->type != NUMBER) f->name = name_of(s, t - s); s = t;
    }
    if (top == 4000) { fail("a list is too long"); break; } stack[top++] = f;
  }
  return new_list(0);
}

// ---------------------------------------------------------------- the values that a script can name
// A value is 0 for none, a whole number (lowest bits 01), a name (10: words such as Black and empty, keys such as :pass, true and
// false), or the address of an object, which only general.c knows.
#define NONE 0u
#define WHOLE_NUMBER(i) ((u32)(i) << 2 | 1)
#define NAME(n) ((u32)(n) << 2 | 2)
#define IS_INT(v) (((v) & 3) == 1)
#define IS_NAME(v) (((v) & 3) == 2)
#define IS_OBJ(v) ((v) && !((v) & 3))
#define INT(v) ((i32)(v) >> 2)
#define NO_VALUE 3u                             // in a table of results, which starts with zeros, this stands for none
static V v_true, v_false, v_empty, v_draw;
static V constant_number(f64 x);                 // the value of a number in the script

// ---------------------------------------------------------------- modules and games: from forms to definitions
typedef struct Bind { struct Bind *next; i32 name; Form *form; i32 rest; } Bind;       // rest: form is a list of several forms
typedef struct Module { struct Module *next; i32 name, game; Form **param; i32 params; Form **body; i32 forms; } Module;
typedef struct Macro { struct Macro *next; i32 name; Form *pattern, *result; } Macro;
typedef struct Code Code; typedef struct Def { struct Def *next; i32 name; Form **param; i32 params; Form *body; Code *code[3]; } Def;       // code: as a value, as an action, as an action of chance
typedef struct Var { struct Var *next; i32 name, binders, brief, id, first, size; Form **binder, *init; V *key; u32 *table; i32 table_size, in_row; i16 *by_site; } Var;       // a state variable
typedef struct Used { struct Used *next; i32 name, prefix; } Used;
static Module *modules; static Macro *macros; static Def *defs; static Var *vars, **last_var; static Used *used, *prefixes; static Form *the_board, *changes[200]; static i32 change_count, var_count, player_count; static V player[16]; static i32 starts_name;

static Module *module_named(i32 n, i32 game) { for (Module *m = modules; m; m = m->next) if (m->name == n && m->game == game) return m; return 0; }
static Def *def_named(i32 n) { for (Def *d = defs; d; d = d->next) if (d->name == n) return d; return 0; }
static Var *var_named(i32 n) { for (Var *v = vars; v; v = v->next) if (v->name == n) return v; return 0; }
static Macro *macro_named(i32 n) { for (Macro *m = macros; m; m = m->next) if (m->name == n) return m; return 0; }
static Bind *bound(Bind *b, i32 n) { for (; b; b = b->next) if (b->name == n) return b; return 0; }
static Bind *bind(Bind *b, i32 n, Form *f) { Bind *c = blank(sizeof(Bind)); c->next = b; c->name = n; c->form = f; return c; }
static Form *subst(Form *x, Bind *b) {
  if (x->type == WORD) { Bind *f = bound(b, x->name); return f ? f->form : x; } if (x->type != LIST) return x;
  Form *l = new_list(x->count); for (i32 i = 0; i < x->count; i++) l->item[i] = subst(x->item[i], b); return l;
}
static void instantiate(Form *f); static void load_forms(Form **f, i32 n);
static void define(i32 n, Form **param, i32 params, Form *body) { Def *d = blank(sizeof(Def)); d->name = n; d->param = param; d->params = params; d->body = body; d->next = defs; defs = d; }
static void load_game(Form *x) {                 // the name of a game, or a mutator form (module args... game)
  if (x->type == LIST) {
    if (x->count < 2) { fail("a mutator needs a game"); return; } load_game(x->item[x->count - 1]);
    i32 n = x->item[0]->name, prefix = n, taken = 1; for (i32 k = 2; taken; k++) { taken = 0; for (Used *u = prefixes; u; u = u->next) taken |= u->name == prefix; if (taken) { char t[3] = { '0' + k, 0 }; prefix = joined_name(n, t, name("")); } }
    Used *u = blank(sizeof(Used)); u->name = prefix; u->next = prefixes; prefixes = u;
    Form *l = new_list(4), *h = new_list(x->count - 1); for (i32 i = 0; i < h->count; i++) h->item[i] = x->item[i]; l->item[0] = new_word(n_use, 0); l->item[1] = h; l->item[2] = new_word(n_as_word, 0); l->item[3] = new_word(prefix, 0); instantiate(l); return;
  }
  static i32 deep; Module *g = module_named(shown(x), 1); if (!g || deep > 30) { fail("a game that is used cannot be found"); return; } deep++; load_forms(g->body, g->forms); deep--;
}
static void load_forms(Form **forms, i32 n) {
  for (i32 i = 0; i < n && !trouble; i++) {
    Form *f = forms[i]; i32 h = f->type == LIST && f->count ? f->item[0]->name : 0;
    if (h == n_use) instantiate(f);
    else if (h == n_board) the_board = f;
    else if (h == n_change) { if (change_count < 200) changes[change_count++] = f; else fail("too many changes"); }
    else if (h == n_def || h == n_move || h == n_end || h == n_setup) {
      Form *sig = f->item[h == n_def], *body = f->item[h == n_def ? 2 : 1]; if (sig->type == LIST) define(shown(sig), sig->item + 1, sig->count - 1, body); else define(shown(sig), 0, 0, body);
    }
    else if (h == n_first) starts_name = shown(f->item[1]);
    else if (h == n_players) { player_count = 0; for (i32 k = 1; k < f->count && k < 16; k++) player[player_count++] = NAME(f->item[k]->name); }
    else if (h == n_macro) { Macro *m = blank(sizeof(Macro)), **at = &macros; m->name = shown(f->item[1]); m->pattern = f->item[1]; m->result = f->item[2]; while (*at) at = &(*at)->next; *at = m; }      // in order: the first pattern that fits is used
    else if (h == n_state || h == n_turn_state) {
      Var *v = blank(sizeof(Var)); v->name = shown(f->item[1]); v->binder = f->item[1]->item + 1; v->binders = f->item[1]->count - 1; v->init = f->item[2]; v->brief = h == n_turn_state; v->id = var_count++; if (!last_var) last_var = &vars; *last_var = v; last_var = &v->next;
    }
    else if (h && module_named(h, 0)) load_game(f); else fail("the script has a clause that I do not know");
  }
}
static void params_of(Module *m, Form **arg, i32 args, Bind **given, Bind **def) {
  for (i32 i = 0; i < m->params; i++) { Form *p = m->param[i]; if (i < args) *given = bind(*given, p->type == LIST ? p->item[0]->name : p->name, arg[i]); else if (p->type == LIST) *def = bind(*def, p->item[0]->name, p->item[1]); else fail("a module needs more arguments"); }
}
static Bind *plus(Bind *a, Bind *b) { for (; a; a = a->next) b = bind(b, a->name, a->form); return b; }      // names in a win
static void exports(Module *m, Form **arg, i32 args, i32 prefix, i32 within, Bind **out) {       // every name that a module defines, also through the modules it uses
  Bind *given = 0, *def = 0; params_of(m, arg, args, &given, &def); Bind *all = plus(given, def);
  for (i32 i = 0; i < m->forms; i++) {
    Form *b = m->body[i]; i32 h = shown(b), n;
    if (h == n_def || h == n_macro || h == n_state || h == n_turn_state) { n = shown(b->item[1]); if (within) n = joined_name(within, "/", n); *out = bind(*out, n, new_word(joined_name(prefix, "/", n), 0)); }
    else if (h == n_use) {
      Form *u = subst(b->item[1], all); Module *k = module_named(shown(u), 0); if (!k) continue;
      i32 in = b->count > 3 ? shown(b->item[3]) : 0; exports(k, u->type == LIST ? u->item + 1 : 0, u->type == LIST ? u->count - 1 : 0, prefix, in ? within ? joined_name(within, "/", in) : in : within, out);
    }
  }
}
static void instantiate(Form *f) {
  Form *h = f->item[1]; i32 list = h->type == LIST, n = shown(h), args = list ? h->count - 1 : 0, prefix = f->count > 3 ? shown(f->item[3]) : 0; Form **arg = list ? h->item + 1 : 0; Module *m = module_named(n, 0);
  if (!m) { if (!args && !prefix) load_game(list ? h->item[0] : h); else fail("a module cannot be found"); return; }
  for (Used *u = used; u; u = u->next) if (u->name == n && u->prefix == prefix) return;
  Used *u = blank(sizeof(Used)); u->name = n; u->prefix = prefix; u->next = used; used = u;
  Bind *given = 0, *def = 0, *rename = 0; params_of(m, arg, args, &given, &def); if (prefix) exports(m, arg, args, prefix, 0, &rename);
  Bind *mine = given; for (Bind *d = def; d; d = d->next) mine = bind(mine, d->name, subst(d->form, rename));
  Bind *full = plus(mine, rename); Form **body = get(sizeof(Form *) * (m->forms + 1));
  for (i32 i = 0; i < m->forms; i++) {
    Form *b = m->body[i], *l;
    if (b->item[0]->name == n_use) {             // the module's name is not one of the renamed definitions
      Form *g = b->item[1], *t; if (g->type == LIST) { t = new_list(g->count); t->item[0] = subst(g->item[0], mine); for (i32 k = 1; k < g->count; k++) t->item[k] = subst(g->item[k], full); } else t = subst(g, mine);
      i32 as = b->count > 3 ? shown(b->item[3]) : 0; as = as && prefix ? joined_name(prefix, "/", as) : as ? as : prefix;
      l = new_list(as ? 4 : 2); l->item[0] = b->item[0]; l->item[1] = t; if (as) { l->item[2] = new_word(n_as_word, 0); l->item[3] = new_word(as, 0); }
    } else { l = new_list(b->count); l->item[0] = b->item[0]; for (i32 k = 1; k < b->count; k++) l->item[k] = subst(b->item[k], full); }
    body[i] = l;
  }
  load_forms(body, m->forms);
}
static Form *two(Form *a, Form *b) { Form *l = new_list(2); l->item[0] = a; l->item[1] = b; return l; }
static void finish(void) {                       // the board and the changes wait until everything is loaded
  for (i32 i = 0; i < change_count; i++) if (is_word(changes[i]->item[1], n_board)) { the_board = new_list(3); for (i32 k = 0; k < 3; k++) the_board->item[k] = changes[i]->item[k + 1]; }
  if (the_board) { instantiate(two(the_board->item[0], the_board->item[2])); instantiate(two(the_board->item[0], the_board->item[1])); }
  for (i32 i = 0; i < change_count && !trouble; i++) {
    Form *f = changes[i], *sig = f->item[1]; if (is_word(sig, n_board)) continue; i32 n = shown(sig), old = fresh_name(n); Form **param = sig->type == LIST ? sig->item + 1 : 0; i32 params = sig->type == LIST ? sig->count - 1 : 0;
    Form *body = subst(f->item[2], bind(0, n_old, new_word(old, 0))); Def *d = def_named(n); Var *v = var_named(n);
    if (d) { define(old, d->param, d->params, d->body); d->param = param; d->params = params; d->body = body; }
    else if (v) {                                // for a state, the change is to the starting value
      i32 now_ = fresh_name(n); Form **had = get(sizeof(Form *) * (v->binders + 1)), *call = new_list(v->binders + 1); call->item[0] = new_word(now_, 0); for (i32 k = 0; k < v->binders; k++) had[k] = call->item[k + 1] = v->binder[k]->item[0];
      define(old, had, v->binders, v->init); define(now_, param, params, body); v->init = call;
    } else fail("a change of something that is not there");
  }
}
// macros: names that a macro brings in are renamed, so they cannot clash with those of the script
static i32 match(Form *p, Form *x, Bind **b) {
  if (p->type == WORD) { *b = bind(*b, p->name, x); return 1; } if (p->type != LIST || x->type != LIST) return 0; i32 n = p->count, many = n > 1 && is_word(p->item[n - 1], n_dots);
  if (many) { n -= 2; if (x->count < n) return 0; Form *rest = new_list(x->count - n); for (i32 i = n; i < x->count; i++) rest->item[i - n] = x->item[i]; *b = bind(*b, p->item[n]->name, rest); (*b)->rest = 1; } else if (n != x->count) return 0;
  for (i32 i = 0; i < n; i++) if (!match(p->item[i], x->item[i], b)) return 0; return 1;
}
static Form *fill_in(Form *t, Bind *b, Bind **fresh) {
  if (t->type == WORD) { Bind *f = bound(b, t->name); if (f) return f->form; f = bound(*fresh, t->name); if (!f) f = *fresh = bind(*fresh, t->name, new_word(fresh_name(t->name), t->name)); return f->form; }
  if (t->type != LIST) return t; i32 n = 0;
  for (i32 i = 0; i < t->count; i++) { Form *x = t->item[i]; if (is_word(x, n_dots)) continue; Bind *f = x->type == WORD ? bound(b, x->name) : 0; n += f && f->rest ? f->form->count : 1; }
  Form *l = new_list(n); n = 0;
  for (i32 i = 0; i < t->count; i++) { Form *x = t->item[i]; if (is_word(x, n_dots)) continue; Bind *f = x->type == WORD ? bound(b, x->name) : 0; if (f && f->rest) for (i32 k = 0; k < f->form->count; k++) l->item[n++] = f->form->item[k]; else l->item[n++] = fill_in(x, b, fresh); }
  return l;
}
static Form *expand(i32 n, Form *x) {
  Form args = *x; args.count--; args.item++;
  for (Macro *m = macros; m; m = m->next) if (m->name == n) { Form p = *m->pattern; p.count--; p.item++; Bind *b = 0, *fresh = 0; if (match(&p, &args, &b)) return fill_in(m->result, b, &fresh); }
  fail("a macro does not fit"); return new_word(n_none, 0);
}

// ---------------------------------------------------------------- definitions -> code
// The code of a value or an action is a tree. Variables are found by how far away they were bound.
enum { CONST, LOCAL, ME, PAST, TURN, ALL_OF, READ, NO_AFTER, NO_FOR, FILTER, IF, LET, FOR, FOLD, CLOSE, AS, UNDER, AFTER, CALL, ONCE,
  PLUS, MINUS, TIMES, MIN, MAX, MOD, QUOT, EQUAL, DIFFERENT, NOT, LESS, MORE, AT_MOST, AT_LEAST, MAKE_SET, MAKE_TUPLE, UNION, MEET, WITHOUT, SIZE, IS_NULL, IS_IN, NTH, THE, RANGE, MAKE_PIECE, KIND, OWNER, SAME_THEN, NO_COMMON,
  NO_MOVE, PUT, DO, EITHER, PICK, TURN_TO, REPEAT };
typedef struct Node { u8 op, dynamic, loops; i32 n; struct Node **a; V value; i32 away; Var *var; Code *code; i32 index; void *fn; } Node;      // index and fn: only in compiled players, see below; a: the parts; for binders first their sets, then the body
struct Code { i32 name; u32 evals, calls; Node *body; i32 params, dynamic, loops, id, busy; V *by_site; i32 index; u32 asked, found; };        // dynamic: does it depend on the position? by_site: known results for one site
typedef struct Scope { struct Scope *up; i32 name; } Scope;
static i32 code_count, chance;                   // chance: while compiling and running a setup, chance makes the choices
static const struct { const char *name; u8 op; } FUNCTIONS[] = { { "+", PLUS }, { "-", MINUS }, { "*", TIMES }, { "min", MIN }, { "max", MAX }, { "mod", MOD }, { "quot", QUOT }, { "=", EQUAL }, { "!=", DIFFERENT }, { "not", NOT }, { "<", LESS }, { ">", MORE }, { "<=", AT_MOST }, { ">=", AT_LEAST },
  { "set", MAKE_SET }, { "tuple", MAKE_TUPLE }, { "union", UNION }, { "meet", MEET }, { "minus", WITHOUT }, { "size", SIZE }, { "null?", IS_NULL }, { "in?", IS_IN }, { "nth", NTH }, { "the", THE }, { "range", RANGE }, { "piece", MAKE_PIECE }, { "kind", KIND }, { "owner", OWNER } };
static u8 function_op[NAMES];
static const char *trouble_at; static i32 unknown(i32 n) { if (!trouble) trouble_at = name_text[n]; return fail("a name cannot be found"); }
static Node *expr(Form *x, Scope *sc); static Node *action(Form *x, Scope *sc);
static Node *node(i32 op, i32 n) { Node *a = blank(sizeof(Node)); a->op = op; a->n = n; a->a = blank(sizeof(Node *) * (n + 1)); return a; }
static Node *settle(Node *a) { for (i32 i = 0; i < a->n; i++) { a->dynamic |= a->a[i]->dynamic; a->loops |= a->a[i]->loops; } return a; }
static Node *constant(V v) { Node *a = node(CONST, 0); a->value = v; return a; }
static Code *compile(Def *d, i32 kind) {         // kind 0: a value, 1: an action, 2: an action of chance
  if (d->code[kind]) { if (d->code[kind]->busy) fail("a definition uses itself"); return d->code[kind]; }
  Code *c = d->code[kind] = blank(sizeof(Code)); c->busy = 1; c->params = d->params; c->id = code_count++; c->name = d->name; Scope *sc = 0;
  for (i32 i = 0; i < d->params; i++) { Scope *s = get(sizeof(Scope)); s->up = sc; s->name = d->param[i]->name; sc = s; }
  i32 was = chance; chance = kind == 2; c->body = kind ? action(d->body, sc) : expr(d->body, sc); chance = was; c->dynamic = c->body->dynamic || kind; c->loops = c->body->loops; c->busy = 0; return c;
}
static Node *call(Def *d, Form **arg, i32 args, i32 kind, Scope *sc) {
  if (d->params != args) { fail("a definition gets the wrong number of arguments"); return constant(NONE); }
  Node *a = node(CALL, args); for (i32 i = 0; i < args; i++) a->a[i] = expr(arg[i], sc); settle(a); a->code = compile(d, kind); a->dynamic |= a->code->dynamic; a->loops |= a->code->loops; return a;
}
static i32 away(Scope *sc, i32 n) { for (i32 d = 0; sc; sc = sc->up, d++) if (sc->name == n) return d; return -1; }
static Scope *binders(Node *a, i32 at, Form **b, i32 n, Scope *sc) {     // compiles the sets, each of which may use the variables before it
  for (i32 i = 0; i < n; i++) { if (b[i]->type != LIST || b[i]->count != 2) { fail("a variable needs a value"); return sc; } a->a[at + i] = expr(b[i]->item[1], sc); Scope *s = get(sizeof(Scope)); s->up = sc; s->name = b[i]->item[0]->name; sc = s; } return sc;
}
static i32 bound_for(const Node *a, i32 i) {     // how many variables does a bind around its part i?
  switch (a->op) { case LET: case FOR: case NO_FOR: case FILTER: case CLOSE: case PICK: return i; case FOLD: return i == a->n - 1 ? i : i ? i - 1 : 0; case PUT: return i < a->away ? i : a->away; } return 0;
}
static i32 free_of(const Node *a, i32 depth) {   // does it use no variable that is bound outside of the innermost depth ones?
  if (a->op == LOCAL) return a->away < depth; if (a->op >= NO_MOVE) return 0;
  for (i32 i = 0; i < a->n; i++) if (!free_of(a->a[i], depth + bound_for(a, i))) return 0; return 1;
}
static i32 uses(const Node *a, i32 away) { if (a->op == LOCAL) return a->away == away; for (i32 i = 0; i < a->n; i++) if (uses(a->a[i], away + bound_for(a, i))) return 1; return 0; }
// A short definition is copied into the place where it is called, if its arguments are only names. params is then the number of
// its parameters; variables are counted from the inside out, so an argument has to look past the ones that are bound in between.
static i32 parts(const Node *a) { i32 n = 1; for (i32 i = 0; i < a->n; i++) n += parts(a->a[i]); return n; }
static i32 changes_me(const Node *a) { if (a->op == AS || a->op == AFTER || a->op == NO_AFTER) return 1; for (i32 i = 0; i < a->n; i++) if (changes_me(a->a[i])) return 1; return 0; }
static Node *copied(Node *b, const Node *call_, i32 depth) {
  if (b->op == LOCAL && b->away >= depth) { Node *g = blank(sizeof(Node)); *g = *call_->a[call_->n - 1 - (b->away - depth)]; if (g->op == LOCAL) g->away += depth; return g; }
  if (!b->n || b->op == ONCE) return b; Node *c = blank(sizeof(Node)); *c = *b; c->a = blank(sizeof(Node *) * (b->n + 1)); for (i32 i = 0; i < b->n; i++) c->a[i] = copied(b->a[i], call_, depth + bound_for(b, i)); return c;
}
static Node *in_place(Node *a) {
  Code *c = a->code; if (c->busy || !c->dynamic || c->loops || parts(c->body) > 40) return a;
  for (i32 i = 0; i < a->n; i++) { i32 op = a->a[i]->op; if (op != LOCAL && op != CONST && op != ME || op == ME && changes_me(c->body)) return a; } return copied(c->body, a, 0);
}
static i32 head_of(Form *x, Scope *sc) { if (x->type != LIST || !x->count || x->item[0]->type != WORD) return 0; Form *h = x->item[0]; return away(sc, h->name) >= 0 ? h->name : shown(h); }
static Node *shortened(Node *a) {               // two common combinations get a code of their own
  if (a->op == EQUAL) {                          // (= at (under p at)), and the same with turn: a: p, var: the state, or null for turn
    Node *x = a->a[0], *y = a->a[1]; if (x->op == UNDER) { Node *t = x; x = y; y = t; }
    if (y->op == UNDER && y->a[1]->op == x->op && (x->op == TURN || x->op == ALL_OF && x->var == y->a[1]->var)) { Node *b = node(SAME_THEN, 1); b->a[0] = y->a[0]; b->var = x->op == TURN ? 0 : x->var; b->dynamic = 1; b->loops = a->loops; return b; }
  }
  if (a->op == IS_NULL && a->a[0]->op == MEET) { Node *b = a->a[0]; b->op = NO_COMMON; return b; }
  return a;
}
static Node *expr0(Form *x, Scope *sc) {
  if (x->type == NUMBER) return constant(constant_number(x->number)); if (x->type == KEY) return constant(NAME(x->name));
  if (x->type == WORD) {
    i32 d = away(sc, x->name); if (d >= 0) { Node *a = node(LOCAL, 0); a->away = d; return a; } i32 n = shown(x);
    if (n == n_none) return constant(NONE); if (n == n_true || n == n_false || n == n_empty || n == n_Black || n == n_White) return constant(NAME(n)); for (i32 i = 0; i < player_count; i++) if (player[i] == NAME(n)) return constant(NAME(n));
    Def *def = def_named(n); if (def) return call(def, 0, 0, 0, sc);
    Node *a = node(n == n_me ? ME : n == n_past ? PAST : n == n_turn ? TURN : ALL_OF, 0); a->dynamic = 1; if (a->op == ALL_OF) { a->var = var_named(n); a->loops = 1; if (!a->var) unknown(n); } return a;
  }
  i32 h = head_of(x, sc), n = x->count - 1; Form **arg = x->item + 1; if (!h) { fail("a form does not start with a name"); return constant(NONE); }
  if (macro_named(h)) return expr(expand(h, x), sc); Def *def = def_named(h); if (def) return in_place(call(def, arg, n, 0, sc)); Var *var = var_named(h);
  if (var) { Node *a = node(READ, n); if (n != var->binders) fail("a state gets the wrong number of arguments"); for (i32 i = 0; i < n; i++) a->a[i] = expr(arg[i], sc); settle(a); a->var = var; a->dynamic = 1; return a; }
  if (h == n_null && n == 1 && arg[0]->type == LIST && arg[0]->count > 1) {
    i32 in = head_of(arg[0], sc); if (in == n_after && !def_named(in) && !macro_named(in)) { Node *a = node(NO_AFTER, 1); i32 was = chance; chance = 0; a->a[0] = action(arg[0]->item[1], sc); chance = was; a->dynamic = a->loops = 1; return a; }
    if (in == n_for && !def_named(in) && !macro_named(in)) { Form *l = arg[0]; Node *a = node(NO_FOR, l->count - 1); Scope *s = binders(a, 0, l->item + 1, l->count - 2, sc); if (trouble) return constant(NONE); a->a[a->n - 1] = expr(l->item[l->count - 1], s); settle(a); a->loops = 1; return a; }
  }
  if (function_op[h]) { Node *a = node(function_op[h], n); for (i32 i = 0; i < n; i++) a->a[i] = expr(arg[i], sc); if (!n && a->op != MAKE_SET && a->op != MAKE_TUPLE && a->op != UNION) fail("a function gets no arguments"); return shortened(settle(a)); }
  if (h == n_if && n == 3) { Node *a = node(IF, 3); for (i32 i = 0; i < 3; i++) a->a[i] = expr(arg[i], sc); return settle(a); }
  if ((h == n_let || h == n_for) && n) { Node *a = node(h == n_let ? LET : FOR, n); Scope *s = binders(a, 0, arg, n - 1, sc); if (trouble) return constant(NONE); a->a[n - 1] = expr(arg[n - 1], s); settle(a); a->loops |= h == n_for; if (h == n_for && n == 2) { Node *b = a->a[1]; if (b->op == IF && b->a[1]->op == LOCAL && !b->a[1]->away && b->a[2]->op == CONST && !b->a[2]->value) { a->op = FILTER; a->a[1] = b->a[0]; } } return a; }
  if (h == n_fold && n > 2) { Node *a = node(FOLD, n); a->a[0] = expr(arg[0]->item[1], sc); Scope *s = binders(a, 1, arg + 1, n - 2, sc); if (trouble) return constant(NONE); Scope *t = get(sizeof(Scope)); t->up = s; t->name = arg[0]->item[0]->name; a->a[n - 1] = expr(arg[n - 1], t); settle(a); a->loops = 1; return a; }
  if (h == n_close && n == 2) { Node *a = node(CLOSE, 2); Scope *s = binders(a, 0, arg, 1, sc); if (trouble) return constant(NONE); a->a[1] = expr(arg[1], s); settle(a); a->loops = 1; return a; }
  if ((h == n_as || h == n_under) && n == 2) { Node *a = node(h == n_as ? AS : UNDER, 2); a->a[0] = expr(arg[0], sc); a->a[1] = expr(arg[1], sc); settle(a); a->dynamic |= h == n_under; return a; }
  if (h == n_after && n == 1) { Node *a = node(AFTER, 1); i32 was = chance; chance = 0; a->a[0] = action(arg[0], sc); chance = was; a->dynamic = a->loops = 1; return a; }
  unknown(h); return constant(NONE);
}
static Node *expr(Form *x, Scope *sc) {
  if (trouble) return constant(NONE); Node *a = expr0(x, sc); if (a->dynamic || a->op == CONST || a->op == LOCAL || a->op == ONCE || a->op == CALL && !a->n || !free_of(a, 0)) return a;
  Node *o = node(ONCE, 1); o->a[0] = a; o->value = NO_VALUE; return o;      // it is always the same: work it out the first time only
}
static Node *action(Form *x, Scope *sc) {
  if (trouble) return node(NO_MOVE, 0);
  if (x->type == WORD) { i32 n = away(sc, x->name) >= 0 ? x->name : shown(x); if (n == n_none) return node(NO_MOVE, 0); Def *d = def_named(n); if (d) return call(d, 0, 0, chance ? 2 : 1, sc); }
  i32 h = head_of(x, sc), n = x->count - 1; Form **arg = x->item + 1; Node *a; if (!h) { fail("something is not an action"); return node(NO_MOVE, 0); }
  if (macro_named(h)) return action(expand(h, x), sc); Def *def = def_named(h); if (def) return call(def, arg, n, chance ? 2 : 1, sc);
  if (h == n_if && n == 3) { a = node(IF, 3); a->a[0] = expr(arg[0], sc); a->a[1] = action(arg[1], sc); a->a[2] = action(arg[2], sc); }
  else if ((h == n_let || h == n_pick) && n) { a = node(h == n_let ? LET : PICK, n); Scope *s = binders(a, 0, arg, n - 1, sc); if (trouble) return node(NO_MOVE, 0); a->a[n - 1] = action(arg[n - 1], s); }
  else if (h == n_put && n > 1 && arg[0]->type == LIST) {        // parts: the binders' sets, the arguments of the state, the value
    Var *v = var_named(head_of(arg[0], sc)); if (!v) { fail("put needs a state"); return node(NO_MOVE, 0); } i32 bs = n - 2, ks = arg[0]->count - 1; a = node(PUT, bs + ks + 1); a->var = v; a->away = bs;
    Scope *s = binders(a, 0, arg + 2, bs, sc); if (trouble) return node(NO_MOVE, 0); for (i32 i = 0; i < ks; i++) a->a[bs + i] = expr(arg[0]->item[i + 1], s); a->a[bs + ks] = expr(arg[1], s);
  }
  else if (h == n_do || h == n_either) { a = node(h == n_do ? DO : EITHER, n); for (i32 i = 0; i < n; i++) a->a[i] = action(arg[i], sc); }
  else if (h == n_repeat && n == 1) { a = node(REPEAT, 1); a->a[0] = action(arg[0], sc); }
  else if (h == n_turn_to && n == 1) { a = node(TURN_TO, 1); a->a[0] = expr(arg[0], sc); }
  else { fail("something is not an action"); return node(NO_MOVE, 0); }
  settle(a); a->dynamic = 1; a->value = chance; return a;
}


// ---------------------------------------------------------------- a whole script
static void setup_names(void) {
  #define X(w) n_##w = name(#w);
  WORDS_(X)
  #undef X
  n_false = name("false"); n_true = name("true"); n_if = name("if"); n_do = name("do"); n_dots = name("..."); n_as_word = name(":as"); n_turn_state = name("turn-state"); n_turn_to = name("turn-to"); n_null = name("null?"); n_Black = name("Black"); n_White = name("White");
  v_true = NAME(n_true); v_false = NAME(n_false); v_empty = NAME(n_empty); v_draw = NAME(name(":draw")); for (u32 i = 0; i < sizeof FUNCTIONS / sizeof *FUNCTIONS; i++) function_op[name(FUNCTIONS[i].name)] = FUNCTIONS[i].op;
}
static V first_player;
static i32 read_game(const char *game, i32 len, const char *source) {      // everything up to the definitions; the rest follows when they are compiled
  setup_names();
  Form *all = read_forms(source); i32 wanted = name_of(game, len);
  for (i32 i = 0; i < all->count && !trouble; i++) {
    Form *f = all->item[i]; if (f->type != LIST || f->count < 2) { fail("the script has something that is no game or module"); break; } Module *m = blank(sizeof(Module)); m->game = f->item[0]->name == n_game; m->name = shown(f->item[1]); m->body = f->item + 2; m->forms = f->count - 2; if (!m->game && f->item[1]->type == LIST) { m->param = f->item[1]->item + 1; m->params = f->item[1]->count - 1; } m->next = modules; modules = m;
  }
  Form use = { WORD }; use.name = n_prelude; instantiate(two(new_word(n_use, 0), &use)); use.name = wanted; load_game(&use); if (trouble) return 0;
  if (!player_count) { player_count = 2; player[0] = NAME(n_Black); player[1] = NAME(n_White); } Form **p = get(sizeof(Form *) * player_count), *l = new_list(player_count + 1); l->item[0] = new_word(n_tuple, 0); for (i32 i = 0; i < player_count; i++) p[i] = l->item[i + 1] = new_word(player[i] >> 2, 0); define(n_players, 0, 0, l);
  first_player = starts_name ? NAME(starts_name) : player[0]; finish(); return !trouble;
}

// ---------------------------------------------------------------- compiled players
// A compiled player contains the script and its general.c, and also a WebAssembly function for every place where a value is worked
// out. The compiler and the player both go through the code in the order below, so a place has the same number in both.
SHARED Code *code_list[4000]; static i32 codes; static Node *entry_list[8000]; static i32 entries; static Node *kept_list[8000]; static i32 kept; static Node *odd_list[2000]; static i32 odds;
static u32 fingerprint = 1;                      // to be sure that both see the same
#define ENLIST(list, n, x) (n < sizeof list / sizeof *list ? (list[n++] = x, n) : fail("the script is too long to compile"))
static void list_code(Code *c, i32 kind); static void list_action(Node *a);
static void list_value(Node *a) {
  fingerprint = (fingerprint ^ a->op + 64 * a->n) * 16777619;
  if (a->op == ONCE || a->op == CONST && IS_OBJ(a->value)) { if (!a->index) a->index = ENLIST(kept_list, kept, a); return; }      // values that never change
  if (a->op == AFTER || a->op == NO_AFTER) { if (!a->index) { a->index = ENLIST(odd_list, odds, a); list_action(a->a[0]); } return; }      // left to general.c
  for (i32 i = 0; i < a->n && !trouble; i++) list_value(a->a[i]); if (a->op == CALL) list_code(a->code, 0);
}
static void list_entry(Node *a) { if (!a->index || a->op == ONCE || a->op == AFTER || a->op == NO_AFTER) { list_value(a); if (a->n && a->op != ONCE && a->op != AFTER && a->op != NO_AFTER) a->index = ENLIST(entry_list, entries, a); } }      // short ones stay as they are
static i32 pick_nodes;                            // how many picks the script has
static void list_action(Node *a) {
  i32 values = 0; if (a->op == PICK && !a->index) a->index = ++pick_nodes; fingerprint = (fingerprint ^ a->op + 64 * a->n) * 16777619;
  switch (a->op) { case IF: case TURN_TO: values = 1; break; case LET: case PICK: values = a->n - 1; break; case PUT: case CALL: values = a->n; }
  for (i32 i = 0; i < a->n && !trouble; i++) if (i < values) list_entry(a->a[i]); else list_action(a->a[i]); if (a->op == CALL) list_code(a->code, 1);
}
static void list_code(Code *c, i32 kind) { if (c->index || trouble) return; if (kind) { c->index = -1; list_action(c->body); } else { c->index = ENLIST(code_list, codes, c); list_value(c->body); } }
static void list_all(Node *end, Node *move) { list_entry(end); list_action(move); }
