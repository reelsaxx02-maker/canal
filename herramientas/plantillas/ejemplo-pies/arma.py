import re
s=open('escena.html').read()
s=re.sub(r'<title>.*?</title>','<title>Pies</title>',s)
if 'piezas.js' not in s: s=s.replace('<script src="reparto.js"></script>','<script src="reparto.js"></script><script src="piezas.js"></script>')
a=s.index('const { gato') if 'const { gato' in s else None
if a: s=s[:a]+s[s.index('const bolt ='):]
a=s.index('// reparto propio'); b=s.index('// subtítulos arriba')
s=s[:a]+'// reparto propio\n'+open('cuerpo.js').read()+s[b:]
open('escena.html','w').write(s)
