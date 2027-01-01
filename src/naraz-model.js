// Spoločný model nárazu pre vlaky aj lietadlá (My Trains a My Planes): sila nárazu z rýchlosti, uhla, hmotnosti a tvrdosti prekážky, rozdelenie škody na časti stroja a slovný opis.
// Bez Three.js a bez hry: rovnaký výpočet používa ničenie vlakov (src/nicenie.js), havária rogala (src/let-havaria.js) aj skúšky. Výsledok závisí len od vstupu a semena, každý hráč ho preto vidí rovnaký.
const med = (x, a, b) => Math.max(a, Math.min(b, x)), hl = (t) => { t = med(t, 0, 1); return t * t * (3 - 2 * t); };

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
export function narazLietadla({ co = 'zem', v = 0, vz = 0, r = 0, brzda = false, kolesa = false, pristatie = false, strana = 0, s = 1 }) {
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
const CAST = { nos: ['ohnutý nos krídla', 'zlomená kýlová rúrka pri nose'], lave: ['ohnutá ľavá nábežná rúrka', 'zlomená ľavá nábežná rúrka'], prave: ['ohnutá pravá nábežná rúrka', 'zlomená pravá nábežná rúrka'], hrazda: ['ohnutá bočná rúrka hrazdy', 'zlomená bočná rúrka hrazdy'], kyl: ['ohnutý koniec kýlovej rúrky', 'zlomená kýlová rúrka'], plachta: ['natrhnutá plachta', 'roztrhnutá plachta'] };
/** zoznam škôd slovami, najhoršie prvé; prázdny, keď sa nič nestalo */
export function opisSkod(res) { return Object.entries(res.casti).filter(([, x]) => x >= 0.2).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, x]) => CAST[k][x >= 0.55 ? 1 : 0]); }
/** veta o pilotovi: vecne, bez krvi */
export const PILOT = { ok: 'Tebe sa nič nestalo.', otraseny: 'Si otrasený a doškriabaný, ale celý.', zraneny: 'Si zranený, pár dní si poležíš.', mrtvy: 'Taký náraz pilot neprežil.' };
