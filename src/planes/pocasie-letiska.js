// Letiská na mape počasia: tie isté údaje ako v Map editore (assets/letiska.json a úpravy v spoločnej tabuľke mapy), tu sa len čítajú. Kreslí dráhy v skutočnom smere a k nim počíta protivietor a bočný vietor.
const RAD = Math.PI / 180, KY = 1.515, MD = 73400, PO = ['asfalt', 'betón', 'tráva'], TYP = { medzinarodne: 'Medzinárodné letisko', verejne: 'Verejné letisko', sportove: 'Športové letisko', vojenske: 'Vojenské letisko', ine: 'Letisko' }, FAR = [['#3d4146', '#686c70', '#8e8c86'], ['#7d7b74', '#8c8a83', '#a3a19a'], ['#5d8a35', '#6f9a45', '#7f9c4c']];

/** letiská s platnými prvkami: základ zo súboru, na ňom úpravy (rovnaký kľúč nahradí, x odstráni); prvok pridaný v editore patrí najbližšiemu letisku do 2,5 km, inak je sám */
export function zloz(L, U) {
  const A = new Map(U.filter((u) => u.t === 'let').map((u) => [u.k, u])), K = new Set(), o = L.filter((l) => !l.zr).map((l) => ({ ...l, prvky: (l.prvky || []).map((u) => { K.add(u.k); return A.get(u.k) || u; }).filter((u) => !u.x) }));
  for (const u of A.values()) { if (K.has(u.k) || u.x) continue; let n = null, m = 2500; for (const l of o) { const d = Math.hypot(l.p[0] - u.p[0], (l.p[1] - u.p[1]) * KY) / 1e7 * MD; if (d < m) { m = d; n = l; } } if (n) n.prvky.push(u); else o.push({ id: 'e' + u.k, n: u.q === 0 ? 'Dráha ' + (u.n || '') : 'Nové letisko', p: u.p, typ: 'ine', prvky: [u] }); }
  for (const l of o) { l.drahy = l.prvky.filter((u) => u.q === 0).sort((a, b) => b.l - a.l); l.naj = l.drahy[0] ? l.drahy[0].l / 10 : 0; } return o;
}
/** vietor w = { v: na východ, s: na sever } voči dráhe s uhlom a (stupne): smer, v ktorom sa vzlieta a pristáva proti vetru, protivietor a bočný vietor v m/s */
export function vietorDrahy(w, a) { const c = -(w.v * Math.sin(a * RAD) + w.s * Math.cos(a * RAD)), s = c < 0 ? (a + 180) % 360 : a; return { smer: s, proti: Math.abs(c), bok: Math.abs(w.v * Math.cos(a * RAD) - w.s * Math.sin(a * RAD)) }; }
/** číslo prahu dráhy pre daný smer */
export function prah(u, smer) { const r = (t) => Math.abs((parseInt(t, 10) * 10 - smer + 540) % 360 - 180), P = String(u.n || '').split('/').filter((t) => /^\d/.test(t)); return P.length ? P.sort((x, y) => r(x) - r(y))[0] : String(Math.round(smer / 10) % 36 || 36).padStart(2, '0'); }

