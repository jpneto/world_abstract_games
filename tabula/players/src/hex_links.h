// Virtual connections (H-search). Included twice by hex.c: WORDS is the number of 128-cell vectors in a set of cells.
//   A full link joins two points whoever moves first; a half link joins them if its owner moves first, at its key.
//   Two full links that share no cell make a longer one: a full link if they meet at a group, a half link if at an empty cell.
//   Several half links between the same points, with no cell common to all of them, make a full link.
// Points are the empty cells, 0 to E-1, and the groups of one colour; the two sides of the board are the first two groups.
#define PASTE2(a, b) a##b
#define PASTE(a, b) PASTE2(a, b)
#define F(name) PASTE(name, WORDS)
#define Set F(Set)
#define Link F(Link)
typedef struct { v128_t w[WORDS]; } Set;
typedef struct Link { Set c; struct Link *next, *queued; u8 a, b, size, key, half, done, off; } Link;
static inline Set F(both)(Set a, Set b) { for (i32 i = 0; i < WORDS; i++) a.w[i] = wasm_v128_or(a.w[i], b.w[i]); return a; }
static inline Set F(common)(Set a, Set b) { for (i32 i = 0; i < WORDS; i++) a.w[i] = wasm_v128_and(a.w[i], b.w[i]); return a; }
static inline i32 F(meets)(const Set *a, const Set *b) { v128_t m = wasm_v128_and(a->w[0], b->w[0]); for (i32 i = 1; i < WORDS; i++) m = wasm_v128_or(m, wasm_v128_and(a->w[i], b->w[i])); return wasm_v128_any_true(m); }
static inline i32 F(within)(const Set *a, const Set *b) { v128_t m = wasm_v128_andnot(a->w[0], b->w[0]); for (i32 i = 1; i < WORDS; i++) m = wasm_v128_or(m, wasm_v128_andnot(a->w[i], b->w[i])); return !wasm_v128_any_true(m); }
static inline i32 F(has)(const Set *a, i32 i) { return ((const u8 *)a)[i >> 3] >> (i & 7) & 1; }
static inline i32 F(size)(const Set *a) { v128_t s = wasm_i8x16_popcnt(a->w[0]); for (i32 i = 1; i < WORDS; i++) s = wasm_i8x16_add(s, wasm_i8x16_popcnt(a->w[i])); s = wasm_u32x4_extadd_pairwise_u16x8(wasm_u16x8_extadd_pairwise_u8x16(s)); return wasm_i32x4_extract_lane(s, 0) + wasm_i32x4_extract_lane(s, 1) + wasm_i32x4_extract_lane(s, 2) + wasm_i32x4_extract_lane(s, 3); }

static Link F(pool)[MAX_LINKS]; static i32 F(used);
static Link *F(pair)[2][MAX_POINTS * MAX_POINTS], *F(queue)[64], **F(tail)[64];
#define PAIR(half, a, b) F(pair)[half][(a) < (b) ? (a) * points + (b) : (b) * points + (a)]

