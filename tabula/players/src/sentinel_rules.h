// The rules of Sentinel (games/stacks/sentinel.tbl) in C. Included by sentinel.c.
// The board is seen by White, who moves up. A piece is its height, and negative for Black. The town on the centre is a wall.
enum { WIDTH = 9, SQUARES = 81, CENTRE = 40, TALL = 9 };
typedef struct { i8 at[SQUARES]; u8 turn, ply, over, stones[2]; u64 key; } State;      // turn: 0 White, 1 Black. ply: 0 to 3. over: 0, 1 White has won, 2 Black has won. stones: how many pieces
typedef u16 Move;                                // the square from, and << 7: the square to, or for a stack a direction; for a stone, OFF: it leaves the board
enum { OFF = 100, MOVES = 400 };
#define FROM(m) ((m) & 127)
#define TARGET(m) ((m) >> 7)
#define SIDE(S) ((S)->turn ? -1 : 1)
static const i8 DX[8] = { -1, 0, 1, 1, 1, 0, -1, -1 }, DY[8] = { 1, 1, 1, 0, -1, -1, -1, 0 };         // 0 to 2 are forward for White, 4 to 6 for Black
static u8 room[SQUARES][8], most_room[SQUARES];  // how far one can go in each direction, up to the edge or the centre
static u64 zobrist[SQUARES][2 * TALL + 1], turn_key, ply_key[4];
static i8 ray_of[SQUARES], ray_step[SQUARES];    // the line from the centre on which a square lies, or -1; and how far out, from 0
static void set_board(void) {
  for (i32 s = 0; s < SQUARES; s++) { most_room[s] = 0; ray_of[s] = -1; if (s == CENTRE) continue; for (i32 d = 0; d < 8; d++) { i32 x = s % WIDTH, y = s / WIDTH, n = 0; for (;;) { x += DX[d]; y += DY[d]; if (x < 0 || y < 0 || x >= WIDTH || y >= WIDTH || y * WIDTH + x == CENTRE) break; n++; } room[s][d] = n; if (n > most_room[s]) most_room[s] = n; } }
  for (i32 d = 0; d < 8; d++) for (i32 k = 0; k < 4; k++) { i32 s = CENTRE + (k + 1) * (DX[d] + WIDTH * DY[d]); ray_of[s] = d; ray_step[s] = k; }
  u64 keep = rng; rng = 88172645463325252ull; for (i32 s = 0; s < SQUARES; s++) for (i32 h = 0; h < 2 * TALL + 1; h++) zobrist[s][h] = h == TALL ? 0 : (u64)rnd() << 32 | rnd(); turn_key = (u64)rnd() << 32 | rnd(); for (i32 i = 0; i < 4; i++) ply_key[i] = i < 3 ? (u64)rnd() << 32 | rnd() : 0; rng = keep;
}
static inline void put(State *S, i32 s, i32 v) { S->key ^= zobrist[s][S->at[s] + TALL] ^ zobrist[s][v + TALL]; S->at[s] = v; }
static void first_position(State *S) { memset(S, 0, sizeof *S); for (i32 x = 2; x < WIDTH - 2; x++) { put(S, x, 1); put(S, SQUARES - WIDTH + x, -1); } S->stones[0] = S->stones[1] = WIDTH - 4; S->key ^= ply_key[0]; }
static void count_guards(const i8 *at, i32 *guards) {            // the nearest pieces on the eight lines from the centre
  guards[0] = guards[1] = 0; for (i32 d = 0; d < 8; d++) { i32 step = DX[d] + WIDTH * DY[d]; for (i32 k = 1, s = CENTRE + step; k < 5; k++, s += step) if (at[s]) { guards[at[s] < 0]++; break; } }
}
static inline i32 fits(i32 s, i32 height) { return height == 1 || height < most_room[s]; }        // may a piece of this height stand here? It must be able to move on
static i32 list_moves(const State *S, Move *out) {               // all but those that `stuck` decides: a move may lose at once
  i32 n = 0, side = SIDE(S), first = S->ply == 2, up = S->turn ? 4 : 0;
  for (i32 s = 0; s < SQUARES; s++) {
    i32 h = S->at[s] * side; if (h <= 0) continue;
    if (h == 1) { i32 off = 0; for (i32 d = up; d < up + 3; d++) { i32 x = s % WIDTH + DX[d], y = s / WIDTH + DY[d]; if (x < 0 || y < 0 || x >= WIDTH || y >= WIDTH) { off = 1; continue; } i32 t = y * WIDTH + x, own = S->at[t] * side; if (t == CENTRE || own > 0 && (first || !fits(t, own + 1))) continue; out[n++] = s | t << 7; } if (off) out[n++] = s | OFF << 7; continue; }
    for (i32 d = 0; d < 8; d++) { if (room[s][d] <= h) continue; i32 step = DX[d] + WIDTH * DY[d], good = 1; for (i32 k = 0, t = s + step; k <= h && good; k++, t += step) { i32 own = S->at[t] * side; if (own > 0 && (first || !fits(t, own + 1))) good = 0; } if (good) out[n++] = s | d << 7; }
  } return n;
}
static inline void lay(State *S, i32 t, i32 side) { i32 own = S->at[t] * side; if (own < 0) S->stones[!S->turn]--; if (own <= 0) S->stones[S->turn]++; put(S, t, own > 0 ? S->at[t] + side : side); }
static void move_pieces(State *S, Move m) {      // without looking whether the game is over
  i32 s = FROM(m), side = SIDE(S), h = S->at[s] * side; put(S, s, 0); S->stones[S->turn]--;
  if (h > 1) { i32 step = DX[TARGET(m)] + WIDTH * DY[TARGET(m)]; for (i32 k = 0, t = s + step; k <= h; k++, t += step) lay(S, t, side); } else if (TARGET(m) != OFF) lay(S, TARGET(m), side);
  if (S->ply < 3) { S->key ^= ply_key[S->ply] ^ ply_key[S->ply + 1]; S->ply++; } S->turn ^= 1; S->key ^= turn_key;
}
static i32 result_after(const State *S) {        // after a move of the other player: 0, or who has won: 1 White, 2 Black
  i32 g[2], me = S->turn ^ 1; count_guards(S->at, g); if (!g[me]) return S->turn + 1; if (!S->stones[S->turn]) return me + 1; if (g[S->turn] >= 5) return S->turn + 1; return 0;       // stuck: see play()
}
static void play(State *S, Move m) { move_pieces(S, m); S->over = result_after(S); if (!S->over) { static Move list[MOVES]; if (!list_moves(S, list)) S->over = 2 - S->turn; } }
