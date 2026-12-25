# alinea_corto.py <proyecto>: voz/fw.json + voz.txt -> voz/pal.txt
import json,sys,re,unicodedata,difflib
P=sys.argv[1]
def n(w):
    w=unicodedata.normalize('NFD',w.lower()); return re.sub(r'[^a-z0-9]','',''.join(c for c in w if unicodedata.category(c)!='Mn'))
txt=open(P+'/voz.txt').read().split(); W=[w for w in json.load(open(P+'/voz/fw.json'))['words'] if n(w['text'])]
a=[n(x) for x in txt]; b=[n(w['text']) for w in W]; T=[None]*len(txt)
for x,y,k in difflib.SequenceMatcher(None,a,b,autojunk=False).get_matching_blocks():
    for q in range(k): T[x+q]=(W[y+q]['start'],W[y+q]['end'])
q=0
while q<len(T):
    if T[q] is None:
        r=q
        while r<len(T) and T[r] is None: r+=1
        s=T[q-1][1] if q else 0.05; e=T[r][0] if r<len(T) else W[-1]['end']; tot=sum(len(a[z])+1 for z in range(q,r)); c=s
        for z in range(q,r): d=(e-s)*(len(a[z])+1)/tot; T[z]=(c,c+d*.95); c+=d
        print('hueco',txt[q:r],round(s,2),round(e,2)); q=r
    else: q+=1
open(P+'/voz/pal.txt','w').write('\n'.join(f'{w} {s:.3f} {max(e,s+.03):.3f}' for w,(s,e) in zip(txt,T)))
