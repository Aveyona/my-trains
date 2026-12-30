#!/usr/bin/env python3
"""Misie podľa staníc na skutočnom WordPresse a MariaDB: úplnosť zoznamu, stav, odmena, podmienky, odkazy, oprávnenia, hľadanie.
python3 -I tools/skusky/misie-zoznam.py /priečinok/s/wordpressom [priečinok na obrázky]
Prípravu WordPressu berie z peniaze.py, platí tu to isté: databáza `skuska` sa celá vymaže. Do minúty."""
import html, json
from pathlib import Path
z = Path(__file__).resolve().parent / 'peniaze.py'; __file__ = str(z); exec(compile(z.read_text().split('\ntry:\n')[0], str(z), 'exec'))
S = 'wp-admin/admin.php?page=my-trains-misie'; Z = S + '&pohlad=stanice'
try:
    php('mytn_misie_moje();'); A, H = Kto('spravca'), Kto('h2'); X = json.loads(php("$o=mytn_misie_moje();echo json_encode(array('h'=>$o['hlavne'],'k'=>defined('MYTN_MISIE_PODIEL')?1:0));")); M = X['h']
    a, b = list(M)[:2]; php(f"$o=mytn_misie_moje();$o['hlavne']['{a}']['zap']=0;$o['hlavne']['{b}']['nazov']='Skúška <b>x</b>';$o['hlavne']['{b}']['uroven']=7;unset($o['hlavne']['{list(M)[2]}']);update_option('mytn_misie_moje',$o);")
    s, h = A.f(Z); R = {re.sub('<[^>]+>', '', html.unescape(x.split('<b>')[1].split('</b>')[0])): x for x in h.split('<tr data-s=')[1:]}; t = html.unescape(h)
    ok('stránka pre správcu, nie pre hráča', [s, H.f(Z)[0]], [200, 403]); ok('sú v nej všetky misie z nastavenia', [m['nazov'] for k, m in M.items() if k != b and html.escape(m['nazov'], True).replace('&#x27;', '&#039;') not in h], [])
    ok('vypnutá, odstránená, úroveň a ošetrený názov', [R[M[a]['nazov']].startswith('"vyp"'), R[M[list(M)[2]]['nazov']].startswith('"zmaz"'), 'Skúška &lt;b&gt;x' in h, 'Od úrovne 7' in h], [True] * 4)
    ok('preteky, drezina a odkazy', ['Preteky Košice – Bratislava' in t, 'Misie s drezinou' in t, 'my-trains-editor&#038;stanica=Vr%C3%BAtky' in h or 'my-trains-editor&stanica=Vr%C3%BAtky' in t, f'#hlavne/{b}' in h], [True] * 4)
    if X['k']: ok('spoločný zoznam: Karči a opravárske', ['Prvé svetlo' in t, 'Najprv predchádzajúca misia: Prvé svetlo' in t, 'Opravárske misie' in t, h.index('Prvé svetlo</b>') < h.index('Automatické brzdy</b>') < h.index('Svadba bez prúdu</b>'), h.count('data-t="specialna"') >= 6], [True] * 5)
    if (P / 'includes/herna.php').exists(): ok('herňa', 'Herňa Disrespect' in t)
    e = A.f(S)[1]; ok('editor ostal a má prepínač', ['window.MYTN_MISIE' in e, 'pohlad=stanice' in e, 'window.MYTN_MISIE' in h], [True, True, False])
    print('misií:', len(R), dict((k, h.count(f'<tr data-s="{k}"')) for k in ('hra', 'vyp', 'prip', 'zmaz')))
    if OBR: Path(OBR).mkdir(exist_ok=True); subprocess.run(['node', '-e', """const { chromium } = require('playwright'); (async () => { const [U, O] = process.argv.slice(1), b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1300, height: 950 }, deviceScaleFactor: 2 }), E = []; p.on('pageerror', (e) => E.push(e.message));
      await p.goto(U + 'wp-login.php'); await p.fill('#user_login', 'spravca'); await p.fill('#user_pass', 'skuska'); await Promise.all([p.waitForNavigation(), p.click('#wp-submit')]); await p.goto(U + 'wp-admin/admin.php?page=my-trains-misie&pohlad=stanice'); await p.screenshot({ path: O + '/misie.png' });
      await p.fill('[data-k=hladaj]', 'ruzomb'); console.log('hľadanie ruzomb:', await p.textContent('[data-k=pocet]')); await p.fill('[data-k=hladaj]', ''); await p.selectOption('[data-k=stav]', 'prip'); await p.screenshot({ path: O + '/misie-pripravuje.png' });
      await p.setViewportSize({ width: 390, height: 844 }); console.log('šírka na mobile', await p.evaluate(() => document.documentElement.scrollWidth), 'chyby', E); await b.close(); })();""", U, OBR], check=True, cwd=str(z.parents[2]))
    c = (WP / 'chyby.log'); c = c.read_text() if c.exists() else ''; ok('bez chýb PHP a databázy', sorted(set(x for x in re.findall(r'(?:PHP|WordPress database error).{0,250}', c) if 'wordpress.org' not in x)), [])
finally: os.killpg(srv.pid, signal.SIGKILL)
print('Nesedí: %d' % zle if zle else 'Všetko sedí'); sys.exit(1 if zle else 0)
