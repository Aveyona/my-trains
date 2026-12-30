#!/usr/bin/env python3
"""Peniaze v Mojom biznise na skutočnom WordPresse a MariaDB: dvaja prihlásení hráči, rovnaké adresy ako volá hra, každá platba aj 10-krát naraz.
python3 -I tools/skusky/biznis-naraz.py <priečinok s rozbaleným WordPressom>
Treba php s mysqli a mariadb-server, databázu si spustí vlastnú a na konci ju vypne. Von na internet nič neposiela. Dve až tri minúty.
Po každom kroku sa kontroluje, že zostatok na účte sedí so súčtom pohybov. Zápisy sa schválne spomalia, aby sa požiadavky naozaj stretli."""
import concurrent.futures as cf, http.cookiejar, json, os, re, shutil, signal, socket, subprocess, sys, tempfile, time, urllib.error, urllib.parse, urllib.request
R = os.path.realpath(os.path.join(os.path.dirname(__file__), '../..')); WP0 = os.path.realpath(sys.argv[1])
D = tempfile.mkdtemp(prefix='mytn-bn-'); W = D + '/w'; S = D + '/s'; P = W + '/wp-content/plugins/my-trains'; ZLE = []
def ok(n, v, c=True):
    dobre = v == c; dobre or ZLE.append(n); print('ok   ' if dobre else 'ZLE  ', n, '' if dobre else f'je {v!r}, má byť {c!r}', flush=True)
def sql(q): return subprocess.run(['mariadb', '-S', S, '-N', '-B', 'wp', '-e', q], capture_output=True, text=True, check=True).stdout.strip()
def cis(q): x = sql(q); return 0 if x in ('', 'NULL') else int(float(x))
def php(k):
    r = subprocess.run(['php', '-r', "$_SERVER['HTTP_HOST']='x';require 'wp-load.php';" + k], cwd=W, capture_output=True, text=True); return r.stdout.strip() or r.stderr[-400:]
with socket.socket() as s: s.bind(('127.0.0.1', 0)); PO = s.getsockname()[1]
U = f'http://127.0.0.1:{PO}/'
SKUSKA = r"""<?php
add_filter( 'query', function ( $q ) { // spomalenie zápisov pri skúške súbehu
	if ( ! empty( $_SERVER['HTTP_X_POMALY'] ) && preg_match( '/^\s*(INSERT|UPDATE|DELETE).*mytn_/s', $q ) ) { usleep( random_int( 0, 1000 * (int) $_SERVER['HTTP_X_POMALY'] ) ); }
	if ( ! empty( $_SERVER['HTTP_X_PLATBA'] ) && strpos( $q, 'peniaze = peniaze - ' ) ) { usleep( 1000 * (int) $_SERVER['HTTP_X_PLATBA'] ); } // platba čaká, vec je už zapísaná
	return $q;
} );
add_action( 'init', function () { // výplaty, ktoré na webe spúšťa časovač alebo dokončená jazda
	if ( empty( $_GET['skuska'] ) ) { return; }
	$u = (int) ( $_GET['u'] ?? 0 ); $t = (int) ( $_GET['t'] ?? time() );
	$a = array( 'podiely' => fn() => mytn_pod_prijem( $u ), 'depo' => fn() => mytn_poz_prijem( $u ), 'farmy' => fn() => mytn_far_prijem( $u ), 'banka' => fn() => mytn_cb_vyplat( $u ), 'splatky' => fn() => (bool) mytn_banka_vyrovnaj( $u ),
		'letiska' => function () use ( $t ) { mytn_let_dopln( $t ); mytn_let_vyplat( $t ); return 1; }, 'zapasy' => function () use ( $t ) { mytn_sta_tik( $t ); return 1; }, 'zlato' => function () use ( $u ) { $b = array_key_first( MYTN_BANE ); return mytn_ban_odviezol( $u, (object) array( 'id' => random_int( 1000, 999999 ) ), array( 'vl' => MYTN_BANE[ $b ]['misie'][0] ), 1000 ); }, 'ruleta' => function () { mytn_herna_vyrovnaj(); return 1; } );
	echo wp_json_encode( $a[ $_GET['skuska'] ]() ); exit;
}, 99 );"""
class Hrac:
    def __init__(s, meno, uid):
        s.u = uid; s.o = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(http.cookiejar.CookieJar()))
        s.f('wp-login.php'); s.f('wp-login.php', urllib.parse.urlencode(dict(log=meno, pwd='skuska', testcookie=1)).encode()); s.k = s.f('wp-admin/admin-ajax.php?action=rest-nonce')[1]
    def f(s, c, d=None, h={}):
        try:
            with s.o.open(urllib.request.Request(U + c, d, h), timeout=120) as r: return r.status, r.read().decode()
        except urllib.error.HTTPError as e: return e.code, e.read().decode()
    def r(s, kam, pomaly=0, platba=0, **d):
        c, t = s.f('index.php?rest_route=/my-trains/v1/' + kam, json.dumps(d).encode(), {'Content-Type': 'application/json', 'X-WP-Nonce': s.k, **({'X-Pomaly': str(pomaly)} if pomaly else {}), **({'X-Platba': str(platba)} if platba else {})})
        try: j = json.loads(t)
        except ValueError: j = {'message': t[-300:]}
        return c, j
