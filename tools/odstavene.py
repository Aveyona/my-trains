#!/usr/bin/env python3
"""Odstavené vlaky vo veľkých staniciach → assets/odstavene.json. Spúšťa sa z koreňa repozitára: python3 tools/odstavene.py

Berú sa len vedľajšie koľaje bez nástupišťa, mosta, tunela a priecestia, po ktorých nejde žiaden vlak z grafikonu (assets/trate.json).
Z koľaje sa musí dať dostať na hlavnú trať aj vtedy, keď sú obsadené ostatné vybrané koľaje. Pod trolejou stoja rušne na správne napätie, inde dieselové.
Výstup: { "v": 1, "s": [[hrana, číslo stanice, smer rušňa, stred ako podiel dĺžky × 1e4, [vozidlá od čela], dĺžka, šírka], …] }. Vozidlo R… je rušeň. Číslo hrany je zároveň číslo odstaveného vlaku.
Po zmene koľajovej siete alebo grafikonu treba skript spustiť znova.
"""
import collections, json, math, random

STANICE = """Bratislava hlavná stanica|Bratislava-Nové Mesto|Bratislava-Petržalka|Bratislava-Rača|Trnava|Leopoldov|Piešťany|Nové Mesto nad Váhom|Trenčín|Trenčianska Teplá|Púchov|Považská Bystrica
Žilina osobná stanica|Čadca|Vrútky|Vrútky nákladná stanica|Martin|Kraľovany|Ružomberok|Liptovský Mikuláš|Liptovská Teplá|Poprad-Tatry|Spišská Nová Ves|Margecany|Kysak|Košice|Haniska pri Košiciach|Prešov|Bardejov
Trebišov|Michalovce|Strážske|Humenné|Medzilaborce|Čierna nad Tisou|Galanta|Sereď|Nitra|Topoľčany|Prievidza|Šurany|Nové Zámky|Štúrovo|Komárno|Levice|Zvolen osobná stanica|Zvolen nákladná stanica
Banská Bystrica|Brezno|Žiar nad Hronom|Lučenec|Fiľakovo|Plešivec|Rožňava|Kúty|Malacky""".replace('\n', '|').split('|')
OKOLIE, KRAJ, NAJ, NAJ_VOZNOV = 900, 14, 7, 9
EL_OS, EL_N = {1: ['350', '362', '361', '162', '363'], 2: ['350', '263', '361', '362', '363']}, {1: ['363', '163', '183', '131'], 2: ['363', '240', '230', '383']}
DI_OS, DI_N = ['754', '757', '750'], ['751', '752', '742', '770', '771', '721', '754', '781']  # osobné a nákladné vlaky
MOT = ['812', '811', '813']  # veľké jednotky majú priveľa plôch, na odstavnej koľaji by spomaľovali hru
POSUN = ['742', '720', '721', '770', '771']
DL = {'350': 16.74, '754': 16.5, '757': 16.5, '750': 16.5, '751': 16.5, '752': 16.5, '742': 13.58, '720': 12.44, '721': 13.28, '770': 17.24, '771': 17.24, '781': 17.55, '383': 18.98, '240': 16.44, '230': 16.44, '183': 18.94, '131': 34.42, '110': 14.4, '210': 14.4,
      '810': 13.97, 'PRI': 13.97, '811': 13.97, '812': 13.97, '813': 28.82, '840': 38.47, '861': 57.95, '460': 122.5, '671': 79.2, '660': 106, 'EAS': 14.04, 'EAM': 12.54, 'FAL': 13.5, 'FAN': 13.5, 'SNP': 20.84, 'SPS': 20.04, 'HEI': 42.06, 'RIS': 19.9, 'SDG': 19.74, 'SDC': 19.74, 'LAD': 27.72, 'FAC': 12.74, 'UAD': 12.74, 'ZAS': 13.65, 'ZAE': 12.64, 'GAG': 16.5, 'HAB': 23.26, 'HBB': 15.5, 'SGS': 19.74, 'RES': 20.04, 'LAA': 31, 'LAS': 31,
      'EAN': 15.74, 'EAD': 15.74, 'ES': 10, 'GBQ': 14.02, 'HBI': 14.02, 'HAD': 16.52, 'TAE': 16.52, 'RIL': 19.9, 'SHI': 12.04, 'SHB': 12.56, 'UAC': 14.45, 'ZAC': 15.14, 'TDS': 9.64, 'BMP': 26.4, 'BDG': 26.4, 'BPZ': 26.4, 'BDZ': 26.4, 'APZ': 26.4, 'WRM': 26.4, 'AMP': 26.4}
