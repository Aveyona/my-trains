# zavislosti.py ZÁKLAD COMMIT: ktorý zmenený PHP súbor volá funkcie a konštanty pridané v inom súbore (poradie nahrávania); ? = volanie je chránené function_exists alebo defined
import subprocess as s,re,sys
g=lambda r,f:s.run(['git','show',f'{r}:{f}'],capture_output=True).stdout.decode('utf-8','replace')
B,V=sys.argv[1:3]; sys.stdout.reconfigure(encoding='utf-8')
L=[l.split('\t') for l in s.run(['git','diff','--name-status',B+'...'+V,'--','includes','my-trains.php'],capture_output=True,text=True).stdout.split('\n') if l]
D=re.compile(r'^\s*(?:function (mytn_\w+)|const (MYTN_\w+))',re.M); names=lambda t:{a or b for a,b in D.findall(t)}
new={n:f for _,f in L for n in names(g(V,f))-names(g(B,f))}
for st,f in L:
    t=g(V,f);b=g(B,f);u={}
    for n,o in new.items():
        if o!=f and re.search(r'\b'+n+r'\b',t) and not re.search(r'\b'+n+r'\b',b): u.setdefault(o,[]).append(n+('?' if re.search(r"(function_exists|defined)\( *'"+n,t) else ''))
    print(st,f.replace('includes/',''),{k.replace('includes/',''):v for k,v in u.items()})
