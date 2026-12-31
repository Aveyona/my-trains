// Taxík na zavolanie: chodec aj cestujúci si v stanici cez telefón vyberie cieľ, vidí cenu a taxík po neho príde po ceste. Platí sa až pri nastúpení (akcia taxi, includes/auto.php),
// zrušenie, odchod z miesta ani taxík, ktorý sa nedočkal, preto nič nestoja. Samotnú jazdu robí src/auto.js, auto pri stanici src/sofer.js.
import { stanicePri, smerom } from './cestujuci-online.js';

const DOLET = 400, CAKA = 240, IDE = 90, PRI = 3.2, ZLTA = 0xf2c21c; // ako ďaleko smie hráč odísť (m), koľko taxík čaká (s), najviac koľko ide (s), kedy je hráč pri dverách (m)
const bez = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''), eura = (n) => n.toLocaleString('sk') + ' €', km = (m) => (m < 950 ? Math.max(10, Math.round(m / 10) * 10) + ' m' : (m / 1000).toFixed(m < 9950 ? 1 : 0).replace('.', ',') + ' km');
const CSS = '.mt-taxi input{width:100%;box-sizing:border-box;min-height:44px;margin:8px 0;padding:6px 12px;font-size:16px;border-radius:8px;border:1px solid rgba(255,255,255,.3);background:#0c0f0a;color:#f4f1e8}.mt-taxi .te{min-height:120px}.mt-taxi dl{margin:6px 0}.mt-taxi dl div{display:flex;justify-content:space-between;gap:12px;padding:8px 2px;border-top:1px solid rgba(255,255,255,.12)}.mt-taxi dt{color:#c3cbb9}.mt-taxi dd{margin:0;font-weight:600;font-variant-numeric:tabular-nums}#mytn-app .mt-taxi button[disabled]{opacity:.5}@media(max-height:480px){.mt-taxi dl{display:flex;gap:8px 20px;flex-wrap:wrap}.mt-taxi dl div{border:0;padding:2px;gap:8px}.mt-taxi .li>span{display:none}}';

