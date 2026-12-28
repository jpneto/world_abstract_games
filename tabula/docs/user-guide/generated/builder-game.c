static const char *name;                       // of the game
static int width, height, uses_lines;
static Node *end_rule;

static void read_game(Node *game) {
  int placing = 0, empty_board = 0;
  if (!is(nth(game, 0), "game") || !nth(game, 1) || !nth(game, 1)->word)
    fail("the script must begin with (game name ...)");
  name = nth(game, 1)->word;
  for (Node *clause = nth(game, 2); clause; clause = clause->next) {
    Node *head = nth(clause, 0), *body = nth(clause, 1);
    if (is(head, "board") && is(body, "square") && nth(clause, 2)
        && is(nth(nth(clause, 2), 0), "rect")) {
      width = number(nth(nth(clause, 2), 1), 1, 19);
      height = number(nth(nth(clause, 2), 2), 1, 19);
    }
    else if (looks_like(clause, "(use lines)")) uses_lines = 1;
    else if (is(head, "state") && body && is(nth(body, 0), "at")
             && nth(body, 1) && is(nth(nth(body, 1), 1), "sites")
             && is(nth(clause, 2), "empty")) empty_board = 1;
    else if (looks_like(clause, "(move (place me empties))")) placing = 1;
    else if (is(head, "end") && body && !body->next) end_rule = body;
    else refuse(clause);
  }
  if (!width || !empty_board || !placing || !end_rule)
    fail("the game needs a board, an empty (at ...), a move and an end");
}
