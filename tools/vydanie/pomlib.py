import re
P='plugins/my-help/includes/docs/my-trains.php'
def cti(p): return open(p,encoding='utf-8',newline='').read()
def pis(p,s): open(p,'w',encoding='utf-8',newline='').write(s)
def dopln(zaciatok,veta):
    s=cti(P);assert s.count(zaciatok)==1;i=s.index(zaciatok);j=s.index('</li>',i);pis(P,s[:j]+' '+veta+s[j:])
def za(zaciatok,li):
    s=cti(P);assert s.count(zaciatok)==1;i=s.index(zaciatok);j=s.index('</li>',i)+5;nl='\r\n' if '\r\n' in s else '\n';pis(P,s[:j]+nl+li+s[j:])
def verzia():
    p='plugins/my-help/my-help.php';s=cti(p);m=re.search(r"'MYHELP_VERSION', '([\d.]+)\.(\d+)'",s);pis(p,s.replace(m[0],f"'MYHELP_VERSION', '{m[1]}.{int(m[2])+1}'"))
