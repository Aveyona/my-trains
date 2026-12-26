#!/usr/bin/env python3
"""My Trains: farby striech a skutočné stromy pri trati z Ortofotomozaiky SR (© GKÚ Bratislava, NLC, CC BY 4.0).

Použitie:  python3 tools/orto.py priprava <raw> assets/siet stvorce.json.gz      zoznam štvorcov 750 m popri trati s pôdorysmi budov
           python3 tools/orto.py beh stvorce.json.gz <vystup> [sekundy]          stiahne snímky z WMS a vyhodnotí ich, dá sa prerušiť a spustiť znova
           python3 tools/orto.py spoj <vystup> orto.json                          {"f": {id budovy: farba}, "s": [[lon, lat, polomer]...]} pre tools/okraj.py
Snímky sa neukladajú. Treba numpy a opencv.
"""
import concurrent.futures, glob, gzip, json, math, os, sys, time, urllib.request
import cv2,numpy as np,math
# farby striech: trieda podľa odtieňa (poradie FARBY v tools/okraj.py)
def strecha(px):
    """px = pixely BGR vnútri pôdorysu; vráti číslo farby alebo 0"""
    if len(px)<8: return 0
    p=px.astype(np.float32);l=p.mean(1);p=p[l>=np.percentile(l,35)] # osvetlená polovica
    b,g,r=np.median(p,0);m=max(r,g,b);n=min(r,g,b);v=m/255;s=(m-n)/max(m,1)
    if g>r*1.04 and g>b*1.08 and s>.16: return 9 if v<.62 else 0 # zeleň: koruna stromu alebo zelený plech
    if b>r*1.3 and s>.3: return 10 if v<.72 else 7
    if s<.13 or b>r: return 8 if v>.82 else 7 if v>.62 else 6 if v>.42 else 5
    h=(g-b)/max(m-n,1) # 0 = červená, 1 = žltá
    if r==m:
        if s>.38: return 2 if v>.72 else 1 if v>.46 else 3
        if s>.22: return 1 if v>.6 and h<.55 else 3 if h<.6 else 11 if v>.5 else 4
        return 11 if v>.62 else 4
    return 6
def stromy(im,mp,ok):
    """im BGR, mp = metre na pixel, ok = maska, kde sa hľadá; vráti [x,y,polomer m]"""
    f=im.astype(np.float32);b,g,r=cv2.split(f);l=(b+g+r)/3;exg=(2*g-r-b)/(l+1);k=max(3,int(3/mp)|1)
    mu=cv2.blur(l,(k,k));sd=np.sqrt(np.maximum(0,cv2.blur(l*l,(k,k))-mu*mu));te=cv2.blur(cv2.absdiff(l,cv2.GaussianBlur(l,(0,0),.9/mp)),(k,k))
    kor=((exg>.045)&(mu<112)&(te>4.2)&(sd>8)&ok).astype(np.uint8);q=max(1,int(1.1/mp));kr=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*q+1,2*q+1));kor=cv2.morphologyEx(cv2.morphologyEx(kor,cv2.MORPH_OPEN,kr),cv2.MORPH_CLOSE,kr)
    d=cv2.distanceTransform(kor,cv2.DIST_L2,3)*mp;s=cv2.GaussianBlur(np.minimum(d,4.5)+cv2.GaussianBlur(l,(0,0),1.1/mp)*.02,(0,0),.8/mp);w=max(3,int(4.2/mp)|1);mx=(s>=cv2.dilate(s,np.ones((w,w),np.uint8))-1e-6)&(d>1.0)
    n,_,_,c=cv2.connectedComponentsWithStats(mx.astype(np.uint8));o=[]
    for x,y in c[1:]: r_=d[int(y),int(x)]*1.15;r_>1.35 and o.append((x,y,float(min(5.5,r_))))
    return o

