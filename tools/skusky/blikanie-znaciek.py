"""Blikajú značky pri trati v hre? python3 tools/skusky/blikanie-znaciek.py PORT Stanica [druhy, napr. v,km,w] [BLIZKO, predvolene 0.22 = prechádzka]
V bežiacej hre postaví kameru 15, 35, 60 a 100 m pred najbližšiu značku každého druhu a osemkrát ju posunie: o 3 mm do strany (bijú sa plochy v jednej rovine?) a o 5 cm dopredu (mihocú drobnosti?).
Vypíše, koľko percent bodov v štvorci okolo značky sa medzi dvomi snímkami zmenilo o viac ako 24 z 255. Porovnáva sa stará a nová verzia; KVALITA=full (PC), ultra alebo low (Mobil). Prvý obrázok každej značky uloží do VYSTUP."""
import sys,os;T=os.path.dirname(os.path.abspath(__file__));src=open(T+'/hra.py').read().split("pg.goto(")[0].replace('8126',sys.argv[1]).replace("'width':900,'height':520","'width':640,'height':360")
ST=sys.argv[2];DR=(sys.argv[3] if len(sys.argv)>3 else 'v,km,w').split(',');NR=float(sys.argv[4]) if len(sys.argv)>4 else .22;KV=os.environ.get('KVALITA','full')
src+='''
    import base64
    pg.add_init_script("document.hasFocus=()=>false;localStorage.setItem('mytn_detaily',JSON.stringify('"+KV+"'));localStorage.setItem('mytn_noc','1');localStorage.setItem('mytn_pocasie',JSON.stringify({rok:'leto',typ:'jasno'}))");pg.goto('http://127.0.0.1:'+sys.argv[1]+'/e.html');pg.wait_for_function('window.MYTN&&MYTN.S.ready',timeout=150000)
    pg.evaluate("()=>MYTN.go()");time.sleep(2)
    print(ST,KV,pg.evaluate("async(n)=>{const M=MYTN;await M.goTo(M.net.stations.findIndex(s=>s.name===n),true);M.setHour(12);for(let i=0;i<60&&(i<12||M.land.miss);i++)await new Promise(r=>setTimeout(r,250));return 'značiek '+[...M.world.znG.values()].flat().length}",ST),flush=True)
    for dr in DR:
        r=pg.evaluate("""([dr,nr])=>{const M=MYTN,W=M.world,R=M.renderer,gl=R.getContext(),C=M.cam.clone(),L0=M.loco.body.position;let sc=M.land.kostoly.G;while(sc.parent)sc=sc.parent;C.fov=55;C.near=nr;C.far=30000;C.updateProjectionMatrix();
          const z=[...W.znG.values()].flat().filter(q=>q[2].startsWith(dr)&&(dr==='km'||!q[2].startsWith('km'))).sort((a,b)=>Math.hypot(a[0]-L0.x,a[1]-L0.z)-Math.hypot(b[0]-L0.x,b[1]-L0.z))[0];if(!z)return null;const f=z[3],y=f.y+({km:1.02,v:2.1,w:2.25}[dr]||1.75),w=gl.drawingBufferWidth,h=gl.drawingBufferHeight,o=[];
          for(const D of [15,35,60,100]){const v=[D];for(const [bok,vp] of [[.003,0],[0,.05]]){let p=null,s=0;for(let i=0;i<9;i++){const X=z[0]-f.fx*(D-vp*i)-f.fz*bok*i,Z=z[1]-f.fz*(D-vp*i)+f.fx*bok*i;C.position.set(X,y+.5,Z);C.lookAt(X+f.fx*D,y,Z+f.fz*D);C.updateMatrixWorld();R.clear();R.render(sc,C);if(!i&&!bok)o.push(['foto',D,R.domElement.toDataURL('image/png')]);const r=Math.max(2,Math.round(h*.27/D/1.04)),a=new Uint8Array(r*r*16);gl.readPixels((w/2-r)|0,(h/2-r)|0,2*r,2*r,gl.RGBA,gl.UNSIGNED_BYTE,a);if(p)for(let j=0;j<a.length;j+=4)if(Math.max(Math.abs(a[j]-p[j]),Math.abs(a[j+1]-p[j+1]),Math.abs(a[j+2]-p[j+2]))>24)s++;p=a}v.push(+(s/8/(p.length/4)*100).toFixed(1))}o.push(v)}return o}""",[dr,NR])
        for q in r or []:
            if q[0]=='foto': open(V+'zn-%s-%d.png'%(dr,q[1]),'wb').write(base64.b64decode(q[2].split(',')[1]))
            else: print('  %-3s %4d m  do strany %5.1f %%  pri jazde %5.1f %%'%(dr,*q),flush=True)
    b.close()
'''
exec(compile(src,T+'/hra.py','exec'))
