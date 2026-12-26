#!/usr/bin/env python3
"""Mimoriadne nákladné vlaky: každý ide len v niektoré dni, takže premávka je každý deň iná. Spúšťa sa po tools/naklad.py: python3 tools/mimoriadne.py

Vlak má trasu a koľajové sledy bežného nákladného vlaku, iný čas a vlastný kalendár (asi každý šiesty deň). Pridáva sa na koniec grafikon.json a trate.json,
čísla ostatných vlakov sa nemenia; "mim" = poradie prvého mimoriadneho vlaku. Opakované spustenie najprv odstráni predošlé.
Vypnúť sa dajú v administrácii (My Trains, Prehľad), vtedy ich hra ani server nepoužijú.
"""
import bisect, collections, json, math, random

POCET, KAL, VLAK = 160, 48, 285  # VLAK = metre, najdlhší nákladný vlak s rušňom a rezervou, rovnako v tools/naklad.py


class Kolaje:
    """obsadenie koľají všetkými vlakmi naraz (aj včerajšími a zajtrajšími), pravidlá ako v tools/naklad.py; časy v polminútach"""

    def __init__(self, U, R): self.U, self.R, self.RES, self.KOL, self.P = U, R, collections.defaultdict(list), collections.defaultdict(list), {}

    def obsad(self, u, a, b):
        R = self.R[u] or []
        for q in range(0, len(R), 3):
            for p in (-2880, 0, 2880): bisect.insort(self.RES[R[q] >> 1], (a + (b - a) * R[q + 1] / 1000 + p, a + (b - a) * R[q + 2] / 1000 + p, R[q] & 1))

    def pod(self, u):
        """hrany pod stojacim vlakom na konci sledu"""
        if u not in self.P:
            k, x, o = self.U[u] or [0, 0], 0, []
            for q in range(len(k) - 2, 1, -2):
                d, l, f = k[q] & 1, k[q + 1], k[1] / 1e4 * k[q + 1]; o.append(k[q] >> 1); x += (l - f if d else f) if q == len(k) - 2 else l
                if x > VLAK: break
            self.P[u] = o
        return self.P[u]

    def stoj(self, u, a, b):
        for e in self.pod(u):
            for p in (-2880, 0, 2880): self.KOL[e].append((a + p, b + p))

    def volna(self, u, a, b): return all(b + 6 < x or a - 6 > y for e in self.pod(u) for x, y in self.KOL.get(e, ()))

    def volno(self, u, t, D, naj):
        """najskorší odchod od t, keď sú úseky voľné, alebo None"""
        R, t0 = self.R[u] or [], t
        for _ in range(400):
            po = 0
            for q in range(0, len(R), 3):
                a, b, L = t + D * R[q + 1] / 1000, t + D * R[q + 2] / 1000, self.RES.get(R[q] >> 1, ())
                for k in range(bisect.bisect_left(L, (a - 130,)), len(L)):
                    x, y, s = L[k]
                    if x > b + 6: break
                    if s == R[q] & 1:
                        if abs(a - x) < 5 or (a - x) * (b - y) < 0 or abs(b - y) < 5: po = max(x + 5 - a, y + 5 - b)
                    elif a < y + 3 and b > x - 3: po = y + 3 - a
                    if po > 0: break
                if po > 0: break
            if po <= 0: return math.ceil(t)
            t += po
            if t - t0 > naj: return None

    def vlak(self, L, s):
        for i, u in enumerate(L):
            self.obsad(u, s[3 * i + 2], s[3 * i + 4]); self.stoj(u, s[3 * i + 4], s[3 * i + 5] if 3 * i + 5 < len(s) - 1 else s[3 * i + 4] + 6)

    def rozvrh(self, L, s, t):
        """časy vlaku po sledoch L so stanicami a jazdnými časmi podľa s, najskorší odchod t; None, keď sa nezmestí"""
        o, kr = [s[0], t, t], None
        for i, u in enumerate(L):
            D = s[3 * i + 4] - s[3 * i + 2]; od = self.volno(u, o[-2] + (4 if i else 0), D, 260)
            if od is None or not self.volna(u, od + D, od + D + 10) or (kr and not self.volna(kr[0], kr[1], od)): return None
            o[-1] = od; o += [s[3 * i + 3], od + D, od + D]; kr = (u, od + D)
        o[1] = o[2]; return o if o[2] < 2870 else None


def main():
    G, T = (json.load(open('assets/' + n)) for n in ('grafikon.json', 'trate.json')); r = random.Random('mimoriadne-' + G['v']); n = G.get('mim', len(G['tr']))
    pouz = {t[2] for t in G['tr'][:n]}; G['tr'], T['t'], G['cal'] = G['tr'][:n], T['t'][:n], G['cal'][:max(pouz) + 1]
    k0, dl = len(G['cal']), len(G['cal'][0]); K = Kolaje(T['u'], T['r'])
    for t, L in zip(G['tr'], T['t']): K.vlak(L, t[5])
    for _ in range(KAL): G['cal'].append(''.join('%x' % sum((r.random() < 1 / 6) << b for b in range(4)) for _ in range(dl)))
    zdroj = [i for i, t in enumerate(G['tr']) if t[0].startswith('Pn ') and len(t[5]) >= 6]; r.shuffle(zdroj); cisla = {t[0] for t in G['tr']}; c = 49000
    for i in zdroj:
        if len(G['tr']) - n >= POCET: break
        t = G['tr'][i]; s = next((q for q in (K.rozvrh(T['t'][i], t[5], r.randrange(0, 2800)) for _ in range(12)) if q), None)
        if not s: continue
        K.vlak(T['t'][i], s); c += r.randint(1, 6)
        while f'Pn {c}' in cisla: c += 1
        G['tr'].append([f'Pn {c}', t[1], k0 + r.randrange(KAL), t[3], t[4], s]); T['t'].append(T['t'][i])
    G['mim'] = n; [json.dump(d, open('assets/' + f, 'w'), ensure_ascii=False, separators=(',', ':')) for d, f in ((G, 'grafikon.json'), (T, 'trate.json'))]
    print('mimoriadnych', len(G['tr']) - n, 'priemerne denne', round(sum(bin(int(G['cal'][t[2]], 16)).count('1') for t in G['tr'][n:]) / G['dni'], 1), 'najskôr', min(t[5][1] for t in G['tr'][n:]), 'najneskôr', max(t[5][1] for t in G['tr'][n:]))


main()
