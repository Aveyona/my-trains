import json,glob,re
W='/tmp/wm/'; KR=W+'data/kratke-pribehy.json'; N=json.load(open(KR)); P=N['polia']; VAR=N.setdefault('var',{})
FI={};H={};B={}
for f in glob.glob(W+'data/misie-*.json'):
    j=json.load(open(f))
    if isinstance(j,dict):
        for k in (j.get('hlavne') or {}): FI[k]=f
        H.update(j.get('hlavne') or {});B.update(j.get('bocne') or {})
O=json.load(open('/tmp/kr-head.json'))['polia']
def orig(k,f): return P[k][f][0] if k in P and f in P[k] else H[k][f]
suf=lambda n:f' Skrátená jazda: vlak vedieš len do stanice {n}, tam ho odovzdáš kolegovi.'
pre=lambda n:f'V stanici {n} si vlak odovzdal kolegovi. '
zm={}
def nastav(k,f,val):
    o=orig(k,f)
    if val==o: P.get(k,{}).pop(f,None)
    else: P.setdefault(k,{})[f]=[o,val]
    zm.setdefault(k,{})[f]=val
# rucne
nastav('hkon3','ciel','Brodno'); nastav('hpil2','ciel','Okoličné'); nastav('htrn1','zac','Brestovany'); nastav('hfut4','zac','Stankovany')
nastav('htrn1','t',orig('htrn1','t').rstrip()+' Skrátená jazda: vlak preberáš v stanici Brestovany.')
nastav('hfut4','t',re.sub(r' Skrátená jazda:.*$','',orig('hfut4','t')).rstrip()+' Skrátená jazda: vlak preberáš v stanici Stankovany.')
nastav('hpil2','t','Pri rezaní dreva na píle ostávajú štiepky a papiereň z nich vyrobí papier. Vlak stojí na vlečke píly. Počkaj, kým ho nakladač naloží, a odvez štiepky do Okoličného. Odtiaľ ich do papierne v Ružomberku dovezie kolega.')
nastav('hpil2','z','Štiepky sú v Okoličnom a cestou sa skoro nič nevysypalo. Kolega ich dovezie do papierne a z odpadu z píly bude papier.')
nastav('hpil2','zz','Štiepky sú v Okoličnom, aj keď trochu z nich ostalo pri trati. Do papierne ich dovezie kolega.')
nastav('hkon3','t',orig('hkon3','t').rstrip()+' Skrátená jazda: spojený vlak vedieš len do stanice Brodno, do Čadce s ním pokračuje kolega.')
nastav('hkon3','z','Vlak je v Brodne celý a na čas, do Čadce ho dovezie kolega. O pár dní z krabíc na druhom konci poskladajú nové autá.')
nastav('hkon3','zz','Vlak je v Brodne. Pred hranicou ešte skontrolujú zámky na kontajneroch, potom ide ďalej.')
for k in list(P):
    e=P[k]
    if 'ciel' not in e or k in('hkon3','hpil2'): continue
    n=e['ciel'][1]
    nastav(k,'t',(orig(k,'t').rstrip()+suf(n))[:450]); assert P[k]['t'][1].endswith('kolegovi.'),k
    for f in ('z','zz'):
        if H[k].get(f) and not H[k][f].startswith('V stanici '+n): nastav(k,f,pre(n)+orig(k,f))
    vv={}
    for v in H[k].get('var',[]):
        q=dict(VAR.get(k,{}).get(v['n'],{}))
        for f in ('z','zz'):
            if v.get(f) and not v[f].startswith('V stanici '+n): q[f]=[v[f],pre(n)+v[f]]
        if q: vv[v['n']]=q
    if vv: VAR[k]=vv
mx=max(len(e[f][1]) for e in P.values() for f in ('z','zz') if f in e); print('max z',mx, 'max t',max(len(e['t'][1]) for e in P.values() if 't' in e))
for f in sorted(set(FI[k] for k in list(zm)+list(VAR))):
    s=open(f).read(); j=json.loads(s); fmt='x'
    for ind in (None,0,1,2,3,4):
        for kw in ({},{'separators':(',',':')}):
            if json.dumps(j,ensure_ascii=False,indent=ind,**kw).strip()==s.strip(): fmt=(ind,kw)
    assert fmt!='x',f
    for k,e in P.items():
        if FI.get(k)!=f or k not in j['hlavne']: continue
        for fl,(a,b) in e.items(): j['hlavne'][k][fl]=b
    for k,vv in VAR.items():
        if FI.get(k)!=f: continue
        for v in j['hlavne'][k].get('var',[]):
            for fl,(a,b) in vv.get(v['n'],{}).items(): v[fl]=b
    open(f,'w').write(json.dumps(j,ensure_ascii=False,indent=fmt[0],**fmt[1])+('\n' if s.endswith('\n') else ''))
open(KR,'w').write(json.dumps(N,ensure_ascii=False,indent=1)+'\n')
S=sorted(k for k in P if ('zac' in P[k] or 'ciel' in P[k]) and k not in('hcban3','hvru4'))
OD={k:P[k]['zac'][1] for k in S if 'zac' in P[k]}; DO={k:P[k]['ciel'][1] for k in S if 'ciel' in P[k]}
open(W+'src/kratke.js','w').write("// Vyrobené z data/kratke-pribehy.json (tools/skusky/misie-skrat.py, misie-skrat-koniec.py, misie-skrat-texty.py): Príbehy staníc skrátené na posledný alebo prvý úsek trasy. Úlohy v nich prídu skôr a bez stanice sa plnia zastavením na trati (src/kroky.js, src/udalosti.js).\nexport const SKRATENE = new Set('%s'.split(' '));\n/** misia: stanica, v ktorej hráč vlak preberá (začiatok posunutý bližšie k cieľu) */\nexport const KRATKE_OD = %s;\n/** misia: stanica, v ktorej hráč vlak odovzdá (cieľ posunutý bližšie k začiatku) */\nexport const KRATKE_DO = %s;\n"%(' '.join(S),json.dumps(OD,ensure_ascii=False),json.dumps(DO,ensure_ascii=False)))
m=open(W+'src/mondi.js').read()
for nm,D in (('PREVZATE',OD),('ODOVZDANE',DO)):
    r=re.search(r"const %s = new Set\('([^']*)'"%nm,m); cur=r.group(1).split(); add=[k for k in D if k not in cur]; m=m[:r.start(1)]+' '.join(cur+add)+m[r.end(1):]
open(W+'src/mondi.js','w').write(m); print(len(S),len(OD),len(DO))
