# overzalohu.py [ČASŤ_NÁZVU]: overí najnovšiu zálohu databázy z UpdraftPlus na webe; číta len do pamäte, vypíše počty, nie obsah
import sys,re
sys.stdout.reconfigure(encoding='utf-8'); sys.path.insert(0,'F:/_Webs/Hedlajner/hedlajner-my/tools'); import upload as u
f=u.pripoj(); d=u.BASE+'updraft/'; L=[]; f.retrlines('LIST '+d,L.append)
Z=sorted(x.split()[-1] for x in L if re.search(r'-db\d*\.gz(\.crypt)?$',x) and (len(sys.argv)<2 or sys.argv[1] in x)); assert Z,'žiadna záloha databázy'
n=Z[-1]; b=u.citaj(f,d+n); velk=f.size(d+n) if not f.voidcmd('TYPE I') is None else 0; f.quit()
print('záloha',re.sub(r'_[0-9a-f]{12}','',n),'bajtov',len(b),'na webe',velk)
if n.endswith('.crypt'): sys.exit('záloha je šifrovaná, obsah sa nedá overiť')
import gzip; t=gzip.decompress(b); print('rozbalené',len(t),'gzip celý, kontrolný súčet sedí')
T=re.findall(rb'CREATE TABLE `([^`]+)`',t); m=[x for x in T if b'mytn_' in x]; I=set(re.findall(rb'INSERT INTO `([^`]+)`',t))
print('tabuliek',len(set(T)),'herných',len(set(m)),'tabuliek s údajmi',len(I),'herných s údajmi',sum(b'mytn_' in x for x in I)); print('koniec',[x[:70].decode('utf-8','replace') for x in t.strip().splitlines()[-3:] if x.startswith((b'#',b'/*',b'--',b'SET'))])
for x in (b'siteurl',b'mytn_misie_moje',b'mytn_misie_sady',b'mytn_misie_rychlost',b'mytn_misie_kratke',b'mytn_misie_dna',b'mytn_db'): # nastavenia, len či tam sú a aké sú dlhé
    r=re.search(rb"\(\s*'?\d+'?\s*,\s*'"+x+rb"'\s*,\s*'((?:[^'\\]|\\.|'')*)'",t,re.S); print('nastavenie',x.decode(),len(r[1]) if r else 'NIE JE')
print('nastavení mytn_',len(set(re.findall(rb"\(\s*'?\d+'?\s*,\s*'(mytn_[a-z0-9_]+)'",t))))
