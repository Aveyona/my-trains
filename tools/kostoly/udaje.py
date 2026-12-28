"""Medzivýsledky výroby kostolov, aby sa nemuselo znova čítať laserové skenovanie a letecké snímky.
python3 udaje.py rozbal = udaje.json.xz do priečinka KOSTOLY (/tmp/kostoly); python3 udaje.py zabal = naopak.
Údaje: © prispievatelia OpenStreetMap (ODbL), ÚGKK SR a GKÚ Bratislava, NLC (CC BY 4.0), Wikidata (CC0)."""
import os,sys,json,lzma,pickle
W=os.environ.get('KOSTOLY','/tmp/kostoly').rstrip('/')+'/';F=os.path.join(os.path.dirname(os.path.abspath(__file__)),'udaje.json.xz');N=('l','farby','vodojemy','zip','tfw')
if sys.argv[1]=='zabal':
    d={n:json.load(open(W+n+'.json')) for n in N};d['casti']=pickle.load(open(W+'casti.pkl','rb'));d['znacky']={o['type']+' '+str(o['id']):o['tags'] for o in json.load(open(W+'k.json'))['elements']}
    s=json.dumps(d,default=lambda o:float(o) if hasattr(o,'dtype') else list(o),ensure_ascii=False,separators=(',',':')).encode();open(F,'wb').write(lzma.compress(s,preset=9));print(os.path.getsize(F))
else:
    os.makedirs(W,exist_ok=True);d=json.loads(lzma.open(F).read())
    for n in N: json.dump(d[n],open(W+n+'.json','w'),ensure_ascii=False)
    pickle.dump(d['casti'],open(W+'casti.pkl','wb'));json.dump({'elements':[{'type':k.split()[0],'id':int(k.split()[1]),'tags':t} for k,t in d['znacky'].items()]},open(W+'k.json','w'),ensure_ascii=False);print('hotovo',W)
