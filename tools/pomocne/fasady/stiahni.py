# domy a ulice pri hlavnych tratiach, cele Slovensko po stvorcoch
import json,glob,math,os,subprocess,sys
KX,KY=73000,111200;R='/home/claude/my-trains/';C=set()
for g in glob.glob(R+'assets/siet/*_*.json'):
    for e in json.load(open(g))['e']:
        if not e.get('m'): continue
        x=y=0
        for i in range(0,len(e['p']),2):
            x+=e['p'][i];y+=e['p'][i+1];C.add((int(x/1e7/.2),int(y/1e7/.12)))
C=sorted(C);print(len(C),flush=True)
for a,b in C:
    f=f'/tmp/sk/o_{a}_{b}.json'
    if os.path.exists(f) and os.path.getsize(f)>200: continue
    bb=f'{b*.12:.3f},{a*.2:.3f},{b*.12+.12:.3f},{a*.2+.2:.3f}'
    q=f'[out:json][timeout:60];way[railway=rail][usage]({bb})->.r;(way[building](around.r:75)({bb});way[highway~"^(primary|secondary|tertiary|residential|unclassified|living_street|trunk)$"](around.r:130)({bb}););out tags geom qt;'
    for k in range(3):
        r=subprocess.run(['curl','-s','-m','80','-o',f,'-w','%{http_code} %{size_download}','--data-urlencode','data='+q,'https://overpass.freemap.sk/api/interpreter'],capture_output=True,text=True).stdout
        if r.startswith('200'): break
        if os.path.exists(f): os.remove(f)
    print(a,b,r,flush=True)
print('HOTOVO')
