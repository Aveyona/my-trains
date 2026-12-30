#!/usr/bin/env python3
"""Doplnok na skutočnom WordPresse s databázou MariaDB: prechod zo starej verzie na novú, nová databáza, tabuľky, verejné stránky, rozhranie a všetky stránky administrácie.

python3 tools/skusky/wordpress.py <priečinok s rozbaleným WordPressom> [stará verzia v gite, napr. origin/main] [ďalšie mu-plugins]
Treba php s mysqli a mariadb-server. WordPress bez sťahovania z wordpress.org: npm pack @wp-playground/wordpress-builds, vnútri je wp-6.5.zip.
Databázu si spustí vlastnú v dočasnom priečinku a na konci ju vypne. Von na internet nič neposiela. Asi minúta.
PORADIE=súbor so zoznamom ciest: skúsi nahrávanie po jednom súbore v tomto poradí a po každom otvorí stránky. my-trains.php@0.614.0 = nové require so starým číslom verzie."""
import json, os, re, shutil, socket, subprocess, sys, tempfile, time, urllib.request, urllib.error
R = os.path.realpath(os.path.join(os.path.dirname(__file__), '../..')); WP0 = os.path.realpath(sys.argv[1]); STARA = sys.argv[2] if len(sys.argv) > 2 else 'origin/main'
D = tempfile.mkdtemp(prefix='mytn-wp-'); W = D + '/w'; S = D + '/s'; ZLE = []; P = W + '/wp-content/plugins/my-trains'
def over(co, ok, x=''):
    print('ok   ' if ok else 'ZLE  ', co, x, flush=True); ok or ZLE.append(co)
def port():
    with socket.socket() as s: s.bind(('127.0.0.1', 0)); return s.getsockname()[1]
def php(kod, *a):
    r = subprocess.run(['php', '-d', 'display_errors=stderr', '-r', kod, *a], cwd=W, capture_output=True, text=True); return r.stdout.strip(), r.stderr.strip(), r.returncode
def sql(q):
    return subprocess.run(['mariadb', '-S', S, '-N', '-B', 'wp', '-e', q], capture_output=True, text=True, check=True).stdout
def doplnok(verzia, cislo=''):
    shutil.rmtree(P, ignore_errors=True); os.makedirs(P); V = ['my-trains.php', 'includes', 'data', 'assets']
    if verzia: subprocess.run(['tar', 'x', '-C', P], input=subprocess.run(['git', '-C', R, 'archive', verzia, *V], capture_output=True, check=True).stdout, check=True)
    else:
        for v in V:
            z, k = f'{R}/{v}', f'{P}/{v}'; os.makedirs(os.path.dirname(k), exist_ok=True); shutil.copytree(z, k) if os.path.isdir(z) else shutil.copy(z, k)
    if cislo:
        f = P + '/my-trains.php'; t = open(f).read(); t = re.sub(r"(const MYTN_VERSION = ')[^']+", r'\g<1>' + cislo, t); assert cislo in t; open(f, 'w').write(t)
