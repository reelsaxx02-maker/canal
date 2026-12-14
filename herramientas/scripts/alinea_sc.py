import json,sys,re,unicodedata
def n(w): 
    w=unicodedata.normalize('NFD',w.lower()); w=''.join(c for c in w if unicodedata.category(c)!='Mn')
    return re.sub(r'[^a-z0-9ñ]','',w)
txt=open(sys.argv[1],encoding='utf-8').read().split()
d=json.load(open(sys.argv[2])); sc=d['words'] if isinstance(d,dict) else d
sc=[dict(w) for w in sc if w.get('type','word')=='word']
m=[]
for w in sc:
    if m and re.fullmatch(r'[0-9][0-9.,]*',m[-1]['text'].rstrip('.,')) and re.fullmatch(r'[0-9][0-9.,]*',w['text']): m[-1]['text']+=w['text']; m[-1]['end']=w['end']
    elif m and w['text'] in ('a.','C.','C.,','d.','a. C.'): m[-1]['text']+=w['text']; m[-1]['end']=w['end']
    else: m.append(w)
sc=m
out=[];i=0;j=0
while i<len(txt):
    if j>=len(sc): raise SystemExit(f'sobran palabras en {i}: {txt[i:]}')
    w=sc[j]
    if n(txt[i])==n(w['text']): out.append((w['start'],w['end'])); i+=1; j+=1; continue
    # bloque: avanzar en guion hasta coincidir con sc[j+1]
    nxt=n(sc[j+1]['text']) if j+1<len(sc) else None
    k=i
    while k<len(txt) and (nxt is None or n(txt[k])!=nxt): k+=1
    if k==i: raise SystemExit(f'no cuadra en {i} {txt[i]} vs {w["text"]}')
    cnt=k-i; s,e=w['start'],w['end']; d_=(e-s)/cnt
    for q in range(cnt): out.append((round(s+q*d_,3),round(s+(q+1)*d_-0.02,3)))
    i=k; j+=1
print(' '.join(f'{a} {b}' for a,b in out))
