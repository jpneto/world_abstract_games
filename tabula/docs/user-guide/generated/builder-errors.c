static void fail(const char *format, ...) {
  va_list args;
  va_start(args, format);
  fprintf(stderr, "builder: ");
  vfprintf(stderr, format, args);
  fprintf(stderr, "\n");
  exit(1);
}
