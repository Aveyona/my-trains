"""Rozloženie a tvar návestidiel na skutočnej mape: python3 tools/skusky/navestidla-pohlad.py výstup.json šírka,dĺžka …
Pre každé miesto pohľad zhora pozdĺž trate (rozlozenie) a zblízka najbližšie návestidlo každého druhu z oboch strán. Obrázky do VYSTUP, všetko ostatné preberá z popri-trati.py."""
import os
A=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'popri-trati.py')).read();i=A.index('const Q=[];')+11;j=A.index('for(const [n,a,b] of Q)')
VYB="""const N=[...W.navest.values()].flat().filter(n=>!n.kopia),vz=(n)=>Math.hypot(n.x-T0.x,n.z-T0.z),V=N.filter(n=>!n.dwarf&&n.kind!=='s').sort((a,b)=>vz(a)-vz(b))[0];
if(V){Q.push(['rozlozenie',[V.x-V.fx*26+V.fz*2,V.y+15,V.z-V.fz*26-V.fx*2],[V.x+V.fx*6,V.y+1,V.z+V.fz*6]]);Q.push(['rusen',[V.x-V.fx*45,V.y+3.2,V.z-V.fz*45],[V.x,V.y+3,V.z]])}
const mam=new Set();for(const n of N.sort((a,b)=>vz(a)-vz(b))){if(vz(n)>1500)break;const k=n.kind+(n.dwarf?'n':'')+(/^(\\d-\\d\\d|\\d{3})/.test(n.ref)?'blok':/^\\d*[LS]$/.test(n.ref)?'vchod':'')+(n.par||'');if(mam.has(k))continue;mam.add(k);const X=n.x-n.fz*n.o,Z=n.z+n.fx*n.o,h=n.dwarf?.5:n.kind==='s'?2.2:3.1,r=n.dwarf?2.4:6;Q.push([k,[X-n.fx*r+n.fz*r*.45,n.y+h,Z-n.fz*r-n.fx*r*.45],[X,n.y+h,Z]])}
"""
exec(compile(A[:i]+VYB.replace('\\','\\\\')+A[j:],__file__,'exec'))
