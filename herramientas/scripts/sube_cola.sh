#!/bin/bash
# Comprime y sube los vídeos al repositorio en tandas de 8.
cd /home/user/canal
python3 -u /tmp/claude-0/s/810355616166/scratchpad/prepara_cola.py | while read -r l; do
  echo "$l"
  if [[ "$l" == OK* ]]; then
    n=$(echo "$l" | awk '{print $2}')
    if (( n % 8 == 0 )); then
      git add -A && git -c user.name="Claude" -c user.email="noreply@anthropic.com" commit -qm "Vídeos hasta el $n

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01PoE1C1DUhJfN8obq3KYhJi" && git -c push.negotiate=true push -q 2>&1 | tail -1 && echo "PUSH $n"
    fi
  fi
done
git add -A && git -c user.name="Claude" -c user.email="noreply@anthropic.com" commit -qm "Vídeos y cola de publicación

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01PoE1C1DUhJfN8obq3KYhJi"; git -c push.negotiate=true push -q 2>&1 | tail -1; echo "FIN SUBIDA"
