"""Skutočné FPS na počítači s grafickou kartou. Otvorí okno Chrome na celú obrazovku, z danej stanice ide 120 km/h a zmeria každú snímku bez obmedzenia
na frekvenciu monitora: najprv len FPS, potom rovnako dlho aj s profilom, ktorý ku každému dlhému zaseknutiu vypíše miesto v zdrojovom kóde. Asi 1,5 minúty na stupeň.
python tools/skusky/fps.py full,ultra "Kraľovany" [sekundy, inak 20]   (treba node_modules a playwright; CHROME = cesta k prehliadaču, inak nainštalovaný Chrome)
POCASIE=dazd|sneh|hmla|jasno, HODINA=10; LENZACIATOK=1 zmeria len prvých 16 s po načítaní, PROFILZ=6 k prvým 6 sekundám vypíše aj miesta v kóde. POHLAD=0 meria v kabíne, POHLAD=1 vonku, inak pohľad, v ktorom hra začne, STOPA=1 namiesto profilu zapíše stopu celého prehliadača a pri každej snímke nad 45 ms vypíše, čo robila hra, čo robil proces grafickej karty a koľko dát sa posielalo. MONITOR=1 nechá obmedzenie na frekvenciu monitora ako pri hraní. BEZKARTY=1 vyskúša len skript na počítači bez karty,
s BEZKRESLENIA=1 zmeria aj koniec načítavania (n) a len prácu procesora v kroku hry."""
import sys, re, http.server, threading, time, json, os, collections, subprocess, tempfile
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding='utf-8')
D=os.path.dirname(os.path.abspath(__file__)); R=os.path.abspath(os.path.join(D,'../..')); A=sys.argv+['']*4
Q=(A[1] or 'full,ultra').split(','); ST=A[2] or 'Kraľovany'; DL=int(A[3] or 20); POC=os.environ.get('POCASIE','jasno'); HOD=float(os.environ.get('HODINA','10')); BEZ=os.environ.get('BEZKARTY')
# nezmenšené zostavenie mimo assets, aby mal profil mená funkcií
TMP=tempfile.mkdtemp(); x=subprocess.run(['node','tools/zostav.mjs','--citatelne',TMP],cwd=R,capture_output=True,text=True,encoding='utf-8')
if not os.path.exists(os.path.join(TMP,'trains.js')): sys.exit('zostavenie zlyhalo: '+x.stderr[-800:])
JS=open(os.path.join(TMP,'trains.js'),'rb').read(); Z=JS.decode('utf-8').split('\n')
CFG=eval(re.search(r"json\.dumps\((\{.*\})\)\+'",open(os.path.join(D,'hra.py'),encoding='utf-8').read())[1]); CFG.pop('test',None); CFG=json.dumps(CFG)
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=R,**k)
    def log_message(s,*a): pass
    def do_GET(s):
        x=JS if s.path.startswith('/assets/trains.js') else ('<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><body><div id=mytn-app></div><script>window.MYTN_CONFIG='+CFG+'</script><script src=/assets/trains.js></script>').encode() if s.path.startswith('/e.html') else None
        if x is None: return super().do_GET()
        s.send_response(200); s.send_header('Content-Type','text/html' if 'e.html' in s.path else 'text/javascript'); s.end_headers(); s.wfile.write(x)
S=http.server.ThreadingHTTPServer(('127.0.0.1',0),H); threading.Thread(target=S.serve_forever,daemon=True).start()
# každá snímka: začiatok a koľko z nej počítal procesor
INI="""{const o=window.requestAnimationFrame.bind(window);window.F={on:0,t:[],c:[]};let z=0,c=0;window.requestAnimationFrame=f=>o(t=>{const a=performance.now();if(F.on&&t!==z){if(z){F.t.push(t-z);F.c.push(c)}c=0}z=F.on?t:0;f(t);c+=performance.now()-a})}"""
STO=os.environ.get('STOPA')
if STO: INI=INI.replace('if(z){F.t.push(t-z);','if(z){if(t-z>45){const v=window.V||{};performance.mark("sek "+(t-z).toFixed(1)+" | "+JSON.stringify(v))}F.t.push(t-z);').replace('z=F.on?t:0;','window.V={};z=F.on?t:0;')+"""{const P=WebGL2RenderingContext.prototype;for(const n of ['bufferData','bufferSubData','texSubImage2D','texSubImage3D','texImage2D','texStorage2D','texStorage3D','generateMipmap','copyTexSubImage3D','linkProgram','readPixels','getProgramParameter','drawArrays','drawElements']){const o=P[n];P[n]=function(...a){const v=window.V||(window.V={}),k=v[n]||(v[n]=[0,0]);k[0]++;const q=n==='bufferSubData'?(a[4]?a[4]*a[2].BYTES_PER_ELEMENT:a[2].byteLength):n==='bufferData'?(typeof a[1]==='number'?a[1]:a[1]?a[1].byteLength:0):0;k[1]+=q;return o.apply(this,a)}}}"""
def stopa(B):
    X=json.loads(B); X=X['traceEvents'] if isinstance(X,dict) else X; pr={}; vl={}; Z=[]; U=[]; ot={}
    for e in X:
        if e.get('ph')=='M':
            if e['name']=='process_name': pr[e['pid']]=e['args']['name']
            elif e['name']=='thread_name': vl[e['pid'],e['tid']]=e['args']['name']
        elif str(e.get('name','')).startswith('sek '): Z.append((float(e['name'].split()[1]),e['ts'],e['name'],e['pid']))
        elif e.get('ph')=='X': U.append((e['ts'],e.get('dur',0),e['pid'],e['tid'],e['name']))
        elif e.get('ph')=='B': ot.setdefault((e['pid'],e['tid']),[]).append(e)
        elif e.get('ph')=='E' and ot.get((e['pid'],e['tid'])): a=ot[e['pid'],e['tid']].pop(); U.append((a['ts'],e['ts']-a['ts'],a['pid'],a['tid'],a['name']))
    print('   snímok nad 45 ms v stope:',len(Z),'udalostí',len(U),flush=True)
    for d,t,n,pid in sorted(Z,reverse=True)[:8]:
        a,b=t-d*1000,t; S=collections.Counter(); N=collections.Counter()
        for z,k,p_,v,m in U:
            r=min(z+k,b)-max(z,a)
            if r>0: S[pr.get(p_,'?')+'/'+vl.get((p_,v),'?')+': '+m]+=r/1000; N[pr.get(p_,'?')+'/'+vl.get((p_,v),'?')+': '+m]+=1
        print('   zaseknutie',n[4:],flush=True)
        for m,r in [q for q in S.most_common(40) if q[1]>d*.12][:22]: print(f'      {r:.0f} ms {N[m]}x {m}',flush=True)
