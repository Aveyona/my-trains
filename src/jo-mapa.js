// Mapka vo výbere online jazdy: koleje Slovenska, trasa vybranej jazdy a ciele ostatných. Kreslí sa až po zozname, aby obrazovku nezdržala.
// Čiara medzi dvomi susednými stanicami ide po skutočných koľajach (cestaKolajou), kým sa nájde, je rovná.
const KX = 0.66, bezPohybu = () => matchMedia('(prefers-reduced-motion:reduce)').matches;

/** cesta po koľajach T [{p:[x,y,…], b:[x0,y0,x1,y1]}] medzi bodmi a, b (stupne); null = koľaj medzi nimi niet */
export function cestaKolajou(T, a, b) {
  const D = Math.hypot((a[0] - b[0]) * KX, a[1] - b[1]), o = Math.max(0.012, D * 0.45), X0 = Math.min(a[0], b[0]) - o / KX, X1 = Math.max(a[0], b[0]) + o / KX, Y0 = Math.min(a[1], b[1]) - o, Y1 = Math.max(a[1], b[1]) + o;
  const P = [], N = [], M = new Map(), S = 5e-4, KR = 4e-4, kl = (x, y) => Math.floor(x * KX / KR) * 1e6 + Math.floor(y / KR); // body po najviac 55 m, spojené sú do 45 m
  const bod = (x, y) => { const i = P.length, cx = Math.floor(x * KX / KR), cy = Math.floor(y / KR); P.push([x, y]); N.push([]); for (let u = -1; u < 2; u++) for (let w = -1; w < 2; w++) for (const j of M.get((cx + u) * 1e6 + cy + w) || []) { const d = Math.hypot((P[j][0] - x) * KX, P[j][1] - y); if (d < KR) { N[i].push([j, d * 1.6 + 2e-5]); N[j].push([i, d * 1.6 + 2e-5]); } } const k = kl(x, y), L = M.get(k); if (L) L.push(i); else M.set(k, [i]); return i; };
  for (const t of T) { if (t.b[2] < X0 || t.b[0] > X1 || t.b[3] < Y0 || t.b[1] > Y1) continue; const p = t.p; let z = -1; for (let i = 0; i < p.length; i += 2) { const x = p[i], y = p[i + 1]; if (x < X0 || x > X1 || y < Y0 || y > Y1) { z = -1; continue; } if (z < 0) { z = bod(x, y); continue; } const [u, v] = P[z], l = Math.hypot((x - u) * KX, y - v), n = Math.max(1, Math.ceil(l / S)); for (let k = 1; k <= n; k++) { const q = bod(u + (x - u) * k / n, v + (y - v) * k / n); N[z].push([q, l / n]); N[q].push([z, l / n]); z = q; } } if (P.length > 6e4) return null; }
  const naj = (c) => { let k = -1, m = 0.012; P.forEach((q, i) => { const d = Math.hypot((q[0] - c[0]) * KX, q[1] - c[1]); if (d < m) { m = d; k = i; } }); return k; }, A = naj(a), B = naj(b); if (A < 0 || B < 0) return null;
  const V = new Float64Array(P.length).fill(1e9), pr = new Int32Array(P.length).fill(-1), H = [], od = (i) => Math.hypot((P[i][0] - P[B][0]) * KX, P[i][1] - P[B][1]);
  const daj = (f, i) => { let k = H.push([f, i]) - 1; while (k) { const r = (k - 1) >> 1; if (H[r][0] <= H[k][0]) break; [H[r], H[k]] = [H[k], H[r]]; k = r; } }, ber = () => { const q = H[0], z = H.pop(); if (H.length) { H[0] = z; let k = 0; for (;;) { let c = 2 * k + 1; if (c >= H.length) break; if (c + 1 < H.length && H[c + 1][0] < H[c][0]) c++; if (H[k][0] <= H[c][0]) break; [H[c], H[k]] = [H[k], H[c]]; k = c; } } return q; };
  V[A] = 0; daj(od(A), A); while (H.length) { const [f, i] = ber(); if (i === B) break; if (f > V[i] + od(i) + 1e-9) continue; for (const [j, d] of N[i]) if (V[i] + d < V[j]) { V[j] = V[i] + d; pr[j] = i; daj(V[j] + od(j), j); } }
  if (V[B] > D * 3 + 0.02) return null; const C = []; for (let i = B; i >= 0; i = pr[i]) C.push(P[i]); return C.reverse();
}

