"""Nájde miesta v kóde, ktoré pri jazde držia výpočet naraz dlhšie než zadaný počet ms (zaseknutie obrazu). Potrebuje nezmenšené zostavenie hry: kópia tools/zostav.mjs s minify: false a výstupom mimo assets.
python3 tools/skusky/zasek.py <nezmenšený trains.js> full "Kraľovany" [krokov po 1 m] [ms]"""
import sys, re, http.server, threading, time, json, os, collections
from playwright.sync_api import sync_playwright
D=os.path.dirname(os.path.abspath(__file__)); R=os.path.join(D,'../..'); JS=open(sys.argv[1],'rb').read(); Q=sys.argv[2]; ST=sys.argv[3]; N=int((sys.argv+['']*6)[4] or 700); MS=float((sys.argv+['']*6)[5] or 60)
CFG=json.dumps(eval(re.search(r"json\.dumps\((\{.*\})\)\+'",open(os.path.join(D,'hra.py'),encoding='utf-8').read())[1]))
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=R,**k)
    def log_message(s,*a): pass
    def do_GET(s):
        x=JS if s.path.startswith('/assets/trains.js') else ('<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><body><div id=mytn-app></div><script>window.MYTN_CONFIG='+CFG+'</script><script src=/assets/trains.js></script>').encode() if s.path.startswith('/e.html') else None
        if x is None: return super().do_GET()
        s.send_response(200); s.send_header('Content-Type','text/html' if 'e.html' in s.path else 'text/javascript'); s.end_headers(); s.wfile.write(x)
S=http.server.ThreadingHTTPServer(('127.0.0.1',0),H); threading.Thread(target=S.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); g=b.new_page(viewport={'width':500,'height':300}); g.set_default_timeout(200000)
    g.add_init_script(''.join(f'localStorage.setItem("mytn_{k}",{json.dumps(json.dumps(v))});' for k,v in {'detaily':Q,'ostrost':'plna'}.items())); g.goto(f'http://127.0.0.1:{S.server_address[1]}/e.html'); g.wait_for_function('window.MYTN&&MYTN.S.ready'); g.evaluate("MYTN.stop=true")
    g.evaluate("(n)=>MYTN.choose(MYTN.net.stations.findIndex(s=>s.name===n))",ST); time.sleep(3); t0=time.time()
    while time.time()-t0<90:
        m=g.evaluate("()=>{MYTN.land.fast=true;MYTN.step(.05);return MYTN.land.miss}"); time.sleep(.02)
        if not m and time.time()-t0>8: break
    g.evaluate("MYTN.go()"); c=g.context.new_cdp_session(g); c.send('Profiler.enable'); c.send('Profiler.setSamplingInterval',{'interval':1000}); c.send('Profiler.start')
    L=g.evaluate("""async(N)=>{const M=MYTN,R=[];for(let i=0;i<N;i++){M.S.v=33;M.S.brake=0;M.S.emerg=0;const t=performance.now();M.step(.03);R.push(performance.now()-t);await new Promise(r=>setTimeout(r,2))}return R.sort((a,b)=>b-a)}""",N)
    P=c.send('Profiler.stop')['profile']; b.close()
print('najdlhšie kroky ms',[round(x) for x in L[:12]],'medián',round(L[len(L)//2],1))
U={n['id']:n for n in P['nodes']}; O={k:n['id'] for n in P['nodes'] for k in n.get('children',[])}
def cesta(i):
    o=[]
    while i in U: o.append(i); i=O.get(i)
    return o[::-1]
T=P['startTime']; beh=[]; V=[]
def uzavri():
    d=sum(x[1] for x in beh)/1000
    if d>MS: V.append((d,list(beh)))
for i,dt in zip(P['samples'],P['timeDeltas']):
    if any(U[k]['callFrame']['functionName']=='step' for k in cesta(i)) or U[i]['callFrame']['functionName']=='(garbage collector)': beh.append((i,dt))
    else: uzavri(); beh=[]
uzavri(); V.sort(key=lambda x:-x[0]); Z=JS.decode('utf-8').split('\n')
for d,B in V[:10]:
    F=collections.Counter(); 
    for i,dt in B:
        for k in {(U[k]['callFrame']['functionName'],U[k]['callFrame']['lineNumber']) for k in cesta(i)}: F[k]+=dt/1000
    print(round(d),'ms:',', '.join(f'{n or "?"}:{l+1} {round(v)}' for (n,l),v in F.most_common(16) if v>d*.08))
