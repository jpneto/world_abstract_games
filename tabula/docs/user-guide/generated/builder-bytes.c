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
