# alinea_viva.py <proyecto> : textos en voz2/parteN.txt (con ¡!), whisper en fwN.json -> voz/wN.json con una entrada por palabra del guion
import json,sys,re,unicodedata,difflib,os
P,SP=sys.argv[1],sys.argv[2]
def n(w):
    w=unicodedata.normalize('NFD',w.lower()); return re.sub(r'[^a-z0-9]','',''.join(c for c in w if unicodedata.category(c)!='Mn'))
todo=[]
for i in (1,2,3):
    txt=open(f'{P}/voz2/parte{i}.txt',encoding='utf-8').read().split(); W=[w for w in json.load(open(f'{SP}/fw{i}.json'))['words'] if n(w['text'])]
    a=[n(x) for x in txt]; b=[n(w['text']) for w in W]; T=[None]*len(txt)
    for x,y,k in difflib.SequenceMatcher(None,a,b,autojunk=False).get_matching_blocks():
        for q in range(k): T[x+q]=(W[y+q]['start'],W[y+q]['end'])
    sin=sum(t is None for t in T); q=0; huecos=[]
    while q<len(T):
        if T[q] is None:
            r=q
            while r<len(T) and T[r] is None: r+=1
            s=T[q-1][1] if q else 0.05; e=T[r][0] if r<len(T) else W[-1]['end']
            tot=sum(len(a[z])+1 for z in range(q,r)); c=s
            for z in range(q,r): d=(e-s)*(len(a[z])+1)/tot; T[z]=(round(c,3),round(c+d*.95,3)); c+=d
            huecos.append((' '.join(txt[q:r]),round(e-s,2))); q=r
        else: q+=1
    print(i,len(txt),'sin casar',sin,huecos)
    json.dump({'words':[{'text':t,'type':'word','start':s,'end':max(e,s+.03)} for t,(s,e) in zip(txt,T)]},open(f'{P}/voz/w{i}.json','w'),ensure_ascii=False)
    todo+=txt
open(f'{P}/voz.txt','w',encoding='utf-8').write(' '.join(todo)+'\n'); print(len(todo))
