#!/usr/bin/env python3
"""Prechod zo staršej verzie na novú na skutočnom WordPresse a MariaDB: tabuľky, všetky súbory PHP, stránky administrácie, údaje hráča.
python3 -I tools/skusky/prechod.py /priečinok/s/wordpressom /priečinok/so/staršou/hrou
WordPress a databáza ako pri peniaze.py, databáza `skuska` sa celá vymaže. Do minúty."""
import http.cookiejar, os, re, shutil, signal, subprocess, sys, time, urllib.error, urllib.parse, urllib.request
from pathlib import Path
R = Path(os.environ.get('HRA') or Path(__file__).resolve().parents[2]).resolve(); WP = Path(sys.argv[1]).resolve(); STARA = Path(sys.argv[2]).resolve(); P = WP / 'wp-content/plugins/my-trains'; PORT = int(os.environ.get('PORT', 8196)); DB = os.environ.get('DB', 'skuska'); U = f'http://127.0.0.1:{PORT}/'; zle = 0
def sql(q): return subprocess.run(['mariadb', '-uskuska', '-pskuska', '-N', DB, '-e', q], check=True, capture_output=True, text=True).stdout.strip()
def ok(n, v, x=''):
    global zle; zle += not v; print('ok   ' if v else 'ZLE  ', n, x, flush=True)
def php(k): return subprocess.run(['php', '-r', "$_SERVER['HTTP_HOST']='x';require $argv[1].'/wp-load.php';" + k, str(WP)], check=True, capture_output=True, text=True).stdout.strip()
def hra(z, v):
    shutil.rmtree(P, ignore_errors=True); P.mkdir(parents=True); f = P / 'my-trains.php'; f.write_text(re.sub(r"(MYTN_VERSION = ')[^']+", r'\g<1>' + v, (z / 'my-trains.php').read_text())); [(P / x).symlink_to(z / x) for x in ('includes', 'data', 'assets')]
def tab(): return {t: sorted(re.sub(r'\s+', ' ', x).strip() for x in sql(f'SHOW COLUMNS FROM {t}').split('\n')) + sorted(' '.join(x.split('\t')[1:5]) for x in sql(f'SHOW INDEX FROM {t}').split('\n') if x) for t in sql("SHOW TABLES LIKE 'wp\\_mytn%'").split()}
def nova(): sql('DROP DATABASE IF EXISTS ' + DB + '; CREATE DATABASE ' + DB + ' CHARACTER SET utf8mb4'); subprocess.run(['php', '-r', "define('WP_INSTALLING',true);$_SERVER['HTTP_HOST']='x';require $argv[1].'/wp-load.php';require ABSPATH.'wp-admin/includes/upgrade.php';wp_install('Skuska','spravca','a@example.com',true,'','skuska');update_option('active_plugins',array('my-trains/my-trains.php'));", str(WP)], check=True, capture_output=True); [php('mytn_nova_verzia();') for _ in range(9)]
shutil.rmtree(WP / 'wp-content/mu-plugins', ignore_errors=True)
(WP / 'wp-config.php').write_text(f"<?php define('DB_NAME','{DB}');define('DB_USER','skuska');define('DB_PASSWORD','skuska');define('DB_HOST','localhost:/run/mysqld/mysqld.sock');define('DB_CHARSET','utf8mb4');define('DB_COLLATE','');define('AUTH_SALT','a');define('AUTH_KEY','b');define('WP_HOME','http://127.0.0.1:{PORT}');define('WP_SITEURL',WP_HOME);define('DISABLE_WP_CRON',true);define('WP_HTTP_BLOCK_EXTERNAL',true);define('WP_DEBUG',true);define('WP_DEBUG_DISPLAY',false);define('WP_DEBUG_LOG',ABSPATH.'chyby.log');$table_prefix='wp_';if(!defined('ABSPATH'))define('ABSPATH',__DIR__.'/');require ABSPATH.'wp-settings.php';")
MIS = '$c=mytn_misie_moje();foreach(array("hlavne","bocne") as $k){foreach((array)($c[$k]??array()) as $i=>$m){echo $k," ",$i," ",md5(json_encode($m)),"\n";}}'; misie = lambda: dict(l.rsplit(' ', 1) for l in php(MIS).split('\n') if ' ' in l)
hra(R, '9.0.1'); nova(); cista = tab(); misc = misie()
hra(STARA, '9.0.0'); nova(); stara = tab(); php("$i=wp_insert_user(array('user_login'=>'h2','user_pass'=>'skuska','user_email'=>'h2@example.com','display_name'=>'Skúšobný'));mytn_profil_zaloz($i);mytn_na_ucet($i,50000,'spravca','x');"); pen = sql('SELECT user_id, peniaze FROM wp_mytn_profil')
# bane a silá mali do 0.619 len jedného majiteľa: po výmene kľúča mu všetko ostane a to isté môže mať aj druhý hráč
MAJ = {'wp_mytn_bane': ('bana', 'hodrusa'), 'wp_mytn_sypky': ('st', 'Leopoldov')}; [sql(f"INSERT INTO {t} ({k}, user_id, plat, cas, od, zar, vlaky) VALUES ('{v}', 2, 50000, 1700000000, 1700000100, 7200, 4)") for t, (k, v) in MAJ.items()]; sql("INSERT INTO wp_mytn_sypky_jazdy (misia, st, user_id, kto, cas, eur) VALUES (11, 'Leopoldov', 2, 5, 1700000200, 1600)")
majetok = lambda: [sql(f'SELECT * FROM {t} WHERE user_id = 2') for t in (*MAJ, 'wp_mytn_sypky_jazdy')]; majp = majetok()
LOG = WP / 'chyby.log'; LOG.unlink(missing_ok=True); hra(R, '9.0.2')
srv = subprocess.Popen(['php', '-d', 'serialize_precision=100', '-S', f'127.0.0.1:{PORT}', '-t', str(WP)], env={**os.environ, 'PHP_CLI_SERVER_WORKERS': '4'}, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True); time.sleep(1)
o = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(http.cookiejar.CookieJar()))
def f(u, d=None):
    try: r = o.open(U + u, urllib.parse.urlencode(d).encode() if d else None, timeout=90); return r.status, r.read().decode()
    except urllib.error.HTTPError as e: return e.code, e.read().decode()
    except urllib.error.URLError: return 302, 'inam'  # presmerovanie na https adresu hry (Map editor), tu na nej nič nebeží
