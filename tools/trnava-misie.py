"""Zapíše štyri misie opravovne vozňov v Trnave do data/misie-trnava.json (sada 80). Texty sa menia tu: python3 tools/trnava-misie.py
Doložené a vymyslené veci sú v data/historia.json (htrn1 až htrn4), pokyny pre hráča v src/postup-texty.js."""
import json, os
K = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def hl(nazov, druh, zac, ciel, co, t, z, zz, eur, xp, nal, boc, var=(), kmod=3):
    v = [dict(n=n, druh='', zac='', ciel='', kmod=0, kmdo=0, kedy='', poc='', t='', z='', zz='', bocne=b) for n, b in var]
    return dict(nazov=nazov, druh=druh, zap=1, zac=zac, ciel=ciel, kmod=kmod, kmdo=400, co=co, rus='', supr='', poc='', t=t, z=z, zz=zz, eur=eur, xp=xp, uroven=1, opak='den', nalada=nal, kroky=1, bocne=boc, var=v)


def bo(n, kto, stoj, t, u, stoji, konec, stan='', kde='stanica', v='nak'):
    return dict(zap=1, v=v, tim='', kde=kde, stan=stan, do=None, lim=0, plyn=0, rych=0, konceB=[], volba=None, dalej=None, eur=0, xp=80, body=20, vaha=0, uroven=1, n=n, kto=kto, stoj=stoj, t=t, u=u, stoji=stoji, konce=[konec])


