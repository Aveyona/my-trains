"""Kostoly 6: výrezy ortofotomozaiky okolo kostolov (© GKÚ Bratislava, NLC, CC BY 4.0), dá sa prerušiť a spustiť znova. Pracovný priečinok je v premennej KOSTOLY (/tmp/kostoly)."""
import os;W=os.environ.get('KOSTOLY','/tmp/kostoly').rstrip('/')+'/'
os.chdir(W)
import sys,os,json,time,math,collections,numpy as np,cv2;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
import letecke as Q,concurrent.futures as cf,threading
T={(k,n):v for k,n,v in json.load(open('tfw.json'))};Z=json.load(open('zip.json'));LI=[]
for k in Z:
    for l in Z[k]:
        if l[0].endswith('.tif') and (k,l[0][:-4]) in T: v=T[k,l[0][:-4]];LI.append([k,l,v[4]-v[0]/2,v[5]-v[3]/2,v[0]])
A=np.array([[q[2],q[3]] for q in LI]);t=Q.tr();L=[l for l in json.load(open(W+'l.json')) if l['d']<2500 and l['S']>=40];G=collections.defaultdict(list);os.makedirs(W+'o',exist_ok=True)
X,Y=t.transform([l['lon'] for l in L],[l['lat'] for l in L])
for l,x,y in zip(L,X,Y):
    i=np.nonzero((A[:,0]<=x)&(x<A[:,0]+2500)&(A[:,1]-2000<y)&(y<=A[:,1]))[0]
    if len(i) and not os.path.exists(W+'o/%s.jpg'%l['id']): G[int(i[0])].append((l['id'],x,y,l['S']))
DI={l['id']:l['d']-min(l['S'],600) for l in L};print(len(L),len(G),flush=True);n=[0,0];t0=time.time()
def f(z):
    i,C=z;q=LI[i]
    try:
        im=Q.pas(q[0],q[1],q,{'k':[(x,y) for _,x,y,_ in C],'b':{}})
        if im is None: im=Q.clen(q[0],q[1]);im=cv2.imdecode(np.frombuffer(im,np.uint8),1)
        for d,x,y,S in C:
            a=int((x-q[2])/q[4]);b=int((q[3]-y)/q[4]);r=int(min(280,max(120,math.sqrt(S)*3.4)));c=im[max(0,b-r):b+r,max(0,a-r):a+r];cv2.imwrite(W+'o/%s.jpg'%d,c,[1,88]);open(W+'o/%s.txt'%d,'w').write('%d %d %.3f'%(a-max(0,a-r),b-max(0,b-r),q[4]))
        n[0]+=1
    except Exception as e: n[1]+=1;n[1]<8 and print(q[1][0],repr(e)[:150],flush=True)
    if sum(n)%50==0: print(n,round(time.time()-t0),flush=True)
with cf.ThreadPoolExecutor(18) as p: list(p.map(f,sorted(G.items(),key=lambda z:min(DI[c[0]] for c in z[1]))))
print('KONIEC',n)
