// Vzdialení hráči na Mape ako body zo servera premávky (program 1.16.0 a novší, server/premavka/SYNCHRONIZACIA.md): mapa tak unesie aj 1 000 hráčov naraz.
// Server ich pri otvorenej mape posiela raz za 5 s bez rýchlosti a mena; rýchlosť sa tu počíta z dvoch po sebe idúcich polôh a bod sa medzi údajmi plynulo posúva.
// Príjem správ je v src/online.js: { k: 'body', B } → bodyPrijmi(B), blízke objekty { k: 'obj', O, X } → bodyObj(O, X). Časť HRACI v mapa-hracov.js.
const S_MENOM = 80, PYTAJ = 200, ZIJE = 20000, DOPREDU = 7000, DOTIAHNI = 1500, MLAT = 111200, DRUH = ['vlak', 'lietadlo', 'auto', 'chodec'], NAJ = [70, 150, 70, 12] /* najvyššia uveriteľná rýchlosť v m/s, viac je skok */;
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
    const M = this.bodyM; if (!M || !M.size) return []; const t = performance.now(), je = new Set([this.cfg.id, ...this.hraci.map((q) => q.id), ...(Array.isArray(this.auta) ? this.auta : []).map((q) => q.id)]), o = [];
    for (const p of M.values()) { if (t - p.t > ZIJE) M.delete(p.id); else if (!je.has(p.id)) o.push(p); } return o;
  },
  /** nakreslí body; this.BV = viditeľné [{ p, x, y }] */
  bodyMapa(g, xy, vid, farba) {
    const t = performance.now(), W = [], N = this.bodyN || (this.bodyN = new Map()); for (const p of this.bodyH()) { const k = this.bodKde(p, t), [x, y] = xy(k.x, k.y); if (vid(x, y, 8)) W.push({ p, x, y }); }
    // s menom (ako auto: menovka, ťuknutie, karta) sú body, keď ich je na obrazovke málo, a vždy vybraný; na neznáme mená sa pýta naraz
    const S = this.bodyS = new Set(W.length <= S_MENOM ? W.filter((v) => N.has(v.p.id) && N.get(v.p.id).meno).map((v) => v.p.id) : []); if (this.vybA && this.bodyM && this.bodyM.has(this.vybA)) S.add(this.vybA);
    if (W.length <= PYTAJ) this.bodyPytaj(W.map((v) => v.p.id)); if (this.vybA && S.has(this.vybA)) this.bodyPytaj([this.vybA], 60000);
    const V = this.BV = W.filter((v) => !S.has(v.p.id)); if (!V.length) return;
    g.save(); g.fillStyle = farba; g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.lineJoin = 'round';
    for (const { p, x, y } of V) { g.beginPath(); if (p.d === 1) { const s = Math.sin(-p.a), c = Math.cos(-p.a), b = (u, w) => [x + u * c - w * s, y + u * s + w * c]; g.moveTo(...b(0, -7)); g.lineTo(...b(6, 5)); g.lineTo(...b(0, 2)); g.lineTo(...b(-6, 5)); g.closePath(); } else if (p.d === 2) g.rect(x - 3.5, y - 3.5, 7, 7); else g.arc(x, y, p.d === 3 ? 2.6 : 4.2, 0, 7); g.fill(); g.stroke(); }
    g.restore();
  },
  /** riadok do zoznamu hráčov: mená vzdialených server premávky neposiela, preto len počty */
  bodyVeta() { const P = this.bodyPocty(), n = P[0] + P[1] + P[2] + P[3]; if (!n) return ''; const c = ['vo vlaku', 'v lietadle', 'v aute', 'pešo'].map((s, i) => (P[i] ? `${P[i]} ${s}` : '')).filter(Boolean).join(', '); return `<p class="mh-bo">${n === 1 ? 'Ďalší 1 hráč' : n < 5 ? `Ďalší ${n} hráči` : `Ďalších ${n.toLocaleString('sk')} hráčov`} ďalej od teba: ${c}. Na mape sú ako body.</p>`; },
  /** body s menom pre autaH(): tvar ako auto hráča, t = vlak | liet | auto | pesi, bod = 1 */
  bodyAuta() {
    const S = this.bodyS, M = this.bodyM; if (!S || !S.size || !M) return []; const t = performance.now(), N = this.bodyN || new Map(), je = new Set(this.bodyH().map((p) => p.id)), o = [];
    for (const id of S) { const p = M.get(id); if (!p || !je.has(id)) continue; const k = this.bodKde(p, t), n = N.get(id) || {}; o.push({ id, meno: n.meno || '', ur: n.ur, x: k.x, y: k.y, a: p.a, v: Math.hypot(p.vx * mLon(p.y), p.vy * MLAT) * 1000, t: ['vlak', 'liet', 'auto', 'pesi'][p.d], n: n.n || '', ciel: -1, vek: 0, bod: 1 }); } return o;
  },
  /** opýta sa servera na mená: len na tých, ktorých nepozná (alebo má údaj starší než stare ms), najviac 200 naraz a jednu otázku naraz. Meno ostáva do konca hry, vlak a stroj sa obnovujú. */
  bodyPytaj(ids, stare = Infinity) {
    const N = this.bodyN || (this.bodyN = new Map()), t = performance.now(), I = ids.filter((i) => { const n = N.get(i); return !n || t - n.t > (n.meno ? stare : 30000); }).slice(0, 200); if (!I.length || this.bodyC || t - (this.bodyTp || -1e9) < 1200 ) return; this.bodyC = 1; this.bodyTp = t;
    Promise.resolve().then(() => (this.mena ? this.mena(I) : this.menaHracov(I)) /* online.mena(ids) z src/online.js, bez nej vlastná otázka */).then((r) => { const L = Array.isArray(r) ? r : (r && (r.mena || r.H)) || [], t2 = performance.now(); for (const i of I) { const n = N.get(i); N.set(i, { meno: (n && n.meno) || '', ur: n && n.ur, n: (n && n.n) || '', t: t2 }); } for (const q of L) if (q && N.has(q.id)) N.set(q.id, { meno: String(q.meno || ''), ur: q.ur, rezim: q.rezim, n: String(q.vlak || q.stroj || q.druh || ''), t: t2 }); }).catch(() => { this.bodyTp = performance.now() + 60000; /* adresa neodpovedá: minútu sa nepýta */ }).finally(() => { this.bodyC = 0; if (!this.map.hidden) { this.kresli(); if (this.vybA && I.includes(this.vybA)) this.zoznam(true); } });
  },
  /** mená hráčov z webu: POST …/mena { ids } → [{ id, meno, ur, rezim, vlak alebo stroj }]; adresa je vedľa adresy spojenia */
  async menaHracov(ids) { const H = this.cfg, r = await fetch(H.sync.replace(/sync(?=$|[?&])/, 'mena'), { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json', 'X-WP-Nonce': H.nonce }, body: JSON.stringify({ ids }) }); if (!r.ok) throw new Error('mena ' + r.status); return r.json(); },
  /** ťuknutie na bod: hneď sa vyberie ako hráč, meno príde o chvíľu */
  vyberBod(id) { (this.bodyS || (this.bodyS = new Set())).add(id); this.bodyPytaj([id], 0); this.vyberAuto(id, true); },
  /** počty vzdialených hráčov podľa druhu, pre lištu a zoznam */
  bodyPocty() { const o = [0, 0, 0, 0]; for (const p of this.bodyH()) o[p.d]++; return o; },
};
