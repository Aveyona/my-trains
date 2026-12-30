// Zakončenie koľají podľa fotiek: druhy zarážadiel, ktoré sa na slovenských a českých tratiach naozaj používajú, a terč Posun zakázaný (modrý štvorec na rohu s bielym okrajom, Ž 1).
// 0 koľajnicové s dreveným trámom a žlto-čiernymi nárazníkmi (stanica Párnica), 1 staršie z ohýbaných koľajníc s oceľovým nosníkom, 2 betónový blok, 3 zemné: násyp medzi podvalmi, 4 trám pripevnený na koľajniciach s terčmi.
export const ZARAZADLA = ['Koľajnicové s nárazníkmi', 'Staršie koľajnicové', 'Betónový blok', 'Zemné (násyp)', 'Trám na koľajniciach'];
const HRDZA = 0x5a4034, DREVO = 0x3a2e26, BETON = 0xa8a59b, ZLTA = 0xe2c21d, CIERNA = 0x1b1c1d, BIELA = 0xf0f0ea, MODRA = 0x1560b8, SEDA = 0x7d7a74, STLP = 0x8d9296;
const hash = (x, z) => { let h = Math.imul(x | 0, 374761393) ^ Math.imul(z | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return (h ^ (h >>> 16)) >>> 0; };
/** druh podľa miesta: hlavná trať má na konci trám, koľaj pri nástupišti nárazníky, inde sa druhy striedajú, vždy rovnako pre všetkých hráčov. m = { hlavna, nast, lat, lon } */
export function druhZarazadla({ hlavna, nast, a, b }) { const h = hash(a, b) % 100; if (hlavna) return 4; if (nast) return h < 75 ? 0 : 2; return h < 32 ? 0 : h < 56 ? 1 : h < 76 ? 2 : h < 94 ? 3 : 4; }
/** s = { x, z, fx, fz } koniec koľaje a smer von z koľaje; y = 0 je spodok koľajnice, nárazníky sú vo výške nárazníkov vozidla (asi 1,05 m) */
export function zarazadlo(b, s, ox, oz, d = 0) {
  if (d < 0) return;
  const X = s.x - ox, Z = s.z - oz, ry = Math.atan2(-s.fx, -s.fz), rx = -s.fz, rz = s.fx, P = (a, h, o) => [X + rx * a + s.fx * o, h, Z + rz * a + s.fz * o]; // a vpravo, o von z koľaje (záporné = k vlaku)
  const box = (a, h, o, w, v, l, c, sk = 0) => b.box(...P(a, h, o), w, v, l, c, ry, sk);
  const terc = (a, h, o, r) => { const q = (R, e, c) => b.quad(P(a, h - R, o - e), P(a + R, h, o - e), P(a, h + R, o - e), P(a - R, h, o - e), c), z = (R, e, c) => b.quad(P(a, h - R, o + e), P(a - R, h, o + e), P(a, h + R, o + e), P(a + R, h, o + e), c); q(r, 0.012, BIELA); q(r * 0.72, 0.018, MODRA); z(r, 0.012, STLP); };
  const naraznik = (a, h, o) => { b.rod(P(a, h, o), P(a, h, o - 0.42), 0.085, CIERNA, 10).rod(P(a, h, o - 0.42), P(a, h, o - 0.47), 0.23, ZLTA, 18); for (const k of [-0.09, 0.09]) b.quad(P(a + k - 0.035, h - 0.2, o - 0.476), P(a + k - 0.035, h + 0.2, o - 0.476), P(a + k + 0.035, h + 0.2, o - 0.476), P(a + k + 0.035, h - 0.2, o - 0.476), CIERNA), b.quad(P(a + k + 0.035, h - 0.2, o - 0.476), P(a + k + 0.035, h + 0.2, o - 0.476), P(a + k - 0.035, h + 0.2, o - 0.476), P(a + k - 0.035, h - 0.2, o - 0.476), CIERNA); };
  if (d === 0) { // dve kozlíky z koľajníc, čierny drevený trám, okrúhle nárazníky
    for (const a of [-0.75, 0.75]) { b.rod(P(a, 0, -0.55), P(a, 1.0, 0.0), 0.06, HRDZA).rod(P(a, 0, 1.35), P(a, 1.0, 0.02), 0.06, HRDZA); box(a, 0.05, 0.4, 0.13, 0.13, 2.1, HRDZA); }
    box(0, 1.05, 0, 2.6, 0.3, 0.24, DREVO); for (const a of [-0.875, 0.875]) naraznik(a, 1.05, -0.12); terc(0, 1.3, -0.14, 0.3);
  } else if (d === 1) { // ohnuté koľajnice a oceľový nosník
    for (const a of [-0.75, 0.75]) { let p = P(a, 0.02, -0.9); for (const [o, h] of [[-0.45, 0.35], [-0.2, 0.75], [-0.08, 1.2]]) { const q = P(a, h, o); b.rod(p, q, 0.06, HRDZA); p = q; } b.rod(P(a, 1.12, -0.06), P(a, 0.02, 1.5), 0.06, HRDZA).rod(P(a, 0.55, -0.32), P(a, 0.05, 0.7), 0.05, HRDZA); }
    box(0, 1.05, -0.2, 2.2, 0.26, 0.16, HRDZA); for (const a of [-0.875, 0.875]) box(a, 1.05, -0.36, 0.34, 0.34, 0.16, DREVO); b.rod(P(-1.45, -0.5, -0.4), P(-1.45, 1.35, -0.4), 0.03, STLP); terc(-1.45, 1.5, -0.42, 0.28);
  } else if (d === 2) { // betónový blok s oceľovými doskami pre nárazníky
    box(0, 0.35, 0.55, 2.9, 1.9, 1.1, BETON); box(0, 1.32, 0.55, 2.8, 0.05, 1.0, 0xb9b6ac); for (const a of [-0.875, 0.875]) box(a, 1.02, -0.02, 0.4, 0.32, 0.06, 0x4c4f50); terc(0, 0.98, -0.03, 0.34);
  } else if (d === 3) { // násyp zo štrku medzi podvalmi, trám vpredu
    const v = [[-1.35, 0.15], [1.35, 0.15], [1.5, 2.9], [-1.5, 2.9]].map(([a, o]) => P(a, -0.25, o)), t = [[-0.75, 0.55], [0.75, 0.55], [0.7, 1.9], [-0.7, 1.9]].map(([a, o]) => P(a, 0.95, o)); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; b.quad(v[i], v[j], t[j], t[i], i % 2 ? SEDA : 0x8a867e); } b.quad(t[0], t[1], t[2], t[3], 0x96928a);
    for (let i = 0; i < 3; i++) box(0, 0.1 + i * 0.25, 0.1 + i * 0.05, 2.5, 0.24, 0.22, i % 2 ? 0x44362c : DREVO); for (const a of [-1.0, 1.0]) b.rod(P(a, -0.5, -0.05), P(a, 0.95, -0.05), 0.05, HRDZA); b.rod(P(0, 0.2, -0.05), P(0, 1.35, -0.05), 0.03, STLP); terc(0, 1.5, -0.07, 0.3);
  } else { // trám naprieč koľajnicami so sponami, terč Posun zakázaný a červený terč
    box(0, 0.32, 0, 2.6, 0.28, 0.26, DREVO); for (const a of [-0.75, 0.75]) box(a, 0.3, -0.02, 0.1, 0.42, 0.34, HRDZA); b.rod(P(-0.5, 0.1, -0.17), P(-0.5, 1.3, -0.17), 0.03, 0xa8803c).rod(P(0.5, 0.1, -0.17), P(0.5, 1.2, -0.17), 0.03, STLP); terc(-0.5, 1.5, -0.2, 0.32);
    b.rod(P(0.5, 1.3, -0.19), P(0.5, 1.3, -0.215), 0.25, BIELA, 20).rod(P(0.5, 1.3, -0.215), P(0.5, 1.3, -0.23), 0.18, 0xc4261d, 20);
  }
}
