import sys
# uso: tiempos.py <voz.txt> <salida> "s e s e ..."
w=open(sys.argv[1],encoding='utf-8').read().split(); n=[float(x) for x in sys.argv[3].split()]
assert len(n)==2*len(w),(len(n)//2,len(w))
open(sys.argv[2],'w',encoding='utf-8').write('\n'.join(f'{a} {n[2*i]} {n[2*i+1]}' for i,a in enumerate(w))+'\n')
