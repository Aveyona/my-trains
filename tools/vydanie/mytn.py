# mytn.py "vložiť": v spore riadku window.MYTN nechá našu stranu a na začiatok objektu vloží text
import sys;from hunk import *
p='src/main.js';s=open(p,encoding='utf-8',newline='').read().replace('\r\n','\n')
import re;s=re.sub(r'^<<<<<<< .*$','<<<<<<< ours',s,flags=re.M);s=re.sub(r'^\|\|\|\|\|\|\| .*$','||||||| base',s,flags=re.M);s=re.sub(r'^>>>>>>> .*$','>>>>>>> theirs',s,flags=re.M);o=[]
for x in hunky(s):
    if isinstance(x,str): o.append(x);continue
    assert 'window.MYTN = {' in x[0] and x[0].count('\n')==1,x[0][:200]
    o.append(x[0].replace('window.MYTN = {','window.MYTN = {'+sys.argv[1],1))
open(p,'w',encoding='utf-8',newline='').write(''.join(o))
