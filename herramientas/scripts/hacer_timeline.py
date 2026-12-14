import sys, pathlib
sys.path.insert(0, str(pathlib.Path.home() / '.claude/skills/videos-explicativos-claude/scripts'))
import voz
proy = pathlib.Path(sys.argv[1]); pal = []
for ln in pathlib.Path(sys.argv[2]).read_text(encoding='utf-8').splitlines():
    w, s, e = ln.rsplit(' ', 2); pal.append({'w': w, 's': float(s), 'e': float(e)})
txt = (proy / 'voz.txt').read_text(encoding='utf-8').split()
assert [p['w'] for p in pal] == txt, 'las palabras no coinciden con voz.txt'
voz.guardar(proy, pal, proy / 'voz/tomas/toma1.mp3', 'elevenlabs v4 (tiempos del conector)')
