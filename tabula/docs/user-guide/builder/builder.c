/* A small builder: it reads the script of a game like Tic-tac-toe and writes a
   WebAssembly file with a computer player that plays at random.

       cc -o builder builder.c
       ./builder tic-tac-toe.tbl tic-tac-toe.wasm

   The user guide of Tabula explains it piece by piece, in Appendix D. */
#include <ctype.h>
#include <stdarg.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// == errors
static void fail(const char *format, ...) {
  va_list args;
  va_start(args, format);
  fprintf(stderr, "builder: ");
  vfprintf(stderr, format, args);
  fprintf(stderr, "\n");
  exit(1);
}

// == node
typedef struct Node Node;
struct Node {
  char *word;           // the word, or NULL if this is a list
  Node *first, *next;   // the first member of a list; the neighbour to the right
};

// == read
static const char *input;                      // what is still to be read

static void skip_blanks(void) {                // and comments
  while (isspace((unsigned char)*input) || *input == ';')
    if (*input == ';') input += strcspn(input, "\n");
    else input++;
}

static Node *read_node(void) {
  Node *node = calloc(1, sizeof(Node));
  skip_blanks();
  if (*input == '(') {
    Node **end = &node->first;                 // where the next member goes
    for (input++, skip_blanks(); *input != ')'; skip_blanks()) {
      if (!*input) fail("a ( is never closed");
      *end = read_node();
      end = &(*end)->next;
    }
    input++;
  } else {
    size_t length = strcspn(input, " \t\r\n();");
    if (!length) fail("a word or a ( is missing");
    node->word = calloc(length + 1, 1);
    memcpy(node->word, input, length);
    input += length;
  }
  return node;
}

// == questions
static Node *nth(Node *list, int n) {          // member n, or NULL
  Node *node = list->first;
  while (node && n--) node = node->next;
  return node;
}

static int is(Node *node, const char *word) {
  return node && node->word && !strcmp(node->word, word);
}

static int same(Node *a, Node *b) {            // the same tree?
  if (!a || !b) return a == b;
  if (a->word || b->word) return a->word && is(b, a->word);
  for (a = a->first, b = b->first; a && b; a = a->next, b = b->next)
    if (!same(a, b)) return 0;
  return a == b;
}

static int looks_like(Node *node, const char *text) {
  const char *before = input;
  input = text;
  Node *pattern = read_node();
  input = before;
  return same(node, pattern);
}

static int number(Node *node, int least, int most) {
  char *end = "";
  long n = node && node->word ? strtol(node->word, &end, 10) : least - 1L;
  if (*end || n < least || n > most)
    fail("expected a number from %d to %d", least, most);
  return (int)n;
}

// == show
static void show(Node *node, FILE *out) {      // write a tree as text again
  if (node->word) { fprintf(out, "%s", node->word); return; }
  fprintf(out, "(");
  for (Node *part = node->first; part; part = part->next) {
    show(part, out);
    if (part->next) fprintf(out, " ");
  }
  fprintf(out, ")");
}

static void refuse(Node *node) {
  fprintf(stderr, "builder: I don't know how to translate ");
  show(node, stderr);
  fprintf(stderr, "\n");
  exit(1);
}

// == game
static const char *name;                       // of the game
static int width, height, uses_lines;
static Node *end_rule;

static void read_game(Node *game) {
  int placing = 0, empty_board = 0;
  if (!is(nth(game, 0), "game") || !nth(game, 1) || !nth(game, 1)->word)
    fail("the script must begin with (game name ...)");
  name = nth(game, 1)->word;
  for (Node *clause = nth(game, 2); clause; clause = clause->next) {
    Node *head = nth(clause, 0), *body = nth(clause, 1);
    if (is(head, "board") && is(body, "square") && nth(clause, 2)
        && is(nth(nth(clause, 2), 0), "rect")) {
      width = number(nth(nth(clause, 2), 1), 1, 19);
      height = number(nth(nth(clause, 2), 2), 1, 19);
    }
    else if (looks_like(clause, "(use lines)")) uses_lines = 1;
    else if (is(head, "state") && body && is(nth(body, 0), "at")
             && nth(body, 1) && is(nth(nth(body, 1), 1), "sites")
             && is(nth(clause, 2), "empty")) empty_board = 1;
    else if (looks_like(clause, "(move (place me empties))")) placing = 1;
    else if (is(head, "end") && body && !body->next) end_rule = body;
    else refuse(clause);
  }
  if (!width || !empty_board || !placing || !end_rule)
    fail("the game needs a board, an empty (at ...), a move and an end");
}

