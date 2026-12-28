import sys
s=open('/tmp/str_run.py').read()
i=s.index("    for n,h in [[");j=s.index("print(n,g.evaluate('''",i);k=s.index("'''))",j)
M=[a.split(':') for a in sys.argv[3].split('|')]
s=s[:i]+"    for n,h in "+repr(M)+":"+s[s.index("\n",i):j]+"print(n,g.evaluate(open('/tmp/ok.js').read()"+s[k+3:]
s=s.replace('<24:','<%s:'%(sys.argv[4] if len(sys.argv)>4 else '24'))
exec(s)
