"""Vplyv terénu na vietor pre celé Slovensko (assets/vietor/). Použitie: python3 tools/vietor/teren.py [priečinok na dlaždice]
Výšky: tiles.mapterhorn.com, rovnaký zdroj ako terén v hre. Treba numpy a Pillow.
Výpočet: potenciálové obtekanie (lineárna teória). Pole je lineárne vo vetre, preto stačí 5 čísel na bod pre AKÝKOĽVEK smer a silu:
  zvislý prúd  w  = U·hx + V·hy            (U = vietor na východ, V = na sever, m/s)
  zmena vetra  du = U·a + V·b, dv = U·b + V·c   (zrýchlenie na hrebeni, spomalenie v doline)
Hladiny sú výšky nad zemou, vyššia hladina má redšiu mriežku, lebo pole je v nej hladšie.
Dlaždica: hladiny za sebou, v každej za sebou polia hx, hy, a, b, c, riadky od SEVERU na juh, int8, hodnota = číslo / 80 (hx, hy), / 100 (a, b, c)."""
import gzip, json, math, os, subprocess, sys, concurrent.futures as cf
import numpy as np
from PIL import Image
KOREN = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); T = sys.argv[1] if len(sys.argv) > 1 else '/tmp/vietor-vysky'; os.makedirs(T, exist_ok=True)
VON = KOREN + '/assets/vietor'; os.makedirs(VON, exist_ok=True)
HL = [(50, 1), (150, 1), (400, 1), (1000, 2), (2500, 4)]  # výška nad zemou v m, riedenie mriežky
MK, MD = 80, 100
# oblasť: okno (z, j, v, s), veľkosť dlaždice v stupňoch, bodov na dlaždicu (deliteľné 4), priblíženie výšok
OBL = {'sr': ((16.5, 47.5, 23.0, 49.75), (.5, .25), (120, 92), 9), 'choc': ((19.2, 49.05, 19.6, 49.25), (.1, .05), (120, 92), 11)}
OKRAJ = {'sr': .5, 'choc': .25}

