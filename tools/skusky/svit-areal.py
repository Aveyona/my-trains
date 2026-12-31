"""Továrenský areál vo Svite z ľubovoľného miesta: python3 tools/skusky/svit-areal.py meno=u,v,výška,cieľ_u,cieľ_v,cieľ_výška,uhol[@hodina] …
u, v sú metre v osiach areálu (u na východ, v na juh od 49.0567, 20.187), výšky nad 734 m n. m. Obrázky meno.jpg sú v priečinku VYSTUP (/tmp/skusky). PORT = iný port, keď beží viac skúšok naraz. Asi minúta na prvý obrázok.
Iný areál: STRED=šírka,dĺžka,otočenie,výška, Mondi SCP v Ružomberku STRED=49.0808,19.3295,-3.9,480 (u, v ako v tools/mondi-areal.py)."""
import sys, os, json, math, base64
T = os.path.dirname(os.path.abspath(__file__)); Q = [a.split('=', 1) for a in sys.argv[1:]]; LA, LO, UH, NM = map(float, os.environ.get('STRED', '49.0567,20.187,-7.7,734').split(',')); A = math.radians(UH)
def geo(u, v): x, z = u * math.cos(A) - v * math.sin(A), u * math.sin(A) + v * math.cos(A); return LO + x / 72969, LA - z / 111200
Z = []; hod = '12'
for n, q in Q:
    if '@' in q: q, hod = q.split('@')
    k = [float(x) for x in q.split(',')]; Z.append([n, [*geo(k[0], k[1]), k[2]], [*geo(k[3], k[4]), k[5]], k[6]])
lo = sum(z[2][0] for z in Z) / len(Z); la = sum(z[2][1] for z in Z) / len(Z); px = os.environ.get('HTTPS_PROXY')
sys.argv = [sys.argv[0], f'z={la},{lo},700,0,30@{hod}']; src = open(T + '/pohlad.py').read().split('        # čakať na zvolenú')[0].replace('8124', os.environ.get('PORT', '8142')).replace("args=['--no", f"proxy={ {'server': px, 'bypass': '127.0.0.1'} if px else None!r},args=['--no", 1)
KOD = """async([Z,NM])=>{const M=MYTNED,T=M.cam.position.constructor,o=[],n=M.net||M.land.net,h0=n.raw.h0,W=(p)=>new T(n.X(p[0]*1e7),p[2]+NM-h0,n.Z(p[1]*1e7)),cc=M.cam,cv=[...document.querySelectorAll('canvas')].sort((a,b)=>b.width-a.width)[0];
 for(const [,a,b,f] of Z){cc.position.copy(W(a));cc.up.set(0,1,0);cc.lookAt(W(b));cc.fov=f;cc.near=.5;cc.far=9000;cc.updateProjectionMatrix();cc.updateMatrix();cc.PM=cc.matrix.clone();cc.updateMatrixWorld=function(){this.matrixWorld.copy(this.PM);this.matrixWorldInverse.copy(this.PM).invert()};cc.updateMatrixWorld();for(let i=0;i<16;i++){M.kresli();await new Promise(r=>setTimeout(r,60))}const G=WebGL2RenderingContext.prototype,D={},P={c:0,t:0};for(const n of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced']){D[n]=G[n];G[n]=function(...a){P.c++;const e=n.includes('Elements');P.t+=(e?a[1]:a[2])/3*(n.includes('Inst')?a[a.length-1]:1);return D[n].apply(this,a)}}M.kresli();Object.assign(G,D);window.KR=(window.KR||[]);KR.push([P.c,Math.round(P.t/1000)]);o.push(cv.toDataURL('image/jpeg',.9))}return o}"""
src += """
        for z, x in zip(Z, pg.evaluate(KOD, [Z, NM])): open(V + z[0] + '.jpg', 'wb').write(base64.b64decode(x.split(',')[1]))
        print('volania kreslenia a tisíce trojuholníkov:', dict(zip([z[0] for z in Z], pg.evaluate('KR'))))
"""
exec(src)
