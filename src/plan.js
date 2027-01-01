// Koľajový plán stanice na mape: koľaje narovnané podľa hlavnej koľaje, vlaky, návestidlá, postavené cesty a výhybky.
// Výpravca výhybku prestaví ťuknutím; ťuknutím na dve koľaje postaví celú vlakovú cestu (src/riad-cesta.js).
import { Net } from './net.js';
import { teraz } from './hodiny.js';
import { PULT_F, druhPultu } from './pult-schema.js';
import { GVD_ZAM } from './pult-navod.js';
import { Prednost } from './riad-prednost.js';
import { TrasaVlaku } from './riad-vlak.js';
import { Cesty, hrany, najdi, najdiKolaj, polohy, sledVlaku } from './riad-cesta.js';
const R = 1500, BOK = 130, F = '"Segoe UI", system-ui, sans-serif';
/** koľaje, na ktorých stoja odstavené vlaky (assets/odstavene.json); automatický vlak sa cez ne poslať nedá */
const ODST = new Set(), nacitajOdst = () => { const u = window.MYTN_CONFIG && window.MYTN_CONFIG.odstavene; if (u && !nacitajOdst.p) nacitajOdst.p = fetch(u).then((r) => r.json()).then((d) => { for (const q of d.s) ODST.add(q[0]); }).catch(() => { nacitajOdst.p = null; }); };

