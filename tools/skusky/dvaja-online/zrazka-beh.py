import os;s=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'zrazka.py')).read();g={}
exec(s.split("for off in")[0],g);php,pos,Z,stav=g['php'],g['pos'],g['Z'],g['stav']
import time,json,concurrent.futures as cf
php(pos+'$wpdb->query("delete from {$wpdb->prefix}mytn_havarie");');T=time.time()+1.5;print('pred',php(stav))
with cf.ThreadPoolExecutor(2) as e:r=list(e.map(lambda u:php(f'while(microtime(true)<{T})usleep(100);echo R({u},{Z(u)});'),(2,3)))
print(r);ids=[json.loads(x)['id'] for x in r];time.sleep(9)
php(pos)
with cf.ThreadPoolExecutor(2) as e:v=list(e.map(lambda q:php(f'echo R({q[0]},["akcia"=>"vysetri","havaria"=>{q[1]}]);')[:500],[(2,ids[0]),(3,ids[1])]))
print(*v,sep='\n');print('po',php(stav));print(php('echo json_encode($wpdb->get_results("select user_id,eur,popis,raz from {$wpdb->prefix}mytn_pohyby order by id desc limit 6"),JSON_UNESCAPED_UNICODE);'))
