"""Kostoly 10: mriežka fotiek bez určenej farby (mr.jpg, mr.json); python3 mriezka.py počet [s]; s = kostoly, ktoré majú stenu, ale nie strechu. Štvorčeky vpravo dole = farba strechy a veže z leteckej snímky."""
import os;W=os.environ.get('KOSTOLY','/tmp/kostoly').rstrip('/')+'/';T=os.path.dirname(os.path.abspath(__file__))+'/';os.chdir(W)
import json,os,sys,cv2,numpy as np
S=json.load(open(T+'steny.json'));R=json.load(open(T+'strechy.json')) if os.path.exists(T+'strechy.json') else {};MS=len(sys.argv)>2;FA=json.load(open('farby.json'));V=set(open('vynechat.txt').read().split()) if os.path.exists('vynechat.txt') else set()
L=[l for l in json.load(open('l.json')) if l['im'] and l['d']<2500 and l['S']>=60 and ((str(l['id']) in S and str(l['id']) not in R) if MS else str(l['id']) not in S) and str(l['id']) not in V and os.path.exists('f/%s.jpg'%l['id'])];L.sort(key=lambda l:l['d']/(1+l['S']/300));print(len(L));B=L[:int(sys.argv[1])];G=[]
for k,l in enumerate(B):
    im=cv2.imread('f/%s.jpg'%l['id']);c=np.zeros((330,330,3),np.uint8)
    if im is None: print('zla',l['id']);G.append(c);continue
    s=330/max(im.shape[:2]);im=cv2.resize(im,None,fx=s,fy=s,interpolation=cv2.INTER_AREA);h,w=im.shape[:2];h=min(h,330);w=min(w,330);c[:h,:w]=im[:h,:w]
    for t,q in ((3,(0,0,0)),(1,(0,255,255))): cv2.putText(c,str(k),(4,24),0,.8,q,t)
    for a,x in zip((1,2),(262,297)):
        v=FA.get(str(l['id']),[0,0,0])[a]
        if v: v-=1;cv2.rectangle(c,(x,297),(x+32,329),(v&255,v>>8&255,v>>16),-1);cv2.rectangle(c,(x,297),(x+32,329),(255,255,255),1)
    G.append(c)
while len(G)%6: G.append(np.zeros((330,330,3),np.uint8))
cv2.imwrite('mr.jpg',np.vstack([np.hstack(G[i:i+6]) for i in range(0,len(G),6)]));json.dump([str(l['id']) for l in B],open('mr.json','w'));print(' '.join('%d:%s'%(k,(l['mesto'] or '?')) for k,l in enumerate(B)))
