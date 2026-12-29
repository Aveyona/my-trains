"""Kostoly 8: assets/kostoly.json; steny.json a strechy.json = farby stien a striech pozreté na fotografiách. Použitie: python3 tools/kostoly/vystup.py assets/kostoly.json; potom zvýšiť VER v src/kostoly.js. Pracovný priečinok je v premennej KOSTOLY (/tmp/kostoly)."""
import os;W=os.environ.get('KOSTOLY','/tmp/kostoly').rstrip('/')+'/'
import pickle,json,math,numpy as np,os,collections,sys
from shapely.geometry import Polygon,Point,box
from pyproj import CRS,Transformer
from pyproj.aoi import AreaOfInterest
V=pickle.load(open(W+'casti.pkl','rb'));L={l['id']:l for l in json.load(open(W+'l.json'))};E={o['type'][0]+str(o['id']):o['tags'] for o in json.load(open(W+'k.json'))['elements']};FA=json.load(open(W+'farby.json')) if os.path.exists(W+'farby.json') else {}
ao=AreaOfInterest(16.8,47.7,22.6,49.6);tr=Transformer.from_crs(CRS.from_epsg(4326),CRS.from_epsg(8353),always_xy=True,area_of_interest=ao);bk=Transformer.from_crs(CRS.from_epsg(8353),CRS.from_epsg(4326),always_xy=True,area_of_interest=ao)
ST={k:256+int(v,16) for k,v in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'steny.json'))).items()}
SR={k:[1+int(c,16) if c else 0 for c in v] for k,v in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'strechy.json'))).items()} # strecha a helma podľa fotografie, prázdne = letecká snímka
D=lambda v:int(round(v*10));out=[];st=collections.Counter()
ok_=lambda i:4 if E[i].get('building:material')=='wood' else 0
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from vlastne import VLASTNE,ZVONICE
def vl_cast(p,e,r,st,hl):
    if isinstance(p,tuple): u0,v0,u1,v1=p;p=[(u0,v0),(u1,v0),(u1,v1),(u0,v1)]
    us=[a[0] for a in p];vs=[a[1] for a in p];H=dict(z=(0,min(us)),v=(0,max(us)),s=(1,min(vs)),j=(1,max(vs)));n=len(p);m=0;N=[]
    for j in range(n):
        A,B=p[j],p[(j+1)%n];ll=math.hypot(B[0]-A[0],B[1]-A[1]);N.append((A,(-(B[1]-A[1])/ll,(B[0]-A[0])/ll)))
        if any(abs(A[H[c][0]]-H[c][1])<.01 and abs(B[H[c][0]]-H[c][1])<.01 for c in st): m|=1<<j
    mx=max(min((x-A[0])*q[0]+(y-A[1])*q[1] for j,(A,q) in enumerate(N) if not m>>j&1) for x in np.linspace(min(us),max(us),33) for y in np.linspace(min(vs),max(vs),33))
    return [D(e),int(round((r-e)/mx*100)),m,hl]+[D(a) for q in p for a in q]
