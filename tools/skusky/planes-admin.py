#!/usr/bin/env python3
"""Administrácia My Planes na skutočnom WordPresse a MariaDB: ponuka, všetky stránky, čísla z letov a hangárov, oprávnenia, prepínač hry, zvieratá.
python3 -I tools/skusky/planes-admin.py /priečinok/s/wordpressom [priečinok na obrázky]
Prípravu WordPressu berie z peniaze.py, platí tu to isté: databáza `skuska` sa celá vymaže. Do minúty."""
import html, json
from pathlib import Path
z = Path(__file__).resolve().parent / 'peniaze.py'; __file__ = str(z); exec(compile(z.read_text().split('\ntry:\n')[0], str(z), 'exec'))
S = 'wp-admin/admin.php?page=my-planes'; text = lambda h: re.sub(r'\s+', ' ', html.unescape(re.sub('<[^>]+>', ' ', h.split('id="wpbody-content"')[-1])))
try:
    php('mypl_lety_priprav();'); A, H = Kto('spravca'), Kto('h2'); t = int(time.time() * 1000)
    # dvaja piloti: jeden s tromi letmi a dvoma rogalami, druhý s jedným letom pred 10 dňami; tretí má len rogalo a dym
    sql(f"INSERT INTO wp_mypl_lety (user_id, stroj, miesto, cas, s, m, nm, pristal, xp) VALUES (2,'zaves','choc',{t - 60000},1800,12500,1650,1,95),(2,'zaves','choc',{t - 3 * 86400000},600,3000,1400,0,26),(2,'motor','liskova',{t - 4 * 86400000},3600,40000,2100,1,210),(3,'zaves','',{t - 10 * 86400000},45,300,900,1,3)")
    php("""mypl_hangar_uloz(2,array('n'=>2,'vyb'=>'a','dym'=>'','r'=>array('a'=>array('id'=>'alpha','cena'=>5000,'d'=>array('x'=>array('pos','kol'))),'b'=>array('id'=>'magic','cena'=>18000,'d'=>array('x'=>array('pos'))))));mypl_hangar_uloz(4,array('n'=>1,'vyb'=>'a','dym'=>'#ff8800','r'=>array('a'=>array('id'=>'discus','cena'=>11000,'d'=>array('t'=>'<b>x')))));""")
    s, h = A.f(S); m = h.split('id="toplevel_page_my-planes"')[1].split('</ul>')[0]; P = re.findall(r"<a href='([^']+)'[^>]*>([^<]+)</a>", m)
    ok('ponuka My Planes v poradí ako vlaky', [n for _, n in P], ['Prehľad', 'Piloti', 'Lety', 'Stroje a hangár', 'Letiská', 'Ceny', 'Editor mapy', 'Počasie', 'Zvieratá a vtáky', 'Peniaze hráčom', 'Vlastníctvo', 'Štatistika hráčov', 'Návštevnosť', 'Oznam hráčom', 'Chyby hry', 'Plán a novinky'])
    ok('skupiny v ponuke', re.findall(r'<li class="[^"]*mypl-sk-([a-z-]+)', m), ['piloti', 'stroje-a-majetok', 'mapa', 'hra', 'spolocne-s-my-trains'])
    vlaky = h.split('id="toplevel_page_my-trains"')[1].split('</ul>')[0]; ok('editory sa z ponuky vlakov presunuli, zvieratá sú v oboch', ['My Planes:' in vlaky, 'my-trains-zvierata' in vlaky, 'my-planes-zvierata' in m], [False, True, True])
    ST = {}
    for a, n in P:
        a = html.unescape(a)
        if 'editor' in a: ok('odkaz na ' + n, a.endswith('/my-planes/editor/' if n == 'Editor mapy' else '/my-planes/editor/pocasie/')); continue
        s1, h1 = A.f('wp-admin/' + a); s2, _ = H.f('wp-admin/' + a); ST[n] = text(h1)
        if (s1, s2) != (200, 403) or 'critical error' in h1 or 'id="wpbody-content"' not in h1: ok('stránka ' + n + ' pre správcu, nie pre hráča', [s1, s2], [200, 403])
    ok('všetky stránky sa otvoria správcovi a hráčovi nie', len(ST), 14)
    p = ST['Prehľad']; ok('prehľad: čísla z letov a hangárov', [x in p for x in ('Piloti 2 4 letov spolu', 'Lety dnes 1', 'Lety za 7 dní 3', 'Čas vo vzduchu 1 h 40 min 56 km spolu', 'Rogalá hráčov 3 2 pilotov má vlastné', 'otvorená pre všetkých')], [True] * 6)
    p = ST['Piloti']; ok('piloti: úroveň, lety, čas, rogalá, aj pilot bez letu', [x in p for x in ('Pilotov: 3', 'Rýchly Jožo 2 331 3 2 1 h 40 min 56 km 2', 'Zuzka Výhybka 1 3 1 1 0 min 0 km 0', 'Peťo Parný 1 0 0 0 0 min 0 km 1 –')], [True] * 4)
    p = ST['Lety']; ok('lety: riadky', [p.count('Rýchly Jožo'), 'Závesné rogalo Predný Choč 30 min 12,5 km 1 650 m n. m. Riadne 95' in p, 'Z lúky 45 s 0,3 km' in p], [3, True, True])
    f = lambda q: text(A.f(S + '-lety&' + q)[1]); ok('lety: filter stroja, miesta a pilota', [f('stroj=motor').count('Rýchly Jožo'), f('miesto=luka').count(' km '), f('miesto=choc').count(' km '), f('hrac=3&stroj=x').count(' km ')], [1, 1, 2, 1])
    p = ST['Stroje a hangár']; ok('stroje: kusy a hangáre', [x in p for x in ('Alpha 210 Závesné rogalá 5 000 € 3 500 € 1 1', 'Magic IV 166 Závesné rogalá 18 000 € 12 600 € 1 1', 'Rýchly Jožo Alpha 210, Magic IV 166 23 000 € Pretekársky postroj 2×, Kolieska na hrazde –', 'Peťo Parný Discus 14 11 000 € – má')], [True] * 4)
    sql("INSERT INTO wp_mytn_letiska (letisko, user_id, plat, cas) VALUES ('liskova', 2, 400000, 1)"); p = text(A.f(S + '-letiska')[1])
    ok('letiská: spoločný zoznam, majiteľ, štart a aerovlek', [x in p for x in ('Letísk: 118, kúpených: 1', 'Letisko Lisková stanica Lisková zastávka Športové, hlavné – 400 000 € štart, aerovlek Rýchly Jožo', 'Letisko Sliač LZSL, stanica Veľká Lúka Medzinárodné 2 398 m, betón 970 000 €')], [True] * 3)
    p = ST['Ceny']; ok('ceny: predvolené sú dnešné', [x in p for x in ('Vyvezenie na Predný Choč € 50 € 0 až 1 000 €', 'Aerovlek z letiska € 30 €', 'Pretekársky postroj € 1 800 € 0 až 36 000 €', 'Akrobatický dym, raz pre všetky stroje € 1 500 €', 'Výkup pri predaji, z ceny stroja % 70 % 10 až 100 %', 'Čistota, z ceny rogala pri úplnom opotrebení % 0,5 % 0 až 50 %')] + [php("echo json_encode(array(mypl_cena('start.choc'),mypl_cena('rogalo.alpha'),mypl_cena('vykup'),mypl_cena('oprava.4'),mypl_cena('nic',7),get_option('mypl_ceny','x')));")], [True] * 6 + ['[50,5000,70,0.5,7,"x"]'])
    hc = A.f(S + '-ceny')[1]; nc = re.search(r'name="action" value="mypl_admin_ceny">.*?name="_wpnonce" value="(\w+)"', hc, re.S).group(1); F = {k: v for k, v in re.findall(r'name="(c\[[\w.]+\])" value="([^"]*)"', hc)}; cen = lambda: php("echo json_encode(array(mypl_cena('start.choc'),mypl_cena('rogalo.alpha'),mypl_cena('vykup'),mypl_cena('oprava.4'),mypl_cena('vlek'),get_option('mypl_ceny')));")
    ok('ceny: formulár má všetky ceny', len(F) == int(php('echo count(mypl_cennik());')) and len(F) > 25)
    sh = H.f('wp-admin/admin-post.php', {**F, 'action': 'mypl_admin_ceny', '_wpnonce': nc, 'c[start.choc]': 5})[0]; sx = A.f('wp-admin/admin-post.php', {**F, 'action': 'mypl_admin_ceny', '_wpnonce': 'x', 'c[start.choc]': 5})[0]; ok('ceny: hráč ani zlý kľúč nič nezmení', [sh >= 400, sx, php("echo mypl_cena('start.choc');")], [True, 403, '50'])
    A.f('wp-admin/admin-post.php', {**F, 'action': 'mypl_admin_ceny', '_wpnonce': nc, 'c[start.choc]': '0', 'c[rogalo.alpha]': '9999999', 'c[vykup]': '55,5', 'c[oprava.4]': '-3', 'c[vlek]': 'abc'})
    ok('ceny: uloží len zmenené, v hraniciach, nečíslo nechá pôvodné', cen(), '[0,100000,55.5,0,30,{"start.choc":0,"rogalo.alpha":100000,"vykup":55.5,"oprava.4":0}]'); p = text(A.f(S + '-ceny')[1]); ok('ceny: zmenené sú označené a stroje ich ukážu', [p.count(' zmenená '), 'Alpha 210 Závesné rogalá 100 000 € 55 500 €' in text(A.f(S + '-stroje')[1])], [4, True])
    ok('ceny: uloženú cenu berie hangár a každé vylepšenie má názov', [json.loads(php("echo json_encode(mypl_hg_c('rogalo.alpha',5000));")), [k for k in json.loads(php("echo json_encode(array_keys(MYPL_HG_VYL));")) if k not in json.loads(php("echo json_encode(array_keys(MYPL_CENY_VYL));"))]], [100000, []])
    A.f('wp-admin/admin-post.php', {'action': 'mypl_admin_ceny', '_wpnonce': nc, 'povodne': 1, 'c[start.choc]': 9}); ok('ceny: návrat na pôvodné', cen(), '[50,5000,70,0.5,30,[]]')
    # zvieratá: v zozname je každý druh, ktorý hra pozná
    Z = json.loads((R / 'data/zvierata.json').read_text()); hra = set(re.findall(r"(\w+): \['", re.search(r'DRUHY_ZVERI = \{(.*?)\};', (R / 'src/zver.js').read_text()).group(1))) | set(re.findall(r'^  (\w+): \{ nazov', (R / 'src/modely/zvierata/zviera.js').read_text(), re.M))
    p = ST['Zvieratá a vtáky']; ok('zvieratá: nič z hry nechýba a stránka ukáže všetko', [sorted(hra - set(Z)), [q['n'] for q in Z.values() if q['n'] not in p], 'Vtáky (7)' in p, text(A.f('wp-admin/admin.php?page=my-trains-zvierata')[1]) == p.replace('My Planes: Zvieratá', 'Zvieratá')], [[], [], True, True])
    # prepínač hry: bez kľúča nič, s kľúčom zavrie a otvorí
    h = A.f(S)[1]; n = re.search(r'name="action" value="mypl_admin_zap">.*?name="_wpnonce" value="(\w+)"', h, re.S).group(1)
    s0 = A.f('wp-admin/admin-post.php', dict(action='mypl_admin_zap', zap=0, _wpnonce='x'))[0]; v0 = php("echo get_option('mytn_planes_zap','1');"); sh = H.f('wp-admin/admin-post.php', dict(action='mypl_admin_zap', zap=0, _wpnonce=n))[0]; v1 = php("echo get_option('mytn_planes_zap','1');")
    A.f('wp-admin/admin-post.php', dict(action='mypl_admin_zap', zap=0, _wpnonce=n)); v2 = php("echo get_option('mytn_planes_zap','1');"); p = text(A.f(S)[1]); A.f('wp-admin/admin-post.php', dict(action='mypl_admin_zap', zap=1, _wpnonce=n))
    ok('prepínač hry', [s0, v0, sh >= 400, v1, v2, 'zavretá, vidí ju len správca' in p, php("echo get_option('mytn_planes_zap','1');")], [403, '1', True, '1', '0', True, '1'])
    sql('DROP TABLE wp_mypl_lety'); php("delete_option('mypl_lety_db');set_transient('mypl_lety_skusa',1,600);"); ok('bez tabuľky letov stránky nespadnú', [A.f(S + x)[0] for x in ('', '-piloti', '-lety')] + ['ešte nie je pripravený' in A.f(S + '-lety')[1]], [200, 200, 200, True]); php("delete_transient('mypl_lety_skusa');mypl_lety_priprav();")
    sql(f"INSERT INTO wp_mypl_lety (user_id, stroj, miesto, cas, s, m, nm, pristal, xp) VALUES (2,'zaves','choc',{t - 60000},1800,12500,1650,1,95),(2,'motor','liskova',{t - 4 * 86400000},3600,40000,2100,1,210),(3,'zaves','',{t - 10 * 86400000},45,300,900,1,3)")
    if OBR: Path(OBR).mkdir(exist_ok=True); subprocess.run(['node', '-e', """const { chromium } = require('playwright'); (async () => { const [U, O] = process.argv.slice(1), b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1300, height: 1500 }, deviceScaleFactor: 2 }), E = []; p.on('pageerror', (e) => E.push(e.message));
      await p.goto(U + 'wp-login.php'); await p.fill('#user_login', 'spravca'); await p.fill('#user_pass', 'skuska'); await Promise.all([p.waitForNavigation(), p.click('#wp-submit')]);
      for (const s of ['', '-piloti', '-lety', '-stroje', '-letiska', '-ceny', '-zvierata']) { await p.goto(U + 'wp-admin/admin.php?page=my-planes' + s); await p.screenshot({ path: O + '/planes' + (s || '-prehlad') + '.png' }); }
      await p.goto(U + 'wp-admin/admin.php?page=my-planes-letiska'); await p.fill('[data-k=hladaj]', 'jozo'); console.log('hľadanie majiteľa:', await p.locator('tr[data-h]:not([hidden])').count());
      await p.setViewportSize({ width: 390, height: 844 }); await p.goto(U + 'wp-admin/admin.php?page=my-planes'); console.log('šírka na mobile', await p.evaluate(() => document.documentElement.scrollWidth), 'chyby', E); await b.close(); })();""", U, OBR], check=True, cwd=str(z.parents[2]))
    c = (WP / 'chyby.log'); c = c.read_text() if c.exists() else ''; ok('bez chýb PHP a databázy', sorted(set(x for x in re.findall(r'(?:PHP|WordPress database error).{0,250}', c) if 'wordpress.org' not in x and 'mypl_lety' not in x))[:5], [])
finally: os.killpg(srv.pid, signal.SIGKILL)
print('Nesedí: %d' % zle if zle else 'Všetko sedí'); sys.exit(1 if zle else 0)
