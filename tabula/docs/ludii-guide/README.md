# The Ludii Language: an unofficial user guide

`ludii-user-guide.pdf` is the guide. It was written and checked against Ludii 1.3.14.

| Folder | Contents |
| --- | --- |
| `games/` | the complete games of the guide; load one in Ludii with File, Load Game from File |
| `player/` | the computer player of Appendix D, and a program that plays it against Ludii's random player |
| `chapters/`, `figures/`, `generated/`, `*.tex` | the LaTeX sources; `latexmk -pdf main.tex` makes the PDF |
| `tools/` | the scripts that run all examples through Ludii and draw the figures; `build.sh` uses them |

`LUDII=/path/to/Ludii-1.3.14.jar sh build.sh` checks everything and builds the PDF. It needs Java, Python 3 and LaTeX.
`tools/compare.js` and `tools/compare-jobs.js` made the comparison with Tabula; they need Tabula's `engine/` folder.
