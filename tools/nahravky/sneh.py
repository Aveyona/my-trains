#!/usr/bin/env python3
"""Kroky v snehu zo skutočných nahrávok (freesound.org, CC0): z každej nahrávky vyberie 8 krokov chôdze a 8 krokov behu
a uloží ich za sebou do jedného mp3 (chôdza po 0,6 s, beh po 0,4 s, spolu 8 s). python3 -I sneh.py priečinok
V priečinku majú byť zdroje h<id>.f32 (mono, 32 kHz): ffmpeg -i <id>.mp3 -ac 1 -ar 32000 -f f32le h<id>.f32
Treba numpy a ffmpeg. Výstup: sneh-1.mp3 (mäkký hlboký), sneh-2.mp3 (ušliapaný vŕzgavý), sneh-3.mp3 (mokrý). Majiteľ 2. 1. 2027 vybral sneh-1, ten je v assets/nahravky/sneh.mp3."""
import sys, subprocess, numpy as np
SR = 32000; D = sys.argv[1]; CH, BE, N = 0.6, 0.4, 8
# variant: (zdroj, horná priepusť Hz, špička kroku, dolná priepusť Hz alebo 0)
VAR = {1: (432285, 90, 0.5, 0), 2: (559459, 120, 0.5, 0), 3: (475924, 150, 0.5, 5500)}

def hp(x, f):  # jednoduchá horná priepusť cez FFT, hluk vetra a mikrofónu preč
    X = np.fft.rfft(x); F = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 / np.sqrt(1 + (f / np.maximum(F, 1)) ** 6); return np.fft.irfft(X, len(x)).astype('f4')

def kroky(x):
    h = SR // 200; e = np.sqrt((x[:len(x) // h * h].reshape(-1, h) ** 2).mean(1)); e = np.convolve(e, np.ones(6) / 6, 'same'); db = 20 * np.log10(e + 1e-7)
    fl, pk = np.percentile(db, 15), np.percentile(db, 98); th = fl + (pk - fl) * 0.42; nad = db > th; S = []; i = 0
    while i < len(nad):
        if nad[i]:
            j = i
            while j < len(nad) and (nad[j] or nad[j:j + 16].any()): j += 1  # medzera do 80 ms patrí k tomu istému kroku (päta a špička)
            S.append([i / 200, j / 200, db[i:j].max()]); i = j
        else: i += 1
    return S, fl, pk

def vyrez(x, a, b, slot):
    a = max(0, a - 0.035); b = min(len(x) / SR, b + 0.09, a + slot - 0.02); y = x[int(a * SR):int(b * SR)].copy(); n0, n1 = int(0.012 * SR), int(0.08 * SR)
    y[:n0] *= np.linspace(0, 1, n0); y[-n1:] *= np.linspace(1, 0, n1) ** 2; o = np.zeros(int(slot * SR), 'f4'); o[:len(y)] = y; return o

for v, (zid, f, sila, lp) in VAR.items():
    x = np.fromfile(f'{D}/h{zid}.f32', '<f4'); x = hp(x, f)
    if lp: X = np.fft.rfft(x); X *= 1 / np.sqrt(1 + (np.fft.rfftfreq(len(x), 1 / SR) / lp) ** 8); x = np.fft.irfft(X, len(x)).astype('f4')
    S, fl, pk = kroky(x); S = [s for s in S if 0.1 < s[1] - s[0] < 0.75]; od = np.array([s[0] for s in S]); roz = np.diff(od)
    m = np.median([s[2] for s in S]); dobre = [k for k, s in enumerate(S) if abs(s[2] - m) < 5]
    # chôdza: kroky s najväčším odstupom od susedov; beh: s najmenším (keď v nahrávke beh nie je, sú to najkratšie kroky)
    od_s = lambda k: min(roz[k - 1] if k else 9, roz[k] if k < len(roz) else 9)
    ch = sorted(sorted(dobre, key=lambda k: -min(od_s(k), 0.9) - (S[k][1] - S[k][0]) * 0.5)[:N * 3], key=lambda k: abs(S[k][2] - m))[:N]
    zv = [k for k in dobre if k not in ch]; be = sorted(zv, key=lambda k: od_s(k) + (S[k][1] - S[k][0]))[:N]
    o = np.concatenate([vyrez(x, S[k][0], S[k][1], CH) for k in sorted(ch)] + [vyrez(x, S[k][0], S[k][1], BE) for k in sorted(be)])
    for i, sl in enumerate([CH] * N + [BE] * N):  # každý krok rovnako silný
        a = int(sum(([CH] * N + [BE] * N)[:i]) * SR); q = o[a:a + int(sl * SR)]; q *= sila / max(1e-6, abs(q).max())
    p = f'{D}/sneh-{v}.mp3'; subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-b:a', '64k', p], input=o.tobytes(), check=True)
    print(f'variant {v} zdroj {zid}: krokov {len(S)}, šum {fl:.0f} dB, špičky {pk:.0f} dB, chôdza dĺžky', ' '.join(f'{S[k][1] - S[k][0]:.2f}' for k in sorted(ch)), '| odstup', ' '.join(f'{od_s(k):.2f}' for k in sorted(ch)), '| beh dĺžky', ' '.join(f'{S[k][1] - S[k][0]:.2f}' for k in sorted(be)), '| odstup', ' '.join(f'{od_s(k):.2f}' for k in sorted(be)), '| časy chôdze', ' '.join(f'{S[k][0]:.1f}' for k in sorted(ch)), '| behu', ' '.join(f'{S[k][0]:.1f}' for k in sorted(be)))
