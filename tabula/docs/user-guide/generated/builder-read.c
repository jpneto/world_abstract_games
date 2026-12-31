static const char *input;                      // what is still to be read

static void skip_blanks(void) {                // and comments
  while (isspace((unsigned char)*input) || *input == ';')
    if (*input == ';') input += strcspn(input, "\n");
    else input++;
}

static Node *read_node(void) {
  Node *node = calloc(1, sizeof(Node));
  skip_blanks();
  if (*input == '(') {
    Node **end = &node->first;                 // where the next member goes
    for (input++, skip_blanks(); *input != ')'; skip_blanks()) {
      if (!*input) fail("a ( is never closed");
      *end = read_node();
      end = &(*end)->next;
    }
    input++;
  } else {
    size_t length = strcspn(input, " \t\r\n();");
    if (!length) fail("a word or a ( is missing");
    node->word = calloc(length + 1, 1);
    memcpy(node->word, input, length);
    input += length;
  }
  return node;
}
