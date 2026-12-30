# oba.py SÚBOR…: konflikt, kde obe strany len pridali riadky (základ prázdny), nechá obe; iný konflikt skončí kódom 1
import sys,re
for p in sys.argv[1:]:
    s=open(p,encoding='utf-8',newline='').read(); zle=0
    def f(m):
        global zle
        if m[2].strip(): zle=1; return m[0]
        a,b=m[1],m[3]; return a+''.join(l for l in b.splitlines(True) if l not in a)
    s=re.sub(r'<<<<<<< [^\n]*\n(.*?)\|\|\|\|\|\|\| [^\n]*\n(.*?)=======\r?\n(.*?)>>>>>>> [^\n]*\n',f,s,flags=re.S)
    open(p,'w',encoding='utf-8',newline='').write(s)
    if zle or '<<<<<<<' in s: sys.exit('KONFLIKT '+p)
    print('nechané obe strany',p)
