import re,difflib,sys
def hunky(s):
    o=[];st=None
    for l in s.splitlines(True):
        k=l.rstrip('\r\n')
        if k=='<<<<<<< ours': st=0;h=['','','']
        elif k=='||||||| base' and st==0: st=1
        elif k=='=======' and st==1: st=2
        elif k=='>>>>>>> theirs' and st==2: o.append(h);st=None
        elif st is not None: h[st]+=l
        else: o.append(l)
    return o
