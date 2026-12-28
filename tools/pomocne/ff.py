import json,os,sys
f='/tmp/ff.json';D=json.load(open(f)) if os.path.exists(f) else {}
for a in sys.argv[1].split(): k,v=a.split(':');D[k]=v
json.dump(D,open(f,'w'));print(len(D))
