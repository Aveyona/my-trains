import json
p='/home/claude/my-trains/tools/fasady.json';F=json.load(open(p));S=json.load(open('/tmp/sk/stav.json'))['farby'];n=0
for i,v in S.items():
    if i not in F: F[i]=v;n+=1
json.dump(F,open(p,'w'),separators=(',',':'),ensure_ascii=False);print('pridanych',n,'spolu',len(F))
