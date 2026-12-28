import json,sys,subprocess,os,shutil,time
from playwright.sync_api import sync_playwright
P=8320;W='/tmp/w8320';shutil.rmtree(W,ignore_errors=True);os.makedirs(W)
subprocess.run('cd /home/claude/my-trains && cp -r assets data '+W+' && cp /tmp/w/_ed.html '+W,shell=True,check=True)
srv=subprocess.Popen(['python3','-m','http.server',str(P)],cwd=W,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
with sync_playwright() as p:
    px=os.environ.get('HTTPS_PROXY');b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],proxy={'server':px,'bypass':'localhost'} if px else None)
    g=b.new_context(viewport={'width':200,'height':120}).new_page();g.goto('http://localhost:%d/_ed.html'%P);g.wait_for_function('window.MYTNED&&MYTNED.ready',timeout=60000)
    g.evaluate("async([la,lo])=>{await MYTNED.prejdi(lo,la,300)}",[float(sys.argv[1]),float(sys.argv[2])]);t=time.time()
    while time.time()-t<30: g.evaluate("()=>{for(let i=0;i<6;i++)MYTNED.krok(.05)}");time.sleep(.1)
    print(json.dumps(g.evaluate(open(sys.argv[3]).read())))
srv.kill()
