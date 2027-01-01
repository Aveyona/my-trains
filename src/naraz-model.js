// Spoločný model nárazu pre vlaky aj lietadlá (My Trains a My Planes): sila nárazu z rýchlosti, uhla, hmotnosti a tvrdosti prekážky, rozdelenie škody na časti stroja a slovný opis.
// Bez Three.js a bez hry: rovnaký výpočet používa ničenie vlakov (src/nicenie.js), havária rogala (src/let-havaria.js) aj skúšky. Výsledok závisí len od vstupu a semena, každý hráč ho preto vidí rovnaký.
const med = (x, a, b) => Math.max(a, Math.min(b, x)), hl = (t) => { t = med(t, 0, 1); return t * t * (3 - 2 * t); };

/** sila zrážky dvoch vlakov z rozdielu rýchlostí vr (m/s): 0,3 až 1 */
export const silaVlakov = (vr) => med(0.2 + vr / 22, 0.3, 1);
/** sila nárazu vlaku do auta pri rýchlosti r (m/s); ťažké vozidlo (nákladné, autobus) vlak odhodí menej */
export const silaAutaVlak = (r, tazke) => med((0.12 + r / 26) * (tazke ? 0.8 : 1), 0.12, 1);
/** sila nárazu pre jeden vlak podľa hmotnosti: ľahší si odnesie viac (vr = rozdiel rýchlostí v m/s) */
export const podlaHmotnosti = (vr, moja, jeho) => med(0.2 + vr * med(2 * jeho / Math.max(1, moja + jeho), 0.5, 1.5) / 22, 0.3, 1);
/** sila nárazu 0 až 1: v = rýchlosť v m/s, kolmo = aká časť ide priamo do prekážky (šikmý náraz kĺže), tvrdost prekážky, znic = rýchlosť, pri ktorej je stroj zničený */
export const silaNarazu = (v, { kolmo = 1, tvrdost = 1, znic = 22 } = {}) => med(v * (0.3 + 0.7 * med(kolmo, 0, 1)) * tvrdost / znic, 0, 1);
/** 0 bez škody, 1 ľahké poškodenie, 2 vážne poškodenie, 3 zničené */
export const stupen = (s) => (s < 0.12 ? 0 : s < 0.4 ? 1 : s < 0.78 ? 2 : 3);
export const STUPNE = ['bez škody', 'ľahké poškodenie', 'vážne poškodenie', 'zničené'];
/** hladké číslo 0 až 1 zo semena, pre všetkých rovnaké */
export const nahoda = (s, i = 0) => { const q = Math.sin(s * 127.1 + i * 311.7) * 43758.5453; return q - Math.floor(q); };
/** rozdelí silu na časti stroja podľa miesta zásahu: zony = { meno: [x, y, z] }, miesto = [x, y, z], dosah v metroch. Vráti { meno: 0 až 1 }. */
export function rozdel(sila, zony, miesto, dosah = 3) { const o = {}; for (const k in zony) { const z = zony[k]; o[k] = +(sila * hl(1 - Math.hypot(z[0] - miesto[0], z[1] - miesto[1], z[2] - miesto[2]) / dosah)).toFixed(3); } return o; }

// ---------------------------------------------------------------- lietadlá
/** miesta na krídle závesného rogala, počiatok v závese, nos k −z (metre) */
export const ZONY_KRIDLA = { nos: [0, 0, -1.5], lave: [-3.4, 0, 0.3], prave: [3.4, 0, 0.3], hrazda: [0, -1.5, -0.1], kyl: [0, 0, 1.1] };
/** rýchlosť nárazu v m/s (61 km/h), od ktorej pilot náraz do zeme alebo múru neprežije */
export const SMRT = 17;
/** tvrdosť prekážok: strom a voda náraz stlmia, múr nie */
export const PREKAZKY = { zem: 1, svah: 1.1, kolaj: 1.15, dom: 1.3, strom: 0.55, les: 0.55, voda: 0.4, rogalo: 0.75 };

/**
 * Náraz alebo dosadnutie ľahkého lietadla. co = kľúč z PREKAZKY, v = rýchlosť voči zemi (m/s), vz = zvislá rýchlosť (dole je záporná), r = náklon (kladný = pravé krídlo dole),
 * brzda = pilot pred zemou odtlačil hrazdu, kolesa = má kolieska alebo podvozok, pristatie = dotyk so zemou na mieste, kde sa pristáť dá, strana = −1 alebo 1, ktorým krídlom zachytil, s = semeno.
 * Vráti { sila, stupen, casti: { nos, lave, prave, hrazda, kyl, plachta }, miesto, pilot: 'ok' | 'otraseny' | 'zraneny' | 'mrtvy', sk: [6 čísel 0 až 100 pre hangár: plachta, rúrky, laná, postroj, čistota, kontrola] }.
 */
