"""Kostoly 5: obsah súborov ZIP ortofotomozaiky a poloha listov → zip.json, tfw.json. Pracovný priečinok je v premennej KOSTOLY (/tmp/kostoly)."""
import os;W=os.environ.get('KOSTOLY','/tmp/kostoly').rstrip('/')+'/'
os.chdir(W)
import os,sys,struct,json,re,subprocess,zlib;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from letecke import rd,B,CASTI,clen
import concurrent.futures as cf
Z={}
for k in CASTI:
    u=B%k;h=subprocess.run(['curl','-s','-D','-','-o','/dev/null','-r','0-9',u],capture_output=True,text=True).stdout;N=int(re.search(r'(?i)content-range:.*/(\d+)',h).group(1));e=rd(u,N-70000,70000)
    i=e.rfind(b'PK\x06\x06')
    if i>=0: n,cs,co=struct.unpack('<QQQ',e[i+32:i+56])
    else: i=e.rfind(b'PK\x05\x06');n,cs,co=struct.unpack('<HII',e[i+10:i+20])
    c=b''.join(rd(u,a,min(4000000,co+cs-a)) for a in range(co,co+cs,4000000));p=0;L=[]
    while c[p:p+4]==b'PK\x01\x02':
        m,=struct.unpack('<H',c[p+10:p+12]);s=list(struct.unpack('<II',c[p+20:p+28]));nl,xl,cl=struct.unpack('<HHH',c[p+28:p+34]);o,=struct.unpack('<I',c[p+42:p+46]);nm=c[p+46:p+46+nl].decode('cp852');x=c[p+46+nl:p+46+nl+xl];q=0
        while q+4<=len(x):
            t,l=struct.unpack('<HH',x[q:q+4])
            if t==1:
                v=list(struct.unpack('<%dQ'%(l//8),x[q+4:q+4+l//8*8]))
                if s[1]==0xffffffff:s[1]=v.pop(0)
                if s[0]==0xffffffff:s[0]=v.pop(0)
                if o==0xffffffff:o=v.pop(0)
            q+=4+l
        L.append([nm,m,s[0],s[1],o]);p+=46+nl+xl+cl
    Z[k]=L;print(k,N,len(L),L[1:4],flush=True)
json.dump(Z,open('zip.json','w'))
J=[(k,l) for k in Z for l in Z[k] if l[0].endswith('.tfw')];print(len(J),flush=True)
def f(q):
    k,l=q
    try: return [k,l[0][:-4],[float(v) for v in clen(k,l).split()]]
    except Exception as e: return None
with cf.ThreadPoolExecutor(14) as p: T=[t for t in p.map(f,J) if t]
json.dump(T,open('tfw.json','w'));print('KONIEC',len(T),T[:1])
