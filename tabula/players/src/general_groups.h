// Which stones are connected, for compiled players and for the compiler. Part of general_learned.h.
//
// This is for scripts that ask which stones hang together, with (flood s A) from the library modules connection, enclosure and territory. Two sites
// are neighbors here if flood goes from one to the other, so it also works for games that connect diagonally. If the script asks for the sides of the
// board, (side i), then there is also the distance between two sides: how many more stones a player needs to join them. A step to a site that
// shares two empty neighbors with the last one is as good as a step to a neighbor, since the opponent can take only one of them (a bridge in Hex).
// What all this means in a game is learned: these are only more patterns for the tables of general_learned.h.
enum { LINKS = 12, SIDES = 6, COLORS = 2, FAR = 30 };
typedef struct { i16 to, by[2]; } Bridge; static Bridge (*second)[400]; static i32 seconds_[SIDES];      // second: the sites with two neighbors on a side
static i32 has_groups, sides;                   // sides: 0 if the script does not ask for them
static V color_name[2]; static i32 naming;       // values of sites that belong to nobody but stand for a color, such as :red. naming: collect them now
static i16 (*link_)[LINKS]; static u8 *links_, *bridges; static Bridge (*bridge)[LINKS]; static u8 *side_of;      // side_of: a bit for each side
static i8 *color_at; static i32 groups_known, paths_known;      // of the position last looked at: the player whose stone is there, or -1: empty, or -2: something else
static i16 *group_at, *group_size; static u8 *group_sides; static i32 group_count;
static u8 path_from[COLORS][SIDES][400], path_best[COLORS][SIDES * SIDES], path_all[COLORS];      // for each site: the stones needed to join it to a side, itself included; for two sides: to join them
static i32 def_used(const char *n) { Def *d = def_named(name(n)); return d && (d->code[0] || d->code[1] || d->code[2]); }
static u64 *link_set, *side_set; static i32 set_words;      // the neighbors of each site, and the sites of each side, as bits
static void find_links(void) {
  memset(seconds_, 0, sizeof seconds_); has_groups = sides = 0; Def *flood_ = def_named(name("flood")), *side_ = def_named(name("side")), *edges = def_named(name("edge-count")); i32 flood_used = def_used("flood"), side_used = def_used("side"); if (!flood_ || flood_->params != 2 || !flood_used || site_count > 400) return;
  link_ = blank(2 * LINKS * site_count); links_ = blank(site_count); bridge = blank(sizeof(Bridge) * LINKS * site_count); bridges = blank(site_count); side_of = blank(site_count); color_at = blank(site_count + 1); group_at = blank(2 * site_count); group_size = blank(2 * site_count + 2); group_sides = blank(site_count + 1);
  Code *go = compile(flood_, 0); for (i32 s = 0; s < site_count && !trouble; s++) for (i32 t = 0; t < site_count && links_[s] < LINKS; t++) if (s != t) {
    if (site_count > 200) { i32 near_ = 0; for (i32 k = 0; k < near_count; k++) near_ |= near_sites[s][k] == t; if (!near_) continue; }
    Mark m = mark(); Obj *two = no_bits(); ADD_BIT(two, s); ADD_BIT(two, t); Env a[2] = { { site_value[s], 0 }, { REF(two), &a[0] } }; i32 n = count(eval(go->body, begin, player[0], &a[1])); back_to(m); if (n == 2) link_[s][links_[s]++] = t;
  }
  for (i32 s = 0; s < site_count; s++) for (i32 i = 0; i < links_[s]; i++) for (i32 j = 0; j < links_[link_[s][i]]; j++) {      // s - x - t: is there another way from s to t?
    i32 x = link_[s][i], t = link_[x][j], next = t == s, known_ = 0; for (i32 k = 0; k < links_[s]; k++) next |= link_[s][k] == t; for (i32 k = 0; k < bridges[s]; k++) known_ |= bridge[s][k].to == t; if (next || known_) continue;
    i32 n = 0, by[2]; for (i32 k = 0; k < links_[s]; k++) for (i32 l = 0; l < links_[t]; l++) if (link_[s][k] == link_[t][l] && n < 2) by[n++] = link_[s][k]; if (n == 2 && bridges[s] < LINKS) bridge[s][bridges[s]++] = (Bridge){ t, { by[0], by[1] } };
  }
  if (side_ && side_->params == 1 && side_used && edges && !edges->params) {
    V n = eval(compile(edges, 0)->body, begin, player[0], 0); sides = IS_INT(n) && INT(n) > 1 && INT(n) <= SIDES ? INT(n) : 0; Code *one = compile(side_, 0);
    for (i32 i = 0; i < sides && !trouble; i++) { Env a = { WHOLE_NUMBER(i), 0 }; V set = eval(one->body, begin, player[0], &a); for (i32 s = 0; s < site_count; s++) if (is_in(site_value[s], set)) side_of[s] |= 1 << i; }
  }
  if (trouble) { trouble = 0; sides = 0; return; } has_groups = 1; i32 W = set_words = (site_count + 63) >> 6; link_set = blank(8 * W * site_count); side_set = blank(8 * W * SIDES); second = blank(sizeof(Bridge) * 400 * SIDES);
  for (i32 s = 0; s < site_count; s++) for (i32 i = 0; i < links_[s]; i++) link_set[s * W + (link_[s][i] >> 6)] |= 1ull << (link_[s][i] & 63);
  for (i32 e = 0; e < sides; e++) for (i32 s = 0; s < site_count; s++) if (side_of[s] >> e & 1) side_set[e * W + (s >> 6)] |= 1ull << (s & 63); else { i32 n = 0; Bridge b = { s }; for (i32 i = 0; i < links_[s]; i++) if (side_of[link_[s][i]] >> e & 1 && n < 2) b.by[n++] = link_[s][i]; if (n == 2) second[e][seconds_[e]++] = b; }
}
static void color(i32 s, V v) { V o = owner_of(v); i32 c = o ? player_index(o) : !IS_NAME(v) || !v || v == v_empty || v == v_false || v == v_true ? COLORS : v == color_name[0] ? 0 : v == color_name[1] ? 1 : COLORS;
  if (naming && !o && c == COLORS && IS_NAME(v) && v && v != v_empty && v != v_false && v != v_true) for (i32 i = 0; i < 2; i++) if (!color_name[i]) { color_name[c = i] = v; break; }
  if (c < COLORS) color_at[s] = c; else if (v && v != v_empty && v != v_false && !IS_INT(v) && color_at[s] == -1) color_at[s] = -2; }
