// Predvoľby počasia v My Planes: hráč si jednu vyberie pred štartom a platí len preňho. Poloha lietadiel, vlakov a čas mapy ostávajú spoločné.
// Súbor nesiaha na window, Three.js ani na hru, číta ho aj stránka /my-planes. Nová predvoľba = nový záznam v PREDVOLBY, nič iné netreba.
// Záznam: id, n = názov, p = popis do 60 znakov, info = riadky pre menu, a pri všetkých okrem živého:
//   rok = jar, leto, jesen, zima; den = deň v roku (výška slnka); hod = hodina na oblohe (letný čas od apríla do októbra)
//   obl 0–1 oblačnosť, sivo 0–1 sivosť oblohy, vis = dohľad v m, dazd, sneh, tma = tmavé mraky 0–1 (nepovinné okrem obl a vis)
//   ter = sila termiky v %, dno = spodok oblakov m n. m., turb = nárazy v %, veze = 1: búrkové mraky na obzore
//   vie = vietor v 300, 1 000, 2 000 a 3 500 m n. m.: [o koľko stupňov je stočený od smeru dňa, m/s]
//   hmla = { nad, hust }: hmla v doline, koľko metrov nad jej dnom končí a hustota 0–1
// Smer vetra: na každý deň ho náhodne vyberá server (mytn_planes_vetry v includes/planes.php) a je rovnaký pre všetkých. Kto štartuje z Predného Choča, má južný, inak by sa odtiaľ nedalo rozbehnúť. Živé počasie má skutočný.
export const PREDVOLBY = [
  { id: 'zive', n: 'Živé počasie', p: 'Skutočné počasie a hodina, rovnaké ako vo vlakoch.', info: [['Vietor', 'skutočný'], ['Hodina', 'skutočná']] },
  { id: 'termika', n: 'Leto s termikou', p: 'Slnečné popoludnie, silné stúpavé prúdy.', info: [['Vietor', 'slabý'], ['Termika', 'silná'], ['Hodina', '13:30']], rok: 'leto', den: 190, hod: 13.5, obl: 0.38, vis: 45000, ter: 140, dno: 2200, vie: [[0, 2], [0, 3], [10, 4], [20, 6]] },
  { id: 'svah', n: 'Veterno', p: 'Silný vietor, lietanie nad náveterným svahom.', info: [['Vietor', 'silný'], ['Termika', 'slabá'], ['Hodina', '14:00']], rok: 'jesen', den: 275, hod: 14, obl: 0.6, sivo: 0.12, vis: 35000, ter: 25, dno: 2100, vie: [[0, 6], [0, 8.5], [5, 10], [15, 13]] },
  { id: 'rano', n: 'Pokojné ráno', p: 'Bezvetrie na motorové lietanie a balóny.', info: [['Vietor', 'takmer žiadny'], ['Termika', 'žiadna'], ['Hodina', '6:30']], rok: 'leto', den: 190, hod: 6.5, obl: 0.25, vis: 30000, ter: 0, dno: 3000, vie: [[0, 0.5], [0, 1], [20, 2], [40, 4]] },
  { id: 'vecer', n: 'Zlatý podvečer', p: 'Nízke slnko, pokojný vzduch a posledné prúdy.', info: [['Vietor', 'slabý'], ['Termika', 'slabá'], ['Hodina', '19:45']], rok: 'leto', den: 190, hod: 19.75, obl: 0.35, vis: 38000, ter: 60, dno: 2600, vie: [[0, 1.5], [0, 2.5], [10, 4], [20, 6]] },
  { id: 'zima', n: 'Zimný deň', p: 'Zasnežená krajina, studený a pokojný vzduch.', info: [['Vietor', 'slabý'], ['Termika', 'žiadna'], ['Hodina', '11:30']], rok: 'zima', den: 30, hod: 11.5, obl: 0.45, vis: 35000, ter: 0, dno: 2400, vie: [[0, 2], [0, 4], [10, 6], [20, 9]] },
  { id: 'inverzia', n: 'Inverzia', p: 'V dolinách hmla, nad ňou slnko a kopce.', info: [['Vietor', 'slabý'], ['Termika', 'žiadna'], ['Hodina', '9:30']], rok: 'jesen', den: 295, hod: 9.5, obl: 0.25, vis: 32000, ter: 0, dno: 3000, vie: [[0, 0.5], [0, 1.5], [10, 3], [20, 5]], hmla: { nad: 130, hust: 0.4 } },
  { id: 'burka', n: 'Pred búrkou', p: 'Silné prúdy, nárazy a tmavé mraky na obzore.', info: [['Vietor', 'v nárazoch'], ['Termika', 'silná'], ['Hodina', '16:30']], rok: 'leto', den: 190, hod: 16.5, obl: 0.8, sivo: 0.5, tma: 0.28, vis: 16000, ter: 170, dno: 1900, vie: [[0, 3.5], [5, 5.5], [10, 8], [15, 12]], turb: 35, veze: 1 },
];
const KLUC = 'plPocasie', JUH = 180, najdi = (id) => PREDVOLBY.find((q) => q.id === id);
/** zvolená predvoľba; store = { get(kľúč, predvolené), set(kľúč, hodnota) } */
export const vybrana = (store) => najdi(store.get(KLUC, '')) || PREDVOLBY[0];
/** uloží voľbu do prehliadača a vráti ju */
export const zvol = (store, id) => { const q = najdi(id) || PREDVOLBY[0]; store.set(KLUC, q.id); return q; };

