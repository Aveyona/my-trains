"""Príbehy staníc, ktoré začínajú v areáli závodu alebo majú úlohy viazané na začiatok trasy (src/mondi.js Z_AREALU, OBRAT_Z, src/kroky.js NA a ZA): začiatok sa im posunúť nedá, skracujú sa od konca, vlak sa odovzdá v bližšej stanici. Vstup: /tmp/dlzka0.json z misie-dlzka.py spred skrátenia. Zapíše data/misie-*.json, data/kratke-pribehy.json a src/kratke.js; potom doplniť PREVZATE a ODOVZDANE v src/mondi.js."""
import json,glob,re,sys
W='/tmp/wm/'
mo=open(W+'src/mondi.js').read(); kr=open(W+'src/kroky.js').read()
ids=lambda rx,s: set(re.findall(r"\b(h[a-z]+\d+)\b", re.search(rx,s).group(1)))
Z_AR=ids(r"const Z_AREALU = \{([^}]*)\}",mo); OBR=ids(r"const OBRAT_Z = \{([^;]*);",mo); TRN=ids(r"const TRNAVA_Z = \{([^;]*);",mo)
DO=ids(r"const DO_AREALU = \{([^}]*)\}",mo); RET=ids(r"const RETAZ = \{([^;]*);",mo); NA=ids(r"const NA = \{(.*?)\};\n",kr)
ZAT=set(re.findall(r"(\w+): \{ po:",kr))
KR=W+'data/kratke-pribehy.json'; N=json.load(open(KR)); P=N['polia']; VAR=N.get('var',{})
FI={};H={};B={}
for f in glob.glob(W+'data/misie-*.json'):
    j=json.load(open(f))
    if isinstance(j,dict):
        for k in (j.get('hlavne') or {}): FI[k]=f
        H.update(j.get('hlavne') or {});B.update(j.get('bocne') or {})
zat=lambda k:any(b in ZAT for b in H[k].get('bocne',[])+[x for v in H[k].get('var',[]) for x in (v.get('bocne') or [])]+(P[k].get('bocne',[[],[]])[0] if k in P else []))
START=Z_AR|OBR|NA|{'hpie2','hkos1','hkos2','hnms3','hsla2','htep2','hkov1','hkov2','hskl1','hskl2','hvar3'}
KONIEC=DO|RET|{'hkov3','hskl3','hkon3','htep2'}
sk=[k for k in P if 'zac' in P[k] and k not in('hcban3','hvru4')]
A=sorted(k for k in sk if k in START or zat(k))
print('začiatok sa nedá posunúť:',len(A),A)
d0=json.load(open('/tmp/dlzka0.json'));V=d0.get('V',d0)
RYCH={'osobak':(60,.7),'rychlik':(80,2),'ic':(80,2),'nocny':(80,2),'naklad':(52,0),'rusen':(70,0),'servis':(42,0)}
UZ=re.findall(r"'([^']+)'",re.search(r"UZLY = \[(.*?)\]",open(W+'src/cestovny.js').read(),re.S)[1])
NEV=re.compile(r'^(Výhybňa|Odbočka|Nákladisko|Hradlo)|zastávka|zast\.',re.I)
def cas(o,do):
    v,st=RYCH.get(o['druh'],(60,.7));zast=[d for n,d in o['Z'] if 5<d<do-5 and (o['druh']=='osobak' or (o['druh'] in('rychlik','ic','nocny') and n in UZ))]
    return do/1000/v*60+st*len(zast)
