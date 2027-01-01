#!/usr/bin/env python3
"""Zrušenie účtu na skutočnom WordPresse s vlastnou dočasnou databázou MariaDB: všetky záznamy hráča zmiznú, ostatným hráčom sa nič nezmení.

python3 tools/skusky/ucet-zmaz.py <priečinok s rozbaleným WordPressom> <hedlajner-my/plugins>   (WordPress ako pri wordpress.py, beží do minúty)
Každej tabuľke mytn_, myc_ aj mypl_ vloží riadky dvoch hráčov a správcu. Nová tabuľka s číslom hráča, na ktorú sa pri rušení účtu zabudlo, sa tu nahlási."""
import json, os, re, shutil, subprocess, sys, tempfile, time
R = os.path.realpath(os.path.join(os.path.dirname(__file__), '../..')); WP0, PL = map(os.path.realpath, sys.argv[1:3])
D = tempfile.mkdtemp(prefix='mytn-zmaz-'); W, S = D + '/w', D + '/s'; ZLE = []; ja = subprocess.run(['id', '-un'], capture_output=True, text=True).stdout.strip()
KTO = {'user_id', 'uid', 'kto', 'od', 'komu', 'hrac', 'a', 'b', 'plati', 'dostane', 'autor', 'author_id', 'owner'}  # stĺpce, v ktorých býva číslo hráča
NIE = {('mytn_oznamy', 'od'), ('mytn_akcie', 'od'), ('mytn_vys_hlas', 'od'), ('mytn_chyby', 'od'), ('mytn_priemysel', 'od'), ('mytn_sypky', 'od'), ('mytn_bane', 'od'), ('mytn_tu', 'od'), ('mytn_vysetrenia', 'od'),
       ('mytn_zasahy_rv', 'kto')}  # tu je „od“ čas; v zasahy_rv je nula „hra“, preto pri správcovi číslo ostáva
def over(co, ok, x=''): print('ok   ' if ok else 'ZLE  ', co, x if not ok else '', flush=True); ok or ZLE.append(co)
def sql(q):
    r = subprocess.run(['mariadb', '-S', S, '-N', '-B', 'wp', '-e', q], capture_output=True, text=True)
    if r.returncode: raise SystemExit(f'SQL: {r.stderr} {q[:400]}')
    return r.stdout
def php(k):
    r = subprocess.run(['php', '-d', 'display_errors=stderr', '-r', "$_SERVER['HTTP_HOST']='127.0.0.1';define('WP_ADMIN',true);require 'wp-load.php';require_once 'wp-admin/includes/user.php';global $wpdb;" + k], cwd=W, capture_output=True, text=True)
    if r.returncode or 'Fatal' in r.stderr: print(r.stderr[-1500:])
    return r.stdout.split('@@')[-1]
