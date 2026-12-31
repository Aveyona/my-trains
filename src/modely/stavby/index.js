// Preddefinované stavby mimo staníc: elektrárne, priehrady, mosty, hrady… V map editore sú v pravom paneli na karte Stavby.
// Nová stavba = súbor s modelom a položka v zozname. Tvar je rovnaký ako pri staniciach, navyše má druh a dosah (koľko metrov od nej musí byť koľaj, ktorá jej dá výšku).
// Stavba ďaleko od koľaje má namiesto dosahu nm (výška v metroch nad morom); dominanta = z koľkých metrov ju ešte vidno.
import { besenova } from './besenova.js';
import { maraHradza, maraElektraren } from './mara.js';
import { kupalisko } from './kupalisko.js';
import { meniaren, skladRuzomberok, bytovkaRuzomberok, obchodRuzomberok, zdravotneTepla, stanovisteTepla, halaLiskova, halaLiskova2, energetika, kolnaRuzomberok, skladTepla, obchodTepla } from './liptov.js';
import { komin204, komin120 } from './mondi.js';
import { MONDI_AREAL } from './mondi-areal.js';
import { LADCE_AREAL } from './ladce-areal.js';
import { piliny } from './piliny.js';
import { kominTexicom } from './texicom.js';
import { mnich } from './mnich.js';
import { DEPA_STAVBY } from './depa.js';
import { TOCNE_STAVBY } from './tocne.js';
import { NASYPKY } from './nasypky.js';
import { ulozisko } from './ulozisko.js';
import { HRADY_STAVBY } from './hrady.js';
import { FILM_STAVBY } from './film.js';
import { KUPALISKA_STAVBY } from './kupaliska.js';
import { KORYTNICA_STAVBY } from './korytnica.js';
import { centralnaBanka } from './centralna-banka.js';
import { dopravnyUrad } from './dopravny-urad.js';
import { pyramida } from './pyramida.js';
import { letiskoLiskova, letiskoBudy, letiskoStanok } from './letisko-liskova.js';
import { startChoc } from './choc.js';
import { OCELIARNE } from './oceliarne.js';
import { SVIT_AREAL } from './svit-areal.js';
import { CUKROVAR } from './cukrovar.js';
import { HRICOV_AREAL } from './hricov-areal.js';
import { STROJARNE_AREAL } from './strojarne-areal.js';
import { DYNAMITKA_AREAL } from './dynamitka-areal.js';
import { PUCHOV_AREAL } from './puchov-areal.js';
import { RACA_AREAL } from './raca-areal.js';
import { VARIN_AREAL } from './varin-areal.js';
import { TATRY_STAVBY, MESTO_STAVBY } from './tatry.js';
import { TEPLAREN_KOSICE } from './teplaren-kosice.js';
import { VRUTKY_OPRAVOVNE } from './vrutky-opravovne.js';
import { KYSAK_AREAL } from './kysak-areal.js';
import { KOSTOLANY_AREAL } from './kostolany-areal.js';
import { KROMPACHY_AREAL } from './krompachy-areal.js';
import { RAMPOVA_AREAL } from './rampova-areal.js';
import { SUCANY_AREAL } from './sucany-areal.js';

import { MAGNEZITKA } from './magnezitka.js';
import { TRNAVA_AREAL } from './trnava-areal.js';
import { TRNAVA_OPRAVOVNA } from './trnava-opravovna.js';
import { KOSICE_NAKLADNA } from './kosice-nakladna.js';
import { PIESTANY_SKLAD } from './piestany-sklad.js';
import { ZILINA_AREAL } from './zilina-areal.js';
import { TRNAVA_SKLADY } from './trnava-sklady.js';
import { srotoviskoBytca } from './srotovisko-bytca.js';
import { TRNAVA_SLADOVNA } from './trnava-sladovna.js';
import { PREKLADISKO_ZILINA } from './prekladisko-zilina.js';
import { SKLAD_DREVA_PB } from './sklad-dreva-pb.js';
import { AUTOMOBILKA_AREAL } from './automobilka-areal.js';
import { ZLATOVCE_SILO } from './zlatovce-silo.js';
import { ZLATOVCE_LIEHOVAR, ZLATOVCE_SKLADY } from './zlatovce-areal.js';
import { RACA_TRAFO } from './raca-trafo.js';
import { TURANY_AREAL } from './turany-areal.js';
import { MENIAREN_LEHOTA } from './meniaren-lehota.js';
import { VKOSTOLANY_AREAL } from './vkostolany-areal.js';
import { PEZINOK_AREAL } from './pezinok-areal.js';
import { NOVE_MESTO_AREAL } from './nove-mesto-areal.js';
import { DEVINSKA_AREAL } from './devinska-areal.js';
import { PSYCHIATRIA } from './psychiatria.js';

export const STAVBY = [besenova, maraHradza, maraElektraren, kupalisko, ulozisko, mnich, komin204, komin120, piliny, kominTexicom,
  skladTepla, obchodTepla, stanovisteTepla, zdravotneTepla, halaLiskova, halaLiskova2, meniaren, skladRuzomberok, bytovkaRuzomberok, obchodRuzomberok, kolnaRuzomberok, energetika, ...MENIAREN_LEHOTA, ...DEPA_STAVBY, ...TOCNE_STAVBY, ...NASYPKY, ...HRADY_STAVBY, ...FILM_STAVBY, ...KUPALISKA_STAVBY, ...PSYCHIATRIA, centralnaBanka, dopravnyUrad, pyramida, letiskoLiskova, letiskoBudy, letiskoStanok, startChoc, ...OCELIARNE, ...PIESTANY_SKLAD, ...MAGNEZITKA, ...SVIT_AREAL, ...VARIN_AREAL, ...MONDI_AREAL, ...CUKROVAR, ...NOVE_MESTO_AREAL, ...LADCE_AREAL, ...KORYTNICA_STAVBY, ...TATRY_STAVBY, ...TEPLAREN_KOSICE, ...MESTO_STAVBY, ...HRICOV_AREAL, ...VRUTKY_OPRAVOVNE, KYSAK_AREAL, ...KOSTOLANY_AREAL, ...KROMPACHY_AREAL, ...RAMPOVA_AREAL, ...TRNAVA_OPRAVOVNA, ...KOSICE_NAKLADNA, ...ZILINA_AREAL, srotoviskoBytca, ...STROJARNE_AREAL, ...PREKLADISKO_ZILINA, SKLAD_DREVA_PB, ...TRNAVA_SLADOVNA, ...AUTOMOBILKA_AREAL, ZLATOVCE_SILO, ZLATOVCE_LIEHOVAR, ZLATOVCE_SKLADY, ...PUCHOV_AREAL, ...RACA_AREAL, ...TURANY_AREAL, ...SUCANY_AREAL, ...RACA_TRAFO, ...TRNAVA_SKLADY, ...VKOSTOLANY_AREAL , ...PEZINOK_AREAL, ...TRNAVA_AREAL, ...DEVINSKA_AREAL, ...DYNAMITKA_AREAL];
