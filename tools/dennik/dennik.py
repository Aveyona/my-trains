#!/usr/bin/env python3
"""Časy a krátke nadpisy verzií pre denník zmien hráčom (includes/dennik.php).

Texty zmien sú v includes/roadmap.php, tu sa k nim z gitu doplní, kedy verzia vznikla a jej krátky nadpis.
Spustenie pri vydaní, po pridaní riadka do roadmap.php:  python3 tools/dennik/dennik.py [cesta k hedlajner-my]
Verzie, ktoré v data/dennik.json už sú, sa nemenia (staré verzie do 0.25.0 sú len v histórii hedlajner-my).
Keď sa na nástroj zabudne, denník funguje ďalej: dátum zoberie z roadmap.php a nadpis z prvej vety.
"""
import datetime, json, os, re, subprocess, sys, zoneinfo
R = os.path.realpath(os.path.join(os.path.dirname(__file__), '../..'))
KAM = os.path.join(R, 'data/dennik.json')
Z = zoneinfo.ZoneInfo('Europe/Bratislava')
# nadpisy z gitu, ktoré hráčovi nič nepovedia
RUCNE = {
    '0.111.0': 'Okno chatu už nezakrýva hlášky',
    '0.483.0': 'Pomocné nástroje a opravené dátumy', '0.482.0': 'Oprava pomocných nástrojov', '0.480.0': 'Farby fasád Ponitrie a Kysuce',
    '0.497.0': 'Rýchlik so služobným vozňom', '0.496.0': 'Farby stien a striech hradov podľa fotografií', '0.332.0': 'Práca na poliach',
    '0.468.0': 'Plynulejší začiatok jazdy', '0.439.0': 'Krajina a trať sa kreslia rýchlejšie', '0.457.0': 'Voda a blízke domy sa kreslia rýchlejšie',
    '0.420.0': 'Kratšie prvé spustenie hry', '0.326.0': 'Oprava odmeny za misiu', '0.325.0': 'Kontrola cesty misie', '0.301.0': 'Spoľahlivejšie nahlasovanie nehôd',
    '0.20.0': 'Nová mapa a zastávky', '0.21.0': 'Mapa OpenStreetMap, koľaje, trasa a názvy staníc', '0.22.0': 'Nočný režim mapy', '0.22.1': 'Kláves S a koliesko brzdia od nuly', '0.22.2': 'Okrúhle + a – na mape', '0.24.0': 'Hala nad koľajami v stanici Poprad-Tatry',
    '0.565.0': 'Príchod nakladacieho stroja', '0.425.1': 'Oprava zoznamu zmien', '0.610.0': 'Hermes v chate, misie dňa a baňa Zlatá žila', '0.611.0': 'Krajší ľudia, podzemná železnica a plynulejšia hra',
    '1.0.1': 'Chôdza v staniciach a bezpečnejšie priecestia',
    '1.0.2': 'Záchranná elektráreň, lazníčky a plynulé úzke trate',
    '1.0.8': 'Skutočné areály v Mojom biznise, loď na Mare, rogalá a služobná zbraň',
    '1.0.11': 'Skutočné príbehy k misiám, ping vedľa FPS a sucho v tuneloch',
    '1.0.10': 'Silvestrovské ohňostroje po celej krajine',
    '1.0.9': 'Dvadsať nových areálov, pokuty od policajta a pohodlnejšie klávesy pri chôdzi',
    '1.0.7': 'Dopravný úrad a polícia, skutočné rušňové depá, nové areály a misie',
    '1.0.6': 'Pozemky pri trati, oceliarne v Košiciach, kúpaliská a nové misie',
    '1.0.5': 'Nové menu na mobile, taxík cez telefón a Môj biznis bez obmedzenia',
    '1.0.0': 'Prvá plná verzia hry',
    '0.619.0': 'Centrálna banka, letiská, obchod medzi hráčmi a misie v Handlovej',
    '0.618.0': 'Autom a taxíkom po Slovensku, parný výcvik a rozhlas podľa tabule',
    '0.617.0': 'Reštart misie, rebríček hráčov a skutočné hodiny na staniciach',
    '0.616.0': 'Banka, viac majiteľov podniku a časy podľa rušňa',
    '0.615.0': 'Vojenské misie pre dvoch a kanón pancierového vlaku',
    '0.614.0': 'Hra online ako cestujúci, pancierový vlak Hurban a misie v troch zlatých baniach a vo Zvolene',
    '0.613.0': 'Rádio v kabíne, spoločná ruleta, priemyselné podniky a inštruktor vo výcviku',
    '0.612.0': 'Domáca stanica, Príbehy staníc, noviny a výjazd z depa',
}
# tajný kód hráčom neukazujeme: verzia s takým nadpisom sa do údajov nezapíše (vety vynecháva MYTN_DENNIK_NIE v includes/dennik.php)
TAJNE = re.compile(r'\b666\b|cheat', re.I)

