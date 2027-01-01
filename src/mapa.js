// Mapa pri jazde: vlastná kresba z údajov OpenStreetMap (podklad.js), mimo pripravenej krajiny ich obrázky (v noci v nočných farbách), nad ňou zvýraznené koľaje (OpenFreeMap), trasa, stanice a zastávky vlaku.
// Dlaždice OSM sa sťahujú len pre viditeľný výrez, nič sa neprednačítava (pravidlá tile.openstreetmap.org).
// Dlaždice sa kreslia raz do obrázka, mapa ich potom len skladá, preto jazdu nebrzdí.
import { VectorTile } from '@mapbox/vector-tile';
import Pbf from 'pbf';
import { mapaDlazdica, vlastne } from './zdroj.js';
import { ziadaj } from './podklad.js';
import { Mapka } from './mapka.js';
import { naMape } from './drezina-navod.js';
import { cielMisie, useky, znackaCiela } from './ciel-misie.js';
import { bezOsobnej } from './bez-osobnej.js';
import { MH_F } from './mapa-farby.js';
import { druhPultu } from './pult-schema.js';
import { teraz } from './hodiny.js';

const OSM = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png', N = 512, OBVOD = 40075016.7, F = '"Segoe UI", system-ui, sans-serif';
const REZ = ['Automaticky deň a noc', 'Denná mapa', 'Nočná mapa'];
const hm = (t) => { const d = new Date(t); return d.getHours() + ':' + String(d.getMinutes()).padStart(2, '0'); }, kmt = (d) => (d < 950 ? Math.round(d / 50) * 50 + ' m' : (d / 1000).toFixed(d < 20000 ? 1 : 0).replace('.', ',') + ' km');
const cakaj = () => new Promise((q) => setTimeout(q));

