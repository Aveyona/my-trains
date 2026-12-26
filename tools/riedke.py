# My Trains: pracovný krok výroby assets/okraj (poradie: orto.py priprava, letecke.py, vysky.py, laser.py, spoj-okolie.py, okraj.py, riedke.py). Cesty /tmp/orto a /tmp/okraj sú pracovné priečinky.
import json,glob,math,multiprocessing as mp,os
def f(p):
    d=json.load(open(p));s=d['s'];x=y=0;T=[]
    for i in range(0,len(s),4): x+=s[i];y+=s[i+1];T.append((x,y,s[i+2],s[i+3]))
    G={};K=[];n0=len(T);kx=.0732;ky=.1112
    T.sort(key=lambda t:(0 if t[2]<90 else 1,-t[3]))
    for t in T:
        if t[2]<90: r=1.5
        else: r=3.6 if t[3]<32 else 4.2 if t[3]<100 else 5.6
        a,b=t[0]*kx,t[1]*ky;i,j=int(a//6),int(b//6)
        if t[2]>90 and any((q[0]-a)**2+(q[1]-b)**2<r*r for u in(-1,0,1) for v in(-1,0,1) for q in G.get((i+u,j+v),())): continue
        G.setdefault((i,j),[]).append((a,b));K.append(t)
    K.sort();s=[];x=y=0
    for t in K: s+=[t[0]-x,t[1]-y,t[2],t[3]];x,y=t[0],t[1]
    d['s']=s;json.dump(d,open('/home/claude/my-trains/assets/okraj/'+os.path.basename(p),'w'),separators=(',',':'));return n0,len(K)
if __name__=='__main__':
    for q in glob.glob('/home/claude/my-trains/assets/okraj/*.json'): os.remove(q)
    with mp.Pool(2) as p: R=p.map(f,glob.glob('/tmp/okraj/v3/*.json'),4)
    print(sum(r[0] for r in R),sum(r[1] for r in R))
