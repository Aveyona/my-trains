"""Mapové údaje okolo tatranských tratí z OpenFreeMap (© prispievatelia OpenStreetMap, ODbL) do /tmp/osm/t.json: python3 -I tools/tatry-osm.py. Os tratí je v tatry-trat.json."""
import subprocess,json,math,urllib.request,os,gzip,collections,concurrent.futures as cf,mapbox_vector_tile as mvt
H=os.path.dirname(os.path.abspath(__file__));os.makedirs('/tmp/osm',exist_ok=True);os.chdir('/tmp/osm');E=json.load(open(H+'/tatry-trat.json'));n=2**14
def tx(lo,la): return (lo+180)/360*n,(1-math.asinh(math.tan(math.radians(la)))/math.pi)/2*n
T=set()
for p in E:
    for q in p:
        x,y=tx(*q)
        for a in(-.4,0,.4):
            for b in(-.4,0,.4): T.add((int(x+a),int(y+b)))
U=json.loads(subprocess.check_output(['curl','-sf','-m','30','https://tiles.openfreemap.org/planet']))['tiles'][0];print(U,len(T))
def g(t):
    f='%d_%d.pbf'%t
    if not os.path.exists(f):
        d=subprocess.check_output(['curl','-sf','--compressed','-m','30',U.format(z=14,x=t[0],y=t[1])])
        open(f,'wb').write(gzip.decompress(d) if d[:2]==b'\x1f\x8b' else d)
    return t,mvt.decode(open(f,'rb').read(),default_options={'y_coord_down':True})
O=collections.defaultdict(list)
with cf.ThreadPoolExecutor(8) as p:
    for (x,y),d in p.map(g,sorted(T)):
        for l,v in d.items():
            e=v['extent']
            def c(q):
                if isinstance(q[0],(int,float)):
                    X=(x+q[0]/e)/n;Y=(y+q[1]/e)/n;return [round(X*360-180,7),round(math.degrees(math.atan(math.sinh(math.pi*(1-2*Y)))),7)]
                return [c(z) for z in q]
            for f in v['features']: O[l].append([f['properties'],f['geometry']['type'],c(f['geometry']['coordinates'])])
json.dump(O,open('t.json','w'),ensure_ascii=False)
print({k:len(v) for k,v in O.items()})
