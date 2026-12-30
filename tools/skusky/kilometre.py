"""Vzdialenosti staníc po koľaji proti kilometrom v poriadku ŽSR: python3 -I tools/skusky/kilometre.py priečinok_s_tabuľkami
V priečinku sú tabuľky z www.zsr.sk (Pre cestujúcich, Cestovný poriadok) prevedené príkazom pdftotext -layout na 171.txt a podobne.
Poriadok má celé kilometre, rozdiel do 1 km je teda zaokrúhlenie. Potom porovná dĺžky v grafe staníc (assets/mapa-sr.json) s koľajou.
Známe zvláštnosti poriadku: Stará Turá (km 14), Hrachovište a Vaďovce (obe km 12), Valaliky a Valaliky terminál (obe km 9)."""
import json,re,glob,sys,collections,unicodedata,math
import os,heapq
A=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../assets/')
st=json.load(open(A+'siet/index.json'))['st']
import re,glob,unicodedata,json,math,collections
nz=lambda s:re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode().replace('os.st.','osobnastanica').replace('hl.st.','hlavnastanica').replace('nam.','n').replace('zast.','zastavka'))
N={}
for i,s in enumerate(st): N.setdefault(nz(s[0]),i)
Z={};KM={}
for f in sorted(glob.glob(sys.argv[1]+'/*.txt')):
    tab=[]; prev=-1; asc=None
    for l in open(f):
        m=re.match(r'^\s{1,8}(\d{1,3})\s([A-ZŠČŤŽĽŇĎÁÉÍÓÚ].*)$',l)
        if 'Zo stanice' in l or 'Vlak ' in l: tab.append([])
        if not m or not tab: continue
        n=re.split(r'\s{3,}|\s\d',m[2])[0].strip()
        n=re.sub(r'(os\. ?st\.)','osobná stanica',n);n=re.sub(r'hl\. ?st\.','hlavná stanica',n)
        n=re.sub(r'zast\.$','zastávka',n)
        k=nz(n)
        if k in N: tab[-1].append((int(m[1]),N[k]))
        else: Z[n]=f[-7:-4]
    for T in tab:
        for (a,x),(b,y) in zip(T,T[1:]):
            if x!=y: KM.setdefault((min(x,y),max(x,y)),set()).add((abs(b-a),f[-7:-4]))
# siet: graf po hranach
E={};W=collections.defaultdict(list);POS=collections.defaultdict(list)
import heapq
for f in glob.glob(A+'siet/*.json'):
    if f.endswith('index.json'): continue
    d=json.load(open(f))
    if 'e' not in d: continue
    for q,e in enumerate(d['e']):
        i=d['g']+q;p=e['p'];x,y=p[0]/1e7,p[1]/1e7;L=0
        for k in range(2,len(p),2):
            c=math.cos(math.radians(y));dx,dy=p[k]/1e7,p[k+1]/1e7;L+=math.hypot(dx*111320*c,dy*111200);x+=dx;y+=dy
        E[i]=(L,e.get('a') or [],e.get('b') or [],e.get('rz',1435))
        for s,a in e.get('st',[]): POS[s].append((i,a/1e5*L))
print('hrán',len(E),'nenájdené mená',len(Z),list(Z.items())[:60])
def cesta(a,b,mx):
    H=[];best={};ci={}
    for i,s in POS[b]: ci.setdefault(i,[]).append(s)
    for i,s in POS[a]:
        for o in (0,1): heapq.heappush(H,(0,i,o,s))
        for q in ci.get(i,[]): return abs(q-s)
    fin=1e18
    # stav: (vzd, hrana, smer 0=k b koncu, poloha)
    vis=set()
    while H:
        d,i,o,s=heapq.heappop(H)
        if d>min(mx,fin): break
        L,ea,eb,rz=E[i]
        for q in ci.get(i,[]):
            r=(q-s) if o==0 else (s-q)
            if r>=0: fin=min(fin,d+r)
        dd=d+((L-s) if o==0 else s)
        for l in (eb if o==0 else ea):
            j,z=l//2,l%2
            if j not in E or (j,z) in vis: continue
            vis.add((j,z)); heapq.heappush(H,(dd,j,0 if z==0 else 1,0 if z==0 else E[j][0]))
    return fin if fin<1e17 else None
R=[];nic=0
for (x,y),v in KM.items():
    k=sorted(v)[0]; c=cesta(x,y,(k[0]+12)*1000*1.6)
    if c is None: nic+=1; R.append((99,st[x][0],st[y][0],k,None)); continue
    R.append((c/1000-k[0],st[x][0],st[y][0],sorted(v),round(c/1000,2)))
R.sort(key=lambda r:-abs(r[0]));print('dvojíc',len(R),'bez cesty',nic,'mimo zaokrúhlenia',sum(abs(r[0])>1.05 for r in R))
for r in R:
    if abs(r[0])>1.05: print(round(r[0],2),*r[1:])

G=json.load(open(A+'mapa-sr.json'))['g'];L={}
for a,q in enumerate(G):
    for n,l in q[0]+q[1]: L[min(a,n>>1),max(a,n>>1)]=min(l,L.get((min(a,n>>1),max(a,n>>1)),1e9))
for (a,b),l in L.items():
    c=cesta(a,b,l*2+4000) if a!=b else None
    if c and abs(c-l)>300: print('graf',st[a][0],st[b][0],l,'koľaj',round(c))
