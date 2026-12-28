# Trasy ľudí v areáloch (src/areal-trasy.json): najkratšie cesty po dlažbe okolo budov, bazénov, ležadiel, stromov a áut.
# Vstup sú výškové mriežky modelov pri pohľade zhora z mriezka.py (priečinok /tmp/ar).
import json,numpy as np,heapq,math
from obr import obr
from PIL import ImageDraw
import cv2
s=open('/home/claude/my-trains/src/modely/stavby/udaje-kupalisko.js').read(); i=s.index('{'); K=json.loads(s[i:s.rindex('}')+1])
def mriezka(k,dil):
    h=np.load(f'/tmp/ar/{k}.npy'); J=json.load(open(f'/tmp/ar/{k}.json')); return h,J['B']
def naj(cost,B,a,b):
    c=lambda p:(int((p[1]-B[2])*2),int((p[0]-B[0])*2)); A,Z=c(a),c(b); H,W=cost.shape
    for q,n in((A,a),(Z,b)):
        if not np.isfinite(cost[q]): print('  !! zablokované',n); return None
    D={A:0}; P={}; Q=[(0,A)]
    while Q:
        d,q=heapq.heappop(Q)
        if q==Z: break
        if d>D.get(q,1e9)+1e-6+math.hypot(q[0]-Z[0],q[1]-Z[1]): continue
        g=D[q]
        for dy in(-1,0,1):
            for dx in(-1,0,1):
                if not(dx or dy): continue
                n=(q[0]+dy,q[1]+dx)
                if not(0<=n[0]<H and 0<=n[1]<W) or not np.isfinite(cost[n]): continue
                e=g+math.hypot(dx,dy)*(cost[n]+cost[q])/2
                if e<D.get(n,1e9): D[n]=e; P[n]=q; heapq.heappush(Q,(e+math.hypot(n[0]-Z[0],n[1]-Z[1]),n))
    if Z not in P: print('  !! niet cesty',a,b); return None
    L=[Z]
    while L[-1]!=A: L.append(P[L[-1]])
    L=np.array(L[::-1]); 
    # zjednodušenie: priama viditeľnosť s podobnou cenou
    o=[0]; 
    while o[-1]<len(L)-1:
        i=o[-1]; j=min(len(L)-1,i+60)
        while j>i+1:
            n=int(np.abs(L[j]-L[i]).max()); T=np.round(np.linspace(L[i],L[j],n*2+1)).astype(int); cc=cost[T[:,0],T[:,1]]
            if np.isfinite(cc).all() and cc.mean()*math.hypot(*(L[j]-L[i]))<=1.06*sum(math.hypot(*(L[m+1]-L[m]))*cost[tuple(L[m])] for m in range(i,j)): break
            j-=1
        o.append(j)
    return [[round(B[0]+(L[m][1]+.5)/2,1),round(B[2]+(L[m][0]+.5)/2,1)] for m in o]
def maska(shape,B,polys):
    m=np.zeros(shape,np.uint8)
    for P in polys: cv2.fillPoly(m,[np.round([((x-B[0])*2-.5,(z-B[2])*2-.5) for x,z in P]).astype(np.int32)],1)
    return m>0
def slot(P):
    q=[*P,P[0]]; L=0
    for i in range(len(q)-1):
        d=math.dist(q[i],q[i+1])
        if d>L: L=d; u=((q[i+1][0]-q[i][0])/d,(q[i+1][1]-q[i][1])/d); a=q[i]
    v=(-u[1],u[0]); inn=lambda x,z:cv2.pointPolygonTest(np.array(P,np.float32),(x,z),False)>=0; o=[]; row=0
    for sg in(1,-1):
        y=3.0
        while y<60:
            an=False; s_=1.6
            while s_<L-1:
                x=a[0]+u[0]*s_+v[0]*y*sg; z=a[1]+u[1]*s_+v[1]*y*sg
                C=[(x+u[0]*e+v[0]*f,z+u[1]*e+v[1]*f) for e,f in((1,2.3),(1,-2.3),(-1,-2.3),(-1,2.3))]
                if all(inn(*c) for c in C): an=True; o.append(C)
                s_+=2.75
            if not an and y>14: break
            y+=11 if row%2 else 5.6; row+=1
    return o
OUT={}
# --- kúpalisko
h,B=mriezka('kup',0); bl=(h>-9000); 
for x,z,t,s_ in K['stromy']: bl|=maska(h.shape,B,[[(x-.6,z-.6),(x+.6,z-.6),(x+.6,z+.6),(x-.6,z+.6)]])
bl|=maska(h.shape,B,K['bazeny'].values()); S=[c for P in K['parkoviska'] for c in slot(P)]; print('miest',len(S)); bl|=maska(h.shape,B,S)
for P in K['ploty']:
    for a,b in zip(P,P[1:]): 
        t=np.zeros(h.shape,np.uint8); cv2.line(t,*[(int((x-B[0])*2),int((z-B[2])*2)) for x,z in(a,b)],1,1); bl|=t>0