def git(repo, *a):
    return subprocess.run(['git', '-C', repo, *a], capture_output=True, text=True, check=True).stdout

def historia(repo, subor):
    """verzia => (čas, predmet commitu vydania); bez takého commitu čas prvého commitu, ktorý verziu nastavil"""
    o, kto = {}, None
    for l in git(repo, 'log', '--reverse', '-c', '--format=%x01%aI|%s', '-p', '-GMYTN_VERSION', 'HEAD', '--', subor).split('\n'):
        if l.startswith('\x01'): kto = tuple(l[1:].split('|', 1))
        else:
            m = re.match(r"\++\s*(?:const|define).*MYTN_VERSION.*?'(\d[\d.]*)'", l)
            if m: o.setdefault(m[1], (kto[0], ''))
    for l in git(repo, 'log', '--reverse', '--format=%aI|%s', 'HEAD').split('\n'):
        m = re.match(r'([^|]+)\|(?:Zlúčenie[^,]*, )?My Trains (\d+\.\d+\.\d+): (.*)', l)
        if m and m[2] in o and 'prevzat' not in m[3]: o[m[2]] = (m[1], m[3])
    return o

def z_textu(t):
    """prvá veta alebo jej začiatok, najviac asi 80 znakov"""
    v = re.split(r'(?<=[.!?])\s+(?=[A-ZÁ-Ž0-9])', t)[0].rstrip('.')
    if len(v) > 80 and ': ' in v[14:80]: v = v[:v.index(': ', 14)]
    if len(v) > 80: v = re.sub(r'[\s,;:(]+\S*$', '', v[:80]) + '…'
    return v

def main():
    c = json.loads(subprocess.run(['php', '-r', 'define("ABSPATH",1); require $argv[1]; echo json_encode(mytn_changelog());', os.path.join(R, 'includes/roadmap.php')], capture_output=True, text=True, check=True).stdout)
    g = historia(R, 'my-trains.php')
    if len(sys.argv) > 1:
        for v, q in historia(sys.argv[1], 'plugins/my-trains/my-trains.php').items():
            if v not in g: g[v] = q
    try: o = json.load(open(KAM, encoding='utf-8'))
    except FileNotFoundError: o = {}
    o = {v: q for v, q in o.items() if not TAJNE.search(q[1])}
    for v, d, t in c:
        if v in o and o[v][0]: continue
        cas, s = g.get(v, (None, ''))
        # skratky, nadpisy bez diakritiky a nič nehovoriace nadpisy nahradí začiatok textu
        if len(s) < 14 or re.match(r'^(prerobené )?vozne |^vozne\d', s) or (len(s) > 25 and s.isascii()): s = z_textu(t)
        s = RUCNE.get(v, s); s = s[:1].upper() + s[1:]
        if TAJNE.search(s): continue
        if cas: cas = datetime.datetime.fromisoformat(cas).astimezone(Z).strftime('%Y-%m-%d %H:%M')
        o[v] = [cas or '', s]  # nevydaná verzia dostane čas, keď bude v gite
    k = sorted(o, key=lambda v: tuple(map(int, v.split('.'))), reverse=True)
    open(KAM, 'w', encoding='utf-8').write('{\n' + ',\n'.join(json.dumps(v) + ': ' + json.dumps(o[v], ensure_ascii=False) for v in k) + '\n}\n')
    print(len(o), 'verzií, bez času:', [v for v in k if not o[v][0]])
    for a, b in zip(k, k[1:]):
        if o[a][0] and o[b][0] and o[a][0][:10] < o[b][0][:10]: print('poradie dátumov', a, o[a][0], b, o[b][0])

main()
