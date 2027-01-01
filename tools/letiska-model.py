"""Po tools/letisko-areal.py: z assets/letiska.json vyberie budovy, ktoré už majú vlastný model (bez nového sťahovania mapy). Spustiť: python3 tools/letiska-model.py"""
import json, os; R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
F=R+'/assets/letiska.json';t=open(F).read();d=json.loads(t)
J=lambda l:json.dumps(l,ensure_ascii=False,separators=(',',':'))
S=lambda d:'{"src":'+J(d['src'])+',"L":[\n'+',\n'.join(map(J,d['L']))+'\n]}\n'
print('formát rovnaký',S(d)==t)
M={k:{q['k'] for q in v} for k,v in json.load(open(R+'/tools/letisko-areal-podorysy.json')).items()}
for l in d['L']: l['prvky']=[q for q in l['prvky'] if q['k'] not in M.get(l['id'],())]
open(F,'w').write(S(d))
