# n.py dalej N [od] | n.py farby "c:hex .."   (stav.json: farby{id:[lo,la,c]}, preskoc[id], cis{id:cislo})
import json,sys,os,math
KX,KY=73000,111200;A=sys.argv;sf='/tmp/sk/stav.json'
ST=json.load(open(sf)) if os.path.exists(sf) else dict(farby={},preskoc=[],cis={},posl=[],info={})
def uloz(): json.dump(ST,open(sf,'w'))
if A[1]=='farby':
    R={v:k for k,v in ST['cis'].items()}
    for a in A[2].split():
        k,c=a.split(':');int(c,16);c=c if len(c)==6 else ''.join(z*2 for z in c);assert len(c)==6;i=R[int(k)];ST['farby'][i]=[*ST['info'][i],c]
    ZN={R[k] for z in (A[3] if len(A)>3 else '').split() for k in range(int(z.split('-')[0]),int(z.split('-')[-1])+1) if k in R};ST['posl']=[i for i in ST['posl'] if i not in ZN]
    ST['preskoc']=sorted(set(ST['preskoc'])|{i for i in ST['posl'] if i not in ST['farby']});ST['posl']=[];uloz();print('farieb',len(ST['farby']),'nejasnych',len(ST['preskoc']));sys.exit()
P=json.load(open('/tmp/sk/plan.json'));o=P['o'];H=json.load(open('/tmp/sk/budovy.json'));BI={x['id']:x for x in o};hot=set(ST['farby'])|set(ST['preskoc'])
def pohlad(la,lo,h):
    h=math.radians(h);x0,y0=lo*KX,la*KY;B=50;R=[(9e9,None)]*B;cx,cy=int(x0//100),int(y0//100)
    for i in {i for u in(-1,0,1) for v in(-1,0,1) for i in H['g'].get(f'{cx+u},{cy+v}',())}:
        Q=H['b'][i]
        if min(math.hypot(a[0]-x0,a[1]-y0) for a in Q)>50: continue
        for a,b in zip(Q,Q[1:]):
            n=max(1,int(math.dist(a,b)/.25))
            for k in range(n+1):
                dx=a[0]+(b[0]-a[0])*k/n-x0;dy=a[1]+(b[1]-a[1])*k/n-y0;z=dx*math.sin(h)+dy*math.cos(h);w=dx*math.cos(h)-dy*math.sin(h)
                if z<1: continue
                p=int(25+25*w/z)
                if 0<=p<B and z<R[p][0]: R[p]=(z,i)
    t=[];st=0
    for p in range(1,B+1):
        if p==B or R[p][1]!=R[st][1]:
            i=R[st][1]
            if i in BI and i not in hot and p-st>=4: t.append((st*2,p*2,i))
            st=p
    return t
N=int(A[2]);mn=float(A[3]) if len(A)>3 else 1;MD=float(os.environ.get('MD','999'));L=[];tu=set(ST['posl'])
for x in P['s']:
    if x['v']<mn or min((o[j]['d'] for j in x['g'] if o[j]['id'] not in hot),default=999)>=MD or all(o[j]['id'] in hot or o[j]['id'] in tu for j in x['g']): continue
    t=pohlad(x['la'],x['lo'],x['h'])
    t=[q for q in t if q[2] not in tu]
    if not t: ST['preskoc']+=[o[j]['id'] for j in x['g']];continue
    vid=set();t=[q for q in t if not(q[2] in vid or vid.add(q[2]))];z='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopq'
    for a,b,i in t:
        ST['nn']=ST.get('nn',150)+1;ST['cis'][i]=ST['nn'];ST['info'][i]=[BI[i]['lo'],BI[i]['la']];tu.add(i)
    L.append((ST['nn']-len(t)+1,f"{x['la']:.5f},{x['lo']:.5f},{x['h']},"+''.join(z[a//2]+z[b//2] for a,b,i in t)))
    if len(L)==N: break
ST['posl']=sorted(tu);uloz()
for i in range(0,len(L),8): print(f"await V({L[i][0]},'"+'|'.join(q[1] for q in L[i:i+8])+"')")
