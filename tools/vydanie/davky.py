# davky.py: nahrá vydanie podľa poradia po dávkach cez tools/upload.py, pri prerušenom spojení dávku zopakuje; rovnaké súbory upload.py preskočí
# argumenty: STARA NOVA PORADIE WEBKOM PREFIX [ďalšie súbory hedlajner-my]; NASUCHO=1 = len vypíše dávky
import os,sys,time,tempfile,subprocess,ftplib
sys.stdout.reconfigure(encoding='utf-8'); ST,NO,P,WK,PRE=sys.argv[1:6]; DAL=sys.argv[6:]
H='F:/_Webs/Hedlajner/hedlajner-my'; T='plugins/my-trains/'; HL=T+'my-trains.php'; V=int(os.environ.get('DAVKA',20))
def subor(b):
    t=os.path.join(tempfile.mkdtemp(),'my-trains.php').replace('\\','/'); open(t,'wb').write(b); return t
R=[r.strip() for r in open(P,encoding='utf-8') if r.strip()]; i=R.index('my-trains.php@'+ST); assert R[-1]=='my-trains.php'
A,B=R[:i],R[i+1:-1]; konec=open(H+'/'+HL,'rb').read(); assert konec.count(NO.encode())==2
stary=subor(subprocess.run(['git','-C','F:/_Webs/Hedlajner/my-trains','show',WK+':my-trains.php'],capture_output=True,check=True).stdout)
medzi=subor(konec.replace(NO.encode(),ST.encode()))
d=lambda L,hl:[({**{T+f:T+f for f in L[k:k+V]},hl:HL}) for k in range(0,len(L),V)]
K=d(A,stary)+[{medzi:HL}]+d(B,medzi); K[-1]={**{a:b for a,b in K[-1].items() if b!=HL},HL:HL}  # posledná dávka má už nové číslo verzie
if DAL: K.append({f:f for f in DAL})
print('dávky',len(K),'súborov',sum(len(k) for k in K),flush=True)
if os.environ.get('NASUCHO'):
    for k in K: print(len(k),list(k.values())[0],'…',list(k.values())[-2:],[os.path.isfile(os.path.join(H,l)) for l in k].count(False))
    sys.exit()
sys.path.insert(0,H+'/tools'); import upload as u
for n,k in enumerate(K,1):
    for p in range(1,9):
        try: u.nahraj(H,f'{PRE}-{n}',k); kod=0
        except SystemExit as e: kod=e.code or 0
        except (ftplib.all_errors+(OSError,EOFError)) as e: kod=str(e)[:120]
        if kod==0: break
        print(f'dávka {n} pokus {p}: {kod}',flush=True)
        if kod==76 or (isinstance(kod,str) and kod.startswith('NENAHRAT')): sys.exit(kod)
        time.sleep(min(10*p,40))
    else: sys.exit(f'dávka {n} zlyhala')
    print(time.strftime('%H:%M:%S'),f'dávka {n}/{len(K)} hotová',flush=True); time.sleep(5 if {medzi:HL}==k or n==len(K)-len(d(B,medzi))-(1 if DAL else 0)-1 else 1)
print('HOTOVO')
