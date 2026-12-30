import json,math,os,sys,urllib.request,collections,pickle
import mapbox_vector_tile as mvt, numpy as np
from shapely.geometry import shape,Point,LineString,Polygon,box
from shapely.affinity import rotate,translate
from shapely.ops import unary_union
from shapely.strtree import STRtree
from shapely.prepared import prep
T='https://tiles.openfreemap.org/planet/20261227_080001_pt/14/%d/%d.pbf'
def tile(x,y):
    f=f't_{x}_{y}.pbf'
    if not os.path.exists(f):
        r=urllib.request.Request(T%(x,y),headers={'User-Agent':'python-urllib3'}); open(f,'wb').write(urllib.request.urlopen(r,timeout=40).read())
    return mvt.decode(open(f,'rb').read(),default_options={'y_coord_down':True})
def mesto(lon,lat,R=900):
    N=2**14; X=(lon+180)/360*N; Y=(1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*N
    m=40075016.686*math.cos(math.radians(lat))/N; d=R/m; L=collections.defaultdict(list)
    for x in range(int(X-d),int(X+d)+1):
        for y in range(int(Y-d),int(Y+d)+1):
            for ln,l in tile(x,y).items():
                if ln not in('building','transportation','landuse','landcover','water','waterway','park'):continue
                e=l['extent']
                for q in l['features']:
                    try:g=shape(q['geometry'])
                    except Exception:continue
                    from shapely.affinity import affine_transform
                    g=affine_transform(g,[m/e,0,0,m/e,(x-X)*m,(y-Y)*m]) # y nadol
                    if not g.is_valid:g=g.buffer(0)
                    if g.distance(Point(0,0))<R*1.4: L[ln].append((q['properties'],g))
    return L
VEL=[('veľký',220,90),('stredný',150,60),('malý',90,40)]
def hladaj(L,R=800):
    rail=[g for p,g in L['transportation'] if p.get('class')=='rail']
    Z=[g.buffer(9) for g in rail]+[g.buffer(7) for p,g in L['transportation'] if p.get('class') not in('rail',) and g.geom_type!='Polygon']+[g.buffer(6) for p,g in L['building']]
    Z+=[g.buffer(4) for p,g in L['water']]+[g.buffer(6) for p,g in L['waterway']]
    Z+=[g for p,g in L['landuse'] if p.get('class') in('residential','cemetery','school','hospital','pitch','playground','stadium','kindergarten','military','garages','university','college','zoo','track')]
    Z+=[g for p,g in L['landcover'] if p.get('class') in('wood','wetland') or p.get('subclass') in ('park','garden','allotments','vineyard','orchard')]+[g for p,g in L['park']]
    t=STRtree(Z); RT=STRtree(rail); o=[]
    if not rail:return []
    for n,a,b in VEL:
        naj=None
        for x in range(-R,R+1,20):
            for y in range(-R,R+1,20):
                c=Point(x,y); i=RT.nearest(c); g=rail[i]; dd=g.distance(c)
                if not b/2+8<dd<b/2+60: continue
                s=g.project(c); p,q=g.interpolate(max(0,s-15)),g.interpolate(s+15); u=math.degrees(math.atan2(q.y-p.y,q.x-p.x))
                r=rotate(box(x-a/2,y-b/2,x+a/2,y+b/2),u,origin=(x,y))
                if len(t.query(r,predicate='intersects')):continue
                k=math.hypot(x,y)+dd*2
                if naj is None or k<naj[0]:naj=(k,n,r,dd)
        if naj:o.append(naj)
    return o
if __name__=='__main__':
    D=json.load(open('../../assets/depa.json')); G=collections.defaultdict(list)
    for d in D:
        if not d.get('t'):G[d['s']].append(d['p'])
    V={}
    for s,P in G.items():
        lo=sum(p[0] for p in P)/len(P)/1e7;la=sum(p[1] for p in P)/len(P)/1e7
        try:L=mesto(lo,la); h=hladaj(L)
        except Exception as e:print(s,'CHYBA',e);continue
        V[s]=(lo,la,h); print(s,round(lo,4),round(la,4),[(n,round(k)) for k,n,r,dd in h],flush=True)
    pickle.dump(V,open('v.pkl','wb'))
