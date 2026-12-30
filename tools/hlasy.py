#!/usr/bin/env python3
# Nahrávky pre staničný a vlakový rozhlas: hlas sk_SK-lili-medium (Piper, CC0). Výsledok je v assets/hlasy.
# pip install piper-tts; model: huggingface.co/rhasspy/piper-voices (sk/sk_SK/lili/medium)
# python3 tools/hlasy.py cesta/sk_SK-lili-medium.onnx [nove]   (nove = doplní len chýbajúce nahrávky do ďalšieho balíka, staré ostanú; HLASY=priečinok zmení výstup)
import sys, json, os, subprocess, zlib
import numpy as np
from concurrent.futures import ThreadPoolExecutor
from piper import PiperVoice, SynthesisConfig
K = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); OUT = os.environ.get('HLASY') or K + '/assets/hlasy'; os.makedirs(OUT, exist_ok=True)
J = 'nula jeden dva tri štyri päť šesť sedem osem deväť desať jedenásť dvanásť trinásť štrnásť pätnásť šestnásť sedemnásť osemnásť devätnásť'.split()
D = ['', '', 'dvadsať', 'tridsať', 'štyridsať', 'päťdesiat', 'šesťdesiat', 'sedemdesiat', 'osemdesiat', 'deväťdesiat']
F = {'c%d' % n: J[n] if n < 20 else D[n // 10] + (J[n % 10] if n % 10 else '') for n in range(100)}
HOD = lambda n: 'jedna hodina' if n == 1 else 'dve hodiny' if n == 2 else J[n] + ' hodiny' if n in (3, 4) else F['c%d' % n] + ' hodín'
MIN = lambda n: 'nula nula' if n == 0 else 'nula ' + ('jeden', 'dva')[n - 1] if n < 3 else 'nula ' + J[n] if n < 10 else F['c%d' % n]
F.update({'h%d' % n: HOD(n) for n in range(24)}); F.update({'m%d' % n: MIN(n) + (' minút,' if n > 9 else ',') for n in range(60)})  # pravidelný odchod: štrnásť hodín dvadsať minút
F.update({'s%d' % n: t for n, t in enumerate('sto dvesto tristo štyristo päťsto šesťsto sedemsto osemsto deväťsto'.split(), 1)})
F.update({
  'vaz': 'Vážení cestujúci,', 'Os': 'osobný vlak', 'REX': 'regionálny expres', 'Zr': 'zrýchlený vlak', 'R': 'rýchlik', 'Ex': 'expres', 'EC': 'vlak Eurosity', 'IC': 'vlak Intersity', 'EN': 'nočný vlak', 'vlak': 'vlak',
  'cis': 'číslo', 'dost': 'do stanice', 'zost': 'zo stanice', 'prich': 'prichádza do stanice.', 'ustup': 'Ustúpte, prosím, od kraja nástupišťa.', 'odch': 'je pripravený na odchod.', 'nastup': 'Ukončite, prosím, nástup. Dvere sa zatvárajú.',
  'mesk': 'bude meškať približne', 'min': 'minút.', 'ospr': 'Za meškanie sa ospravedlňujeme.', 'prech': 'Pozor, stanicou prechádza vlak. Ustúpte, prosím, od kraja nástupišťa.', 'konci': 'tu svoju jazdu končí. Do vlaku, prosím, nenastupujte.',
  'k_na': 'prichádza na koľaj číslo', 'k_kol': 'na koľaji číslo', 'k_odide': 'odíde z koľaje číslo', 'k_zmena': 'Pozor, zmena koľaje.', 'p_odchod': 'pravidelný odchod', 'p_a': 'á', 'p_b': 'bé', 'p_c': 'cé',
  'nasl': 'Nasledujúca zastávka:', 'blizi': 'Vlak prichádza do stanice', 'kon': 'Konečná stanica. Prosíme všetkých cestujúcich, aby vystúpili. Ďakujeme, že ste cestovali s nami.', 'vitaj': 'Vitajte vo vlaku. Prajeme vám príjemnú cestu.', 'stoji': 'Vážení cestujúci, vlak zastavil mimo stanice. Zostaňte, prosím, vo vlaku a neotvárajte dvere.', 'dakuj': 'Ďakujeme za trpezlivosť, vlak pokračuje v jazde.',
  'r_odchod': 'Odchod povolený. Šťastnú cestu.', 'r_stoj': 'Pozor! Okamžite zastavte!', 'r_zla': 'Pozor, idete po nesprávnej koľaji.', 'r_cakaj': 'Čakajte v stanici. Cestu má iný vlak.', 'r_bez': 'Odišli ste bez povolenia! Zastavte.', 'r_nehoda': 'Na trati sa stala nehoda. Trať je zablokovaná.', 'r_volna': 'Trať je opäť prejazdná.', 'r_ciel': 'Ste v cieľovej stanici. Ďakujem za jazdu.', 'r_postav': 'Cesta je postavená.', 'r_rozum': 'Rozumiem.', 'r_vchod': 'Rozumiem, vchod voľný.', 'r_sprava': 'Pre váš vlak je nová správa.',
})
CITAJ = {'Čierna nad Tisou št. hr.': 'Čierna nad Tisou, štátna hranica', 'Čadca (Makovské nástupište)': 'Čadca, Makovské nástupište'}
# zahraničné ciele tak, ako sú v assets/grafikon.json, a ako sa čítajú
CUDZIE = {'Wien Westbahnhof': 'Viedeň', 'Wien Hbf': 'Viedeň', 'Marchegg': 'Marchek', 'Praha hl.n.': 'Praha hlavná stanica', 'Praha-Vršovice': 'Praha', 'Praha-Zahradní Město': 'Praha', 'Praha-Holešovice': 'Praha Holešovice', 'Praha-Michle autovlak': 'Praha', 'Warszawa Centralna': 'Varšava', 'Warszawa Wschodnia': 'Varšava', 'Budapest-Nyugati pu': 'Budapešť', 'Kiel Hbf': 'Kíl', 'Hamburg-Altona': 'Hamburg', 'Hamburg Hbf': 'Hamburg', 'Děčín hl.n.': 'Ďečín', 'Berlin Hbf (tief)': 'Berlín', 'Ostrava-Svinov': 'Ostrava Svinov', 'Břeclav': 'Bržeclav', 'Mukatschewo': 'Mukačevo', 'Chop': 'Čop', 'Rajka': 'Rajka', 'Hegyeshalom': 'Heďešhalom', 'Hodonín': 'Hodonín', 'Veselí n.Moravou': 'Veselí nad Moravou', 'Opava východ': 'Opava', 'Návsí (Nawsie)': 'Návsí', 'Zwardon(PL)': 'Zvardoň', 'Vlárský průsmyk': 'Vlársky priesmyk', 'Muszyna': 'Mušina'}
CITAJ.update(CUDZIE)
S = [s[0] for s in json.load(open(K + '/assets/siet/index.json'))['st']]; S += [k for k in CUDZIE if k not in S]
v = PiperVoice.load(sys.argv[1])
def zvuk(t, r):
    """okraje s malou rezervou (šumivé spoluhlásky sú tiché), rovnaká hlasitosť hovorenej časti"""
    a = np.concatenate([c.audio_float_array for c in v.synthesize(t, syn_config=SynthesisConfig(length_scale=r, noise_scale=0.4, noise_w_scale=0.3))]); n = 220
    q = np.sqrt((a[:len(a) // n * n].reshape(-1, n) ** 2).mean(1)); h = np.nonzero(q > q.max() * 0.012)[0]; a = a[max(0, h[0] - 5) * n:(h[-1] + 7) * n]
    a = np.clip(a * 0.16 / np.sqrt((q[q > q.max() * 0.2] ** 2).mean()), -0.97, 0.97); k = 110; a[:k] *= np.linspace(0, 1, k); a[-k:] *= np.linspace(1, 0, k)
    return subprocess.run(['ffmpeg', '-v', 'error', '-f', 's16le', '-ar', '22050', '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '32k', '-write_xing', '0', '-id3v2_version', '0', '-f', 'mp3', '-'], input=(a * 32767).astype('<i2').tobytes(), capture_output=True, check=True).stdout
P = [('f', k, t, 1.0) for k, t in F.items()] + [('s', n, CITAJ.get(n, n) + '.', 1.1) for n in S]
NOVE = 'nove' in sys.argv; I = json.load(open(OUT + '/index.json')) if NOVE else {'f': {}, 's': {}, 'n': 0}; P = [p for p in P if p[1] not in I[p[0]]]
with ThreadPoolExecutor(2) as X: Z = list(X.map(lambda p: zvuk(p[2], p[3]), P))
B = b''; n = I['n']
def von():
    global B, n
    if B: open('%s/%d.bin' % (OUT, n), 'wb').write(B); n += 1; B = b''
for i, (p, z) in enumerate(zip(P, Z)):
    if p[0] == 's' and (i and P[i - 1][0] == 'f' or len(B) > 180000): von()
    I[p[0]][p[1]] = [n, len(B), len(z)]; B += z
von(); I['n'] = n; I['h'] = '%08x' % zlib.crc32(b''.join(Z) + I.get('h', '').encode()); json.dump(I, open(OUT + '/index.json', 'w'), ensure_ascii=False, separators=(',', ':')); print(len(Z), 'nahrávok,', n, 'balíkov,', sum(map(len, Z)) // 1024, 'kB')
