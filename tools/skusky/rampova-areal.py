"""Dielne na Rampovej v Košiciach z ľubovoľného miesta: python3 tools/skusky/rampova-areal.py meno=x,y,výška,cieľ_x,cieľ_y,cieľ_výška,uhol[@hodina] …
x, y sú metre na východ a na juh od 48.7366, 21.2640, výšky n. m. (zem je v 209 m). Obrázky meno.jpg sú v priečinku VYSTUP (/tmp/skusky). PORT = iný port, keď beží viac skúšok naraz.
Príklad: python3 tools/skusky/rampova-areal.py dielne=60,-200,260,-10,-80,212,50 kolaj=-20,-20,216,-8,-80,215,55"""
import sys, os, base64
T = os.path.dirname(os.path.abspath(__file__)); Z = []; hod = '12'; geo = lambda x, y: (21.2640 + x / 73410, 48.7366 - y / 111200)
for a in sys.argv[1:]:
    n, q = a.split('=', 1)
    if '@' in q: q, hod = q.split('@')
    k = [float(x) for x in q.split(',')]; Z.append([n, [*geo(k[0], k[1]), k[2]], [*geo(k[3], k[4]), k[5]], k[6]])
px = os.environ.get('HTTPS_PROXY'); sys.argv = [sys.argv[0], f'z=48.7375,21.2638,300,0,30@{hod}']
src = open(T + '/pohlad.py').read().split('        # čakať na zvolenú')[0].replace('8124', os.environ.get('PORT', '8142')).replace("args=['--no", f"proxy={ {'server': px, 'bypass': '127.0.0.1'} if px else None!r},args=['--no", 1)
KOD = """async(Z)=>{const M=MYTNED,T=M.cam.position.constructor,o=[],n=M.net||M.land.net,h0=n.raw.h0,W=(p)=>new T(n.X(p[0]*1e7),p[2]-h0,n.Z(p[1]*1e7)),cc=M.cam,cv=[...document.querySelectorAll('canvas')].sort((a,b)=>b.width-a.width)[0];
 for(const [,a,b,f] of Z){cc.position.copy(W(a));cc.up.set(0,1,0);cc.lookAt(W(b));cc.fov=f;cc.near=.5;cc.far=9000;cc.updateProjectionMatrix();cc.updateMatrix();cc.PM=cc.matrix.clone();cc.updateMatrixWorld=function(){this.matrixWorld.copy(this.PM);this.matrixWorldInverse.copy(this.PM).invert()};cc.updateMatrixWorld();for(let i=0;i<16;i++){M.kresli();await new Promise(r=>setTimeout(r,60))}M.kresli();o.push(cv.toDataURL('image/jpeg',.9))}return o}"""
src += """
        for z, x in zip(Z, pg.evaluate(KOD, Z)): open(V + z[0] + '.jpg', 'wb').write(base64.b64decode(x.split(',')[1]))
"""
exec(src)
