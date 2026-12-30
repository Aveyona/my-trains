"""Z vybraných čísel pozemkov (m.pkl z male.py) zapíše assets/pozemky.json. Čísla sú z obrázkov, ktoré vyrába orto.py."""
import pickle,json,math,sys,os
VYBER={'Trnava':[3,4,6,7],'Liptovský Mikuláš':[4,7,6,5],'Humenné':[0,1,2,6]}
SK={'Trnava':'TT','Liptovský Mikuláš':'LM','Humenné':'HE'}
R=pickle.load(open(sys.argv[1],'rb'));o=[]
for s,_,_,Q in R:
    for n,i in enumerate(VYBER[s],1):
        sp,u,r,dd,lo,la,h=Q[i]
        o.append({'id':f'{SK[s]}{n}','m':s,'n':f'{s} {n}','v':'m','lo':round(lo*1e7),'la':round(la*1e7),'u':round(u%180,2),'w':90,'h':40})
json.dump({'v':1,'p':o},open(os.path.join(os.path.dirname(__file__),'../../assets/pozemky.json'),'w'),ensure_ascii=False,separators=(',',':'))
print(len(o))