export class JoMapa {
  /** box = prvok na mapu; h = { tr = koľaje, hr = hranica, st = stanice, esc, vyber(v) } */
  constructor(box, h) {
    Object.assign(this, { box, h, I: [], v: null, od: -1, z: null, us: new Map() }); box.innerHTML = '<canvas></canvas><div class="jo-sp"></div><div class="jo-zo"><button type="button" data-z="1.5" aria-label="Priblížiť">+</button><button type="button" data-z=".667" aria-label="Oddialiť">−</button><button type="button" data-z="0">Celá trasa</button></div>'; this.c = box.firstElementChild; this.sp = box.children[1];
    for (const t of h.tr) if (!t.b) { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (let i = 0; i < t.p.length; i += 2) { a = Math.min(a, t.p[i]); c = Math.max(c, t.p[i]); b = Math.min(b, t.p[i + 1]); d = Math.max(d, t.p[i + 1]); } t.b = [a, b, c, d]; }
    let t = null; this.c.addEventListener('pointerdown', (e) => { this.c.setPointerCapture(e.pointerId); t = [e.clientX, e.clientY]; }); this.c.addEventListener('pointermove', (e) => { if (!t || !this.z) return; this.z.x -= (e.clientX - t[0]) / this.z.k / KX; this.z.y += (e.clientY - t[1]) / this.z.k; t = [e.clientX, e.clientY]; this.kresli(); }); for (const n of ['pointerup', 'pointercancel']) this.c.addEventListener(n, () => { t = null; });
    this.c.addEventListener('wheel', (e) => { e.preventDefault(); const r = this.c.getBoundingClientRect(); this.zoom(e.deltaY > 0 ? 0.84 : 1.19, e.clientX - r.left, e.clientY - r.top); }, { passive: false }); box.addEventListener('click', (e) => { const z = e.target.closest('[data-z]'), s = e.target.closest('[data-s]'); if (z) { if (+z.dataset.z) this.zoom(+z.dataset.z); else this.namier(); } else if (s) this.dalsi(+s.dataset.s); });
    this.ro = new ResizeObserver(() => { if (!box.isConnected) return this.ro.disconnect(); if (box.clientWidth && (box.clientWidth !== this.W || box.clientHeight !== this.H)) this.namier(1); }); this.ro.observe(box);
  }
  zoom(k, x = this.W / 2, y = this.H / 2) { if (!this.z) return; const z = this.z, n = Math.max(60, Math.min(12000, z.k * k)), dx = (x - this.W / 2) / KX, dy = y - this.H / 2; z.x += dx / z.k - dx / n; z.y -= dy / z.k - dy / n; z.k = n; this.kresli(); }
  /** jazdy na mape I = [{ v, p = stanice trasy, ciel, eur, nazov, zam }], od = východzia stanica */
  daj(I, od) { this.I = I.filter((q) => q.ciel >= 0); this.od = od; }
  vyber(v) { this.v = v; const q = this.vyb; if (q && q.z >= 0) this.od = q.z; this.namier(); this.hladaj(); }
  /** ďalšia jazda do stanice s */
  dalsi(s) { const L = this.I.filter((q) => q.ciel === s); if (L.length) this.h.vyber(L[(L.findIndex((q) => q.v === this.v) + 1) % L.length].v); }
  poz(i) { const s = this.h.st[i]; return [s.lon / 1e7, s.lat / 1e7]; }
  get vyb() { return this.I.find((q) => q.v === this.v); }
  /** posunie mapu na vybranú trasu a blízke ciele; hned = bez pohybu */
  namier(hned) {
    this.W = this.box.clientWidth; this.H = this.box.clientHeight; if (!this.W || !this.H || this.od < 0) return; const q = this.vyb, A = this.poz(this.od), L = [A, ...((q && q.p) || []).map((i) => this.poz(i))], d = (b) => Math.hypot((b[0] - A[0]) * KX, b[1] - A[1]), R = Math.max(0.32, ...L.map(d)) * 1.35; for (const o of this.I) { const b = this.poz(o.ciel); if (d(b) < R) L.push(b); }
    const X = L.map((b) => b[0]), Y = L.map((b) => b[1]), x0 = Math.min(...X), x1 = Math.max(...X), y0 = Math.min(...Y), y1 = Math.max(...Y), k = Math.min((this.W - Math.min(190, this.W * 0.35)) / Math.max(0.05, (x1 - x0) * KX), (this.H - Math.min(110, this.H * 0.4)) / Math.max(0.05, y1 - y0)), C = { x: (x0 + x1) / 2, y: (y0 + y1) / 2, k }, Z = this.z; clearInterval(this.an);
    if (hned || !Z || bezPohybu()) { this.z = C; return this.kresli(); } const t0 = performance.now(), z0 = { ...Z }; this.an = setInterval(() => { const t = Math.min(1, (performance.now() - t0) / 260), f = 1 - (1 - t) ** 3; for (const n of ['x', 'y']) Z[n] = z0[n] + (C[n] - z0[n]) * f; Z.k = z0.k * (C.k / z0.k) ** f; if (t === 1) clearInterval(this.an); if (this.box.isConnected) this.kresli(); else clearInterval(this.an); }, 16);
  }
  /** po kúskoch dohľadá koľaje pre vybranú trasu */
  hladaj() { clearTimeout(this.tH); const q = this.vyb; if (!q) return; const n = q.p.findIndex((s, i) => i && !this.us.has(q.p[i - 1] + '-' + s)); if (n < 0) return; this.tH = setTimeout(() => { const t = performance.now(); for (let i = n; i < q.p.length && performance.now() - t < 9; i++) { const k = q.p[i - 1] + '-' + q.p[i]; if (!this.us.has(k)) this.us.set(k, cestaKolajou(this.h.tr, this.poz(q.p[i - 1]), this.poz(q.p[i]))); } if (!this.box.isConnected) return; this.kresli(); this.hladaj(); }, 12); }
  kresli() {
    const { W, H, z } = this; if (!z || !W) return; const c = this.c, r = Math.min(2, devicePixelRatio || 1), g = c.getContext('2d'); if (c.width !== Math.round(W * r) || c.height !== Math.round(H * r)) { c.width = Math.round(W * r); c.height = Math.round(H * r); } g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, W, H); g.lineJoin = g.lineCap = 'round';
    const X = (x) => W / 2 + (x - z.x) * KX * z.k, Y = (y) => H / 2 - (y - z.y) * z.k, dx = W / 2 / z.k / KX, dy = H / 2 / z.k, sir = Math.max(1, Math.min(2.4, z.k / 700));
    { const h = this.h.hr; if (h) { g.beginPath(); for (let i = 0; i < h.length; i += 2) g.lineTo(X(h[i]), Y(h[i + 1])); g.closePath(); g.fillStyle = '#1b2923'; g.fill(); g.strokeStyle = '#33453d'; g.lineWidth = 1.5; g.stroke(); } }
    for (const hl of [0, 1]) { g.beginPath(); for (const t of this.h.tr) { if ((t.m === 2) !== !!hl || t.b[2] < z.x - dx || t.b[0] > z.x + dx || t.b[3] < z.y - dy || t.b[1] > z.y + dy) continue; const p = t.p; g.moveTo(X(p[0]), Y(p[1])); for (let i = 2; i < p.length; i += 2) g.lineTo(X(p[i]), Y(p[i + 1])); } g.strokeStyle = hl ? '#7f938a' : '#566a61'; g.lineWidth = sir; g.stroke(); }
    const q = this.vyb; if (q && q.p.length > 1) for (const [f, w] of [['#0f1614', 9], [q.zam ? '#a9a593' : '#ffd27a', 5.5]]) { g.beginPath(); for (let i = 1; i < q.p.length; i++) { const L = this.us.get(q.p[i - 1] + '-' + q.p[i]) || [this.poz(q.p[i - 1]), this.poz(q.p[i])]; L.forEach((b, k) => (k || i > 1 ? g.lineTo(X(b[0]), Y(b[1])) : g.moveTo(X(b[0]), Y(b[1])))); } g.strokeStyle = f; g.lineWidth = w; g.stroke(); }
    this.spendliky(X, Y);
  }
  /** ciele ako tlačidlá; jazdy do tej istej stanice sú spolu, popis sa ukáže, len keď sa zmestí */
  spendliky(X, Y) {
    const e = this.h.esc, S = new Map(); for (const q of this.I) { if (!S.has(q.ciel)) S.set(q.ciel, []); S.get(q.ciel).push(q); } const vy = this.vyb, R = [...S].sort((a, b) => (b[1].includes(vy) - a[1].includes(vy)) || (a[1].every((q) => q.zam) - b[1].every((q) => q.zam))), O = [], a = this.poz(this.od), ax = X(a[0]), ay = Y(a[1]); O.push([ax - 9, ay - 9, ax + 9, ay + 9], [this.W - 215, 0, this.W, 62]); // miesto tlačidiel mapy for (const [s] of R) { const b = this.poz(s), x = X(b[0]), y = Y(b[1]); O.push([x - 8, y - 8, x + 8, y + 8]); }
    const zmesti = (x, y, w, h, smie) => { if (x < 4 || y < 4 || x + w > this.W - 4 || y + h > this.H - 4) return false; if (O.some((o) => o !== smie && x < o[2] && x + w > o[0] && y < o[3] && y + h > o[1])) return false; O.push([x, y, x + w, y + h]); return true; };
    const kde = (x, y, w, h) => [[x - w / 2, y - h - 13], [x - w / 2, y + 13], [x + 13, y - h / 2], [x - w - 13, y - h / 2], [x + 8, y - h - 8], [x - w - 8, y - h - 8], [x + 8, y + 8], [x - w - 8, y + 8]].find((p) => zmesti(p[0], p[1], w, h)); let H = ''; const od = e(this.h.st[this.od].name), sir = (t, k) => t.length * k + 20;
    const popis = (s, x, y, T, p2, tr) => { const w = Math.max(sir(T, 7.4), sir(p2, 7.4)), h = p2 ? 44 : 26, k = kde(x, y, w, h); return k ? `<span class="po${tr}" style="left:${k[0].toFixed(1)}px;top:${k[1].toFixed(1)}px;width:${w.toFixed(0)}px;height:${h}px"${s < 0 ? '' : ` data-s="${s}"`}><b>${e(T)}</b>${p2 ? `<i>${e(p2)}</i>` : ''}</span>` : ''; };
    for (const [s, L] of R) { const b = this.poz(s), x = X(b[0]), y = Y(b[1]); if (x < -10 || y < -10 || x > this.W + 10 || y > this.H + 10) continue; const on = L.includes(vy), zam = L.every((q) => q.zam), n = this.h.st[s].name, t = L.length > 1 ? (on ? `${L.indexOf(vy) + 1}. z ${L.length} jázd` : L.length + (L.length < 5 ? ' jazdy' : ' jázd')) : L[0].eur || '', tr = (on ? ' on' : '') + (zam ? ' zam' : ''); H += `<button type="button" class="bo${tr}" data-s="${s}" style="left:${x.toFixed(1)}px;top:${y.toFixed(1)}px" aria-label="${e(n)}${t ? ', ' + e(t) : ''}"></button>` + popis(s, x, y, n, t, tr); }
    H += `<span class="od" style="left:${ax.toFixed(1)}px;top:${ay.toFixed(1)}px"></span>` + popis(-1, ax, ay, od, '', ' tu'); this.sp.innerHTML = H;
  }
}
