"""Pozemky, cez ktoré vedie nadzemné potrubie, dopravník alebo komín z assets/priemysel.json. Použitie z koreňa repozitára: python3 tools/depa-hracov/rury.py; takéto miesta pri zápise vynechať."""
import json,math
from shapely.geometry import LineString,Polygon,Point,box
from shapely.affinity import rotate,translate
D=json.load(open('assets/priemysel.json'));P=json.load(open('assets/pozemky.json'))['p']
R=[]
for q in D['p']+[[-1]+x for x in D['d']]:
    a,b=q[1],q[2];L=[(a,b,q[3])]
    for i in range(4,len(q)-2,3):a+=q[i];b+=q[i+1];L.append((a,b,q[i+2]))
    R.append((q[0],L))
B=[('komín/nádrž',k,x[0],x[1],r) for k,r in(('k',4),('c',35),('n',12),('z',30)) for x in D[k]]
for i,p in enumerate(P):
    lo,la=p['lo']/10,p['la']/10;kx=.11132*math.cos(math.radians(la/1e6));ky=.1112
    f=lambda a,b:((a-lo)*kx,(b-la)*ky)
    u=p['u'];z=[rotate(box(-p['w']/2,-p['h']/2,p['w']/2,p['h']/2),s*u,origin=(0,0)) for s in(1,-1)]
    # správny smer: koniec prípojky c leží v okraji pozemku
    c=p.get('c');k=None
    if c:
        a,b=c[0],c[1];T=[f(a/10,b/10)]
        for j in range(2,len(c)-1,2):a+=c[j];b+=c[j+1];T.append(f(a/10,b/10))
        k=LineString(T);z=[max(z,key=lambda g:g.intersection(k).length)]
    for t,L in R:
        g=LineString([f(a,b) for a,b,_ in L]) if len(L)>1 else Point(f(*L[0][:2]))
        if g.distance(z[0])<2:print(i,p['id'],p['n'],'POZEMOK',t)
        elif k is not None and g.distance(k)<2:print(i,p['id'],p['n'],'koľaj',t,sorted(h for *_,h in L)[:1])
    for n,k2,a,b,r in B:
        if Point(f(a,b)).distance(z[0])<r:print(i,p['id'],p['n'],n,k2,round(Point(f(a,b)).distance(z[0])))
