// Grafikon trate na mape hráčov: čas vodorovne, stanice zvislo, každá čiara je jeden vlak. Časy sú tie isté, podľa ktorých vlaky v hre jazdia:
// plná čiara = ako vlak naozaj ide, čiarkovaná = ako mal ísť podľa poriadku.
import { cestaStanic, hm } from './cestovny.js';
import { druhPultu } from './pult-schema.js';
import { MH_F as C, kratko } from './mapa-hracov.js';
import { TRATE } from './trate-zoznam.js';
import { teraz } from './hodiny.js';

const F = 'BarlowT, "Segoe UI", system-ui, sans-serif', HOD = 36e5;

export class GrafTrate {
  static TRATE = TRATE;
  /** o = Online */
  constructor(o) {
    this.o = o; this.medzi = new Map(); this.sled = 1; this.roz = 0; const E = this.el = document.createElement('div'); E.className = 'mt-graf'; E.hidden = true;
    E.innerHTML = '<div class="ph"><h3>Grafikon</h3><select aria-label="Trať"></select><span class="gs"><button type="button" data-g="-1" aria-label="Skôr">‹</button><button type="button" data-g="0">Teraz</button><button type="button" data-g="1" aria-label="Neskôr">›</button></span><button type="button" class="zav">Späť na mapu</button></div><canvas></canvas><p class="gl"><span><u style="background:#12803f"></u>osobné</span><span><u style="background:#d11f3a"></u>rýchliky</span><span><u style="background:#8a4b00"></u>nákladné</span><span><u class="po"></u>podľa poriadku, keď vlak mešká</span></p>'; o.O('bok').parentNode.append(E); this.cv = E.querySelector('canvas'); this.sel = E.querySelector('select'); E.querySelector('.zav').onclick = () => this.zavri();
    this.sel.onchange = () => { this.nastav(this.sel.value); this.kresli(1); }; E.querySelectorAll('[data-g]').forEach((b) => { b.onclick = () => { const k = +b.dataset.g; if (!k) this.sled = 1; else { this.sled = 0; this.t0 += k * this.roz * 0.5; } this.kresli(1); }; });
    const c = this.cv, D = new Map(); let mv = 0; const zoom = (k, X) => { const { gx, gw } = this.R, t = this.t0 + (X - gx) / gw * this.roz; this.roz = Math.max(HOD / 2, Math.min(12 * HOD, this.roz * k)); this.t0 = t - (X - gx) / gw * this.roz; this.sled = 0; this.kresli(1); };
    c.addEventListener('pointerdown', (e) => { c.setPointerCapture(e.pointerId); if (!D.size) mv = 0; D.set(e.pointerId, e.clientX); }); c.addEventListener('pointermove', (e) => { const p = D.get(e.pointerId); if (p === undefined || !this.R) return; const I = [...D].find(([k]) => k !== e.pointerId), dx = e.clientX - p; mv += Math.abs(dx); D.set(e.pointerId, e.clientX); if (I) { mv = 99; return zoom(Math.max(20, Math.abs(p - I[1])) / Math.max(20, Math.abs(e.clientX - I[1])), (e.clientX + I[1]) / 2 - c.getBoundingClientRect().left); } if (mv < 6) return; this.sled = 0; this.t0 -= dx / this.R.gw * this.roz; this.kresli(1); });
    const pusti = (e) => { if (D.delete(e.pointerId) && !D.size && mv < 6 && e.type === 'pointerup') this.klik(e); }; c.addEventListener('pointerup', pusti); c.addEventListener('pointercancel', pusti); c.addEventListener('wheel', (e) => { e.preventDefault(); if (this.R) zoom(e.deltaY > 0 ? 1.18 : 0.85, e.clientX - c.getBoundingClientRect().left); }, { passive: false });
  }
  /** trať, na ktorej podľa poriadku naozaj niečo jazdí */
  jeTrat(q) { const i = this.o.st.findIndex((s) => s.name === q[q.length - 1]); return i >= 0 && this.o.graf.d.tr.some((t) => t[5].some((x, k) => k % 3 === 0 && x === i)); }
  get otvoreny() { return !this.el.hidden; }
  zavri() { this.el.hidden = true; }
  /** id = vlak, ktorého trasa bude zvislá os; bez neho ostane posledná trať */
  otvor(id) {
    const T = id && this.o.graf.vlak(id); this.vl = T ? id : 0; this.el.hidden = false; this.sled = 1; this.roz = (this.o.uzky() ? 1.5 : 3) * HOD; this.sel.innerHTML = `${T ? `<option value="v">Trasa vlaku ${this.o.h.esc(T.cislo)}</option>` : ''}${TRATE.map((q, i) => (this.jeTrat(q) ? `<option value="${i}">${q[0]}</option>` : '')).join('')}`; this.nastav(T ? 'v' : '1'); this.kresli(1);
  }
  /** najkratšia cesta medzi stanicami: [[stanica, metre od začiatku], …] */
  cesta(a, b) {
    const k = a * 1e4 + b; let c = this.medzi.get(k); if (c) return c; const g = this.o.m.g; let p = null; for (const s of [0, 1]) { const q = cestaStanic(g, a * 2 + s, b); if (q && (!p || q[q.length - 1].d < p[p.length - 1].d)) p = q; } const d = this.o.graf.d.g[a + '-' + b] ? this.o.graf.trat(a, b).d : 0; if (!p || (d && p[p.length - 1].d > d * 1.4 + 3000)) p = [{ k: a * 2, d: 0 }, { k: b * 2, d: d || Math.hypot((this.o.st[a].lon - this.o.st[b].lon) / 1e7 * 73200, (this.o.st[a].lat - this.o.st[b].lat) / 1e7 * 111200) }];
    c = p.map((q) => [q.k >> 1, q.d]); this.medzi.set(k, c); return c;
  }
  /** zvislá os: stanice trate s kilometrami */
  nastav(v) {
    const o = this.o; let U; if (v === 'v') U = o.graf.vlak(this.vl).Z.map((z) => z.st); else U = TRATE[+v].slice(1).map((n) => o.st.findIndex((s) => s.name === n)).filter((i) => i >= 0); this.KM = new Map(); let km = 0; for (let i = 1; i < U.length; i++) { const P = this.cesta(U[i - 1], U[i]); for (const [s, d] of P) if (!this.KM.has(s)) this.KM.set(s, km + d); km += P[P.length - 1][1]; } this.km = Math.max(1, km); this.hl = new Set(U); this.sel.value = v; this.uz = [U[0], U[U.length - 1]];
  }
  /** kusy čiary jedného vlaku na trati: [[čas, metre], …]; časy v staniciach, ktorými iba prejde, sa dorátajú podľa vzdialenosti */
  kusy(C, T0, T1) {
    const S = []; let L = []; const kon = () => { if (L.length > 1) S.push(L); L = []; }, n = C.length; if (C[0].od > T1 || (C[n - 1].pr < T0 && C[n - 1].pr < 8e15)) return S;
    for (let i = 0; i < n; i++) {
      const c = C[i], k = this.KM.get(c.st); if (c.pr > 8e15) break; if (k === undefined) kon(); else { L.push([i ? c.pr : c.od, k]); if (i && i < n - 1 && c.od < 8e15 && c.od > c.pr) L.push([c.od, k]); } const b = C[i + 1]; if (!b || c.od > 8e15 || b.pr > 8e15) break; if (b.pr < T0 - HOD || c.od > T1 + HOD) { if (this.KM.get(b.st) === undefined) kon(); continue; }
      const P = this.cesta(c.st, b.st), D = P[P.length - 1][1] || 1; for (let j = 1; j < P.length - 1; j++) { const q = this.KM.get(P[j][0]); if (q === undefined) kon(); else L.push([c.od + (b.pr - c.od) * P[j][1] / D, q]); }
    } kon(); return S;
  }
  kresli(hned) {
    const t = teraz(), o = this.o, G = o.graf, c = this.cv, w = c.clientWidth, h = c.clientHeight; if (this.el.hidden || !G || !w || (!hned && t - (this.tk || 0) < 1000)) return; this.tk = t; if (this.sled) this.t0 = t - this.roz / 3; const V = G.dnes(t); this.t0 = Math.max(G.zac - HOD, Math.min(Math.max(G.kon - this.roz, t - this.roz / 3), this.t0));
    const p = Math.min(2, devicePixelRatio), g = c.getContext('2d'); if (c.width !== Math.round(w * p) || c.height !== Math.round(h * p)) { c.width = Math.round(w * p); c.height = Math.round(h * p); } g.setTransform(p, 0, 0, p, 0, 0); g.clearRect(0, 0, w, h); g.lineJoin = 'round'; g.textBaseline = 'middle';
    const uz = o.uzky(), v = uz ? 12 : 14, gx = uz ? 92 : 132, gy = 30, gw = w - gx - 12, gh = h - gy - 12, T0 = this.t0, T1 = T0 + this.roz, x = (q) => gx + (q - T0) / this.roz * gw, y = (k) => gy + 6 + k / this.km * (gh - 12); this.R = { gx, gw };
    const krok = this.roz > 6 * HOD ? HOD : this.roz > 2 * HOD ? HOD / 2 : HOD / 4, m10 = HOD / 6, ciara = (a, b, d, e, col, s) => { g.beginPath(); g.moveTo(a, b); g.lineTo(d, e); g.strokeStyle = col; g.lineWidth = s; g.stroke(); }; if (this.roz <= 4 * HOD) for (let q = Math.ceil(T0 / m10) * m10; q < T1; q += m10) ciara(x(q), gy, x(q), gy + gh, '#eef1ec', 1);
    g.textAlign = 'center'; g.font = `400 ${v}px ${F}`; for (let q = Math.ceil(T0 / krok) * krok; q <= T1; q += krok) { ciara(x(q), gy, x(q), gy + gh, '#cfd6cc', 1); if (Math.abs(x(q) - x(t)) > 46 && x(q) < w - 18) { g.fillStyle = C.slaby; g.fillText(hm(q), x(q), gy - 13); } }
    const S = [...this.KM].map(([s, k]) => ({ s, k, r: this.uz.includes(s) ? 0 : this.hl.has(s) ? 1 : o.st[s].halt ? 3 : 2 })).sort((a, b) => a.r - b.r), Y = []; g.textAlign = 'right'; for (const q of S) { const a = y(q.k); if (q.r < 3) ciara(gx, a, gx + gw, a, '#dfe4dd', 1); if (Y.some((b) => Math.abs(b - a) < v + 2)) continue; Y.push(a); g.font = `${q.r < 2 ? 600 : 400} ${v}px ${F}`; g.fillStyle = q.r < 3 ? C.text : C.slaby; let n = kratko(o.meno(q.s)); while (g.measureText(n).width > gx - 14 && n.length > 4) n = n.slice(0, -2).trimEnd() + '…'; g.fillText(n, gx - 8, a); }
    g.save(); g.beginPath(); g.rect(gx, gy, gw, gh); g.clip(); const HR = new Map(o.hraci.filter((q) => q.d.gvd).map((q) => [q.d.gvd, q])), kto = o.hraci.find((q) => q.id === o.vyb), vyb = o.vybV || (kto && kto.d.gvd) || 0, L = []; const kr = (K, col, s, d) => { g.beginPath(); for (const q of K) q.forEach((b, i) => (i ? g.lineTo(x(b[0]), y(b[1])) : g.moveTo(x(b[0]), y(b[1])))); g.strokeStyle = col; g.lineWidth = s; g.setLineDash(d || []); g.stroke(); g.setLineDash([]); };
    for (const T of V) { const K = this.kusy(G.casy(T), T0, T1); if (!K.length) continue; const d = druhPultu(T), hr = HR.get(T.id), on = T.id === vyb, Cc = G.casy(T); L.push({ T, K, d, hr, on, m: Cc.some((q, i) => q.pr < 8e15 && q.pr - T.Z[i].pr > 9e4) }); } L.sort((a, b) => a.on - b.on || !!a.hr - !!b.hr || 'nor'.indexOf(a.d) - 'nor'.indexOf(b.d)); this.L = L; this.xy = [x, y];
    for (const q of L) { const col = q.on ? C.vyb : q.hr ? C.hrac : C[q.d]; if (q.m) kr(this.kusy(q.T.Z, T0, T1), col, 1, [4, 4]); kr(q.K, col, q.on ? 5 : q.hr ? 4 : q.d === 'r' ? 2.4 : 1.5); }
    const B = []; g.textAlign = 'center'; g.font = `600 ${v - 1.5}px ${F}`; for (const q of L.slice().reverse()) { const n = q.T.cislo, W = g.measureText(n).width + 8, col = q.on ? C.vyb : q.hr ? C.hrac : C[q.d]; let U = []; for (const K of q.K) for (let i = 1; i < K.length; i++) { const a = [x(K[i - 1][0]), y(K[i - 1][1])], b = [x(K[i][0]), y(K[i][1])]; if (Math.abs(b[1] - a[1]) > 5) U.push([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]); } if (q.on) U = U.sort((a, b) => Math.abs(a[0] - x(t) - 70) - Math.abs(b[0] - x(t) - 70)); for (const [a, b] of U) { if (a < gx + W / 2 + 3 || a > gx + gw - W / 2 - 3 || Math.abs(a - x(t)) < W / 2 + 5) continue; const r = [a - W / 2, b - 8, a + W / 2, b + 8]; if (B.some((z) => r[0] < z[2] && r[2] > z[0] && r[1] < z[3] && r[3] > z[1])) continue; B.push([r[0] - 9, r[1] - 5, r[2] + 9, r[3] + 5]); g.fillStyle = q.on ? col : 'rgba(255,255,255,.93)'; g.fillRect(r[0], r[1], W, 16); g.fillStyle = q.on ? '#fff' : col; g.fillText(n, a, b + 0.5); break; } }
    g.restore(); if (t > T0 && t < T1) { ciara(x(t), gy - 2, x(t), gy + gh, C.text, 2); g.fillStyle = C.text; g.beginPath(); g.roundRect(x(t) - 25, gy - 25, 50, 22, 5); g.fill(); g.font = `600 14px ${F}`; g.textAlign = 'center'; g.fillStyle = '#fff'; g.fillText(hm(t), x(t), gy - 13.5); }
  }
  klik(e) {
    const r = this.cv.getBoundingClientRect(), X = e.clientX - r.left, Y = e.clientY - r.top, [x, y] = this.xy; let b = null, m = e.pointerType === 'touch' ? 18 : 10; for (const q of this.L || []) for (const K of q.K) for (let i = 1; i < K.length; i++) { const ax = x(K[i - 1][0]), ay = y(K[i - 1][1]), dx = x(K[i][0]) - ax, dy = y(K[i][1]) - ay, k = Math.max(0, Math.min(1, ((X - ax) * dx + (Y - ay) * dy) / (dx * dx + dy * dy || 1))), d = Math.hypot(X - ax - dx * k, Y - ay - dy * k); if (d < m) { m = d; b = q; } }
    if (!b) return; if (b.hr) { this.o.vyberHraca(b.hr.id); this.o.zoznam(true); this.o.kresli(); } else this.o.vyberVlak(b.T.id, true); this.kresli(1);
  }
}
