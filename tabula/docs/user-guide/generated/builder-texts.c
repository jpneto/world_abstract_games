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
