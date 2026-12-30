"""Zarážadlá (všetky druhy v okolí), námedzník a označník zblízka na skutočnej mape: python3 tools/skusky/znacky-foto.py výstup.json šírka,dĺžka[,dosah] …
Obrázky uloží do VYSTUP ako popri-trati.py, z ktorého preberá všetko okrem výberu miest."""
import os
A=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'popri-trati.py')).read();i=A.index('const Q=[];')+11;j=A.index('for(const [n,a,b] of Q)')
VYB="""const vz=(a)=>Math.hypot(a.x-T0.x,a.z-T0.z),K=[...W.pieces.values()],st=K.flatMap(k=>k.stops).sort((a,b)=>vz(a)-vz(b)),mam=new Set();
for(const s of st){const d=W.druhKonca(s);if(d<0||mam.has(d)||vz(s)>1500)continue;mam.add(d);Q.push(['konec'+d,[s.x-s.fx*4.6+s.fz*2.2,s.y+2.3,s.z-s.fz*4.6-s.fx*2.2],[s.x,s.y+.8,s.z]])}
for(const t of ['a','o']){const z=K.flatMap(k=>k.zn).filter(z=>z.t===t).sort((a,b)=>vz(a)-vz(b))[0];if(z){const o=t==='a'?1.8*z.v:2.45,X=z.x-z.fz*o,Z=z.z+z.fx*o,r=t==='a'?2.6:4;Q.push(['zn-'+t,[X-z.fx*r,z.y+(t==='a'?.9:2.2),Z-z.fz*r],[X,z.y+(t==='a'?-.1:.2),Z]])}}
const C=M.cars;C.crossings();for(const bez of [true,false]){const g=C.groups.filter(g=>g.bez===bez&&vz(g)<2500).sort((a,b)=>vz(a)-vz(b))[0];if(g){if(!g.G)C.gear(g);const v=[-g.u[1],g.u[0]];Q.push(['priecestie-'+(bez?'bez':'svetla'),[g.x+g.u[0]*14+v[0]*1,g.y+2.4,g.z+g.u[1]*14+v[1]*1],[g.x,g.y+1.2,g.z]])}}
"""
exec(compile(A[:i]+VYB.replace('\\','\\\\')+A[j:],__file__,'exec'))
