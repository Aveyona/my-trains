import json,re
o,P=json.load(open('/tmp/fc.json'));D=json.load(open('/tmp/ff.json'));p='/home/claude/my-trains/tools/fasady.json';F=json.load(open(p));n=0
for k,c in D.items():
    x=o[int(k)];assert x['i']==int(k) and re.fullmatch('[0-9a-f]{6}',c),(k,c)
    if x['id'] in F: continue
    F[x['id']]=[round(x['lo'],6),round(x['la'],6),c];n+=1
json.dump(F,open(p,'w'),separators=(',',':'),ensure_ascii=False);print('pridanych',n,'spolu',len(F))