OSOBNE = [['B', 'B', 'BC'], ['B', 'BC', 'B', 'BDS'], ['A', 'AP', 'B', 'B', 'BC'], ['B', 'BC', 'BDS', 'WR', 'A'], ['B', 'B', 'BC', 'BC', 'BDS', 'WR', 'AP', 'A'], ['BC', 'LE', 'WL'], ['B', 'BC'],
          ['BDT', 'BDT', 'BEE'], ['BMP', 'BMP', 'BDT', 'ARP', 'AMP'], ['BDT', 'BEE', 'ARP', 'APE'], ['BMP', 'AMP'], ['DS', 'B', 'BC', 'AB'], ['DS', 'BDT', 'AB'], ['B', 'BC', 'AB']]
# hlavný druh vozňov a s čím sa v tom istom vlaku mieša; obilie, cement a repa jazdia ako ucelené vlaky
NAKLAD = {'EAS': ['EAM', 'EAN', 'FAL', 'RES'], 'EAM': ['EAS', 'EAN'], 'EAN': ['EAD', 'EAS', 'SHI', 'RES'], 'EAD': ['EAN', 'EAS'], 'FAL': ['EAS', 'HBB'], 'FAN': ['FAC', 'EAS', 'HBB'], 'FAC': ['FAN', 'EAS'], 'ZAS': ['ZAE', 'ZAC'], 'ZAE': ['ZAS', 'ZAC'], 'ZAC': ['ZAE', 'ZAS'], 'HAB': ['HBB', 'HAD'], 'HBB': ['HAB', 'TAE', 'GBQ', 'HBI'], 'SGS': ['RES', 'LAA'], 'RES': ['SGS', 'RIL', 'EAS'], 'LAA': ['LAS', 'SGS'], 'LAS': ['LAA', 'RIL'],
          'SNP': ['LAD', 'SGS'], 'LAD': ['SNP', 'SGS'], 'GBQ': ['HBI', 'TAE'], 'HBI': ['GBQ', 'HAD'], 'HAD': ['HBI', 'TAE'], 'TAE': ['HAD', 'GBQ'], 'RIL': ['SHI', 'TAE'], 'SHI': ['SHB', 'RIL', 'EAN'], 'SHB': ['SHI', 'RIL'], 'TDS': [], 'UAD': [], 'UAC': [], 'ES': []}
dl = lambda v: DL.get(v[1:] if v[0] == 'R' else v, 24.5 if v[0] != 'R' else 16.8)


def nacitaj():
    idx, tr, nap = (json.load(open('assets/' + n)) for n in ('siet/index.json', 'trate.json', 'napatie.json'))
    kod = [k for i in range(0, len(nap['h']), 2) for k in [nap['h'][i]] * nap['h'][i + 1]]
    ide = {tr['u'][j][k] >> 1 for R in tr['t'] for j in R or [] if tr['u'][j] for k in range(2, len(tr['u'][j]), 2)}
    E, X = {}, set()
    for c in idx['c']:
        d = json.load(open(f'assets/siet/{c[0]}.json'))
        for q, e in enumerate(d['e']):
            x = y = 0; P = []
            for k in range(0, len(e['p']), 2):
                x += e['p'][k]; y += e['p'][k + 1]; P.append((x / 1e7, y / 1e7))
            L = [0]
            for a, b in zip(P, P[1:]):
                L.append(L[-1] + math.hypot((a[0] - b[0]) * 111320 * math.cos(math.radians(a[1])), (a[1] - b[1]) * 111320))
            i = d['g'] + q
            E[i] = {'P': P, 'S': L, 'L': L[-1], 'm': e.get('m', 0), 'von': (e.get('a') or [], e.get('b') or []), 'zle': bool(e.get('st') or e.get('br') or e.get('tu')) or i in ide, 'nap': kod[i] if i < len(kod) else 0}
        X |= {p[0] for p in d.get('x', [])}  # koľaje s priecestím
    return idx['st'], E, X


vzd = lambda a, b: math.hypot((a[0] - b[0]) * 73200, (a[1] - b[1]) * 111200)


