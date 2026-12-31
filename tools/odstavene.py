#!/usr/bin/env python3
"""Odstavené vlaky vo veľkých staniciach → assets/odstavene.json. Spúšťa sa z koreňa repozitára: python3 tools/odstavene.py

Berú sa len vedľajšie koľaje bez nástupišťa, mosta, tunela a priecestia, po ktorých nejde žiaden vlak z grafikonu (assets/trate.json).
Z koľaje sa musí dať dostať na hlavnú trať aj vtedy, keď sú obsadené ostatné vybrané koľaje. Pod trolejou stoja rušne na správne napätie, inde dieselové.
Potom sa doplnia koľajiská po celej mape (funkcia kolajiska): zväzky aspoň štyroch súbežných koľají, na ktorých stoja nákladné súpravy a posunovacie rušne.
Asi tretina až polovica koľají zväzku ostáva prázdna a z každej prázdnej koľaje sa dá odísť rovnako ako predtým. Vynechané sú točne, násypky, haly dep a koľaje posunu vo dvojici.
Výstup: { "v": 1, "s": [[hrana, číslo stanice, smer rušňa, stred ako podiel dĺžky × 1e4, [vozidlá od čela], dĺžka, šírka, 1 = koľajisko], …] }. Vozidlo R… je rušeň. Číslo hrany je zároveň číslo odstaveného vlaku.
Po zmene koľajovej siete alebo grafikonu treba skript spustiť znova a po ňom tools/bocne.py. Kontrola: node tools/skusky/odstavene.mjs.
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
            E[i] = {'P': P, 'S': L, 'L': L[-1], 'm': e.get('m', 0), 'von': (e.get('a') or [], e.get('b') or []), 'zle': bool(e.get('st') or e.get('br') or e.get('tu')) or i in ide, 'rz': e.get('rz', 1435), 'nap': kod[i] if i < len(kod) else 0}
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


SUBEZNE, ODSTUP, NAJ_SUPRAVA, VOLNE = 4, 3.9, 20, 4  # koľko súbežných koľají je koľajisko; najmenej metrov od osi susednej koľaje; najviac vozidiel (server prijme 24)
# ucelené vlaky a zmiešané vozne: druhy, koľko z nich je v súprave jedného druhu
UCELENE = ['EAS', 'EAS', 'EAN', 'FAL', 'FAC', 'ZAS', 'ZAE', 'ZAC', 'TDS', 'UAC', 'SGS', 'SNP', 'SPS', 'HBB', 'HAB', 'GBQ', 'TAE', 'SHI', 'RES', 'LAA']


def suprava_nakladna(r, nap, L):
    """nákladná súprava do L metrov: ucelený vlak, dve skupiny alebo zmiešané vozne, asi pri štvrtine stojí aj rušeň"""
    a, V = r.choice(UCELENE), []; p = NAKLAD.get(a) or [a]; L *= r.choice([1, 1, .8, .6, .4]); n = min(NAJ_SUPRAVA, max(2, int(L / dl(a)))); k = r.random()
    if r.random() < .25: V = ['R' + (r.choice(EL_N[nap]) if nap in EL_N and r.random() < .5 else r.choice(DI_N))]; n -= 1
    if k < .45: V += [a] * n
    elif k < .8: b = r.choice(p); V += [a] * (n - n // 3) + [b] * (n // 3)
    else:
        while n > 0: m = min(n, r.randint(1, 4)); V += [r.choice([a] + p)] * m; n -= m
    while len(V) > 1 and sum(map(dl, V)) > L: V.pop()
    return V if sum(map(dl, V)) <= L and not (len(V) == 1 and V[0][0] != 'R') else []


# koľaje, ktoré potrebujú podniky a misie; čísla hrán platia pre assets/siet v 1.0.7
PEVNE = {
    # automobilka pri Trnave: rampy, koľajisko, zhlavie a cesta do stanice (misie od 3984, 3994 a do 4007)
    3983, 3984, 4007, 4008, 3985, 3986, 3987, 3994, 3995, 3996, 3997, 3999, 3919, 3920, 3922,
    # Bratislava predmestie: vlečka chemickej továrne, teplárne a vozovne v Trnávke
    1312, 1313, 1315, 1316, 1349, 1350, 1345, 1346, 1368, 1383, 1377, 1376, 1378, 1379, 1380, 1381, 1173, 1171, 1170, 1559, 1168, 1167, 1293, 1294, 1296, 1309, 1311, 1405, 1407,
    # kontajnerové prekladisko Žilina a koľaj, kde vlak mení smer
    10285, 10286, 10287, 10289, 10290, 10337, 10343, 10394, 10396, 10398, 10391, 10392,
    # košická nákladná stanica: zvážny pahorok, príchod na pahorok, južná a severná opravovňa vozňov, Hornád (uhlie, kamenivo, rampa, sklad), misie
    19834, 19810, 19803, 19823, 19850, 19851, 19848, 19849, 19852, 19858, 19868, 19870, 19871, 19714, 19717,
    # Košice: sklad pri Hornáde, južné zhlavie, točňa, misia Stratené číslo
    19550, 19557, 19678, 19679, 19737, 19739, 19769, 19770, 19786, 19797, 19799, 19865,
    # vlečka píly v Liptovskom Hrádku
    15605, 15608, 15609, 15612, 15607, 15606,
    # Mondi v Ružomberku; hrany ďalších vlečiek vypíše tools/skusky/arealy-volne.mjs
    14584, 14582, 14585, 14587, 14589, 24956, 14598, 14597, 14602, 14541, 14542, 14544, 14631, 14630, 14645,
    # Chemosvit Svit, silo Spišské Vlachy
    16603, 16615, 16619, 16618, 16617, 16594, 16592, 16591, 16510, 16512, 16511, 18101, 18100, 18099,
    # cukrovar Trenčianska Teplá: odbočka, koľaje na zmenu smeru a dvor
    6506, 6508, 6512, 6511, 6513, 6538, 6539, 6540, 6541, 6542, 6543, 6546, 6547, 6549,
    # sklad hnojív Trenčianske Bohuslavice
    4983, 4984, 5321, 5322, 5323, 5324, 5325, 5326,
    # PREFA Kysak
    19207, 19220, 19224, 19223,
    # opravovňa vozňov Trnava
    3818, 3819, 3821, 3823, 3842, 3864, 3866, 3868, 3941, 3943, 3944, 3945, 7887,
    # huta Kovohuty Krompachy
    18305, 18306, 18313, 18315, 18320, 18322, 18301, 18321, 18323, 18324, 18325, 18326, 18343,
    # Magnezitka Ťahanovce
    19257, 19258, 19264, 19265, 19266, 19267, 19268,
    # Kostoľany nad Hornádom, druhé miesta v Svite, Mondi a pri sile
    19303, 19293, 19275, 19301, 16636, 14592, 18059,
    # papiereň a tepláreň v Žiline
    11467, 11468, 11450, 11449, 11437, 11439, 11452, 11454, 11436, 11432, 11431, 11434, 11433, 11453, 11490, 11429,
    # sladovňa Trnava a koľaj, na ktorej vlak do Leopoldova mení smer
    3934, 3935, 3937, 3938, 3939, 3930, 3803,
    # Nové Mesto nad Váhom: obilné silo, výhybkáreň, koľaj, kde vlak zo sila mení smer
    4843, 4844, 4845, 4846, 4847, 4848, 4854, 4855, 4874, 4876, 4909, 4936, 4937, 4938, 4939,
    # Bratislava-Rača: mäsokombinát, terminál pohonných hmôt so skladmi, veľkosklad železa
    2000, 2001, 2003, 2109, 2114, 2118, 2119, 2120, 2126, 2127, 2128, 2129, 2130, 2131, 2132, 2133, 2134, 2136, 2137, 2138, 2139, 2140, 2141, 2142, 2143,
    # šrotovisko Bytča
    9350, 9351, 9352, 9353, 9354, 9355, 9356, 9360,
    # cementáreň Ladce: vlečka cez závod z oboch strán, koľaje pod nakladacími silami
    7641, 7643, 7644, 7663, 7657, 7653, 7652, 7655, 7686, 7687, 7690, 7692, 7669, 7667, 7671,
    # terminál a Prefa pri Hornom Hričove
    9320, 9321, 10160, 10161, 10162, 10163, 10164, 10170, 10171, 10172, 10173, 10176, 10177, 9309, 9310, 9311, 9312, 9313, 9314, 9391, 9392, 9393, 9398,
    # vlečka Teplárne Košice
    19433, 19435, 19444, 19446, 19447, 19448, 19449, 19450, 19451, 19452, 19460, 19461, 19462, 19463, 19464, 19465, 19466, 19467, 19468, 19469, 19480, 19481, 19482, 19488, 19551,
    # strojársky areál v Považskej Bystrici
    *range(8333, 8364), *range(8367, 8371), 8380, 8382, 8388, 8389, 8390, 8392,
    # sklad dreva Považská Bystrica
    8623, 8625, 8624, 8371, 8373, 8372, 8375, 8377, 8378,
    # depá pri Trenčíne a vlečka k nim
    5799, 5800, 5801, 5802, 5803, 5804, 5805, 5806, 5861, 5862, 5863, 5864, 5865, 5866, 5867, 5868, 5869, 5870, 5871, 5872, 5873, 5874, 5875, 5876, 5877, 5878, 5884, 5885, 5886, 5887, 5893, 5918, 5919, 5920, 5930, 5858, 5847, 5848, 5851, 5846, 5843, 5844,
    # silo a výrobňa krmív Zlatovce
    5755, 5756, 5757, 5758, 5759, 5784, 5785, 5786, 5787, 5788,
    # Trenčín-Zlatovce: vlečka liehovaru a koľaje pri skladoch
    5793, 5792, 5789, 5776, 5777, 5778, 5780, 5781,
    # závod na pneumatiky v Púchove: vlečka, koľaje medzi halami, koľaj pri sklade, severná hala a obrat na severe stanice
    7623, 7624, 7625, 7626, 7629, 8216, 8217, 8231, 8229, 8230, 8225, 8226, 8227, 8220, 8219, 8221, 8222, 7628, 8249, 8251,
    # Trnava: dielňa vozňov s výťažnou koľajou, nákladné sklady a koľaj za stanicou na zmenu smeru
    3657, 3658, 3675, 3683, 3684, 3685, 3686, 3687, 3688, 3689, 3690, 3691, 3692, 3693, 3694, 3695, 3696, 3697, 3698, 3699, 3707, 3708, 3709, 3710, 3711, 3712, 3726, 3727, 3776, 3777, 3780, 3781, 3782, 3783, 3785, 3790,
    # Drevina Turany: vlečka a cesta z nej do stanice
    13157, 13156, 13158, 13150, 13147, 13144, 13135,
     # Prefa Sučany
     13104, 13106, 13107, 13108, 13109, 13110, 13111, 13112, 13113, 13114, 13117,
    # Bratislava-Rača, závod na transformátory: vlečka, remíza, koľaje v závode a koľaj na zmenu smeru v stanici
    2001, 2002, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2144, 2145, 2146, 2089, 2088, 2085, 2082, 2084,
    # vápenka Varín: hubica a posun misie Biele stopy
    11740, 11734, 11733, 11725, 11724, 11743,
    # Veľké Kostoľany, dozrievareň a stavebný areál
    5083, 5084, 5085, 5086, 5076, 4215, 4266, 4267, 4269, 4274, 4276, 4272, 4271, 4275, 4281, 4279, 4280, 5077,
    # drevársky závod Pezinok: koľaje v areáli, úvrať a cesta do stanice
    2976, 2979, 2988, 2989, 2990, 2991, 2992, 2993, 2994, 2995, 2996, 3002, 3016,
    # strojárne a skláreň vlákien na západe Trnavy, výťažná a kusá koľaj
    *range(3553, 3559), 3561, 3563, *range(3565, 3594), 3610, 3611, 3657, 3658, 3679, 3716, *range(3737, 3743), 3747, 3761, 3775,
    # sklad dreva a krytá hala v Piešťanoch
    5026, 5030, 5034, 5036, 5037, 5038, 5039, 5040, 5041, 5042,
    # automobilka v Devínskej Novej Vsi: nakládka áut, vlečka do stanice, rampa pri montáži a koľaj za ňou
    127, 124, 121, 120, 103, 99, 228, 96, 94, 92, 91, 227, 226, 220, 218, 193, 90, 98, 97, 113, 116, 235, 117, 232, 236, 238, 233, 234, 231,
    # Leopoldov: vlečka liehovaru a jej koľaje, výťažná koľaj na severe, silá, vlečka väznice
    4393, 4395, 4396, 4397, 4398, 4399, 4400, 4401, 4402, 4422, 4333, 4343, 4344, 4345, 4464, 5090, 5149, 5153, 5154, 5155}


def vynechane():
    """koľaje, ktoré hra potrebuje na niečo iné"""
    n = lambda f: json.load(open(f'assets/{f}.json')); o = {e for t in n('tocne') for e in t['k']} | {m['e'] for m in n('nasypky')} | {e for d in n('depa') for e in d.get('e', [])}
    o |= set(json.load(open('tools/kolaje-nakladka.json')))  # nakladacie koľaje od Riadenia premávky; po zmene čísel hrán v assets/siet ich treba vyrobiť znova
    for p in n('posun-dvaja').values(): o |= {q['e'] for q in p['S'] + p['K'] if 'e' in q}
    return o | PEVNE


def odchody(E, zab, cast):
    """z ktorých koncov koľají sa dá dostať na hlavnú trať mimo obsadených: množina hrana * 2 + koniec, ktorým sa odchádza; cast = len tieto hrany"""
    spat = collections.defaultdict(list); F = []
    for i in cast:
        e = E[i]
        if e['m'] or i in zab: continue
        for kon in (0, 1):
            for nx in e['von'][kon]:
                j = nx >> 1
                if j not in E or j in zab: continue
                if E[j]['m']: F.append(i * 2 + kon)
                else: spat[j * 2 + 1 - (nx & 1)].append(i * 2 + kon)
    o = set(F)
    while F:
        for q in spat[F.pop()]:
            if q not in o: o.add(q); F.append(q)
    return o


def kolajiska(S, E, X, zab):
    M = lambda p: (p[0] * 73200, p[1] * 111200); B, body = collections.defaultdict(list), {}  # mriežka bodov po 4 metroch
    for i, e in E.items():
        n = max(1, int(e['L'] / 4)); body[i] = [M(bod(e, k / n)) for k in range(n + 1)] if e['L'] else []
        for k, (x, y) in enumerate(body[i]): B[int(x // 32), int(y // 32)].append((x, y, i))
    okolo = lambda x, y: (q for a in (-1, 0, 1) for b in (-1, 0, 1) for q in B.get((int(x // 32) + a, int(y // 32) + b), ()))
    nie = vynechane() | X; K = {}
    for i, e in E.items():
        if e['m'] or e['zle'] or e['rz'] < 1435 or i in nie or i in zab or not 60 <= e['L'] <= 1500: continue
        # súvislý úsek, na ktorom je každá iná koľaj dosť ďaleko (prvé metre za výhybkou nie sú)
        P = body[i]; ok = [all(j == i or math.hypot(a - x, b - y) >= ODSTUP + .5 for a, b, j in okolo(x, y)) for x, y in P]; naj = (0, 0); z = None
        for k, v in enumerate(ok + [False]):
            if v and z is None: z = k
            if not v and z is not None: naj = max(naj, (k - 1 - z, z)); z = None
        d = e['L'] / (len(P) - 1); a, b = max(naj[1] * d, KRAJ), min((naj[0] + naj[1]) * d, e['L'] - KRAJ)
        if b - a < 40: continue
        x, y = M(bod(e, (a + b) / 2 / e['L'])); vedla = {j for q in ((x, y),) for u, v, j in okolo(*q) if j != i and math.hypot(u - q[0], v - q[1]) < 30}; K[i] = (a, b, vedla, (x, y))
    # zväzky: koľaje, ktoré majú vedľa seba aspoň SUBEZNE - 1 ďalších, spojené cez susedov
    dobre = {i for i, q in K.items() if len(q[2]) >= SUBEZNE - 1}; Z, bolo = [], set()
    for i in sorted(dobre):
        if i in bolo: continue
        F, z = [i], []; bolo.add(i)
        while F:
            j = F.pop(); z.append(j)
            for k in K[j][2] & dobre:
                if k not in bolo: bolo.add(k); F.append(k)
        if len(z) >= SUBEZNE: Z.append(z)
    casti = {}  # vedľajšie koľaje spojené medzi sebou bez hlavnej: obsadená koľaj môže zavadzať len vo svojej časti
    for i in sorted(dobre):
        if i in casti: continue
        C, F = [i], [i]; casti[i] = C
        while F:
            for nx in sum(map(list, E[F.pop()]['von']), []):
                j = nx >> 1
                if j in E and not E[j]['m'] and j not in casti: casti[j] = C; C.append(j); F.append(j)
    st = [M((s[1] / 1e7, s[2] / 1e7)) for s in S]; menej = collections.Counter(); von_s = []
    # posun v stanici potrebuje voľné vedľajšie koľaje do 900 m od nej, preto ich pri každej stanici ostane aspoň VOLNE
    pri, volne = {}, collections.Counter()
    for i, e in E.items():
        if e['m'] or e['zle'] or e['L'] < 60 or i in zab: continue
        x, y = M(bod(e, .5)); pri[i] = [k for k, q in enumerate(st) if abs(q[0] - x) < OKOLIE and math.hypot(q[0] - x, q[1] - y) < OKOLIE]; volne.update(pri[i])
    for z in Z:
        cast = casti[z[0]]; mal = odchody(E, zab, cast)
        if any(casti[i] is not cast for i in z): cast = [j for C in {id(casti[i]): casti[i] for i in z}.values() for j in C]; mal = odchody(E, zab, cast)
        r = random.Random('kolajisko-%d-%d' % (round(E[min(z)]['P'][0][0] * 1e4), round(E[min(z)]['P'][0][1] * 1e4))); r.shuffle(z); treba = round(len(z) * r.uniform(.5, .66)); moje = 0; dlhe = sum(E[i]['L'] > 200 for i in z); posun = 0 if len(z) < 5 else 1 if len(z) < 14 else 2 if len(z) < 30 else 3
        z.sort(key=lambda i: E[i]['L'] > 150)  # posunovacie rušne stoja na krátkych koľajach
        for i in z:
            if moje >= treba: break
            a, b, _, xy = K[i]; e = E[i]; smery = [d for d in (1, -1) if i * 2 + (1 if d > 0 else 0) in mal]
            if not smery: continue
            if any(volne[k] <= VOLNE for k in pri.get(i, ())): menej['posun'] += 1; continue
            teraz = odchody(E, zab | {i}, cast)
            if any(q >> 1 != i and q >> 1 not in zab for q in mal - teraz): menej['zavadzala'] += 1; continue  # niektorá prázdna koľaj by stratila odchod
            d = r.choice(smery); V = ['R' + r.choice(POSUN)] + ([r.choice(UCELENE)] * r.randint(1, 3) if r.random() < .3 else []) if posun > 0 else suprava_nakladna(r, e['nap'], b - a)
            if not V or sum(map(dl, V)) > b - a: continue
            posun -= 1; l = sum(map(dl, V)); f = r.uniform(a + l / 2, b - l / 2) / e['L']; g = bod(e, f); s = min(range(len(st)), key=lambda k: math.hypot(st[k][0] - xy[0], st[k][1] - xy[1]))
            zab.add(i); mal = teraz; moje += 1; volne.subtract(pri.get(i, ())); von_s.append([i, s, d, round(f * 1e4), V, round(g[0], 5), round(g[1], 5), 1])
        if len(z) > 9: print(f'koľajisko {S[s][0] if moje else "?"}: koľají {len(z)}, súprav {moje}')
    print('koľajísk', len(Z), 'koľají', sum(map(len, Z)), 'súprav', len(von_s), 'vozidiel', sum(len(q[4]) for q in von_s), dict(menej)); return von_s


def main():
    S, E, X = nacitaj(); von_s, zab = [], set(); meno = {s[0]: i for i, s in enumerate(S)}
    for n in STANICE:
        if n not in meno: print('CHÝBA stanica', n); continue
        st = meno[n]; sp = (S[st][1] / 1e7, S[st][2] / 1e7); r = random.Random('odstavene-' + n)
        K = [i for i, e in E.items() if i not in PEVNE and not e['m'] and not e['zle'] and e['rz'] >= 1435 and e['L'] >= 48 and i not in zab and vzd(bod(e, .5), sp) < OKOLIE and i not in X]
        K.sort(); r.shuffle(K); K.sort(key=lambda i: (E[i]['L'] < 110, vzd(bod(E[i], .5), sp) > 500)); treba = min(NAJ, max(2, round(len(K) * .22))); moje = []
        for i in K:
            if len(moje) >= treba: break
            e = E[i]; smery = [d for d in (1, -1) if von(E, i, 1 if d > 0 else 0, zab | {i})]
            if not smery or any(not any(von(E, q[0], 1 if d > 0 else 0, zab | {i, q[0]}) for d in (1, -1)) for q in moje): continue
            V = suprava(r, len(moje), e['nap'], e['L'] - 2 * KRAJ); d = r.choice(smery); vol = max(0, (e['L'] - 2 * KRAJ - sum(map(dl, V))) / 2) / e['L']; f = .5 + r.uniform(-vol, vol) * .8; b = bod(e, f)
            zab.add(i); moje.append([i, st, d, round(f * 1e4), V, round(b[0], 5), round(b[1], 5)])
        print(f'{n}: koľají {len(K)}, vlaky', [' '.join(q[4]) for q in moje]); von_s += moje
    von_s += kolajiska(S, E, X, zab)
    json.dump({'v': 1, 's': von_s}, open('assets/odstavene.json', 'w'), separators=(',', ':')); print('spolu', len(von_s), 'rušňov', sum(any(v[0] == 'R' for v in q[4]) for q in von_s))


if __name__ == '__main__':
    main()
