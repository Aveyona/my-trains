#!/usr/bin/env python3
"""Výmena kľúča tabuliek podnikov (0.615 -> 0.616) na skutočnom WordPresse a MariaDB, kým hráči hrajú: majitelia, jazdy a zárobok musia ostať.
python3 -I prechod-podnik.py /tmp/wp /stará/hra /nová/hra [počet starých jázd, základ 100000]
Súbory sa menia po jednom ako pri nahrávaní na web, my-trains.php posledný. Databáza `skuska` sa celá vymaže. Asi minúta."""
import filecmp, json, os, re, shutil, signal, subprocess, sys, threading, time, urllib.error, urllib.request
from pathlib import Path
WP, STARA, NOVA = (Path(x).resolve() for x in sys.argv[1:4]); N = int((sys.argv[4:] or ['100000'])[0]); P = WP / 'wp-content/plugins/my-trains'; PORT = 8197; zle = 0
def sql(q): return subprocess.run(['mariadb', '-uskuska', '-pskuska', '-N', 'skuska', '-e', q], check=True, capture_output=True, text=True).stdout.strip()
def ok(n, v, x=''):
    global zle; zle += not v; print('ok   ' if v else 'ZLE  ', n, x, flush=True)
def php(k): return subprocess.run(['php', '-r', "$_SERVER['HTTP_HOST']='x';require $argv[1].'/wp-load.php';" + k, str(WP)], check=True, capture_output=True, text=True).stdout.strip()
MU = WP / 'wp-content/mu-plugins'; shutil.rmtree(MU, ignore_errors=True); MU.mkdir(parents=True)
(MU / 'kto.php').write_text("<?php add_filter('determine_current_user',fn($u)=>isset($_SERVER['HTTP_X_KTO'])?(int)$_SERVER['HTTP_X_KTO']:$u,99);")  # len skúšobný WordPress: hráč podľa hlavičky
shutil.rmtree(P, ignore_errors=True); P.mkdir(parents=True); shutil.copy(STARA / 'my-trains.php', P); shutil.copytree(STARA / 'includes', P / 'includes'); shutil.copytree(STARA / 'data', P / 'data'); (P / 'assets').symlink_to(NOVA / 'assets')
sql('DROP DATABASE IF EXISTS skuska; CREATE DATABASE skuska CHARACTER SET utf8mb4')
subprocess.run(['php', '-r', "define('WP_INSTALLING',true);$_SERVER['HTTP_HOST']='x';require $argv[1].'/wp-load.php';require ABSPATH.'wp-admin/includes/upgrade.php';wp_install('Skuska','spravca','a@example.com',true,'','skuska');update_option('active_plugins',array('my-trains/my-trains.php'));", str(WP)], check=True, capture_output=True)
for _ in range(9): php('mytn_nova_verzia();')
php("for($i=2;$i<=9;$i++){wp_insert_user(['user_login'=>\"q$i\",'user_pass'=>'skuska','user_email'=>\"q$i@example.com\"]);mytn_profil_zaloz($i);mytn_na_ucet($i,5000000,'spravca','x');}")
LOG = WP / 'chyby.log'; LOG.unlink(missing_ok=True)
srv = subprocess.Popen(['php', '-d', 'opcache.enable_cli=0', '-S', f'127.0.0.1:{PORT}', '-t', str(WP)], env={**os.environ, 'PHP_CLI_SERVER_WORKERS': '14'}, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True); time.sleep(1)
op = urllib.request.build_opener(urllib.request.ProxyHandler({}))
def f(u, kto=0, d=None):
    try: r = op.open(urllib.request.Request(f'http://127.0.0.1:{PORT}/' + u, json.dumps(d).encode() if d is not None else None, {'Content-Type': 'application/json', **({'X-Kto': str(kto)} if kto else {})}), timeout=60); return r.status, r.read().decode()
    except urllib.error.HTTPError as e: return e.code, e.read().decode()
    except Exception as e: return 0, repr(e)
