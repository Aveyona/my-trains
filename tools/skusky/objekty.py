"""Čoho je pri tratiach priveľa a čo stojí zle: vo vzorke miest z celého Slovenska spočíta drobné objekty, ktoré hra dopĺňa sama (dvory, noc, zvieratá, technika, pás pri koľaji).
python3 tools/skusky/objekty.py PORT POČET [diel/dielov] [HODINA] ; výsledok VYSTUP/objekty_DIEL.json, súhrn vypíše objekty.py SPOLU súbor… ; asi 12 s na miesto.
Pri každom druhu: koľko je ich na kilometer trate do 100 m od koľaje, najviac na jednom mieste, koľko je na koľaji, na ceste, v dome a vo vode."""
import sys,os,json,collections
if sys.argv[1]=='SPOLU':
    DD=collections.defaultdict(lambda:[0,0,0,0,0,0,'']);km=0;n=0
    for f in sys.argv[2:]:
        for m in json.load(open(f)):
            km+=m['km'];n+=1
            for k,(p,ko,ce,do,vo) in m['o'].items():
                q=DD[k];q[0]+=p;q[2]+=ko;q[3]+=ce;q[4]+=do;q[5]+=vo
                if p>q[1]: q[1]=p;q[6]=m['n']
    print('miest',n,'km %.1f'%km);print('%-34s %7s %5s %6s %6s %6s %6s  %s'%('druh','na km','max','koľaj','cesta','dom','voda','kde najviac'))
    for k,q in sorted(DD.items(),key=lambda t:-t[1][0]): print('%-34s %7.1f %5d %6d %6d %6d %6d  %s'%(k[:34],q[0]/km,q[1],q[2],q[3],q[4],q[5],q[6]))
    sys.exit()
T=os.path.dirname(os.path.abspath(__file__));src=open(T+'/hra.py').read().split("pg.goto(")[0].replace('8126',sys.argv[1]).replace("'width':900,'height':520","'width':320,'height':180")
__file__=T+"/x.py"
POC=int(sys.argv[2]);DIEL,DIELOV=[int(v) for v in (sys.argv[3] if len(sys.argv)>3 else '0/1').split('/')];HO=float(sys.argv[4]) if len(sys.argv)>4 else 10
src+='''
    import random
    pg.add_init_script("document.hasFocus=()=>false;localStorage.setItem('mytn_detaily',JSON.stringify('full'));localStorage.setItem('mytn_noc','1');localStorage.setItem('mytn_pocasie',JSON.stringify({rok:'"+os.environ.get('ROK','leto')+"',typ:'jasno'}))");pg.goto('http://127.0.0.1:'+sys.argv[1]+'/e.html');pg.wait_for_function('window.MYTN&&MYTN.S.ready',timeout=150000)
    pg.evaluate("()=>MYTN.go()");time.sleep(3);n=pg.evaluate("()=>MYTN.net.stations.length");MI=list(range(n));random.Random(5).shuffle(MI);MI=MI[:POC][DIEL::DIELOV];VY=[];t0=time.time()
    for si in MI:
        try: r=pg.evaluate("""async([si,h])=>{const M=MYTN,S=M.S,T=M.stierace.T;await M.goTo(si,true);M.setHour(h);M.draw=()=>{};for(let i=0;i<260;i++){S.v=0;M.step(.05);await new Promise(r=>setTimeout(r,12));if(i>70&&M.land.miss<5)break}
          for(let i=0;i<40;i++){S.v=0;M.step(.25);await new Promise(r=>setTimeout(r,8))}
          const c=M.cam.position,me=new Map(),zn=(n,x,h)=>{if(!x||typeof x!=='object'||h>3)return;if(x.isObject3D){if(!me.has(x))me.set(x,n);if(!x.isMesh)for(const q of x.children)if(!me.has(q))me.set(q,n);return}if(x===M||x.buffer||x.isMaterial||x.isTexture||x.isBufferGeometry)return;let j=0;for(const k in x){if(['scene','world','net','land','trees','cars'].includes(k))continue;if(j++>200)break;let v;try{v=x[k]}catch(e){continue}if(v&&typeof v==='object')zn(n+'.'+k.replace(/[0-9]+/g,'#'),v,h+1)}};
          for(const k in M){let v;try{v=M[k]}catch(e){continue}if(!['scene','net','renderer','cam','S'].includes(k))zn(k,v,0)}
          const us=(L,x,z)=>{let m=1e9;for(const l of L){const g=l.g;for(let i=2;i<g.length;i+=2){const dx=g[i]-g[i-2],dz=g[i+1]-g[i-1],k=Math.max(0,Math.min(1,((x-g[i-2])*dx+(z-g[i-1])*dz)/(dx*dx+dz*dz||1e-9)));m=Math.min(m,Math.hypot(g[i-2]+dx*k-x,g[i-1]+dz*k-z))}}return m};
          const O={},A=new T.Matrix4(),p=new T.Vector3(),daj=(k,x,z)=>{if(Math.hypot(x-c.x,z-c.z)>500||M.net.near(x,z,100)>100)return;const o=O[k]||(O[k]=[0,0,0,0,0]);o[0]++;if(M.net.near(x,z,6)<1.6)o[1]++;if(us(M.cars.lines||[],x,z)<2)o[2]++;if(M.land.vDome(x,z,-.0001))o[3]++;const a=M.land.at(x,z);if(a&&a[2]>128)o[4]++};
          let sc=M.land.kostoly.G;while(sc.parent)sc=sc.parent;
          const ide=(q,n)=>{if(!q.visible||q.isLight||q.isLine)return;n=me.get(q)||n;if(q.isInstancedMesh){if(n==='?'){const g=q.geometry;if(!g.boundingBox)g.computeBoundingBox();const b=g.boundingBox;n='? '+[b.max.x-b.min.x,b.max.y-b.min.y,b.max.z-b.min.z].map(v=>v.toFixed(1)).join('×')+' v'+g.attributes.position.count}for(let i=0;i<q.count;i++){q.getMatrixAt(i,A);A.premultiply(q.matrixWorld);p.setFromMatrixPosition(A);if(Math.abs(A.elements[5])>1e-4||Math.abs(A.elements[4])>1e-4)daj(n,p.x,p.z)}return}if(q.isMesh&&n!=='?'){const g=q.geometry;if(g.isInstancedBufferGeometry)return;if(!g.boundingSphere)g.computeBoundingSphere();if(g.boundingSphere&&g.boundingSphere.radius<25){p.copy(g.boundingSphere.center).applyMatrix4(q.matrixWorld);daj(n+' (sieť)',p.x,p.z)}}for(const k of q.children)ide(k,n)};sc.updateMatrixWorld();ide(sc,'?');
          let km=0;for(const s of M.net.around(c.x,c.z,480)){const E=M.net.edges[s[0]];if(E.main)km+=Math.hypot(s[4]-s[2],s[5]-s[3])/1000}
          return {n:M.net.stations[si].name,km:Math.min(km,1.0)||.9,o:O,miss:M.land.miss}}""",[si,HO])
        except Exception as e: print('chyba',str(e)[:200],flush=True);continue
        VY.append(r);json.dump(VY,open(V+'objekty_%d.json'%DIEL,'w'),ensure_ascii=False);print(len(VY),r['n'],r['miss'],round(time.time()-t0),flush=True)
        if time.time()-t0>float(os.environ.get('CAS','400')): break
'''
exec(src)
