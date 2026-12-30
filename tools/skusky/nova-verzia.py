#!/usr/bin/env python3
"""Prechod na novú verziu na skutočnom WordPresse a MariaDB: veľa požiadaviek naraz, pád uprostred, zmenené a ručne upravené stanice.
python3 -I tools/skusky/nova-verzia.py /priečinok/s/wordpressom [stanice.php]   (druhý údaj: vyskúšať iný súbor includes/stanice.php, napríklad starý)
Priečinok má byť čistý rozbalený WordPress len na skúšky, databáza `skuska` (používateľ aj heslo `skuska`, socket /run/mysqld/mysqld.sock) sa celá vymaže. Do minúty."""
import concurrent.futures as cf, json, os, re, shutil, signal, subprocess, sys, time, urllib.request
from pathlib import Path
R = Path(__file__).resolve().parents[2]; WP = Path(sys.argv[1]).resolve(); INY = sys.argv[2] if len(sys.argv) > 2 else None
P = WP / 'wp-content/plugins/my-trains'; LOG = WP / 'skuska.log'; PAD = WP / 'skuska.pad'; PORT = 8197; U = f'http://127.0.0.1:{PORT}/'; zle = 0
def sql(q): return subprocess.run(['mariadb', '-uskuska', '-pskuska', '-N', 'skuska', '-e', q], check=True, capture_output=True, text=True).stdout.strip()
def ok(n, v, c=True):
    global zle; zle += v != c; print('ok   ' if v == c else 'ZLE  ', n, '' if v == c else f'{v!r} má byť {c!r}', flush=True)
def verzia(v): f = P / 'my-trains.php'; f.write_text(re.sub(r"(MYTN_VERSION = ')[^']+", r'\g<1>' + v, f.read_text())); LOG.write_text('')
def cislo(co): return sum(l.startswith(co) for l in LOG.read_text().splitlines())
def get(u='index.php?rest_route=/my-trains/v1/verzia'):
    t = time.time()
    try: s = urllib.request.urlopen(U + u, timeout=60).status
    except urllib.error.HTTPError as e: s = e.code
    except Exception: s = 0
    return s, time.time() - t
def naraz(n):
    with cf.ThreadPoolExecutor(n) as x: L = list(x.map(lambda _: get(), range(n)))
    T = sorted(t for _, t in L); print(f'      {n} naraz: stredná {T[n // 2]:.2f} s, najdlhšia {T[-1]:.2f} s, zápisov staníc {cislo("zapis")}, kontrol tabuliek {cislo("tabulka")}'); return L, T
sql('DROP DATABASE skuska; CREATE DATABASE skuska CHARACTER SET utf8mb4'); shutil.rmtree(P, ignore_errors=True); P.mkdir(parents=True)
shutil.copy(R / 'my-trains.php', P); shutil.copytree(R / 'includes', P / 'includes'); shutil.copytree(R / 'data', P / 'data'); (P / 'assets').symlink_to(R / 'assets')
if INY: shutil.copy(INY, P / 'includes/stanice.php')
PAD.unlink(missing_ok=True); LOG.write_text(''); (WP / 'wp-content/mu-plugins').mkdir(exist_ok=True)
# každý dotaz trvá o 1 ms dlhšie ako na tomto počítači (databáza hostingu je na sieti); súbor skuska.pad = po toľkých zápisoch staníc požiadavku zabiť
(WP / 'wp-content/mu-plugins/skuska.php').write_text(r"""<?php add_filter( 'query', function ( $q ) { static $n = 0; usleep( 1000 ); $co = preg_match( '/^(INSERT|UPDATE) .{0,9}wp_mytn_stanice/', $q ) ? 'zapis' : ( preg_match( '/^DESCRIBE .?wp_mytn_/', $q ) ? 'tabulka' : '' );
	if ( $co ) { file_put_contents( ABSPATH . 'skuska.log', $co . ' ' . getmypid() . "\n", FILE_APPEND ); if ( 'zapis' === $co && ++$n && is_file( ABSPATH . 'skuska.pad' ) && $n > (int) file_get_contents( ABSPATH . 'skuska.pad' ) ) { posix_kill( getmypid(), 9 ); } } return $q; } );""")
