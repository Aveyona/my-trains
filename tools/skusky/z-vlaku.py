"""Čo vidí hráč z vlaku: zo stanice prejde zadané metre a z každého miesta uloží pohľad z kabíny (k), z okna vľavo (l) a vpravo (p), k tomu počet volaní a trojuholníkov.
python3 tools/skusky/z-vlaku.py PORT 'Stanica:smer:metre,metre:hodina,hodina|…' ; smer 0 alebo 1. Naraz najviac tri. Obrázky sú vo VYSTUP ako Stanica_metre_hodina_k.jpg. Kvalita: KVALITA=low, mid, full (predvolené) alebo ultra."""
import sys
import os;T=os.path.dirname(os.path.abspath(__file__));src=open(T+'/hra.py').read().split("pg.goto(")[0].replace('8126',sys.argv[1]).replace("'width':900,'height':520","'width':960,'height':540")
ROK=os.environ.get('ROK','leto');POC=os.environ.get('POC','jasno');ST=sys.argv[2].split('|');KV=os.environ.get('KVALITA','full')
src+='''
    import base64
    pg.add_init_script("document.hasFocus=()=>false;localStorage.setItem('mytn_detaily',JSON.stringify('"+KV+"'));localStorage.setItem('mytn_noc','1');localStorage.setItem('mytn_pocasie',JSON.stringify({rok:'"+ROK+"',typ:'"+POC+"'}))");pg.goto('http://127.0.0.1:'+sys.argv[1]+'/e.html');pg.wait_for_function('window.MYTN&&MYTN.S.ready',timeout=150000);t0=time.time()
    pg.evaluate("()=>MYTN.go()");time.sleep(5)
    for q in ST:
        n,v,ms,hs=q.split(':');D=0
        try: r=pg.evaluate("async([n,v])=>{const M=MYTN,si=M.net.stations.findIndex(s=>s.name===n);if(si<0)return 'nie je';await M.goTo(si,v);M.S.run=true;M.setHour(12);return 'ok'}",[n,v=='1'])
        except Exception as e: r=str(e)[:200]
        print(n,r,round(time.time()-t0),flush=True)
        if r!='ok': continue
        for m in ms.split(','):
            r=pg.evaluate("""async(d)=>{const M=MYTN,S=M.S,n=Math.round(d/3);for(let i=0;i<n;i++){S.run=true;S.emerg=false;S.brake=0;S.v=30;M.step(.1);if(i%4==0)await new Promise(r=>setTimeout(r,10))}S.v=0;for(let i=0;i<45;i++){S.brake=5;S.v=0;M.step(.05);await new Promise(r=>setTimeout(r,60));if(i>18&&M.land.miss===0)break}return [M.land.miss,S.havaria?1:0,Math.round(S.dist)]}""",int(m)-D);D=int(m)
            for h in hs.split(','):
                z=pg.evaluate("""async(h)=>{const M=MYTN,c=M.cam,S=M.S;M.setHour(h);S.v=0;for(let i=0;i<6;i++){M.step(.05);S.v=0}for(let i=0;i<30;i++){M.draw();await new Promise(r=>setTimeout(r,30));if(i>6&&!M.renderer.poslCaka)break}
                  const I=M.renderer.info,O={};I.autoReset=false;I.reset();M.draw();O.vol=I.render.calls;O.troj=I.render.triangles;O.k=M.renderer.domElement.toDataURL('image/jpeg',.88);I.autoReset=true;
                  let sc=M.land.kostoly.G;while(sc.parent)sc=sc.parent;const b=M.loco.body,C=c.clone();C.fov=62;C.near=.3;C.far=60000;C.updateProjectionMatrix();c.updateMatrixWorld();const X=c.matrixWorld.elements,f=[-X[8],-X[10]],l=Math.hypot(...f),F=[f[0]/l,f[1]/l],P=[X[12],X[13],X[14]];
                  for(const [k,s] of [['l',-1],['p',1]]){const R=[-F[1]*s,F[0]*s];C.position.set(P[0]+R[0]*2.2,P[1]+.2,P[2]+R[1]*2.2);C.up.set(0,1,0);C.lookAt(P[0]+R[0]*60+F[0]*32,P[1]-1.5,P[2]+R[1]*60+F[1]*32);C.updateMatrixWorld();M.trees.update&&0;for(let i=0;i<14;i++){M.renderer.render(sc,C);await new Promise(r=>setTimeout(r,20));if(i>3&&!M.renderer.poslCaka)break}M.renderer.render(sc,C);O[k]=M.renderer.domElement.toDataURL('image/jpeg',.88)}
                  return O}""",float(h))
                for k in 'klp': open(V+'%s_%s_%s_%s.jpg'%(n.replace(' ','_'),m,h,k),'wb').write(base64.b64decode(z[k].split(',')[1]))
                print(n,m,h,r,z['vol'],z['troj'],round(time.time()-t0),'s',flush=True)
    print(E[:5])
'''
exec(src)
