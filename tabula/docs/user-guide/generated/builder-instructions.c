enum { NOTHING, INDEX, NUMBER, BLOCK, MEMORY, FILL };    // what follows the code

static const struct { const char *name; int code, extra; } instructions[] = {
  {"block", 0x02, BLOCK},         {"loop", 0x03, BLOCK},
  {"if", 0x04, BLOCK},            {"else", 0x05, NOTHING},
  {"end", 0x0B, NOTHING},         {"br", 0x0C, INDEX},
  {"br_if", 0x0D, INDEX},         {"return", 0x0F, NOTHING},
  {"call", 0x10, INDEX},          {"local.get", 0x20, INDEX},
  {"local.set", 0x21, INDEX},     {"local.tee", 0x22, INDEX},
  {"global.get", 0x23, INDEX},    {"global.set", 0x24, INDEX},
  {"i32.load8_u", 0x2D, MEMORY},  {"i32.store8", 0x3A, MEMORY},
  {"i32.const", 0x41, NUMBER},    {"i32.eqz", 0x45, NOTHING},
  {"i32.eq", 0x46, NOTHING},      {"i32.ne", 0x47, NOTHING},
  {"i32.lt_u", 0x49, NOTHING},    {"i32.ge_u", 0x4F, NOTHING},
  {"i32.add", 0x6A, NOTHING},     {"i32.sub", 0x6B, NOTHING},
  {"i32.mul", 0x6C, NOTHING},     {"i32.rem_u", 0x70, NOTHING},
  {"i32.and", 0x71, NOTHING},     {"i32.or", 0x72, NOTHING},
  {"i32.shr_u", 0x76, NOTHING},   {"memory.fill", 0xFC, FILL},
};
