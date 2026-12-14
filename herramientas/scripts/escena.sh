#!/bin/bash
SP=/tmp/claude-0/s/810355616166/scratchpad
D="$1"; T="$2"
cp $SP/kit.js "$D/kit.js"
sed "s#<title>Por qué el mar es salado</title>#<title>$T</title>#; s#<script src=\"bolt.js\"></script>#<script src=\"bolt.js\"></script><script src=\"kit.js\"></script>#" $SP/head.html > "$D/escena.html"
cat >> "$D/escena.html"
cd "$D"; S=~/.claude/skills/videos-explicativos-claude
node $S/scripts/render.mjs . comprobar 2>&1 | tail -2; node $S/scripts/render.mjs . hoja 18 2>&1 | tail -1
