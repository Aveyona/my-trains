#!/usr/bin/env python3
"""Hrady pri trati: src/modely/stavby/udaje-hrady.js z pôdorysov OpenStreetMap a výšok terénu z mapterhorn.com.

Použitie: python3 tools/hrady.py <pracovný priečinok>
  Chýbajúce údaje si stiahne z overpass.freemap.sk. Výšky veží, tvary striech a farby sú podľa fotografií v tabuľke HRADY.
Časť hradu: (tvar, čo, vlastnosti). Čo = koniec čísla prvku v mape alebo vlastné body v metroch od stredu (východ, juh).
  b budova: T výška hornej hrany v m n. m. alebo h nad terénom, s strecha (0 plochá, 1 valba, 2 ihlan alebo kužeľ, 3 sedlo), v výška strechy, o presah, c stena, r strecha, w rady okien, z cimburie, g drevená galéria, a pás pod atikou
  Odtiene farieb jednotlivých hradov sú v src/modely/stavby/farby-hradov.js.
  m múr po čiare: T alebo h, j rozoklanosť koruny, t hrúbka, w otvory, z cimburie, od/po body čiary; r pás múru, ktorý má v mape vlastný obrys
"""
import json, math, os, random, subprocess, sys
import cv2, numpy as np
W = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else '/tmp/hrady'; os.makedirs(W, exist_ok=True); OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../src/modely/stavby/udaje-hrady.js'); D = {}
def tile(x, y, z):
    if (z, x, y) not in D:
        f = f'{W}/d_{z}_{x}_{y}.webp'
        if not os.path.exists(f): subprocess.run(['curl', '-fsS', '-m', '60', '--retry', '3', '-o', f, f'https://tiles.mapterhorn.com/{z}/{x}/{y}.webp'])
        a = cv2.imread(f) if os.path.exists(f) else None; D[z, x, y] = None if a is None else a[..., 2].astype(np.float32) * 256 + a[..., 1] + a[..., 0].astype(np.float32) / 256 - 32768
    return D[z, x, y]
