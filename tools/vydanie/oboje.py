# v konflikte nechá riadky oboch strán (len pre zoznamy, napr. README skúšok)
import re,sys
p=sys.argv[1];s=open(p,encoding='utf-8',newline='').read()
def f(m):
    a=m[1].splitlines(True);b=m[2].splitlines(True);kl=lambda r:r.split('|')[1].strip() if r.startswith('|') and r.count('|')>2 else r
    K={kl(r) for r in a};return ''.join(a+[r for r in b if kl(r) not in K])
s,n=re.subn(r'<<<<<<< [^\n]*\n(.*?)=======\r?\n(.*?)>>>>>>> [^\n]*\n',f,s,flags=re.S);open(p,'w',encoding='utf-8',newline='').write(s);print('konfliktov',n)
