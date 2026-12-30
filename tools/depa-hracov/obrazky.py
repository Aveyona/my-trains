import json,pickle,math,sys
from pozemky import *
from shapely.affinity import rotate,translate
F='../../assets/pismo/'
css=''.join("@font-face{font-family:B;font-weight:%d;src:url(%sbarlow-%d-%s.woff2);unicode-range:%s}"%(w,F,w,n,u) for w in(400,600) for n,u in(('latin-ext','U+0100-02AF'),('latin','U+0000-00FF,U+2000-206F,U+20AC')))
FA={'malý':'#2f9e63','stredný':'#2b7bd6','veľký':'#c9731a'}
def html(w,h,s,f):open(f,'w').write(f"<meta charset=utf-8><style>{css}body{{margin:0}}svg{{display:block;font-family:B,'DejaVu Sans'}}</style><svg width={w} height={h} viewBox='0 0 {w} {h}'>{s}</svg>")
V=pickle.load(open('v.pkl','rb'));K=pickle.load(open('k.pkl','rb'))
def T(x,y,s,z=20,c='#1d2a33',w=400,a='start',halo=0):return f"<text x='{x:.0f}' y='{y:.0f}' font-size='{z}' fill='{c}' font-weight='{w}' text-anchor='{a}' "+(f"stroke='#f7f6f1' stroke-width='{halo}' paint-order='stroke' stroke-linejoin='round'" if halo else '')+f">{s}</text>"
# 1. mapa SR
m=json.load(open('../../assets/mapa-sr.json'));PX=lambda lo:60+(lo-16.85)*249;PY=lambda la:130+(49.65-la)*378
s="<rect width='1540' height='900' fill='#f7f6f1'/>"+T(60,52,'Kde sa bude dať kúpiť pozemok',32,w=600)+T(60,84,'21 miest pri skutočných depách, kde mapa ukazuje voľné miesto. Šedé čiary sú trate v hre.',19,'#5b6870')
def cesta(h,z):
    x,y=h[0],h[1];P=[(x,y)]
    for i in range(2,len(h)-1,2):x+=h[i];y+=h[i+1];P.append((x,y))
    return "<polyline points='"+' '.join(f'{PX(a/1e4):.1f},{PY(b/1e4):.1f}' for a,b in P)+"' "+z+"/>"
s+=cesta(m['h'],"fill='#fff' stroke='#c9c5b8' stroke-width='3'")
for h in m['t']:s+=cesta(h[1:],"fill='none' stroke='#a4acad' stroke-width='2'")
N={'Zvolen nákladná stanica':'Zvolen','Čierna nad Tisou zastávka':'Čierna nad Tisou','Žilina predmestie':'Žilina','Čadca mesto':'Čadca','Košice predmestie':None,'Zvolen mesto':None}
PR={'Trnava','Liptovský Mikuláš','Humenné'}
UP={'Nováky':(-46,12),'Prievidza':(54,-6),'Spišská Nová Ves':(60,34),'Štúrovo':(0,-20),'Bratislava-Rača':(0,30),'Trnava':(0,-16),'Zlaté Moravce':(0,-16),'Čierna nad Tisou zastávka':(-10,30)}
for n,(lo,la,h) in V.items():
    if not h or n=='Zvolen mesto':continue
    x,y=PX(lo),PY(la);big=h[0][1]; r={'malý':7,'stredný':10,'veľký':13}[big]
    if n in PR:s+=f"<circle cx='{x}' cy='{y}' r='21' fill='none' stroke='#c22f2f' stroke-width='4'/>"
    s+=f"<circle cx='{x}' cy='{y}' r='{r}' fill='{FA[big]}' stroke='#fff' stroke-width='2'/>"
    q=N.get(n,n)
    if q:
        dx,dy=UP.get(n,(0,-20)); dy=dy-12 if n in PR and dy<0 else dy
        a='end' if n.startswith('Čierna') else 'middle'; s+=T(x+dx,y+dy,q,19,w=600,a=a,halo=5)
