#!/usr/bin/env python3
"""Celá misia pre dvoch na skutočnom WordPresse a MariaDB, dve okná hry, pomocník nastúpi do vlaku: ľubovoľná okrem Karčiho: vozmajster (hmik4 až hmik6, hzvo5, hcie5, hcad4), veterinár (hfarma4 až hfarma9), strážca zlata (hzlato4 až hzlato6, hcban1 až hcban3), usporiadateľ (hfut5), pomocník z Handlovej (hhan4, hhan5).
Druhý hráč chodí vlastnou postavou (src/pomocnik-hrac.js) za žltou šípkou a vodič ho musí vidieť.
python3 -I tools/skusky/dvaja-online/misia-dvaja.py /priečinok/s/wordpressom hcad4 [priečinok na obrázky]   PORT=8293, HRA=iná kópia hry, LIMIT=1500 sekúnd
Zrýchlený spoločný čas ako fanusikovia-dvaja.py. Treba node, playwright, zostavenú hru, mariadb-server a balík faketime."""
import json, os, re, shutil, signal, subprocess, sys, tempfile, time
from pathlib import Path
R = Path(os.environ.get('HRA') or Path(__file__).resolve().parents[3]).resolve(); M = sys.argv[2]; Q = next(h[M] for f in (R / 'data').glob('misie-*.json') if M in (h := json.loads(f.read_text()).get('hlavne') or {})); TU = Path(__file__).resolve().parent; ROLA, ROLAT = next((r, t) for z, r, t in (('hfarma', 'veterinar', 'veterin'), ('hzlato', 'strazca', 'strážc'), ('hcban', 'strazca', 'strážc'), ('hfut', 'usporiadatel', 'usporiadat'), ('hhan', 'tunelar', 'Handlov'), ('h', 'vozmajster', 'vozmajst')) if M.startswith(z)); OBR = sys.argv[3] if len(sys.argv) > 3 else ''; D = Path(tempfile.mkdtemp(prefix='mytn-fan-')); W = D / 'w'; S = D / 's'; CAS = D / 'cas'; PORT = int(os.environ.get('PORT', 8293))
FT = next(iter(Path('/usr/lib').rglob('libfaketimeMT.so.1')), None); assert FT, 'chýba balík faketime'
ja = subprocess.run(['id', '-un'], capture_output=True, text=True).stdout.strip(); shutil.copytree(sys.argv[1], W)
for f in ('database', 'mu-plugins', 'db.php', 'plugins/my-trains'):
    q = W / 'wp-content' / f; shutil.rmtree(q) if q.is_dir() and not q.is_symlink() else q.unlink(missing_ok=True)
P = W / 'wp-content/plugins/my-trains'; P.mkdir(parents=True); shutil.copy(R / 'my-trains.php', P); [(P / x).symlink_to(R / x) for x in ('includes', 'data', 'assets')]
def sql(q, db='wp'): return subprocess.run(['mariadb', '-S', str(S), '-N', '-B', *([db] if db else []), '-e', q], check=True, capture_output=True, text=True).stdout.strip()
def php(k):
    r = subprocess.run(['php', '-r', "$_SERVER['HTTP_HOST']='x';require $argv[1].'/wp-load.php';" + k, str(W)], capture_output=True, text=True); assert r.returncode == 0, (r.stdout + r.stderr)[-800:]; return r.stdout.strip()
