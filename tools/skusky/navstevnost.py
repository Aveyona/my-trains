#!/usr/bin/env python3
"""Návštevnosť (includes/navstevnost.php, admin-navstevnost.php) na skutočnom WordPresse a MariaDB: kto sa ráta a kto nie, prihlásenie počas návštevy, čas, noví a vracajúci sa, najviac naraz, polnoc, súbeh, skript v prehliadači.
python3 -I tools/skusky/navstevnost.py /priečinok/s/wordpressom [priečinok na obrázky]
Prípravu WordPressu berie z peniaze.py, platí tu to isté: databáza `skuska` sa celá vymaže. Do minúty, treba node a playwright."""
import html, json, sys
from pathlib import Path
z = Path(__file__).resolve().parent / 'peniaze.py'; __file__ = str(z); exec(compile(z.read_text().split('\ntry:\n')[0], str(z), 'exec'))
T = 'wp_mytn_navst'; ST = 'wp-admin/admin.php?page=my-trains-navstevnost'; PC = 'Mozilla/5.0 (Windows NT 10.0) Chrome/140 Safari/537.36'; MO = 'Mozilla/5.0 (Linux; Android 15) Chrome/140 Mobile Safari/537.36'; P2 = PC + ' Edg/140'
def tu(k=None, nonce=None, ua=PC, **t):
    q = urllib.request.Request(U + 'index.php?rest_route=/my-trains/v1/oznamy', json.dumps({'h': 'a' * 32, 'kde': 'menu'} | t).encode(), {'Content-Type': 'application/json', 'User-Agent': ua} | ({'X-WP-Nonce': nonce} if nonce else {}))
    try:
        with (k.o if k else urllib.request.build_opener()).open(q, timeout=60) as r: return r.status
    except urllib.error.HTTPError as e: return e.code
def otvor(k=None, ua=PC, odkial=''): # skutočná stránka hry
    q = urllib.request.Request(U + 'trains/', headers={'User-Agent': ua} | ({'Referer': odkial} if odkial else {}))
    with (k.o if k else urllib.request.build_opener()).open(q, timeout=60) as r: return r.status, r.headers
def krok(L): # L = [účet, prehliadač, kde, ms]; všetko v jednom volaní, čas si určuje skúška
    php(f"$_SERVER['REMOTE_ADDR']='192.0.2.7';foreach(json_decode('{json.dumps(L)}',true) as $q){{$_SERVER['HTTP_USER_AGENT']='Mozilla/5.0 '.$q[1];wp_set_current_user($q[0]);if($q[2]==='otvor'){{mytn_nav_otvorenie($q[0],$q[3]);}}else{{mytn_navst($q[0],$q[2]==='koniec'?array('kde'=>'jazda','koniec'=>1):array('kde'=>$q[2]),$q[3]);}}}}")
