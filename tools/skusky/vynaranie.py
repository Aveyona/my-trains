"""Skúška plynulého vynárania: najvzdialenejšia veža pri Kútoch na 100, 97, 93, 89 a 84 % dohľadu, obrázky vy0 až vy4.jpg. python3 tools/skusky/vynaranie.py"""
import os;T=os.path.dirname(os.path.abspath(__file__));src=open(T+'/hra.py').read().split("pg.goto(")[0].replace('8126','8137').replace("'width':900,'height':520","'width':960,'height':540")
src+='''
    pg.goto('http://127.0.0.1:8137/e.html')
    for _ in range(60):
        time.sleep(2)
        if pg.evaluate("!!(window.MYTN&&MYTN.S.ready)"): break
    pg.evaluate("()=>{MYTN.stop=false;MYTN.go()}"); time.sleep(12); pg.evaluate("()=>{MYTN.stop=true}")
    import base64
    r=pg.evaluate("""async()=>{const M=MYTN,si=M.net.stations.findIndex(s=>s.name==='Kúty');await M.goTo(si,true);for(let i=0;i<40;i++){M.step(0.1);await new Promise(r=>setTimeout(r,100))}
      const K=M.land.kostoly,q=K.L.filter(q=>q.g).sort((a,b)=>b.R-a.R)[0],c=M.cam,out=[];const R=M.renderer;
      let sc=q.g;while(sc.parent)sc=sc.parent;for(const o of sc.children)if(!o.isLight&&o!==K.G)o.visible=false;R.shadowMap.enabled=false;const cc=c.clone();cc.near=1;cc.far=60000;const D={value:0};
      for(const f of [1.0,.97,.93,.89,.84]){const d=q.R*f;cc.position.set(q.x+d,q.g.position.y+60,q.z);cc.up.set(0,1,0);cc.lookAt(q.x,q.g.position.y+18,q.z);cc.fov=1.6;cc.updateProjectionMatrix();cc.updateMatrixWorld();
        for(let i=0;i<6;i++){R.render(sc,cc);await new Promise(r=>setTimeout(r,40))}R.render(sc,cc);out.push(R.domElement.toDataURL('image/jpeg',.9))}
      return [q.R,out]}""")
    print(r[0]);[open(V+'vy%d.jpg'%i,'wb').write(base64.b64decode(x.split(',')[1])) for i,x in enumerate(r[1])]
    print(E[:6])
'''
exec(src)
