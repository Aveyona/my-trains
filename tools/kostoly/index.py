"""Kostoly 2: index dlaždíc povrchu DMP 1.0 (© ÚGKK SR, CC BY 4.0) a zoznam dlaždíc okolo kostolov do 2,5 km od trate. Pracovný priečinok je v premennej KOSTOLY (/tmp/kostoly)."""
import os;W=os.environ.get('KOSTOLY','/tmp/kostoly').rstrip('/')+'/'
import sys,struct,ctypes,json,math,numpy as np
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'));import letecke
from letecke import rd
from concurrent.futures import ThreadPoolExecutor as T
# poloha súboru dmp1_jtsk03.tif v ZIP: začiatok údajov, dĺžka v ZIP a po rozbalení
U='https://opendata.skgeodesy.sk/static/LLS/DMP1/DMP1_0_sjtsk03_bpv.zip';ST=207;CS=0x1b8e4b08d3;US=0x1c5324b76e;IFD=121590546288
letecke.okno(rd(U,ST+10**9,200000));so=letecke._so;N=66_000_000;K=4_000_000
with T(6) as p: d=b''.join(p.map(lambda a:rd(U,a,min(K,ST+CS-a)),range(ST+CS-N,ST+CS,K)))
o=np.empty(400_000_000,np.uint16);k=ctypes.c_int64();e=ctypes.c_int64();n=so.zosync(d,len(d),o.ctypes.data,len(o),ctypes.byref(k),ctypes.byref(e));o=o[:n];i=n-(US-IFD);b=o[i-200:i+200].astype(np.uint8).tobytes();z=b.find(b'\x00\x01\x04\x00\x01');j=i-200+z-8;base=IFD-j;H={}
for k in range(struct.unpack('<Q',b[z-8:z])[0]): t,y,m,v=struct.unpack('<HHQQ',o[j+8+20*k:j+28+20*k].astype(np.uint8).tobytes());H[t]=(y,m,v)
def pole(t): y,m,v=H[t];w={16:8,4:4}[y];return np.frombuffer(o[v-base:v-base+m*w].astype(np.uint8).tobytes(),'<u%d'%w).astype(np.int64)
off,ln=pole(324),pole(325);w_,h_=H[256][2],H[257][2];os.makedirs('/tmp/orto/li',exist_ok=True);os.chdir('/tmp/orto/li');np.savez('DMP1.npz',off=off,len=ln,meta=[w_,h_,128,128,ST,CS,US]);json.dump({'DMP1_0_sjtsk03_bpv':1},open('/tmp/orto/lz.json','w'))
open('li.py','w').write("import sys,os,json,struct,time,numpy as np\nsys.path.insert(0,%r)\nfrom letecke import rd as _r,okno\nrd=lambda u,a,n:_r(u,int(a),int(n))\nrozbal=lambda d:(*okno(d),0)\nS='https://opendata.skgeodesy.sk/static/LLS/DMP1/'\n"%os.path.join(os.path.dirname(os.path.abspath(letecke.__file__))))
from pyproj import CRS,Transformer
from pyproj.aoi import AreaOfInterest
t=Transformer.from_crs(CRS.from_epsg(4326),CRS.from_epsg(8353),always_xy=True,area_of_interest=AreaOfInterest(16.8,47.7,22.6,49.6));O={q['type'][0]+str(q['id']):q for q in json.load(open(W+'k.json'))['elements']};nx=-(-w_//128);x0,y0=-591662,-1132310;S=set();B={}
for l in json.load(open(W+'l.json')):
    if l['d']>2500 or l['S']<40: continue
    q=O[l['id']];R=[q['geometry']] if 'geometry' in q else [m['geometry'] for m in q['members'] if m['role']=='outer' and 'geometry' in m];P=[np.array(t.transform([p['lon'] for p in g],[p['lat'] for p in g])).T for g in R];B[l['id']]=[p.round(2).tolist() for p in P];a=np.concatenate(P);lo,hi=a.min(0)-14,a.max(0)+14
    S|={r*nx+c for c in range(int(lo[0]-x0)//128,int(hi[0]-x0)//128+1) for r in range(int(y0-hi[1])//128,int(y0-lo[1])//128+1)}
json.dump(B,open(W+'pod.json','w'));np.save('DMP1_idx.npy',np.array(sorted(S)));print(len(B),len(S),'teraz v /tmp/orto/li: python3 <tools>/vysky.py beh DMP1 8')
