"""Zdvojené zábradlia cestných mostov na skutočnej mape: python3 tools/skusky/zabradlia.py šírka,dĺžka …
Vypíše dĺžku zábradlí a miesta, kde idú dve vedľa seba (do 1,2 m), so súčtom oboch v metroch. KOREN, CHROME a HTTPS_PROXY ako v mosty.py."""
import sys,os,json,time,threading,http.server
from playwright.sync_api import sync_playwright
R=os.path.abspath(os.environ.get('KOREN') or os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'))
CFG={'version':'t','test':1,'track':'/assets/siet/','trackVer':'','okolia':{},'api':'/x','spravca':False,'mapa':{'stv':{},'url':'/x/'},'nonce':'','loginUrl':'','hraUrl':'/','adminUrl':''}
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=R,**k)
    def log_message(s,*a): pass
    def do_GET(s):
        if not s.path.startswith('/e.html'): return super().do_GET()
        b=('<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/editor.css><body><div id=mytn-editor></div><script>window.MYTN_CONFIG='+json.dumps(CFG)+'</script><script src=/assets/editor.js></script>').encode()
        s.send_response(200);s.send_header('Content-Type','text/html');s.end_headers();s.wfile.write(b)
S=http.server.ThreadingHTTPServer(('127.0.0.1',0),H);threading.Thread(target=S.serve_forever,daemon=True).start()
# horná tyč nakresleného zábradlia je plôška široká 7 cm otočená hore, meria sa teda priamo to, čo vidno
JS=r"""()=>{const M=MYTNED,L=M.land,t=L.t,U=[],o=[];
for(const c of L.ch.values())for(const g of Object.values(c))if(g&&g.isObject3D)g.traverse(m=>{if(!m.userData.most||!m.geometry.attributes.color)return;m.updateWorldMatrix(true,false);const p=m.geometry.attributes.position,I=m.geometry.index,E=m.matrixWorld.elements,n=I?I.count:p.count;
for(let i=0;i<n;i+=3){const v=[0,1,2].map(k=>{const j=I?I.getX(i+k):i+k;return [p.getX(j)+E[12],p.getY(j)+E[13],p.getZ(j)+E[14]]});const h=[[0,1],[1,2],[2,0]].map(([a,b])=>[Math.hypot(v[a][0]-v[b][0],v[a][1]-v[b][1],v[a][2]-v[b][2]),a,b]).sort((a,b)=>a[0]-b[0]);if(Math.abs(h[0][0]-0.07)>0.004||h[1][0]<0.25)continue;const [,a,b]=h[1],q=v[a],r=v[b];const ax=v[1][0]-v[0][0],az=v[1][2]-v[0][2],bx=v[2][0]-v[0][0],bz=v[2][2]-v[0][2];if(Math.abs(ax*bz-az*bx)/(h[0][0]*h[1][0])<0.9)continue;U.push([q,r,(r[0]-q[0])/h[1][0],(r[2]-q[2])/h[1][0],h[1][0]])}});
let D=0;const mr=new Map(),kl=(x,z)=>Math.floor(x/4)+','+Math.floor(z/4),B=[];for(const [q,r,tx,tz,l] of U){const n=Math.ceil(l/0.5);for(let k=0;k<n;k++){const f=(k+0.5)/n,b=[q[0]+(r[0]-q[0])*f,q[2]+(r[2]-q[2])*f,q[1]+(r[1]-q[1])*f,tx,tz,l/n/2];B.push(b);const c=kl(b[0],b[1]);if(!mr.has(c))mr.set(c,[]);mr.get(c).push(b);D+=l/n/2}}
let n=0;const mi=new Map();for(const b of B){let je=false;for(const i of [-2,0,2])for(const j of [-2,0,2])for(const c of mr.get(kl(b[0]+i,b[1]+j))||[]){const dx=c[0]-b[0],dz=c[1]-b[1],d=Math.abs(dx*b[4]-dz*b[3]),s=Math.abs(dx*b[3]+dz*b[4]);if(d>0.12&&d<1.2&&s<0.3&&Math.abs(c[2]-b[2])<0.9&&Math.abs(b[3]*c[3]+b[4]*c[4])>0.95)je=true}if(!je)continue;n+=b[5];const k=(t.lat0-b[1]/t.ky).toFixed(3)+','+(t.lon0+b[0]/t.kx).toFixed(3);const q=mi.get(k)||[0,b];q[0]+=b[5];mi.set(k,q)}
return ['zábradlí '+D.toFixed(0)+' m, zdvojených '+n.toFixed(0)+' m',...[...mi.values()].filter(q=>q[0]>1).sort((a,b)=>b[0]-a[0]).slice(0,8).map(([d,b])=>(t.lat0-b[1]/t.ky).toFixed(5)+','+(t.lon0+b[0]/t.kx).toFixed(5)+' '+d.toFixed(1)+' m')]}"""
with sync_playwright() as p:
    px=os.environ.get('HTTPS_PROXY');b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),proxy={'server':px,'bypass':'127.0.0.1'} if px else None,args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for q in sys.argv[1:]:
        pg=b.new_page(viewport={'width':500,'height':300});pg.on('pageerror',lambda e:print('CHYBA',str(e)[:300]))
        pg.goto(f'http://127.0.0.1:{S.server_port}/e.html#{q},300,70,20');pg.wait_for_function('window.MYTNED&&MYTNED.ready',timeout=90000)
        kl=0
        for i in range(90):
            m=pg.evaluate('()=>{const M=MYTNED,t=performance.now();while(performance.now()-t<700)M.krok(0.05);return M.land.miss}');time.sleep(.2)
            kl=kl+1 if m==0 else 0
            if i>12 and kl>9: break
        d=pg.evaluate(JS);print(q+':',*d,sep=' | ');pg.close()
