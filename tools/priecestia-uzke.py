#!/usr/bin/env python3
"""Opravy priecestí na úzkorozchodných tratiach, spustiť po každom behu tools/uzkorozchodne.py (--chz aj --kor): python3 -I tools/priecestia-uzke.py
Prepisuje len assets/siet/chz_*, kor_*: miestne cesty majú výstražný kríž bez svetiel (svetlá ostávajú na cestách tretej triedy a väčších, je to odhad),
vynechá priecestia, kde cesta z mapy koľaj nepretína, opraví smer cesty a skráti nástupište, ktoré by stálo v ceste. Potom zmeniť „uprava“ v index.json a spustiť tools/zastavenia.mjs.
Miesta sú [hrana, približná poloha v stotisícinách]; keď sa trať vyrobí nanovo a poloha sedí na 600, oprava platí."""
import glob, os, json
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'siet')
PREC = [(25204, 50438), (25205, 27658)]            # Liptovská Osada: cesta končí popri koľaji, cez koľaj vedie až o 20 m ďalej
SMER = {(25123, 11191): (1.0, 0.0)}                # Čierny Balog, stred obce: cesta ide cez koľaj priamo na most
NAST = [(933, 196437530, 487335770, 10)]           # Vydrovo – Koliba: prvých 5 párov bodov nástupišťa ležalo v ceste [stanica, priecestie, počet bodov]
je = lambda x, L: next((q for q in L if q[0] == x[0] and abs(q[1] - x[1]) < 600), None)
n = [0, 0, 0, 0]
for f in sorted(glob.glob(D + '/chz_*.json') + glob.glob(D + '/kor_*.json')):
    d = json.load(open(f)); X = []
    for x in d['x']:
        if je(x, PREC): n[0] += 1; continue
        k = je(x, SMER)
        if k and tuple(x[2:4]) != SMER[k]: x[2:4] = SMER[k]; n[1] += 1
        if x[4] < 6.5 and not x[5] and not x[6] and len(x) < 8: x.append(1); n[2] += 1
        X.append(x)
    d['x'] = X
    for p in d['pl']:
        for s, lo, la, k in NAST:
            if p['s'] != s or not lo - 2000 < p['p'][0] < lo - 500 or abs(p['p'][1] - la) > 1500: continue  # už skrátené začína za cestou
            v = p['p']; z = [sum(v[0:2 * k + 2:2]), sum(v[1:2 * k + 2:2])]; p['p'] = z + v[2 * k + 2:]; n[3] += 1
    json.dump(d, open(f, 'w'), separators=(',', ':'), ensure_ascii=False)
print('vynechané %d, smer %d, výstražný kríž %d, nástupište %d' % tuple(n))
