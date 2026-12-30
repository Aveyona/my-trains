import pickle,math,collections,multiprocessing as mp
import pozemky as poz; from pozemky import *
src=open('pozemky.py').read()
s2=src.replace("naj=None\n","C=[]\n").replace("if naj is None or k<naj[0]:naj=(k,n,r,dd)","C.append((k,n,r,dd))").replace("if naj:o.append(naj)","o.append(sorted(C,key=lambda q:q[0]))").replace("R+1,20)","R+1,30)").split("if __name__")[0]
ns={}; exec(s2,ns)
def f(a):
    s,(lo,la,h)=a; L=ns['mesto'](lo,la); out=[]
    for C in ns['hladaj'](L):
        i=0
        for k,n,r,dd in C:
            if i>=(4 if n=='malý' else 2):break
            if all(r.distance(q[1])>5 for q in out): out.append((n,r,k)); i+=1
    return s,out
if __name__=='__main__':
    V=pickle.load(open('v.pkl','rb')); W=[(s,v) for s,v in V.items() if v[2] and s!='Zvolen mesto']
    with mp.Pool(4) as p: K=dict(p.map(f,W,chunksize=1))
    pickle.dump(K,open('k.pkl','wb')); c=collections.Counter()
    for s,o in K.items(): q=collections.Counter(n for n,_,_ in o); c+=q; print(s,dict(q))
    print(len(K),c)
