# huecos_juego.py <proyecto> n1,n2,n3 : abre huecos de n segundos detrás de cada «¡Ya!» (tiempo para jugar).
# Lee voz/tomas/orig.wav y voz/pal0.txt; escribe voz/tomas/toma1.mp3, voz/pal.txt y voz/huecos.js
import sys, subprocess, numpy as np
P = sys.argv[1]; H = [float(x) for x in sys.argv[2].split(',')]; SR = 48000
a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', P + '/voz/tomas/orig.wav', '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout, dtype='<i2').astype(float)
W = [l.rsplit(' ', 2) for l in open(P + '/voz/pal0.txt').read().splitlines()]; W = [[w, float(s), float(e)] for w, s, e in W]
out, juegos, ini, mas, k = [], [], 0., 0., 0
for i, w in enumerate(W):
    w[1] += mas; w[2] += mas
    if w[0] == '¡Ya!':
        fin = w[2] - mas; sig = W[i + 1][1]; c = min(fin + .22, sig - .05) if sig - fin > .1 else (fin + sig) / 2
        t = a[int(ini * SR):int(c * SR)].copy(); f = int(.03 * SR); t[-f:] *= np.linspace(1, 0, f); out += [t, np.zeros(int(H[k] * SR))]
        juegos.append((round(c + mas, 3), round(c + mas + H[k], 3))); mas += H[k]; ini = c; k += 1
assert k == len(H), (k, len(H))
out.append(a[int(ini * SR):]); x = np.concatenate(out).clip(-32767, 32767).astype('<i2').tobytes()
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ac', '1', '-ar', str(SR), '-i', '-', '-b:a', '192k', P + '/voz/tomas/toma1.mp3'], input=x, check=True)
open(P + '/voz/pal.txt', 'w').write('\n'.join(f'{w} {s:.3f} {e:.3f}' for w, s, e in W)); open(P + '/voz/huecos.js', 'w').write('window.HUECOS=' + str([list(j) for j in juegos])); print(juegos)
