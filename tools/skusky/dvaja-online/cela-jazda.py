#!/usr/bin/env python3
"""Celá jazda jedného hráča na skutočnom WordPresse a MariaDB s odmenou: vlastný vlak podľa plánu so zastávkami alebo voda z kúpeľov Korytnica.
python3 -I tools/skusky/dvaja-online/cela-jazda.py /priečinok/s/wordpressom plan|voda|hlev1 [priečinok na obrázky]   ZAC, CEZ (stanice oddelené čiarkou), CIEL, PORT, HRA, LIMIT v sekundách
POSUN = sekundy k dnešnému času, napríklad -600 (zopakovanie jazdy z webu s tými istými vlakmi z poriadku). Zrýchlený čas ako fanusikovia-dvaja.py. VYMEN=/nová/verzia vymení doplnok minútu po začiatku misie (hráč dohrá starou stránkou na novom serveri), HRA je vtedy stará verzia. Treba node, playwright, zostavenú hru, mariadb-server a balík faketime."""
import json, os, re, shutil, signal, subprocess, sys, tempfile, threading, time
from pathlib import Path
R = Path(os.environ.get('HRA') or Path(__file__).resolve().parents[3]).resolve(); M = sys.argv[2]; TU = Path(__file__).resolve().parent; OBR = sys.argv[3] if len(sys.argv) > 3 else ''; D = Path(tempfile.mkdtemp(prefix='mytn-fan-')); W = D / 'w'; S = D / 's'; CAS = D / 'cas'; PORT = int(os.environ.get('PORT', 8293))
FT = next(iter(Path('/usr/lib').rglob('libfaketimeMT.so.1')), None); assert FT, 'chýba balík faketime'
ja = subprocess.run(['id', '-un'], capture_output=True, text=True).stdout.strip(); shutil.copytree(sys.argv[1], W)
for f in ('database', 'mu-plugins', 'db.php', 'plugins/my-trains'):
    q = W / 'wp-content' / f; shutil.rmtree(q) if q.is_dir() and not q.is_symlink() else q.unlink(missing_ok=True)
P = W / 'wp-content/plugins/my-trains'; P.mkdir(parents=True); shutil.copy(R / 'my-trains.php', P); [(P / x).symlink_to(R / x) for x in ('includes', 'data', 'assets')]
def sql(q, db='wp'): return subprocess.run(['mariadb', '--default-character-set=utf8mb4', '-S', str(S), '-N', '-B', *([db] if db else []), '-e', q], check=True, capture_output=True, text=True).stdout.strip()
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
    php('for($i=0;$i<9;$i++){mytn_nova_verzia();}foreach(array(2=>"Jana",3=>"Peter") as $i=>$m){wp_insert_user(array("user_login"=>"h$i","user_pass"=>"skuska","user_email"=>"h$i@example.com","display_name"=>$m));mytn_profil_zaloz($i);mytn_na_ucet($i,5000000,"spravca","x","x$i");mytn_pripis($i,3000,0,0,false,"rychlik",false);$s=mytn_vycvik($i);$s["ok"]=time()*1000;mytn_vycvik_uloz($i,$s);}foreach(array("bratislava","kosice","poprad") as $l){$wpdb->insert(mytn_let_tab(),array("letisko"=>$l,"user_id"=>2,"cas"=>1));}')
    for i, q in enumerate(filter(None, os.environ.get('PODIEL', '').split(','))): sql(f"INSERT INTO wp_mytn_podiely (st, c, user_id, cas) VALUES ('{q}', {i + 1}, 2, 1); INSERT INTO wp_mytn_pod_vstupy (st, user_id, cas) VALUES ('{q}', 2, 1)")  # misie odomknuté podielom v stanici
    if os.environ.get('PODIEL'): print('odomknuté', php('wp_set_current_user(2);echo mytn_podiel_ma(2,"Čierny Balog")?1:0," ",mytn_karci_preco(2,"hkarci1")," ",count(mytn_misie_cfg()["hlavne"]);'), sql('SELECT st,c,user_id FROM wp_mytn_podiely'))
    if os.environ.get('PRIPRAV'): print('príprava', php('$t=(int)round(microtime(true)*1000);' + os.environ['PRIPRAV'] + 'echo $wpdb->last_error;'))  # PHP pred jazdou, napríklad kúpená elektráreň
    CAS.write_text('%+d\n' % int(os.environ.get('POSUN') or 0)); srv = subprocess.Popen(['php', '-d', 'serialize_precision=100', '-S', f'127.0.0.1:{PORT}', '-t', str(W)], env={**os.environ, 'PHP_CLI_SERVER_WORKERS': '6', 'TZ': 'UTC', 'LD_PRELOAD': str(FT), 'FAKETIME_TIMESTAMP_FILE': str(CAS), 'FAKETIME_NO_CACHE': '1', 'FAKETIME_DONT_FAKE_MONOTONIC': '1'}, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True); time.sleep(1)
    if OBR: Path(OBR).mkdir(parents=True, exist_ok=True)
    if os.environ.get('VYMEN'):
        def vymen(N=Path(os.environ['VYMEN']).resolve()):
            while sql('SELECT COUNT(*) FROM wp_mytn_misie') == '0': time.sleep(2)
            time.sleep(60)
            for x in ('includes', 'data', 'assets'): (P / 'nove').symlink_to(N / x); (P / 'nove').replace(P / x)
            shutil.copy(N / 'my-trains.php', P / 'nove'); (P / 'nove').replace(P / 'my-trains.php'); print('      doplnok vymenený na', N, 'verzia', re.search(r"MYTN_VERSION = '([^']+)", (P / 'my-trains.php').read_text())[1], 'misia', sql('SELECT id, druh, stav FROM wp_mytn_misie'), flush=True)
        threading.Thread(target=vymen, daemon=True).start()
    k = subprocess.run(['node', str(TU / os.environ.get('SKRIPT', 'cela-jazda.mjs')), f'http://127.0.0.1:{PORT}/', str(CAS), OBR], env={**os.environ, 'REZIM': M}).returncode
    if M != 'nehoda' and not k and sql("SELECT stav FROM wp_mytn_misie ORDER BY id DESC LIMIT 1") != 'hotova': k = 1; print('ZLE   misia nie je zapísaná ako hotová, odmena sa nepripísala')
    print('pohyby', sql("SELECT user_id, druh, suma, popis FROM wp_mytn_pohyby ORDER BY id").replace('\n', ' | ')[-900:]); print('misie', sql("SELECT id, druh, km, peniaze, xp, stav, trasa FROM wp_mytn_misie"))
finally:
    if srv: os.killpg(srv.pid, signal.SIGKILL)
    db.terminate(); db.wait()
c = D / 'chyby.log'; c = c.read_text() if c.exists() else ''; c = sorted(set(x for x in re.findall(r'(?:PHP|WordPress database error).{0,250}', c) if 'wordpress.org' not in x)); print('ZLE   chyby PHP: ' + ' | '.join(c)[:1500] if c else 'ok    bez chýb PHP a databázy')
shutil.rmtree(D, ignore_errors=True); print('Nesedí' if k or c else 'Všetko sedí'); sys.exit(1 if k or c else 0)
