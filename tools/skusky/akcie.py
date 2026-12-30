#!/usr/bin/env python3
"""Akcie, darčekové kódy, Rovnováha peňazí, Denník správcu a skupiny v ponuke na skutočnom WordPresse a MariaDB.
python3 -I tools/skusky/akcie.py /priečinok/s/wordpressom [priečinok na obrázky]
Prípravu WordPressu berie z peniaze.py, platí tu to isté: databáza `skuska` sa celá vymaže. Do minúty."""
import html, json
from pathlib import Path
z = Path(__file__).resolve().parent / 'peniaze.py'; __file__ = str(z); exec(compile(z.read_text().split('\ntry:\n')[0], str(z), 'exec'))
AK, EK, DE = ['wp-admin/admin.php?page=my-trains-' + x for x in ('akcie', 'ekonomika', 'dennik')]; PO = 'wp-admin/admin-post.php'
xp = lambda u: int(sql(f'SELECT xp FROM wp_mytn_profil WHERE user_id = {u}'))
def karta(k, nonce, kod):
    q = urllib.request.Request(U + 'index.php?rest_route=/my-trains/v1/karta', json.dumps({'kod': kod}).encode(), {'Content-Type': 'application/json', 'X-WP-Nonce': nonce})
    try:
        with k.o.open(q, timeout=60) as r: return json.loads(r.read())['text']
    except urllib.error.HTTPError as e: return json.loads(e.read())['message']
