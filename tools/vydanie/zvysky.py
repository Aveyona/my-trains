import sys,os;sys.path.insert(0,'tools');import upload as u
f=u.pripoj()
for d in ('plugins/my-trains','plugins/my-trains/includes','plugins/my-help','plugins/my-help/includes/docs'):
    print(d,'zvyšky:',[x for x in f.nlst(u.BASE+d) if os.path.basename(x).startswith('nove-')])
f.quit()
