"""Obrázok najdlhšieho nástupišťa v stanici, pohľad pozdĺž: python3 tools/skusky/nastupiste-foto.py PORT Stanica obrázok.jpg   (KVALITA=full, ultra alebo low)"""
import sys,os;T=os.path.dirname(os.path.abspath(__file__));src=open(T+'/hra.py').read().split("pg.goto(")[0].replace('8126',sys.argv[1]).replace("'width':900,'height':520","'width':1280,'height':720")
src+='''
    import base64
    pg.add_init_script("document.hasFocus=()=>false;localStorage.setItem('mytn_detaily',JSON.stringify('"+os.environ.get('KVALITA','full')+"'));localStorage.setItem('mytn_noc','1');localStorage.setItem('mytn_pocasie',JSON.stringify({rok:'leto',typ:'jasno'}))");pg.goto('http://127.0.0.1:'+sys.argv[1]+'/e.html');pg.wait_for_function('window.MYTN&&MYTN.S.ready',timeout=150000)
    pg.evaluate("()=>MYTN.go()");time.sleep(2)
    u=pg.evaluate("""async(n)=>{const M=MYTN,W=M.world;await M.goTo(M.net.stations.findIndex(s=>s.name===n),true);M.setHour(12);for(let i=0;i<100&&(i<24||M.land.miss||M.renderer.poslCaka);i++)await new Promise(r=>setTimeout(r,250));
      const st=M.net.stations.findIndex(s=>s.name===n),p=W.platforms.filter(p=>p.st===st).sort((a,b)=>b.rows.length-a.rows.length)[0],R=p.rows,m=R.length>>1,a=R[Math.max(0,m-4)],b=R[Math.min(R.length-1,m+3)],c=(r,f)=>[r[0]*(1-f)+r[2]*f,r[1]*(1-f)+r[3]*f],A=c(a,.5),B=c(b,.5),C=M.cam.clone(),G=M.renderer;let sc=M.land.kostoly.G;while(sc.parent)sc=sc.parent;
      C.fov=62;C.updateProjectionMatrix();C.position.set(A[0],a[4]+3.4,A[1]);C.lookAt(B[0],b[4]+1.2,B[1]);C.updateMatrixWorld();for(let i=0;i<3;i++){G.clear();G.render(sc,C);await new Promise(r=>setTimeout(r,300))}G.clear();G.render(sc,C);return G.domElement.toDataURL('image/jpeg',.9)}""",sys.argv[2])
    open(sys.argv[3],'wb').write(base64.b64decode(u.split(',')[1]));print(sys.argv[3]);b.close()
'''
exec(compile(src,T+'/hra.py','exec'))
