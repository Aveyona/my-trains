import time,sys,json,subprocess,os,shutil
from playwright.sync_api import sync_playwright
# run.py miesta.json vystup.jsonl port tag [sek]
M=json.load(open(sys.argv[1]));O=sys.argv[2];P=int(sys.argv[3]);T=float(sys.argv[4]) if len(sys.argv)>4 else 6
hot=set()
if os.path.exists(O):
    for l in open(O): hot.add(json.loads(l)['i'])
W='/tmp/w%d'%P;shutil.rmtree(W,ignore_errors=True);os.makedirs(W)
subprocess.run('cd '+os.environ['SRC']+' && cp -r assets data '+W+' && cp /tmp/w/_ed.html '+W,shell=True,check=True)
srv=subprocess.Popen(['python3','-m','http.server',str(P)],cwd=W,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1);js=open(''+os.environ.get('JS','/tmp/k/lav.js')+'').read();t00=time.time()
with sync_playwright() as p:
    px=os.environ.get('HTTPS_PROXY');b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],proxy={'server':px,'bypass':'localhost'} if px else None)
    g=None
    for i,(la,lo) in enumerate(M):
        if i in hot: continue
        if g is None or i%40==0:
            if g: g.close()
            g=b.new_context(viewport={'width':200,'height':120}).new_page();g.on('pageerror',lambda e:print('E',str(e)[:300]));g.goto('http://localhost:%d/_ed.html'%P);g.wait_for_function('window.MYTNED&&MYTNED.ready',timeout=60000)
        t=time.time()
        try:
            g.evaluate("async([la,lo])=>{const M=MYTNED;await M.prejdi(lo,la,300);M.P.pitch=1.2}",[la,lo]);st=0;l=None
            while time.time()-t<T*4:
                r=g.evaluate("()=>{const M=MYTNED;for(let i=0;i<6;i++)M.krok(.05);const L=M.land||M.world.land;let a=0,c=0;for(const q of L.ch.values()){c++;if(q.trees)a++}return [a,c]}");time.sleep(.12)
                if r==l and r[0]: st+=1
                else: st=0;l=r
                if st>8 and time.time()-t>1.5: break
            z=g.evaluate(js,[la,lo]);z['i']=i;z['m']=[la,lo];z['t']=round(time.time()-t,1);z['c']=l
            open(O,'a').write(json.dumps(z)+'\n')
        except Exception as e: print('CH',i,str(e)[:200]);g.close();g=None
    b.close()
srv.kill();print('HOTOVO',time.time()-t00)
