// What a compiled player has learned from playing against itself (compiler/src/train.h does the learning).
// Part of general.c, for compiled players and for the compiler.
//
// Two things are learned, both as sums of weights that are looked up in tables:
// - how good a pick is: from its place, from what surrounds it, from the pick before it, and from the opponent's last move;
// - who is ahead in a position: from what each site holds, and from every site with its neighbors, given who is to move.
// The tables have no list of their patterns: a number is calculated from the pattern (a hash), and says where its weight is.
#define LEARNED_(name, value) static f32 name = value;      // each player has its own settings
enum { PICK_WEIGHTS = 1 << 16, SITE_WEIGHTS = 1 << 17, NEAR = 8, OFF_BOARD = 0x5bd1e995 };
static State *begin; static f32 *pick_weight[16], *site_weight;       // for each player; and for player 0 against player 1. Null: nothing is learned
static i16 (*near_sites)[NEAR];                  // the neighbors of each site, always in the same order of directions; site_count: none
static i32 near_count;
static i16 (*place)[3];                          // the coordinates of each site
static i16 *slot_site; static u32 *slot_level; static u8 *slot_kind;      // for each part of a position: the site it belongs to, or -1; and its place in a stack there
enum { ALONE, STACKED, COUNTER, IGNORED };
LEARNED_(POLICY, 0)        // how much random games follow what was learned about picks; 0: not at all
LEARNED_(HABIT, 0)         // and what went well in the games of this search
LEARNED_(PUCT, 0)          // how strongly the search looks first at the moves that were learned to be good
LEARNED_(GUESS, 0)         // a new move starts with the learned value of its position, which counts as so many games
LEARNED_(CUT, 1000)        // random games stop after so many moves, and the learned value decides
LEARNED_(STEEP, 1)         // how sure to be of the learned value: a good player makes more, or less, of an advantage than the quick games did
LEARNED_(PIECES, 0)        // and what a piece more is worth beside it
LEARNED_(DEEP, 0)          // 1: no tree of games at all, but alpha-beta (general_deep.h)
LEARNED_(MIX, 0)           // the share of the learned value in the result of a random game that starts there

static u32 code_of(V v) {                        // the same in the compiler and in the player: names have the same numbers in both
  if (!IS_OBJ(v)) return mix(v + 1); Obj *o = OBJ(v); if (o->type == PIECE) return mix(o->item[0] * 31 + o->item[1]); if (o->type == FRACTION) return 77;
  if (o->type == TUPLE) { i32 n = o->count; return n ? mix(code_of(o->item[n - 1]) * 3 + code_of(o->item[0]) + (n < 4 ? n : 4)) : 5; } return o->type == SET || o->type == BITS ? mix(count(v) + 1000) : 9;
}
static u32 full_code(V v) { if (TYPE(v) != TUPLE) return code_of(v); u32 h = 1; for (i32 i = 0; i < OBJ(v)->count && i < 12; i++) h = mix(h ^ code_of(OBJ(v)->item[i])) + 1; return h; }
#include "general_groups.h"
static u32 *look, *look_full; static u32 look_counters[64][2]; static i32 counters;      // what the sites hold in the position last looked at
static void look_at(const State *S) {
  static i16 height[2001]; static u32 top[2001]; for (i32 i = 0; i < site_count; i++) look[i] = look_full[i] = 0; i32 stacks = 0; counters = 0; groups_known = paths_known = 0; if (has_groups) for (i32 i = 0; i < site_count; i++) color_at[i] = -1;
  for (i32 i = 0; i < slots; i++) {
    V v = S->v[i]; i32 s = slot_site[i];
    switch (slot_kind[i]) {
      case ALONE: look[s] += code_of(v) * (slot_level[i] | 1); look_full[s] += full_code(v) * (slot_level[i] | 1); if (has_groups) color(s, v); break;
      case STACKED: if (!stacks) { stacks = 1; for (i32 k = 0; k < site_count; k++) height[k] = top[k] = 0; } if (v && v != v_empty && v != v_false) { u32 c = code_of(v); height[s]++; top[s] = c; if (has_groups) color(s, v); look_full[s] += mix(c ^ slot_level[i]); } break;
      case COUNTER: if (counters < 64) { look_counters[counters][0] = i; look_counters[counters++][1] = IS_INT(v) ? INT(v) < 40 ? INT(v) : 40 : code_of(v); }
    }
  }
  if (stacks) for (i32 k = 0; k < site_count; k++) look[k] += mix(top[k] + (height[k] < 4 ? height[k] : 4)); look[site_count] = OFF_BOARD;
}
static const u32 NEAR_SALT[NEAR] = { 0x9e3779b1, 0x85ebca77, 0xc2b2ae3d, 0x27d4eb2f, 0x165667b1, 0xd3a2646d, 0xfd7046c5, 0xb55a4f09 };
static inline u32 around(i32 s) { u32 h = look[s] * 0x2c1b3c6d; const i16 *n = near_sites[s]; for (i32 i = 0; i < near_count; i++) h += look[n[i]] * NEAR_SALT[i]; return h; }
static inline u32 way(i32 from, i32 to) { return (u32)(place[to][0] - place[from][0] + 64) + (u32)(place[to][1] - place[from][1] + 64) * 128 + (u32)(place[to][2] - place[from][2] + 64) * 16384; }

