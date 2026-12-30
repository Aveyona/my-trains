# slovka.py ZÁKLAD COMMIT…: slová, ktoré commit do súboru pridal a v HEAD v ňom chýbajú (kontrola zlúčenia)
import sys,re,subprocess as sp
g=lambda *a:sp.run(['git',*a],capture_output=True).stdout.decode('utf-8','replace')
for q in sys.argv[1:]:
    b,c=q.split(':')
    for f in g('diff','--name-only','--diff-filter=AM',b,c,'--','src','includes','my-trains.php','assets/trains.css').split():
        T=lambda r:__import__('collections').Counter(re.findall(r'[\w\u00c0-\u024f]{3,}',g('show',r+':'+f)))
        B,C,H=T(b),T(c),T('HEAD'); m=[w for w in C if C[w]>B[w] and H[w]==0]
        r=[w for w in C if C[w]>B[w] and 0<H[w]<C[w]]
        if m or r: print(c,f,'CHÝBA',m[:25],'menej',r[:12])
