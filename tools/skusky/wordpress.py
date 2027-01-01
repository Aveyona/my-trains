#!/usr/bin/env python3
"""Doplnok na skutočnom WordPresse s databázou MariaDB: prechod zo starej verzie na novú, nová databáza, tabuľky, verejné stránky, rozhranie a všetky stránky administrácie.

python3 tools/skusky/wordpress.py <priečinok s rozbaleným WordPressom> [stará verzia v gite, napr. origin/main] [ďalšie mu-plugins]
Treba php s mysqli a mariadb-server. WordPress bez sťahovania z wordpress.org: npm pack @wp-playground/wordpress-builds, vnútri je wp-6.5.zip.
Databázu si spustí vlastnú v dočasnom priečinku a na konci ju vypne. Von na internet nič neposiela. Asi minúta.
PORADIE=súbor so zoznamom ciest: skúsi nahrávanie po jednom súbore v tomto poradí a po každom otvorí stránky. my-trains.php@0.614.0 = nové require so starým číslom verzie."""
import json, os, re, shutil, socket, subprocess, sys, tempfile, time, urllib.request, urllib.error
NOVE_MISIE = ['hhan1', 'hhan2', 'hcban1', 'hcban2', 'hlet1', 'hlet3', 'hfut1', 'hfut4', 'hcie1', 'hcie3', 'hcad1', 'hcad2', 'hlev1', 'hlev3', 'hkarci5', 'hzach1']  # misie jedného hráča, ktoré odomyká majetok
ODOMKNI = "$wpdb->insert(mytn_sta_tab(),array('stadion'=>'zvolen','user_id'=>$u,'cas'=>1));foreach(array('poprad','bratislava') as $l){$wpdb->insert(mytn_let_tab(),array('letisko'=>$l,'user_id'=>$u,'cas'=>1));}$s=mytn_vycvik($u);$s['ok']=$n;mytn_vycvik_uloz($u,$s);$wpdb->insert($wpdb->prefix.'mytn_podiely',array('st'=>'Handlová','c'=>1,'user_id'=>$u,'cas'=>1));$wpdb->insert($wpdb->prefix.'mytn_podiely',array('st'=>'Čierna nad Tisou','c'=>1,'user_id'=>$u,'cas'=>1));$wpdb->insert($wpdb->prefix.'mytn_podiely',array('st'=>'Čadca','c'=>1,'user_id'=>$u,'cas'=>1));$wpdb->insert(mytn_cb_tab(),array('c'=>1,'user_id'=>$u,'cas'=>1,'den'=>'2026-01-01'));$wpdb->insert($wpdb->prefix.'mytn_podiely',array('st'=>'Čierny Balog','c'=>1,'user_id'=>$u,'cas'=>1));$wpdb->insert($wpdb->prefix.'mytn_garaz',array('user_id'=>$u,'typ'=>'elektraren','rusen'=>1,'cena'=>99000,'data'=>'{\"x\":[\"sir\"]}','cas'=>1));"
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
    PRED = len(open(D + '/php.log').read().splitlines()) if os.path.exists(D + '/php.log') else 0 # kým sa nahráva, nové tabuľky ešte nie sú: hra vtedy ide ďalej, len sa to zapíše
    over('po výmene súborov web odpovedá', k == 200, str(k)); B, BK = stlpce(), kluce(); print('     nové tabuľky:', ', '.join(sorted(set(B) - set(A))) or 'žiadne'); print('     nové stĺpce:', ', '.join(f'{t}.{c[0]}' for t in sorted(A) for c in B.get(t, []) if c[0] not in dict(A[t])) or 'žiadne')
    over('nič nezmizlo', all({c[0] for c in A[t]} <= {c[0] for c in B.get(t, [])} for t in A)); print('     zmenené typy:', ', '.join(f'{t}.{c[0]} {dict(A[t])[c[0]]} -> {c[1]}' for t in sorted(A) for c in B.get(t, []) if c[0] in dict(A[t]) and dict(A[t])[c[0]] != c[1]) or 'žiadne'); 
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
    # percentá príplatku za zmenu: uloženie formulára správcom
    k, t = otvor('/wp-admin/admin.php?page=my-trains', ck); w = re.search(r'value="mytn_zmena_pr">.*?name="_wpnonce" value="(\w+)"', t, re.S)
    try: urllib.request.urlopen(urllib.request.Request(U + '/wp-admin/admin-post.php', data=urllib.parse.urlencode({'action': 'mytn_zmena_pr', '_wpnonce': w[1] if w else '', 'h1': 60, 'h2': 110, 'h3': 5000, 'nacas': 90}).encode(), headers={'Cookie': ck}), timeout=60).read()
    except Exception as x: print('       ', x)
    o, e, k = php(ZAV + "echo '@@'.json_encode(mytn_zmena_pr());delete_option('mytn_zmena_pr');"); over('príplatok za zmenu sa v administrácii uloží', '@@{"h1":60,"h2":110,"h3":1000,"nacas":90}' in o, o[-200:])
    # pôžička a podnik pre dvoch hráčov cez skutočné rozhranie a databázu
    o, e, k = php(ZAV + r"""$R=function($u,$c,$b){wp_set_current_user($u);$q=new WP_REST_Request('POST','/my-trains/v1/'.$c);$q->set_header('Content-Type','application/json');$q->set_body(json_encode($b));$r=rest_do_request($q);return $r->is_error()?$r->as_error()->get_error_message():$r->get_data();};
$a=wp_create_user('skuska-a',wp_generate_password(),'a@example.test');$b=wp_create_user('skuska-b',wp_generate_password(),'b@example.test');foreach(array($a,$b) as $u){mytn_profil_zaloz($u);}$P=fn($u)=>(int)mytn_profil($u)['peniaze'];
$z=$P($a);$s=$R($a,'banka',array('akcia'=>'stav'));$l=mytn_banka_splatka(50000,30,$s['urok']);$r=$R($a,'banka',array('akcia'=>'pozicaj','suma'=>50000,'dni'=>30,'splatka'=>$l));$o=array('poz'=>is_array($r)?$P($a)-$z:$r);$r2=$R($a,'banka',array('akcia'=>'pozicaj','suma'=>50000,'dni'=>30,'splatka'=>$l));$o['druha']=is_string($r2);mytn_na_ucet($a,1000,'uloha','skúška');$r=$R($a,'banka',array('akcia'=>'splat','cena'=>$r['p']['vsetko']??0));$o['splat']=is_array($r)&&null===$r['p']?$P($a)-$z:$r;
$n=mytn_prm_nast();$id=array_key_first(mytn_prm_miesta());foreach(array($a,$b) as $u){mytn_na_ucet($u,$n['cena_'.$id],'uloha','skúška');$r=$R($u,'priemysel',array('akcia'=>'kup','podnik'=>$id,'cena'=>$n['cena_'.$id]));$o['kup'][]=is_array($r)?1:$r;}$o['maj']=count(mytn_prm_riadky($id)[$id]??array());
foreach(array($a,$b) as $u){mytn_na_ucet($u,8000000,'uloha','skúška');$r=$R($u,'letiska',array('akcia'=>'kup','letisko'=>'kosice','cena'=>8000000));$o['let'][]=is_array($r)?1:$r;}$t=intdiv(time(),86400)*86400+86400+15*3600;$z=$P($a);mytn_let_dopln($t);mytn_let_vyplat($t);mytn_let_vyplat($t);$o['letz']=$P($a)-$z;$o['letd']=count(mytn_let_posledne('kosice'));$o['obch']=apply_filters('mytn_obchod_druhy',array())['letisko']['presun']('kosice',1,$b,$a,time());$q=MYTN_LEJ['kosice']['l'];$r=$R($b,'letiska',array('akcia'=>'jazda','letisko'=>'kosice'));$d=mytn_lej_meta($b,'mytn_let_jazda');$d['od']-=600000;mytn_lej_uloz($b,'mytn_let_jazda',$d);mytn_auto_zapis($b,array('x'=>$q[0],'y'=>$q[1],'v'=>0,'t'=>'auto','k'=>5,'n'=>'Taxík'),(int)round(microtime(true)*1000));$r=$R($b,'letiska',array('akcia'=>'ciel','narazy'=>1));$o['taxi']=array($r['eur']??0,$r['stav']['j'][1]['ost']??-1,count(array_filter(mytn_misie_cfg()['hlavne'],fn($m)=>0===strpos($m['id'],'hlet'))));$r=$R($b,'letiska',array('akcia'=>'predaj','letisko'=>'kosice','cena'=>6400000));$o['letp']=is_array($r);
$T=time();$U=mytn_sta_posun(mytn_sta_den($T),1);mytn_sta_tik($T);foreach(array($a,$b) as $u){mytn_na_ucet($u,1010000,'uloha','skúška');$r=$R($u,'stadiony',array('akcia'=>'kup','stadion'=>'zilina','cena'=>1000000));$o['fut'][]=is_array($r)?1:$r;}$W=current(array_filter($R($a,'stadiony',array('akcia'=>'stav'))['z'],fn($q)=>isset($q['k'])));$z=$P($a);$r=$R($a,'stadiony',array('akcia'=>'stavka','zapas'=>$W['id'],'tip'=>'1','eur'=>200,'kurz'=>$W['k'][0]));$o['futs']=is_array($r)?$z-$P($a):$r;$r=$R($a,'stadiony',array('akcia'=>'stavka','zapas'=>$W['id'],'tip'=>'1','eur'=>200,'kurz'=>$W['k'][0]));$o['futd']=is_string($r);global $wpdb;$H=$wpdb->get_row('SELECT * FROM '.mytn_zap_tab()." WHERE dom='zilina' AND druh='L'");$wpdb->update(mytn_zap_tab(),array('den'=>$W['den']),array('id'=>$H->id));$wpdb->query('UPDATE '.mytn_sta_tab().' SET cas=cas-864000');$E=mytn_sta_cas($W['den'],21);$z=$P($a);$z2=$P($b);$o['futv']=mytn_zap_uprav((int)$H->id,'vysledok',$W['den'],3,0,$E);foreach(array(1,2) as $i){mytn_sta_zreb($E+1800);mytn_sta_vyplat($E+1800);}$s=$wpdb->get_row('SELECT * FROM '.mytn_stavky_tab().' WHERE user_id='.$a);$q=$wpdb->get_row('SELECT * FROM '.mytn_zap_tab()." WHERE dom='zilina' AND druh='P' AND den='".$W['den']."'");$x=156250+($q?($q->gd>$q->gh?62500:50000):0);$o['futz']=array($P($a)-$z-$x-$s->vyhra,$P($b)-$z2-$x,(int)($s->stav>0));$r=$R($b,'stadiony',array('akcia'=>'predaj','stadion'=>'zilina','cena'=>800000));$o['futp']=is_array($r);echo json_encode($o,JSON_UNESCAPED_UNICODE);"""); o = o or '{}'
    j = json.loads(o[o.index('{"'):] if '{"' in o else '{}'); over('pôžička: peniaze na účte, druhá nie, splatenie aj s úrokom', j.get('poz') == 50000 and j.get('druha') and j.get('splat') == 900, o[-200:] + e[-300:]); over('podnik kúpia dvaja hráči', j.get('kup') == [1, 1] and j.get('maj') == 2)
    over('taxíkom na letisko a misie letiska', j.get('taxi') == [1040, 2, 2], str(j.get('taxi')))
    over('letisko: kúpia dvaja, odhad sa vyplatí raz, druhý kus nedostane nik, predaj', [j.get(k) for k in ('let', 'letz', 'letd', 'obch', 'letp')] == [[1, 1], 63000, 1, False, True], str([j.get(k) for k in ('let', 'letz', 'letd', 'obch', 'letp')]))
    over('štadión: kúpia dvaja, stávka raz, výsledok sa vyplatí raz, predaj', [j.get(k) for k in ('fut', 'futs', 'futd', 'futv', 'futz', 'futp')] == [[1, 1], 200, True, '', [0, 0, 1], True], str([j.get(k) for k in ('fut', 'futs', 'futd', 'futv', 'futz', 'futp')]))
    # súbežné začiatky a reštarty misie dvojice: vždy ostane jedna rozohratá misia a jedna platba
    o, e, k = php(ZAV + r"""$u=username_exists('skuska-a');$v=username_exists('skuska-b');global $wpdb;$wpdb->insert($wpdb->prefix.'mytn_pod_vstupy',array('st'=>'Čierny Balog','user_id'=>$u,'cas'=>1,'hral'=>0));mytn_na_ucet($u,50000,'uloha','skúška');$n=(int)round(microtime(true)*1000);
$D=array('vodic'=>$u,'rola'=>'domino','od'=>$n,'cis'=>5,'st'=>array(),'voz'=>0);mytn_spol_uloz($u,array('s'=>$v)+$D);mytn_spol_uloz($v,array('s'=>$u)+$D);$wpdb->replace($wpdb->prefix.'mytn_hraci',array('user_id'=>$v,'rezim'=>'online','cas'=>$n+600000,'data'=>'{}'));$wpdb->insert(mytn_ban_tab(),array('bana'=>'kremnica','user_id'=>$u));
$t=time()+3600;$s=WP_Session_Tokens::get_instance($u)->create($t);$c='';foreach(array('auth','logged_in') as $x){$c.=($x==='auth'?AUTH_COOKIE:LOGGED_IN_COOKIE).'='.rawurlencode(wp_generate_auth_cookie($u,$t,$x,$s)).'; ';}$_COOKIE[LOGGED_IN_COOKIE]=wp_generate_auth_cookie($u,$t,'logged_in',$s);wp_set_current_user($u);$m=mytn_misie_hlavne()['hkarci1'];echo '@@'.json_encode(array('u'=>$u,'v'=>$v,'c'=>trim($c,'; '),'n'=>wp_create_nonce('wp_rest'),'druh'=>$m['druh'],'zac'=>mytn_stanica_index($m['zac']),'ciel'=>mytn_stanica_index($m['ciel']),'cena'=>mytn_res_cena('hkarci1')));"""); assert '@@' in o, (o, e); X = json.loads(o.split('@@')[1])
    from concurrent.futures import ThreadPoolExecutor
    def misia(b, kam='misia'):
        q = urllib.request.Request(U + '/index.php?rest_route=/my-trains/v1/' + kam, data=json.dumps(b).encode(), headers={'Cookie': X['c'], 'X-WP-Nonce': X['n'], 'Content-Type': 'application/json'})
        try:
            with urllib.request.urlopen(q, timeout=60) as r: return json.loads(r.read())
        except urllib.error.HTTPError as x: return {'chyba': x.read().decode()[:200]}
    naraz = lambda b: list(ThreadPoolExecutor(4).map(misia, [b] * 4)); ide = lambda: sql(f"SELECT COUNT(*) FROM wp_mytn_misie WHERE user_id={X['u']} AND stav='ide'").strip(); plat = lambda: sql(f"SELECT COUNT(*) FROM wp_mytn_pohyby WHERE user_id={X['u']} AND druh='misia'").strip()
    P1 = {'akcia': 'prijat', 'nova': 1, 'druh': X['druh'], 'zac': X['zac'], 'ciel': X['ciel'], 'plan': int(time.time() * 1000) + 9000000, 'vlastna': 'hkarci1'}; r = naraz(P1); over('štyri začiatky naraz, jedna rozohratá misia', all('id' in q for q in r) and ide() == '1', f'{ide()} {r}'[:300])
    for kolo in range(3):
        php(ZAV + f"set_transient('mytn_res_{X['u']}',array('od'=>{X['u']},'komu'=>{X['v']},'id'=>'hkarci1','cas'=>(int)round(microtime(true)*1000),'ano'=>1),300);"); mid = sql(f"SELECT MAX(id) FROM wp_mytn_misie WHERE user_id={X['u']}").strip(); r = naraz({**P1, 'restart': 'm' + mid}); over(f'štyri reštarty dvojice naraz, {kolo + 1}. kolo: jedna misia a jedna platba', all('id' in q for q in r) and ide() == '1' and plat() == str(kolo + 1), f'{ide()} {plat()} {r}'[:300])
    php(ZAV + f"mytn_spol_koniec({X['u']},(int)round(microtime(true)*1000));"); misia({'akcia': 'bmzac', 'id': 'fara'}); kl = misia({'akcia': 'resinfo', 'vl': 'bm-fara'}).get('kluc', ''); r = naraz({'akcia': 'bmzac', 'id': 'fara', 'restart': kl}); over('štyri reštarty v bani naraz, jedna platba', kl and all('bana' in q for q in r) and plat() == '4', f'{kl} {plat()} {r}'[:400])
    # štadión cez skutočný obchod medzi hráčmi a stávky naraz
    o, e, k = php(ZAV + f"$u={X['u']};$v={X['v']};" + r"""global $wpdb;$wpdb->query("UPDATE {$wpdb->prefix}mytn_profil SET xp=200000 WHERE user_id IN ($u,$v)");mytn_na_ucet($u,2000000,'uloha','skúška');$wpdb->insert(mytn_sta_tab(),array('stadion'=>'kosice','user_id'=>$v,'plat'=>1200000,'cas'=>1));wp_set_current_user($v);$q=new WP_REST_Request('POST','/my-trains/v1/obchod');$q->set_header('Content-Type','application/json');$q->set_body(json_encode(array('akcia'=>'ponuka','typ'=>'predaj','druh'=>'stadion','vec'=>'kosice','ks'=>1,'cena'=>1100000,'komu'=>$u)));$r=rest_do_request($q);echo '@@'.json_encode(array('ch'=>$r->is_error()?$r->as_error()->get_error_message():'','id'=>(int)$wpdb->get_var('SELECT MAX(id) FROM '.mytn_obch_tab()),'pu'=>(int)mytn_profil($u)['peniaze'],'pv'=>(int)mytn_profil($v)['peniaze']));""")
    J = json.loads(o.split('@@')[1]) if '@@' in o else {'ch': o[-300:] + e[-300:], 'id': 0, 'pu': 0, 'pv': 0}; over('štadión v obchode: ponuka jednému hráčovi', J['ch'] == '', J['ch'])
    peniaze = lambda u: int(sql(f'SELECT peniaze FROM wp_mytn_profil WHERE user_id={u}') or 0); r = list(ThreadPoolExecutor(4).map(lambda b: misia(b, 'obchod'), [{'akcia': 'prijmi', 'id': J['id'], 'cena': 1100000}] * 4))
    over('štadión v obchode: štyri prijatia naraz, jeden predaj a jedna platba', sum('chyba' not in q for q in r) == 1 and sql("SELECT user_id FROM wp_mytn_stadiony WHERE stadion='kosice' AND kon=0").split() == [str(X['u'])] and J['pu'] - peniaze(X['u']) == 1100000 and 0 < peniaze(X['v']) - J['pv'] <= 1100000, f"{J['pu'] - peniaze(X['u'])} {peniaze(X['v']) - J['pv']} {[q.get('chyba') for q in r]}"[:500])
    fs = misia({'akcia': 'stav'}, 'stadiony'); Z = [z for z in fs.get('z', []) if z.get('k') and not z.get('moja')]; st = lambda: [int(x) for x in sql(f"SELECT COUNT(*), COALESCE(SUM(eur),0) FROM wp_mytn_stavky WHERE user_id={X['u']}").split()]; tip = lambda z, e: {'akcia': 'stavka', 'zapas': z['id'], 'tip': '1', 'eur': e, 'kurz': z['k'][0]}; s0, p0 = st(), peniaze(X['u']); over('zápasy na stávky', len(Z) > 5, str(len(Z)))
    r = list(ThreadPoolExecutor(4).map(lambda b: misia(b, 'stadiony'), [tip(Z[0], 100)] * 4)) if Z else []; s1 = st(); over('štyri rovnaké stávky naraz, jedna platí a strhne sa raz', s1 == [s0[0] + 1, s0[1] + 100] and p0 - peniaze(X['u']) == 100, f"{s0} {s1} {p0 - peniaze(X['u'])} {[q.get('chyba') for q in r]}"[:400])
    r = list(ThreadPoolExecutor(5).map(lambda z: misia(tip(z, 500), 'stadiony'), Z[1:6])); s2 = st(); over('päť stávok naraz neprekročí denný strop 2 000 €', s2[1] <= 2000 and p0 - peniaze(X['u']) == s2[1] - s0[1], f"{s2} {p0 - peniaze(X['u'])} {[q.get('chyba') for q in r]}"[:600])
    # história nákupov na skutočnej databáze: nákupy z rozhrania vyššie, obchod, hľadanie, vlastníci
    N = misia({'co': 'hist'}, 'nakupy'); n2 = misia({'co': 'hist'}, 'nakupy'); q = misia({'co': 'hist', 'q': 'SKUSKA-B', 'druh': 'stadion'}, 'nakupy'); M = misia({'co': 'maj'}, 'nakupy')
    over('história nákupov: kúpy, obchod raz, druhé čítanie rovnaké', N.get('n', 0) > 4 and N == n2 and sum(r['co'] == 'obchod' for r in N['r']) == 1 and {'priemysel', 'letisko', 'stadion'} <= {r['k'] for r in N['r']}, str(N)[:500])
    over('história nákupov: majetok je tajný, hráč vidí len svoje riadky a cudzie meno nie', N.get('tajne') == 1 and all(r['ja'] for r in N['r'] + q.get('r', [])) and M.get('tajne') == 1 and all(v[4] for l in M.get('l', []) for v in l[3]), str(q)[:300] + str(M)[:300])
    # nové misie viazané na podiel alebo podnik: bez neho sa nezačnú (hkarci5 nie, vstup do Čierneho Balogu dostal hráč už vyššie), s ním ostane zo štyroch začiatkov naraz jedna rozohratá misia
    o, e, k = php(ZAV + f"$u={X['u']};" + r"""global $wpdb;$o=array();foreach(NOVE_MISIE as $i){$m=mytn_misie_hlavne()[$i]??null;$o[$i]=$m?array('druh'=>$m['druh'],'zac'=>mytn_stanica_index($m['zac']),'ciel'=>mytn_stanica_index($m['ciel'])):null;}echo '@@'.json_encode($o);""".replace('NOVE_MISIE', 'array(' + ','.join(f"'{i}'" for i in NOVE_MISIE) + ')')); assert '@@' in o, o[-400:] + e[-400:]
    NM = json.loads(o.split('@@')[1]); zac = lambda i: {'akcia': 'prijat', 'nova': 1, 'plan': int(time.time() * 1000) + 9000000, 'vlastna': i, **NM[i]}
    for i in [q for q in NOVE_MISIE if q != 'hkarci5']: r = misia(zac(i)) if NM[i] else {}; over(f'{i}: bez podielu sa nezačne', 'chyba' in r, str(r)[:200])
    php(ZAV + f"global $wpdb;$u={X['u']};$n=(int)round(microtime(true)*1000);" + ODOMKNI)
    for i in NOVE_MISIE: r = naraz(zac(i)) if NM[i] else [{}]; over(f'{i}: štyri začiatky naraz, jedna rozohratá misia', all('id' in q for q in r) and ide() == '1', f'{ide()} {r}'[:400])
    # priebeh misií v Map editore: správca dostane misie aj ich kroky, obyčajný hráč nič
    o, e, k = php(ZAV + r"""$F=function($u){wp_set_current_user($u);$r=rest_do_request(new WP_REST_Request('GET','/my-trains/v1/editor/misie'));return array($r->get_status(),json_decode(json_encode($r->get_data()),true));};$a=$F(1);$b=$F(username_exists('skuska-a'));$h=array_filter($a[1]['m']??array(),fn($m)=>!empty($m['h']));echo json_encode(array('kod'=>array($a[0],$b[0]),'m'=>count($a[1]['m']??array()),'h'=>count($h),'bez'=>array_values(array_column(array_filter($h,fn($m)=>empty($m['h']['zac'])||empty($m['h']['ciel'])),'id'))));""")
    j = json.loads(o[o.index('{"'):] if '{"' in o else '{}'); over('priebeh misií pre Map editor', j.get('kod') == [200, 403] and j.get('m', 0) > 20 and j.get('h', 0) > 10 and not j.get('bez'), o[-300:] + e[-300:])
    # skrátené misie (data/kratke-misie.json): po prechode majú uložené misie presne to, čo je v data/misie-*.json
    o, e, _ = php(ZAV + "$n=json_decode(file_get_contents(MYTN_DIR.'data/kratke-misie.json'),true);$D=array('hlavne'=>array(),'bocne'=>array());foreach(glob(MYTN_DIR.'data/misie-*.json') as $s){$d=json_decode(file_get_contents($s),true);if(!isset($d['hlavne'])){continue;}foreach($D as $g=>$x){$D[$g]+=$d[$g]??array();}}$m=mytn_misie_moje();$z=array();$k=0;foreach(array('hlavne','bocne') as $g){foreach(array_intersect_key($n['polia'],$m[$g]) as $id=>$p){foreach($p as $f=>$q){$k++;if(($m[$g][$id][$f]??'')!==($D[$g][$id][$f]??'')){$z[]=$id.'.'.$f;}}}}foreach(array_intersect_key($n['var'],$m['hlavne']) as $id=>$v){foreach($m['hlavne'][$id]['var'] as $i=>$x){$k++;if($x!=$D['hlavne'][$id]['var'][$i]){$z[]=$id.'/'.$x['n'];}}}echo json_encode(array($k,$z,get_option('mytn_misie_kratke')),JSON_UNESCAPED_UNICODE);")
    over('skrátené misie po prechode sedia s údajmi', re.search(r'\[\d{2,},\[\],\[', o) is not None, o[-600:] + e[-300:])
    # jednorazová oprava textov v uložených misiách (rýchlosti na úzkych koľajach): zmení len pôvodné vety, prepísané správcom ostanú a druhýkrát sa nespustí
    over('uložené misie po prechode: rýchlosti opravené', php(ZAV + "$m=mytn_misie_moje();echo json_encode(array((bool)get_option('mytn_misie_rychlost'),strpos($m['hlavne']['hkor1']['t'],'30 km/h')===false,(int)$m['bocne']['xkar22']['lim'],count($m['hlavne'])>300));")[0].endswith('[true,true,20,true]'))
    php(ZAV + "$m=get_option('mytn_misie_moje');$m['hlavne']['hkor1']['t']='Moja veta. Najviac 30 km/h. Koniec.';$m['hlavne']['hkor2']['t']='Vlastný text správcu, najviac 30 km/h.';$m['bocne']['xkar22']=array_replace($m['bocne']['xkar22'],array('lim'=>10,'t'=>'Choď najviac 10 km/h.'));$m['obt']['normalna']=3;update_option('mytn_misie_moje',$m,false);delete_option('mytn_misie_rychlost');")
    o, e, _ = php(ZAV + "$m=get_option('mytn_misie_moje');echo json_encode(array($m['hlavne']['hkor1']['t'],$m['hlavne']['hkor2']['t'],$m['bocne']['xkar22']['lim'],$m['bocne']['xkar22']['t'],$m['obt']['normalna'],count($m['hlavne'])>300,count($m['bocne'])>200),JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES);")
    over('oprava uložených misií: cudzie texty ostanú', o.endswith('["Moja veta. Najviac 50 km/h, v oblúkoch menej. Koniec.","Vlastný text správcu, najviac 30 km/h.",20,"Choď najviac 20 km/h.",3,true,true]'), o[-400:] + e[-300:])
    k, t = otvor('/trains', ck); over('hra pre prihláseného', k == 200, str(k))
    L = open(D + '/php.log').read() if os.path.exists(D + '/php.log') else ''; L = [re.sub(r'^\[[^\]]*\] ', '', l) for i, l in enumerate(L.splitlines()) if not (i < PRED and re.search(r"Table 'wp\.wp_mytn_\w+' doesn't exist", l))]; H = sorted(set(l for l in L if re.search(r'Fatal|Uncaught|Parse|database error|my-trains', l))); over('v zázname nie je chyba doplnku', not H)
    for l in H[:25]: print('       ', l.replace(P, '')[:420])
finally:
    srv and srv.kill(); db.terminate(); db.wait(); shutil.rmtree(D, ignore_errors=True)
print('ZLE: ' + ', '.join(ZLE) if ZLE else 'bez chýb'); sys.exit(bool(ZLE))
