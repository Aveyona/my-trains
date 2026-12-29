"""Porovnanie stupňov grafiky v tej istej stanici: čas výpočtu kroku, počet príkazov na kreslenie, trojuholníky, pamäť, počet stromov. FPS sa takto zmerať nedá.
python3 tools/skusky/stupne.py full,ultra "Žilina osobná stanica" [sekundy na postavenie krajiny]; s OBRAZKY=1 namiesto merania uloží obrázky stupne-<stupeň>-zhora.jpg a -trat.jpg"""
import sys, re, http.server, threading, time, json, os, base64
from playwright.sync_api import sync_playwright
D=os.path.dirname(os.path.abspath(__file__)); R=os.path.join(D,'../..'); V=os.environ.get('VYSTUP','/tmp/skusky').rstrip('/')+'/'; os.makedirs(V,exist_ok=True)
CFG=json.dumps(eval(re.search(r"json\.dumps\((\{.*\})\)\+'",open(os.path.join(D,'hra.py'),encoding='utf-8').read())[1]))
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=R,**k)
    def log_message(s,*a): pass
    def do_GET(s):
        if s.path.startswith('/e.html'):
            b=('<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><body><div id=mytn-app></div><script>window.MYTN_CONFIG='+CFG+'</script><script src=/assets/trains.js></script>').encode()
            s.send_response(200); s.send_header('Content-Type','text/html'); s.end_headers(); s.wfile.write(b)
        else: super().do_GET()
