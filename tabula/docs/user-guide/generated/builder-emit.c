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
