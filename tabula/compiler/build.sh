#!/bin/sh
# Makes tabulac.c, the compiler as one file, after a change in compiler/src, players/src, lib/ or games/.
# This needs clang and wasm-ld (LLVM 16 or later) and node. To use tabulac.c, any C compiler is enough: cc -O2 -o tabulac tabulac.c
cd "$(dirname "$0")" || exit 1
common=$(mktemp) || exit 1
export_list="embedded scratch kept_value site_slots code_list site_value site_words forgets __heap_base"
clang --target=wasm32 -std=c17 -O3 -Wall -Wno-parentheses -Wno-unused-function -nostdlib -ffreestanding -ffast-math \
  -msimd128 -mbulk-memory -mnontrapping-fptoint -msign-ext -DCOMPILED \
  -Wl,--no-entry -Wl,--strip-all -Wl,-z,stack-size=8388608 -Wl,--export-table,--growable-table $(for e in $export_list; do printf ' -Wl,--export=%s' "$e"; done) \
  -o "$common" ../players/src/general.c && node src/one_file.js "$common" tabulac.c && echo "tabulac.c: $(wc -c < tabulac.c) bytes"
rm -f "$common"
