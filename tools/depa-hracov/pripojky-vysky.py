"""Sklon prípojok a pozemkov z pripojky.py podľa výškových dlaždíc, výstup v3.pkl."""
import glob,pickle,math,json,sys
import numpy as np
from male import vys
from pripojky import cesta,C,ST,KY,KZ
M={x[0]:x[1:3] for x in ST}
R=[];vid=set()
for F in glob.glob('pripojky*.pkl'):
    for s,V in pickle.load(open(F,'rb')):
        for r,l,q in V:
            (e,t0,A,u0),k,d0,sd,cx,cy,u,ln,cr,lon,lat=q[1:]
            if any(math.hypot((lon-a)*.0073,(lat-b)*KY)<110 for a,b in vid):continue
            vid.add((lon,lat));kx=.0111320*math.cos(math.radians(lat/1e7));g=lambda x,y:((lon+(x-cx)/kx)/1e7,(lat-(y-cy)/KY)/1e7)
            P=[(A[0]+x*math.cos(u0)-y*math.sin(u0),A[1]+x*math.sin(u0)+y*math.cos(u0)) for x,y,_ in cesta(k,d0+90)]
            H=[vys(*g(*p)) for p in P];E=C[e>>1][1];h=np.cumsum(E['h'])/100;L=l.length
            fr=0 if t0<=0 else t0/max(1,math.hypot((C[e>>1][0][-1][0]-C[e>>1][0][0][0])*kx,(C[e>>1][0][-1][1]-C[e>>1][0][0][1])*KY));fr=fr if not e&1 else 1-fr;y0=float(np.interp(fr*(len(h)-1),range(len(h)),h))
            T=np.array([vys(*g(cx+i*math.cos(u)-j*math.sin(u),cy+i*math.sin(u)+j*math.cos(u))) for i in range(-45,46,9) for j in range(-20,21,8)]);yp=float(np.mean(H[d0//3:]))+.7
            sp=float(np.percentile(T,97)-np.percentile(T,3));sk=(yp-y0)/max(1,d0-12)*1000;nas=max(abs(y0+(yp-y0)*min(1,i*3/d0)-.7-H[i]) for i in range(d0//3))
            R.append(dict(s=s,e=e,t=t0,k=[float(x) for x in k],d=d0,sd=sd,lon=lon,lat=lat,u=u,cr=cr,sp=round(sp,1),sk=round(sk,1),nas=round(nas,1),c=round(q[0]),yp=round(yp,2),y0=round(y0,2),P=[g(*p) for p in P]))
pickle.dump(R,open('v3.pkl','wb'))
for i,r in enumerate(R):print(i,r['s'],r['e'],r['t'],'cesty',r['cr'],'terén',r['sp'],'sklon',r['sk'],'násyp',r['nas'])
