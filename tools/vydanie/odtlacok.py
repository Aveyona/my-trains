# odtlacok.py COMMIT: odtlačok údajov, ktorý má mať server premávky po vydaní (spúšťať v my-trains)
import hashlib,subprocess,sys
m=lambda b:hashlib.md5(b).hexdigest()
g=lambda f:subprocess.run(['git','show',sys.argv[1]+':assets/'+f],capture_output=True,check=True).stdout
print(m(''.join(m(g(f)) for f in ('grafikon.json','trate.json','zastavenia.json')).encode())[:16])