export function narazLietadla({ co = 'zem', v = 0, vz = 0, r = 0, brzda = false, kolesa = false, pristatie = false, strana = 0, s = 1, typ = 'zaves' }) {
  if (typ === 'padak') return narazPadaka({ co, v, vz, r, brzda, pristatie, strana, s }); if (typ !== 'zaves' && STROJE[typ]) return narazStroja(typ, { co, v, vz, r, pristatie, strana, s });
  const tv = PREKAZKY[co] || 1, bok = Math.abs(r) > 0.3 ? (r > 0 ? 1 : -1) : 0; let sila, miesto;
  if (pristatie || co === 'zem' || co === 'svah' || co === 'kolaj' || co === 'voda') {
    // nohami sa dá dobehnúť len malá rýchlosť, na kolieskach viac; čo je navyše, ide do nosa a hrazdy
    const rn = Math.max(0, -vz - (kolesa ? 2.8 : 2.2)), rt = Math.max(0, v - (kolesa ? 16 : brzda ? 7.5 : 6)), rb = Math.max(0, Math.abs(r) - 0.3) * 6;
    sila = med((rn * 1.1 + rt * 0.5 + rb * (v > 2 ? 1 : 0.3)) / 8 * tv + (pristatie ? 0 : 0.16), 0, 1);
    miesto = bok && rb > rn && rb > rt * 0.5 ? (bok > 0 ? 'prave' : 'lave') : rt * 0.5 > rn ? 'nos' : 'hrazda';
  } else {
    sila = med(silaNarazu(Math.hypot(v, vz), { tvrdost: tv, znic: 19 }) + 0.12, 0, 1);
    miesto = co === 'dom' ? 'nos' : (strana || bok || (nahoda(s) > 0.5 ? 1 : -1)) > 0 ? 'prave' : 'lave';
  }
  const Z = ZONY_KRIDLA, c = rozdel(sila, Z, Z[miesto], miesto === 'nos' || miesto === 'hrazda' ? 2.6 : 3.6); c[miesto] = +sila.toFixed(3);
  if (miesto === 'nos') c.hrazda = +Math.max(c.hrazda, sila * 0.8).toFixed(3); // pri zapichnutí nosa pilot preletí hrazdou a ohne bočné rúrky
  const kr = Math.max(c.lave, c.prave); c.plachta = +med(co === 'strom' || co === 'les' ? 0.35 + sila * 0.8 : co === 'voda' ? 0 : Math.max(kr * 0.9, c.nos * 0.5) - 0.15, 0, 1).toFixed(3);
  // strom a voda náraz stlmia; do zeme, svahu a múru sa pri veľkej rýchlosti dá aj zabiť (majiteľ 1. 1. 2027)
  const st = stupen(sila), rych = Math.hypot(v, vz), makke = co === 'voda' || co === 'strom' || co === 'les', pilot = co === 'voda' || st < 2 ? (st ? 'otraseny' : 'ok') : makke ? (rych > 19 ? 'zraneny' : 'otraseny') : st < 3 ? (sila > 0.6 ? 'zraneny' : 'otraseny') : rych >= SMRT ? 'mrtvy' : 'zraneny';
  const sk = [c.plachta, Math.max(c.nos, kr, c.hrazda, c.kyl), 0.7 * Math.max(kr, c.hrazda), sila * 0.6, co === 'voda' ? 1 : 0.3 + sila * 0.7, 0].map((x) => Math.round(med(x, 0, 1) * 100));
  return { co, sila: +sila.toFixed(3), stupen: st, casti: c, miesto, pilot: sila < 0.12 ? 'ok' : pilot, sk };
}
/**
 * Stroje s trupom. dosad = zvislá rýchlosť, ktorú podvozok znesie (m/s), dobeh = najväčšia rýchlosť dotyku voči zemi, bok = znesie šmyk do boku (vrtuľník na lyžinách nie),
 * znic = rýchlosť nárazu, pri ktorej je stroj zničený, smrt = od akej posádka náraz neprežije (kabína chráni viac ako postroj), zony = miesta na stroji, počiatok v ťažisku, nos k −z.
 * sk mieri na časti hangára v poradí: poťah alebo plachta, konštrukcia, riadenie a laná, kabína alebo postroj, čistota, kontrola.
 */
