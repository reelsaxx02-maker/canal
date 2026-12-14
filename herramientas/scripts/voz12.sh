#!/bin/bash
# voz11.sh "<nombre carpeta>" URL "s e s e ..."
SP=/tmp/claude-0/s/810355616166/scratchpad
D="/home/user/Videos explicativos/2026-12-12 · $1"
curl -sS -o "$D/voz/tomas/toma1.mp3" "$2" && ls -l "$D/voz/tomas/toma1.mp3" | awk '{print $5}'
python3 $SP/tiempos.py "$D/voz.txt" "$SP/w12_$(echo $1 | cut -c1-2).txt" "$3" && python3 $SP/hacer_timeline.py "$D" "$SP/w12_$(echo $1 | cut -c1-2).txt" 2>&1 | tail -1
