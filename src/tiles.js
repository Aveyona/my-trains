// Mapové dlaždice počas jazdy (lesy, polia, voda, cesty, domy, výšky); odkiaľ sú, rieši zdroj.js.
// Nič sa neukladá na web; prehliadač stiahne len okolie vlaku a staré dlaždice zahodí.
import { nacitajOkraj } from './okraj.js';
import { VectorTile } from '@mapbox/vector-tile';
import Pbf from 'pbf';
import { nacitaj } from './polia.js';
import { nacitajLes } from './les.js';
import { nacitajKoso } from './kosodrevina.js';
import { nacitajParcely } from './parcely.js';
import { nacitajArealy } from './arealy-povrch.js';
import { nacitajIhriska } from './ihriska.js';
import { otvorPodjazdy } from './podjazdy.js';
import { bezCiestNaTrati } from './korytnicka.js';
import { opravLomy } from './lomy.js';
import { opravPrirodne } from './prirodne.js';
import { mapaDlazdica, vyskyDlazdica } from './zdroj.js';
import { odsunOdKolaji } from './subeh.js';

const KEEP = { landcover: 1, landuse: 1, water: 1, waterway: 1, transportation: 1, building: 1, poi: 1 };

/** uzavretá čiara tvaru kruhu s obvodom 40 až 260 m: smer proti hodinám (1 alebo -1), inak 0 */
function okruh(g) {
  const n = g.length / 2; if (n < 7 || Math.hypot(g[0] - g[2 * n - 2], g[1] - g[2 * n - 1]) > 1) return 0; let l = 0, p = 0; for (let i = 1; i < n; i++) { const x = g[2 * i - 2] - g[0], z = g[2 * i - 1] - g[1], u = g[2 * i] - g[0], w = g[2 * i + 1] - g[1]; l += Math.hypot(u - x, w - z); p += (x * w - u * z) / 2; }
  return l > 40 && l < 260 && 4 * Math.PI * Math.abs(p) > 0.85 * l * l ? (p > 0 ? -1 : 1) : 0;
}
export class Tiles {
  constructor(raw, polia) {
    this.p = new Map(); this.o = new Map(); this.l = new Map(); this.k = new Map(); this.i = new Map(); this.r = new Map(); this.a = new Map(); this.polia = polia;
    this.lat0 = raw.lat; this.lon0 = raw.lon; this.kx = raw.kx; this.ky = raw.ky; this.h0 = raw.h0; this.v = new Map(); this.d = new Map(); this.bytes = 0; this.fail = 0;
  }
  /** metre -> svetové súradnice dlaždíc pri danom priblížení */
  tx(x, z) { return (this.lon0 + x / this.kx + 180) / 360 * 2 ** z; }
  ty(y, z) { const la = (this.lat0 - y / this.ky) * Math.PI / 180; return (1 - Math.asinh(Math.tan(la)) / Math.PI) / 2 * 2 ** z; }
  mx(t, z) { return (t / 2 ** z * 360 - 180 - this.lon0) * this.kx; }
  mz(t, z) { return -(Math.atan(Math.sinh(Math.PI * (1 - 2 * t / 2 ** z))) * 180 / Math.PI - this.lat0) * this.ky; }

  get(map, kind, z, x, y) {
    const k = z + '/' + x + '/' + y; let t = map.get(k);
    if (!t) {
      t = { ok: 0, x, y, z, at: performance.now() }; map.set(k, t);
      const go = (n) => this[kind](z, x, y).then((d) => { t.data = d; t.ok = 1; }).catch((e) => { if (n < 2 && !/404/.test(e.message)) return new Promise((r) => setTimeout(r, 1500 * (n + 1))).then(() => go(n + 1)); t.ok = -1; this.fail++; if (!/404/.test(e.message) && (map === this.v || map === this.d)) { t.siet = kind; t.znova = performance.now() + 8000; } });
      t.p = go(0);
    }
    return t;
  }
  /** dlaždice, ktoré sa nestiahli pre výpadok pripojenia, sa skúšajú znova; vráti tie, ktoré medzitým prišli */
  obnov() {
    const t0 = performance.now(), H = this.prisli || []; this.prisli = []; if (navigator.onLine === false) return H;
    let n = 0; for (const m of [this.v, this.d]) for (const t of m.values()) if (t.siet && t.znova < t0 && n++ < 8) { t.znova = Infinity; this[t.siet](t.z, t.x, t.y).then((d) => { t.data = d; t.ok = 1; t.siet = null; this.prisli.push(t); }).catch((e) => { if (/404/.test(e.message)) t.siet = null; else t.znova = performance.now() + 15000; }); }
    return H;
  }
  /** v tomto mieste chýba mapa alebo výšky pre výpadok pripojenia */
  bezSiete(x, z) { const k = '14/' + Math.floor(this.tx(x, 14)) + '/' + Math.floor(this.ty(z, 14)), a = this.v.get(k), b = this.d.get(k); return !!((a && a.siet) || (b && b.siet)); }
  vec(z, x, y) { return this.get(this.v, 'loadVec', z, x, y); }
  dem(z, x, y) { return this.get(this.d, 'loadDem', z, x, y); }

