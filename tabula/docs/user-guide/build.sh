#!/bin/sh
# Checks the examples, makes the figures and the reference appendix, and writes tabula-user-guide.pdf.
# Needs node, and a LaTeX with the packages of texlive-latex-extra, -fonts-extra and -games.
# Without node, "latexmk -pdf main.tex" is enough: the generated files are kept here.
set -e
cd "$(dirname "$0")"
node tools/check.js
node tools/figures.js
node tools/reference.js
node tools/builder.js
latexmk -pdf -interaction=nonstopmode main.tex > /dev/null || { grep -A5 '^!' main.log; exit 1; }
latexmk -c > /dev/null 2>&1; rm -f main.ind main.idx main.ilg
mv main.pdf tabula-user-guide.pdf
echo "tabula-user-guide.pdf is ready"
