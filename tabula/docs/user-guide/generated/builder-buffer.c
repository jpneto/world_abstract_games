static void write_buffer(void) {               // buffer(size) -> address
  emit("i32.const %d", REQUEST);
}

static void write_info(void) {                 // info() -> text
  emit("i32.const %d", TEXTS);
}
