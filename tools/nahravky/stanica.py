# Z nahrávok freesound.org (CC0) vyrobí zvuky stanice do assets/nahravky: stanica-hala a stanica-vonku (slučky), stanica-ludia (rozhovory pri ľuďoch), stanica-kroky (kroky, dvere), stanica-kufor a stanica-dazd (slučky).
# Slová rozhovorov sú rozstrihané v tichých miestach a poprehadzované: ostáva skutočný ľudský hlas a melódia reči, vetám sa rozumieť nedá. Treba numpy a ffmpeg.
# Vstup v priečinku z prvého parametra: h<číslo>.f32 = mono 32000 Hz f32le. Vypíše tabuľky pre src/stanica-ludia.js.
import numpy as np,subprocess,json,os,sys
sr=32000;Z=sys.argv[1];K=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../assets/nahravky');G=np.random.default_rng(7)
def nac(i):return np.fromfile(f'{Z}/h{i}.f32',np.float32).astype(float)
def filt(x,hp=None,lp=None):
    n=1<<int(np.ceil(np.log2(len(x)+sr)));X=np.fft.rfft(x,n);f=np.fft.rfftfreq(n,1/sr);H=np.ones(len(f))
    if hp:H/=np.sqrt(1+(hp/np.maximum(f,1))**6)
    if lp:H/=np.sqrt(1+(f/lp)**6)
    return np.fft.irfft(X*H,n)[:len(x)]
def db(x,m):n=len(x)//m;return 20*np.log10(np.sqrt((x[:n*m].reshape(n,m)**2).mean(1))+1e-6)
def mp3(x,meno,br='48k'):
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-map_metadata','-1','-b:a',br,f'{K}/{meno}.mp3'],input=x.astype(np.float32).tobytes(),check=True);print(meno,round(len(x)/sr,2),'s špička',round(abs(x).max(),2),os.path.getsize(f'{K}/{meno}.mp3')//1024,'kB')
def bezsumu(x,k=1.5,dno=.18):
    N=1024;h=256;w=np.hanning(N+1)[:N];y=np.concatenate([np.zeros(N),x,np.zeros(N)]);S=np.array([np.fft.rfft(y[i:i+N]*w) for i in range(0,len(y)-N,h)]);A=abs(S);M=np.percentile(A[4:-4],12,axis=0)*1.5;g=np.clip(1-k*M/(A+1e-9),dno,1)
    g=(np.vstack([g[:1],g[:-1]])+g+np.vstack([g[1:],g[-1:]]))/3;g=np.array([np.convolve(q,np.ones(5)/5,'same') for q in g]);o=np.zeros(len(y))
    for i,s in enumerate(S*g):o[i*h:i*h+N]+=np.fft.irfft(s,N)*w
    return (o/1.5)[N:N+len(x)]