def naraz(L):  # L = funkcie bez parametrov
    with cf.ThreadPoolExecutor(len(L)) as x: return [q.result() for q in [x.submit(f) for f in L]]
ano = lambda V: sum(c == 200 for c, _ in V)
ZN = {}
def ucet(h, eur): sql(f'UPDATE wp_mytn_profil SET peniaze = {eur} WHERE user_id = {h.u}'); ZN[h.u] = (eur, cis('SELECT MAX(id) FROM wp_mytn_pohyby'))
def ma(h): return cis(f'SELECT peniaze FROM wp_mytn_profil WHERE user_id = {h.u}')
def poh(h, x=''): return cis(f'SELECT SUM(suma) FROM wp_mytn_pohyby WHERE user_id = {h.u} AND id > {ZN[h.u][1]} {x}')
def sedi(kde, *H): ok(f'{kde}: zostatok sedí s pohybmi', [ma(h) for h in H], [ZN[h.u][0] + poh(h) for h in H])
def tik(co, n=8, pomaly=30, **q): return naraz([lambda: urllib.request.urlopen(urllib.request.Request(U + 'index.php?' + urllib.parse.urlencode(dict(skuska=co, **q)), headers={'X-Pomaly': str(pomaly)}), timeout=120).read()] * n)
srv = db = None
try:
    shutil.copytree(WP0, W, ignore=shutil.ignore_patterns('database', 'mu-plugins', 'db.php', 'my-trains', 'wp-config.php', '*.log')); os.makedirs(P); os.makedirs(W + '/wp-content/mu-plugins'); os.makedirs(D + '/db')
    shutil.copy(R + '/my-trains.php', P); [os.symlink(f'{R}/{x}', f'{P}/{x}') for x in ('includes', 'data', 'assets')]; open(W + '/wp-content/mu-plugins/skuska.php', 'w').write(SKUSKA)
    ja = subprocess.run(['id', '-un'], capture_output=True, text=True).stdout.strip()
    subprocess.run(['mariadb-install-db', '--no-defaults', f'--datadir={D}/db', '--auth-root-authentication-method=socket', f'--user={ja}'], capture_output=True, check=True)
    db = subprocess.Popen(['mariadbd', '--no-defaults', f'--datadir={D}/db', f'--socket={S}', '--skip-networking', f'--user={ja}', f'--pid-file={D}/pid'], stderr=open(D + '/db.log', 'w'))
    for _ in range(100):
        if subprocess.run(['mariadb', '-S', S, '-e', 'CREATE DATABASE wp'], capture_output=True).returncode == 0: break
        time.sleep(0.2)
    open(W + '/wp-config.php', 'w').write(f"""<?php define('DB_NAME','wp');define('DB_USER','{ja}');define('DB_PASSWORD','');define('DB_HOST','localhost:{S}');define('DB_CHARSET','utf8mb4');define('DB_COLLATE','');
foreach(array('AUTH_KEY','SECURE_AUTH_KEY','LOGGED_IN_KEY','NONCE_KEY','AUTH_SALT','SECURE_AUTH_SALT','LOGGED_IN_SALT','NONCE_SALT') as $k){{define($k,'skuska'.$k);}}
$table_prefix='wp_';define('WP_DEBUG',true);define('WP_DEBUG_LOG','{D}/php.log');define('WP_DEBUG_DISPLAY',false);define('WP_HTTP_BLOCK_EXTERNAL',true);define('DISABLE_WP_CRON',true);define('WP_HOME','{U[:-1]}');define('WP_SITEURL',WP_HOME);
if(!defined('ABSPATH'))define('ABSPATH',__DIR__.'/');require_once ABSPATH.'wp-settings.php';""")
    subprocess.run(['php', '-r', "define('WP_INSTALLING',true);$_SERVER['HTTP_HOST']='x';require 'wp-load.php';require 'wp-admin/includes/upgrade.php';wp_install('Skuska','spravca','s@example.com',true,'','skuska');"], cwd=W, check=True, capture_output=True)
    php("require 'wp-admin/includes/plugin.php';activate_plugin('my-trains/my-trains.php');foreach(array('hraca','hracb') as $m){wp_create_user($m,'skuska',$m.'@example.com');}"); php('for($i=0;$i<9;$i++){mytn_nova_verzia();}foreach(array(2,3) as $u){mytn_profil_zaloz($u);}')
    srv = subprocess.Popen(['php', '-d', 'serialize_precision=100', '-S', f'127.0.0.1:{PO}', '-t', W], env={**os.environ, 'PHP_CLI_SERVER_WORKERS': '16'}, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True); time.sleep(1)
    A, B = Hrac('hraca', 2), Hrac('hracb', 3); sql('UPDATE wp_mytn_profil SET xp = 100000')
    ok('obaja hráči sú prihlásení', [h.r('centrala', akcia='stav')[0] for h in (A, B)], [200, 200]); ok('neprihlásený nič nekúpi', urllib.request.build_opener() and Hrac.f(type('N', (), {'o': urllib.request.build_opener()})(), 'index.php?rest_route=/my-trains/v1/centrala', b'{"akcia":"kup","ks":1,"cena":1250000}', {'Content-Type': 'application/json'})[0], 401)
    # ---- kúpa a predaj od hry: [ názov, adresa, tabuľka, dve veci ( parametre ), cena veci, výkup zo stavu, druh pohybu, jeden majiteľ? ]
    st = lambda h, k: h.r(k, akcia='stav')[1]
    L = [q for q in st(A, 'letiska')['p'] if not q['caka']][:2]; T = st(A, 'stadiony')['p'][:2]; N = st(A, 'bane')['bane'][:2]; I = st(A, 'priemysel')['p'][:2]; sy = json.load(open(R + '/data/sypky.json'))['s'][:2]; sc = st(A, 'sypky')['nast']['cena']
    X = json.loads(A.f('index.php?rest_route=/my-trains/v1/podiely')[1]); X = X.get('stanice', X) if isinstance(X, dict) else X; X = [q for q in X if not q.get('m') and q['c'] > 0][:2]
    naj = lambda k, pole, id: (lambda s: next((q.get('vykup') for q in s[pole] if q[id[0]] == id[1]), None))
    V = [('letisko', 'letiska', 'letiska', [(dict(letisko=q['id']), q['cena'], naj(0, 'p', ('id', q['id']))) for q in L], 'letisko', 0),
         ('štadión', 'stadiony', 'stadiony', [(dict(stadion=q['id']), q['cena'], naj(0, 'p', ('id', q['id']))) for q in T], 'stadion', 0),
         ('baňa', 'bane', 'bane', [(dict(bana=q['id']), q['cena'], naj(0, 'bane', ('id', q['id']))) for q in N], 'bana', 0),
         ('podnik', 'priemysel', 'priemysel', [(dict(podnik=q['id']), q['cena'], naj(0, 'p', ('id', q['id']))) for q in I], 'priemysel', 0),
         ('silo', 'sypky', 'sypky', [(dict(st=q['st']), sc, naj(0, 'ja', ('st', q['st']))) for q in sy], 'sypka', 0),
         ('podiel v stanici', 'podiely', 'podiely', [(dict(st=q['n'], ks=1), q['c'], (lambda n: lambda s: next((q['vykup'][0] for q in s['ja'] if q['n'] == n), None))(q['n'])) for q in X], 'stanica', 0),
         ('podiel v banke', 'centrala', 'cbanka', [(dict(ks=1), 1250000, lambda s: s['vykup'][0] if s['vykup'] else None)], 'cbanka', 0)]
    for naz, kam, tab, veci, druh, jeden in V:
        d, c, vyk = veci[0]; tab = 'wp_mytn_' + tab; moje = lambda h: cis(f"SELECT COUNT(*) FROM {tab} WHERE user_id = {h.u}" + (' AND kon = 0' if druh == 'stadion' else ''))
        ucet(A, c + 100); ucet(B, c * 3)
        k, j = A.r(kam, akcia='kup', cena=c - 1, **d); ok(f'{naz}: iná cena neprejde', [k, ma(A)], [409, c + 100])
        Q = naraz([lambda: A.r(kam, 40, akcia='kup', cena=c, **d)] * 10); ok(f'{naz}: 10 kliknutí na kúpu, zaplatené raz', [ano(Q), moje(A), ma(A)], [1, 1, 100])
        k, j = B.r(kam, akcia='kup', cena=c, **d); ok(f'{naz}: ' + ('druhý hráč ho už nekúpi' if jeden else 'druhý hráč si kúpi tiež'), [k, moje(B), ma(B)], [409, 0, c * 3] if jeden else [200, 1, c * 2])
        v = vyk(st(A, kam)); ok(f'{naz}: výkup je menej ako cena', 0 < (v or 0) < c)
        Q = naraz([lambda: A.r(kam, 40, akcia='predaj', cena=v, **d)] * 10); ok(f'{naz}: 10 kliknutí na predaj, vyplatené raz', [moje(A), ma(A)], [0, 100 + v]); sedi(naz, A, B)
        if not jeden: B.r(kam, akcia='predaj', cena=v, **d); ok(f'{naz}: druhý hráč predal svoj', [moje(B), ma(B)], [0, c * 2 + v])
        # peniaze len na jednu vec: dve kúpy naraz a predaj tej, ktorá ešte nie je zaplatená
        q1, q2 = veci[0], veci[-1]; c2 = max(q1[1], q2[1]); ucet(A, c2); por = lambda s, f: (time.sleep(s), f())[1]
        def nezaplatena():
            x = q2[2](st(A, kam)); return A.r(kam, akcia='predaj', cena=x or 0, **q2[0]) if x else (0, {'message': 'nevidno ju'})
        Q = naraz([lambda: A.r(kam, 0, 700, akcia='kup', cena=q1[1], **q1[0]), lambda: A.r(kam, 0, 3000, akcia='kup', cena=q2[1], **q2[0]), lambda: por(1.6, nezaplatena)])
        kup, pred = (cis(f"SELECT COUNT(*) FROM wp_mytn_pohyby WHERE user_id = {A.u} AND id > {ZN[A.u][1]} AND druh = '{druh}' AND suma {z} 0") for z in '<>'); ok(f'{naz}: nezaplatená vec sa nedá predať (zaplatené {kup}, vyplatené {pred}, účet {ma(A) - c2:+d} €)', pred + moje(A) <= kup); sql(f'DELETE FROM {tab}')
    # ---- farma a pozemok pre depo
    f = st(A, 'farmy')['farmy'][0]; ucet(A, f['cena'] + 7); Q = naraz([lambda: A.r('farmy', 40, akcia='kup', farma=f['id'], cena=f['cena'])] * 10); ok('farma: 10 kliknutí na kúpu, zaplatené raz', [ano(Q), ma(A)], [1, 7])
    PZ = [q for q in json.load(open(R + '/assets/pozemky.json'))['p'] if not q.get('star')]; PZ = [q for q in PZ if sum(r['cena'] == q['cena'] for r in PZ) > 1]; PZ = [q for q in PZ if q['cena'] == PZ[0]['cena']][:2]; pz = [q['id'] for q in PZ]; pc = PZ[0]['cena']; ucet(A, pc + 50000); Q = naraz([lambda i=i: A.r('pozemky', 40, akcia='kup', poz=pz[i % 2], nazov='Moje depo', cena=pc) for i in range(10)]); n = cis(f'SELECT COUNT(*) FROM wp_mytn_pozemky WHERE user_id = {A.u}'); ok('pozemok: 10 kliknutí na dva pozemky, najviac jeden a zaplatený raz', [n, ma(A)], [1, 50000])
    e = int(php("$r=mytn_poz_moje(2);echo mytn_poz_vykup($r);")); Q = naraz([lambda: A.r('pozemky', 40, akcia='predaj', cena=e)] * 10); ok('pozemok: 10 predajov, vyplatené raz', ma(A), 50000 + e); sedi('farma a depo', A)
    sql("DELETE FROM wp_mytn_pozemky; INSERT INTO wp_mytn_pozemky (poz, user_id, nazov, data, plat, cas) VALUES ('TT1', %d, 'Depo', '[]', 40000, 1000)" % A.u); a = ma(A); Q = naraz([lambda i=i: A.r('pozemky', 40, akcia='presun', poz=pz[i % 2]) for i in range(10)])
    ok('depo zo starého pozemku: 10 presunov naraz, jeden prejde a nič nestojí', [ano(Q), cis(f"SELECT COUNT(*) FROM wp_mytn_pozemky WHERE user_id = {A.u} AND poz IN ('{pz[0]}', '{pz[1]}')"), ma(A) - a], [1, 1, 0])
    # stavba na novom pozemku po presune, zbúranie a predaj: miesto pre stavbu nájde rovnaká kontrola ako v hre
    DP = json.loads(php("$r=mytn_poz_moje(2);$n=mytn_poz_nast();$m=mytn_poz_miesta()[$r->poz];$o=null;for($x=-60;$x<=60&&!$o;$x+=5){for($z=-30;$z<=30;$z+=5){$q=array('i'=>1,'t'=>'kanc','x'=>$x,'z'=>$z,'r'=>0,'c'=>$n['c']['kanc']);if(!mytn_poz_zle(array($q),$m,$n)){$o=$q;break;}}}echo json_encode(array('o'=>$o,'c'=>$n['c']['kanc'],'rev'=>(int)$r->rev,'v'=>$n['vykup']));")); ok('na novom pozemku sa dá postaviť kancelária', bool(DP['o'])); O1 = {k: DP['o'][k] for k in 'txzr'}; ucet(A, DP['c'] * 3)
    k, j = A.r('pozemky', akcia='uloz', rev=DP['rev'], o=[O1], cena=1); ok('stavba s inou cenou neprejde', [k, ma(A)], [409, DP['c'] * 3])
    Q = naraz([lambda: A.r('pozemky', 40, akcia='uloz', rev=DP['rev'], o=[O1], cena=DP['c'])] * 10); d = json.loads(sql(f"SELECT data FROM wp_mytn_pozemky WHERE user_id = {A.u}")); ok('stavba: 10 kliknutí, postavená a zaplatená raz', [ano(Q), len(d), ma(A)], [1, 1, DP['c'] * 2])
    e = int(php("echo mytn_poz_vykup(mytn_poz_moje(2));")); ok('výkup je z pozemku aj zo stavby', e, round((40000 + DP['c']) * DP['v'] / 100)); Q = naraz([lambda: A.r('pozemky', 40, akcia='predaj', cena=e)] * 8 + [lambda: A.r('pozemky', 40, akcia='uloz', rev=DP['rev'] + 1, o=[], cena=-round(DP['c'] * DP['v'] / 100))] * 2); z = cis('SELECT COUNT(*) FROM wp_mytn_pozemky'); ok('predaj a zbúranie naraz: vyplatí sa len jedno', ma(A), DP['c'] * 2 + (round(DP['c'] * DP['v'] / 100) if z else e)); sedi('depo po presune', A); sql('DELETE FROM wp_mytn_pozemky')
    # ---- vozidlo
    typ, c = php("foreach(mytn_cennik()['r'] as $k=>$q){if($q['c']>0&&!in_array((string)$k,MYTN_LEN_ODMENA,true)&&!isset(MYTN_VOZIDLA_TRATE[$k])&&empty(mytn_modely_verejne()['R'.$k]['udrzba'])){echo $k,' ',$q['c'];break;}}").split(); c = int(c); ucet(A, c + 5); Q = naraz([lambda: A.r('garaz', 40, akcia='kup', rusen=1, typ=typ, cena=c)] * 6); ok('rušeň: 6 kliknutí, peniaze na jeden', [ano(Q), ma(A)], [1, 5]); kod = next(j['kody'][0] for k, j in Q if k == 200); Q = naraz([lambda: A.r('garaz', 40, akcia='predaj', kod=kod)] * 8); ok('rušeň: 8 predajov, vyplatený raz', [ano(Q), cis(f"SELECT COUNT(*) FROM wp_mytn_pohyby WHERE druh='predaj' AND user_id={A.u}")], [1, 1]); sedi('rušeň', A)
    # ---- posielanie eur
    ucet(A, 100000); ucet(B, 0); Q = naraz([lambda: A.r('obchod', 40, akcia='posli', komu=B.u, eur=5000, raz='rovnakykluc1')] * 10); ok('10-krát tá istá zásielka 5 000 €', [ma(A), ma(B)], [95000, 5000])
    Q = naraz([lambda i=i: A.r('obchod', 40, akcia='posli', komu=B.u, eur=5000, raz=f'roznykluc{i}') for i in range(8)]); ok('8 rôznych zásielok naraz, denný strop 20 000 €, bez poplatku', [ma(A), ma(B)], [80000, 20000]); sedi('posielanie', A, B)
    sql("UPDATE wp_mytn_obchod SET koniec = IF(koniec > 0, koniec - 200000, 0)"); ucet(A, 5000); ucet(B, 5000); Q = naraz([lambda i=i: (A if i % 2 else B).r('obchod', 40, akcia='posli', komu=(B if i % 2 else A).u, eur=4000, raz=f'krizomkluc{i}') for i in range(10)]); ok('posielanie krížom naraz: spolu ostáva rovnako', [ma(A) + ma(B), min(ma(A), ma(B)) >= 0], [10000, True]); sedi('posielanie krížom', A, B)
    ok('posielanie: záporná suma, sebe a viac ako mám', [A.r('obchod', akcia='posli', komu=B.u, eur=-5, raz='zapornysuma')[0], A.r('obchod', akcia='posli', komu=A.u, eur=5, raz='sebesamemu')[0], A.r('obchod', akcia='posli', komu=B.u, eur=19999, raz='privelkasuma')[0]], [409] * 3)
    # ---- obchod s každým druhom majetku
    for naz, kam, tab, veci, druh, jeden in V:
        sql('DELETE FROM wp_mytn_obchod'); d, c, vyk = veci[0]; tab = 'wp_mytn_' + tab; ucet(A, c); ucet(B, c * 2); k, j = A.r(kam, akcia='kup', cena=c, **d); ok(f'obchod, {naz}: kúpa od hry', k, 200); sql(f'UPDATE {tab} SET cas = cas - 200000')
        kon = ' AND kon = 0' if druh == 'stadion' else ''; m = [q for q in A.r('obchod', akcia='stav')[1]['majetok'] if q['druh'] == druh]
        if not m or m[0]['nie']: ok(f'obchod, {naz}: dá sa ponúknuť', m, 'jedna vec'); sql(f'DELETE FROM {tab}'); continue
        m = m[0]; h = m['hodnota']; Q = naraz([lambda: A.r('obchod', 40, akcia='ponuka', typ='predaj', druh=druh, vec=m['vec'], ks=1, cena=h, komu=B.u)] * 6); O = B.r('obchod', akcia='stav')[1]['mne']; ok(f'obchod, {naz}: ponuka prišla' + ('' if O else ' ' + str(Q[0][1].get('message'))), len(O) >= 1); ok(f'obchod, {naz}: 6 kliknutí na ponuku dá jednu', len(O), 1)
        if not O: sql(f'DELETE FROM {tab}'); continue
        ucet(A, 0); pred = ma(B); Q = naraz([lambda i=i: B.r('obchod', 40, akcia='prijmi', id=O[i % len(O)]['id'], cena=h) for i in range(8)] + [lambda: A.r(kam, 40, akcia='predaj', cena=vyk(st(A, kam)) or 0, **d)] * 3)
        a, b = (cis(f'SELECT COUNT(*) FROM {tab} WHERE user_id = {u}{kon}') for u in (A.u, B.u)); hot = pred - ma(B)
        ok(f'obchod, {naz}: 8 prijatí naraz a predaj hre: raz jedno alebo druhé', [a, b, hot], [0, 1, h] if b else [0, 0, 0]); sedi(f'obchod, {naz}', A, B); b and ok(f'obchod, {naz}: banke išli 2 %', ma(A), h - round(h * .02)); ok(f'obchod, {naz}: predávajúci dostal raz', cis(f'SELECT COUNT(*) FROM wp_mytn_pohyby WHERE user_id = {A.u} AND id > {ZN[A.u][1]} AND suma > 0'), 1); sql(f'DELETE FROM {tab}')
    # ---- pôžička
    ucet(A, 0); n = A.r('banka', akcia='stav')[1]; s = 20000; dni = n['lehoty'][0]; r = n['urok'] / 1000; spl = -(-s * r // (1 - (1 + r) ** -dni)) if r else -(-s // dni); spl = int(spl); Q = naraz([lambda: A.r('banka', 40, akcia='pozicaj', suma=s, dni=dni, splatka=spl)] * 10); ok('10-krát tá istá pôžička 20 000 €, vyplatená raz', [ano(Q), ma(A)], [1, s])
    ok('s pôžičkou sa eurá neposielajú', A.r('obchod', akcia='posli', komu=B.u, eur=100, raz='sdlhomkluc')[0], 409)
    sql("UPDATE wp_mytn_pozicky SET den = DATE_SUB(den, INTERVAL 5 DAY)"); tik('splatky', u=A.u); x = json.loads(sql("SELECT JSON_OBJECT('i', istina, 'd', dlzne, 'z', zapl, 'n', n) FROM wp_mytn_pozicky WHERE user_id = 2")); ok('splátky za viac dní naraz stiahnuté raz', [ma(A), x['d'], x['z']], [s - x['n'] * spl, 0, x['n'] * spl]); print('     splátok', x['n'], 'po', spl); sedi('splátky', A)
    c = A.r('banka', akcia='stav')[1]['p']['vsetko']; ucet(A, c * 3); Q = naraz([lambda: A.r('banka', 40, akcia='splat', cena=c)] * 10); ok('10-krát splatenie celej pôžičky, strhnuté raz', [ma(A), A.r('banka', akcia='stav')[1]['p']], [c * 2, None]); sedi('pôžička', A)
    # ---- denné výplaty, všetkým naraz; druhý deň sa už nesmie nič pripočítať
    ucet(A, 50000000); ucet(B, 50000000)
    for naz, kam, tab, veci, druh, jeden in V: d, c, _ = veci[0]; A.r(kam, akcia='kup', cena=c, **d); jeden or B.r(kam, akcia='kup', cena=c, **d); sql(f'UPDATE wp_mytn_{tab} SET cas = cas - 345600')
    sql("UPDATE wp_mytn_cbanka SET den = DATE_SUB(CURDATE(), INTERVAL 4 DAY); UPDATE wp_mytn_farmy SET zach = UNIX_TIMESTAMP() - 90000"); teraz = int(time.time()); [ucet(h, 50000000) for h in (A, B)]
    for co, H in (('banka', (A, B)), ('podiely', (A, B)), ('farmy', (A,)), ('letiska', (A, B))):
        pr = [ma(h) for h in H]; naraz([lambda h=h: tik(co, 6, u=h.u) for h in H]); prvy = [ma(h) - p for h, p in zip(H, pr)]; tik(co, 3, u=H[0].u); tik(co, 1, u=H[-1].u); druhy = [ma(h) - p for h, p in zip(H, pr)]
        if co == 'banka': ok('banka: výplata za každý deň 10 000 €, aj po opakovaní rovnako', [druhy[0] % 10000, druhy[0] == druhy[1], 20000 <= druhy[0] <= 40000], [0, True, True])
        else: ok(f'{co}: výplata prišla raz', [all(x > 0 for x in prvy), druhy], [True, prvy])
        print('     ', co, druhy); sedi(f'výplata {co}', *H)
    sql("DELETE FROM wp_mytn_pozemky; INSERT INTO wp_mytn_pozemky (poz, user_id, nazov, data, plat, cas) VALUES ('%s', %d, 'Depo', JSON_ARRAY(JSON_OBJECT('i', 1, 't', 'kanc', 'x', 0, 'z', 0, 'r', 0, 'c', 100)), 40000, 1000)" % (pz[0], A.u)); a = ma(A); tik('depo', 10, u=A.u); pd = int(php("echo mytn_poz_denne('%s', 40000);" % pz[0])); ok('depo: denný príjem prišiel raz', [ma(A) - a, pd > 0], [pd, True])
    b1 = N[0]['id']; sql(f"DELETE FROM wp_mytn_bane; INSERT INTO wp_mytn_bane (bana, user_id, plat, cas, od) VALUES ('{b1}', {A.u}, 1000000, 1000, UNIX_TIMESTAMP() - {st(A, 'bane')['dopln'] * 3600 + 60}), ('{b1}', 9999, 1000000, 1000, UNIX_TIMESTAMP() - {st(A, 'bane')['dopln'] * 3600 + 60})"); a = ma(A); tik('zlato', 10, u=B.u); ok('baňa s jedným nákladom: z 10 vlakov naraz zaplatí majiteľovi jeden', [cis(f"SELECT COUNT(*) FROM wp_mytn_pohyby WHERE user_id = {A.u} AND raz LIKE 'bana-%'"), ma(A) > a], [1, True]); ok('spolumajiteľovi bane zaplatil tiež jeden vlak', cis("SELECT vlaky FROM wp_mytn_bane WHERE user_id = 9999"), 1); sedi('depo a baňa', A, B)
    # ---- stávky na zápas a zisk zo štadióna
    urllib.request.urlopen(U + 'index.php?skuska=zapasy').read(); Zs = [q for q in st(A, 'stadiony')['z'] if q.get('k')]; ok('sú zápasy, na ktoré sa dá staviť', len(Zs) > 1); z = Zs[0]; [ucet(h, 100000) for h in (A, B)]
    Q = naraz([lambda i=i: (A if i % 2 else B).r('stadiony', 40, akcia='stavka', zapas=z['id'], tip='1' if i % 2 else '2', eur=500, kurz=z['k'][0 if i % 2 else 2]) for i in range(12)]); ok('stávka: 6 kliknutí každého hráča, strhnuté raz', [ma(A), ma(B)], [99500, 99500])
    Q = naraz([lambda q=q: A.r('stadiony', 40, akcia='stavka', zapas=q['id'], tip='1', eur=500, kurz=q['k'][0]) for q in Zs[1:9]]); n = cis(f'SELECT SUM(eur) FROM wp_mytn_stavky WHERE user_id = {A.u}'); ok('stávky na 8 zápasov naraz neprekročia 2 000 € za deň', [n <= 2000, ma(A)], [True, 100000 - n]); print('     stavené', n)
    sql(f"UPDATE wp_mytn_zapasy SET stav = 1, gd = 2, gh = 0, cas = UNIX_TIMESTAMP() - 4000, skut = 1 WHERE id = {z['id']}"); sql(f"DELETE FROM wp_mytn_stadiony; INSERT INTO wp_mytn_stadiony (stadion, user_id, plat, cas) VALUES ('{z['d']}', {B.u}, 1000000, 1000)"); a, b = ma(A), ma(B); tik('zapasy', 10); vyh = 500 * z['k'][0] // 100; ok('výhra vyplatená raz a prehra nič', ma(A) - a, vyh); zis = ma(B) - b; ok('zisk majiteľa štadióna prišiel', zis > 0); sql(f"UPDATE wp_mytn_zapasy SET vypl = 1 WHERE id = {z['id']}; UPDATE wp_mytn_stavky SET stav = 0 WHERE zapas = {z['id']}"); tik('zapasy', 6); ok('ani opakované vyplatenie zápasu po výpadku nepridá nič', [ma(A) - a, ma(B) - b], [vyh, zis]); sedi('stávky', A, B)
    # ---- ruleta
    [ucet(h, 20000) for h in (A, B)]; [h.r('herna', akcia='vstup') for h in (A, B)]; sql('UPDATE wp_mytn_herna SET vnutri = UNIX_TIMESTAMP() * 1000'); K = 45000; t = time.time() * 1000 % K
    if t > 20000: time.sleep((K - t) / 1000 + .5)
    kolo = int(time.time() * 1000 // K); Q = naraz([lambda i=i: (A if i % 2 else B).r('herna', 40, akcia='stavka', kolo=kolo, stavky={'cervena' if i % 2 else 'cierna': 100}) for i in range(12)]); ok('ruleta: 6 kliknutí každého hráča, strhnuté raz', [ma(A), ma(B)], [19900, 19900]); time.sleep(max(0, (kolo * K + 31500) / 1000 - time.time())); tik('ruleta', 12); cs = cis(f'SELECT cislo FROM wp_mytn_herna_kola WHERE kolo = {kolo}'); cerv = cs in (1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36); ok(f'ruleta: padlo {cs}, výhra vyplatená raz', [ma(A), ma(B)], [19900 + 200 * cerv, 19900 + 200 * (cs > 0 and not cerv)]); sedi('ruleta', A, B)
    t = open(D + '/php.log').read() if os.path.exists(D + '/php.log') else ''; ok('bez chýb PHP a databázy', sorted(set(re.sub(r'^\[.*?\] ', '', l)[:260] for l in t.splitlines() if re.search('Fatal|Uncaught|Warning|database error|Deadlock', l) and not re.search('unexpected error occurred|Duplicate entry .*mytn_pozemky', l)))[:12], [])
finally:
    if srv: os.killpg(srv.pid, signal.SIGKILL)
    if db: db.terminate(); db.wait()
    shutil.rmtree(D, ignore_errors=True)
print(f'Nesedí: {len(ZLE)}' if ZLE else 'Všetko sedí'); [print(' -', z) for z in ZLE]; sys.exit(1 if ZLE else 0)