def riadky(s, kde='1', por='den, user_id, nav DESC, jazda, posl'): return ['|'.join(r.split('\t')) for r in sql(f"SELECT {s}, '.' FROM {T} WHERE {kde} ORDER BY {por}").split('\n') if r]
cisto = lambda: sql(f"TRUNCATE {T}; TRUNCATE wp_mytn_naraz; DELETE FROM wp_options WHERE option_name LIKE 'mytn\\_nav\\_sol%'")
nonce = lambda k: k.f('wp-admin/admin-ajax.php?action=rest-nonce')[1]
try:
    A, H = Kto('spravca'), Kto('h2'); na, nh = nonce(A), nonce(H)
    ok('prázdna stránka nepadne', [A.f(ST)[0], 'ešte nikto neotvoril' in A.f(ST)[1], H.f(ST)[0]], [200, True, 403]); cisto()
    s, hl = otvor(odkial='https://www.google.com/search?q=tajne'); ok('samotné otvorenie bez ohlásenia sa ešte neráta', [s, riadky('nav, zdroj'), hl.get('Set-Cookie')], [200, ['0|google.com|.'], None]); tu(); tu(kde='jazda')
    otvor(ua=MO, odkial='https://zly_<b>/x'); tu(ua=MO); otvor(ua='Googlebot/2.1'); tu(ua='Googlebot/2.1'); tu(ua='HeadlessChrome'); otvor(A, ua=P2); tu(A, na, ua=P2)
    ok('dvaja ľudia, bez správcu a robotov', riadky('nav, hral, novy, mob, zdroj', por='hral DESC'), ['1|1|0|0|google.com|.', '1|0|0|1||.']); ok('najviac naraz', sql('SELECT MAX(n) FROM wp_mytn_naraz'), '2')
    ok('v databáze nie je IP, prehliadač, hľadaný výraz ani číslo z prehliadača', re.search(r'127\.0|Mozilla|Windows|tajne|a{32}', sql(f'SELECT * FROM {T}')), None)
    H.o.addheaders = [('User-Agent', PC)]; otvor(H); tu(H, nh); ok('po prihlásení je to stále jeden návštevník', riadky('user_id, nav, hral, novy, zdroj'), ['0|1|0|0||.', '2|1|1|1|google.com|.']); otvor(A, ua=MO); ok('správca, ktorý sa až teraz prihlásil, zmizne', riadky('user_id'), ['2|.'])
    cisto(); naraz(12, lambda _: tu()); ok('dvanásť ohlásení naraz je jedna návšteva a jedna soľ', [riadky('nav'), sql("SELECT COUNT(*) FROM wp_options WHERE option_name LIKE 'mytn\\_nav\\_sol%'")], [['1|.'], '1'])
    D = int(php("echo mytn_polnoc(3)+12*3600000;")); m = 60000; cisto()
    krok([[0, 'a', 'menu', D], [0, 'a', 'menu', D + m], [0, 'a', 'jazda', D + 2 * m], [0, 'a', 'jazda', D + 3 * m], [0, 'a', 'koniec', D + 3 * m + 20000], [0, 'a', 'menu', D + 13 * m], [0, 'a', 'menu', D + 14 * m], [0, 'a', 'menu', D + 120 * m], [0, 'b', 'menu', D + 3 * m], [0, 'c', 'koniec', D], [0, 'd', 'otvor', D], [0, 'd', 'koniec', D + 1000]])
    ok('čas, prestávka, nová návšteva po dvoch hodinách, samotný koniec sa neráta', riadky('nav, menu, jazda, hral'), ['2|120000|140000|1|.', '1|0|0|0|.', '0|0|0|0|.']); ok('naraz po hodinách', sql('SELECT hod, n FROM wp_mytn_naraz ORDER BY hod').split('\n'), ['12\t2', '14\t1'])
    P = int(php("echo mytn_polnoc(1);")); cisto(); krok([[5, 'x', 'menu', P - 30000], [0, 'a', 'menu', P - 30000], [0, 'e', 'otvor', P - 20000]]); st = sql(f"SELECT kto FROM {T} WHERE user_id = 0"); so = sql("SELECT option_value FROM wp_options WHERE option_name LIKE 'mytn\\_nav\\_sol%'"); krok([[5, 'x', 'menu', P + 30000], [0, 'a', 'menu', P + 30000], [5, 'x', 'menu', P + 90000], [0, 'a', 'menu', P + 90000]])
    ok('hráč s účtom hrá cez polnoc: jedna návšteva, nový len raz', riadky('nav, menu, novy', 'user_id = 5'), ['1|0|1|.', '0|60000|0|.']); ok('neprihlásený má po polnoci nový odtlačok', len(set(sql(f"SELECT LEFT(kto, 33) FROM {T} WHERE user_id = 0").split('\n'))), 2)
    ok('stará soľ aj včerajšie odtlačky sú preč, počty ostali', [so in sql("SELECT GROUP_CONCAT(option_value) FROM wp_options WHERE option_name LIKE 'mytn\\_nav\\_sol%'"), any(x in sql(f'SELECT kto FROM {T}') for x in st.split('\n')), riadky('LEFT(kto, 1), nav, posl', "user_id = 0 AND den < (SELECT MAX(den) FROM wp_mytn_naraz)")], [False, False, ['z|1|0|.']]); ok('okolo polnoci sa nikto neráta dvakrát', sql('SELECT MAX(n) FROM wp_mytn_naraz'), '2')
    cisto(); sql("INSERT INTO wp_mytn_dni (den, user_id, otv) VALUES (DATE('2026-01-01'), 4, 1)"); krok([[3, 'x', 'menu', D], [4, 'x', 'menu', D]]); ok('kto už hral, nie je nový hráč', riadky('user_id, novy'), ['3|1|.', '4|0|.'])
    php("require_once ABSPATH.'wp-admin/includes/user.php';wp_delete_user(3);"); ok('po zmazaní účtu ostane len počet', [riadky('user_id', "kto LIKE 'z%'"), riadky('kto', "kto = 'u3'")], [['0|.'], []])
    # dve obdobia vymyslených údajov a nezávislý prepočet v Pythone
    cisto(); php("""mt_srand(5);global $wpdb;$Z=array('','','','google.com','google.com','facebook.com','hedlajner.sk','reddit.com');for($d=69;$d>=0;$d--){$n=(int)(14+(70-$d)*.5+(($d%7)<2?14:0)+mt_rand(0,8));$den=mytn_ms_datum(mytn_polnoc($d));$V=array();for($i=0;$i<$n;$i++){$k=mt_rand(0,(int)(60+(70-$d)*9));if(isset($V[$k])){continue;}$V[$k]=1;$u=$k%4===0&&$k<120?100+$k:0;$h=mt_rand(0,9)<7;$wpdb->insert('wp_mytn_navst',array('den'=>$den,'kto'=>$u?'u'.$u:'z'.md5($k.'-'.$d),'user_id'=>$u,'nav'=>mt_rand(1,3),'menu'=>mt_rand(20000,400000),'jazda'=>$h?mt_rand(60000,4000000):0,'hral'=>$h?1:0,'novy'=>$u&&!isset($B[$k])?1:0,'mob'=>$k%3===0?1:0,'zdroj'=>$Z[$k%8],'tu'=>0,'posl'=>mytn_polnoc($d)+1));$B[$k]=1;}for($h=0;$h<24;$h++){$x=(int)round(max(0,sin(($h-7)/17*3.14))*$n/5+mt_rand(0,1));if($x&&($d||$h<=(int)mytn_ms_datum(time()*1000,'G'))){$wpdb->insert('wp_mytn_naraz',array('den'=>$den,'hod'=>$h,'n'=>$x));}}}""")
    R = [r.split('\t') for r in sql(f'SELECT DATEDIFF((SELECT MAX(den) FROM {T}), den), kto, hral, novy, nav, menu + jazda FROM {T}').split('\n')]; cis = lambda x: f'{x:,}'.replace(',', ' ')
    def cakam(a, b): Q = [r for r in R if a <= int(r[0]) <= b]; lu = {r[1] for r in Q}; no = {r[1] for r in Q if r[3] == '1'}; uc = {x for x in lu if x[0] == 'u'}; return len(uc), len(lu - uc), len({r[1] for r in Q if r[2] == '1'}), len(no), sum(int(r[4]) for r in Q), sum(int(r[5]) for r in Q)
    def str_(o): h = A.f(ST + f'&obd={o}')[1]; return h, re.findall(r'<b[^>]*>([^<]*)</b>', h.split('<div class="wrap st nv">')[1].split('st-2')[0])
    h, B = str_(30); ok('dnes, 7 a 30 dní', B[:9], [cis(x) for k in (0, 6, 29) for x in cakam(0, k)[:3]]); L = cakam(0, 29); ok('noví a vracajúci sa', B[9:11], [cis(L[3]), cis(L[0] - L[3])]); s = L[5] // L[4] // 1000; ok('priemerná návšteva', B[11], f'{s // 60} min {s % 60} s'); ok('porovnanie s predošlými 30 dňami', f'predtým {cis(cakam(30, 59)[3])}<' in h)
    ok('graf po dňoch', [int(x) for x in re.findall(r'data-h="(\d+) návšt', h)[:30]], [sum(cakam(d, d)[:2]) for d in range(29, -1, -1)]); h, _ = str_(90); ok('90 dní: začína prvým dňom merania, porovnanie chýba', [len(re.findall(r'data-n="týždeň', h)) // 3 in (10, 11), 'predtým' in h], [True, False]); ok('rok po týždňoch či mesiacoch', A.f(ST + '&obd=365')[0], 200)
    ch = (WP / 'chyby.log'); ch = ch.read_text() if ch.exists() else ''; ok('bez chýb PHP a databázy', sorted(set(x for x in re.findall(r'(?:PHP|WordPress database error).{0,250}', ch) if 'wordpress.org' not in x)), [])
    subprocess.run(['node', str(Path(__file__).parent / 'navstevnost-obr.mjs'), U, OBR or '/tmp/navstevnost'], check=True)
finally: os.killpg(srv.pid, signal.SIGKILL)
print('Nesedí: %d' % zle if zle else 'Všetko sedí'); sys.exit(1 if zle else 0)