// picks: which weights belong to a pick?
enum { PICK_PARTS = 6 + TOUCH_PARTS };
static i32 last_site = -1;                       // the last site of the move before
static u32 pick_tag[512];                        // for the picks made so far: which pick of the script it is
static inline i32 parts_of_pick(u32 tag, V v, i32 previous, u32 *part) {      // previous: the site picked just before, or -1
  #define PART(x) (mix(x) >> 3 & PICK_WEIGHTS - 1)
  i32 s = site_of(v), n = 0; tag *= 0x01000193; if (s < 0) { u32 c = mix(code_of(v) ^ tag); part[n++] = PART(c); if (previous >= 0) part[n++] = PART(c + 1 + look[previous] * 7); return n; }
  u32 h = around(s) ^ tag; part[n++] = PART(tag + s + 1); part[n++] = PART(h);
  if (previous >= 0) { part[n++] = PART((way(previous, s) * 37 + look[previous]) ^ look[s] * 5 ^ tag); part[n++] = PART((h ^ look[previous] * 0x1b873593) + 11); }
  if (last_site >= 0) { u32 w = way(last_site, s); part[n++] = PART((w + 1) * 101 ^ look[s] ^ tag); i32 dx = place[s][0] - place[last_site][0], dy = place[s][1] - place[last_site][1]; if (dx * dx + dy * dy < 6) part[n++] = PART((h + w * 0x27d4eb2f) ^ 0x5555); }
  if (has_groups) { u32 more[TOUCH_PARTS]; i32 m = parts_of_touch(s, tag, more); for (i32 i = 0; i < m; i++) part[n++] = PART(more[i]); }
  return n;
}
static f32 pick_score(i32 who, u32 tag, V v, i32 previous) { u32 part[PICK_PARTS]; i32 n = parts_of_pick(tag, v, previous, part); f32 x = 0; const f32 *w = pick_weight[who]; for (i32 i = 0; i < n; i++) x += w[part[i]]; return x; }
static inline f32 power_of_e(f32 x) {            // good to about 1 in 1000
  if (x < -40) x = -40; if (x > 40) x = 40; x *= 1.442695f; i32 e = (i32)(x + 100) - 100; x -= e; union { u32 i; f32 f; } u = { (u32)(e + 127) << 23 }; return u.f * (1 + x * (.6951f + x * (.2262f + x * .0787f)));
}
static i32 previous_site(void) { return pick_count ? site_of(picks[pick_count - 1]) : -1; }

#ifndef __wasm__                                 // while learning: what there was to choose from
typedef struct { f32 chance; u16 parts, part[PICK_PARTS]; } Option; enum { OPTIONS = 1 << 20, DECISIONS = 1 << 14 }; static Option *options; static i32 option_count;
typedef struct { i32 who, n, first, chosen, turn; } Decision; static Decision *decisions; static i32 decision_count, recording, turn_number;
static Decision *decision(i32 who, i32 n) {
  if (!options) { options = malloc(sizeof(Option) * OPTIONS); decisions = malloc(sizeof(Decision) * DECISIONS); if (!options || !decisions) { fputs("tabulac: there is not enough memory\n", stderr); exit(1); } }
  if (decision_count == DECISIONS || option_count + n > OPTIONS) return 0; Decision *d = &decisions[decision_count++]; *d = (Decision){ who, n, option_count, -1, turn_number }; option_count += n; return d;
}
#endif

