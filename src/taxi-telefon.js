// Taxík na zavolanie: hráč pešo vonku vytiahne telefón (kláves telefon, na dotyku okrúhle tlačidlo), vyberie cieľ, vidí cenu a taxík po neho príde na najbližšiu cestu. Platí sa až pri nastúpení (akcia taxi, includes/auto.php),
// zrušenie, odchod z miesta ani taxík, ktorý sa nedočkal, preto nič nestoja. Cieľ je stanica, letisko, Predný Choč po koniec cesty alebo vlastné miesto hráča. Samotnú jazdu robí src/auto.js, auto pri stanici src/sofer.js.
import { stanicePri, smerom } from './cestujuci-online.js';
import MIESTA from '../assets/taxi-miesta.json';

const DOLET = 400, CAKA = 240, IDE = 90, PRI = 3.2, CESTA = 900, ZLTA = 0xf2c21c; // ako ďaleko smie hráč odísť (m), koľko taxík čaká (s), najviac koľko ide (s), kedy je hráč pri dverách (m), ako ďaleko môže byť cesta (m)
const bez = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''), eura = (n) => n.toLocaleString('sk') + ' €', km = (m) => (m < 950 ? Math.max(10, Math.round(m / 10) * 10) + ' m' : (m / 1000).toFixed(m < 9950 ? 1 : 0).replace('.', ',') + ' km');
const CSS = '.mt-taxi input{width:100%;box-sizing:border-box;min-height:44px;margin:8px 0;padding:6px 12px;font-size:16px;border-radius:8px;border:1px solid rgba(255,255,255,.3);background:#0c0f0a;color:#f4f1e8}.mt-taxi .te{min-height:120px}.mt-taxi dl{margin:6px 0}.mt-taxi dl div{display:flex;justify-content:space-between;gap:12px;padding:8px 2px;border-top:1px solid rgba(255,255,255,.12)}.mt-taxi dt{color:#c3cbb9}.mt-taxi dd{margin:0;font-weight:600;font-variant-numeric:tabular-nums}#mytn-app .mt-taxi button[disabled]{opacity:.5}@media(max-height:480px){.mt-taxi dl{display:flex;gap:8px 20px;flex-wrap:wrap}.mt-taxi dl div{border:0;padding:2px;gap:8px}.mt-taxi .li>span{display:none}}' +
  '#mytn-app .mt-teltl{position:absolute;right:max(12px,env(safe-area-inset-right));bottom:132px;z-index:3;width:52px;height:52px;min-width:0;min-height:0;padding:0;border-radius:50%;border:1px solid rgba(255,255,255,.35);background:rgba(12,15,10,.82);color:#f4f1e8;touch-action:manipulation}#mytn-app .mt-teltl[hidden],.mt-inmenu .mt-teltl,.mt-nohud .mt-teltl{display:none}.mt-teltl svg{width:26px;height:26px;margin:auto;display:block;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}#mytn-app .mt-teltl kbd{position:absolute;right:-4px;bottom:-4px;margin:0}@media(pointer:coarse){#mytn-app .mt-teltl kbd{display:none}}';

