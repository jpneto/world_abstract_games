// digits() -> the next whole number of the request; it moves AT behind it
static void write_digits(void) {
  emit("block none loop none"                           // skip what is no digit
       "  global.get %d i32.load8_u i32.const 48 i32.sub i32.const 10 i32.lt_u"
       "  br_if 1"
       "  global.get %d i32.const 1 i32.add global.set %d"
       "  br 0 end end", AT, AT, AT);
  emit("loop none"                                      // local 0 = 10 * local 0 + digit
       "  local.get 0 i32.const 10 i32.mul"
       "  global.get %d i32.load8_u i32.const 48 i32.sub i32.add local.set 0"
       "  global.get %d i32.const 1 i32.add global.set %d"
       "  global.get %d i32.load8_u i32.const 48 i32.sub i32.const 10 i32.lt_u"
       "  br_if 0 end"
       "  local.get 0", AT, AT, AT, AT);
}
