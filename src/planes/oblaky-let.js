// Desať základných druhov oblakov v lete: účinok na let a tvar pre hru. Samostatný modul bez väzby na Three.js.
// Mená, opisy a rozsahy pre editor sú v src/planes/oblaky-druhy.js (OBLAKY_DRUHY), poradie a číslo q musia sedieť s ním. Číslo q je uložené v objekte oblaku na mape.
// uc = účinok: stup m/s stúpania pod základňou, dazd 0–1, turb 0–1, vid = dohľad v daždi v km (0 = nemení), tien 0–1 ako veľmi tieni zem a tlmí termiku, obl 0–1 ako veľmi ráta do zamračenej oblohy, nizky = jeho spodok je strop termiky
// vz = vzhľad: f = farba osvetlenej časti, d = farba spodku, a = krytie 0–1
const U = (stup, dazd, turb, vid, tien, obl, nizky = 0) => ({ stup, dazd, turb, vid, tien, obl, nizky });
export const OBLAKY_LET = [
  { q: 0, id: 'cu', tvar: 'kopa', uc: U(1.8, 0, 0.1, 0, 0.35, 0.7, 1), vz: { f: 0xffffff, d: 0xaab3bf, a: 0.95 } },
  { q: 1, id: 'st', tvar: 'vrstva', uc: U(0, 0.08, 0, 12, 0.9, 1, 1), vz: { f: 0xd4d9df, d: 0xa9b0b9, a: 0.9 } },
  { q: 2, id: 'cb', tvar: 'veza', uc: U(6, 1, 0.8, 7, 1, 1, 1), vz: { f: 0xf1f4f8, d: 0x4b5361, a: 1 } },
  { q: 3, id: 'ci', tvar: 'riasa', uc: U(0, 0, 0, 0, 0.08, 0.25), vz: { f: 0xffffff, d: 0xffffff, a: 0.6 } },
  { q: 4, id: 'cc', tvar: 'ovce', uc: U(0, 0, 0, 0, 0.1, 0.3), vz: { f: 0xffffff, d: 0xf1f5fa, a: 0.7 } },
  { q: 5, id: 'cs', tvar: 'zavoj', uc: U(0, 0, 0, 0, 0.25, 0.45), vz: { f: 0xf6f9fd, d: 0xf6f9fd, a: 0.3 } },
  { q: 6, id: 'ac', tvar: 'ovce', uc: U(0, 0, 0.05, 0, 0.4, 0.7), vz: { f: 0xf4f6f9, d: 0xb9c1cc, a: 0.85 } },
  { q: 7, id: 'as', tvar: 'vrstva', uc: U(0, 0, 0, 0, 0.75, 0.9), vz: { f: 0xc6cfdb, d: 0xb4bdca, a: 0.72 } },
  { q: 8, id: 'ns', tvar: 'vrstva', uc: U(0, 0.6, 0.12, 8, 1, 1, 1), vz: { f: 0x8c949f, d: 0x626a76, a: 0.97 } },
  { q: 9, id: 'sc', tvar: 'ovce', uc: U(0.5, 0, 0.08, 0, 0.6, 0.9, 1), vz: { f: 0xe9edf1, d: 0x8f98a4, a: 0.92 } },
];
export const druhLet = (q) => OBLAKY_LET[q] || OBLAKY_LET[0];
const med = (x, a, b) => Math.max(a, Math.min(b, x)), hl = (a, b, x) => { const k = med((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
const nah = (s, i, k) => { let h = (Math.imul(s | 0, 374761393) + Math.imul(i | 0, 668265263) + Math.imul(k | 0, 2246822519)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
/** nakoľko objekt oblaku pôsobí v bode: r = vzdialenosť od stredu, 1 vnútri, k okraju klesá; mn = množstvo 0–100 (chýba = 100) */
export const silaOblaku = (u, r) => (1 - hl(u.r * 0.7, u.r, r)) * (u.kr / 100);
export const mnozstvo = (u) => (u.mn ?? 100) / 100;
/** stúpanie pod oblakom v m/s: m = výška nad morom, zem = výška zeme, r = vzdialenosť od stredu. Pod kopou stúpa do jej spodku, búrkový oblak nasáva až do vrchu. */
export function stupPod(u, r, m, zem) {
  const D = druhLet(u.q), W = D.uc.stup; if (!W || r >= u.r) return 0;
  if (D.tvar === 'veza') return m > u.vrch ? 0 : W * (1 - hl(u.r * 0.25, u.r * 0.7, r)) * hl(zem, u.dno, m);
  if (m > u.dno + 80) return 0; const n = Math.max(0, m - zem), jadro = 1 - hl(u.r * 0.2, u.r * 0.75, r), pole = u.r > 900 ? 0.5 + 0.5 * Math.sin(r / 260 + (u.p[0] % 7)) : 1; // vo veľkom poli kôp sa stúpanie strieda s klesaním
  return W * mnozstvo(u) * (u.kr / 100) * jadro * Math.max(-0.3, pole) * hl(120, 450, n) * (1 - hl(u.dno - 60, u.dno + 80, m));
}

/** Kusy, z ktorých hra oblak poskladá: [x, y, z, šírka, výška, farba, krytie, kresba 0 chumáč 1 vlákna 2 plocha 3 ovečky, tieň spodku 0–1, leží 0/1, otočenie].
 *  Súradnice sú v metroch od stredu spodku oblaku, y hore. r = polomer oblasti, v = hrúbka, mn = množstvo 0–1, s = číslo na náhodu (rovnaké pre všetkých hráčov). Najviac 30 kusov. */
export function kusy(q, { r, v, mn = 1, s = 1 }) {
  const D = druhLet(q), { f, d, a } = D.vz, P = [], n = (i, k) => nah(s, i, k), mixF = (x, y, k) => { const c = (sh) => Math.round(((x >> sh) & 255) + (((y >> sh) & 255) - ((x >> sh) & 255)) * k); return (c(16) << 16) | (c(8) << 8) | c(0); };
  const puf = (x, y, z, w, h, far, kr, tien = 0.3) => P.push([x, y, z, w, h, far, kr, 0, tien, 0, 0]), lezi = (x, y, z, w, h, far, kr, kresba, o) => P.push([x, y, z, w, h, far, kr, kresba, 0, 1, o]);
  /** jedna kopa: tmavší plochý spodok a svetlé vrcholy, ktoré sa dohora zužujú */
  const kopa = (cx, cz, R, V, pocet, i0, vrchF = f) => {
    for (let i = 0; i < pocet; i++) { const t = i / Math.max(1, pocet - 1), u = n(i0 + i, 1) * 6.283, dd = Math.sqrt(n(i0 + i, 2)) * R * (1 - 0.65 * t), w = Math.max(R * 1.25, V * 0.55) * (1 - 0.45 * t) * (0.85 + 0.3 * n(i0 + i, 3)), h = w * 0.68; puf(cx + Math.cos(u) * dd, h * 0.3 + t * Math.max(0, V - h * 0.55), cz + Math.sin(u) * dd, w, h, mixF(d, vrchF, 0.35 + 0.65 * t), a, 0.5 - 0.35 * t); }
  };
  const uhol = n(0, 9) * 3.1416;
  if (D.tvar === 'kopa') {
    const poc = r > 900 ? med(Math.round(mn * (r / 650) ** 2 * 0.45), 1, 7) : 1;
    if (poc === 1) kopa(0, 0, r * Math.min(1, 0.55 + 0.45 * mn), v, 14, 10);
    else for (let c = 0; c < poc; c++) { const u = n(c, 20) * 6.283, dd = Math.sqrt((c + 0.5) / poc) * r * 0.85, R = (260 + 300 * n(c, 21)) * Math.min(1.6, r / 1500 + 0.6); kopa(Math.cos(u + c * 2.4) * dd, Math.sin(u + c * 2.4) * dd, R, v * (0.45 + 0.55 * n(c, 22)), 4, 30 + c * 10); }
  } else if (D.tvar === 'veza') {
    kopa(0, 0, r * 0.75, v * 0.3, 7, 10, 0x9aa3b0); // tmavá základňa
    for (let i = 0; i < 9; i++) { const t = (i + 1) / 9, u = n(i, 31) * 6.283, w = r * (1.15 - 0.45 * t) * (0.85 + 0.3 * n(i, 32)); puf(Math.cos(u) * r * 0.25 * (1 - t), v * (0.22 + 0.58 * t), Math.sin(u) * r * 0.25 * (1 - t), w, w * 0.8, mixF(0xaab2bf, f, t), 1, 0.45 - 0.25 * t); }
    const kx = Math.cos(uhol), kz = Math.sin(uhol); for (let i = 0; i < 5; i++) { const t = (i - 1) / 3; puf(kx * r * 0.9 * t, v * 0.9, kz * r * 0.9 * t, r * (1.5 - 0.15 * Math.abs(t)), r * 0.34, 0xf4f6fa, 0.9, 0.18); } // kovadlina ťahaná vetrom
    lezi(kx * r * 0.5, v * 0.93, kz * r * 0.5, r * 3.6, r * 2.6, 0xf4f6fa, 0.75, 2, -uhol);
    for (let i = 0; i < 3; i++) puf((n(i, 35) - 0.5) * r * 0.8, -Math.min(900, v * 0.25), (n(i, 36) - 0.5) * r * 0.8, r * 0.9, Math.min(1800, v * 0.5), 0x5d6673, 0.42, 0); // clona dažďa pod základňou
  } else if (D.tvar === 'vrstva') {
    const G = 3, w = r * 2 / G * 1.55; for (let i = 0; i < G; i++) for (let j = 0; j < G; j++) { const k = i * G + j; if (n(k, 41) > mn + 0.12 && k !== 4) continue; lezi((i - 1) * r * 0.62 + (n(k, 42) - 0.5) * r * 0.2, (n(k, 43) - 0.5) * v * 0.2, (j - 1) * r * 0.62 + (n(k, 44) - 0.5) * r * 0.2, w, w, mixF(d, f, n(k, 45) * 0.5), a, 2, n(k, 46) * 6.283); }
    if (q !== 7) for (let i = 0; i < 9; i++) { const u = i * 2.39996, dd = Math.sqrt((i + 0.5) / 9) * r * 0.9, ww = r * 0.75; if (n(i, 47) > mn + 0.1) continue; puf(Math.cos(u) * dd, v * 0.5, Math.sin(u) * dd, ww, Math.max(v * 1.2, ww * 0.16), mixF(d, f, 0.3 + 0.5 * n(i, 48)), a * 0.55, 0.35); } // telo vrstvy pri pohľade zboku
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
  } else { // závoj
    for (let i = 0; i < 4; i++) lezi((n(i, 81) - 0.5) * r * 0.5, i * v * 0.2, (n(i, 82) - 0.5) * r * 0.5, r * (1.9 + 0.5 * n(i, 83)), r * (1.9 + 0.5 * n(i, 84)), f, a * (0.5 + 0.5 * mn), 2, n(i, 85) * 6.283);
    for (let i = 0; i < 3; i++) lezi((n(i, 86) - 0.5) * r, v * 0.5, (n(i, 87) - 0.5) * r, r * 1.3, r * 0.4, f, a * 0.8, 1, uhol + (n(i, 88) - 0.5) * 0.3);
  }
  return P;
}
