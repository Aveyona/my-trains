"""Obsadená stanica: hráč B z výberu jazdy požiada A o prisadnutie (súhlas, odmietnutie) a prevezme jeho opustený vlak. Server je napodobnený, pravidlá servera skúša stan-vlak.php.
CHROME=… python3 tools/skusky/stan-vlak.py; posledný riadok je OK alebo zoznam chýb, snímky sú vo VYSTUP."""
import os, sys
T = os.path.dirname(os.path.abspath(__file__))
s = open(T + '/spoluhraci.py', encoding='utf-8').read().replace('os.path.dirname(os.path.abspath(__file__))', repr(T), 1).replace("spoluhraci_kroky.py", "stan-vlak_kroky.py").replace("'8139'", "'8141'").replace(':8139/', ':8141/')
s = s.replace("pg.route('**/misia*',lambda r:r.fulfill(json={'ok':True}))", "pg.route('**/misia*',lambda r:r.fulfill(json=misia(i,json.loads(r.request.post_data))))")
s = s.replace("'spravy':[]", "'spravy':[m for m in SPR if m['komu']==i and m['id']>q.get('od',0)]").replace("json={'od':1,", "json={'od':len(SPR),").replace("ja['nec']=0", "ja['nec']=NEC.get(i,0)")
s = s.replace("    ZL=[]; D={}", '''    ZL=[]; D={}; SPR=[]; NEC={}; PR={}; VOL=[]
    def spr(od,komu,typ,text=''): SPR.append({'id':len(SPR)+1,'od':od,'meno':'Hráč '+str(od),'komu':komu,'typ':typ,'text':text,'ciel':-1})
    def misia(i,q):
        a,h=q['akcia'],q.get('hrac'); VOL.append((i,a,h,q.get('ano')))
        if a=='prisadni': PR[h]=[i,'caka']; spr(i,h,'prisadni'); return {'ok':True,'ms':40000}
        if a=='prisadniodp': PR[i][1]='ano' if q.get('ano') else 'nie'; return {'ok':True}
        if a=='prisadnistav': return {'stav':PR[h][1]}
        if a=='stanprevezmi': d=D.pop(h)[1]; ODT.add(h); spr(i,h,'odtiahnute','prevzal'); return {'ok':True,'d':d}
        return {'ok':True}
    ODT=set()''').replace("if ja: ja['pes']", "if i in ODT: ja=None; D.pop(i,None)\n            if ja: ja['pes']").replace("else: D.pop(i,None)", "elif i not in ODT: D.pop(i,None)")
exec(compile(s, 'stan-vlak', 'exec'))
