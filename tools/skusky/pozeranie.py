"""Pozeranie vlaku podľa poriadku z Mapy Slovenska a návrat do vlastnej jazdy (hráč a server sú napodobnené). CHROME=… python3 tools/skusky/pozeranie.py"""
import time,json,sys
import os;T=os.path.dirname(os.path.abspath(__file__));src=open(T+'/hra.py').read().split("pg.goto(")[0].replace('8126','8137').replace("os.path.dirname(os.path.abspath(__file__))","'"+T+"'").replace("'spravca':False","'spravca':False,'grafikon':'/assets/grafikon.json','trate':'/assets/trate.json','hrac':{'id':1,'meno':'Test','mapa':'/assets/mapa-sr.json','sync':'/sync','misia':'/misia','nonce':'a','nonceUrl':'/n','profil':{'xp':0,'uroven':1,'peniaze':0,'odznaky':[],'kody':[],'misie':[],'historia':[],'mam':[],'hod':[],'km':0,'dalsi':100,'od':0},'garaz':{'vozidla':[],'pozicane':[],'supravy':[],'ceny':{},'vykup':0.5},'zamknute':[],'garazUrl':'/g','farby':{}}")
src+='''
    P=[]; IZ=[0]; pg.on('pageerror',lambda e:print('CHYBA',str(e.stack)[:600]))
    def sync(r):
        P.append(r.request.post_data[:60]); r.fulfill(json={'od':1,'hraci':[],'dispecer':None,'spravy':[],'zasahy':[],'havarie':[]})
    pg.route('**/sync*',sync)
    def misia(r):
        P.append('MISIA '+r.request.post_data[:80]); r.fulfill(json={'ok':True,'id':5,'peniaze':10,'xp':5,'do':250000,'i':IZ[0],'gvd':0})
    pg.route('**/misia*',misia)
    pg.goto('http://127.0.0.1:8137/e.html')
    def cak(js,n=200):
        for _ in range(n):
            if E: print("E",E[:3]); E.clear()
            time.sleep(1)
            if pg.evaluate(js): return True
        print("NEDOCKAL",js,E[:5],pg.evaluate("[document.body.innerHTML.length,typeof MYTN,typeof MYTN_CONFIG,location.href,document.body.innerText.slice(0,300)]"),pg.evaluate("performance.getEntriesByType('resource').map(r=>r.name).slice(-6)")); sys.exit()
    cak("!!(window.MYTN&&MYTN.S.ready&&MYTN.graf&&MYTN.ai.trate&&MYTN.online&&MYTN.online.m)")
    stav=lambda n: print(n,pg.evaluate("()=>{const M=MYTN,q=M.net.raw;return [M.S.sleduj,M.S.run,M.S.online,+M.S.v.toFixed(2),M.vlak.voz.map(v=>v.t.m.id).join(),+(q.lon+M.loko.x/q.kx).toFixed(4),+(q.lat-M.loko.z/q.ky).toFixed(4),M.online.panel.hidden?'':M.online.panel.innerText,document.querySelector('.mt-toast')?.innerText]}"),flush=True)
    exec(open(T+'/pozeranie_kroky.py').read())
    print(E[:8]); print(P[:20])
'''
exec(src)
