"""Odmena za misiu Prvé svetlo na skutočnom WordPresse a MariaDB s nastavením hostingu (serialize_precision 100): stará verzia, táto verzia a táto verzia bez ini_set.
python3 tools/skusky/odmena-wordpress.py <priečinok s WordPressom> [stará verzia v gite]   Asi minúta. Prípravu berie z wordpress.py."""
import os, sys, tempfile
i = tempfile.mkdtemp(); open(i + '/hosting.ini', 'w').write('serialize_precision=100\n'); os.environ['PHP_INI_SCAN_DIR'] = ':' + i
z = os.path.join(os.path.dirname(os.path.realpath(__file__)), 'wordpress.py'); t = open(z).read(); __file__ = z
a = t.index("    print('== zo staršej"); b = t.index('\nfinally:'); t = t[:a] + '    TEST()\n' + t[b:]
KOD = r"""
global $wpdb;$u=wp_create_user('skuska-'.wp_rand(),wp_generate_password(),wp_rand().'@example.test');mytn_profil_zaloz($u);wp_set_current_user($u);$wpdb->insert($wpdb->prefix.'mytn_pod_vstupy',array('st'=>'Čierny Balog','user_id'=>$u,'cas'=>1,'hral'=>0));
$ms=fn()=>(int)round(microtime(true)*1000);$st=mytn_stanice_siet();$m=mytn_misie_hlavne()['hkarci1'];$z=mytn_stanica_index($m['zac']);$c=mytn_stanica_index($m['ciel']);$v=fn($i)=>array($st[$i][1]/1e7,$st[$i][2]/1e7);
$R=function($b){$q=new WP_REST_Request('POST','/my-trains/v1/misia');$q->set_header('Content-Type','application/json');$q->set_body(json_encode($b));$r=rest_do_request($q);return $r->is_error()?$r->as_error()->get_error_message():$r->get_data();};
$P=function($s)use($wpdb,$u,$v,$ms){$p=$v($s);$wpdb->replace($wpdb->prefix.'mytn_hraci',array('user_id'=>$u,'rezim'=>'online','cas'=>$ms(),'data'=>json_encode(array('x'=>$p[0],'y'=>$p[1],'v'=>0))));};
$P($z);$r=$R(array('akcia'=>'prijat','nova'=>1,'druh'=>$m['druh'],'zac'=>$z,'ciel'=>$c,'plan'=>$ms()+36000000,'vlastna'=>'hkarci1','rus'=>$m['rus'],'obt'=>'normalna'));
if(!is_array($r)){echo '@@nezačala: '.$r;return;}$a=$v($z);$b=$v($c);$km=mytn_vzd($a[0],$a[1],$b[0],$b[1]);$n=max(6,(int)ceil($km/0.2));$t=$ms()-$n*10000-60000;$wpdb->query("UPDATE {$wpdb->prefix}mytn_misie SET start=".($t-1000)." WHERE id=".$r['id']);
for($i=0;$i<=$n;$i++){$t+=10000;$f=$i/$n;mytn_trasa_pridaj($u,array('e'=>2000000,'v'=>20,'x'=>round($a[0]+($b[0]-$a[0])*$f,5),'y'=>round($a[1]+($b[1]-$a[1])*$f,5)),$t);}
$T=$wpdb->get_var("SELECT trasa FROM {$wpdb->prefix}mytn_misie WHERE id=".$r['id']);$e=(int)mytn_profil($u)['peniaze'];$P($c);$h=$R(array('akcia'=>'hotovo','id'=>$r['id'],'hod'=>array(),'prace'=>5,'nak'=>0));$e2=(int)mytn_profil($u)['peniaze'];
$h2=$R(array('akcia'=>'hotovo','id'=>$r['id'],'hod'=>array(),'prace'=>5,'nak'=>0));echo '@@'.json_encode(array('km'=>round($km,1).'','presnost'=>ini_get('serialize_precision'),'trasa'=>$T,'odmena'=>$e2-$e,'druhykrat'=>(int)mytn_profil($u)['peniaze']-$e2,'odpoved'=>is_string($h)?$h:'ok'),JSON_UNESCAPED_UNICODE);"""
def TEST():
    stara = sys.argv[2] if len(sys.argv) > 2 else 'origin/main'
    for meno, v, bez in (('stará ' + stara, stara, 0), ('táto verzia', '', 0), ('táto verzia bez ini_set', '', 1)):
        novy_web(); doplnok(v)
        if bez:
            f = P + '/my-trains.php'; s = open(f).read(); n = s.replace("ini_set( 'serialize_precision'", "strlen( 'serialize_precision'", 1).replace("strlen( 'serialize_precision', '-1' )", "strlen( 'x' )"); assert n != s; open(f, 'w').write(n)
        zapni(); [otvor('/') for _ in range(4)]; o, e, k = php(ZAV + KOD); j = json.loads(o.split('@@')[1]) if '@@{' in o else {}
        print('    ', meno, o.split('@@')[-1][:500], e[-300:]); v or over('odmena príde práve raz: ' + meno, j.get('odmena', 0) > 0 and j.get('druhykrat') == 0)
exec(compile(t, z, 'exec'))