def vyska(la, lo, z=13):
    n = 2 ** z; X = (lo + 180) / 360 * n; Y = (1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * n; t = tile(int(X), int(Y), z)
    if t is None: return vyska(la, lo, z - 1)
    S = t.shape[0]; u = X % 1 * S - .5; v = Y % 1 * S - .5; i = min(S - 2, max(0, int(u))); j = min(S - 2, max(0, int(v))); a = min(1, max(0, u - i)); b = min(1, max(0, v - j))
    return float((t[j, i] * (1 - a) + t[j, i + 1] * a) * (1 - b) + (t[j + 1, i] * (1 - a) + t[j + 1, i + 1] * a) * b)
KA, PI, BI, SV, HN, TR, RU = 0, 1, 2, 3, 4, 5, 6  # steny: kameň, piesková omietka, biela omietka, svetlý kameň, hnedastá omietka, travertín, ružovkastý kameň
SI, TA, CE, ME, MO, HC = 0, 1, 2, 3, 4, 5  # strechy: hnedý šindeľ, tmavý šindeľ, červená, medená, modrosivá, hnedočervená
HRADY = {
 'likava': dict(nazov='Likavský hrad', p=(49.10524, 19.31215), r=95, dom=7000, svah=(14, .02), casti=[
  ('m', '4950', dict(T=656, j=2.2, t=1.6, c=SV, w=3, okno=(3.5, -40, 60, 40))), ('m', '4950', dict(h=6.5, j=1.2, t=1.4, c=KA, okno=(-60, -40, 3.5, 60))),
  ('m', '4763', dict(T=654, j=2, t=1.4, c=SV, w=3)), ('m', '4764', dict(T=652, j=2, t=1.4, c=SV)), ('m', '4765', dict(T=655, j=2.5, t=1.5, c=SV, w=2)), ('m', '4778', dict(T=656, j=2.5, t=1.2, c=SV, w=2)), ('m', '4775', dict(T=657, j=2, t=1.2, c=SV, w=2)), ('m', '4779', dict(T=649, j=2, t=1.4, c=KA, w=1)), ('m', '4781', dict(h=8, j=1.5, t=1.4, c=KA)), ('m', '4780', dict(h=9, j=1.5, t=1.4, c=KA)), ('m', '4766', dict(h=7, j=1, t=1.2, c=KA)), ('m', '4767', dict(h=6, j=1, t=1.2, c=KA)), ('m', '4776', dict(h=5, j=.8, t=1.4, c=KA)),
  ('b', [(-32.6, -25), (-22.3, -28.7), (-19.3, -14.4), (-30.2, -11.6)], dict(T=634, c=SV, w=3, z=0))]),
 'strecno': dict(nazov='Hrad Strečno', p=(49.17457, 18.86214), r=75, dom=7000, svah=(16, .018), casti=[
  ('b', [(3.5, -30.9), (17, -36.5), (30.7, -40.8), (32.6, -34), (30, -24), (24, -10.5), (13, -14.5), (-.7, -23.2)], dict(T=474, c=SV, w=4)),
  ('b', [(24, -10.5), (30, -24), (13, -14.5), (-.7, -23.2), (-8.2, -7.1), (8, -1)], dict(T=467, c=SV, w=3)),
  ('m', '532055', dict(T=463, j=1.6, t=1.5, c=SV, w=1)), ('m', '927868', dict(h=6, j=.8, t=1.2, c=SV)), ('m', '328602', dict(h=6, j=.8, t=1.2, c=SV)), ('m', '686391', dict(h=4, j=.4, t=1, c=SV)), ('m', '686392', dict(h=4, j=.4, t=1, c=SV)), ('m', '872107', dict(h=6, j=1.2, t=1, c=SV)), ('b', '328603', dict(h=9, c=SV, w=1))]),
 'trencin': dict(nazov='Trenčiansky hrad', p=(48.8943, 18.0446), r=170, dom=9000, zvysok=('115611', '5873', '5874', '1165466', '14858590', '57773949'), svah=(14, .012), stromy=[(60, -65, 18, .8), (70, -50, 18, .75), (52, -80, 3, .8), (38, -30, 2, .8), (78, -75, 3, .75), (44, -95, 18, .8), (88, -40, 2, .7), (35, -120, 3, .8), (48, -125, 18, .7)], casti=[
  ('b', '611243', dict(T=341, c=PI, s=2, v=8, g=1, w=1)), ('b', '611296', dict(T=328, c=PI, w=4, a=1)), ('b', '611231', dict(T=328, c=PI, w=4, a=1)), ('b', '611260', dict(T=320, c=PI, w=2, a=1)), ('b', '611213', dict(T=319, c=PI, s=1, v=9, r=TA, w=4, o=.5)), ('b', '466435', dict(T=318, c=PI, w=3, a=1)), ('b', '611287', dict(T=321, c=PI, w=3, a=1)), ('b', '466434', dict(T=322, c=PI, w=2)),
  ('b', '7416192', dict(T=313, c=KA, w=1)), ('b', '611270', dict(h=9, c=PI, w=1, s=1, v=3, r=TA)), ('b', '611298', dict(h=.8, c=KA)), ('b', '353606', dict(T=291, c=PI, s=1, v=6, r=TA, w=2, o=.5)), ('b', '611225', dict(T=287, c=PI, s=2, v=5, w=2, o=.7)), ('b', '611293', dict(T=279, c=PI, s=2, v=7, w=1, o=.8)), ('b', '611284', dict(T=277, c=PI, s=2, v=9, w=1, o=.8)), ('b', '611285', dict(h=8, c=KA, s=2, v=5, o=.6)),
  ('b', '323549', dict(T=271, c=PI, s=2, v=6, w=2, o=.7)), ('b', '342869', dict(h=8, c=PI, s=2, v=4, o=.6)), ('b', '611241', dict(h=9, c=PI, s=2, v=3.5, o=.5)), ('b', '611215', dict(h=8, c=PI, s=1, v=4, o=.5)), ('b', '611209', dict(h=7, c=PI, s=1, v=5, o=.5)), ('b', '611214', dict(h=8, c=KA)), ('b', '481808', dict(h=7, c=PI, s=2, v=3, o=.4)), ('b', '611216', dict(h=6, c=PI)), ('b', '611280', dict(h=5, c=PI, s=2, v=3)),
  ('r', '611275', dict(h=11, c=KA)), ('r', '611250', dict(h=9, c=PI, a=0)), ('r', '323548', dict(h=6, c=KA, z=1)), ('r', '611237', dict(h=6, c=KA, z=1))]),
 'orava': dict(nazov='Oravský hrad', p=(49.26207, 19.35886), r=125, dom=8000, zvysok=('54292098', '54293538', '115591444'), svah=(66, .03), casti=[
  ('b', '242409', dict(T=603, pod=16, sk=8, c=HN, s=1, v=5, r=SI, w=2, o=.8)), ('b', '920991', dict(T=613, pod=20, sk=8, c=HN, s=2, v=5, o=.5)), ('b', '920990', dict(T=613, pod=14, sk=4.5, c=HN, s=1, v=4, o=.7, w=1)), ('b', '920989', dict(T=616, pod=16, sk=4.5, c=HN, s=1, v=4, o=.8, w=1)),
  ('b', '242418', dict(T=584, c=HN, s=1, v=6, w=3, o=.6)), ('b', '920987', dict(T=590, c=HN, s=2, v=9, w=3, o=.7)), ('b', '242411', dict(T=582, c=HN, s=1, v=5, w=2, o=.6)), ('b', '920988', dict(T=568, c=HN, s=2, v=14, w=2, o=.8)), ('b', '591437', dict(T=568, c=HN, s=2, v=8, w=1, o=.7)), ('b', '242412', dict(T=559, c=PI, s=1, v=5, w=2, o=.6)), ('b', '242402', dict(T=558, c=PI, s=1, v=5, w=2, o=.6)), ('b', '591443', dict(T=546, c=HN, s=2, v=6, w=1, o=.6)),
  ('b', '242410', dict(T=554, c=PI, s=1, v=6, w=1, o=.5)), ('b', '591438', dict(T=551, c=HN, s=2, v=11, w=1, o=.8)), ('b', '591441', dict(T=549, c=PI, s=1, v=4, w=1, o=.5)), ('b', '920985', dict(T=555, c=HN, s=2, v=10, w=1, o=.8)), ('b', '920986', dict(h=5, c=HN, s=2, v=4, o=.6)), ('b', '935385', dict(h=5, c=HN)), ('b', [(-12.5, 46), (-10.5, 46), (-10.5, 48), (-12.5, 48)], dict(T=563, c=HN, s=2, v=7, o=.4)), ('r', '935382', dict(h=6, c=KA)), ('m', '997852', dict(h=4, t=1, c=HN, okno=(-60, -20, 90, 160)))]),
 'povazsky': dict(nazov='Považský hrad', p=(49.14548, 18.45806), r=55, dom=7000, svah=(16, .02), casti=[
  ('m', '885_0o', dict(h=8, j=1.8, t=1.3, c=KA, w=1)), ('m', '885_1i', dict(h=9, j=2.6, t=1.1, c=KA, w=2)),
  ('m', [(-3, -12), (13, -6.6), (16.5, -14), (15.5, -20.8), (10, -23), (3.5, -20), (-3, -12)], dict(T=449, j=2.6, t=1.5, c=KA, w=3)), ('m', [(35.8, -11.6), (41.5, -9.2), (38, -2), (33, -5), (35.8, -11.6)], dict(T=446, j=3, t=1.4, c=KA, w=2)), ('m', [(-7, 9.6), (11.5, 7.3), (10, 17), (-10, 17), (-7, 9.6)], dict(T=446, j=2.6, t=1.3, c=KA, w=2))]),
 'budatin': dict(nazov='Budatínsky zámok', p=(49.23629, 18.73483), r=60, dom=4000, casti=[
  ('b', '329163', dict(T=353, c=BI, s=2, v=5.5, r=TA, w=3, o=.9)), ('b', [(-38.8, 6.3), (-41, 15.2), (-24.5, 19.5), (-23.1, 14.5), (-17.3, 10.5), (-19, 2.5), (-36, 3)], dict(T=342, c=BI, s=1, v=5.5, r=CE, w=2, o=.6)), ('b', [(-17.3, 10.5), (-2, 12.4), (-.4, 11), (2.2, -1.3), (-19, .5)], dict(T=339.5, c=BI, s=1, v=5, r=CE, w=2, o=.6)), ('b', [(2.2, -1.3), (5.8, 0), (.2, 19.1), (-2, 12.4), (-.4, 11)], dict(T=338, c=BI, s=1, v=3, r=CE, w=2, o=.4)),
  ('b', [(5.8, 0), (13, -9.8), (17.4, -.4), (11, 18), (8, 19.8), (.2, 19.1)], dict(T=341, c=BI, s=1, v=5, r=CE, w=2, o=.6)), ('b', [(-22.5, -10.8), (.1, -10.1), (2.4, -9.7), (9.3, -5.8), (5.8, 0), (2.2, -1.3), (-19, .5), (-24.7, -5)], dict(T=338.5, c=BI, s=1, v=4, r=CE, w=2, o=.6)), ('b', [(-32.6, 15), (-29.2, 15), (-29.2, 18.6), (-32.6, 18.6)], dict(T=343, c=BI, s=2, v=4, r=CE, o=.3)),
  ('b', '625754', dict(h=5, c=BI, s=1, v=2.6, r=CE, w=1, o=.5)), ('b', [(-19.6, -40), (-10.8, -39), (-12.3, -28.2), (-21.9, -29.3)], dict(h=10.5, c=BI, s=2, v=3.6, r=CE, w=2, o=.7)), ('b', '397815', dict(h=5.5, c=BI, s=2, v=5, r=CE, w=1, o=.6)), ('b', [(-53.6, -31.6), (-50.6, -31.6), (-50.6, -28.6), (-53.6, -28.6)], dict(T=343.5, c=PI, s=2, v=2, r=CE, o=.3)),
  ('b', [(-41.4, 17.4), (-43.9, 20.2), (-33, 24.2), (-31.6, 20), (-22, 20.6), (8.8, 27.8), (13.6, 24.2), (8, 19.8), (-2, 19.2), (-24.5, 19.5)], dict(h=2.6, c=KA)), ('m', '625757', dict(h=2.5, c=KA, t=.6)), ('r', '625762', dict(h=2, c=KA)), ('b', '625755', dict(h=4, c=BI, s=2, v=3, r=CE, o=.3))]),
 'zvolen': dict(nazov='Zvolenský zámok', p=(48.57292, 19.12737), r=62, dom=4000, zvysok=('1156172',), casti=[
  ('b', '079_0o', dict(T=318, c=PI, w=4, z=1, dvor='079_1i')), *[('b', [(x + 2.2 * math.cos(a * math.pi / 5), y + 2.2 * math.sin(a * math.pi / 5)) for a in range(10)], dict(T=320.5, pod=9, c=PI, s=2, v=5.5, w=1, o=.5)) for x, y in ((-32.7, -22.8), (32.4, -22.8), (32.4, 23.8), (-32.7, 23.8))],
  ('b', '617194', dict(T=314, c=PI, s=1, v=5, r=SI, w=2, o=.4)), ('b', '617199', dict(T=306, c=BI, s=1, v=4.5, r=TA, w=2, o=.5)), ('b', '617204', dict(h=8, c=BI, s=2, v=5, r=SI, w=1, o=.5)), ('b', '617207', dict(h=7, c=PI, s=2, v=5, w=1, o=.5)), ('b', '617196', dict(h=9, c=KA, s=2, v=4, w=1, o=.4)), ('b', '617195', dict(h=11, c=KA, s=2, v=4, w=1, o=.4)), ('b', '617198', dict(h=8, c=KA, s=2, v=4, w=1, o=.4)), ('b', '617197', dict(h=5, c=BI, s=1, v=1.6, r=SI, o=.3)), ('b', '617202', dict(h=5, c=BI, s=1, v=1.6, r=SI, o=.3))]),
 'spis': dict(nazov='Spišský hrad', p=(48.9997, 20.7677), r=330, dom=12000, zvysok=('1126726', '6588623', '155984122', '155984123', '155986058', '155986059', '155987000', '1559879120', '110770554', '110899320'), casti=[
  ('b', '851572', dict(T=656, c=TR, w=2, j=1)), ('m', '672671', dict(T=647, j=1.6, t=1.4, c=TR, w=3)), ('m', '672638', dict(T=645, j=.8, t=1.1, c=TR, w=1)), ('m', '860598', dict(T=644, j=2, t=1.2, c=TR, w=2)), ('m', '860597', dict(T=641, j=1.4, t=1.2, c=TR, w=2)), ('m', '0017342', dict(T=643, j=1.2, t=1.2, c=TR, w=2)), ('m', '860581', dict(h=12, j=1.2, t=1.2, c=TR, w=2)), ('m', '860582', dict(h=12, j=1.2, t=1.2, c=TR, w=2)), ('b', '860587', dict(T=640, c=TR, w=1)),
  ('b', '672636', dict(h=9, c=TR, w=1)), ('b', '672665', dict(h=9, c=TR, w=1)), ('b', '672676', dict(h=9, c=TR, w=1)), ('b', '672674', dict(h=1, c=TR)), ('b', '841228', dict(h=9, c=TR, w=1)), ('b', '841229', dict(h=9, c=TR, w=1)), ('b', '841227', dict(h=9, c=TR, w=1)), ('r', '672639', dict(h=5, c=TR)),
  *[('r', i, dict(h=8.5, j=.9, c=TR)) for i in ('860585', '860591', '860592', '860583', '860590', '860588', '672677')]]),
 'bratislava': dict(nazov='Bratislavský hrad', p=(48.1424, 17.1002), r=200, dom=9000, mur=(4, 0), zvysok=('115596628', '115596629', '115596631', '115596635', '115596643', '1549987659', '1549987660'), casti=[
  *[('b', i, dict(T=223, c=BI, s=3, v=4.6, r=HC, w=4, o=.5)) for i in ('267972', '267974', '267978', '267981')], *[('b', i, dict(T=225, c=BI, w=4)) for i in ('267969', '267970', '267971', '267973')],
  ('b', '267976', dict(T=231, c=BI, s=2, v=6, r=HC, w=2, o=.5)), ('b', '267977', dict(T=235, c=BI, s=2, v=6.5, r=HC, w=2, o=.5)), ('b', '267979', dict(T=231, c=BI, s=2, v=6, r=HC, w=2, o=.5)), ('b', '267980', dict(T=231, c=BI, s=2, v=6, r=HC, w=2, o=.5)),
  ('b', '605106', dict(h=4.5, c=BI, s=1, v=2, r=HC, w=1, o=.4)), ('b', '605108', dict(h=8, c=BI, s=1, v=5.5, r=HC, w=2, o=.5)), ('b', '596648', dict(h=7, c=BI, s=1, v=3.6, r=HC, w=2, o=.4)), ('b', '596652', dict(h=7, c=BI, s=1, v=3.6, r=HC, w=2, o=.4))]),
 'bojnice': dict(nazov='Bojnický zámok', p=(48.77989, 18.57775), r=130, dom=9000, stromy=[(-10, -26, 18, .55), (4, -28, 4, .8), (-26, -20, 4, .8)], casti=[
  ('b', '702102', dict(T=341, c=RU, s=2, v=8, r=ME, w=3, o=.7)), ('b', '009508', dict(T=346, pod=8, c=RU, s=2, v=14, r=ME, w=1, o=.6)), ('b', '702105', dict(T=335, c=RU, s=2, v=8, r=ME, w=3, o=.7)), ('b', '009507', dict(T=340, pod=8, c=RU, s=2, v=11, r=ME, w=1, o=.6)),
  ('b', '009510', dict(T=333, c=RU, s=1, v=10, r=ME, w=4, o=.5)), ('b', '009509', dict(T=331, c=RU, s=1, v=8, r=ME, w=3, o=.5)), ('m', '378610', dict(T=330, t=1.4, c=RU, w=1)), ('b', '009511', dict(T=326, c=RU, s=1, v=8, r=ME, w=3, o=.5)), ('b', '009512', dict(T=321, c=RU, w=1, z=1)),
  ('b', '702111', dict(T=325, c=RU, w=2, z=1)), ('b', '702110', dict(T=322, c=RU, w=2, z=1)), ('b', '702109', dict(T=318, c=RU, z=1)), ('b', '702107', dict(T=321, c=RU, s=1, v=4, r=ME, w=1, o=.4)), ('b', '702106', dict(T=327, c=RU, s=3, v=10, r=TA, w=2, o=.4)), ('b', [(15.5, 41), (17.5, 41), (17.5, 43), (15.5, 43)], dict(T=337, pod=6, c=RU, s=2, v=11, r=TA, o=.2)),
  ('b', '261708', dict(T=321, c=RU, s=3, v=5, r=CE, w=3, o=.5)), ('b', '261709', dict(T=322, c=RU, s=3, v=4, r=SI, w=3, o=.4)), ('b', '261710', dict(T=328, c=RU, s=2, v=9, r=CE, w=3, o=.6)), ('b', '261711', dict(T=323, c=RU, s=2, v=7, r=CE, w=2, o=.5)), ('b', '261712', dict(T=316, c=RU, s=1, v=5, r=CE, w=2, o=.5)), ('b', '261707', dict(T=328, c=RU, w=3, z=1)), ('b', '398819', dict(T=317, c=RU, w=1, z=1)), ('b', '398820', dict(T=327, c=RU, s=2, v=6, r=ME, w=3, o=.7))]),
 'beckov': dict(nazov='Hrad Beckov', p=(48.79069, 17.89855), r=130, dom=9000, zvysok=('11305916',), mur=(7, 1), cmur=SV, kruh=1, bralo=(-14, 6.5, 1.2), svah=(12, .012), casti=[
  ('b', '171407', dict(T=262, c=SV, w=2, z=1)), ('b', '171406', dict(T=266, c=SV, w=3)), ('m', '171404', dict(T=259, j=1.2, t=1.3, c=SV, w=2)), ('m', '171405', dict(T=258, j=1.6, t=1.3, c=SV, w=2)), ('b', '171411', dict(T=261, c=SV, w=2)), ('m', '171409', dict(T=250, j=1.2, t=1.6, c=SV, w=1)), ('m', '171410', dict(T=251, j=.6, t=1.8, c=SV, w=1)),
  ('m', '171412', dict(T=258, j=1, t=1.2, c=SV, w=1)), ('m', '171403', dict(T=256, j=1, t=1.2, c=SV, w=1)), ('m', '591664', dict(h=9, j=1, t=1.4, c=SV)), ('b', '171408', dict(h=9, c=SV, w=1)), ('r', '171402', dict(h=4, j=.6, c=SV)), ('m', '171413', dict(h=5, j=1, t=1, c=SV)), ('m', '171414', dict(h=5, j=1, t=1, c=SV)), ('m', '171415', dict(h=6, j=1, t=1, c=SV))]),
 'viglas': dict(nazov='Zámok Vígľaš', p=(48.55541, 19.2997), r=95, dom=6000, casti=[
  ('b', [(-3.2, -41.8), (51.5, -28.3), (47.6, -13.8), (-7.3, -27.2)], dict(T=381, c=BI, s=1, v=8, r=TA, w=2, o=.6)), ('b', [(-7.6, -26.5), (7.3, -22.8), (-9.2, 33), (-22, 23)], dict(T=381, c=BI, s=1, v=8, r=TA, w=2, o=.6)), ('b', [(38.3, -15.9), (53.4, -18.5), (35, 39), (21.5, 38.6)], dict(T=381, c=BI, s=1, v=8, r=TA, w=2, o=.6)), ('b', '832476', dict(T=378, c=BI, s=1, v=5, r=TA, w=1, o=.4)),
  ('b', [(20, -31), (22, -30.5), (21.5, -28.5), (19.5, -29)], dict(T=391, pod=5, c=PI, s=2, v=3, r=SI, o=.3)), ('b', '071419', dict(h=5, c=BI, s=1, v=2.5, r=TA, w=1, o=.3)), ('b', '771929', dict(h=5, c=BI, s=1, v=2.5, r=TA, w=1, o=.3)), ('b', '771910', dict(T=372, c=BI, w=2, z=1)), ('b', '273925', dict(T=370, c=BI, w=2, z=1)), ('b', '771925', dict(T=371, c=BI, w=1, z=1)),
  ('b', '771913', dict(h=4, c=BI)), ('b', '771935', dict(h=6, c=BI, s=2, v=5, r=TA, w=1, o=.5)), ('b', '771919', dict(h=6, c=BI, s=2, v=5, r=TA, w=1, o=.5)), *[('r', i, dict(h=5, c=KA)) for i in ('771926', '771936', '771920', '771931')]]),
 'filakovo': dict(nazov='Fiľakovský hrad', p=(48.27155, 19.8252), r=110, dom=6000, zvysok=('1146909', '1146910', '11108728'), mur=(4.5, 1.6), svah=(12, .015), casti=[
  ('b', [(-43, -7), (-32.5, -10.4), (-25, 1), (-31, 8), (-41, 3.5)], dict(T=222, c=KA, s=2, v=8, g=1, w=3)), ('m', '690969', dict(T=241, t=2, j=.6, c=KA, w=2)), ('m', '690965', dict(T=247, j=4, t=1.4, c=KA, w=1)), ('m', '691011', dict(T=246, j=3, t=1.4, c=KA, w=1)), ('m', '690970', dict(h=7, j=.6, t=1.4, c=KA, w=1)), ('m', '690999', dict(h=6, j=.5, t=1.4, c=KA, w=1))]),
 'lupca': dict(nazov='Ľupčiansky hrad', p=(48.77237, 19.28104), r=100, dom=7000, zvysok=('757793', '115590605'), mur=(5, 0), svah=(30, .014), casti=[
  ('b', [(-38, -10), (-36, -15), (-32, -17.5), (-29, -16), (-24, -20), (-21, -17), (-16, -21), (-11, -23), (-6.5, -21), (-4.5, -18), (-1, -17), (-.5, -13), (-2.5, -2), (-3, 3), (-8.5, 14), (-12, 20), (-18, 27), (-25, 32.5), (-29, 31), (-34.5, 20.5), (-36, 12), (-36, 8), (-32.5, -2), (-37, -5)], dict(T=469, c=BI, s=1, v=6, r=MO, w=3, o=.5)),
  ('b', [(-21, 9), (-7.5, 13), (-14.5, 24.5), (-25.5, 18)], dict(T=472, c=BI, s=2, v=7, r=MO, w=3, o=.5)), ('b', [(-27.5 + 1.7 * math.cos(a), 32 + 1.7 * math.sin(a)) for a in [i * math.pi / 4 for i in range(8)]], dict(T=470, pod=6, c=BI, s=2, v=6, r=MO, w=1, o=.3)),
  ('b', [(4.5, -9.4), (10.8, -20), (16.5, -17.5), (26.5, -33.8), (35.5, -28.3), (19.7, -2.4), (8.5, -.3), (3, -3)], dict(T=459, c=BI, s=1, v=5, r=CE, w=2, o=.5)), ('b', [(26.5, -33.7), (40.6, -25), (35.3, -16), (26.5, -21.3)], dict(T=459.4, c=BI, s=1, v=5, r=CE, w=2, o=.5)), ('b', [(17.7 + 4.6 * math.cos(a), .8 + 4.6 * math.sin(a)) for a in [i * math.pi / 6 for i in range(12)]], dict(T=459.4, c=BI, s=2, v=4.5, r=CE, w=2, o=.5)),
  ('b', [(-2.5, -2), (8.5, -.3), (0, 17.5), (-9, 14)], dict(T=461, c=BI, s=1, v=4, r=CE, w=2, o=.4)), ('b', '77915', dict(h=5, c=BI, s=1, v=4, r=CE, w=1, o=.4)), ('b', '77954', dict(h=6, c=BI, s=2, v=4, r=MO, w=1, o=.4)), ('b', '77788', dict(h=6, c=BI, w=1, z=1))]),
 'sasov': dict(nazov='Hrad Šášov', p=(48.57908, 18.90003), r=90, dom=7000, zvysok=('1215823',), mur=(8, 4), svah=(14, .02), casti=[('m', '694802', dict(h=9, j=4, t=1.6, c=KA, w=1)), ('m', '954776', dict(h=13, j=4, t=1.6, c=KA, w=2)), ('m', '823025', dict(h=12, j=4, t=1.8, c=KA, w=1))]),
 'nitra': dict(nazov='Nitriansky hrad', p=(48.3182, 18.0869), r=190, dom=9000, zvysok=('115590932', '156191658', '736236753', '1094460796'), mur=(5, 0), svah=(16, .012), stromy=[(12, 8, 18, .8), (-8, 10, 3, .7), (45, -12, 18, .8), (60, -10, 2, .8), (30, 45, 3, .8), (8, 45, 18, .8), (55, 5, 18, .7), (-55, 5, 16, .7)], casti=[
  *[('b', P, dict(T=203, c=PI, s=1, v=5.5, r=CE, w=3, o=.5)) for P in ([(-48, -33.5), (-33, -46.5), (-7, -43.5), (-12, -32.5), (-27.5, -34.5)], [(-48, -33.5), (-27.5, -34.5), (-29.5, -13.7), (-49.5, -7)], [(-49.5, -7), (-29.5, -13.7), (-14.5, -11.5), (-3, -1)], [(-7, -43.5), (-9.5, -21.5), (-1.5, -11), (-3, -1), (-14.5, -11.5), (-12, -32.5)])],
  ('b', '590208', dict(T=205, c=BI, s=1, v=10, r=TA, w=2, o=.4)), ('b', [(.5, -20), (7.5, -19), (6.5, -12), (-.5, -13)], dict(T=221, c=BI, s=2, v=5, r=ME, w=3, o=.5)), ('b', [(2.3, -17.8), (5.3, -17.4), (4.9, -14.4), (1.9, -14.8)], dict(T=226.5, pod=6, c=BI, s=2, v=10, r=ME, o=.4)),
  ('b', '623148', dict(h=7, c=BI, s=1, v=4, r=TA, w=2, o=.4)), ('b', '623151', dict(h=6, c=BI, s=1, v=3, r=CE, w=1, o=.4)), ('b', '623143', dict(h=6, c=BI, s=1, v=4, r=TA, w=1, o=.4)), ('b', '623152', dict(h=9, c=BI, s=2, v=5, r=TA, w=1, o=.4)), ('b', '623140', dict(h=6, c=BI, s=1, v=4, r=CE, w=1, o=.4)), ('b', '191159', dict(h=6, c=BI, s=1, v=3, r=TA, w=1, o=.4)), ('b', '623144', dict(h=6, c=PI, s=1, v=4, r=CE, w=1, o=.4)), ('b', '623146', dict(h=5, c=BI, s=2, v=4, r=CE, w=1, o=.4))]),
}
def nacitaj(n, H):
    f = f'{W}/hrad_{n}.json'; la, lo = H['p']
    if not os.path.exists(f):
        q = '[out:json][timeout:100];(' + ''.join(f'{t}(around:{H["r"]},{la},{lo});' for t in ('way["building"]', 'way["building:part"]', 'relation["building"]', 'nwr["historic"]', 'way["barrier"]', 'way["natural"="cliff"]')) + ');out geom;'
        subprocess.run(['curl', '-fsS', '-m', '120', '-o', f, '--data-urlencode', 'data=' + q, 'https://overpass.freemap.sk/api/interpreter'], check=True)
    kx = 111320 * math.cos(math.radians(la)); o = {}
    for e in json.load(open(f))['elements']:
        G = [('', e['geometry'])] if e['type'] == 'way' else [(f'_{i}' + (m['role'][:1] or 'o'), m['geometry']) for i, m in enumerate(e.get('members', [])) if m.get('geometry')]
        for s, g in G: o[str(e['id']) + s] = (e.get('tags', {}), [((q['lon'] - lo) * kx, -(q['lat'] - la) * 111200) for q in g])
    return o
def del_(P, k):
    o = []
    for a, b in zip(P, P[1:]):
        n = max(1, round(math.dist(a, b) / k)); o += [(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n) for i in range(n)]
    return o + [P[-1]]
def main():
    U = {}
    for n, H in HRADY.items():
        O = nacitaj(n, H); la, lo = H['p']; kx = 111320 * math.cos(math.radians(la)); G = lambda p: vyska(la - p[1] / 111200, lo + p[0] / kx); nm = round(G((0, 0)), 1); dm = lambda v: round((v - nm) * 10); R = random.Random(n); C = []; pou = set()
        def daj(k, co, V):
            if isinstance(co, str):
                K = [i for i in O if i.endswith(co)]
                if not K: print('  chýba', n, co); return
                pou.add(K[0]); P = O[K[0]][1]
            else: P = list(co)
            if k == 'b' and P[0] == P[-1]: P = P[:-1]
            P = [p for i, p in enumerate(P) if not i or math.dist(p, P[i - 1]) > .25]; q = dict(k=k, c=V.get('c', 0))
            if k == 'b':
                g = [G(p) for p in del_(P + [P[0]], 3)]; T = V.get('T') or (sum(g) / len(g) + V['h']); q.update(p=P, a=dm(min(min(g), T - V.get('pod', 0)) - 5), h=dm(T), z0=dm(max(g)))
                for s in 'svorwzga':
                    if V.get(s): q['pa' if s == 'a' else s] = round(V[s] * 10) if s in 'vo' else V[s]
                if V.get('sk'): q['sk'] = round(V['sk'] * 10)
                if V.get('dvor'): q['d'] = [round(v * 10) for p in [i for i in O if i.endswith(V['dvor'])][:1] for p in O[p][1][:-1] for v in p]
            else:
                P = del_(P + ([P[0]] if k == 'r' and P[0] != P[-1] else []), 3 if V.get('j') else 6)
                if V.get('okno'): # len časť čiary v zadanom obdĺžniku
                    x0, y0, x1, y1 = V['okno']; I = [x0 <= p[0] <= x1 and y0 <= p[1] <= y1 for p in P]; U_ = []; cur = []
                    for p, i in zip(P, I):
                        if i: cur.append(p)
                        elif cur: U_.append(cur); cur = []
                    if cur: U_.append(cur)
                else: U_ = [P]
                for P in U_:
                    if len(P) < 2: continue
                    g = [G(p) for p in P]; j = V.get('j', 0); t = [max(a + 1.5, (V.get('T') or a + V['h']) - R.random() ** 2 * j * 1.6) for a in g]
                    if P[0] == P[-1]: t[-1] = t[0]
                    e = dict(q, p=P, g=[dm(a) for a in g], h=[dm(a) for a in t], t=round(V.get('t', 1) * 10)); [e.__setitem__(s, V[s]) for s in 'wz' if V.get(s)]; C.append(e)
                return
            C.append(q)
        def bralo(P): # skala pod hranou brala: podľa zvyklosti v mape je dole vpravo od smeru čiary; pás siaha, kým je svah strmý
            P = del_(P, 4.5)
            if len(P) < 2 or min(math.hypot(*p) for p in P) > H['r'] * 1.2: return
            N = []
            for i, p in enumerate(P):
                a, b = P[max(0, i - 1)], P[min(len(P) - 1, i + 1)]; l = math.dist(a, b) or 1; x, z = -(b[1] - a[1]) / l, (b[0] - a[0]) / l; N.append((x, z))
            if sum(G((p[0] + n_[0] * 8, p[1] + n_[1] * 8)) - G((p[0] - n_[0] * 8, p[1] - n_[1] * 8)) for p, n_ in zip(P, N)) > 0: N = [(-x, -z) for x, z in N]
            R_ = []
            for i, (p, n_) in enumerate(zip(P, N)):
                row = []; kon = i in (0, len(P) - 1)
                for k in range(6):
                    d = H.get('bralo', (-2, 4, 1.7))[0] + k * H.get('bralo', (-2, 4, 1.7))[1] + (R.random() - .5) * 1.6; q = (p[0] + n_[0] * d, p[1] + n_[1] * d); g = G(q); strm = G((q[0] - n_[0] * 2, q[1] - n_[1] * 2)) - G((q[0] + n_[0] * 2, q[1] + n_[1] * 2)); e = -1.5 if kon or k in (0, 5) or strm < H.get('bralo', (-2, 4, 1.7))[2] else .5 + R.random() * 1.9
                    row += [round(q[0] * 10), dm(g + e), round(q[1] * 10)]
                R_.append(row)
            C.append(dict(k='s', p=[], r=R_))
        for c in H['casti']: daj(*c)
        for i, (t, P) in O.items():
            if t.get('natural') == 'cliff': bralo(P); continue
            if i in pou or not i.startswith(H.get('zvysok', ('?',))): continue
            z = P[0] == P[-1]; ru = t.get('building') == 'ruins'; ma = 'wall' in t.get('barrier', '') or t.get('historic') == 'citywalls' or ru
            if ma: daj('r' if z and not H.get('kruh') else 'm', i, dict(h=2.5 if ru or t.get('height') == '3' else H.get('mur', (6.5, 0))[0], c=H.get('cmur', 5 if n == 'spis' else 4 if n == 'orava' else 0), j=.7 if n == 'spis' or ru else H.get('mur', (0, 0))[1], z=0, t=1.2))
            elif z: daj('b', i, dict(h=6, c=5 if n == 'spis' else 1, s=0 if n == 'spis' else 1, v=3, r=1, o=.4))
        B = np.array([p for q in C for p in q['p']], np.float32); hu = cv2.convexHull(B)[:, 0]; c = hu_c = hu.mean(0); hu = [[round(float(v), 1) for v in c + (p - c) * (1 + 2 / max(1, float(np.linalg.norm(p - c))))] for p in hu]
        for q in C: q['p'] = [round(v * 10) for p in q['p'] for v in p]
        # stromy a kríky na svahu pod hradbami (okrem brál); SVAH = dosah v metroch, hustota
        V_ = []; do, hus = H.get('svah', (0, 0)); X = hu + [hu[0]]; L = sum(math.dist(a, b) for a, b in zip(X, X[1:])); SK = [(r_[i] / 10, r_[i + 2] / 10) for q in C if q['k'] == 's' for r_ in q['r'] for i in range(0, 18, 3)]
        for _ in range(int(L * do * hus)):
            t = R.random() * L; d = 4 + R.random() * do
            for a, b in zip(X, X[1:]):
                l = math.dist(a, b)
                if t <= l: break
                t -= l
            x, y = a[0] + (b[0] - a[0]) * t / l, a[1] + (b[1] - a[1]) * t / l; m = np.array([x, y]) - hu_c; m = m / np.linalg.norm(m) * d; x, y = x + m[0], y + m[1]
            if any((x - u) ** 2 + (y - v) ** 2 < 20 for u, v in SK) or any((x - u[0]) ** 2 + (y - u[1]) ** 2 < 14 for u in V_): continue
            V_.append((round(x, 1), round(y, 1), R.choice([4, 4, 17, 16, 3, 2, 19, 0] if n in ('orava', 'likava') else [4, 4, 4, 17, 3, 2, 18, 11]), round((.45 if d < 16 else .65) + R.random() * .35, 2)))
        for x, y, t, m in H.get('stromy', []): V_.append((x, y, t, m))
        U[n] = dict(nazov=H['nazov'], p=[round(lo * 1e7), round(la * 1e7)], nm=nm, dom=H['dom'], obrys=hu, st=V_, c=C); print(n, 'častí', len(C), 'päta', nm)
    s = '// Vytvorené nástrojom tools/hrady.py: pôdorysy © prispievatelia OpenStreetMap (ODbL), výšky terénu © Mapterhorn. Neupravovať ručne.\n// Miery častí sú v decimetroch od stredu hradu (východ, juh) a od jeho päty.\nexport const HRADY = ' + json.dumps(U, ensure_ascii=False, separators=(',', ':')) + ';\n'; open(OUT, 'w').write(s); print(len(s))
main()