let F = null;
/** odkiaľ dnes fúka v stupňoch; vetry = { 'RRRR-MM-DD': stupne } zo servera (CFG.vetry), deň je podľa Slovenska */
export function smerDna(vetry, ms = Date.now()) { F ||= new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bratislava', year: 'numeric', month: '2-digit', day: '2-digit' }); const v = vetry && vetry[F.format(ms)]; return Number.isFinite(v) ? v : JUH; }
const STRANY = ['zo severu', 'zo severovýchodu', 'z východu', 'z juhovýchodu', 'z juhu', 'z juhozápadu', 'zo západu', 'zo severozápadu'];
/** riadky pre menu aj so smerom; choc = štartuje sa z Predného Choča */
export const riadky = (q, vetry, choc = false) => q.info.map(([k, t]) => [k, k === 'Vietor' && q.rok && q.vie[1][1] > 1 ? `${t}, ${STRANY[Math.round((choc ? JUH : smerDna(vetry)) / 45) % 8]}` : t]);

const pamat = new Map(), raz = (k, f) => { if (!pamat.has(k)) pamat.set(k, f()); return pamat.get(k); };
/** vietor predvoľby [[odkiaľ °, m/s]]; z Choča (sm nie je zadaný) fúka z juhu aspoň slabý vánok, v úplnom bezvetrí by sa rogalo bez motora neodlepilo */
const vetor = (q, sm) => q.vie.map(([d, v]) => [((sm ?? JUH) + d) % 360, sm === undefined ? Math.max(3.5, v) : v]);
/** tvar pre engine (pole `predvolba` v docs/engine.md), sm = smer dňa; pri živom počasí null. Rovnaká voľba vráti ten istý objekt, podľa toho engine spozná zmenu. */
export const preEngine = (q, sm) => (!q || !q.rok ? null : raz('e' + q.id + sm, () => { const [d, v] = vetor(q, sm)[0], a = d * Math.PI / 180; return { id: q.id, rok: q.rok, den: q.den, hod: q.hod, obl: q.obl, sivo: q.sivo || 0, vis: q.vis, dazd: q.dazd || 0, sneh: q.sneh || 0, burka: q.tma || 0, w: [-Math.sin(a) * v, Math.cos(a) * v], hmla: q.hmla || null }; }));
/** miesta, odkiaľ sa štartuje: Lisková a Choč, Poprad, Košice */
const MIESTA = [[19.33, 49.1], [20.25, 49.07], [21.25, 48.67]];
/** údaje v tvare editora počasia pre triedu MapaPocasia (vietor, termika, objekty); pri živom počasí null */
export const preLet = (q, sm) => (!q || !q.rok ? null : raz('l' + q.id + sm, () => {
  const V = vetor(q, sm), o = [], bod = (x, y) => [Math.round(x * 1e7), Math.round(y * 1e7)], den = { od: 0, do: 24 }; if (q.turb) o.push({ k: 'narazy', t: 'vietor', p: bod(19.7, 48.7), r: 9e5, sm: V[1][0], v: V[1][1], turb: q.turb, ...den });
  if (q.veze) MIESTA.forEach(([x, y], i) => [[-38, 7200], [14, 7800]].forEach(([u, d], j) => { const a = ((sm ?? JUH) + u) * Math.PI / 180; o.push({ k: 'veza' + i + j, t: 'oblak', p: bod(x + Math.sin(a) * d / 73000, y + Math.cos(a) * d / 111320), q: 2, r: 2100, dno: 1900, vrch: 7000, kr: 100, ...den }); })); // prichádzajú od vetra
  return { z: { rezim: 'vlastne', ter: q.ter, od: 0, do: 24, obl: q.obl * 100, dno: q.dno, vid: q.vis / 1000, dazd: (q.dazd || 0) * 100, vie: V }, o };
}));
