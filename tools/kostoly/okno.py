"""Výška povrchu DMP 1.0 a letecká snímka okolo jedného miesta (napríklad Most SNP): python3 okno.py meno šírka dĺžka polomer_V-Z polomer_S-J
Zapíše meno.npy (metre n. m., 1 bod = 1 m, riadok 0 = sever) a meno.jpg do priečinka KOSTOLY (/tmp/kostoly). Pred prvým použitím treba index.py a udaje.py rozbal."""
import os,sys,json,shutil,subprocess,numpy as np,cv2
W=os.environ.get('KOSTOLY','/tmp/kostoly').rstrip('/')+'/';T=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');sys.path.insert(0,T);import letecke as Q
n,la,lo,rx,ry=sys.argv[1],*map(float,sys.argv[2:6]);rx,ry=int(rx),int(ry);x,y=Q.tr().transform(lo,la);D='/tmp/orto/okno-%s/'%n;os.makedirs(D,exist_ok=True)
for f in ('DMP1.npz','li.py'): shutil.copy('/tmp/orto/li/'+f,D)
z=np.load(D+'DMP1.npz');nx=-(-int(z['meta'][0])//128);x0,y0=-591662,-1132310
np.save(D+'DMP1_idx.npy',np.array(sorted({r*nx+c for c in range(int(x-rx-x0)//128,int(x+rx-x0)//128+1) for r in range(int(y0-y-ry)//128,int(y0-y+ry)//128+1)})))
subprocess.run([sys.executable,os.path.abspath(T+'/vysky.py'),'beh','DMP1','4'],cwd=D,check=True,env={**os.environ,'PYTHONPATH':D})
exec(open(T+'/laser.py').read().split('def tvar')[0].replace("L='/tmp/orto/li/'","L=D"));A=F('DMP1').okno(int(x)-rx,int(y)+ry,2*rx,2*ry);np.save(W+n+'.npy',A);print('výšky',A.shape,np.nanmin(A),np.nanmax(A))
E={(k,m):v for k,m,v in json.load(open(W+'tfw.json'))};Z=json.load(open(W+'zip.json'));O=np.zeros((8*ry,8*rx,3),np.uint8)
for k in Z:
    for l in Z[k]:
        v=E.get((k,l[0][:-4])) if l[0].endswith('.tif') else None
        if not v or not (v[4]-rx<x<v[4]+2500+rx and v[5]-2000-ry<y<v[5]+ry): continue # okno môže ležať na viacerých listoch
        q=[k,l,v[4]-v[0]/2,v[5]-v[3]/2,v[0]];im=Q.pas(k,l,q,{'k':[(x+e,y+d) for d in range(-ry,ry+1,80) for e in ({0}|set(range(-rx,rx+1,80)))],'b':{}})
        if im is None: im=cv2.imdecode(np.frombuffer(Q.clen(k,l),np.uint8),1)
        g=q[4];X=((x-rx+(np.arange(8*rx)+.5)/4-q[2])/g).astype(int);Y=((q[3]-(y+ry-(np.arange(8*ry)+.5)/4))/g).astype(int);a=(X>=0)&(X<im.shape[1]);b=(Y>=0)&(Y<im.shape[0])
        if a.any() and b.any(): c=im[Y[b]][:,X[a]];m=c.any(2);t=O[np.ix_(b,a)];t[m]=c[m];O[np.ix_(b,a)]=t;print('snímka',l[0],g,'m na bod')
cv2.imwrite(W+n+'.jpg',O,[1,92]) # 0,25 m na bod, riadok 0 = sever, rovnaké okno ako výšky
