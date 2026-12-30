# len číta: porovná súbory na webe s commitom v gite. Argumenty: priečinok gitu, commit, predpona na webe, súbory. ZALOHA=priečinok: stiahnuté súbory tam aj odloží
import sys,os,subprocess,hashlib
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0,'F:/_Webs/Hedlajner/hedlajner-my/tools'); import upload as u
g,c,p,*F=sys.argv[1:]; Z=os.environ.get('ZALOHA'); N=min(4,max(1,len(F)//20))
def cast(L):
    f=u.pripoj(); O=[]
    for n in L:
        w=u.citaj(f,u.BASE+p+n); r=subprocess.run(['git','-C',g,'show',f'{c}:{n}'],capture_output=True); l=r.stdout if r.returncode==0 else None
        if Z and w is not None: os.makedirs(os.path.dirname(f'{Z}/{p}{n}'),exist_ok=True); open(f'{Z}/{p}{n}','wb').write(w)
        O.append((n,'ROVNAKE' if w==l else 'INE',None if w is None else len(w),None if l is None else len(l)))
    f.quit(); return O
with ThreadPoolExecutor(N) as X: V={o[0]:o for q in X.map(cast,[F[i::N] for i in range(N)]) for o in q}
for n in F: print(V[n][1],n,V[n][2],V[n][3])
