"""Čo je pri trati: každých 300 m vypíše [do 150 m, do 400 m] zvieratá (zver), chodcov, ľudí pri domoch a autá, na konci, z čoho sa skladá obraz z kabíny (počet objektov, tisíce trojuholníkov, bez tieňov).
python3 tools/skusky/okolie-pocty.py PORT Stanica HODINA ÚSEKY ; asi minúta."""
import sys,os;T=os.path.dirname(os.path.abspath(__file__));src=open(T+'/hra.py').read().split("pg.goto(")[0].replace('8126',sys.argv[1]).replace("'width':900,'height':520","'width':480,'height':270")
__file__=T+"/x.py"
ST=sys.argv[2];HR=float(sys.argv[3]);DD=int(sys.argv[4])
src+='''
    pg.add_init_script("document.hasFocus=()=>false;localStorage.setItem('mytn_detaily',JSON.stringify('full'));localStorage.setItem('mytn_noc','1');localStorage.setItem('mytn_pocasie',JSON.stringify({rok:'leto',typ:'jasno'}))");pg.goto('http://127.0.0.1:'+sys.argv[1]+'/e.html');pg.wait_for_function('window.MYTN&&MYTN.S.ready',timeout=150000);t0=time.time()
    pg.evaluate("()=>MYTN.go()");time.sleep(4)
    pg.evaluate("async([n,h])=>{const M=MYTN,si=M.net.stations.findIndex(s=>s.name===n);await M.goTo(si,true);M.S.run=true;M.setHour(h);return 'ok'}",[ST,HR])
    for k in range(DD):
        r=pg.evaluate("""async(h)=>{const M=MYTN,S=M.S;for(let i=0;i<100;i++){S.run=true;S.emerg=false;S.brake=0;S.v=30;M.step(.1);if(i%5==0)await new Promise(r=>setTimeout(r,15))}
          M.setHour(h);S.v=0;for(let i=0;i<60;i++){S.brake=5;S.v=0;M.step(.1);await new Promise(r=>setTimeout(r,30))}
          const c=M.cam.position,O={},P=(m,L,f)=>{for(const q of L||[]){const x=q.x??q.X,z=q.z??q.Z;if(!isFinite(x))continue;const d=Math.hypot(x-c.x,z-c.z);if(d>400)continue;const k=f?f(q):m,o=O[k]||(O[k]=[0,0]);o[1]++;if(d<150)o[0]++}};
          P('zver',M.zver.L);const Z=[M.hlasyZv&&M.hlasyZv.h&&M.hlasyZv.h.zv,M.zvierata].find(q=>q&&q.L);if(Z)P('z',Z.L,q=>'zv:'+q.d);P('ces',M.cestujuci.L);P('chodci',M.cestujuci.chodci.L);P('doma',M.cestujuci.doma);P('auta',M.cars.L||M.cars.cars||M.cars.list);P('domy',[...(M.land.ch?.values?.()||[])].flatMap(q=>q.hs||[]));
          O.miss=M.land.miss;O.dist=Math.round(S.dist);return O}""",HR)
        print(json.dumps(r,ensure_ascii=False),round(time.time()-t0),flush=True)
    # čo zaťažuje kartu: skryť po jednom
    r=pg.evaluate("""async()=>{const M=MYTN,I=M.renderer.info;I.autoReset=false;for(let i=0;i<10;i++){M.draw();await new Promise(r=>setTimeout(r,40))}
      const me=new Map(),zn=(n,x,h)=>{if(!x||typeof x!=='object'||h>3)return;if(x.isObject3D){if(!me.has(x))me.set(x,n);return}if(x===M||x.buffer||x.isMaterial||x.isTexture||x.isBufferGeometry)return;let j=0;for(const k in x){if(['scene','world','net','h','land'].includes(k))continue;if(j++>300)break;let v;try{v=x[k]}catch(e){continue}if(v&&typeof v==='object')zn(n+'.'+k.replace(/[0-9]+/g,'#'),v,h+1)}};
      const kl=['trees','land','world','vlak','cars','cestujuci','zver','okolie','sky','dvory','parkovanie','drobne','technika','cam'];for(const k of kl)if(M[k])zn(k,M[k],0);for(const k in M){let v;try{v=M[k]}catch(e){continue}if(!kl.includes(k)&&k!='scene'&&k!='world')zn(k,v,1)}
      for(const [k,v] of M.land.ch||[])for(const j in v)if(v[j]&&v[j].isObject3D)me.set(v[j],'land.ch.'+j);
      const fr=new (THREE_().Frustum)(),mm=M.cam;mm.updateMatrixWorld();fr.setFromProjectionMatrix(mm.projectionMatrix.clone().multiply(mm.matrixWorldInverse));const B={};
      const T=(g,n)=>g.traverseVisible(q=>{if(!q.isMesh||!q.geometry)return;if(q.frustumCulled){try{if(!fr.intersectsObject(q))return}catch(e){}}const G=q.geometry,dr=G.drawRange.count,c=Math.min(dr,G.index?G.index.count:(G.attributes.position?.count||0))/3,t=c*(q.isInstancedMesh?q.count:(G.isInstancedBufferGeometry?Math.min(G.instanceCount,1e6):1));if(!t)return;const m=G.attributes.ih&&G.attributes.ic?'tráva':me.get(q)||me.get(q.parent)||n;const k=m+(q.castShadow?' tieň':'');B[k]=B[k]||[0,0];B[k][0]++;B[k][1]+=t});
      for(const q of M.scene.children)T(q,me.get(q)||q.name||q.type);function THREE_(){return M.stierace.T}
      return [Object.entries(B).sort((x,y)=>y[1][1]-x[1][1]).slice(0,16).map(([k,v])=>[k,v[0],Math.round(v[1]/1000)+'k'])]}""")
    [print(q) for q in r[0]];print(E[:5])
'''
exec(src)
