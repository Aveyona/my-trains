import time,sys,json,subprocess,os,shutil,base64
from playwright.sync_api import sync_playwright
V=sys.argv[1];N=sys.argv[2].split('|');d=json.load(open('/home/claude/my-trains/assets/siet/index.json'));Q={s[0]:(s[1]/1e7,s[2]/1e7) for s in d['st']}
W='/tmp/w'+V;shutil.rmtree(W,ignore_errors=True);os.makedirs(W)
subprocess.run('cd /home/claude/my-trains && cp -r assets data '+W+' && cp /tmp/w/_ed.html '+W,shell=True,check=True)
if V=='s': shutil.copy('/tmp/stare/editor.js',W+'/assets/editor.js')
P=8200+(V=='s');srv=subprocess.Popen(['python3','-m','http.server',str(P)],cwd=W,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
with sync_playwright() as p:
    px=os.environ.get('HTTPS_PROXY');b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],proxy={'server':px,'bypass':'localhost'} if px else None)
    g=b.new_context(viewport={'width':1500,'height':800}).new_page();ER=set();maxe=1;g.on('pageerror',lambda e:(str(e)[:200] in ER) or (ER.add(str(e)[:200]),print('E',str(e)[:400])));g.goto('http://localhost:%d/_ed.html'%P);g.wait_for_function('window.MYTNED&&MYTNED.ready',timeout=60000)
    for n,h in [['a','49.0810,19.3040,230,0.3,0.6'],['b','48.6095,17.8330,230,-1.2,0.6'],['c','49.2262,18.7485,230,0.6,0.7']]:
        a=h.split(',');g.evaluate("async([la,lo,d,y,p])=>{const M=MYTNED;await M.prejdi(lo,la,d);if(window.OSMK&&(M.land||M.world.land).osmKrytie(.3))0;M.P.yaw=y;M.P.pitch=p}",[float(q) for q in a]);t=time.time()
        while time.time()-t<24: g.evaluate("MYTNED.krok(.1)");time.sleep(.5)
        r=g.evaluate("()=>{MYTNED.kresli();const e=MYTNED.net.list.length;return [e,document.querySelector('.e-cv').toDataURL('image/jpeg',.9)]}");print(n,g.evaluate('''()=>{const M=MYTNED,L=M.land||M.world.land,D=(P,x,z)=>{let r=false,m=1e9;for(let i=0,j=P.length-1;i<P.length;j=i++){const [ax,az]=P[i],[bx,bz]=P[j];if((az>z)!==(bz>z)&&x<(bx-ax)*(z-az)/(bz-az)+ax)r=!r;const dx=ax-bx,dz=az-bz,k=Math.max(0,Math.min(1,((x-bx)*dx+(z-bz)*dz)/(dx*dx+dz*dz||1e-9)));m=Math.min(m,Math.hypot(bx+dx*k-x,bz+dz*k-z))}return r?0:m};const H=[];for(const c of L.ch.values())for(const h of c.hs||[]){const P=[];for(let i=0;i<h.n;i++)P.push([h.g[2*i],h.g[2*i+1]]);H.push([h,P])}let n=0,v=0,k=0;for(const c of L.ch.values())for(const t of c.trees||[]){n++;const R=L.trees.types[t[3]].W*t[4]/2;let d=1e9;for(const [h,P] of H){if(t[0]<h.x0-9||t[0]>h.x1+9||t[2]<h.z0-9||t[2]>h.z1+9)continue;d=Math.min(d,D(P,t[0],t[2]))}if(d===0)v++;else if(d<R-0.05)k++}return JSON.stringify({domy:H.length,stromy:n,vDome:v,korunaVDome:k})}'''));open('/tmp/t/%s.jpg'%n,'wb').write(base64.b64decode(r[1].split(',')[1]))
    b.close()
srv.kill()
