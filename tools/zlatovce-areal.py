#!/usr/bin/env python3
"""Merania areálov v Trenčíne-Zlatovciach pre src/modely/stavby/zlatovce-areal.js: letecká snímka a laserové výšky v osiach areálu s mriežkou po 10 m.
Výšky: DMP 1.0 (© ÚGKK SR, CC BY 4.0), snímka: Ortofotomozaika SR (© GKÚ Bratislava, NLC, CC BY 4.0), koľaje: © prispievatelia OpenStreetMap (ODbL).
Postup: python3 tools/kostoly/udaje.py rozbal; python3 tools/kostoly/index.py (na konci hlási chybu, potrebná časť je už zapísaná)
        python3 tools/kostoly/okno.py lieh 48.8999 18.0322 190 170; python3 tools/kostoly/okno.py skla 48.9022 18.0250 150 120
        python3 tools/zlatovce-areal.py lieh 48.8999 18.0322 190 170 38.5 -110 120 -60 100 204 /tmp/L     (vznikne L_f.png snímka, L_h.png výšky, L.npy)
        python3 tools/zlatovce-areal.py skla 48.9022 18.0250 150 120 -15.5 -110 130 -80 60 205 /tmp/K"""
import os,sys,json,glob,math,numpy as np,cv2
TU=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,TU);import letecke
n,la,lo,rx,ry,uhol,u0,u1,v0,v1,zmin,out=sys.argv[1:13];la,lo,rx,ry,uhol,u0,u1,v0,v1,zmin=map(float,(la,lo,rx,ry,uhol,u0,u1,v0,v1,zmin));K=6
KZ=111200.;KX=111320*math.cos(math.radians(la));A=math.radians(uhol);C,S=math.cos(A),math.sin(A);T=letecke.tr();cx,cy=map(int,T.transform(lo,la))
def rez(src,k,I):
    u,v=np.meshgrid(np.arange(u0,u1,1/k)+.5/k,np.arange(v0,v1,1/k)+.5/k);x,z=u*C-v*S,u*S+v*C;X,Y=T.transform((lo+x/KX).ravel(),(la-z/KZ).ravel());m=src.shape[1]/(2*rx)
    return cv2.remap(src,((np.array(X).reshape(u.shape)-cx+rx)*m-.5).astype(np.float32),((cy+ry-np.array(Y).reshape(u.shape))*m-.5).astype(np.float32),I)
Z=rez(np.load('/tmp/kostoly/%s.npy'%n).astype(np.float32),1,0);J=rez(cv2.imread('/tmp/kostoly/%s.jpg'%n),K,1);np.save(out+'.npy',Z)
H=cv2.resize(cv2.applyColorMap((np.clip((np.nan_to_num(Z,nan=zmin)-zmin)/22,0,1)*255).astype(np.uint8),cv2.COLORMAP_TURBO),None,fx=K,fy=K,interpolation=0)
E=[]
for f in glob.glob(TU+'/../assets/siet/*.json'):
    try: d=json.load(open(f))
    except Exception: continue
    if not isinstance(d,dict): continue
    for e in d.get('e',[]):
        p=e['p'];x,y=p[0],p[1];P=[(x,y)]
        for i in range(2,len(p),2): x+=p[i];y+=p[i+1];P.append((x,y))
        if any(abs(a/1e7-lo)*KX<400 and abs(b/1e7-la)*KZ<400 for a,b in P): E.append([((a/1e7-lo)*KX,(la-b/1e7)*KZ) for a,b in P])
for I in (J,H):
    for P in E: cv2.polylines(I,[np.array([[(a*C+b*S-u0)*K,(-a*S+b*C-v0)*K] for a,b in P]).round().astype(np.int32)],False,(0,0,255),1)
    for u in range(int(u0),int(u1),10): cv2.line(I,(int((u-u0)*K),0),(int((u-u0)*K),I.shape[0]),(0,255,255) if u%50==0 else (200,200,0),1);cv2.putText(I,str(u),(int((u-u0)*K)+2,12),0,.4,(255,255,255),1)
    for v in range(int(v0),int(v1),10): cv2.line(I,(0,int((v-v0)*K)),(I.shape[1],int((v-v0)*K)),(0,255,255) if v%50==0 else (200,200,0),1);cv2.putText(I,str(v),(2,int((v-v0)*K)+12),0,.4,(255,255,255),1)
cv2.imwrite(out+'_f.png',J);cv2.imwrite(out+'_h.png',H)
