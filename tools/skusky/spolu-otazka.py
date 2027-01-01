"""Synchronizácia hry na skutočnom WordPresse prinesie aj odpoveď na otázku misie pre dvoch (pole ako). Asi pol minúty.
python3 tools/skusky/spolu-otazka.py <priečinok s WordPressom> HEAD [mu-plugin]"""
import os, sys
T_ = os.path.dirname(os.path.realpath(__file__)); z = os.path.join(T_, 'wordpress.py'); t = open(z).read(); __file__ = z
a = t.index("    print('== zo staršej"); b = t.index('\nfinally:'); t = t[:a] + '    TEST()\n' + t[b:]
def TEST():
    novy_web(); doplnok(''); zapni(); [otvor('/') for _ in range(5)]
    S = lambda x: php(ZAV + "wp_set_current_user(1);$q=new WP_REST_Request('POST','/my-trains/v1/sync');$q->set_header('content-type','application/json');$q->set_body(json_encode(array('rezim'=>'mapa','od'=>0,'poslat'=>array())+" + x + "));$r=rest_do_request($q);$m=mytn_misia_akcia(1,array('akcia'=>'pdstav'));$d=$r->get_data();echo '@@'.json_encode(array('s'=>$r->get_status(),'h'=>isset($d['hraci'],$d['od']),'m'=>array_key_exists('ako',$d),'ako'=>$d['ako']??null,'sam'=>is_wp_error($m)?array('zle'=>$m->get_error_message()):$m));")
    def J(x): o, e, k = S(x); over('bez hlásení PHP', not e, e[:300]); return json.loads(o.split('@@')[1])
    j = J("array()"); over('obyčajná synchronizácia bez zmeny', j['s'] == 200 and j['h'] and not j['m'], str(j)[:200])
    for k in ('pdstav', 'kvstav', 'bmstav'):
        j = J(f"array('ak'=>array('akcia'=>'{k}'))"); over(k + ' príde spolu', j['s'] == 200 and j['h'] and j['m'] and ('j' in j['ako'] or 'zle' in j['ako']), str(j['ako'])[:200])
        if k == 'pdstav': over('rovnaká odpoveď ako samostatne', j['ako'].get('j') == j['sam'], str(j['sam'])[:200])
    j = J("array('ak'=>array('akcia'=>'hotovo','id'=>1))"); over('iný krok misie sa takto nespustí', not j['m'], str(j)[:200]); j = J("array('ak'=>'x')"); over('nezmysel nevadí', j['s'] == 200 and not j['m'])
exec(compile(t, z, 'exec'))