try:
    php("foreach(array(2,3,4,5,6) as $u){mytn_profil_zaloz($u);}"); A, H, Z = Kto('spravca'), Kto('h2'), Kto('h3'); nh, nz = [k.f('wp-admin/admin-ajax.php?action=rest-nonce')[1] for k in (H, Z)]
    ok('stránky len pre správcu', [[k.f(x)[0] for x in (AK, EK, DE)] for k in (A, H)], [[200] * 3, [403] * 3])
    def f(co, **d): h = [x for x in A.f(AK)[1].split('<form')[1:] if f'name="co" value="{co}"' in x][0]; return dict(re.findall(r'name="(raz|_wpnonce)" value="(\w+)"', h)) | {'action': 'mytn_akcie', 'co': co} | d
    q = f('akcia', nazov='Víkend <b>2x</b>', eur=200, xp=150, od='', trva=48, oznam=1); ok('hráč akciu nevytvorí', [H.f(PO, q)[0] >= 400, sql('SELECT COUNT(*) FROM wp_mytn_akcie')], [True, '0'])
    naraz(6, lambda _: A.f(PO, q)); ok('šesť odoslaní je jedna akcia a jeden oznam', [sql('SELECT COUNT(*), MAX(nazov) FROM wp_mytn_akcie'), sql("SELECT COUNT(*) FROM wp_mytn_oznamy WHERE komu = 0")], ['1\tVíkend 2x', '1'])
    A.f(PO, f('akcia', nazov='Slabšia', eur=125, xp=300, od='', trva=1)); A.f(PO, f('akcia', nazov='Budúca', eur=500, xp=500, od='2036-01-01T10:00', trva=1)); A.f(PO, f('akcia', nazov='', eur=200, xp=100, trva=1)); ok('zlá akcia sa neuloží', sql('SELECT COUNT(*) FROM wp_mytn_akcie'), '3')
    e, x = eur(2), xp(2); php("mytn_pripis(2,100,1000,20,true,'rychlik',true);"); ok('vyšší násobok, nesčítajú sa', [eur(2) - e, xp(2) - x, eur(2) == sucet(2)], [2000, 300, True])
    e, x = eur(2), xp(2); php("mytn_pripis(2,100,1000,20,false,'preteky',true);mytn_pripis(2,10,50,0,false,'vyzva',false);"); ok('preteky a výzvy bez násobku', [eur(2) - e, xp(2) - x], [1050, 110]); ok('hráč dostal správu o odmene navyše', sql("SELECT komu, text FROM wp_mytn_oznamy WHERE druh = 'akcia'").replace('\xa0', ' '), '2\tAkcia Víkend 2x: k odmene máš navyše 1 000 € a 200 XP.')
    for i in sql('SELECT id FROM wp_mytn_akcie').split(): A.f(PO, f('akciakon', id=i))
    e = eur(2); php("mytn_pripis(2,100,1000,20,true,'rychlik',true);"); ok('po ukončení bežná odmena a oznam zmizne', [eur(2) - e, sql('SELECT COUNT(*) FROM wp_mytn_oznamy WHERE komu = 0 AND kon > ' + str(int(time.time() * 1000)))], [1000, '0'])
    A.f(PO, f('kod', kod='vlak-ľad 5', eur=5000, xp=70, naj=0, trva=30)); A.f(PO, f('kod', kod='DVAJA', eur=100, xp=0, naj=2, trva=1)); A.f(PO, f('kod', kod='DVAJA', eur=9, xp=0, naj=2, trva=1)); A.f(PO, f('kod', kod='ab', eur=100, xp=0, naj=0, trva=1)); ok('kódy', sql('SELECT kod, eur, xp FROM wp_mytn_kody ORDER BY id').split('\n'), ['VLAK-LAD5\t5000\t70', 'DVAJA\t100\t0'])
    e, x = eur(2), xp(2); r = naraz(8, lambda _: karta(H, nh, ' vlak-lad5 ')); ok('osem zadaní naraz vyplatí raz', [sum(t.startswith('Dostal si') for t in r), eur(2) - e, xp(2) - x, r.count('Tento kód si už použil.')], [1, 5000, 70, 7])
    e = [eur(u) for u in range(2, 7)]; r = naraz(5, lambda i: php(f"$r=mytn_kod_pouzi({i + 2},'dvaja');echo is_wp_error($r)?$r->get_error_message():$r;")); ok('kód pre dvoch dostali dvaja', [sum(t.startswith('Dostal') for t in r), sum(eur(u) for u in range(2, 7)) - sum(e), sql("SELECT pouz FROM wp_mytn_kody WHERE kod = 'DVAJA'")], [2, 200, '2'])
    r = [karta(Z, nz, 'ZLY' + str(i)) for i in range(11)] + [karta(Z, nz, 'VLAK-LAD5')]; ok('hádanie kódov sa zastaví', [r[0][:15], r[10][:8], r[11][:8]], ['Taký kód neexis', 'Priveľa ', 'Priveľa '])
    php("mytn_zaplat(4,30000,'vozidlo','x');mytn_na_ucet(5,20000,'jazda','x');$t=round(microtime(true)*1000);mytn_rv_zasah(3,1,'odmena',array('n'=>700,'text'=>'Za pomoc Žofii'),$t);mytn_rv_zasah(3,1,'body',array('n'=>2,'text'=>'Skúška'),$t);")
    E = json.loads(php("require_once MYTN_DIR.'includes/admin-statistika.php';require_once MYTN_DIR.'includes/admin-ekonomika.php';echo json_encode(mytn_ekonomika(mytn_polnoc(6),mytn_polnoc(-1)));")); pl, mi = [sum(E[k].values()) if E[k] else 0 for k in ('plus', 'minus')]
    ok('rovnováha sedí s pohybmi, dňami aj účtami', [pl, mi, sum(d[0] for d in E['dni'].values()), sum(d[1] for d in E['dni'].values()), sum(E['ucty'].values())], [int(sql('SELECT SUM(IF(suma>0,suma,0)) FROM wp_mytn_pohyby')), 30000, pl, mi, pl - mi])
    t = lambda u: re.sub(r'\s+', ' ', html.unescape(re.sub('<[^>]+>', ' ', A.f(u)[1]))); h = t(EK); ok('stránka Rovnováha', [w in h for w in ('Darčekové kódy', 'Nákup vozidiel', 'Akcie', 'Najbohatší hráči')], [True] * 4)
    h = t(DE); ok('denník: peniaze, tresty, akcie, kódy, oznam', [w in h for w in ('Za pomoc Žofii', 'trestné body', 'Akcia Víkend 2x', 'Kód DVAJA', 'Oznam všetkým')], [True] * 5)
    h = t(DE + '&s=zofii'); h2 = t(DE + '&typ=akcia'); ok('hľadanie bez diakritiky a oblasť', ['Za pomoc Žofii' in h, 'Kód DVAJA' in h, 'Kód DVAJA' in h2, 'Za pomoc Žofii' in h2, 'záznamov 1' in h], [True, False, True, False, True])
    if OBR: Path(OBR).mkdir(exist_ok=True); subprocess.run(['node', '-e', """const { chromium } = require('playwright'); (async () => { const [U, O] = process.argv.slice(1), b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1300, height: 950 }, deviceScaleFactor: 2 }), E = []; p.on('pageerror', (e) => E.push(e.message));
      await p.goto(U + 'wp-login.php'); await p.fill('#user_login', 'spravca'); await p.fill('#user_pass', 'skuska'); await Promise.all([p.waitForNavigation(), p.click('#wp-submit')]);
      for (const s of ['akcie', 'ekonomika', 'dennik']) { await p.setViewportSize({ width: 1300, height: 1050 }); await p.goto(U + 'wp-admin/admin.php?page=my-trains-' + s); await p.screenshot({ path: O + '/' + s + '.png' }); await p.setViewportSize({ width: 390, height: 844 }); console.log(s, 'šírka na mobile', await p.evaluate(() => document.documentElement.scrollWidth)); }
      const L = await p.evaluate(() => [...document.querySelectorAll('#toplevel_page_my-trains .wp-submenu li:not(.wp-submenu-head)')].map((l) => [getComputedStyle(l, '::before').content, l.textContent.trim()])); console.log(L.map(([a, t]) => (a !== 'none' ? '[' + a + '] ' : '') + t).join(', ')); if (E.length) console.log('ZLE chyby', E); await b.close(); })();""", U, OBR], check=True, cwd=str(z.parents[2]))
    c = (WP / 'chyby.log'); c = c.read_text() if c.exists() else ''; ok('bez chýb PHP a databázy', sorted(set(x for x in re.findall(r'(?:PHP|WordPress database error).{0,250}', c) if 'wordpress.org' not in x)), [])
finally: os.killpg(srv.pid, signal.SIGKILL)
print('Nesedí: %d' % zle if zle else 'Všetko sedí'); sys.exit(1 if zle else 0)
