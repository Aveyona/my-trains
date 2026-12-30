# sila násobkov pol otáčky pri známych otáčkach: súbor od do otáčky
import subprocess,sys,numpy as np
f,a,b,r=sys.argv[1],float(sys.argv[2]),float(sys.argv[3]),float(sys.argv[4]);S=6000
x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-ss',str(a),'-t',str(b-a),'-i',f,'-vn','-ac','1','-ar',str(S),'-f','f32le','-'],capture_output=True).stdout,np.float32)
N=6000;Q=N*8;o=[]
A=np.mean([np.abs(np.fft.rfft(x[i:i+N]*np.hanning(N),Q))**2 for i in range(0,len(x)-N+1,N//2)],0);D=10*np.log10(A+1e-12);d=S/Q
for k in range(2,41):
    h=k*r/120;j=round(h/d);w=round(1.5/d);p=D[j-w:j+w+1].max();g=np.median(D[max(0,j-round(9/d)):j+round(9/d)]);o.append((k/2,h,p,p-g))
m=max(z[2] for z in o);print(f,r,' '.join(f'{z[0]:g}r/{z[1]:.0f}Hz:{z[2]-m:.0f}(+{z[3]:.0f})' for z in o if z[3]>5))