try:
    for _ in range(6): s = f('index.php?rest_route=/my-trains/v1/verzia')[0]
    ok('server po výmene odpovedá', s == 200, s); po = tab()
    ok('doterajší majitelia baní a síl o nič neprišli', all(majp) and majetok() == majp, majetok())
    for t, (k, v) in MAJ.items(): sql(f"INSERT IGNORE INTO {t} ({k}, user_id) VALUES ('{v}', 77)"); ok(f'{t}: to isté môže mať aj druhý hráč', sql(f"SELECT COUNT(*) FROM {t} WHERE {k} = '{v}'") == '2'); sql(f'DELETE FROM {t} WHERE user_id = 77')
    ok('nové tabuľky sú založené', set(cista) <= set(po), sorted(set(cista) - set(stara))); ok('stĺpce a indexy sú ako pri čistej inštalácii', all(po.get(t) == cista[t] for t in cista), [(t, sorted(set(cista[t]) ^ set(po.get(t, [])))) for t in cista if po.get(t) != cista[t]])
    m = misie(); chyba = sorted(set(misc) - set(m)); ok(f'všetky misie novej verzie sú v ponuke ({len(misc)})', not chyba, chyba[:40]); ine = sorted(k for k in misc if k in m and m[k] != misc[k]); ok('misie majú rovnaké údaje ako pri čistej inštalácii', not ine, (len(ine), ine[:40])); print('      misie navyše zo staršej verzie:', sorted(set(m) - set(misc))[:20])
    ok('peniaze hráčov ostali', sql('SELECT user_id, peniaze FROM wp_mytn_profil') == pen and '50000' in pen or '150000' in pen, pen); f('wp-login.php'); f('wp-login.php', dict(log='spravca', pwd='skuska', testcookie=1)); s, h = f('wp-admin/admin.php?page=my-trains')
    L = sorted(set(re.findall(r'page=(my-trains[\w-]*)', h))); Z = []; print('      stránky administrácie:', len(L))
    for p in L:
        s, h = f('wp-admin/admin.php?page=' + p)
        if h == 'inam': print('      presmeruje:', p); continue
        if s != 200 or '</html>' not in h or re.search(r'Fatal error|critical error|kritick[áé]', h): Z.append((p, s))
    ok('všetky stránky administrácie sa otvoria celé', len(L) > 10 and not Z, Z); s, h = f('trains/'); ok('hra sa otvorí', s == 200 and 'MYTN_CONFIG' in h, s); s, h = f('trains/editor'); ok('Map editor sa otvorí', s == 200 and 'MYTN_CONFIG' in h, s)
    n = urllib.request.build_opener(); NN = lambda u: next(((r.status, r.read().decode()) for r in [n.open(U + u, timeout=60)]), None)
    def F(u):
        try: return NN(u)
        except urllib.error.HTTPError as e: return e.code, e.read().decode()
    s, h = F('trains/novinky'); K = sorted(set(re.findall(r'/novinky/([a-z0-9-]+)"', h))); ok('novinky bez prihlásenia', s == 200 and '</html>' in h and len(K) > 3, (s, len(K), len(h)))
    Z = [(k, x[0]) for k in K for x in [F('trains/novinky/' + k)] if x[0] != 200 or '</html>' not in x[1]]; ok('každý článok sa otvorí', not Z, Z)
    ok('neznámy článok je 404', F('trains/novinky/taky-nie-je')[0] == 404, F('trains/novinky/taky-nie-je')[0]); [print('      vstup', q, F('index.php?rest_route=/my-trains/v1/noviny' + q)[0], F('index.php?rest_route=/my-trains/v1/noviny' + q)[1][:140]) for q in ('', '&co=web', '&co=sk', '&co=trasa', '&co=trasa&st=0,40,113', '&co=trasa&st=-1,99999,abc,1e3', '&co[]=web', '&co=trasa&st[]=1', '&co=trasa&st[a][b]=1', "&co=trasa&st=1'%20OR%201=1", '&co=trasa&st=' + '9' * 5000, '&co=%00web', '&co=trasa&st=%D9%A1')]
    nac = php("echo wp_json_encode(array_values(array_diff(preg_grep('/^(admin.*|roadmap)[.]php$/',array_map('basename',glob(MYTN_DIR.'includes/*.php')),PREG_GREP_INVERT),array_map('basename',get_included_files()))));"); ok('každý súbor v includes sa načíta', nac == '[]', nac)
finally: os.killpg(srv.pid, signal.SIGKILL)
c = LOG.read_text() if LOG.exists() else ''; c = sorted(set(x for x in re.findall(r'(?:PHP|WordPress database error).{0,300}', c) if 'wordpress.org' not in x)); ok('bez chýb PHP a databázy', not c, c); print('Nesedí: %d' % zle if zle else 'Všetko sedí'); sys.exit(1 if zle else 0)
