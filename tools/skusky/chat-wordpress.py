"""Miestnosť Stanica na skutočnom WordPresse so skutočným My Chat a My Hermes: prechod z 1.0.0, nákupy, príbeh, rekord, dlhá jazda, štyri behy úlohy naraz a žiadna správa dvakrát.
python3 tools/skusky/chat-wordpress.py <priečinok s WordPressom>   Vedľa my-trains treba hedlajner-my. Prípravu berie z wordpress.py. Dve minúty, výsledok treba prečítať."""
import os, re, sys
z = os.path.join(os.path.dirname(os.path.realpath(__file__)), 'wordpress.py'); t = open(z).read(); __file__ = z; HM = os.path.join(os.path.dirname(z), '../../../hedlajner-my/plugins/')
i=t.index("    print('== zo staršej"); j=t.index("\nfinally:"); t=t[:i]+"    TEST()\n"+t[j:]
def TEST():
    novy_web(); doplnok('86a526a3')
    for p in ('my-chat','my-hermes','my-users'): shutil.copytree(HM+p, W+'/wp-content/plugins/'+p, dirs_exist_ok=True)
    zapni()
    print(php(ZAV+r"""require_once 'wp-admin/includes/plugin.php';foreach(array('my-users','my-chat','my-hermes') as $p){$r=activate_plugin("$p/$p.php");echo $p,' ',is_wp_error($r)?$r->get_error_message():'ok',"\n";}
$b=wp_create_user('hermes',wp_generate_password(),'h@example.test');update_option('mhr_settings',array('enabled'=>1,'gw_id'=>'x','gw_secret'=>'y','bot'=>$b));foreach(array('jozko','anicka','miro') as $u){wp_create_user($u,wp_generate_password(),$u.'@example.test');}"""))
    [otvor('/') for _ in range(3)]
    print('pripravené:',php(ZAV+"echo json_encode(array(mytn_hc_ide(),mytn_hc_miestnosti(),MYTN_VERSION));foreach(array('jozko','anicka','miro') as $u){mytn_profil_zaloz(username_exists($u));mytn_na_ucet(username_exists($u),5000000,'uloha','skúška');}"))
    def tik(k=''):
        o=php(ZAV+"update_option('mytn_hc_zamok','0');"+k); return o
    def cron(n=1):
        php(ZAV+"$wpdb->query(\"UPDATE $wpdb->options SET option_value='0' WHERE option_name='mytn_hc_zamok'\");wp_clear_scheduled_hook('mytn_hc_tik');wp_schedule_event(time()-10,'mytn_5min','mytn_hc_tik');delete_transient('doing_cron');")
        if n==1: otvor('/wp-cron.php'); time.sleep(3)
        else:
            Q=[subprocess.Popen(['php','-r',ZAV+"do_action('mytn_hc_tik');"],cwd=W) for _ in range(n)]; [q.wait() for q in Q]
    def spravy():
        o=php(ZAV+"global $wpdb;$r=mytn_hc_miestnosti()['stanica'];echo '@@'.json_encode(array_map(fn($m)=>myc_decrypt($m->body),$wpdb->get_results('SELECT * FROM '.myc_t('messages').\" WHERE room_id=$r ORDER BY id\")));"); 
        return json.loads(o[0].split('@@')[1]) if '@@' in o[0] else o
    cron(); s0=spravy(); print('1.0.0 správy:',len(s0)); print('pamäť 1.0.0:',php(ZAV+"echo json_encode(get_option('mytn_hc_pamat'));")[0])
    # hráč niečo kúpil ešte pred výmenou, nesmie sa ohlásiť
    KUP=r"""$R=function($u,$c,$b){wp_set_current_user($u);$q=new WP_REST_Request('POST','/my-trains/v1/'.$c);$q->set_header('Content-Type','application/json');$q->set_body(json_encode($b));$r=rest_do_request($q);return $r->is_error()?$r->as_error()->get_error_message():'ok';};"""
    print('stará kúpa',php(ZAV+KUP+"echo $R(username_exists('miro'),'letiska',array('akcia'=>'kup','letisko'=>'kosice','cena'=>1600000));")[0])
    doplnok(''); [otvor('/') for _ in range(4)]; print('verzia',php(ZAV+"echo MYTN_VERSION;")[0]); cron(); s=spravy(); print('po výmene nové správy:',s[len(s0):]); n=len(s)
    print('kúpy',php(ZAV+KUP+"$a=username_exists('jozko');$b=username_exists('anicka');echo $R($a,'letiska',array('akcia'=>'kup','letisko'=>'bratislava','cena'=>4000000)),' ',$R($b,'stadiony',array('akcia'=>'kup','stadion'=>'zilina','cena'=>1000000));")[0])
    cron(); s=spravy(); print('hneď po kúpe (má počkať minútu):',s[n:])
    print(php(ZAV+r"""$a=username_exists('jozko');$b=username_exists('anicka');update_user_meta($a,'mytn_handlova',MYTN_HANDLOVA);$n=(int)round(microtime(true)*1000);$wpdb->insert($wpdb->prefix.'mytn_preteky',array('trat'=>MYTN_SUTAZ_TRAT,'user_id'=>$b,'spolu'=>15000,'jazda'=>15000,'kedy'=>mytn_sutaz()['od']>1e12?$n:time()));echo $wpdb->last_error;$c=$wpdb->get_results("SHOW COLUMNS FROM {$wpdb->prefix}mytn_misie");$d=array();foreach($c as $k){if($k->Null==='NO'&&$k->Default===null&&$k->Extra===''){$d[$k->Field]=strpos($k->Type,'int')!==false?0:'';}}$wpdb->insert($wpdb->prefix.'mytn_misie',array('user_id'=>$a,'stav'=>'hotova','km'=>340,'koniec'=>$n,'druh'=>'rychlik','zac'=>'Žilina','ciel'=>'Košice')+$d);echo $wpdb->last_error;"""))
    print('čakám 62 s'); time.sleep(62); cron(4); s=spravy(); print('ŠTYRI BEHY NARAZ:\n'+'\n---\n'.join(s[n:])); m=len(s); cron(); s=spravy(); print('opakovaný beh, nové správy:',s[m:])
    lg=D+'/php.log'; L=open(lg).read().splitlines() if os.path.exists(lg) else []; print('záznam chýb',len(L)); [print('  ',x) for x in sorted(set(re.sub(r'^\[[^\]]*\] ','',l)[:260] for l in L))[:10]]
exec(compile(t,z,'exec'))
