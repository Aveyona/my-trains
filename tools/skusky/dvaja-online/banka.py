import os;s=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'vojna.py')).read();g={'__file__':os.path.abspath(__file__)}
import sys,json;sys.argv=['x','nic'];exec(s.split("I=json.loads(")[0],g);globals().update({k:g[k] for k in('php','R','naraz','eur','sh','cisto','J')})
# Banka, podnik pre dvoch a súbeh na skutočnom WordPresse a MariaDB. python3 banka.py (do minúty)
zle=0
def ok(n,v,x=''):
    global zle;zle+=not v;print('ok   ' if v else 'ZLE  ',n,x,flush=True)
B=lambda u,**b:R(u,b,'mytn_banka_rest')
spl=lambda s,d:int(php(f'echo mytn_banka_splatka({s},{d},mytn_banka_nast()["urok"]);'))
P=lambda u:eur()[str(u)][0]
def nast(u,e):php(f'$wpdb->query("update {{$wpdb->prefix}}mytn_profil set peniaze={e} where user_id={u}");')
def den(u,d):php(f'$wpdb->query($wpdb->prepare("update {{$wpdb->prefix}}mytn_pozicky set den=%s where aktivna={u}",mytn_ms_datum(mytn_polnoc({d}))));')
def poz(s,d=30):return {'akcia':'pozicaj','suma':s,'dni':d,'splatka':spl(s,d)}
q=lambda x:php('echo json_encode($wpdb->get_results("%s"));'%x.replace('#','{$wpdb->prefix}mytn_'))
def novy():
    cisto();php('foreach(["pozicky","pohyby","priemysel","priemysel_jazdy","havarie"] as $t)$wpdb->query("delete from {$wpdb->prefix}mytn_".$t);');[nast(u,0) for u in(2,3,4,5,6)]
print('== PÔŽIČKA');novy();S=spl(50000,30)
r=B(2,akcia='stav');ok('stav bez pôžičky',r.get('p',1) is None,{k:r.get(k) for k in('max','volne','urok','prijem','unesie','chyba','raw') if k in r})
r=B(2,**poz(50001));ok('50 001 € bez príjmu odmietne',"chyba" in r and P(2)==0,sh(r))
L=naraz([('mytn_banka_rest',2,poz(50000))]*6);ok('šesť žiadostí naraz = jedna pôžička',sum('chyba' not in x and 'raw' not in x for x in L)==1 and P(2)==50000,[x.get('chyba') or x.get('raw') or 'schválené' for x in L])
r=B(2,**poz(1000));ok('druhá popri prvej nie','chyba' in r and P(2)==50000,sh(r))
print('== SPLÁTKY');den(2,1);L=naraz([('mytn_banka_rest',2,{'akcia':'stav'})]*6);ok('splátka sa pri šiestich požiadavkách strhne raz',P(2)==50000-S,(P(2),S,L[0].get('p')))
nast(2,100);den(2,1);r=B(2,akcia='stav');ok('chýbajúca splátka: vezme 100 €, zvyšok omeškaný',P(2)==0 and r['p']['dlzne']==S-100,r.get('p'))
php('mytn_na_ucet(2,500,"jazda","x");');php('do_action("mytn_banka_tik");');ok('hodinová úloha stiahne dlh z nového zárobku',P(2)==0,P(2))
nast(2,5000);r=php('var_dump(mytn_zaplat(2,4000,"vozidlo","x"));');d=S-600;ok('nákup až po omeškanej splátke',('false' in r)==(5000-d<4000) and P(2)==(5000-d if 5000-d<4000 else 1000-d),(r,P(2),'omeškané',d))
nast(2,60000);php('mytn_banka_vyrovnaj(2);');r=B(2,akcia='stav');V=r['p']['vsetko'];b=P(2);L=naraz([('mytn_banka_rest',2,{'akcia':'splat','cena':V})]*6);ok('splatenie šesťkrát naraz strhne raz',P(2)==b-V,(b,V,P(2),[x.get('chyba') or x.get('raw') or 'ok' for x in L]))
r=json.loads(q("select sum(suma) s from #pohyby where user_id=2 and druh='pozicka'")) if 0 else q("select suma from #pohyby where user_id=2 and druh='pozicka' order by id");print('     pohyby pôžičky',r)
r=B(2,**poz(50000));ok('po splatení si požičia znova',r.get('p') and r['p']['suma']==50000,sh(r) if 'chyba' in r else '')
print('== SPLATENIE A KÚPA NARAZ (na účte je len na jedno)');n=__import__('json').loads(php('echo json_encode(mytn_prm_nast());'));C=n['cena_ladce']
zl=0
for i in range(4):
    novy();B(3,**poz(50000));V=B(3,akcia='stav')['p']['vsetko'];nast(3,C+100);L=naraz([('mytn_banka_rest',3,{'akcia':'splat','cena':V}),('mytn_prm_rest',3,{'akcia':'kup','podnik':'ladce','cena':C})]);k=P(3);x=php('echo mytn_prm_riadok("ladce",3)?1:0;').strip(),php('echo mytn_banka_riadok(3)?1:0;').strip();zl+=not((x==('1','1') and k==100) or (x==('0','0') and k==C+100-V));print('    ',x,k,[y.get('chyba') or y.get('raw') or 'ok' for y in L])
ok('nikdy nie oboje ani mínus',not zl)
print('== PODNIK PRE DVOCH');novy();[nast(u,3000000) for u in(2,3,4)]
L=naraz([('mytn_prm_rest',u,{'akcia':'kup','podnik':'ladce','cena':C}) for u in(2,2,2,3,3,3)]);ok('dvaja po tri kúpy naraz: každý raz a zaplatí raz',P(2)==P(3)==3000000-C and php('echo count(mytn_prm_riadky("ladce")["ladce"]);').strip()=='2',[x.get('chyba') or x.get('raw') or 'ok' for x in L])
r=R(4,{'akcia':'stav'},'mytn_prm_rest');print('     tretí hráč vidí',str([p for p in (r.get('p') if isinstance(r.get('p'),list) else []) if p.get('v')])[:300])
VL='$i=array_search("UAC",array_values(mytn_prm_data()["voz"]));$wpdb->replace($wpdb->prefix."mytn_hraci",["user_id"=>4,"rezim"=>"online","cas"=>time()*1000,"data"=>json_encode(["voz"=>["UAC"]])]);echo json_encode(mytn_prm_odviezol(4,(object)["id"=>%d],["pm"=>$i.":ladce"],true,1000));'
a=eur();[print('     vlak',i,php(VL%i)) for i in(71,72,73,74)];b=eur();ok('vlak tretieho hráča zaplatí obom rovnako, najviac tri zo zásoby',b['2'][0]-a['2'][0]==b['3'][0]-a['3'][0]>0,[b[k][0]-a[k][0] for k in'234'])
w=C*n['vykup']//100;L=naraz([('mytn_prm_rest',2,{'akcia':'predaj','podnik':'ladce','cena':w})]*4);c=eur();ok('štyri predaje naraz vyplatia raz, druhý majiteľ ostane',c['2'][0]-b['2'][0]==w and c['3']==b['3'] and php('echo implode(",",array_column(mytn_prm_riadky("ladce")["ladce"],"user_id"));').strip()=='3',[x.get('chyba') or x.get('raw') or 'ok' for x in L])
ok('cudzí podnik nepredá','chyba' in R(4,{'akcia':'predaj','podnik':'ladce','cena':w},'mytn_prm_rest'))
novy();print('Nesedí: %d'%zle if zle else 'Všetko sedí')
