# fw_words.py in.mp3 out.json -> {"words":[{"text","start","end","type":"word"}]}
import sys,json,subprocess,os
import numpy as np
from faster_whisper import WhisperModel
src,out=sys.argv[1],sys.argv[2]; wav=out+'.wav'
subprocess.run(['ffmpeg','-y','-v','error','-i',src,'-ar','16000','-ac','1',wav],check=True)
m=WhisperModel('small',device='cpu',compute_type='int8')
segs,_=m.transcribe(np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',wav,'-f','f32le','-']),np.float32).copy(),language='es',word_timestamps=True,beam_size=1)
W=[{"text":w.word.strip(),"start":round(w.start,3),"end":round(w.end,3),"type":"word"} for s in segs for w in s.words]
json.dump({"words":W},open(out,'w'),ensure_ascii=False); os.remove(wav); print(len(W),'palabras')
