#!/bin/sh
# Runs tools/Tool.java.  LUDII: Ludii-1.3.14.jar (from ludii.games).  sh run.sh jobs.json answers.json
unset JAVA_TOOL_OPTIONS _JAVA_OPTIONS
here="$(cd "$(dirname "$0")" && pwd)"
[ -n "$LUDII" ] || { echo "Set LUDII to the path of the Ludii jar file" >&2; exit 1; }
[ -f "$here/classes/Tool.class" ] || javac -nowarn -d "$here/classes" -cp "$LUDII" "$here/Tool.java" || exit 1
exec java -Xmx3g -Djava.awt.headless=true -cp "$here/classes:$LUDII" Tool "$@"
