# linea.py · trocea las 7 locuciones por frases, las coloca y escribe voz/voz.wav, voz/timeline.js y voz/plan.js
import json,re,subprocess,sys,os,numpy as np,wave
import guion as G
SR=48000
T='/root/.claude/projects/-home-user/90406973-fe62-56a7-ab6a-de340e62d97b.jsonl'
if not os.path.exists('voz/palabras.json'):
    M={}
    def busca(o):
        if isinstance(o,dict):
            if o.get('words') and o.get('master_url'): M[o['prompt']]=(o['words'],o['master_url'])
            for v in o.values(): busca(v)
        elif isinstance(o,list): [busca(v) for v in o]
        elif isinstance(o,str) and '"words"' in o and o.lstrip().startswith('{'):
            try: busca(json.loads(o))
            except Exception: pass
    for l in open(T):
        if 'generation_links' in l and 'words' in l and 'fs7JQe7U82lR7ggzIvvZ' in l:
            try: busca(json.loads(l))
            except Exception: pass
    R=[]
    for i,t in enumerate(G.trozos):
        w,u=M[' '.join(t)]; f=f'voz/tomas/t{i}.mp3'
        if not os.path.exists(f): subprocess.run(['curl','-sS','-o',f,u],check=True)
        R.append(w)
    json.dump(R,open('voz/palabras.json','w'),ensure_ascii=False)
R=json.load(open('voz/palabras.json'))
def pcm(i): return np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',f'voz/tomas/t{i}.mp3','-ar',str(SR),'-ac','1','-f','f32le','-']),np.float32).copy()
SEG=[]   # por trozo: lista de (audio, [palabras relativas])
for i,t in enumerate(G.trozos):
    a=pcm(i); W=R[i]; k=0; B=[]
    for s in t: n=len(s.split()); B.append((k,k+n)); k+=n
    assert k==len(W),(i,k,len(W))
    def corte(x):  # punto más silencioso cerca del límite
        m0=int(max(0,x-.13)*SR); m1=int((x+.07)*SR); v=np.convolve(a[m0:m1]**2,np.ones(480)/480,'same'); return m0+int(np.argmin(v))
    C=[0]+[corte(W[b0]['start']) for b0,_ in B[1:]]+[len(a)]; o=[]
    for j,(b0,b1) in enumerate(B):
        x=a[C[j]:C[j+1]].copy(); 
        on=np.where(np.abs(x)>.012)[0]; ini=max(0,on[0]-900); fin=min(len(x),on[-1]+2400); x=x[ini:fin]
        n=min(400,len(x)//4); x[:n]*=np.linspace(0,1,n); x[-n*3:]*=np.linspace(1,0,n*3)
        d=(C[j]+ini)/SR
        o.append((x,[dict(w=w['text'],s=w['start']-d,e=w['end']-d) for w in W[b0:b1] if not w['text'].startswith('[')]))
    SEG.append(o)
t=0.0; P=[]; PAL=[]; pista=[]
def voz(seg,a):
    x,w=seg; pista.append((a,x)); PAL.extend(dict(w=q['w'],s=round(max(0,a+q['s']),3),e=round(a+q['e'],3)) for q in w); return a+len(x)/SR
def add(tipo,a,b,**k): P.append(dict(tipo=tipo,a=round(a,3),b=round(b,3),**{x:(round(y,3) if isinstance(y,float) else y) for x,y in k.items()}))
s=SEG[0]; e1=voz(s[0],.05); e2=voz(s[1],e1+.25); e3=voz(s[2],e2+.15); t=e3+.5; add('intro',0,t,r=e1+.2,l=e2+.1)
def pregunta(w,q,sp,sr,nop,seg,min_r=5.5):
    global t
    a=t; vp=a+.4; ep=voz(sp,vp); op=ep+.05; t0=op+.42*nop+.9; t1=t0+seg; va=t1+.12; ea=voz(sr,va); b=max(t1+min_r,ea+2.5)
    add('preg',a,b,m=w,q=q,vp=vp,ep=ep,op=op,t0=t0,t1=t1,va=va,ea=ea); t=b
n=0
for w,(nom,_,sg,qs) in enumerate(G.M):
    a=t; e=voz(SEG[w+1][0],a+.25); t=max(a+4.6,e+.6); add('carta',a,t,m=w)
    for j,q in enumerate(qs): pregunta(w,j,SEG[w+1][1+2*j],SEG[w+1][2+2*j],len(q[1]),sg)
    if w<4:
        a=t; e=voz(SEG[0][3],a+.3); t0=e+.1; t1=t0+6; t=t1+2.6; add('prueba',a,t,m=w,t0=t0,t1=t1)
    a=t; t=a+3.4; add('marca',a,t,m=w)
S=SEG[6]; a=t; e=voz(S[0],a+.3); t=e+.6; add('cartajefe',a,t); pregunta(5,0,S[1],S[2],4,10,7.5)
a=t; e=voz(S[3],a+.3); c=e+2.6; f=voz(S[4],c); t=f+1.6; add('fin',a,t,c=c)
DUR=t
y=np.zeros(int((DUR+.5)*SR),np.float32)
for a,x in pista: i=int(a*SR); y[i:i+len(x)]+=x
w=wave.open('voz/voz.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(y,-1,1)*32767).astype('<i2').tobytes()); w.close()
open('voz/timeline.js','w').write('window.TIMELINE='+json.dumps(dict(palabras=PAL,dur=round(DUR-.8,3)),ensure_ascii=False))
json.dump(P,open('voz/plan.json','w')); open('voz/plan.js','w').write('window.PLAN='+json.dumps(P)+';window.DATOS='+open('datos.json').read())
print('dur',round(DUR,1),int(DUR//60),round(DUR%60),len(PAL),'palabras'); print([ (p['tipo'],p['a']) for p in P if p['tipo'] in('carta','cartajefe','fin')])