PO=os.environ.get('POHLAD'); JAZDA="()=>{const M=MYTN,S=M.S;clearInterval(window.JZ);window.JZ=setInterval(()=>{S.v=33;S.brake=0;S.emerg=0"+(f";S.view={int(PO)}" if PO else "")+"},30)}"
# pamäť po upratovaní v MB, a kreslenia a trojuholníky jednej snímky
def pamat(c): c.send('HeapProfiler.collectGarbage'); return round(c.send('Runtime.getHeapUsage')['usedSize']/1048576)
KRES="()=>{const M=MYTN,I=M.renderer.info,a=I.autoReset;I.autoReset=false;I.reset();M.draw();const o={pohlad:M.S.view,kresleni:I.render.calls,trojuholnikov_tis:Math.round(I.render.triangles/1000)};I.autoReset=a;return o}"
def cast(T,C,n):
    if len(T)<5: return print('  ',n,'málo snímok',len(T),flush=True)
    U=sorted(T); s=sum(T); p1=U[int(len(U)*.99)]; c=sorted(C)
    print(f"   {n}: priemer {1000*len(T)/s:.0f} FPS, medián {1000/U[len(U)//2]:.0f}, najhoršie 1 % {1000/p1:.0f} FPS, najdlhšia snímka {U[-1]:.0f} ms; procesor na snímku medián {c[len(c)//2]:.1f} ms z {U[len(U)//2]:.1f}; snímok nad 50 ms {sum(x>50 for x in T)}, nad 100 ms {sum(x>100 for x in T)}; najdlhšie (celá/procesor) {[f'{a:.0f}/{b:.0f}' for a,b in sorted(zip(T,C),reverse=True)[:8]]}",flush=True)
def profil(P):
    U={n['id']:n for n in P['nodes']}; O={k:n['id'] for n in P['nodes'] for k in n.get('children',[])}; m={}
    def cesta(i):
        if i not in m: m[i]=frozenset(([(U[i]['callFrame']['functionName'],U[i]['callFrame']['lineNumber'])] if i in U else []))|(cesta(O[i]) if i in O else frozenset())
        return m[i]
    W=collections.Counter(); beh=[]; V=[]; cel=0
    def uz():
        d=sum(x[1] for x in beh)/1000
        if d>35: V.append((d,list(beh)))
    for i,dt in zip(P['samples'],P['timeDeltas']):
        if U[i]['callFrame']['functionName'] in ('(idle)','(program)'): uz(); beh=[]; continue
        beh.append((i,dt)); cel+=dt
        for k in cesta(i): W[k]+=dt
    uz(); men=lambda k:f"{k[0] or '?'}:{k[1]+1}"
    print('   procesor spolu, podiel:',', '.join(f'{men(k)} {v/cel*100:.0f}%' for k,v in W.most_common(45) if v<cel*.97 and v>cel*.025),flush=True)
    for d,B in sorted(V,key=lambda x:-x[0])[:6]:
        F=collections.Counter()
        for i,dt in B:
            for k in cesta(i): F[k]+=dt/1000
        print('   zaseknutie',round(d),'ms:',', '.join(f'{men(k)} {v:.0f}' for k,v in F.most_common(18) if v>d*.12),flush=True)