// == bytes
typedef struct { unsigned char *data; size_t size, room; } Bytes;

static void byte(Bytes *out, int b) {
  if (out->size == out->room)
    out->data = realloc(out->data, out->room = 2 * out->room + 64);
  out->data[out->size++] = (unsigned char)b;
}

static void append(Bytes *out, const void *data, size_t size) {
  for (size_t i = 0; i < size; i++) byte(out, ((const unsigned char *)data)[i]);
}

static void leb(Bytes *out, long n) {          // a whole number, signed
  for (;;) {
    int low = n & 127;
    n >>= 7;                                   // keeps the sign
    int last = (n == 0 && !(low & 64)) || (n == -1 && (low & 64));
    byte(out, last ? low : low | 128);
    if (last) return;
  }
}

static void uleb(Bytes *out, size_t n) {       // a size or an index, unsigned
  for (; n > 127; n >>= 7) byte(out, (int)(n & 127) | 128);
  byte(out, (int)n);
}

// == instructions
enum { NOTHING, INDEX, NUMBER, BLOCK, MEMORY, FILL };    // what follows the code

static const struct { const char *name; int code, extra; } instructions[] = {
  {"block", 0x02, BLOCK},         {"loop", 0x03, BLOCK},
  {"if", 0x04, BLOCK},            {"else", 0x05, NOTHING},
  {"end", 0x0B, NOTHING},         {"br", 0x0C, INDEX},
  {"br_if", 0x0D, INDEX},         {"return", 0x0F, NOTHING},
  {"call", 0x10, INDEX},          {"local.get", 0x20, INDEX},
  {"local.set", 0x21, INDEX},     {"local.tee", 0x22, INDEX},
  {"global.get", 0x23, INDEX},    {"global.set", 0x24, INDEX},
  {"i32.load8_u", 0x2D, MEMORY},  {"i32.store8", 0x3A, MEMORY},
  {"i32.const", 0x41, NUMBER},    {"i32.eqz", 0x45, NOTHING},
  {"i32.eq", 0x46, NOTHING},      {"i32.ne", 0x47, NOTHING},
  {"i32.lt_u", 0x49, NOTHING},    {"i32.ge_u", 0x4F, NOTHING},
  {"i32.add", 0x6A, NOTHING},     {"i32.sub", 0x6B, NOTHING},
  {"i32.mul", 0x6C, NOTHING},     {"i32.rem_u", 0x70, NOTHING},
  {"i32.and", 0x71, NOTHING},     {"i32.or", 0x72, NOTHING},
  {"i32.shr_u", 0x76, NOTHING},   {"memory.fill", 0xFC, FILL},
};

// == emit
static Bytes code;                             // the function being written

static void emit(const char *format, ...) {
  char text[2000], *save, *word;
  va_list args;
  va_start(args, format);
  if (vsnprintf(text, sizeof text, format, args) >= (int)sizeof text)
    fail("too many instructions in one emit");
  va_end(args);
  for (word = strtok_r(text, " \n", &save); word; word = strtok_r(NULL, " \n", &save)) {
    int i = 0, count = sizeof instructions / sizeof *instructions;
    while (i < count && strcmp(instructions[i].name, word)) i++;
    if (i == count) fail("no instruction %s", word);
    byte(&code, instructions[i].code);
    int extra = instructions[i].extra;
    if (extra == INDEX || extra == NUMBER || extra == BLOCK)
      word = strtok_r(NULL, " \n", &save);
    if (extra == INDEX) uleb(&code, strtoul(word, NULL, 10));
    if (extra == NUMBER) leb(&code, strtol(word, NULL, 10));
    if (extra == BLOCK) byte(&code, !strcmp(word, "i32") ? 0x7F : 0x40);
    if (extra == MEMORY) append(&code, "\0\0", 2);         // alignment, offset
    if (extra == FILL) append(&code, "\x0B\0", 2);         // rest of the code, memory
  }
}

// == memory
enum { NONE = 0, BLACK = 1, WHITE = 2, DRAW = 3 };           // values of the script
enum { ILLEGAL = 4 };                                        // not a value: an error
enum { BOARD = 16, NAMES = 512, NAME = 8, TEXTS = 4096,      // places in the memory
       OUT = 8192, REQUEST = 16384, PAGES = 2 };
enum { ME, AT, FREE };                                       // global variables
enum { BUFFER, INFO, CHOOSE, LEGAL, DIGITS, RESULT, REPLAY, FUNCTIONS };

// == value
static void truth(Node *e);                    // the next piece
static void line(Node *player, int length);    // and the one after it

