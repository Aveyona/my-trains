"""Dvaja hráči naraz: vidia sa vonku, vo vozni, v rušni aj počas jazdy? Server je napodobnený, miesto hráča čistí skutočná funkcia z includes/online.php (treba PHP).
CHROME=… python3 tools/skusky/spoluhraci.py; CAST=rusen skúša len rušeň a vystúpenie. Posledný riadok je OK alebo zoznam chýb, snímky sú vo VYSTUP."""
import time, json, sys, os, re, subprocess, base64
T = os.path.dirname(os.path.abspath(__file__))
src = open(T + '/hra.py', encoding='utf-8').read().split("b=p.chromium")[0].replace('8126', '8139').replace("os.path.dirname(os.path.abspath(__file__))", repr(T))
HR = "{'id':ID,'meno':'Hráč '+str(ID),'mapa':'/assets/mapa-sr.json','sync':'/sync','misia':'/misia','nonce':'a','nonceUrl':'/n','profil':{'xp':0,'uroven':1,'peniaze':0,'odznaky':[],'kody':[],'misie':[],'historia':[],'mam':[],'hod':[],'km':0,'dalsi':100,'od':0},'garaz':{'vozidla':[],'pozicane':[],'supravy':[],'ceny':{},'vykup':0.5},'zamknute':[],'garazUrl':'/g','farby':{}}"
src = src.replace("        if s.path.startswith('/e.html'):", "        if s.path.startswith('/e.html'):\n            ID=int(s.path[-1])").replace("'spravca':False", "'spravca':False,'grafikon':'/assets/grafikon.json','trate':'/assets/trate.json','hrac':" + HR)
php = open(T + '/../../includes/online.php', encoding='utf-8').read(); FN = php[php.index('function mytn_pesi_clean'):]; FN = FN[:FN.index('\n}') + 2]
def cisti(p): return json.loads(subprocess.run(['php', '-r', FN + ' echo json_encode(mytn_pesi_clean(json_decode($argv[1], true)));', json.dumps(p)], capture_output=True, text=True, check=True).stdout)
src += '''
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    ZL=[]; D={}
    def zly(n):
        if n in ZL: return
        ZL.append(n); print('ZLE',n,flush=True)
    def hrac(i):
        pg=b.new_page(viewport={'width':640,'height':360}); pg.on('pageerror',lambda e:zly(f'{i}: '+str(e.stack)[:500]))
        def sync(r):
            q=json.loads(r.request.post_data); ja=q.get('ja')
            if ja: ja['pes']=cisti(ja['pes']); ja['nec']=0; D[i]=(time.time(),ja,q['rezim'])
            else: D.pop(i,None)
            r.fulfill(json={'od':1,'hraci':[{'id':k,'meno':'Hráč '+str(k),'rezim':z,'vek':round(time.time()-t,2),'ur':1,'fa':{},'d':d} for k,(t,d,z) in D.items()],'dispecer':None,'spravy':[],'zasahy':[],'havarie':[]})
        pg.route('**/sync*',sync); pg.route('**/misia*',lambda r:r.fulfill(json={'ok':True})); pg.goto('http://127.0.0.1:8139/e.html?'+str(i)); cak(pg,"!!(window.MYTN&&MYTN.S.ready&&MYTN.graf&&MYTN.online&&MYTN.online.m)")
        pg.add_style_tag(content='#mytn-nac{display:none!important}')
        pg.evaluate("()=>{let t=performance.now();window.CAS=setInterval(()=>{const n=performance.now(),d=Math.min(.1,(n-t)/1000);t=n;if(MYTN.S.ready)MYTN.step(d)},100);setInterval(()=>MYTN.online.sync(),700)}"); return pg
    def cak(pg,js,n=150):
        for _ in range(n):
            pg.wait_for_timeout(1000)
            if pg.evaluate(js): return True
        zly('nedočkal: '+js[:200]); return False
    def foto(pg,n):
        d=pg.evaluate("async()=>{const M=MYTN;for(let i=0;i<60;i++){M.draw();await new Promise(r=>setTimeout(r,60));if(i>14&&!M.renderer.poslCaka)break}M.renderer.clear();M.draw();return M.renderer.domElement.toDataURL('image/jpeg',.9)}"); open(V+'spolu_'+n+'.jpg','wb').write(base64.b64decode(d.split(',')[1]))
    try: exec(open(T+'/spoluhraci_kroky.py',encoding='utf-8').read())
    finally: print(ZL or 'OK')
'''
exec(src)
