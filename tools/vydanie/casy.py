# casy.py COMMIT: verziám bez času doplní do data/dennik.json časy, ktoré už má denník v danom commite (vydané na webe)
import re,subprocess,sys
p='data/dennik.json'; r=re.compile(r'^("[\d.]+"): \["([^"]*)"',re.M)
S=dict(r.findall(subprocess.run(['git','show',sys.argv[1]+':'+p],capture_output=True,check=True).stdout.decode('utf-8')))
s=open(p,'rb').read().decode('utf-8'); n=r.sub(lambda m:f'{m[1]}: ["{m[2] or S.get(m[1],"")}"',s); open(p,'wb').write(n.encode('utf-8')); print('doplnené časy:',sum(a!=b for a,b in zip(s.split('\n'),n.split('\n'))))
