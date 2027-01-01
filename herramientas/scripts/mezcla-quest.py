"""mezcla.py · voz + música + efectos → voz/mezcla.wav a −14 LUFS (videos-explicativos-claude)

  python mezcla.py <proyecto>
Lee voz/voz.wav, voz/eventos.json (los X.sonido() de la escena, lo escribe render.mjs) y estilo.json del proyecto:
  { "musica": "ambient-2" | "sin" | "ruta/a/tu-musica.mp3", "musica_db": -22, "sfx_db": -8 }
La música es de la biblioteca propia (musica/biblioteca.py, sintetizada, uso libre) y baja sola cuando habla la voz.
"""
import json, pathlib, subprocess, sys, hashlib

try: sys.stdout.reconfigure(encoding='utf-8')
except Exception: pass
SKILL = pathlib.Path('/root/.claude/skills/videos-explicativos-claude')
proy = pathlib.Path(sys.argv[1]).resolve(); vz = proy / 'voz'

# ── Máster a −14 LUFS exactos ───────────────────────────────────────────────────────────────────────────────
# Antes se usaba un solo loudnorm (modo dinámico, una pasada): con los golpes de los efectos se quedaba en
# −15,3…−15,8 LUFS. Ahora: medir (ebur128) → ganancia lineal → limitador con sobremuestreo ×4 (pico real) → volver
# a medir y corregir lo que se haya comido el limitador. Así queda en −14 ±0,1 y el pico real ≤ −1,5 dBTP
# (deja margen para el AAC del MP4, que sube el pico unas décimas).
OBJ_I, OBJ_TP = -14.0, -1.5

def medir(wav):
    import re
    r = subprocess.run(['ffmpeg', '-nostats', '-i', str(wav), '-af', 'ebur128=peak=true', '-f', 'null', '-'],
                       capture_output=True, text=True, encoding='utf-8', errors='replace').stderr
    r = r[r.rfind('Summary:'):]
    i = float(re.search(r'I:\s+(-?[\d.]+) LUFS', r).group(1))
    tp = float(re.search(r'Peak:\s+(-?[\d.]+|-inf) dBFS', r).group(1))
    return i, tp

def normalizar(entrada, salida, obj=OBJ_I, techo=OBJ_TP):
    """Deja «entrada» en «obj» LUFS con pico real ≤ «techo» dBTP. Devuelve (LUFS, dBTP) medidos al final."""
    i0, _ = medir(entrada)
    g = obj - i0
    for _ in range(4):
        lim = 10 ** ((techo - 0.3) / 20)
        af = (f'volume={g:.3f}dB,aresample=192000,alimiter=limit={lim:.5f}:level=0:attack=1:release=60:asc=1,'
              f'aresample=48000')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(entrada), '-af', af, '-ar', '48000', '-ac', '2',
                        '-c:a', 'pcm_s24le', str(salida)], check=True)
        i, tp = medir(salida)
        if abs(i - obj) <= 0.1 and tp <= techo:
            break
        g += obj - i
    return i, tp


# mezcla del play quiz: cientos de efectos premezclados con numpy, varias músicas seguidas (estilo.json -> "musicas")
import numpy as np
if (vz/'mezcla.wav').exists() and '--rehacer' not in sys.argv: print('✓ mezcla ya hecha'); sys.exit(0)
est=json.loads((proy/'estilo.json').read_text()); ev=json.loads((vz/'eventos.json').read_text()); dur=ev['dur']; SR=48000
def lee(p): return np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',str(p),'-ar',str(SR),'-ac','2','-f','f32le','-']),np.float32).reshape(-1,2)
def escribe(p,y): subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','pcm_f32le',str(p)],input=y.astype('<f4').tobytes(),check=True)
N=int(dur*SR); sfx=np.zeros((N+SR*6,2),np.float32); C={}
for i,e in enumerate(ev['eventos']):
    fs=sorted((SKILL/'musica'/'sfx'/e['tipo']).glob('*.wav'))
    if not fs: continue
    f=fs[int(hashlib.md5(f"{e['t']}{i}".encode()).hexdigest(),16)%len(fs)]
    if f not in C: C[f]=lee(f)
    a=int(e['t']*SR); x=C[f][:max(0,len(sfx)-a)]; sfx[a:a+len(x)]+=x*10**(est.get('sfx_db',-9)/20)*e.get('ganancia',1)
escribe(vz/'sfx.wav',sfx[:N])
mus=np.zeros((N,2),np.float32); J=[j for j in json.loads((vz/'plan.json').read_text()) if j['tipo'] in('intro','carta','cartajefe')]; B=[j['a'] for j in J]+[dur]
for k,a in enumerate(B[:-1]):
    d=min(70.0,B[k+1]-a+.5); nom=est['musicas'][k%len(est['musicas'])]; p=vz/f'mus{k}.wav'
    subprocess.run([sys.executable,str(SKILL/'musica'/'biblioteca.py'),'pista',nom,f'{d:.3f}',str(p)],check=True,capture_output=True)
    x=lee(p).copy(); n=int((B[k+1]-a)*SR); x=np.tile(x,(n//len(x)+1,1))[:n]; r=min(n//4,int(.4*SR)); x[:r]*=np.linspace(0,1,r)[:,None]; x[-r:]*=np.linspace(1,0,r)[:,None]; i0=int(a*SR); m=min(n,N-i0); mus[i0:i0+m]+=x[:m]
escribe(vz/'musica.wav',mus)
V='highpass=f=70,deesser=i=0.35:m=0.5:f=0.5,equalizer=f=180:t=q:w=1:g=1.5,equalizer=f=3200:t=q:w=1.2:g=1.5,acompressor=threshold=-20dB:ratio=3:attack=6:release=110:makeup=2'
subprocess.run(['ffmpeg','-v','error','-y','-i',str(vz/'voz.wav'),'-i',str(vz/'musica.wav'),'-i',str(vz/'sfx.wav'),'-filter_complex',f"[0:a]aresample=48000,{V},apad,asplit=2[v][k];[1:a]volume={est.get('musica_db',-20)}dB[m];[m][k]sidechaincompress=threshold=0.03:ratio=4:attack=40:release=450[mm];[v][mm][2:a]amix=inputs=3:normalize=0:duration=shortest,atrim=0:{dur:.3f}[o]",'-map','[o]','-ar','48000','-ac','2','-c:a','pcm_f32le',str(vz/'cruda.wav')],check=True)
print('✓ mezcla',normalizar(vz/'cruda.wav',vz/'mezcla.wav'),len(ev['eventos']),'efectos')
