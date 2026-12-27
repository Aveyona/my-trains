#!/usr/bin/env python3
"""Súhrn pripravenej verzie pre administráciu (info.json). Použitie: suhrn.py <krajina> <priečinok verzie>"""
import json, os, sqlite3, sys, time
K, D = sys.argv[1:3]; q = json.load(open(os.path.dirname(os.path.abspath(__file__)) + '/krajiny.json'))[K]; c = sqlite3.connect(D + '/hladaj.db')
S = lambda w, p=(): c.execute('SELECT coalesce(sum(n),0), coalesce(sum(km),0) FROM druhy WHERE ' + w, p).fetchone()
f = lambda *n: sum(os.path.getsize(D + '/' + x) for x in os.listdir(D) if x.startswith(n))
info = {'krajina': K, 'nazov': q['nazov'], 'verzia': os.path.basename(D), 'udaje': open(D + '/osm.cas').read().strip() if os.path.exists(D + '/osm.cas') else '', 'hotove': int(time.time()),
  'velkost': {'osm': f('osm.pbf'), 'mapa': f('mapa.'), 'vysky': f('vysky-'), 'hladaj': f('hladaj.db')},
  'pocty': {'objekty': S('1')[0], 'budovy': S("k='building'")[0], 'cesty_km': round(S("k='highway'")[1]), 'kolaje_km': round(S("k='railway' AND v='rail'")[1], 1), 'stanice': S("k='railway' AND v='station'")[0], 'zastavky': S("k='railway' AND v='halt'")[0], 'vyhybky': S("k='railway' AND v='switch'")[0], 'navestidla': S("k='railway' AND v='signal'")[0], 'priecestia': S("k='railway' AND v='level_crossing'")[0], 'obce': S("k='place' AND v IN ('city','town','village')")[0]}}
json.dump(info, open(D + '/info.json', 'w'), ensure_ascii=False, indent=1); print(info['pocty'])
