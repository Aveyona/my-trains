// Letecká časť Mapy v hre: letiská a letové zóny (kreslenie je v src/letecka.js, spoločné so stránkou /my-planes) a letecký vzhľad, keď beží hra My Planes.
// Mapa je v oboch hrách tá istá. V My Trains sú hlavné vlaky: z diaľky vidno len veľké letiská, zóny a malé letiská až zblízka. V My Planes sú hlavné letiská, zóny a lietadlá, trate a cesty sú tlmené.
// Vybrané letisko alebo zóna je this.vybP: 'a:poprad' (letisko) alebo 'z:5' (poradie zóny), platí, len kým nie je vybraný vlak, hráč, auto, stanica ani lietadlo.
import { FV, IKONY, POZOR, VERZIA, ZDROJ_ZON, ZONA, hladajLetiska, kresliLetiska, kresliZony, letiskaNa, letiskaUdaje, letiskoPopis, letiskoRiadky, popisLetisk, popisZony, zonaRiadky, zonyNad, zonyTu, zonyVeta } from './letecka.js';

import { suma } from './misie.js';
import { nastavHlavne } from './misie-moje.js';
import { nastavMisieStanic } from './misie-stanic.js';
import { Potvrdenie } from './potvrdenie.js';

const LEN_VLAKY = 0.45; // v My Trains sa malé letiská a zóny ukážu až pri väčšom priblížení
export const LETISKA_M = {
  /** beží hra My Planes? */
  letecka() { return !!(window.MYTN_HRA && window.MYTN_HRA.id === 'planes'); },
  letOnH() { if (this.letOn === undefined) this.letOn = this.h.store.get('mapalet', 1); return this.letOn; },
  prepniLetiska() { this.h.store.set('mapalet', this.letOn = this.letOnH() ? 0 : 1); if (!this.letOn) this.vybP = ''; },
  letiskaNacitaj() {
    if (this.leD || this.leL || (this.leT && performance.now() - this.leT < 60000)) return; this.leL = 1; this.leT = performance.now();
    letiskaUdaje(this.subor('letiska-mapa.json?v=' + VERZIA)).then((D) => { this.leD = D; this.map.addEventListener('click', (e) => { const b = e.target.closest('[data-letk]'); if (b) this.klikKupa(b.dataset.letk); }); this.cenyLetisk(); const z = this.map.querySelector('.zdr'); if (z && !z.querySelector('.le')) z.insertAdjacentHTML('beforeend', `<i class="le">, letiská: © OpenStreetMap, zóny: ${ZDROJ_ZON}. ${POZOR}</i>`); this.zoznam(true); this.kresli(); }).catch(() => 0 /* mapa funguje ďalej, skúsi to znova o minútu */).finally(() => { this.leL = 0; });
  },
  // ---------------------------------------------------------------- kúpa letísk, len v My Planes (server includes/planes-letiska.php)
  /** ceny a vlastníctvo: this.leC = Map id → { cena, ja, v, caka, vykup, typ }, platia minútu */
  async cenyLetisk(hned) {
    const J = this.h.letJ && this.h.letJ(); if (!this.letecka() || !J || !J.h.prihl || this.leCc || (!hned && this.leCt && performance.now() - this.leCt < 60000)) return; this.leCc = 1; this.leCt = performance.now();
    try { this.cenyP(await J.h.api({ akcia: 'planes' })); } catch { this.leCz = 1; this.leCt = 0; } this.leCc = 0; this.zoznam(true); this.kresli();
  },
  cenyP(r) { if (!r || !Array.isArray(r.planes)) { this.leCz = 1; return; } this.leCz = 0; this.leC = new Map(r.planes.map((q) => [q.id, q])); if (r.zap !== undefined) this.leZ = !!r.zap; },
  /** tlačidlá na karte letiska */
  kupaTl(id) {
    const q = this.leC && this.leC.get(id); if (!this.letecka() || !q) return ''; const d = this.leK ? ' disabled' : '', eur = ((this.cfg.profil || {}).peniaze) || 0;
    if (!q.typ) return `<div class="mh-tl"><button type="button" class="main" data-letk="imp"${d}>${q.ja ? 'Spravovať' : 'Kúpiť'} v Mojom impériu</button></div>`; // štyri letiská so ziskom, misiami alebo dennou dotáciou, podmienky sú na ich karte
    // malé letisko sa kupuje po akciách, jedna naraz; server stráži najviac q.max na hráča a voľné akcie letiska
    return `<div class="mh-tl">${q.ks < q.max && q.volne > 0 ? `<button type="button" class="main" data-letk="kup"${d || (this.leZ === false || eur < q.akcia ? ' disabled' : '')}>Kúpiť akciu za ${suma(q.akcia)}</button>` : ''}${q.ks ? `<button type="button" data-letk="predaj"${d}>Predať akciu za ${suma(q.vykup1)}</button>` : ''}</div>`;
  },
  kupaVeta(id) {
    if (!this.letecka()) return ''; const q = this.leC && this.leC.get(id); if (!q) return this.leCz ? '<p>Cenu letiska sa nepodarilo načítať. Skús ho o chvíľu vybrať znova.</p>' : ''; const eur = ((this.cfg.profil || {}).peniaze) || 0, ini = q.v - (q.ja ? 1 : 0), L = [q.ja ? (q.typ ? `<b>Máš ${q.ks} z ${q.max} akcií.</b>` : '<b>Letisko je tvoje.</b>') : ''];
    if (q.typ) { const P = q.prava || {}, ma = (k, t) => `${P[k] ? '<b>✓</b> ' : ''}${t}`; L.push(this.leZ === false ? 'Kupovanie je teraz vypnuté.' : !q.volne && q.ks < q.max ? 'Všetky akcie letiska sú predané.' : q.ks < q.max && eur < q.akcia ? `Na akciu ti chýba ${suma(q.akcia - eur)}.` : '', 'Akcie sú dotáciou letisku, nič nezarábajú, dávajú práva:', `${ma('start', '1 akcia štart a pristátie bez poplatku')}, ${ma('hangar', '5 akcií hangár zadarmo a lacnejšie opravy')}, ${ma('pozemok', '10 akcií právo kúpiť pozemok pri letisku')}.`); if (ini) L.push(`Akcie má aj ${ini} ${ini === 1 ? 'iný hráč' : ini < 5 ? 'iní hráči' : 'iných hráčov'}.`); return `<p>${L.filter(Boolean).join(' ')}</p>`; }
    if (!q.ja) L.push(!q.typ ? `Cena ${suma(q.cena)}.` : this.leZ === false ? 'Kupovanie je teraz vypnuté.' : q.caka ? `Predaj sa začne o ${q.caka} ${q.caka === 1 ? 'deň' : q.caka < 5 ? 'dni' : 'dní'}.` : eur < q.cena ? `Chýba ti ${suma(q.cena - eur)}.` : ''); if (q.typ) L.push((q.ja ? 'Zatiaľ' : 'Letisko zatiaľ') + ' nič nezarába ani nestojí.'); if (ini) L.push(`Vlastní ho aj ${ini} ${ini === 1 ? 'iný hráč' : ini < 5 ? 'iní hráči' : 'iných hráčov'}.`); return `<p>${L.filter(Boolean).join(' ')}</p>`;
  },
  async klikKupa(a) {
    const id = this.letiskoI(), q = this.leC && this.leC.get(id), J = this.h.letJ(); if (!q || this.leK) return; if (a === 'imp') return this.h.kupMisie(['letisko', id]); const kup = a === 'kup', eur = kup ? q.akcia : q.vykup1;
    if (!this.leP) this.leP = new Potvrdenie(this.map, this.h.esc, () => ((this.cfg.profil || {}).peniaze) || 0); if (!(await this.leP.pytaj({ co: kup ? 'kúpiť' : 'predať', n: `akciu, ${q.n}`, eur: kup ? -eur : eur, t: kup ? 'Akcia je dotáciou letisku. Nič nezarába, dáva práva na letisku.' : '' })) || this.leK) return;
    this.leK = 1; this.zoznam(true); try { const r = await J.h.api({ akcia: a, letisko: id, ks: 1, cena: eur }); this.cenyP(r); if (r.profil) { this.cfg.profil = r.profil; J.h.profil(r.profil); } if (r.misieStanic) nastavMisieStanic(r.misieStanic); if (r.hlavne) nastavHlavne(r.hlavne); this.h.toast(this.h.esc(kup ? `Akcia je tvoja: ${q.n}.` : `Akcia je predaná, na účet prišlo ${suma(eur)}.`)); }
    catch (x) { this.h.toast(this.h.esc(x.message), 'bad'); this.leK = 0; await this.cenyLetisk(true); } this.leK = 0; this.zoznam(true); this.kresli();
  },
  /** miera, podľa ktorej sa rozhoduje, čo už ukázať */
  letK(K) { return this.letecka() ? K : K * LEN_VLAKY; },
  zonyMapa(g, xy, K, w, h) { this.zoV = 0; if (!this.letOnH()) return; if (!this.leD) return this.letiskaNacitaj(); const k = this.letK(K); if (this.letecka() || k > 210 || (this.vybP || '')[0] === 'z') { this.zoV = 1; kresliZony(g, xy, this.leD, k, this.zonaI(), w, h); } },
  zonaI() { return (this.vybP || '')[0] === 'z' ? +this.vybP.slice(2) : -1; },
  letiskoI() { return (this.vybP || '')[0] === 'a' ? this.vybP.slice(2) : ''; },
  /** miesto pre značky letísk, vráti { popis, kresli } na neskôr */
  letiskaMapa(g, xy, vid, K, B, text, vel) {
    this.PV = []; if (!this.letOnH() || !this.leD) return { popis() {}, kresli() {} }; const k = this.letK(K), id = this.letiskoI(), L = this.PV = letiskaNa(xy, this.leD, k, vid, id); for (const q of L) B.push([q.x - q.r - 2, q.y - q.r - 2, q.x + q.r + 2, q.y + q.r + 2]);
    return { popis: () => { if (this.letecka() || k > 200) popisLetisk(L.filter((q) => q.a.id !== id), k, text, vel); if (this.zoV) popisZony(xy, this.leD, k, text, vel - 1); }, kresli: (stitok) => { kresliLetiska(g, xy, L, K, id); if (this.leC && this.letecka()) for (const q of L) if ((this.leC.get(q.a.id) || {}).ja) { const x = q.x + q.r * 0.9, y = q.y - q.r * 0.9; g.beginPath(); g.arc(x, y, 5.5, 0, 7); g.fillStyle = '#12803f'; g.strokeStyle = '#fff'; g.lineWidth = 2; g.fill(); g.stroke(); } /* moje letisko */ const v = id && L.find((q) => q.a.id === id); if (v) stitok(v.a.n, v.x, v.y, FV); } };
  },
  /** bod vybraného letiska alebo zóny na mape */
  bodP() { const D = this.leD; if (!D || !this.vybP) return null; const a = this.letiskoI() && D.L.find((q) => q.id === this.letiskoI()); if (a) return { x: a.p[0], y: a.p[1] }; const z = D.Z[this.zonaI()]; if (!z) return null; let x = 0, y = 0; for (let i = 0; i < z.b.length; i += 2) { x += z.b[i]; y += z.b[i + 1]; } return { x: x * 2 / z.b.length, y: y * 2 / z.b.length }; },
  vyberP(id, tu) { this.zrusM(); this.vybP = id; this.cenyLetisk(); this.h.store.set('mapalet', this.letOn = 1); const p = this.bodP(); if (p && !tu) this.priblizNa(p.x, p.y, 5); this.zoznam(true); this.kresli(); },
  /** ťuknutie do prázdna: zóna pod prstom, len keď je na mape vidno; vráti, či niečo vybralo */
  klikZona(X, Y) { if (!this.zoV || !this.leD) return false; const Q = this.plochaH(), K = Q.s * this.zoom, [x, y] = this.xyH(16.83, 49.62), p = [16.83 + (X - x) / K, 49.62 - (Y - y) / K / 1.515], z = zonyNad(this.leD, ...p).filter((q) => q.z.t !== 'ATZ' || this.letK(K) >= 210)[0]; if (z) { this.zoB = p; this.vyberP('z:' + z.i, true); } return !!z; },
  najdiLetiska(q, bezD, b) { if (this.leD) for (const a of hladajLetiska(this.leD, q, bezD)) b('let', a.id, a.n, [a.i, 'letisko'].filter(Boolean).join(', ')); },
  /** letisko najbližšie k stanici z menu, aby mala letecká mapa po otvorení čo ukázať */
  uvodP() { const s = this.st[this.h.sel.st]; if (!this.leD || !s) return ''; let n = '', m = 1e9; for (const a of this.leD.L) { const d = Math.hypot((a.p[0] - s.lon / 1e7) * 0.66, a.p[1] - s.lat / 1e7); if (a.i && d < m) { m = d; n = 'a:' + a.id; } } return n; },
  letiskaStav() { const on = !!this.letOnH(); return `<button type="button" data-h="letis" aria-pressed="${on}" aria-label="Letiská a zóny na mape" title="Ukázať alebo skryť letiská a letové zóny">${IKONY.letiska}<span>Letiská</span></button>`; },
  miestoH(e) {
    const D = this.leD; if (!D) return '<p>Načítavam letiská…</p>'; const tab = (R) => `<dl class="mh-le">${R.map(([a, b]) => `<div><dt>${e(a)}</dt><dd>${e(b)}</dd></div>`).join('')}</dl>`, a = D.L.find((q) => q.id === this.letiskoI()), z = D.Z[this.zonaI()];
    if (a) return `<div class="mh-hl"><h3>${e(a.n)}</h3><span>${e(letiskoPopis(a))}</span>${this.kupaTl(a.id)}</div>${this.kupaVeta(a.id)}${tab(letiskoRiadky(a))}<p>${e(zonyVeta(D, ...a.p))} ${POZOR}</p>`;
    return z ? `<div class="mh-hl"><h3>${e(z.n)}</h3><span>${e(ZONA[z.t].s)}</span></div>${tab(zonaRiadky(z))}<p>${e(ZONA[z.t].t)}${z.pr ? ' Časť pri štátnej hranici je približná.' : ''}${e(zonyTu(D, this.zonaI(), this.zoB))} ${POZOR}</p>` : '';
  },
};