export const STROJE = {
  motor: { dosad: 2.8, dobeh: 24, bok: 1, znic: 22, smrt: 19, zony: { nos: [0, 0, -1.6], lave: [-4, 2, 0.3], prave: [4, 2, 0.3], podvozok: [0, -0.8, 0], vrtula: [0, 0.3, 1.3] } },
  vetron: { dosad: 2.5, dobeh: 34, bok: 1, znic: 30, smrt: 24, zony: { nos: [0, 0, -3], lave: [-6, 0.2, 0], prave: [6, 0.2, 0], podvozok: [0, -0.7, -0.3], chvost: [0, 0.6, 4] } },
  lietadlo: { dosad: 3.2, dobeh: 42, bok: 1, znic: 34, smrt: 26, zony: { nos: [0, 0, -2.6], lave: [-4.5, 0.6, 0], prave: [4.5, 0.6, 0], podvozok: [0, -1.1, -0.4], chvost: [0, 0.5, 4.2], vrtula: [0, 0, -3] } },
  vrtulnik: { dosad: 2.6, dobeh: 6, bok: 0, znic: 24, smrt: 20, zony: { nos: [0, 0, -2.2], podvozok: [0, -1.2, 0], chvost: [0, 0.4, 5], rotor: [0, 1.9, 0], lave: [-1, 0, 0], prave: [1, 0, 0] } },
};
function narazStroja(typ, { co, v, vz, r, pristatie, strana, s }) {
  const S = STROJE[typ], tv = PREKAZKY[co] || 1, bok = Math.abs(r) > 0.25 ? (r > 0 ? 1 : -1) : 0, zem = pristatie || co === 'zem' || co === 'kolaj' || co === 'voda'; let sila, miesto; // svah je pre stroj s trupom čelná prekážka
  if (zem) { const rn = Math.max(0, -vz - S.dosad), rt = Math.max(0, v - S.dobeh), rb = Math.max(0, Math.abs(r) - 0.25) * (S.bok ? 6 : 14); sila = med((rn * 1.1 + rt * 0.35 + rb) / 9 * tv + (pristatie ? 0 : 0.16), 0, 1); miesto = bok && rb >= rn ? (S.zony.rotor ? 'rotor' : bok > 0 ? 'prave' : 'lave') : rt * 0.35 > rn ? 'nos' : 'podvozok'; }
  else { sila = med(silaNarazu(Math.hypot(v, vz), { tvrdost: tv, znic: S.znic }) + 0.1, 0, 1); miesto = co === 'dom' || co === 'svah' ? 'nos' : (strana || bok || (nahoda(s) > 0.5 ? 1 : -1)) > 0 ? 'prave' : 'lave'; }
  const c = rozdel(sila, S.zony, S.zony[miesto], 3.5); c[miesto] = +sila.toFixed(3); if (S.zony.vrtula && miesto === 'nos') c.vrtula = +Math.max(c.vrtula, sila).toFixed(3); if (S.zony.rotor && sila > 0.5) c.rotor = +Math.max(c.rotor, sila * 0.9).toFixed(3); // prevrátený vrtuľník si vždy zničí rotor
  const st = stupen(sila), rych = Math.hypot(v, vz), makke = co === 'voda' || co === 'strom' || co === 'les', pilot = st < 2 ? (st ? 'otraseny' : 'ok') : makke ? (rych > S.smrt + 6 ? 'zraneny' : 'otraseny') : st < 3 ? (sila > 0.6 ? 'zraneny' : 'otraseny') : rych >= S.smrt ? 'mrtvy' : 'zraneny';
  const kr = Math.max(c.lave || 0, c.prave || 0), sk = [Math.max(kr * 0.8, (c.chvost || 0) * 0.5), Math.max(c.nos || 0, kr, c.podvozok || 0, c.chvost || 0, c.rotor || 0), Math.max(c.vrtula || 0, c.rotor || 0, 0.6 * (c.chvost || 0)), sila * 0.6, co === 'voda' ? 1 : 0.3 + sila * 0.7, 0].map((x) => Math.round(med(x, 0, 1) * 100));
  return { co, typ, sila: +sila.toFixed(3), stupen: st, casti: c, miesto, pilot: sila < 0.12 ? 'ok' : pilot, sk };
}
/** druhy strojov v poradí, v akom sa posielajú ostatným hráčom */
export const TYPY = ['zaves', 'motor', 'vetron', 'lietadlo', 'vrtulnik', 'padak'];
/**
 * Padákový klzák nemá rúrky: plachta sa zaklopí alebo spadne, trhá sa o stromy, šnúry sa zamotajú a potrhajú, náraz berie sedačka s chráničom a nohy pilota.
 * Nohami sa dá dobehnúť asi 6 m/s, klesanie nad 2,5 m/s (zaklopená plachta, prepadnutie) už bolí. sk: plachta, nič, šnúry, sedačka, čistota, kontrola.
 */
