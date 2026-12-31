#!/usr/bin/env python3
"""My Trains: výrezy z leteckých snímok (Ortofotomozaika SR, 1. cyklus, © GKÚ Bratislava, NLC, CC BY 4.0) pri mostoch.
Slúži na odčítanie polohy pilierov podľa ich tieňa. Obrázky sú len pracovné, do hry ani do gitu nejdú.
Použitie: python3 tools/mosty-snimky.py <priečinok> meno,šírka,dĺžka,polomer_m [...]"""
import json, math, os, struct, sys, zlib
import cv2, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import letecke as L
def adresar(u):
    r = L.rd  # koniec súboru: veľkosť zistí z hlavičky Content-Range
    r(u, 0, 4); q = L._H.request('GET', u, headers={'Range': 'bytes=0-3', 'User-Agent': 'python-urllib3'}); n = int(q.headers['Content-Range'].split('/')[1])
    d = r(u, n - 70000, 70000); i = d.rfind(b'PK\x05\x06'); cnt, sz, of = struct.unpack('<HII', d[i + 10:i + 20]); j = d.rfind(b'PK\x06\x06')
    if j >= 0: sz, of = struct.unpack('<QQ', d[j + 40:j + 56])
    b = b''.join(r(u, of + k, min(4000000, sz - k)) for k in range(0, sz, 4000000)); p = 0; o = []
    while b[p:p + 4] == b'PK\x01\x02':
        m, = struct.unpack('<H', b[p + 10:p + 12]); c, s = struct.unpack('<II', b[p + 20:p + 28]); nl, xl, kl = struct.unpack('<HHH', b[p + 28:p + 34]); h, = struct.unpack('<I', b[p + 42:p + 46]); nm = b[p + 46:p + 46 + nl].decode('utf8', 'replace'); x = b[p + 46 + nl:p + 46 + nl + xl]; e = 0
        while e + 4 <= len(x):
            t, w = struct.unpack('<HH', x[e:e + 4]); v = x[e + 4:e + 4 + w]
            if t == 1:
                k = 0
                if s == 0xffffffff: s, = struct.unpack('<Q', v[k:k + 8]); k += 8
                if c == 0xffffffff: c, = struct.unpack('<Q', v[k:k + 8]); k += 8
                if h == 0xffffffff: h, = struct.unpack('<Q', v[k:k + 8])
            e += 4 + w
        o.append([nm, m, c, s, h]); p += 46 + nl + xl + kl
    return o
def listy(w):
    f = w + '/listy.json'
    if os.path.exists(f): return json.load(open(f))
    import concurrent.futures as cf; o = []
    for k in L.CASTI:
        a = adresar(L.B % k); print(k, len(a), a[0], flush=True); t = {x[0][:-4]: x for x in a if x[0].endswith('.tfw')}; T = [x for x in a if x[0].endswith('.tif') and x[0][:-4] in t]
        def g(x): v = [float(z) for z in L.clen(k, t[x[0][:-4]]).replace(b',', b'.').split()]; return [k, x, v[4] - v[0] / 2, v[5] - v[3] / 2, v[0]]
        with cf.ThreadPoolExecutor(16) as p: o += list(p.map(g, T))
    json.dump(o, open(f, 'w')); return o
def vyrez(w, li, la, lo, r):
    X, Y = L.tr().transform(lo, la); n = None
    for q in li:
        k, l, x, y, m = q
        if x - r < X < x + 2500 + r and y - 2000 - r < Y < y + r:
            K = [(a, b) for a in np.arange(X - r, X + r + 1, 40) for b in np.arange(Y - r, Y + r + 1, 40) if x <= a < x + 2500 and y - 2000 < b <= y]
            if not K: continue
            im = L.pas(k, l, q, {'k': K, 'b': {}})
            if im is None: im = cv2.imdecode(np.frombuffer(L.clen(k, l), np.uint8), 1)
            N = int(2 * r / m); n = np.zeros((N, N, 3), np.uint8) if n is None else n; i, j = int((X - r - x) / m), int((y - Y - r) / m); a, b = max(0, i), max(0, j); c = im[b:max(0, j + N), a:max(0, i + N)]; z = n[b - j:b - j + len(c), a - i:a - i + c.shape[1]]; z[:] = np.maximum(z, c)
    return n
if __name__ == '__main__':
    w = sys.argv[1]; os.makedirs(w, exist_ok=True); li = listy(w)
    for a in sys.argv[2:]:
        n, la, lo, r = a.split(','); im = vyrez(w, li, float(la), float(lo), float(r)); print(n, None if im is None else im.shape)
        if im is not None: cv2.imwrite('%s/%s.jpg' % (w, n), im)