(WP / 'wp-config.php').write_text(f"<?php define('DB_NAME','skuska');define('DB_USER','skuska');define('DB_PASSWORD','skuska');define('DB_HOST','localhost:/run/mysqld/mysqld.sock');define('DB_CHARSET','utf8mb4');define('DB_COLLATE','');define('WP_HOME','http://127.0.0.1:{PORT}');define('WP_SITEURL',WP_HOME);define('DISABLE_WP_CRON',true);define('WP_HTTP_BLOCK_EXTERNAL',true);define('WP_DEBUG',true);define('WP_DEBUG_DISPLAY',false);define('WP_DEBUG_LOG',ABSPATH.'chyby.log');$table_prefix='wp_';if(!defined('ABSPATH'))define('ABSPATH',__DIR__.'/');require ABSPATH.'wp-settings.php';")
(WP / 'chyby.log').unlink(missing_ok=True)
subprocess.run(['php', '-r', "define('WP_INSTALLING',true);$_SERVER['HTTP_HOST']='x';require $argv[1].'/wp-load.php';require ABSPATH.'wp-admin/includes/upgrade.php';wp_install('Skuska','spravca','a@example.com',true,'','skuska');update_option('active_plugins',array('my-trains/my-trains.php'));", str(WP)], check=True, stdout=subprocess.DEVNULL)
srv = subprocess.Popen(['php', '-d', 'opcache.enable=0', '-S', f'127.0.0.1:{PORT}', '-t', str(WP)], env={**os.environ, 'PHP_CLI_SERVER_WORKERS': '14'}, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True); time.sleep(1)
SUB = sorted((P / 'data/stanice').glob('*.json')); N = len({json.loads(f.read_text())['nazov'] for f in SUB}); STAV = "SELECT GROUP_CONCAT(option_value ORDER BY option_name) FROM wp_options WHERE option_name IN ('mytn_db','mytn_db_st')"
def dokonci(v, n=12):
    for i in range(n):
        if sql(STAV) == f'1-{v},1-{v}': return i
        get()
    return -1
def zmen(f, k): d = json.loads(f.read_text()); d['skuska'] = k; f.write_text(json.dumps(d, ensure_ascii=False)); return d['nazov']
try:
    verzia('9.0.0'); L, T = naraz(10); ok('prvé spustenie: všetky odpovedali', {s for s, _ in L}, {200}); dokonci('9.0.0'); ok('všetky stanice uložené', int(sql('SELECT COUNT(*) FROM wp_mytn_stanice')), N); TAB = sql("SHOW TABLES LIKE 'wp_mytn%'"); STR = sql('SELECT nazov, MD5(data) FROM wp_mytn_stanice ORDER BY nazov')
    if INY: verzia('9.0.1'); naraz(10); verzia('9.0.2'); naraz(10); sys.exit()
    verzia('9.0.1'); L, T = naraz(10); ok('nová verzia bez zmeny staníc: všetky odpovedali', {s for s, _ in L}, {200}); ok('žiadny zápis staníc', cislo('zapis'), 0); ok('tabuľky kontrolovala len jedna požiadavka', len(set(LOG.read_text().split('\n')) - {''}), 1); ok('hotovo na jeden raz', sql(STAV), '1-9.0.1,1-9.0.1')
    LOG.write_text(''); get(); ok('potom už nič navyše', LOG.read_text(), '')
    a, b = zmen(SUB[3], 1), zmen(SUB[5], 1); sql(f"UPDATE wp_mytn_stanice SET upravene = 1, data = '{{}}' WHERE nazov = '{b}'; ALTER TABLE wp_mytn_misie DROP COLUMN trasa; DROP TABLE wp_mytn_dni")
    verzia('9.0.2'); naraz(10); dokonci('9.0.2'); ok('uloží sa len zmenená stanica', cislo('zapis'), 1); ok('zmena je v databáze', sql(f"SELECT data LIKE '%skuska%' FROM wp_mytn_stanice WHERE nazov = '{a}'"), '1'); ok('ručná úprava ostala', sql(f"SELECT data FROM wp_mytn_stanice WHERE nazov = '{b}'"), '{}')
    ok('chýbajúca tabuľka aj stĺpec sú doplnené', [sql("SHOW TABLES LIKE 'wp_mytn%'") == TAB, sql("SHOW COLUMNS FROM wp_mytn_misie LIKE 'trasa'") != ''], [True, True])
    for f in SUB: zmen(f, 2)
    PAD.write_text('100'); verzia('9.0.3'); L, _ = naraz(10); ok('pád uprostred: spadla len tá, čo pracovala', sum(s != 200 for s, _ in L) in (1, 2)); PAD.unlink(); s1 = sql(STAV); k = dokonci('9.0.3'); ok('ďalšie požiadavky to dokončia', k >= 0); print('      po páde ostalo', s1, 'a dokončilo to', k, 'požiadaviek'); ok('zapísané sú všetky zmenené stanice', int(sql("SELECT COUNT(*) FROM wp_mytn_stanice WHERE data LIKE '%\"skuska\":2%'")), N - 1)
    c = (WP / 'chyby.log'); c = c.read_text() if c.exists() else ''; ok('bez chýb PHP a databázy pri prechode', sorted(set(re.findall(r'(?:PHP|WordPress database error).{0,170}', c))), [])
finally: os.killpg(srv.pid, signal.SIGKILL); print('Nesedí: %d' % zle if zle else 'Všetko sedí')
sys.exit(1 if zle else 0)