function narazPadaka({ co, v, vz, r, brzda, pristatie, strana, s }) {
  const tv = PREKAZKY[co] || 1, zem = pristatie || co === 'zem' || co === 'svah' || co === 'kolaj' || co === 'voda', strom = co === 'strom' || co === 'les', rych = Math.hypot(v, vz); let sila;
  if (zem) { const rn = Math.max(0, -vz - 2.5), rt = Math.max(0, v - (brzda ? 7 : 6)); sila = med((rn * 1.3 + rt * 0.5 + Math.max(0, Math.abs(r) - 0.5) * 3) / 8 * tv + (pristatie ? 0 : 0.14), 0, 1); } else sila = med(silaNarazu(rych, { tvrdost: tv, znic: 17 }) + 0.1, 0, 1);
  const bok = (strana || (Math.abs(r) > 0.2 ? Math.sign(r) : nahoda(s) > 0.5 ? 1 : -1)) > 0 ? 'prave' : 'lave', c = { plachta: +med(strom ? 0.4 + sila * 0.7 : co === 'voda' ? 0.1 : sila * 0.3, 0, 1).toFixed(3), snury: +med(strom ? 0.3 + sila * 0.6 : co === 'rogalo' ? 0.5 + sila * 0.4 : sila * 0.35, 0, 1).toFixed(3), sedacka: +med(strom ? sila * 0.3 : sila * 0.85, 0, 1).toFixed(3) };
  const st = stupen(sila), pilot = st < 2 || co === 'voda' ? (st ? 'otraseny' : 'ok') : strom ? (rych > 17 ? 'zraneny' : 'otraseny') : st < 3 ? (sila > 0.55 ? 'zraneny' : 'otraseny') : rych >= 15 ? 'mrtvy' : 'zraneny';
  return { co, typ: 'padak', sila: +sila.toFixed(3), stupen: st, casti: c, miesto: bok, pilot: sila < 0.12 ? 'ok' : pilot, sk: [c.plachta, 0, c.snury, c.sedacka, co === 'voda' ? 1 : 0.3 + sila * 0.7, 0].map((x) => Math.round(med(x, 0, 1) * 100)) };
}
const CAST = { snury: ['zamotané šnúry', 'potrhané šnúry'], sedacka: ['odretá sedačka', 'zničený chránič sedačky'], podvozok: ['ohnutý podvozok', 'zlomený podvozok'], chvost: ['pokrčený chvost', 'odlomený chvost'], vrtula: ['ohnutá vrtuľa', 'zlomená vrtuľa'], rotor: ['poškodené listy rotora', 'zničený rotor'], nos: ['ohnutý nos krídla', 'zlomená kýlová rúrka pri nose'], lave: ['ohnutá ľavá nábežná rúrka', 'zlomená ľavá nábežná rúrka'], prave: ['ohnutá pravá nábežná rúrka', 'zlomená pravá nábežná rúrka'], hrazda: ['ohnutá bočná rúrka hrazdy', 'zlomená bočná rúrka hrazdy'], kyl: ['ohnutý koniec kýlovej rúrky', 'zlomená kýlová rúrka'], plachta: ['natrhnutá plachta', 'roztrhnutá plachta'] };
/** zoznam škôd slovami, najhoršie prvé; prázdny, keď sa nič nestalo */
export function opisSkod(res) { const T = res.typ && res.typ !== 'zaves' ? { ...CAST, nos: ['pokrčený nos trupu', 'rozbitý nos trupu'], lave: ['poškodené ľavé krídlo', 'zlomené ľavé krídlo'], prave: ['poškodené pravé krídlo', 'zlomené pravé krídlo'], ...(res.typ === 'vrtulnik' ? { lave: ['preliačený ľavý bok', 'rozbitý ľavý bok'], prave: ['preliačený pravý bok', 'rozbitý pravý bok'] } : {}) } : CAST; return Object.entries(res.casti).filter(([, x]) => x >= 0.2).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, x]) => T[k][x >= 0.55 ? 1 : 0]); }
/** veta o pilotovi: vecne, bez krvi */
export const PILOT = { ok: 'Tebe sa nič nestalo.', otraseny: 'Si otrasený a doškriabaný, ale celý.', zraneny: 'Si zranený, pár dní si poležíš.', mrtvy: 'Taký náraz pilot neprežil.' };
