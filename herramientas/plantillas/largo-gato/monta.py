import json,re
O='/home/user/Videos explicativos/2026-12-24 · L04 Tu coche por dentro/escena.html'
s=open(O,encoding='utf-8').read(); c=open('voz2/cuerpo.js',encoding='utf-8').read()
SCN=json.load(open('voz2/escenas.json')); W=open('voz.txt',encoding='utf-8').read().split()
s=s.replace('<title>Tu coche por dentro','<title>Tu gato por dentro').replace('Tu coche<br><em>por dentro','Tu gato<br><em>por dentro')
s=re.sub(r'  const SCN = \[.*?\];\n','',s)
i=s.index('  // 0 · explosiones'); j=s.index('  // ===== cámara')
s=s[:i]+f'  const SCN = {SCN};\n'+c+'\n'+s[j:]
g=[SCN[0]]+[k for k,x in enumerate(W) if '!' in x or x in('siete',)]
s=re.sub(r'const GOLPES = \[.*?\];',f'const GOLPES = {g};',s)
cl=[]
for a,b in zip(SCN,SCN[1:]+[len(W)]):
    L=sorted(W[a:b],key=lambda x:-len(x)); cl+=L[:1]+[x for x in W[a:b] if '!' in x]
s=re.sub(r'claves: \[.*?\],',lambda m:'claves: '+json.dumps(sorted(set(cl)),ensure_ascii=False)+',',s,count=1,flags=re.S)
s=s.replace('const FIN = w(684);',f'const FIN = w({SCN[-1]});').replace('adios: w(693)',f'adios: w({len(W)-2})').replace('titular: [0, w(13) - 0.2]',f'titular: [0, w({[k for k,x in enumerate(W) if "saltar" in x][0]}) - 0.35]')
open('escena.html','w',encoding='utf-8').write(s); print(len(W),len(SCN))
