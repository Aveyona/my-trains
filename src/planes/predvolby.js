// Predvoľby počasia v My Planes: hráč si jednu vyberie pred štartom a platí len preňho. Poloha lietadiel, vlakov a čas mapy ostávajú spoločné.
// Súbor nesiaha na window, Three.js ani na hru, číta ho aj stránka /my-planes. Nová predvoľba = nový záznam v PREDVOLBY, nič iné netreba.
// Záznam: id, n = názov, p = popis do 60 znakov, info = riadky pre menu, a pri všetkých okrem živého:
//   rok = jar, leto, jesen, zima; den = deň v roku (výška slnka); hod = hodina na oblohe (letný čas od apríla do októbra)
//   obl 0–1 oblačnosť, sivo 0–1 sivosť oblohy, vis = dohľad v m, dazd, sneh, tma = tmavé mraky 0–1 (nepovinné okrem obl a vis)
//   ter = sila termiky v %, dno = spodok oblakov m n. m., turb = nárazy v %, veze = 1: búrkové mraky na obzore
//   vie = vietor v 300, 1 000, 2 000 a 3 500 m n. m.: [o koľko stupňov je stočený od smeru dňa, m/s]
//   hmla = { nad, hust }: hmla v doline, koľko metrov nad jej dnom končí a hustota 0–1
// Smer vetra platí celý deň a premenlivé počasie ho nemení, mení len silu. Denné počasie pre hlásenia v chate dáva mytn_planes_pocasie_dna() v includes/planes-pocasie-dna.php, tabuľka vetra tam musí sedieť s PREDVOLBY (stráži tools/skusky/planes-predvolby.mjs).
// Smer vetra: na každý deň ho náhodne vyberá server (mytn_planes_vetry v includes/planes.php) a je rovnaký pre všetkých. Živé počasie má skutočný smer. Platí aj na Prednom Choči: keď tam fúka do chrbta, pilot sa to dozvie pred štartom (Choc.vietorStart).
export const PREDVOLBY = [
  { id: 'zive', n: 'Živé počasie', p: 'Skutočné počasie a hodina, rovnaké ako vo vlakoch.', info: [['Vietor', 'skutočný'], ['Hodina', 'skutočná']] },
  { id: 'termika', n: 'Leto s termikou', p: 'Slnečné popoludnie, silné stúpavé prúdy.', info: [['Vietor', 'slabý'], ['Termika', 'silná']], rok: 'leto', den: 190, hod: 13.5, obl: 0.38, vis: 45000, ter: 140, dno: 2200, vie: [[0, 2], [0, 3], [10, 4], [20, 6]] },
  { id: 'svah', n: 'Veterno', p: 'Silný vietor, lietanie nad náveterným svahom.', info: [['Vietor', 'silný'], ['Termika', 'slabá']], rok: 'jesen', den: 275, hod: 14, obl: 0.6, sivo: 0.12, vis: 35000, ter: 25, dno: 2100, vie: [[0, 6], [0, 8.5], [5, 10], [15, 13]] },
  { id: 'rano', n: 'Pokojné ráno', p: 'Bezvetrie na motorové lietanie a balóny.', info: [['Vietor', 'takmer žiadny'], ['Termika', 'žiadna']], rok: 'leto', den: 190, hod: 7, obl: 0.25, vis: 30000, ter: 0, dno: 3000, vie: [[0, 0.5], [0, 1], [20, 2], [40, 4]] },
  { id: 'vecer', n: 'Zlatý podvečer', p: 'Nízke slnko, pokojný vzduch a posledné prúdy.', info: [['Vietor', 'slabý'], ['Termika', 'slabá']], rok: 'leto', den: 190, hod: 19.75, obl: 0.35, vis: 38000, ter: 60, dno: 2600, vie: [[0, 1.5], [0, 2.5], [10, 4], [20, 6]] },
  { id: 'zima', n: 'Zimný deň', p: 'Zasnežená krajina, studený a pokojný vzduch.', info: [['Vietor', 'slabý'], ['Termika', 'žiadna']], rok: 'zima', den: 30, hod: 11.5, obl: 0.45, vis: 35000, ter: 0, dno: 2400, vie: [[0, 2], [0, 4], [10, 6], [20, 9]] },
  { id: 'inverzia', n: 'Inverzia', p: 'V dolinách hmla, nad ňou slnko a kopce.', info: [['Vietor', 'slabý'], ['Termika', 'žiadna']], rok: 'jesen', den: 295, hod: 9.5, obl: 0.25, vis: 32000, ter: 0, dno: 3000, vie: [[0, 0.5], [0, 1.5], [10, 3], [20, 5]], hmla: { nad: 130, hust: 0.6 } },
  { id: 'burka', n: 'Pred búrkou', p: 'Silné prúdy, nárazy, tmavé mraky a prvé blesky.', info: [['Vietor', 'v nárazoch'], ['Termika', 'silná']], rok: 'leto', den: 190, hod: 16.5, obl: 0.8, sivo: 0.8, tma: 0.45, vis: 16000, ter: 170, dno: 1900, vie: [[0, 3.5], [5, 5.5], [10, 8], [15, 12]], turb: 35, veze: 1 },
];
/** Ako sa predvoľba počas hry mení. Kľúč zaklad = ona sama, ostatné sú odchýlky od nej.
 *  Odchýlka: n = názov, v = hlásenie vopred, z = hlásenie pri zmene, zle = rada, keď je nebezpečná (zv = iná rada v hlásení vopred), min = [od, do] trvanie v minútach, a = váha výberu zo základu, dalej = čo nasleduje (inak základ);
 *  hodnoty ako v PREDVOLBY (obl, sivo, tma, vis, dazd, sneh, ter, turb, hmla) a vk = násobok sily vetra, sk = o koľko stupňov sa vietor stočí. Ročné obdobie ani hodina sa nemenia. */