static void know_groups(void) {
  if (groups_known) return; groups_known = 1; group_count = 0; static i16 todo[400]; for (i32 s = 0; s < site_count; s++) group_at[s] = -1;
  for (i32 s = 0; s < site_count; s++) if (group_at[s] < 0 && color_at[s] >= 0) {
    i32 n = 0, k = 0, c = color_at[s], g = group_count++; u8 touched = 0; todo[n++] = s; group_at[s] = g;
    while (k < n) { i32 x = todo[k++]; touched |= side_of[x]; for (i32 i = 0; i < links_[x]; i++) { i32 y = link_[x][i]; if (color_at[y] == c && group_at[y] < 0) { group_at[y] = g; todo[n++] = y; } } } group_size[g] = n; group_sides[g] = touched;
  }
}
#define EACH_SITE(s, set) for (i32 w_ = 0; w_ < W; w_++) for (u64 b_ = (set)[w_], s; b_ && ((s = w_ * 64 + __builtin_ctzll(b_)), 1); b_ &= b_ - 1)
static void know_paths(void) {                   // floods from each side, for each player, with one more stone each time
  if (paths_known) return; paths_known = 1; i32 W = set_words; static u64 step_[400 * 7]; u64 of[COLORS][7] = { 0 }, empty[7] = { 0 }; for (i32 s = 0; s < site_count; s++) if (color_at[s] >= 0) of[color_at[s]][s >> 6] |= 1ull << (s & 63); else if (color_at[s] == -1) empty[s >> 6] |= 1ull << (s & 63);
  for (i32 s = 0; s < site_count; s++) if (color_at[s] != -2) {      // where one step leads to: neighbors, and over a bridge
    u64 *to = &step_[s * W]; for (i32 w = 0; w < W; w++) to[w] = link_set[s * W + w]; for (i32 i = 0; i < bridges[s]; i++) { const Bridge *b = &bridge[s][i]; if (color_at[b->by[0]] == -1 && color_at[b->by[1]] == -1) to[b->to >> 6] |= 1ull << (b->to & 63); }
  }
  for (i32 c = 0; c < COLORS; c++) {
    for (i32 e = 0; e < sides; e++) {
      for (i32 s = 0; s < site_count; s++) path_from[c][e][s] = FAR; u64 now_[7], next_[7], seen[7]; const u64 *edge = &side_set[e * W];
      for (i32 w = 0; w < W; w++) now_[w] = edge[w];
      for (i32 k = 0; k < seconds_[e]; k++) { const Bridge *b = &second[e][k]; if (color_at[b->by[0]] == -1 && color_at[b->by[1]] == -1) now_[b->to >> 6] |= 1ull << (b->to & 63); }      // two empty points between it and the side
      for (i32 w = 0; w < W; w++) { next_[w] = now_[w] & empty[w]; seen[w] = now_[w] &= of[c][w]; }
      for (i32 d = 0; d < FAR; d++) {
        for (i32 more = 1; more;) { more = 0; for (i32 w = 0; w < W; w++) while (now_[w]) {
          i32 s = w * 64 + __builtin_ctzll(now_[w]); now_[w] &= now_[w] - 1; path_from[c][e][s] = d; const u64 *to = &step_[s * W];
          for (i32 v = 0; v < W; v++) { u64 x = to[v] & ~seen[v], own = x & of[c][v]; seen[v] |= own; now_[v] |= own; next_[v] |= x & empty[v]; more |= own && v < w; }
        } }
        u64 any = 0; for (i32 w = 0; w < W; w++) { now_[w] = next_[w] & ~seen[w]; seen[w] |= now_[w]; any |= now_[w]; next_[w] = 0; } if (!any) break;
      }
    }
    static u8 own[400], sum[400]; for (i32 s = 0; s < site_count; s++) { i32 x = color_at[s]; own[s] = x == -1; sum[s] = x == c ? 0 : x == -1 ? 1 : FAR; }      // the first stone counts only once
    for (i32 e = 0; e < sides; e++) {
      const u8 *a = path_from[c][e]; for (i32 s = 0; s < site_count; s++) sum[s] += a[s] - own[s];
      for (i32 f = 0; f < e; f++) { const u8 *b = path_from[c][f]; u8 best = FAR; for (i32 s = 0; s < site_count; s++) { u8 d = a[s] + b[s] - own[s]; best = d < best ? d : best; } path_best[c][e * SIDES + f] = best; }
    }
    u8 all = FAR; for (i32 s = 0; s < site_count; s++) all = sum[s] < all ? sum[s] : all; path_all[c] = all;
  }
}
static u32 bucket(i32 n) { return n < 8 ? n : n < 12 ? 8 : n < 16 ? 9 : n < 24 ? 10 : n < 40 ? 11 : 12; }
enum { GROUP_PARTS = 120 };
static i32 parts_of_groups(i32 turn, u32 *part) { // for who is ahead: numbers of patterns
  if (!has_groups) return 0; know_groups(); i32 n = 0, many[COLORS] = { 0 }, top[COLORS] = { 0 }, second[COLORS] = { 0 };
  for (i32 s = 0, seen = 0; s < site_count && seen < group_count; s++) if (group_at[s] == seen) { i32 g = seen++, c = color_at[s], z = group_size[g]; if (c >= COLORS) continue; many[c]++; if (z > top[c]) { second[c] = top[c]; top[c] = z; } else if (z > second[c]) second[c] = z; if (n < 60 && sides && (group_sides[g] & group_sides[g] - 1)) part[n++] = 0x31000000 + c * 256 + group_sides[g]; }
  for (i32 c = 0; c < COLORS; c++) { u32 k = 0x32000000 + c * 2 + turn; part[n++] = k + (many[c] < 40 ? many[c] : 40) * 16; part[n++] = k + 0x10000 + (top[c] < 60 ? top[c] : 60) * 16; part[n++] = k + 0x20000 + bucket(second[c]) * 16 + bucket(top[c]) * 512; }
  if (sides) { know_paths(); for (i32 c = 0; c < COLORS; c++) { for (i32 e = 0; e < sides; e++) for (i32 f = 0; f < e; f++) part[n++] = 0x33000000 + ((path_best[c][e * SIDES + f] * 64 + e * 8 + f) * 4 + c * 2 + turn); if (sides > 2) part[n++] = 0x34000000 + path_all[c] * 4 + c * 2 + turn; } }
  return n;
}
enum { TOUCH_PARTS = 40 }; static i32 with_paths = 1;
static i32 parts_of_touch(i32 s, u32 tag, u32 *part) { // for a pick: which groups does it touch, and is it on a shortest path between two sides?
  if (!has_groups) return 0; know_groups(); i32 n = 0;
  for (i32 c = 0; c < COLORS; c++) {
    i32 g_[LINKS], k = 0, size = 0; u32 touched = 0; for (i32 i = 0; i < links_[s]; i++) { i32 y = link_[s][i]; if (color_at[y] != c) continue; i32 g = group_at[y], old = 0; for (i32 j = 0; j < k; j++) old |= g_[j] == g; if (!old) { g_[k++] = g; size += group_size[g]; touched |= group_sides[g]; } }
    if (k) { part[n++] = tag ^ (0x41000000 + c * 8192 + k * 512 + bucket(size) * 16 + (color_at[s] >= 0)); if (sides) part[n++] = tag ^ (0x42000000 + c * 65536 + side_of[s] * 256 + touched); }
  }
  if (sides && with_paths) { know_paths(); for (i32 c = 0; c < COLORS; c++) if (color_at[s] == c || color_at[s] == -1) for (i32 e = 0; e < sides; e++) for (i32 f = 0; f < e; f++) {
    i32 best = path_best[c][e * SIDES + f], more = path_from[c][e][s] + path_from[c][f][s] - (color_at[s] == -1) - best; if (best < FAR && more < 3) part[n++] = tag ^ (0x43000000 + ((more * 16 + (best < 6 ? best : 6)) * 64 + e * 8 + f) * 4 + c); } }
  return n;
}
