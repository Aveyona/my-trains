# Z nahrávok s licenciou CC0 vyrobí tiché zvuky herne Disrespect do assets/nahravky (herna-*.mp3, snooker-ruch.mp3). Treba numpy a ffmpeg.
# Vstup v aktuálnom priečinku ako mono 44100 Hz f32le: h59194 (ruleta v kasíne Evian), h540369 a h542642 (žetóny) z freesound.org, s_*.ogg = základná sada zvukov My Snooker (len CC0).
import numpy as np,subprocess,os
sr=44100;K=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../assets/nahravky');os.makedirs(K,exist_ok=True)
def nac(f,a=0,b=None):x=np.fromfile(f,np.float32).astype(float);return x[int(a*sr):int(b*sr) if b else None]
def ogg(f):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).astype(float)
def filt(x,hp=None,lp=None,r=2):
    n=1<<int(np.ceil(np.log2(len(x)+sr)));X=np.fft.rfft(x,n);f=np.fft.rfftfreq(n,1/sr);H=np.ones(len(f))
    if hp:H/=np.sqrt(1+(hp/np.maximum(f,1))**(2*r))
    if lp:H/=np.sqrt(1+(f/lp)**(2*r))
    return np.fft.irfft(X*H,n)[:len(x)]
def okraj(x,a,b):x=x.copy();n=int(a*sr);m=int(b*sr);x[:n]*=np.linspace(0,1,n);x[-m:]*=np.linspace(1,0,m)**1.6;return x
def odsum(x,sum_,sila=1.6,dno=0.12):
    # odčíta ustálený ruch kasína nameraný v tichej časti nahrávky
    N=2048;h=N//4;w=np.hanning(N+1)[:N];M=np.mean([abs(np.fft.rfft(sum_[i:i+N]*w)) for i in range(0,len(sum_)-N,h)],0);y=np.concatenate([np.zeros(N),x,np.zeros(N)]);S=np.array([np.fft.rfft(y[i:i+N]*w) for i in range(0,len(y)-N,h)]);G=np.clip(1-sila*M/(abs(S)+1e-9),dno,1)
    G=np.array([np.convolve(g,np.ones(5)/5,'same') for g in G]);G=np.maximum(G,(np.vstack([G[:1],G[:-1]])+G+np.vstack([G[1:],G[-1:]]))/3);o=np.zeros(len(y))
    for i,s in enumerate(S*G):o[i*h:i*h+N]+=np.fft.irfft(s,N)*w
    return (o/1.5)[N:N+len(x)]
def vrchol(x,v):return x*v/abs(x).max()
def mp3(x,meno,br='64k'):
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-map_metadata','-1','-ar','32000' if len(x)>3*sr else '44100','-b:a',br,f'{K}/{meno}.mp3'],input=x.astype(np.float32).tobytes(),check=True);print(meno,round(len(x)/sr,2),'s, špička',round(abs(x).max(),2),'dB',round(20*np.log10(np.sqrt((x**2).mean())),1))
ticho=nac('h59194.f32',24.4,26.7)
# koleso: guľôčka po dreve, hlasitosť vyrovnaná, aby roztočenie nebolo ranou a koniec nezanikol
x=odsum(filt(nac('h59194.f32',0.32,7.82),180,7000),filt(ticho,180,7000));e=np.sqrt(np.convolve(x**2,np.ones(sr//4)/(sr//4),'same'))+1e-5;x*=(e/np.median(e))**-0.55;x=np.tanh(x/(6*np.sqrt((x**2).mean())))
u=np.arange(len(x))/sr;x*=np.interp(u,[0,0.35,3,5,6.6,7.4,7.5],[0,1,0.9,0.7,0.25,0,0]);mp3(vrchol(x,0.5),'herna-koleso')
# dopad: guľôčka preskakuje priehradky a zapadne; posledné ťuknutia sú tichšie
x=okraj(odsum(filt(nac('h59194.f32',19.98,21.66),250,8000),filt(ticho,250,8000),1.8,0.06),0.01,0.2);u=np.arange(len(x))/sr;x=np.sign(x)*abs(x)**0.9;x*=np.interp(u,[0,0.8,1.68],[1,0.85,0.5]);mp3(vrchol(x,0.6),'herna-dopad','96k')
mp3(vrchol(okraj(filt(nac('h540369.f32',0,0.36),200,7500),0.001,0.12),0.6),'herna-zeton','96k')
mp3(vrchol(okraj(filt(nac('h542642.f32',0.46,1.86),200,7500),0.02,0.35),0.6),'herna-zetony','96k')
# výhra: tri tiché tóny ako malý vibrafón, vlastný zvuk
t=np.arange(int(1.9*sr))/sr;x=np.zeros(len(t))
for f,z in [(392,0),(493.88,0.13),(587.33,0.26)]:
    u=np.maximum(t-z,0);x+=(t>=z)*(1-np.exp(-u/0.006))*(np.sin(2*np.pi*f*u)*np.exp(-u/0.5)+0.16*np.sin(2*np.pi*f*3.98*u)*np.exp(-u/0.09))
mp3(vrchol(okraj(x,0.002,0.4),0.5),'herna-vyhra','96k')
# snooker spoza dverí: pár strkov za 16 s, tlmené, s dozvukom miestnosti
R=np.random.default_rng(147);L=16*sr;x=np.zeros(L+3*sr)
def daj(f,t,v):y=ogg('s_'+f+'.ogg');y=y/abs(y).max()*v;i=int(t*sr);x[i:i+len(y)]+=y[:len(x)-i]
for f,z,v in [('cue-strike-09',0.6,.5),('ball-hard-01',1.25,.8),('cushion-01',2.1,.35),('ball-soft-01',2.75,.25),('cue-strike-10',5.4,.45),('ball-hard-02',5.95,.7),('pot-drop-02',6.75,.55),('cue-strike-11',10.2,.5),('ball-hard-03',10.95,.75),('ball-soft-02',11.3,.3),('cushion-02',11.75,.35),('cushion-03',12.9,.2)]:daj(f,z,v)
n=int(0.9*sr);ir=R.standard_normal(n)*np.exp(-np.arange(n)/sr/0.16);ir/=np.sqrt((ir**2).sum());N=1<<int(np.ceil(np.log2(len(x)+n)));moz=np.fft.irfft(np.fft.rfft(x,N)*np.fft.rfft(ir,N),N)[:len(x)]
y=filt(x*0.6+moz*0.9,120,900);y[:3*sr]+=y[L:L+3*sr];mp3(vrchol(y[:L],0.5),'snooker-ruch','48k')
