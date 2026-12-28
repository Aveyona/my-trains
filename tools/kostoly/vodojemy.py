"""Vodárenské veže do 2,5 km od tratí pre src/kostoly.js: poloha a druh z OpenStreetMap (wl.json), výška, polomer a kotviace laná z laserového skenovania (vod.pkl), overené pohľadom na letecké výrezy. Zapíše vodojemy.json, ktorý číta vystup.py. Pracovný priečinok je v premennej KOSTOLY (/tmp/kostoly)."""
import os,json,math,pickle,collections,numpy as np
W=os.environ.get('KOSTOLY','/tmp/kostoly').rstrip('/')+'/v/';O=pickle.load(open(W+'vod.pkl','rb'));L={l['id']:l for l in json.load(open(W+'wl.json'))}
STARE={'w1445285240','w240472218','w60764129','w1459282812','w1308848174','w69126147','w168448203','w60737485','n13329432972','w1044168901','w1223735689','w52585207','w55780087','w119216500','w60805358','w293866362','w96757184'}
RUCNE={'w5134265':(4.2,13),'w95726563':(4.4,15),'w58497494':(3.4,13)} # medzi stromami: polomer, výška
INE={'w82278310','n9722597243','w66345176','w95988270','w113553421','w73464000','n1988314725','n5011846038','n7774939506','n3049651294'} # iný model, budova, strom alebo ten istý objekt zapísaný dvakrát
FARBA={'n7574577525':0xa63a2a,'w161413600':0xb8492f,'n1904011112':0x6e5a4e,'n4778419211':0x7a6256,'n7101672366':0x8b7466,'n7067940471':0x9a7a66,'w1061788913':0x8b8478,'w60985480':0xb9a9a0}
D=lambda v:int(round(v*10));out={};st=collections.Counter()
def lana(h,px,py,mx,r):
    """smery a dosah kotviacich lán: lúče, kde výška klesá od gule k zemi"""
    A=[]
    for a in range(0,360,3):
        c,s=math.cos(math.radians(a)),math.sin(math.radians(a));p=[]
        for d in np.arange(r+3,20,1):
            x,y=int(round(px+c*d)),int(round(py+s*d))
            if 0<=x<44 and 0<=y<44: p.append((d,max(h[max(0,y-1):y+2,max(0,x-1):x+2].max(),0)))
        q=np.array(p)
        if len(q)<8: continue
        k=q[:,1]>3.5;A.append((a,k.mean(),q))
    R=[]
    for a,m,q in sorted(A,key=lambda z:-z[1]):
        if m<.7: break
        f=q[q[:,1]>3.5];s,b=np.polyfit(f[:,0],f[:,1],1);e=np.abs(np.polyval((s,b),f[:,0])-f[:,1]).mean()
        if -2.6<s<-.6 and e<2.2 and b>mx*.6 and all(min(abs(a-z[0]),360-abs(a-z[0]))>35 for z in R): R.append((a,-b/s))
    return R
for i,o in O.items():
    l=L[i]
    if i in INE or (o['mx']<13.5 and i not in RUCNE and i not in STARE): st['vynechané']+=1;continue
    pr=o['pr'];mx=o['mx'];c=np.array(pr[:16],float);dx,dy=(o['dx'],o['dy']) if math.hypot(o['dx'],o['dy'])<11 else (0,0)
    if i in RUCNE: r,top=RUCNE[i];dx=dy=0;S=r*r*3.14;k=1
    else:
        # plocha hornej časti: prvá hodnota, ktorá sa ďalej takmer nemení
        S=next((pr[j] for j in range(len(pr)-3) if pr[j]>=15 and pr[j+3]<=pr[j]*1.12),max(pr[:8]));k=next(j for j,v in enumerate(pr) if v>=.3*S);r=math.sqrt(S/math.pi)-.1;top=mx-k+.2
    la=l['la']-dy/111200;lo=l['lo']+dx/(111320*math.cos(math.radians(l['la'])))
    if i in STARE or i in RUCNE: kd=4;kz=0 if pr[0]>=.75*S else min(4,next((j for j,v in enumerate(pr) if v>=.88*S),2)+.4);p=[D(r),D(kz),0,0,D(mx if i not in RUCNE else top)]
    elif S>=85: kd=3;p=[D(r),0,0,0,D(top+1)]
    else:
        kd=2;g=lana(o['h'],22-1+dx+(0),22-1+dy,mx,r);n=len(g);p=[D(r),0,0,0,D(top)]
        if n>=3:
            # pravidelná hviezdica 6 (alebo 3) lán, natočenie z nájdených smerov
            m=6 if n>=4 else 3;f=math.degrees(np.angle(np.mean([np.exp(1j*math.radians(a*m)) for a,_ in g])))/m;p=[D(r),m,D(f%(360/m)),D(np.median([q for _,q in g])),D(top)];st['laná']+=1
    st[kd]+=1;out[i]=dict(p=[round(lo,6),round(la,6)],nm=o['g'],d=kd,v=p,f=FARBA.get(i,0))
json.dump(out,open(W+'../vodojemy.json','w'));print(len(out),st);print([ (i,q['d'],q['v']) for i,q in out.items()][:200:9])