y=842;x=700
for k,t in(('malý','najviac malý pozemok'),('stredný','aj stredný'),('veľký','aj veľký')):
    s+=f"<circle cx='{x+13}' cy='{y}' r='{dict(malý=7,stredný=10,veľký=13)[k]}' fill='{FA[k]}'/>"+T(x+36,y+7,t,19);x+=70+len(t)*10
s+=f"<circle cx='{x+20}' cy='{y}' r='16' fill='none' stroke='#c22f2f' stroke-width='4'/>"+T(x+46,y+7,'prvá verzia',19)
html(1540,900,s,'1.html')
# 2. pozemky v meste
mesto_=sys.argv[1];lo,la,_=V[mesto_];L=mesto(lo,la);cx,cy,Z=float(sys.argv[2]),float(sys.argv[3]),float(sys.argv[4])
W,H=1540,960;X=lambda p:(W/2+(p[0]-cx)*Z,H/2+30+(p[1]-cy)*Z)
def poly(g,a):
    o=''
    for q in getattr(g,'geoms',[g]):
        if q.geom_type=='Polygon':o+="<path "+a+" fill-rule='evenodd' d='"+''.join('M'+'L'.join('%.1f %.1f'%X(p) for p in r.coords)+'Z' for r in [q.exterior,*q.interiors])+"'/>"
        elif q.geom_type=='LineString':o+="<path "+a+" d='M"+'L'.join('%.1f %.1f'%X(p) for p in q.coords)+"'/>"
    return o
s=f"<rect width='{W}' height='{H}' fill='#eef0e6'/>"
for p,g in L['landcover']:
    if p.get('class')=='wood':s+=poly(g,"fill='#cfe0c0'")
for p,g in L['landuse']:
    if p.get('class') in('industrial','railway','commercial'):s+=poly(g,"fill='#e5e2da'")
    if p.get('class')=='residential':s+=poly(g,"fill='#efe6dc'")
for p,g in L['water']:s+=poly(g,"fill='#a9cde4'")
for p,g in L['transportation']:
    if p.get('class')!='rail' and 'Line' in g.geom_type:s+=poly(g,f"fill='none' stroke='#fff' stroke-width='{(3 if p.get('class') in('path','track') else 7)*Z:.1f}'")
for p,g in L['building']:s+=poly(g,"fill='#a9a39a' stroke='#8d877e'")
for p,g in L['transportation']:
    if p.get('class')=='rail':s+=poly(g,f"fill='none' stroke='#3b444a' stroke-width='{2.2*Z:.1f}'")
D=json.load(open('../../assets/depa.json'));KX=111320*math.cos(math.radians(la));
for d in D:
    if not d['s'].startswith(mesto_.split(' (')[0]):continue
    a,b=(d['p'][0]/1e7-lo)*KX,-(d['p'][1]/1e7-la)*111200
    if d.get('t'):continue
    g=Polygon([(a+q[0]/1e7*KX,b-q[1]/1e7*111200) for q in d['o']]);s+=poly(g,"fill='#7a3b3b' stroke='#fff' stroke-width='2'");c=X((g.centroid.x,g.centroid.y));s+=T(c[0],c[1]-24,'skutočné depo',20,'#7a3b3b',600,'middle',6)
for n,g,k in [q for q in K[mesto_] if q[1].centroid.y>-300]:
    s+=poly(g,f"fill='{FA[n]}' fill-opacity='.45' stroke='{FA[n]}' stroke-width='3'")
for n,g,k in [q for q in K[mesto_] if q[1].centroid.y>-300]:
    c=X((g.centroid.x,g.centroid.y));s+=T(c[0],c[1]+7,n,20,FA[n],600,'middle',6)
s+=f"<rect width='{W}' height='82' fill='#f7f6f1'/>"+T(40,38,sys.argv[5],29,w=600)+T(40,67,'Pozemky neprekrývajú žiadnu budovu, cestu ani koľaj z mapy. Hnedé sú budovy, tmavé čiary koľaje.',18,'#5b6870')
s+=f"<path d='M40 {H-40}h{100*Z}' stroke='#1d2a33' stroke-width='5'/>"+T(40,H-52,'100 m',19,w=600,halo=5)+T(W-20,H-16,'Mapa © OpenStreetMap',14,'#5b6870',a='end',halo=4)
html(W,H,s,'2.html')
