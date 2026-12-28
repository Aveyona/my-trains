# siet.py vystup port diel/dielov [zoznam]
import sys,json,os,time,subprocess,shutil
from playwright.sync_api import sync_playwright
O,P,D=sys.argv[1],int(sys.argv[2]),sys.argv[3].split('/');SRC=os.environ.get('SRC','/tmp/siet')
ix=json.load(open(SRC+'/assets/siet/index.json'));C=sorted(ix['c'],key=lambda c:(round((c[1]-1.68e8)/6e6),c[2]));L=[]
if len(sys.argv)>4: W=set(sys.argv[4].split(','));C=[c for c in C if c[0] in W]
for c in C:
    d=json.load(open(f'{SRC}/assets/siet/{c[0]}.json'));e=d['e'][len(d['e'])//2]['p'];L.append((c[0],e[1]/1e7,e[0]/1e7,c[1],c[2]))
n=len(L);a,b=int(D[0]),int(D[1]);L=L[n*a//b:n*(a+1)//b]
hot={json.loads(l)['nm'] for l in open(O)} if os.path.exists(O) else set()
srv=subprocess.Popen(['python3','-m','http.server',str(P)],cwd=SRC,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1);js=open('/tmp/k/siet.js').read()
with sync_playwright() as p:
    px=os.environ.get('HTTPS_PROXY');b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],proxy={'server':px,'bypass':'localhost'} if px else None);g=None;k=0
    for q in L:
        if q[0] in hot: continue
        try:
            if g is None or k%12==0:
                if g: g.close()
                g=b.new_context(viewport={'width':200,'height':120}).new_page();g.set_default_timeout(150000);g.on('pageerror',lambda e:print('E',str(e)[:200],flush=True));g.goto('http://localhost:%d/_ed.html'%P);g.wait_for_function('window.MYTNED&&MYTNED.ready',timeout=60000)
            k+=1;z=g.evaluate(js,list(q)+[os.environ.get('TRAK','')]);open(O,'a').write(json.dumps(z)+'\n')
        except Exception as e:
            print('CH',q[0],str(e)[:200],flush=True)
            try: g.close()
            except Exception: pass
            g=None
    b.close()
srv.kill();print('HOTOVO',flush=True)