export class TaxiTelefon {
  /** h = { S, app, net, look, cars, center, sofer, peso(), online(), uid, volby, toast, esc, touch, odomkni(), mysou(), telefon() = telefón cestujúceho alebo null, zavriTelefon(), uloha() = misia, ktorú treba dokončiť pešo alebo vlakom, vlak() = upozornenie, že tu ostane stáť vlak, naChoc(), klaves() } */
  constructor(h) {
    this.h = h; this.O = null; this.t = 0; this.v = null; this.moje = []; this.tM = 0; const c = document.createElement('style'); c.textContent = CSS; document.head.append(c); const E = (this.el = document.createElement('div')); E.className = 'mt-odch mt-taxi'; E.hidden = true; E.setAttribute('role', 'dialog'); E.setAttribute('aria-label', 'Telefón: taxík'); h.app.append(E);
    const B = (this.tl = document.createElement('button')); B.type = 'button'; B.className = 'mt-teltl'; B.hidden = true; B.setAttribute('aria-label', 'Telefón, zavolať taxík'); B.title = 'Telefón'; B.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM6 17h12M12 19.500h.1"/></svg><kbd></kbd>'; B.onclick = () => { B.blur(); this.vytiahni(); }; h.app.append(B);
    E.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || b.disabled) return; if (b.dataset.i) this.potvrd(this.L[+b.dataset.i]); else if (b.dataset.volaj !== undefined) this.volaj(this.v); else if (b.dataset.spat !== undefined) this.vyber(); else if (b.dataset.zid !== undefined) this.zid(); else this.zavri(); });
    E.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Escape') this.zavri(); if (e.key === 'Enter' && e.target.matches('input')) { const b = E.querySelector('[data-i]'); if (b) b.click(); } });
    addEventListener('keydown', (e) => { if (E.hidden || e.code !== 'Escape') return; e.preventDefault(); e.stopImmediatePropagation(); this.zavri(); }, true);
  }
  get otvorene() { return !this.el.hidden; }
  /** hráč je pešo vonku a má voľné ruky; vo vlaku, v aute ani pri riadení telefón nie je */
  vonku() { const p = this.h.peso(); return !!(this.h.S.run && p.on && !p.vo && !p.auto && !this.h.sofer.h.zamknute()); }
  mozno() { return this.vonku() && !this.h.uloha(); }
  /** číslo najbližšej stanice, ak je hráč pri nej, inak −1 */
  tu() { const p = this.h.peso(); return this.vonku() ? stanicePri(this.h.net.stations, p.x, p.z)[0] ?? -1 : -1; }
  /** kde hráč stojí: [lon, lat] */
  lz() { const r = this.h.net.raw, p = this.h.peso(); return [+(r.lon + p.x / r.kx).toFixed(5), +(r.lat - p.z / r.ky).toFixed(5)]; }
  xz(m) { return [this.h.net.X(m.lo * 1e7), this.h.net.Z(m.la * 1e7)]; }
  /** tlačidlo do panelu cestujúceho alebo null */
  tlacidlo() { return !this.O && this.mozno() ? { t: 'Zavolať taxík', f: () => this.vyber() } : null; }
  penize() { const o = this.h.online(); return (o && o.cfg.profil && o.cfg.profil.peniaze) || 0; }

  // ---------------------------------------------------------------- telefón
  /** kláves alebo okrúhle tlačidlo; true = hráč je vonku, takže kláves patrí telefónu */
  vytiahni() { if (this.otvorene) { this.zavri(); return true; } if (!this.vonku()) return false; const t = this.h.telefon(); if (t && !this.h.uloha()) { if (t.otv) t.zavri(); else t.ukaz(); } else this.vyber(); return true; }
  /** vlastné miesta hráča sa spýta servera, najviac raz za minútu */
  async nacitaj() { const { h } = this, o = h.online(), n = performance.now(); if (!h.uid || !o || (this.tM && n - this.tM < 6e4)) return; this.tM = n; try { const r = await o.api({ akcia: 'taximiesta' }); this.moje = Array.isArray(r.moje) ? r.moje : []; if (this.obnov && this.otvorene) this.obnov(); } catch { this.tM = 0; /* skúsi pri ďalšom otvorení */ } }
  vyber(znova = 0) {
    const { h } = this; if (this.hlada) return; if (!this.vonku()) return h.toast('Taxík si zavoláš, keď stojíš pešo vonku.'); if (h.uloha()) return h.toast('Počas misie taxík nezavoláš. Najprv ju dokonči.', 'bad'); if (this.O) return h.toast('Taxík už máš objednaný.'); h.zavriTelefon(); this.v = null; this.od = this.lz(); this.zM = this.h.peso(); this.zM = { x: this.zM.x, z: this.zM.z };
    if (!this.miesto() && !znova) return void this.pockaj();
    if (!this.miesto()) { const c = MIESTA.choc, [x, z] = this.xz(c), p = h.peso(), hore = Math.hypot(x - p.x, z - p.z) < 2600; return this.ram('Sem taxík nepríde', `<p>${hore ? 'Na Predný Choč nevedie cesta pre autá. Taxík ťa počká dole na konci cesty.' : 'V okolí nie je cesta, na ktorú by taxík prišiel. Prejdi bližšie k ceste a zavolaj znova.'}</p><div class="tl">${hore ? '<button type="button" class="main" data-zid>Zísť k ceste</button>' : ''}<button type="button" data-x>Zavrieť</button></div>`); }
    this.ram('Kam ťa odvezieme?', '<input type="search" placeholder="Hľadaj stanicu alebo miesto" aria-label="Hľadaj stanicu alebo miesto" autocomplete="off"><div class="te"></div>'); const inp = this.el.querySelector('input'), te = this.el.querySelector('.te');
    const kresli = () => {
      this.zoznam(); const t = bez(inp.value.trim()), r = (q) => `<button type="button" class="od" data-i="${this.L.indexOf(q)}"><span><b>${h.esc(q.n)}</b><small>${q.p ? `${h.esc(q.p)}, ${km(q.d)}` : km(q.d) + ' vzdušnou čiarou'}</small></span>${h.uid ? `<em>${eura(q.eur)}</em>` : ''}</button>`, sk = (n, A) => (A.length ? `<h4>${n}</h4>${A.map(r).join('')}` : '');
      if (t) { const M = this.L.filter((q) => q.b.includes(t)).sort((p, q) => q.b.startsWith(t) - p.b.startsWith(t) || p.d - q.d).slice(0, 30); te.innerHTML = M.length ? M.map(r).join('') : '<p>Také miesto tu nie je.</p>'; return; }
      te.innerHTML = sk('Tvoje miesta', this.L.filter((q) => q.k === 'm')) + sk('Letiská a výlety', this.L.filter((q) => q.k === 'v')) + sk('Stanice', this.L.filter((q) => q.k === 's' && !q.halt).slice(0, 30));
    };
    this.obnov = kresli; inp.oninput = kresli; kresli(); if (!h.touch) inp.focus(); this.nacitaj();
  }
  /** cesty v okolí sa po presune ešte sťahujú, chvíľu na ne počká */
  async pockaj() { this.hlada = 1; this.h.toast('Hľadám cestu v okolí…'); for (let i = 0; i < 24 && this.mozno() && !this.miesto(); i++) await new Promise((r) => setTimeout(r, 250)); this.hlada = 0; if (this.mozno()) this.vyber(1); }
  /** ciele: vlastné miesta, letiská s Chočom a stanice, každé od najbližšieho */
  zoznam() { const { h } = this, p = this.zM, da = (k, m, o = {}) => { const [x, z] = this.xz(m); return { ...o, k, id: m.id, n: m.n || m.p, p: m.n ? m.p : '', lo: m.lo, la: m.la, b: bez(m.n || m.p || ''), d: Math.hypot(x - p.x, z - p.z), eur: h.sofer.cenaBod(this.od, [m.lo, m.la]) }; }; this.L = [...this.moje.map((m) => da('m', m)), ...Object.entries(MIESTA).map(([id, m]) => da('v', { ...m, id })), ...h.net.stations.flatMap((s, i) => (s.name && s.x < 5e6 ? [da('s', { id: '', n: s.name, p: '', lo: s.lon / 1e7, la: s.lat / 1e7 }, { st: i, halt: s.halt })] : []))].filter((q) => q.d > 400).sort((a, b) => a.d - b.d); }
  potvrd(q) {
    if (!q) return; const { h } = this, u = this.penize(), malo = !!h.uid && u < q.eur, z = this.tu(), vl = h.vlak(); this.v = q; this.obnov = null;
    this.ram(q.k === 's' ? 'Taxík do stanice' : 'Taxík na miesto', `<div class="li"><small>${z >= 0 ? this.h.esc(h.net.stations[z].name) : 'Odtiaľ, kde stojíš'}</small><b>${h.esc(q.n)}</b><span>Taxík príde k ceste pri tebe.</span></div>${h.uid ? `<dl><div><dt>Cena jazdy</dt><dd>${eura(q.eur)}</dd></div><div><dt>Na účte máš</dt><dd>${eura(u)}</dd></div>${malo ? '' : `<div><dt>Ostane ti</dt><dd>${eura(u - q.eur)}</dd></div>`}</dl>` : ''}<p>${malo ? `Na túto jazdu ti chýba ${eura(q.eur - u)}. Vyber si bližší cieľ.` : `Zaplatíš až pri nastúpení. Kým nenastúpiš, objednávku môžeš zrušiť zadarmo.${vl ? ' ' + vl : ''}`}</p><div class="tl"><button type="button" class="main" data-volaj${malo ? ' disabled' : ''}>Zavolať taxík${h.uid ? ' za ' + eura(q.eur) : ''}</button><button type="button" data-spat>Iný cieľ</button></div>`);
  }
  ram(n, H) { const D = new Date(); this.el.innerHTML = `<div class="st"><span>${D.getHours()}:${String(D.getMinutes()).padStart(2, '0')}</span><span>Taxík</span></div><div class="hl"><h3>${n}</h3><button type="button" data-x>Zavrieť</button></div>${H}`; this.el.hidden = false; this.h.odomkni(); this.t = 0; }
  zavri() { if (this.el.hidden) return; this.el.hidden = true; this.el.innerHTML = ''; this.obnov = null; this.t = 0; this.h.mysou(); }
  /** z Predného Choča dole na koniec cesty; tam už taxík príde */
  async zid() { if (this.ide || !this.mozno()) return; this.ide = 1; this.zavri(); const { h } = this, c = MIESTA.choc; h.toast('Schádzaš lesom k ceste…'); try { await h.sofer.kuCeste(c.lo, c.la); this.ide = 0; if (this.mozno()) this.vyber(); } catch (e) { h.toast(h.esc(e.message || 'Skús to znova.'), 'bad'); } finally { this.ide = 0; } }

  // ---------------------------------------------------------------- príchod
  /** miesto na ceste, kam taxík príde: najbližšie k hráčovi */
  miesto() { const p = this.h.peso(); return this.h.cars.naCeste(p.x, p.z, CESTA, (l) => !l.kr && l.c !== 'motorway' && l.c !== 'trunk' && l.len > 15); }
  volaj(q) {
    const { h } = this, p = h.peso(), w = this.miesto(); if (this.O || !w || !q || !this.mozno()) { this.zavri(); return h.toast('Odtiaľto taxík nezavoláš, prejdi bližšie k ceste.', 'bad'); } this.zavri();
    const O = (this.O = { q, od: this.od, eur: q.eur, dolet: Math.max(DOLET, w.D + 250), k: Date.now().toString(36) + Math.random().toString(36).slice(2, 8), w, t: 0, skus: 0, faza: 'ide' }), c = h.sofer.stoja().filter((q) => q.taxi && Math.hypot(q.x - p.x, q.z - p.z) < 45).sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z))[0];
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
  stoji(c) { const O = this.O; O.c = c; O.faza = 'caka'; O.t = 0; O.auto = null; c.obj = { z: -1, st: O.q.k === 's' ? O.q.st : this.najblizsia(O.q), k: O.k, od: O.od, m: O.q.k === 's' ? null : { id: O.q.id, n: O.q.n, lo: O.q.lo, la: O.q.la } }; this.t = 0; this.h.toast('<b>Taxikár:</b> Dobrý deň, som pri ceste a čakám na vás.', 'ok'); }
  najblizsia(m) { const [x, z] = this.xz(m); let n = 0, D = 1e18; this.h.net.stations.forEach((s, i) => { const d = Math.hypot(s.x - x, s.z - z); if (d < D) { D = d; n = i; } }); return n; }
  /** objednávka sa skončila bez jazdy; nič sa neplatilo */
  zrus(t, k = '') { const O = this.O, { sofer } = this.h; if (!O) return; this.O = null; this.t = 0; sofer.prich = null; if (O.auto) O.auto.dead = true; if (O.c) { delete O.c.obj; if (!O.cudzi) sofer.nechane = sofer.nechane.filter((q) => q !== O.c); } if (t) this.h.toast(t, k); this.h.volby.ukaz('taxitel', null); }
  /** hráč sa postaví k zadným dverám taxíka */
  kTaxiku() { const O = this.O, p = this.h.peso(); if (!O || !O.c || p.vo || p.auto) return; const m = this.h.sofer.vedla(O.c); Object.assign(p, { x: m.x, y: m.y, z: m.z, oko: m.y, vy: 0, px: m.x, pz: m.z, tri: null }); this.h.look.yaw = Math.atan2(-(O.c.x - m.x), -(O.c.z - m.z)); this.t = 0; }
  async hore() { if (this.ide) return; this.ide = 1; const { h } = this; h.toast('Stúpaš lesom na Predný Choč…'); try { await h.naChoc(); } catch (e) { h.toast(h.esc(e.message || 'Skús to znova.'), 'bad'); } finally { this.ide = 0; } }
  nastup() { const O = this.O, p = this.h.peso(); if (!O || !O.c || p.vo || p.auto) return; this.h.sofer.sadni({ c: O.c }); }

  // ---------------------------------------------------------------- priebeh
  krok(dt) {
    const { h } = this, { S, volby } = h, O = this.O, p = h.peso(); if (!S.run) { if (O) this.zrus(''); if (this.otvorene) this.zavri(); if (this.bol) { this.bol = 0; this.tl.hidden = true; volby.ukaz('taxitel', null); volby.ukaz('taxin', null); } return; }
    if (O && O.K) { const K = O.K, c = O.c, u = Math.min(1, (K.u += dt / 1.8)), f = u * u * (3 - 2 * u); c.x = K.x0 + (K.x - K.x0) * f; c.z = K.z0 + (K.z - K.z0) * f; c.y = K.y0 + (K.y - K.y0) * f; const da = Math.atan2(Math.sin(K.a - K.a0), Math.cos(K.a - K.a0)); c.a = K.a0 + da * f; c.ro = (c.ro || 0) + dt * 2 * (1 - u); if (u >= 1) { O.K = null; h.sofer.sklon(c); } }
    if (O) O.t += dt; if ((this.t -= dt) > 0) return; this.t = 0.3; this.bol = 1; const von = this.vonku(); if (this.otvorene && !von) this.zavri(); { const v = von && !S.cest && !this.otvorene; if (this.tl.hidden === v) this.tl.hidden = !v; if (v && !h.touch) { const k = h.klaves(); if (this.tl.lastChild.textContent !== k) { this.tl.lastChild.textContent = k; this.tl.lastChild.hidden = k === '–'; } } }
    if (O) {
      if (p.auto) { this.O = null; h.sofer.prich = null; if (O.auto) O.auto.dead = true; if (p.auto.T.obj !== undefined || !O.c) { /* sedí v objednanom alebo inom aute */ } if (O.c) delete O.c.obj; volby.ukaz('taxitel', null); return; }
      if (p.vo || !p.on) return this.zrus('Taxík je zrušený, nič si nezaplatil.'); const m = O.c || O.w, d = Math.hypot(m.x - p.x, m.z - p.z); if (d > O.dolet) return this.zrus('Odišiel si ďaleko od taxíka. Objednávka je zrušená, nič si nezaplatil.');
      if (O.faza === 'ide') { if (O.auto && O.auto.dead) O.auto = h.sofer.prich = null; if (!O.auto && O.t > 2) { if (O.t < 20) this.posli(); else this.zastav(null); } else if (O.auto && O.t > IDE) { O.auto.dead = true; O.auto = null; this.zastav(null); } if (O.t > IDE * 1.5 && O.faza === 'ide') return this.zrus('Taxík sa k tebe nedostal. Nič si nezaplatil, skús to znova.', 'bad'); }
      else if (O.t > CAKA) return this.zrus('Taxík sa nedočkal a odišiel. Nič si nezaplatil.', 'bad');
      const zr = { t: 'Zrušiť taxík', f: () => this.zrus('Taxík je zrušený, nič si nezaplatil.') }, N = { nadpis: 'Taxík', pod: `${h.esc(O.q.n)}${h.uid ? ', ' + eura(O.eur) : ''}` }, D = O.c ? Math.hypot(O.c.x - p.x, O.c.z - p.z) : 0, kde = smerom(h.look.yaw, m.x - p.x, m.z - p.z);
      volby.ukaz('taxitel', O.faza === 'ide' ? { ...N, text: `<b>Teraz:</b> Počkaj, taxík príde na cestu ${km(d)} ${kde}.`, volby: [zr] } : { ...N, text: D < PRI + 1 ? '<b>Teraz:</b> Nastúp do taxíka.' : `<b>Teraz:</b> Taxík čaká ${km(D)} ${kde}.${O.t > CAKA - 60 ? ' O chvíľu odíde.' : ''}`, volby: [D < PRI + 1 ? { t: 'Nastúpiť', main: 1, f: () => this.nastup() } : { t: 'Ísť k taxíku', main: 1, f: () => this.kTaxiku() }, zr] }); volby.ukaz('taxin', null); return;
    }
    // na konci cesty pod Predným Chočom sa ďalej ide už len pešo
    const [cx, cz] = this.xz(MIESTA.choc), ch = !this.otvorene && this.mozno() && Math.hypot(cx - p.x, cz - p.z) < 350; volby.ukaz('taxin', ch ? { nadpis: 'Pod Predným Chočom', text: '<b>Teraz:</b> Cesta tu končí. K rogalistom sa ide lesom hore, je to asi 1,8 km.', volby: [{ t: 'Vyjsť hore', main: 1, f: () => this.hore() }] } : null);
  }
}
