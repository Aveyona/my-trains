# Z nahrávok freesound.org (CC0, čísla nižšie) vyrobí slučky vravy a krátke štekoty do assets/nahravky. Treba numpy a ffmpeg.
# Vstup v aktuálnom priečinku: h<číslo>.f32 = zvuk ako mono 44100 Hz: ffmpeg -t 215 -i nahravka.mp3 -ac 1 -ar 44100 -f f32le h<číslo>.f32
# Vypíše tabuľku štekotov [pes, začiatok, dĺžka] pre STEKY v src/nahravky.js.
import numpy as np,subprocess,json,os
sr=44100;K=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../assets/nahravky');os.makedirs(K,exist_ok=True)
def nac(i):return np.fromfile(f'h{i}.f32',np.float32).astype(float)
def filt(x,hp,lp=None):
    n=1<<int(np.ceil(np.log2(len(x)+sr)));X=np.fft.rfft(x,n);f=np.fft.rfftfreq(n,1/sr);H=1/np.sqrt(1+(hp/np.maximum(f,1))**6)
    if lp:H/=np.sqrt(1+(f/lp)**6)
    return np.fft.irfft(X*H,n)[:len(x)]
def mp3(x,meno,br):subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-map_metadata','-1','-ar','32000','-b:a',br,f'{K}/{meno}.mp3'],input=x.astype(np.float32).tobytes(),check=True)
D=40;P=4
for i,meno,hp,lp in [('360703','stanica-hala',120,None),('459161','stanica-vonku',150,None),('46310','vagon-tichy',130,None),('424974','vagon-plny',150,None)]:
    x=filt(nac(i),hp,lp);m=sr//20;n=len(x)//m;e=20*np.log10(np.sqrt((x[:n*m].reshape(n,m)**2).mean(1))+1e-6);w=(D+P)*20
    best=min(range(20,n-w-10,10),key=lambda k:(lambda q:(np.sort(q)[-8]-np.median(q))+abs(q[:80].mean()-q[-80:].mean())*0.7-(np.median(q)-np.median(e))*0.5)(e[k:k+w]))
    y=x[best*m:best*m+(D+P)*sr];L=D*sr;p=P*sr;u=np.linspace(0,1,p);z=y[:L].copy();z[:p]=z[:p]*np.sqrt(u)+y[L:L+p]*np.sqrt(1-u)
    # stlmiť vyčnievajúce rany
    en=np.sqrt(np.convolve(np.concatenate([z[-2205:],z,z[:2205]])**2,np.ones(4410)/4410,'same'))[2205:-2205];med=np.median(en);g=np.minimum(1,(med*1.9/en)**0.8);g=np.convolve(np.concatenate([g[-441:],g,g[:441]]),np.ones(883)/883,'same')[441:-441];z=z*g
    z*=0.1/np.sqrt((z**2).mean());z=np.tanh(z/0.8)*0.8
    ce=np.concatenate([z[-sr//4:],z,z[:sr//4]]) # presah na oboch koncoch, posun mp3 potom neprekáža
    mp3(ce,meno,'64k');print(meno,'od',best/20,'s špička',round(abs(z).max(),2),'pokles rán',round(20*np.log10(g.min()),1))
out=[];T=[];pos=int(0.3*sr);out.append(np.zeros(pos))
for druh,(i,hp,mez) in enumerate([('212454',120,.62),('213855',250,.62),('166421',130,.62)]):
    x=filt(nac(i),hp);m=sr//100;n=len(x)//m;e=20*np.log10(np.sqrt((x[:n*m].reshape(n,m)**2).mean(1))+1e-6);H=e>max(np.percentile(e,25)+14,e.max()-20)
    R=np.flatnonzero(H);G=[];a=b=R[0]
    for k in R[1:]:
        if k-b>mez*100:G.append((a,b));a=k
        b=k
    G.append((a,b));C=[(a,b) for a,b in G if 0.09<=(b-a)/100<=2.6]
    # čo najtichšie pozadie okolo
    C.sort(key=lambda q:-(e[q[0]:q[1]+1].max()-np.median(np.concatenate([e[max(0,q[0]-25):max(0,q[0]-3)],e[q[1]+25:q[1]+50]]) if q[0]>30 else e)));C=sorted(C[:7]);print(i,len(G),[(a/100,round((b-a)/100,2)) for a,b in C])
    for a,b in C:
        s=max(0,(a-3)*m);k=(b+22)*m;y=x[s:k].copy();f=int(.02*sr);y[:f]*=np.linspace(0,1,f);r=int(.18*sr);y[-r:]*=np.linspace(1,0,r)**1.5;y*=0.7/abs(y).max();T.append([druh,round(pos/sr,2),round(len(y)/sr,2)]);out+= [y,np.zeros(int(.3*sr))];pos+=len(y)+int(.3*sr)
mp3(np.concatenate(out),'psy','64k');print(json.dumps(T),pos/sr)
