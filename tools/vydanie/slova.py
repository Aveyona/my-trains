# trojcestné zlúčenie riadkov v konflikte po slovách; skutočný spor nechá a skončí 1
import re,sys,subprocess as sp,tempfile,os
p=sys.argv[1]
if os.environ.get('ZAKLAD'): # viac spoločných predkov: zlúči sa proti jednému zadanému
    d=tempfile.mkdtemp();F=[]
    for n,r in zip('obt',('HEAD',os.environ['ZAKLAD'],'MERGE_HEAD')): g=os.path.join(d,n);open(g,'wb').write(sp.run(['git','show',r+':'+p],check=True,capture_output=True).stdout);F.append(g)
    open(p,'wb').write(sp.run(['git','merge-file','-p','--diff3',*F],capture_output=True).stdout)
else: sp.run(['git','checkout','--conflict=diff3','--',p],check=True,capture_output=True)
s=open(p,encoding='utf-8',newline='').read();zle=0
def t(x): return [q for q in re.split(r'(\s|[,;{}()])',x) if q!='']
def f(m):
    global zle
    if not m[2].strip() and p.endswith(('.css','.md')): print('pridané z oboch strán',p); return m[1]+''.join(l for l in m[3].splitlines(True) if l not in m[1])
    d=tempfile.mkdtemp();F=[]
    for n,x in zip('abc',(m[1],m[2],m[3])):
        g=os.path.join(d,n);open(g,'w',encoding='utf-8',newline='').write(''.join(q.replace('\n','␤').replace('\r','␍')+'\n' for q in t(x)));F.append(g)
    r=sp.run(['git','merge-file','-p','--diff3',*F],capture_output=True);o=r.stdout.decode('utf-8')
    if r.returncode and os.environ.get('OBA'): # obe strany len vkladajú na to isté miesto: nechá našu a za ňu ich
        o=re.sub(r'<<<<<<< [^\n]*\n((?:(?!<<<<<<<|\|\|\|\|\|\|\| ).)*?)\|\|\|\|\|\|\| [^\n]*\n=======\n((?:(?!>>>>>>> ).)*?)>>>>>>> [^\n]*\n',lambda q:(print('OBA:',q[1].replace('\n','')[:200],'+',q[2].replace('\n','')[:200]),q[1]+q[2])[1],o,flags=re.S)
        def vloz(b,x): # kde a čo pridáva x oproti b, ak len vkladá na jedno miesto (napr. ďalšia skupina v regulárnom výraze)
            i=len(os.path.commonprefix([b,x])); return (i,x[i:i+len(x)-len(b)]) if len(x)>len(b) and x.endswith(b[i:]) else None
        def g2(q):
            A,B,C=(z.replace('\n','') for z in q.groups());u=vloz(B,A);v=vloz(B,C)
            if not u or not v or u[0]!=v[0] or u[1][0]!='|' or v[1][0]!='|': return q[0]
            print('OBA vnútri:',u[1][:80],'+',v[1][:80]); return B[:u[0]]+u[1]+v[1]+B[u[0]:]+'\n'
        o=re.sub(r'<<<<<<< [^\n]*\n((?:(?!<<<<<<<).)*?)\|\|\|\|\|\|\| [^\n]*\n(.*?)=======\n(.*?)>>>>>>> [^\n]*\n',g2,o,flags=re.S)
        r.returncode=int('<<<<<<< ' in o)
    if r.returncode: zle=1;print('SPOR:',re.sub(r'\n','',' '.join(re.findall(r'<<<<<<<.*?>>>>>>>[^\n]*',o,re.S)))[:1800]);return m[0]
    v=''.join(o.split('\n')).replace('␤','\n').replace('␍','\r')
    def pr(a,b): 
        A=t(a);B=t(b);import difflib;return [''.join(B[j1:j2])[:160] for op,i1,i2,j1,j2 in difflib.SequenceMatcher(None,A,B,False).get_opcodes() if op!='equal' and j2>j1]
    print('zlúčené po slovách',p,'| naše:',pr(m[2],m[1])[:6],'| vetva:',pr(m[2],m[3])[:6])
    return v
s=re.sub(r'<<<<<<< [^\n]*\n(.*?)\|\|\|\|\|\|\| ?[^\n]*\n(.*?)=======\r?\n(.*?)>>>>>>> [^\n]*\n',f,s,flags=re.S)
open(p,'w',encoding='utf-8',newline='').write(s);sys.exit(zle)