export class Mapa {
  /** malá mapa je kruhová (mapka.js), táto kreslí veľkú. h = { navest() → návestidlá pred vlakom, velka() → ťuknutie na malú mapu, S, net, I, center, store, esc, ai, online, trasa, rucne, klik, rezim(m), yaw } */
  constructor(box, h) {
    this.h = h; this.box = box; this.mode = Math.min(2, Math.max(0, h.store.get('mapa', 0) | 0)); this.mpp = [h.store.get('mapkaM', 5.8), h.store.get('mapaV', 24)]; this.ox = this.oz = 0; this.D = new Map(); this.bezi = 0; this.rad = []; vlastne().then((v) => { this.nase = v; }); this.P = { k: '', L: [] }; this.g = null; this.zK = ''; this.rezN = h.store.get('mapaN', 0) | 0; this.O = new Map();
    box.innerHTML = `<canvas aria-label="Mapa trate"></canvas><div class="zas" hidden></div><div class="mb"><button data-n="1" class="v" title="Zväčšiť mapu">Zväčšiť</button><button data-n="0" class="m" title="Malá mapa">Zmenšiť</button><button data-n="2" title="Schovať mapu">Schovať</button></div><div class="mz"><button data-z="0.62" aria-label="Priblížiť">+</button><button data-z="1.6" aria-label="Oddialiť">−</button><button data-c class="c" title="Späť na môj vlak">Môj vlak</button></div><button class="pod" data-p></button><button data-n="0" class="o" title="Zobraziť mapu (M)">Mapa</button><em>© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">prispievatelia OpenStreetMap</a></em>`; const pod = box.querySelector('[data-p]'), pt = () => { pod.textContent = REZ[this.rezN] || REZ[0]; }; pt(); pod.title = 'Prepnúť deň a noc na mape'; pod.onclick = () => { this.rezN = (this.rezN + 1) % 3; h.store.set('mapaN', this.rezN); pt(); this.kresli(); pod.blur(); };
    this.cv = box.querySelector('canvas'); this.c = this.cv.getContext('2d', { willReadFrequently: false }); this.zas = box.querySelector('.zas'); this.mala = new Mapka(this);
    box.querySelectorAll('[data-n]').forEach((b) => { b.onclick = () => { h.rezim(+b.dataset.n); b.blur(); }; }); box.querySelectorAll('[data-z]').forEach((b) => { b.onclick = () => { this.zoom(+b.dataset.z); b.blur(); }; }); box.querySelector('[data-c]').onclick = (e) => { this.ox = this.oz = 0; this.kresli(); e.target.blur(); };
    this.zas.addEventListener('click', (e) => { const b = e.target.closest('[data-s]'); if (!b) return; const s = h.net.stations[+b.dataset.s]; this.ox = s.x - h.center.x; this.oz = s.z - h.center.z; if (this.mpp[1] > 12) this.mpp[1] = 8; this.kresli(); });
    const T = new Map(); let mv = 0, st = 0; const cv = this.cv; cv.addEventListener('pointerdown', (e) => { cv.setPointerCapture(e.pointerId); T.set(e.pointerId, [e.clientX, e.clientY]); if (T.size === 1) mv = 0; st = 0; });
    cv.addEventListener('pointermove', (e) => { const p = T.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; T.set(e.pointerId, [e.clientX, e.clientY]); mv += Math.abs(dx) + Math.abs(dy); if (T.size === 2) { const [a, b] = [...T.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (st) this.zoom(st / d); st = d; return; } if (this.mode === 1 && mv > 5) { this.ox -= dx * this.mpp[1]; this.oz -= dy * this.mpp[1]; this.kresli(); } });
    const hore = (e) => { if (!T.delete(e.pointerId) || e.type !== 'pointerup' || mv > 5) return; if (this.mode !== 1) { this.tuk = 1; return; } const r = cv.getBoundingClientRect(); h.klik(e.clientX - r.left, e.clientY - r.top); }; cv.addEventListener('pointerup', hore); cv.addEventListener('pointercancel', hore); cv.addEventListener('click', () => { if (!this.tuk) return; this.tuk = 0; if (this.mode !== 1) { if (h.velka) h.velka(); else h.rezim(1); } }); /* až pri kliku: po pointerup by ten istý dotyk stlačil Schovať vo veľkej mape, ktorá sa práve otvorila pod prstom */
    cv.addEventListener('wheel', (e) => { e.preventDefault(); const r = cv.getBoundingClientRect(); this.zoom(e.deltaY > 0 ? 1.22 : 0.82, e.clientX - r.left - r.width / 2 - (this.pos || 0), e.clientY - r.top - r.height / 2); }, { passive: false });
  }
  zoom(k, x = 0, y = 0) { const i = this.mode === 1 ? 1 : 0, a = this.mpp[i], b = this.mpp[i] = Math.max(0.8, Math.min(i ? 700 : 25, a * k)); if (i && (x || y) && (this.ox || this.oz)) { this.ox += x * (a - b); this.oz += y * (a - b); } this.h.store.set(i ? 'mapaV' : 'mapkaM', +b.toFixed(2)); this.kresli(); }
  /** ukáže na veľkej mape miesto { lat, lon, n }, stupne × 10⁷; null = zruší značku */
  ukaz(r) { this.ciel = r; if (r) { const n = this.h.net; this.ox = n.X(r.lon) - this.h.center.x; this.oz = n.Z(r.lat) - this.h.center.z; if (this.mpp[1] > 14 || this.mpp[1] < 3) this.mpp[1] = 9; } this.kresli(); }
  nastav(m) { this.mode = m; this.h.store.set('mapa', m); if (m !== 1) this.ox = this.oz = 0; this.velkost(); }
  velkost() { const p = Math.min(2, devicePixelRatio), w = Math.round(this.cv.clientWidth * p), h = Math.round(this.cv.clientHeight * p); if (w && (w !== this.cv.width || h !== this.cv.height)) { this.cv.width = w; this.cv.height = h; } this.kresli(); }
  // ------------------------------------------------------------ zemepisné prepočty (metre hry, 0 až 1 na mape sveta)
  wx(x) { const r = this.h.net.raw; return (r.lon + x / r.kx + 180) / 360; }
  wy(z) { const r = this.h.net.raw; return (1 - Math.asinh(Math.tan((r.lat - z / r.ky) * Math.PI / 180)) / Math.PI) / 2; }
  mx(u) { const r = this.h.net.raw; return (u * 360 - 180 - r.lon) * r.kx; }
  mz(v) { const r = this.h.net.raw; return -(Math.atan(Math.sinh(Math.PI * (1 - 2 * v))) * 180 / Math.PI - r.lat) * r.ky; }
  // ------------------------------------------------------------ dlaždice
  dlazdica(z, x, y, pyt) {
    const k = z + '/' + x + '/' + y; let t = this.D.get(k); if (t) { this.D.delete(k); this.D.set(k, t); return t; } if (!pyt) return null;
    t = { z, x, y, ok: 0 }; this.D.set(k, t); this.rad.push(t); if (this.D.size > 110) for (const [q, o] of this.D) { if (this.D.size <= 90) break; if (o.ok) this.D.delete(q); } this.dalsia(); return t;
  }
  /** obrázok mapy OSM, len pre viditeľný výrez */
  obr(z, x, y, pyt) {
    const k = z + '/' + x + '/' + y; let t = this.O.get(k); if (t) { t.at = performance.now(); this.O.delete(k); this.O.set(k, t); return t; } if (!pyt) return null; const max = this.nase ? 130 : 300; if (this.O.size > max) for (const [q, o] of this.O) { if (this.O.size <= max * 0.8) break; if (o.ok) this.O.delete(q); }
    t = { ok: 0, at: performance.now() }; this.O.set(k, t); const hot = () => { t.ok = 1; clearTimeout(this.tO); this.tO = setTimeout(() => this.kresli(), 60); };
    const osm = () => this.obrazok(t, z, x, y, k, hot); vlastne().then((v) => (v ? ziadaj(z, x, y, () => this.O.get(k) === t && performance.now() - t.at < 6000, (c) => { if (c) { t.c = c; hot(); } else osm(); }, () => { if (this.O.get(k) === t) this.O.delete(k); }) : osm())); return t;
  }
  /** obrázok z openstreetmap.org, len keď vlastné údaje pre toto miesto nie sú */
  obrazok(t, z, x, y, k, hot) {
    const i = new Image(); i.referrerPolicy = 'strict-origin-when-cross-origin'; i.decoding = 'async'; i.onload = () => { t.c = i; hot(); }; i.onerror = () => { t.ok = -1; setTimeout(() => { if (this.O.get(k) === t) this.O.delete(k); }, 15000); }; i.src = OSM.replace('{z}', z).replace('{x}', x).replace('{y}', y);
  }
  /** nočné farby: obrátený jas, farby ostanú (lesy zelené, voda modrá); pripraví sa raz pre každú dlaždicu */
  nocna(t) {
    if (t.n) return t.n; const c = document.createElement('canvas'); const V = t.c.width || 256; c.width = c.height = V; const g = c.getContext('2d'); if ('filter' in g) { g.filter = 'invert(1) hue-rotate(180deg) saturate(.75) brightness(.82) contrast(.88)'; g.drawImage(t.c, 0, 0); g.filter = 'none'; g.globalCompositeOperation = 'screen'; g.fillStyle = '#10161f'; } else { g.drawImage(t.c, 0, 0); g.globalCompositeOperation = 'multiply'; g.fillStyle = '#4a5468'; } g.fillRect(0, 0, V, V); return (t.n = c);
  }
  async dalsia() {
    if (this.bezi >= 3 || !this.rad.length) return; const t = this.rad.pop(); if (this.rad.length > 40) for (const o of this.rad.splice(0, this.rad.length - 40)) this.D.delete(o.z + '/' + o.x + '/' + o.y); this.bezi++;
    try { const r = await mapaDlazdica(t.z, t.x, t.y); if (!r.ok) throw new Error(r.status); await this.maluj(t, new VectorTile(new Pbf(await r.arrayBuffer()))); t.ok = 1; this.nove = 1; }
    catch (e) { t.ok = -1; const k = t.z + '/' + t.x + '/' + t.y; setTimeout(() => { if (this.D.get(k) === t) this.D.delete(k); }, 12000); }
    this.bezi--; this.dalsia();
  }
  async maluj(t, v) {
    const c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'), l = v.layers.transportation, z = t.z, zel = [], noc = this.noc; g.lineJoin = g.lineCap = 'round';
    const kresl = (f, E) => { const m = N / E; for (const r of f.loadGeometry()) { g.moveTo(r[0].x * m, r[0].y * m); for (let i = 1; i < r.length; i++) g.lineTo(r[i].x * m, r[i].y * m); } };
    if (l) for (let i = 0; i < l.length; i++) { const f = l.feature(i); if (f.type === 2 && f.properties.class === 'rail') zel.push(f); }
    const JA = noc ? '#a9bcff' : '#14248c'; for (const [col, w] of [[noc ? '#0a0f1c' : '#ffffff', z > 12 ? 7 : z > 10 ? 6.4 : 5.2], [JA, z > 12 ? 3.6 : z > 10 ? 3.6 : 3]]) for (const vl of [1, 0]) { g.strokeStyle = vl && col === JA ? (noc ? '#6d7cb8' : '#5562b4') : col; g.lineWidth = vl ? w * 0.6 : w; g.beginPath(); for (const f of zel) if (!!f.properties.service === !!vl) kresl(f, l.extent); g.stroke(); }
    if (noc === this.noc) t.c = c; else throw new Error('404'); // medzitým sa zotmelo alebo rozodnilo
  }
  // ------------------------------------------------------------ rozpis a trasa
  /** cieľ misie a kde na mape končí jej trasa (ciel-misie.js), mimo misie null */
  cielM() { const o = this.h.online(); const c = cielMisie(o && o.cp, this.h); if (c && c.tu && (o.cp.prace || []).some((p) => !p.stav)) c.d = Infinity; /* v cieli sa ešte nakladá alebo vykladá, cestu tam treba vidieť */ return c; }
  /** zastávky vlaku: rozpis misie, alebo trasa vo voľnej jazde */
  zastavky() {
    const { I, net } = this.h, o = this.h.online(), c = o && o.cp, T = this.h.trasa(); if (c && c.body) { const nx = c.body.findIndex((b, i) => i >= c.i && b.zast), a = c.body[c.i], d0 = a && I.st && I.st.i === a.st ? a.d - Math.max(0, I.st.d) : null; return { nazov: c.cislo + ' › ' + net.stations[c.ciel].name, vsetky: c.body.map((b) => b.st), Z: c.body.map((b, i) => ({ st: b.st, i, zast: b.zast, t: c.zav ? 0 : b.pr, bol: i < c.i, dalsia: i === nx, ciel: i === c.body.length - 1, d: d0 === null ? null : b.d - d0 })).filter((b) => b.zast) }; }
    if (T) return { nazov: 'Trasa › ' + net.stations[T.st[T.st.length - 1]].name, vsetky: T.st, Z: T.st.map((st, i) => ({ st, i, zast: true, t: 0, bol: i < T.i, dalsia: i === T.i, ciel: i === T.st.length - 1, d: null })) };
    return { nazov: 'Pred tebou', vsetky: [], Z: I.st ? [{ st: I.st.i, i: 0, zast: !bezOsobnej(net.stations[I.st.i]), t: 0, bol: false, dalsia: true, d: I.st.d }] : [] };
  }
  /** čiara celej trasy po koľajach (z mapy Slovenska), počíta sa raz po zmene trasy */
  async trasaCiara(st) {
    const o = this.h.online(), k = st.join(); if (k === this.P.k) return; if (!st.length) { this.P = { k, L: [] }; return; } if (!o || !o.tr) return; const P = this.P = { k, L: [] };
    if (!this.g) { const g = this.g = { x: [], y: [], s: [], m: new Map() }, bod = (x, y) => { const q = x.toFixed(4) + ',' + y.toFixed(4); let i = g.m.get(q); if (i === undefined) { i = g.x.length; g.m.set(q, i); g.x.push(x); g.y.push(y); g.s.push([]); } return i; }; for (const t of o.tr) for (let i = 2, a = bod(t.p[0], t.p[1]); i < t.p.length; i += 2) { const b = bod(t.p[i], t.p[i + 1]), d = Math.hypot((g.x[a] - g.x[b]) * 73, (g.y[a] - g.y[b]) * 111.2) * (t.m > 1 ? 1 : 1.15); g.s[a].push([b, d]); g.s[b].push([a, d]); a = b; }
      g.k = new Int32Array(g.x.length).fill(-1); let naj = 0, kn = -1; for (let i = 0; i < g.x.length; i++) if (g.k[i] < 0) { const z = [i]; g.k[i] = i; let n = 0; while (z.length) { n++; for (const [w] of g.s[z.pop()]) if (g.k[w] < 0) { g.k[w] = i; z.push(w); } } if (n > naj) { naj = n; kn = i; } } g.kn = kn; }
    const g = this.g, V = (a, b) => Math.hypot((g.x[a] - g.x[b]) * 73, (g.y[a] - g.y[b]) * 111.2), uz = (i) => { const s = this.h.net.stations[i], X = s.lon / 1e7, Y = s.lat / 1e7; let b = -1, m = 1.2; for (let q = 0; q < g.x.length; q++) { if (g.k[q] !== g.kn) continue; const d = Math.hypot((g.x[q] - X) * 73, (g.y[q] - Y) * 111.2); if (d < m) { m = d; b = q; } } return b; };
    let a = uz(st[0]); for (let i = 1; i < st.length; i++) { if (i % 6 === 0) { await cakaj(); if (this.P !== P) return; } const b = uz(st[i]); if (a >= 0 && b >= 0 && a !== b) { const D = new Map([[a, 0]]), pr = new Map(), hot = new Set(), H = [[V(a, b), a]], max = V(a, b) * 3 + 8; while (H.length) { let j = 0; for (let q = 1; q < H.length; q++) if (H[q][0] < H[j][0]) j = q; const [f, u] = H.splice(j, 1)[0]; if (u === b || f > max) break; if (hot.has(u)) continue; hot.add(u); for (const [w, d] of g.s[u]) { const n = D.get(u) + d; if (!(D.get(w) <= n)) { D.set(w, n); pr.set(w, u); H.push([n + V(w, b), w]); } } } if (pr.has(b)) { const c = []; for (let q = b; q !== undefined; q = pr.get(q)) c.push(g.x[q], g.y[q]); P.L.push({ i, c }); } else P.L.push({ i, c: [g.x[a], g.y[a], g.x[b], g.y[b]], rovno: 1 }); } if (b >= 0) a = b; }
  }
  // ------------------------------------------------------------ kreslenie
  /** čo sa práve deje v hre, z tých istých údajov ako Mapa v hlavnom menu (src/mapa-hracov.js, o = Online): vlaky z poriadku, skutočné lietadlá, autá hráčov, vzdialení hráči, odstavené vozne a nehody */
  dianie(g, o, T, W, H, p, menovka, F, mpp) {
    const { net } = this.h, t = teraz(), je = Number.isFinite, xy = (lon, lat) => T(net.X(lon * 1e7), net.Z(lat * 1e7)), vid = (x, y) => je(x) && je(y) && x > -20 && y > -20 && x < W + 20 && y < H + 20, f = `700 ${11 * p}px ${F}`, popis = mpp < 400, M = (s, x, y, bg) => popis && s && menovka(String(s), x, y, f, '#fff', { bg, v: 12 }, 16);
    const tvar = (x, y, a, col, B) => { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); B.forEach(([u, v], i) => (i ? g.lineTo(u * p, v * p) : g.moveTo(u * p, v * p))); g.closePath(); g.fillStyle = col; g.strokeStyle = '#fff'; g.lineWidth = 1.6 * p; g.fill(); g.stroke(); g.restore(); };
    const SIP = [[0, -8], [5.5, 6.5], [-5.5, 6.5]], LIET = [[0, -10], [2, -3], [10, 2], [10, 4], [2, 2], [1.5, 7], [4, 9], [4, 10], [0, 9], [-4, 10], [-4, 9], [-1.5, 7], [-2, 2], [-10, 4], [-10, 2], [-2, -3]], AUTO = [[-3.5, -5.5], [3.5, -5.5], [3.5, 5.5], [-3.5, 5.5]];
    const G = o.graf, A = this.h.ai && this.h.ai.V;
    if (G && G.dnes) { const Z = o.zabrate ? o.zabrate() : new Set(); for (const V of G.dnes(t)) { if (Z.has(V.id) || (A && A.has(V.id))) continue; const q = G.poloha(V, t); if (!q) continue; const [x, y] = xy(q.x, q.y); if (!vid(x, y)) continue; const m = G.meska(V, q.i); tvar(x, y, -q.a, V.vlastny ? MH_F.mimo : MH_F[druhPultu(V)], SIP); M(V.cislo + (m ? ' +' + m : ''), x, y, m ? 'rgba(122,45,0,.92)' : 'rgba(20,26,19,.88)'); } }
    for (const q of o.vozne || []) { const [x, y] = xy(q.x, q.y); if (vid(x, y)) tvar(x, y, 0, '#d49a00', [[-7, -3.5], [7, -3.5], [7, 3.5], [-7, 3.5]]); }
    for (const q of Array.isArray(o.auta) ? o.auta : []) { const [x, y] = xy(q.x, q.y); if (!vid(x, y)) continue; tvar(x, y, -(+q.a || 0), q.t === 'taxi' ? '#e0a800' : '#1f6f9c', AUTO); M(q.meno, x, y, 'rgba(18,60,84,.92)'); }
    if (o.bodyH) for (const b of o.bodyH()) { const k = o.bodKde(b), [x, y] = xy(k.x, k.y); if (!vid(x, y)) continue; if (b.d === 1) tvar(x, y, -b.a, MH_F.hrac, [[0, -7], [6, 5], [0, 2], [-6, 5]]); else { g.beginPath(); if (b.d === 2) g.rect(x - 3.5 * p, y - 3.5 * p, 7 * p, 7 * p); else g.arc(x, y, (b.d === 3 ? 2.6 : 4.2) * p, 0, 7); g.fillStyle = MH_F.hrac; g.strokeStyle = '#fff'; g.lineWidth = 1.5 * p; g.fill(); g.stroke(); } }
    const Z = o.zdrojL && o.zdrojL(); if (Z) for (const q of Z.skutocne()) { if (q.zem || !je(q.lat) || !je(q.lon)) continue; const [x, y] = xy(q.lon, q.lat); if (!vid(x, y)) continue; tvar(x, y, je(q.kurz) ? q.kurz * Math.PI / 180 : 0, '#3d4a8f', LIET); M(o.menoL(q), x, y, 'rgba(38,46,96,.92)'); }
    for (const q of o.hav || []) { if (q.koniec < t) continue; const [x, y] = xy(q.x, q.y); if (!vid(x, y)) continue; tvar(x, y, 0, '#d92d20', [[0, -11], [11, 8], [-11, 8]]); g.fillStyle = '#fff'; g.font = `700 ${12 * p}px ${F}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('!', x, y + 2 * p); menovka(q.prace ? 'Nehoda, odpratáva sa' : 'Nehoda, trať je zablokovaná', x, y, f, '#fff', { bg: 'rgba(165,40,29,.94)', v: 12 }, 19); }
  }
  kresli() {
    if (!this.mode) return this.mala.kresli();
    const { S, net, I, center, ai } = this.h, noc = this.rezN === 2 || (!this.rezN && this.h.noc()); if (noc !== this.noc) { this.noc = noc; this.D.clear(); this.rad.length = 0; } const W = this.cv.width, H = this.cv.height, g = this.c; if (this.mode === 2 || !W || !net.raw || !this.cv.clientWidth) return; const p = W / this.cv.clientWidth, big = this.mode === 1, mpp = this.mpp[big ? 1 : 0], sc = p / mpp, X0 = center.x + (big ? this.ox : 0), Z0 = center.z + (big ? this.oz : 0), cx = W / 2 + (this.pos = big && this.cv.clientWidth > 900 ? 140 : 0) * p, cy = H / 2;
    const T = (x, z) => [cx + (x - X0) * sc, cy + (z - Z0) * sc]; this.T = (x, z) => T(x, z).map((v) => v / p); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.fillStyle = noc ? '#1d232c' : '#e8e6df'; g.fillRect(0, 0, W, H); g.lineJoin = g.lineCap = 'round';
    // podklad
    const svet = OBVOD * Math.cos(net.raw.lat * Math.PI / 180) * sc, R = Math.hypot(W, Math.max(H, 2 * cy)) / 2 / sc, hw = cx / sc, hh = cy / sc; g.save(); g.translate(cx, cy);
    const vrstva = (z, n0, daj, os) => { const n = 2 ** z, x0 = Math.floor(this.wx(X0 - hw) * n), x1 = Math.floor(this.wx(X0 + hw) * n), y0 = Math.floor(this.wy(Z0 - hh) * n), y1 = Math.floor(this.wy(Z0 + hh) * n), sx = (x1 + x0) / 2, sy = (y1 + y0) / 2, zoz = []; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) zoz.push([x, y]); zoz.sort((q, w) => Math.hypot(w[0] - sx, w[1] - sy) - Math.hypot(q[0] - sx, q[1] - sy));
      for (const [x, y] of zoz) { const t = daj(z, x, y, true), l = (this.mx(x / n) - X0) * sc, r = (this.mx((x + 1) / n) - X0) * sc, h = (this.mz(y / n) - Z0) * sc, d = (this.mz((y + 1) / n) - Z0) * sc; let o = t, k = 0; while (!(o && o.ok === 1) && k < 5) { k++; o = daj(z - k, x >> k, y >> k, false); } if (!(o && o.ok === 1)) continue; const m = (os ? o.c.width : n0) / 2 ** k; g.drawImage(os && noc ? this.nocna(o) : o.c, (x - ((x >> k) << k)) * m, (y - ((y >> k) << k)) * m, m, m, l, h, r - l + (os ? 0.7 : 0), d - h + (os ? 0.7 : 0)); } };
    vrstva(Math.max(7, Math.min(18, Math.round(Math.log2(svet / p / 256)))), 256, (...q) => this.obr(...q), true); if (mpp >= 4) vrstva(Math.max(8, Math.min(14, Math.ceil(Math.log2(svet / 600)))), N, (...q) => this.dlazdica(...q)); g.restore();
    // koľaje v okolí vlaku presne podľa hry, trasa oranžovou
    const cis = (E, s0, s1) => { const q = net.at(E.i, s0), w = net.at(E.i, s1, {}); g.moveTo(...T(q.x, q.z)); if (s0 < s1) { for (let k = 0; k < E.n; k++) if (E.s[k] > s0 && E.s[k] < s1) g.lineTo(...T(E.x[k], E.z[k])); } else for (let k = E.n - 1; k >= 0; k--) if (E.s[k] < s0 && E.s[k] > s1) g.lineTo(...T(E.x[k], E.z[k])); g.lineTo(...T(w.x, w.z)); };
    if (mpp < 9) for (const kr of [1, 0]) for (const hl of [0, 1]) { g.strokeStyle = kr ? (noc ? '#0a0f1c' : '#ffffff') : noc ? (hl ? '#a9bcff' : '#6d7cb8') : hl ? '#14248c' : '#5562b4'; g.lineWidth = ((hl ? 3.4 : 2) + (kr ? 3 : 0)) * p; g.beginPath(); for (const E of net.list) { if (!!E.main !== !!hl) continue; const m = E.n >> 1; if (Math.min(Math.hypot(E.x[0] - X0, E.z[0] - Z0), Math.hypot(E.x[m] - X0, E.z[m] - Z0), Math.hypot(E.x[E.n - 1] - X0, E.z[E.n - 1] - Z0)) - E.len / 2 > R) continue; cis(E, 0, E.len); } g.stroke(); }
    const Q = this.zastavky(), CM = this.cielM(), max = Math.min(9001, CM ? CM.d : 9001), vid = !!CM && CM.d < 9001 && !CM.obrat; this.trasaCiara(Q.vsetky); const om = (fn) => { for (const [col, w] of noc ? [['#0a0f1c', 9.4], ['#ff3348', 5]] : [['#ffffff', 10], ['#7d0010', 7.4], ['#f0142f', 5]]) { g.strokeStyle = col; g.lineWidth = w * p; g.beginPath(); fn(); g.stroke(); } };
    const cesta = ((!(this.h.tajne && this.h.tajne()) && I.path) || []).filter((q) => q.d0 < max && net.edges[q.e]), dalej = []; let kon = 0; useky(net, cesta, max, (e, a, b) => { kon = net.at(e, b, {}); });
    if (mpp >= 7 && this.P.L.length && !vid) { const r = net.raw, o = this.h.online(), od = o && o.cp ? o.cp.i : (this.h.trasa() || { i: 0 }).i, B = []; for (const q of this.P.L) { if (q.i < od) continue; for (let i = q.c.length - 2; i >= 0; i -= 2) B.push([(q.c[i] - r.lon) * r.kx, -(q.c[i + 1] - r.lat) * r.ky]); }
      let k = 0; if (kon) { let m = 1500; B.forEach((b, i) => { const d = Math.hypot(b[0] - kon.x, b[1] - kon.z); if (d < m) { m = d; k = i + 1; } }); if (k) dalej.push([kon.x, kon.z]); } dalej.push(...B.slice(k)); }
    om(() => { useky(net, cesta, max, (e, a, b) => cis(net.edges[e], a, b)); dalej.forEach((b, i) => (i ? g.lineTo(...T(...b)) : g.moveTo(...T(...b)))); });
    // popisy bez prekrývania: najprv zastávky vlaku, potom obce a ostatné stanice
    const box = [], text = (t, x, y, f, col, o = {}) => { g.font = f; const w = g.measureText(t).width, h = (o.v || 13) * p, r = [x - (o.l ? 0 : w / 2) - 4 * p, y - h * 0.62, x + (o.l ? w : w / 2) + 4 * p, y + h * 0.62]; if (r[2] < 0 || r[0] > W || r[3] < 0 || r[1] > H) return false; if (!o.sila && box.some((b) => r[0] < b[2] && r[2] > b[0] && r[1] < b[3] && r[3] > b[1])) return false; box.push(r); g.textAlign = o.l ? 'left' : 'center'; g.textBaseline = 'middle'; if (o.bg) { g.fillStyle = o.bg; g.beginPath(); g.roundRect(r[0], r[1] - p, r[2] - r[0], r[3] - r[1] + 2 * p, 5 * p); g.fill(); } else { g.lineWidth = 3 * p; g.strokeStyle = 'rgba(18,24,16,.9)'; g.strokeText(t, x, y); } g.fillStyle = col; g.fillText(t, x, y); return true; };
    // menovka stanice: hore, dole, vpravo, vľavo, šikmo; vyberie sa prvé voľné miesto
    const menovka = (t, x, y, f, col, o, d) => { const vol = [[0, -d], [0, d], [d * 0.75, 0, 1], [-d * 0.75, 0, -1], [d * 0.5, -d * 0.8, 1], [-d * 0.5, -d * 0.8, -1], [d * 0.5, d * 0.8, 1], [-d * 0.5, d * 0.8, -1]]; g.font = f; const w = g.measureText(t).width / 2 + 4 * p; for (const [a1, b1, s1] of vol) if (text(t, x + a1 * p + (s1 || 0) * w, y + b1 * p, f, col, { ...o, sila: 0 })) return true; return o.sila ? text(t, x, y - d * p, f, col, o) : false; };
    box.push([cx - 12 * p, cy - 12 * p, cx + 12 * p, cy + 12 * p]); const moje = new Set(Q.Z.map((q) => q.st));
    const rad = Q.Z.slice().sort((q, w) => (w.dalsia - q.dalsia) || ((w.ciel || 0) - (q.ciel || 0)) || (q.bol - w.bol) || (q.i - w.i)); for (const q of rad.slice().reverse()) { const u = net.stations[q.st], [x, y] = T(u.x, u.z); if (x < -20 || y < -20 || x > W + 20 || y > H + 20) continue; g.fillStyle = q.bol ? '#8d948a' : q.dalsia ? '#ffc65c' : '#ffffff'; g.strokeStyle = q.bol ? '#2a3027' : '#c2410c'; g.lineWidth = (q.dalsia ? 4 : 3) * p; g.beginPath(); g.arc(x, y, (q.dalsia ? 8 : q.bol ? 4.5 : 6) * p, 0, 7); g.fill(); g.stroke(); if (CM && q.st === CM.st) znackaCiela(g, x, y, p); }
    for (const q of rad) { const u = net.stations[q.st], [x, y] = T(u.x, u.z); if (q.bol && mpp > 30) continue; const ci = CM && q.st === CM.st; menovka((ci ? 'Cieľ: ' : q.t && !q.bol ? hm(q.t) + '  ' : '') + u.name, x, y, `700 ${(q.dalsia ? 14 : 13) * p}px ${F}`, q.bol && !ci ? '#c3c9be' : '#ffffff', { bg: ci ? '#b20c1c' : q.bol ? 'rgba(70,74,68,.88)' : q.dalsia ? '#c00d24' : 'rgba(20,16,10,.9)', v: 15, sila: q.dalsia || ci }, 19); }
    for (const [i, u] of [...net.stations.entries()].sort((q, w) => (q[1].halt ? 1 : 0) - (w[1].halt ? 1 : 0))) { if (moje.has(i) || mpp > (u.halt ? 60 : 170)) continue; const [x, y] = T(u.x, u.z); if (x < -30 || y < -20 || x > W + 30 || y > H + 20) continue; const k = u.halt ? 4 : 5.2; g.fillStyle = noc ? '#e6ebff' : '#ffffff'; g.strokeStyle = noc ? '#3a4fb8' : '#14248c'; g.lineWidth = 2.6 * p; g.beginPath(); g.arc(x, y, k * p, 0, 7); g.fill(); g.stroke(); menovka(u.name, x, y, `700 ${(u.halt ? 11.5 : 12.5) * p}px ${F}`, '#ffffff', { bg: noc ? 'rgba(38,54,140,.92)' : 'rgba(20,36,140,.9)', v: 13 }, 15); }
    if (big && this.ciel) { const [x, y] = T(net.X(this.ciel.lon), net.Z(this.ciel.lat)); g.fillStyle = '#ff7a2f'; g.strokeStyle = '#ffffff'; g.lineWidth = 2 * p; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - 13 * p, y - 17 * p, x - 11 * p, y - 25 * p); g.arc(x, y - 25 * p, 11 * p, Math.PI, 0); g.quadraticCurveTo(x + 13 * p, y - 17 * p, x, y); g.fill(); g.stroke(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x, y - 25 * p, 4 * p, 0, 7); g.fill(); box.push([x - 14 * p, y - 38 * p, x + 14 * p, y]); } // nájdené miesto
    // výhybky, vlaky, môj vlak
    if (big && !S.online && mpp < 14) for (const q of I.path || []) { if (!q.opts || q.opts.length < 2) continue; const u = net.at(q.e, q.sign > 0 ? net.edges[q.e].len : 0, {}), [x, y] = T(u.x, u.z); g.fillStyle = this.h.rucne.has(q.key) ? '#ffc65c' : '#10150f'; g.strokeStyle = '#ffc65c'; g.lineWidth = 2.5 * p; g.beginPath(); g.arc(x, y, 6 * p, 0, 7); g.fill(); g.stroke(); }
    if (mpp < 25) for (const o of (this.h.odst ? this.h.odst() : [])) { const a = o.voz[0].G.position, b = o.voz[o.voz.length - 1].G.position, [x, y] = T((a.x + b.x) / 2, (a.z + b.z) / 2), R = o.voz.some((w) => /^R\d/.test(w.t.m.id)); g.fillStyle = R ? '#8fc7e8' : '#c9b98a'; g.strokeStyle = '#10150f'; g.lineWidth = 1.5 * p; g.beginPath(); g.rect(x - 5 * p, y - 3 * p, 10 * p, 6 * p); g.fill(); g.stroke(); }
    if (mpp < 90) for (const { p: q, vrak } of ai.body()) { const [x, y] = T(q.x, q.z); g.fillStyle = vrak ? '#ff4b3a' : '#7bc96f'; g.strokeStyle = '#10150f'; g.lineWidth = 1.5 * p; g.beginPath(); g.arc(x, y, 5 * p, 0, 7); g.fill(); g.stroke(); }
    // ostatní hráči; pretekár bliká
    { const o = this.h.hraci(); if (big && o && o.cfg) try { this.dianie(g, o, T, W, H, p, menovka, F, mpp); } catch (e) { /* bez diania mapa kreslí ďalej */ } }
    { const o = this.h.hraci(); for (const q of o ? o.hraci : []) { if (q.id === o.cfg.id || o.vek(q) > 25) continue; const [x, y] = T(net.X(q.d.x * 1e7), net.Z(q.d.y * 1e7)); if (x < -20 || y < -20 || x > W + 20 || y > H + 20) continue; g.save(); if (q.d.zav && Date.now() % 1000 < 400) g.globalAlpha = 0.3; g.translate(x, y); g.rotate(-q.d.a); g.fillStyle = q.d.zav ? '#c98bff' : '#ffb02e'; g.strokeStyle = '#10150f'; g.lineWidth = 2 * p; g.beginPath(); g.moveTo(0, -10 * p); g.lineTo(7 * p, 8 * p); g.lineTo(0, 4 * p); g.lineTo(-7 * p, 8 * p); g.closePath(); g.fill(); g.stroke(); g.restore(); menovka((q.d.zav ? 'Preteky · ' : '') + q.meno, x, y, `700 ${12 * p}px ${F}`, '#fff', { bg: q.d.zav ? 'rgba(94,44,140,.94)' : 'rgba(90,58,4,.94)', v: 13 }, 19); } }
    if (big && this.h.ciel) naMape(g, T, p, this.h.ciel(), center);
    { const [x, y] = T(center.x, center.z); g.save(); g.translate(x, y); g.rotate(-((this.h.smer && this.h.smer()) ?? S.yaw)); g.fillStyle = '#2f9be6'; g.strokeStyle = '#fff'; g.lineWidth = 2 * p; g.beginPath(); g.moveTo(0, -12 * p); g.lineTo(8 * p, 9 * p); g.lineTo(0, 5 * p); g.lineTo(-8 * p, 9 * p); g.closePath(); g.fill(); g.stroke(); g.restore(); }
    this.box.classList.toggle('noc', noc); this.box.classList.toggle('posun', big && !!(this.ox || this.oz)); if (big) this.zoznam(Q);
  }
  zoznam(Q) {
    const { net, esc, S } = this.h, k = Q.nazov + Q.Z.map((q) => [q.st, +q.bol, +q.dalsia, q.dalsia && q.d !== null ? kmt(Math.max(0, q.d)) : ''].join('-')).join(); if (k === this.zK) return; const ro = this.zas.scrollTop, prve = !this.zK; this.zK = k; this.zas.hidden = false;
    this.zas.innerHTML = `<b>${esc(Q.nazov)}</b><small>${S.online ? 'Výhybky stavia automatika.' : 'Klikni na stanicu a nastaví sa trasa, klik na krúžok prestaví výhybku.'}</small><ol>${Q.Z.map((q) => `<li class="${q.bol ? 'bol' : q.dalsia ? 'dalsia' : ''}"><button data-s="${q.st}"><span>${esc(net.stations[q.st].name)}</span><i>${q.t ? hm(q.t) : ''}</i>${q.d !== null && !q.bol ? `<small>${kmt(Math.max(0, q.d))}</small>` : ''}</button></li>`).join('')}</ol>`;
    const d = this.zas.querySelector('.dalsia'); if (prve && d) this.zas.scrollTop = Math.max(0, d.offsetTop - 60); else this.zas.scrollTop = ro;
  }
}
