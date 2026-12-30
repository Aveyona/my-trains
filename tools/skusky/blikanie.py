"""Bliká krajina pri pohybe? Kamera ide po krokoch popri trati. V každom kroku sa z toho istého miesta porovná obraz pred obnovením stromov a po ňom (preskočenie: strom zmizne alebo zmení tvar), na konci sa kamera pohne vždy o 1 cm (chvenie).
python3 tools/skusky/blikanie.py PORT Stanica POHĽAD KROKY [krok v metroch] ; POHĽAD = kabina alebo zvonku (stromy medzi kamerou a rušňom sa skrývajú). Vypíše podiel bodov, ktoré sa zmenili; obrázky sú vo VYSTUP. Asi 1 až 2 minúty."""
import sys,os;T=os.path.dirname(os.path.abspath(__file__));src=open(T+'/hra.py').read().split("pg.goto(")[0].replace('8126',sys.argv[1]).replace("'width':900,'height':520","'width':640,'height':360")
ST,PO,N=sys.argv[2],sys.argv[3],int(sys.argv[4]);KR=float(sys.argv[5]) if len(sys.argv)>5 else 1.0;ROK=os.environ.get('ROK','jesen');OD=float(os.environ.get('OD','20'))
src+='''
    import base64
    pg.add_init_script("document.hasFocus=()=>false;localStorage.setItem('mytn_detaily',JSON.stringify('full'));localStorage.setItem('mytn_noc','1');localStorage.setItem('mytn_pocasie',JSON.stringify({rok:'"+ROK+"',typ:'zamracene'}))");pg.goto('http://127.0.0.1:'+sys.argv[1]+'/e.html');pg.wait_for_function('window.MYTN&&MYTN.S.ready',timeout=150000);t0=time.time()
    pg.evaluate("()=>MYTN.go()");time.sleep(3)
    print(pg.evaluate("""async([n,zv,od])=>{const M=MYTN,S=M.S;await M.goTo(M.net.stations.findIndex(s=>s.name===n),true);M.setHour(12);const c0=M.loco.body.position,hot=()=>{for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){const c=M.land.ch.get((Math.floor(c0.x/200)+a)+','+(Math.floor(c0.z/200)+b));if(!c||!c.trees||(Math.abs(a)<2&&Math.abs(b)<2&&c.lod))return false}return true};for(let i=0;i<500;i++){S.v=0;M.step(.05);await new Promise(r=>setTimeout(r,15));if(i>30&&hot())break}
      const l=M.vlak.P[0],E={e:l.e,s:l.s,dir:1};window.T_={E,zv,x:od,p:null,stat:[]};let sc=M.land.kostoly.G;while(sc.parent)sc=sc.parent;T_.sc=sc;const C=T_.C=M.cam.clone();C.fov=55;C.near=.3;C.far=20000;C.updateProjectionMatrix();T_.ms=0;M.trees.cas=()=>T_.ms;
      T_.bod=(d)=>{const st=[M.loco.body.position,M.cam.getWorldDirection(new C.position.constructor())];let e=l.e,s=l.s+d;const Q=M.net.edges[e];return M.net.at(e,Math.max(1,Math.min(Q.len-1,s)))};
      // cesta: po osi najbližších koľají od rušňa v smere pohľadu
      const dir=st=>st;const D=M.cam.getWorldDirection(new C.position.constructor()),L0=M.loco.body.position;T_.trat=(d)=>{let x=L0.x,z=L0.z,ux=D.x,uz=D.z;const u=Math.hypot(ux,uz);ux/=u;uz/=u;for(let q=0;q<d;q+=2){const k=Math.min(2,d-q);x+=ux*k;z+=uz*k;let b=null;for(const s of M.net.around(x,z,8)){const dx=s[4]-s[2],dz=s[5]-s[3],ll=dx*dx+dz*dz||1e-9,w=Math.max(0,Math.min(1,((x-s[2])*dx+(z-s[3])*dz)/ll)),X=s[2]+dx*w,Z=s[3]+dz*w,e=Math.hypot(X-x,Z-z);if(!b||e<b[0]){const h=Math.sqrt(ll),c=(dx*ux+dz*uz)/h;b=[e,X,Z,c<0?-dx/h:dx/h,c<0?-dz/h:dz/h]}}if(b){x=b[1];z=b[2];if(Math.abs(b[3]*ux+b[4]*uz)>.9){ux=b[3];uz=b[4]}}}return [x,M.net.yNear(x,z,30)??L0.y,z,ux,uz]};
      return 'krajina pripravená '+hot()+', miss '+M.land.miss+' za '+Math.round(performance.now()/1000)+' s'}""",[ST,PO=='zvonku',OD]),flush=True)
    import numpy as np,io;from PIL import Image
    pg.evaluate("""()=>{const M=MYTN,C=T_.C,R=M.renderer;T_.kam=(d)=>{const a=T_.trat(d);T_.e=null;if(T_.zv){const b=T_.trat(d+42);C.position.set(a[0]+a[4]*7,a[1]+6.5,a[2]-a[3]*7);T_.e=[b[0],b[1]+2.5,b[2]];C.lookAt(b[0],b[1]+1,b[2])}else{C.position.set(a[0],a[1]+2.6,a[2]);C.lookAt(a[0]+a[3]*50,a[1]+3,a[2]+a[4]*50)}C.updateMatrixWorld()};
      /* hra medzi krokmi beží ďalej a obnovovala by stromy pre svoju kameru */ const upd=M.trees.update;M.trees.update=()=>{};T_.up=(ms)=>{T_.ms+=ms;upd.call(M.trees,C.position,M.land,T_.e)};T_.foto=()=>{R.clear(); /* hra má autoClear vypnuté */ R.render(T_.sc,C);return R.domElement.toDataURL('image/png')}}""")
    pg.evaluate("async()=>{const R=MYTN.renderer;T_.kam(T_.x);T_.up(1000);T_.up(1000);for(let k=0;k<40;k++){R.render(T_.sc,T_.C);await new Promise(r=>setTimeout(r,40));if(k>8&&!R.poslCaka)break}}")
    im=lambda b:np.asarray(Image.open(io.BytesIO(base64.b64decode(b.split(',')[1]))).convert('L'),dtype=float);bod=lambda A,B:float((abs(A-B)>24).mean()*100)
    SK=[];CH=[]
    for i in range(N): # preskočenie: tá istá kamera pred obnovením stromov a po ňom
        a,b=pg.evaluate("([i,kr])=>{T_.kam(T_.x+(i+1)*kr);const a=T_.foto();T_.up(kr/17*1000);return [a,T_.foto()]}",[i,KR]);A,B=im(a),im(b);SK.append((round(bod(A,B),2),i))
        if i%8==0 or SK[-1][0]>1.5:
            for q,z in ((a,'a'),(b,'b')): open(V+'blik_%s_%03d%s.png'%(PO,i,z),'wb').write(base64.b64decode(q.split(',')[1]))
        if time.time()-t0>float(os.environ.get('CAS','120')): break
    x=pg.evaluate("()=>T_.x")+len(SK)*KR;P=None
    for i in range(8): # chvenie: kamera sa pohne len o 1 cm, obraz by sa takmer nemal zmeniť
        B=im(pg.evaluate("(x)=>{T_.kam(x);T_.up(1);return T_.foto()}",x+i*.01))
        if P is not None: CH.append(bod(P,B))
        P=B
    r=pg.evaluate("""async([x])=>{const M=MYTN,Y=M.trees,R=M.renderer,gl=R.getContext(),o={};T_.kam(x);T_.up(1000);
      // stromy medzi kamerou a rušňom: pomyselný rušeň sa schová za najbližší väčší strom v zábere
      let n=null;const D=T_.C.getWorldDirection(new T_.C.position.constructor()),c=T_.C.position;for(const ch of M.land.ch.values())for(const t of ch.trees||[]){const dx=t[0]-c.x,dz=t[2]-c.z,d=Math.hypot(dx,dz);if(d>18&&d<60&&(dx*D.x+dz*D.z)/d>.9&&Y.types[t[3]].H*t[4]>9&&(!n||d<n[0]))n=[d,t]}
      const f=[],e0=T_.e;if(n){const t=n[1],k=1+8/n[0];T_.up(17);f.push(T_.foto());T_.e=[c.x+(t[0]-c.x)*k,t[1]+3,c.z+(t[2]-c.z)*k];for(let i=0;i<16;i++){T_.up(33);f.push(T_.foto())}T_.e=e0;for(let i=0;i<16;i++){T_.up(33);f.push(T_.foto())}}
      const p=new Uint8Array(4),kr=()=>{R.info.reset();R.clear();R.render(T_.sc,T_.C);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,p)};for(let i=0;i<4;i++)kr();const T=[],U=[];for(let i=0;i<24;i++){const a=performance.now();kr();T.push(performance.now()-a)}for(let i=0;i<60;i++){Y.last=null;const a=performance.now();T_.up(17);U.push(performance.now()-a)}for(let i=0,a=performance.now();i<1;i++){for(let j=0;j<2000;j++)T_.up(17);o.bezzmeny=(performance.now()-a)/2000}
      const m=q=>q.sort((a,b)=>a-b)[q.length>>1];kr();return {f,d:n&&n[0],t:m(T),u:m(U),b:o.bezzmeny,tr:R.info.render.triangles,c:R.info.render.calls}}""",[x])
    F=[im(q) for q in r['f']];J=[bod(F[i],F[i+1]) for i in range(len(F)-1)]
    print('skrytie stromu %.0f m: celkom %.2f %%, najviac v jednej snímke %.2f %%'%(r['d'] or 0,bod(F[0],F[16]) if F else 0,max(J or [0])),'| snímka %.0f ms, %d trojuholníkov, %d kreslení | zoznam %.2f ms, bez zmeny %.4f ms'%(r['t'],r['tr'],r['c'],r['u'],r['b']))
    for k in (0,5,16):
        if F: open(V+'skryt_%s_%d.png'%(PO,k),'wb').write(base64.b64decode(r['f'][k].split(',')[1]))
    print(PO,'krokov',len(SK),'| preskočenie v % bodov: najviac',sorted(SK,reverse=True)[:6],'spolu',round(sum(q[0] for q in SK),1),'| chvenie pri 1 cm: %.2f %% bodov'%np.median(CH),'|',round(time.time()-t0),'s');print([q for q in E if 'TUNNEL' not in q][:9])
'''
exec(src)