R = lambda k, d: f('index.php?rest_route=/my-trains/v1/priemysel', k, d)
CENY = json.loads(php('echo json_encode(mytn_prm_nast());')); KUP = {'ladce': 2, 'trnava': 3, 'dstreda': 4, 'haniska': 2}
# jeden odvezený vlak skutočným kódom doplnku, ktorý je práve nahratý; zásoba sa pred jazdou doplní
VLAK = "$m=(object)['id'=>%d];$wpdb->query(\"update {$wpdb->prefix}mytn_priemysel set od=1\");$wpdb->replace($wpdb->prefix.'mytn_hraci',['user_id'=>%d,'rezim'=>'online','cas'=>time()*1000,'data'=>json_encode(['voz'=>['UACS']])]);$i=array_search('UAC',array_values(mytn_prm_data()['voz']));echo json_encode(mytn_prm_odviezol(%d,$m,['pm'=>$i.':ladce,trnava'],true,1000));"
VLAK = VLAK.replace("=>['UACS']", "=>['UAC']")
def vlak(i, kto): return subprocess.run(['php', '-r', "$_SERVER['HTTP_HOST']='x';require $argv[1].'/wp-load.php';" + VLAK % (i, kto, kto), str(WP)], capture_output=True, text=True)
STAV = lambda: {k: sql(q) for k, q in dict(podniky='SELECT podnik,user_id,plat,cas,zar,vlaky FROM wp_mytn_priemysel WHERE user_id<5 ORDER BY 1,2', jazdy="SELECT COUNT(*),SUM(eur),SUM(CRC32(CONCAT_WS(',',misia,podnik,user_id,kto,cas,eur))) FROM wp_mytn_priemysel_jazdy WHERE misia<900000", ucty="SELECT user_id,SUM(suma),COUNT(*) FROM wp_mytn_pohyby WHERE druh='priemysel' AND user_id<5 GROUP BY 1").items()}
try:
    for k, u in KUP.items(): s, h = R(u, {'akcia': 'kup', 'podnik': k, 'cena': CENY['cena_' + k]}); ok(f'0.615: podnik {k} kúpil hráč {u}', s == 200, h[:120] if s != 200 else '')
    s, h = R(5, {'akcia': 'kup', 'podnik': 'ladce', 'cena': CENY['cena_ladce']}); ok('0.615: druhý hráč ten istý podnik nekúpi', s == 409, h[:90])
    for i in range(3): o = vlak(500000 + i, 6); ok('0.615: vlak zaplatil majiteľom', '"ladce"' in o.stdout or 'p"' in o.stdout, (o.stdout + o.stderr)[-200:])
    sql(f"INSERT INTO wp_mytn_priemysel_jazdy (misia,podnik,user_id,kto,cas,eur) SELECT seq, ELT(1+seq%3,'ladce','trnava','dstreda'), 2+seq%3, 7, 1700000000+seq, 100+seq%900 FROM seq_1_to_{N}")
    sql("UPDATE wp_mytn_priemysel p SET zar=(SELECT COALESCE(SUM(eur),0) FROM wp_mytn_priemysel_jazdy j WHERE j.podnik=p.podnik AND j.user_id=p.user_id), vlaky=(SELECT COUNT(*) FROM wp_mytn_priemysel_jazdy j WHERE j.podnik=p.podnik AND j.user_id=p.user_id)")
    pred = STAV(); print('      pred:', pred)
    ide = 1; O = {}; Z = []; V = []
    def beh(n, g):
        while ide: s, h = g(); O.setdefault(n, {}); O[n][s] = O[n].get(s, 0) + 1; (s >= 500 or s == 0 or 'critical' in h) and Z.append((n, s, re.sub(r'<[^>]+>|\s+', ' ', h)[:250]))
    kupc = [0]
    def kup(u):
        s, h = R(u, {'akcia': 'kup', 'podnik': 'ladce', 'cena': CENY['cena_ladce']}); s == 200 and kupc.append(u); time.sleep(.02); return s, h
    L = [('verzia', lambda: f('index.php?rest_route=/my-trains/v1/verzia'))] * 3 + [('stav', lambda: R(2, {'akcia': 'stav'}))] * 2 + [('hra', lambda: f('trains/', 3))] * 2 + [('kup5', lambda: kup(5))] * 2 + [('kup8', lambda: kup(8))]
    def jazdy(z):
        i = z
        while ide: i += 1; V.append((i, vlak(i, 6 if z < 950000 else 9)))
    T = [threading.Thread(target=beh, args=a) for a in L] + [threading.Thread(target=jazdy, args=(z,)) for z in (900000, 950000)]; [t.start() for t in T]; time.sleep(3)
    S = [x.relative_to(NOVA) for d in ('data', 'includes') for x in sorted((NOVA / d).rglob('*')) if x.is_file()]; Q = [x for x in S if not (P / x).exists()] + [x for x in S if (P / x).exists() and not filecmp.cmp(P / x, NOVA / x, False)] + [Path('my-trains.php')]
    if os.environ.get('PORADIE'): Q = [x for x in Path(os.environ['PORADIE']).read_text().split() if not x.startswith('assets/')] # skutočné poradie z tools/vydanie/poradie.py
    for x in Q:
        x, _, ver = str(x).partition('@'); (P / x).parent.mkdir(parents=True, exist_ok=True); shutil.copy(NOVA / x, P / 'n.tmp')
        if ver: import re; t = (P / 'n.tmp').read_text(); (P / 'n.tmp').write_text(re.sub(r"(Version: +|MYTN_VERSION = ')[\d.]+", lambda m: m[1] + ver, t))
        os.replace(P / 'n.tmp', P / x); time.sleep(5 if ver else .06)
    print('      vymenených súborov', len(Q)); t0 = time.time()
    while time.time() - t0 < 30 and 'user_id' not in sql("SHOW INDEX FROM wp_mytn_priemysel_jazdy WHERE Key_name='PRIMARY'"): time.sleep(.1)
    print('      kľúč vymenený do %.1f s' % (time.time() - t0)); time.sleep(5); ide = 0; [t.join() for t in T]
    po = STAV(); print('      po:  ', po); print('      odpovede:', O)
    K = lambda t: sql(f"SELECT GROUP_CONCAT(COLUMN_NAME ORDER BY SEQ_IN_INDEX) FROM information_schema.STATISTICS WHERE TABLE_SCHEMA='skuska' AND TABLE_NAME='{t}' AND INDEX_NAME='PRIMARY'")
    ok('nový kľúč podnikov', K('wp_mytn_priemysel') == 'podnik,user_id', K('wp_mytn_priemysel')); ok('nový kľúč jázd', K('wp_mytn_priemysel_jazdy') == 'misia,podnik,user_id', K('wp_mytn_priemysel_jazdy'))
    a, b = [[r.split('\t') for r in x['podniky'].split('\n')] for x in (pred, po)]
    ok('majitelia, cena a dátum kúpy ostali', [r[:4] for r in a] == [r[:4] for r in b], [r[:3] for r in b]); ok('všetky staré jazdy ostali do posledného čísla', pred['jazdy'] == po['jazdy'], po['jazdy'])
    zl = [(i, o.stderr[-200:]) for i, o in V if o.returncode or 'rror' in o.stderr + o.stdout]; pl = [(i, json.loads(o.stdout or 'null')) for i, o in V if not o.returncode]; ok(f'vlaky počas výmeny: {len(V)}, všetky zaplatili', not zl and all(x and len(x['p']) >= 2 for _, x in pl), (zl[:2], [q for q in pl if not q[1]][:3]))
    x = sql("SELECT p.podnik,p.user_id,p.zar,COALESCE(SUM(j.eur),0),p.vlaky,COUNT(j.misia) FROM wp_mytn_priemysel p LEFT JOIN wp_mytn_priemysel_jazdy j ON j.podnik=p.podnik AND j.user_id=p.user_id GROUP BY 1,2,3,5"); X = [r.split('\t') for r in x.split('\n')]
    ok('zárobok a počet vlakov každého majiteľa sedia s jeho jazdami', all(r[2] == r[3] and r[4] == r[5] for r in X), X)
    x = sql("SELECT j.user_id,SUM(j.eur),(SELECT SUM(suma) FROM wp_mytn_pohyby m WHERE m.user_id=j.user_id AND m.druh='priemysel' AND m.raz LIKE 'priemysel-%') FROM wp_mytn_priemysel_jazdy j WHERE j.misia>=500000 GROUP BY 1"); X = [r.split('\t') for r in x.split('\n')]; ok('peniaze za vlaky prišli na účet presne raz', all(r[1] == r[2] for r in X), X)
    x = sql("SELECT p.user_id,p.peniaze,(SELECT SUM(suma) FROM wp_mytn_pohyby m WHERE m.user_id=p.user_id) FROM wp_mytn_profil p WHERE p.user_id BETWEEN 2 AND 9"); ok('účty sedia s pohybmi', len({int(r.split('\t')[1]) - int(r.split('\t')[2]) for r in x.split('\n')}) == 1, x.replace('\n', ' | '))
    x = sql("SELECT user_id,COUNT(*) FROM wp_mytn_pohyby WHERE suma<0 AND druh='priemysel' AND user_id IN (5,8) GROUP BY 1"); ok('noví dvaja majitelia Ladiec zaplatili práve raz', x.split() == ['5', '1', '8', '1'], (x, kupc[1:]))
    ok('žiadna odpoveď servera nespadla', not Z, (len(Z), Z[:4]))
    s, h = R(2, {'akcia': 'predaj', 'podnik': 'ladce', 'cena': CENY['cena_ladce'] // 2}); ok('pôvodný majiteľ svoj podiel predá, ostatným ostane', s == 200 and sql("SELECT GROUP_CONCAT(user_id ORDER BY user_id) FROM wp_mytn_priemysel WHERE podnik='ladce'") == '5,8', h[:100] if s != 200 else '')
finally: ide = 0; os.killpg(srv.pid, signal.SIGKILL); shutil.rmtree(MU, ignore_errors=True)
c = LOG.read_text() if LOG.exists() else ''; c = sorted(set(x for x in re.findall(r'(?:PHP|WordPress database error).{0,260}', c) if 'wordpress.org' not in x)); ok('bez chýb PHP a databázy', not c, c[:6]); print('Nesedí: %d' % zle if zle else 'Všetko sedí'); sys.exit(1 if zle else 0)
