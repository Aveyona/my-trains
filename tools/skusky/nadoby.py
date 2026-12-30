"""Koľko nádob na odpad stojí pri cestách do 210 m: python3 tools/skusky/nadoby.py PORT Stanica,Stanica… ; dnes, v deň zberu a na koľkých uliciach. Asi 20 s na stanicu, obrázok dňa zberu je vo VYSTUP."""
import sys,os;T=os.path.dirname(os.path.abspath(__file__));src=open(T+'/hra.py').read().split("pg.goto(")[0].replace('8126',sys.argv[1]).replace("'width':900,'height':520","'width':800,'height':450")
__file__=T+"/x.py"
ST=sys.argv[2].split(',')
src+='''
    pg.add_init_script("document.hasFocus=()=>false;localStorage.setItem('mytn_detaily',JSON.stringify('full'));localStorage.setItem('mytn_noc','1');localStorage.setItem('mytn_pocasie',JSON.stringify({rok:'leto',typ:'zamracene'}))");pg.goto('http://127.0.0.1:'+sys.argv[1]+'/e.html');pg.wait_for_function('window.MYTN&&MYTN.S.ready',timeout=150000)
    pg.evaluate("()=>MYTN.go()");time.sleep(3)
    for n in ST:
        r=pg.evaluate("""async(n)=>{const M=MYTN,D=M.dedina,si=M.net.stations.findIndex(s=>s.name===n);if(si<0)return null;await M.goTo(si,true);M.setHour(10);D.pracovny=()=>true;for(let i=0;i<250;i++){M.S.v=0;M.step(.05);await new Promise(r=>setTimeout(r,15));if(i>40&&M.land.miss<5)break}
          const c=M.cam.position,U=()=>new Set(D.N.map(q=>q.id.split(':')[0])).size,f=(v)=>{D.vzdy=v;D.hladaj(c);D.krok(.01,c);return [D.N.length,D.nad.count,U()]},dnes=f(false),zber=f(true);
          const q=D.N[0];if(q){const C=M.cam.clone(),e=D.N.slice(0,8).pop();C.position.set(q.x+9,q.y+5,q.z+9);C.lookAt(e.x,e.y,e.z);C.updateMatrixWorld();let sc=M.land.kostoly.G;while(sc.parent)sc=sc.parent;for(let i=0;i<12;i++){M.renderer.clear();M.renderer.render(sc,C);await new Promise(r=>setTimeout(r,60))}M.renderer.clear();M.renderer.render(sc,C);return {dnes,zber,f:M.renderer.domElement.toDataURL('image/jpeg',.85)}}return {dnes,zber}}""",n)
        if not r: print(n,'nie je');continue
        print(n,'| [miest, nádob, ulíc] dnes',r['dnes'],'| keby zbierali všade',r['zber'],flush=True)
        if r.get('f'): import base64;open(V+'nadoby_'+n.replace(' ','_').replace('/','_')+'.jpg','wb').write(base64.b64decode(r['f'].split(',')[1]))
    print(E[:5])
'''
exec(src)
