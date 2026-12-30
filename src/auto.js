// Jazda autom a taxíkom. Samostatný súbor assets/auto.js, hra ho stiahne, až keď si hráč sadne do auta (src/sofer.js), preto nesmie dovážať Three.js ani iné časti hry.
// Hlavné cesty Slovenska sú v assets/cesty-sr.json (tools/cesty-sr.mjs), vedľajšie cesty berie z mapových dlaždíc, ktoré sa počas jazdy sťahujú online. Údaje © OpenStreetMap.
const RYCH = [36, 27, 23, 20, 15], KL = ['motorway', 'trunk', 'primary', 'secondary', 'tertiary'], LRY = { motorway: 34, trunk: 26, primary: 21, secondary: 19, tertiary: 15, minor: 11, service: 6 }, PRUH = { motorway: 2.6, trunk: 2.2, primary: 1.8, secondary: 1.7, tertiary: 1.6, minor: 1.45, service: 1.1 }; // rýchlosť m/s a odstup pravého pruhu od osi
const uhol = (a) => Math.atan2(Math.sin(a), Math.cos(a)), stred = (x, a, b) => Math.max(a, Math.min(b, x)), bez = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const km = (d) => (d < 950 ? Math.max(10, Math.round(d / 10) * 10) + ' m' : (d < 9950 ? (d / 1000).toFixed(1).replace('.', ',') : Math.round(d / 1000)) + ' km');
const CSS = '.mt-auto{position:absolute;right:16px;bottom:16px;z-index:3;width:168px;text-align:center;color:#f4f1e8;pointer-events:none}.mt-auto canvas{display:block;width:168px;height:168px;border-radius:50%;border:2px solid rgba(255,255,255,.22);box-sizing:border-box;background:#1a2018}.mt-auto b{display:block;margin-top:-34px;font:600 30px/1 BarlowC,sans-serif;font-variant-numeric:tabular-nums;text-shadow:0 1px 4px #000}.mt-auto small{display:block;font-size:12px;text-shadow:0 1px 3px #000}.mt-auto small+small{margin-top:3px;color:#c3cbb9;font-size:11px}#mytn-app .mt-apoh{position:absolute;right:12px;bottom:132px;z-index:3;width:52px;height:52px;min-width:0;padding:0;border-radius:50%;border:1px solid rgba(255,255,255,.35);background:rgba(12,15,10,.82);color:#f4f1e8;touch-action:manipulation}.mt-apoh svg{width:28px;height:28px;margin:auto;display:block;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.mt-tma{position:absolute;inset:0;z-index:2;display:flex;align-items:center;justify-content:center;background:#0a0b0a;color:#f4f1e8;font:600 24px/1.3 BarlowC,sans-serif;text-align:center;opacity:0;transition:opacity .35s;pointer-events:none}.mt-tma.je{opacity:1}.mt-kam input{width:100%;box-sizing:border-box;min-height:44px;margin:8px 0;padding:6px 12px;font-size:16px;border-radius:8px;border:1px solid rgba(255,255,255,.3);background:#0c0f0a;color:#f4f1e8}.mt-kam .te{min-height:120px}@media(max-width:820px){.mt-auto{right:8px;bottom:auto;top:64px;width:116px}.mt-auto canvas{width:116px;height:116px}.mt-auto b{font-size:24px;margin-top:-28px}}';

/** halda pre hľadanie cesty */
class Halda {
  constructor() { this.a = []; }
  daj(k, v) { const a = this.a; let i = a.length; a.push([k, v]); while (i) { const p = (i - 1) >> 1; if (a[p][0] <= a[i][0]) break; [a[p], a[i]] = [a[i], a[p]]; i = p; } }
  vez() { const a = this.a, o = a[0], z = a.pop(); if (a.length) { a[0] = z; let i = 0; for (;;) { let m = i; for (const c of [2 * i + 1, 2 * i + 2]) if (c < a.length && a[c][0] < a[m][0]) m = c; if (m === i) break; [a[m], a[i]] = [a[i], a[m]]; i = m; } } return o; }
}

/** sieť hlavných ciest v stupňoch, stiahne sa raz */
let SIET = null;
function siet(url) {
  return SIET || (SIET = fetch(url).then((r) => { if (!r.ok) throw new Error('siet'); return r.json(); }).then((j) => {
    const n = j.N.length / 2, X = new Float64Array(n), Y = new Float64Array(n); let a = 0, b = 0; for (let i = 0; i < n; i++) { X[i] = (a += j.N[2 * i]) / 1e5; Y[i] = (b += j.N[2 * i + 1]) / 1e5; }
    const V = Array.from({ length: n }, () => []), E = j.E.map(([p, q, t, o, tu, r, g], i) => { const P = [[X[p], Y[p]]]; let x = Math.round(X[p] * 1e5), y = Math.round(Y[p] * 1e5); for (let k = 0; k < g.length; k += 2) P.push([(x += g[k]) / 1e5, (y += g[k + 1]) / 1e5]); P.push([X[q], Y[q]]); let l = 0; for (let k = 1; k < P.length; k++) l += Math.hypot((P[k][0] - P[k - 1][0]) * 73200, (P[k][1] - P[k - 1][1]) * 111200); V[p].push([i, 1]); if (!o) V[q].push([i, -1]); return { p, q, t, o, tu, r: r < 0 ? '' : j.R[r], P, l }; });
    // slepé jednosmerné kúsky: na trasu sa berie len cesta, na ktorú sa dá prísť a z ktorej sa dá odísť
    const U = Array.from({ length: n }, () => []); E.forEach((e) => { U[e.q].push(e.p); if (!e.o) U[e.p].push(e.q); }); const vsade = (z, f) => { const o = new Uint8Array(n), Q = [z]; o[z] = 1; while (Q.length) for (const m of f(Q.pop())) if (!o[m]) { o[m] = 1; Q.push(m); } return o; }, tam = (i) => V[i].map(([k, d]) => (d > 0 ? E[k].q : E[k].p)); let A, B, z = 0; for (let k = 0; k < 20; k++) { z = E[Math.floor(E.length * (k + 0.5) / 20)].p; A = vsade(z, tam); if (A.reduce((s, q) => s + q, 0) < n / 2) continue; B = vsade(z, (i) => U[i]); if (B.reduce((s, q) => s + q, 0) > n / 2) break; } E.forEach((e) => { e.slepa = !(A[e.p] && A[e.q] && B[e.p] && B[e.q]); });
    return { X, Y, V, E };
  }).catch((e) => { SIET = null; throw e; }));
}
/** miesta, kde sa dá z bodu v stupňoch napojiť na hlavné cesty: najbližšie aj ďalšie do 1,5 km navyše, kam sa ide vedľajšími ulicami; c = čas k nim v sekundách */
function napojenia(G, x, y) {
  const L = []; G.E.forEach((e, i) => { if (e.tu || e.slepa) return; let D = 1e18, b = null; for (let k = 1; k < e.P.length; k++) { const [a, c] = e.P[k - 1], [d, f] = e.P[k], ux = (d - a) * 73200, uy = (f - c) * 111200, wx = (x - a) * 73200, wy = (y - c) * 111200, t = stred((wx * ux + wy * uy) / (ux * ux + uy * uy || 1e-9), 0, 1), q = (wx - ux * t) ** 2 + (wy - uy * t) ** 2; if (q < D) { D = q; b = { i, k, x: a + (d - a) * t, y: c + (f - c) * t }; } } if (b) { b.D = Math.sqrt(D); if (e.t > 1 || b.D < 30) L.push(b); } });
  L.sort((a, b) => a.D - b.D); return L.filter((b) => b.D < L[0].D + 1500).slice(0, 40).map((b) => ({ ...b, c: b.D < 15 ? 0 : b.D * 1.6 / 9 }));
}
/** najrýchlejšia cesta po hlavných cestách: [{ e = hrana, d = smer, P = body v stupňoch }] alebo null */
function trasa(G, A, B) {
  const Na = napojenia(G, ...A), Nb = napojenia(G, ...B), cas = (e) => e.l / RYCH[e.t], S = new Map(), z = new Map(), H = new Halda(), m = (n, b) => Math.hypot((G.X[n] - b.x) * 73200, (G.Y[n] - b.y) * 111200), zv = (n) => m(n, { x: B[0], y: B[1] }) / 36;
  const od = (e, m, d) => { const P = d > 0 ? [[m.x, m.y], ...e.P.slice(m.k)] : [[m.x, m.y], ...e.P.slice(0, m.k).reverse()]; return { e, d, P }; }, ku = (e, m, d) => ({ e, d, P: d > 0 ? [...e.P.slice(0, m.k), [m.x, m.y]] : [...e.P.slice(m.k).reverse(), [m.x, m.y]] });
  let rovno = null, rc = 1e18; const K = [], kn = new Map(), pk = (n, b, d) => { const e = G.E[b.i], t = K.push({ n, b, d, c: b.c + m(n, b) / RYCH[e.t] }) - 1; if (!kn.has(n)) kn.set(n, []); kn.get(n).push(t); };
  for (const b of Nb) { const e = G.E[b.i]; pk(e.p, b, 1); if (!e.o) pk(e.q, b, -1); }
  for (const a of Na) {
    const e = G.E[a.i], b = Nb.find((q) => q.i === a.i); if (b) { const p = (q) => Math.hypot(q.x - e.P[a.k - 1][0], q.y - e.P[a.k - 1][1]), d = b.k > a.k || (b.k === a.k && p(b) >= p(a)) ? 1 : -1; if (d > 0 || !e.o) { const P = [[a.x, a.y], ...(d > 0 ? e.P.slice(a.k, b.k) : e.P.slice(b.k, a.k).reverse()), [b.x, b.y]], c = a.c + b.c + P.reduce((s, q, i) => s + (i ? Math.hypot((q[0] - P[i - 1][0]) * 73200, (q[1] - P[i - 1][1]) * 111200) : 0), 0) / RYCH[e.t]; if (c < rc) { rc = c; rovno = [{ e, d, P }]; } } }
    for (const [n, d] of e.o ? [[e.q, 1]] : [[e.q, 1], [e.p, -1]]) { const c = a.c + m(n, a) / RYCH[e.t]; if (c < (S.get(n) ?? 1e18)) { S.set(n, c); z.set(n, { od: -1, a, d }); H.daj(c + zv(n), n); } }
  }
  const hot = new Set(); let kon = null; while (H.a.length) { const [f, n] = H.vez(); if (f >= rc) break; if (n < 0) { kon = K[~n]; break; } if (hot.has(n)) continue; hot.add(n); const c = S.get(n); for (const t of kn.get(n) || []) H.daj(c + K[t].c, ~t); for (const [i, d] of G.V[n]) { const e = G.E[i], w = d > 0 ? e.q : e.p, k = c + cas(e) + 1.5; if (k < (S.get(w) ?? 1e18)) { S.set(w, k); z.set(w, { od: n, i, d }); H.daj(k + zv(w), w); } } }
  if (!kon) return rovno; const L = [ku(G.E[kon.b.i], kon.b, kon.d)]; let n = kon.n; for (;;) { const q = z.get(n); if (q.od < 0) { L.unshift(od(G.E[q.a.i], q.a, q.d)); break; } const e = G.E[q.i]; L.unshift({ e, d: q.d, P: q.d > 0 ? e.P : [...e.P].reverse() }); n = q.od; } return L;
}