def vysky(okno, z, kx, ky):
    """výšky v pravidelnej stupňovej mriežke, kx a ky = bodov na stupeň, riadky od severu, bod = stred políčka"""
    N = 512 * 2 ** z; px = lambda lo: (lo + 180) / 360 * N; py = lambda la: (1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * N
    x0, x1, y0, y1 = int(px(okno[0])) // 512, int(px(okno[2])) // 512, int(py(okno[3])) // 512, int(py(okno[1])) // 512
    def daj(q):
        p = f'{T}/{z}_{q[0]}_{q[1]}.webp'
        if not os.path.exists(p): subprocess.run(['curl', '-sSf', '--retry', '3', '-m', '60', '-o', p, f'https://tiles.mapterhorn.com/{z}/{q[0]}/{q[1]}.webp'], check=True)
    L = [(x, y) for x in range(x0, x1 + 1) for y in range(y0, y1 + 1)]
    with cf.ThreadPoolExecutor(8) as e: list(e.map(daj, L))
    h = np.zeros(((y1 - y0 + 1) * 512, (x1 - x0 + 1) * 512), np.float32)
    for x, y in L:
        a = np.asarray(Image.open(f'{T}/{z}_{x}_{y}.webp').convert('RGB')).astype(np.float32); h[(y - y0) * 512:][:512, (x - x0) * 512:][:, :512] = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
    W, H = round((okno[2] - okno[0]) * kx), round((okno[3] - okno[1]) * ky); n = 3  # priemer 3 × 3 vzoriek na políčko
    lo = okno[0] + (np.arange(W * n) + .5) / (kx * n); la = okno[3] - (np.arange(H * n) + .5) / (ky * n)
    ix = np.clip((px(lo) - x0 * 512).astype(int), 0, h.shape[1] - 1); iy = np.clip((np.array([py(q) for q in la]) - y0 * 512).astype(int), 0, h.shape[0] - 1)
    return h[iy][:, ix].reshape(H, n, W, n).mean((1, 3))

def polia(h, dx, dy):
    """pre každú hladinu polia hx, hy, a, b, c"""
    H, W = h.shape; h = h - h.mean(); w = np.hanning(W)[None, :] ** .15 * np.hanning(H)[:, None] ** .15; F = np.fft.rfft2(h * w)
    kx = np.fft.rfftfreq(W, dx)[None, :] * 2 * np.pi; ky = -np.fft.fftfreq(H, dy)[:, None] * 2 * np.pi; k = np.hypot(kx, ky); k[0, 0] = 1  # riadky idú na juh, preto mínus
    for z, r in HL:
        E = F * np.exp(-k * z); f = lambda q: np.fft.irfft2(q, (H, W))
        yield z, r, [f(1j * kx * E), f(1j * ky * E), f(kx * kx / k * E), f(kx * ky / k * E), f(ky * ky / k * E)]

def zem():
    """hladká výška zeme (asi 9 km, ako ju vidí predpovedný model) v mriežke predpovede, data/vietor-zem.json; mriežka musí sedieť s includes/vietor.php"""
    kx, ky = 80, 120; o = (16.8, 47.6, 22.8, 49.7); s = (o[0] - .3, o[1] - .3, o[2] + .3, o[3] + .3); h = vysky(s, 9, kx, ky); H, W = h.shape
    fx = np.fft.rfftfreq(W, 111320 * .66 / kx)[None, :]; fy = np.fft.fftfreq(H, 111200 / ky)[:, None]; h = np.fft.irfft2(np.fft.rfft2(h) * np.exp(-2 * (np.pi * 4000) ** 2 * (fx ** 2 + fy ** 2)), (H, W))
    v = [[int(round(float(h[round((s[3] - (o[1] + j * .1)) * ky), round((o[0] + i * .15 - s[0]) * kx)]))) for i in range(41)] for j in range(22)]
    json.dump(v, open(KOREN + '/data/vietor-zem.json', 'w'), separators=(',', ':')); print('zem', min(map(min, v)), max(map(max, v)))

def main():
    zem()
    meta = {'zdroj': 'Výšky: Mapterhorn, https://mapterhorn.com/attribution', 'hladiny': [q[0] for q in HL], 'riedenie': [q[1] for q in HL], 'delMK': MK, 'delMD': MD, 'oblasti': {}}
    for m, (o, d, b, z) in OBL.items():
        kx, ky = b[0] / d[0], b[1] / d[1]; ok = OKRAJ[m]; ox, oy = round(ok * kx), round(ok * ky); s = (o[0] - ox / kx, o[1] - oy / ky, o[2] + ox / kx, o[3] + oy / ky)
        h = vysky(s, z, kx, ky); st = math.radians((o[1] + o[3]) / 2); dx, dy = 111320 * math.cos(st) / kx, 111200 / ky; print(m, h.shape, f'{dx:.0f} × {dy:.0f} m, výšky {h.min():.0f} až {h.max():.0f} m', flush=True)
        nx, ny = round((o[2] - o[0]) / d[0]), round((o[3] - o[1]) / d[1]); D = [[[] for _ in range(nx)] for _ in range(ny)]; orez = 0
        for zz, r, P in polia(h, dx, dy):
            for i, p in enumerate(P):
                q = p[oy:oy + ny * b[1], ox:ox + nx * b[0]]; q = q.reshape(q.shape[0] // r, r, q.shape[1] // r, r).mean((1, 3)); q = np.round(q * (MK if i < 2 else MD)); orez = max(orez, float((abs(q) > 127).mean())); q = np.clip(q, -127, 127).astype(np.int8); bx, by = b[0] // r, b[1] // r
                for y in range(ny):
                    for x in range(nx): D[y][x].append(q[y * by:(y + 1) * by, x * bx:(x + 1) * bx].tobytes())
        v = 0
        for y in range(ny):
            for x in range(nx):
                g = gzip.compress(b''.join(D[y][x]), 9, mtime=0); v += len(g); open(f'{VON}/{m}-{x}-{y}.bin', 'wb').write(g)
        meta['oblasti'][m] = {'okno': o, 'dlazdica': d, 'bodov': b, 'pocet': [nx, ny]}; print(f'  dlaždíc {nx * ny}, spolu {v / 1e6:.1f} MB, orezaných hodnôt najviac {orez * 100:.3f} %', flush=True)
    json.dump(meta, open(VON + '/index.json', 'w'), ensure_ascii=False, separators=(',', ':'))
if __name__ == '__main__': main()
