#!/bin/sh
# Checks the examples, makes the figures and the reference appendix, and writes ludii-user-guide.pdf.
# Needs Java, Python 3, and a LaTeX with the packages of texlive-latex-extra, -fonts-extra and -games;
# LUDII must hold the path of the Ludii jar file (https://ludii.games/download.php).
# Without Java, "latexmk -pdf main.tex" is enough: the generated files are kept here.
set -e
cd "$(dirname "$0")"
python3 tools/check.py
python3 tools/figures.py
python3 tools/reference.py
latexmk -pdf -interaction=nonstopmode main.tex > /dev/null || { grep -A5 '^!' main.log; exit 1; }
latexmk -c > /dev/null 2>&1; rm -f main.ind main.idx main.ilg
mv main.pdf ludii-user-guide.pdf
echo "ludii-user-guide.pdf is ready"
