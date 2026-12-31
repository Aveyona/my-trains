#!/usr/bin/env python3
"""Nahrávanie po jednom súbore očami hráčov: databáza vznikne v starej verzii, súbory pribúdajú po jednom v poradí zo zoznamu a po každom sa otvorí stránka hry (bez prihlásenia aj prihlásený hráč) a zavolajú adresy, ktoré otvorená hra volá stále. Nesmie spadnúť stránka ani žiadna odpoveď.

python3 -I tools/skusky/medzistavy-stranka.py /priečinok/wordpressu /stará/verzia /nová/verzia /zoznam/poradia.txt
Databáza `skuska` a doplnok v skúšobnom WordPresse sa prepíšu. OD=číslo riadku, od ktorého sa skúša (predošlé súbory sa len nakopírujú). Obrázky a kód hry (assets) sa kopírujú, stránka sa po nich neotvára, len po PHP, údajoch a .js."""
import concurrent.futures as cf, http.cookiejar, json, os, re, shutil, signal, subprocess, sys, time, urllib.error, urllib.parse, urllib.request
from pathlib import Path
W, A, B, Z = (Path(x).resolve() for x in sys.argv[1:5]); P = W / 'wp-content/plugins/my-trains'; PORT = int(os.environ.get('PORT', 8198)); DB = os.environ.get('DB', 'skuska'); U = f'http://127.0.0.1:{PORT}/'; OD = int(os.environ.get('OD', 0)); LOG = W / 'chyby.log'
def sql(q): return subprocess.run(['mariadb', '-uskuska', '-pskuska', '-N', DB, '-e', q], check=True, capture_output=True, text=True).stdout.strip()
def php(k): return subprocess.run(['php', '-r', "$_SERVER['HTTP_HOST']='x';require $argv[1].'/wp-load.php';" + k, str(W)], check=True, capture_output=True, text=True).stdout.strip()
sql(f'DROP DATABASE IF EXISTS {DB}; CREATE DATABASE {DB} CHARACTER SET utf8mb4'); shutil.rmtree(P, ignore_errors=True); shutil.rmtree(W / 'wp-content/mu-plugins', ignore_errors=True); P.mkdir(parents=True)
shutil.copy(A / 'my-trains.php', P); [shutil.copytree(A / d, P / d) for d in ('includes', 'data', 'assets')]
(W / 'wp-config.php').write_text(f"<?php define('DB_NAME','{DB}');define('DB_USER','skuska');define('DB_PASSWORD','skuska');define('DB_HOST','localhost:/run/mysqld/mysqld.sock');define('DB_CHARSET','utf8mb4');define('DB_COLLATE','');define('AUTH_SALT','a');define('AUTH_KEY','b');define('WP_HOME','http://127.0.0.1:{PORT}');define('WP_SITEURL',WP_HOME);define('DISABLE_WP_CRON',true);define('WP_HTTP_BLOCK_EXTERNAL',true);define('WP_DEBUG',true);define('WP_DEBUG_DISPLAY',false);define('WP_DEBUG_LOG',ABSPATH.'chyby.log');$table_prefix='wp_';if(!defined('ABSPATH'))define('ABSPATH',__DIR__.'/');require ABSPATH.'wp-settings.php';")
subprocess.run(['php', '-r', "define('WP_INSTALLING',true);$_SERVER['HTTP_HOST']='x';require $argv[1].'/wp-load.php';require ABSPATH.'wp-admin/includes/upgrade.php';wp_install('Skuska','spravca','a@example.com',true,'','skuska');update_option('active_plugins',array('my-trains/my-trains.php'));", str(W)], check=True, capture_output=True)
php("for($i=0;$i<9;$i++){mytn_nova_verzia();}wp_insert_user(array('user_login'=>'h2','user_pass'=>'skuska','user_email'=>'h2@example.com','display_name'=>'Hráč'));mytn_profil_zaloz(2);mytn_na_ucet(2,50000,'spravca','x');"); LOG.unlink(missing_ok=True)
srv = subprocess.Popen(['php', '-d', 'serialize_precision=100', '-d', 'opcache.enable=0', '-S', f'127.0.0.1:{PORT}', '-t', str(W)], env={**os.environ, 'PHP_CLI_SERVER_WORKERS': '8'}, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True); time.sleep(1)
op = {k: urllib.request.build_opener(urllib.request.HTTPCookieProcessor(http.cookiejar.CookieJar())) for k in ('nikto', 'h2')}; [setattr(q, 'addheaders', [('User-Agent', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/140.0 Safari/537.36')]) for q in op.values()]  # inak by ho návštevnosť brala ako robota
def f(k, u, d=None, h={}):
    try: r = op[k].open(urllib.request.Request(U + u, d, h), timeout=60); return r.status, r.read().decode('utf8', 'replace')
    except urllib.error.HTTPError as e: return e.code, e.read().decode('utf8', 'replace')
f('h2', 'wp-login.php'); f('h2', 'wp-login.php', urllib.parse.urlencode(dict(log='h2', pwd='skuska', testcookie=1)).encode()); nonce = ''
def krok():
    global nonce; zle = []; z = LOG.stat().st_size if LOG.exists() else 0
    H = lambda: {'Content-Type': 'application/json', 'X-WP-Nonce': nonce}; r = lambda c: 'index.php?rest_route=/my-trains/v1/' + c
    with cf.ThreadPoolExecutor(4) as X:
        S = {'stránka ' + k: X.submit(f, k, 'trains/') for k in op}
        if nonce:
            for c, t in [('misia', {'akcia': 'stav'}), ('misia', {'akcia': 'misie'}), ('som', {'od': -1}), ('oznamy', {'kde': 'jazda', 'sek': 30}), ('sync', {'rezim': 'menu'}), ('garaz', {'akcia': 'stav'}), ('podiely', {'akcia': 'stav'}), ('priemysel', {'akcia': 'stav'}), ('bane', {'akcia': 'stav'})]: S[c + ' ' + str(t.get('akcia', ''))] = X.submit(f, 'h2', r(c), json.dumps(t).encode(), H())
            S['oznamy bez prihlásenia'] = X.submit(f, 'nikto', r('oznamy'), json.dumps({'h': 'b' * 32, 'kde': 'menu', 'sek': 30}).encode(), {'Content-Type': 'application/json'}); S['verzia'] = X.submit(f, 'nikto', r('verzia'))
        for n, q in S.items():
            s, h = q.result()
            if n.startswith('stránka'):
                if s != 200 or not h.rstrip().endswith('</html>') or 'MYTN_CONFIG' not in h or re.search('Fatal error|critical error', h): zle.append((n, s, len(h), h[-120:]))
                if n.endswith('h2'):
                    m = re.search(r'"nonce":"(\w{8,12})"', h); nonce = m[1] if m else nonce; '"prihl' in h
            elif s >= 500 or not h.lstrip().startswith(('{', '[')): zle.append((n, s, h[:160]))
    c = LOG.read_text()[z:] if LOG.exists() else ''; c = sorted(set(re.sub(r'^\[[^\]]*\] ', '', x)[:260] for x in re.findall(r'.*(?:PHP|WordPress database error).*', c) if 'wordpress.org' not in x)); return zle, c
zlych = chyb = n = 0; videne = {}
try:
    print('pred nahrávaním', *krok()); print('druhé kolo', *krok(), flush=True)
    for i, l in enumerate(x.strip() for x in Z.read_text().splitlines() if x.strip() and not x.startswith('#')):
        c, _, v = l.partition('@'); (P / c).parent.mkdir(parents=True, exist_ok=True); t = P / (c + '.nahrava'); shutil.copy(B / c, t)
        if v: t.write_text(re.sub(r"(Version:\s*|MYTN_VERSION = ')[0-9.]+", lambda m: m[1] + v, t.read_text()))
        t.replace(P / c)
        if i < OD or c.startswith('assets/') and not c.endswith('.js'): continue
        n += 1; Q, C = krok(); zlych += bool(Q)
        for q in Q: print('ZLE  po', l, q, flush=True)
        for q in dict.fromkeys(re.sub(r'\d{9,}|[a-f0-9]{20,}', 'N', q) for q in C):
            if q not in videne: videne[q] = 1; chyb += 1; print('zápis chyby po', l, '|', q, flush=True)
    for _ in range(3): Q, C = krok(); zlych += bool(Q)
    print('po nahratí', Q, C, sql("SELECT option_value FROM wp_options WHERE option_name LIKE 'mytn%ver%' LIMIT 5").replace('\n', ' '))
    M = lambda: dict(l.rsplit(' ', 1) for l in php('$c=mytn_misie_moje();foreach(array("hlavne","bocne") as $k){foreach((array)($c[$k]??array()) as $i=>$m){echo $k," ",$i," ",md5(json_encode($m)),"\n";}}').split('\n') if ' ' in l); m = M(); sql("DELETE FROM wp_options WHERE option_name LIKE 'mytn%'"); [php('mytn_nova_verzia();') for _ in range(5)]; c = M(); r = sorted(k for k in set(m) | set(c) if m.get(k) != c.get(k)); zlych += bool(r); print('ZLE  ' if r else 'ok   ', 'misie po nahratí sú rovnaké ako v čistej inštalácii', len(m), len(c), r[:30])
finally: os.killpg(srv.pid, signal.SIGKILL)
R = [str(q.relative_to(B)) for d in ('includes', 'data', 'assets') for q in (B / d).rglob('*') if q.is_file() and (not (P / q.relative_to(B)).exists() or (P / q.relative_to(B)).read_bytes() != q.read_bytes())]
print('v zozname chýba:', R[:20]) if R else print('ok    zoznam je úplný'); print(f'krokov {n}, so spadnutou odpoveďou {zlych}, rôznych zápisov chýb {chyb}'); sys.exit(bool(zlych or R))
