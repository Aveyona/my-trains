"""Kostoly 3: výrezy výšok a z nich vrcholy veží s profilom (po vysky.py beh DMP1). Pracovný priečinok je v premennej KOSTOLY (/tmp/kostoly)."""
import os;W=os.environ.get('KOSTOLY','/tmp/kostoly').rstrip('/')+'/'
import json,sys,math,numpy as np,cv2,pickle,os
s=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../laser.py')).read().split('def tvar')[0];exec(s);DP=F('DMP1')
B=json.load(open(W+'pod.json'));R={}
for i,ps in B.items():
    a=np.concatenate([np.array(p) for p in ps]);x0,y0=np.floor(a.min(0)-12).astype(int);x1,y1=np.ceil(a.max(0)+12).astype(int);w,h=x1-x0,y1-y0
    if w>260 or h>260: continue
    A=DP.okno(int(x0),int(y1),int(w),int(h)) # riadok 0 = sever
    if np.isnan(A).mean()>.5: continue
    R[i]=(int(x0),int(y1),A)
pickle.dump(R,open(W+'vyr.pkl','wb'));print(len(B),len(R))

# z výšok: lod (odkvap, hrebeň, os) a veže (poloha, šírka, odkvap, vrchol, profil)
import pickle,json,math,numpy as np,cv2
R=pickle.load(open(W+'vyr.pkl','rb'));L={l['id']:l for l in json.load(open(W+'l.json'))};B=json.load(open(W+'pod.json'));O={}
for i,(x0,y0,A) in R.items():
    P=[np.array(p[:-1])-(x0,y0) for p in B[i]];P=[p*(1,-1) for p in P];m=np.zeros(A.shape,np.uint8)
    for p in P: cv2.fillPoly(m,[np.round((p-.5)*16).astype(np.int32)],1,shift=4)
    if m.sum()<8: continue
    n0=int(m.sum());ring=cv2.dilate(m,np.ones((19,19),np.uint8))-cv2.dilate(m,np.ones((5,5),np.uint8));AA=np.where(np.isnan(A),np.nanmedian(A),A)
    r,c=np.nonzero(ring);v=AA[r,c]
    # terén: rovina cez najnižšie body okolo
    k=v<=np.percentile(v,35);M=np.stack([np.ones(len(r)),c-c.mean(),r-r.mean()],1);co=np.array([np.median(v[k]),0,0.])
    for _ in range(4):
        co,*_=np.linalg.lstsq(M[k],v[k],rcond=None);e=v-M@co;k=e<=np.percentile(e,35)
    yy,xx=np.mgrid[:A.shape[0],:A.shape[1]];G=co[0]+co[1]*(xx-c.mean())+co[2]*(yy-r.mean()) if math.hypot(co[1],co[2])<.35 else np.full(A.shape,np.percentile(v,12))
    H=AA-G;vy=(H>2.2).astype(np.float32);rg=cv2.dilate(m,np.ones((5,5),np.uint8))-m;Wm=m-rg*.6;b=(-1e9,0,0)
    for dy in range(-4,5):
        for dx in range(-4,5):
            q=float((np.roll(np.roll(vy,-dy,0),-dx,1)*Wm).sum())-(abs(dx)+abs(dy))*.02*n0
            if q>b[0]:b=(q,dx,dy)
    H=np.roll(np.roll(H,-b[2],0),-b[1],1);T=np.where(cv2.dilate(m,np.ones((3,3),np.uint8))>0,H,0)
    (cx,cy),(a_,b_),g=cv2.minAreaRect(np.concatenate(P).astype(np.float32));g=math.radians(g)
    if a_<b_:a_,b_=b_,a_;g+=math.pi/2
    d=cv2.distanceTransform(m,cv2.DIST_L2,3);iv=H[(d>1)&(m>0)] if ((d>1)&(m>0)).sum()>10 else H[m>0]
    if np.median(iv)<1.5: O[i]=dict(zle=1);continue
    # hrebeň lode: najvyššia hodnota histogramu okrem veže; veža = súvislá časť, ktorá trčí nad hrebeň
    hr=float(np.percentile(iv,80));V=[]
    TT=T.copy()
    for _ in range(4):
        mx=float(TT.max())
        if mx<hr+2.2 or mx<5: break
        r1,c1=np.unravel_index(TT.argmax(),T.shape)
        # profil: plocha súvislej časti okolo vrcholu nad výškou z
        pr=[];z=mx
        while z>max(2.5,hr-3):
            z-=.5;n,lab=cv2.connectedComponents((TT>=z).astype(np.uint8),connectivity=4);S=int((lab==lab[r1,c1]).sum());pr.append((round(z,1),S))
            if S>max(150,.45*n0): pr.pop();break
        if not pr: break
        # päta helmy: kde sa šírka prestane rýchlo meniť; telo = plocha skoro stála
        zz=max(hr+1,mx*.35);n,lab=cv2.connectedComponents((TT>=min(zz,mx-.6)).astype(np.uint8),connectivity=4);K=lab==lab[r1,c1];S=int(K.sum())
        if S>.6*n0 and S>200: break
        rr,cc=np.nonzero(K);bl=cv2.minAreaRect(np.stack([cc,rr],1).astype(np.float32));V.append(dict(x=round(float(cc.mean()+.5),2),y=round(float(rr.mean()+.5),2),mx=round(mx,1),S=S,px=int(c1),py=int(r1),pr=pr,w=[round(float(max(bl[1])+1),1),round(float(min(bl[1])+1),1)]));TT[cv2.dilate(K.astype(np.uint8),np.ones((5,5),np.uint8))>0]=0
    e=H[(m>0)&(d<=2.2)&(d>.6)];O[i]=dict(g=round(math.degrees(g),1),c=[round(cx,2),round(cy,2)],ab=[round(a_,1),round(b_,1)],hr=round(hr,1),h50=round(float(np.median(iv)),1),od=round(float(np.percentile(e,40)),1) if len(e)>4 else None,V=V,sh=[b[1],b[2]],n=n0,gr=round(float(G[m>0].mean()),1))
    O[i]['H']=H.astype(np.float32)
pickle.dump(O,open(W+'veze.pkl','wb'))
print(len(O))