const DAZD = { sivo: 0.85, obl: 1, tma: 0.1, vis: 9000, dazd: 0.4, ter: 0 };
export const PRIEBEH = {
  vlastne: { zaklad: { min: [360, 360], pevne: 1, v: '', z: '' } }, // vlastné počasie z editora sa počas letu nemení
  termika: {
    zaklad: { min: [18, 32], v: 'obloha sa upokojí a slnko rozbehne termiku', z: 'Svieti slnko, prúdy sú pravidelné.' },
    kopy: { a: 3, n: 'pribúdajú oblaky', v: 'začnú rásť veľké oblaky a prúdy zosilnejú', z: 'Oblaky rastú, prúdy sú silnejšie.', min: [10, 16], obl: 0.68, sivo: 0.25, vis: 32000, ter: 180, turb: 12, vk: 1.3, dalej: ['burka', 'burka', 'zaklad'] },
    burka: { n: 'búrka', v: 'príde búrka s dažďom a nárazmi vetra', z: 'Je tu búrka.', zle: 'Pristaň alebo sa jej vyhni.', zv: 'Zamier na pristátie.', min: [10, 16], obl: 1, sivo: 0.95, tma: 0.8, vis: 6000, dazd: 0.8, ter: 20, turb: 60, vk: 2.6, sk: 35, dalej: ['vyjasnenie'] },
    vyjasnenie: { n: 'vyjasňuje sa', v: 'dážď prestane a vyjasní sa', z: 'Vyjasňuje sa, termika sa ešte len rozbieha.', min: [10, 16], obl: 0.35, vis: 55000, ter: 60, vk: 0.9, sk: 20 },
    vrstva: { a: 2, n: 'vysoká oblačnosť', v: 'slnko zakryje vysoká oblačnosť a termika zoslabne', z: 'Slnko je za oblakmi, termika slabne.', min: [10, 18], obl: 0.9, sivo: 0.4, vis: 32000, ter: 45, vk: 0.8 },
  },
  svah: {
    zaklad: { min: [18, 32], v: 'vietor sa ustáli, svah bude niesť rovnomerne', z: 'Vietor je rovnomerný, svah dobre nesie.' },
    silny: { a: 3, n: 'silný vietor', v: 'vietor zosilnie a bude v nárazoch', z: 'Vietor zosilnel a fúka v nárazoch.', zle: 'Drž sa ďalej od svahu, za hrebeňom vzduch prudko klesá.', min: [9, 15], obl: 0.7, sivo: 0.3, turb: 45, vk: 1.35, sk: 10 },
    slaby: { a: 2, n: 'vietor slabne', v: 'vietor zoslabne, svah ponesie menej', z: 'Vietor zoslabol, svah ponesie menej.', min: [9, 15], obl: 0.45, vk: 0.55 },
    prehanka: { a: 2, n: 'prehánka', v: 'príde prehánka s dažďom', z: 'Prší a vidno menej.', min: [9, 14], ...DAZD, turb: 25, vk: 1.15, sk: 25 },
  },
  rano: {
    zaklad: { min: [20, 35], v: 'vzduch sa utíši a bude dobre vidno', z: 'Vzduch je pokojný a dobre vidno.' },
    vanok: { a: 3, n: 'slabý vánok', v: 'začne fúkať slabý vánok', z: 'Fúka slabý vánok.', min: [10, 18], obl: 0.3, ter: 10, vk: 2.6 },
    opar: { a: 2, n: 'ranný opar', v: 'pribudne opar a bude vidno menej', z: 'Je opar, vidno menej.', min: [10, 16], obl: 0.35, sivo: 0.25, vis: 7000, vk: 0.5 },
    oblaky: { a: 2, n: 'oblačno', v: 'pribudnú oblaky', z: 'Zamračilo sa, vzduch ostáva pokojný.', min: [10, 18], obl: 0.85, sivo: 0.45, vis: 24000 },
  },
  vecer: {
    zaklad: { min: [18, 32], v: 'vráti sa večerné slnko a slabý vietor', z: 'Svieti večerné slnko a fúka slabý vietor.' },
    ticho: { a: 3, n: 'bezvetrie', v: 'vietor ustane a prúdy zoslabnú', z: 'Vietor ustal, prúdy slabnú.', min: [10, 18], obl: 0.25, ter: 15, vk: 0.3 },
    oblaky: { a: 2, n: 'oblačno', v: 'pribudnú oblaky a zakryjú slnko', z: 'Slnko je za oblakmi.', min: [10, 16], obl: 0.85, sivo: 0.4, vis: 26000, ter: 20 },
    vanok: { a: 2, n: 'večerný vietor', v: 'vietor trochu zosilnie', z: 'Vietor zosilnel.', min: [9, 15], obl: 0.45, ter: 40, vk: 2, sk: 20 },
  },
  zima: {
    zaklad: { min: [18, 32], v: 'bude polooblačno, vzduch sa upokojí', z: 'Je polooblačno a dobre vidno.' },
    sneh: { a: 3, n: 'sneženie', v: 'začne husto snežiť a bude zle vidno', z: 'Sneží a zle vidno.', zle: 'Leť nízko nad dolinou a hľadaj miesto na pristátie.', min: [9, 15], obl: 1, sivo: 0.85, vis: 2600, sneh: 0.55, turb: 15, vk: 1.3, sk: 20 },
    jasno: { a: 2, n: 'jasno', v: 'obloha sa vyjasní', z: 'Je jasno a vidno veľmi ďaleko.', min: [10, 18], obl: 0.15, vis: 55000, vk: 0.6 },
    vietor: { a: 2, n: 'studený vietor', v: 'zosilnie studený vietor', z: 'Studený vietor zosilnel.', min: [9, 15], obl: 0.65, sivo: 0.25, turb: 25, vk: 1.9, sk: 15 },
  },
  inverzia: {
    zaklad: { min: [18, 32], v: 'hmla v dolinách sa ustáli', z: 'V dolinách leží súvislá hmla, nad ňou svieti slnko.' },
    husta: { a: 3, n: 'hmla stúpa', v: 'hmla v dolinách zhustne a vystúpi vyššie', z: 'Hmla zhustla a siaha vyššie.', zle: 'Na letisko pod hmlou neuvidíš, pristaň na kopci alebo počkaj.', min: [10, 16], hmla: { nad: 190, hust: 0.85 } },
    riedka: { a: 3, n: 'hmla sa trhá', v: 'hmla sa začne trhať', z: 'Hmla sa trhá, dolinu už vidno.', min: [10, 18], obl: 0.3, ter: 10, hmla: { nad: 90, hust: 0.18 }, vk: 1.8 },
  },
  burka: {
    zaklad: { min: [12, 20], v: 'prúdy zosilnejú a na obzore porastú búrkové mraky', z: 'Blíži sa búrka, prúdy silnejú.', zle: 'Maj v dosahu miesto na pristátie.' },
    burka: { a: 1, n: 'búrka', v: 'príde búrka s lejakom, bleskami a silnými nárazmi', z: 'Je tu búrka.', zle: 'Okamžite pristaň.', zv: 'Začni hľadať miesto na pristátie.', min: [10, 16], obl: 1, sivo: 1, tma: 1, vis: 4500, dazd: 1, ter: 10, turb: 80, vk: 2.1, sk: 30, dalej: ['dazd'] },
    dazd: { n: 'slabší dážď', v: 'búrka odíde a ostane slabší dážď', z: 'Búrka odchádza, ešte prší.', min: [8, 13], ...DAZD, turb: 20, vk: 0.9, sk: 45, dalej: ['vyjasnenie'] },
    vyjasnenie: { n: 'vyjasňuje sa', v: 'prestane pršať a vyjasní sa', z: 'Po búrke sa vyjasnilo.', min: [10, 16], obl: 0.45, sivo: 0.1, tma: 0, vis: 45000, ter: 70, turb: 5, vk: 0.8, sk: 30, veze: 0 },
  },
};
const KLUC = 'plPocasie', JUH = 180, najdi = (id) => (VL && id === 'vlastne' ? VL : PREDVOLBY.find((q) => q.id === id));
/** Vlastné počasie z editora (includes/planes-pocasie.php, mypl_poc_vlastne): deviata voľba, len vo Voľnom lietaní. Má pevný smer vetra q.smer a počas letu sa nemení. */
let VL = null;
const SILA = (v) => (v < 1.5 ? 'takmer žiadny' : v < 4.5 ? 'slabý' : v < 8 ? 'stredný' : 'silný'), TERM = (t) => (t < 15 ? 'žiadna' : t < 80 ? 'slabá' : t < 130 ? 'stredná' : 'silná');
/** d = záznam zo servera alebo null; vráti, čo platí */
export function nastavVlastne(d) {
  const ok = d && d.rok && Array.isArray(d.vie) && d.vie.length === 4 && Number.isFinite(+d.smer); priebehy.delete('vlastne'); for (const k of [...pamat.keys()]) if (/^[el]vlastne/.test(k)) pamat.delete(k);
  VL = ok ? { ...d, id: 'vlastne', n: String(d.n || 'Vlastné počasie').slice(0, 40), smer: ((+d.smer % 360) + 360) % 360, p: 'Pripravené v editore. Len vo Voľnom lietaní, do súťaží sa let nepočíta.', info: [['Vietor', SILA(d.vie[1][1])], ['Termika', TERM(d.ter || 0)]] } : null; return VL;
}
/** voľby počasia pre menu: predvoľby a vlastné počasie, ak je uložené a nelieta sa online */
export const ponuka = (online = false) => (VL && !online ? [...PREDVOLBY, VL] : PREDVOLBY);
/** zvolená predvoľba; store = { get(kľúč, predvolené), set(kľúč, hodnota) } */
export const vybrana = (store) => najdi(store.get(KLUC, '')) || PREDVOLBY[0];
/** uloží voľbu do prehliadača a vráti ju */
export const zvol = (store, id) => { const q = najdi(id) || PREDVOLBY[0]; store.set(KLUC, q.id); return q; };

