// Riadok Teraz, keď jazdu preruší prekážka s vlastným oknom: auto na priecestí, chodec na trati, vyšetrovanie zrážky, porucha zo zanedbania a odpratávanie nehody.
import { slova } from './navod-nakladky.js';

const dl = (d) => (d >= 950 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : Math.max(10, Math.round(d / 10) * 10) + ' m');
/** h = { neh, nasl, zaned, odprac, loko = poloha čela, kam = kamene pri Letanovciach }; vráti { t, p, zle } alebo null, keď žiadna z nich nebeží */
export function navodPrekazky({ neh, nasl, zaned, odprac, loko, kam }, S, dotyk) {
  const v = Math.abs(S.v), stoji = v < 0.05, { K, brzdi } = slova(dotyk), huk = K(' (D)', ' tlačidlom Húkačka'), n = nasl.u, u = neh.u;
  if (n) return n.faza === 'zastav' ? { t: `Zastav: ${brzdi}. Potom ostaň na mieste.`, p: 'Stala sa zrážka. Kto z miesta odíde, dostane pokutu za útek.', zle: 1 } : stoji ? { t: 'Stoj a čakaj, polícia vyšetruje zrážku.', p: 'Keď skončí, ozve sa vysielačka. Do menu neodchádzaj, bol by to útek.' } : { t: `Zastav: ${brzdi}.`, p: 'Vyšetrovanie zrážky ešte trvá.', zle: 1 };
  if (u && u.typ === 'auto') return v < 0.5 ? { t: 'Stoj a počkaj, ľudia odtláčajú auto z priecestia.', p: 'Keď bude priecestie voľné, ozve sa dispečer.' } : { t: `Zastav pred autom: ${brzdi}.`, p: `Na priecestí o ${dl(Math.hypot(u.x - loko.x, u.z - loko.z))} uviazlo auto. Stačí zastaviť pred ním, ľudia ho odtlačia.`, zle: 1 };
  if (u) {
    const D = u.D ?? u.d; if (u.bezi) return v < 0.5 ? { t: 'Počkaj, človek práve odchádza z trate.' } : { t: 'Človek uhýba z trate, buď pripravený brzdiť.', zle: 1 };
    return v < 0.5 ? { t: `Zatrúb${huk} a počkaj, kým človek odíde z trate.`, p: 'Má slúchadlá a o vlaku nevie.' } : D >= 640 ? { t: `Uber ťah${K(' (S)', '')} a priprav sa zatrúbiť.`, p: `Po trati ide človek so slúchadlami, ostáva ${dl(D)}.`, zle: 1 } : { t: `Zatrúb${huk}.`, p: `Po trati ide človek so slúchadlami, ostáva ${dl(D)}. Keď neodskočí, brzdi.`, zle: 1 };
  }
  if (zaned.d !== null) {
    const { n: co } = zaned.p, st = zaned.stav; if (st === 'ide') return stoji ? { t: 'Ťukni na Privolať servis.', p: `${co}. Technik príde autom k vlaku a poruchu opraví.` } : { t: `Zastav: ${brzdi}.`, p: `${co}. Keď vlak zastaví, privolaj servis${zaned.d === 0 ? '. Dovtedy najviac 40 km/h' : zaned.d === 1 ? '. Brzdy sú slabé, začni brzdiť skôr' : ''}.`, zle: 1 };
    if (!stoji) return { t: `Zastav: ${brzdi}.`, p: 'Vlak musí pri oprave aj odťahovaní stáť.', zle: 1 };
    if (st === 'nejde') return zaned.caka ? { t: 'Stoj, cestujúci prestupujú do náhradného vlaku.', p: co + '.' } : { t: 'Ťukni na Dať odtiahnuť do depa.', p: 'Na trati sa porucha opraviť nedá, jazda sa tým skončí.' };
    return st === 'odtah' || st === 'tahaju' ? { t: 'Stoj a počkaj, po vlak ide iný rušeň.', p: 'Odtiahne ho do depa.' } : { t: st === 'cesta' ? 'Stoj a počkaj, technik je na ceste.' : 'Stoj, technik opravuje vlak.', p: co + '.' };
  }
  const k = kam && kam.pokyn(); if (k) {
    const d = dl(kam.m.d); return k === 'brzdi' ? { t: `Zastav pred kameňmi: ${brzdi}.`, p: `Na koľaji o ${d} ležia kamene. Keď vlak zastaví, privolaj servis trate.`, zle: 1 } : k === 'volaj' ? { t: 'Ťukni na Privolať servis trate.', p: `Kamene ležia o ${d}. Servis príde a odprace ich.` } : k === 'popojdi' ? { t: 'Popojdi bližšie ku kameňom, najviac 40 km/h.', p: `Ležia o ${d}. Zastav najviac 700 m pred nimi a privolaj servis trate.` } : k === 'zastav' ? { t: `Zastav: ${brzdi}.`, p: 'Servis trate ešte odpratáva kamene.', zle: 1 } : { t: k === 'caka' ? 'Stoj a počkaj, servis trate je na ceste.' : 'Stoj, servis trate odpratáva kamene.', p: 'Keď bude trať voľná, ozve sa vysielačka.' };
  }
  if (odprac.akt) return stoji ? { t: 'Stoj, čata odpratáva trať.', p: 'Postup práce vidíš v okne nehody.' } : { t: `Zastav pred vrakmi: ${brzdi}.`, p: 'Čata môže začať, až keď vlak stojí.', zle: 1 };
  return null;
}
