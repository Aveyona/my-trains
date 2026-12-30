import subprocess,sys,concurrent.futures as cf
def php(k): 
    r=subprocess.run(['php','-r',"$_SERVER['HTTP_HOST']='x';require '/tmp/wp/wp-load.php';"+k],capture_output=True,text=True);return (r.stdout+r.stderr).strip()[-300:]
print(php('mytn_priemysel_install();mytn_herna_install();foreach([2,3,4,5,6] as $u){mytn_profil_zaloz($u);mytn_na_ucet($u,60000000,"spravca","t".$u,"tt".$u);} echo json_encode(array_map(fn($i)=>mytn_profil($i)["peniaze"],[2,3,4,5,6]));'))
R='function R($u,$f,$b){wp_set_current_user($u);$q=new WP_REST_Request("POST","/x");$q->set_header("content-type","application/json");$q->set_body(json_encode($b));$r=$f($q);return is_wp_error($r)?$r->get_error_message():"OK";}'
start=lambda:'while(microtime(true)<%f)usleep(500);'
import time
def naraz(L):
    t=time.time()+2; 
    with cf.ThreadPoolExecutor(20) as e: return list(e.map(lambda k:php(R+f'while(microtime(true)<{t})usleep(300);'+k),L))
B='$id=array_key_first(mytn_prm_miesta());$c=mytn_prm_nast()["cena_$id"];'
print('podnik 5 hráčov x2',naraz([B+f'echo R({u},"mytn_prm_rest",["akcia"=>"kup","podnik"=>$id,"cena"=>$c]);' for u in (2,3,4,5,6) for _ in (1,2)]))
print(php('global $wpdb;'+B+'echo $c," ",json_encode($wpdb->get_results("select podnik,user_id from ".mytn_prm_tab()))," ",json_encode(array_map(fn($i)=>mytn_profil($i)["peniaze"],[2,3,4,5,6]));'))
print('jeden hráč veľa podnikov',naraz([f'$I=array_keys(mytn_prm_miesta());$id=$I[{i}];$c=mytn_prm_nast()["cena_$id"];echo R(3,"mytn_prm_rest",["akcia"=>"kup","podnik"=>$id,"cena"=>$c]);' for i in range(1,9)]))
print(php('global $wpdb;echo json_encode($wpdb->get_results("select podnik,user_id,plat from ".mytn_prm_tab()))," ",mytn_profil(3)["peniaze"]," max ",mytn_prm_nast()["najviac"];'))
print('predaj 6x',naraz(['global $wpdb;$r=$wpdb->get_row("select * from ".mytn_prm_tab()." where user_id=3 limit 1");$n=mytn_prm_nast();if($r)echo $r->podnik,R(3,"mytn_prm_rest",["akcia"=>"predaj","podnik"=>$r->podnik,"cena"=>mytn_prm_vykup($r,$n)]);']*6))
print(php('echo mytn_profil(3)["peniaze"];'))
# ruleta: 6x rovnaká stávka dvoch hráčov, potom 10 požiadaviek stav naraz
print(php(R+'global $wpdb;foreach([4,5] as $u){echo R($u,"mytn_herna_rest",["akcia"=>"vstup"]);} $wpdb->query("update {$wpdb->prefix}mytn_herna set vnutri=".(int)(microtime(true)*1000)." where user_id in (4,5)");echo json_encode(array_map(fn($i)=>mytn_profil($i)["peniaze"],[4,5]));'))
while (time.time()*1000)%45000>20000: time.sleep(.5)
S='$k=intdiv((int)(microtime(true)*1000),45000);$q="{\\"akcia\\":\\"stavka\\",\\"kolo\\":$k,\\"stavky\\":{\\"cervena\\":100,\\"cierna\\":100}}";'
print('stávky',naraz([S+f'echo R({u},"mytn_herna_rest",json_decode($q,true));' for u in (4,5) for _ in range(5)]))
print(php('echo json_encode(array_map(fn($i)=>mytn_profil($i)["peniaze"],[4,5]));'))
while (time.time()*1000)%45000<32000: time.sleep(.5)
print('vyrovnanie',naraz([f'echo R({u},"mytn_herna_rest",["akcia"=>"stav"]);' for u in (4,5) for _ in range(6)]))
print(php('global $wpdb;echo json_encode(array_map(fn($i)=>mytn_profil($i)["peniaze"],[4,5])),json_encode($wpdb->get_results("select * from {$wpdb->prefix}mytn_herna_stavky")),json_encode($wpdb->get_results("select * from {$wpdb->prefix}mytn_herna_kola order by kolo desc limit 2"));'))