static void value(Node *e) {                   // leaves the value of e on the stack
  Node *a = nth(e, 1), *b = nth(e, 2), *c = nth(e, 3);
  if (is(e, "none"))        emit("i32.const %d", NONE);
  else if (is(e, "Black"))  emit("i32.const %d", BLACK);
  else if (is(e, "White"))  emit("i32.const %d", WHITE);
  else if (is(e, ":draw"))  emit("i32.const %d", DRAW);
  else if (is(e, "me"))     emit("global.get %d", ME);
  else if (is(e, "opp"))    emit("i32.const 3 global.get %d i32.sub", ME);
  else if (is(e->first, "if") && c && !c->next) {
    truth(a);
    emit("if i32");
    value(b);
    emit("else");
    value(c);
    emit("end");
  }
  else if (is(e->first, "when") && b && !c) {
    truth(a);
    emit("if i32");
    value(b);
    emit("else i32.const %d end", NONE);
  }
  else if (is(e->first, "cond") && a) {        // a chain of ifs
    int open = 0;
    for (Node *branch = a; branch; branch = branch->next, open++) {
      if (!nth(branch, 1) || nth(branch, 2)) refuse(e);
      truth(nth(branch, 0));
      emit("if i32");
      value(nth(branch, 1));
      emit("else");
    }
    emit("i32.const %d", NONE);
    while (open--) emit("end");
  }
  else refuse(e);
}

// == truth
static void truth(Node *e) {                   // leaves 1 or 0 on the stack
  Node *a = nth(e, 1), *b = nth(e, 2), *c = nth(e, 3);
  if (is(e, "true"))        emit("i32.const 1");
  else if (is(e, "false"))  emit("i32.const 0");
  else if (looks_like(e, "(null? empties)")) emit("global.get %d i32.eqz", FREE);
  else if (is(e->first, "not") && a && !b) {
    truth(a);
    emit("i32.eqz");
  }
  else if ((is(e->first, "and") || is(e->first, "or")) && a) {
    truth(a);
    for (Node *part = b; part; part = part->next) {
      truth(part);
      emit(is(e->first, "and") ? "i32.and" : "i32.or");
    }
  }
  else if (is(e->first, "line?") && uses_lines && b && !c)
    line(a, number(b, 1, 19));
  else refuse(e);
}

// == lines
static void line(Node *player, int length) {   // (line? player length)
  static const int directions[4][2] = {{1, 0}, {0, 1}, {1, 1}, {1, -1}};
  value(player);
  emit("local.set 0 block i32");
  for (int y = 0; y < height; y++)
    for (int x = 0; x < width; x++)
      for (int d = 0; d < 4; d++) {
        int dx = directions[d][0], dy = directions[d][1];
        int last_x = x + dx * (length - 1), last_y = y + dy * (length - 1);
        if (last_x >= width || last_y >= height || last_y < 0) continue;
        emit("block none");                    // if a cell differs, leave this block
        for (int i = 0; i < length; i++)
          emit("i32.const %d i32.load8_u local.get 0 i32.ne br_if 0",
               BOARD + x + dx * i + (y + dy * i) * width);
        emit("i32.const 1 br 1 end");          // all the same: the answer is 1
      }
  emit("i32.const 0 end");
}

// == buffer
static void write_buffer(void) {               // buffer(size) -> address
  emit("i32.const %d", REQUEST);
}

static void write_info(void) {                 // info() -> text
  emit("i32.const %d", TEXTS);
}

// == digits
// digits() -> the next whole number of the request; it moves AT behind it
static void write_digits(void) {
  emit("block none loop none"                           // skip what is no digit
       "  global.get %d i32.load8_u i32.const 48 i32.sub i32.const 10 i32.lt_u"
       "  br_if 1"
       "  global.get %d i32.const 1 i32.add global.set %d"
       "  br 0 end end", AT, AT, AT);
  emit("loop none"                                      // local 0 = 10 * local 0 + digit
       "  local.get 0 i32.const 10 i32.mul"
       "  global.get %d i32.load8_u i32.const 48 i32.sub i32.add local.set 0"
       "  global.get %d i32.const 1 i32.add global.set %d"
       "  global.get %d i32.load8_u i32.const 48 i32.sub i32.const 10 i32.lt_u"
       "  br_if 0 end"
       "  local.get 0", AT, AT, AT, AT);
}

// == result
static void write_result(void) {               // result() -> value of the end rule
  value(end_rule);
}