/** podrobné cesty z načítaných dlaždíc ako graf; úseky z rôznych dlaždíc sa pospájajú */
function miestne(lines) {
  const M = new Map(), X = [], Z = [], V = [], uz = (x, z) => { const k = Math.round(x * 2) + ',' + Math.round(z * 2); let i = M.get(k); if (i === undefined) { M.set(k, (i = X.length)); X.push(x); Z.push(z); V.push([]); } return i; }, K = [], mr = new Map();
  for (const l of lines) { const o = l.f.o || 0, r = LRY[l.c] || 8; let a = uz(l.g[0], l.g[1]); K.push(a); for (let i = 1; i < l.n; i++) { const b = uz(l.g[2 * i], l.g[2 * i + 1]); if (a === b) continue; const d = Math.hypot(X[a] - X[b], Z[a] - Z[b]); if (o >= 0) V[a].push([b, d, r, l]); if (o <= 0) V[b].push([a, d, r, l]); for (let t = 0; t <= d + 20; t += 20) { const q = Math.min(1, t / d), k = Math.floor((X[a] + (X[b] - X[a]) * q) / 25) + ',' + Math.floor((Z[a] + (Z[b] - Z[a]) * q) / 25); let c = mr.get(k); if (!c) mr.set(k, (c = [])); const u = c[c.length - 1]; if (!u || u[0] !== a || u[1] !== b) c.push([a, b, o, r, l]); } a = b; } K.push(a); }
  const okolo = (x, z) => { const o = []; for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) o.push(...(mr.get((Math.floor(x / 25) + i) + ',' + (Math.floor(z / 25) + j)) || [])); return o; }, na = (a, b, x, z) => { const dx = X[b] - X[a], dz = Z[b] - Z[a], t = stred(((x - X[a]) * dx + (z - Z[a]) * dz) / (dx * dx + dz * dz || 1e-9), 0, 1); return Math.hypot(X[a] + dx * t - x, Z[a] + dz * t - z); };
  for (const n of new Set(K)) { const su = new Set(V[n].map((q) => q[0])); let D = su.size > 1 ? 1.2 : 3 /* na hrane dlaždice môže byť v konci cesty aj odbočka, a predsa treba nadviazať na pokračovanie */, m = null; for (const s of okolo(X[n], Z[n])) { if (s[0] === n || s[1] === n || su.has(s[0]) || su.has(s[1])) continue; const d = na(s[0], s[1], X[n], Z[n]); if (d < D) { D = d; m = s; } } if (!m) continue; const [a, b, o, r, l] = m, da = Math.hypot(X[a] - X[n], Z[a] - Z[n]), db = Math.hypot(X[b] - X[n], Z[b] - Z[n]); if (o >= 0) { V[n].push([b, db, r, l]); V[a].push([n, da, r, l]); } if (o <= 0) { V[n].push([a, da, r, l]); V[b].push([n, db, r, l]); } }
  return { X, Z, V, okolo, na };
}

