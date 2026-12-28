#!/bin/sh
# Builds every player in src/ to a .wasm file here. Needs clang and wasm-ld (LLVM 16 or later).
# TUNE=1 sh build.sh <folder>  makes versions for test matches, whose settings can be changed from outside.
cd "$(dirname "$0")" || exit 1
out=${1:-.}
for f in src/*.c; do
  name=$(basename "$f" .c); case $name in *_train) continue;; esac      # those run on this computer
  clang --target=wasm32 -std=c17 -O3 -Wall -Wno-incompatible-library-redeclaration -Wno-parentheses -Wno-unused-function -nostdlib -ffreestanding -ffast-math \
    -msimd128 -mbulk-memory -mnontrapping-fptoint -msign-ext ${TUNE:+-DTUNE} \
    -Wl,--no-entry -Wl,--strip-all -Wl,-z,stack-size=8388608 -o "$out/$name.wasm" "$f" || exit 1
  echo "$name.wasm: $(wc -c < "$out/$name.wasm") bytes"
done
