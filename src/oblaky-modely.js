// Modely oblakov spoločnej mapy počasia (My Trains aj My Planes): z čoho sa každý druh zo src/oblaky-druhy.js poskladá. Samostatný modul bez väzby na Three.js,
// kreslí ich src/oblaky-kresba.js jedným kreslením. Kresby v textúre: 0 chumáč, 1 vlákna riasy, 2 mäkká plocha, 3 ovečky, 4 hladká šošovka, 5 hmla, 6 karfiol (ostrejšie hrče), 7 zdrap.
import { druhOblaku } from './oblaky-druhy.js';
const hex = (t) => parseInt(t.slice(1), 16);
const med = (x, a, b) => Math.max(a, Math.min(b, x));
const nah = (s, i, k) => { let h = (Math.imul(s | 0, 374761393) + Math.imul(i | 0, 668265263) + Math.imul(k | 0, 2246822519)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
/** Kusy, z ktorých hra oblak poskladá: [x, y, z, šírka, výška, farba, krytie, kresba (číslo v textúre), tieň spodku 0–1, leží 0/1, otočenie].
 *  Súradnice sú v metroch od stredu spodku oblaku, y hore. r = polomer oblasti, v = hrúbka, mn = množstvo 0–1, s = číslo na náhodu (rovnaké pre všetkých hráčov). Najviac 30 kusov. */
export function kusy(q, { r, v, mn = 1, s = 1 }) {
  const D = druhOblaku(q), f = hex(D.f), a = D.a, P = [], n = (i, k) => nah(s, i, k), mixF = (x, y, k) => { const c = (sh) => Math.round(((x >> sh) & 255) + (((y >> sh) & 255) - ((x >> sh) & 255)) * k); return (c(16) << 16) | (c(8) << 8) | c(0); };
  const d = mixF(f, 0x39404b, D.tien * 0.8), puf = (x, y, z, w, h, far, kr, tien = 0.3, kresba = 0) => P.push([x, y, z, w, h, far, kr, kresba, tien, 0, 0]), lezi = (x, y, z, w, h, far, kr, kresba, o) => P.push([x, y, z, w, h, far, kr, kresba, 0, 1, o]);
  /** jedna kopa: tmavší plochý spodok a svetlé vrcholy, ktoré sa dohora zužujú */
  const kopa = (cx, cz, R, V, pocet, i0, vrchF = f) => {
    for (let i = 0; i < pocet; i++) { const t = i / Math.max(1, pocet - 1), u = n(i0 + i, 1) * 6.283, dd = Math.sqrt(n(i0 + i, 2)) * R * (1 - 0.65 * t), w = Math.max(R * 1.25, V * 0.55) * (1 - 0.45 * t) * (0.85 + 0.3 * n(i0 + i, 3)), h = w * 0.68; puf(cx + Math.cos(u) * dd, h * 0.3 + t * Math.max(0, V - h * 0.55), cz + Math.sin(u) * dd, w, h, mixF(d, vrchF, 0.35 + 0.65 * t), a, 0.5 - 0.35 * t, t > 0.45 ? 6 : 0); }
  };
  const uhol = n(0, 9) * 3.1416;
  if (D.tvar === 'kopa') {
    const poc = r >= 700 ? med(Math.round(mn * (r / 650) ** 2 * 0.45), 1, 7) : 1;
    if (poc === 1) kopa(0, 0, r * Math.min(1, 0.55 + 0.45 * mn), v, 14, 10);
    else for (let c = 0; c < poc; c++) { const u = n(c, 20) * 6.283, dd = Math.sqrt((c + 0.5) / poc) * r * 0.85, R = (260 + 300 * n(c, 21)) * Math.min(1.6, r / 1500 + 0.6); kopa(Math.cos(u + c * 2.4) * dd, Math.sin(u + c * 2.4) * dd, R, v * (0.45 + 0.55 * n(c, 22)), 4, 30 + c * 10); }
  } else if (D.tvar === 'veza') { const tm = q === 16; // čierny búrkový oblak: ten istý tvar, tmavý spodok a hustá clona lejaka
    kopa(0, 0, r * 0.75, v * 0.3, 7, 10, tm ? 0x2c3038 : 0x9aa3b0); // tmavá základňa
    for (let i = 0; i < 9; i++) { const t = (i + 1) / 9, u = n(i, 31) * 6.283, w = r * (1.55 - 0.55 * t) * (0.85 + 0.3 * n(i, 32)); /* veža široká ako jej spodok, dohora sa zužuje */ puf(Math.cos(u) * r * 0.25 * (1 - t), v * (0.22 + 0.58 * t), Math.sin(u) * r * 0.25 * (1 - t), w, w * 0.8, mixF(tm ? 0x3a3f48 : 0xaab2bf, f, t), 1, 0.45 - 0.25 * t, 6); }
    const kx = Math.cos(uhol), kz = Math.sin(uhol); for (let i = 0; i < 5; i++) { const t = (i - 1) / 3; puf(kx * r * 0.9 * t, v * 0.9, kz * r * 0.9 * t, r * (1.5 - 0.15 * Math.abs(t)), r * 0.34, tm ? 0xa9b0ba : 0xf4f6fa, 0.9, 0.18); } // kovadlina ťahaná vetrom
    lezi(kx * r * 0.5, v * 0.93, kz * r * 0.5, r * 3.6, r * 2.6, tm ? 0xa9b0ba : 0xf4f6fa, 0.75, 2, -uhol);
    for (let i = 0; i < 3; i++) puf((n(i, 35) - 0.5) * r * 0.8, -Math.min(900, v * 0.25), (n(i, 36) - 0.5) * r * 0.8, r * 0.9, Math.min(1800, v * 0.5), tm ? 0x2a2e35 : 0x5d6673, tm ? 0.7 : 0.42, 0); // clona dažďa pod základňou
    if (tm) for (let i = 0; i < 4; i++) { const u = i * 1.5708 + uhol; puf(Math.cos(u) * r * 0.7, v * 0.06, Math.sin(u) * r * 0.7, r * 1.3, Math.max(600, v * 0.14), 0x24282e, 1, 0.8); } // čierny val po obvode spodku
  } else if (D.tvar === 'strop') { // zamračená vrstva: súvislý strop bez medzier, plochy sa prekrývajú; zboku telo z hmly
    const G = 4, w = r * 2 / G * 2.1; for (let i = 0; i < G; i++) for (let j = 0; j < G; j++) { const k = i * G + j; lezi((i - 1.5) * r * 0.5 + (n(k, 121) - 0.5) * r * 0.1, (n(k, 122) - 0.5) * 40, (j - 1.5) * r * 0.5 + (n(k, 123) - 0.5) * r * 0.1, w, w, mixF(d, f, 0.15 + 0.35 * n(k, 124)), 1, 2, n(k, 125) * 6.283); }
    lezi(0, v, 0, r * 2.4, r * 2.4, f, 1, 2, uhol);
    for (let i = 0; i < 8; i++) { const u = i * 0.7854, ww = r * 0.85; puf(Math.cos(u) * r * 0.8, v * 0.5, Math.sin(u) * r * 0.8, ww, Math.max(v * 1.25, ww * 0.1), mixF(d, f, 0.4), 0.85, 0.6, 5); }
  } else if (D.tvar === 'karfiol') { // veľká kopa: tmavý plochý spodok a veža z ostrých hrčí, ktorá sa dohora zužuje a mierne nakláňa po vetre
    kopa(0, 0, r * 0.8, v * 0.16, 6, 10, 0xc3cad4); const kx = Math.cos(uhol), kz = Math.sin(uhol);
    for (let i = 0; i < 16; i++) { const t = (i + 0.5) / 16, u = n(i, 91) * 6.283, R = r * (0.95 - 0.7 * t) * (0.35 + 0.65 * n(i, 92)), w = r * (1.5 - 0.8 * t) * (0.8 + 0.35 * n(i, 93)); puf(Math.cos(u) * R + kx * v * 0.1 * t, v * (0.1 + 0.8 * t), Math.sin(u) * R + kz * v * 0.1 * t, w, w * 0.82, mixF(0xb9c1cc, f, 0.25 + 0.75 * t), 1, 0.5 - 0.35 * t, 6); }
    for (let i = 0; i < 3; i++) puf(kx * v * 0.1 + (n(i, 94) - 0.5) * r * 0.3, v * (0.92 + 0.04 * i), kz * v * 0.1 + (n(i, 95) - 0.5) * r * 0.3, r * 0.55, r * 0.45, f, 1, 0.12, 6); // biele temeno
  } else if (D.tvar === 'zdrap') { // rozpadnutá kopa: pár potrhaných chumáčov bez spodku
    const poc = med(Math.round(3 + 6 * mn), 3, 9); for (let i = 0; i < poc; i++) { const u = n(i, 96) * 6.283, dd = Math.sqrt(n(i, 97)) * r * 0.9, w = r * (0.7 + 0.7 * n(i, 98)); puf(Math.cos(u) * dd, (n(i, 99) - 0.2) * v, Math.sin(u) * dd, w, w * (0.4 + 0.25 * n(i, 100)), mixF(d, f, 0.6 + 0.4 * n(i, 101)), a * (0.55 + 0.45 * n(i, 102)), 0.2, 7); }
  } else if (D.tvar === 'sosovka') { // šošovkovitý oblak: hladké taniere nad sebou, pretiahnuté naprieč vetrom
    const poc = v > 500 ? 3 : 2; for (let i = 0; i < poc; i++) { const k = 1 - 0.22 * i, y = v * (0.2 + 0.6 * i / Math.max(1, poc - 1)); lezi(0, y, 0, r * 2.5 * k, r * 1.25 * k, mixF(d, f, 0.35 + 0.3 * i), a, 4, uhol); lezi(0, y + 25, 0, r * 2.3 * k, r * 1.1 * k, f, a * 0.9, 4, uhol); puf(0, y, 0, r * 2.35 * k, Math.max(v * 0.42, r * 0.16) * k, mixF(d, f, 0.55 + 0.2 * i), a * 0.92, 0.55, 4); }
  } else if (D.tvar === 'more') { // hmla v údolí: rovná hladina z mäkkých plôch a nízke valy na okraji
    const G = 3, w = r * 2 / G * 1.7; for (let i = 0; i < G; i++) for (let j = 0; j < G; j++) { const k = i * G + j; if (n(k, 111) > mn + 0.12 && k !== 4) continue; lezi((i - 1) * r * 0.62 + (n(k, 112) - 0.5) * r * 0.15, v * (0.85 + 0.15 * n(k, 113)), (j - 1) * r * 0.62 + (n(k, 114) - 0.5) * r * 0.15, w, w, f, a, 5, n(k, 115) * 6.283); }
    lezi(0, v * 0.5, 0, r * 2.2, r * 2.2, mixF(d, f, 0.5), a * 0.8, 2, uhol);
    for (let i = 0; i < 10; i++) { const u = i * 2.39996, dd = Math.sqrt((i + 0.5) / 10) * r * 0.95, ww = r * (0.55 + 0.3 * n(i, 116)); puf(Math.cos(u) * dd, v * 0.55, Math.sin(u) * dd, ww, Math.max(v * 1.3, ww * 0.1), f, a * 0.5, 0.15, 5); }
  } else if (D.tvar === 'vrstva') {
    const G = 3, w = r * 2 / G * 1.55; for (let i = 0; i < G; i++) for (let j = 0; j < G; j++) { const k = i * G + j; if (n(k, 41) > mn + 0.12 && k !== 4) continue; lezi((i - 1) * r * 0.62 + (n(k, 42) - 0.5) * r * 0.2, (n(k, 43) - 0.5) * v * 0.2, (j - 1) * r * 0.62 + (n(k, 44) - 0.5) * r * 0.2, w, w, mixF(d, f, n(k, 45) * 0.5), a, 2, n(k, 46) * 6.283); }
    for (let i = 0; i < 9; i++) { const u = i * 2.39996, dd = Math.sqrt((i + 0.5) / 9) * r * 0.9, ww = r * 0.75; if (n(i, 47) > mn + 0.1) continue; puf(Math.cos(u) * dd, v * 0.5, Math.sin(u) * dd, ww, Math.max(v * 1.2, ww * 0.16), mixF(d, f, 0.3 + 0.5 * n(i, 48)), a * (q === 8 ? 0.9 : 0.75), q === 8 ? 0.6 : 0.35, q === 8 ? 0 : 5); } // telo vrstvy pri pohľade zboku: nízka sloha ako hmla, dažďová ako tmavá stena
    if (q === 8) for (let i = 0; i < 6; i++) { const u = i * 1.0472 + 0.4, ww = r * 0.8; puf(Math.cos(u) * r * 0.75, v * 0.3, Math.sin(u) * r * 0.75, ww, v * 0.75, mixF(d, 0x59616c, 0.5), a * 0.9, 0.7); } // tmavý spodok po obvode
    if (q === 8) for (let i = 0; i < 4; i++) puf((n(i, 35) - 0.5) * r * 1.2, -500, (n(i, 36) - 0.5) * r * 1.2, r * 0.9, 1100, 0x6a727e, 0.3, 0); // dážď
  } else if (D.tvar === 'ovce') {
    if (q === 9) { // stratocumulus: valce v radoch s tmavým spodkom
      lezi(0, v * 0.3, 0, r * 2.1, r * 2.1, d, a * 0.45 * mn, 2, uhol);
      const kx = Math.cos(uhol), kz = Math.sin(uhol); for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) { const k = i * 5 + j; if (n(k, 51) > mn + 0.15) continue; const a1 = (i - 1.5) * r * 0.46, b1 = (j - 2) * r * 0.4 + (n(k, 52) - 0.5) * r * 0.15, w = r * 0.62 * (0.8 + 0.4 * n(k, 53)); puf(kx * b1 - kz * a1, v * 0.5, kz * b1 + kx * a1, w, Math.max(v * 0.9, w * 0.3), mixF(d, f, 0.55 + 0.45 * n(k, 54)), a, 0.55); }
    } else { // cirrocumulus a altocumulus: políčka drobných oblakov, z diaľky plocha
      const G = 3, w = r * 2 / G * 1.35; for (let i = 0; i < G; i++) for (let j = 0; j < G; j++) { const k = i * G + j; if (n(k, 61) > mn + 0.12 && k !== 4) continue; lezi((i - 1) * r * 0.64, (n(k, 63) - 0.5) * v * 0.3, (j - 1) * r * 0.64, w, w, mixF(d, f, 0.5 + 0.5 * n(k, 65)), a, 3, uhol + (n(k, 66) - 0.5) * 0.3); }
      if (q === 6) for (let i = 0; i < 8; i++) { const u = i * 2.39996, dd = Math.sqrt((i + 0.5) / 8) * r * 0.8, ww = r * 0.3; if (n(i, 67) > mn) continue; puf(Math.cos(u) * dd, v * 0.5, Math.sin(u) * dd, ww, Math.max(v, ww * 0.3), f, a * 0.6, 0.4); }
    }
  } else if (D.tvar === 'riasa') {
    const poc = med(Math.round(5 + 9 * mn), 3, 14); for (let i = 0; i < poc; i++) { const u = i * 2.39996, dd = Math.sqrt((i + 0.5) / poc) * r * 0.85, w = r * (0.55 + 0.5 * n(i, 71)); lezi(Math.cos(u) * dd, (n(i, 72) - 0.5) * v, Math.sin(u) * dd, w, w * (0.22 + 0.12 * n(i, 73)), f, a * (0.6 + 0.4 * n(i, 74)), 1, uhol + (n(i, 75) - 0.5) * 0.45); }
  } else { // závoj: cirrostratus priesvitný, altostratus sivý a hustejší
    for (let i = 0; i < 4; i++) lezi((n(i, 81) - 0.5) * r * 0.5, i * v * 0.2, (n(i, 82) - 0.5) * r * 0.5, r * (1.9 + 0.5 * n(i, 83)), r * (1.9 + 0.5 * n(i, 84)), f, a * (0.5 + 0.5 * mn), 2, n(i, 85) * 6.283);
    if (q === 5) for (let i = 0; i < 3; i++) lezi((n(i, 86) - 0.5) * r, v * 0.5, (n(i, 87) - 0.5) * r, r * 1.3, r * 0.4, f, a * 0.8, 1, uhol + (n(i, 88) - 0.5) * 0.3);
  }
  return P;
}
