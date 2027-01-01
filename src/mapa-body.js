// Vzdialení hráči na Mape ako body zo servera premávky (program 1.16.0 a novší, server/premavka/SYNCHRONIZACIA.md): mapa tak unesie aj 1 000 hráčov naraz.
// Server ich pri otvorenej mape posiela raz za 5 s bez rýchlosti a mena; rýchlosť sa tu počíta z dvoch po sebe idúcich polôh a bod sa medzi údajmi plynulo posúva.
// Príjem správ je v src/online.js: { k: 'body', B } → bodyPrijmi(B), blízke objekty { k: 'obj', O, X } → bodyObj(O, X). Časť HRACI v mapa-hracov.js.
const ZIJE = 20000, DOPREDU = 7000, DOTIAHNI = 1500, MLAT = 111200, DRUH = ['vlak', 'lietadlo', 'auto', 'chodec'], NAJ = [70, 150, 70, 12] /* najvyššia uveriteľná rýchlosť v m/s, viac je skok */;
const mLon = (y) => MLAT * Math.cos(y * Math.PI / 180);
export const BODY = {
  /** B = [[hráč, dĺžka, šírka, smer, druh], …], druh 0 vlak, 1 lietadlo, 2 auto, 3 chodec */
  bodyPrijmi(B) {
    if (!Array.isArray(B)) return; const t = performance.now(), M = this.bodyM || (this.bodyM = new Map());
    for (const b of B) {
      if (!Array.isArray(b)) continue; const i = b[0], x = +b[1], y = +b[2], d = b[4] >= 0 && b[4] < 4 ? b[4] | 0 : 0; if (!Number.isFinite(x) || !Number.isFinite(y) || x < 16 || x > 23 || y < 47 || y > 50) continue;
      const p = M.get(i), k = p && this.bodKde(p, t); let vx = 0, vy = 0;
      if (p && p.d === d) { const dt = t - p.tu; if (dt > 800 && dt < 12000) { vx = (x - p.x) / dt; vy = (y - p.y) / dt; if (Math.hypot(vx * mLon(y), vy * MLAT) * 1000 > NAJ[d]) vx = vy = 0; } else if (dt <= 800) { vx = p.vx; vy = p.vy; } }
      M.set(i, { id: i, x, y, a: Number.isFinite(+b[3]) ? +b[3] : 0, d, t, tu: t, vx, vy, ox: k ? k.x - x : 0, oy: k ? k.y - y : 0 });
    }
  },
  /** blízke objekty so známou rýchlosťou: O = [{ i, t: 'lietadlo' | 'auto' | 'chodec' | 'vlak', o: vek v ms, d: { x, y, a, v } }], X = hráči, ktorých objekt skončil alebo odišiel z dohľadu */
  bodyObj(O, X) {
    const t = performance.now(), M = this.bodyM || (this.bodyM = new Map()); for (const i of X || []) M.delete(i);
    for (const q of O || []) { const e = q && q.d; if (!e || !Number.isFinite(e.x) || !Number.isFinite(e.y)) continue; const p = M.get(q.i), k = p && this.bodKde(p, t), a = +e.a || 0, v = (+e.v || 0) / 1000, vek = Math.min(5000, Math.max(0, +q.o || 0)), d = Math.max(0, DRUH.indexOf(q.t)), x = e.x - Math.sin(a) * v * vek / mLon(e.y), y = e.y + Math.cos(a) * v * vek / MLAT; M.set(q.i, { id: q.i, x, y, a, d, t, tu: t, vx: -Math.sin(a) * v / mLon(e.y), vy: Math.cos(a) * v / MLAT, ox: k ? k.x - x : 0, oy: k ? k.y - y : 0 }); }
  },
  /** kde je bod práve teraz: posledná poloha + rýchlosť × čas (najviac 7 s), prvú sekundu a pol sa dotiahne z miesta, kde bol nakreslený */
  bodKde(p, t = performance.now()) { const dt = Math.min(DOPREDU, t - p.t), k = Math.max(0, 1 - (t - p.t) / DOTIAHNI), h = k * k * (3 - 2 * k); return { x: p.x + p.vx * dt + p.ox * h, y: p.y + p.vy * dt + p.oy * h }; },
  /** živé body bez tých, ktorých Mapa už kreslí s menom (vlaky hráčov, autá, piloti, ja) */
  bodyH() {
    const M = this.bodyM; if (!M || !M.size) return []; const t = performance.now(), je = new Set([this.cfg.id, ...this.hraci.map((q) => q.id), ...this.autaH().map((q) => q.id)]), o = [];
    for (const p of M.values()) { if (t - p.t > ZIJE) M.delete(p.id); else if (!je.has(p.id)) o.push(p); } return o;
  },
  /** nakreslí body; this.BV = viditeľné [{ p, x, y }] */
  bodyMapa(g, xy, vid, farba) {
    const t = performance.now(), V = this.BV = []; for (const p of this.bodyH()) { const k = this.bodKde(p, t), [x, y] = xy(k.x, k.y); if (vid(x, y, 8)) V.push({ p, x, y }); } if (!V.length) return;
    g.save(); g.fillStyle = farba; g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.lineJoin = 'round';
    for (const { p, x, y } of V) { g.beginPath(); if (p.d === 1) { const s = Math.sin(-p.a), c = Math.cos(-p.a), b = (u, w) => [x + u * c - w * s, y + u * s + w * c]; g.moveTo(...b(0, -7)); g.lineTo(...b(6, 5)); g.lineTo(...b(0, 2)); g.lineTo(...b(-6, 5)); g.closePath(); } else if (p.d === 2) g.rect(x - 3.5, y - 3.5, 7, 7); else g.arc(x, y, p.d === 3 ? 2.6 : 4.2, 0, 7); g.fill(); g.stroke(); }
    g.restore();
  },
  /** riadok do zoznamu hráčov: mená vzdialených server premávky neposiela, preto len počty */
  bodyVeta() { const P = this.bodyPocty(), n = P[0] + P[1] + P[2] + P[3]; if (!n) return ''; const c = ['vo vlaku', 'v lietadle', 'v aute', 'pešo'].map((s, i) => (P[i] ? `${P[i]} ${s}` : '')).filter(Boolean).join(', '); return `<p class="mh-bo">${n === 1 ? 'Ďalší 1 hráč' : n < 5 ? `Ďalší ${n} hráči` : `Ďalších ${n.toLocaleString('sk')} hráčov`} ďalej od teba: ${c}. Na mape sú ako body.</p>`; },
  /** počty vzdialených hráčov podľa druhu, pre lištu a zoznam */
  bodyPocty() { const o = [0, 0, 0, 0]; for (const p of this.bodyH()) o[p.d]++; return o; },
};