subprocess.run(['mariadb-install-db', '--no-defaults', f'--datadir={D}/db', '--auth-root-authentication-method=socket', f'--user={ja}'], capture_output=True, check=True)
db = subprocess.Popen(['mariadbd', '--no-defaults', f'--datadir={D}/db', f'--socket={S}', '--skip-networking', f'--user={ja}', f'--pid-file={D}/pid'], stderr=open(D / 'db.log', 'w')); srv = None; k = 1
try:
    for _ in range(100):
        if subprocess.run(['mariadb', '-S', str(S), '-e', 'SELECT 1'], capture_output=True).returncode == 0: break
        time.sleep(0.2)
    sql('CREATE DATABASE wp CHARACTER SET utf8mb4', '')
    (W / 'wp-config.php').write_text(f"<?php define('DB_NAME','wp');define('DB_USER','{ja}');define('DB_PASSWORD','');define('DB_HOST','localhost:{S}');define('DB_CHARSET','utf8mb4');define('DB_COLLATE','');define('AUTH_SALT','a');define('AUTH_KEY','b');define('WP_HOME','http://127.0.0.1:{PORT}');define('WP_SITEURL',WP_HOME);define('DISABLE_WP_CRON',true);define('WP_HTTP_BLOCK_EXTERNAL',true);define('WP_DEBUG',true);define('WP_DEBUG_DISPLAY',false);define('WP_DEBUG_LOG','{D}/chyby.log');$table_prefix='wp_';if(!defined('ABSPATH'))define('ABSPATH',__DIR__.'/');require ABSPATH.'wp-settings.php';")
    subprocess.run(['php', '-r', "define('WP_INSTALLING',true);$_SERVER['HTTP_HOST']='x';require $argv[1].'/wp-load.php';require ABSPATH.'wp-admin/includes/upgrade.php';wp_install('Skuska','spravca','a@example.com',true,'','skuska');update_option('active_plugins',array('my-trains/my-trains.php'));", str(W)], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    php('for($i=0;$i<9;$i++){mytn_nova_verzia();}foreach(array(2=>"Jana",3=>"Peter") as $i=>$m){wp_insert_user(array("user_login"=>"h$i","user_pass"=>"skuska","user_email"=>"h$i@example.com","display_name"=>$m));mytn_profil_zaloz($i);mytn_na_ucet($i,5000000,"spravca","x","x$i");$s=mytn_vycvik($i);$s["ok"]=time()*1000;mytn_vycvik_uloz($i,$s);}$wpdb->insert($wpdb->prefix."mytn_podiely",array("st"=>"%s","c"=>1,"user_id"=>2,"cas"=>1));' % Q['zac'] + 'if(function_exists("mytn_mj_vazby"))foreach(mytn_mj_vazby()["%s"]??array() as $q){$r="rdepo"===$q["druh"];$wpdb->insert($r?mytn_rdp_tab():mytn_prm_tab(),array($r?"rdepo":"podnik"=>$q["id"],"user_id"=>(int)(getenv("AREAL")?:2),"plat"=>1,"cas"=>1));}' % M + {'zlat': '$wpdb->insert($wpdb->prefix."mytn_podiely",array("st"=>"Kremnica","c"=>2,"user_id"=>2,"cas"=>1));for($c=3;$c<60;$c++)$wpdb->insert($wpdb->prefix."mytn_podiely",array("st"=>"Kremnica","c"=>$c,"user_id"=>2,"cas"=>1));', 'farm': 'foreach(array_keys(MYTN_FARMY) as $f)$wpdb->insert(mytn_far_tab(),array("user_id"=>2,"farma"=>$f,"plat"=>1,"cas"=>1,"hotove"=>7));', 'han': 'update_user_meta(2,"mytn_handlova",MYTN_HANDLOVA);', 'fut': '$wpdb->insert(mytn_sta_tab(),array("stadion"=>"kosice","user_id"=>2,"plat"=>1,"cas"=>1));'}.get(next((z for z in ('zlat', 'farm', 'han', 'fut') if M.startswith('h' + z)), ''), ''))
    CAS.write_text('+0\n'); srv = subprocess.Popen(['php', '-d', 'serialize_precision=100', '-S', f'127.0.0.1:{PORT}', '-t', str(W)], env={**os.environ, 'PHP_CLI_SERVER_WORKERS': '6', 'TZ': 'UTC', 'LD_PRELOAD': str(FT), 'FAKETIME_TIMESTAMP_FILE': str(CAS), 'FAKETIME_NO_CACHE': '1', 'FAKETIME_DONT_FAKE_MONOTONIC': '1'}, stdout=subprocess.DEVNULL, stderr=open(D / 'php.log', 'w'), start_new_session=True); time.sleep(1)
    if OBR: Path(OBR).mkdir(parents=True, exist_ok=True)
    k = subprocess.run(['node', str(TU / 'misia-dvaja.mjs'), f'http://127.0.0.1:{PORT}/', str(CAS), OBR], env={**os.environ, 'MISIA': M, 'ZAC': Q['zac'], 'NAZOV': Q['nazov'], 'TYP': 'nakladny' if Q['druh'] == 'naklad' else 'osobny', 'ROLA': ROLA, 'ROLAT': ROLAT}).returncode
    print('pohyby', sql("SELECT user_id, druh, suma, popis FROM wp_mytn_pohyby ORDER BY id").replace('\n', ' | ')[-900:]); print('splnené', sql("SELECT user_id, meta_key, LEFT(meta_value, 200) FROM wp_usermeta WHERE meta_key IN ('mytn_cadca','mytn_cierna','mytn_fan','mytn_handlova')")); print('misie', sql("SELECT user_id, stav, peniaze, xp FROM wp_mytn_misie"))
finally:
    if srv: os.killpg(srv.pid, signal.SIGKILL)
    db.terminate(); db.wait()
c = D / 'chyby.log'; c = c.read_text() if c.exists() else ''; c = sorted(set(x for x in re.findall(r'(?:PHP|WordPress database error).{0,250}', c) if 'wordpress.org' not in x)); print('ZLE   chyby PHP: ' + ' | '.join(c)[:1500] if c else 'ok    bez chýb PHP a databázy')
shutil.rmtree(D, ignore_errors=True); print('Nesedí' if k or c else 'Všetko sedí'); sys.exit(1 if k or c else 0)
