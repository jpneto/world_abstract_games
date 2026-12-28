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
