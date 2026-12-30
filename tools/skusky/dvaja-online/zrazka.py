import subprocess,time,json,concurrent.futures as cf,sys
H="$_SERVER['HTTP_HOST']='x';require '/tmp/wp/wp-load.php';global $wpdb;"
F='function R($u,$b){wp_set_current_user($u);$q=new WP_REST_Request("POST","/my-trains/v1/misia");$q->set_header("content-type","application/json");$q->set_body(json_encode($b));$r=mytn_misia_rest($q);return json_encode(is_wp_error($r)?["chyba"=>$r->get_error_message()]:$r,JSON_UNESCAPED_UNICODE);}'
def php(k):
    r=subprocess.run(['php','-r',H+F+k],capture_output=True,text=True);return (r.stdout+r.stderr).strip()
print(php('foreach([2,3] as $u){mytn_profil_zaloz($u);mytn_na_ucet($u,500000,"spravca","z","zz".$u);update_user_meta($u,"mytn_vycvik",wp_slash(json_encode(["ok"=>time()*1000])));}echo "ok";')[-200:])
pos='$now=(int)(microtime(true)*1000);foreach([2,3] as $u){$wpdb->replace($wpdb->prefix."mytn_hraci",["user_id"=>$u,"rezim"=>"online","cas"=>$now,"data"=>json_encode(["x"=>19.30+($u-2)*0.001,"y"=>49.08,"v"=>0,"e"=>10,"s"=>5,"d"=>1,"P"=>[[10,1]],"voz"=>["B"],"vlak"=>"Os ".$u])]);}'
Z=lambda u:'["akcia"=>"havaria","z"=>["x"=>19.3005,"y"=>49.08,"typ"=>"oproti","sila"=>0.6,"strana"=>%d,"s"=>0.6,"useky"=>[10],"ja"=>["cislo"=>"Os %d","v"=>20,"cervena"=>true,"naraza"=>true],"iny"=>["typ"=>"hrac","id"=>%d,"cislo"=>"Os %d","v"=>20,"cervena"=>false],"poz"=>["x"=>%f,"y"=>49.08,"e"=>10,"s"=>5,"d"=>1,"P"=>[[10,1]],"voz"=>["B"]]]]'%(1 if u==2 else -1,u,5-u,5-u,19.30+(u-2)*0.001)
stav='echo json_encode(array_map(fn($u)=>[mytn_profil($u)["peniaze"],mytn_profil($u)["xp"],mytn_profil($u)["havarie"],mytn_profil($u)["tresty"]["b"]??null],[2,3]));'
for off in map(float,sys.argv[1:] or ['0','0','0','0.05','1.5']):
    php(pos+'$wpdb->query("delete from {$wpdb->prefix}mytn_havarie");foreach([2,3] as $u)$wpdb->query("update {$wpdb->prefix}mytn_profil set tresty=null where user_id=$u");') if 0 else php(pos+'$wpdb->query("delete from {$wpdb->prefix}mytn_havarie");')
    pred=php(stav); T=time.time()+1.5
    with cf.ThreadPoolExecutor(2) as e: r=list(e.map(lambda q:php("ini_set(\"display_errors\",1);"+f'while(microtime(true)<{T+q[1]})usleep(200);echo R({q[0]},{Z(q[0])});'),[(2,0),(3,off)]))
    n=php('echo json_encode($wpdb->get_results("select id,a,b,stav from {$wpdb->prefix}mytn_havarie"));')
    ids=[json.loads(x[x.index('{'):]).get('id') for x in r]
    with cf.ThreadPoolExecutor(4) as e: v=list(e.map(lambda q:php(f'echo R({q[0]},["akcia"=>"vysetri","havaria"=>{q[1] or 0}]);'),[(2,ids[0]),(3,ids[1])]*2))
    V=[]
    for x in v:
        try:j=json.loads(x[x.index('{'):]);V.append((j.get('id'),j.get('verdikt','')[:50],list((j.get('stav') or {}).keys()) if isinstance(j.get('stav'),dict) else j.get('stav'),j.get('caka')))
        except Exception as q:V.append(x[-200:])
    time.sleep(1); print(off,'odpovede',[x[-120:] for x in r],'\n  zaznamy',n,'\n  pred',pred,'po',php(stav),'\n  ',V,flush=True)
