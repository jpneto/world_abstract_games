static void show(Node *node, FILE *out) {      // write a tree as text again
  if (node->word) { fprintf(out, "%s", node->word); return; }
  fprintf(out, "(");
  for (Node *part = node->first; part; part = part->next) {
    show(part, out);
    if (part->next) fprintf(out, " ");
  }
  fprintf(out, ")");
}

static void refuse(Node *node) {
  fprintf(stderr, "builder: I don't know how to translate ");
  show(node, stderr);
  fprintf(stderr, "\n");
  exit(1);
}
