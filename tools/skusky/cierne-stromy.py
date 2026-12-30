"""Čierne stromy po viacerých zmenách stanice: po každom presune odfotí obraz samotnej hry a vypíše stav obrázkov listov, chyby karty a pamäť.
python3 tools/skusky/cierne-stromy.py PORT Stanica [Stanica…]. KROKOV=koľko krokov hry čakať po presune (120). Obrázky cierne_*.jpg sú vo VYSTUP."""
import sys,os;T=os.path.dirname(os.path.abspath(__file__));src=open(T+'/hra.py').read().split("pg.goto(")[0].replace('8126',sys.argv[1]).replace("'width':900,'height':520","'width':960,'height':540")
MI=sys.argv[2:]
src+='''
    import base64
    pg.add_init_script("document.hasFocus=()=>false;localStorage.setItem('mytn_detaily',JSON.stringify('full'));localStorage.setItem('mytn_noc','1');localStorage.setItem('mytn_pocasie',JSON.stringify({rok:'leto',typ:'jasno'}))");pg.goto('http://127.0.0.1:'+sys.argv[1]+'/e.html');pg.wait_for_function('window.MYTN&&MYTN.S.ready',timeout=150000)
    pg.evaluate("()=>MYTN.go()");time.sleep(3)
    for ci,st in enumerate(MI):
        r=pg.evaluate("""async(n)=>{const M=MYTN,S=M.S;await M.goTo(M.net.stations.findIndex(s=>s.name===n),true);M.setHour(11);for(let i=0;i<CAK;i++){S.v=0;M.step(.05);await new Promise(r=>setTimeout(r,20))}M.draw();const R=M.renderer,gl=R.getContext(),P=R.properties;
          const o={mapy:M.trees.types.map(t=>{const m=t.leafM.material.map,q=P.get(m);return [m.image?(m.image.width||0):'nic',q.__webglTexture?gl.isTexture(q.__webglTexture):0,m.version,q.__version].join('/')}).join(' '),gl:gl.getError(),strata:gl.isContextLost(),pamat:R.info.memory,skr:M.trees.skr.size};
          let sc=M.land.kostoly.G;while(sc.parent)sc=sc.parent;const c=M.cam.position;let b=null;for(const ch of M.land.ch.values())for(const t of ch.trees||[]){const d=Math.hypot(t[0]-c.x,t[2]-c.z);if(d>14&&t[3]<4&&(!b||d<b[0]))b=[d,t]}b=b||[0,[c.x+20,c.y,c.z]];const C=M.cam.clone();C.lookAt(b[1][0],b[1][1]+4,b[1][2]);C.updateMatrixWorld();R.clear();R.render(sc,C);o.gl2=gl.getError();o.d=b[0];o.caka=R.poslCaka;o.f=R.domElement.toDataURL('image/jpeg',.85);return o}""".replace('CAK',os.environ.get('KROKOV','120')),st)
        open(V+'cierne_%d.jpg'%ci,'wb').write(base64.b64decode(r.pop('f').split(',')[1]));print(st,r)
    print([q for q in E if 'TUNNEL' not in q][:9])
'''
exec(src)
