import time,pickle,math,io,os,json,urllib.request,multiprocessing as mp
from pozemky import *
import numpy as np
from PIL import Image
def vys(lon,lat,z=13,C={}):
    N=2**z;X=(lon+180)/360*N;Y=(1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*N;k=(int(X),int(Y))
    if k not in C:
        f=f'h_{z}_{k[0]}_{k[1]}.webp'
        if not os.path.exists(f):
            for i in range(4): # do dočasného súboru, aby iný proces nečítal polovicu
                try:
                    r=urllib.request.Request(f'https://tiles.mapterhorn.com/{z}/{k[0]}/{k[1]}.webp',headers={'User-Agent':'python-urllib3'});d=urllib.request.urlopen(r,timeout=40).read();t=f'{f}.{os.getpid()}';open(t,'wb').write(d);os.replace(t,f);break
                except OSError:
                    if i==3:raise
                    time.sleep(2*(i+1))
        a=np.asarray(Image.open(f).convert('RGB')).astype(float);C[k]=a[...,0]*256+a[...,1]+a[...,2]/256-32768
    a=C[k];n=a.shape[0];return a[min(n-1,int((Y-k[1])*n)),min(n-1,int((X-k[0])*n))]
def f(q):
    s,lo,la=q;L=mesto(lo,la);src=open("pozemky.py").read().replace("naj=None\n","C=[]\n").replace("if naj is None or k<naj[0]:naj=(k,n,r,dd)","C.append((k,n,r,dd,u))").replace("if naj:o.append(naj)","o.append(sorted(C,key=lambda q:q[0]))").split("if __name__")[0].replace("('veľký',220,90),('stredný',150,60),","");ns={};exec(src,ns)
    C=ns['hladaj'](L)[0];kx=111320*math.cos(math.radians(la));out=[]
    for k,n,r,dd,u in C:
        c=r.centroid
        if any(r.distance(o[2])<12 for o in out):continue
        a=math.radians(u);H=[vys(lo+(c.x+i*math.cos(a)-j*math.sin(a))/kx,la-(c.y+i*math.sin(a)+j*math.cos(a))/111200) for i in range(-45,46,9) for j in range(-20,21,8)]
        A=np.array(H);sp=np.percentile(A,97)-np.percentile(A,3)
        if sp>1.6:continue
        out.append((round(sp,2),u,r,round(dd),lo+c.x/kx,la-c.y/111200,round(float(A.mean()),1)))
        if len(out)>=8:break
    return s,lo,la,out
if __name__=='__main__':
    V=pickle.load(open('v.pkl','rb'))
    with mp.Pool(3) as p:R=p.map(f,[(s,*V[s][:2]) for s in('Trnava','Liptovský Mikuláš','Humenné')])
    pickle.dump(R,open('m.pkl','wb'))
    for s,_,_,o in R:
        print(s);[print('  sklon',q[0],'uhol',round(q[1]),'od kolaje',q[3],round(q[4],5),round(q[5],5),q[6]) for q in o]