// == replay
// replay() -> the result after the moves of the request, 0 if the game goes on
static void write_replay(void) {
  int cells = width * height;
  emit("i32.const %d i32.const 0 i32.const %d memory.fill", BOARD, cells);
  emit("i32.const %d global.set %d", BLACK, ME);
  emit("i32.const %d global.set %d", cells, FREE);
  emit("i32.const %d global.set %d", REQUEST, AT);
  emit("loop none");
  emit("  global.get %d i32.load8_u local.tee 0", AT);
  emit("  i32.eqz if none  i32.const %d return end", NONE);     // no more moves
  emit("  local.get 0 i32.const 40 i32.ne if none"              // look for a (
       "    global.get %d i32.const 1 i32.add global.set %d br 1 end", AT, AT);
  emit("  call %d local.tee 0", DIGITS);                        // the column
  emit("  i32.const %d i32.ge_u if none i32.const %d return end", width, ILLEGAL);
  emit("  call %d i32.const %d i32.mul local.get 0 i32.add"     // the cell
       "  local.tee 0", DIGITS, width);
  emit("  i32.const %d i32.ge_u if none i32.const %d return end", cells, ILLEGAL);
  emit("  local.get 0 i32.const %d i32.add local.tee 0", BOARD);
  emit("  i32.load8_u if none i32.const %d return end", ILLEGAL);     // it is taken
  emit("  local.get 0 global.get %d i32.store8", ME);           // put the stone
  emit("  global.get %d i32.const 1 i32.sub global.set %d", FREE, FREE);
  emit("  call %d local.tee 0", RESULT);
  emit("  if none"                                              // over: more moves?
       "    global.get %d i32.const 1 i32.add i32.load8_u"
       "    if i32 i32.const %d else local.get 0 end return end", AT, ILLEGAL);
  emit("  i32.const 3 global.get %d i32.sub global.set %d", ME, ME);  // next player
  emit("  br 0 end i32.const %d", NONE);
}

// == choose
static int over_text, illegal_text;            // addresses

static void write_choose(void) {               // choose(ms, seed) -> text
  emit("call %d local.tee 2 if none", REPLAY);
  emit("  local.get 2 i32.const %d i32.eq", ILLEGAL);
  emit("  if i32 i32.const %d else i32.const %d end return end",
       illegal_text, over_text);
  emit("local.get 1 i32.const -1640531527 i32.mul i32.const 16 i32.shr_u");
  emit("global.get %d i32.rem_u local.set 1", FREE);    // skip so many empty cells
  emit("i32.const 0 local.set 2");                      // the cell we look at
  emit("loop none");
  emit("  local.get 2 i32.const %d i32.add i32.load8_u i32.eqz if none", BOARD);
  emit("    local.get 1 i32.eqz if none"
       "      local.get 2 i32.const %d i32.mul i32.const %d i32.add return end",
       NAME, NAMES);
  emit("    local.get 1 i32.const 1 i32.sub local.set 1 end");
  emit("  local.get 2 i32.const 1 i32.add local.set 2 br 0 end");
  emit("i32.const %d", over_text);                      // we never get here
}

// == legal
static void write_legal(void) {                // legal() -> text
  emit("i32.const %d local.set 1", OUT);       // local 0: the cell, local 1: the end
  emit("call %d if none i32.const %d i32.const 0 i32.store8 i32.const %d return end",
       REPLAY, OUT, OUT);
  emit("loop none");
  emit("  local.get 0 i32.const %d i32.add i32.load8_u i32.eqz if none", BOARD);
  emit("    local.get 1 i32.const %d i32.ne if none", OUT);     // a new line
  emit("      local.get 1 i32.const 10 i32.store8"
       "      local.get 1 i32.const 1 i32.add local.set 1 end");
  emit("    local.get 0 i32.const %d i32.mul i32.const %d i32.add local.set 2",
       NAME, NAMES);                                            // copy the name
  emit("    loop none"
       "      local.get 1 local.get 2 i32.load8_u local.tee 3 i32.store8"
       "      local.get 3 if none"
       "        local.get 1 i32.const 1 i32.add local.set 1"
       "        local.get 2 i32.const 1 i32.add local.set 2 br 1 end end end");
  emit("  local.get 0 i32.const 1 i32.add local.tee 0 i32.const %d i32.lt_u"
       "  br_if 0 end", width * height);
  emit("local.get 1 i32.const 0 i32.store8 i32.const %d", OUT);
}

// == section
static void section(Bytes *file, int number, Bytes *body) {
  byte(file, number);
  uleb(file, body->size);
  append(file, body->data, body->size);
  body->size = 0;                              // ready for the next section
}

