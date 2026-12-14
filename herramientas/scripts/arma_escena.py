"""Arma escena.html: cabecera del episodio base + defs extra + rótulos + titular + cuerpo.
Uso: python3 arma_escena.py <base_escena.html> <destino> <cuerpo.js> <spec.json>
spec: {"defs": "<g ...>...", "calls": [[id, color, pequeño, texto], ...], "titular": "html"}"""
import sys, re, json
src, dst, body, spec = sys.argv[1:5]
s = open(src, encoding='utf-8').read(); sp = json.load(open(spec, encoding='utf-8'))
head = s[:s.index('<script>\nX.listo')]
if sp.get('defs'): head = head.replace('    </defs>', sp['defs'] + '\n    </defs>', 1)
head = '\n'.join(l for l in head.split('\n') if not re.match(r'\s*<div id="c[A-Z]', l))
calls = ''.join(f'  <div id="{i}" class="callout"><span class="dot" style="background:{c};color:{c}"></span><div><small>{k}</small>{t}</div></div>\n' for i, c, k, t in sp['calls'])
i = head.index('  <div id="titular"'); head = head[:i] + calls + head[i:]
head = re.sub(r'(<div id="titular"[^>]*>).*?</div>', lambda m: m.group(1) + sp['titular'] + '</div>', head, count=1)
open(dst, 'w', encoding='utf-8').write(head + '<script>\n' + open(body).read() + '\n</script>\n</body></html>\n')
print('ok', dst)
