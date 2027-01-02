"""Prechod zo staršej verzie: má web po nahratí tie isté misie ako úplne nová inštalácia? Nájde misie pridané do súboru, ktorý si web už pamätá ako načítaný. Asi pol minúty.
python3 tools/skusky/misie-prechod.py <priečinok s WordPressom> <verzia na webe, napr. origin/main> [mu-plugin]"""
import os, sys
T_ = os.path.dirname(os.path.realpath(__file__)); z = os.path.join(T_, 'wordpress.py'); t = open(z).read(); __file__ = z
a = t.index("    print('== zo staršej"); b = t.index('\nfinally:'); t = t[:a] + '    TEST()\n' + t[b:]
def TEST():
    M = lambda: json.loads(php(ZAV + "echo '@@'.json_encode(get_option('mytn_misie_moje'));")[0].split('@@')[1])
    novy_web(); doplnok(STARA); zapni(); [otvor('/') for _ in range(4)]; S = M(); doplnok(''); [otvor('/') for _ in range(5)]; A = M()
    novy_web(); doplnok(''); zapni(); [otvor('/') for _ in range(5)]; B = M()
    for c in ('hlavne', 'bocne'):
        print(f'{c}: stará verzia {len(S[c])}, po prechode {len(A[c])}, nová inštalácia {len(B[c])}'); over(f'{c}: po prechode nič nechýba', not set(B[c]) - set(A[c]), ', '.join(sorted(set(B[c]) - set(A[c]))))
        zm = {k: [p for p in set(A[c][k]) | set(B[c][k]) if A[c][k].get(p) != B[c][k].get(p)] for k in set(A[c]) & set(B[c]) if A[c][k] != B[c][k]}; over(f'{c}: polia sú rovnaké', not zm, str({k: {p: (A[c][k].get(p), B[c][k].get(p)) for p in v} for k, v in zm.items()})[:1500])
        print('     navyše oproti novej:', sorted(set(A[c]) - set(B[c])))
exec(compile(t, z, 'exec'))
