static void truth(Node *e) {                   // leaves 1 or 0 on the stack
  Node *a = nth(e, 1), *b = nth(e, 2), *c = nth(e, 3);
  if (is(e, "true"))        emit("i32.const 1");
  else if (is(e, "false"))  emit("i32.const 0");
  else if (looks_like(e, "(null? empties)")) emit("global.get %d i32.eqz", FREE);
  else if (is(e->first, "not") && a && !b) {
    truth(a);
    emit("i32.eqz");
  }
  else if ((is(e->first, "and") || is(e->first, "or")) && a) {
    truth(a);
    for (Node *part = b; part; part = part->next) {
      truth(part);
      emit(is(e->first, "and") ? "i32.and" : "i32.or");
    }
  }
  else if (is(e->first, "line?") && uses_lines && b && !c)
    line(a, number(b, 1, 19));
  else refuse(e);
}
