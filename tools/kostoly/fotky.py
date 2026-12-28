"""Kostoly 9: zmenšeniny fotografií z Wikimedia Commons do priečinka f, od najbližších k trati; slúžia len na určenie farieb, do gitu ani do hry nejdú. Wikimedia žiada v hlavičke kontakt: premenná KONTAKT = verejná adresa (použitie adresy hry schválil majiteľ 28. 12. 2026). Originály bez zmenšeniny sa preskočia, lebo zablokujú sťahovanie na 10 minút. Asi 180 fotiek za hodinu, dá sa prerušiť."""
import os;W=os.environ.get('KOSTOLY','/tmp/kostoly').rstrip('/')+'/';T=os.path.dirname(os.path.abspath(__file__))+'/';os.chdir(W)
import json,urllib.request,urllib.parse as U,time,os
KONTAKT=os.environ['KONTAKT'];UA={'User-Agent':'my-trains/1.0 ('+KONTAKT+')'}
os.makedirs('f',exist_ok=True);L=[l for l in json.load(open('l.json')) if l['im'] and l['d']<2500 and l['S']>=60];L.sort(key=lambda l:l['d']/(1+l['S']/300));L=[l for l in L if not os.path.exists('f/%s.jpg'%l['id'])]
def get(u):
    for k in range(30):
        try: return urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=40).read()
        except urllib.error.HTTPError as e:
            if e.code!=429: raise
            w=int(e.headers.get('Retry-After') or 0) or 20*(k+1);print('429 cakam',w,u[:110],e.read()[:600] if w>60 else '',flush=True);time.sleep(max(w+3,20))
    raise SystemExit('koniec: limit')
name=lambda l:U.unquote(l['im'].split('FilePath/')[-1].split('?')[0]).replace('_',' ')
n=0;print(len(L),flush=True)
for i in range(0,len(L),50):
    B=L[i:i+50];d=json.loads(get('https://commons.wikimedia.org/w/api.php?'+U.urlencode({'action':'query','format':'json','formatversion':2,'prop':'imageinfo','iiprop':'url','iiurlwidth':500,'titles':'|'.join('File:'+name(l) for l in B)})));N={a['to']:a['from'] for a in d['query'].get('normalized',[])};T={}
    for p in d['query']['pages']:
        if 'imageinfo' in p: T[p['title'][5:]]=p['imageinfo'][0]['thumburl'];T[N.get(p['title'],p['title'])[5:]]=p['imageinfo'][0]['thumburl']
    for l in B:
        u=T.get(name(l))
        if not u or '/thumb/' not in u: print('bez zmenseniny',l['id'],flush=True);continue
        try: D=get(u);open('f/%s.jpg'%l['id'],'wb').write(D);n+=1
        except Exception as e: print(l['id'],str(e)[:80],flush=True)
        time.sleep(7)
    print(n,time.strftime('%H:%M:%S'),flush=True)
print('HOTOVO')
