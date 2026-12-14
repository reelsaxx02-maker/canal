# estima.py voz.txt audio.mp3 -> imprime "s e s e ..." estimando tiempos con silencios
import sys,re,subprocess
txt=open(sys.argv[1],encoding='utf-8').read().split()
r=subprocess.run(['ffmpeg','-i',sys.argv[2],'-af','silencedetect=noise=-38dB:d=0.12','-f','null','-'],capture_output=True,text=True).stderr
ss=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',r)]; se=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',r)]
dur=float(re.findall(r'Duration: (\d+):(\d+):([\d.]+)',r)[0][2])+60*int(re.findall(r'Duration: (\d+):(\d+)',r)[0][1])
sil=list(zip(ss,se))
# primer inicio de voz
t0=sil[0][1] if sil and sil[0][0]<0.05 else 0.0
tend=sil[-1][0] if sil and sil[-1][1]>=dur-0.05 else dur
inner=[(a,b) for a,b in sil if a>t0+0.05 and b<tend-0.05]
def peso(w): return max(1,len(re.findall(r'[aeiouáéíóúü]',w.lower())))
P={'.':0,',':0,':':0}
brk=[i for i,w in enumerate(txt[:-1]) if re.search(r'[.,:;…?!»]$',w)]
W=[peso(w) for w in txt]; tot=sum(W)
# tiempo proporcional esperado al final de cada palabra
cum=[];c=0
for w in W: c+=w; cum.append(c)
habla=(tend-t0)-sum(b-a for a,b in inner)
exp=lambda i: t0+(tend-t0)*cum[i]/tot
# asignar silencios a cortes: el silencio más cercano no usado, en orden
anc={}; j=0
usados=set()
for i in brk:
    e=exp(i); best=None
    for k,(a,b) in enumerate(inner):
        if k in usados: continue
        d=abs(a-e)
        if d<3.0 and (best is None or d<best[0]): best=(d,k)
    if best: 
        k=best[1]
        # mantener orden
        if anc and k<max(anc.values()): continue
        anc[i]=k; usados.add(k)
# tramos
puntos=[(-1,t0)]+[(i,inner[k][0]) for i,k in sorted(anc.items())]+[(len(txt)-1,tend)]
starts=[0]*len(txt); ends=[0]*len(txt)
prev_end_t=t0
for n in range(1,len(puntos)):
    i0,_=puntos[n-1]; i1,tfin=puntos[n]
    tini = t0 if i0<0 else inner[anc[i0]][1]
    ws=range(i0+1,i1+1); s=sum(W[x] for x in ws); t=tini
    for x in ws:
        d=(tfin-tini)*W[x]/s; starts[x]=round(t,3); ends[x]=round(t+d*0.92,3); t+=d
print(' '.join(f'{a} {b}' for a,b in zip(starts,ends)))
