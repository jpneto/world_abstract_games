static void truth(Node *e);                    // the next piece
static void line(Node *player, int length);    // and the one after it

static void value(Node *e) {                   // leaves the value of e on the stack
  Node *a = nth(e, 1), *b = nth(e, 2), *c = nth(e, 3);
  if (is(e, "none"))        emit("i32.const %d", NONE);
  else if (is(e, "Black"))  emit("i32.const %d", BLACK);
  else if (is(e, "White"))  emit("i32.const %d", WHITE);
  else if (is(e, ":draw"))  emit("i32.const %d", DRAW);
  else if (is(e, "me"))     emit("global.get %d", ME);
  else if (is(e, "opp"))    emit("i32.const 3 global.get %d i32.sub", ME);
  else if (is(e->first, "if") && c && !c->next) {
    truth(a);
    emit("if i32");
    value(b);
    emit("else");
    value(c);
    emit("end");
  }
  else if (is(e->first, "when") && b && !c) {
    truth(a);
    emit("if i32");
    value(b);
    emit("else i32.const %d end", NONE);
  }
  else if (is(e->first, "cond") && a) {        // a chain of ifs
    int open = 0;
    for (Node *branch = a; branch; branch = branch->next, open++) {
      if (!nth(branch, 1) || nth(branch, 2)) refuse(e);
      truth(nth(branch, 0));
      emit("if i32");
      value(nth(branch, 1));
      emit("else");
    }
    emit("i32.const %d", NONE);
    while (open--) emit("end");
  }
  else refuse(e);
}
