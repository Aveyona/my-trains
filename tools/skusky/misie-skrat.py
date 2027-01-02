"""Skráti misie Príbehov staníc (majiteľ 2. 1. 2027: okolo 10 minút, žiadna nad 15). Začiatok misie presunie do stanice na jej trase bližšie k cieľu,
koniec príbehu a vykládka ostávajú. Strop je tu na jednom mieste (STROP). Bežné misie a preteky nemení.
CHROME=… python3 tools/skusky/misie-dlzka.py > dlzka.json ; python3 tools/skusky/misie-skrat.py dlzka.json [zapis]
Bez „zapis“ len vypíše tabuľku. So „zapis“ upraví data/misie-*.json a doplní data/kratke-pribehy.json (id => pole => [staré, nové]), podľa ktorého
includes/misie-editor.php raz prepíše misie uložené na webe. Potom pustiť php tools/skusky/misie-vsetky.php."""
import glob,json,os,re,subprocess,sys
STROP=13 # minút jazdy podľa cestovného poriadku hry; zastavenia pri úlohách pridajú pár minút, spolu do 15
NAD=15.5 # misie kratšie než toto sa nemenia
KOR=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));V=json.load(open(sys.argv[1]));ZAPIS='zapis' in sys.argv
UZ=re.findall(r"'([^']+)'",re.search(r"UZLY = \[(.*?)\]",open(KOR+'/src/cestovny.js').read())[1])
RYCH={'osobak':(60,.7),'rychlik':(80,2),'ic':(80,2),'nocny':(80,2),'naklad':(52,0),'rusen':(70,0),'servis':(42,0)}
F=KOR+'/tools/skusky/.priebeh-misie.json';subprocess.run(['php',KOR+'/tools/skusky/priebeh.php',F],check=True,stdout=subprocess.DEVNULL);STANICNE={m['id'] for m in json.load(open(F))['m']};os.remove(F)
SUB={};H={};B={}
for f in sorted(glob.glob(KOR+'/data/misie-*.json')):
    j=json.load(open(f))
    if isinstance(j,dict):
        for k in (j.get('hlavne') or {}): SUB[k]=f
        H.update(j.get('hlavne') or {});B.update(j.get('bocne') or {})
NEVHODNA=re.compile(r'^(Výhybňa|Odbočka|Nákladisko|Hradlo)|zastávka|zast\.',re.I)
def cas(o,k,od=0):
    """minúty od miesta od (m od začiatku) do cieľa"""
    v,st=RYCH.get(o['druh'],(60,.7));zast=[d for n,d in o['Z'] if max(od,5)<d<o['L']-5 and (o['druh']=='osobak' or (o['druh'] in ('rychlik','ic','nocny') and n in UZ))]
    if re.match('h(kor|karci|elek|laz)',k): return (len(o['P'])/6+1.1*len(zast))*(o['L']-od)/max(o['L'],1) if od else len(o['P'])/6+1.1*len(zast)
    return (o['L']-od)/1000/(32 if k.startswith('htat') and any('Smokovec' in z[0] or 'Polianka' in z[0] for z in o['Z']) else v)*60+st*len(zast)
ZMENY={};TAB=[];NIE=[]
for k in sorted(STANICNE&set(H)):
    h=H[k];L=V.get(k)
    if not isinstance(L,list) or not L or not h.get('zac') or not h.get('ciel'): continue
    o=L[0];c0=max(cas(x,k) for x in L)
    if c0<NAD: TAB.append((c0,k,h['nazov'],c0,'',''));continue
    if h.get('cez') or h['zac']==h['ciel'] or any(v.get('zac') or v.get('ciel') for v in h.get('var',[])): NIE.append((c0,k,h['nazov'],'okruh alebo trasa cez určené stanice'));continue
    K=[(cas(o,k,d),n,d) for n,d in o['Z'] if 400<d<o['L']-1500 and n not in (h['zac'],h['ciel']) and not NEVHODNA.search(n)]
    if not K: NIE.append((c0,k,h['nazov'],'na trase nie je vhodná stanica bližšie k cieľu'));continue
    pod=[x for x in K if x[0]<=STROP];c1,n,d=max(pod) if pod else min(K)
    ost={x for x,dd in o['Z'] if dd>d+100};ost.add(h['ciel'])
    cisti=lambda bo:[b for b in bo if not (B.get(b,{}).get('stan') and B[b]['stan'] not in ost)]
    z={'zac':[h['zac'],n],'t':[h['t'],(h['t'].rstrip()+f' Skrátená jazda: vlak ti kolega doviezol do stanice {n}, ty ho vedieš na poslednom úseku.')[:600]]}
    if cisti(h.get('bocne',[]))!=h.get('bocne',[]): z['bocne']=[h['bocne'],cisti(h['bocne'])]
    vz={}
    for v in h.get('var',[]):
        if v.get('bocne') and cisti(v['bocne'])!=v['bocne']: vz[v['n']]={'bocne':[v['bocne'],cisti(v['bocne'])]}
    ZMENY[k]=(z,vz);TAB.append((c0,k,h['nazov'],c1,h['zac'],n))
TAB.sort(reverse=True)
print('| Misia | Názov | teraz min | po skrátení min | pôvodný začiatok | nový začiatok |\n|---|---|---|---|---|---|')
for c0,k,nz,c1,a,b in TAB: print(f'| {k} | {nz} | {c0:.0f} | {c1:.0f} | {a} | {b} |')
print('\nNezmenené dlhé misie:');[print(f'- {k} {nz}: {c:.0f} min, {p}') for c,k,nz,p in sorted(NIE,reverse=True)]
print(f'\nSkrátených {len(ZMENY)}, po skrátení nad 15 min: {sum(1 for t in TAB if t[4] and t[3]>15.5)}, nezmenených dlhých {len(NIE)}',file=sys.stderr)
if ZAPIS:
    KR=KOR+'/data/kratke-pribehy.json';N=json.load(open(KR)) if os.path.exists(KR) else {'polia':{},'var':{}}
    for f in sorted(set(SUB[k] for k in ZMENY)):
        s=open(f).read();j=json.loads(s)
        for k,(z,vz) in ZMENY.items():
            if SUB[k]!=f: continue
            m=j['hlavne'][k]
            for p,(a,b) in z.items(): m[p]=b
            for v in m.get('var',[]):
                for p,(a,b) in vz.get(v['n'],{}).items(): v[p]=b
            N['polia'][k]=z
            if vz: N['var'][k]=vz
        odsad=re.match(r'\{\n( +)',s);open(f,'w').write(json.dumps(j,ensure_ascii=False,indent=len(odsad[1]) if odsad else None)+('\n' if s.endswith('\n') else ''))
    open(KR,'w').write(json.dumps(N,ensure_ascii=False,indent=1)+'\n')