zm={};rep=[]
for k in A:
    p=P.pop(k); h=dict(H[k]); v0=VAR.pop(k,None)
    new={'zac':p['zac'][0],'t':p['t'][0]}
    if 'bocne' in p: new['bocne']=p['bocne'][0]
    vz={}
    if v0:
        for n,q in v0.items(): vz[n]={f:q[f][0] for f in q}
    orig={**h,**new}
    o=V[k][0]; stav='ostáva dlhá'
    if k not in KONIEC and not h.get('cez'):
        K=[(cas(o,d),n,d) for n,d in o['Z'] if d>3500 and d<o['L']-1500 and n not in(orig['zac'],h['ciel']) and not NEV.search(n)]
        pod=[x for x in K if x[0]<=13]
        if pod:
            c1,n,d=max(pod); pred={x for x,dd in o['Z'] if dd<d-100}|{n}
            cisti=lambda bo:[b for b in bo if not (B.get(b,{}).get('stan') and B[b]['stan'] not in pred)]
            t1=orig['t'].rstrip()+f' Skrátená jazda: vlak odovzdáš v stanici {n}.'
            e={'ciel':[h['ciel'],n],'t':[orig['t'],t1[:450]]}
            if cisti(orig.get('bocne',[]))!=orig.get('bocne',[]): e['bocne']=[orig['bocne'],cisti(orig['bocne'])]
            ev={}
            for var in h.get('var',[]):
                bo=(vz.get(var.get('n'),{}).get('bocne') or var.get('bocne') or [])
                if bo and cisti(bo)!=bo: ev[var['n']]={'bocne':[bo,cisti(bo)]}
            P[k]=e
            if ev: VAR[k]=ev
            new.update({'ciel':n,'t':e['t'][1]});
            if 'bocne' in e: new['bocne']=e['bocne'][1]
            for n2,q in ev.items(): vz.setdefault(n2,{})['bocne']=q['bocne'][1]
            stav=f'cieľ {h["ciel"]} > {n}, {c1:.0f} min, {d/1000:.1f} km'
    zm[k]=(new,vz); rep.append((k,h['nazov'],orig['zac'],stav))
for r in rep: print(r)
# zapis do dat
for f in sorted(set(FI[k] for k in zm)):
    s=open(f).read(); j=json.loads(s); fmt=None
    for ind in (None,0,1,2,3,4,'\t'):
        for kw in ({},{'separators':(',',':')}):
            if json.dumps(j,ensure_ascii=False,indent=ind,**kw).strip()==s.strip(): fmt=(ind,kw)
    for k,(new,vz) in zm.items():
        if FI[k]!=f: continue
        j['hlavne'][k].update(new)
        for var in j['hlavne'][k].get('var',[]):
            if var.get('n') in vz: var.update(vz[var['n']])
    if fmt: open(f,'w').write(json.dumps(j,ensure_ascii=False,indent=fmt[0],**fmt[1])+('\n' if s.endswith('\n') else ''))
    else:
        print('TEXTOVO',f)
        j0=json.loads(s)
        for k,(new,vz) in zm.items():
            if FI[k]!=f: continue
            assert not vz
            i=s.index('"%s"'%k); 
            for fld,val in new.items():
                a='"%s": %s'%(fld,json.dumps(j0['hlavne'][k][fld],ensure_ascii=False)); ii=s.find(a,i); assert 0<=ii-i<3000,(k,fld)
                s=s[:ii]+'"%s": %s'%(fld,json.dumps(val,ensure_ascii=False))+s[ii+len(a):]
        assert json.loads(s)==j; open(f,'w').write(s)
N['polia']=P; N['var']=VAR
open(KR,'w').write(json.dumps(N,ensure_ascii=False,indent=1)+'\n')
S=sorted(k for k in P if ('zac' in P[k] or 'ciel' in P[k]) and k not in('hcban3','hvru4'))
open(W+'src/kratke.js','w').write("// Vyrobené z data/kratke-pribehy.json (tools/skusky/misie-skrat.py): Príbehy staníc skrátené na posledný alebo prvý úsek trasy. Úlohy v nich prídu skôr a bez stanice sa plnia zastavením na trati (src/kroky.js, src/udalosti.js).\nexport const SKRATENE = new Set('%s'.split(' '));\n"%' '.join(S))
print('skrátených spolu',len(S))
json.dump(rep,open('/tmp/odkonca.json','w'),ensure_ascii=False)
