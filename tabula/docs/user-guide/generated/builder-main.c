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
