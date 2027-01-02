// My Planes, editor počasia: vlastnosti mapy, z ktorých hra ráta počasie (povrch a voda, prehrievanie slnkom, miesta vzniku stupákov, svahy podľa vetra, závetrie a rotory),
// ich podfarbenie na mape a náhľad, čo z nich pri skúšobnom vetre a hodine vznikne. Nič sa tu neukladá: ukladajú sa len ručné opravy (objekty 'uprava' v pocasie-mapa.js).
// Povrch, prehrievanie povrchu, miesta vzniku a hĺbka dolín sú z hotových vrstiev pre celé Slovensko (assets/termika, trieda Vlastnosti v mapa-vlastnosti.js, podáva sa ako `zdroj`, ručné opravy si pripočíta sama).
// Sklon k slnku sa ráta tu z výšok terénu, rovnako ako to robí hra. Kým dlaždica vrstiev nie je načítaná, ráta sa hrubý odhad z výšok.
const med = (x, a, b) => Math.max(a, Math.min(b, x)), hl = (a, b, x) => { const k = med((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
import { POVRCHY } from './mapa-vlastnosti.js';
export { POVRCHY };
const rgb = (f) => [1, 3, 5].map((i) => parseInt(f.slice(i, i + 2), 16));
export const povrch = (id) => POVRCHY[id] || POVRCHY[2];
/** druh skúšobného dňa: k = koľko slnka prejde cez oblaky, den = deň v roku, poludnie = hodina, keď je slnko najvyššie (letný a zimný čas) */
export const DNI = [{ id: 'leto', n: 'Letný deň', k: 1, den: 172, poludnie: 12.7 }, { id: 'polo', n: 'Polojasno', k: 0.65, den: 172, poludnie: 12.7 }, { id: 'zamr', n: 'Zamračené', k: 0.2, den: 172, poludnie: 12.7 }, { id: 'zima', n: 'Zimný deň', k: 0.5, den: 355, poludnie: 11.7 }];
export const den = (id) => DNI.find((d) => d.id === id) || DNI[0];
export const PODFARBENIA = [
  ['', 'Bez podfarbenia', ''],
  ['povrch', 'Povrch a voda', 'Od povrchu závisí, ako rýchlo sa zem prehrieva. Nad vodou a lesom stupáky nevznikajú, nad poľom a skalou áno.'],
  ['ohrev', 'Prehrievanie slnkom', 'Kam o zvolenej hodine svieti slnko a ako sa tam zem prehrieva. Mení sa počas dňa: ráno východné svahy, večer západné.'],
  ['spust', 'Miesta vzniku stupákov', 'Hrebene, vrcholy a hrany, kde sa teplý vzduch odtrhne od zeme.'],
  ['dolina', 'Hĺbka dolín', 'V hlbokých dolinách ráno drží studený vzduch a termika sa tam rozbieha neskôr.'],
  ['svah', 'Svahy podľa vetra', 'Pri skúšobnom vetre: oranžová strana svahu nosí, modrá klesá.'],
  ['rotor', 'Závetrie a rotory', 'Pri skúšobnom vetre: fialová je rozbitý vzduch za hrebeňom.'],
  ['hra', 'Čo z toho vypočíta hra', 'Všetko spolu: nosné svahy, závetrie, stupáky a kopovité oblaky nad nimi.'],
];
/** jednotkový smer k slnku [východ, sever, hore]; hore < 0 je noc */
export function slnko(hod, d, lat = 49) {
  const fi = lat * Math.PI / 180, dek = -23.44 * Math.PI / 180 * Math.cos(2 * Math.PI * (d.den + 10) / 365), t = (hod - d.poludnie) * 15 * Math.PI / 180;
  return [-Math.cos(dek) * Math.sin(t), Math.sin(dek) * Math.cos(fi) - Math.cos(dek) * Math.sin(fi) * Math.cos(t), Math.sin(dek) * Math.sin(fi) + Math.cos(dek) * Math.cos(fi) * Math.cos(t)];
}
const KROK = 110; // m, z akej vzdialenosti sa berie sklon; vypuklosť z trojnásobku
/** vlastnosti jedného miesta. zem(lon, lat) = výška; U = ručné opravy; S = smer k slnku; d = druh dňa; zdroj = hotové vrstvy alebo null
 *  → { povrch: id alebo -1 (nevieme), faktor: ohrev povrchu 0 až 2, ohrev 0 až 1 (teraz, so slnkom), spust 0 až 1, sklon } */
export function miesto(zem, lon, lat, U, S, d, zdroj) {
  const dx = KROK / (111320 * Math.cos(lat * Math.PI / 180)), dy = KROK / 111320, z = zem(lon, lat), e = zem(lon + dx, lat), w = zem(lon - dx, lat), n = zem(lon, lat + dy), s = zem(lon, lat - dy);
  const gx = (e - w) / (2 * KROK), gn = (n - s) / (2 * KROK), vyp = z - (zem(lon + 3 * dx, lat) + zem(lon - 3 * dx, lat) + zem(lon, lat + 3 * dy) + zem(lon, lat - 3 * dy)) / 4, sklon = Math.hypot(gx, gn), dl = Math.hypot(gx, gn, 1);
  const Z = zdroj && zdroj.bod(lon, lat); let pov = Z ? Z.povrch : (sklon < 0.0015 && Math.abs(e + w + n + s - 4 * z) < 0.25 && Math.abs(vyp) < 0.6 ? 0 : -1), fak = Z ? Z.ohrev / 100 : pov === 0 ? 0.1 : 1;
  if (Z) { for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const q = zdroj.bod(lon + a * dx, lat + b * dy) || Z; Z.ohrev += q.ohrev / 4; Z.spust += q.spust / 4; Z.dolina += q.dolina / 4; } Z.ohrev /= 2; Z.spust /= 2; Z.dolina /= 2; } // mriežka vrstiev má asi 230 m, okraje buniek sa zjemnia
  if (Z) return { povrch: Z.povrch, faktor: Z.ohrev / 100, ohrev: med((S[2] <= 0.02 ? 0 : Math.max(0, (-gx * S[0] - gn * S[1] + S[2]) / dl) * hl(0.02, 0.25, S[2])) * Z.ohrev / 100 * d.k, 0, 1.6), spust: Z.povrch === 0 ? 0 : Z.spust / 255, dolina: Z.dolina / 255, sklon };
  let sp = Z ? Z.spust / 255 : med(hl(3, 28, vyp) * 0.75 + hl(0.12, 0.45, sklon) * hl(0, 10, vyp) * 0.35, 0, 1);
  for (const u of U) { const x = (lon - u.p[0] / 1e7) * 111320 * Math.cos(lat * Math.PI / 180), y = (lat - u.p[1] / 1e7) * 111320, k = 1 - hl(u.r * 0.7, u.r, Math.hypot(x, y)); if (!k) continue; if (u.vr === 0) fak += (u.h / 100 - fak) * k; else if (u.vr === 1) sp += (u.h / 255 - sp) * k; else if (u.vr === 2 && k > 0.5) { pov = u.h; fak = povrch(u.h).ohrev / 100; } }
  const sl = S[2] <= 0.02 ? 0 : Math.max(0, (-gx * S[0] - gn * S[1] + S[2]) / dl) * hl(0.02, 0.25, S[2]);
  return { povrch: pov, faktor: fak, ohrev: med(sl * fak * d.k, 0, 1.6), spust: pov === 0 ? 0 : sp, dolina: 0, sklon };
}
const FARBA = {
  ohrev: (v) => v < 0.22 ? [60, 95, 170, (0.22 - v) * 520] : v < 0.5 ? [255, 215, 70, (v - 0.22) * 430] : v < 0.8 ? [255, 215 - (v - 0.5) * 380, 70 - (v - 0.5) * 130, 120 + (v - 0.5) * 230] : [235 + 0, 80 - Math.min(60, (v - 0.8) * 150), 30, 190],
  spust: (v) => [190, 40, 235, v < 0.45 ? 0 : 25 + (v - 0.45) * 340],
  svah: (v) => v > 0 ? [255, 120, 20, (v - 0.15) * 115] : [40, 110, 255, (-v - 0.15) * 115],
  rotor: (v) => [150, 30, 200, v < 0.04 ? 0 : 50 + v * 170],
};
/** podfarbenie záberu mapy po bunkách S × S bodov obrazovky. h = { co, W, Hh, S, gps, zem, U, hod, d, vzduch(lon, lat, zem) → { h, t } alebo null, zdroj }
 *  → { c: obrázok, T: stupáky [{ x, y, w }] pre náhľad hry, voda: počet buniek vody, neznamy: povrch zatiaľ nevieme } alebo null, ak chýba vietor */
/** to isté po kúskoch, aby stránka pri rátaní nezamrzla: krok(ms) ráta najviac toľko milisekúnd a vráti hotový výsledok, false = ešte nie je hotové, null = chýbajú údaje o prúdení */
export function podfarbeniePostupne(h) {
  const { co, S } = h, w = Math.ceil(h.W / S), v = Math.ceil(h.Hh / S), c = document.createElement('canvas'); c.width = w; c.height = v; const q = c.getContext('2d'), I = q.createImageData(w, v), Sl = slnko(h.hod, h.d), sk = new Float32Array(w * v), T = [], R = Math.max(3, Math.round(70 / S)); let voda = 0, neznamy = 0, n = 0, j2 = R, zle = false;
  const bunka = (i, j) => {
    const [lo, la] = h.gps((i + 0.5) * S, (j + 0.5) * S), k = (j * w + i) * 4, m = miesto(h.zem, lo, la, h.U, Sl, h.d, h.zdroj); let f = null;
    if (m.povrch === 0) voda++; else if (m.povrch < 0) neznamy++;
    if (co === 'povrch') f = m.povrch < 0 ? null : [...rgb(povrch(m.povrch).f), m.povrch === 0 ? 205 : 160];
    else if (co === 'dolina') f = [30, 60, 150, m.dolina < 0.05 ? 0 : 30 + m.dolina * 190];
    else if (co === 'ohrev') f = FARBA.ohrev(m.ohrev); else if (co === 'spust') f = FARBA.spust(m.spust);
    else { const a = h.vzduch(lo, la, h.zem(lo, la)); if (!a) return false; if (co === 'svah') f = FARBA.svah(a.h); else if (co === 'rotor') f = FARBA.rotor(a.t); else { f = a.t > 0.12 ? FARBA.rotor(a.t) : FARBA.svah(a.h); f[3] *= 0.8; sk[j * w + i] = a.t > 0.3 ? 0 : m.ohrev * (0.3 + 0.7 * m.spust); } }
    if (f) { I.data[k] = f[0]; I.data[k + 1] = f[1]; I.data[k + 2] = f[2]; I.data[k + 3] = med(f[3], 0, 205); } return true;
  };
  const stupaky = (j) => { for (let i = R; i < w - R; i++) { const s = sk[j * w + i]; if (s < 0.3) continue; let naj = true; for (let b = -R; b <= R && naj; b++) for (let a = -R; a <= R; a++) if ((a || b) && sk[(j + b) * w + i + a] > s) { naj = false; break; } if (naj && !T.some((t) => Math.hypot(t.x - (i + 0.5) * S, t.y - (j + 0.5) * S) < R * S)) T.push({ x: (i + 0.5) * S, y: (j + 0.5) * S, w: Math.round(med(s * 4.3, 0.5, 6) * 10) / 10 }); } };
  return { krok(ms = 1e9) {
    if (zle) return null; const t0 = performance.now();    while (n < w * v) { for (let e = Math.min(w * v, n + 64); n < e; n++) if (!bunka(n % w, (n / w) | 0)) { zle = true; return null; } if (performance.now() - t0 > ms) return false; }
    if (co === 'hra') while (j2 < v - R) { stupaky(j2++); if (performance.now() - t0 > ms) return false; }
    q.putImageData(I, 0, 0); return { c, T, voda, neznamy, co };
  } };
}
export const podfarbenie = (h) => podfarbeniePostupne(h).krok();
/** pruh legendy pre ľavý panel: [prechod CSS, text vľavo, text vpravo] */
export const LEGENDA = {
  povrch: null,
  ohrev: ['linear-gradient(90deg,#3c5faa,#3c5faa22 22%,#ffd74622 30%,#ffd746 55%,#eb5028)', 'v tieni, chladné', 'prehriate'],
  spust: ['linear-gradient(90deg,#be28eb11,#be28eb)', 'stupák tu nevznikne', 'odtrháva sa tu'],
  svah: ['linear-gradient(90deg,#286eff,#286eff22 46%,#ff781422 54%,#ff7814)', 'pri svahu klesá', 'pri svahu stúpa'],
  rotor: ['linear-gradient(90deg,#961ec811,#961ec8)', 'pokojný vzduch', 'rotor'],
  dolina: ['linear-gradient(90deg,#1e3c9611,#1e3c96)', 'rovina alebo hrebeň', 'hlboká dolina'],
  hra: ['linear-gradient(90deg,#286eff,#961ec8 33%,#ff7814 66%,#ffb020)', 'klesá · rotor', 'nosí · stupák'],
};
