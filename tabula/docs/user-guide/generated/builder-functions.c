static const struct { int type, locals; void (*write)(void); } functions[FUNCTIONS] = {
  [BUFFER] = {0, 0, write_buffer}, [INFO]   = {1, 0, write_info},
  [CHOOSE] = {2, 1, write_choose}, [LEGAL]  = {1, 4, write_legal},
  [DIGITS] = {1, 1, write_digits}, [RESULT] = {1, 1, write_result},
  [REPLAY] = {1, 1, write_replay},
};
