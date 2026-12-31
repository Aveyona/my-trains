// Prekážky v pretekoch: chodci a zvieratá na trati. Zoznam (úsek, kilometer, druh) posiela server a je pre všetkých pretekárov rovnaký,
// nič sa nelosuje. Na zatrúbenie alebo pred pomalým vlakom z koľaje odídu. Koho vlak zachytí, odskočí nabok, nikto sa nezraní a hráč dostane prirážku k času.
import * as THREE from 'three';
import { Clen } from './clen.js';
import { FARBY } from './zver.js';

/** od = z akej diaľky počuje trúbenie (m), rk = za koľko sekúnd sa pohne, v = ako rýchlo uteká (m/s) */
export const DRUHY_P = {
  chodec: { od: 380, rk: 1.2, v: 3.8, n: 'Chodec na trati', t: 'Má slúchadlá. Zatrúb, až keď bude bližšie!', ob: { hore: 0xd2622a, dole: 0x2b3440, ciapka: 0x23272b, uniforma: 0 } },
  bezec: { od: 460, rk: 1, v: 5, n: 'Bežec na trati', t: 'Zatrúb alebo zastav!', ob: { hore: 0x2f7fc1, dole: 0x1d2126, ciapka: 0xe9eaec, uniforma: 0 } },
  srnka: { od: 520, rk: 0.8, v: 8, n: 'Srnka na trati', t: 'Zatrúb alebo zastav!' },
  jelen: { od: 460, rk: 1.7, v: 8, n: 'Jeleň na trati', t: 'Zatrúb alebo zastav!' },
  diviak: { od: 400, rk: 1.5, v: 6, n: 'Diviak na trati', t: 'Zatrúb, až keď bude bližšie!' },
};
const VIDNO = 900, NAJMENEJ = 350, ZNOVA = 600, HLAS = 650, VOLNO = 2; // m: kedy sa postaví, najbližšie k vlaku, náhradné miesto po návrate do hry, výstraha, voľný profil od osi koľaje
const smer = (dx, dz) => Math.atan2(-dx, -dz);

