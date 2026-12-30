"""Záhrady pri domoch (src/zahrady.js): na každej zadanej stanici vypíše počty podľa druhu, čas prípravy, trojuholníky navyše a odfotí najbližšie záhrady.
python3 tools/skusky/zahrady.py PORT Stanica [Stanica…] ; KVALITA=low, mid, full, ROK=leto, zima, FOTO=počet fotiek na stanicu. Obrázky zahrada_*.jpg sú vo VYSTUP."""
import sys,os;T=os.path.dirname(os.path.abspath(__file__));src=open(T+'/hra.py').read().split("pg.goto(")[0].replace('8126',sys.argv[1]).replace("'width':900,'height':520","'width':960,'height':540")
MI=sys.argv[2:];KV=os.environ.get('KVALITA','full');ROK=os.environ.get('ROK','leto');FO=int(os.environ.get('FOTO','2'))
src+='''
    import base64
    pg.add_init_script("document.hasFocus=()=>false;localStorage.setItem('mytn_detaily',JSON.stringify('"+KV+"'));localStorage.setItem('mytn_noc','1');localStorage.setItem('mytn_pocasie',JSON.stringify({rok:'"+ROK+"',typ:'jasno'}))");pg.goto('http://127.0.0.1:'+sys.argv[1]+'/e.html');pg.wait_for_function('window.MYTN&&MYTN.S.ready',timeout=150000)
    pg.evaluate("()=>MYTN.go()");time.sleep(3)
    for ci,st in enumerate(MI):
        r=pg.evaluate("""async(n)=>{const M=MYTN,S=M.S,P=M.drobne.zahrady,T=[];await M.goTo(M.net.stations.findIndex(s=>s.name===n),true);M.setHour(11);if(!P._u){P._u=P.update.bind(P);P.update=(c)=>{const t=performance.now();P._u(c);P._t.push(performance.now()-t)}}P._t=[];
          for(let i=0;i<260;i++){S.v=0;M.step(.05);await new Promise(r=>setTimeout(r,20))}const t=P._t.sort((a,b)=>a-b),L=[...P.Q.values()].flatMap(q=>q.L),c=M.cam.position;
          return {druhy:['hriadka','zelenina','fóliovník','skleník','kompost','trampolína'].map((k,d)=>k+' '+L.filter(o=>o[0]===d).length),kreslene:(P.S||[]).map(o=>o.geometry.instanceCount),trojuholniky:(P.S||[]).reduce((s,o)=>s+o.geometry.instanceCount*o.geometry.attributes.position.count/3,0),ms:[t[t.length>>1],t[t.length-1]].map(v=>+v.toFixed(2)),stvorce:P.Q.size}}""",st);print(st,r)
        for f in range(FO):
            z=pg.evaluate("""async(f)=>{const M=MYTN,P=M.drobne.zahrady,c=M.cam.position,L=[...P.Q.values()].flatMap(q=>q.L).filter(o=>o[0]===0).map(o=>[Math.hypot(o[1]-c.x,o[3]-c.z),o]).sort((a,b)=>a[0]-b[0]);if(!L[f*2])return null;const o=L[f*2][1];
              const ST=P.R;let sc=M.land.kostoly.G;while(sc.parent)sc=sc.parent;const C=M.cam.clone();let a=0;for(let i=0;i<16;i++){a=i*2.4;if(!M.land.vDome(o[1]+Math.sin(a)*13,o[3]+Math.cos(a)*13,2)&&!M.land.vDome(o[1]+Math.sin(a)*7,o[3]+Math.cos(a)*7,1))break}
              P.zloz({x:o[1],z:o[3]});C.fov=55;C.near=.1;C.far=20000;C.updateProjectionMatrix();C.position.set(o[1]+Math.sin(a)*13,o[2]+5,o[3]+Math.cos(a)*13);C.up.set(0,1,0);C.lookAt(o[1],o[2]+.8,o[3]);C.updateMatrixWorld();for(let i=0;i<10;i++){M.renderer.clear();M.renderer.render(sc,C);await new Promise(r=>setTimeout(r,20));if(i>2&&!M.renderer.poslCaka)break}M.renderer.clear();M.renderer.render(sc,C);return M.renderer.domElement.toDataURL('image/jpeg',.88)}""",f)
            if z: open(V+'zahrada_%d_%d.jpg'%(ci,f),'wb').write(base64.b64decode(z.split(',')[1]))
    print([q for q in E if 'TUNNEL' not in q][:9])
'''
exec(src)
