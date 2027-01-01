# pal_eleven.py <id generación> <voz.txt> <salida> : saca los tiempos por palabra que ya devuelve ElevenLabs (están en la conversación)
import json,sys
gid,txt,out=sys.argv[1:4]; W=None
def busca(o):
    global W
    if isinstance(o,dict): [busca(v) for v in o.values()]
    elif isinstance(o,list): [busca(v) for v in o]
    elif isinstance(o,str) and o.startswith('{"') and gid in o and '"words":[{' in o:
        i=o.index('"words":[{')+8; W=json.JSONDecoder().raw_decode(o[i:])[0]
for l in open('/root/.claude/projects/-home-user/90406973-fe62-56a7-ab6a-de340e62d97b.jsonl'):
    if gid in l: busca(json.loads(l))
w=[x for x in W if '[' not in x['text'] and ']' not in x['text']]; g=open(txt).read().split(); assert [x['text'] for x in w]==g,(len(w),len(g))
ya=0; r=[]
for x in w:
    e=x['end']
    if x['text']=='¡Ya!': e=min(e,x['start']+.28)
    r.append(f"{x['text']} {x['start']:.3f} {e:.3f}")
open(out,'w').write('\n'.join(r)); print(len(r),'palabras')