with sync_playwright() as p:
    ch=os.environ.get('CHROME'); G=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] if BEZ else ['--start-maximized']+([] if os.environ.get('MONITOR') else ['--disable-gpu-vsync','--disable-frame-rate-limit'])
    for q in Q:
        t0=time.time(); b=p.chromium.launch(headless=bool(BEZ),args=G,**({'executable_path':ch} if ch else {'channel':'chrome'})); g=b.new_page(viewport={'width':600,'height':340}) if BEZ else b.new_page(no_viewport=True); g.set_default_timeout(180000); E=[]
        try:
            g.on('pageerror',lambda e:E.append(str(e)[:300])); g.add_init_script(INI+''.join(f'localStorage.setItem("mytn_{k}",{json.dumps(json.dumps(v))});' for k,v in {'detaily':q,'ostrost':'plna','pocasie':{'rok':'zima' if POC=='sneh' else 'leto','typ':POC}}.items()))
            g.goto(f'http://127.0.0.1:{S.server_address[1]}/e.html'); g.bring_to_front(); g.wait_for_function('window.MYTN&&MYTN.S.ready')
            g.evaluate("(n)=>{const i=MYTN.net.stations.findIndex(s=>s.name===n);if(i<0)throw Error('stanica '+n);MYTN.choose(i)}",ST); VOL="(()=>{const n=document.getElementById('mytn-nac');return !n||n.hidden||n.classList.contains('von')})()"
            g.wait_for_function('MYTN.S.ready'+('' if os.environ.get('BEZKRESLENIA') else '&&'+VOL)); g.evaluate("()=>document.querySelector('[data-m=go]').click()"); g.wait_for_function('MYTN.S.run'+('' if os.environ.get('BEZKRESLENIA') else '&&'+VOL)); g.evaluate("(h)=>{MYTN.setHour&&MYTN.setHour(h);MYTN.start.preskoc()}",HOD)
            print(q,ST,POC,g.evaluate("()=>{const l=MYTN.renderer.getContext(),x=l.getExtension('WEBGL_debug_renderer_info'),c=MYTN.renderer.domElement;return [l.getParameter(x?x.UNMASKED_RENDERER_WEBGL:l.RENDERER),'kreslí '+c.width+'x'+c.height,'obrazovka '+screen.width+'x'+screen.height+' x'+devicePixelRatio]}"),'načítané za',round(time.time()-t0),'s',flush=True)
            MER="(o)=>{if(o){F.t=[];F.c=[];F.on=1}else{F.on=0;return [F.t,F.c]}}"; os.environ.get('BEZKRESLENIA') and g.evaluate("()=>{MYTN.renderer.render=()=>{}}")
            # hneď po načítaní: vlak stojí a krajina sa ešte dostavuje do diaľky
            pz=os.environ.get('PROFILZ')
            if pz: c=g.context.new_cdp_session(g); c.send('Profiler.enable'); c.send('Profiler.setSamplingInterval',{'interval':1000}); c.send('Profiler.start')
            g.evaluate(MER,1); W=[]; z=time.time()
            for i in range(int(pz or 16)): time.sleep(max(0,z+i+1-time.time())); W.append(g.evaluate("()=>[F.t.length,MYTN.land.miss,"+VOL+"]"))
            X=g.evaluate(MER,0); cast(*X,'stojí v stanici, po načítaní'); print('   po sekundách FPS/chýba štvorcov:',' '.join(f'{y[0]-x[0]}/{y[1]}{'' if y[2] else 'n'}' for x,y in zip([[0]]+W,W)),flush=True)
            if pz: profil(c.send('Profiler.stop')['profile'])
            if os.environ.get('LENZACIATOK'): b.close(); continue
            g.evaluate(JAZDA); time.sleep(2); c=g.context.new_cdp_session(g); m0=pamat(c); print('   záber:',g.evaluate(KRES),flush=True); time.sleep(1)
            g.evaluate(MER,1); time.sleep(DL); cast(*g.evaluate(MER,0),'jazda 120 km/h')
            if STO:
                b.start_tracing(page=g,categories=['gpu','viz','cc','blink.user_timing','toplevel','v8','disabled-by-default-gpu.service','disabled-by-default-gpu.angle','gpu.angle','angle','__metadata']); g.evaluate(MER,1); time.sleep(DL); X=g.evaluate(MER,0); B=b.stop_tracing(); cast(*X,'jazda so stopou'); stopa(B)
            else: c.send('Profiler.enable'); c.send('Profiler.setSamplingInterval',{'interval':1000}); c.send('Profiler.start'); g.evaluate(MER,1); time.sleep(DL); X=g.evaluate(MER,0); P=c.send('Profiler.stop')['profile']; cast(*X,'jazda s profilom'); profil(P)
            print('   pamäť hry po upratovaní, MB na začiatku a na konci jazdy:',m0,pamat(c),flush=True); print('   stav:',g.evaluate("()=>{const M=MYTN,I=M.renderer.info;return {km_h:Math.round(M.S.v*3.6),jazda:!!M.S.run,nehoda:!!M.S.havaria,textur:I.memory.textures,tvarov:I.memory.geometries,programov:I.programs.length,kvalita:document.querySelector('[data-m=qT]').textContent}}"),'chyby',E[:3],round(time.time()-t0),'s',flush=True)
        finally: b.close()
