"""Kostoly 11: zápis farieb podľa mriežky: python3 zapis.py "0:e0bf85/rt 3:c9c3bc 4:/z-" = číslo:stena/strecha a veža; kódy farieb sú v P, - alebo nič = na fotke nevidno. Vynechané čísla sa už neukážu (vynechat.txt)."""
import os;W=os.environ.get('KOSTOLY','/tmp/kostoly').rstrip('/')+'/';T=os.path.dirname(os.path.abspath(__file__))+'/';os.chdir(W)
import json,sys,os
P={'r':'a4583f','R':'9a4339','o':'b3694a','b':'785040','h':'54382c','m':'744045','s':'a9adae','g':'7c8082','t':'4a4d50','k':'3b3d42','z':'6f9a86','Z':'44604f','i':'6b8090','d':'6a5a48','p':'a87868','B':'4a66a0','-':''}
d=T;p=d+'steny.json';S=json.load(open(p));R=json.load(open(d+'strechy.json')) if os.path.exists(d+'strechy.json') else {};I=json.load(open('mr.json'));Z=dict(x.split(':') for x in sys.argv[1].split());v=[]
for k,i in enumerate(I):
    a,_,b=Z.get(str(k),'').partition('/')
    if a: assert len(a)==6;int(a,16);S[i]=a
    if i in S: b=(b+'--')[:2];R[i]=[P[b[0]],P[b[1]]]
    else: v.append(i)
json.dump(S,open(p,'w'),indent=0);json.dump(R,open(d+'strechy.json','w'),indent=0);open('vynechat.txt','a').write(''.join(x+'\n' for x in v));print('steny',len(S),'strechy',len(R),'vynechane',v)
