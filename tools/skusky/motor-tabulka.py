# tabuľka zložiek (dB pod najsilnejšou) pre pol otáčky 1..72, priemer viac úsekov: súbor a b ot [a b ot ...]
import subprocess,sys,numpy as np
f=sys.argv[1];S=6000;N=6000;Q=N*8;d=S/Q;R=[]
T=list(map(float,sys.argv[2:]))
for a,b,r in zip(T[::3],T[1::3],T[2::3]):
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-ss',str(a),'-t',str(b-a),'-i',f,'-vn','-ac','1','-ar',str(S),'-f','f32le','-'],capture_output=True).stdout,np.float32)
    A=np.mean([np.abs(np.fft.rfft(x[i:i+N]*np.hanning(N),Q))**2 for i in range(0,len(x)-N+1,N//2)],0);D=10*np.log10(A+1e-12);v=[]
    for k in range(1,int(__import__("os").environ.get("K","72"))+1):
        j=round(k*r/120/d);w=round(1.5/d);p=D[max(0,j-w):j+w+1].max();g=np.median(D[max(0,j-round(9/d)):j+round(9/d)]);v.append(p if p-g>7 else g-5)
    v=np.array(v);R.append(v-v.max())
v=np.mean(R,0);v-=v.max();print(f,'['+', '.join(str(int(min(48,round(-z)))) for z in v)+']')