// positions: who is ahead?
static f32 ahead(i32 to_move) {                  // of the position last looked at: above 0 if player 0 is ahead
  #define SITE_PART(x) (mix(x) >> 2 & SITE_WEIGHTS - 1)
  f32 x = site_weight[SITE_PART(to_move + 1)]; for (i32 i = 0; i < site_count; i++) x += site_weight[SITE_PART(look_full[i] * 0x1b873593 + i)] + site_weight[SITE_PART(around(i) + to_move * 0x3c6ef372)] + site_weight[SITE_PART(look[i] * 0x7fb5d329 + 7)];
  for (i32 i = 0; i < counters; i++) x += site_weight[SITE_PART(look_counters[i][0] * 1009 + look_counters[i][1] + 0x10000000)];
  if (has_groups) { u32 part[GROUP_PARTS]; i32 n = parts_of_groups(to_move, part); for (i32 i = 0; i < n; i++) x += site_weight[SITE_PART(part[i])]; }
  return x;
}
static f32 squash(f32 x) { return 1 / (1 + power_of_e(-x)); }
static void weigh(State *S); static f32 pieces[16];
static f32 expected(State *S, i32 to_move) { look_at(S); f32 x = STEEP * ahead(to_move); if (PIECES > 0) { weigh(S); x += PIECES * (pieces[0] - pieces[1]); } return squash(x); }      // the chance that player 0 wins

static void prepare_learned(void) {              // what belongs to which site
  look = get(4 * site_count + 4); look_full = get(4 * site_count + 4); place = blank(6 * site_count + 6); slot_site = get(2 * slots + 2); slot_level = get(4 * slots + 4); slot_kind = get(slots + 1);
  for (i32 i = 0; i < site_count; i++) { V v = site_value[i]; for (i32 k = 0; k < 3; k++) place[i][k] = TYPE(v) == TUPLE && k < OBJ(v)->count && IS_INT(OBJ(v)->item[k]) ? INT(OBJ(v)->item[k]) : !k && TYPE(v) != TUPLE ? i : 0; }
  for (Var *v = vars; v; v = v->next) {
    i32 on = v->binders && v->size && site_of(v->key[0]) >= 0; for (i32 i = 0; i < v->size; i++) {
      i32 k = v->first + i, s = v->binders ? site_of(v->key[i * v->binders]) : -1; u32 level = v->binders > 1 ? code_of(v->key[i * v->binders + 1]) : 0; slot_site[k] = s; slot_level[k] = v->binders > 1 ? level : mix(v->id * 2);
      slot_kind[k] = on && s >= 0 ? v->binders == 1 ? ALONE : v->size <= site_count * 16 ? STACKED : IGNORED : v->size <= 64 ? COUNTER : IGNORED;
    }
  }
}
static i32 want_groups = 1;                      // set to 0 if the training found that groups do not help
static void find_neighbors(void) {               // from the board module: orth and diag are its directions, and (step d s) goes there
  near_sites = blank(2 * NEAR * (site_count + 1)); near_count = 0; Def *way_[2] = { def_named(name("orth")), def_named(name("diag")) }, *step_ = def_named(name("step")); if (!step_ || step_->params != 2) return; Code *go = compile(step_, 0);
  for (i32 k = 0; k < 2 && !trouble; k++) if (way_[k] && !way_[k]->params) {
    Obj *l = ordered(eval(compile(way_[k], 0)->body, begin, 0, 0));
    for (i32 j = 0; j < l->count && near_count < NEAR && !trouble; j++, near_count++) for (i32 s = 0; s < site_count; s++) { Env a[2] = { { l->item[j], 0 }, { site_value[s], &a[0] } }; i32 t = site_of(eval(go->body, begin, 0, &a[1])); near_sites[s][near_count] = t < 0 ? site_count : t; }
  }
  if (trouble) { trouble = 0; near_count = 0; }
  if (want_groups) find_links();
}

// What was learned is kept in the player as it was worked out by train.h: settings, and weights as whole numbers times a scale.
typedef struct { f32 setting[9], pick_scale, site_scale, games; i32 groups; V color_name[2]; } Learned;       // then i16 pick_weight[player_count][PICK_WEIGHTS], if pick_scale is not 0, and i16 site_weight[SITE_WEIGHTS], if site_scale is not 0
static f32 *const learned_setting[9] = { &POLICY, &HABIT, &PUCT, &GUESS, &CUT, &MIX, &DEEP, &STEEP, &PIECES };
#ifdef COMPILED
static f32 *weights_from(const i16 **at, i32 n, f32 scale) { f32 *w = blank(4 * n); if (scale > 0) { for (i32 i = 0; i < n; i++) w[i] = (*at)[i] * scale; *at += n; } return w; }
static void read_learned(const Learned *l) {
  for (i32 i = 0; i < 9; i++) *learned_setting[i] = l->setting[i]; const i16 *at = (const i16 *)(l + 1); for (i32 i = 0; i < player_count; i++) pick_weight[i] = weights_from(&at, PICK_WEIGHTS, l->pick_scale); site_weight = weights_from(&at, SITE_WEIGHTS, l->site_scale); want_groups = l->groups; find_neighbors(); for (i32 i = 0; i < 2; i++) color_name[i] = l->color_name[i];
}
#endif
