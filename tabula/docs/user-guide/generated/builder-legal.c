static void write_legal(void) {                // legal() -> text
  emit("i32.const %d local.set 1", OUT);       // local 0: the cell, local 1: the end
  emit("call %d if none i32.const %d i32.const 0 i32.store8 i32.const %d return end",
       REPLAY, OUT, OUT);
  emit("loop none");
  emit("  local.get 0 i32.const %d i32.add i32.load8_u i32.eqz if none", BOARD);
  emit("    local.get 1 i32.const %d i32.ne if none", OUT);     // a new line
  emit("      local.get 1 i32.const 10 i32.store8"
       "      local.get 1 i32.const 1 i32.add local.set 1 end");
  emit("    local.get 0 i32.const %d i32.mul i32.const %d i32.add local.set 2",
       NAME, NAMES);                                            // copy the name
  emit("    loop none"
       "      local.get 1 local.get 2 i32.load8_u local.tee 3 i32.store8"
       "      local.get 3 if none"
       "        local.get 1 i32.const 1 i32.add local.set 1"
       "        local.get 2 i32.const 1 i32.add local.set 2 br 1 end end end");
  emit("  local.get 0 i32.const 1 i32.add local.tee 0 i32.const %d i32.lt_u"
       "  br_if 0 end", width * height);
  emit("local.get 1 i32.const 0 i32.store8 i32.const %d", OUT);
}
