#!/usr/bin/env python3
"""Schvaľovanie značiek hráčov na skutočnom WordPresse a MariaDB: kontrola súboru, kto obrázok vidí, oprávnenia, počty čakajúcich, správa hráčovi a Denník správcu.
python3 -I tools/skusky/znacky-spravca.py /priečinok/s/wordpressom [priečinok na obrázky]
Prípravu WordPressu berie z peniaze.py, platí tu to isté: databáza `skuska` sa celá vymaže. Do minúty."""
import base64, html, json
from pathlib import Path
z = Path(__file__).resolve().parent / 'peniaze.py'; __file__ = str(z); exec(compile(z.read_text().split('\ntry:\n')[0], str(z), 'exec'))
G, T, PO = 'wp-admin/admin.php?page=my-trains-garaz', 'wp-admin/admin.php?page=my-trains-teraz', 'wp-admin/admin-post.php'
t = lambda k, u: re.sub(r'\s+', ' ', html.unescape(re.sub('<[^>]+>', ' ', k.f(u)[1])))
try:
    php("foreach(array(2,3) as $u){mytn_profil_zaloz($u);}"); A, H, Z = Kto('spravca'), Kto('h2'), Kto('h3'); N = {k: k.f('wp-admin/admin-ajax.php?action=rest-nonce')[1] for k in (A, H, Z)}
    vid = lambda k: k.f('index.php?rest_route=/my-trains/v1/znacka/1' + (f'&_wpnonce={N[k]}' if k in N else ''))[0]
    ok('bez čakajúcich nič nesvieti', ['Čaká na teba' in t(A, T), 'awaiting-mod">1<' in A.f(T)[1]], [False, False])
    obr = lambda w, h, f='png': f"(function(){{$i=imagecreatetruecolor({w},{h});imagefill($i,0,0,0xc03020);ob_start();image{f}($i);return 'data:image/{f};base64,'.base64_encode(ob_get_clean());}})()"
    pr = lambda x: int(php(f"echo strlen(mytn_znacka_prekresli({x}));")) > 0
    ok('kontrola typu a veľkosti', [pr(obr(300, 200)), pr(obr(300, 200, 'jpeg')), pr(obr(300, 200, 'gif')), pr("str_replace('image/gif','image/png'," + obr(300, 200, 'gif') + ')'), pr(obr(2000, 50)), pr(obr(8, 8)), pr("'data:image/png;base64,'.base64_encode('<?php echo 1;')"), pr("'data:image/svg+xml;base64,'.base64_encode('<svg/>')"), pr("'data:image/png;base64,'.str_repeat('A',600000)"), pr('array(1)')], [True, True] + [False] * 8)
    php(f"mytn_znacka_pridaj(2,{obr(300, 200)},'Orol <b>x</b>');mytn_znacka_pridaj(2,{obr(200, 200)},'Druhá');"); X = Kto()
    ok('neschválenú vidí autor a správca', [vid(k) for k in (H, A, Z, X)], [200, 200, 404, 404]); h = A.f(T)[1]
    ok('počty v ponuke aj na stránke Práve teraz', [h.count('awaiting-mod">2<'), '2 značky na vozidlá čakajú na schválenie' in t(A, T), '2 čaká' in t(A, G)], [3, True, True])
    f = dict(re.findall(r'name="(id|_wpnonce)" value="(\w+)"', [x for x in A.f(G)[1].split('<form') if 'value="mytn_znacka"' in x and 'name="id" value="1"' in x][0])) | {'action': 'mytn_znacka', 'co': 'ok'}
    ok('hráč, neprihlásený ani zlý nonce neschvália', [H.f(PO, f)[0] >= 400, (X.f(PO, f), sql('SELECT stav FROM wp_mytn_znacky WHERE id = 1'))[1], A.f(PO, f | {'_wpnonce': 'x'})[0], A.f(PO, f | {'id': 2})[0], sql('SELECT SUM(stav) FROM wp_mytn_znacky')], [True, '0', 403, 403, '0'])
    A.f(PO, f); A.f(PO, f); ok('schválenú vidí každý', [vid(k) for k in (H, A, Z, X)], [200] * 4); ok('dvojité kliknutie je jedna správa', sql("SELECT COUNT(*) FROM wp_mytn_zasahy_rv WHERE co = 'znacka'"), '1')
    A.f(PO, f | {'co': 'nie'}); ok('zamietnutá zmizne ostatným', [vid(k) for k in (H, Z, X)], [200, 404, 404]); h = t(A, 'wp-admin/admin.php?page=my-trains-dennik'); ok('denník má obe rozhodnutia', [w in h for w in ('je schválená', 'je zamietnutá', 'Orol')], [True] * 3)
    # peniaze za zamietnutú značku: osem zamietnutí naraz vráti každú kúpu raz, po novom schválení a kúpe znova
    def kup_a_zamietni():
        php("global $wpdb;mytn_znacka_rozhodni(1,1);$wpdb->query('DELETE FROM wp_mytn_garaz WHERE user_id=2');foreach(array('754','BDS') as $i=>$t){$wpdb->insert('wp_mytn_garaz',array('user_id'=>2,'rusen'=>1-$i,'typ'=>$t,'cena'=>9000,'cas'=>time(),'data'=>wp_json_encode(array('v'=>array(array('t'=>'obr','k'=>1),array('t'=>'text','x'=>'Žilina')))),'op'=>''));}")
        e = eur(2); naraz(8, lambda _: php('mytn_znacka_rozhodni(1,2);')); return eur(2) - e
    cena = int(php("echo array_sum(array_slice(MYTN_CENY_UPRAV['obr'],0,2));")); ok('zamietnutia naraz vrátia každú kúpu raz, aj druhýkrát', [kup_a_zamietni(), kup_a_zamietni(), sql("SELECT COUNT(*) FROM wp_mytn_garaz WHERE data LIKE '%obr%'"), sql("SELECT COUNT(*) FROM wp_mytn_garaz WHERE data LIKE '%Žilina%'")], [cena, cena, '0', '2'])
    if OBR: Path(OBR).mkdir(exist_ok=True); subprocess.run(['node', '-e', """const { chromium } = require('playwright'); (async () => { const [U, O] = process.argv.slice(1), b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1300, height: 800 } });
      await p.goto(U + 'wp-login.php'); await p.fill('#user_login', 'spravca'); await p.fill('#user_pass', 'skuska'); await Promise.all([p.waitForURL('**/wp-admin/**', { waitUntil: 'commit' }), p.click('#wp-submit')]); for (const s of ['teraz', 'garaz']) { await p.goto(U + 'wp-admin/admin.php?page=my-trains-' + s); await p.screenshot({ path: O + '/znacky-' + s + '.png' }); } await b.close(); })();""", U, OBR], check=True, cwd=str(z.parents[2]))
    c = (WP / 'chyby.log'); c = c.read_text() if c.exists() else ''; ok('bez chýb PHP a databázy', sorted(set(x for x in re.findall(r'(?:PHP|WordPress database error).{0,250}', c) if 'wordpress.org' not in x)), [])
finally: os.killpg(srv.pid, signal.SIGKILL)
print('Nesedí: %d' % zle if zle else 'Všetko sedí'); sys.exit(1 if zle else 0)
