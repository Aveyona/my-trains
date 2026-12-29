"""Sedia všetky kostoly, veže a vodojemy na teréne? Bez prehliadača porovná výšku zeme uloženú v assets/kostoly.json
(z laserového merania povrchu) s výškovou mapou, z ktorej hra stavia terén, a zmeria sklon terénu pod pôdorysom.
python3 tools/skusky/usadenie-vysky.py [priečinok na dlaždice] ; vypíše súhrn a najväčšie rozdiely, všetko uloží do usadenie.json.
S voľbou --zapis uloží výšku terénu pod stavbami do tools/kostoly/teren.json, podľa ktorej vystup.py opraví výšky stavieb.
Trvá asi minútu, dlaždice si nechá na ďalšie spustenie. Treba numpy a pillow. Nevidí úpravy terénu v hre (násypy, mosty), na to je usadenie.py."""
import sys,os,json,math,io,subprocess,concurrent.futures as cf,numpy as np
from PIL import Image
T=os.path.dirname(os.path.abspath(__file__));ZAPIS='--zapis' in sys.argv;A=[a for a in sys.argv[1:] if a!='--zapis'];D=(A[0] if A else '/tmp/dlazdice').rstrip('/')+'/';os.makedirs(D,exist_ok=True)
Z=14;N=512;V=json.load(open(T+'/../../assets/kostoly.json'))['v']
px=lambda lo,la:((lo+180)/360*2**Z*N-.5,(1-math.asinh(math.tan(math.radians(la)))/math.pi)/2*2**Z*N-.5)
def body(q):
    lo,la=q[0]/1e6,q[1]/1e6;a=math.radians(q[3]/10);c,s=math.cos(a),math.sin(a);ky=111200.;kx=111320*math.cos(math.radians(la));o=[(lo,la)]
    for p in q[8]:
        for i in range(4,len(p),2): x,z=(p[i]*c-p[i+1]*s)/10,(p[i]*s+p[i+1]*c)/10;o.append((lo+x/kx,la-z/ky))
    return [px(*b) for b in o]
B=[body(q) for q in V];K=sorted({(int(x+d)//N,int(y+e)//N) for b in B for x,y in b for d in (0,1) for e in (0,1)})
def stiahni(k):
    f=D+'%d-%d-%d.webp'%(Z,*k)
    if not os.path.exists(f):
        r=subprocess.run(['curl','-sf','--retry','3','-o',f+'.x','https://tiles.mapterhorn.com/%d/%d/%d.webp'%(Z,*k)])
        if r.returncode: return k,None
        os.replace(f+'.x',f)
    a=np.asarray(Image.open(f).convert('RGB')).astype(np.float32);return k,a[...,0]*256+a[...,1]+a[...,2]/256-32768
# spracovanie po dlaždiciach, aby sa všetky naraz nedržali v pamäti
W={}
for b in B:
    for x,y in b:
        for d in (0,1):
            for e in (0,1): i,j=int(x)+d,int(y)+e;W.setdefault((i//N,j//N),set()).add((i,j))
H={};zle=0
with cf.ThreadPoolExecutor(12) as P:
    for k,a in P.map(stiahni,K):
        if a is None: zle+=1;continue
        for i,j in W[k]: H[i,j]=float(a[j%N,i%N])
def vyska(x,y):
    i,j=int(x),int(y);f,g=x-i,y-j
    try: return (H[i,j]*(1-f)+H[i+1,j]*f)*(1-g)+(H[i,j+1]*(1-f)+H[i+1,j+1]*f)*g
    except KeyError: return None
O=[];TE={}
for q,b in zip(V,B):
    h=[vyska(*p) for p in b]
    if None in h: continue
    TE['%d,%d'%(q[0],q[1])]=round(h[0],1)
    O.append(dict(la=q[1]/1e6,lo=q[0]/1e6,druh=q[4]&7,rozdiel=round(h[0]-q[2]/10,1),vyssie=round(max(h)-h[0],1),nizsie=round(h[0]-min(h),1)))
json.dump(O,open(D+'usadenie.json','w'))
if ZAPIS: json.dump(TE,open(T+'/../kostoly/teren.json','w'),separators=(',',':'))
r=np.array([o['rozdiel'] for o in O]);a=np.abs(r)
print('stavieb',len(O),'dlaždíc',len(K),'chýba',zle,'| rozdiel terén hry − meranie: medián',np.median(r),'priemerná odchýlka',round(float(a.mean()),2),'| nad 1,5 m',int((a>1.5).sum()),'nad 2,5 m',int((a>2.5).sum()))
print('terén klesá pod stavbou o viac než základ 4,5 m:',sum(o['nizsie']>4.5 for o in O),'| stúpa o viac než 2,5 m:',sum(o['vyssie']>2.5 for o in O))
for n,k in (('rozdiel',lambda o:-abs(o['rozdiel'])),('klesá',lambda o:-o['nizsie']),('stúpa',lambda o:-o['vyssie'])):
    print(n)
    for o in sorted(O,key=k)[:12]: print('  ',o)
