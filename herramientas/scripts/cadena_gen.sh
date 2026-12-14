#!/bin/bash
V="/home/user/Videos explicativos"; SP=/tmp/claude-0/s/810355616166/scratchpad
while pgrep -f "render-h.mjs . video" >/dev/null; do sleep 5; done
for e in "G06 Génesis Abraham:g06" "G07 Génesis Sodoma y Gomorra:g07" "G08 Génesis Isaac:g08" "G09 Génesis Jacob y Esaú:g09" "G10 Génesis José:g10"; do
  n="${e%%:*}"; k="${e##*:}"; D="$V/2026-12-12 · $n"
  echo "EMPIEZA $k $(date +%H:%M)" >> $SP/cadena_gen.log
  (cd "$D" && node ../_horizontal/render-h.mjs . video --calidad final --fps 30 --mb 2 > $SP/render_$k.log 2>&1)
  echo "TERMINA $k $(date +%H:%M) codigo $?" >> $SP/cadena_gen.log
done
echo "FIN" >> $SP/cadena_gen.log