def slucka(x,D,P,meno,rms,od=0,do=None,br='48k'):
    m=sr//20;e=db(x,m);w=int((D+P)*20);kon=min(len(e)-w-2,int(do*20)-w if do else 10**9)
    b=min(range(max(2,int(od*20)),max(3,kon),5),key=lambda k:(np.sort(e[k:k+w])[-8]-np.median(e[k:k+w]))+abs(e[k:k+60].mean()-e[k+w-60:k+w].mean()));y=x[b*m:b*m+int((D+P)*sr)]
    L=int(D*sr);p=int(P*sr);u=np.linspace(0,1,p);z=y[:L].copy();z[:p]=z[:p]*np.sqrt(u)+y[L:L+p]*np.sqrt(1-u)
    en=np.sqrt(np.convolve(np.concatenate([z[-1600:],z,z[:1600]])**2,np.ones(3200)/3200,'same'))[1600:-1600];g=np.minimum(1,(np.median(en)*2.4/en)**.7);g=np.convolve(np.concatenate([g[-400:],g,g[:400]]),np.ones(801)/801,'same')[400:-400];z*=g
    z*=rms/np.sqrt((z**2).mean());z=np.tanh(z/.8)*.8;print('  od',b/20,'s');mp3(np.concatenate([z[-sr//4:],z,z[:sr//4]]),meno,br)
def vyska(y):
    F=[]
    for i in range(0,len(y)-1600,800):
        q=y[i:i+1600]*np.hanning(1600)
        if np.sqrt((q**2).mean())<.4*np.sqrt((y**2).mean()):continue
        a=np.fft.irfft(abs(np.fft.rfft(q,4096))**2);a/=a[0]+1e-12;k=80+np.argmax(a[80:410])
        if a[k]>.35:F.append(sr/k)
    return (np.median(F),len(F)) if F else (0,0)
def prehod(y):
    # strihá v najtichších miestach po 0,22 až 0,6 s a kúsky poprehadzuje, prvý a posledný nech nie sú na svojom mieste
    m=320;e=np.convolve(db(y,m),np.ones(3)/3,'same');R=[0]
    while len(e)-R[-1]>60:a=R[-1]+22;R.append(a+int(np.argmin(e[a:min(R[-1]+60,len(e))])))
    R.append(len(e));L=[y[max(0,a*m-160):b*m+160] for a,b in zip(R,R[1:]) if b-a>6]
    if len(L)<3:return None
    P=np.arange(len(L));n=0
    while (any(P[i+1]==P[i]+1 for i in range(len(P)-1)) or P[0]==0) and n<400:P=G.permutation(len(L));n+=1
    o=L[P[0]].copy();f=320;u=np.linspace(0,1,f)
    for i in P[1:]:q=L[i].copy();o[-f:]=o[-f:]*np.sqrt(1-u)+q[:f]*np.sqrt(u);o=np.concatenate([o,q[f:]])
    return o
def hovory():
    V=[]
    for i in ('232174','232175','187032','480797','594415'):
        x=bezsumu(filt(nac(i),110,7000));e=np.convolve(db(x,1600),np.ones(3)/3,'same');pr=np.percentile(e,20 if i=='187032' else 30)+(3 if i in('187032','480797') else 7);H=np.flatnonzero(e>pr);a=b=H[0];L=[]
        for k in H[1:]:
            if k-b>(12 if i=='187032' else 5):L.append((a,b));a=k
            b=k
        L.append((a,b))
        for a,b in L:
            for s in range(a,b,64):
                t=min(b,s+(b-s if b-s<90 else 64))
                if t-s<26:continue
                y=x[max(0,s-1)*1600:(t+2)*1600];f,n=vyska(y)
                if n<6 or f>285 or (f<150 if i in ('232174','232175') else f>(240 if i=='187032' else 200)) or (i=='594415' and s>1540):continue
                V.append((np.median(e[s:t])-np.percentile(e,20)+(20 if i=='187032' else 0),f,y,i,s/20))
    V.sort(key=lambda q:-q[0]);print('úsekov',len(V),[(q[3][:3],round(q[4],1),round(len(q[2])/sr,1),int(q[1]),round(q[0])) for q in V]);return V
if __name__=='__main__':
    os.makedirs(K,exist_ok=True)
    slucka(filt(nac('545157'),110,9000),36,4,'stanica-hala',.1,br='40k');slucka(filt(nac('232175'),140,5200),28,4,'stanica-vonku',.1,od=30,br='40k')
    V=hovory();out=[np.zeros(sr//4)];T=[];pos=.25;pocet=[0,0]
    for s,f,y,i,_ in V:
        z=1 if i in ('232174','232175') else 0
        if pocet[z]>=9:continue
        y=prehod(y)
        if y is None or len(y)<1.1*sr:continue
        y=y[:int(3.6*sr)];e=np.sqrt(np.convolve(y**2,np.ones(9600)/9600,'same'))+1e-4;y=y*(np.median(e)/e)**.45;n=int(.05*sr);r=int(.14*sr);y[:n]*=np.linspace(0,1,n);y[-r:]*=np.linspace(1,0,r);y*=.12/np.sqrt((y**2).mean());y=np.tanh(y/.7)*.7
        pocet[z]+=1;T.append([z,round(pos,2),round(len(y)/sr,2)]);out+=[y,np.zeros(int(.25*sr))];pos+=len(y)/sr+.25
    mp3(np.concatenate(out),'stanica-ludia','40k');print('HOVOR',json.dumps(T))
    out=[np.zeros(sr//4)];pos=.25;T=[]
    for i,kolko in (('545543',8),('205748',6)):
        x=filt(nac(i),70,9000);e=db(x,320);L=[]
        for k in np.argsort(-e):
            if all(abs(k-j)>45 for j in L) and 5<k<len(e)-30:L.append(int(k))
            if len(L)>=kolko+6:break
        for k in L[3:3+kolko]:
            y=x[(k-3)*320:(k+22)*320].copy();y[:200]*=np.linspace(0,1,200);y[-3200:]*=np.linspace(1,0,3200)**1.5;y*=.7/abs(y).max();T.append([0 if i=='545543' else 1,round(pos,2),round(len(y)/sr,2)]);out+=[y,np.zeros(sr//5)];pos+=len(y)/sr+.2
    x=filt(nac('403537'),60,9000);e=db(x,1600)
    for k in sorted(k for k in np.argsort(-e)[:14] if 4<=k<len(e)-24):
        if T and T[-1][0]==2 and k-T[-1][3]<30:continue
        y=x[(k-4)*1600:(k+24)*1600].copy();y[:400]*=np.linspace(0,1,400);y[-12800:]*=np.linspace(1,0,12800);y*=.7/abs(y).max();T.append([2,round(pos,2),round(len(y)/sr,2),int(k)]);out+=[y,np.zeros(sr//5)];pos+=len(y)/sr+.2
    mp3(np.concatenate(out),'stanica-kroky','64k');print('KROKY',json.dumps([t[:3] for t in T]))
    slucka(filt(nac('192358'),220,8000),6,1,'stanica-kufor',.1,od=13,do=22);slucka(filt(nac('779235'),200,10000),12,2,'stanica-dazd',.1,od=1)
