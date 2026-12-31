typedef struct Node Node;
struct Node {
  char *word;           // the word, or NULL if this is a list
  Node *first, *next;   // the first member of a list; the neighbour to the right
};
