#!/bin/bash
# okna6.sh id ... : az 6 letisk podla id, okno 300x300 m okolo stredu, panely 500 bodov (3 v riadku)
cd /home/user/my-trains; rm -f /tmp/okno-*.log
python3 - "$@" > /tmp/okna6.txt <<'P'
import json,sys
L={a['id']:a for a in json.load(open('assets/letiska.json'))['L']}
for i in sys.argv[1:]: p=L[i]['p']; print(i, p[1]/1e7, p[0]/1e7, L[i]['n'].replace(' ','_'))
P
while read i la lo n; do (timeout 150 python3 tools/kostoly/okno.py $i $la $lo 300 300 >/tmp/okno-$i.log 2>&1) & done < /tmp/okna6.txt; wait
python3 - <<'P'
from PIL import Image, ImageDraw
Image.MAX_IMAGE_PIXELS=None
R=[l.split() for l in open('/tmp/okna6.txt')]
c=Image.new('RGB',(1500,500*((len(R)+2)//3)))
for j,(i,la,lo,n) in enumerate(R):
    try: a=Image.open('/tmp/kostoly/%s.jpg'%i).convert('RGB').resize((500,500))
    except Exception as e: a=Image.new('RGB',(500,500)); print(i,'chyba')
    ImageDraw.Draw(a).text((5,5),'%d %s %s,%s'%(j+1,n,la,lo),fill=(255,255,0))
    c.paste(a,(500*(j%3),500*(j//3)))
c.save('/tmp/okna.jpg',quality=70); print(open('/tmp/okna6.txt').read())
P
