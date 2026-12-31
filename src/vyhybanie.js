// Ľudia cez seba neprechádzajú: na nástupišti, chodníku aj pred stanicou sa jeden druhému vyhne krokom nabok, najradšej doprava.
// Cestu ani rozhodovanie nemení, len pridá k polohe malé vybočenie (najviac NAJ metrov) a pred ďalším výpočtom ho odoberie. Preto sa nikto nezasekne, nezablúdi ani nezmešká nástup.
// Ráta sa len okolo hráča, každý človek asi 8-krát za sekundu a len so susedmi v mriežke.
export const NAJ = 0.7, SIR = 0.62 /* koľko majú mať stredy dvoch ľudí medzi sebou */;
const BUNKA = 2.5, CAS = 2, KROK = 0.125, KAND = [0, 0.18, -0.18, 0.35, -0.35, 0.52, -0.52, NAJ, -NAJ], RYCHL = 1.1;
/** kto ide dverami alebo stojí v rade pri nich, má presné miesto a nevybočuje; ostatní obídu jeho */
const PEVNE = new Set(['dnu', 'vystup', 'rad']);

/** postavy z misií, zásahov a pomocník (src/clen.js) sa hlásia samy v každej snímke, keď sú vonku */
const TELA = []; export function somTu(x, y, z) { if (TELA.length < 48) TELA.push({ x, y, z }); }

