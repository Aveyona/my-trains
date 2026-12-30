# HV = nové číslo pomocníka, HZA = začiatok položky, za ktorú sa vloží HLI
import sys,os,re;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from pomlib import *
v=os.environ['HV'];p='plugins/my-help/my-help.php';s=cti(p);st=re.search(r"'MYHELP_VERSION', '([\d.]+)'",s)[1]
assert s.count(st)==2 and [int(x) for x in v.split('.')]>=[int(x) for x in st.split('.')],(st,v)
pis(p,s.replace(st,v))
if os.environ.get('HLI'): za(os.environ['HZA'],os.environ['HLI'])
