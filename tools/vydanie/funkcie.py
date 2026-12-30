# statická kontrola PHP: dvojito definované a nikde nedefinované funkcie a konštanty mytn_/MYTN_
import re,glob,sys,collections
F=glob.glob('includes/*.php')+['my-trains.php'];d=collections.defaultdict(list);c=collections.defaultdict(set);K=set();U=collections.defaultdict(set)
for f in F:
    s=open(f,encoding='utf-8').read();s=re.sub(r'/\*.*?\*/','',s,flags=re.S);s=re.sub(r'(?m)(^|\s)//.*$','',s)
    for m in re.finditer(r'function\s+(mytn_\w+)\s*\(',s): d[m[1]].append(f)
    for m in re.finditer(r'(?<!function )\b(mytn_\w+)\s*\(',s): c[m[1]].add(f)
    for m in re.finditer(r"'(mytn_\w+)'",s): pass
    for m in re.finditer(r"const\s+(MYTN_\w+)|define\(\s*'(MYTN_\w+)'",s): K.add(m[1] or m[2])
    for m in re.finditer(r"(?<!')\bMYTN_\w+",s): U[m[0]].add(f)
print('dvojité:',{k:v for k,v in d.items() if len(v)>1});print('nedefinované funkcie:',{k:v for k,v in c.items() if k not in d});print('nedefinované konštanty:',{k:v for k,v in U.items() if k not in K})
import re as _r,glob as _g,os as _o
_t=open('my-trains.php',encoding='utf-8').read()+''.join(open(f,encoding='utf-8').read() for f in _g.glob('includes/*.php'))
print('nenačítané súbory:',[f for f in map(_o.path.basename,_g.glob('includes/*.php')) if not _r.search(r"require(_once)?\b[^;\n]*"+_r.escape(f),_t)])
