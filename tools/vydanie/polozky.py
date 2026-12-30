# trojcestné zlúčenie položiek pomocníka podľa nadpisu <strong>; keď položku zmenili obe strany, zlúči ju po slovách
import re,sys,subprocess as sp,tempfile,os
def git(*a): return sp.run(['git',*a],capture_output=True).stdout.decode('utf-8')
p=sys.argv[1];O,B,T=[git('show',f':{n}:{p}').splitlines(True) for n in (2,1,3)]
def k(l): m=re.match(r'\s*<li><strong>(.*?)</strong>',l); return m[1] if m else l
def ks(L): # nadpis môže byť v pomocníkovi viackrát, ďalší výskyt dostane poradie
    n={};o=[]
    for l in L: q=k(l);n[q]=n.get(q,0)+1;o.append(q if n[q]==1 else f'{q}#{n[q]}')
    return o
def slova(a,b,c):
    d=tempfile.mkdtemp();F=[]
    for n,x in zip('abc',(a,b,c)):
        f=os.path.join(d,n);open(f,'w',encoding='utf-8',newline='').write('\n'.join(re.findall(r'\S+|\s+',x))+'\n' if 0 else '\n'.join(x.split(' '))+'\n');F.append(f)
    r=sp.run(['git','merge-file','-p',*F],capture_output=True);return None if r.returncode else ' '.join(r.stdout.decode('utf-8')[:-1].split('\n')).replace(' \n','\n')
kb=dict(zip(ks(B),B));kt=dict(zip(ks(T),T));R=list(O);ko=lambda:{q:i for i,q in enumerate(ks(R))};zle=0
for q,l in zip(ks(B),B):
    if q not in kt and q.strip():
        i=ko().get(q)
        if i is None: continue
        if R[i]==l: del R[i];print('zmazané:',k(l)[:70])
        else: print('POZOR zmazané vetvou, ale u nás zmenené:',k(l)[:70]);zle=1
pr=None
for q,l in zip(ks(T),T):
    if not q.strip(): continue
    I=ko()
    if q not in kb:
        if q not in I: j=I.get(pr,len(R)-1);R.insert(j+1,l);print('pridané:',q[:70])
        elif R[I[q]]!=l: print('POZOR nové na oboch stranách:',q[:70]);zle=1
    elif kb[q]!=l:
        if q not in I: print('POZOR u nás chýba:',q[:70]);zle=1
        elif R[I[q]]==kb[q]: R[I[q]]=l;print('zmenené:',q[:70])
        elif R[I[q]]!=l:
            m=slova(R[I[q]],kb[q],l)
            if m is None: print('POZOR zmenené oboma:',q[:70],'\n  MY:',R[I[q]][:1500],'\n  VETVA:',l[:1500]);zle=1
            else: R[I[q]]=m;print('zlúčené po slovách:',q[:70])
    pr=q
open(p,'w',encoding='utf-8',newline='').write(''.join(R));sys.exit(zle)
