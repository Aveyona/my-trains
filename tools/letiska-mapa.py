#!/usr/bin/env python3
"""Obrázok s mapou letísk podľa poradia modelovania z assets/letiska.json: python3 tools/letiska-mapa.py vystup.png"""
import json,math
from PIL import Image,ImageDraw,ImageFont
import glob
import os;R=os.path.dirname(os.path.abspath(__file__))+'/../';m=json.load(open(R+'assets/mapa-sr.json'));L=json.load(open(R+'assets/letiska.json'))['L']
def dek(a):
  x,y=a[0],a[1];o=[(x/1e4,y/1e4)]
  for i in range(2,len(a)-1,2): x+=a[i];y+=a[i+1];o.append((x/1e4,y/1e4))
  return o
W,H=2600,1480;k=math.cos(math.radians(48.7));S=430
X=lambda lo,la:(150+(lo-16.8)*k*S*1.37*1.0,210+(49.65-la)*S*1.37)
im=Image.new('RGB',(W,H),'#f4f6f5');d=ImageDraw.Draw(im)
F=[f for f in glob.glob('/usr/share/fonts/**/*.ttf',recursive=True) if 'DejaVuSans' in f or 'LiberationSans' in f];b=[f for f in F if f.endswith(('Sans-Bold.ttf'))][0];r=[f for f in F if f.endswith(('DejaVuSans.ttf','LiberationSans-Regular.ttf'))][0]
fn=lambda f,s:ImageFont.truetype(f,s)
d.polygon([X(*p) for p in dek(m['h'])],fill='#ffffff',outline='#9aa5a0',width=3)
for t in m['t']: d.line([X(*p) for p in dek(t[1:])],fill='#aab4b0',width=3)
K={'liskova':0}
def kat(l):
  if l['id'] in('liskova','poprad','kosice'): return 0
  if l['typ']=='medzinarodne': return 1
  if l['typ']!='ine': return 2
  return 3
C=['#d6290f','#1459c7','#0f7f5c','#8a8f94'];V=[17,15,11,7]
d.text((70,40),'118 letísk na Slovensku podľa poradia modelovania',font=fn(b,52),fill='#17211d')
d.text((70,108),'Plný bod: areál do 4 km od koľaje. Prázdny bod: ďalej, uvidí ho hlavne My Planes. Sivé čiary sú trate.',font=fn(r,29),fill='#3e4a45')
T=[]
Z=[l for l in L if not l.get('zr')];print(len(Z),[sum(kat(l)==i for l in Z) for i in range(4)])
box=[]
for l in sorted(Z,key=lambda l:-kat(l)):
  i=kat(l);x,y=X(l['p'][0]/1e7,l['p'][1]/1e7);v=V[i];bl=l['tr']<=4000
  d.ellipse([x-v,y-v,x+v,y+v],fill=C[i] if bl else '#ffffff',outline=C[i] if not bl else '#ffffff',width=4 if not bl else 2);box.append((x-v,y-v,x+v,y+v,i))
def hit(q): return sum(1 for a in box if a[0]<q[2] and a[2]>q[0] and a[1]<q[3] and a[3]>q[1] and a[4]<9 )
T=[]
for l in sorted(Z,key=kat):
  i=kat(l)
  if i==3: continue
  x,y=X(l['p'][0]/1e7,l['p'][1]/1e7);f=fn(b if i<2 else r,[31,29,23][i]);w=d.textlength(l['n'],font=f);h=[36,34,27][i];v=V[i]+5
  c=[(x+v,y-h/2),(x-v-w,y-h/2),(x-w/2,y-v-h),(x-w/2,y+v)]
  q=min(c,key=lambda q:sum(5 for t in T if t[0]<q[0]+w and t[2]>q[0] and t[1]<q[1]+h and t[3]>q[1])*10+hit((q[0],q[1],q[0]+w,q[1]+h)))
  T.append((q[0],q[1],q[0]+w,q[1]+h));d.text(q,l['n'],font=f,fill=C[i],stroke_width=5,stroke_fill='#ffffff')
y=H-215
for i,t in enumerate(['1. Začiatok My Planes: Lisková (hotová), Poprad, Košice','2. Ostatné medzinárodné','3. a 4. Športové a vojenské','5. Malé letné plochy (bez názvov)']):
  d.ellipse([1500-V[i],y+17-V[i],1500+V[i],y+17+V[i]],fill=C[i]);d.text((1535,y),t,font=fn(r,29),fill='#17211d');y+=45
d.text((70,H-45),'Údaje: © prispievatelia OpenStreetMap, OurAirports',font=fn(r,22),fill='#5d6863')
import sys;im.save(sys.argv[1])
