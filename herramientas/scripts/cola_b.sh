#!/bin/bash
# Cola de la tanda Biblia: renderiza cada proyecto cuando tiene su marcador listo
SK=~/.claude/skills/videos-explicativos-claude/scripts/render.mjs
LOG=/tmp/claude-0/s/810355616166/scratchpad
for v in "$@"; do
  P="/home/user/Videos explicativos/2026-12-11 · $v"
  until [ -f "$P/listo" ]; do sleep 10; done
  cd "$P"
  echo "INICIO $v $(date +%H:%M)" >> $LOG/cadena.log
  node $SK . video --calidad final --mb 3 > "$LOG/render-$v.log" 2>&1
  echo "FIN $v $(date +%H:%M) $(tail -2 "$LOG/render-$v.log" | tr '\n' ' ')" >> $LOG/cadena.log
done
