"""Pohľad z kabíny: rozbehne vlak zo stanice a po častiach uloží obrázok a zoznam kostolov a veží v zábere [vzdialenosť, sloh, dohľad, x, y, výška v bodoch]. K tomu do troch priblížených záberov _s0 až _s2 bez kabíny na najväčšie stavby v okolí. python3 tools/skusky/jazda.py 8133 'Kúty:1|Malacky:0' (port, stanica:smer). Naraz len jedna, treba asi 4 GB pamäte. Pred snímkou sa kreslí viackrát, lebo hra pridáva nové veci po kúskoch."""
import sys
import os;T=os.path.dirname(os.path.abspath(__file__));src=open(T+'/hra.py').read().split("pg.goto(")[0].replace('8126',sys.argv[1]).replace("'width':900,'height':520","'width':960,'height':540")
ST=sys.argv[2].split('|')
src+='''
    pg.goto('http://127.0.0.1:%s/e.html')
    for _ in range(60):
        time.sleep(2)
        if pg.evaluate("!!(window.MYTN&&MYTN.S.ready)"): break
    pg.evaluate("""()=>{const M=MYTN;M.stop=true;const K=M.land.kostoly,u=K.update.bind(K);window.KM=[];K.update=(...a)=>{const n=K.L.filter(k=>k.g).length,t=performance.now();u(...a);const d=performance.now()-t;if(K.L.filter(k=>k.g).length>n)KM.push(+d.toFixed(1));}}""")
    pg.add_style_tag(content='#mytn-app>*:not(canvas){display:none!important}')
    try: pg.evaluate("()=>{MYTN.stop=false;MYTN.go()}"); time.sleep(12); pg.evaluate("()=>{MYTN.stop=true}")
    except Exception as e: print('go',str(e)[:200])
    import json as J
    for q in ST:
        n,v=q.split(':');v=v=='1'
        r=pg.evaluate("""async([n,v])=>{const M=MYTN,si=M.net.stations.findIndex(s=>s.name===n);if(si<0)return 'nie je '+n;await M.goTo(si,v);M.setHour&&M.setHour(12);window.Z0=[M.cam.position.x,M.cam.position.z];return 'ok'}""",[n,v]);print(n,r,flush=True)
        if r!='ok': continue
        for k in range(3):
            r=pg.evaluate("""async(k)=>{const M=MYTN;M.setHour&&M.setHour(12);const S=M.S;const t0=performance.now();for(let i=0;i<(k?190:60);i++){S.run=true;S.emerg=false;S.brake=0;S.v=k?33*(S.v<0?-1:1):0;M.step(0.1);S.view=0;if(i%%5==0)await new Promise(r=>setTimeout(r,k?12:30))}
              S.v=0;for(let i=0;i<30;i++){S.brake=5;M.step(0.05);await new Promise(r=>setTimeout(r,260))}const c=M.cam;M.draw();M.draw();c.updateMatrixWorld();const X=c.matrixWorld.elements,f=[-X[8],-X[10]],K=M.land.kostoly,o=[];for(const q of K.L){if(!q.g)continue;const dx=q.x-c.position.x,dz=q.z-c.position.z,d=Math.hypot(dx,dz),u=(dx*f[0]+dz*f[1])/d/Math.hypot(...f);if(u>.8){const h=Math.max(8,...q.q[9].map(t=>t[4]/10)),v=c.position.clone().set(q.x,q.g.position.y+h,q.z).project(c),w=c.position.clone().set(q.x,q.g.position.y,q.z).project(c);o.push([Math.round(d),q.q[4]&7,Math.round(q.R),Math.round((v.x+1)*480),Math.round((1-v.y)*270),Math.round((w.y-v.y)*-270)])}}
              const H=[];M.world.loaded&&M.world.loaded.forEach((g,n)=>{0});
              for(let i=0;i<60;i++){M.draw();await new Promise(r=>setTimeout(r,40));if(i>12&&!M.renderer.poslCaka)break}const SN=(M.draw(),M.renderer.domElement.toDataURL('image/jpeg',.92));let ZB=[];{let sc=K.G;while(sc.parent)sc=sc.parent;const C2=c.clone(),W=c.position.clone().setFromMatrixPosition(c.matrixWorld);C2.near=6;C2.far=60000;const B=K.L.filter(q=>q.g).map(q=>({x:q.x,z:q.z,y:q.g.position.y,h:Math.max(9,...q.q[9].map(t=>t[4]/10)),d:Math.hypot(q.x-W.x,q.z-W.z)})).filter(q=>q.d<Math.max(900,q.h*45)).sort((a,b)=>b.h/b.d-a.h/a.d).slice(0,3);for(const q of B){C2.position.copy(W);C2.up.set(0,1,0);C2.lookAt(q.x,q.y+q.h*.5,q.z);C2.fov=Math.max(6,Math.min(48,q.h/q.d*57*2.6));C2.updateProjectionMatrix();C2.updateMatrixWorld();for(let i=0;i<16;i++){M.renderer.render(sc,C2);await new Promise(r=>setTimeout(r,30))}M.renderer.render(sc,C2);ZB.push([Math.round(q.d),Math.round(q.h),M.renderer.domElement.toDataURL('image/jpeg',.9)])}}return {ZB,SN,km:Math.round(Math.hypot(M.cam.position.x-Z0[0],M.cam.position.z-Z0[1])),vid:o.sort((a,b)=>a[0]-b[0]).slice(0,12),vsetky:K.L.filter(q=>q.g).length,ms:window.KM.splice(0),call:M.renderer.info.render.calls,tri:M.renderer.info.render.triangles,cas:Math.round(performance.now()-t0),v:+S.v.toFixed(1)}}""",k)
            import base64;open(V+'%%s_%%d.jpg'%%(n.replace(' ','_'),k),'wb').write(base64.b64decode(r.pop('SN').split(',')[1]))
            for i,z in enumerate(r['ZB']): open(V+'%%s_%%d_s%%d.jpg'%%(n.replace(' ','_'),k,i),'wb').write(base64.b64decode(z.pop().split(',')[1]))
            print(n,k,J.dumps(r),flush=True)
            open(V+'%%s_%%d.json'%%(n.replace(' ','_'),k),'w').write(J.dumps(r))
    print(E[:6])
'''%sys.argv[1]
exec(src)
