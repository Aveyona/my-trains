#!/usr/bin/env python3
"""Databáza na vyhľadávanie: každý označený objekt OSM v krajine (druh, názov, poloha, značky), železnice aj s tvarom. Použitie: hladaj.py <priečinok verzie>"""
import json, math, os, sqlite3, struct, subprocess, sys, unicodedata, zlib
import osmium
D = sys.argv[1]; pbf = D + '/krajina.pbf'; db = D + '/hladaj.db'
subprocess.run(['vyrez', D + '/osm.pbf', pbf, D + '/krajina.poly'], check=True)
fold = lambda t: ''.join(c for c in unicodedata.normalize('NFD', t) if not unicodedata.combining(c)).lower()
# druh objektu: prvá značka, ktorá sa nájde
KLUCE = ['railway', 'public_transport', 'place', 'boundary', 'building', 'highway', 'waterway', 'aeroway', 'aerialway', 'amenity', 'shop', 'tourism', 'historic', 'leisure', 'man_made', 'office', 'craft', 'power', 'barrier', 'natural', 'landuse', 'route', 'emergency', 'addr:housenumber']
if os.path.exists(db): os.remove(db)
c = sqlite3.connect(db); c.executescript("""PRAGMA journal_mode=OFF; PRAGMA synchronous=OFF; PRAGMA page_size=8192; PRAGMA cache_size=-120000;
CREATE TABLE druhy(id INTEGER PRIMARY KEY, k TEXT, v TEXT, n INTEGER DEFAULT 0, km REAL DEFAULT 0, UNIQUE(k,v));
CREATE TABLE o(id INTEGER PRIMARY KEY, t TEXT, osm INTEGER, d INTEGER, nazov TEXT, y REAL, x REAL, m REAL, zn BLOB);
CREATE TABLE tvar(id INTEGER PRIMARY KEY, b BLOB);
CREATE VIRTUAL TABLE pole USING rtree_i32(id,x0,x1,y0,y1);
CREATE VIRTUAL TABLE hl USING fts5(f, content='', tokenize='unicode61', prefix='2 3 4');""")
Dr, st = {}, {'i': 0}; O, R, F, T = [], [], [], []
def dr(k, v):
    q = Dr.get((k, v))
    if not q: q = Dr[(k, v)] = [len(Dr) + 1, 0, 0.0]
    return q
def uloz():
    c.executemany('INSERT INTO o VALUES(?,?,?,?,?,?,?,?,?)', O); c.executemany('INSERT INTO pole VALUES(?,?,?,?,?)', R); c.executemany('INSERT INTO hl(rowid,f) VALUES(?,?)', F); c.executemany('INSERT INTO tvar VALUES(?,?)', T)
    for L in (O, R, F, T): L.clear()
def pridaj(t, osm, tags, P):
    k = next((q for q in KLUCE if q in tags), None)
    if not k and 'name' not in tags: return
    k = k or 'name'; v = tags[k] if k not in ('name', 'addr:housenumber') else ''; xs = [p[0] for p in P]; ys = [p[1] for p in P]; x0, x1, y0, y1 = min(xs), max(xs), min(ys), max(ys); m = 0.0
    for a, b in zip(P, P[1:]): m += math.hypot((b[0] - a[0]) * 111320 * math.cos(math.radians(a[1])), (b[1] - a[1]) * 110574)
    q = dr(k, v[:60]); q[1] += 1; q[2] += m / 1000; st['i'] += 1; i = st['i']; nm = tags.get('name') or tags.get('ref') or ''
    O.append((i, t, osm, q[0], nm, round((y0 + y1) / 2, 7), round((x0 + x1) / 2, 7), round(m, 1), zlib.compress(json.dumps(tags, ensure_ascii=False, separators=(',', ':')).encode(), 6)))
    R.append((i, int(x0 * 1e7), int(x1 * 1e7), int(y0 * 1e7), int(y1 * 1e7)))
    f = ' '.join(tags[z] for z in ('name', 'alt_name', 'old_name', 'name:sk', 'ref', 'operator', 'addr:street', 'addr:conscriptionnumber', 'addr:streetnumber', 'addr:housenumber', 'addr:city', 'addr:place') if z in tags)
    if f: F.append((i, fold(f)))
    if k == 'railway' or (k == 'public_transport' and len(P) > 1): T.append((i, struct.pack(f'<{len(P) * 2}i', *(int(w * 1e7) for p in P for w in p))))
    if len(O) >= 20000: uloz()
idx = 'sparse_file_array,' + D + '/uzly.tmp'
for o in osmium.FileProcessor(pbf).with_locations(idx).with_filter(osmium.filter.EmptyTagFilter()):
    tags = {t.k: t.v for t in o.tags}
    if o.is_node(): pridaj('n', o.id, tags, [(o.lon, o.lat)])
    elif o.is_way():
        P = [(n.lon, n.lat) for n in o.nodes if n.location.valid()]
        if P: pridaj('w', o.id, tags, P)
# relácie: poloha z členov, ktoré už v databáze sú
uloz(); c.execute('CREATE INDEX o_osm ON o(osm,t)')
for o in osmium.FileProcessor(pbf, osmium.osm.RELATION).with_filter(osmium.filter.EmptyTagFilter()):
    if not o.is_relation(): continue
    tags = {t.k: t.v for t in o.tags}; P = []
    for m in list(o.members)[:400]:
        q = c.execute('SELECT p.x0,p.x1,p.y0,p.y1 FROM o JOIN pole p ON p.id=o.id WHERE o.osm=? AND o.t=?', (m.ref, m.type)).fetchone()
        if q: P += [(q[0] / 1e7, q[2] / 1e7), (q[1] / 1e7, q[3] / 1e7)]
    if P: pridaj('r', o.id, tags, [(min(p[0] for p in P), min(p[1] for p in P)), (max(p[0] for p in P), max(p[1] for p in P))])
uloz(); c.executemany('INSERT INTO druhy VALUES(?,?,?,?,?)', [(q[0], k, v, q[1], round(q[2], 1)) for (k, v), q in Dr.items()])
c.executescript("INSERT INTO hl(hl) VALUES('optimize'); CREATE INDEX o_d ON o(d); ANALYZE;"); c.commit(); c.close()
for f in (D + '/uzly.tmp', pbf):
    if os.path.exists(f): os.remove(f)
print('objektov', st['i'], 'druhov', len(Dr))