  pole(z, x, y) { return this.get(this.p, 'loadPole', z, x, y); }
  loadPole(z, x, y) { return this.polia ? nacitaj(this.polia, z, x, y) : Promise.reject(new Error('404')); }

  par(z, x, y) { return this.get(this.r, 'loadPar', z, x, y); }
  loadPar(z, x, y) { return this.polia ? nacitajParcely(this.polia.replace(/polia\/$/, 'parcely/'), this, x, y) : Promise.reject(new Error('404')); }
  ihr(a, b) { return this.get(this.i, 'loadIhr', 0, a, b); }
  loadIhr(z, a, b) { return this.polia ? nacitajIhriska(this.polia.replace(/polia\/$/, 'ihriska/'), a, b) : Promise.reject(new Error('404')); }
  are(z, x, y) { return this.get(this.a, 'loadAre', z, x, y); }
  loadAre(z, x, y) { return this.polia ? nacitajArealy(this.polia.replace(/polia\/$/, 'arealy/'), this, x, y) : Promise.reject(new Error('404')); }
  okr(z, x, y) { return this.get(this.o, 'loadOkr', z, x, y); }
  loadOkr(z, x, y) { return this.polia ? nacitajOkraj(this.polia.replace(/polia\/$/, 'okraj/'), x, y) : Promise.reject(new Error('404')); }
  koso(z, x, y) { return this.get(this.k, 'loadKoso', z, x, y); }
  loadKoso(z, x, y) { return nacitajKoso(this.polia && this.polia.replace(/polia\/$/, 'kosodrevina/'), x, y); }
  les(z, x, y) { return this.get(this.l, 'loadLes', z, x, y); }
  loadLes(z, x, y) { return this.polia ? nacitajLes(this.polia.replace(/polia\/$/, 'les/'), x, y) : Promise.reject(new Error('404')); }

