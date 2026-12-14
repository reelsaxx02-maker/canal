import json,sys,subprocess
d=json.load(open(sys.argv[1]))
mapa={'Roma la':'B04 crucifixión romana','Jericó es':'B06 murallas de Jericó','Contaban cada':'B07 copiar la Biblia','La torre':'B08 torre de Babel','Por eso abrieron':'B10 casa en tiempos de Jesús','Pan que':'B09 maná del desierto'}
for m in d['media']:
    if not m.get('words'): continue
    p=m['prompt'].split('] ',1)[1]
    k=[v for kk,v in mapa.items() if p.startswith(kk)][0]
    ws=[w for w in m['words'] if not w['text'].startswith('[')]
    s=' '.join(f"{w['start']} {w['end']}" for w in ws)
    print('==',k,len(ws))
    subprocess.run(['bash',sys.argv[2],k,m['url'],s])