static void F(add)(i32 half, i32 a, i32 b, const Set *c, i32 key) {
  Link **head = &PAIR(half, a, b), *l; i32 m = 0, size = F(size)(c); if (size > 60) return;
  if (half) for (l = PAIR(0, a, b); l; l = l->next) if (F(within)(&l->c, c)) return;
  for (l = *head; l; l = l->next, m++) if (F(within)(&l->c, c)) return;
  if (m >= (a < E + 2 && b < E + 2 && a >= E && b >= E ? 100 : half ? (i32)HALF_LINKS : (i32)FULL_LINKS) || F(used) == MAX_LINKS) return;
  for (Link **p = head; (l = *p);) if (F(within)(c, &l->c)) { l->off = 1; *p = l->next; } else p = &l->next;
  if (!half) {                                   // a partner is listed once, at its first full link
    if (!linked[a * points + b]) { linked[a * points + b] = linked[b * points + a] = 1; partner[a][partners[a]++] = b; partner[b][partners[b]++] = a; }
  }
  l = &F(pool)[F(used)++]; l->c = *c; l->a = a; l->b = b; l->size = size; l->key = key; l->half = half; l->done = l->off = 0; l->next = *head; *head = l;
  l->queued = 0; *F(tail)[size] = l; F(tail)[size] = &l->queued;
}
static void F(cover)(Link *from, i32 a, i32 b, Set meet, Set all, i32 depth) {      // half links that have no cell in common
  for (Link *l = from; l; l = l->next) {
    if (++link_work > (i32)LINK_WORK) return; if (!l->done || l->off) continue;
    Set m = F(common)(meet, l->c); if (F(within)(&meet, &m)) continue;               // it takes nothing away
    Set u = F(both)(all, l->c);
    if (!F(size)(&m)) F(add)(0, a, b, &u, 0); else if (depth > 1) F(cover)(l->next, a, b, m, u, depth - 1);
  }
}
// Finds links of colour c on board b. Returns 2 for a full link between the sides, 1 for a half link (its key is then in
// link_key), else 0. With stop, a half link is enough. must: the cells that all half links between the sides share.
static i32 F(links)(const u8 *b, i32 c, i32 stop, u8 *must) {
  static u16 empties[MAXC]; static i16 point[MAXP]; static u16 todo[MAXP]; E = 0; F(used) = 0;
  for (i32 p = 0; p < MAXP; p++) point[p] = -1;
  for (i32 i = 0; i < cells; i++) { i32 p = pad_of[i]; if (!b[p]) { empties[E] = p; point[p] = E++; } }
  points = E + 2;
  for (i32 i = 0; i < n; i++) { point[c == BLACK ? i + 1 : stride * (i + 1)] = E; point[c == BLACK ? stride * (n + 1) + i + 1 : stride * (i + 1) + n + 1] = E + 1; }
  for (i32 i = -2 * n; i < cells; i++) {         // name the groups; first those on the sides
    i32 p, id, m = 0;
    if (i < 0) { i32 j = i + 2 * n, far = j >= n; if (far) j -= n; p = c == BLACK ? far * stride * (n + 1) + j + 1 : stride * (j + 1) + far * (n + 1); id = E + far; }
    else { p = pad_of[i]; if (b[p] != c || point[p] >= 0) continue; if (points == MAX_POINTS) return 0; id = points++; }
    point[p] = id; todo[m++] = p;
    while (m) { i32 q = todo[--m]; for (i32 k = 0; k < 6; k++) { i32 r = q + dir[k]; if (r >= 0 && r < stride * stride && b[r] == c && blank[r] == EMPTY && point[r] < 0) { point[r] = id; todo[m++] = r; } } }
  }
  memset(F(pair)[0], 0, points * points * sizeof(Link *)); memset(F(pair)[1], 0, points * points * sizeof(Link *)); memset(linked, 0, points * points); memset(partners, 0, sizeof partners);
  for (i32 i = 0; i < 64; i++) { F(queue)[i] = 0; F(tail)[i] = &F(queue)[i]; }
  Set none; memset(&none, 0, sizeof none);
  for (i32 i = 0; i < E; i++) for (i32 k = 0; k < 6; k++) { i32 q = empties[i] + dir[k], j = point[q]; if (b[q] == c ? j >= E : !b[q] && j > i) F(add)(0, i, j, &none, 0); }
  i32 found = 0; link_work = 0;
  for (i32 s = 0; s < 64 && link_work < (i32)LINK_WORK;) {
    Link *l = F(queue)[s]; if (!l) { s++; continue; }
    if (!(F(queue)[s] = l->queued)) F(tail)[s] = &F(queue)[s];
    if (l->off) continue;
    l->done = 1; link_work += 10;
    if (l->half) {
      if (l->a >= E && l->b >= E && l->a < E + 2 && l->b < E + 2) { link_key = cell_of[empties[l->key]]; found = 1; if (stop) return 1; }
      F(cover)(PAIR(1, l->a, l->b), l->a, l->b, l->c, l->c, 4);
      if ((l->a == E && l->b == E + 1 || l->a == E + 1 && l->b == E) && PAIR(0, E, E + 1)) return 2;
      continue;
    }
    if ((l->a == E && l->b == E + 1) || (l->a == E + 1 && l->b == E)) return 2;
    for (i32 end = 0; end < 2; end++) {
      i32 z = end ? l->a : l->b, o = end ? l->b : l->a; if (z == E || z == E + 1) continue;      // links do not run through a side
      for (i32 j = 0; j < partners[z]; j++) {
        i32 w = partner[z][j]; if (w == o || w < E && F(has)(&l->c, w)) continue;
        for (Link *m = PAIR(0, z, w); m; m = m->next) {
          link_work++;           if (!m->done || m->off || o < E && F(has)(&m->c, o) || F(meets)(&l->c, &m->c)) continue;
          Set u = F(both)(l->c, m->c); if (z < E) ((u8 *)&u)[z >> 3] |= 1 << (z & 7);
          F(add)(z < E, o, w, &u, z < E ? z : 0); if (l->off) goto over;
        }
      }
    }
    over:;
  }
  links_made = F(used);
  if (found) { Set all; memset(&all, 255, sizeof all); for (Link *l = PAIR(1, E, E + 1); l; l = l->next) all = F(common)(all, l->c); memset(must, 0, cells); for (i32 i = 0; i < E; i++) must[cell_of[empties[i]]] = F(has)(&all, i); }
  return found;
}
#undef PASTE2
#undef PASTE
#undef F
#undef Set
#undef Link
#undef PAIR