ZAV = "$_SERVER['HTTP_HOST']='127.0.0.1:PORT';define('WP_ADMIN',true);require 'wp-load.php';"
srv = None
db = subprocess.Popen(['true'])
try:
    shutil.copytree(WP0, W); os.makedirs(D + '/db')
    for f in ('database', 'mu-plugins', 'db.php'): shutil.rmtree(f'{W}/wp-content/{f}', ignore_errors=True) if os.path.isdir(f'{W}/wp-content/{f}') else os.path.exists(f'{W}/wp-content/{f}') and os.remove(f'{W}/wp-content/{f}')
    ja = subprocess.run(['id', '-un'], capture_output=True, text=True).stdout.strip()
    subprocess.run(['mariadb-install-db', '--no-defaults', f'--datadir={D}/db', '--auth-root-authentication-method=socket', f'--user={ja}'], capture_output=True, check=True)
    db = subprocess.Popen(['mariadbd', '--no-defaults', f'--datadir={D}/db', f'--socket={S}', '--skip-networking', f'--user={ja}', f'--pid-file={D}/pid'], stderr=open(D + '/db.log', 'w'))
    for _ in range(100):
        if subprocess.run(['mariadb', '-S', S, '-e', 'SELECT 1'], capture_output=True).returncode == 0: break
        time.sleep(0.2)
    PO = port(); U = f'http://127.0.0.1:{PO}'; ZAV = ZAV.replace('PORT', str(PO))
    open(W + '/wp-config.php', 'w').write(f"""<?php
define('DB_NAME','wp');define('DB_USER','{ja}');define('DB_PASSWORD','');define('DB_HOST','localhost:{S}');define('DB_CHARSET','utf8mb4');define('DB_COLLATE','');
foreach(array('AUTH_KEY','SECURE_AUTH_KEY','LOGGED_IN_KEY','NONCE_KEY','AUTH_SALT','SECURE_AUTH_SALT','LOGGED_IN_SALT','NONCE_SALT') as $k){{define($k,'skuska'.$k);}}
$table_prefix='wp_';define('WP_DEBUG',true);define('WP_DEBUG_LOG','{D}/php.log');define('WP_DEBUG_DISPLAY',false);define('WP_HTTP_BLOCK_EXTERNAL',true);define('DISABLE_WP_CRON',true);
define('WP_HOME','{U}');define('WP_SITEURL','{U}');define('AUTOMATIC_UPDATER_DISABLED',true);
if(!defined('ABSPATH')){{define('ABSPATH',__DIR__.'/');}}require_once ABSPATH.'wp-settings.php';
""")
    os.makedirs(W + '/wp-content/mu-plugins'); [shutil.copy(m, W + '/wp-content/mu-plugins/') for m in sys.argv[3:]]
    def novy_web():
        sql_root = ['mariadb', '-S', S, '-e', 'DROP DATABASE IF EXISTS wp; CREATE DATABASE wp']; subprocess.run(sql_root, check=True)
        o, e, k = php(f"$_SERVER['HTTP_HOST']='127.0.0.1:{PO}';define('WP_INSTALLING',true);require 'wp-load.php';require 'wp-admin/includes/upgrade.php';wp_install('Skúška','spravca','s@example.com',true,'','skuska');echo 'ok';"); assert o.endswith('ok'), (o, e)
    def zapni():
        o, e, k = php(ZAV + "require_once 'wp-admin/includes/plugin.php';$r=activate_plugin('my-trains/my-trains.php');echo is_wp_error($r)?$r->get_error_message():'ok';"); over('zapnutie doplnku', o.endswith('ok') and k == 0, (o + ' ' + e)[-600:] if not o.endswith('ok') else '')
    def otvor(c, cookie=''):
        q = urllib.request.Request(U + c, headers={'Cookie': cookie} if cookie else {})
        try:
            with urllib.request.urlopen(q, timeout=60) as r: return r.status, r.read().decode('utf8', 'replace')
        except urllib.error.HTTPError as e: return e.code, e.read().decode('utf8', 'replace')
        except Exception as e: return 0, str(e)
    def tabulky(): return set(x for x in sql("SHOW TABLES LIKE 'wp\\_mytn\\_%'").split())
    def stlpce(): return {t: sorted(re.findall(r'^(\S+)\t(\S+)', sql(f'SHOW COLUMNS FROM {t}'), re.M)) for t in tabulky()}
    def kluce(): return {t: sorted(set(tuple(l.split('\t')[i] for i in (1, 2, 3, 4)) for l in sql(f'SHOW INDEX FROM {t}').splitlines())) for t in tabulky()}
    srv = subprocess.Popen(['php', '-d', 'opcache.enable=0', '-S', f'127.0.0.1:{PO}', '-t', W], env={**os.environ, 'PHP_CLI_SERVER_WORKERS': '4'}, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

    print('== zo staršej verzie', STARA); novy_web(); doplnok(STARA); zapni(); otvor('/'); otvor('/'); A = stlpce(); print('     tabuliek:', len(A))
    sql("INSERT INTO wp_mytn_herna (user_id,den,prehra,tocenia,vsadene,vyhrate) VALUES (1,'2026-12-29',40,3,100,60)") if 'wp_mytn_herna' in A else None
    if os.environ.get('PORADIE'): # nahrávanie po jednom súbore: po každom musí web odpovedať
        ck = php(ZAV + "$t=time()+3600;foreach(array('auth','logged_in') as $s){echo ($s==='auth'?AUTH_COOKIE:LOGGED_IN_COOKIE).'='.rawurlencode(wp_generate_auth_cookie(1,$t,$s)).'; ';}")[0].strip('; '); dl = lambda: [l for l in (open(D + '/php.log').read().splitlines() if os.path.exists(D + '/php.log') else []) if re.search('Fatal|Uncaught|Parse error|my-trains', l)]; n0 = len(dl()); krok = 0
        for r in open(os.environ['PORADIE']).read().split():
            f, _, cis = r.partition('@'); t = open(f'{R}/{f}', 'rb').read(); krok += 1
            if cis: t = re.sub(rb"(const MYTN_VERSION = ')[^']+", rb'\g<1>' + cis.encode(), t)
            os.makedirs(os.path.dirname(f'{P}/{f}'), exist_ok=True); open(f'{P}/{f}', 'wb').write(t)
            if f.startswith('assets/'): continue
            K = [(c, otvor(c, k)[0]) for c, k in (('/', ''), ('/trains', ''), ('/trains', ck), ('/trains/novinky', ''), ('/index.php?rest_route=/my-trains/v1/verzia', ''), ('/wp-admin/admin.php?page=my-trains', ck))]; Z = [q for q in K if q[1] != 200]; L = dl()
            if Z or len(L) > n0: over('nahratie ' + r, False, f'{Z} ' + ' '.join(sorted(set(re.sub(r'^\[[^\]]*\] ', '', l)[:300] for l in L[n0:]))[:2]))
            n0 = len(L)
        ch = [f for f in subprocess.run(['git', '-C', R, 'diff', '--name-only', STARA, 'HEAD', '--', 'my-trains.php', 'includes', 'data', 'assets'], capture_output=True, text=True).stdout.split() if open(f'{R}/{f}', 'rb').read() != (open(f'{P}/{f}', 'rb').read() if os.path.exists(f'{P}/{f}') else b'')]
        over(f'nahrávanie po súboroch, {krok} krokov, nič nechýba', not ch, ', '.join(ch))
    doplnok('', '99.0.0')
    for _ in range(12):
        k, t = otvor('/'); 
        if sql("SELECT option_value FROM wp_options WHERE option_name='mytn_db_st'").strip().endswith('99.0.0'): break
    else: over('prechod na novú verziu dobehol', False)
    over('po výmene súborov web odpovedá', k == 200, str(k)); B, BK = stlpce(), kluce(); print('     nové tabuľky:', ', '.join(sorted(set(B) - set(A))) or 'žiadne'); print('     nové stĺpce:', ', '.join(f'{t}.{c[0]}' for t in sorted(A) for c in B.get(t, []) if c not in A[t]) or 'žiadne')
    over('nič nezmizlo', all(set(A[t]) <= set(B.get(t, [])) for t in A)); 
    if 'wp_mytn_herna' in A: over('údaje herne ostali', sql('SELECT prehra,tocenia,vsadene,vyhrate FROM wp_mytn_herna WHERE user_id=1').split() == ['40', '3', '100', '60'])
    print('== nová databáza'); novy_web(); zapni(); [otvor('/') for _ in range(4)]; C, CK = stlpce(), kluce()
    over('nová databáza má rovnaké tabuľky ako prechod zo starej', B == C, ', '.join(t for t in set(B) | set(C) if B.get(t) != C.get(t))); over('aj rovnaké kľúče', BK == CK, ', '.join(t for t in set(BK) | set(CK) if BK.get(t) != CK.get(t)))

    print('== stránky')
    for c in ['/', '/trains', '/trains/grafikony', '/trains/editor', '/trains/novinky', '/trains/novinky/moj-biznis', '/wp-json/my-trains/v1/verzia', '/wp-json/my-trains/v1/dennik', '/wp-json/my-trains/v1/noviny?co=sk', '/wp-json/my-trains/v1/noviny?co=web', '/wp-json/my-trains/v1/noviny?co=trasa&st=0', '/wp-json/my-trains/v1/noviny?co[]=sk&st[]=0']:
        k, t = otvor(c if '/wp-json/' not in c else '/index.php?rest_route=' + c[8:].replace('?', '&')); over(c, k == (400 if '[]' in c else 200) and 'critical error' not in t, f'{k}, {len(t)} znakov')
    o, e, k = php(ZAV + "$t=time()+3600;foreach(array('auth','logged_in') as $s){echo ($s==='auth'?AUTH_COOKIE:LOGGED_IN_COOKIE).'='.rawurlencode(wp_generate_auth_cookie(1,$t,$s)).'; ';}"); ck = o.strip('; ')
    k, t = otvor('/wp-admin/index.php', ck); over('nástenka administrácie', k == 200 and 'wpadminbar' in t, str(k)); M = sorted(set(re.findall(r"page=(mytn[\w-]*|my-trains[\w-]*)", t))); over('menu My Trains', len(M) > 3, ', '.join(M))
    for m in [m for m in M if m != 'my-trains-editor']: # Map editor presmeruje na hru, skúša sa vyššie
        k, t = otvor('/wp-admin/admin.php?page=' + m, ck); over('administrácia ' + m, k == 200 and 'critical error' not in t and '</html>' in t, f'{k}, {len(t)} znakov')
    # pôžička a podnik pre dvoch hráčov cez skutočné rozhranie a databázu
    o, e, k = php(ZAV + r"""$R=function($u,$c,$b){wp_set_current_user($u);$q=new WP_REST_Request('POST','/my-trains/v1/'.$c);$q->set_header('Content-Type','application/json');$q->set_body(json_encode($b));$r=rest_do_request($q);return $r->is_error()?$r->as_error()->get_error_message():$r->get_data();};
$a=wp_create_user('skuska-a',wp_generate_password(),'a@example.test');$b=wp_create_user('skuska-b',wp_generate_password(),'b@example.test');foreach(array($a,$b) as $u){mytn_profil_zaloz($u);}$P=fn($u)=>(int)mytn_profil($u)['peniaze'];
$z=$P($a);$s=$R($a,'banka',array('akcia'=>'stav'));$l=mytn_banka_splatka(50000,30,$s['urok']);$r=$R($a,'banka',array('akcia'=>'pozicaj','suma'=>50000,'dni'=>30,'splatka'=>$l));$o=array('poz'=>is_array($r)?$P($a)-$z:$r);$r2=$R($a,'banka',array('akcia'=>'pozicaj','suma'=>50000,'dni'=>30,'splatka'=>$l));$o['druha']=is_string($r2);mytn_na_ucet($a,1000,'uloha','skúška');$r=$R($a,'banka',array('akcia'=>'splat','cena'=>$r['p']['vsetko']??0));$o['splat']=is_array($r)&&null===$r['p']?$P($a)-$z:$r;
$n=mytn_prm_nast();$id=array_key_first(mytn_prm_miesta());foreach(array($a,$b) as $u){mytn_na_ucet($u,$n['cena_'.$id],'uloha','skúška');$r=$R($u,'priemysel',array('akcia'=>'kup','podnik'=>$id,'cena'=>$n['cena_'.$id]));$o['kup'][]=is_array($r)?1:$r;}$o['maj']=count(mytn_prm_riadky($id)[$id]??array());
foreach(array($a,$b) as $u){mytn_na_ucet($u,1600000,'uloha','skúška');$r=$R($u,'letiska',array('akcia'=>'kup','letisko'=>'kosice','cena'=>1600000));$o['let'][]=is_array($r)?1:$r;}$t=intdiv(time(),86400)*86400+86400+15*3600;$z=$P($a);mytn_let_dopln($t);mytn_let_vyplat($t);mytn_let_vyplat($t);$o['letz']=$P($a)-$z;$o['letd']=count(mytn_let_posledne('kosice'));$o['obch']=apply_filters('mytn_obchod_druhy',array())['letisko']['presun']('kosice',1,$b,$a,time());$r=$R($b,'letiska',array('akcia'=>'predaj','letisko'=>'kosice','cena'=>1280000));$o['letp']=is_array($r);
$T=time();$U=mytn_sta_posun(mytn_sta_den($T),1);mytn_sta_tik($T);foreach(array($a,$b) as $u){mytn_na_ucet($u,1010000,'uloha','skúška');$r=$R($u,'stadiony',array('akcia'=>'kup','stadion'=>'zilina','cena'=>1000000));$o['fut'][]=is_array($r)?1:$r;}$W=current(array_filter($R($a,'stadiony',array('akcia'=>'stav'))['z'],fn($q)=>isset($q['k'])));$z=$P($a);$r=$R($a,'stadiony',array('akcia'=>'stavka','zapas'=>$W['id'],'tip'=>'1','eur'=>200,'kurz'=>$W['k'][0]));$o['futs']=is_array($r)?$z-$P($a):$r;$r=$R($a,'stadiony',array('akcia'=>'stavka','zapas'=>$W['id'],'tip'=>'1','eur'=>200,'kurz'=>$W['k'][0]));$o['futd']=is_string($r);global $wpdb;$H=$wpdb->get_row('SELECT * FROM '.mytn_zap_tab()." WHERE dom='zilina' AND druh='L'");$wpdb->update(mytn_zap_tab(),array('den'=>$W['den']),array('id'=>$H->id));$wpdb->query('UPDATE '.mytn_sta_tab().' SET cas=cas-864000');$E=mytn_sta_cas($W['den'],21);$z=$P($a);$z2=$P($b);$o['futv']=mytn_zap_uprav((int)$H->id,'vysledok',$W['den'],3,0,$E);foreach(array(1,2) as $i){mytn_sta_zreb($E+1800);mytn_sta_vyplat($E+1800);}$s=$wpdb->get_row('SELECT * FROM '.mytn_stavky_tab().' WHERE user_id='.$a);$q=$wpdb->get_row('SELECT * FROM '.mytn_zap_tab()." WHERE dom='zilina' AND druh='P' AND den='".$W['den']."'");$x=156250+($q?($q->gd>$q->gh?62500:50000):0);$o['futz']=array($P($a)-$z-$x-$s->vyhra,$P($b)-$z2-$x,(int)($s->stav>0));$r=$R($b,'stadiony',array('akcia'=>'predaj','stadion'=>'zilina','cena'=>800000));$o['futp']=is_array($r);echo json_encode($o,JSON_UNESCAPED_UNICODE);"""); o = o or '{}'
    j = json.loads(o[o.index('{"'):] if '{"' in o else '{}'); over('pôžička: peniaze na účte, druhá nie, splatenie aj s úrokom', j.get('poz') == 50000 and j.get('druha') and j.get('splat') == 900, o[-200:] + e[-300:]); over('podnik kúpia dvaja hráči', j.get('kup') == [1, 1] and j.get('maj') == 2)
    over('letisko: kúpia dvaja, odhad sa vyplatí raz, druhý kus nedostane nik, predaj', [j.get(k) for k in ('let', 'letz', 'letd', 'obch', 'letp')] == [[1, 1], 12600, 1, False, True], str([j.get(k) for k in ('let', 'letz', 'letd', 'obch', 'letp')]))
    over('štadión: kúpia dvaja, stávka raz, výsledok sa vyplatí raz, predaj', [j.get(k) for k in ('fut', 'futs', 'futd', 'futv', 'futz', 'futp')] == [[1, 1], 200, True, '', [0, 0, 1], True], str([j.get(k) for k in ('fut', 'futs', 'futd', 'futv', 'futz', 'futp')]))
    k, t = otvor('/trains', ck); over('hra pre prihláseného', k == 200, str(k))
    L = open(D + '/php.log').read() if os.path.exists(D + '/php.log') else ''; L = [re.sub(r'^\[[^\]]*\] ', '', l) for l in L.splitlines()]; H = sorted(set(l for l in L if re.search(r'Fatal|Uncaught|Parse|database error|my-trains', l))); over('v zázname nie je chyba doplnku', not H)
    for l in H[:25]: print('       ', l.replace(P, '')[:420])
finally:
    srv and srv.kill(); db.terminate(); db.wait(); shutil.rmtree(D, ignore_errors=True)
print('ZLE: ' + ', '.join(ZLE) if ZLE else 'bez chýb'); sys.exit(bool(ZLE))
