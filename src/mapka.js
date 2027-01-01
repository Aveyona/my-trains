// Kruhová mapka v jazde: otáča sa podľa smeru vlaku, jazda je vždy hore. Podklad s koľajami sa nakreslí do väčšieho obrázka
// a ten sa len posúva a otáča, nanovo sa kreslí až po väčšom posune. Ťuknutie otvorí veľkú mapu (mapa.js), koliesko alebo dva prsty menia mierku.
import { ziadaj } from './podklad.js';
import { naMape } from './drezina-navod.js';
import { useky, znackaCiela } from './ciel-misie.js';
import { kresliLet } from './let-mapka.js';

const F = '"Segoe UI", system-ui, sans-serif', NAV = { stoj: '#ff4b3a', vystraha: '#ffb21e', volno: '#3ddc68' }, NIZKO = 0.68, OKRAJ = 40, ZDROJ = '© prispievatelia OpenStreetMap';

export class Mapka {
  constructor(mapa) { this.m = mapa; this.O = new Map(); this.b = document.createElement('canvas'); this.kb = ''; this.verz = 0; this.tB = 0; }
  /** dlaždica podkladu bez nápisov, tie by po otočení boli hore nohami */
  obr(z, x, y, pyt) {
    const k = z + '/' + x + '/' + y, t0 = performance.now(); let t = this.O.get(k); if (t && !(t.ok < 0 && t0 - t.at > 15000)) { this.O.delete(k); this.O.set(k, t); if (t.ok >= 0) t.at = t0; return t; } if (!pyt) return null;
    t = { ok: 0, at: t0 }; this.O.set(k, t); for (const q of this.O.keys()) { if (this.O.size <= 30) break; this.O.delete(q); }
    const hot = () => { t.ok = 1; this.verz++; }, osm = () => this.m.obrazok(t, z, x, y, k, hot); if (!this.m.nase) { osm(); return t; }
    ziadaj(z, x, y, () => this.O.get(k) === t && performance.now() - t.at < 6000, (c) => { if (c) { t.c = c; hot(); } else osm(); }, () => { if (this.O.get(k) === t) this.O.delete(k); }, true); return t;
  }
  /** podklad a koľaje do obrázka so severom hore a vlakom v strede */
  podlozka(mpp, D, p, noc) {
    const { net, center } = this.m.h, t = performance.now(), k = [mpp, D, p, noc, net.list.length].join(), po = this.kb === k ? Math.hypot(center.x - this.bx, center.z - this.bz) / mpp : 1e9; if (po < OKRAJ - 4 && (this.vb === this.verz || t - this.tB < 300)) return;
    const pol = D * NIZKO + OKRAJ, W = Math.ceil(2 * pol * p), g = this.b.getContext('2d'), sc = p / mpp, m = this.m, X0 = center.x, Z0 = center.z; if (this.b.width !== W) this.b.width = this.b.height = W; Object.assign(this, { kb: k, bx: X0, bz: Z0, vb: this.verz, tB: t });
    g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = noc ? '#1d232c' : '#f2efe9'; g.fillRect(0, 0, W, W); g.translate(W / 2, W / 2); const R = W / 2 / sc, svet = 40075016.7 * Math.cos(net.raw.lat * Math.PI / 180) / mpp, z = Math.max(9, Math.min(16, Math.round(Math.log2(svet / 256) - 0.25))), n = 2 ** z;
    for (let y = Math.floor(m.wy(Z0 - R) * n); y <= Math.floor(m.wy(Z0 + R) * n); y++) for (let x = Math.floor(m.wx(X0 - R) * n); x <= Math.floor(m.wx(X0 + R) * n); x++) {
      let o = this.obr(z, x, y, true), q = 0; while (!(o && o.ok === 1) && q < 4) { q++; o = this.obr(z - q, x >> q, y >> q, false); } if (!(o && o.ok === 1)) continue; const c = noc ? m.nocna(o) : o.c, s = c.width / 2 ** q, l = (m.mx(x / n) - X0) * sc, h = (m.mz(y / n) - Z0) * sc;
      g.drawImage(c, (x - ((x >> q) << q)) * s, (y - ((y >> q) << q)) * s, s, s, l, h, (m.mx((x + 1) / n) - X0) * sc - l + 0.7, (m.mz((y + 1) / n) - Z0) * sc - h + 0.7); }
    if (mpp > 16) return; g.lineJoin = g.lineCap = 'round'; const E = net.list.filter((e) => { const i = e.n >> 1; return Math.min(Math.hypot(e.x[0] - X0, e.z[0] - Z0), Math.hypot(e.x[i] - X0, e.z[i] - Z0), Math.hypot(e.x[e.n - 1] - X0, e.z[e.n - 1] - Z0)) - e.len / 2 < R * 1.42; });
    for (const kr of [1, 0]) for (const hl of [0, 1]) { g.strokeStyle = kr ? (noc ? '#0a0f1c' : '#ffffff') : noc ? (hl ? '#a9bcff' : '#6d7cb8') : hl ? '#2b3350' : '#6a7192'; g.lineWidth = ((hl ? 2 : 1.3) + (kr ? 1.8 : 0)) * p; g.beginPath(); for (const e of E) { if (!!e.main !== !!hl) continue; for (let i = 0; i < e.n; i++) g[i ? 'lineTo' : 'moveTo']((e.x[i] - X0) * sc, (e.z[i] - Z0) * sc); } g.stroke(); }
  }
  kresli() {
    const let1 = this.m.h.let1 && this.m.h.let1(); if (let1) return kresliLet(this, let1); // rogalo má vlastnú mapku
    const m = this.m, { S, net, I, center, ai } = m.h, D = m.cv.clientWidth, W = m.cv.width, g = m.c; if (!W || !D || !net.raw) return; const noc = m.rezN === 2 || (!m.rezN && m.h.noc()), p = W / D, mpp = m.mpp[0] * 290 / D, sc = p / mpp, cx = W / 2, cy = W * NIZKO, R = W / 2, a = (m.h.smer && m.h.smer()) ?? (S.yaw || 0), co = Math.cos(a), si = Math.sin(a);
    this.podlozka(mpp, D, p, noc); const T = (x, z) => { const u = (x - center.x) * sc, v = (z - center.z) * sc; return [cx + u * co - v * si, cy + u * si + v * co]; }, r = (x, y) => Math.hypot(x - cx, y - R), vnutri = (x, y, o = 0) => r(x, y) < R - o * p; m.T = (x, z) => T(x, z).map((v) => v / p);
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; { const [x, y] = T(this.bx, this.bz); g.setTransform(co, si, -si, co, x, y); g.drawImage(this.b, -this.b.width / 2, -this.b.height / 2); g.setTransform(1, 0, 0, 1, 0, 0); } g.lineJoin = g.lineCap = 'round';
    // trasa pred vlakom
    const Q = m.zastavky(), CM = m.cielM(), dosah = Math.min(2.2 * D * mpp, CM ? CM.d : 1e9); for (const [col, w] of noc ? [['#0a0f1c', 8.5], ['#ff4052', 5]] : [['#ffffff', 8.5], ['#e0142d', 5]]) { g.strokeStyle = col; g.lineWidth = w * p; g.beginPath(); useky(net, (!(m.h.tajne && m.h.tajne()) && I.path) || [], dosah, (e, a0, b0, q) => { const E = net.edges[e], u = net.at(e, a0, {}), w = net.at(e, b0, {}), v = q.sign > 0; g.moveTo(...T(u.x, u.z)); for (let i = v ? 0 : E.n - 1; v ? i < E.n : i >= 0; i += v ? 1 : -1) if ((E.s[i] - a0) * q.sign > 0 && (b0 - E.s[i]) * q.sign > 0) g.lineTo(...T(E.x[i], E.z[i])); g.lineTo(...T(w.x, w.z)); }); g.stroke(); }
    // odstavené vozidlá, vlaky a ostatní hráči
    const bod = (x, y, col, k) => { if (!vnutri(x, y, 6)) return; g.fillStyle = col; g.strokeStyle = '#10150f'; g.lineWidth = 1.5 * p; g.beginPath(); g.arc(x, y, k * p, 0, 7); g.fill(); g.stroke(); }; for (const o of m.h.odst ? m.h.odst() : []) { const u = o.voz[0].G.position; bod(...T(u.x, u.z), '#c9b98a', 3.5); } for (const { p: q, vrak } of ai.body()) bod(...T(q.x, q.z), vrak ? '#ff4b3a' : '#7bc96f', 5.5);
    { const o = m.h.hraci(); for (const q of o ? o.hraci : []) { if (q.id === o.cfg.id || o.vek(q) > 25) continue; const [x, y] = T(net.X(q.d.x * 1e7), net.Z(q.d.y * 1e7)); if (vnutri(x, y, 10)) this.sipka(g, x, y, a - q.d.a, p * 0.8, q.d.zav ? '#c98bff' : '#ffb02e', '#10150f'); } }
    // zdroj mapy oblúkom dolu pri okraji (vyžaduje ho licencia); na mobile sa posunie doprava, aby ho nezakryli tlačidlá. Značky na okraji mu uhnú k stredu
    const zf = Math.max(9.5, Math.min(10.5, D / 25)) * p, zr = R - 8.5 * p, zs = (D >= 180 ? 90 : innerWidth <= 560 ? 20 : 72) * Math.PI / 180; g.font = `600 ${zf}px ${F}`; const zp = (g.measureText(ZDROJ).width + ZDROJ.length * 0.35 * p) / zr / 2, uhni = (b) => (Math.abs(Math.atan2(Math.sin(b - zs), Math.cos(b - zs))) < zp + 0.16 ? 13 * p : 0);
    // stanice: najbližšia zastávka mimo kruhu ostane na okraji v smere, kde leží
    const moje = Q.Z.find((q) => q.dalsia), men = [], stanica = (x, y, col, k) => { const h = 9 * k * p; g.fillStyle = col; g.strokeStyle = '#fff'; g.lineWidth = 1.8 * p; g.beginPath(); g.roundRect(x - h, y - h, 2 * h, 2 * h, 4.5 * k * p); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.fillRect(x - h / 2, y - h * 0.42, h, h * 0.24); g.fillRect(x - h / 2, y + h * 0.18, h, h * 0.24); };
    for (const [i, u] of net.stations.entries()) { if (Math.abs(u.x - center.x) + Math.abs(u.z - center.z) > 3 * D * mpp || (moje && moje.st === i) || (CM && CM.st === i) || (u.halt && mpp > 14)) continue; const [x, y] = T(u.x, u.z); if (vnutri(x, y, 12)) { stanica(x, y, '#5b6787', 0.75); men.push([u.name, x, y, 0]); } }
    // návestidlá na ceste vlaku, hlavné so svetlom podľa stavu
    (m.h.navest ? m.h.navest() : []).filter((q) => q.n.kind === 'm').slice(0, 3).forEach((q) => { const [x, y] = T(q.n.x, q.n.z), X = x + 14 * p; if (!vnutri(X, y, 16)) return; const s = NAV[q.stav]; g.fillStyle = '#15181b'; g.strokeStyle = '#fff'; g.lineWidth = 1.4 * p; g.beginPath(); g.roundRect(X - 6 * p, y - 12 * p, 12 * p, 24 * p, 6 * p); g.fill(); g.stroke(); ['stoj', 'vystraha', 'volno'].forEach((k, i) => { g.fillStyle = k === q.stav ? s : '#4a4f52'; g.beginPath(); g.arc(X, y + (i - 1) * 7 * p, (k === q.stav ? 3.4 : 2.3) * p, 0, 7); g.fill(); }); });
    // sever
    { const o = R - 14 * p - uhni(Math.atan2(-co, si)), x = cx + si * o, y = R - co * o; g.fillStyle = '#10150f'; g.beginPath(); g.arc(x, y, 9 * p, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = `700 ${11 * p}px ${F}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('S', x, y + 0.5 * p); }
    if (moje && !(CM && CM.st === moje.st)) { const u = net.stations[moje.st]; let [x, y] = T(u.x, u.z); if (vnutri(x, y, 14)) men.unshift([u.name, x, y, 1]); else { const b = Math.atan2(y - R, x - cx), o = R - 15 * p - uhni(b); x = cx + Math.cos(b) * o; y = R + Math.sin(b) * o; } stanica(x, y, '#1c3fae', 1); }
    // cieľ misie: zástavka, na okraji kruhu len keď je to najbližšia zastávka
    if (CM) { const u = net.stations[CM.st]; let [x, y] = T(u.x, u.z), je = vnutri(x, y, 14); if (je) men.unshift(['Cieľ: ' + u.name, x, y, 2]); else if (moje && moje.st === CM.st) { const b = Math.atan2(y - R, x - cx), o = R - 15 * p - uhni(b); x = cx + Math.cos(b) * o; y = R + Math.sin(b) * o; je = true; } if (je) znackaCiela(g, x, y, p * (D >= 200 ? 1 : 0.85)); }
    // mená staníc len na väčšej mapke a keď sa celé zmestia do kruhu
    if (D >= 200) { g.font = `600 ${11.5 * p}px ${F}`; g.textAlign = 'center'; g.textBaseline = 'middle'; const B = []; for (const [t, x, y, d] of men) { const w = g.measureText(t).width / 2 + 6 * p, h = 9 * p; for (const Y of [y + 22 * p, y - 22 * p]) { if (![[x - w, Y - h], [x + w, Y - h], [x - w, Y + h], [x + w, Y + h]].every((q) => vnutri(...q, 2)) || B.some((q) => Math.abs(q[0] - x) < q[2] + w && Math.abs(q[1] - Y) < 2 * h) || (Math.abs(Y - cy) < 2 * h && Math.abs(x - cx) < w + 10 * p)) continue; B.push([x, Y, w]); g.fillStyle = d === 2 ? 'rgba(178,12,28,.96)' : d ? 'rgba(28,63,174,.94)' : 'rgba(16,21,15,.8)'; g.beginPath(); g.roundRect(x - w, Y - h, 2 * w, 2 * h, 5 * p); g.fill(); g.fillStyle = '#fff'; g.fillText(t, x, Y + 0.5 * p); break; } } }
    if (m.h.ciel) naMape(g, T, p, m.h.ciel(), center, [cx, R, R]);
    this.sipka(g, cx, cy, 0, p * Math.max(0.85, Math.min(1.1, D / 260)), '#2f9be6', '#fff'); m.box.classList.toggle('noc', noc);
    this.zdroj(g, cx, R, zr, zs, zp, zf, p, noc);
  }
  /** nápis po obvode, písmená stoja na vonkajšom okraji a čítajú sa zľava doprava */
  zdroj(g, cx, cy, r, stred, pol, f, p, noc) {
    g.lineCap = 'round'; g.lineWidth = 13 * p; g.strokeStyle = noc ? 'rgba(16,22,32,.82)' : 'rgba(255,255,255,.86)'; g.beginPath(); g.arc(cx, cy, r, stred - pol, stred + pol); g.stroke();
    g.font = `600 ${f}px ${F}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = noc ? '#e4e9f3' : '#1d211b'; let u = stred + pol; for (const z of ZDROJ) { const w = (g.measureText(z).width + 0.35 * p) / r; u -= w / 2; g.save(); g.translate(cx + Math.cos(u) * r, cy + Math.sin(u) * r); g.rotate(u - Math.PI / 2); g.fillText(z, 0, 0.5 * p); g.restore(); u -= w / 2; }
    this.zd = { r: r / p, stred, pol, f: f / p };
  }
  sipka(g, x, y, u, k, col, kraj) { g.save(); g.translate(x, y); g.rotate(u); g.scale(k, k); g.fillStyle = col; g.strokeStyle = kraj; g.lineWidth = 2.2; g.beginPath(); g.moveTo(0, -13); g.lineTo(9, 10); g.lineTo(0, 5.5); g.lineTo(-9, 10); g.closePath(); g.stroke(); g.fill(); g.restore(); }
}
