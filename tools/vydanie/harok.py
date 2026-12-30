import sys,json,subprocess,io,re
from PIL import Image
T=open('tools/nahlady.mjs',encoding='utf-8').read(); n=lambda k:int(re.search(r'\b'+k+r' = (\d+)',T)[1]); W,H,ST=n('W'),n('H'),n('ST')
g=lambda r,p:subprocess.run(['git','show',r+':'+p],capture_output=True).stdout
Z=json.load(open('data/nahlady.json',encoding='utf-8'))
S=[(json.loads(g(r,'data/nahlady.json'))['r'],Image.open(io.BytesIO(g(r,'assets/nahlady-r.webp'))).convert('RGBA')) for r in sys.argv[1:]]
print(W,H,ST,[s[1].size for s in S],len(Z['r']),Z['r'][-8:])
S=S
o=Image.new('RGBA',(W*ST,H*-(-len(Z['r'])//ST)))
for i,k in enumerate(Z['r']):
    for L,im in S:
        if k in L:
            j=L.index(k); x,y=j%ST*W,j//ST*H; o.paste(im.crop((x,y,x+W,y+H)),(i%ST*W,i//ST*H)); break
    else: print('CHÝBA',k)
o.save('assets/nahlady-r.webp',quality=82,method=6); o.save(sys.argv[0]+'.png'); print(o.size)
