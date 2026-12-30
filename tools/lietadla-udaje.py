#!/usr/bin/env python3
"""src/lietadla-udaje.js: letiská pre malé lietadlá a mriežka najvyšších miest terénu, ponad ktoré lietajú.
Letiská: hedlajner-my/plugins/my-map/assets/letiska.json (OurAirports, voľné dielo). Výšky: tiles.mapterhorn.com.
python3 tools/lietadla-udaje.py cesta/letiska.json priečinok-na-dlaždice heliporty.json"""
import sys, os, json, math, subprocess, base64
import numpy as np
from PIL import Image
Z, N = 8, 512; D = sys.argv[2] if len(sys.argv) > 2 else '/tmp/dem8'; os.makedirs(D, exist_ok=True); T = {}
LO0, LA0, DLO, DLA, NX, NY = 16.8, 47.7, 0.05, 0.035, 120, 58
def tile(x, y):
    if (x, y) not in T:
        f = f'{D}/{x}_{y}.webp'
        if not os.path.exists(f): subprocess.run(['curl', '-fsS', '-m', '60', '--retry', '3', '-o', f, f'https://tiles.mapterhorn.com/{Z}/{x}/{y}.webp'], check=True)
        a = np.asarray(Image.open(f).convert('RGB')).astype(float); T[x, y] = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
    return T[x, y]
def v(la, lo):
    n = 2 ** Z * N; X = int((lo + 180) / 360 * n); r = math.radians(la); Y = int((1 - math.asinh(math.tan(r)) / math.pi) / 2 * n); return tile(X // N, Y // N)[Y % N, X % N]
# najvyššie miesto v okolí uzla (jedna bunka na každú stranu), medzi uzlami sa smie počítať priamka
G = np.zeros((NY, NX)); K = 12
P = np.array([[v(LA0 + (j / K - 1) * DLA, LO0 + (i / K - 1) * DLO) for i in range((NX + 1) * K + 1)] for j in range((NY + 1) * K + 1)])
for j in range(NY):
    for i in range(NX): G[j, i] = P[j * K:(j + 2) * K + 1, i * K:(i + 2) * K + 1].max()
B = np.clip(np.ceil(G / 11), 0, 255).astype(np.uint8)
# malé lietadlá nelietajú z nemocníc, elektrární ani z vojenských letísk a z letiska v Bratislave a Košiciach (tam je skutočná doprava)
A = [a for a in json.load(open(sys.argv[1]))['ap'] if 'Heliport' not in a['n'] and a['k'] != 'm' and a['c'] not in ('LZIB', 'LZKZ')]
L = [[round(a['la'], 4), round(a['lo'], 4), round(a['e'] if a['e'] is not None else v(a['la'], a['lo'])), 1 if a['k'] in 'ai' else 0] for a in A]
# heliporty z OpenStreetMap (tools/heliporty.mjs), 2 = vyhliadkové lety (Heliport Liptov), ostatné 0
HP = json.load(open(sys.argv[3]))
H = [[la, lo, round(v(la, lo)), 2 if abs(la - 49.0996) + abs(lo - 19.5779) < .002 else 0] for la, lo in HP]
# orientačné body: železničné stanice aspoň 9 km od seba, malé lietadlá sa podľa nich orientujú a vidno ich od trate
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../assets/siet/index.json'); M = []
for st in sorted(json.load(open(R, encoding='utf-8'))['st'], key=lambda q: (1 if len(q) > 3 and q[3] else 0, q[0])):
    la, lo = st[2] / 1e7, st[1] / 1e7
    if all(math.hypot((la - a) * 111.2, (lo - b) * 73.5) > 9 for a, b in M): M.append([round(la, 3), round(lo, 3)])
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../src/lietadla-udaje.js'), 'w', encoding='utf-8').write(
 '// Vytvára tools/lietadla-udaje.py, ručne nemeniť. Letiská: OurAirports (voľné dielo), heliporty: © prispievatelia OpenStreetMap, výšky: © Mapterhorn.\n'
 '/** letiská a letné plochy: šírka, dĺžka, výška m n. m., 1 = letisko s aeroklubom */\nexport const LETISKA = ' + json.dumps(L, separators=(',', ':')) + ';\n'
 '/** heliporty, © prispievatelia OpenStreetMap: šírka, dĺžka, výška, 2 = vyhliadkové lety */\nexport const HELIPORTY = ' + json.dumps(H, separators=(',', ':')) + ';\n'
 '/** orientačné body pri trati */\nexport const BODY = ' + json.dumps(M, separators=(',', ':')) + ';\n'
 f'/** najvyššie miesto terénu v okolí uzla, jednotka 11 m */\nexport const VRCHY = {{ lo: {LO0}, la: {LA0}, dlo: {DLO}, dla: {DLA}, nx: {NX}, ny: {NY}, d: \'{base64.b64encode(B.tobytes()).decode()}\' }};\n')
print(len(L), len(M), G.max(), G.min(), os.path.getsize('src/lietadla-udaje.js'))