S=http.server.ThreadingHTTPServer(('127.0.0.1',0),H); threading.Thread(target=S.serve_forever,daemon=True).start(); N=S.server_address[1]
Q=(sys.argv[1] if len(sys.argv)>1 else 'full,ultra').split(','); ST=sys.argv[2] if len(sys.argv)>2 else 'Žilina osobná stanica'; OBR=os.environ.get('OBRAZKY'); LIM=int(sys.argv[3]) if len(sys.argv)>3 else 90
# pamäť karty: súčet obrázkov a zásobníkov, ktoré hra na kartu poslala
INI="""{const P=WebGL2RenderingContext.prototype,T=new Map(),B=new Map(),bt={},bb={};let un=0;window.VR={t:0,b:0};const add=(k,M,o,n)=>{VR[k]+=n-(M.get(o)||0);M.set(o,n)},bpp=f=>({33321:1,34842:8,34843:6,33189:2}[f]||4),w=(k,f)=>{const o=P[k];P[k]=function(...a){f(a);return o.apply(this,a)}};
w('activeTexture',a=>{un=a[0]});w('bindTexture',a=>{bt[un+'_'+a[0]]=a[1]});w('bindBuffer',a=>{bb[a[0]]=a[1]});w('texStorage2D',a=>{const o=bt[un+'_'+a[0]];o&&add('t',T,o,a[3]*a[4]*bpp(a[2])*(a[1]>1?1.33:1)*(a[0]===34067?6:1))});w('texStorage3D',a=>{const o=bt[un+'_'+a[0]];o&&add('t',T,o,a[3]*a[4]*a[5]*bpp(a[2])*(a[1]>1?1.33:1))});
w('bufferData',a=>{const o=bb[a[0]];o&&add('b',B,o,typeof a[1]==='number'?a[1]:a[1].byteLength)});w('deleteTexture',a=>{VR.t-=T.get(a[0])||0;T.delete(a[0])});w('deleteBuffer',a=>{VR.b-=B.get(a[0])||0;B.delete(a[0])})}"""
with sync_playwright() as p:
    for q in Q:
        b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--enable-precise-memory-info']); g=b.new_page(viewport={'width':900,'height':520}); g.set_default_timeout(150000); E=[]
        g.on('pageerror',lambda e:E.append(str(e)[:300])); g.add_init_script(INI+''.join(f'localStorage.setItem("mytn_{k}",{json.dumps(json.dumps(v))});' for k,v in {'detaily':q,'ostrost':'plna','pocasie':{'rok':'leto','typ':'jasno'}}.items()))
        g.goto(f'http://127.0.0.1:{N}/e.html'); g.wait_for_function('window.MYTN&&MYTN.S.ready'); g.evaluate("MYTN.stop=true")
        g.evaluate("(n)=>{const i=MYTN.net.stations.findIndex(s=>s.name===n);if(i<0)throw Error('stanica '+n);MYTN.choose(i)}",ST); time.sleep(3); t0=time.time(); M=[]
        while time.time()-t0<LIM:
            M=g.evaluate("()=>{MYTN.land.fast=true;MYTN.step(.05);return [MYTN.land.ch.size,MYTN.land.miss,MYTN.land.pokial|0]}"); time.sleep(.02)
            if M[1]==0 and time.time()-t0>8: break
        ts=time.time()-t0
        if OBR: # len obrázky, bez merania
            x=g.evaluate("""async()=>{const M=MYTN;M.setHour&&M.setHour(10);M.go();for(let i=0;i<14;i++){M.S.v=0;M.S.view=1;M.step(.02);M.draw();await new Promise(r=>setTimeout(r,10))}const s=M.sky.tiene;M.draw();return [M.renderer.domElement.toDataURL('image/jpeg',.9),JSON.stringify([s.sila,s.P.map(p=>p.h+':'+p.m),M.sky.dir.toArray().map(q=>+q.toFixed(2)),M.sky.sun.intensity])]}""")
            open(V+f'stupne-{q}-vlak.jpg','wb').write(base64.b64decode(x[0].split(',')[1])); print(q,'tiene',x[1],flush=True)
            F=g.evaluate("""async()=>{const M=MYTN,c=M.cam,F=[];let sc=M.land.trees.scene;c.updateMatrixWorld();const W=c.position.clone().setFromMatrixPosition(c.matrixWorld),d=c.getWorldDirection(c.position.clone());d.y=0;d.normalize();
              for(const [n,v,s] of [['zhora',60,-.12],['trat',0,-.06]]){const K=c.clone();K.near=.5;K.far=60000;K.position.copy(W).addScaledVector(d,v?0:9);K.position.y+=v;K.up.set(0,1,0);K.lookAt(K.position.x+d.x,K.position.y+s,K.position.z+d.z);K.updateProjectionMatrix();K.updateMatrixWorld();
                for(let i=0;i<14;i++){M.renderer.render(sc,K);await new Promise(r=>setTimeout(r,10))}M.renderer.render(sc,K);F.push([n,M.renderer.domElement.toDataURL('image/jpeg',.9)])}return F}""")
            for n,x in F: open(V+f'stupne-{q}-{n}.jpg','wb').write(base64.b64decode(x.split(',')[1]))
            print(q,'obrázky',M,round(time.time()-t0),'s',E,flush=True); b.close(); continue
        g.evaluate("()=>{for(let i=0;i<3;i++){MYTN.step(.02);MYTN.draw()}}")
        for _ in range(12): g.evaluate("()=>{MYTN.step(.02);MYTN.draw()}")
        # snímky nakreslené tesne po sebe čakajú v rade; bez karty ich dobehnutie trvá aj 15 s a zarátalo by sa do prvého kroku, ktorý sa karty na niečo opýta
        CAKAJ="()=>{const g=MYTN.renderer.getContext(),t=performance.now();g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array(4));return performance.now()-t}"; rad=g.evaluate(CAKAJ)
        g.evaluate("MYTN.go()"); A=[]
        for _ in range(30): A+=g.evaluate("()=>{const a=[];for(let i=0;i<20;i++){MYTN.S.v=33;MYTN.S.brake=0;MYTN.S.emerg=0;const t=performance.now();MYTN.step(.03);a.push(performance.now()-t)}return a}"); time.sleep(.02)
        A.sort(); g.evaluate("()=>{const i=MYTN.renderer.info;i.autoReset=false;i.reset();MYTN.draw()}")
        o=g.evaluate("()=>{const I=MYTN.renderer.info,t=MYTN.trees;return {prikazy:I.render.calls,troj_mil:+(I.render.triangles/1e6).toFixed(2),obr_MB:VR.t/1e6|0,zasob_MB:VR.b/1e6|0,RAM_MB:performance.memory.usedJSHeapSize/1e6|0,stromov:t.types.reduce((a,x)=>a+x.leafM.count+x.leafD.count,0),najviac:Math.max(...t.types.map(x=>Math.max(x.leafM.count,x.leafD.count))),miesto:t.CAP}}")
        print(q,'štvorce/chýba/pokiaľ',M,'postavené za',round(ts),'s; krok ms med',round(A[len(A)//2],2),'p95',round(A[int(len(A)*.95)],1),'p99',round(A[int(len(A)*.99)],1),'max',round(A[-1],1),'rad kreslenia pred meraním',round(rad),'ms',o,E,flush=True)
        b.close()
