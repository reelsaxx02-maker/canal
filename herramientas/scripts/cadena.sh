#!/bin/bash
SK=~/.claude/skills/videos-explicativos-claude/scripts/render.mjs
LOG=/tmp/claude-0/s/810355616166/scratchpad
while kill -0 2661 2>/dev/null; do sleep 10; done
for v in "huella del móvil" "crujir los nudillos" "sal y hielo"; do
  cd "/home/user/Videos explicativos/2026-12-10 · $v"
  echo "INICIO $v $(date +%H:%M)" >> $LOG/cadena.log
  node $SK . video --calidad final --mb 3 > "$LOG/render-$v.log" 2>&1
  echo "FIN $v $(date +%H:%M) $(tail -2 "$LOG/render-$v.log" | tr '\n' ' ')" >> $LOG/cadena.log
done
