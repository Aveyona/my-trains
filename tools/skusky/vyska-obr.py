"""Výška terénu v hre (m n. m.) v zadaných bodoch, na osadenie modelov v krajine bez trate.
Použitie: CHROME=… python3 tools/skusky/vyska-obr.py šírka,dĺžka [šírka,dĺžka …]   (body najviac pár sto metrov od prvého)"""
import os, sys
T = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); B = [list(map(float, a.split(','))) for a in sys.argv[1:]]; src = open(T + '/kontrola.py').read().split('S = json.load')[0]; sys.argv = ['x', '/tmp/x']; __file__ = T + '/kontrola.py'; exec(src)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), proxy={'server': PX, 'bypass': '127.0.0.1'} if PX else None, args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    pg = b.new_context(viewport={'width': 300, 'height': 200}, ignore_https_errors=True).new_page(); pg.goto(f'http://127.0.0.1:{P}/e.html#{B[0][0]},{B[0][1]},60,0,1.5'); pg.wait_for_function('window.MYTNED&&MYTNED.ready', timeout=90000)
    for k in range(25):
        if pg.evaluate("()=>{const M=MYTNED,t=performance.now();while(performance.now()-t<700)M.krok(0.05);return M.land.miss}") == 0 and k > 8: break
        pg.wait_for_timeout(200)
    for la, lo in B: print(la, lo, pg.evaluate("([a,o])=>{const L=MYTNED.land,T=L.t,q=L.at((o-T.lon0)*T.kx,(T.lat0-a)*T.ky);return q&&[Math.round((q[0]+T.h0)*100)/100,q[1],q[2],q[3]]}", [la, lo]))
    b.close()