let F = null;
/** odkiaľ dnes fúka v stupňoch; vetry = { 'RRRR-MM-DD': stupne } zo servera (CFG.vetry), deň je podľa Slovenska */
export function smerDna(vetry, ms = Date.now()) { F ||= new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bratislava', year: 'numeric', month: '2-digit', day: '2-digit' }); const v = vetry && vetry[F.format(ms)]; return Number.isFinite(v) ? v : JUH; }
const STRANY = ['zo severu', 'zo severovýchodu', 'z východu', 'z juhovýchodu', 'z juhu', 'z juhozápadu', 'zo západu', 'zo severozápadu'];
/** riadky pre menu aj so smerom dňa */
export const riadky = (q, vetry) => q.info.map(([k, t]) => [k, k === 'Vietor' && q.rok && q.vie[1][1] > 1 ? `${t}, ${STRANY[Math.round((q.smer ?? smerDna(vetry)) / 45) % 8]}` : t]);

const pamat = new Map(), raz = (k, f) => { if (!pamat.has(k)) pamat.set(k, f()); return pamat.get(k); };
/** vietor predvoľby [[odkiaľ °, m/s]] v smere dňa */
const vetor = (q, sm) => q.vie.map(([d, v]) => [(sm + d) % 360, v]);
/** tvar pre engine (pole `predvolba` v docs/engine.md), sm = smer dňa; pri živom počasí null. Rovnaká voľba vráti ten istý objekt, podľa toho engine spozná zmenu. */
export const preEngine = (q, sm = JUH) => (!q || !q.rok ? null : raz('e' + q.id + sm, () => { const [d, v] = vetor(q, sm)[0], a = d * Math.PI / 180; return { id: q.id, rok: q.rok, den: q.den, hod: q.hod, obl: q.obl, sivo: q.sivo || 0, vis: q.vis, dazd: q.dazd || 0, sneh: q.sneh || 0, burka: q.tma || 0, w: [-Math.sin(a) * v, Math.cos(a) * v], hmla: q.hmla || null }; }));
/** miesta, odkiaľ sa štartuje: Lisková a Choč, Poprad, Košice */
const MIESTA = [[19.33, 49.1], [20.25, 49.07], [21.25, 48.67]];
/** údaje v tvare editora počasia pre triedu MapaPocasia (vietor, termika, objekty); pri živom počasí null */
export const preLet = (q, sm = JUH) => (!q || !q.rok ? null : raz('l' + q.id + sm, () => {
  const V = vetor(q, sm), o = [], bod = (x, y) => [Math.round(x * 1e7), Math.round(y * 1e7)], den = { od: 0, do: 24 }; if (q.turb) o.push({ k: 'narazy', t: 'vietor', p: bod(19.7, 48.7), r: 9e5, /* bez v: len nárazy, vietor podľa výšky ostáva */ turb: q.turb, ...den });
  if (q.veze) MIESTA.forEach(([x, y], i) => [[-38, 7200], [14, 7800]].forEach(([u, d], j) => { const a = (sm + u) * Math.PI / 180; o.push({ k: 'veza' + i + j, t: 'oblak', p: bod(x + Math.sin(a) * d / 73000, y + Math.cos(a) * d / 111320), q: 16, r: 2100, dno: 1900, vrch: 7000, kr: 100, ...den }); })); // prichádzajú od vetra
  return { z: { rezim: 'vlastne', ter: q.ter, od: 0, do: 24, obl: q.obl * 100, dno: q.dno, vid: q.vis / 1000, dazd: (q.dazd || 0) * 100, vie: V }, o };
}));

// ------------------------------------------------------------ zmeny počas hry
// Priebeh sa nikam neukladá ani nesťahuje: ráta sa zo spoločného času a z náhodného čísla dňa, ktoré dáva server (mytn_planes_semena), preto ho majú všetci s rovnakou predvoľbou rovnaký. Bez čísla zo servera sa použije dátum.
const MIN = 6e4, USEK = 6 * 60 * MIN, PRECHOD = 4 * MIN, VOPRED = 5 * MIN, med = (x, a, b) => Math.max(a, Math.min(b, x)), mix = (a, b, k) => a + (b - a) * k;
const nahoda = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return () => { h = (h + 0x6d2b79f5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const denKluc = (ms) => { smerDna(null, ms); return F.format(ms); }, uhol = (a) => ((a + 540) % 360 + 360) % 360 - 180;
/** úsek šiestich hodín rozdelený na fázy [{ id, od, do, r (sila), u (odchýlka smeru) }], začína základom */
function usek(q, S, n) {
  const od = n * USEK, r = nahoda(`${q.id}:${n}:${(S && S[denKluc(od)]) ?? denKluc(od)}`), P = PRIEBEH[q.id], L = [], z = Object.keys(P).flatMap((k) => Array(P[k].a || 0).fill(k)); let t = od, id = 'zaklad';
  while (t < od + USEK) { const p = P[id], d = Math.round(mix(p.min[0], p.min[1], r())) * MIN; L.push({ id, od: t, do: t + d, r: p.pevne ? (r(), 1) : 0.9 + 0.2 * r(), u: (r() * 2 - 1) * 14 }); t += d; const D = p.dalej || (id === 'zaklad' ? z : ['zaklad']); id = D[Math.floor(r() * D.length)]; }
  let k = L.length - 1; if (k && od + USEK - L[k].od < 10 * MIN) { L.pop(); k--; } L[k].do = od + USEK; return L;
}
/** počasie jednej fázy ako čísla */
function hodnoty(q, f, vetry) {
  const p = PRIEBEH[q.id][f.id], v = (k, d = 0) => p[k] ?? q[k] ?? d, h = p.hmla || q.hmla || { nad: 0, hust: 0 };
  return { obl: v('obl'), sivo: v('sivo'), tma: v('tma'), vis: v('vis'), dazd: v('dazd'), sneh: v('sneh'), ter: v('ter'), turb: v('turb'), veze: v('veze'), nad: h.nad, hust: h.hust, vk: (p.vk ?? 1) * f.r, sm: q.smer ?? smerDna(vetry, f.od) }; /* majiteľ 1. 1. 2027: smer vetra vyberá server na celý deň, premenlivé počasie mení len silu (sk a u sa už nepoužívajú) */
}
const kam = (q, h) => STRANY[Math.round((((h.sm + q.vie[1][0]) % 360 + 360) % 360) / 45) % 8], sila = (q, h) => q.vie[1][1] * h.vk;

/** Premenlivé počasie predvoľby q; c = { vetry, semena } zo stránky. krok(ms) ho posunie na daný spoločný čas a prepíše engine a let, tie isté objekty ostávajú po celý čas. */
export class Priebeh {
  constructor(q, c = {}) { this.q = q; this.c = c; this.U = new Map(); this.engine = { ...preEngine(q), w: [0, 0], hmla: q.hmla ? { ...q.hmla } : null }; this.let = structuredClone(preLet({ ...q, turb: 1, veze: 1 }, q.smer ?? smerDna(c.vetry))); this.hl = ''; }
  faza(ms) {
    const n = Math.floor(ms / USEK), daj = (i) => { if (!this.U.has(i)) { if (this.U.size > 4) this.U.clear(); this.U.set(i, usek(this.q, this.c.semena, i)); } return this.U.get(i); }, L = daj(n), i = L.findIndex((f) => ms < f.do); return { f: L[i], pred: L[i - 1] || daj(n - 1).at(-1), dalej: L[i + 1] || daj(n + 1)[0] };
  }
  /** hodnoty v čase, prechod medzi fázami trvá 4 minúty */
  v(ms) {
    const { f, pred } = this.faza(ms), A = hodnoty(this.q, pred, this.c.vetry), B = hodnoty(this.q, f, this.c.vetry), x = med((ms - f.od) / PRECHOD, 0, 1), k = x * x * (3 - 2 * x), o = {};
    for (const j of Object.keys(B)) o[j] = mix(A[j], B[j], k); o.vis = Math.exp(mix(Math.log(A.vis), Math.log(B.vis), k)); o.sm = A.sm + uhol(B.sm - A.sm) * k; return o;
  }
  krok(ms) {
    if (this.t !== undefined && Math.abs(ms - this.t) < 1000) return this; this.t = ms; const o = this.v(ms), q = this.q, E = this.engine, D = this.let, V = vetor(q, (o.sm + 720) % 360).map(([s, v]) => [s, v * o.vk]), a = V[0][0] * Math.PI / 180;
    Object.assign(E, { obl: o.obl, sivo: o.sivo, vis: o.vis, dazd: o.dazd < 0.02 ? 0 : o.dazd, sneh: o.sneh < 0.02 ? 0 : o.sneh, burka: o.tma }); E.w[0] = -Math.sin(a) * V[0][1]; E.w[1] = Math.cos(a) * V[0][1]; if (E.hmla) { E.hmla.nad = o.nad; E.hmla.hust = o.hust; }
    Object.assign(D.z, { ter: o.ter, obl: o.obl * 100, vid: o.vis / 1000, dazd: E.dazd * 100, vie: V }); for (const u of D.o) if (u.t === 'vietor') u.turb = o.turb; else u.sila = o.veze; return this;
  }
  /** čo platí teraz a čo príde: { id, n názov, zle, dalej: { n, min, zle } alebo null, keď sa 45 minút nič nezmení } */
  stav(ms) { const P = PRIEBEH[this.q.id], { f, dalej: d } = this.faza(ms), n = (x) => P[x.id].n || this.q.n.toLowerCase(), min = Math.ceil((d.od - ms) / MIN); return { id: f.id, n: n(f), zle: P[f.id].zle || '', dalej: d.id === f.id || min > 45 ? null : { n: n(d), min, zle: !!P[d.id].zle } }; }
  /** hlásenie pre pilota { t, zle }, každé raz: päť minút vopred, pri nebezpečnej zmene aj minútu vopred, a keď sa počasie začne meniť; inak null */
  hlasenie(ms) {
    const { q } = this, P = PRIEBEH[q.id], { f, pred, dalej: d } = this.faza(ms), daj = (k, t, zle) => (this.hl === k ? null : ((this.hl = k), { t, zle })), vie = (x, y) => { const a = hodnoty(q, x, this.c.vetry), b = hodnoty(q, y, this.c.vetry), s = Math.round(sila(q, b)), r = s - Math.round(sila(q, a)); return Math.abs(r) >= 2 || (s > 2 && Math.abs(uhol(b.sm - a.sm)) > 30) ? ` Vietor ${kam(q, b)}, ${s} m/s.` : ''; };
    const p = P[d.id], m = d.od - ms; if (d.id !== f.id && m <= VOPRED) { const bl = p.zle && m <= MIN; return daj(`${d.od}${bl ? 'b' : 'a'}`, `O ${m > 90000 ? Math.round(m / MIN) + ' ' + (Math.round(m / MIN) > 4 ? 'minút' : 'minúty') : 'minútu'}: ${p.v}.${vie(f, d)}${p.zle ? ' ' + (p.zv || p.zle) : ''}`, !!p.zle); }
    if (pred.id !== f.id && ms - f.od < PRECHOD) { const c = P[f.id]; return daj(`${f.od}z`, `${c.z}${vie(pred, f)}${c.zle ? ' ' + c.zle : ''}`, !!c.zle); } return null;
  }
}
const priebehy = new Map();
/** spoločný priebeh predvoľby pre hru aj menu, pri živom počasí null */
export const priebeh = (q, c) => { if (!q || !q.rok) return null; if (!priebehy.has(q.id)) priebehy.set(q.id, new Priebeh(q, c)); return priebehy.get(q.id); };
/** riadok pre menu, napríklad „Teraz pribúdajú oblaky, o 12 min búrka“; pri živom počasí prázdny */
export function teraz(q, c, ms = Date.now()) { const p = priebeh(q, c); if (!p) return ''; const s = p.stav(ms); return `Teraz ${s.n}${s.dalej ? `, o ${s.dalej.min} min ${s.dalej.n}` : ''}`; }
