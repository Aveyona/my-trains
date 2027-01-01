"""Najmenšie čítanie vektorových dlaždíc (Mapbox Vector Tile) bez knižníc: vrstvy, vlastnosti a plochy. Použitie: for meno, rozsah, prvky in vrstvy(bajty): for druh, vlastnosti, kruhy in prvky: …"""
def _cisla(b, i, k):
    while i < k:
        v = s = 0
        while True:
            c = b[i]; i += 1; v |= (c & 127) << s; s += 7
            if c < 128: break
        yield v
def _polia(b):
    i, n = 0, len(b)
    while i < n:
        v = s = 0
        while True:
            c = b[i]; i += 1; v |= (c & 127) << s; s += 7
            if c < 128: break
        f, t = v >> 3, v & 7
        if t == 0:
            v = s = 0
            while True:
                c = b[i]; i += 1; v |= (c & 127) << s; s += 7
                if c < 128: break
            yield f, v
        elif t == 2:
            v = s = 0
            while True:
                c = b[i]; i += 1; v |= (c & 127) << s; s += 7
                if c < 128: break
            yield f, b[i:i + v]; i += v
        elif t == 5: yield f, b[i:i + 4]; i += 4
        elif t == 1: yield f, b[i:i + 8]; i += 8
        else: raise ValueError('neznámy typ poľa')
def _hodnota(b):
    for f, v in _polia(b):
        if f == 1: return bytes(v).decode('utf8', 'replace')
        if f in (4, 5, 6, 7): return v
    return None
def _kruhy(g):
    """príkazy geometrie na zoznam uzavretých čiar [(x, y), …]"""
    K, c, x, y, i = [], None, 0, 0, 0
    while i < len(g):
        p, n = g[i] & 7, g[i] >> 3; i += 1
        if p == 7:
            if c: K.append(c)
            c = None; continue
        for _ in range(n):
            x += (g[i] >> 1) ^ -(g[i] & 1); y += (g[i + 1] >> 1) ^ -(g[i + 1] & 1); i += 2
            if p == 1: c = [(x, y)]
            elif c is not None: c.append((x, y))
    return K
def vrstvy(b):
    for f, v in _polia(b):
        if f != 3: continue
        meno, rozsah, kluce, hodnoty, prvky = '', 4096, [], [], []
        for g, w in _polia(v):
            if g == 1: meno = bytes(w).decode()
            elif g == 2: prvky.append(w)
            elif g == 3: kluce.append(bytes(w).decode())
            elif g == 4: hodnoty.append(_hodnota(w))
            elif g == 5: rozsah = w
        def daj():
            for p in prvky:
                druh, tagy, geo = 0, [], []
                for g, w in _polia(p):
                    if g == 2: tagy = list(_cisla(w, 0, len(w)))
                    elif g == 3: druh = w
                    elif g == 4: geo = list(_cisla(w, 0, len(w)))
                yield druh, {kluce[tagy[j]]: hodnoty[tagy[j + 1]] for j in range(0, len(tagy) - 1, 2)}, (_kruhy(geo) if druh == 3 else [])
        yield meno, rozsah, daj()
