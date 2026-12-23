"""Comprime los vídeos terminados al repositorio canal y mantiene cola.json.
Uso: python3 prepara_cola.py   (añade los que falten; no toca los ya publicados)"""
import re
import json, os, re, subprocess, unicodedata
from pathlib import Path

BASE = Path('/home/user/Videos explicativos')
REPO = Path('/home/user/canal')
VID = REPO / 'videos'
COLA = REPO / 'cola.json'
RAW = 'https://raw.githubusercontent.com/reelsaxx02-maker/canal/main/videos/'
VID.mkdir(parents=True, exist_ok=True)

def slug(s):
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')

cola = json.loads(COLA.read_text()) if COLA.exists() else {'videos': []}
hechos = {v['carpeta'] for v in cola['videos']}
dirs = sorted(d for d in BASE.iterdir() if (d / 'resultados/video-final.mp4').exists() and (d / 'leyenda.txt').exists())
for d in dirs:
    if d.name in hechos or (d / 'sin_cola').exists():   # sin_cola: versión nueva de un vídeo que ya está en la cola
        continue
    n = len(cola['videos']) + 1
    nombre = f'{n:03d}-{slug(d.name.split(" · ", 1)[-1])}.mp4'
    dst = VID / nombre
    largo = bool(re.search(r' · [GEHIJKLM]\d\d ', d.name))   # episodios largos horizontales (G=Génesis, E=Éxodo, ...)
    q = ['-crf', '27', '-maxrate', '1900k', '-bufsize', '3800k'] if largo else ['-crf', '21', '-maxrate', '6M', '-bufsize', '12M']
    if not dst.exists():
        subprocess.run(['nice', '-n', '10', 'ffmpeg', '-y', '-v', 'error', '-i', str(d / 'resultados/video-final.mp4'),
                        '-c:v', 'libx264', '-preset', 'veryfast'] + q + [
                        '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', str(dst)], check=True)
    ley = (d / 'leyenda.txt').read_text(encoding='utf-8').strip()
    _keep, _tags = [], []
    for _l in ley.split('\n'):
        _f = re.findall(r'#\w+', _l)
        if _f and re.sub(r'#\w+', '', _l).strip() == '': _tags += _f
        else: _keep.append(_l)
    _tags = [x for x in _tags if x.lower() not in ('#fyp', '#shorts', '#aprendeentiktok')][:4]
    ley = '\n'.join(_keep).rstrip() + '\n\n' + ' '.join(['#fyp'] + _tags)
    titulo = ley.splitlines()[0].strip()
    if largo: ley = (d / 'leyenda.txt').read_text(encoding='utf-8').strip()   # descripción completa con capítulos
    cola['videos'].append({'n': n, 'carpeta': d.name, 'archivo': nombre, 'url': RAW + nombre,
                           'titulo': titulo, 'leyenda': ley, 'estado': 'pendiente',
                           'youtube': None, 'instagram': 'omitido: episodio largo' if largo else None, 'tiktok': None,
                           'facebook': None, 'fecha': None, **({'largo': True} if largo else {})})
    COLA.write_text(json.dumps(cola, ensure_ascii=False, indent=1), encoding='utf-8')
    print('OK', n, nombre, os.path.getsize(dst) // 1048576, 'MB', flush=True)
print('TOTAL', len(cola['videos']))
