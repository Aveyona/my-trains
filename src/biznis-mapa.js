// Mapa v Mojom biznise: voľné, moje a cudzie pozemky, stanice s podielmi a silá. Ťahanie posúva, koliesko, dva prsty a tlačidlá približujú, kliknutie miesto vyberie. Pri priblížení na pozemky vidno skutočné koľaje.
// Farby berie z premenných CSS --bm-zem, hr (hranica), tr (trať), vo (voľné), mo (moje), cu (cudzie), tx (text), bg.
const KX = 0.665, MIN = 1, MAX = 9000, FARBY = ['zem', 'hr', 'tr', 'vo', 'mo', 'cu', 'tx', 'bg'];
const rozbal = (a, k, od = 0) => { let x = 0, y = 0; const P = []; for (let i = od; i < a.length; i += 2) { x += a[i]; y += a[i + 1]; P.push(x / k * KX, -y / k); } return P; };

const r2 = (q) => (q.s === 'mo' ? 7 : 3 + 3 * (q.v || 0)); // polomer značky stanice

export class BiznisMapa {
  /** h = { mapa: url mapa-sr.json, kolaje: url pozemky-kolaje.json, vyber(miesto) }. Miesto = { k: 'depo' | 'stanica' | 'sypka' | 'farma', id, n názov, lo, la v stupňoch, s: 'vo' | 'mo' | 'cu', t druhý riadok, v význam 0 až 1, u otočenie pozemku, mi misie v stanici { z, s } základné a špeciálne: 1 zamknuté, 2 dajú sa hrať } */
  constructor(h) {
    this.h = h; this.L = []; this.on = ''; this.P = new Map(); const E = (this.el = document.createElement('div')); E.className = 'bm'; E.innerHTML = '<canvas role="img" aria-label="Mapa Slovenska s voľnými a kúpenými miestami. Rovnaké miesta nájdeš v kartách Vlastné depo, Stanice a Sýpky, farmy sú len tu."></canvas><div class="bm-t"><button type="button" data-z="1" aria-label="Priblížiť">+</button><button type="button" data-z="-1" aria-label="Oddialiť">−</button><button type="button" data-z="0">Celé Slovensko</button></div>';
    const c = (this.c = E.firstChild); this.g = c.getContext('2d'); E.onclick = (e) => { const b = e.target.closest('[data-z]'); if (!b) return; e.stopPropagation(); if (b.dataset.z === '0') this.cele(); else this.zoom(b.dataset.z === '1' ? 2 : 0.5, this.w / 2, this.v / 2); };
    c.addEventListener('wheel', (e) => { e.preventDefault(); this.zoom(Math.exp(-Math.max(-60, Math.min(60, e.deltaY)) * 0.006), e.offsetX, e.offsetY); }, { passive: false });
    c.onpointerdown = (e) => { c.setPointerCapture(e.pointerId); this.P.set(e.pointerId, [e.offsetX, e.offsetY]); if (this.P.size === 1) this.tah = 0; else this.tah = 99; };
    c.onpointermove = (e) => { const p = this.P.get(e.pointerId); if (!p) { const m = this.pri(e.offsetX, e.offsetY, 12); c.style.cursor = m ? 'pointer' : 'grab'; return; } const N = [e.offsetX, e.offsetY], dr = this.P.size > 1 && [...this.P].find(([i]) => i !== e.pointerId)[1]; this.tah += Math.hypot(N[0] - p[0], N[1] - p[1]); if (dr) this.zoom(Math.hypot(N[0] - dr[0], N[1] - dr[1]) / Math.max(1, Math.hypot(p[0] - dr[0], p[1] - dr[1])), (N[0] + dr[0]) / 2, (N[1] + dr[1]) / 2); else if (this.tah > 5) { this.celeSk = 0; this.x -= (N[0] - p[0]) / this.m; this.y -= (N[1] - p[1]) / this.m; this.kresli(); } this.P.set(e.pointerId, N); };
    c.onpointerup = c.onpointercancel = (e) => { const b = this.P.delete(e.pointerId); if (b && e.type === 'pointerup' && this.tah <= 5) { const m = this.pri(e.offsetX, e.offsetY, e.pointerType === 'mouse' ? 14 : 24); if (m) this.klik(m); } };
    this.ro = new ResizeObserver(() => this.velkost()); this.ro.observe(E); this.nacitaj();
  }
  async nacitaj() {
    const J = async (u) => { const r = await fetch(u); if (!r.ok) throw new Error(r.status); return r.json(); }; try { const d = await J(this.h.mapa); this.hr = rozbal(d.h, 1e4); this.tr = d.t.map((q) => rozbal(q, 1e4, 1)); this.kresli(); } catch { /* ostanú len značky */ } try { this.ko = (await J(this.h.kolaje)).map((q) => rozbal(q, 1e6)); this.kresli(); } catch { /* bez podrobných koľají */ }
  }
  zrus() { this.ro.disconnect(); }
  miesta(L) { this.L = L.map((q) => ({ ...q, x: q.lo * KX, y: -q.la })); this.kresli(); }
  oznac(k, id) { this.on = k + id; this.kresli(); }
  velkost() { const { clientWidth: w, clientHeight: v } = this.el; if (!w || !v) return; const d = Math.min(2, devicePixelRatio || 1); this.c.width = w * d; this.c.height = v * d; this.d = d; const prv = !this.w; this.w = w; this.v = v; this.zaklad = Math.min(w / (5.85 * KX), v / 1.98) * 0.94; if (prv || this.celeSk) this.cele(); else this.kresli(); }
  cele() { this.x = 19.7 * KX; this.y = -48.67; this.m = this.zaklad; this.kresli(); this.celeSk = 1; }
  /** ukáže miesto zblízka: pozemky na úrovni ulice, ostatné na úrovni okresu */
  ukaz(k, id) { const q = this.L.find((p) => p.k === k && String(p.id) === String(id)); if (!q || !this.w) return; const S = k === 'depo' ? this.L.filter((p) => p.k === k && Math.hypot(p.x - q.x, p.y - q.y) < 0.02) : [q]; const X = S.map((p) => p.x), Y = S.map((p) => p.y), a = Math.min(...X), b = Math.max(...X), c = Math.min(...Y), d = Math.max(...Y); this.x = (a + b) / 2; this.y = (c + d) / 2; this.m = k === 'depo' ? Math.min(this.w / (b - a + 0.0035), this.v / (d - c + 0.0035)) : Math.max(this.m, this.zaklad * 4); this.celeSk = 0; this.oznac(k, id); }
  zoom(k, X, Y) { this.celeSk = 0; const m = Math.max(this.zaklad * MIN, Math.min(this.zaklad * MAX, this.m * k)), x = this.x + (X - this.w / 2) / this.m, y = this.y + (Y - this.v / 2) / this.m; this.m = m; this.x = x - (X - this.w / 2) / m; this.y = y - (Y - this.v / 2) / m; this.kresli(); }
  na(q) { return [(q.x - this.x) * this.m + this.w / 2, (q.y - this.y) * this.m + this.v / 2]; }
  get blizko() { return this.m > 25000; }
  /** čo sa teraz kreslí: pozemky jedného miesta sú pri pohľade z diaľky jedna značka, malé stanice pribúdajú s priblížením */
  vidno() {
    const z = this.m / this.zaklad, O = [], S = []; for (const q of this.L) { if (q.k === 'depo' && !this.blizko) { let s = S.find((p) => Math.hypot(p.x - q.x, p.y - q.y) < 0.03); if (!s) S.push((s = { ...q, sk: [], n: q.m })); s.sk.push(q); } else if (q.k !== 'stanica' || q.mi || q.s === 'mo' || q.k + q.id === this.on || q.v > 0.55 / z || z > 9) O.push(q); }
    for (const s of S) { s.s = s.sk.some((q) => q.s === 'mo') ? 'mo' : s.sk.some((q) => q.s === 'vo') ? 'vo' : 'cu'; s.vol = s.sk.filter((q) => q.s === 'vo').length; } const R = O.map((q) => ({ q, p: this.na(q) })); for (const q of S) { const p = this.na(q); if (R.some((o) => Math.hypot(o.p[0] - p[0], o.p[1] - p[1]) < 18)) p[1] += 21; R.push({ q, p }); } /* depo pod značkou stanice */ return R.filter(({ p }) => p[0] > -40 && p[1] > -40 && p[0] < this.w + 40 && p[1] < this.v + 40);
  }
  pri(X, Y, r) { let n = r, o = null; for (const { q, p } of this.V || []) { const d = Math.hypot(p[0] - X, p[1] - Y) - (q.k === 'depo' ? (this.blizko ? 14 : 6) : q.k === 'sypka' ? 3 : q.k === 'farma' ? 5 : 0) - (q.mi ? 5 : q.s === 'mo' ? 3 : 0); if (d < n) { n = d; o = q; } } return o; }
  klik(q) { if (q.sk) { const p = q.sk.find((s) => s.s === 'mo') || q.sk.find((s) => s.s === 'vo') || q.sk[0]; this.ukaz('depo', p.id); this.h.vyber(p); } else { this.oznac(q.k, q.id); this.h.vyber(q); } }
  /** hviezda misií pri značke, rovnaká ako na Mape vlakov: základná samotná, špeciálna v tmavom kruhu; zlatá = dá sa hrať, biela = zamknutá */
  hviezda({ z, s }, x, y, k) { const { g } = this, R = 7 * k; if (s) { g.beginPath(); g.arc(x, y, R + 3, 0, 7); g.fillStyle = '#2b2200'; g.fill(); g.strokeStyle = '#ffc82e'; g.lineWidth = 1.5; g.stroke(); } g.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, d = i % 2 ? R * 0.45 : R; g.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); } g.closePath(); g.fillStyle = (s || z) > 1 ? '#ffc82e' : '#fff'; if (!s) { g.strokeStyle = '#2b2200'; g.lineWidth = 2.5; g.stroke(); } g.fill(); }
  kresli() { if (this.caka || !this.w) return; this.caka = 1; requestAnimationFrame(() => { this.caka = 0; this.namaluj(); }); }
  namaluj() {
    const { g, m, w, v, d } = this, st = getComputedStyle(this.el), F = {}; for (const k of FARBY) F[k] = st.getPropertyValue('--bm-' + k).trim() || '#888'; const X = w / 2 - this.x * m, Y = v / 2 - this.y * m, cesta = (P) => { g.moveTo(P[0] * m + X, P[1] * m + Y); for (let i = 2; i < P.length; i += 2) g.lineTo(P[i] * m + X, P[i + 1] * m + Y); };
    g.setTransform(d, 0, 0, d, 0, 0); g.fillStyle = F.bg; g.fillRect(0, 0, w, v); g.lineJoin = 'round'; if (this.hr) { g.beginPath(); cesta(this.hr); g.closePath(); g.fillStyle = F.zem; g.fill(); g.strokeStyle = F.hr; g.lineWidth = 1.4; g.stroke(); }
    g.strokeStyle = F.tr; const bl = this.blizko && this.ko; g.lineWidth = bl ? Math.max(1.4, Math.min(5, m / 60000)) : 1.1; g.beginPath(); for (const P of bl ? this.ko : this.tr || []) cesta(P); g.stroke();
    const V = (this.V = this.vidno()), hod = { ne: 0, cu: 0, vo: 1, mo: 2 }; V.sort((a, b) => hod[a.q.s] - hod[b.q.s] || (a.q.v || 0) - (b.q.v || 0)); const pis = [];
    for (const { q, p: [x, y] } of V) {
      const c = F[q.s], on = q.k + q.id === this.on, r = q.k === 'stanica' ? (q.s === 'ne' ? 0 : r2(q)) : 7; g.fillStyle = q.s === 'vo' ? F.bg : c; g.strokeStyle = c; g.lineWidth = 2; g.beginPath();
      if (q.k === 'depo' && this.blizko) { const k = m / 111200; g.save(); g.translate(x, y); g.rotate(q.u * Math.PI / 180); g.rect(-45 * k, -20 * k, 90 * k, 40 * k); if (q.s === 'vo') g.setLineDash([6, 4]); g.fill(); g.stroke(); g.restore(); }
      else if (q.k === 'depo') { g.arc(x, y, 10, 0, 7); g.fill(); g.stroke(); g.fillStyle = q.s === 'vo' ? c : F.bg; g.font = '600 12px BarlowT,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q.vol, x, y + 0.5); } else if (q.k === 'farma') { g.moveTo(x - 9, y + 8); g.lineTo(x - 9, y - 1); g.lineTo(x, y - 9); g.lineTo(x + 9, y - 1); g.lineTo(x + 9, y + 8); g.closePath(); g.fill(); g.stroke(); } else if (q.k === 'sypka') { g.rect(x - 5.5, y - 5.5, 11, 11); g.fill(); g.stroke(); } else if (r) { g.arc(x, y, r, 0, 7); g.fill(); g.stroke(); }
      if (on && !(q.k === 'depo' && !this.blizko)) { g.strokeStyle = F.tx; g.beginPath(); g.arc(x, y, q.k === 'depo' ? Math.max(18, m / 111200 * 56) : r + 6, 0, 7); g.stroke(); } pis.push([on ? 9 : hod[q.s] + (q.mi && q.mi.s ? 5 : q.k === 'farma' ? 4 : q.k === 'depo' ? 3 : 0) + (q.v || 0), q, x, y, r]);
    }
    for (const { q, p: [x, y] } of V) if (q.mi) this.hviezda(q.mi, x, y - (q.s === 'ne' ? 0 : r2(q) + 7), this.m > this.zaklad * 2.5 || this.w > 800 ? 1 : 0.8);
    // popisky: najprv vybrané, moje a pozemky; kde by sa prekrývali, menej dôležitý sa vynechá
    const B = V.map(({ q, p }) => [p[0] - 9, p[1] - (q.mi ? (q.mi.s ? 26 : 20) : 8), p[0] + 9, p[1] + 8, q]), volno = (b, q) => !B.some((o) => o[4] !== q && b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1]); g.textBaseline = 'middle'; g.lineJoin = 'round'; g.strokeStyle = F.zem; pis.sort((a, b) => b[0] - a[0]);
    for (const [, q, x, y] of pis) { const dva = q.t && this.blizko, o = q.k === 'depo' && this.blizko ? m / 111200 * 50 + 6 : 14; g.font = '600 14px BarlowT,sans-serif'; const s = Math.max(g.measureText(q.n).width, dva ? g.measureText(q.t).width : 0); for (const L of [0, 1]) { const a = L ? x - o - s : x + o, b = [a - 2, y - 9, a + s + 2, y + (dva ? 26 : 9), q]; if (a < 2 || a + s > w - 2 || !volno(b, q)) continue; B.push([...b.slice(0, 4), null]); g.textAlign = 'left'; g.lineWidth = 4; g.strokeText(q.n, a, y); g.fillStyle = F.tx; g.fillText(q.n, a, y); if (dva) { g.font = '400 13px BarlowT,sans-serif'; g.strokeText(q.t, a, y + 17); g.fillText(q.t, a, y + 17); } break; } }
  }
}
