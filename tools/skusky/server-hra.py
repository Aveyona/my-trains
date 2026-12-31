#!/usr/bin/env python3
"""Hra v prehliadači s prihláseným hráčom na skutočnom WordPresse a MariaDB: depo (Kúpiť, Uložiť, Opraviť, Predať), pozemok, podiel, sýpka a odmena za posun.
python3 -I tools/skusky/server-hra.py /priečinok/s/wordpressom [priečinok na obrázky]
SKUSKA=letiska-dvaja.mjs spustí na tom istom serveri inú skúšku (misia Hmla nad Tatrami s dvomi hráčmi).
Priečinok a databáza ako pri peniaze.py, databáza `skuska` sa celá vymaže. Treba node, playwright, zostavenú hru a CHROME = cesta k prehliadaču. Asi 3 minúty.
PORT a DB (názov databázy) = druhá skúška naraz.
STARA=/staršia/verzia: účty, peniaze a výcvik vzniknú v staršej verzii, potom sa doplnok vymení za HRA ako na webe."""
import concurrent.futures as cf, http.cookiejar, os, re, shutil, signal, subprocess, sys, time, urllib.error, urllib.parse, urllib.request
from pathlib import Path
R = Path(os.environ.get('HRA') or Path(__file__).resolve().parents[2]).resolve(); TU = Path(__file__).resolve().parent; WP = Path(sys.argv[1]).resolve(); OBR = sys.argv[2] if len(sys.argv) > 2 else ''  # HRA = iná kópia hry, napr. staršia vetva
P = WP / 'wp-content/plugins/my-trains'; PORT = int(os.environ.get('PORT', 8197)); DB = os.environ.get('DB', 'skuska'); U = f'http://127.0.0.1:{PORT}/'; MU = WP / 'wp-content/mu-plugins'
def sql(q): return subprocess.run(['mariadb', '-uskuska', '-pskuska', '-N', DB, '-e', q], check=True, capture_output=True, text=True).stdout.strip()
def php(k): return subprocess.run(['php', '-r', "$_SERVER['HTTP_HOST']='x';require $argv[1].'/wp-load.php';" + k, str(WP)], check=True, capture_output=True, text=True).stdout.strip()
subprocess.run(['mariadb', '-uskuska', '-pskuska', '-e', f'DROP DATABASE IF EXISTS {DB}; CREATE DATABASE {DB} CHARACTER SET utf8mb4'], check=True); shutil.rmtree(P, ignore_errors=True); P.mkdir(parents=True); shutil.rmtree(MU, ignore_errors=True); MU.mkdir()
ZAK = Path(os.environ.get('STARA') or R).resolve(); shutil.copy(ZAK / 'my-trains.php', P); [(P / x).symlink_to(ZAK / x) for x in ('includes', 'data', 'assets')]
(WP / 'wp-config.php').write_text(f"<?php define('DB_NAME','{DB}');define('DB_USER','skuska');define('DB_PASSWORD','skuska');define('DB_HOST','localhost:/run/mysqld/mysqld.sock');define('DB_CHARSET','utf8mb4');define('DB_COLLATE','');define('AUTH_SALT','a');define('AUTH_KEY','b');define('WP_HOME','http://127.0.0.1:{PORT}');define('WP_SITEURL',WP_HOME);define('DISABLE_WP_CRON',true);define('WP_HTTP_BLOCK_EXTERNAL',true);define('WP_DEBUG',true);define('WP_DEBUG_DISPLAY',false);define('WP_DEBUG_LOG',ABSPATH.'chyby.log');$table_prefix='wp_';if(!defined('ABSPATH'))define('ABSPATH',__DIR__.'/');require ABSPATH.'wp-settings.php';")
(WP / 'chyby.log').unlink(missing_ok=True)
subprocess.run(['php', '-r', "define('WP_INSTALLING',true);$_SERVER['HTTP_HOST']='x';require $argv[1].'/wp-load.php';require ABSPATH.'wp-admin/includes/upgrade.php';wp_install('Skuska','spravca','a@example.com',true,'','skuska');update_option('active_plugins',array('my-trains/my-trains.php'));update_user_meta(1,'locale','');", str(WP)], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
php('for($i=0;$i<9;$i++){mytn_nova_verzia();}' + ''.join(f"wp_insert_user(array('user_login'=>'h{i}','user_pass'=>'skuska','user_email'=>'h{i}@example.com','display_name'=>'{m}'));" for i, m in enumerate(['Rýchly Jožo', 'Zuzka Výhybka', 'Peťo Parný', 'Miro Brzdič', 'Danka z Trnavy'], 2)))
import socket
with socket.socket() as _q:
    if _q.connect_ex(('127.0.0.1', PORT)) == 0: sys.exit(f'Port {PORT} drží starý server z prerušenej skúšky, podával by starú verziu. Najprv ho ukonči: pkill -f 127.0.0.1:{PORT}')
srv = subprocess.Popen(['php', '-d', 'serialize_precision=100', '-S', f'127.0.0.1:{PORT}', '-t', str(WP)], env={**os.environ, 'PHP_CLI_SERVER_WORKERS': '14'}, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True); time.sleep(1)
php('mytn_profil_zaloz(2);mytn_na_ucet(2,95000000,"spravca","x");')
php('$s=mytn_vycvik(2);$s["ok"]=time()*1000;update_user_meta(2,MYTN_VY_KURZY["r"][1],wp_slash(wp_json_encode($s)));')  # preukaz, bez neho server posun nedovolí
if ZAK != R:
    print('      zamknuté v staršej verzii:', php('''global $wpdb;$T=(int)round(microtime(true)*1000);$ver='?ver='.filemtime(MYTN_DIR.'assets/siet/index.json');$b=mytn_bocne();$k=array_values(array_filter($b['k'],fn($k)=>$k[3]>120))[0];$x=19.3;$y=49.08;
$ja=array('e'=>$k[0],'s'=>40,'d'=>1,'x'=>$x,'y'=>$y,'P'=>array(array($k[0],1)),'voz'=>array('R754'),'v'=>0);$wpdb->replace($wpdb->prefix.'mytn_hraci',array('user_id'=>2,'rezim'=>'online','cas'=>$T,'data'=>wp_json_encode($ja)));
$r=mytn_zam_rest(2,array('akcia'=>'zamkni','ver'=>$ver,'d'=>$ja,'jazda'=>array('rus'=>'754','voz'=>array(),'cp'=>null,'ver'=>$ver,'geo'=>array(array($x,$y)))+$ja),$T);echo is_wp_error($r)?'vlak ZLE '.$r->get_error_message():'vlak ok';
$a=mytn_autozam_rest(2,array('akcia'=>'autozamkni','x'=>19.3095,'y'=>49.0796,'a'=>1,'k'=>5,'c'=>255),$T);echo is_wp_error($a)?', auto ZLE '.$a->get_error_message():', auto ok '.get_user_meta(2,'mytn_autozam',true);$wpdb->delete($wpdb->prefix.'mytn_hraci',array('user_id'=>2));'''), flush=True)
    for x in ('includes', 'data', 'assets'): (P / x).unlink(); (P / x).symlink_to(R / x)
    shutil.copy(R / 'my-trains.php', P); time.sleep(3); print('      doplnok vymenený', re.search("Version: (.*)", (ZAK / 'my-trains.php').read_text())[1], 'za', re.search("Version: (.*)", (R / 'my-trains.php').read_text())[1], flush=True)
if OBR: Path(OBR).mkdir(parents=True, exist_ok=True)
try: k = subprocess.run(['node', str(TU / os.environ.get('SKUSKA', 'server-hra.mjs')), U, OBR], env={**os.environ, 'WPD': str(WP)}).returncode
finally: os.killpg(srv.pid, signal.SIGKILL)
c = WP / 'chyby.log'; c = c.read_text() if c.exists() else ''; c = sorted(set(x for x in re.findall(r'(?:PHP|WordPress database error).{0,250}', c) if 'wordpress.org' not in x)); print('ZLE   chyby PHP: ' + ' | '.join(c) if c else 'ok    bez chýb PHP a databázy')
print('Nesedí' if k or c else 'Všetko sedí'); sys.exit(1 if k or c else 0)
