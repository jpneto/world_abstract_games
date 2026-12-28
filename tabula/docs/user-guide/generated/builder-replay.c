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