db = subprocess.Popen(['true'])
try:
    shutil.copytree(WP0, W)
    for f in ('database', 'mu-plugins'): shutil.rmtree(f'{W}/wp-content/{f}', ignore_errors=True)
    os.path.exists(W + '/wp-content/db.php') and os.remove(W + '/wp-content/db.php')
    subprocess.run(['mariadb-install-db', '--no-defaults', f'--datadir={D}/db', '--auth-root-authentication-method=socket', f'--user={ja}'], capture_output=True, check=True)
    db = subprocess.Popen(['mariadbd', '--no-defaults', f'--datadir={D}/db', f'--socket={S}', '--skip-networking', f'--user={ja}', f'--pid-file={D}/pid'], stderr=open(D + '/db.log', 'w'))
    for _ in range(100):
        if subprocess.run(['mariadb', '-S', S, '-e', 'CREATE DATABASE IF NOT EXISTS wp'], capture_output=True).returncode == 0: break
        time.sleep(0.2)
    open(W + '/wp-config.php', 'w').write(f"""<?php
define('DB_NAME','wp');define('DB_USER','{ja}');define('DB_PASSWORD','');define('DB_HOST','localhost:{S}');define('DB_CHARSET','utf8mb4');define('DB_COLLATE','');
foreach(array('AUTH_KEY','SECURE_AUTH_KEY','LOGGED_IN_KEY','NONCE_KEY','AUTH_SALT','SECURE_AUTH_SALT','LOGGED_IN_SALT','NONCE_SALT') as $k){{define($k,'skuska'.$k);}}
$table_prefix='wp_';define('WP_DEBUG',true);define('WP_DEBUG_LOG','{D}/php.log');define('WP_DEBUG_DISPLAY',false);define('WP_HTTP_BLOCK_EXTERNAL',true);define('DISABLE_WP_CRON',true);define('WP_HOME','http://127.0.0.1');define('WP_SITEURL','http://127.0.0.1');
if(!defined('ABSPATH')){{define('ABSPATH',__DIR__.'/');}}require_once ABSPATH.'wp-settings.php';
""")
    subprocess.run(['php', '-r', "$_SERVER['HTTP_HOST']='127.0.0.1';define('WP_INSTALLING',true);require 'wp-load.php';require 'wp-admin/includes/upgrade.php';wp_install('Skúška','spravca','s@example.com',true,'','skuska');"], cwd=W, capture_output=True, check=True)
    for p in ('my-users', 'my-chat', 'my-hermes'): shutil.copytree(f'{PL}/{p}', f'{W}/wp-content/plugins/{p}')
    P = W + '/wp-content/plugins/my-trains'; os.makedirs(P)
    for v in ('includes', 'data', 'assets'): shutil.copytree(f'{R}/{v}', f'{P}/{v}')
    shutil.copy(R + '/my-trains.php', P)
    o = php("require_once 'wp-admin/includes/plugin.php';foreach(array('my-users/my-users.php','my-chat/my-chat.php','my-hermes/my-hermes.php','my-trains/my-trains.php') as $p){$r=activate_plugin($p);if(is_wp_error($r)){echo '@@'.$r->get_error_message();exit;}}echo '@@ok';"); over('doplnky sa zapli', o == 'ok', o)
    for _ in range(12):
        php("do_action('admin_init');")
        if 'wp_mytn_vlast_log' in sql('SHOW TABLES') and 'wp_mytn_zaznamy' in sql('SHOW TABLES'): break
    U = json.loads(php("$o=array();foreach(array('adam','beata','cyril','prazdny') as $n){$u=wp_create_user($n,'skuska-heslo',$n.'@example.test');wp_update_user(array('ID'=>$u,'display_name'=>'Hráč '.$n));$o[]=$u;}$s=wp_create_user('spravca2','skuska-heslo','s2@example.test');(new WP_User($s))->set_role('administrator');$o[]=$s;echo '@@'.json_encode($o);"))
    A, B, C, E, Z = U
    T = {}
    for t in [x for x in sql('SHOW TABLES').split() if re.match(r'wp_(mytn|myc|mypl)_', x)]:
        T[t[3:]] = [l.split('\t') for l in sql(f'SHOW COLUMNS FROM {t}').splitlines()]
    H = {t: [c[0] for c in S_ if c[0] in KTO and (t, c[0]) not in NIE] for t, S_ in T.items()}; H = {t: v for t, v in H.items() if v}
    print('     tabuľky s číslom hráča:', len(H))
    por = 1000
    def vloz(t, kto):
        """Riadok s vyplnenými všetkými stĺpcami; kto = stĺpec -> číslo hráča."""
        global por
        por += 1; h = []
        for n, typ, _, _, _, ex in T[t]:
            if 'auto_increment' in ex: continue
            if n in kto: v = f"'u{kto[n]}'" if t in ('mytn_oznamy_kto', 'mytn_tu') and n == 'kto' else kto[n]
            elif t == 'mytn_vys' and n == 'komu': v = "',1,'"
            elif 'int' in typ: v = por % 100 if 'tinyint' in typ else por
            elif typ.startswith('date'): v = "'2026-12-%02d'" % (por % 28 + 1)
            elif 'text' in typ: v = "'{}'"
            elif 'enum' in typ: v = "''"
            else: v = f"'x{por}'"[:int(re.search(r'\d+', typ)[0]) + 2] if re.search(r'char\((\d+)', typ) and int(re.search(r'\d+', typ)[0]) > 5 else f"'{por % 10}'"
            h.append((n, v))
        if t in ('mytn_obchod',): h = [(n, "'hotova'" if n == 'stav' else 1000 if n == 'koniec' else v) for n, v in h]
        sql(f"INSERT INTO wp_{t} ({','.join(n for n, _ in h)}) VALUES ({','.join(str(v) for _, v in h)})")
    H.pop('mytn_vys', None); H['mytn_vys'] = ['od']; H.pop('mytn_navst', None)
    sql('DELETE FROM wp_mytn_profil; DELETE FROM wp_myc_members')
    for t, st in sorted(H.items()):
        for kto in ([{s: A for s in st}, {s: B for s in st}] + ([{s: (A if s == x else B) for s in st} for x in st] if len(st) > 1 and t != 'mytn_tu' else [])): vloz(t, kto)
    odt = lambda t, u: sql(f"SELECT * FROM wp_{t} WHERE " + ' AND '.join(f"CAST({s} AS CHAR) IN ('{u}','u{u}')" for s in H[t]) + ' ORDER BY 1,2')
    PRED = {t: odt(t, B) for t in H}
    # skutočné prípady: obchody dnes a včera, výpis druhého hráča, nehody, správy v chate, víťaz súťaže
    php(f"""$n=time();$t=mytn_obch_tab();$ph=$wpdb->prefix.'mytn_pohyby';$wpdb->query("DELETE FROM $ph");$wpdb->query("DELETE FROM $t");
    foreach(array('vcera'=>$n-3*DAY_IN_SECONDS,'dnes'=>$n) as $k=>$c){{$wpdb->insert($t,array('typ'=>'eur','druh'=>'eur','popis'=>'Poslané eurá','kto'=>{A},'komu'=>{B},'plati'=>{A},'dostane'=>{B},'cena'=>700,'stav'=>'hotova','cas'=>$c,'koniec'=>$c,'raz'=>$k));$i=$wpdb->insert_id;
    foreach(array(array({A},'a','Pre hráča Hráč beata',-700),array({B},'b','Od hráča Hráč adam',700)) as $q){{$wpdb->insert($ph,array('user_id'=>$q[0],'cas'=>$c*1000,'druh'=>'eur','suma'=>$q[3],'popis'=>$q[2],'raz'=>"obchod-$i-$q[1]"));}}}}
    $wpdb->insert($t,array('typ'=>'predaj','druh'=>'depo','popis'=>'x','kto'=>{B},'komu'=>{C},'plati'=>{C},'dostane'=>{B},'cena'=>5,'stav'=>'hotova','cas'=>$n,'koniec'=>$n,'raz'=>'cudzi'));
    $wpdb->insert($ph,array('user_id'=>{A},'cas'=>$n*1000,'druh'=>'uvitanie','suma'=>5,'popis'=>'u','raz'=>'uvitanie-x'));
    mytn_rv_zapis({B},0,'obchod','Hráč adam ti posiela 700 €. Peniaze máš na účte.');
    $h=$wpdb->prefix.'mytn_havarie';foreach(array(array(0,0,array('vinnici'=>array({A}),'x'=>'vozne')),array(0,{B},array('typ'=>'kanon','x'=>'kanon','verdikt'=>'Tvoj vlak zničila posádka hráča Hráč adam z pancierového vlaku.')),array(0,{B},array('x'=>'cudzia','hraci'=>array(array('id'=>{A}*10+1))))) as $q){{$wpdb->insert($h,array('cas'=>7,'a'=>$q[0],'b'=>$q[1],'data'=>wp_json_encode($q[2])));}}
    update_option('mytn_sutaz_v_2026-01-31',wp_json_encode(array('uid'=>{A},'cas'=>5,'eur'=>9)));update_option('mytn_trasa_odm',array(array('u'=>{A},'m'=>1),array('u'=>{B},'m'=>2)));mytn_vypravca_zapis({A},true);mytn_vypravca_zapis({B},true);
    update_option('mhr_guard_log',array(array('t'=>$n,'who'=>'Hráč adam (#{A})','text'=>'tajné'),array('t'=>$n,'who'=>'Hráč beata (#{B})','text'=>'iné')));
    $wpdb->query('DELETE FROM '.myc_t('rooms'));$wpdb->query('DELETE FROM '.myc_t('messages'));$wpdb->query('DELETE FROM '.myc_t('members'));
    foreach(array(1,2) as $i){{$wpdb->insert(myc_t('rooms'),array('id'=>$i,'slug'=>"k$i",'name'=>"k$i",'grp'=>'channel','kind'=>'channel','owner'=>{A},'active'=>1));$wpdb->insert(myc_t('members'),array('room_id'=>$i,'user_id'=>{A},'role'=>'owner'));}}$wpdb->insert(myc_t('members'),array('room_id'=>1,'user_id'=>{B},'role'=>'member'));
    for($i=0;$i<700;$i++){{$u=$i%2?{A}:{B};$wpdb->insert(myc_t('messages'),array('room_id'=>1,'user_id'=>$u,'nick'=>'n'.$u,'body'=>myc_encrypt('tajné '.$i),'created'=>$n));}}
    update_user_meta({A},'mytn_tresty','x');""")
    PEN = sql(f'SELECT xp,peniaze FROM wp_mytn_profil WHERE user_id={B}'); PRED['myc_messages'] = sql(f'SELECT * FROM wp_myc_messages WHERE user_id={B}'); PRED['myc_members'] = None; [PRED.pop(t, None) for t in ('mytn_obchod', 'mytn_pohyby', 'mytn_zasahy_rv', 'mytn_havarie', 'myc_rooms')]
    LOG = lambda: [l for l in (open(D + '/php.log').read().splitlines() if os.path.exists(D + '/php.log') else []) if re.search(r'Fatal|Warning|database error', l)]
    n0 = len(LOG()); t0 = time.time(); o = php(f"echo '@@'.json_encode(wp_delete_user({A}));"); print(f'     zrušenie trvalo {time.time() - t0:.1f} s'); over('účet hráča sa zrušil', o == 'true', o)
    zv = {f'{t}.{s}': n for t, st in H.items() for s in st if (n := int(sql(f"SELECT COUNT(*) FROM wp_{t} WHERE CAST({s} AS CHAR) IN ('{A}','u{A}')"))) and t != 'myc_messages'}
    over('v žiadnej tabuľke neostalo číslo hráča', not zv, str(zv))
    ch = [t for t, r in PRED.items() if r is not None and (sql(f'SELECT * FROM wp_{t} WHERE user_id={B}') if t == 'myc_messages' else odt(t, B)) != r]; over('riadky druhého hráča sa nezmenili', not ch, str(ch)); over('skúsenosti a peniaze druhého hráča sa nezmenili', PEN and PEN == sql(f'SELECT xp,peniaze FROM wp_mytn_profil WHERE user_id={B}'))
    over('výpis druhého hráča: sumy ostali, meno nie', sql(f"SELECT suma,popis FROM wp_mytn_pohyby WHERE user_id={B}").splitlines() == ['700\tOd hráča Zrušený účet'] * 2, sql('SELECT * FROM wp_mytn_pohyby'))
    over('správa o obchode je bez mena', 'Zrušený účet ti posiela 700' in sql('SELECT text FROM wp_mytn_zasahy_rv') and 'adam' not in sql('SELECT text FROM wp_mytn_zasahy_rv'))
    over('z uvítania ostal len odtlačok bez čísla', sql("SELECT user_id FROM wp_mytn_pohyby WHERE druh='uvitanie'").strip() == '0')
    over('včerajší obchod preč, dnešný bez čísla, cudzí ostal', sql(f"SELECT raz,kto,komu FROM wp_mytn_obchod ORDER BY raz").split() == ['cudzi', str(B), str(C), 'dnes', '0', str(B)], sql('SELECT * FROM wp_mytn_obchod'))
    over('denný strop druhého hráča platí ďalej', php(f"echo '@@'.mytn_obch_dnes({B})['dostal'];") == '700'); over('upratanie je naplánované', php("echo '@@'.(wp_next_scheduled('mytn_zmaz_zvysky')>time()?1:0);") == '1')
    php("$wpdb->query('UPDATE '.mytn_obch_tab().' SET koniec=5');do_action('mytn_zmaz_zvysky');"); over('po polnoci zmizne aj dnešný, cudzí ostane', sql('SELECT raz FROM wp_mytn_obchod').split() == ['cudzi'])
    d = sql('SELECT data FROM wp_mytn_havarie WHERE cas=7'); over('nehody: vozne hráča preč, cudzie ostali, meno strelca nie', 'vozne' not in d and 'cudzia' in d and 'kanon' in d and 'adam' not in d and 'zrušeného' in json.loads([l for l in d.splitlines() if 'kanon' in l][0].replace('\\\\', '\\'))['verdikt'], d)
    over('súťaž, odmietnuté odmeny, výpravcovia, záznam Hermesa', php(f"echo '@@'.json_encode(array(json_decode(get_option('mytn_sutaz_v_2026-01-31'),true)['uid'],array_column(get_option('mytn_trasa_odm'),'u'),array_column(get_option('mytn_dispecer'),'id'),count(get_option('mhr_guard_log'))));") == json.dumps([0, [B], [B], 1], separators=(',', ':')))
    over('nastavenia účtu preč', sql(f'SELECT COUNT(*) FROM wp_usermeta WHERE user_id={A}').strip() == '0')
    o = php(f"$b=0;$L=$wpdb->get_results('SELECT * FROM '.myc_t('messages'));foreach($L as $m){{if((int)$m->user_id==={A}&&(''!==(string)myc_decrypt($m->body)||''!==$m->nick||!$m->deleted)){{$b++;}}}}echo '@@'.$b.' '.count($L);"); over('správy v chate sú prázdne a označené ako vymazané', o == '0 700', o)
    over('zvyšok príloh je naplánovaný po dávkach', php("echo '@@'.count(array_filter(_get_cron_array(),fn($c)=>isset($c['myc_zrus_davka'])));") == '1')
    over('kanál prevzal člen, prázdny je vypnutý', sql('SELECT id,owner,active FROM wp_myc_rooms ORDER BY id').split() == ['1', str(B), '1', '2', '0', '0'], sql('SELECT id,owner,active FROM wp_myc_rooms'))
    # účet bez údajov: zmizne len on
    st = lambda: {t: sql(f'SELECT * FROM wp_{t}') for t in T if t != 'mytn_nakupy'}
    s0 = st(); over('účet bez údajov sa zruší', php(f"echo '@@'.json_encode(wp_delete_user({E}));") == 'true'); s1 = st(); over('a nič iné sa nezmení', s0 == s1, str([t for t in s0 if s0[t] != s1[t]]))
    # správca: sám si účet zrušiť nemôže, po zmazaní iným správcom úpravy mapy a zásahy ostanú
    sql(f"INSERT INTO wp_mytn_mapa (stvorec,koncept,zverejnene,zmena) VALUES ('skuska','k','z','2026-12-30')") if 'mytn_mapa' in T else None
    sql(f"INSERT INTO wp_mytn_mapa_historia (kedy,kto,pocet,poznamka,data) VALUES ('2026-12-30',{Z},7,'uprava spravcu','{{}}'); INSERT INTO wp_mytn_vlast_log (cas,kto,typ,od,komu,co,popis,pred) VALUES (1,{Z},'depo',{B},{C},'prevod','zasah spravcu','')")
    over('správca má v účte tlačidlo na zrušenie schované', php(f"wp_set_current_user({Z});echo '@@'.(current_user_can('edit_posts')?1:0);") == '1')
    m0 = sql('SELECT * FROM wp_mytn_mapa'); over('účet správcu sa zmaže iným správcom', php(f"wp_set_current_user(1);echo '@@'.json_encode(wp_delete_user({Z}));") == 'true')
    over('úpravy mapy a zásahy správcu v hre ostali bez jeho čísla', sql('SELECT * FROM wp_mytn_mapa') == m0 and sql("SELECT kto,pocet FROM wp_mytn_mapa_historia WHERE poznamka='uprava spravcu'").split() == ['0', '7'] and sql("SELECT kto,od,komu FROM wp_mytn_vlast_log WHERE popis='zasah spravcu'").split() == ['0', str(B), str(C)])
    h = php("echo '@@'.my_users_zrusenie_html();"); over('pred zrušením je zoznam, čo zmizne', 'My Trains: skúsenosti' in h and 'Chat: všetky tvoje správy' in h and 'Meno, e-mail' in h, h)
    L = LOG()[n0:]; over('bez chýb PHP a databázy', not L, '\n'.join(sorted(set(re.sub(r'^\[[^]]*\] ', '', l)[:300] for l in L))[:6]))
finally:
    db.terminate(); db.wait(); shutil.rmtree(D, ignore_errors=True)
print(f'CHYBY: {len(ZLE)}' if ZLE else 'bez chýb'); sys.exit(1 if ZLE else 0)
