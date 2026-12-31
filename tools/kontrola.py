#!/usr/bin/env python3
"""Kontrola objektov na mape: v stránke Map editora postaví okolie každého miesta a nájde stromy, lampy, stĺpy, návestidlá, autá a domy, ktoré stoja na koľaji, na ceste, v budove, cez seba alebo mimo terénu.
Pravidlá sú v tools/kontrola.js. Výsledok: JSON { miesto: [[druh, dĺžka*1e7, šírka*1e7, popis, veľkosť], …] }, v už rozpracovanom súbore pokračuje ďalej.
Iné pravidlá: JS=cesta k súboru (napr. tools/kontrola-stlpy.js), okruh v metroch R=250.
Použitie: python3 tools/kontrola.py vystup.json [diel/počet] [šírka,dĺžka …]   (bez miest prejde všetky stanice zo siete; potrebuje playwright a Chrome)"""
import http.server, json, os, random, sys, threading, time, glob
from playwright.sync_api import sync_playwright
KOR = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); von = sys.argv[1]; A = sys.argv[2:]; diel = (0, 1); R = int(os.environ.get('R', 620)); PX = os.environ.get('HTTPS_PROXY')
if A and '/' in A[0]: diel = tuple(int(v) for v in A.pop(0).split('/'))
OK = {json.load(open(f))['nazov']: '/data/stanice/' + os.path.basename(f) for f in glob.glob(KOR + '/data/stanice/*.json')}
CFG = {'version': 't', 'test': 1, 'track': '/assets/siet/', 'trackVer': '', 'okolia': OK, 'api': '/x', 'spravca': False, 'mapa': {'stv': {}, 'url': '/x/'}, 'nonce': '', 'loginUrl': '', 'hraUrl': '/', 'adminUrl': '', 'korytnica': {'zap': 1, 'ma': 1}}
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s, *a, **k): super().__init__(*a, directory=KOR, **k)
    def log_message(s, *a): pass
    def do_GET(s):
        if not s.path.startswith('/e.html'): return super().do_GET()
        b = ('<!doctype html><meta charset=utf-8><body><div id=mytn-editor style="width:300px;height:200px"></div><script>window.MYTN_CONFIG=' + json.dumps(CFG) + '</script><script src=/assets/editor.js></script>').encode(); s.send_response(200); s.send_header('Content-Type', 'text/html'); s.end_headers(); s.wfile.write(b)
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H); threading.Thread(target=srv.serve_forever, daemon=True).start(); P = srv.server_address[1]
S = json.load(open(KOR + '/assets/siet/index.json'))['st']; M = [(a, *[float(v) for v in a.split(',')]) for i, a in enumerate(A) if i % diel[1] == diel[0]] or [(s[0], s[2] / 1e7, s[1] / 1e7) for i, s in enumerate(S) if i % diel[1] == diel[0]]
random.Random(7).shuffle(M)  # náhodné poradie: aj čiastočný výsledok je vzorka z celého Slovenska
V = json.load(open(von)) if os.path.exists(von) else {}; JS = open(os.environ.get('JS') or KOR + '/tools/kontrola.js').read()
with sync_playwright() as p:
    b = None
    for i, (n, la, lo) in enumerate(M):
        if n in V: continue
        if b is None or i % 25 == 0:
            if b: b.close()
            b = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), proxy={'server': PX, 'bypass': '127.0.0.1'} if PX else None, args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        t = time.time(); cx = b.new_context(viewport={'width': 300, 'height': 200}, ignore_https_errors=True); pg = cx.new_page()
        try:
            pg.goto(f'http://127.0.0.1:{P}/e.html#{la},{lo},200,0,1.5'); pg.wait_for_function('window.MYTNED&&MYTNED.ready', timeout=60000)
            pg.evaluate('(R)=>{const M=MYTNED;M.land.farUpdate=()=>{};M.trees.update=()=>{};M.land.vys.update=()=>{};for(const k of ["premavka","ludia","zvierata"])M.V[k].on=false;M.zver.update=()=>{};M.zvierata.update=()=>{};M.rozsah=R+230}', R)  # čo kontrola nepotrebuje, sa nestavia
            for k in range(60):
                q = pg.evaluate('(R)=>{const M=MYTNED,t=performance.now();M.land.lim=400;while(performance.now()-t<700){M.land.range=M.rozsah;M.krok(0.05)}return [M.land.miss,M.land.pokial||0]}', R)
                if k > 1 and (q[0] == 0 or q[1] > R + 90): break
                time.sleep(0.1)
            r = pg.evaluate(JS, R); V[n] = r['O']; print(i, n, len(r['O']), round(time.time() - t, 1), 's', q, flush=True)
            if len(M) < 9: print(r['poc'], 'bez obrysu', r['bez'])
        except Exception as e: print(i, n, 'CHYBA', str(e)[:200], flush=True)
        cx.close(); json.dump(V, open(von, 'w'), ensure_ascii=False)