export class Jazda {
  /** s = Sofer, T = auto { k, c, x, y, z, a, p, r, ro, v, taxi } */
  constructor(s, T, m = null) {
    Object.assign(this, { s, h: s.h, T, m, km: 0, narazy: 0, t0: performance.now(), cielN: '', ciel: -1, G: null, gs: 0, C: null, cs: 0, riad: 0, tret: 1, dl: 6.4, dk: 6.4, tN: 1, tM: 0, tB: 0, B: [], nc: null, tun: null, tC: 0, tP: 0, stal: 0, mys: 9, ly: T.a, lp: -0.12, zac: 1, bliz: [] });
    if (!document.getElementById('mt-auto-css')) { const c = document.createElement('style'); c.id = 'mt-auto-css'; c.textContent = CSS; document.head.append(c); }
    const el = (c, o) => { const e = document.createElement('div'); e.className = c; if (o) e.innerHTML = o; this.h.ui.append(e); return e; }; this.hud = el('mt-auto', '<canvas width="336" height="336"></canvas><b></b><small></small><small>© OpenStreetMap</small>'); if (this.h.touch) { const b = document.createElement('button'); b.type = 'button'; b.className = 'mt-apoh'; b.setAttribute('aria-label', 'Pohľad'); b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12c5-8 15-8 20 0-5 8-15 8-20 0zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/></svg>'; b.onclick = () => { this.pohlad(); b.blur(); }; this.h.ui.append(b); this.tlP = b; } this.tma = el('mt-tma'); this.g = this.hud.querySelector('canvas').getContext('2d');
    this.data = siet(this.h.cfg.cesty).then((G) => { this.S = G; this.tunely(); }).catch(() => { if (!this.uz) this.h.toast('Sieť hlavných ciest sa nepodarilo stiahnuť. Jazdiť sa dá, navigácia zatiaľ nie.', 'bad'); });
    if (m) { if (m.ciel) this.novyCiel(m.ciel); } else if (T.taxi) { this.h.toast('Vyber stanicu, kam ťa má taxikár odviezť.'); this.kam(); } else this.h.toast(this.h.touch ? 'Kruhom vľavo dole šoféruješ: hore plyn, dole brzda a spiatočka. Tlačidlom s okom zmeníš pohľad.' : `W = plyn, S = brzda a spiatočka, A D = volant, C = pohľad, ${this.h.klaves('von')} = vystúpiť.`);
  }
  uprac() { this.uz = 1; this.hud.remove(); this.tma.remove(); if (this.tlP) this.tlP.remove(); this.zavri(); this.h.volby.ukaz('auto', null); }
  dnu() { return !this.tret; }
  vidno() { return !!this.tret && !this.tun; }
  lz(x, z) { const r = this.h.net.raw; return [r.lon + x / r.kx, r.lat - z / r.ky]; }
  xz([lo, la]) { return [this.h.net.X(lo * 1e7), this.h.net.Z(la * 1e7)]; }
  // ---------------------------------------------------------------- výber cieľa
  cena(z, c) { const s = this.h.net.stations, a = s[z], b = s[c]; return Math.round(3 + 1.2 * 1.3 * Math.hypot((a.lon - b.lon) / 1e7 * 73.2, (a.lat - b.lat) / 1e7 * 111.2)); } // rovnako ráta server, includes/auto.php
  tu() { let n = -1, D = 1e18; this.h.net.stations.forEach((s, i) => { const d = (s.x - this.T.x) ** 2 + (s.z - this.T.z) ** 2; if (d < D) { D = d; n = i; } }); return n; }
  kam() {
    if (this.okno) return this.zavri(); const { ui, esc, net, touch } = this.h, taxi = this.T.taxi, z = this.tu(), e = (this.okno = document.createElement('div')); e.className = 'mt-odch mt-kam'; e.innerHTML = `<div class="hl"><h3>${taxi ? 'Kam ťa odvezieme?' : 'Kam chceš ísť?'}</h3><button type="button" data-x>${taxi ? 'Vystúpiť' : 'Zavrieť'}</button></div><input type="search" placeholder="Hľadaj stanicu" aria-label="Hľadaj stanicu" autocomplete="off"><div class="te"></div>`; ui.append(e);
    const inp = e.querySelector('input'), te = e.querySelector('.te'), L = net.stations.map((s, i) => ({ s, i, d: Math.hypot(s.x - this.T.x, s.z - this.T.z), b: bez(s.name) })).filter((q) => q.i !== z && q.s.x < 5e6 && q.d > 400).sort((a, b) => a.d - b.d), kresli = () => { const h = bez(inp.value.trim()), M = L.filter((q) => (h ? q.b.includes(h) : !q.s.halt)).sort((a, b) => (h ? b.b.startsWith(h) - a.b.startsWith(h) : 0) || a.d - b.d).slice(0, 30); te.innerHTML = M.length ? M.map((q) => `<button type="button" class="od" data-i="${q.i}"><span><b>${esc(q.s.name)}</b><small>${km(q.d)} vzdušnou čiarou</small></span>${taxi && this.h.uid ? `<em>${this.cena(z, q.i)} €</em>` : ''}</button>`).join('') : '<p>Taká stanica tu nie je.</p>'; };
    inp.oninput = kresli; e.onkeydown = (q) => { q.stopPropagation(); if (q.key === 'Escape') this.zavri(); if (q.key === 'Enter') { const b = te.querySelector('[data-i]'); if (b) b.click(); } }; e.onclick = (q) => { const b = q.target.closest('button'); if (!b) return; if (b.dataset.i) return void this.vyber(+b.dataset.i, z); this.zavri(); if (taxi && this.ciel < 0) this.von(); }; kresli(); this.h.odomkni(); if (!touch) inp.focus();
  }
  zavri() { if (this.okno) { this.okno.remove(); this.okno = null; this.h.mysou(); } }
  async vyber(i, z) {
    if (this.caka) return; this.caka = 1; this.objednavka ||= Date.now().toString(36) + Math.random().toString(36).slice(2, 8); const { toast, esc, uid, online, net } = this.h, T = this.T, n = net.stations[i].name; try {
      await this.data; if (!this.S) { toast('Navigácia nie je dostupná, sieť ciest sa nestiahla.', 'bad'); return; } const C = this.cielBod(i), L = trasa(this.S, this.lz(T.x, T.z), this.lz(...C)); if (!L) { toast('Do tejto stanice cesta nevedie.', 'bad'); return; }
      let eur = 0; if (T.taxi && uid && online()) eur = (await online().api({ akcia: 'taxi', z, st: i, k: this.objednavka })).eur || 0; this.objednavka = ''; if (this.uz) return; this.zavri(); this.ciel = i; this.cielN = n; this.koncovy = C; this.postavTrasu(L); toast(T.taxi ? `<b>Taxikár:</b> Dobrý deň, ideme do stanice <b>${esc(n)}</b>.${eur ? ` Zaplatené ${eur} €.` : ''}` : `Navigácia ťa vedie do stanice <b>${esc(n)}</b>, je to ${km(this.G.L)}.`, 'ok'); if (online()) online().skor();
    } catch (e) { toast(esc(e.message || 'Skús to znova.'), 'bad'); } finally { this.caka = 0; }
  }
  /** cieľ misie ako bod [lon, lat, názov]; dá sa zmeniť aj počas jazdy. Vráti dĺžku trasy v metroch, 0 = cesta sa nenašla, null = žiadny cieľ */
  async novyCiel(c) { this.dosiel = 0; if (!c) { this.zrusCiel(); return 0; } this.koncovy = this.xz(c); this.cielN = c[2] || 'cieľ'; this.ciel = -1; this.G = this.C = null; const k = this.koncovy; await this.data; if (this.uz || k !== this.koncovy || !this.S) return 0; const L = trasa(this.S, this.lz(this.T.x, this.T.z), c); if (L) this.postavTrasu(L); return L ? this.G.L : 0; }
  /** priebeh jazdy pre misiu: čas v sekundách, prejdené km a počet nárazov */
  stav() { return { cas: Math.round((performance.now() - this.t0) / 1000), km: +(this.km / 1000).toFixed(2), narazy: this.narazy, ciel: this.cielN, v: this.T.v }; }
  /** kde sa pri stanici zastaví: stanovište taxíkov, parkovisko, inak pred stanicou */
  cielBod(i) { const s = this.h.net.stations[i], q = (this.s.st || {})[s.name] || {}; return q.t ? this.xz(q.t) : q.p ? this.xz(q.p) : [s.x, s.z]; }
  postavTrasu(L) {
    const P = [], O = []; let s = 0; for (const [i, q] of L.entries()) { const B = q.P.map((b) => this.xz(b)); if (P.length) { const a = P[P.length - 2] || P[0], b = P[P.length - 1], c = B[1] || B[0], u = uhol(Math.atan2(c[0] - b.x, c[1] - b.z) - Math.atan2(b.x - a.x, b.z - a.z)), n = q.d > 0 ? q.e.p : q.e.q, r = q.e.r, r0 = L[i - 1].e.r; if ((Math.abs(u) > 0.6 && this.S.V[n].length > 2) || (r && r !== r0 && Math.abs(u) > 0.25)) O.push({ s, t: (Math.abs(u) < 0.6 ? 'drž sa ' : 'odboč ') + (u > 0 ? 'vľavo' : 'vpravo') + (r && r !== r0 ? ` na ${/^[DR]/.test(r) ? '' : 'cestu '}${r}` : '') }); }
      B.forEach(([x, z], k) => { const b = P[P.length - 1]; if (b) { const d = Math.hypot(x - b.x, z - b.z); if (d < 0.3) { if (!k) b.tu = b.tu && q.e.tu; return; } s += d; } P.push({ x, z, s, tu: q.e.tu, t: q.e.t }); }); }
    this.G = { P, O, L: s }; this.gs = 0; this.C = null; this.tP = 0; this.mimo = 0;
  }
  bod(P, s) { let a = 0, b = P.length - 1; while (b - a > 1) { const m = (a + b) >> 1; if (P[m].s <= s) a = m; else b = m; } const p = P[a], q = P[b] || p, k = stred((s - p.s) / (q.s - p.s || 1e-9), 0, 1), l = Math.hypot(q.x - p.x, q.z - p.z) || 1e-9; return { x: p.x + (q.x - p.x) * k, z: p.z + (q.z - p.z) * k, tx: (q.x - p.x) / l, tz: (q.z - p.z) / l, i: a }; }
  /** kde na trase auto je; vráti, ako ďaleko je od nej */
  postup() { const { P } = this.G, T = this.T; let D = 1e9, s = this.gs; for (let i = Math.max(1, this.bod(P, this.gs - 150).i); i < P.length && P[i - 1].s < this.gs + 900; i++) { const a = P[i - 1], b = P[i], dx = b.x - a.x, dz = b.z - a.z, k = stred(((T.x - a.x) * dx + (T.z - a.z) * dz) / (dx * dx + dz * dz || 1e-9), 0, 1), d = Math.hypot(a.x + dx * k - T.x, a.z + dz * k - T.z); if (d < D) { D = d; s = a.s + (b.s - a.s) * k; } } this.gs = s; return (this.odG = D); }

  // ---------------------------------------------------------------- tunely
  tunely() { this.TU = this.S.E.filter((e) => e.tu).map((e) => ({ P: e.P.map((b) => this.xz(b)), o: e.o })); }
  /** vchádza auto do tunela? Tunel sa nekreslí, hráč ním prejde v tme rovnakou dĺžkou */
  vchod() {
    const T = this.T, fx = -Math.sin(T.a), fz = -Math.cos(T.a), L = [...(this.TU || []).map((q) => [q, 28])]; for (const t of this.h.land.t.v.values()) if (t.z === 14 && t.ok === 1) for (const f of t.data.transportation || []) if (f.b === 'tunnel' && f.t === 2 && LRY[f.c] && !f.pe && !f.za && T.x > f.x0 - 30 && T.x < f.x1 + 30 && T.z > f.z0 - 30 && T.z < f.z1 + 30) for (const g of f.r) { const P = []; for (let i = 0; i < g.length; i += 2) P.push([g[i], g[i + 1]]); L.push([{ P: f.o < 0 ? P.reverse() : P, o: f.o ? 1 : 0 }, 9]); }
    let n = null; for (const [q, r] of L) for (const P of q.o ? [q.P] : [q.P, [...q.P].reverse()]) { const [a, b] = P; if (!b) continue; const dx = a[0] - T.x, dz = a[1] - T.z, d = dx * fx + dz * fz, b0 = Math.abs(dx * fz - dz * fx), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-9; if (d < -2 || d > 14 || b0 > r || ((b[0] - a[0]) * fx + (b[1] - a[1]) * fz) / l < 0.8) continue; if (!n || b0 < n.b0) n = { b0, P }; } return n && n.P;
  }
  /** pokračovanie tunela: dlaždica ho končí na svojom kraji, zvyšok je v sieti hlavných ciest */
  dalejTunel(P) {
    const e = P[P.length - 1], a = P[P.length - 2], l = Math.hypot(e[0] - a[0], e[1] - a[1]) || 1e-9, tx = (e[0] - a[0]) / l, tz = (e[1] - a[1]) / l; let n = null; for (const q of this.TU || []) for (const R of q.o ? [q.P] : [q.P, [...q.P].reverse()]) for (let i = 1; i < R.length; i++) {
      const [x, z] = R[i - 1], dx = R[i][0] - x, dz = R[i][1] - z, m = Math.hypot(dx, dz) || 1e-9, k = stred(((e[0] - x) * dx + (e[1] - z) * dz) / (m * m), 0, 1), d = Math.hypot(x + dx * k - e[0], z + dz * k - e[1]); if (d > 28 || (dx * tx + dz * tz) / m < 0.7 || (n && d >= n.d) || (i === R.length - 1 && m * (1 - k) < 12)) continue; n = { d, R: [e, ...R.slice(k > 0.98 ? i + 1 : i)] }; }
    return n && n.R.length > 1 ? n.R : null;
  }
  doTunela(P) { let R = P; for (let i = 0, d; i < 12 && (d = this.dalejTunel(R)); i++) R = R.concat(d.slice(1)); const B = []; let s = 0; R.forEach(([x, z], i) => { if (i) s += Math.hypot(x - R[i - 1][0], z - R[i - 1][1]); B.push({ x, z, s }); }); if (s < 4) return; this.tun = { P: B, s: 0, L: s }; this.zatmi('Tunel, ' + km(s)); }
  zatmi(t) { this.tma.classList.toggle('je', !!t); if (t) this.tma.textContent = t; }
  tunel(dt, f) {
    const T = this.T, t = this.tun; T.v = T.taxi ? Math.min(25, T.v + 2 * dt) : stred(T.v + (f > 0 ? 2.5 : f < 0 ? -4 : 0) * dt, 6, 33); t.s += T.v * dt; const b = this.bod(t.P, Math.min(t.L, t.s)); T.x = b.x; T.z = b.z; T.a = Math.atan2(-b.tx, -b.tz); T.ro += T.v * dt; this.km += T.v * dt; if (t.s < t.L) return; const ex = b.x + b.tx * 6, ez = b.z + b.tz * 6, m = this.h.land.at(ex, ez); if (!m) { this.zatmi('Za tunelom sa pripravuje krajina…'); return; } T.x = ex; T.z = ez; T.y = this.s.zem(ex, ez, 1e9, b.tx, b.tz) ?? m[0]; this.tun = null; this.zac = 1; this.tT = 3; this.C = null; this.zatmi(''); if (this.G) this.postup();
  }

  // ---------------------------------------------------------------- prekážky
  /** cesta pod autom: { l, D } alebo null */
  cesta(x, z) { let b = null, D = 14; for (const l of this.U || []) { const f = l.f; if (x < f.x0 - D || x > f.x1 + D || z < f.z0 - D || z > f.z1 + D) continue; for (let i = 1; i < l.n; i++) { const a = l.g[2 * i - 2], c = l.g[2 * i - 1], dx = l.g[2 * i] - a, dz = l.g[2 * i + 1] - c, k = stred(((x - a) * dx + (z - c) * dz) / (dx * dx + dz * dz || 1e-9), 0, 1), d = Math.hypot(a + dx * k - x, c + dz * k - z); if (d < D) { D = d; b = l; } } } return b && { l: b, D, na: D < this.s.sirka(b.f) / 2 + 1.2 }; }
  /** cesty z načítaných dlaždíc aj s krátkymi úsekmi, ktoré premávka vynecháva (inak by sa pri mostíkoch trasa prerušila) */
  useky() {
    const T = this.T, t = [...this.h.land.t.v.values()].filter((q) => q.z === 14 && q.ok === 1), k = t.map((q) => q.x + '/' + q.y).join(); if (this.U && k === this.Uk && Math.hypot(T.x - this.Ux, T.z - this.Uz) < 250) return; this.Uk = k; this.Ux = T.x; this.Uz = T.z; const U = (this.U = []), R = 1600;
    for (const q of t) for (const f of q.data.transportation || []) if (f.t === 2 && LRY[f.c] && !f.pe && !f.za && !f.nedok && f.b !== 'tunnel' && f.x1 > T.x - R && f.x0 < T.x + R && f.z1 > T.z - R && f.z0 < T.z + R) for (const g of f.r) if (g.length > 3) U.push({ g, n: g.length / 2, c: f.c, f });
  }
  okolie() {
    this.useky();
    const { cars, okolie, parkovanie, world, ces } = this.h, T = this.T, bl = (q, r) => Math.abs(q.x - T.x) < r && Math.abs(q.z - T.z) < r; this.B = [...cars.cars.filter((q) => !q.dead && q.x !== undefined), ...okolie.vsetkyAuta().filter((q) => !q.nie), ...((parkovanie() && parkovanie().L) || []), ...this.s.stoja(), ...this.s.cudzie.values()].filter((q) => bl(q, 75) && q.y !== undefined && this.s.DRUHY[q.k]);
    this.Pl = this.h.ploty(); this.GR = cars.groups.filter((g) => bl(g, 180)); this.N = world.platforms.filter((p) => { const q = p.rows[p.rows.length >> 1]; return p.rows.length > 1 && Math.abs(q[0] - T.x) + Math.abs(q[1] - T.z) < ces.os(p).L + 60; }); this.nc = this.cesta(T.x, T.z);
  }
  vAute(x, z, y, r = 0) { for (const c of this.B) { if (Math.abs(c.y - y) > 2.2) continue; const dx = x - c.x, dz = z - c.z, s = Math.sin(c.a), k = Math.cos(c.a); if (Math.abs(dx * s + dz * k) < this.s.pred(c.k) + r && Math.abs(dx * k - dz * s) < 0.92 + r) return c; } return null; }
  /** čo bráni autu stáť na tomto mieste; '' = nič */
  brani(x, z, a, sg) {
    const { land, net, ces } = this.h, T = this.T, s = -Math.sin(a), k = -Math.cos(a), L = this.s.pred(T.k), most = land.mosty.auto({ x, z, tx: s, tz: k }, x, z) !== null;
    for (const [e, f] of [[L * sg, 0], [L * sg, 0.8], [L * sg, -0.8], [0, 0.85], [0, -0.85]]) {
      const X = x + s * e - k * f, Z = z + k * e + s * f; if (this.vAute(X, Z, T.y)) return 'auto'; if (land.vDome(X, Z, 0.1)) return 'dom'; if (this.N.some((p) => ces.naPerone(p, X, Z, 0.1))) return 'peron'; if (most) continue;
      const m = land.at(X, Z); if (m && m[2] > 140 && !(this.nc && this.nc.D < 7)) return 'voda'; /* potôčik popri ceste auto nezastaví, inak by v ňom uviazlo */ const y = this.s.zem(X, Z, T.y, s, k); if (y !== null && y - T.y > 1.5 + Math.abs(e) * 0.25) return 'svah'; if (net.near(X, Z, 3) < 1.9 && !(this.nc && this.nc.na)) { const r = net.yNear(X, Z, 4); if (r !== null && Math.abs(r - T.y) < 3 && !this.GR.some((g) => this.s.naPriecesti(g, X, Z, 8))) return 'kolaj'; }
    } return '';
  }
  /** spustené závory medzi terajším a novým miestom predku auta */
  zavora(x0, z0, x1, z1) { for (const g of this.GR) { if (!g.bar || g.rucne || !(g.closed && g.k > 0.25)) continue; const st = Math.max(-g.a, g.b) + (g.off || 4.6), A = (x, z) => (x - g.x) * g.u[0] + (z - g.z) * g.u[1], a = A(x0, z0), b = A(x1, z1); if (Math.abs(a) >= st && Math.abs(b) < st && Math.abs((z1 - g.z) * g.u[0] - (x1 - g.x) * g.u[1]) < g.w / 2 + 1.5) return g; } return null; }
  povedz(k, t) { const n = performance.now(); if (this.pk === k && n - this.pt < 6000) return; this.pk = k; this.pt = n; this.h.toast(t); }

  // ---------------------------------------------------------------- šoférovanie
  sofer(dt, f, r) {
    const T = this.T, { snd } = this.h, na = !this.nc ? !this.U.length : this.nc.na, vm = na ? 38 : 9; this.riad += (r - this.riad) * Math.min(1, dt * (r ? 4.5 : 8)); const v = T.v; let a = -v * 0.035 - Math.sign(v) * Math.min(Math.abs(v) / Math.max(dt, 1e-3), 0.25);
    if (f > 0) a += v < -0.2 ? 7.5 : 4.2 * f * Math.max(0, 1 - (v / vm) ** 2); else if (f < 0) a += v > 0.3 ? 7.5 * f : v > -6 ? 2.6 * f : 0; if (Math.abs(v) > vm) a -= Math.sign(v) * 5; if (Math.abs(v) > 0.4 || f) a -= Math.sin(T.p) * 5; T.brz = f < 0 && v > 0.3; let n = v + a * dt; if (v * n < 0 && !(f > 0 && v < 0) && !(f < 0 && v > 0)) n = 0; if (v > 0.3 && f < 0 && n < 0) n = 0; T.v = n;
    const kr = this.riad * Math.min(0.2, 6.5 / Math.max(1, T.v * T.v)), d = T.v * dt, m = Math.max(1, Math.ceil(Math.abs(d) / 0.4)), sg = T.v < 0 ? -1 : 1, L = this.s.pred(T.k) * sg;
    for (let i = 0; i < m && d; i++) {
      const e = d / m, A = T.a - kr * e, x = T.x - Math.sin(A) * e, z = T.z - Math.cos(A) * e, X0 = T.x - Math.sin(T.a) * L, Z0 = T.z - Math.cos(T.a) * L, X1 = x - Math.sin(A) * L, Z1 = z - Math.cos(A) * L; let b = this.zavora(X0, Z0, X1, Z1) ? 'zavora' : this.s.cezPlot(this.Pl, X0, Z0, X1, Z1) ? 'plot' : this.brani(x, z, A, sg);
      if (b && b !== 'zavora' && b !== 'plot' && this.brani(T.x, T.z, T.a, sg)) { b = ''; T.v = stred(T.v, -2, 2); } // už v prekážke stojí: pomaly sa z nej dostane
      if (b) { const h = Math.abs(T.v); T.v = h > 2.5 ? -T.v * 0.18 : 0; if (h > 2.5 && b !== 'zavora') this.narazy++; if (h > 1.2) snd.hit(Math.min(1, 0.2 + h / 16), 60); if (b === 'zavora') this.povedz(b, 'Závory sú dole, počkaj, kým prejde vlak.'); else if (b === 'kolaj') this.povedz(b, 'Cez koľaje sa dá prejsť len na priecestí.'); else if (b === 'voda') this.povedz(b, 'Ďalej je voda.'); break; }
      T.x = x; T.z = z; T.a = A; T.ro += e; this.km += Math.abs(e); }
    for (const g of this.GR) if (g.closed && !g.bar && T.v > 1) { const s = (g.x - T.x) * -Math.sin(T.a) + (g.z - T.z) * -Math.cos(T.a); if (s > 4 && s < 70 && this.s.naPriecesti(g, T.x - Math.sin(T.a) * s, T.z - Math.cos(T.a) * s, 6)) this.povedz('vlak', 'Pozor, na priecestie ide vlak. Zastav!'); }
  }
  // ---------------------------------------------------------------- taxikár
  /** podrobná cesta na najbližší kilometer; blízky cieľ hráča skúsi rovno po miestnych cestách, aby ho hlavné cesty neviedli okolo */
  planuj(rovno = !this.T.taxi && this.dc() < 1600) {
    const T = this.T, { P, L } = this.G; this.postup(); let kon = rovno ? L : this.gs + 950, posl = 0, tu = 0; if (!rovno) for (const b of P) if (b.tu && b.s > this.gs - 5) { if (b.s < kon) { const i = P.indexOf(b); kon = Math.max(this.gs, P[i - 1] ? P[i - 1].s : 0); tu = 1; } break; } if (!tu && kon >= L) { kon = L; posl = 1; } const B = this.bod(P, kon), cx = posl ? this.koncovy[0] : B.x, cz = posl ? this.koncovy[1] : B.z;
    if (this.MU !== this.U) { this.MU = this.U; this.M = miestne(this.U); } const M = this.M, fx = -Math.sin(T.a), fz = -Math.cos(T.a), blizko = (x, z, smer) => { let n = null, D = 90; for (let r = 0; r < 4 && !n; r++) for (const [ox, oz] of r ? [[25 * r, 0], [-25 * r, 0], [0, 25 * r], [0, -25 * r], [18 * r, 18 * r], [-18 * r, 18 * r], [18 * r, -18 * r], [-18 * r, -18 * r]] : [[0, 0]]) for (const s of M.okolo(x + ox, z + oz)) { const d = M.na(s[0], s[1], x, z) + (s[3] < 7 && !posl ? 2 : 0); if (d < D - 0.01) { D = d; n = s; } } return n && [n[0], n[1], n[2], D]; };
    const a = blizko(T.x, T.z), c = blizko(cx, cz); let R = null; if (a && c) { const S = new Map(), z = new Map(), H = new Halda(), kc = new Set([c[0], c[1]]), hv = (n) => Math.hypot(M.X[n] - cx, M.Z[n] - cz) / 34; for (const [n, m, o] of [[a[0], a[1], -1], [a[1], a[0], 1]]) { if (a[2] && a[2] !== o) continue; const dx = M.X[n] - M.X[m], dz = M.Z[n] - M.Z[m], l = Math.hypot(dx, dz) || 1, t = (Math.hypot(M.X[n] - T.x, M.Z[n] - T.z)) / 10 + ((dx * fx + dz * fz) / l < -0.2 ? (T.v < 1 ? 14 : 45) : 0); S.set(n, t); z.set(n, -1); H.daj(t + hv(n), n); }
      const hot = new Set(); let k = -1; while (H.a.length && hot.size < 30000) { const n = H.vez()[1]; if (hot.has(n)) continue; hot.add(n); if (kc.has(n)) { k = n; break; } for (const [m, d, r] of M.V[n]) { const t = S.get(n) + d / r + 0.1; if (t < (S.get(m) ?? 1e18)) { S.set(m, t); z.set(m, n); H.daj(t + hv(m), m); } } } if (k >= 0) { R = []; for (let n = k; n >= 0; n = z.get(n)) R.unshift([M.X[n], M.Z[n]]); } }
    if (R && c[3] < 60) { let l = 0; for (let i = 1; i < R.length; i++) l += Math.hypot(R[i][0] - R[i - 1][0], R[i][1] - R[i - 1][1]); if (l > (rovno ? this.dc() * 2.5 + 500 : (kon - this.gs) * 2.5 + 700 + 2.5 * (Math.hypot(B.x - cx, B.z - cz) + this.odG))) R = null; } else R = null; if (rovno && !R) return this.planuj(false); if (R) this.stal = 0; const nahr = !R; if (!R && this.stal < 6 && !posl) return false; /* vedľajšie cesty sa ešte sťahujú */ if (!R) { R = []; for (let s = this.gs; s < kon; s += 20) { const b = this.bod(P, s); R.push([b.x, b.z]); } R.push([B.x, B.z]); }
    // začne presne tam, kde auto stojí; body blízko pri sebe sa vynechajú
    const V = [{ x: T.x, z: T.z, s: 0 }]; for (const [x, z] of R) { const b = V[V.length - 1], d = Math.hypot(x - b.x, z - b.z); if (d < 1.5 || (V.length === 1 && d < 14 && R.length > 1 && (x - T.x) * fx + (z - T.z) * fz < 0)) continue; V.push({ x, z, s: b.s + d }); } if (V.length < 2) { this.C = { P: V.concat({ x: T.x + fx, z: T.z + fz, s: 1 }), L: 1, posl, tu, nahr }; this.cs = 0; return true; }
    for (let i = 1; i < V.length - 1; i++) { const a = V[i - 1], b = V[i], c = V[i + 1], u = Math.abs(uhol(Math.atan2(c.x - b.x, c.z - b.z) - Math.atan2(b.x - a.x, b.z - a.z))), l = Math.min(b.s - a.s, c.s - b.s, u > 0.5 ? 12 : 200); b.v = Math.max(3, Math.sqrt(2.4 * l / 2 / Math.tan(Math.min(u, 3) / 2 + 1e-4))); } this.C = { P: V, L: V[V.length - 1].s, posl, tu, nahr }; this.cs = 0; this.pos = 0; return true;
  }
  /** vzdušná vzdialenosť k cieľu v metroch */
  dc() { const k = this.koncovy; return k && this.cielN ? Math.hypot(this.T.x - k[0], this.T.z - k[1]) : 1e9; }
  taxi(dt) {
    const T = this.T, stoj = () => { T.v = Math.max(0, T.v - 5 * dt); T.brz = true; }; if (this.ciel < 0 || !this.G) return stoj(); if ((!this.C || (this.C.L - this.cs < 350 && !this.C.posl && !this.C.tu)) && (this.tP -= dt) <= 0) { this.tP = 1; if (this.U.length && !this.planuj() && this.C && this.C.L - this.cs < 90) { /* podrobná cesta nenadväzuje: ďalej podľa hlavnej siete, inak by taxík ostal stáť */ this.stal = 6; if (!this.planuj()) this.C = null; } } if (!this.C) { this.stal += dt; return stoj(); }
    const C = this.C, zv = C.L - this.cs; if (C.tu && zv < 6) { const { P } = this.G; let i = P.findIndex((b) => b.tu && b.s > this.gs - 60); if (i > 0) { const R = [[P[i - 1].x, P[i - 1].z]]; for (; i < P.length && P[i].tu; i++) R.push([P[i].x, P[i].z]); this.gs = P[i - 1].s; this.C = null; const B = []; let l = 0; R.forEach(([x, z], k) => { if (k) l += Math.hypot(x - R[k - 1][0], z - R[k - 1][1]); B.push({ x, z, s: l }); }); this.tun = { P: B, s: 0, L: l }; this.zatmi('Tunel, ' + km(l)); return; } C.tu = 0; }
    if (this.stop && T.v < 0.3) { this.stop = 0; return this.vystup('Taxikár ti zastavil. Doplatok nechce, zvyšok cesty prepadol.'); }
    if (C.posl && zv < 2.5 && T.v < 1) return this.vystup(`Si v stanici <b>${this.h.esc(this.h.net.stations[this.ciel].name)}</b>.`);
    const l = this.nc && this.nc.na ? this.nc.l : null; let vm = Math.min(LRY[l ? l.c : 'minor'] || 11, 34) * (l ? 1.05 : 0.8); const br = 2.4, dos = T.v * T.v / (2 * br) + 25; for (let i = this.bod(C.P, this.cs).i + 1; i < C.P.length && C.P[i].s < this.cs + dos; i++) if (C.P[i].v) vm = Math.min(vm, Math.sqrt(C.P[i].v ** 2 + 2 * br * Math.max(0, C.P[i].s - this.cs - 3))); if (C.posl) vm = Math.min(vm, Math.sqrt(2 * br * Math.max(0.1, zv - 1.5)));
    // pred zavretým priecestím a za iným autom zastaví
    let gap = 1e9, vL = 0; this.pred = null; const pr = this.s.pred(T.k), fx = -Math.sin(T.a), fz = -Math.cos(T.a); for (let d = pr; d < Math.min(zv, dos + 20); d += 3) { const b = this.bod(C.P, this.cs + d), g = this.GR.find((q) => q.closed && this.s.naPriecesti(q, b.x, b.z, (q.off || 4.6) + 1.5)); if (g) { if (!this.s.naPriecesti(g, T.x + fx * pr, T.z + fz * pr, (g.off || 4.6) - 1)) gap = Math.max(0, d - pr - 2); break; } }
    if (!(this.ign > 0)) for (const c of this.B) { if (Math.abs(c.y - T.y) > 2.5) continue; const dx = c.x - T.x, dz = c.z - T.z, a = dx * fx + dz * fz, b = Math.abs(dx * fz - dz * fx), co = Math.cos(c.a - T.a); if (a < pr || a > 70 || b > (c.v > 0.5 ? 1.7 : 1.45) || (co < -0.3 && c.v > 0.5)) continue; const d = a - pr - this.s.pred(c.k); if (d < gap) { gap = Math.max(0, d - 1.5); this.pred = c; vL = Math.max(0, (c.v || 0) * co); } } else this.ign -= dt;
    if (gap < 200) vm = Math.min(vm, Math.sqrt(Math.max(0, vL * vL + 2 * 3 * (gap - 1.5 - (vL > 0.5 ? T.v * 0.9 : 0))))); if (this.stop) vm = 0; const v0 = T.v; T.v = Math.max(0, T.v + stred(vm - T.v, -6.5 * dt, 2.1 * dt)); T.brz = T.v < v0 - 0.8 * dt || T.v < 0.2; if (T.v < 0.3 && gap < 5 && !this.GR.some((g) => g.closed)) { if ((this.cak = (this.cak || 0) + dt) > 45) { this.cak = 0; this.ign = 5; } } else this.cak = 0;
    this.cs = Math.min(C.L, this.cs + T.v * dt); const b = this.bod(C.P, this.cs), n = this.bod(C.P, Math.min(C.L, this.cs + 3 + T.v * 0.18)), od = l ? (l.f.o ? (l.c === 'motorway' || l.c === 'trunk' ? 2 : 0) : PRUH[l.c] || 1.2) : 1.2; this.pos += (od - this.pos) * Math.min(1, dt * 0.8); const ex = n.x - T.x - b.tz * this.pos, ez = n.z - T.z + b.tx * this.pos, dl = Math.hypot(ex, ez), dd = T.v * dt; if (dl > 0.3 && T.v > 0.05) { T.a += stred(uhol(Math.atan2(-ex, -ez) - T.a), -1.6 * dt, 1.6 * dt) * 1; const X = b.x - b.tz * this.pos, Z = b.z + b.tx * this.pos, j = 1 - Math.exp(-dt * Math.min(5, 0.4 + T.v * 0.5)); T.x += -Math.sin(T.a) * dd; T.z += -Math.cos(T.a) * dd; T.x += (X - T.x) * j; T.z += (Z - T.z) * j; } T.ro += dd;
  }
  /** hráč vystúpi vedľa auta */
  vystup(t) { const p = this.h.peso(), T = this.T, m = this.s.vedla(T); this.s.koniec(); Object.assign(p, { x: m.x, y: m.y, z: m.z, oko: m.y, vy: 0, px: m.x, pz: m.z, tri: null, L: [], dk: 0.8, pa: T.a }); this.h.look.yaw = T.a; this.h.look.pitch = p.tretia ? -0.08 : 0; this.h.snd.dvere(1, 1); this.h.toast(t || (T.taxi ? 'Vystúpil si z taxíka.' : 'Vystúpil si z auta, ostane tu stáť.')); }
  von() { const T = this.T, { toast } = this.h; if (this.skace) return; if (this.tun) return toast('V tuneli sa zastaviť nedá.'); if (T.taxi && this.ciel >= 0 && T.v > 0.5) { this.stop = 1; return toast('Taxikár zastaví, len čo to pôjde.'); } if (Math.abs(T.v) > 0.6) return toast('Vystúpiť môžeš, až keď auto stojí.'); this.vystup(); }
  /** cesta sa preskočí a hráč je hneď v cieľovej stanici */
  async skoc() { if (this.skace || this.ciel < 0) return; this.skace = 1; const c = this.ciel, n = this.h.net.stations[c].name, { toast, esc } = this.h, t = this.tma.cloneNode(); t.className = 'mt-tma je'; t.textContent = 'Taxík ide do stanice ' + n + '…'; this.h.ui.append(t); await new Promise((r) => setTimeout(r, 450)); try { if (!this.uz) { this.s.koniec(0); await this.h.presun(c); toast(`Si v stanici <b>${esc(n)}</b>.`, 'ok'); } } catch (e) { toast('Stanicu sa nepodarilo načítať, skús to znova.', 'bad'); } finally { this.skace = 0; t.classList.remove('je'); setTimeout(() => t.remove(), 500); } }

  // ---------------------------------------------------------------- každý snímok
  krok(dt, f, r) {
    const T = this.T, p = this.h.peso(), { land } = this.h; dt = Math.min(dt, 0.1); if ((this.tB -= dt) <= 0) { this.tB = 0.25; this.okolie(); } const a0 = T.a;
    if (this.tun) this.tunel(dt, f); else if (!land.at(T.x - Math.sin(T.a) * (4 + T.v * 0.4), T.z - Math.cos(T.a) * (4 + T.v * 0.4)) || !land.at(T.x, T.z)) { T.v *= Math.exp(-dt * 6); this.nac = 1; } // krajina vpredu ešte nie je hotová
    else { this.nac = 0; if (this.okno || this.skace) f = r = 0; if (T.taxi) this.taxi(dt); else this.sofer(dt, f, r); if (this.uz) return; if (this.tT > 0) this.tT -= dt; else if (!this.tun && Math.abs(T.v) > 1 && (this.tV = (this.tV || 0) - dt) <= 0 && !T.taxi) { this.tV = 0.12; const P = this.vchod(); if (P) this.doTunela(P); } }
    if (!this.tun) this.naZem(dt); Object.assign(p, { x: T.x, y: T.y, z: T.z, oko: T.y, px: T.x, pz: T.z, vy: 0 });
    // kamera sa otáča s autom, po chvíli sa vráti za jeho chrbát
    const { look } = this.h; if (Math.abs(look.yaw - this.ly) + Math.abs(look.pitch - this.lp) > 1e-4) this.mys = 0; else this.mys += dt; look.yaw += uhol(T.a - a0); if (this.mys > 1.6 && Math.abs(T.v) > 1.5) { const j = Math.min(1, dt * 2.2); look.yaw += uhol(T.a - look.yaw) * j; look.pitch += ((this.tret ? -0.14 : -0.03) - look.pitch) * j; } this.ly = look.yaw; this.lp = look.pitch;
    if ((this.tM += dt) > 0.18) { this.tM = 0; this.vpred(); this.panel(); }
  }
  naZem(dt) {
    const T = this.T, B = this.s.DRUHY[T.k].l * 0.31, s = -Math.sin(T.a), k = -Math.cos(T.a), h = (a, b) => this.s.zem(T.x + s * a - k * b, T.z + k * a + s * b, T.y + 0.4, s, k) ?? T.y, A = h(B, -0.78), D = h(B, 0.78), E = h(-B, -0.78), F = h(-B, 0.78), j = this.zac ? 1 : 1 - Math.exp(-dt * 16); this.zac = 0; const Y = (A + D + E + F) / 4; T.y += (Y - T.y) * (Math.abs(Y - T.y) > 3 ? 1 : j); T.p += (stred(Math.atan2((A + D - E - F) / 2, 2 * B), -0.4, 0.4) - T.p) * j; T.r += (stred(Math.atan2((D + F - A - E) / 2, 1.56), -0.35, 0.35) - T.r) * j;
  }
  /** kadiaľ pôjde: mapa vpredu sa sťahuje vopred */
  vpred() {
    const T = this.T, W = [], dc = this.dc(); if (this.G) { const D = this.postup(); if (!T.taxi && !this.tun) {
      const bok = D > 25 || this.gs > this.G.L - 700 || dc < 1600; if (!bok) this.C = null; else if ((this.tP -= 0.18) <= 0) { this.tP = 2.5; if (this.U && this.U.length && !this.planuj()) this.C = null; } // po vedľajších cestách vedie podrobná mapa
      if (D > 130 && dc > 1200 && this.gs > 50) { if ((this.mimo += 0.18) > 4) this.znova(); } else this.mimo = Math.min(this.mimo, 0); } }
    if (!T.taxi && !this.tun) { if (this.m) { if (dc < (this.m.okruh || 60) && Math.abs(T.v) < 0.5 && !this.dosiel) { this.dosiel = 1; if (this.m.prichod) this.m.prichod(this.stav(), this); if (this.uz) return; } } else if (this.G && dc < 60) { this.h.toast(`Si v cieli, stanica <b>${this.h.esc(this.cielN)}</b>. Zaparkuj a vystúp.`, 'ok'); this.zrusCiel(); } }
    for (let n = 0; n < 4500; n += 150) { if (this.G && this.gs + n < this.G.L) { const b = this.bod(this.G.P, this.gs + n); W.push([b.x, b.z, n]); } else if (!this.G) W.push([T.x - Math.sin(T.a) * n, T.z - Math.cos(T.a) * n, n]); } this.h.peso().way = W; }
  znova() { this.mimo = -10; const L = trasa(this.S, this.lz(this.T.x, this.T.z), this.lz(...this.koncovy)); if (L) this.postavTrasu(L); }
  zrusCiel() { this.G = this.C = this.koncovy = null; this.cielN = ''; this.ciel = -1; }

  // ---------------------------------------------------------------- pohľad
  kamera(cam) {
    const T = this.T, { look } = this.h, cp = Math.cos(look.pitch), fx = -Math.sin(look.yaw) * cp, fy = Math.sin(look.pitch), fz = -Math.cos(look.yaw) * cp; cam.rotation.order = 'YXZ'; cam.rotation.set(look.pitch, look.yaw, 0); if (!this.tret) { cam.position.set(T.x - Math.sin(T.a) * 0.7, T.y + 1.28 + T.p * 0.7, T.z - Math.cos(T.a) * 0.7); return; }
    const p = this.h.peso(), bod = (d) => [T.x - fx * d, T.y + 1.5 - fy * d + 0.1 * d, T.z - fz * d]; let m = this.dl; for (let d = 2.4; d < this.dl; d += 0.4) if (p.prekaza(...bod(d))) { m = Math.max(2.2, d - 0.4); break; } this.dk = m < this.dk ? m : this.dk + (m - this.dk) * 0.06; cam.position.set(...bod(this.dk));
  }
  pohlad() { this.tret = this.tret ? 0 : 1; this.h.toast(this.tret ? 'Pohľad na auto zvonku.' : 'Pohľad cez predné sklo.'); }
  priblizenie(k) { if (!this.tret) return false; this.dl = stred(this.dl * k, 4.5, 16); return true; }
  popis() { const T = this.T; if (this.skace) return ['', '']; return [this.m ? 'Taxík' : T.taxi ? 'Taxík' + (this.ciel >= 0 ? ' do stanice ' + this.h.net.stations[this.ciel].name : '') : 'Auto', this.tun ? '' : Math.abs(T.v) < 0.6 ? 'Vystúpiť' : T.taxi ? 'Zastaviť tu' : '']; }
  panel() {
    const T = this.T, R = this.nc && this.nc.na ? this.nc.l : null, hl = this.G ? this.bod(this.G.P, this.gs) : null, B = this.hud.children, v = Math.round(Math.abs(T.v) * 3.6) + ' km/h'; if (B[1].textContent !== v) B[1].textContent = v; const t = this.nac ? 'Pripravuje sa cesta…' : this.G ? 'cieľ ' + km(!T.taxi && this.C && this.C.posl ? this.C.L : Math.max(0, this.G.L - this.gs)) : ''; if (B[2].textContent !== t) B[2].textContent = t; this.kresli(R, hl);
    if (this.okno || this.skace) return this.h.volby.ukaz('auto', null); const s = this.h.esc(this.cielN), O = this.G && this.G.O.find((q) => q.s > this.gs + 12), O1 = O && O.s - this.gs, tx = !this.G ? '' : this.C ? 'Choď po modrej čiare na mape vpravo.' : O ? `O ${km(O1)} ${O.t}.` : 'Choď rovno až do cieľa.';
    if (this.m) return this.h.volby.ukaz('auto', { nadpis: 'Taxík', pod: s, text: [this.m.text ? this.h.esc(typeof this.m.text === 'function' ? this.m.text(this) : this.m.text) : '', s ? tx : ''].filter(Boolean).join(' '), volby: [] });
    const ra = { t: 'Rádio', f: () => this.h.radio() };
    this.h.volby.ukaz('auto', T.taxi ? { nadpis: 'Taxík', pod: s, text: s ? (this.C || this.tun ? (this.tun ? 'Ideme tunelom.' : `Pohodlne sa usaď, rozhliadať sa môžeš ${this.h.touch ? 'potiahnutím prsta' : 'myšou'}.`) : 'Taxikár hľadá najlepšiu cestu.') : 'Povedz taxikárovi, kam chceš ísť.', volby: s ? [{ t: 'Preskočiť cestu', main: 1, f: () => this.skoc() }, { t: 'Zastaviť tu', f: () => this.von() }, ra] : [{ t: 'Vybrať stanicu', main: 1, f: () => this.kam() }, { t: 'Vystúpiť', f: () => this.von() }, ra] } : { nadpis: s ? 'Navigácia' : 'Auto', pod: s, text: s ? tx : 'Môžeš jazdiť voľne, alebo si vyber stanicu a navigácia ťa k nej dovedie.', volby: s ? [{ t: 'Zmeniť cieľ', f: () => this.kam() }, { t: 'Zrušiť cieľ', f: () => this.zrusCiel() }, ra] : [{ t: 'Vybrať cieľ', main: 1, f: () => this.kam() }, ra] });
  }
  /** kruhová mapa okolo auta, smer jazdy je hore */
  kresli() {
    const g = this.g, T = this.T, W = 336, m = Math.abs(T.v) > 18 ? 0.3 : 0.55, R = W / 2 / m + 20; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#1a2018'; g.fillRect(0, 0, W, W); const c = Math.cos(T.a), s = Math.sin(T.a); g.setTransform(c * m, s * m, -s * m, c * m, W / 2, W * 0.6); g.lineJoin = g.lineCap = 'round'; const X = T.x, Z = T.z;
    for (const l of this.U || []) { const f = l.f; if (f.x1 < X - R || f.x0 > X + R || f.z1 < Z - R || f.z0 > Z + R) continue; const k = KL.indexOf(l.c); g.strokeStyle = k < 0 ? '#5a6155' : k < 3 ? '#e0c074' : '#a9ad9c'; g.lineWidth = (k < 0 ? 3 : k < 3 ? 7 : 5) / m; g.beginPath(); for (let i = 0; i < l.n; i++) g.lineTo(l.g[2 * i] - X, l.g[2 * i + 1] - Z); g.stroke(); }
    const ciara = (P, od, po) => { g.strokeStyle = '#4db2ff'; g.lineWidth = 8 / m; g.beginPath(); const a = this.bod(P, od); g.lineTo(a.x - X, a.z - Z); for (let i = a.i + 1; i < P.length && P[i].s < po; i++) g.lineTo(P[i].x - X, P[i].z - Z); const b = this.bod(P, po); g.lineTo(b.x - X, b.z - Z); g.stroke(); }; if (this.C) ciara(this.C.P, this.cs, this.C.L); else if (this.G) ciara(this.G.P, this.gs, this.gs + 1200);
    if (this.koncovy && this.cielN) { g.fillStyle = '#ff6a3d'; g.beginPath(); g.arc(this.koncovy[0] - X, this.koncovy[1] - Z, 9 / m, 0, 7); g.fill(); } g.setTransform(1, 0, 0, 1, W / 2, W * 0.6); g.fillStyle = '#fff'; g.strokeStyle = '#12160f'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, -16); g.lineTo(11, 13); g.lineTo(0, 7); g.lineTo(-11, 13); g.closePath(); g.fill(); g.stroke();
  }
}
window.MYTN_AUTO = { Jazda, trasa, siet, miestne };
