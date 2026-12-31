"""Rozmery skladu dreva pri stanici Piešťany z leteckej snímky a laserového merania (zapísané sú v src/modely/stavby/piestany-sklad.js).
Najprv: python3 tools/kostoly/okno.py pn 48.6020 17.8180 330 480   (stiahne snímku a výšky do /tmp/kostoly), potom: python3 tools/piestany-sklad.py
Výstup: koľaje v osiach areálu (u na východ, v na juh od 48.6014, 17.8172) a /tmp/piestany.png, vľavo snímka, vpravo výšky nad terénom 160,5 m."""
import sys,cv2,math,numpy as np;sys.path.insert(0,'tools');import letecke,odstavene as O
KX,KZ=73590.0,111200.0;LA0,LO0=48.6014,17.8172;T=letecke.tr();CX,CY=map(int,T.transform(17.8180,48.6020))
_,E,_=O.nacitaj();a,b=E[5038]['P'][5],E[5038]['P'][-2];UH=math.atan2((b[0]-a[0])*KX,(b[1]-a[1])*KZ);print('smer koľaje od severu',math.degrees(UH))
C,S=math.cos(UH),math.sin(UH) # v = na juh pozdlz kolaje, u = na vychod
uv=lambda lo,la:((lambda x,z:(x*C+z*S,-x*S+z*C))((lo-LO0)*KX,(LA0-la)*KZ))
U0,U1,V0,V1=-110,90,-370,190
u,v=np.meshgrid(np.arange(U0,U1,.5)+.25,np.arange(V0,V1,.5)+.25);x=u*C-v*S;z=u*S+v*C;X,Y=T.transform((LO0+x/KX).ravel(),(LA0-z/KZ).ravel());X=np.array(X).reshape(u.shape);Y=np.array(Y).reshape(u.shape)
r=lambda s,m,i:cv2.remap(s,((X-CX+330)*m-.5).astype(np.float32),((CY+480-Y)*m-.5).astype(np.float32),i)
H=r(np.nan_to_num(np.load('/tmp/kostoly/pn.npy'),nan=161).astype(np.float32),1,1);J=r(cv2.imread('/tmp/kostoly/pn.jpg'),4,1)
for i in (5037,5038,5039,5040,5041,5042,5034,5036):
    p=[uv(*q) for q in E[i]['P']];print(i,[tuple(round(c) for c in q) for q in p[::max(1,len(p)//5)]])
    for M in (J,): cv2.polylines(M,[np.array([((q[0]-U0)*2,(q[1]-V0)*2) for q in p],np.int32)],0,(0,0,255),1)
h=cv2.applyColorMap((np.clip((H-160.5)/11,0,1)*255).astype(np.uint8),cv2.COLORMAP_TURBO)
for M in (J,h):
    for q in range(V0+10-(V0%10 or 10)+10,V1,20): cv2.putText(M,str(q),(0,(q-V0)*2),0,.35,(255,255,255),1);cv2.line(M,(0,(q-V0)*2),(6,(q-V0)*2),(255,255,255),1)
    for q in range(-100,U1,20): cv2.putText(M,str(q),((q-U0)*2,10),0,.35,(255,255,255),1);cv2.line(M,((q-U0)*2,12),((q-U0)*2,18),(255,255,255),1)
cv2.imwrite('/tmp/piestany.png',np.hstack([J,h]))