export class LetiskaMapy {
  constructor() { this.zakl = []; this.U = []; this.L = []; this.chyba = false; }
  async nacitaj(url, api, nonce) {
    const j = (u, o) => fetch(u, o).then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status)))); const [a, b] = await Promise.all([url ? j(url).catch(() => null) : null, api ? j(api, { headers: { 'X-WP-Nonce': nonce }, cache: 'no-store' }).catch(() => null) : null]);
    this.chyba = !a || !b; this.zakl = (a && a.L) || []; this.U = Object.values((b && b.stv) || {}).flatMap((s) => s.u || []); this.L = zloz(this.zakl, this.U); return this;
  }
  /** nakreslí letiská v zábere; k = bodov na stupeň dĺžky, vyb = id vybraného */
  kresli(g, { xy, k, W, H, napis, vyb }) {
    const px = (m) => m / MD * k, B = []; this.R = [];
    for (const l of [...this.L].sort((a, b) => b.naj - a.naj)) {
      const [x, y] = xy(l.p[0] / 1e7, l.p[1] / 1e7), r = Math.max(9, px(l.naj) / 2); if (x < -r || y < -r || x > W + r || y > H + r) continue; const zv = l.id === vyb, blizko = px(l.naj || 600) > 34, hl = l.typ === 'medzinarodne' || l.typ === 'vojenske';
      if (blizko) for (const u of [...l.prvky].sort((a, b) => (a.q > 2 ? a.q : 2 - a.q) - (b.q > 2 ? b.q : 2 - b.q))) {
        if (u.q > 5) continue; const [a, b] = xy(u.p[0] / 1e7, u.p[1] / 1e7), c = Math.sin(u.a / 10 * RAD), s = -Math.cos(u.a / 10 * RAD); g.beginPath();
        if (u.b) { u.b.forEach(([e, n], i) => g[i ? 'lineTo' : 'moveTo'](a + px(e / 10), b - px(n / 10))); g.closePath(); g.fillStyle = u.q < 3 ? FAR[u.po ?? 0][u.q] : '#7a3b2e'; g.fill(); continue; }
        const d = px(u.l / 20); g.moveTo(a - c * d, b - s * d); g.lineTo(a + c * d, b + s * d); g.lineCap = 'butt'; const w = Math.max(u.q === 0 ? 4 : 1.5, px(u.w / 10)); if (u.q === 0) { g.lineWidth = w + 2.4; g.strokeStyle = '#fff'; g.stroke(); } g.lineWidth = w; g.strokeStyle = u.q < 3 ? FAR[u.po ?? 0][u.q] : '#7a3b2e'; g.stroke();
      } else { // značka letiska: krúžok s dráhou v jej skutočnom smere
        if (k < 420 && !hl && !zv) { g.beginPath(); g.arc(x, y, 2.4, 0, 7); g.fillStyle = '#7b1fa2'; g.fill(); this.R.push([x, y, 8, l]); continue; } g.beginPath(); g.arc(x, y, 7.5, 0, 7); g.fillStyle = hl ? '#7b1fa2' : '#fff'; g.fill(); g.lineWidth = 2.2; g.strokeStyle = hl ? '#fff' : '#7b1fa2'; g.stroke(); const a = (l.drahy[0] ? l.drahy[0].a / 10 : 45) * RAD; g.beginPath(); g.moveTo(x - Math.sin(a) * 5, y + Math.cos(a) * 5); g.lineTo(x + Math.sin(a) * 5, y - Math.cos(a) * 5); g.stroke();
      }
      if (zv) { g.beginPath(); g.arc(x, y, r + 7, 0, 7); g.lineWidth = 5; g.strokeStyle = 'rgba(4,26,30,.75)'; g.stroke(); g.lineWidth = 2.5; g.strokeStyle = '#7fe3c4'; g.stroke(); }
      this.R.push([x, y, Math.max(13, blizko ? r : 0), l]); if (k > 1000 || hl || zv) { const w = l.n.length * 3.6 + 6, Y = y + (blizko ? Math.min(r, 70) : 8) + 14; if (!zv && B.some((b) => Math.abs(b[0] - x) < b[2] + w && Math.abs(b[1] - Y) < 15)) continue; B.push([x, Y, w]); napis(l.n, x, Y, 12.5, '#4a1463'); }
    }
  }
  pod(x, y) { let n = null, m = 1e9; for (const [a, b, r, l] of this.R || []) { const d = Math.hypot(a - x, b - y); if (d < r && d < m) { m = d; n = l; } } return n; }
  /** opis letiska s vetrom na dráhach; w = vietor pri zemi alebo null */
  html(l, w, { esc, tis, cis }) {
    const D = l.drahy.map((u) => { const q = w && vietorDrahy(w, u.a / 10), n = l.prvky.filter((e) => e.q === 3 || e.q === 4).length; return `<li><span><b>Dráha ${esc(u.n || '')}</b><small>${tis(u.l / 10)} × ${tis(u.w / 10)} m, ${PO[u.po ?? 0]}${u.od ? ', rozmer je odhad' : ''}</small>${q ? `<small>${Math.hypot(w.v, w.s) < 0.4 ? 'bezvetrie' : `vzlet a pristátie v smere ${esc(prah(u, q.smer))}, protivietor ${cis(q.proti)} m/s, bočný ${cis(q.bok)} m/s`}</small>` : ''}</span></li>`; }).join(''), b = l.prvky.filter((u) => u.q > 2 && u.q < 6).length;
    return `<h2>${esc(l.n)}</h2><p>${esc([TYP[l.typ] || 'Letisko', l.icao, l.vyska ? tis(l.vyska) + ' m n. m.' : ''].filter(Boolean).join(', '))}</p><div class="e-tl p-tl"><button class="hl" data-a="letisko">Upraviť letisko</button><button data-a="ukazLet">Ukázať</button><button data-a="zavri">Hotovo</button></div><ul class="e-uz p-dra">${D || '<li><span>Bez dráhy.</span></li>'}</ul>${b ? `<p>Budov a hangárov: ${b}</p>` : ''}`;
  }
}
