import os;s=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'zrazka.py')).read();g={}
exec(s.split("print(php(")[0],g);php=g['php']
import time,concurrent.futures as cf
def naraz(L):
    T=time.time()+1.5
    with cf.ThreadPoolExecutor(12) as e:return [x[:170] for x in e.map(lambda k:php(f'while(microtime(true)<{T})usleep(100);'+k),L)]
P='echo json_encode(array_map(fn($u)=>[mytn_profil($u)["peniaze"],mytn_profil($u)["xp"]],[2,3,4,5]));'
print(php('foreach([2,3,4,5] as $u){mytn_profil_zaloz($u);mytn_na_ucet($u,50000,"spravca","c","c".$u);$wpdb->query("update {$wpdb->prefix}mytn_profil set xp=5000 where user_id=$u");foreach(["mytn_cierny","mytn_cesta"] as $k)delete_user_meta($u,$k);}update_user_meta(5,"mytn_sprievodca",wp_slash(json_encode(["ok"=>time()*1000])));delete_user_meta(4,"mytn_vycvik");'+P))
sedi=lambda u,k,r:f'mytn_vezie_zapis({u},["k"=>"{k}","rola"=>"{r}","cest"=>{1 if r=="cestujuci" else 0},"m"=>[2,0.7,2.5,2.4,1,0]],(int)(microtime(true)*1000));'
n=int(time.time())%100000
print('6 kontrol naraz',naraz([f'echo R(4,["akcia"=>"cespokuta","k"=>"g{n}"]);']*6));print(php(P))
print('prestup',php(f'echo R(4,["akcia"=>"cespokuta","k"=>"g{n+1}"]);')[:120]);print(php(P))
php(sedi(5,f'g{n+2}','sprievodca')+sedi(4,f'g{n+2}','cestujuci')+sedi(3,f'g{n+2}','cestujuci'))
print('hráč sprievodca + hra naraz',naraz([f'echo R(5,["akcia"=>"ceskontrola","komu"=>4]);',f'echo R(4,["akcia"=>"cespokuta","k"=>"g{n+2}"]);',f'echo R(5,["akcia"=>"ceskontrola","komu"=>4]);']));print(php(P))
php(f'update_user_meta(3,"mytn_cesta",wp_slash(json_encode(["od"=>(int)(microtime(true)*1000),"do"=>5,"km"=>10,"zv"=>10])));')
print('s lístkom',php(f'echo R(5,["akcia"=>"ceskontrola","komu"=>3]);')[:200])
print('kontroluje nesprievodca',php(f'echo R(4,["akcia"=>"ceskontrola","komu"=>3]);')[:200]);print(php(P))
H='function H($u,$b){wp_set_current_user($u);$q=new WP_REST_Request("POST","/x");$q->set_header("content-type","application/json");$q->set_body(json_encode($b));$r=mytn_herna_rest($q);return is_wp_error($r)?$r->get_error_message():json_encode($r,JSON_UNESCAPED_UNICODE);}'
k='$k=intdiv((int)(microtime(true)*1000),45000);'
stoj=lambda u,st:f'$s=current(array_filter(mytn_stanice_siet(),fn($s)=>$s[0]=="{st}"));mytn_vezie_zapis({u},["k"=>"n","p"=>[$s[1]/1e7,$s[2]/1e7,0]],(int)(microtime(true)*1000));'
print('vo vlaku vstup',php(H+'echo H(4,["akcia"=>"vstup"]);')[:120])
print('Kraľovany',php(H+stoj(4,'Kraľovany')+'echo H(4,["akcia"=>"vstup"]);')[:120])
print('Ružomberok',php(H+stoj(4,'Ružomberok')+'wp_cache_flush();echo H(4,["akcia"=>"vstup"]);')[:120])
while (time.time()*1000)%45000>22000: time.sleep(.4)
print('stávka pri stole',php(H+k+'echo H(4,["akcia"=>"stavka","kolo"=>$k,"stavky"=>["cervena"=>50]]);')[:150]);print(php(P))
print('odišiel, stavia',php(H+stoj(4,'Kraľovany')+'wp_cache_flush();'+k+'echo H(4,["akcia"=>"stavka","kolo"=>$k,"stavky"=>["cierna"=>50]]);')[:150])
