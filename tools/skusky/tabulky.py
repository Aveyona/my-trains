#!/usr/bin/env python3
"""Karta Tabuľky hry na stránke Prehľad (includes/admin-tabulky.php) na skutočnom WordPresse a MariaDB: úplná databáza, chýbajúci stĺpec, tabuľka a krátky stĺpec, a výsledok pretekov, keď v mytn_preteky chýba stĺpec zrazky.
python3 -I tools/skusky/tabulky.py /priečinok/s/wordpressom [priečinok na obrázky]
Prípravu WordPressu berie z peniaze.py, platí tu to isté: databáza `skuska` sa celá vymaže. Do minúty, na obrázok treba node a playwright."""
import html, sys
from pathlib import Path
z = Path(__file__).resolve().parent / 'peniaze.py'; __file__ = str(z); exec(compile(z.read_text().split('\ntry:\n')[0], str(z), 'exec'))
ST = 'wp-admin/admin.php?page=my-trains'
def karta(k):
    s, h = k.f(ST); return html.unescape(re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', h.split('id="mytn-tabulky">')[1].split('</div>')[0]))) if s == 200 and 'id="mytn-tabulky">' in h else s
veci = lambda: sorted(re.findall(r'(?:Chýba celá|V tabuľke|Tabuľku zapísanú|Zoznam stĺpcov)[^.]*\.', karta(A)))
stlpce = lambda: sql("SELECT TABLE_NAME, COLUMN_NAME, COLUMN_TYPE FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = 'skuska' AND TABLE_NAME LIKE 'wp\\_mytn\\_%' ORDER BY 1, 2")
def zapis(kedy, pred=''): return php(pred + f"$GLOBALS['wpdb']->suppress_errors();echo (int) mytn_pret_zapis(array('trat'=>'ke-ba','user_id'=>2,'spolu'=>16200,'jazda'=>15000,'trest'=>0,'vynechane'=>0,'zrazky'=>2,'kedy'=>{kedy}));")
try:
    A, H = Kto('spravca'), Kto('h2'); vsetky = stlpce(); tab = len({r.split('\t')[0] for r in vsetky.split('\n')}); n = len(vsetky.split('\n'))
    k = karta(A); print('  ', k); ok('úplná databáza: nič nechýba, spočítané sú všetky tabuľky aj stĺpce', [veci(), f'tabuliek je {tab}, stĺpcov spolu {n}.' in k, 'tejto verzie prebehlo' in k], [[], True, True]); ok('hráč kartu nevidí', karta(H), 403)
    sql('ALTER TABLE wp_mytn_preteky DROP COLUMN zrazky; ALTER TABLE wp_mytn_preteky MODIFY trat varchar(5) NOT NULL; ALTER TABLE wp_mytn_cbanka_popl DROP PRIMARY KEY; DROP TABLE wp_mytn_letiska_dni'); po = stlpce()
    ok('vypíše presne to, čo chýba', veci(), ['Chýba celá tabuľka wp_mytn_letiska_dni.', 'V tabuľke wp_mytn_preteky chýba stĺpec zrazky.', 'V tabuľke wp_mytn_preteky je stĺpec trat krátky: má miesto na 5 znakov, treba 12.']); ok('kontrola nič nezmenila', stlpce() == po)
    if OBR: subprocess.run(['node', '-e', "const{chromium}=require('playwright');(async()=>{const[u,o]=process.argv.slice(1),b=await chromium.launch(),p=await b.newPage({viewport:{width:1100,height:900},deviceScaleFactor:2});await p.goto(u+'wp-login.php');await p.fill('#user_login','spravca');await p.fill('#user_pass','skuska');await p.click('#wp-submit');await p.goto(u+'wp-admin/admin.php?page=my-trains');await p.locator('#mytn-tabulky').screenshot({path:o+'/tabulky.png'});await b.close()})()", U, OBR], check=True, env={**os.environ, 'NODE_PATH': subprocess.run(['npm', 'root', '-g'], capture_output=True, text=True).stdout.strip()})
    r = lambda: sql('SELECT spolu, jazda, kedy FROM wp_mytn_preteky ORDER BY kedy').replace('\t', ' ')
    ok('stĺpec sa nedá doplniť: výsledok sa zapíše bez počtu zrazení', [zapis(1, "add_filter('dbdelta_queries',fn()=>array());"), r()], ['1', '16200 15000 1'])
    php("$s=mytn_sutaz();$GLOBALS['wpdb']->query('UPDATE wp_mytn_preteky SET kedy='.($s['od']+1));"); ok('rebríček sa zobrazí aj bez stĺpca', php("$r=mytn_pret_rebricek('ke-ba',2);echo wp_json_encode(array($r['top'][0]['cas'],$r['top'][0]['jazda'],$r['top'][0]['zr']));"), '[16200,15000,0]')
    php("$GLOBALS['wpdb']->query('UPDATE wp_mytn_preteky SET kedy=1');"); ok('chýbajúci stĺpec sa pri zápise doplní, výsledok je uložený raz a celý', [zapis(2), r(), sql('SELECT zrazky FROM wp_mytn_preteky WHERE kedy = 2')], ['1', '16200 15000 1\n16200 15000 2', '2'])
    ok('ďalší výsledok ide hneď', [zapis(3), sql('SELECT COUNT(*) FROM wp_mytn_preteky')], ['1', '3'])
    php('mytn_db_install();'); ok('po doplnení tabuliek už nič nechýba', veci(), [])
    c = (WP / 'chyby.log'); c = c.read_text() if c.exists() else ''; ok('bez chýb PHP', sorted(set(x for x in re.findall(r'PHP.{0,250}', c) if 'wordpress.org' not in x)), [])
finally: os.killpg(srv.pid, signal.SIGKILL)
print('Nesedí: %d' % zle if zle else 'Všetko sedí'); sys.exit(1 if zle else 0)