def bod(e, f):
    s = e['L'] * f; k = next((i for i in range(1, len(e['S'])) if e['S'][i] >= s), len(e['S']) - 1); t = (s - e['S'][k - 1]) / ((e['S'][k] - e['S'][k - 1]) or 1); a, b = e['P'][k - 1], e['P'][k]
    return a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t


def von(E, i, kon, zab):
    """dá sa z konca kon (0 = začiatok) dostať na hlavnú koľaj mimo obsadených? nx = hrana * 2 + koniec, ktorým sa na ňu vchádza"""
    F, videne = list(E[i]['von'][kon]), set()
    while F and len(videne) < 400:
        nx = F.pop(0); e = nx >> 1
        if nx in videne or e in zab or e not in E: continue
        videne.add(nx)
        if E[e]['m']: return True
        F += E[e]['von'][1 - (nx & 1)]
    return False


def suprava(r, k, nap, L):
    """k = poradie v stanici; vráti vozidlá od čela, ktoré sa zmestia do L metrov"""
    druh = ['rusen', 'naklad', 'osobny', 'rusen', 'motor', 'vozne', 'naklad'][k % 7]; EL, DI = (EL_OS, DI_OS) if druh == 'osobny' or (druh == 'rusen' and r.random() < .4) else (EL_N, DI_N); rus = r.choice(EL[nap] if nap in EL and r.random() < .75 else DI)
    if druh == 'rusen': V = ['R' + (r.choice(POSUN + (['110'] if nap == 1 else ['210'] if nap == 2 else [])) if k and r.random() < .5 else rus)]
    elif druh == 'motor': V = ['R' + r.choice(MOT)]
    elif druh == 'osobny': V = ['R' + rus] + r.choice(OSOBNE)
    else:
        a, n = r.choice(sorted(NAKLAD)), r.randint(3, NAJ_VOZNOV - 1); b = r.choice(NAKLAD[a]) if NAKLAD[a] and r.random() < 0.5 else a
        V = ([] if druh == 'vozne' else ['R' + rus]) + [a] * (n - n // 3) + [b] * (n // 3)
    while len(V) > 1 and sum(map(dl, V)) > L: V.pop()
    if sum(map(dl, V)) > L: V = ['R742']
    if k % 2 and V.count('SNP') > 1: V = ['SPS' if v == 'SNP' else v for v in V]  # časť vlakov s drevom má vozne Sps, tie sú kratšie, takže sa zmestia
    return V


def main():
    S, E, X = nacitaj(); von_s, zab = [], set(); meno = {s[0]: i for i, s in enumerate(S)}
    for n in STANICE:
        if n not in meno: print('CHÝBA stanica', n); continue
        st = meno[n]; sp = (S[st][1] / 1e7, S[st][2] / 1e7); r = random.Random('odstavene-' + n)
        K = [i for i, e in E.items() if not e['m'] and not e['zle'] and e['L'] >= 48 and i not in zab and vzd(bod(e, .5), sp) < OKOLIE and i not in X]
        K.sort(); r.shuffle(K); K.sort(key=lambda i: (E[i]['L'] < 110, vzd(bod(E[i], .5), sp) > 500)); treba = min(NAJ, max(2, round(len(K) * .22))); moje = []
        for i in K:
            if len(moje) >= treba: break
            e = E[i]; smery = [d for d in (1, -1) if von(E, i, 1 if d > 0 else 0, zab | {i})]
            if not smery or any(not any(von(E, q[0], 1 if d > 0 else 0, zab | {i, q[0]}) for d in (1, -1)) for q in moje): continue
            V = suprava(r, len(moje), e['nap'], e['L'] - 2 * KRAJ); d = r.choice(smery); vol = max(0, (e['L'] - 2 * KRAJ - sum(map(dl, V))) / 2) / e['L']; f = .5 + r.uniform(-vol, vol) * .8; b = bod(e, f)
            zab.add(i); moje.append([i, st, d, round(f * 1e4), V, round(b[0], 5), round(b[1], 5)])
        print(f'{n}: koľají {len(K)}, vlaky', [' '.join(q[4]) for q in moje]); von_s += moje
    json.dump({'v': 1, 's': von_s}, open('assets/odstavene.json', 'w'), separators=(',', ':')); print('spolu', len(von_s), 'rušňov', sum(any(v[0] == 'R' for v in q[4]) for q in von_s))


if __name__ == '__main__':
    main()