def kon(p): return p if p.geom_type=='Polygon' else max(p.geoms,key=lambda q:q.area)
for i,v in V.items():
    l=L[i];t=E[i];lo,la=bk.transform(v['cx'],v['cy']);x0,y0=tr.transform(lo,la);x1,y1=tr.transform(lo,la+.001);fi=math.atan2(x1-x0,y1-y0) # sever v sieti: odchýlka v smere hodín
    g=v['g']-fi;main=[Polygon(c['p']) for c in v['C'] if c['t'][0]=='h'];parts=[]
    for c in v['C']:
        P=Polygon(c['p']).buffer(0)
        if P.is_empty: continue
        P=kon(P);r=min(1.1,.18*min(P.bounds[2]-P.bounds[0],P.bounds[3]-P.bounds[1]));Q=P.buffer(-r,join_style=2).buffer(r,join_style=2);Q=kon(Q) if not Q.is_empty else P;Q=kon(Q.simplify(.45));H=Q.convex_hull
        if Q.area/H.area>.8: Q=H.simplify(.3)
        if Q.area<4: continue
        q=[list(p) for p in Q.exterior.coords[:-1]]
        if sum(a[0]*b[1]-b[0]*a[1] for a,b in zip(q,q[1:]+q[:1]))<0:q=q[::-1]
        b=Q.bounds;n=len(q);m=0;h=c['t'][0] in 'hr';o=0 if c['k'] else 1;mf=0
        for j in range(n):
            A,B=q[j],q[(j+1)%n]
            if h:
                for s in (0,1):
                    z=b[o+2*s]
                    if c['ko'][s] and abs(A[o]-z)<.7 and abs(B[o]-z)<.7: m|=1<<j
            else:
                X=Point((A[0]+B[0])/2,(A[1]+B[1])/2)
                if math.hypot(A[0]-B[0],A[1]-B[1])>1.5 and any(M.distance(X)<.6 for M in main): m|=1<<j
        if m==(1<<n)-1: m=0
        # hĺbka: najväčšia vzdialenosť od nezapočítaných hrán
        N=[];
        for j in range(n):
            A,B=q[j],q[(j+1)%n];ll=math.hypot(B[0]-A[0],B[1]-A[1]) or 1;N.append((A,(-(B[1]-A[1])/ll,(B[0]-A[0])/ll)))
        G=[(x,y) for x in np.linspace(b[0],b[2],15) for y in np.linspace(b[1],b[3],15) if Q.contains(Point(x,y))];mx=max([min(max(0,(x-A[0])*nn[0]+(y-A[1])*nn[1]) for j,(A,nn) in enumerate(N) if not m>>j&1) for x,y in G] or [1])
        sk=0 if c['fl'] else (c['r']-c['e'])/max(1,mx);sm=1.9 if ok_(i)!=4 else 2.4
        if sk>sm: c['e']=max(c['e'],min(c['r']-sm*mx,c['r']*.8));sk=sm
        parts.append([D(c['e']),int(round(sk*100)),m,int(h)]+[D(a) for p in q for a in p])
    if i in VLASTNE: parts=[vl_cast(*c) for c in VLASTNE[i]['casti']]
    if not parts: continue
    T=[]
    for w in v['T']:
        he=w['he'];top=w['top'];sol=[h for h in he if h[1]>=1.3];Wt=w['w'];za=w['za'];hh=top-za
        ty=0;la0=None
        # lucerna: úsek stálej šírky v helme
        j=0;S=[h for h in he if h[0]>za+.4]
        while j<len(S):
            k=j
            while k+1<len(S) and S[k+1][1]>S[j][1]*.9: k+=1
            if (k-j+1)*.5>=max(1.5,1.1*hh/max(1,Wt)) and .2*Wt<S[j][1]<.8*Wt and S[j][1]>=1.4 and (k-j+1)*.5<=2.4*S[j][1] and hh>Wt*.6: la0=(S[j][0],S[k][0]+.5,S[j][1]);break
            j=k+1
        md=[h[1] for h in he if abs(h[0]-(za+hh/2))<=.5];mm=(sum(md)/len(md)/Wt) if md else .4
        if hh<Wt*.28: ty=3
        elif la0: ty=1
        elif mm>.63: ty=2
        elif hh>Wt*1.25: ty=4 # osemboká ihla
        st[ty]+=1;pf=[];last=None
        for z,s in he:
            if z<=za+.3 or (la0 and z>=la0[0]): continue
            if last is None or z-last>=max(.9,hh/7): pf+=[D(z),D(min(s,Wt+.6))];last=z
        T.append([D(w['u']),D(w['v']),D(Wt),D(za),D(top),ty,[D(a) for a in la0] if la0 else 0,pf if ty!=0 else []])
    if i in VLASTNE: T=[[D(a) for a in w[:5]]+[w[5],[D(a) for a in w[6]] if w[6] else 0,[D(a) for a in w[7]]] for w in VLASTNE[i]['veze']]
    s=str(l['st'] or t.get('building:architecture') or '').lower();y=t.get('start_date','')[:4];ok=1 if 'goth' in s else 2 if 'roman' in s else 3 if any(k in s for k in('modern','functional','brutal')) or (y.isdigit() and int(y)>1935) else 0
    de=str(l['de'] or '');kr=2 if (t.get('religion')=='jewish' or l['b']=='synagogue') else 1 if 'greek' in de or 'orthodox' in de else 3 if de in('reformed',) else 0
    if t.get('building:material')=='wood' or i in ('w64794686',) or 'dreven' in (l['n'] or '').lower(): ok=4
    f=list(FA.get(i,[0,0,0]));f[0]=ST.get(i,0);f[1:]=[a or b for a,b in zip(SR.get(i,(0,0)),f[1:])];
    if i in VLASTNE: q=VLASTNE[i];ok=q['sloh'];f=[256+int(q['stena'],16),1+int(q['strecha'],16),1+int(q['helma'],16)]
    out.append([round(lo*1e6),round(la*1e6),D(v['gr']),D(math.degrees(g)),ok|kr<<3,*f,parts,T])
