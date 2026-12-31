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
