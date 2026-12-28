"""Zábery stavby z ľubovoľných miest okolo nej: python3 tools/skusky/zboku.py <dĺžka*1e6 z kostoly.json> '[[[x,y,z],[cieľ x,y,z],uhol záberu],…]' šírka,dĺžka,vzdialenosť,otočenie,sklon@hodina
Príklad Most SNP: 17104613 '[[[110,30,260],[90,34,0],46],[[215,19,14],[60,30,0],55]]' 48.1378,17.1046,330,70,10@12. Súradnice sú v osiach modelu. Obrázky zboku0.jpg…"""
import sys,os,json;T=os.path.dirname(os.path.abspath(__file__));ID,PO=sys.argv[1],sys.argv[2];sys.argv=[sys.argv[0],'z='+sys.argv[3]];src=open(T+'/pohlad.py').read().split("        # čakať na zvolenú")[0].replace('8124','8139')
src+="""
        import base64
        r=pg.evaluate(KOD)
        for i,x in enumerate(r): open(V+'zboku%d.jpg'%i,'wb').write(base64.b64decode(x.split(',')[1]))
"""
KOD="""async()=>{const M=MYTNED,q=M.land.kostoly.L.find(q=>q.g&&q.q[0]===@ID),T=M.cam.position.constructor,o=[];q.g.updateMatrixWorld(true);let sc=q.g;while(sc.parent)sc=sc.parent;const cc=M.cam,cv=[...document.querySelectorAll('canvas')].sort((a,b)=>b.width-a.width)[0];
 for(const [a,b,f] of @PO){cc.position.copy(q.g.localToWorld(new T(...a)));cc.up.set(0,1,0);cc.lookAt(q.g.localToWorld(new T(...b)));cc.fov=f;cc.near=.5;cc.updateProjectionMatrix();cc.updateMatrix();cc.PM=cc.matrix.clone();cc.updateMatrixWorld=function(){this.matrixWorld.copy(this.PM);this.matrixWorldInverse.copy(this.PM).invert()};cc.updateMatrixWorld();for(let i=0;i<14;i++){M.kresli();await new Promise(r=>setTimeout(r,60))}M.kresli();o.push(cv.toDataURL('image/jpeg',.9))}return o}""".replace('@ID',ID).replace('@PO',PO)
exec(src)
