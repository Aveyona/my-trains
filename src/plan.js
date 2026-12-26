// Koľajový plán stanice na mape: koľaje narovnané podľa hlavnej koľaje, vlaky, postavené cesty a výhybky. Výpravca výhybku prestaví ťuknutím.
import { Net } from './net.js';
const R = 1500, BOK = 130, F = '"Segoe UI", system-ui, sans-serif';

export class PlanStanice {
  /** o = Online */
  constructor(o) { this.o = o; this.st = -1; }
  get otvoreny() { return this.st >= 0; }
  async otvor(st) {
    const { h } = this.o; if (!this.el) this.html(); this.st = st; this.el.hidden = false; this.D = null; this.x = 0; this.z = 1; this.y = 0; this.q('b').textContent = this.o.meno(st); this.q('i').textContent = 'Načítavam koľaje…'; this.kresli();
    const N = new Net(h.net.idx, h.net.base, h.net.ver), my = this.N = N; N.setOrigin(N.stations[st]); try { await N.load(0, 0, R + 200, () => {}); } catch (e) { /* zobrazí sa, čo je načítané */ } if (this.N !== my || this.st !== st) return; this.D = this.narovnaj(N, st); this.q('i').textContent = this.D ? '' : 'Koľaje tejto stanice sa nenačítali. Skús to o chvíľu znova.'; this.popis(); this.kresli();
  }
  zavri() { this.st = -1; this.N = this.D = null; if (this.el) this.el.hidden = true; }
  q(s) { return this.el.querySelector(s); }
  html() {
    const el = this.el = document.createElement('div'); el.className = 'mt-plan'; el.innerHTML = '<div class="ph"><span>Koľajový plán: <b></b></span><button>Späť na mapu</button></div><canvas></canvas><div class="pl"><i></i><span><u style="background:#5ad16a"></u>postavená cesta</span><span><u style="background:#ff5a45"></u>obsadená koľaj</span><span><u style="background:#ffd23f"></u>kam vedie výhybka</span></div>'; this.o.O('bok').parentNode.append(el); this.cv = this.q('canvas'); this.q('button').onclick = () => { this.zavri(); this.o.kresli(); };
    let t = null; const c = this.cv; c.addEventListener('pointerdown', (e) => { t = { x: e.clientX, y: e.clientY, px: this.x, py: this.y, m: 0 }; c.setPointerCapture(e.pointerId); }); c.addEventListener('pointermove', (e) => { if (!t) return; const dx = e.clientX - t.x, dy = e.clientY - t.y; if (Math.hypot(dx, dy) > 6) t.m = 1; if (t.m) { this.x = t.px + dx; this.y = t.py + dy; this.kresli(); } }); c.addEventListener('pointerup', (e) => { const k = t && !t.m; t = null; if (k) this.klik(e); });
    c.addEventListener('wheel', (e) => { e.preventDefault(); const r = c.getBoundingClientRect(), X = e.clientX - r.left - r.width / 2, z = Math.max(1, Math.min(8, this.z * (e.deltaY < 0 ? 1.25 : 0.8))); this.x = X - (X - this.x) * z / this.z; this.z = z; this.kresli(); }, { passive: false });
  }
  /** os plánu = hlavná koľaj cez stanicu; každý bod koľají dostane vzdialenosť pozdĺž osi u a nabok v */
  narovnaj(N, st) {
    const on = N.stations[st].on.filter((q) => N.edges[q.e]); if (!on.length) return null; on.sort((a, b) => N.edges[b.e].main - N.edges[a.e].main); const z = on[0], cesta = (d) => { const P = []; let e = z.e, s = z.s, q = d, L = 0; for (let n = 0; n < 80 && L < R; n++) { const E = N.edges[e]; for (let k = 0; k <= Math.ceil((q > 0 ? E.len - s : s) / 12); k++) { const x = Math.max(0, Math.min(E.len, s + q * k * 12)), p = N.at(e, x); P.push([p.x, p.z]); } L += q > 0 ? E.len - s : s; const l = (N.links.get(e * 2 + (q > 0 ? 1 : 0)) || []).filter((k) => N.edges[k >> 1]); if (!l.length) break; const p = N.at(e, q > 0 ? E.len : 0), f = [p.tx * q, p.tz * q], sm = (k) => { const K = N.edges[k >> 1], u = N.at(k >> 1, k & 1 ? Math.max(0, K.len - 25) : Math.min(25, K.len)), dx = u.x - p.x, dz = u.z - p.z; return (dx * f[0] + dz * f[1]) / (Math.hypot(dx, dz) || 1) + K.main * 0.02; }; const k = l.sort((a, b) => sm(b) - sm(a))[0]; e = k >> 1; q = k & 1 ? -1 : 1; s = q > 0 ? 0 : N.edges[e].len; } return P; };
    const a = cesta(-1).reverse(), b = cesta(1), O = a.concat(b.slice(1)).filter((p, i, A) => !i || Math.hypot(p[0] - A[i - 1][0], p[1] - A[i - 1][1]) > 0.5); if (O.length < 3) return null; let i0 = a.length - 1; if (O[O.length - 1][0] < O[0][0]) { O.reverse(); i0 = O.length - 1 - i0; } const U = [0]; for (let i = 1; i < O.length; i++) U.push(U[i - 1] + Math.hypot(O[i][0] - O[i - 1][0], O[i][1] - O[i - 1][1])); const u0 = U[Math.max(0, Math.min(U.length - 1, i0))];
    const D = { N, O, U, u0, K: [], V: [] }; let lo = 0, hi = 0; for (const E of N.list) { const P = []; let blizko = false; const n = Math.max(1, Math.ceil(E.len / 20)); for (let k = 0; k <= n; k++) { const p = N.at(E.i, E.len * k / n), q = this.bod(D, p.x, p.z); P.push(q); if (q && Math.abs(q[1]) < BOK) { blizko = true; if (Math.abs(q[0]) < R * 0.6) { lo = Math.min(lo, q[1]); hi = Math.max(hi, q[1]); } } } if (blizko) D.K.push({ e: E.i, P }); }
    D.lo = lo; D.hi = hi; const moje = new Set(D.K.map((q) => q.e)); for (const [key, l] of N.links) { const e = key >> 1; if (l.length < 2 || !moje.has(e) || l.some((k) => !N.edges[k >> 1])) continue; const E = N.edges[e], p = N.at(e, key & 1 ? E.len : 0), q = this.bod(D, p.x, p.z); if (q) D.V.push({ key, l, q }); } return D;
  }
  bod(D, x, z) { const { O, U } = D; let m = 1e9, r = null; for (let i = 1; i < O.length; i++) { const [ax, az] = O[i - 1], dx = O[i][0] - ax, dz = O[i][1] - az, l = dx * dx + dz * dz, k = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / l)), ex = x - ax - dx * k, ez = z - az - dz * k, d = ex * ex + ez * ez; if (d < m) { m = d; if ((i === 1 && k === 0 || i === O.length - 1 && k === 1) && d > 400) { r = null; continue; } r = [U[i - 1] + Math.sqrt(l) * k - D.u0, Math.sqrt(d) * Math.sign(dx * ez - dz * ex)]; } } return r && Math.abs(r[1]) < BOK * 1.3 ? r : null; }
  /** na obrazovku */
  px(q) { const w = this.cv.clientWidth, h = this.cv.clientHeight, D = this.D, sy = Math.min(6, (h - 90) / Math.max(20, D.hi - D.lo)); return [w / 2 + q[0] * w / 2 / (R * 0.75) * this.z + this.x, h / 2 + (q[1] - (D.hi + D.lo) / 2) * sy + this.y]; }
  ciel(v) { const c = this.o.kol.vyh.get(v.key), i = v.l.findIndex((k) => k >> 1 === c); return i < 0 ? 0 : i; }
  popisHned() { if (this.otvoreny) this.popis(); }
  popis() { const i = this.q('i'); if (!this.D) return; i.textContent = this.o.rezim === 'dispecer' ? 'Výhybku prestavíš ťuknutím. Koliesko približuje.' : 'Výhybky prestavuje výpravca. Koliesko približuje.'; }
  kresli() {
    if (!this.otvoreny) return; const c = this.cv, w = c.clientWidth, h = c.clientHeight, p = Math.min(2, devicePixelRatio), g = c.getContext('2d', { willReadFrequently: false }); if (c.width !== Math.round(w * p) || c.height !== Math.round(h * p)) { c.width = Math.round(w * p); c.height = Math.round(h * p); } g.setTransform(p, 0, 0, p, 0, 0); g.fillStyle = '#10150f'; g.fillRect(0, 0, w, h); const D = this.D; if (!D) return; g.lineCap = g.lineJoin = 'round'; const { kol } = this.o, stav = new Map();
    for (const q of kol.vsetky.values()) q.z.forEach(([e], i) => { if (i < q.n) stav.set(e, 2); else if (!stav.has(e)) stav.set(e, 1); });
    const ciara = (P, od = 0, po = 1e9) => { g.beginPath(); let d = false; P.forEach((q, i) => { if (!q || i < od || i > po) { d = false; return; } const [x, y] = this.px(q); if (d) g.lineTo(x, y); else g.moveTo(x, y); d = true; }); g.stroke(); };
    for (const k of D.K) { const s = stav.get(k.e); g.strokeStyle = s === 2 ? '#ff5a45' : s ? '#5ad16a' : D.N.edges[k.e].main ? '#cfd6ca' : '#8c9786'; g.lineWidth = s ? 5 : 3; ciara(k.P); }
    const H = new Map(D.K.map((k) => [k.e, k.P])); for (const v of D.V) { const k = v.l[this.ciel(v)], P = H.get(k >> 1); if (!P) continue; const n = P.length - 1, L = D.N.edges[k >> 1].len, m = Math.max(1, Math.round(Math.min(45, L) / L * n)); g.strokeStyle = '#ffd23f'; g.lineWidth = 4; if (k & 1) ciara(P, n - m, n); else ciara(P, 0, m); }
    for (const v of D.V) { const [x, y] = this.px(v.q), drz = kol.drziCokolvek(v.key); g.beginPath(); g.arc(x, y, 6, 0, 7); g.fillStyle = drz ? '#ff5a45' : '#3a9bdc'; g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.stroke(); }
    const text = (t, x, y, b) => { g.font = '700 12px ' + F; const W = g.measureText(t).width; g.fillStyle = b; g.beginPath(); g.roundRect(x - W / 2 - 6, y - 10, W + 12, 20, 6); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x, y); }, vlak = (lon, lat, t, b, kde) => { const q = kde ? this.bod(D, kde.x, kde.z) : this.bod(D, D.N.X(lon * 1e7), D.N.Z(lat * 1e7)); if (!q || Math.abs(q[0]) > R) return; const [x, y] = this.px(q); g.fillStyle = b; g.beginPath(); g.roundRect(x - 16, y - 5, 32, 10, 4); g.fill(); text(t, x, y - 18, 'rgba(16,21,15,.9)'); };
    if (this.o.graf) { const t = Date.now(), Z = this.o.zabrate(), s = D.N.raw; for (const T of this.o.graf.dnes(t)) { if (Z.has(T.id)) continue; const q = this.o.graf.poloha(T, t); if (q && Math.abs(q.x - s.lon) < 0.03 && Math.abs(q.y - s.lat) < 0.02) vlak(q.x, q.y, T.cislo, '#d9a066', this.naKolaji(T, q)); } } for (const q of this.o.hraci) vlak(q.d.x, q.d.y, q.id === this.o.cfg.id ? 'Ty' : q.meno, '#ff7a2f');
    const [sx] = this.px([0, 0]); text(this.o.meno(this.st), Math.max(80, Math.min(w - 80, sx)), 20, 'rgba(58,155,220,.35)');
  }
  /** skutočná koľaj vlaku z poriadku: bod v sieti plánu alebo null */
  naKolaji(T, p) {
    const X = this.o.graf.trate, N = this.D.N, i = p.stoji ? (p.i ? p.i - 1 : 0) : p.i - 1, u = X && X.u[(X.t[T.id % 10000] || [])[i]]; if (!u) return null; const f = p.stoji ? (p.i ? 1 : 0) : p.f, H = []; for (let k = 2; k < u.length; k += 2) H.push([u[k] >> 1, u[k] & 1 ? -1 : 1, u[k + 1]]); const L = H.reduce((s, q) => s + q[2], 0), z = H[H.length - 1], A = H[0][1] > 0 ? u[0] / 1e4 * H[0][2] : (1 - u[0] / 1e4) * H[0][2], B = L - (z[1] > 0 ? 1 - u[1] / 1e4 : u[1] / 1e4) * z[2]; let x = A + (B - A) * f;
    for (const [e, d, l] of H) { if (x <= l) { const E = N.edges[e]; if (!E) return null; const k = Math.max(0, Math.min(1, x / Math.max(1, l))); return N.at(e, (d > 0 ? k : 1 - k) * E.len); } x -= l; } return null;
  }
  klik(e) {
    if (!this.D) return; const r = this.cv.getBoundingClientRect(), X = e.clientX - r.left, Y = e.clientY - r.top; let b = null, m = 20; for (const v of this.D.V) { const [x, y] = this.px(v.q), d = Math.hypot(x - X, y - Y); if (d < m) { m = d; b = v; } } if (!b) return; const { h, kol } = this.o;
    if (this.o.rezim !== 'dispecer') return h.toast('Výhybky v stanici prestavuje výpravca. Zapni si <b>Riadiť premávku</b>.'); const i = (this.ciel(b) + 1) % b.l.length; kol.prestavVyh(b.key, b.l[i] >> 1);
  }
}
