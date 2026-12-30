"""Nadmorská výška staníc pre počasie na mape vlakov (data/vysky-stanic.json, po 10 m, poradie ako v assets/siet/index.json). Výšky: Mapterhorn.
Použitie: python3 tools/vysky-stanic.py <priečinok na dlaždice>. Spustiť znova, keď sa zmení zoznam staníc."""
import json, math, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
D, Z = sys.argv[1], 11; os.makedirs(D, exist_ok=True); ST = json.load(open('assets/siet/index.json', encoding='utf8'))['st']
def kde(s):
    x = (s[1] / 1e7 + 180) / 360 * 2**Z; y = (1 - math.asinh(math.tan(math.radians(s[2] / 1e7))) / math.pi) / 2 * 2**Z; return int(x), int(y), x % 1, y % 1
def stiahni(k):
    f = f'{D}/{Z}-{k[0]}-{k[1]}.webp'
    if not os.path.exists(f): subprocess.run(['curl', '-sSf', '--retry', '3', '-o', f, f'https://tiles.mapterhorn.com/{Z}/{k[0]}/{k[1]}.webp'], check=True)
    return k, Image.open(f).convert('RGB')
K = [kde(s) for s in ST]
with ThreadPoolExecutor(8) as P: T = dict(P.map(stiahni, {k[:2] for k in K}))
V = []
for x, y, a, b in K:
    I = T[x, y]; r, g, m = I.getpixel((int(a * I.width), int(b * I.height))); V.append(round((r * 256 + g + m / 256 - 32768) / 10))
json.dump(V, open('data/vysky-stanic.json', 'w'), separators=(',', ':')); print(len(V), 'staníc,', len(T), 'dlaždíc, výšky', min(V) * 10, 'až', max(V) * 10, 'm')
