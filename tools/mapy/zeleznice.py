#!/usr/bin/env python3
"""Vyberie zo skladu všetko o železnici pre tools/siet-obnova.py. V kontajneri mapy-dielna: zeleznice.py <priečinok verzie> <výstup.json.gz>
Výstup: { cas, n: {id: [lon*1e7, lat*1e7, značky]}, w: [[id, [uzly], značky]] } – koľaje, nástupištia, staničné budovy, stanice, návestidlá a cesty cez priecestia."""
import gzip, json, sys
import osmium
from osmium.filter import KeyFilter
D, O = sys.argv[1:3]; pbf = D + '/osm.pbf'; W, need, NT = [], set(), {}
for n in osmium.FileProcessor(pbf, osmium.osm.NODE).with_filter(KeyFilter('railway')): NT[n.id] = {t.k: t.v for t in n.tags}
xr = {i for i, t in NT.items() if t['railway'] == 'level_crossing'}; print('bodov', len(NT), 'priecestí', len(xr), flush=True)
for w in osmium.FileProcessor(pbf, osmium.osm.WAY).with_filter(KeyFilter('railway', 'highway', 'building')):
    t = w.tags; r = 'railway' in t or t.get('building') == 'train_station'
    if not r and 'highway' not in t: continue
    nd = [x.ref for x in w.nodes]
    if r or any(i in xr for i in nd): W.append([w.id, nd, {k.k: k.v for k in t}]); need.update(nd)
need |= set(NT); print('ciest', len(W), 'uzlov', len(need), flush=True); N = {}
for n in osmium.FileProcessor(pbf, osmium.osm.NODE):
    if n.id in need: N[n.id] = [round(n.location.lon * 1e7), round(n.location.lat * 1e7), NT.get(n.id, {})]
json.dump({'cas': open(D + '/osm.cas').read().strip(), 'n': N, 'w': W}, gzip.open(O, 'wt', encoding='utf8', compresslevel=6), ensure_ascii=False, separators=(',', ':')); print('hotovo', len(N))