export class Vyhybanie {
  /** h = { net, land(), naPerone(p, x, z, m) } */
  constructor(h) { this.h = h; this.M = new Map(); this.t = 0; }
  /** pred výpočtom ciest: vráti ľudí na ich skutočnú cestu */
  spat(...S) { for (const L of S) for (const q of L) if (q.ux || q.uz) { if (q.x === q.uX && q.z === q.uZ) { q.x -= q.ux; q.z -= q.uz; } } }
  /** po výpočte ciest: c = stred, kde je hráč, R = dosah, H = hráč pešo alebo null */
  krok(S, c, R, H, dt) {
    const { M } = this; M.clear(); const A = []; for (const L of S) for (const q of L) {
      if (q.x === undefined || q.skry || q.koniec || !Number.isFinite(q.a) || Math.abs(q.x - c.x) + Math.abs(q.z - c.z) > R * 1.4) { q.ux = q.uz = q.ua = q.br = 0; q.cx = undefined; continue; }
      if (q.cx === undefined || dt <= 0) { q.sx1 = q.sz1 = 0; } else { const k = Math.min(1, dt * 6), vx = (q.x - q.cx) / dt, vz = (q.z - q.cz) / dt, v = Math.hypot(vx, vz); if (v < 7) { q.sx1 += (vx - q.sx1) * k; q.sz1 += (vz - q.sz1) * k; } } q.cx = q.x; q.cz = q.z; A.push(q); this.daj(q.x, q.z, q);
    }
    if (H) TELA.push({ x: H.x, y: H.y, z: H.z }); for (const t of TELA) { t.telo = 1; this.daj(t.x, t.z, t); } TELA.length = 0;
    for (const q of A) {
      if ((q.tu = (q.tu ?? Math.random() * KROK) - dt) <= 0) { q.tu = KROK; this.ciel(q); }
      const k = Math.min(1, dt * 5); let dx = ((q.gx || 0) - (q.ux || 0)) * k, dz = ((q.gz || 0) - (q.uz || 0)) * k; const l = Math.hypot(dx, dz), m = RYCHL * dt; if (l > m) { dx *= m / l; dz *= m / l; } q.ux = (q.ux || 0) + dx; q.uz = (q.uz || 0) + dz; if (Math.abs(q.ux) + Math.abs(q.uz) < 0.004 && !q.gx && !q.gz) q.ux = q.uz = 0;
      const v = Math.hypot(q.sx1, q.sz1), b = v > 0.4 && dt > 0 ? Math.atan2((dx * q.sz1 - dz * q.sx1) / (v * dt), v) : 0; q.ua = (q.ua || 0) + (Math.max(-0.6, Math.min(0.6, b)) - (q.ua || 0)) * k; // telo sa natočí tam, kam naozaj kráča
      if ((q.ux || q.uz) && q.p && !q.pm && this.h.naPerone(q.p, q.cx, q.cz, 0)) for (let i = 0; i < 4 && !this.h.naPerone(q.p, q.cx + q.ux, q.cz + q.uz, -0.28); i++) { const f = i < 3 ? 0.65 : 0; q.ux *= f; q.uz *= f; } // nástupište sa cestou zužuje: nikto nejde po jeho hrane
      if (q.ux || q.uz) { q.x += q.ux; q.z += q.uz; q.uX = q.x; q.uZ = q.z; }
    }
  }
  daj(x, z, q) { const k = Math.floor(x / BUNKA) * 65536 + Math.floor(z / BUNKA), b = this.M.get(k); if (b) b.push(q); else this.M.set(k, [q]); }
  susedia(q) { const o = [], a = Math.floor(q.cx / BUNKA), b = Math.floor(q.cz / BUNKA); for (let i = a - 1; i <= a + 1; i++) for (let j = b - 1; j <= b + 1; j++) { const g = this.M.get(i * 65536 + j); if (g) for (const n of g) if (n !== q && Math.abs((n.y ?? q.y) - q.y) < 1.2) o.push(n); } return o; }
  /** smie tam vybočiť? na nástupišti len po miesto, kde ľudia bežne stoja, inde nikdy bližšie ku koľaji; a nikdy do domu */
  smie(q, x, z) {
    const { net } = this.h, land = this.h.land(); if (land && land.vDome && land.vDome(x, z, 0.25) && !land.vDome(q.cx, q.cz, 0.25)) return false;
    if (q.p && !q.pm && this.h.naPerone(q.p, q.cx, q.cz, 0)) return !!this.h.naPerone(q.p, x, z, -0.38);
    const a = net.near(q.cx, q.cz, 4), b = net.near(x, z, 4); return !(b < 2.35 && b < a - 0.02) && !(a >= 3.2 && b < 2.6);
  }
  ciel(q) {
    q.br = 0; const N = q.telo || q.bic || PEVNE.has(q.stav) || q.typ === 2 && !(Math.hypot(q.sx1, q.sz1) > 0.3) ? [] : this.susedia(q); if (!N.length) { q.gx = q.gz = 0; return; } const v = Math.hypot(q.sx1, q.sz1);
    if (v < 0.25) { // stojí: ustúpi, len keď niekto stojí v ňom
      if ((q.typ || 0) % 10 !== 0) { q.gx = q.gz = 0; return; } /* sediaci a kočíky majú svoje miesto */ let x = 0, z = 0; for (const n of N) { const nx = n.telo ? n.x : n.cx + (n.gx || 0), nz = n.telo ? n.z : n.cz + (n.gz || 0); const nv = n.telo ? 0 : Math.hypot(n.sx1, n.sz1);
        if (nv > 0.25) { const ax = n.sx1 / nv, az = n.sz1 / nv, rx = q.cx - nx, rz = q.cz - nz, t = (rx * ax + rz * az) / nv, b = -rx * az + rz * ax, o = SIR - 0.08 - Math.abs(b); if (t > -0.3 && t < 1.3 && o > 0) { const k = b < 0 ? -o : o; x += -az * k; z += ax * k; } continue; } // ide naňho a sám sa už celkom nevyhne: ustúpi mu z cesty
        let dx = q.cx - nx, dz = q.cz - nz, d = Math.hypot(dx, dz); if (d >= 0.55) continue; if (d < 0.02) { const u = (q.h || 0) % 6.28; dx = Math.sin(u); dz = Math.cos(u); d = 1; x += dx * 0.4; z += dz * 0.4; continue; } x += dx / d * (0.58 - d); z += dz / d * (0.58 - d); }
      const l = Math.hypot(x, z); if (l > 0.5) { x *= 0.5 / l; z *= 0.5 / l; } if (l && !this.smie(q, q.cx + x, q.cz + z)) x = z = 0; q.gx = x; q.gz = z; return;
    }
    const tx = q.sx1 / v, tz = q.sz1 / v, px = -tz, pz = tx /* doprava */, B = [], za = []; for (const n of N) {
      const st = !n.telo, nx = (st ? n.cx + (n.gx || 0) : n.x) - q.cx, nz = (st ? n.cz + (n.gz || 0) : n.z) - q.cz, wx = q.sx1 - (st ? n.sx1 : 0), wz = q.sz1 - (st ? n.sz1 : 0), w2 = wx * wx + wz * wz; let t = w2 > 0.02 ? (nx * wx + nz * wz) / w2 : 0; if (t < -0.4 || t > CAS) continue; t = Math.max(0, t); if (st && t === 0 && nx * tx + nz * tz < 0 && Math.hypot(nx, nz) > 0.4) continue; // za ním: vyhne sa ten vzadu
      const pred = nx * tx + nz * tz; if (st && n.sx1 * tx + n.sz1 * tz > 0.3 && pred < 0.9 && (pred > 0.06 || (pred > -0.06 && (q.h || 0) > (n.h || 0)))) za.push(nx * px + nz * pz);
      const x = nx - wx * t, z = nz - wz * t, bok = x * px + z * pz, po = x * tx + z * tz; if (Math.abs(po) > SIR || Math.abs(bok) > SIR + NAJ) continue; B.push([bok, po * po, 1.2 - t / CAS * 0.7, 0.3 + t * RYCHL * 0.8]);
    }
    if (!B.length) { q.gx = q.gz = 0; return; } const ter = (q.gx || 0) * px + (q.gz || 0) * pz, tu = (q.ux || 0) * px + (q.uz || 0) * pz; let naj = 0, C = 1e9; for (const o of KAND) {
      let s = 0.05 * o * o + 0.05 * Math.abs(o - ter) + (o < 0 ? 0.012 : 0); for (const [b, p2, w, m] of B) { const k = tu + Math.max(-m, Math.min(m, o - tu)) /* kam sa dovtedy stihne dostať */, d = Math.sqrt((b - k) * (b - k) + p2); if (d < SIR) s += w * (SIR - d); } if (s < C - 1e-6 && (!o || this.smie(q, q.cx + px * o, q.cz + pz * o))) { C = s; naj = o; }
    }
    q.gx = px * naj; q.gz = pz * naj; if (za.some((b) => Math.abs(b - naj) < 0.45)) q.br = 1; // úzke miesto: niet kam uhnúť, spomalí a pôjde za ním
  }
}
