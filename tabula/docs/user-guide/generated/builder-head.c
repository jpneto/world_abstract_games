/* A small builder: it reads the script of a game like Tic-tac-toe and writes a
   WebAssembly file with a computer player that plays at random.

       cc -o builder builder.c
       ./builder tic-tac-toe.tbl tic-tac-toe.wasm

   The user guide of Tabula explains it piece by piece, in Appendix D. */
#include <ctype.h>
#include <stdarg.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
