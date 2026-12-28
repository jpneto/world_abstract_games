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
