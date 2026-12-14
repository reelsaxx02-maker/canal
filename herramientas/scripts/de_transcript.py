import json,sys,subprocess,glob,os
T='/root/.claude/projects/-home-user/90406973-fe62-56a7-ab6a-de340e62d97b.jsonl'
firsts=set(sys.argv[1].split(','))
base='/home/user/Videos explicativos/'
dirs=sorted(glob.glob(base+'2026-12-12 · D*'))
starts={open(d+'/voz.txt').read().split()[:6].__str__():os.path.basename(d)[13:] for d in dirs}
seen={}
for ln in open(T):
    if '0wRMT31bDXrwd6VFdGpP' not in ln or '"words"' not in ln: continue
    o=json.loads(ln)
    c=o.get('message',{}).get('content')
    if not isinstance(c,list): continue
    for part in c:
        if part.get('type')!='tool_result': continue
        cc=part.get('content'); txt=cc if isinstance(cc,str) else ''.join(x.get('text','') for x in cc if isinstance(x,dict))
        try: d=json.loads(txt)
        except Exception: continue
        for m in d.get('media',[]):
            sess=m['url'].split('/content_generation/')[1].split('/')[0]
            if sess in firsts and m.get('words'): seen[sess]=m
for s,m in seen.items():
    ws=[w for w in m['words'] if not w['text'].startswith('[')]
    key=str(m['prompt'].split('] ',1)[1].split()[:6])
    k=starts[key]
    D=base+'2026-12-12 · '+k
    if os.path.exists(D+'/voz/timeline.json'): print('ya',k); continue
    print('==',k,len(ws),len(open(D+'/voz.txt').read().split()))
    subprocess.run(['bash','/tmp/claude-0/s/810355616166/scratchpad/voz12.sh',k,m['url'],' '.join(f"{w['start']} {w['end']}" for w in ws)])