  async loadDem(z, x, y) {
    const r = await vyskyDlazdica(z, x, y);
    if (!r.ok && z === 14) { const p = this.dem(12, x >> 2, y >> 2); await p.p; if (p.ok !== 1) throw new Error(p.siet ? 'výšky: bez spojenia' : '404'); const h = p.data.h, ox = (x & 3) * 128, oy = (y & 3) * 128; return { up: 1, at: (i, j) => { const u = Math.min(510.99, ox + i / 4), v = Math.min(510.99, oy + j / 4), a = Math.floor(u), b = Math.floor(v), f = u - a, g = v - b, k = b * 512 + a; return (h[k] * (1 - f) + h[k + 1] * f) * (1 - g) + (h[k + 512] * (1 - f) + h[k + 513] * f) * g; } }; } // za hranicou SR je podrobnosť nižšia
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const bl = await r.blob(); this.bytes += bl.size;
    const im = await createImageBitmap(bl, { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }), n = im.width, c = document.createElement('canvas'); c.width = c.height = n;
    const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0); im.close(); const p = g.getImageData(0, 0, n, n).data, h = new Float32Array(n * n);
    for (let i = 0; i < h.length; i++) h[i] = p[i * 4] * 256 + p[i * 4 + 1] + p[i * 4 + 2] / 256 - 32768 - this.h0;
    bezSpicov(h, n);
    if (z === 14) for (let q = 0; q < 2; q++) { const w = new Float32Array(n), st = q ? n : 1, ln = q ? 1 : n; for (let a = 0; a < n; a++) { for (let i = 0; i < n; i++) w[i] = h[a * ln + i * st]; for (let i = 0; i < n; i++) { const g = (k) => w[k < 0 ? 0 : k >= n ? n - 1 : k]; h[a * ln + i * st] = (g(i - 3) + g(i - 2) * 2 + g(i - 1) * 3 + w[i] * 4 + g(i + 1) * 3 + g(i + 2) * 2 + g(i + 3)) / 16; } } } // výšky sú po štvrť metri, vyhladiť schodíky
    return { n, h };
  }

  async loadVec(z, x, y) {
    const r = await mapaDlazdica(z, x, y); if (!r.ok) throw new Error('HTTP ' + r.status);
    const buf = await r.arrayBuffer(); this.bytes += buf.byteLength;
    const t = new VectorTile(new Pbf(buf)), out = {};
    for (const n of Object.keys(t.layers)) {
      if (!KEEP[n]) continue; const l = t.layers[n], a = out[n] = [], E = l.extent;
      for (let i = 0; i < l.length; i++) {
        const f = l.feature(i), p = f.properties; if (n === 'poi' && p.class === 'bus') { const q = f.loadGeometry()[0][0]; if (q && q.x >= 0 && q.x < E && q.y >= 0 && q.y < E) (out.zastavky || (out.zastavky = [])).push([this.mx(x + q.x / E, z), this.mz(y + q.y / E, z)]); } if (n === 'poi' && p.class !== 'place_of_worship') continue;
        for (const poly of split(f.loadGeometry(), f.type)) { // každý útvar zvlášť, súradnice v metroch
          let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
          const rings = poly.map((ring) => { const o = new Float32Array(ring.length * 2); ring.forEach((q, k) => { const a1 = this.mx(x + q.x / E, z), b1 = this.mz(y + q.y / E, z); o[2 * k] = a1; o[2 * k + 1] = b1; if (a1 < x0) x0 = a1; if (a1 > x1) x1 = a1; if (b1 < z0) z0 = b1; if (b1 > z1) z1 = b1; }); return o; });
          const okr = n === 'transportation' && !p.oneway && f.type === 2 ? okruh(rings[0]) : 0; // kruhový objazd bez značky jednosmerky: jazdí sa po ňom proti smeru hodín
          a.push({ t: f.type, id: p.id || 0, c: p.class || '', s: p.subclass || '', b: p.brunnel || '', h: p.render_height || 0, o: Math.sign(p.oneway || 0) || okr, pe: p.class === 'service' && p.foot === 'yes' && p.bicycle === 'yes' ? 1 : 0, za: p.access === 'no' ? 1 : 0, v: p.layer || 0, r: rings, x0, x1, z0, z1 });
        }
      }
      if (n === 'landuse') for (const oprav of [opravLomy, opravPrirodne]) await oprav(a, this.polia ? this.polia.replace(/polia\/$/, '') : '', (lo) => (lo - this.lon0) * this.kx, (la) => (this.lat0 - la) * this.ky);
      if (n === 'transportation' && z === 14) { await otvorPodjazdy(a, this.polia ? this.polia.replace(/polia\/$/, '') : '', (lo) => (lo - this.lon0) * this.kx, (la) => (this.lat0 - la) * this.ky); await bezCiestNaTrati(a, this.polia ? this.polia.replace(/polia\/$/, '') : '', (lo) => (lo - this.lon0) * this.kx, (la) => (this.lat0 - la) * this.ky); { const ax = this.mx(x, z), bx = this.mx(x + 1, z), az = this.mz(y, z), bz = this.mz(y + 1, z); odsunOdKolaji(a, (u, w) => u >= ax && u <= bx && w >= az && w <= bz); } cesty(a); }
      await new Promise((q) => setTimeout(q)); // neblokovať kreslenie
    }
    return out;
  }

  prune(x, y, keep) {
    for (const m of [this.v, this.d]) for (const [k, t] of m) if (t.z === 14 && t.ok && Math.max(Math.abs(t.x + 0.5 - this.tx(x, 14)), Math.abs(t.y + 0.5 - this.ty(y, 14))) > keep) m.delete(k);
  }
}

/** Prehliadač občas prečíta farbu bodu o stupeň inak a v červenej je stupeň 256 m: z roviny trčí ihlan alebo je v nej jama. Osamotený bod, ktorý sa od oboch susedov v riadku aj v stĺpci líši o 256 m, sa vráti na svoju výšku. Skutočný svah taký nie je (najstrmší v Tatrách má medzi bodmi do 100 m). */
export function bezSpicov(h, n) {
  let k = 0; const zle = (i, a, b) => { const d = h[i] - h[a], e = h[i] - h[b]; return d > 150 && e > 150 ? 1 : d < -150 && e < -150 ? -1 : 0; };
  for (let y = 0, i = 0; y < n; y++) for (let x = 0; x < n; x++, i++) {
    const d = h[i] - h[x ? i - 1 : i + 1]; if (d < 150 && d > -150) continue; // takmer všetky body skončia tu
    const s = zle(i, x ? i - 1 : i + 1, x < n - 1 ? i + 1 : i - 1); if (s && zle(i, y ? i - n : i + n, y < n - 1 ? i + n : i - n) === s) { h[i] -= 256 * s; k++; }
  }
  return k;
}

