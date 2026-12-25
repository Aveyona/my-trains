// Mapové dlaždice počas jazdy: OpenFreeMap (lesy, polia, voda, cesty, domy) a Mapterhorn (výšky).
// Nič sa neukladá na web; prehliadač stiahne len okolie vlaku a staré dlaždice zahodí.
import { VectorTile } from '@mapbox/vector-tile';
import Pbf from 'pbf';

const VEC = 'https://tiles.openfreemap.org/planet', DEM = 'https://tiles.mapterhorn.com';
const KEEP = { landcover: 1, landuse: 1, water: 1, waterway: 1, transportation: 1, building: 1, poi: 1 };

export class Tiles {
  constructor(raw) {
    this.lat0 = raw.lat; this.lon0 = raw.lon; this.kx = raw.kx; this.ky = raw.ky; this.h0 = raw.h0; this.v = new Map(); this.d = new Map(); this.bytes = 0; this.fail = 0;
    this.tpl = fetch(VEC).then((r) => r.json()).then((j) => j.tiles[0]).catch(() => null);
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
      const go = (n) => this[kind](z, x, y).then((d) => { t.data = d; t.ok = 1; }).catch((e) => { if (n < 2 && !/404/.test(e.message)) return new Promise((r) => setTimeout(r, 1500 * (n + 1))).then(() => go(n + 1)); t.ok = -1; this.fail++; });
      t.p = go(0);
    }
    return t;
  }
  vec(z, x, y) { return this.get(this.v, 'loadVec', z, x, y); }
  dem(z, x, y) { return this.get(this.d, 'loadDem', z, x, y); }

  async loadDem(z, x, y) {
    const r = await fetch(`${DEM}/${z}/${x}/${y}.webp`);
    if (!r.ok && z === 14) { const p = this.dem(12, x >> 2, y >> 2); await p.p; if (p.ok !== 1) throw new Error('404'); const h = p.data.h, ox = (x & 3) * 128, oy = (y & 3) * 128; return { up: 1, at: (i, j) => { const u = Math.min(510.99, ox + i / 4), v = Math.min(510.99, oy + j / 4), a = Math.floor(u), b = Math.floor(v), f = u - a, g = v - b, k = b * 512 + a; return (h[k] * (1 - f) + h[k + 1] * f) * (1 - g) + (h[k + 512] * (1 - f) + h[k + 513] * f) * g; } }; } // za hranicou SR je podrobnosť nižšia
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const bl = await r.blob(); this.bytes += bl.size;
    const im = await createImageBitmap(bl, { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }), n = im.width, c = document.createElement('canvas'); c.width = c.height = n;
    const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0); im.close(); const p = g.getImageData(0, 0, n, n).data, h = new Float32Array(n * n);
    for (let i = 0; i < h.length; i++) h[i] = p[i * 4] * 256 + p[i * 4 + 1] + p[i * 4 + 2] / 256 - 32768 - this.h0;
    if (z === 14) for (let q = 0; q < 2; q++) { const w = new Float32Array(n), st = q ? n : 1, ln = q ? 1 : n; for (let a = 0; a < n; a++) { for (let i = 0; i < n; i++) w[i] = h[a * ln + i * st]; for (let i = 0; i < n; i++) { const g = (k) => w[k < 0 ? 0 : k >= n ? n - 1 : k]; h[a * ln + i * st] = (g(i - 3) + g(i - 2) * 2 + g(i - 1) * 3 + w[i] * 4 + g(i + 1) * 3 + g(i + 2) * 2 + g(i + 3)) / 16; } } } // výšky sú po štvrť metri, vyhladiť schodíky
    return { n, h };
  }

  async loadVec(z, x, y) {
    const tpl = await this.tpl; if (!tpl) throw new Error('404 mapa');
    const r = await fetch(tpl.replace('{z}', z).replace('{x}', x).replace('{y}', y)); if (!r.ok) throw new Error('HTTP ' + r.status);
    const buf = await r.arrayBuffer(); this.bytes += buf.byteLength;
    const t = new VectorTile(new Pbf(buf)), out = {};
    for (const n of Object.keys(t.layers)) {
      if (!KEEP[n]) continue; const l = t.layers[n], a = out[n] = [], E = l.extent;
      for (let i = 0; i < l.length; i++) {
        const f = l.feature(i), p = f.properties; if (n === 'poi' && p.class !== 'place_of_worship') continue;
        for (const poly of split(f.loadGeometry(), f.type)) { // každý útvar zvlášť, súradnice v metroch
          let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
          const rings = poly.map((ring) => { const o = new Float32Array(ring.length * 2); ring.forEach((q, k) => { const a1 = this.mx(x + q.x / E, z), b1 = this.mz(y + q.y / E, z); o[2 * k] = a1; o[2 * k + 1] = b1; if (a1 < x0) x0 = a1; if (a1 > x1) x1 = a1; if (b1 < z0) z0 = b1; if (b1 > z1) z1 = b1; }); return o; });
          a.push({ t: f.type, c: p.class || '', s: p.subclass || '', b: p.brunnel || '', h: p.render_height || 0, o: Math.sign(p.oneway || 0), r: rings, x0, x1, z0, z1 });
        }
      }
      await new Promise((q) => setTimeout(q)); // neblokovať kreslenie
    }
    return out;
  }

  prune(x, y, keep) {
    for (const m of [this.v, this.d]) for (const [k, t] of m) if (t.z === 14 && t.ok && Math.max(Math.abs(t.x + 0.5 - this.tx(x, 14)), Math.abs(t.y + 0.5 - this.ty(y, 14))) > keep) m.delete(k);
  }
}

function split(g, type) {
  if (type !== 3) return g.map((r) => [r]);
  const out = []; for (const r of g) { let a = 0; for (let i = 0; i < r.length - 1; i++) a += r[i].x * r[i + 1].y - r[i + 1].x * r[i].y; if (a > 0 || !out.length) out.push([r]); else out[out.length - 1].push(r); } return out;
}

export function pathOf(f) {
  if (f.path) return f.path; const p = f.path = new Path2D();
  for (const r of f.r) { p.moveTo(r[0], r[1]); for (let i = 2; i < r.length; i += 2) p.lineTo(r[i], r[i + 1]); if (f.t === 3) p.closePath(); } return p;
}