bl=cv2.dilate(bl.astype(np.uint8),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(3,3)))>0
cost=np.where(maska(h.shape,B,K['dlazba']),1.,2.6); cost[maska(h.shape,B,K['parkoviska'])]=1.3; cost[bl]=np.inf
def blizko(p,r=14): # najbližšie voľné miesto
    H,W=cost.shape; y,x=int((p[1]-B[2])*2),int((p[0]-B[0])*2); Y,X=np.mgrid[max(0,y-2*r):y+2*r,max(0,x-2*r):x+2*r]; m=np.isfinite(cost[Y,X]); d=np.hypot(Y-y,X-x)+3*(cost[Y,X]>1.5); d[~m]=1e9; i=np.unravel_index(d.argmin(),d.shape); return [B[0]+(X[i]+.5)/2,B[2]+(Y[i]+.5)/2]
T=[]
kup=[((-45,96),(20,165)),((-68,148),(-125,150)),((-15,108),(-30,200)),((22,108),(24,162)),((-75,105),(-60,178)),((-100,146),(-90,176)),((-2,125),(-60,145)),((25,205),(-14,152)),((-72,-96),(-30,-100)),((-95,-80),(-62,-98)),((-72,-22),(-50,2)),((-70,-88),(-40,-52)),((8,-84),(-6,-72)),((-46,38),(-74,34)),((-32,-88),(-28,-108)),((0,95),(22,85))]
for a,b in kup:
    p=naj(cost,B,blizko(a),blizko(b)); print('k',a,b,p and len(p)); p and T.append({'k':'k','p':p})
hos=[((85,60),(74,60)),((92,100),(66,107)),((60,20),(30,37.5)),((10,30),(-2,60)),((-125,-10),(-101,-5)),((-120,20),(-140,50)),((-95,290),(-105,214)),((-20,300),(-28,233)),((10,300),(28,249))]
for a,b in hos:
    p=naj(cost,B,blizko(a),blizko(b)); print('h',a,b,p and (len(p),round(sum(math.dist(x,y) for x,y in zip(p,p[1:]))))); p and T.append({'k':'h','p':p})
# para: body vnútri bazénov
par=[]
for P in K['bazeny'].values():
    M=np.array(P,np.float32); x0,z0=M.min(0); x1,z1=M.max(0); n=0; rs=np.random.RandomState(3)
    ar=cv2.contourArea(M)
    for _ in range(900):
        q=(float(rs.uniform(x0,x1)),float(rs.uniform(z0,z1)))
        if cv2.pointPolygonTest(M,q,True)>.8: par.append([round(q[0],1),round(q[1],1)]); n+=1
        if n>=max(2,ar/45): break
OUT['Termálne kúpalisko Bešeňová']={'trasy':T,'para':par}
I=obr('kup',-6.35,1.4); D=ImageDraw.Draw(I); F=lambda p:((p[0]-B[0])*2.8,(p[1]-B[2])*2.8)
for C in S: D.polygon([F(c) for c in C],outline=(150,150,160))
for t in T: D.line([F(q) for q in t['p']],fill=(255,240,0) if t['k']=='k' else (0,255,255),width=2)
for q in par: D.point(F(q),fill='white')
I.save('/tmp/ar/kup.png')
# --- závody: ručné trasy, kontrola na mriežke
R={'mara':('Vodná elektráreň Liptovská Mara',0,[[[4,9.5],[50,9.5],[97,9.5]],[[34,3],[34,9.5],[57,9.5],[57,3]],[[82,12],[104,12],[104,3],[128,3]]]),
   'bes':('Vodná elektráreň Bešeňová',0,[[[95,-22],[62,-16],[30,-11],[23,-6]],[[24,-2],[23,-9],[40,-13.5]]]),
   'mon':('Kotolne Mondi SCP',0,[[[0,26],[0,-10],[2,-55],[-20,-60]],[[-50,34],[-50,-10],[-44,-36],[-5,-36]],[[56,44],[56,-10],[44,-58]],[[-8,42],[5,48],[30,46]]])}
im=[]
for k,(n,lev,L) in R.items():
    h,B=mriezka(k,0); d=h/100-lev; b=(h>-9000)&(d>.3)
    for p in L:
        for a,c in zip(p,p[1:]):
            N=int(math.dist(a,c)*3)+1
            for j in range(N+1):
                x=a[0]+(c[0]-a[0])*j/N; z=a[1]+(c[1]-a[1])*j/N; y0,x0=int((z-B[2])*2),int((x-B[0])*2)
                if 0<=y0<h.shape[0] and 0<=x0<h.shape[1] and b[y0,x0]: print('  !! prekážka',n,round(x,1),round(z,1),d[y0,x0]); break
    OUT[n]={'trasy':[{'k':'z','p':p} for p in L]}
json.dump(OUT,open('/home/claude/my-trains/src/areal-trasy.json','w'),ensure_ascii=False,separators=(',',':')); print(len(par),len(json.dumps(OUT)))
