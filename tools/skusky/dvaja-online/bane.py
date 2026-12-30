import os;s=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'zrazka.py')).read();g={}
exec(s.split("print(php(")[0],g);php=g['php']
import time,concurrent.futures as cf
N='function N($u,$b){wp_set_current_user($u);$q=new WP_REST_Request("POST","/x");$q->set_header("content-type","application/json");$q->set_body(json_encode($b));$r=mytn_ban_rest($q);return is_wp_error($r)?$r->get_error_message():substr(json_encode($r,JSON_UNESCAPED_UNICODE),0,60);}'
def naraz(L):
    T=time.time()+1.5
    with cf.ThreadPoolExecutor(12) as e:return list(e.map(lambda k:php(N+f'while(microtime(true)<{T})usleep(100);'+k),L))
P='echo json_encode([array_map(fn($u)=>mytn_profil($u)["peniaze"],[2,3,4]),$wpdb->get_results("select bana,user_id,plat from ".mytn_ban_tab())]);'
print(php('$wpdb->query("delete from ".mytn_ban_tab());'+P));print(php('echo json_encode(mytn_ban_nast());'))
for b in ('hodrusa','pezinok'):
    print(b,naraz([f'$n=mytn_ban_nast();echo N({u},["akcia"=>"kup","bana"=>"{b}","cena"=>$n["cena_{b}"]??$n["cena"]??0]);' for u in (2,3,4) for _ in (1,2)]));print(php(P))
print('misia bez bane',php('echo R(4,["akcia"=>"bmzac","id"=>"vino"]);')[:160])
