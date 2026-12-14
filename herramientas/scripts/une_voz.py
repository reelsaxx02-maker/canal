"""Une voz/tomas/p1-3.mp3 con 0,45 s de silencio, desplaza los tiempos de voz/w1-3.json y escribe la lista de palabras.
Uso: python3 une_voz.py <proyecto> <salida_palabras.txt>"""
import json, subprocess, sys, os
P, out = sys.argv[1], sys.argv[2]; os.chdir(P); GAP = 0.45
dur = lambda f: float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]).decode())
subprocess.run(['ffmpeg','-y','-v','error','-f','lavfi','-i','anullsrc=r=44100:cl=mono','-t',str(GAP),'-c:a','libmp3lame','-b:a','128k','voz/tomas/gap.mp3'],check=True)
for i in (1,2,3): subprocess.run(['ffmpeg','-y','-v','error','-i',f'voz/tomas/p{i}.mp3','-ar','44100','-ac','1','-c:a','libmp3lame','-b:a','192k',f'voz/tomas/q{i}.mp3'],check=True)
open('voz/tomas/lista.txt','w').write("file 'q1.mp3'\nfile 'gap.mp3'\nfile 'q2.mp3'\nfile 'gap.mp3'\nfile 'q3.mp3'\n")
subprocess.run(['ffmpeg','-y','-v','error','-f','concat','-safe','0','-i','voz/tomas/lista.txt','-c','copy','voz/tomas/toma1.mp3'],check=True)
off = 0; L = []
for i in (1,2,3):
    for w in json.load(open(f'voz/w{i}.json'))['words']:
        if w.get('type') != 'word' or w['text'].startswith('['): continue
        L.append(f"{w['text']} {w['start']+off:.3f} {w['end']+off:.3f}")
    off += dur(f'voz/tomas/q{i}.mp3') + GAP
open(out,'w').write('\n'.join(L)+'\n'); print(len(L), 'palabras ·', round(off-GAP,2), 's')