for z in ZVONICE: out.append([round(z['p'][0]*1e6),round(z['p'][1]*1e6),D(z['nm']),D(z['uhol']),z['sloh']|z['kriz']<<3,256+int(z['stena'],16),1+int(z['strecha'],16),1+int(z['helma'],16),[vl_cast(*c) for c in z['casti']],[[D(a) for a in w[:5]]+[w[5],[D(a) for a in w[6]] if w[6] else 0,[D(a) for a in w[7]]] for w in z['veze']]])
if os.path.exists(W+'vodojemy.json'): # vodárenské veže z vodojemy.py: sloh 6, druh v bitoch kríža
    for i,z in json.load(open(W+'vodojemy.json')).items():
        lo,la=z['p'];x0,y0=tr.transform(lo,la);x1,y1=tr.transform(lo,la+.001);r=max(1.4,z['v'][0]/10*(.4 if z['d']==2 else 1));out.append([round(lo*1e6),round(la*1e6),D(z['nm']),D(-math.degrees(math.atan2(x1-x0,y1-y0))),6|z['d']<<3,int(z['f'])+256 if z['f'] else 0,0,0,[[30,0,0,0]+[D(a) for a in (-r,-r,r,-r,r,r,-r,r)]],[z['v']]])
# Zem sa odhadla z povrchu okolo stavby. Kde sú naokolo stromy, strechy alebo zráz, vyšla inde než terén hry a stavba bola o ten rozdiel nízka alebo vysoká.
# teren.json (tools/skusky/usadenie-vysky.py --zapis) má terén hry pod stavbou: výšky sa posunú tak, aby strecha ostala v nameranej nadmorskej výške.
F=os.path.join(os.path.dirname(os.path.abspath(__file__)),'teren.json');TE=json.load(open(F)) if os.path.exists(F) else {}
def plocha(c): p=list(zip(c[4::2],c[5::2]));return abs(sum(a[0]*b[1]-b[0]*a[1] for a,b in zip(p,p[1:]+p[:1])))/200
po=[0,0]
for q in out:
    te=TE.get('%d,%d'%(q[0],q[1]));d=0 if te is None else q[2]-D(te);S=q[4]&7;pl=sum(map(plocha,q[8]));lod=not q[9] and pl<140
    if (S,q[4]>>3)==(6,1) or abs(d)<10: d=0 # Most SNP má výšky opísané ručne od 137 m n. m.
    if d>50 and pl<100 and q[9] and S!=6: d=0 # kaplnka v lese, namerané sú koruny stromov
    if d:
        po[0]+=1;q[2]-=d
        if S==6:
            for w in q[9]:
                for k in ((2,3,4) if q[4]>>3==0 else (4,)): w[k]=max(60,w[k]+d)
        else:
            for c in q[8]: c[0]=max(min(c[0],22),c[0]+d)
            for w in q[9]: # telo, vrchol, lucerna a silueta helmy
                e=max(d,min(0,30-w[3]));w[3]+=e;w[4]+=e;w[7]=[a if k%2 else a+e for k,a in enumerate(w[7])]
                if w[6]: w[6]=[w[6][0]+e,w[6][1]+e,w[6][2]]
    if lod and S!=6 and max(c[0] for c in q[8])/10>1.3*math.sqrt(pl)+.6: # kaplnka bez veže vyššia než širšia: laser zmeral stromy nad ňou, výška je odhad podľa veľkosti
        po[1]+=1;e=D(.55*math.sqrt(pl)+1.2)
        for c in q[8]: c[0]=min(c[0],e if c[3] else D(2.6));c[1]=min(c[1],100)
print('výšky posunuté podľa terénu:',po[0],'| kaplnky s výškou stromov:',po[1])
json.dump(dict(v=out),open(sys.argv[1] if len(sys.argv)>1 else W+'kostoly.json','w'),separators=(',',':'));print(len(out),st,os.path.getsize(sys.argv[1] if len(sys.argv)>1 else W+'kostoly.json'),'fi',math.degrees(fi))
