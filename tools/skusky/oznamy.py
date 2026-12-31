#!/usr/bin/env python3
"""Stránky Práve teraz a Oznam hráčom na skutočnom WordPresse a MariaDB: komu sa oznam ukáže, naplánovanie, ukončenie, dvojité odoslanie, oprávnenia, prítomnosť v hre.
python3 -I tools/skusky/oznamy.py /priečinok/s/wordpressom [priečinok na obrázky]
Prípravu WordPressu berie z peniaze.py, platí tu to isté: databáza `skuska` sa celá vymaže. Do minúty, treba node a playwright."""
import json, sys
from pathlib import Path
z = Path(__file__).resolve().parent / 'peniaze.py'; __file__ = str(z); exec(compile(z.read_text().split('\ntry:\n')[0], str(z), 'exec'))
O = 'wp_mytn_oznamy'; ST = 'wp-admin/admin.php?page=my-trains-oznamy'; TE = 'wp-admin/admin.php?page=my-trains-teraz'; PO = 'wp-admin/admin-post.php'
def tu(k=None, nonce=None, **t):
    q = urllib.request.Request(U + 'index.php?rest_route=/my-trains/v1/oznamy', json.dumps(t).encode(), {'Content-Type': 'application/json', 'User-Agent': 'Mozilla/5.0 ' + str(t.get('h', ''))[:1]} | ({'X-WP-Nonce': nonce} if nonce else {}))
    try:
        with (k.o if k else urllib.request.build_opener()).open(q, timeout=60) as r: d = json.loads(r.read()); return [x['text'] for x in d['oznamy']] if 'oznamy' in d else d
    except urllib.error.HTTPError as e: return e.code
