"""Areály pri stanici Veľké Kostoľany z ľubovoľného miesta: python3 tools/skusky/vkostolany-areal.py meno=V:u,v,výška,cieľ_u,cieľ_v,cieľ_výška,uhol[@hodina] …
V = východný areál (osi otočené o -40,6°), Z = západný (-54,3°); u, v sú metre od 48.5045, 17.7718, výšky nad 149 m n. m. Obrázky meno.jpg sú v priečinku VYSTUP (/tmp/skusky). PORT = iný port, keď beží viac skúšok naraz. Asi minúta na prvý obrázok."""
import sys, os, json, math, base64
T = os.path.dirname(os.path.abspath(__file__)); Q = [a.split('=', 1) for a in sys.argv[1:]]
def geo(o, u, v): A = math.radians({'V': -40.6, 'Z': -54.3}[o]); x, z = u * math.cos(A) - v * math.sin(A), u * math.sin(A) + v * math.cos(A); return 17.7718 + x / 73756, 48.5045 - z / 111200
Z = []; hod = '12'
for n, q in Q:
    if '@' in q: q, hod = q.split('@')
    o, q = q.split(':'); k = [float(x) for x in q.split(',')]; Z.append([n, [*geo(o, k[0], k[1]), k[2]], [*geo(o, k[3], k[4]), k[5]], k[6]])
lo = sum(z[2][0] for z in Z) / len(Z); la = sum(z[2][1] for z in Z) / len(Z); px = os.environ.get('HTTPS_PROXY')
sys.argv = [sys.argv[0], f'z={la},{lo},700,0,30@{hod}']; src = open(T + '/pohlad.py').read().split('        # čakať na zvolenú')[0].replace('8124', os.environ.get('PORT', '8147')).replace("args=['--no", f"proxy={ {'server': px, 'bypass': '127.0.0.1'} if px else None!r},args=['--no", 1)
KOD = """async(Z)=>{const M=MYTNED,T=M.cam.position.constructor,o=[],n=M.net||M.land.net,h0=n.raw.h0,W=(p)=>new T(n.X(p[0]*1e7),p[2]+149-h0,n.Z(p[1]*1e7)),cc=M.cam,cv=[...document.querySelectorAll('canvas')].sort((a,b)=>b.width-a.width)[0];
 for(const [,a,b,f] of Z){cc.position.copy(W(a));cc.up.set(0,1,0);cc.lookAt(W(b));cc.fov=f;cc.near=.5;cc.far=9000;cc.updateProjectionMatrix();cc.updateMatrix();cc.PM=cc.matrix.clone();cc.updateMatrixWorld=function(){this.matrixWorld.copy(this.PM);this.matrixWorldInverse.copy(this.PM).invert()};cc.updateMatrixWorld();for(let i=0;i<16;i++){M.kresli();await new Promise(r=>setTimeout(r,60))}M.kresli();o.push(cv.toDataURL('image/jpeg',.9))}return o}"""
src += """
        for z, x in zip(Z, pg.evaluate(KOD, Z)): open(V + z[0] + '.jpg', 'wb').write(base64.b64decode(x.split(',')[1]))
"""
exec(src)
