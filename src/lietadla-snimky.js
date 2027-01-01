// Skutočné lietadlá zo snímok servera (includes/lietadla.php) bez Three.js: používa ich obloha hry (src/lietadla.js) aj letecká mapa na /my-planes (src/planes/mapa.js).
import { zRetazca } from './retazec.js';

/** presný text zdroja skutočných polôh, musí byť všade, kde sa ukazujú */
export const ZDROJ = 'FlyItalyADSB, CC BY-SA 4.0, upravené';
export const ONESK = 100; // s: o toľko je obloha pozadu, aby každý hráč už mal snímku pred aj po kreslenej chvíli
const RD = Math.PI / 180, KM = 111.2e3, med = (x, a, b) => Math.max(a, Math.min(b, x));

/** druh modelu podľa kódu typu ICAO; null = nekresliť (balóny a pozemné) */
export function druhTypu(t, vys, kmh) {
  t = (t || '').toUpperCase();
  if (/^(BALL|DRON|GND|TWR|SHIP|ULTR)/.test(t)) return null; if (/^(GYRO|MTO|CAVA|CALI)/.test(t)) return 'mg';
  if (/^(R22|R44|R66|G2CA|H269|B06|B47|EN28|EN48|EXEC|ALO2|H500)$/.test(t)) return 'v1'; if (/^(MI\d|A139|A149|A169|A189|H60|S70|S76|UH60|S92|AS32|EC25|EC75|B412|B212|UH1|NH90|H47|KA\d)/.test(t)) return 'v3'; if (/^(EC\d|H1[2346]\d|AS\d\d$|A109|A119|B407|B429|B430|B505|B222|BK11|ALO3|GAZL|MD\d\d$|MD60|LAMA)/.test(t)) return 'v2';
  if (/^(A321|A21N|B739|B39M|B3XM|B752|B753)$/.test(t)) return 'uzkyDlhy';
  if (/^(A318|A319|A320|A19N|A20N|B73\d|B37M|B38M|B73|BCS1|BCS3|MD8|MD9|C919)/.test(t)) return 'uzky';
  if (/^(A30|A31|A33|A35|A3ST|A337|B76|B77|B78)/.test(t)) return 'siroky';
  if (/^(A34|A38|B74|A124|A225|IL96|IL76|IL62)/.test(t)) return 'stvormotorovy';
  if (/^(E170|E75|E190|E195|E290|E295|SU95|A148|A158)/.test(t)) return 'regionalny';
  if (/^(CRJ|E135|E145|E35L|F70|F100|B712)/.test(t)) return 'vzadu';
  if (/^(AT4|AT7|DH8|SF34|SB20|F50|L410|JS|D328|E120|AN2|AN3|C295|C30J|C130)/.test(t)) return 'turbovrtulovy';
  if (/^(C25|C5|C6|C7|LJ|GL|F2TH|F9|FA|H25|CL|E5|E45|E50|E55|PRM|HDJT|PC24|BE4|G15|G28|ASTR|GA[4-8])/.test(t)) return 'sukromny';
  if (/^(GLID|AS2|AS3|DISC|DG|LS\d|VENT|JANU|DUOD|ARCU|NIMB)/.test(t)) return 'mk';
  if (/^(C1[4-8]|C2[01]|P28|PA|DA\d|DV2|SR2|SR1|BE[1-3]|Z[1-5]|ZL|M20|RV|AA|TB|DR4|P92|P20|TEC|VIPE|SAVG|WT9|BRI|CRUZ|EV97|CTLS|ULAC|SHRK|PIVI|TL|PC6|PC7|P68|C4|MOR|S10|TOBA|YK|L13|L200)/.test(t)) return /^(C1|C2|PC6|P92|CTLS|SAVG|ULAC|P68)/.test(t) ? 'mh' : 'md';
  return vys > 7500 || kmh > 560 ? 'uzky' : kmh > 330 ? 'sukromny' : kmh > 40 ? 'md' : null;
}

export class Snimky {
  /** druh(typ, výška, km/h) = model lietadla, null = nekresliť */
  constructor(druh = druhTypu) { this.M = new Map(); this.t = 0; this.druh = druh; }
  /** S = [[čas, [[id, let, typ, šírka, dĺžka, výška m, km/h, smer, stúpanie m/s, vek polohy s, registrácia], …]], …] */
  pridaj(S) {
    for (const [t, ac] of S) { if (t <= this.t) continue; this.t = t; for (const a of ac) {
      let o = this.M.get(a[0]); if (!o) { const d = this.druh(a[2], a[5], a[6]); this.M.set(a[0], o = { id: a[0], let: a[1], typ: a[2], reg: a[10], d, h: zRetazca(a[0]) >>> 0, p: [] }); } if (a[1]) o.let = a[1];
      const T = t - (a[9] || 0), l = o.p[o.p.length - 1]; if (l && T - l.t < 4) continue; /* tá istá poloha druhý raz */ const w = (a[6] || 0) / 3.6; o.p.push({ t: T, la: a[3], lo: a[4], y: a[5], s: w * Math.cos(a[7] * RD) / KM, j: w * Math.sin(a[7] * RD) / (KM * Math.cos(a[3] * RD)), v: a[8] || 0, km: a[6], sm: a[7] });
    } }
    for (const [k, o] of this.M) { while (o.p.length > 12) o.p.shift(); if (o.p[o.p.length - 1].t < this.t - 420) this.M.delete(k); }
  }
  /** poloha v čase t; medzi snímkami hladká krivka podľa smeru a rýchlosti, mimo nich najviac dve minúty rovno */
  poloha(o, t) {
    const p = o.p, n = p.length, a = p[0], z = p[n - 1], rov = (q) => { const d = t - q.t; return [q.la + q.s * d, q.lo + q.j * d, Math.max(0, q.y + q.v * med(d, -60, 60))]; };
    if (t <= a.t) return a.t - t > 240 ? null : rov(a); if (t >= z.t) return t - z.t > 120 ? null : rov(z);
    let i = n - 2; while (i > 0 && p[i].t > t) i--; const A = p[i], B = p[i + 1], h = B.t - A.t; if (h > 200) return t - A.t < 60 ? rov(A) : B.t - t < 60 ? rov(B) : null;
    const f = (t - A.t) / h, f2 = f * f, f3 = f2 * f, k = (x, u, y, w) => (2 * f3 - 3 * f2 + 1) * x + (f3 - 2 * f2 + f) * h * u + (3 * f2 - 2 * f3) * y + (f3 - f2) * h * w; return [k(A.la, A.s, B.la, B.s), k(A.lo, A.j, B.lo, B.j), Math.max(0, k(A.y, A.v, B.y, B.v))];
  }
  /** lietadlá v čase tr pre mapu: [{ id, let, reg, typ, lat, lon, vyska m n. m., rychlost km/h, kurz °, stupa m/s, vrtulnik, z, kam, cas = kedy prišla poloha v ms, zem }] */
  zoznam(tr) {
    const L = []; for (const o of this.M.values()) { const q = this.poloha(o, tr); if (!q) continue; let a = o.p[0]; for (const p of o.p) if (Math.abs(p.t - tr) < Math.abs(a.t - tr)) a = p; L.push({ id: o.id, let: o.let || null, reg: o.reg || null, typ: o.typ || null, lat: q[0], lon: q[1], vyska: Math.round(q[2]), vrtulnik: /^v/.test(o.d || ''), rychlost: a.km, kurz: a.sm, stupa: a.v, z: null, kam: null, cas: Math.round(a.t * 1000), zem: false }); }
    return L;
  }
}
