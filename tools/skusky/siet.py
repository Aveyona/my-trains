"""Ako hra pri štarte sťahuje súbory: koľko žiadostí za sekundu, koľko ich server odmietol a či sa nakoniec stiahli všetky.\npython3 tools/skusky/siet.py <priečinok hry> [limit žiadostí za sekundu, nad ním server vráti 429] [oneskorenie v s]"""
import http.server,threading,time,json,os,re,sys,collections
from playwright.sync_api import sync_playwright
R=sys.argv[1]; POR=float(sys.argv[2]) if len(sys.argv)>2 else 0; LAT=float(sys.argv[3]) if len(sys.argv)>3 else 0.08
CFG=eval(re.search(r"json\.dumps\((\{.*\})\)\+'",open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'hra.py')).read())[1]); CFG.pop('test')
L=[];n=0;mx=0;zam=threading.Lock();okno=collections.deque()
class H(http.server.SimpleHTTPRequestHandler):
    protocol_version='HTTP/1.1'
    def __init__(s,*a,**k): super().__init__(*a,directory=R,**k)
    def log_message(s,*a): pass
    def do_GET(s):
        global n,mx
        if s.path.startswith('/e.html'):
            b=('<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><body><div id=mytn-app></div><script>window.MYTN_CONFIG='+json.dumps(CFG)+'</script><script src=/assets/trains.js></script>').encode()
            s.send_response(200); s.send_header('Content-Type','text/html'); s.send_header('Content-Length',str(len(b))); s.end_headers(); s.wfile.write(b); return
        t=time.time(); zle=0
        with zam:
            n+=1; mx=max(mx,n)
            while okno and t-okno[0]>1: okno.popleft()
            if POR and s.path.startswith('/assets/') and len(okno)>=POR: zle=1
            else: okno.append(t)
        time.sleep(LAT); L.append((t,429 if zle else 200,s.path.split('?')[0]))
        try:
            if zle: s.send_response(429); s.send_header('Content-Length','0'); s.end_headers()
            else: super().do_GET()
        finally:
            with zam: n-=1
S=http.server.ThreadingHTTPServer(('127.0.0.1',0),H); threading.Thread(target=S.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); g=b.new_page(viewport={'width':500,'height':300}); g.add_init_script("localStorage.setItem('mytn_detaily','\"full\"')"); E=[]; g.on('pageerror',lambda e:E.append(str(e)[:200]))
    t0=time.time(); g.goto(f'http://127.0.0.1:{S.server_address[1]}/e.html'); g.wait_for_function('window.MYTN&&MYTN.S.ready',timeout=60000); tr=time.time()-t0
    try: g.wait_for_function('MYTN.land.pokial>1100',timeout=30000)
    except Exception: pass
    tk=time.time()-t0; time.sleep(8); K=g.evaluate("[MYTN.land.miss,MYTN.land.pokial|0]"); b.close()
A=[x for x in L if x[2].startswith('/assets/')]; T0=A[0][0]; ok={x[2] for x in A if x[1]==200}; bad=[x[2] for x in A if x[1]==429]
print('žiadostí',len(A),'súborov',len({x[2] for x in A}),'odmietnuté',len(bad),'nikdy nestiahnuté',sorted(set(bad)-ok)[:12],'| hra pripravená',round(tr,1),'s, okolie 1,1 km',round(tk,1),'s, chýba',K,E[:2])
print('po sekundách',[sum(1 for x in A if int(x[0]-T0)==i) for i in range(16)]); print(collections.Counter(x[2].split('/')[2] for x in A).most_common(14))