export class PlanStanice {
  /** o = Online */
  constructor(o) {
    nacitajOdst(); this.o = o; this.prednost = new Prednost(this); this.trasa = new TrasaVlaku(o); this.st = -1; this.od = this.nav = null; this.vl = this.ma = 0; this.LK = new Map(); this.cesty = new Cesty({ links: () => this.LK, plati: (k) => { const c = o.kol.vyh.get(k), l = this.LK.get(k); return l && l.some((q) => q >> 1 === c) ? c : l ? l[0] >> 1 : c; }, posli: (k, c) => o.kol.prestavVyh(k, c), vlaky: () => this.vlaky(), zmena: () => { this.strazca(); this.lista(); this.kresli(); }, hlas: (t, zle) => o.h.toast(o.h.esc(t), zle ? 'bad' : '') });
  }
  /** kým je plán otvorený alebo niečo postavené, beží vlastný takt; inak nič */
  strazca() { const treba = this.otvoreny || this.cesty.nieco; if (treba && !this.tk) { let n = 0; this.tk = setInterval(() => { this.cesty.krok(); this.prednost.krok(); if (++n % this.prednost.takt === 0 && this.otvoreny && this.dis) this.o.kol.stanica(this.st); if (n % 5 === 0 && this.otvoreny) { this.lista(); this.kresli(); } this.strazca(); }, 200); } else if (!treba && this.tk) { clearInterval(this.tk); this.tk = 0; } }
  /** server: stanicu st riadi hráč kto */
  vedie(st, kto) { if (st !== this.st || !this.otvoreny || this.prednost.pusta) return; if (this.ma && kto === this.o.cfg.id) this.prednost.prevzata(); this.ma = kto && kto !== this.o.cfg.id ? kto : 0; this.lista(); this.popis(); }
  /** server zmenil koľaj niektorému vlaku */
  zmenaKolaje() { this.vC = null; if (this.otvoreny) { this.lista(); this.kresli(); } }
  /** smie tento hráč v otvorenej stanici stavať cesty */
  get smie() { return this.dis && !this.ma && !this.prednost.cudzia; }
  get dis() { return this.o.rezim === 'dispecer'; }
  /** vlaky v okolí stanice s pridelenou cestou: hráči zo servera a automatické podľa poriadku; výsledok platí pol sekundy */
  vlaky() {
    const t = teraz(); if (this.vC && t - this.vC.t < 500) return this.vC.V; const { kol, graf } = this.o, V = []; for (const [id, q] of kol.vsetky) V.push({ kto: kol.kto(id), z: q.z, hrac: 1 });
    this.AV = []; if (graf && this.D) { const Z = this.o.zabrate(), s = this.D.N.raw; for (const T of graf.dnes(t)) { if (Z.has(T.id)) continue; const p = graf.poloha(T, t); if (!p || p.havaria || Math.abs(p.x - s.lon) > 0.07 || Math.abs(p.y - s.lat) > 0.05) continue; const q = sledVlaku(graf, T, p, t, kol.obch.mam.get(T.id)); if (q) V.push({ kto: 'vlak ' + T.cislo, z: hrany(q.K, q.od, q.po) }); this.AV.push({ T, p, q }); } }
    this.vC = { t, V }; return V;
  }
  get otvoreny() { return this.st >= 0; }
  async otvor(st) {
    const { h } = this.o; if (!this.el) this.html(); this.st = st; this.el.hidden = false; this.D = this.vC = this.od = this.nav = null; this.vl = this.ma = 0; this.prednost.zrus(); this.PL = []; this.o.kol.stanica(this.dis ? st : -1); this.x = 0; this.z = this.cv.clientWidth < 600 ? 2.2 : 1; this.y = 0; this.SG = []; this.strazca(); this.lista(); this.q('b').textContent = this.o.meno(st); this.q('i').textContent = 'Načítavam koľaje…'; this.kresli();
    const N = new Net(h.net.idx, h.net.base, h.net.ver), my = this.N = N; N.setOrigin(N.stations[st]); try { await N.load(0, 0, R + 200, (E, d) => { if (this.N === my) { this.SG.push(...(d.sg || [])); this.PL.push(...(d.pl || [])); } }); } catch (e) { /* zobrazí sa, čo je načítané */ } if (this.N !== my || this.st !== st) return; this.D = this.narovnaj(N, st); this.vC = null; for (const [k, l] of N.links) if (l.length > 1) this.LK.set(k, l); this.q('i').textContent = this.D ? '' : 'Koľaje tejto stanice sa nenačítali. Skús to o chvíľu znova.'; this.lista(); this.popis(); this.kresli();
  }
  /** späť na mapu; postavené cesty platia ďalej */
  skry() { if (this.st >= 0 && this.dis) this.o.kol.stanica(-1); this.prednost.zrus(); this.vl = this.ma = 0; this.st = -1; this.N = this.D = this.vC = this.od = this.nav = null; if (this.el) this.el.hidden = true; this.strazca(); }
  /** mapa sa zatvára: výpravca končí a výhybky sa vrátia automatike */
  zavri() { this.trasa.rezim(false); this.skry(); if (this.cesty.nieco) this.cesty.koniec(); }
  q(s) { return this.el.querySelector(s); }
  html() {
    const el = this.el = document.createElement('div'); el.className = 'mt-plan'; el.innerHTML = '<div class="ph"><span>Koľajový plán: <b></b></span><button>Späť na mapu</button></div><canvas></canvas><div class="pc" aria-live="polite"></div><div class="pl"><i></i><span><u style="background:#35e05a"></u>postavená cesta</span><span><u style="background:#ff3b30"></u>obsadená koľaj</span><span><u style="background:#ffffff"></u>kam vedie výhybka</span><span><u style="background:#fff45c"></u>vybraná cesta</span></div>'; this.o.O('bok').parentNode.append(el); this.cv = this.q('canvas'); this.q('button').onclick = () => { this.skry(); this.o.kresli(); };
    this.q('.pc').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.p === 'postav') this.postav(); else if (b.dataset.p === 'nic') { this.od = this.nav = null; this.vl = 0; this.lista(); this.kresli(); } else if (b.dataset.p === 'spat') { this.o.kol.presmeruj(this.vl, null); } else if (b.dataset.p === 'zrus') this.cesty.zrus(+b.dataset.id); });
    const c = this.cv, P = new Map(); let tah = 0; const zoom = (k, X) => { const w = c.clientWidth / 2, z = Math.max(1, Math.min(12, this.z * k)); this.x = X - w - (X - w - this.x) * z / this.z; this.z = z; };
    c.addEventListener('pointerdown', (e) => { if (!P.size) tah = 0; P.set(e.pointerId, [e.clientX, e.clientY]); c.setPointerCapture(e.pointerId); });
    c.addEventListener('pointermove', (e) => { const p = P.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1], I = [...P].find(([k]) => k !== e.pointerId); if (I) { const q = I[1], a = Math.hypot(p[0] - q[0], p[1] - q[1]), b = Math.hypot(e.clientX - q[0], e.clientY - q[1]); zoom(b / Math.max(20, a), (e.clientX + q[0]) / 2 - c.getBoundingClientRect().left); this.x += dx / 2; this.y += dy / 2; tah = 99; } else { tah += Math.hypot(dx, dy); if (tah > 7) { this.x += dx; this.y += dy; } } P.set(e.pointerId, [e.clientX, e.clientY]); if (tah > 7) this.kresli(); });
    const pusti = (e) => { const bol = P.delete(e.pointerId); if (bol && !P.size && tah <= 7 && e.type === 'pointerup') this.klik(e); }; c.addEventListener('pointerup', pusti); c.addEventListener('pointercancel', pusti);
    c.addEventListener('wheel', (e) => { e.preventDefault(); zoom(e.deltaY < 0 ? 1.25 : 0.8, e.clientX - c.getBoundingClientRect().left); this.kresli(); }, { passive: false });
  }
  /** os plánu = hlavná koľaj cez stanicu; každý bod koľají dostane vzdialenosť pozdĺž osi u a nabok v */
  narovnaj(N, st) {
    const on = N.stations[st].on.filter((q) => N.edges[q.e]); if (!on.length) return null; on.sort((a, b) => N.edges[b.e].main - N.edges[a.e].main); const z = on[0], cesta = (d) => { const P = []; let e = z.e, s = z.s, q = d, L = 0; for (let n = 0; n < 80 && L < R; n++) { const E = N.edges[e]; for (let k = 0; k <= Math.ceil((q > 0 ? E.len - s : s) / 12); k++) { const x = Math.max(0, Math.min(E.len, s + q * k * 12)), p = N.at(e, x); P.push([p.x, p.z]); } L += q > 0 ? E.len - s : s; const l = (N.links.get(e * 2 + (q > 0 ? 1 : 0)) || []).filter((k) => N.edges[k >> 1]); if (!l.length) break; const p = N.at(e, q > 0 ? E.len : 0), f = [p.tx * q, p.tz * q], sm = (k) => { const K = N.edges[k >> 1], u = N.at(k >> 1, k & 1 ? Math.max(0, K.len - 25) : Math.min(25, K.len)), dx = u.x - p.x, dz = u.z - p.z; return (dx * f[0] + dz * f[1]) / (Math.hypot(dx, dz) || 1) + K.main * 0.02; }; const k = l.sort((a, b) => sm(b) - sm(a))[0]; e = k >> 1; q = k & 1 ? -1 : 1; s = q > 0 ? 0 : N.edges[e].len; } return P; };
    const a = cesta(-1).reverse(), b = cesta(1), O = a.concat(b.slice(1)).filter((p, i, A) => !i || Math.hypot(p[0] - A[i - 1][0], p[1] - A[i - 1][1]) > 0.5); if (O.length < 3) return null; let i0 = a.length - 1; if (O[O.length - 1][0] < O[0][0]) { O.reverse(); i0 = O.length - 1 - i0; } const U = [0]; for (let i = 1; i < O.length; i++) U.push(U[i - 1] + Math.hypot(O[i][0] - O[i - 1][0], O[i][1] - O[i - 1][1])); const u0 = U[Math.max(0, Math.min(U.length - 1, i0))];
    const D = { N, O, U, u0, K: [], V: [] }; let lo = 0, hi = 0; for (const E of N.list) { const P = []; let blizko = false; const n = Math.max(1, Math.ceil(E.len / 20)); for (let k = 0; k <= n; k++) { const p = N.at(E.i, E.len * k / n), q = this.bod(D, p.x, p.z); P.push(q); if (q && Math.abs(q[1]) < BOK) { blizko = true; if (Math.abs(q[0]) < R * 0.6) { lo = Math.min(lo, q[1]); hi = Math.max(hi, q[1]); } } } if (blizko) D.K.push({ e: E.i, P }); }
    D.lo = lo; D.hi = hi; const moje = new Set(D.K.map((q) => q.e)); for (const [key, l] of N.links) { const e = key >> 1; if (l.length < 2 || !moje.has(e) || l.some((k) => !N.edges[k >> 1])) continue; const E = N.edges[e], p = N.at(e, key & 1 ? E.len : 0), q = this.bod(D, p.x, p.z); if (q) D.V.push({ key, l, q }); } this.mierka(D);
    D.G = this.SG.filter((g) => g[3] === 'm' && !g[4] && moje.has(g[0])).map((g) => { const p = N.at(g[0], N.zu(g[0], g[1])), q = this.bod(D, p.x, p.z), r = this.bod(D, p.x + p.tx * g[2] * 5, p.z + p.tz * g[2] * 5); return q && r && Math.abs(q[0]) < R ? { q, e: g[0], sm: r[0] > q[0] ? 1 : -1, ref: g[5] || '' } : null; }).filter(Boolean); return D;
  }
  /** schéma: zhlavia s mnohými výhybkami sa roztiahnu, dlhé koľaje skrátia a vzdialené vlečky pritiahnu */
  mierka(D) {
    const B = [...new Set(D.V.filter((v) => Math.abs(v.q[1]) < 45).map((v) => Math.round(v.q[0] / 4) * 4))].filter((u) => Math.abs(u) < R).sort((a, b) => a - b), K = [-R, ...B.filter((u) => Math.abs(u) < R - 1), R], X = [0]; for (let i = 1; i < K.length; i++) X.push(X[i - 1] + Math.sqrt(K[i] - K[i - 1]) * 2 + (K[i] - K[i - 1]) * 0.12); const s = X[X.length - 1]; D.MU = [K, X.map((x) => x / s * 2 - 1)];
    const V = D.K.flatMap((k) => k.P.filter((q) => q && Math.abs(q[0]) < R * 0.8).map((q) => this.nabok(q[1]))); D.lo = Math.min(-8, ...V); D.hi = Math.max(8, ...V);
  }
  nabok(v) { const a = Math.abs(v); return Math.sign(v) * (a < 30 ? a : 30 + (Math.min(a, 160) - 30) * 0.3); }
  pozdlz(D, u) { const [K, X] = D.MU, n = K.length - 1; if (u <= K[0]) return X[0] + (u - K[0]) / R; if (u >= K[n]) return X[n] + (u - K[n]) / R; let a = 0, b = n; while (b - a > 1) { const m = (a + b) >> 1; if (K[m] <= u) a = m; else b = m; } return X[a] + (X[b] - X[a]) * (u - K[a]) / (K[b] - K[a]); }
  bod(D, x, z) { const { O, U } = D; let m = 1e9, r = null; for (let i = 1; i < O.length; i++) { const [ax, az] = O[i - 1], dx = O[i][0] - ax, dz = O[i][1] - az, l = dx * dx + dz * dz, k = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / l)), ex = x - ax - dx * k, ez = z - az - dz * k, d = ex * ex + ez * ez; if (d < m) { m = d; if ((i === 1 && k === 0 || i === O.length - 1 && k === 1) && d > 400) { r = null; continue; } r = [U[i - 1] + Math.sqrt(l) * k - D.u0, Math.sqrt(d) * Math.sign(dx * ez - dz * ex)]; } } return r && Math.abs(r[1]) < BOK * 1.3 ? r : null; }
  /** na obrazovku */
  px(q) { const w = this.cv.clientWidth, h = this.cv.clientHeight, D = this.D, sy = Math.min(9, (h - Math.min(120, h * 0.34)) / Math.max(20, D.hi - D.lo)) * Math.min(2, Math.sqrt(this.z)); return [w / 2 + this.pozdlz(D, q[0]) * w / 2 * this.z + this.x, h / 2 + 10 + (this.nabok(q[1]) - (D.hi + D.lo) / 2) * sy + this.y]; }
  ciel(v) { const c = this.o.kol.vyh.get(v.key), i = v.l.findIndex((k) => k >> 1 === c); return i < 0 ? 0 : i; }
  popisHned() { this.trasa.rezim(); if (!this.dis) this.prednost.zrus(); if (this.otvoreny) this.o.kol.stanica(this.dis ? this.st : -1); if (!this.dis) { this.od = this.nav = null; this.vl = this.ma = 0; if (this.cesty.nieco) this.cesty.koniec(); } if (this.otvoreny) { this.popis(); this.lista(); } }
  popis() { const i = this.q('i'); if (!this.D) return; const kto = this.ma && this.o.hraci.find((q) => q.id === this.ma); i.textContent = this.ma ? `Túto stanicu práve riadi ${kto ? kto.meno : 'iný výpravca'}. Vyber si inú.` : this.dis ? 'Ťukni na výhybku a prestaví sa. Približuje koliesko alebo dva prsty.' : 'Výhybky prestavuje výpravca. Približuje koliesko alebo dva prsty.'; const p = this.dis && this.prednost.popis(); if (p) i.textContent = p; }
  /** názov koľaje podľa odchodového návestidla (S3 alebo L3 stojí pri tretej koľaji) */
  kolaj(e) { for (const g of this.D.G) { const m = g.e === e && /^[SL]c?(\d+[a-z]?)$/.exec(g.ref); if (m) return 'koľaj ' + m[1]; } const n = this.D.G.find((g) => g.e === e && g.ref); return n ? 'trať pri návestidle ' + n.ref : this.D.N.edges[e].main ? 'hlavná koľaj' : 'vedľajšia koľaj'; }
  /** riadok pod plánom: výber cesty, postavené cesty a čas do ich zrušenia */
  lista() {
    if (!this.el) return; const L = this.q('.pc'), e = this.o.h.esc, zost = (t) => { const s = Math.max(0, Math.ceil((t - teraz()) / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }; let H = ''; if (this.smie && this.D) {
      const v = this.vl && (this.AV || []).find((q) => q.T.id === this.vl); if (this.vl && !v) this.vl = 0; const zm = v && this.o.kol.obch.mam.get(this.vl);
      if (v && !this.nav) H = `<b>${e(v.T.cislo)}, ${e(v.T.z)} › ${e(v.T.ciel)}</b>${this.zam(v.T) ? `<span>${GVD_ZAM}</span>` : !this.o.kol.novy() ? '<span>Koľaj sa mu bude dať zmeniť, keď sa obnoví server premávky.</span>' : zm ? `<span>Pôjde po inej koľaji.</span>${zm.vyp ? '<button data-p="spat">Vrátiť na pôvodnú koľaj</button>' : ''}` : '<span>Ťukni na koľaj, po ktorej má prejsť stanicou.</span>'}<button data-p="nic">Zrušiť výber</button>`;
      else if (this.nav) H = `<b>${e(this.nav.popis)}</b>${this.nav.zle ? `<span class="zle">${e(this.nav.zle)}</span>` : '<button class="main" data-p="postav">Postaviť cestu</button>'}<button data-p="nic">Zrušiť výber</button>`; else if (this.od !== null) H = `<b>Začiatok: ${e(this.kolaj(this.od))}</b><span>Teraz ťukni na koľaj, kam má vlak ísť.</span><button data-p="nic">Zrušiť výber</button>`; else H = '<span>Celú cestu postavíš ťuknutím na koľaj, odkiaľ vlak ide, a potom na koľaj, kam má ísť. ' + (this.o.gvdZam ? 'Vlaku mimo grafikonu' : 'Automatickému vlaku') + ' zmeníš koľaj ťuknutím naň.</span>';
    } else if (this.dis && this.D) H = this.prednost.riadok(); if (this.dis && this.D && !this.ma) {
      for (const c of this.cesty.C) H += `<button class="cesta" data-p="zrus" data-id="${c.id}">${e(c.popis)}, ${c.vlak ? 'ide po nej vlak' : zost(c.do)} · Zrušiť</button>`;
    } if (H !== this.lH) { this.lH = H; L.innerHTML = H; L.hidden = !H; }
  }
  postav() { const n = this.nav; if (!n) return; if (n.r) { if (!this.o.kol.presmeruj(this.vl, n.r)) this.o.h.toast('Server premávky teraz neodpovedá, koľaj sa nedá zmeniť.', 'bad'); this.nav = null; this.o.h.snd.click(0.6); this.lista(); return this.kresli(); } if (!this.o.kol.spoj()) return this.o.h.toast('Server premávky teraz neodpovedá, cesta sa nedá postaviť.', 'bad'); this.vC = null; const zle = this.cesty.postav(n.z, n.popis); if (zle) { n.zle = zle; return this.lista(); } this.od = this.nav = null; this.o.h.snd.click(0.6); this.lista(); this.kresli(); }
  kresli() {
    if (!this.otvoreny) return; const c = this.cv, w = c.clientWidth, h = c.clientHeight, p = Math.min(2, devicePixelRatio), g = c.getContext('2d', { willReadFrequently: false }); if (c.width !== Math.round(w * p) || c.height !== Math.round(h * p)) { c.width = Math.round(w * p); c.height = Math.round(h * p); } g.setTransform(p, 0, 0, p, 0, 0); g.fillStyle = '#0a0d0c'; g.fillRect(0, 0, w, h); const D = this.D; if (!D) return; g.lineCap = g.lineJoin = 'round'; const stav = new Map(), VL = this.vlaky(), kolV = [...this.o.kol.obch.mam.values()].filter((q) => q.vyp);
    for (const c of this.cesty.C) for (const [e] of c.z) stav.set(e, '#35e05a'); for (const q of kolV) for (const [e] of q.nove) stav.set(e, '#35e05a'); for (const v of VL) for (const [e] of v.z) stav.set(e, v.hrac ? '#ff3b30' : '#d8352b'); if (this.nav) for (const [e] of this.nav.z) stav.set(e, this.nav.zle ? '#ff9d3b' : '#fff45c'); else if (this.od !== null) stav.set(this.od, '#fff45c');
    const ciara = (P, od = 0, po = 1e9) => { g.beginPath(); let d = false; P.forEach((q, i) => { if (!q || i < od || i > po) { d = false; return; } const [x, y] = this.px(q); if (d) g.lineTo(x, y); else g.moveTo(x, y); d = true; }); g.stroke(); };
    for (const k of D.K) { const s = stav.get(k.e); g.strokeStyle = s || (D.N.edges[k.e].main ? '#a3ada8' : '#6f7974'); g.lineWidth = s ? 5 : 3; ciara(k.P); }
    const H = new Map(D.K.map((k) => [k.e, k.P])); for (const v of D.V) { const k = v.l[this.ciel(v)], P = H.get(k >> 1); if (!P) continue; const n = P.length - 1, L = D.N.edges[k >> 1].len, m = Math.max(1, Math.round(Math.min(45, L) / L * n)); g.strokeStyle = '#ffffff'; g.lineWidth = 3; if (k & 1) ciara(P, n - m, n); else ciara(P, 0, m); }
    const r = Math.min(8, 4 + this.z * 1.2), box = [], text = (t, x, y, b, vzdy, f = 12) => { g.font = `700 ${f}px ` + F; const W = g.measureText(t).width / 2 + 6, o = [x - W, y - 10, x + W, y + 10]; if (!vzdy && box.some((q) => o[0] < q[2] && o[2] > q[0] && o[1] < q[3] && o[3] > q[1])) return; box.push(o); if (b) { g.fillStyle = b; g.beginPath(); g.roundRect(x - W, y - 10, 2 * W, 20, 6); g.fill(); } g.fillStyle = b ? '#fff' : '#aeb9a6'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x, y); };
    for (const v of D.V) { const [x, y] = this.px(v.q); const kt = this.cesty.kto(v.key); g.beginPath(); g.rect(x - r * 0.8, y - r * 0.8, r * 1.6, r * 1.6); g.fillStyle = kt === 'postavená cesta' ? '#35e05a' : kt ? '#ff3b30' : this.cesty.R.has(v.key) ? '#fff45c' : '#0a0d0c'; g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.stroke(); }
    for (const n of D.G) { const [x, y] = this.px(n.q), a = n.sm; g.fillStyle = '#e9ece6'; g.beginPath(); g.moveTo(x + 6 * a, y - 9); g.lineTo(x - 4 * a, y - 13); g.lineTo(x - 4 * a, y - 5); g.closePath(); g.fill(); if (n.ref) text(n.ref, x - 14 * a, y - 11, '', false, 11); }
    box.length = 0;
    // vlaky v skutočnej dĺžke na svojej koľaji
    const MEN = this.MEN = [], teleso = (B, t, f, id) => { const P = B.map((q) => this.bod(D, q[0], q[1])).filter((q) => q && Math.abs(q[0]) < R); if (!P.length) return; if (P.length > 1) { g.strokeStyle = '#0a0d0c'; g.lineWidth = 13; ciara(P); g.strokeStyle = f; g.lineWidth = 9; ciara(P); } const [x, y] = this.px(P[P.length >> 1]); if (P.length === 1) { g.fillStyle = f; g.fillRect(x - 14, y - 5, 28, 10); } MEN.push([t, x, y, id]); };
    for (const { T, p, q } of this.AV || []) { const B = []; if (!q) B.push([D.N.X(p.x * 1e7), D.N.Z(p.y * 1e7)]); for (let m = 0; q && m <= 8; m++) { let x = q.od + q.L * m / 8; for (const [e, d, l] of q.K) { if (x <= l) { const E = D.N.edges[e], k = Math.max(0, Math.min(1, x / Math.max(1, l))); if (E) { const u = D.N.at(e, (d > 0 ? k : 1 - k) * E.len); B.push([u.x, u.z]); } break; } x -= l; } } teleso(B, T.cislo, T.id === this.vl ? '#ffffff' : PULT_F[druhPultu(T)], T.id); }
    for (const q of this.o.hraci) teleso([[D.N.X(q.d.x * 1e7), D.N.Z(q.d.y * 1e7)]], q.id === this.o.cfg.id ? 'Ty' : q.meno, '#ffffff');
    for (const [, x, y] of MEN) box.push([x - 20, y - 7, x + 20, y + 7]); for (const [t, x, y] of MEN) { const ty = [y - 19, y + 19, y - 40, y + 40].find((v) => !box.some((q) => x + 28 > q[0] && x - 28 < q[2] && v + 10 > q[1] && v - 10 < q[3])) || y - 19; text(t, x, ty, '#0a0d0c', true); }
  }
  /** stojí pri koľaji e nástupište? */
  nastupiste(e) {
    const N = this.D.N, E = N.edges[e]; return this.PL.some((p) => { const P = N.pts(p.p); for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], m = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 10)); for (let q = 0; q < m; q++) { const x = a[0] + (b[0] - a[0]) * q / m, z = a[1] + (b[1] - a[1]) * q / m; for (let k = 1; k < E.n; k++) if (Net.segDist([0, 0, E.x[k - 1], E.z[k - 1], E.x[k], E.z[k]], x, z) < 4) return true; } } return false; });
  }
  /** vlak podľa grafikonu smie presmerovať len správca */
  zam(T) { return !!T && this.o.gvdZam && !T.vlastny; }
  /** vybranému automatickému vlaku navrhne cestu cez koľaj e */
  kolajVlaku(e) {
    const { h, kol } = this.o; if (e < 0) return; if (this.zam(this.o.graf && this.o.graf.vlak(this.vl))) return h.toast(GVD_ZAM, 'bad'); if (!kol.novy()) return h.toast('Automatickému vlaku sa koľaj bude dať zmeniť, keď sa obnoví server premávky.'); const V = this.vlaky(), v = this.AV.find((q) => q.T.id === this.vl); if (!v || !v.q) return; if (kol.obch.mam.get(this.vl)) return h.toast('Vlak už má zmenenú koľaj. Najprv ju vráť na pôvodnú.', 'bad');
    if (ODST.has(e)) return h.toast('Na tejto koľaji stojí odstavený vlak.', 'bad'); const ja = 'vlak ' + v.T.cislo, r = najdiKolaj(this.D.N, v.q, v.p.stoji, e, (x) => ODST.has(x) || V.some((w) => w.kto !== ja && w.z.some((q) => q[0] === x)) || this.cesty.C.some((c) => c.z.some((q) => q[0] === x))); if (typeof r === 'string') { this.nav = null; h.toast(h.esc(r), 'bad'); this.lista(); return this.kresli(); }
    const osobny = !['Pn', 'Sl'].includes(v.T.typ), tu = v.T.Z.findIndex((z, i) => z.st === this.st && i >= v.p.i), stoji = osobny && tu >= 0; this.nav = { r, z: r.nove, popis: `${v.T.cislo} › ${this.kolaj(e)}`, zle: stoji && !r.nove.some((q) => this.nastupiste(q[0])) ? 'Vlak tu berie cestujúcich a pri tejto koľaji nie je nástupište.' : '' }; this.lista(); this.kresli();
  }
  /** koľaj najbližšie k miestu na obrazovke */
  pri(X, Y, max) { let b = -1, m = max; for (const k of this.D.K) { let a = null; for (const q of k.P) { const c = q && this.px(q); if (a && c) { const dx = c[0] - a[0], dy = c[1] - a[1], t = Math.max(0, Math.min(1, ((X - a[0]) * dx + (Y - a[1]) * dy) / (dx * dx + dy * dy || 1))), d = Math.hypot(a[0] + dx * t - X, a[1] + dy * t - Y); if (d < m) { m = d; b = k.e; } } a = c; } } return b; }
  klik(e) {
    if (!this.D) return; const r = this.cv.getBoundingClientRect(), X = e.clientX - r.left, Y = e.clientY - r.top, prst = e.pointerType === 'touch'; let b = null, m = prst ? 22 : 13; for (const v of this.D.V) { const [x, y] = this.px(v.q), d = Math.hypot(x - X, y - Y); if (d < m) { m = d; b = v; } } const { h, kol } = this.o, k = b && this.od === null ? -1 : this.pri(X, Y, prst ? 26 : 16); if (!b && k < 0) return;
    if (!this.dis) return h.toast('Výhybky v stanici prestavuje výpravca. V menu Hrať vyber <b>Riadenie premávky</b>.'); if (this.ma) return h.toast('Túto stanicu práve riadi iný výpravca.', 'bad'); if (this.prednost.cudzia) return h.toast(h.esc(this.prednost.popis()), 'bad'); this.vC = null;
    if (this.od === null) { const v = (this.MEN || []).find(([, x, y, id]) => id && Math.abs(x - X) < (prst ? 30 : 24) && Math.abs(y - Y) < (prst ? 20 : 11)); if (v) { this.vl = this.vl === v[3] ? 0 : v[3]; this.nav = null; this.lista(); return this.kresli(); } }
    if (this.vl) return this.kolajVlaku(this.pri(X, Y, prst ? 26 : 16));
    if (k < 0) { if (!kol.spoj()) return h.toast('Server premávky teraz neodpovedá, výhybka sa nedá prestaviť.', 'bad'); const zle = this.cesty.prehod(b.key, b.l[(this.ciel(b) + 1) % b.l.length] >> 1); if (zle) h.toast(h.esc(zle), 'bad'); else h.snd.click(0.5); return; }
    if (this.od === null || this.od === k) { this.od = this.od === k ? null : k; this.nav = null; } else {
      const V = this.vlaky(), z = najdi(this.D.N, this.od, k, (q) => V.some((v) => v.z.some((w) => w[0] === q)) || this.cesty.C.some((c) => c.z.some((w) => w[0] === q))); if (!z) { this.od = k; this.nav = null; h.toast('Medzi týmito koľajami vlak bez zmeny smeru neprejde. Začiatok som presunul sem.', 'bad'); } else { const n = polohy(this.LK, z).length; this.nav = { z, popis: `${this.kolaj(this.od)} › ${this.kolaj(k)}`, n, zle: this.cesty.prekazka(z) }; }
    } this.lista(); this.kresli();
  }
}
