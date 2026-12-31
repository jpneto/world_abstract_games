static Node *nth(Node *list, int n) {          // member n, or NULL
  Node *node = list->first;
  while (node && n--) node = node->next;
  return node;
}

static int is(Node *node, const char *word) {
  return node && node->word && !strcmp(node->word, word);
}

static int same(Node *a, Node *b) {            // the same tree?
  if (!a || !b) return a == b;
  if (a->word || b->word) return a->word && is(b, a->word);
  for (a = a->first, b = b->first; a && b; a = a->next, b = b->next)
    if (!same(a, b)) return 0;
  return a == b;
}

static int looks_like(Node *node, const char *text) {
  const char *before = input;
  input = text;
  Node *pattern = read_node();
  input = before;
  return same(node, pattern);
}

static int number(Node *node, int least, int most) {
  char *end = "";
  long n = node && node->word ? strtol(node->word, &end, 10) : least - 1L;
  if (*end || n < least || n > most)
    fail("expected a number from %d to %d", least, most);
  return (int)n;
}
