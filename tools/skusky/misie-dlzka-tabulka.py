"""Doplní do tabuľky misií dĺžku jazdy a najdlhší úsek medzi krokmi príbehu a vypíše misie nad 30 minút.
python3 tools/skusky/misie-dlzka.py > dlzka.json ; python3 tools/skusky/misie-dlzka-tabulka.py dlzka.json tabulka.md"""
import glob,json,os,re,sys
KOR=os.path.dirname(os.path.abspath(__file__))+'/../..';V=json.load(open(sys.argv[1]));F=sys.argv[2]
UZ=re.findall(r"'([^']+)'",re.search(r"UZLY = \[(.*?)\]",open(KOR+'/src/cestovny.js').read())[1])
H={}
for f in glob.glob(KOR+'/data/misie-*.json'):
    j=json.load(open(f))
    if isinstance(j,dict): H.update(j.get('hlavne') or {})
STOJ=1.1 # minúty navyše za obyčajnú zastávku osobného vlaku
PRECO={'hkrizom1':'celé Slovensko z východu na západ, to je zmysel misie','hicreko':'skúška dochvíľnosti na celej trase Bratislava – Košice','hncvych':'nočný vlak na východ','hjuzna1':'celá južná trať','hmargec':'celé Horehronie, pre hráčov, ktorí majú radi dlhé vyhliadkové trate','hnocnak':'nočný prevoz kontajnerov na východ','hautofa':'autá z fabriky na sever, dlhý prevoz','hhut5':'ruda od mora až do železiarní','hocel01':'zásielka zo železiarní cez celé Slovensko','hzlato6':'Zlatý expres do Bratislavy, vrchol zlatej série','hcban3':'tri bane a jeden trezor, vlak musí prejsť všetky','hmon3':'drevo z lesnej železnice cez celú cestu až do papierne','hlad1':'cement na Oravskú priehradu','hfarma9':'evakuácia stáda ďaleko od nákazy, vrchol série','hcie6':'posledná jazda cisterien, záver série',
'hfut3':'vlak pre fanúšikov sa vracia tou istou cestou, päť úloh','hfut3b':'návrat fanúšikov, patrí k predchádzajúcej','hfut3c':'druhá skupina, patrí k predchádzajúcej','hcad5':'štyri lampy v štyroch staniciach, stojí sa každých pár minút','htatlad':'zľadovatený trolej, ide sa pomaly','hlavina':'jedna obmena s lavínou na Horehroní','hcuk1':'postrk a kopec','hlet2':'dve zastavenia so sklom','hfut4':'päť úloh','htunel1':'horská trať samý tunel','hhut4':'tri kontroly nákladu','hmik4':'tri skryté chyby','hlet3':'dve úlohy a zastávky','hkna4':'dvaja hráči, dva vlaky za sebou','hkna5':'dvaja hráči, dva vlaky za sebou','hvru1':'tri úlohy','hmon2':'dve úlohy s drevom','hvru4':'skúšobná jazda tam a späť','hkamene1':'horská trať, tri úlohy','hnitra1':'osobný vlak so zastávkami','hzach1':'päť úloh','htep3':'štyri úlohy s nákladom vyše 40 ton','hpil2':'z píly rovno do papierne, obe vlečky patria k misii','hlev1':'rýchlik po rýchlej trati','hcban2':'na troch zastávkach sa nakladajú mince','hpol5':'jeden vedie vlak, druhý ide policajným autom','hfut1':'rýchlik so štyrmi úlohami','hkna2':'nakladá sa v Košiciach a divadlo je v Prešove','hfarma1':'farmárska séria','hfarma3':'farmárska séria','hfarma4':'farmárska séria','hfarma5':'farmárska séria, päť zastavení'}
RYCH={'osobak':(60,.7),'rychlik':(80,2),'ic':(80,2),'nocny':(80,2),'naklad':(52,0),'rusen':(70,0),'servis':(42,0)} # ako src/cestovny.js; skúšobné celé jazdy s nákladom vyšli takmer rovnako
def rataj(o,k=''):
    """minúty podľa cestovného poriadku hry, najdlhší úsek medzi krokmi príbehu, km"""
    P=o['P'];sim=len(P)/6;v,st=RYCH.get(o['druh'],(60,.7));E=[(d,n,t) for t,d,n,s,x in o['E'] if not x]
    Z=[(d,n,'zast') for n,d in o['Z'] if 5<d<o['L']-5 and (o['druh']=='osobak' or (o['druh'] in ('rychlik','ic','nocny') and n in UZ))];S=[z[0] for z in Z]
    if re.match('h(kor|karci|elek|laz)',k): cas=sim+STOJ*len(S) # úzka trať, overené celými jazdami
    else: cas=o['L']/1000/(32 if k.startswith('htat') and any('Smokovec' in z[0] or 'Polianka' in z[0] for z in o['Z']) else v)*60+st*len(S)
    A=sorted(E+Z);r=cas/max(o['L'],1);return cas,max([(b[0]-a[0])*r for a,b in zip(A,A[1:])] or [0]),o['L']/1000
R={k:max((rataj(o,k) for o in L if len(o['E'])>1),default=None) for k,L in V.items() if isinstance(L,list)}
O=[]
for l in open(F).read().split('\n'):
    if l.startswith('## Misie nad 30'): break
    c=l.split('|')
    if l.startswith('| Misia'): l='| Misia | Názov | 1 nápoveda | 2 klávesy | 3 pokračovanie | 4 beh | 5 okolie | dĺžka jazdy | medzi krokmi príbehu najviac |'
    elif l.startswith('|---'): l='|'+'---|'*9
    elif re.match(r'\| h\w+ \|',l):
        k=c[1].strip();r=R.get(k);h=H.get(k,{});a,b=('do %d km, vždy iná trasa'%h['kmdo'],'jedna udalosť') if h and not h.get('ciel') else ('práca na mieste','–') if r and r[2]<1 else (f'{r[0]:.0f} min',f'{r[1]:.0f} min') if r and r[2] else ('dvaja hráči, asi 30 min','–')
        l='|'.join(c[:8])+f'| {a} | {b} |'
    O.append(l)
while O and not O[-1]: O.pop()
D=sorted(((r[0],k) for k,r in R.items() if r and round(r[0])>35),reverse=True)
O+=['','## Misie nad 30 minút','',f'Zo {len(R)} misií s pevnou trasou má {len(R)-len(D)} najviac 30 až 35 minút. Dlhšie ostali tieto. Časy sú z cestovného poriadku hry, zastavenia pri úlohách môžu pár minút pridať.','','| Misia | Názov | Minút | Prečo ostala |','|---|---|---|---|']
O+=[f"| {k} | {H.get(k,{}).get('nazov',V[k][0]['nazov'])} | {m:.0f} | {PRECO.get(k,'ZDÔVODNIŤ')} |" for m,k in D]
O+=['','Prvých pätnásť sú dlhé jazdy na jednu až sedem hodín. Hra ich vie po obnovení stránky dokončiť od poslednej stanice.','','Keď je medzi krokmi príbehu viac než päť minút, hra tam od 1.0.9 pošle bežnú udalosť, napríklad srnky na trati alebo zabudnutú harmoniku. Dovtedy medzi krokmi príbehu neprišlo nič.','']
open(F,'w').write('\n'.join(O))
print(len(D),'nad 30 minút');[print(round(m),k) for m,k in D if k not in PRECO]
