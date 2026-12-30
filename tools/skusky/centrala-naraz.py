#!/usr/bin/env python3
"""Centrálna banka na skutočnom WordPresse a MariaDB: veľa kúp, výplat a predajov naraz, prihlásenie cez rozhranie a stránka správcu.
python3 -I tools/skusky/centrala-naraz.py /priečinok/s/wordpressom
Priečinok a databáza `skuska` ako v peniaze.py, databáza sa celá vymaže. Do minúty."""
import concurrent.futures as cf, http.cookiejar, os, re, shutil, signal, subprocess, sys, time, urllib.error, urllib.parse, urllib.request
from pathlib import Path
R = Path(__file__).resolve().parents[2]; WP = Path(sys.argv[1]).resolve(); P = WP / 'wp-content/plugins/my-trains'; MU = WP / 'wp-content/mu-plugins'; PORT = 8197; U = f'http://127.0.0.1:{PORT}/'; zle = 0
def sql(q): return subprocess.run(['mariadb', '-uskuska', '-pskuska', '-N', 'skuska', '-e', q], check=True, capture_output=True, text=True).stdout.strip()
def ok(n, v, c=True):
    global zle; zle += v != c; print('ok   ' if v == c else 'ZLE  ', n, '' if v == c else f'{v!r} má byť {c!r}', flush=True)
def php(k): return subprocess.run(['php', '-r', "$_SERVER['HTTP_HOST']='x';require $argv[1].'/wp-load.php';" + k, str(WP)], check=True, capture_output=True, text=True).stdout.strip()
O = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(http.cookiejar.CookieJar()))
def f(u, d=None):
    try: r = O.open(U + u, urllib.parse.urlencode(d).encode() if d else None, timeout=60); return r.status, r.read().decode()
    except urllib.error.HTTPError as e: return e.code, e.read().decode()
def naraz(L):
    with cf.ThreadPoolExecutor(12) as x: return list(x.map(lambda q: f('index.php?' + urllib.parse.urlencode(q))[1], L))
