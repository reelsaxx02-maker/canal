import sys,re,glob
P,body,tit,hue=sys.argv[1],sys.argv[2],sys.argv[3],sys.argv[4]=='1'
s=open(glob.glob('/home/user/Videos explicativos/*JUEGO01*/escena.html')[0]).read()
if not hue: s=s.replace('<script src="voz/huecos.js"></script>','')
s=re.sub(r'<title>.*?</title>',f'<title>{tit}</title>',s)
a=s.index("const H = window.HUECOS"); b=s.index("// subtítulos arriba")
s=s[:a]+open(body).read()+s[b:]
if not hue: s=s.replace("j < 0 || H.some(([a, b]) => t > a + .1 && t < b - .05) ?","j < 0 ?")
s=s.replace("const { persona,","const { gato, perro, persona,")
open(P+'/escena.html','w').write(s)
