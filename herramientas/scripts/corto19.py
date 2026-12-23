"""corto19.py <proyecto> <titulo> <titular_html> <body.js> <calls.json> [fondo] [defs_extra]"""
import sys, json
P, tit, titular, body, calls = sys.argv[1:6]
fondo = sys.argv[6] if len(sys.argv) > 6 else '#08101C'
extra = open(sys.argv[7]).read() if len(sys.argv) > 7 else ''
T = '/home/user/canal/herramientas/plantillas/corto-D15/escena.html'
s = open(T, encoding='utf-8').read()
style = s[s.index('<style>'):s.index('</style>') + 8].replace('#08101C', fondo)
cs = ''.join(f'  <div id="{i}" class="callout"><span class="dot" style="background:{c};color:{c}"></span><div><small>{k}</small>{t}</div></div>\n' for i, c, k, t in json.load(open(calls)))
html = f'''<!doctype html>
<html lang="es"><head><meta charset="utf-8"><title>{tit}</title>
<link rel="stylesheet" href="motor/explica.css">
<script src="voz/timeline.js"></script>
<script src="motor/explica.js"></script>
<script src="motor/materiales.js"></script>
<script src="bolt.js"></script><script src="kit.js"></script>
{style}</head>
<body><div id="lienzo">
  <svg id="mundo-svg" viewBox="0 0 1080 1920"><defs>
      <radialGradient id="g-fondo" cx=".5" cy=".35" r=".75"><stop offset="0" stop-color="#141C26"/><stop offset="1" stop-color="#030508"/></radialGradient>
      <radialGradient id="g-halo"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".55"/><stop offset="1" stop-color="#FFE9A8" stop-opacity="0"/></radialGradient>
      <g id="persona"><circle cx="0" cy="-70" r="18" fill="#C8B49A"/><path d="M-20 -48 Q0 -56 20 -48 L24 0 L-24 0 Z" fill="#8A6A4A"/></g>
{extra}
    </defs>
    <g id="cam"><g id="contenido">
      <rect id="bg" x="-1500" y="-1500" width="16500" height="5000" fill="url(#g-fondo)"/>
      <g id="motas"></g>
    </g></g></svg>
  <div id="titular" class="titular" style="top:110px;font-size:76px;text-shadow:0 8px 30px rgba(0,0,0,.65)">{titular}</div>
{cs}  <div id="subs"></div><div id="barraP" class="progreso"></div>
</div>
<script>
{open(body, encoding='utf-8').read()}
</script>
</body></html>
'''
open(P + '/escena.html', 'w', encoding='utf-8').write(html); print('ok')
