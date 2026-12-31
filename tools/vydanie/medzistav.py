# medzistav.py STARY NOVY PORADIE: pri každom kroku nahrávania hľadá v PHP názvy mytn_/MYTN_, ktoré v tej chvíli na webe ešte neexistujú (spúšťať v my-trains)
import re,subprocess,sys
sys.stdout.reconfigure(encoding='utf-8'); O,N,P=sys.argv[1:4]
g=lambda c,f:subprocess.run(['git','show',c+':'+f],capture_output=True).stdout.decode('utf-8','replace')
ls=lambda c:[f for f in subprocess.run(['git','ls-tree','-r','--name-only',c,'includes','my-trains.php'],capture_output=True,text=True).stdout.split() if f.endswith('.php')]
bez=lambda t:re.sub(r'/\*.*?\*/|(?<![:\'"])//[^\n]*','',t,flags=re.S)
de=lambda t:set(re.findall(r'\bfunction\s+&?(mytn_\w+)',t))|set(re.findall(r'\bconst\s+(MYTN_\w+)',t))|set(re.findall(r"define\(\s*'(MYTN_\w+)'",t))
def po(t):
    t=bez(t); return set(re.findall(r'(?<!function )(?<![\'"$>\w])(mytn_\w+)\s*\(',t))|set(re.findall(r'(?<![\'"$\w])(MYTN_\w+)',t)), set(re.findall(r"(?:function_exists|defined)\(\s*'(\w+)'",t))
T={f:g(O,f) for f in ls(O)}; K=[l.strip() for l in open(P,encoding='utf-8') if l.strip()]; zle=0; req=lambda t:set(re.findall(r"'(includes/[\w-]+\.php)'",t))
def pozri(kde):
    global zle
    nac=req(T['my-trains.php'])|{'my-trains.php'}; nac={f for f in T if f in nac}
    D=set().union(*[de(T[f]) for f in nac])
    for f in sorted(nac):
        r,s=po(T[f]); c=r-D
        for x in sorted(c): 
            if (f,x) not in uz: uz.add((f,x)); print(f'{kde}: {f} potrebuje {x}'+(' (chránené aspoň raz)' if x in s else '  <-- BEZ OCHRANY')); zle+=x not in s
    for f in req(T['my-trains.php'])-set(T): print(kde,'chýba súbor',f); zle+=1
import io,contextlib
uz=set()
with contextlib.redirect_stdout(io.StringIO()): pozri('') # čo hlási už stará verzia, sú názvy tabuliek a JS, nie chyby
zle=0
for k in K:
    if '@' in k: T['my-trains.php']=g(N,'my-trains.php')
    elif k.endswith('.php'): T[k]=g(N,k)
    else: continue
    pozri('po '+k)
print('bez ochrany:',zle)
