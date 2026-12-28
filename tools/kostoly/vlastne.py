"""Významné chrámy rozpísané ručne podľa výšok a snímky; tvary a farby podľa fotografií. Súradnice v metroch v osi lode (u pozdĺž, v naprieč, + je smer osi), výšky nad terénom.
Časť: (obdĺžnik u0, v0, u1, v1 alebo zoznam bodov, odkvap, hrebeň, hrany so štítom alebo napojením zo znakov 'z' −u, 'v' +u, 's' −v, 'j' +v, hlavná loď). Veža: (u, v, šírka, odkvap, vrchol, druh helmy, lucerna, silueta)."""
VLASTNE = {
 'w22895889': dict(sloh=1, stena='cdbfa2', strecha='74533f', helma='33363a', casti=[  # Dóm svätej Alžbety, Košice
  ((-28, -7.2, 16, 4.4), 23.5, 32.5, 'zv', 1), ([(16, -8.4), (24, -8.4), (29.6, -4.4), (29.6, 1.2), (24, 5.4), (16, 5.4)], 24.3, 31, 'z', 1), ((-11, -19.6, .5, 19.6), 23.5, 33, 'sj', 1),
  ((-28, -19.5, -11, -7.2), 13.5, 14.2, 'j', 0), ((-20, 4.4, -11, 19), 13.5, 14.2, 's', 0), ((.5, -18.6, 13, -7.2), 14, 15.2, 'j', 0), ((13, -14, 25.4, -8.4), 13.2, 14.4, 'j', 0), ((.5, 4.4, 16, 11.4), 13.3, 14.2, 's', 0), ((.5, 11.4, 9, 17.6), 13, 13.4, 's', 0)],
  veze=[(-24, -14, 9.4, 40.5, 58.5, 1, (48.6, 52, 3.2), [42.5, 8.6, 45, 6.8, 47, 4.2]), (-24.5, 10.6, 9.2, 29, 34, 0, 0, []), (-5.4, -1.6, 2.4, 36.5, 48, 4, 0, [])]),
 'w94627393': dict(sloh=1, stena='d9cfb8', strecha='b06a48', helma='59706a', casti=[  # Bazilika svätého Jakuba, Levoča
  ((-22, -5.6, 27, 8.2), 20.8, 27.8, 'zv', 1), ([(27, -5.6), (31, -4), (34, 0), (34, 3), (31, 6.6), (27, 8.2)], 20.8, 27.8, 'z', 1), ((-27, -13.6, 24, -5.6), 16, 19.6, 'j', 1), ((-27, 8.2, 24, 16.6), 16, 19.8, 's', 1),
  ((-4, -23, 8, -13.6), 16, 20.8, 'j', 1), ((-6, 16.6, 2, 24), 17.6, 22, 's', 1), ((8, -20, 22, -13.6), 9, 11.6, 'j', 0)],
  veze=[(-27.6, 1.6, 10.2, 45.5, 73.9, 5, 0, [])]),
 'w188074579': dict(sloh=1, stena='d2c6a6', strecha='8c4c3a', helma='3a3d40', casti=[  # Bazilika svätého Egídia, Bardejov
  ((-26, -8.6, 18, 5.2), 24, 34.6, 'zv', 1), ([(18, -8.6), (23, -7.8), (27.6, -4), (27.6, .8), (23, 4.6), (18, 5.2)], 24, 34, 'z', 1), ((-26, -15, 18, -8.6), 12.6, 16.6, 'j', 1), ((-13.6, 5.2, 8.6, 16), 12.4, 15.6, 's', 0), ((-8, 5.2, 0, 17), 14.6, 19.4, 's', 0)],
  veze=[(-20, 9.2, 11.6, 44, 76, 5, 0, []), (7.6, -1.6, 2.2, 36.6, 46, 4, 0, [])]),
 'w52840835': dict(sloh=1, stena='ece6d6', strecha='7f8a83', helma='6f7b78', casti=[  # Kostol Nanebovzatia Panny Márie, Spišská Nová Ves
  ((-19.4, -5.2, 13, 13.2), 16.2, 26.6, 'zv', 1), ([(13, -3), (25, -3), (30, .8), (30, 6.8), (25, 11), (13, 11)], 14.4, 22, 'z', 1), ((-9, -13.4, 13, -5.2), 8.6, 12.4, 'j', 0), ((13, -9.6, 27, -3), 6.6, 9, 'j', 0)],
  veze=[(-25, 4, 10.8, 50.5, 86, 5, 0, [])]),
}
# Veže a zvonice, ktoré nie sú kostol: p = [dĺžka, šírka], nm = terén, uhol osi v stupňoch (v smere hodín od východu), kriz 4 = bez kríža, s hodinami. Výšky a siluety sú z laserového skenovania.
# sloh 6 = iná stavba: druh 0 vodárenská veža (polomer drieku, polomer nádrže, spodok nádrže, výška), 1 Most SNP s vyhliadkou UFO (polomer taniera, jeho výška a výška celej stavby; ostatné rozmery sú v src/kostoly.js).
ZVONICE = [
 dict(p=(21.2581515, 48.7206654), nm=207.8, uhol=-21.4, sloh=2, kriz=4, stena='c9bda6', strecha='6b4a3a', helma='4c4a48', casti=[((-6.5, -6.5, 6.5, 6.5), 4.8, 6.4, '', 0)], veze=[(0, 0, 11.2, 27, 40.5, 2, 0, [28.5, 9.6, 31, 7.1, 34, 5, 37, 2.8])]),  # Urbanova veža, Košice
 dict(p=(17.106758, 48.145132), nm=145.4, uhol=-19.1, sloh=0, kriz=4, stena='efe6d2', strecha='6f9a86', helma='6f9a86', casti=[((-4.6, -4.6, 4.6, 4.6), 14, 15, '', 0)], veze=[(0, 0, 8.6, 30, 51.7, 1, (39.5, 44.5, 4.2), [31, 7.7, 34, 7.3, 37, 5.4])]),  # Michalská veža, Bratislava
 dict(p=(17.585557, 48.377909), nm=144.6, uhol=-15.9, sloh=0, kriz=4, stena='ece2c4', strecha='6f9a86', helma='6f9a86', casti=[((-5.2, -5.2, 5.2, 5.2), 14, 15, '', 0)], veze=[(0, 0, 10.4, 29, 57.7, 1, (40, 45.5, 4.7), [31, 9.7, 34, 9.3, 37, 7.3])]),  # Mestská veža, Trnava
 dict(p=(18.740755, 49.223993), nm=344.5, uhol=-49.7, sloh=0, kriz=4, stena='ded6c4', strecha='4b4a48', helma='4b4a48', casti=[((-4.8, -4.8, 4.8, 4.8), 12, 13, '', 0)], veze=[(0, 0, 10.4, 26, 47.3, 1, (37, 42.5, 3), [28, 8.8, 31, 6.9, 34, 5.1])]),  # Burianova veža, Žilina
 dict(p=(17.105022, 48.10416), nm=133.9, uhol=29.7, sloh=3, kriz=0, stena='f2f1ec', strecha='7a3a30', helma='7a3a30', casti=[((-1.8, -1.8, 1.8, 1.8), 8, 8.5, '', 0)], veze=[(0, 0, 4.4, 37, 43, 0, 0, [])]),  # kostolná veža, Petržalka
 dict(p=(17.60167, 48.38483), nm=153.3, uhol=0, sloh=6, kriz=0, stena='dcdad2', strecha='3f9fcf', helma='3f9fcf', casti=[((-7, -7, 7, 7), 4, 4, '', 0)], veze=[(5.4, 9.6, 38, 50, 56, 0, 0, [])]),  # Bellušov vodojem, Trnava
 dict(p=(17.104613, 48.13667), nm=137, uhol=-91.8, sloh=6, kriz=1, stena='b4bcbf', strecha='8a9498', helma='c9cfd1', casti=[((21, -16.5, 30, -10.5), 4, 4, '', 0), ((21, 10.5, 30, 16.5), 4, 4, '', 0), ((10, -13, 38, 13), 4, 4, '', 0)], veze=[(14, 13, 82.7, 89.4, 89.4, 0, 0, [])]),  # Most SNP, Bratislava: pylón s vyhliadkou UFO a lanami, počiatok pod stredom taniera, os x = os mosta k mestu; tretia časť zakrýva tanier, ktorý je v mape o 25 m vedľa
]