static void export(Bytes *out, const char *name, int kind, int index) {
  uleb(out, strlen(name));
  append(out, name, strlen(name));
  byte(out, kind);
  uleb(out, index);
}

static void data(Bytes *out, int address, const void *bytes, size_t size) {
  byte(out, 0);                                // into memory 0, at this address:
  byte(out, 0x41); leb(out, address); byte(out, 0x0B);
  uleb(out, size);
  append(out, bytes, size);
}

// == texts
static char texts[OUT - TEXTS], names[19 * 19][NAME];
static size_t texts_size;

static void write_texts(void) {
  int cells = width * height;
  texts_size = snprintf(texts, sizeof texts,
    "api 1\nname Random %s\nabout Plays any legal move. Made by a small builder.\n"
    "game %s\nplayers Black White\nsites %d\nmoves %d", name, name, cells, cells) + 1;
  if (texts_size > 1000) fail("the name of the game is too long");
  over_text = TEXTS + texts_size;
  texts_size += sprintf(texts + texts_size, "? the game is over") + 1;
  illegal_text = TEXTS + texts_size;
  texts_size += sprintf(texts + texts_size, "? that is not a legal game") + 1;
  for (int cell = 0; cell < cells; cell++) {
    char text[40];
    int length = sprintf(text, "(%d %d)", cell % width, cell / width);
    memcpy(names[cell], text, length);         // the rest stays 0
  }
}

// == functions
static const struct { int type, locals; void (*write)(void); } functions[FUNCTIONS] = {
  [BUFFER] = {0, 0, write_buffer}, [INFO]   = {1, 0, write_info},
  [CHOOSE] = {2, 1, write_choose}, [LEGAL]  = {1, 4, write_legal},
  [DIGITS] = {1, 1, write_digits}, [RESULT] = {1, 1, write_result},
  [REPLAY] = {1, 1, write_replay},
};

// == module
static Bytes build(void) {
  enum { I32 = 0x7F, F64 = 0x7C };
  Bytes file = {0}, body = {0};
  append(&file, "\0asm\1\0\0\0", 8);

  static const unsigned char types[] = {       // 0x60, parameters, results
    3, 0x60, 1, I32, 1, I32,   0x60, 0, 1, I32,   0x60, 2, F64, I32, 1, I32 };
  append(&body, types, sizeof types);
  section(&file, 1, &body);

  uleb(&body, FUNCTIONS);                      // the type of every function
  for (int f = 0; f < FUNCTIONS; f++) uleb(&body, functions[f].type);
  section(&file, 3, &body);

  append(&body, "\1\0", 2);                    // one memory without a limit
  uleb(&body, PAGES);
  section(&file, 5, &body);

  byte(&body, 3);                              // ME, AT, FREE: variables from 0
  for (int g = 0; g < 3; g++) append(&body, "\x7F\1\x41\0\x0B", 5);
  section(&file, 6, &body);

  byte(&body, 5);
  export(&body, "memory", 2, 0);
  export(&body, "buffer", 0, BUFFER);
  export(&body, "info", 0, INFO);
  export(&body, "choose", 0, CHOOSE);
  export(&body, "legal", 0, LEGAL);
  section(&file, 7, &body);

  uleb(&body, FUNCTIONS);
  for (int f = 0; f < FUNCTIONS; f++) {
    code.size = 0;
    byte(&code, 1);                            // one group of local variables
    uleb(&code, functions[f].locals);
    byte(&code, I32);
    functions[f].write();
    emit("end");
    uleb(&body, code.size);
    append(&body, code.data, code.size);
  }
  section(&file, 10, &body);

  byte(&body, 2);
  data(&body, TEXTS, texts, texts_size);
  data(&body, NAMES, names, width * height * NAME);
  section(&file, 11, &body);
  return file;
}

// == main
static char *read_file(const char *path) {
  FILE *in = fopen(path, "rb");
  if (!in) fail("cannot open %s", path);
  Bytes text = {0};
  for (int c; (c = fgetc(in)) != EOF; ) byte(&text, c);
  byte(&text, 0);
  fclose(in);
  return (char *)text.data;
}

int main(int count, char **args) {
  if (count != 3) fail("usage: builder game.tbl player.wasm");
  input = read_file(args[1]);
  read_game(read_node());
  write_texts();                               // first: the code needs the addresses
  Bytes file = build();
  FILE *out = fopen(args[2], "wb");
  if (!out || fwrite(file.data, 1, file.size, out) != file.size || fclose(out))
    fail("cannot write %s", args[2]);
  printf("%s: %zu bytes, %d x %d board\n", args[2], file.size, width, height);
  return 0;
}