sql('DROP DATABASE IF EXISTS skuska; CREATE DATABASE skuska CHARACTER SET utf8mb4'); shutil.rmtree(P, ignore_errors=True); P.mkdir(parents=True); shutil.rmtree(MU, ignore_errors=True); MU.mkdir()
shutil.copy(R / 'my-trains.php', P); [(P / x).symlink_to(R / x) for x in ('includes', 'data', 'assets')]
# skuska = akcia za hráča u; na webe taká adresa nie je
(MU / 'skuska.php').write_text("""<?php add_action( 'init', function () { if ( empty( $_GET['skuska'] ) ) { return; } $u = (int) $_GET['u']; $a = array( 'kup' => fn() => mytn_cb_kup( $u, (int) $_GET['ks'], 1250000 * (int) $_GET['ks'] ), 'predaj' => fn() => mytn_cb_predaj( $u, 1, 1000000 ), 'vyplat' => fn() => mytn_cb_vyplat( $u ) )[ $_GET['skuska'] ]; $r = $a(); echo true === $r ? 'ANO' : 'V' . $r; exit; }, 99 );""")
(WP / 'wp-config.php').write_text(f"<?php define('DB_NAME','skuska');define('DB_USER','skuska');define('DB_PASSWORD','skuska');define('DB_HOST','localhost:/run/mysqld/mysqld.sock');define('DB_CHARSET','utf8mb4');define('DB_COLLATE','');define('AUTH_SALT','a');define('AUTH_KEY','b');define('WP_HOME','http://127.0.0.1:{PORT}');define('WP_SITEURL',WP_HOME);define('DISABLE_WP_CRON',true);define('WP_HTTP_BLOCK_EXTERNAL',true);define('WP_DEBUG',true);define('WP_DEBUG_DISPLAY',false);define('WP_DEBUG_LOG',__DIR__.'/chyby.log');$table_prefix='wp_';if(!defined('ABSPATH'))define('ABSPATH',__DIR__.'/');require ABSPATH.'wp-settings.php';")
(WP / 'chyby.log').unlink(missing_ok=True)
subprocess.run(['php', '-r', "define('WP_INSTALLING',true);$_SERVER['HTTP_HOST']='x';require $argv[1].'/wp-load.php';require ABSPATH.'wp-admin/includes/upgrade.php';wp_install('Skuska','spravca','a@example.com',true,'','skuska');update_option('active_plugins',array('my-trains/my-trains.php'));", str(WP)], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
php('for($i=0;$i<9;$i++){mytn_nova_verzia();}')
srv = subprocess.Popen(['php', '-d', 'serialize_precision=100', '-S', f'127.0.0.1:{PORT}', '-t', str(WP)], env={**os.environ, 'PHP_CLI_SERVER_WORKERS': '14'}, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True); time.sleep(1)
eur = lambda: int(sql('SELECT SUM(peniaze) FROM wp_mytn_profil')); poh = lambda: int(sql("SELECT COALESCE(SUM(suma), 0) FROM wp_mytn_pohyby WHERE druh = 'cbanka'")); ks = lambda: int(sql('SELECT COUNT(*) FROM wp_mytn_cbanka'))
try:
    ok('tabuľky InnoDB', sql("SELECT COUNT(*) FROM information_schema.tables WHERE table_schema = 'skuska' AND table_name LIKE 'wp_mytn_cbanka%' AND engine = 'InnoDB'"), '3')
    sql("INSERT IGNORE INTO wp_mytn_profil (user_id, druhy) VALUES " + ','.join(f"({u}, '{{}}')" for u in range(1, 13))); sql('UPDATE wp_mytn_profil SET peniaze = 20000000'); Z = eur()
    for kolo in range(4):
        sql('DELETE FROM wp_mytn_cbanka'); pred = eur(); V = naraz([dict(skuska='kup', u=u, ks=1 + (u + kolo) % 2) for u in range(1, 13)]); n = ks(); ok(f'12 kúp naraz, kolo {kolo + 1}: predané je {n} zo 4 a zaplatené presne toľko', [n == 4, V.count('ANO') >= 2, pred - eur(), Z + poh()], [True, True, n * 1250000, eur()])
    sql('DELETE FROM wp_mytn_cbanka; UPDATE wp_mytn_profil SET peniaze = 1300000 WHERE user_id = 1'); V = naraz([dict(skuska='kup', u=1, ks=1)] * 12); ok('12 kliknutí hráča, ktorý má na jeden podiel', [V.count('ANO'), ks(), sql('SELECT peniaze FROM wp_mytn_profil WHERE user_id = 1')], [1, 1, '50000'])
    sql("UPDATE wp_mytn_cbanka SET den = DATE_SUB(CURDATE(), INTERVAL 5 DAY)"); naraz([dict(skuska='vyplat', u=1)] * 12); n = int(sql("SELECT COUNT(*) FROM wp_mytn_pohyby WHERE raz LIKE 'cbanka-%-1'")); f('index.php?skuska=vyplat&u=1'); ok('12 výplat naraz: každý deň raz', [n in (3, 4, 5), int(sql('SELECT peniaze FROM wp_mytn_profil WHERE user_id = 1')) - 50000, int(sql("SELECT COUNT(DISTINCT raz) FROM wp_mytn_pohyby WHERE raz LIKE 'cbanka-%-1'"))], [True, n * 10000, n])
    pred = eur(); V = naraz([dict(skuska='predaj', u=1)] * 12); ok('12 predajov naraz vyplatí jeden podiel', [V.count('ANO'), ks(), eur() - pred], [1, 0, 1000000])
    ok('neprihlásený sa k banke nedostane', f('index.php?rest_route=/my-trains/v1/centrala', {'x': 1})[0], 401)
    f('wp-login.php'); f('wp-login.php', dict(log='spravca', pwd='skuska', testcookie=1)); f('index.php?skuska=kup&u=2&ks=1'); s, h = f('wp-admin/admin.php?page=my-trains-centrala'); ok('stránka správcu', [s, 'Odobrať podiel' in h, 'Cena celej banky' in h], [200, True, True])
    q = lambda co: re.search(r'<input type="hidden" name="co" value="' + co + r'"><input type="hidden" name="id" value="(\d+)"><input type="hidden" id="_wpnonce" name="_wpnonce" value="(\w+)"', h)
    i, w = q('odober').groups(); ok('zlý kľúč neprejde', [f('wp-admin/admin-post.php', dict(action='mytn_cbanka', co='odober', id=i, _wpnonce='zle'))[0], ks()], [403, 1]); f('wp-admin/admin-post.php', dict(action='mytn_cbanka', co='odober', id=i, _wpnonce=w)); ok('odobratie podielu', ks(), 0)
    f('wp-admin/admin-post.php', dict(action='mytn_cbanka', co='nast', _wpnonce=w, zap=1, cena=6000000, vyplata=40000, poplatok=99, strop=1, vykup=80)); ok('nastavenia, priveľké číslo sa zníži na strop', php("$n=mytn_cb_nast();echo $n['cena'],' ',$n['poplatok'];"), '6000000 20')
    t = (WP / 'chyby.log').read_text() if (WP / 'chyby.log').exists() else ''; ok('bez chýb PHP', sorted(set(re.sub(r'^\[.*?\] ', '', l)[:200] for l in t.splitlines() if 'entrala' in l or 'cbanka' in l or 'Fatal' in l)), [])
finally: os.killpg(srv.pid, signal.SIGKILL)
print('Nesedí: %d' % zle if zle else 'Všetko sedí'); sys.exit(1 if zle else 0)