H = {
    'htrn1': hl('Dutý zvuk', 'naklad', 'Leopoldov', 'Trnava', 'vozne na opravu', 'Niekto posiela tajné správy vo vozňoch, ktoré idú do opravy. Do dielní sa nikto nepozerá a ukryté miesto prezradí len zvuk. Vezmi vozne do Trnavy, a kým tam vlak mení smer, prejdi sa popri nich s kladivkom. Zdravé koleso zvoní, prasknuté drnčí a jedno miesto znie duto.',
                'Vozne sú v opravovni a na pohľad sa nič nestalo. Niekto si dnes namiesto tajnej správy prečíta, koľko vajec patrí do bábovky.', 'Vozne sú v opravovni. Adresát na ne už netrpezlivo čakal, no o bábovke zatiaľ nič netuší.', 6500, 600, 'napinava', ['xtrn11', 'xtrn12'], [('Skrýša za klátikom', ['xtrn13', 'xtrn12'])]),
    'htrn2': hl('Šatňa na kolesách', 'naklad', 'Pezinok', 'Trnava', 'šatňa futbalistov', 'Futbalisti z opravovne sa prezliekajú vo vagóne. Dnes ho niekto omylom pripojil k nákladnému vlaku a odišiel aj s polovicou mužstva. Privez šatňu do Trnavy do výkopu a po ceste pozbieraj hráčov, ktorí z nej v kopačkách vystúpili a hľadajú ihrisko.',
                'Šatňa je doma, jedenástka kompletná a rozhodca práve píska výkop. Brankár tvrdí, že lepšiu rozcvičku ešte nemal.', 'Šatňa je doma. Prvý polčas hrali siedmi, no v druhom ich už bolo jedenásť a dali tri góly.', 5000, 480, 'pokojna', ['xtrn21', 'xtrn22', 'xtrn23'], [('Zabudnutá lopta', ['xtrn21', 'xtrn24', 'xtrn23'])]),
    'htrn3': hl('Vozeň vo vzduchu', 'naklad', 'Trnava', 'Trnava', 'vozeň na opravu', 'Vozeň potrebuje nové podvozky. Žeriavnik ho v hale zdvihne, rušňovodič spod neho vytiahne staré a podtlačí nové. Jeden druhého nevidia, majú len vysielačku. A vozeň visí vo vzduchu.',
                'Vozeň sadol na nové podvozky na prvý raz. Majster len pokýval hlavou, a to je tu najvyššia pochvala.', 'Vozeň stojí na nových podvozkoch. Trvalo to dlhšie, ale nikto nemusel volať druhý žeriav.', 5000, 480, 'napinava', ['trzdvih', 'trpodv', 'trspust'], kmod=0),
    'htrn4': hl('Kapela drží takt', 'osobak', 'Trnava', 'Sereď', '', 'Závodná dychovka má večer koncert v Seredi a skúša rovno vo vlaku. Bubeník ostal doma, rytmus jej preto dávajú kolesá. Keď ideš správnou rýchlosťou, znie pochod. Keď nie, rozsype sa a kapelník ti to hneď povie.',
                'Kapela vystúpila v Seredi s pochodom, ktorý sedí na takt. Na plagát dopísali: na bicie hrá rušňovodič.', 'Kapela je v Seredi. Kapelník dýcha zhlboka, no koncert bude.', 4500, 430, 'pokojna', ['trkap1', 'xtrn41', 'trkap2'], [('Zaseknutý trombón', ['trkap1', 'xtrn42', 'trkap2'])]),
}
S = 'Zastav v stanici {}, čakajú tam hráči.'
B = {
    'xtrn11': bo('Klopkanie na kolesá', 'Vozmajster', 30, 'V jednom z vozňov je vraj ukrytá správa. V Trnave vlak mení smer, máš chvíľu času. Vezmi kladivko, prejdi sa popri vozňoch a počúvaj.', 'Zastav v Trnave a poklepkaj na kolesá.', 'Poklepkáva sa na kolesá.', 'Správa je na svete a nikto si nič nevšimol.', 'Trnava'),
    'xtrn12': bo('Recept na bábovku', 'Neznámy hlas', 20, 'Keď správa zmizne, budú vedieť, že sme na ňu prišli. Zastav hneď, kým na teba nevidno, a daj na jej miesto niečo iné.', 'Zastav a vymeň správu.', 'Správa sa vymieňa za recept.', 'Recept je v skrýši. Pokračuj do opravovne, akoby sa nič nestalo.', kde='hned'),
    'xtrn13': bo('Skrýša za klátikom', 'Vozmajster', 30, 'Správa je vraj ukrytá za brzdovým klátikom. V Trnave vlak mení smer, vezmi kladivko a poklepkaj na ne. Ten pravý sa ozve inak.', 'Zastav v Trnave a poklepkaj na klátiky.', 'Poklepkáva sa na klátiky.', 'Správa je na svete a nikto si nič nevšimol.', 'Trnava'),
    'xtrn21': bo('Obrana v Šenkviciach', 'Výpravca', 30, 'V Šenkviciach mi po nástupišti chodia štyria chlapi v kopačkách a pýtajú sa na ihrisko. Zastavte, prosím, a vezmite si ich.', S.format('Šenkvice'), 'Futbalisti nastupujú do šatne.', 'Obrana je vo vlaku.', 'Šenkvice'),
    'xtrn22': bo('Záloha v Báhoni', 'Tréner', 30, 'V Báhoni vystúpila celá záloha. Mysleli si, že sú už doma. Zastavte tam, inak hráme bez stredu poľa.', S.format('Báhoň'), 'Futbalisti nastupujú do šatne.', 'Záloha je vo vlaku.', 'Báhoň'),
    'xtrn23': bo('Útok v Cíferi', 'Tréner', 30, 'Útočníci sú v Cíferi, vraj si odskočili na malinovku. Zastavte po nich, potom už rovno do Trnavy.', S.format('Cífer'), 'Futbalisti nastupujú do šatne.', 'Útok je vo vlaku, jedenástka je kompletná.', 'Cífer'),
    'xtrn24': bo('Lopta v Báhoni', 'Tréner', 30, 'V Báhoni stojí záloha a hľadá loptu. Jedinú, ktorú máme. Zastavte tam a pomôžte im.', S.format('Báhoň'), 'Hľadá sa lopta.', 'Lopta aj záloha sú vo vlaku.', 'Báhoň'),
    'xtrn41': bo('Noty na nástupišti', 'Kapelník', 30, 'Pri otvorenom okne nám odleteli noty. V Križovanoch zastavíte tak či tak, pomôžte nám ich pozbierať.', 'V Križovanoch pozbieraj noty.', 'Zbierajú sa noty.', 'Noty sú späť, strana tri je trochu od blata.', 'Križovany nad Dudváhom', v='os'),
    'xtrn42': bo('Zaseknutý trombón', 'Kapelník', 30, 'Trombónu sa zasekol posuvný diel a hrá stále ten istý tón. V Križovanoch nám, prosím, pomôžte s olejom.', 'V Križovanoch pomôž s trombónom.', 'Opravuje sa trombón.', 'Trombón zase hrá aj druhý tón.', 'Križovany nad Dudváhom', v='os'),
}
json.dump({'hlavne': H, 'bocne': B}, open(K + '/data/misie-trnava.json', 'w'), ensure_ascii=False, indent=1); print(len(H), 'misie,', len(B), 'bočných')
