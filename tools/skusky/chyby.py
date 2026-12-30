#!/usr/bin/env python3
"""Stránka Chyby hry na skutočnom WordPresse a MariaDB: hlásenia z prehliadača, zlučovanie, strop, vybavenie a návrat chyby, oprávnenia, plynulosť.
python3 -I tools/skusky/chyby.py /priečinok/s/wordpressom [priečinok na obrázky]
Prípravu WordPressu berie z peniaze.py, platí tu to isté: databáza `skuska` sa celá vymaže. Do minúty, treba node a playwright."""
import json, sys
from pathlib import Path
z = Path(__file__).resolve().parent / 'peniaze.py'; __file__ = str(z); exec(compile(z.read_text().split('\ntry:\n')[0], str(z), 'exec'))
C = 'wp_mytn_chyby'; ST = 'wp-admin/admin.php?page=my-trains-chyby'; VER = re.search(r"MYTN_VERSION = '([\d.]+)'", (R / 'my-trains.php').read_text())[1]
UA = {'win': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36', 'tel': 'Mozilla/5.0 (Linux; Android 15) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Mobile Safari/537.36', 'ip': 'Mozilla/5.0 (iPhone; CPU iPhone OS 19_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/19.1 Mobile/15E148 Safari/604.1'}
def hlas(telo, k=None, ua='win', nonce=None):
    q = urllib.request.Request(U + 'index.php?rest_route=/my-trains/v1/chyby', telo if isinstance(telo, bytes) else json.dumps({'ver': VER, 'karta': 'NVIDIA GeForce RTX 4070'} | telo).encode(), {'Content-Type': 'application/json', 'User-Agent': UA[ua]} | ({'X-WP-Nonce': nonce} if nonce else {}))
    try:
        with (k.o if k else urllib.request.build_opener()).open(q, timeout=60) as r: return r.status, json.loads(r.read())
    except urllib.error.HTTPError as e: return e.code, None
bez = lambda: sql("DELETE FROM wp_options WHERE option_name LIKE '%transient%mytn_ch_%'")
try:
    A, H = Kto('spravca'), Kto('h2'); non = lambda k: k.f('wp-admin/admin-ajax.php?action=rest-nonce')[1]; nh = non(H)
    e = lambda t, n=1, k='TypeError\n at krok (/assets/trains.js:12:5)': {'ch': [{'d': 'chyba', 't': t, 'k': k, 'n': n}]}
    ok('hlásenie hosťa aj hráča', [hlas(e("Cannot read properties of undefined (reading 'x7')", 3))[0], hlas(e("Cannot read properties of undefined (reading 'x9')", 2), H, 'tel', nh)[0]], [200, 200])
    ok('rovnaká chyba je jedna, počty sa sčítali', [sql(f'SELECT COUNT(*), SUM(n), CONCAT("v", MIN(vyb)) FROM {C}').split('\t'), sql(f'SELECT GROUP_CONCAT(user_id, "=", zar, "=", n ORDER BY user_id SEPARATOR "|") FROM {C}_kto')], [['1', '5', 'v'], '0=Windows, Chrome 143=3|2=Android, Chrome 142=2'])
    naraz(8, lambda i: hlas(e('Súbežná chyba'))); ok('osem naraz: jeden riadok, počet 8', sql(f"SELECT COUNT(*), SUM(n) FROM {C} WHERE text = 'Súbežná chyba'"), '1\t8')
    ok('nezmysly neprejdú', [hlas(b'x')[0], hlas({'ver': '99.0.0'})[0], hlas({'ver': "1.0.0'"})[0], hlas(e('')), hlas(b'{"ver":"' + VER.encode() + b'","x":"' + b'a' * 30000 + b'"}')[0], hlas({'ch': 'x', 'fps': [1]})[0], hlas({'ch': [1, {'d': [], 't': [], 'n': 'a'}]})[0]], [400, 400, 400, (200, {'ok': True}), 400, 200, 200]); ok('a nič nezapísali', sql(f'SELECT COUNT(*) FROM {C}'), '2')
    bez(); hlas({'ch': [{'d': 'karta'}, {'d': 'start', 'k': 'Posledný krok: Načítavam koľaje'}]}, ua='ip'); hlas(e('<img src=x onerror=alert(1)>', 1, '<script>zle()</script>'))
    ok('plynulosť: krátke a nemožné meranie sa neráta', [hlas({'fps': {'sn': 100, 'ms': 1000}})[0], hlas({'fps': {'sn': 10**9, 'ms': 60000}})[0], sql('SELECT COUNT(*) FROM wp_mytn_vykon')], [200, 200, '0'])
    hlas({'fps': {'sn': 7000, 'ms': 60000, 'naj': 210, 'q': 'ultra'}}, H, 'win', nh); hlas({'fps': {'sn': 7400, 'ms': 60000, 'naj': 90, 'q': 'full'}}, H, 'win', nh); hlas({'karta': 'Adreno (TM) 619', 'fps': {'sn': 1200, 'ms': 60000, 'naj': 3400, 'q': 'low'}}, ua='tel')
    ok('plynulosť sa sčíta podľa zariadenia', sql('SELECT user_id, sn, ms, naj, kval FROM wp_mytn_vykon ORDER BY user_id DESC').split('\n'), ['2\t14400\t120000\t210\tfull', '0\t1200\t60000\t3400\tlow'])
    s, h = A.f(ST); ok('zoznam', [s, 'Hra sa nenačítala do 3 minút' in h, 'nová v tejto verzii' in h, '2 hráči' in h, '<img src=x' in h, '&lt;img src=x' in h, 'awaiting-mod' in h], [200, True, True, True, False, True, True])
    i = sql(f"SELECT id FROM {C} WHERE text LIKE '%img%'"); h = A.f(f'{ST}&chyba={i}')[1]; ok('detail je ošetrený', ['<script>zle' in h, '&lt;script&gt;zle' in h, 'RTX 4070' in h], [False, True, True])
    n = re.search(r'name="_wpnonce" value="(\w+)"', h)[1]; q = {'action': 'mytn_chyby', 'id': i, '_wpnonce': n}; vyb = lambda: sql(f'SELECT vyb FROM {C} WHERE id = {i}')
    ok('hráč ani zlý nonce nevybaví', [H.f(ST)[0], H.f('wp-admin/admin-post.php', q)[0] >= 400, A.f('wp-admin/admin-post.php', q | {'_wpnonce': 'x'})[0], vyb()], [403, True, 403, '']); A.f('wp-admin/admin-post.php', q); ok('vybavená', vyb(), VER)
    x = e('<img src=x onerror=alert(1)>'); hlas(x); ok('v tej istej verzii sa neotvorí', vyb(), VER); sql(f"UPDATE {C} SET vyb = '0.1.0' WHERE id = {i}"); hlas(x | {'ver': '0.0.9'}); ok('zo staršej tiež nie', vyb(), '0.1.0'); hlas(x); ok('v novšej sa otvorí znova', vyb(), '')
    bez(); [hlas(e('strop')) for _ in range(43)]; ok('strop hlásení z jednej adresy', sql(f"SELECT n FROM {C} WHERE text = 'strop'"), '40')
    c = (WP / 'chyby.log'); c = c.read_text() if c.exists() else ''; ok('bez chýb PHP a databázy', sorted(set(x for x in re.findall(r'(?:PHP|WordPress database error).{0,250}', c) if 'wordpress.org' not in x)), [])
    bez(); sql(f"UPDATE {C} SET od = '0.598.0' WHERE druh = 'karta'; DELETE FROM {C} WHERE text = 'strop' OR text LIKE '%img%'; INSERT INTO wp_mytn_vykon VALUES (3, MD5('a'), '0.598.0', 'Windows, Firefox 146', 'Intel(R) UHD Graphics 620', 'mid', 3000, 90000, 900, UNIX_TIMESTAMP() * 1000 - 9000000)"); subprocess.run(['node', str(R / 'tools/skusky/chyby-obr.mjs'), U, OBR or '/tmp/chyby', VER], check=True)
    ok('prehliadač nahlásil svoje chyby', [sql(f"SELECT CONCAT(druh, ':', n) FROM {C} WHERE text = '{t}'") for t in ('Uncaught Error: Skúška z prehliadača 1', 'TypeError: Odmietnutý sľub')] + [sql(f"SELECT COUNT(*) FROM {C} WHERE text LIKE '%fetch%'")], ['chyba:3', 'chyba:1', '0'])
finally: os.killpg(srv.pid, signal.SIGKILL)
print('Nesedí: %d' % zle if zle else 'Všetko sedí'); sys.exit(1 if zle else 0)
