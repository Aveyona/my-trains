"""Jeden druh stromu zblízka: podrobný model, model od strednej vzdialenosti a obrázok do diaľky vedľa seba na lúke, k tomu počet trojuholníkov.
python3 tools/skusky/strom.py PORT DRUH [Stanica] ; DRUH = poradie v STROMY (src/stromy.js), napr. 10 = vŕba. ROK=leto, jar, jesen, zima. Obrázok strom_DRUH_ROK_*.jpg je vo VYSTUP. Asi minúta."""
import sys,os;T=os.path.dirname(os.path.abspath(__file__));src=open(T+'/hra.py').read().split("pg.goto(")[0].replace('8126',sys.argv[1]).replace("'width':900,'height':520","'width':960,'height':540")
DR=int(sys.argv[2]);ST=sys.argv[3] if len(sys.argv)>3 else 'Šaľa';ROK=os.environ.get('ROK','leto')
src+='''
    import base64
    pg.add_init_script("document.hasFocus=()=>false;localStorage.setItem('mytn_detaily',JSON.stringify('full'));localStorage.setItem('mytn_noc','1');localStorage.setItem('mytn_pocasie',JSON.stringify({rok:'"+ROK+"',typ:'jasno'}))");pg.goto('http://127.0.0.1:'+sys.argv[1]+'/e.html');pg.wait_for_function('window.MYTN&&MYTN.S.ready',timeout=150000)
    pg.evaluate("()=>MYTN.go()");time.sleep(3)
    r=pg.evaluate("""async([n,d])=>{const M=MYTN,S=M.S;await M.goTo(M.net.stations.findIndex(s=>s.name===n),true);M.setHour(11);for(let i=0;i<40;i++){S.v=0;M.step(.05);await new Promise(r=>setTimeout(r,20))}
      const THREE=M.stierace.T,t=M.trees.types[d],c=M.cam.position,o=[],m=new THREE.Matrix4();let sc=M.land.kostoly.G;while(sc.parent)sc=sc.parent;const y=c.y+400,X=c.x,Z=c.z,zem=new THREE.Mesh(new THREE.PlaneGeometry(500,90).rotateX(-1.5708),new THREE.MeshLambertMaterial({color:0x6d8a3a}));zem.position.set(X,y,Z);sc.add(zem);
      const bezDal=(g)=>{g=g.clone();g.deleteAttribute('dal');return g};/* druhá zložka farby je skrytie stromu, „dal“ je prechod podľa vzdialenosti, na lúke nemá platiť */const F=[[t.leafM,t.trunkM,-10],[t.leafD,t.trunkD,0]];for(const [l,k,x] of F)for(const q of [l,k]){const i=new THREE.InstancedMesh(bezDal(q.geometry),q.material,1);i.setMatrixAt(0,m.makeTranslation(X+x,y,Z));i.setColorAt(0,new THREE.Color(1,0,1));i.frustumCulled=false;sc.add(i)}
      const im=M.trees.impostors([[X+150,y,Z,d,1,0.4,1]],X,Z);im.position.set(X,0,Z);im.frustumCulled=false;const u=M.trees.u,uN=u.uNr.value,uK=u.uKr.value;u.uKr.value=1e9;u.uAt.value.set(X,0,Z);sc.add(im);
      const C=M.cam.clone(),O={};for(const [n,p,cil] of [['modely',[X-5,y+4,Z+22],[X-5,y+5,Z]],['dialka',[X+150,y+4,Z+22],[X+150,y+5,Z]],['blizko',[X-10+4,y+1.8,Z+11],[X-10,y+5.6,Z]]]){C.fov=50;C.near=.1;C.far=30000;C.updateProjectionMatrix();C.position.set(...p);C.up.set(0,1,0);C.lookAt(...cil);C.updateMatrixWorld();u.uNr.value=n==='dialka'?100:1000;for(let i=0;i<14;i++){M.renderer.render(sc,C);await new Promise(r=>setTimeout(r,30));if(i>5&&!M.renderer.poslCaka)break}M.renderer.render(sc,C);O[n]=M.renderer.domElement.toDataURL('image/jpeg',.9)}u.uNr.value=uN;u.uKr.value=uK;
      O.tr=[t.leafM,t.trunkM,t.leafD,t.trunkD].map(q=>q.geometry.index.count/3);O.WH=[t.W,t.H];return O}""",[ST,DR]);print('trojuholníky blízko listy, kmeň, ďalej listy, kmeň',r['tr'],'šírka a výška',r['WH'])
    for k in ('modely','dialka','blizko'): open(V+'strom_%d_%s_%s.jpg'%(DR,ROK,k),'wb').write(base64.b64decode(r[k].split(',')[1]))
    print([q for q in E if 'TUNNEL' not in q][:9])
'''
exec(src)
