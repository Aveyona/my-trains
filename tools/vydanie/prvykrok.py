# prvykrok.py GIT STARA_VERZIA NOVA_VERZIA PREFIX SÚBORY…: nahrá nové PHP súbory a my-trains.php s novými require, ale so starým číslom verzie
import sys,os,tempfile
sys.stdout.reconfigure(encoding='utf-8'); src,st,nv,pre=sys.argv[1:5]; h='plugins/my-trains/my-trains.php'
s=open(src+'/'+h,encoding='utf-8',newline='').read(); assert s.count(nv)==2,s.count(nv)
t=os.path.join(tempfile.mkdtemp(),'my-trains.php').replace('\\','/'); open(t,'w',encoding='utf-8',newline='').write(s.replace(nv,st))
if os.environ.get('NASUCHO'): print(t); sys.exit()
sys.path.insert(0,os.path.abspath(src)+'/tools'); import upload as u
u.nahraj(src,pre,{**{f:f for f in sys.argv[5:]},t:h})