export class PrekazkyPretekov {
  /** h = { S, net, land, ces, scene, zver, zvierata, vlaky, huka(), hlas(druh, vzdialenosť) } */
  constructor(h) { this.h = h; this.g = null; this.T = 0; this.t = 0; this.kand = null; this.mat = new THREE.MeshLambertMaterial({ vertexColors: true }); }
  zmaz() { const g = this.g; this.g = null; this.kand = null; if (!g) return; if (g.p) g.p.zahod(); else { this.h.zver.navyse = []; this.h.zvierata.navyse = []; } }
  /** miesto na koľaji D metrov pred vlakom; null = trať alebo krajina tam ešte nie je, false = most, tunel, stanica, svah */
  miesto(D) {
    const { S, net, land, ces } = this.h, q = net.ahead(S.front, 1, D + 30).find((k) => D >= k.d0 && D < k.d0 + k.len); if (!q) return null;
    const s = q.from + (D - q.d0) * q.sign, E = net.edges[q.e], p = net.at(q.e, s, {}), y = net.y(q.e, s); if ([...(E.br || []), ...(E.tu || [])].some((k) => s > k[0] - 60 && s < k[1] + 60) || net.stations.some((k) => Math.hypot(k.x - p.x, k.z - p.z) < 450)) return false; if (!land.at(p.x, p.z)) return null;
    const B = [1, -1].map((k) => [k, p.x + p.tz * 6 * k, p.z - p.tx * 6 * k]).filter(([, x, z]) => Math.abs(ces.zem(x, z, y) - y) < 2.6).sort((a, b) => net.near(b[1], b[2], 12) - net.near(a[1], a[2], 12)); return B.length ? { x: p.x, z: p.z, tx: p.tx, tz: p.tz, y, bok: B[0][0] } : false;
  }
  postav(n, d, m) {
    const D = DRUHY_P[d], g = (this.g = { n, d, D, m, st: 'stoji', o: 0, r: 0, t: 0, ts: 0, dial: VIDNO, hukal: 0 }), a = smer(m.tz * m.bok, -m.tx * m.bok);
    if (D.ob) { const c = (g.p = new Clen({ scene: this.h.scene, ces: this.h.ces }, this.mat, D.ob)), F = this.h.S.front, f = this.h.net.at(F.e, F.s, {}); c.na(m.x, m.z, m.y); c.a = smer(m.x - f.x, m.z - f.z); c.cakaj(9999); } // stojí chrbtom k vlaku
    else { const C = FARBY[d], c = C && C[n % C.length]; g.q = { k: d, d, i: 0, riad: 1, ticho: 1, h: n * 97 + 13, s: 0.5, n: 0.5, p: 0, m: 0.96, par: d === 'jelen' ? 1 : 0, c1: c && c[0], c2: c && c[1], st: 0, f: 0, w: 0, hl: 0.1, b: 0, g: 0, t: 0, a, sf: 0, sb: 0, x: m.x, z: m.z, y: m.y }; }
  }
  /** z = cp.zav, u = úsek (poradie nasledujúcej zastávky). Vráti { n, zr } vo chvíli, keď je rozhodnuté: zr 1 = zrazenie, 0 = vyhol sa */
  krok(dt, z, u) {
    this.T += dt; const g = this.g; if (g) return this.krokG(dt); if (!z.prek || (this.t -= dt) > 0) return null; this.t = 0.3;
    const n = z.prek.findIndex((q, i) => q.i === u && z.pr[i] == null); if (n < 0) { this.kand = null; return null; } const q = z.prek[n]; if (!this.kand || this.kand.n !== n) this.kand = { n, m: q.km * 1000 };
    const k = this.kand; if (k.m - z.m < NAJMENEJ) k.m = z.m + ZNOVA; for (let i = 0; i < 12 && k.m - z.m <= VIDNO; i++) { const m = this.miesto(k.m - z.m); if (m === null) return null; if (m) { this.postav(n, q.d, m); return null; } k.m += 100; } return null;
  }
  utekaj(rychlo) { const g = this.g, { m, D, p } = g; g.st = 'bezi'; g.v = rychlo ? D.v * 1.4 : D.v; if (p) { const X = m.tz * m.bok, Z = -m.tx * m.bok; p.zrus().chod(m.x + X * 6, m.z + Z * 6, g.v).cakaj(6, 'mava', smer(-X, -Z)); } }
  krokG(dt) {
    const g = this.g, { S, net, ces } = this.h, { m, D } = g, F = net.at(S.front.e, S.front.s, {}), sg = S.front.d, fx = F.tx * sg, fz = F.tz * sg, v = Math.max(0, S.v); let vz = (m.x - F.x) * fx + (m.z - F.z) * fz; const l = Math.hypot(m.x - F.x, m.z - F.z), dial = vz < 0 ? -l : l; g.dial = dial; g.t += dt; let von = null;
    if (g.st === 'stoji') {
      if (!g.hlas && dial < HLAS) { g.hlas = 1; this.h.hlas(g.D, dial); } if (!g.hukal && dial > 0 && dial < D.od && this.h.huka()) g.hukal = g.t; g.ts = v < 4 && dial < 120 ? g.ts + dt : v < 0.3 && dial < VIDNO ? g.ts + dt * 0.3 : 0; // pomalému alebo stojacemu vlaku uhne aj bez trúbenia
      if ((g.hukal && g.t - g.hukal >= D.rk) || g.ts > 1.2) this.utekaj();
    }
    if (g.st === 'bezi') { g.r = Math.min(g.v, g.r + dt * 14); if (g.q && g.o > VOLNO && this.h.vlaky && this.h.vlaky.cesta(g.q.x, m.y, g.q.z, m.tz * m.bok, -m.tx * m.bok, 2, 1) < Infinity) g.r = 0; /* na vedľajšej koľaji ide vlak */ g.o = Math.min(26, g.o + g.r * dt); if (g.p && g.o > 6) g.o = 6; }
    if (!g.kon) { if (g.o >= VOLNO) von = { n: g.n, zr: 0 }; else if (vz < 0.7 && l < 6 + v * dt * 2 && v > 0.8) { von = { n: g.n, zr: 1 }; g.o = VOLNO + 0.4; if (g.p) { g.p.x = m.x + m.tz * m.bok * g.o; g.p.z = m.z - m.tx * m.bok * g.o; } this.utekaj(true); } if (von) g.kon = von; }
    if (g.p) g.p.krok(dt, this.T); else { const q = g.q, b = g.st === 'bezi' && g.o < 26 ? g.r : 0, X = m.tz * m.bok, Z = -m.tx * m.bok, K = Math.min(1, dt * 5); q.x = m.x + X * g.o; q.z = m.z + Z * g.o; q.y = g.o < 2 ? m.y - 0.15 : ces.zem(q.x, q.z, m.y - 0.4); q.st = b ? 1 : 0; q.w = b ? 1 : 0; q.b += ((b ? 1 : 0) - q.b) * K; q.f += g.d === 'srnka' ? (b ? dt * 13 : 0) : b * dt / 3.2 * 6.2832; if (g.d === 'srnka') this.h.zvierata.navyse = [q]; else this.h.zver.navyse = [q]; }
    if (g.kon && (dial < -80 || (g.st === 'bezi' && g.o >= (g.p ? 6 : 26) && dial > 60 && (g.tk = (g.tk || 0) + dt) > 8))) this.zmaz(); return von;
  }
}