try:
    php("foreach(array(2,3,4,5,6) as $u){mytn_profil_zaloz($u);}"); A, H, Z = Kto('spravca'), Kto('h2'), Kto('h3'); nh, nz = [k.f('wp-admin/admin-ajax.php?action=rest-nonce')[1] for k in (H, Z)]; g = 'a' * 32
    f = lambda: dict(re.findall(r'name="(raz|_wpnonce)" value="(\w+)"', A.f(ST)[1].split('</form>')[0])) | {'action': 'mytn_oznam', 'komu': 0, 'druh': 'oznam', 'od': '', 'trva': 24, 'text': 'Dnes o 20:00 bude nová verzia'}; n = lambda: int(sql(f'SELECT COUNT(*) FROM {O}'))
    q = f(); ok('hráč, neprihlásený ani zlý nonce neprejdú', [H.f(PO, q)[0] >= 400, H.f(ST)[0], H.f(TE)[0], A.f(PO, q | {'_wpnonce': 'x'})[0], (Kto().f(PO, q), n())[1]], [True, 403, 403, 403, 0])
    naraz(6, lambda _: A.f(PO, q)); A.f(PO, q); ok('sedem odoslaní je jeden oznam', n(), 1)
    ok('zlé vstupy sa neuložia a text ostane', [A.f(PO, f() | {'od': 'x', 'text': 'Rozpísané'})[1].count('Rozpísané'), 'Napíš text' in A.f(PO, f() | {'text': ' '})[1], 'skončil skôr' in A.f(PO, f() | {'od': '2020-01-01T10:00'})[1], 'nepozná' in A.f(PO, f() | {'komu': 999})[1], n()], [1, True, True, True, 1])
    A.f(PO, f() | {'komu': 2, 'text': "Ahoj <b>Jožo</b>\nako \"ide\" jazda?"}); A.f(PO, f() | {'text': 'Budúci', 'od': '2036-01-01T10:00', 'druh': 'pozor'}); ok('začiatok je slovenský čas', sql(f"SELECT od FROM {O} WHERE text = 'Budúci'"), str(2082790800000))
    v = 'Dnes o 20:00 bude nová verzia'; s = "Ahoj <b>Jožo</b>\nako \"ide\" jazda?"; ok('značky sa z textu vyčistia', sql(f"SELECT COUNT(*) FROM {O} WHERE text LIKE '%<b>%'"), '0'); s = php(f"global $wpdb;echo $wpdb->get_var('SELECT text FROM {O} WHERE komu=2');")
    ok('hosť vidí len všeobecný, adresát aj svoju, iný hráč nie', [tu(h=g), tu(H, nh, h=g, kde='jazda'), tu(Z, nz, h=g)], [[v], [v, s], [v]]); ok('hosť, ktorý nič nezavrel, číslo nepotrebuje a zlé sa neuloží', [tu(), tu(h="x' OR 1"), tu(h=['a']), sql("SELECT COUNT(*) FROM wp_mytn_tu WHERE kto LIKE 'h%'")], [[v]] * 3 + ['0']); sql('DELETE FROM wp_mytn_tu')
    i, j = [int(sql(f'SELECT id FROM {O} WHERE komu = {k} ORDER BY id LIMIT 1')) for k in (0, 2)]
    ok('zavretý sa už neukáže, cudzia správa sa potvrdiť nedá', [tu(h=g, videl=[i, j, 'x', 1e9], zavrel=[i, j]), tu(H, nh, h=g, videl=[i, j]), tu(H, nh, h=g, zavrel=[j]), tu(H, nh, h=g, videl=[j])], [[], [v, s], [v], [v]])
    ok('počty videní', sql(f'SELECT oznam, kto, zav FROM {O}_kto ORDER BY oznam, kto').split('\n'), [f'{i}\th{g}\t1', f'{i}\tu2\t0', f'{j}\tu2\t1']); h = A.f(ST)[1]; ok('zoznam', [x in h for x in ('2 hráči', 'prečítaná', 'naplánovaný', 'zobrazuje sa', '<b>Jožo')], [True] * 4 + [False])
    A.f(PO, f() | {'ukonci': i}); ok('ukončený zmizne', tu(H, nh, h=g), [])
    php("""global $wpdb;$t=round(microtime(true)*1000);$a=array('e'=>1,'s'=>1,'voz'=>array('B','B','BDS'),'stoji'=>-1,'lim'=>120,'mes'=>4,'sod'=>$t,'x'=>18.75,'y'=>49.2);$S=mytn_stanice_siet();$i=5;$k=array_search('Košice',array_column($S,0));
    foreach(array(2=>array('online',array('v'=>30.5,'rus'=>'350q1a','ciel'=>$k,'misia'=>'Rýchlik do stanice Košice')),3=>array('volne',array('v'=>0,'rus'=>'754','stoji'=>$i,'sod'=>$t-540000,'mes'=>0,'voz'=>array(),'vlak'=>'voľná jazda'))) as $u=>$q){$wpdb->replace('wp_mytn_hraci',array('user_id'=>$u,'rezim'=>$q[0],'data'=>wp_json_encode($q[1]+$a),'cas'=>$t+3000));}mytn_vypravca_zapis(4,true,$i);""")
    tu(h='b' * 32, kde='jazda'); ko = Kto('h5'); tu(ko, ko.f('wp-admin/admin-ajax.php?action=rest-nonce')[1], h=g); s, h = A.f(TE); p = re.sub(r'<[^>]+>', ' ', h)
    ok('práve teraz: vlaky, miesto, cieľ, rýchlosť', [s] + [x in p for x in ('Gorila', '3 vozne', 'Rýchlik do stanice Košice', '110 km/h', 'dovolené 120', 'meškanie 4 min', 'stojí v stanici ' + php('echo mytn_stanice_siet()[5][0];'), 'už 9 min', 'Riadi premávku', 'Je v menu', '1 v jazde, 1 v menu')], [200] + [True] * 11); ok('súčty', re.findall(r'<b>(\d+)</b></div>', h)[:4], ['6', '3', '1', '2'])
    ok('obnovovanie len pre správcu', ['st-k' in A.f('wp-admin/admin-ajax.php?action=mytn_teraz')[1], H.f('wp-admin/admin-ajax.php?action=mytn_teraz')[0]], [True, 403]); tu(h='b' * 32, koniec=1); ok('odchod', sql("SELECT COUNT(*) FROM wp_mytn_tu WHERE user_id = 0"), '1')
    c = (WP / 'chyby.log'); c = c.read_text() if c.exists() else ''; ok('bez chýb PHP a databázy', sorted(set(x for x in re.findall(r'(?:PHP|WordPress database error).{0,250}', c) if 'wordpress.org' not in x)), [])
    A.f(PO, f() | {'text': 'Víkend s dvojnásobnou odmenou začína v sobotu o 8:00. Nezabudni si opraviť rušeň v depe.'}); subprocess.run(['node', str(R / 'tools/skusky/oznamy-obr.mjs'), U, OBR or '/tmp/oznamy'], check=True)
finally: os.killpg(srv.pid, signal.SIGKILL)
print('Nesedí: %d' % zle if zle else 'Všetko sedí'); sys.exit(1 if zle else 0)
