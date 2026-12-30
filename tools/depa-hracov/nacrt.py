import sys;sys.argv=['x','Liptovský Mikuláš','0','0','1','x']
exec(open('obrazky.py').read().split("V=pickle")[0])
exec([l for l in open('obrazky.py') if l.startswith('def T(')][0])
W,H=1540,900;s=f"<rect width='{W}' height='{H}' fill='#f7f6f1'/>"+T(40,42,'Obrazovka „Moje depo“: pohľad zhora na malý pozemok 90 × 40 m',29,w=600)+T(40,72,'Náčrt, nie snímka z hry. Zelený obrys = tu sa stavať dá, červený = nedá.',18,'#5b6870')
z=10.6;ox,oy=50,190
def R(x,y,w,h,f,st='none',sw=0,ex=''):return f"<rect x='{ox+x*z}' y='{oy+y*z}' width='{w*z}' height='{h*z}' fill='{f}' stroke='{st}' stroke-width='{sw}' {ex}/>"
def N(x,y,t,c='#fff',q=19):return T(ox+x*z,oy+y*z,t,q,c,600,'middle')
s+=R(-1,-7,92,5,'#ddd8cc')
for y in(-5.6,-3.4):s+=R(-1,y,92,.35,'#3b444a')+''.join(R(x,y-.6,.35,1.5,'#8a7d6d') for x in range(-1,91,2))
s+=T(ox,oy-7.8*z,'skutočná trať, nedá sa zmeniť',18,'#5b6870')
s+=R(0,0,90,40,'#d7e3c2','#5b6870',4,"stroke-dasharray='14 7'")
s+=R(3,3,60,14,'#c9c6bd')
for y in(6,13):s+=R(5,y,56 if y==6 else 50,.35,'#3b444a')+''.join(R(x,y-.6,.35,1.5,'#8a7d6d') for x in range(5,55 if y>6 else 61,2))
s+=R(5,3.2,30,6,'#8d3f36','#5f2620',2)+N(20,6.9,'hala pre rušeň')
s+=R(37,4.7,16,3,'#c9731a','#7a430c',2)+N(45,6.8,'tvoj rušeň',q=17)
s+=R(20,11.6,17,3,'#4b7fae','#274b6b',2)+R(38,11.6,15,3,'#4b7fae','#274b6b',2)+N(29,13.7,'tvoj vozeň',q=17)+N(45.5,13.7,'tvoj vozeň',q=17)
s+=R(5,23,16,10,'#b9a26f','#7f6c40',2)+N(13,28.6,'sklad dielov',q=18)
s+=R(25,24,12,8,'#d9d4c5','#8d877e',2)+N(31,28.6,'kancelária','#1d2a33',18)
s+=R(3,18.5,60,3,'#e6e2d8')
s+=R(66,4,.8,.8,'#e0a315')+R(66,18,.8,.8,'#e0a315')+R(40,20.6,.8,.8,'#e0a315')+T(ox+67.5*z,oy+5*z,'lampa',17)
s+=R(41,24,30,6,'#2f9e63','#1f7a4a',3,"fill-opacity='.5'")+N(56,26.6,'2. hala','#124a2c',18)+N(56,28.8,'25 000 €','#124a2c',18)
s+=R(78,28,15,9,'#c22f2f','#8f1f1f',3,"fill-opacity='.45'")+N(84.5,32,'za hranicou','#6b1212',17)+N(84.5,34.2,'nedá sa','#6b1212',17)
yy=oy+43*z
px=1050
s+=f"<rect x='{px}' y='150' width='450' height='560' rx='14' fill='#fff' stroke='#cfd4d2' stroke-width='2'/>"+T(px+24,190,'Čo postaviť',24,w=600)
for i,(a,b) in enumerate((('Hala pre rušeň','25 000 €'),('Sklad dielov','12 000 €'),('Kancelária','8 000 €'),('Koľaj na vystavenie, 50 m','6 000 €'),('Spevnená plocha','3 000 €'),('Plot s bránou','2 000 €'),('Lampa','500 €'),('Tabuľa s názvom depa','500 €'))):
    Y=212+i*46;s+=f"<rect x='{px+14}' y='{Y}' width='422' height='40' rx='8' fill='{'#dff0e5' if i==0 else '#f3f2ec'}'/>"+T(px+28,Y+27,a,19)+T(px+424,Y+27,b,19,w=600,a='end')
s+=T(px+24,612,'Teraz zaplatíš 25 000 €',21,w=600)
for i,(t,c,k) in enumerate((('Otočiť','#e6e9e8','#1d2a33'),('Späť','#e6e9e8','#1d2a33'),('Kúpiť a postaviť','#2f9e63','#fff'))):
    a=[px+20,px+126,px+216][i];w=[96,80,214][i];s+=f"<rect x='{a}' y='640' width='{w}' height='48' rx='10' fill='{c}'/>"+T(a+w/2,671,t,19,k,600,'middle')
s=s.replace("<g/>",'')
s+=T(50,yy+30,'Počítač: objekt ťaháš myšou, kolieskom ho otáčaš. Mobil: ťaháš prstom, otáčaš tlačidlom, zoznam je pod mapou.',20)
s+=T(50,yy+62,'Objekt sa sám prichytí k smeru trate. Platí sa až tlačidlom Kúpiť a postaviť, dovtedy je všetko zadarmo na skúšku.',20)
html(W,790,s,'3.html')
