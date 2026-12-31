static void line(Node *player, int length) {   // (line? player length)
  static const int directions[4][2] = {{1, 0}, {0, 1}, {1, 1}, {1, -1}};
  value(player);
  emit("local.set 0 block i32");
  for (int y = 0; y < height; y++)
    for (int x = 0; x < width; x++)
      for (int d = 0; d < 4; d++) {
        int dx = directions[d][0], dy = directions[d][1];
        int last_x = x + dx * (length - 1), last_y = y + dy * (length - 1);
        if (last_x >= width || last_y >= height || last_y < 0) continue;
        emit("block none");                    // if a cell differs, leave this block
        for (int i = 0; i < length; i++)
          emit("i32.const %d i32.load8_u local.get 0 i32.ne br_if 0",
               BOARD + x + dx * i + (y + dy * i) * width);
        emit("i32.const 1 br 1 end");          // all the same: the answer is 1
      }
  emit("i32.const 0 end");
}