export class TaxiTelefon {
  /** h = { S, app, net, look, cars, center, sofer, peso(), online(), uid, volby, toast, esc, touch, odomkni(), mysou(), zavriTelefon() } */
  constructor(h) {
    this.h = h; this.O = null; this.t = 0; this.v = null; const c = document.createElement('style'); c.textContent = CSS; document.head.append(c); const E = (this.el = document.createElement('div')); E.className = 'mt-odch mt-taxi'; E.hidden = true; E.setAttribute('role', 'dialog'); E.setAttribute('aria-label', 'Telefón: taxík'); h.app.append(E);
    E.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || b.disabled) return; if (b.dataset.i) this.potvrd(+b.dataset.i); else if (b.dataset.volaj !== undefined) this.volaj(this.v); else if (b.dataset.spat !== undefined) this.vyber(); else this.zavri(); });
    E.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Escape') this.zavri(); if (e.key === 'Enter' && e.target.matches('input')) { const b = E.querySelector('[data-i]'); if (b) b.click(); } });
    addEventListener('keydown', (e) => { if (E.hidden || e.code !== 'Escape') return; e.preventDefault(); e.stopImmediatePropagation(); this.zavri(); }, true);
  }
  get otvorene() { return !this.el.hidden; }
  meno(i) { return this.h.esc(this.h.net.stations[i].name); }
  /** číslo stanice, z ktorej sa dá volať, alebo −1 */
  tu() { const p = this.h.peso(); if (!this.h.S.run || !p.on || p.vo || p.auto || this.h.sofer.h.zamknute()) return -1; return stanicePri(this.h.net.stations, p.x, p.z)[0] ?? -1; }
  /** tlačidlo do panelu na stanici alebo null */
  tlacidlo() { return !this.O && this.tu() >= 0 ? { t: 'Zavolať taxík', f: () => this.vyber() } : null; }
  penize() { const o = this.h.online(); return (o && o.cfg.profil && o.cfg.profil.peniaze) || 0; }

  // ---------------------------------------------------------------- telefón
  vyber() {
    const { h } = this, z = this.tu(); if (z < 0) return h.toast('Taxík si zavoláš v stanici.'); if (this.O) return h.toast('Taxík už máš objednaný.'); if (!this.miesto()) return h.toast('Pri tejto stanici nie je cesta, na ktorú by taxík prišiel.', 'bad'); h.zavriTelefon(); this.z = z; this.v = null;
    this.ram('Kam ťa odvezieme?', '<input type="search" placeholder="Hľadaj stanicu" aria-label="Hľadaj stanicu" autocomplete="off"><div class="te"></div>'); const S = h.net.stations, a = S[z], inp = this.el.querySelector('input'), te = this.el.querySelector('.te'), L = S.map((s, i) => ({ s, i, d: Math.hypot(s.x - a.x, s.z - a.z), b: bez(s.name || '') })).filter((q) => q.i !== z && q.s.name && q.s.x < 5e6 && q.d > 400).sort((p, q) => p.d - q.d);
    const kresli = () => { const t = bez(inp.value.trim()), M = L.filter((q) => (t ? q.b.includes(t) : !q.s.halt)).sort((p, q) => (t ? q.b.startsWith(t) - p.b.startsWith(t) : 0) || p.d - q.d).slice(0, 30); te.innerHTML = M.length ? M.map((q) => `<button type="button" class="od" data-i="${q.i}"><span><b>${h.esc(q.s.name)}</b><small>${km(q.d)} vzdušnou čiarou</small></span>${h.uid ? `<em>${eura(h.sofer.cena(z, q.i))}</em>` : ''}</button>`).join('') : '<p>Taká stanica tu nie je.</p>'; }; inp.oninput = kresli; kresli(); if (!h.touch) inp.focus();
  }
  potvrd(i) {
    const { h } = this, eur = h.sofer.cena(this.z, i), u = this.penize(), malo = !!h.uid && u < eur; this.v = i;
    this.ram('Taxík do stanice', `<div class="li"><small>${this.meno(this.z)}</small><b>${this.meno(i)}</b><span>Taxík príde k ceste pri tebe.</span></div>${h.uid ? `<dl><div><dt>Cena jazdy</dt><dd>${eura(eur)}</dd></div><div><dt>Na účte máš</dt><dd>${eura(u)}</dd></div>${malo ? '' : `<div><dt>Ostane ti</dt><dd>${eura(u - eur)}</dd></div>`}</dl>` : ''}<p>${malo ? `Na túto jazdu ti chýba ${eura(eur - u)}. Vyber si bližšiu stanicu.` : 'Zaplatíš až pri nastúpení. Kým nenastúpiš, objednávku môžeš zrušiť zadarmo.'}</p><div class="tl"><button type="button" class="main" data-volaj${malo ? ' disabled' : ''}>Zavolať taxík${h.uid ? ' za ' + eura(eur) : ''}</button><button type="button" data-spat>Iná stanica</button></div>`);
  }
  ram(n, H) { const D = new Date(); this.el.innerHTML = `<div class="st"><span>${D.getHours()}:${String(D.getMinutes()).padStart(2, '0')}</span><span>Taxík</span></div><div class="hl"><h3>${n}</h3><button type="button" data-x>Zavrieť</button></div>${H}`; this.el.hidden = false; this.h.odomkni(); this.t = 0; }
  zavri() { if (this.el.hidden) return; this.el.hidden = true; this.el.innerHTML = ''; this.t = 0; this.h.mysou(); }

  // ---------------------------------------------------------------- príchod
  /** miesto na ceste, kam taxík príde: najbližšie k hráčovi */
  miesto() { const p = this.h.peso(); return this.h.cars.naCeste(p.x, p.z, 260, (l) => !l.kr && l.c !== 'motorway' && l.c !== 'trunk' && l.len > 15); }
  volaj(st) {
    const { h } = this, p = h.peso(), w = this.miesto(), z = this.tu(); if (this.O || !w || z !== this.z || st === null) { this.zavri(); return h.toast('Odtiaľto taxík nezavoláš, vráť sa do stanice.', 'bad'); } this.zavri();
    const O = (this.O = { z, st, eur: h.sofer.cena(z, st), k: Date.now().toString(36) + Math.random().toString(36).slice(2, 8), w, t: 0, skus: 0, faza: 'ide' }), c = h.sofer.stoja().filter((q) => q.taxi && Math.hypot(q.x - p.x, q.z - p.z) < 45).sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z))[0];
    if (c) { this.stoji(c); O.cudzi = 1; return; } h.toast('<b>Dispečing:</b> Taxík vyráža, o chvíľu je pri vás.', 'ok');
  }
  /** pošle taxík po ceste z niektorej strany; keď sa to nedá, skúsi to o chvíľu znova */
  posli() {
    const O = this.O, { h } = this, { l, s } = O.w; if (!h.cars.lines.includes(l)) { const w = this.miesto(); if (w) O.w = w; return; } for (const d of O.skus % 2 ? [-1, 1] : [1, -1]) { const q = h.cars.prid(5, l, s, d, (Math.random() * 2 ** 31) | 0, h.center, { min: 120, max: 340, vidno: 90, V: { k: 5, c: ZLTA }, f: (a) => { a.dead = true; if (this.O === O && O.faza === 'ide') this.zastav(a); } }); if (q) { O.auto = q; h.sofer.prich = q; return; } } O.skus++;
  }
  /** taxík dorazil a zíde ku kraju cesty; a = kde je teraz, bez neho sa postaví rovno na miesto */
  zastav(a) {
    const O = this.O, { sofer } = this.h, w = O.w, c = { taxi: 1, k: 5, c: ZLTA, X: a ? a.x : w.x, Z: a ? a.z : w.z, n: 0, off: true, ro: a ? a.ro : 0 }; sofer.prich = null; sofer.poloz(c); if (c.y === undefined) { const y = sofer.zem(c.X, c.Z, 1e9, 0, 1); if (!a && y === null) return; Object.assign(c, a ? { x: a.x, z: a.z, a: a.a, y: a.y } : { x: w.x, z: w.z, a: Math.atan2(-w.tx, -w.tz), y }); }
    if (a) { O.K = { u: 0, x0: a.x, z0: a.z, a0: a.a, x: c.x, z: c.z, a: c.a, y0: a.y, y: c.y }; Object.assign(c, { x: a.x, z: a.z, a: a.a, y: a.y }); } sofer.nechane.push(c); this.stoji(c);
  }
  stoji(c) { const O = this.O; O.c = c; O.faza = 'caka'; O.t = 0; O.auto = null; c.obj = { z: O.z, st: O.st, k: O.k }; this.t = 0; this.h.toast('<b>Taxikár:</b> Dobrý deň, som pri stanici a čakám na vás.', 'ok'); }
  /** objednávka sa skončila bez jazdy; nič sa neplatilo */
  zrus(t, k = '') { const O = this.O, { sofer } = this.h; if (!O) return; this.O = null; this.t = 0; sofer.prich = null; if (O.auto) O.auto.dead = true; if (O.c) { delete O.c.obj; if (!O.cudzi) sofer.nechane = sofer.nechane.filter((q) => q !== O.c); } if (t) this.h.toast(t, k); this.h.volby.ukaz('taxitel', null); }
  /** hráč sa postaví k zadným dverám taxíka */
  kTaxiku() { const O = this.O, p = this.h.peso(); if (!O || !O.c || p.vo || p.auto) return; const m = this.h.sofer.vedla(O.c); Object.assign(p, { x: m.x, y: m.y, z: m.z, oko: m.y, vy: 0, px: m.x, pz: m.z, tri: null }); this.h.look.yaw = Math.atan2(-(O.c.x - m.x), -(O.c.z - m.z)); this.t = 0; }
  nastup() { const O = this.O, p = this.h.peso(); if (!O || !O.c || p.vo || p.auto) return; this.h.sofer.sadni({ c: O.c }); }

  // ---------------------------------------------------------------- priebeh
  krok(dt) {
    const { h } = this, { S, volby } = h, O = this.O, p = h.peso(); if (!S.run) { if (O) this.zrus(''); if (this.otvorene) this.zavri(); if (this.bol) { this.bol = 0; volby.ukaz('taxitel', null); volby.ukaz('taxin', null); } return; }
    if (O && O.K) { const K = O.K, c = O.c, u = Math.min(1, (K.u += dt / 1.8)), f = u * u * (3 - 2 * u); c.x = K.x0 + (K.x - K.x0) * f; c.z = K.z0 + (K.z - K.z0) * f; c.y = K.y0 + (K.y - K.y0) * f; const da = Math.atan2(Math.sin(K.a - K.a0), Math.cos(K.a - K.a0)); c.a = K.a0 + da * f; c.ro = (c.ro || 0) + dt * 2 * (1 - u); if (u >= 1) { O.K = null; h.sofer.sklon(c); } }
    if (O) O.t += dt; if ((this.t -= dt) > 0) return; this.t = 0.3; this.bol = 1; if (this.otvorene && this.tu() < 0) this.zavri();
    if (O) {
      if (p.auto) { this.O = null; h.sofer.prich = null; if (O.auto) O.auto.dead = true; if (p.auto.T.obj !== undefined || !O.c) { /* sedí v objednanom alebo inom aute */ } if (O.c) delete O.c.obj; volby.ukaz('taxitel', null); return; }
      if (p.vo || !p.on) return this.zrus('Taxík je zrušený, nič si nezaplatil.'); const m = O.c || O.w, d = Math.hypot(m.x - p.x, m.z - p.z); if (d > DOLET) return this.zrus('Odišiel si ďaleko od taxíka. Objednávka je zrušená, nič si nezaplatil.');
      if (O.faza === 'ide') { if (O.auto && O.auto.dead) O.auto = h.sofer.prich = null; if (!O.auto && O.t > 2) { if (O.t < 20) this.posli(); else this.zastav(null); } else if (O.auto && O.t > IDE) { O.auto.dead = true; O.auto = null; this.zastav(null); } if (O.t > IDE * 1.5 && O.faza === 'ide') return this.zrus('Taxík sa k stanici nedostal. Nič si nezaplatil, skús to znova.', 'bad'); }
      else if (O.t > CAKA) return this.zrus('Taxík sa nedočkal a odišiel. Nič si nezaplatil.', 'bad');
      const zr = { t: 'Zrušiť taxík', f: () => this.zrus('Taxík je zrušený, nič si nezaplatil.') }, N = { nadpis: 'Taxík', pod: `${this.meno(O.st)}${h.uid ? ', ' + eura(O.eur) : ''}` }, D = O.c ? Math.hypot(O.c.x - p.x, O.c.z - p.z) : 0, kde = smerom(h.look.yaw, m.x - p.x, m.z - p.z);
      volby.ukaz('taxitel', O.faza === 'ide' ? { ...N, text: `<b>Teraz:</b> Počkaj, taxík príde na cestu ${km(d)} ${kde}.`, volby: [zr] } : { ...N, text: D < PRI + 1 ? '<b>Teraz:</b> Nastúp do taxíka.' : `<b>Teraz:</b> Taxík čaká ${km(D)} ${kde}.${O.t > CAKA - 60 ? ' O chvíľu odíde.' : ''}`, volby: [D < PRI + 1 ? { t: 'Nastúpiť', main: 1, f: () => this.nastup() } : { t: 'Ísť k taxíku', main: 1, f: () => this.kTaxiku() }, zr] }); volby.ukaz('taxin', null); return;
    }
    const b = !S.cest && !this.otvorene && !(h.online() && h.online().cp) && this.tlacidlo(); volby.ukaz('taxin', b ? { nadpis: 'Telefón', pod: this.meno(this.tu()), text: '', volby: [b] } : null); // cestujúci má tlačidlo vo svojom paneli
  }
}