WMS = 'https://zbgisws.skgeodesy.sk/zbgis_ortofoto_wms/service.svc/get'; LAY = os.environ.get('VRSTVA', '1'); A = 750.0; R = 6378137.0
merc = lambda lo, la: (math.radians(lo) * R, math.log(math.tan(math.pi / 4 + math.radians(la) / 2)) * R)
def priprava(raw, net, out):
    ix = json.load(open(net + '/index.json')); Q = {}
    for nm, *_ in ix['c']:
        for e in json.load(open('%s/%s.json' % (net, nm)))['e']:
            x = y = 0; p = []
            for k in range(0, len(e['p']), 2): x += e['p'][k]; y += e['p'][k + 1]; p.append(merc(x / 1e7, y / 1e7))
            for a, b in zip(p, p[1:]):
                n = max(1, int(math.dist(a, b) / 60)); r = 110
                for i in range(n):
                    u, v = a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n
                    for du in (-r, 0, r):
                        for dv in (-r, 0, r):
                            s = Q.setdefault((int((u + du) // A), int((v + dv) // A)), {'k': set(), 'b': {}})
                            if not du and not dv: s['k'].add((round(u / 12) * 12, round(v / 12) * 12))
                            if abs(du) + abs(dv): s['k'].add((round(u / 30) * 30, round(v / 30) * 30))
    for f in glob.glob(raw + '/*.json'):
        for e in json.load(open(f))['elements']:
            if 'building' not in e.get('tags', {}): continue
            for G in [e.get('geometry')] if e['type'] == 'way' else [m.get('geometry') for m in e.get('members', []) if m.get('role') == 'outer']:
                if not G or len(G) < 4: continue
                P = [merc(q['lon'], q['lat']) for q in G if q]; c = (sum(p[0] for p in P) / len(P), sum(p[1] for p in P) / len(P)); s = Q.get((int(c[0] // A), int(c[1] // A)))
                if s: s['b'][e['id']] = [round(v, 1) for p in P for v in (p[0] - c[0] // A * A, p[1] - c[1] // A * A)]
    json.dump([[*k, sorted([round(a - k[0] * A), round(b - k[1] * A)] for a, b in s['k']), s['b']] for k, s in sorted(Q.items())], gzip.open(out, 'wt'), separators=(',', ':')); print('štvorcov', len(Q), 'budov', sum(len(s['b']) for s in Q.values()))
def jeden(q):
    x, y, K, B = q; N = 1300; O = 25.0; la = 2 * math.atan(math.exp((y + .5) * A / R)) - math.pi / 2; k = math.cos(la); W = A + 2 * O # okraj 25 m
    u = '%s?SERVICE=WMS&VERSION=1.1.1&REQUEST=GetMap&LAYERS=%s&STYLES=&SRS=EPSG:3857&BBOX=%.1f,%.1f,%.1f,%.1f&WIDTH=%d&HEIGHT=%d&FORMAT=image/jpeg' % (WMS, LAY, x * A - O, y * A - O, (x + 1) * A + O, (y + 1) * A + O, N, N)
    d = urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'my-trains (hedlajner.sk)'}), timeout=60).read(); im = cv2.imdecode(np.frombuffer(d, np.uint8), 1)
    if im is None: raise ValueError(d[:160])
    s = N / W; mp = k / s; bm = np.zeros((N, N), np.uint8); f = {}
    for i, P in B.items():
        p = np.round([[(P[j] + O) * s, (W - O - P[j + 1]) * s] for j in range(0, len(P), 2)]).astype(np.int32); m = np.zeros((N, N), np.uint8) if len(B) < 40 else None; x0, y0 = np.maximum(0, p.min(0) - 2); x1, y1 = np.minimum(N, p.max(0) + 3)
        if x1 - x0 < 3 or y1 - y0 < 3: continue
        m = np.zeros((y1 - y0, x1 - x0), np.uint8); cv2.fillPoly(m, [p - (x0, y0)], 1); bm[y0:y1, x0:x1] |= m; m = cv2.erode(m, np.ones((3, 3), np.uint8)); c = strecha(im[y0:y1, x0:x1][m > 0])
        if c: f[i] = c
    ok = np.full((N, N), 255, np.uint8)
    for a, b in K: ok[min(N - 1, max(0, int((W - O - b) * s))), min(N - 1, max(0, int((a + O) * s)))] = 0
    dk = cv2.distanceTransform(ok, cv2.DIST_L2, 3) * mp; T = [[round(float(x * A + px / s - O) / R * 180 / math.pi, 6), round(math.degrees(2 * math.atan(math.exp(float(y * A + W - O - py / s) / R)) - math.pi / 2), 6), round(r, 1)] for px, py, r in stromy(im, mp, (cv2.dilate(bm, np.ones((3, 3), np.uint8)) == 0) & (dk < 75) & (dk > 5)) if O * s <= px < (W - O) * s and O * s <= py < (W - O) * s]
    return f, T
def beh(vstup, out, lim):
    os.makedirs(out, exist_ok=True); L = json.load(gzip.open(vstup, 'rt')); L = [q for q in L if not os.path.exists('%s/%d_%d.json' % (out, q[0], q[1]))]; t0 = time.time(); h = z = 0
    def ukon(q):
        if time.time() - t0 > lim: return None
        for i in range(3):
            try: v = jeden(q); break
            except Exception as e: v = str(e)[:120]; time.sleep(2 + 4 * i)
        if isinstance(v, str): return v
        json.dump(v, open('%s/%d_%d.json' % (out, q[0], q[1]), 'w'), separators=(',', ':')); return 1
    with concurrent.futures.ThreadPoolExecutor(3) as p:
        for v in p.map(ukon, L): h += v == 1; z += isinstance(v, str); (isinstance(v, str) and z < 4) and print(v, flush=True)
    print('hotových', h, 'chýb', z, 'zostáva', len(L) - h, 'za', round(time.time() - t0), 's')
def spoj(out, ciel):
    F, S = {}, []
    for f in glob.glob(out + '/*.json'): a, b = json.load(open(f)); F.update(a); S += b
    json.dump({'f': F, 's': S}, open(ciel, 'w'), separators=(',', ':')); print('striech', len(F), 'stromov', len(S))
if __name__ == '__main__':
    a = sys.argv[1:]
    if a[0] == 'priprava': priprava(*a[1:4])
    elif a[0] == 'beh': beh(a[1], a[2], float(a[3]) if len(a) > 3 else 1e9)
    else: spoj(*a[1:3])
