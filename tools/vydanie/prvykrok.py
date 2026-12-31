# prvykrok.py GIT STARA_VERZIA NOVA_VERZIA PREFIX SÚBORY…: nahrá nové PHP súbory a my-trains.php s novými require, ale so starým číslom verzie
# env WEBKOM = commit my-trains, ktorý je na webe: najprv idú len nové súbory s nezmeneným my-trains.php, po 5 s my-trains.php s novými require a znova 5 s (vyrovnávacia pamäť PHP na hostingu)
import sys,os,tempfile,time,subprocess
sys.stdout.reconfigure(encoding='utf-8'); src,st,nv,pre=sys.argv[1:5]; h='plugins/my-trains/my-trains.php'
def dajsem(b):
    t=os.path.join(tempfile.mkdtemp(),'my-trains.php').replace('\\','/'); open(t,'wb').write(b); return t
s=open(src+'/'+h,'rb').read(); assert s.count(nv.encode())==2,s.count(nv.encode())
t=dajsem(s.replace(nv.encode(),st.encode())); F={f:f for f in sys.argv[5:]}; K=[(pre,{**F,t:h})]
if os.environ.get('WEBKOM'):
    o=dajsem(subprocess.run(['git','-C','F:/_Webs/Hedlajner/my-trains','show',os.environ['WEBKOM']+':my-trains.php'],capture_output=True,check=True).stdout); K=[(pre+'a',{**F,o:h}),(pre+'b',{t:h})]
# env PRV1 = súbor, ktorý ide úplne prvý (spolu s nezmeneným my-trains.php), po ňom 20 s pauza
X=os.environ.get('PRV1')
if X: K.insert(0,(pre+'0',{X:X,o:h}))
if os.environ.get('NASUCHO'): [print(p,list(m.values()),open([l for l in m if l.endswith('my-trains.php')][0],'rb').read().count(st.encode())) for p,m in K]; sys.exit()
sys.path.insert(0,os.path.abspath(src)+'/tools'); import upload as u
for p,m in K:
    try: u.nahraj(src,p,m)
    except SystemExit as e:
        if e.code: raise
    if len(K)>1: time.sleep(20 if X and p==pre+'0' else 5)
