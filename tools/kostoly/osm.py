"""Kostoly 1: zoznam z OpenStreetMap, vzdialenosť od trate, sloh a odkaz na fotografiu z Wikidata → k.json, l.json. Pracovný priečinok je v premennej KOSTOLY (/tmp/kostoly)."""
import json,math,os,time,urllib.request,urllib.parse
from scipy.spatial import cKDTree
W=os.environ.get('KOSTOLY','/tmp/kostoly').rstrip('/')+'/';os.makedirs(W,exist_ok=True)
def op(f,q):
    if not os.path.exists(W+f): open(W+f,'wb').write(urllib.request.urlopen(urllib.request.Request('https://overpass.freemap.sk/api/interpreter',data=urllib.parse.urlencode({'data':q}).encode(),headers={'User-Agent':'python-urllib3'}),timeout=300).read())
    return json.load(open(W+f))['elements']
A='[out:json][timeout:280];area["ISO3166-1"="SK"][admin_level=2]->.a;';B='["building"~"^(church|chapel|cathedral|monastery|synagogue|temple|basilica)$"](area.a);'
O=op('k.json',A+'(way'+B+'relation'+B+'way["building"]["amenity"="place_of_worship"](area.a);relation["building"]["amenity"="place_of_worship"](area.a););out tags geom;')
R=op('r.json',A+'way["railway"~"^(rail|narrow_gauge)$"]["service"!~"."](area.a);out geom;')
Q=sorted({o['tags']['wikidata'] for o in O if o['tags'].get('wikidata','')[1:].isdigit()});D={}
for i in range(0,len(Q),300):
    s='SELECT ?i ?im ?st ?h WHERE{VALUES ?i {%s} OPTIONAL{?i wdt:P18 ?im} OPTIONAL{?i wdt:P149 ?s.?s rdfs:label ?st filter(lang(?st)="en")} OPTIONAL{?i wdt:P2048 ?h}}'%' '.join('wd:'+x for x in Q[i:i+300])
    for b in json.load(urllib.request.urlopen(urllib.request.Request('https://query.wikidata.org/sparql',data=urllib.parse.urlencode({'query':s,'format':'json'}).encode(),headers={'User-Agent':'python-urllib3'}),timeout=90))['results']['bindings']: D.setdefault(b['i']['value'].split('/')[-1],{}).update({x:b[x]['value'] for x in ('im','st','h') if x in b})
    time.sleep(1)
M=111200;C=math.cos(math.radians(48.7));P=[]
for w in R:
    g=w['geometry']
    for a,b in zip(g,g[1:]):
        n=max(1,int(math.hypot((a['lat']-b['lat'])*M,(a['lon']-b['lon'])*M*C)/20));P+=[((a['lon']+(b['lon']-a['lon'])*i/n)*M*C,(a['lat']+(b['lat']-a['lat'])*i/n)*M) for i in range(n)]
T=cKDTree(P);L=[]
for o in O:
    g=o.get('geometry') or [p for m in o.get('members',[]) if m['role']=='outer' for p in m.get('geometry',[])]
    if len(g)<4: continue
    x=[p['lon']*M*C for p in g];y=[p['lat']*M for p in g];cx=(min(x)+max(x))/2;cy=(min(y)+max(y))/2;t=o['tags'];w=D.get(t.get('wikidata'),{})
    L.append(dict(id=o['type'][0]+str(o['id']),lat=cy/M,lon=cx/M/C,S=round(abs(sum(x[i]*y[i-1]-x[i-1]*y[i] for i in range(len(x))))/2),d=round(T.query((cx,cy))[0]),n=t.get('name'),b=t.get('building'),im=w.get('im'),st=w.get('st'),de=t.get('denomination'),mesto=t.get('addr:city')))
json.dump(L,open(W+'l.json','w'),ensure_ascii=False);print(len(L))