const AUTA = { motorway: 1, trunk: 1, primary: 1, secondary: 1, tertiary: 1, minor: 1, service: 1 };
/** cesty z mapy: nájde križovatky (f.uz = [začiatok, koniec], f.zuz = jednosmerná vetva sa pripája na širšiu cestu) a zaoblí lomené zákruty; body, kde sa stretávajú cesty, ostanú na mieste */
function cesty(a) {
  const U = new Map(), k = (x, z) => x + ',' + z, L = a.filter((f) => f.t === 2);
  for (const f of L) for (const r of f.r) { const n = r.length / 2; for (let i = 0; i < n; i++) { const q = k(r[2 * i], r[2 * i + 1]), kon = i === 0 || i === n - 1; let u = U.get(q); if (!u) U.set(q, u = { n: 0, kon: 0, dva: 0 }); if (kon) u.kon = 1; if (AUTA[f.c]) { u.n += kon ? 1 : 2; if (!f.o) u.dva = 1; } } }
  for (const f of L) for (let j = 0; j < f.r.length; j++) {
    const r = f.r[j], n = r.length / 2, A = U.get(k(r[0], r[1])), B = U.get(k(r[2 * n - 2], r[2 * n - 1])); f.uz = [A.n > 2, B.n > 2]; f.zuz = [!!f.o && !!A.dva, !!f.o && !!B.dva]; if (n < 3) continue;
    const o = [r[0], r[1]]; for (let i = 1; i < n - 1; i++) {
      const x = r[2 * i], z = r[2 * i + 1], ax = r[2 * i - 2] - x, az = r[2 * i - 1] - z, bx = r[2 * i + 2] - x, bz = r[2 * i + 3] - z, la = Math.hypot(ax, az), lb = Math.hypot(bx, bz), co = (ax * bx + az * bz) / (la * lb || 1);
      if (U.get(k(x, z)).kon || co < -0.9995 || la < 1 || lb < 1) { o.push(x, z); continue; } const d = Math.min(la * 0.48, lb * 0.48, 16), p = [x + ax / la * d, z + az / la * d], q = [x + bx / lb * d, z + bz / lb * d], m = co < -0.985 ? 3 : 6;
      for (let e = 0; e <= m; e++) { const t = e / m, u = 1 - t; o.push(u * u * p[0] + 2 * u * t * x + t * t * q[0], u * u * p[1] + 2 * u * t * z + t * t * q[1]); }
    } o.push(r[2 * n - 2], r[2 * n - 1]); f.r[j] = Float32Array.from(o);
  }
}

/** časť čiary od a metrov po dĺžku mínus b */
export function usek(r, a, b) {
  const n = r.length / 2, s = [0]; for (let i = 1; i < n; i++) s.push(s[i - 1] + Math.hypot(r[2 * i] - r[2 * i - 2], r[2 * i + 1] - r[2 * i - 1])); const e = s[n - 1] - b, o = []; if (e - a < 0.05) return o;
  for (let i = 1; i < n; i++) { const l = s[i] - s[i - 1] || 1e-9, u = Math.max(a, s[i - 1]), v = Math.min(e, s[i]); if (v <= u) continue; const P = (t) => { const q = (t - s[i - 1]) / l; o.push(r[2 * i - 2] + (r[2 * i] - r[2 * i - 2]) * q, r[2 * i - 1] + (r[2 * i + 1] - r[2 * i - 1]) * q); }; if (!o.length) P(u); P(v); } o.L = s[n - 1]; return o;
}

function split(g, type) {
  if (type !== 3) return g.map((r) => [r]);
  const out = []; for (const r of g) { let a = 0; for (let i = 0; i < r.length - 1; i++) a += r[i].x * r[i + 1].y - r[i + 1].x * r[i].y; if (a > 0 || !out.length) out.push([r]); else out[out.length - 1].push(r); } return out;
}

export function pathOf(f) {
  if (f.path) return f.path; const p = f.path = new Path2D();
  for (const r of f.r) { p.moveTo(r[0], r[1]); for (let i = 2; i < r.length; i += 2) p.lineTo(r[i], r[i + 1]); if (f.t === 3) p.closePath(); } return p;
}
