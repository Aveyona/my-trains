#!/usr/bin/env python3
"""Tvar protihlukových stien v hre: schody, diery, skrútené dieliky a steny cez koľaj alebo cez most.
python3 tools/skusky/steny-tvar.py výstup.json [miesta.json | šírka,dĺžka …]   bez miest prejde všetky steny z assets/okraj (asi 360 miest)
Výklenky okolo stožiarov (asi 1,2 m každých 60 m) sú v mapových údajoch a sú skutočné, skúška ich nehlási. Dieliky steny zapisuje samo kreslenie plotov (globalThis.MYTN_STENY v src/okraj.js). SUBEZNE, KOREN a CHROME ako v tunely.py, z ktorého sa berie načítanie hry."""
import sys, os, json, math, glob
KOR = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..')
def miesta():
    S = {}
    for f in sorted(glob.glob(KOR + '/assets/okraj/[0-9]*.json')):
        d = json.load(open(f))
        for t, h, *q in d['p']:
            if t != 3 or h in (21, 17, 10): continue
            x, y = d['o']; P = []
            for i in range(0, len(q), 2): x += q[i]; y += q[i + 1]; P.append((x / 1e6 * 73200, y / 1e6 * 111200))
            for a, b in zip(P, P[1:]):
                n = int(math.dist(a, b) // 25) + 1
                for i in range(n): p = [a[j] + (b[j] - a[j]) * i / n for j in (0, 1)]; S.setdefault((p[0] // 400, p[1] // 400), []).append(p)
    return [[sum(p[1] for p in v) / len(v) / 111200, sum(p[0] for p in v) / len(v) / 73200] for v in S.values()]
A = sys.argv[2:]; M = json.load(open(A[0])) if A and A[0].endswith('.json') else [[float(v) for v in a.split(',')] for a in A] or miesta()
JS = r"""()=>{const M=MYTNED,L=M.land,t=L.t,m=L.mosty,o=[],U=new Map();
for(const [S,T,h,d,ux,uz,...ko] of window.MYTN_STENY){const k=[S.x,S.z,T.x,T.z].map(v=>Math.round(v*4)).join();U.set(k,[S,T,h,d,ux,uz,ko])}
const Q=[...U.values()].filter(q=>Math.hypot(q[0].x-M.T.x,q[0].z-M.T.z)<330),SG=L.segs(M.T.x-360,M.T.z-360,M.T.x+360,M.T.z+360).filter(s=>s[6]!==2),MO=new Set();for(const c of L.ch.values())for(const b of c.mz||[])if(b.w>=6&&b.Y)MO.add(b);
const daj=(druh,x,z,v)=>{const a=t.lat0-z/t.ky,b=t.lon0+x/t.kx,s=o.find(s=>s[0]===druh&&Math.hypot((s[1]-a)*111200,(s[2]-b)*73000)<25);if(s){s[4]++;if(Math.abs(v)>Math.abs(s[3])){s[1]=+a.toFixed(6);s[2]=+b.toFixed(6);s[3]=+v.toFixed(2)}return}o.push([druh,+a.toFixed(6),+b.toFixed(6),+v.toFixed(2),1])};
const kon=new Map(),K=(p)=>Math.round(p.x*4)+','+Math.round(p.z*4);for(const q of Q)if(q[3]){(kon.get(K(q[0]))||kon.set(K(q[0]),[]).get(K(q[0]))).push([q,q[1]]);(kon.get(K(q[1]))||kon.set(K(q[1]),[]).get(K(q[1]))).push([q,q[0]])}
for(const [S,T,h,d,ux,uz] of Q){const x=(S.x+T.x)/2,z=(S.z+T.z)/2,l=Math.hypot(T.x-S.x,T.z-S.z),dy=T.y-S.y;
 if(!d){if(S.zem!==T.zem&&Math.abs(dy)>1.3&&(kon.has(K(S))||kon.has(K(T))))daj('diera pri schode',x,z,dy);continue}
 if(Math.abs(dy)>0.3*Math.max(l,1))daj('schod',x,z,dy);
 if(l>.6){const g=Math.acos(Math.max(-1,Math.min(1,((T.x-S.x)*ux+(T.z-S.z)*uz)/l)))*57.2958;if(g>20)daj('skrútený dielik',x,z,g)}
 if(l>4.4)daj('dlhý dielik',x,z,l);
 for(const p of [S,T])if(p.zem){const g=p.y-L.at(p.x,p.z)?.[0];if(g>1.6)daj('stena siaha hlboko',p.x,p.z,g)}
 for(const s of SG){const a=(u,v)=>(s[2]-s[0])*(v-s[1])-(s[3]-s[1])*(u-s[0]),b=(u,v)=>(T.x-S.x)*(v-S.z)-(T.z-S.z)*(u-S.x);if(a(S.x,S.z)*a(T.x,T.z)<0&&b(s[0],s[1])*b(s[2],s[3])<0&&Math.abs((s[4]+s[5])/2-(S.y+T.y)/2)<4)daj('cez koľaj',x,z,(s[4]+s[5])/2-(S.y+T.y)/2)}
 for(const b of MO){const c=m.bod(b,x,z);if(c[2]>1&&c[2]<b.L-1&&c[0]<b.w/2-0.4&&c[1]>(S.y+T.y)/2-1.5&&c[1]<(S.y+T.y)/2+h)daj('v ceste na moste',x,z,b.w/2-c[0])}}
const SP=new Map();for(const q of Q)if(q[3])for(const e of [0,1]){const k=q[6].slice(e*2,e*2+2).map(v=>Math.round(v*5)).join();(SP.get(k)||SP.set(k,[]).get(k)).push(q[e])}for(const v of SP.values())if(v.length===2){const g=Math.hypot(v[0].x-v[1].x,v[0].z-v[1].z),y=v[0].y-v[1].y;if(g>.35)daj('rozpojená stena',v[0].x,v[0].z,g);else if(Math.abs(y)>.35)daj('schod v spoji',v[0].x,v[0].z,y)}
return[Q.length,o]}"""
f = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tunely.py'); s = open(f).read(); i = s.index('JS = r"""'); j = s.index('"""', i + 10)
s = s[:i] + 'JS = ' + repr(JS) + s[j + 3:]; a = '<script>window.MYTN_CONFIG='; assert s.count(a) == 1; s = s.replace(a, '<script>window.MYTN_STENY=[];window.MYTN_CONFIG=')
sys.argv = [f, sys.argv[1]] + ['%.6f,%.6f' % tuple(p) for p in M]; exec(compile(s, f, 'exec'), {'__file__': f, '__name__': '__main__'})
