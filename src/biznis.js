// Karta „Mapa“ v okne Môj biznis: mapa s voľnými, mojimi a cudzími miestami, kúpa priamo z nej, zárobky a návratnosť. Čísla počíta server (includes/biznis.php), mapu kreslí src/biznis-mapa.js.
import { ktoMa, majiteliaHtml } from './majitelia.js';
import { suma } from './misie.js';
import { POZEMKY } from './depo-pravidla.js';
import { BiznisMapa } from './biznis-mapa.js';
import { misieHtml, zlatoHtml, zivyHtml } from './podiely.js';
import { tovar } from './sypky.js';
import { spocitaj, stlpce } from './biznis-financie.js';
import { misieStanic, jeSpecialna, jeMiesto, nastavMisieStanic } from './misie-stanic.js';

const HRACI = 49, siroko = () => innerWidth >= 1100 && innerHeight >= 600 /* karty ležia na mape, rovnaká hranica je v trains.css */, cislo = (n) => Math.round(n).toLocaleString('sk'), SKUPINY = [['depo', 'Pozemky na depo'], ['stanica', 'Podiely v staniciach'], ['sypka', 'Obilné silá'], ['farma', 'Farmy'], ['priemysel', 'Priemyselné podniky'], ['bana', 'Zlaté bane'], ['letisko', 'Letiská']], cas = (s) => { const m = Math.max(1, Math.round(s / 60)); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}`; };

const IKONA = { depo: '<path d="M4 6h16v13H4z" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="3.5 2.2"/><path d="M12 9v7M8.5 12.5h7" stroke="currentColor" stroke-width="2"/>', stanica: '<path d="M4 10 12 5l8 5v10h-6v-5h-4v5H4z"/>', sypka: '<path d="M3 9.5 7.5 6 12 9.5V20H3zM12.8 9.5 17 6l4.5 3.5V20h-8.7z"/>', farma: '<path d="M3 11 7 5h10l4 6v9h-5.5v-7h-7v7H3z"/>', priemysel: '<path d="M4 20V5h3.5l.6 6.5L13 8v3.5L18 8v3.5l3-1V20z"/>', bana: '<path d="M10 4h4l4.5 16h-4v-5a2.5 2.5 0 0 0-5 0v5h-4z"/>', letisko: '<path d="M10.8 2.8a1.2 1.2 0 0 1 2.4 0V9l8.3 5v2l-8.3-2.6v4.9l2.3 1.7V22L12 21l-3.5 1v-2l2.3-1.7v-4.9L2.5 16v-2l8.3-5z"/>' };

/** časti údajov: názov pre hráča, náhrada pri výpadku, kontrola odpovede */
const NIC = { maj: [], dni: [], spolu: { plat: 0, zar: 0, den: 0, predaj: 0 } }, CASTI = { R: ['zárobky', NIC, (r) => r && r.maj && r.dni && r.spolu], S: ['stanice', [], Array.isArray], P: ['tvoje podiely', { ja: [], nast: { hrac: 0, zap: 0 } }, (r) => r && r.ja && r.nast], Y: ['silá', { ja: [], sila: [], nast: { cena: 0, zap: 0 } }, (r) => r && r.ja && r.sila && r.nast], D: ['depá hráčov', [], Array.isArray], A: ['farmy', { farmy: [], zap: 0, opak: 0 }, (r) => r && Array.isArray(r.farmy)], Z: ['zlaté bane', { bane: [], zap: 0 }, (r) => r && Array.isArray(r.bane)], I: ['priemyselné podniky', { p: [], zap: 0, najviac: 0 }, (r) => r && Array.isArray(r.p)], L: ['letiská', { p: [], zap: 0 }, (r) => r && Array.isArray(r.p)] };

export class Biznis {
  /** h ako v podiely.js a k tomu: url(k) adresa rozhrania, depo() → { ja, obs, N }, depoKup(pozemok, názov), chod(karta, id), stanice = [{ name, lon, lat }] v stupňoch * 1e7, mapa, kolaje = adresy súborov */
  constructor(h) { this.h = h; this.vyb = null; this.ks = 1; this.filter = { z: 1, s: 1, depo: 1, stanica: 1, sypka: 1, farma: 1, priemysel: 1, bana: 1, letisko: 1 }; this.istota = ''; }
  async otvor(B) {
    this.B = B; if (this.M) this.M.zrus(); this.M = null; B.innerHTML = '<p>Načítavam mapu a zárobky…</p>';
    try { await this.nacitaj(); if (this.B === B) { this.kresli(); this.znova(B, 0); } } catch (e) { B.innerHTML = `<p class="zle">${this.h.esc(e.message)}</p>`; }
  }
  /** každá časť sa načíta zvlášť: keď jedna zlyhá, mapa sa ukáže bez nej (alebo so starým stavom) a znova() ju doplní; co = len tieto časti */
  async nacitaj(co = Object.keys(CASTI)) {
    const { nacitaj, posli, url } = this.h, stav = (k) => posli(url(k), { akcia: 'stav' }), Z = { R: () => posli(url('biznis'), {}), S: () => nacitaj(url('podiely')), P: () => stav('podiely'), Y: () => stav('sypky'), D: () => nacitaj(url('pozemky')), A: () => stav('farmy'), Z: () => stav('bane'), I: () => stav('priemysel'), L: () => stav('letiska') };
    this.chyba = (await Promise.all(co.map(async (k) => { try { const r = await Z[k](); if (!CASTI[k][2](r)) throw new Error('neúplná odpoveď'); this[k] = r; } catch (e) { console.warn('Môj biznis, ' + CASTI[k][0], e.message); this[k] = this[k] || CASTI[k][1]; return k; } }))).filter(Boolean);
  }
  /** chýbajúce časti skúša po 3, 6, 12, 24 a 48 sekundách, kým je karta otvorená */
  async znova(B, n) {
    if (!this.chyba.length || n > 4) return; await new Promise((r) => setTimeout(r, 3000 * 2 ** n)); if (this.B !== B || !B.offsetParent) return;
    if (!this.caka) { const pred = this.chyba.length; await this.nacitaj(this.chyba); if (this.B !== B) return; if (this.chyba.length < pred) { const f = B.querySelector('.bz-d input'), t = f && f.value; this.kresli(); const e = B.querySelector('.bz-d input'); if (e && t) e.value = t; } }
    this.znova(B, n + 1);
  }
  /** stanice s misiami: názov => { z, s } základné a špeciálne, 1 = zamknuté, 2 = aspoň jedna sa dá hrať */
  sMisiami() { const O = new Map(); for (const m of misieStanic()) { if (jeMiesto(m)) continue; const q = O.get(m.st) || {}, k = jeSpecialna(m) ? 's' : 'z'; q[k] = Math.max(q[k] || 1, m.ok ? 2 : 1); O.set(m.st, q); } return O; }
  /** všetky miesta na mape: s = vo voľné, mo moje, cu cudzie alebo vypredané, ne podiely sa nepredávajú; t = cena, zárobok alebo majiteľ; mi = hviezdy misií. Filter skrýva druhy, moje miesta ostávajú. */
  miesta() {
    const { ja, obs, N } = this.h.depo(), bez = N.bez || [], O = new Map(this.D.map((d) => [d.p, d])), G = new Map(this.h.stanice.map((s) => [s.name, s])), moje = new Map(this.P.ja.map((j) => [j.n, j])), mx = Math.max(1, ...this.S.filter((s) => !s.m).map((s) => s.z)), L = [], MI = this.sMisiami(), F = this.filter, mi = (n) => { const q = MI.get(n), o = q && { z: F.z && q.z, s: F.s && q.s }; return o && (o.z || o.s) ? o : null; }, kr = (n) => n.replace(/ (hlavná|osobná) stanica$/, ''), zis = new Map(this.R.maj.map((q) => [q.k + q.kde, q.den])), den = (k, id) => (zis.get(k + id) ? `+${suma(zis.get(k + id))} za deň` : 'Tvoje, zatiaľ nič');
    for (const p of POZEMKY) { const m = ja && ja.poz === p.id, o = obs.has(p.id); if (m || o || !bez.includes(p.m)) L.push({ k: 'depo', id: p.id, m: p.m, n: m ? ja.nazov : p.n, lo: p.lo / 1e7, la: p.la / 1e7, u: p.u, s: m ? 'mo' : o ? 'cu' : 'vo', t: m ? den('depo', p.id) : o ? (O.get(p.id) || {}).m || 'Iný hráč' : suma(N.pozemok) }); }
    for (const s of this.S) { const g = G.get(s.n), j = moje.get(s.n); if (g) L.push({ k: 'stanica', id: s.n, n: kr(s.n), mi: mi(s.n), lo: g.lon / 1e7, la: g.lat / 1e7, v: s.m ? 0.3 : Math.min(1, s.z / mx), s: j ? 'mo' : s.p < HRACI || s.m ? 'vo' : 'cu', t: (j ? `Máš ${j.ks} %, ${den('stanica', s.n)}`.replace('Tvoje, ', '') : s.m ? `Podiel ${suma(s.mc)}` : (s.p < HRACI ? `1 % za ${suma(s.c)}` : 'Vypredané')) + ktoMa((this.P.maja || {})[s.n]) }); }
    for (const n of MI.keys()) { const g = G.get(n); if (g && mi(n) && !this.S.some((s) => s.n === n)) L.push({ k: 'stanica', id: n, n: kr(n), mi: mi(n), lo: g.lon / 1e7, la: g.lat / 1e7, v: 0, s: 'ne' }); }
    for (const s of this.Y.sila) { const m = this.Y.ja.some((j) => j.st === s.st); L.push({ k: 'sypka', id: s.st, n: 'Silo ' + s.st.replace(' nákladná stanica', ''), lo: s.lo, la: s.la, s: m ? 'mo' : s.m ? 'cu' : 'vo', t: m ? den('sypka', s.st) : s.m || suma(this.Y.nast.cena) }); }
    for (const f of this.A.farmy) L.push({ k: 'farma', id: f.id, n: f.n, lo: f.lo, la: f.la, s: f.ja ? 'mo' : 'vo', t: (!f.ja ? suma(f.cena) : f.zach ? `+${suma(f.prijem)} za deň` : 'Tvoja, čaká na záchranu') + ktoMa(f.v) });
    for (const b of this.Z.bane) L.push({ k: 'bana', id: b.id, n: b.n, lo: b.lo, la: b.la, s: b.ja ? 'mo' : b.m ? 'cu' : 'vo', t: b.ja ? den('bana', b.id) : b.m || suma(b.cena) });
    for (const p of this.I.p) L.push({ k: 'priemysel', id: p.id, n: p.n, lo: p.lo, la: p.la, s: p.ja ? 'mo' : 'vo' /* ten istý podnik si môže kúpiť viac hráčov */, t: (p.ja ? den('priemysel', p.id) : suma(p.cena)) + ktoMa(p.v) });
    for (const p of this.L.p) L.push({ k: 'letisko', id: p.id, n: p.n, lo: p.lo, la: p.la, s: p.ja ? 'mo' : p.caka ? 'ne' : 'vo', t: (p.ja ? den('letisko', p.id) : p.caka ? 'Predaj sa pripravuje' : suma(p.cena)) + ktoMa(p.v) });
    this.vsetko = L; return L.filter((q) => q.s === 'mo' || F[q.k] || q.mi);
  }
  /** miesto, ktoré na veľkej obrazovke zakrývajú karty nad mapou */
  okraj() { const w = innerWidth, v = innerHeight; return !siroko() ? { l: 0, h: 0, p: 0, d: 0 } : { l: w < 1500 ? 170 : 0, h: 64, p: 0, d: v < 760 ? 84 : 110 }; }
  zakryte() { const r = this.M.c.getBoundingClientRect(); return [...this.h.okno().querySelectorAll('.md-h,.ps-t,.md-hl,.bz-l,.bz-d,.bz-f,.bm-t,.bz-ch')].map((e) => e.getBoundingClientRect()).filter((b) => b.width && b.right > r.left && b.left < r.right && b.bottom > r.top && b.top < r.bottom).map((b) => [b.left - r.left - 6, b.top - r.top - 6, b.right - r.left + 6, b.bottom - r.top + 6]); }
  kresli() {
    const M = this.M || new BiznisMapa({ mapa: this.h.mapa, kolaje: this.h.kolaje, relief: this.h.relief, okraj: () => this.okraj(), zakryte: () => this.zakryte(), vyber: (q) => this.vyber(q.k, q.id) }); this.M = M; const L = this.miesta();
    this.B.innerHTML = `${this.chyba.length ? `<p class="zle bz-ch" role="status">Teraz sa nenačítalo: ${this.chyba.map((k) => CASTI[k][0]).join(', ')}. Hra to o chvíľu skúsi znova.</p>` : ''}<div class="bz"><div class="bz-c"></div><div class="bz-l"></div><div class="bz-d" aria-live="polite"></div>${this.filtre()}</div>`;
    this.B.querySelector('.bz-c').append(M.el); M.miesta(L); this.lavy(); this.detail(); if (this.chcem) { const { k, id } = this.chcem; this.chcem = null; requestAnimationFrame(() => { M.velkost(); M.ukaz(k, id); }); this.vyber(k, id); }
  }
  /** dolná lišta: druhy s počtom voľných a cenou, hviezdy misií rovnaké ako na Mape vlakov */
  filtre() {
    const M = [...this.sMisiami()].filter(([n]) => this.h.stanice.some((s) => s.name === n)).map(([, q]) => q), L = this.vsetko, { N } = this.h.depo(), C = this.S.filter((q) => !q.m && q.p < HRACI).map((q) => q.c), F = this.A.farmy.filter((f) => !f.ja).map((f) => f.cena), pocet = (k) => L.filter((q) => q.k === k && q.s === 'vo').length, cena = { depo: suma(N.pozemok), stanica: C.length ? '1 % od ' + suma(Math.min(...C)) : '', sypka: suma(this.Y.nast.cena), farma: F.length ? 'od ' + suma(Math.min(...F)) : '', bana: this.Z.bane.length ? 'od ' + suma(Math.min(...this.Z.bane.map((b) => b.cena))) : '', priemysel: (() => { const V = this.I.p.filter((p) => !p.ja).map((p) => p.cena); return V.length ? 'od ' + suma(Math.min(...V)) : ''; })(), letisko: (() => { const V = this.L.p.filter((p) => !p.ja && !p.caka).map((p) => p.cena); return V.length ? 'od ' + suma(Math.min(...V)) : ''; })() };
    const b = (k, ik, n, t) => `<button type="button" data-a="bfilter" data-v="${k}" aria-pressed="${!!this.filter[k]}">${ik}<span><b>${n}</b><small>${t}</small></span></button>`, hv = (k, n) => { const p = M.filter((q) => q[k]).length; return p ? b(k, `<i class="${k}">★</i>`, n, `${p} ${p === 1 ? 'stanica' : p < 5 ? 'stanice' : 'staníc'}`) : ''; };
    return `<div class="bz-f" role="group" aria-label="Čo ukázať na mape">${SKUPINY.filter(([k]) => L.some((q) => q.k === k)).map(([k, n]) => { const p = pocet(k); return b(k, `<svg viewBox="0 0 24 24" aria-hidden="true">${IKONA[k]}</svg>`, n, p ? `${cislo(p)} na predaj, ${cena[k]}` : 'Nič na predaj'); }).join('')}${hv('z', 'Základné misie')}${hv('s', 'Špeciálne misie')}</div>`;
  }
  /** karta vľavo hore: zárobok podnikov a malý graf príjmov a výdavkov */
  lavy() {
    const { maj, spolu: s, fin } = this.R, E = this.B.querySelector('.bz-l'); if (this.chyba.includes('R') && !fin) { E.innerHTML = '<p>Zárobky sa ešte nenačítali.</p>'; return; }
    const R = fin && spocitaj(fin, 14); E.innerHTML = `<div class="bz-r"><span>${maj.length ? 'Podniky zarobili' : 'Zatiaľ nič nevlastníš'}</span>${maj.length ? `<b class="v">${suma(s.zar)}</b>` : ''}</div>${maj.length ? '' : '<p>Klikni na miesto na mape. Uvidíš cenu aj zárobok a môžeš ho hneď kúpiť.</p>'}${this.R.banka && this.R.banka.dlh ? `<div class="bz-r mm"><span>Dlh v banke</span><span><b>${suma(this.R.banka.dlh)}</b></span></div>` : ''}${R && (R.plus || R.minus) ? `<div class="bz-r mm"><span>14 dní: <b>+${suma(R.plus)}</b></span><span><b>−${suma(R.minus)}</b></span></div>${stlpce(R, 0)}` : ''}<button type="button" data-a="bchod" data-v="fi">Príjmy a výdavky</button>`;
  }
  vyber(k, id) { this.vyb = { k, id }; this.ks = 1; this.istota = ''; this.h.hlas(''); this.detail(); if (!siroko()) this.B.querySelector('.bz-d').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
  detail() {
    const E = this.B.querySelector('.bz-d'), v = this.vyb; E.hidden = !v; if (!v) return; const [n, t, a] = this['d_' + v.k](v.id); E.innerHTML = `<button type="button" data-a="bzavri" aria-label="Zavrieť podrobnosti">×</button><h3>${this.h.esc(n)}</h3>${t}${a || ''}`; E.scrollTop = 0; if (this.M) this.M.kresli();
  }
  /** štítok o vyššej odmene za iného živého hráča */
  zivy(t) { return zivyHtml(this.R.nasob || this.I.nasob || 100, t); }
  kup(cena, text, on, a = 'bkup') { const ch = cena - this.h.penaze(), P = this.R.banka, poz = P && P.zap && !P.dlh && ch <= P.max ? `<button type="button" data-a="bchod" data-v="ba|${ch}">Požičať si od banky</button>` : ''; return `<button type="${a ? 'button' : 'submit'}" class="main"${a ? ` data-a="${a}"` : ''}${ch > 0 || !on ? ' disabled' : ''}>${text} za ${suma(cena)}</button>${!on ? '<p>Kupovanie je teraz vypnuté.</p>' : ch > 0 ? `<p class="zle">Chýba ti ${suma(ch)}.</p>${poz}` : ''}`; }
  d_depo(id) {
    const { ja, obs, N } = this.h.depo(), { esc } = this.h, p = POZEMKY.find((q) => q.id === id), d = this.D.find((q) => q.p === id), zd = this.zivy('Keď pri depe včera začal alebo skončil jazdu iný hráč, denný príjem z kancelárie je dnes vyšší.');
    if (ja && ja.poz === id) return [ja.nazov, `<p>Tvoj pozemok ${esc(p.n)}. ${ja.o.length ? 'Môžeš ho prestavať alebo pristavať.' : 'Je prázdny, postav na ňom prvý objekt.'}</p>${zd}`, '<button type="button" class="main" data-a="bchod" data-v="depo">Stavať na pozemku</button>'];
    if (obs.has(id)) return [d ? d.n : p.n, `<p>Pozemok ${esc(p.n)} patrí ${d && d.m ? `hráčovi ${esc(d.m)}` : 'inému hráčovi'}.</p>`]; const t = '<p>Voľný pozemok 90 × 40 metrov pri trati. Kancelária na ňom zarába každý deň, keď jazdíš.</p>' + zd; if (ja) return [p.n, t + '<p>Jeden hráč môže mať jedno depo. Ak chceš tento pozemok, najprv svoje depo predaj.</p>'];
    return [p.n, t, `<form><label>Názov depa<input name="nazov" maxlength="28" required value="${esc(('Depo ' + (this.h.meno() || '')).trim().slice(0, 28))}"></label>${this.kup(N.pozemok, 'Kúpiť pozemok', N.stavat, '')}</form>`];
  }
  d_stanica(id) {
    const mi = misieHtml(id, this.h.esc), s = this.S.find((q) => q.n === id); if (!s) return [id, mi + '<p>Podiely sa v tejto stanici nepredávajú.</p>'];
    const j = this.P.ja.find((q) => q.n === id), N = this.P.nast, mam = j ? j.ks : 0, max = Math.min(HRACI - s.p, N.hrac - mam), k = (this.ks = Math.max(1, Math.min(this.ks, max))), V = (this.P.maja || {})[id], maj = V ? majiteliaHtml(V, this.h.esc) : '', viac = `<button type="button" data-a="bchod" data-v="st|${this.h.esc(id)}">Podrobnosti stanice</button>`;
    if (s.m) return [id, `<p>${this.h.esc(s.m)}</p>${this.zivy('Za iného hráča, ktorý tu dokončí svoju prvú misiu, je zisk vyšší.')}${maj}${mi}`, viac]; const t = `${this.zivy('Keď tu zastaví iný hráč, za jeho vlak zarobíš viac ako za automatický.')}${maj}${mi}${zlatoHtml(s, mam)}<p>${mam ? `Máš ${mam} %. ` : ''}Voľných je ${HRACI - s.p} %. Denne tu zastaví ${cislo(s.v[0] + s.v[1] + s.v[2])} vlakov.</p>`; if (this.chyba.includes('P') && !N.hrac) return [id, t + '<p>Kúpa podielu sa ešte nenačítala, skús to o chvíľu.</p>', viac]; if (max < 1) return [id, t + `<p>${s.p >= HRACI ? 'Všetky podiely sú predané.' : `Máš najviac, koľko môže mať jeden hráč, ${N.hrac} %.`}</p>`, viac];
    return [id, t, `<div class="ps-c" role="group" aria-label="Počet percent"><button type="button" data-a="bks" data-v="-1" aria-label="O jedno percento menej"${k <= 1 ? ' disabled' : ''}>−</button><output>${k} %</output><button type="button" data-a="bks" data-v="1" aria-label="O jedno percento viac"${k >= max ? ' disabled' : ''}>+</button><span>asi ${suma(s.z * k / 100)} za deň</span></div>${this.kup(s.c * k, `Kúpiť ${k} %`, N.zap)}${viac}`];
  }
  d_sypka(id) {
    const s = this.Y.sila.find((q) => q.st === id), j = this.Y.ja.find((q) => q.st === id), N = this.Y.nast, n = 'Silo ' + id, z = s.m || j ? `V sile čaká obilie na ${(j || s).z} z ${N.zasoba} vlakov.` : '', zi = this.zivy(`Za vlak iného hráča ${suma(N.vlak * (N.nasob || 100) / 100)}, za vlastnú jazdu ${suma(N.vlak)}.`), viac = `<button type="button" data-a="bchod" data-v="sy|${this.h.esc(id)}">Podrobnosti sila</button>`;
    if (j) return [n, `<p>Tvoje silo. ${z} Zarobilo ${suma(j.zar)}.</p>${zi}`, viac]; if (s.m) return [n, `<p>Silo patrí hráčovi ${this.h.esc(s.m)}. ${z}</p>`, viac];
    return [n, `<p>Za každý vlak obilia, ktorý odtiaľto odvezie ktorýkoľvek hráč, dostaneš aspoň ${suma(N.vlak)}.</p>${zi}`, this.Y.ja.length >= N.najviac ? `<p>Jeden hráč môže mať najviac ${N.najviac} silá.</p>` : this.kup(N.cena, 'Kúpiť silo', N.zap)];
  }
  /** farma: cena, tri misie po poradí, príjem po záchrane a koľko hráčov treba */
  d_farma(id) {
    const f = this.A.farmy.find((q) => q.id === id), { esc } = this.h; if (!f) return [id, '']; const i = f.m.findIndex((q) => !q.ok), sam = f.hraci < 2, maj = majiteliaHtml(f.v, esc);
    const M = `<ol class="bz-mi">${f.m.map((q, k) => `<li class="${f.ja ? (q.ok ? 'ok' : k === i ? 'ide' : '') : ''}"><b>${esc(q.n)}</b><span>${esc(q.zac)} › ${esc(q.ciel)}</span><em>${suma(q.eur)}</em>${q.min ? `<small>Limit ${q.min >= 60 ? `${q.min / 60 | 0} h ${q.min % 60} min` : `${q.min} min`}, s rušňom pomalším ako 80 km/h dlhší</small>` : ''}${f.ja ? `<small>${q.ok ? 'Splnená' : k === i ? 'Môžeš ju hrať' : 'Odomkne sa po predchádzajúcej'}</small>` : ''}</li>`).join('')}</ol><p>Odmeny sú pre ľahkú obtiažnosť, v normálnej sú dvojnásobné a v náročnej päťnásobné. Opakovaná misia dáva ${this.A.opak} %.</p>`, hr = sam ? '<p>Misie môžeš hrať aj sám a nemajú časový limit.</p>' : `<p><b>Tieto misie sa sám hrať nedajú, potrebuješ druhého hráča.</b> ${f.cas ? 'Všetky tri sú na čas.' : 'Časový limit nemajú.'}</p>`, ako = sam || f.zach ? '' : `<h4>Ako pozvať druhého hráča</h4><ol><li>Klikni na Pozvať druhého hráča a vyber, s kým pôjdeš.</li><li>Pozvi ho ako veterinára. Stačí, že farmu máš ty.</li><li>Keď pozvánku prijme, spusti misiu. Ty vedieš vlak, on robí úlohy, keď vlak stojí, a dostane až polovicu tvojej odmeny.</li></ol>${f.ja ? '<p class="tl2"><button type="button" class="main" data-a="bpozvi">Pozvať druhého hráča</button></p>' : ''}`;
    if (f.zach) return [f.n, `<p>Farma je zachránená. Každý deň, keď dokončíš jazdu online, zarobí ${suma(f.prijem)}. Doteraz zarobila ${suma(f.zar)}.</p>${maj}${M}`];
    if (f.ja) return [f.n, `<p>Farma je v nákaze. Ďalšia misia je <b>${esc(f.m[i].n)}</b>: v ponuke Hrať zvoľ Jazda online, stanicu ${esc(f.m[i].zac)} a nákladný vlak.</p>${maj}${hr}${ako}${M}`];
    return [f.n, `<p>Farma pri trati v stanici ${esc(f.st)} je uzavretá pre nákazu zvierat. Kúpou sa ti odomknú tri misie. Keď ich splníš, farma je zachránená a zarába ${suma(f.prijem)} za deň, keď jazdíš.</p>${maj}${hr}${ako.replace('Klikni na Pozvať druhého hráča a vyber,', 'Po kúpe klikni na Pozvať druhého hráča a vyber,')}${M}${this.A.vsetky ? `<p>Za záchranu všetkých fariem dostaneš navyše ${suma(this.A.vsetky)} a odznak.</p>` : ''}`, this.kup(f.cena, 'Kúpiť farmu', this.A.zap)];
  }
  /** zlatá baňa: cena, zisk za vlak, zásoba a predaj */
  d_bana(id) {
    const N = this.Z, b = N.bane.find((q) => q.id === id), { esc } = this.h; if (!b) return [id, '']; const nakl = (n) => `${n} ${n === 1 ? 'náklad' : n > 1 && n < 5 ? 'náklady' : 'nákladov'}`, ako = `<p>Vlak so zlatom môže viesť ktorýkoľvek hráč, aj ty. Zaplatené je, keď dôjde do cieľa. V bani sú najviac ${nakl(N.zasoba)} a ďalší pribudne každých ${N.dopln} h, takže za deň zarobí najviac ${suma(Math.floor(24 / N.dopln) * b.vlak * (this.R.nasob || this.I.nasob || 100) / 100)}.${N.jazdec ? ` Rušňovodič dostane k odmene o ${N.jazdec} % viac.` : ''}</p><p>Zlato z nej vozia misie, ktoré sa začínajú v stanici ${esc(b.odkial || b.st)}.</p>`, zi = this.zivy(`Za vlak iného hráča ${suma(b.vlak * (this.R.nasob || this.I.nasob || 100) / 100)}, za vlastnú jazdu ${suma(b.vlak)}.`);
    if (b.ja) return [b.n, `<p><b>Baňa je tvoja.</b> Zlato teraz čaká na ${b.z} z ${N.zasoba} vlakov${b.dalsi ? `, ďalší náklad pribudne o ${cas(b.dalsi)}` : ''}. Doteraz zarobila ${suma(b.zar)}.</p>${zi}<p>Pod zemou má vlastnú železnicu. Povozíš sa na nej, keď za začiatočnú stanicu zvolíš <b>${esc(b.zel || 'Kremnica, baňa')}</b>.</p>${ako}`, `<button type="button" data-a="bpredaj">${this.istota === id ? 'Naozaj predať' : 'Predať baňu'} za ${suma(b.vykup)}</button>`];
    if (b.m) return [b.n, `<p>Baňa patrí hráčovi ${esc(b.m)}. Zlato teraz čaká na ${b.z} z ${N.zasoba} vlakov.${N.jazdec && b.z ? ` Keď zlato odvezieš, dostaneš k odmene o ${N.jazdec} % viac.` : ''}</p>`];
    return [b.n, `<p>Za každý vlak, ktorý jej zlato dovezie do cieľa, dostaneš aspoň ${suma(b.vlak)}. Baňu môže mať len jeden hráč. Pri predaji sa vráti ${N.vykup} % ceny.</p>${zi}${ako}`, this.kup(b.cena, 'Kúpiť baňu', N.zap)];
  }
  /** priemyselný podnik: majitelia, tovar, zisk za vlak iného hráča a za vlastný, zásoba, posledné vlaky, kúpa a predaj */
  d_priemysel(id) {
    const N = this.I, p = N.p.find((q) => q.id === id), { esc } = this.h; if (!p) return [id, '']; const nas = (N.nasob || 100) / 100, moj = N.p.filter((q) => q.ja).length, vl = (n) => `${n} ${n === 1 ? 'vlak' : n > 1 && n < 5 ? 'vlaky' : 'vlakov'}`;
    const V = p.v || [], iny = V.some((q) => !q[1]), maj = majiteliaHtml(V, esc), kde = `<p>Stanica ${esc(p.st)}. ${esc(tovar(p))}.</p>`, zi = this.zivy(`Za vlak iného hráča ${suma(p.vlak * nas)}, za vlastnú jazdu ${suma(p.vlak)}.`), ako = `<p>Platí nákladný vlak, ktorý v stanici ${esc(p.st)} ${p.von.length ? `naloží ${esc(p.von.join(' alebo '))}` : ''}${p.von.length && p.dnu.length ? ' alebo tam ' : ''}${p.dnu.length ? `${p.von.length ? 'privezie' : 'vyloží'} ${esc(p.dnu.join(' alebo '))}` : ''} a dôjde do cieľa. Každému majiteľovi zaplatí podnik naraz najviac ${vl(N.zasoba)}, miesto pre ďalší pribudne každých ${N.dopln} h. Za deň tak zarobíš najviac ${suma(Math.floor(24 / N.dopln) * p.vlak * nas)}.${N.jazdec ? ` Rušňovodič dostane k odmene o ${N.jazdec} % viac.` : ''}</p>`;
    if (p.ja) return [p.n, `<p><b>Podnik je tvoj.</b> Teraz ti zaplatí za ${vl(p.z)}${p.dalsi ? `, miesto pre ďalší pribudne o ${cas(p.dalsi)}` : ''}. Doteraz ti zarobil ${suma(p.zar)}.</p>${maj}${zi}${p.j.length ? `<h4>Posledné vlaky</h4><ul class="sy-j">${p.j.map(([m, t, e, ja]) => `<li><b>${ja ? 'Ty' : esc(m)}</b><span>${new Date(t * 1000).toLocaleString('sk', { day: 'numeric', month: 'numeric', hour: 'numeric', minute: '2-digit' })}</span><em>${suma(e)}</em></li>`).join('')}</ul>` : ''}${kde}${ako}`, `<button type="button" data-a="bpredaj">${this.istota === id ? 'Naozaj predať' : 'Predať podnik'} za ${suma(p.vykup)}</button>`];
    return [p.n, `${kde}${maj}${zi}<p>Ten istý podnik si môže kúpiť viac hráčov. Každý zaplatí plnú cenu a má vlastný zárobok, ktorý sa s nikým nedelí. Pri predaji sa vráti ${N.vykup} % ceny.${iny && N.jazdec && p.z ? ` Keď preň povezieš náklad už teraz, dostaneš k odmene o ${N.jazdec} % viac.` : ''}</p>${ako}`, moj >= N.najviac ? `<p>Jeden hráč môže mať najviac ${N.najviac} podniky.</p>` : this.kup(p.cena, 'Kúpiť podnik', N.zap)];
  }
  /** letisko: majitelia, skutočné prílety a odlety za posledné dni, zisk, kúpa a predaj */
  d_letisko(id) {
    const N = this.L, p = N.p.find((q) => q.id === id), { esc } = this.h; if (!p) return [id, '']; const V = p.v || [], maj = V.length ? majiteliaHtml(V, esc) : '', lety = (n) => `${cislo(n)} ${n === 1 ? 'let' : n > 1 && n < 5 ? 'lety' : 'letov'}`, den = (d) => new Date(d + 'T12:00').toLocaleDateString('sk', { day: 'numeric', month: 'numeric' });
    const dni = p.d.length ? `<h4>Posledné dni</h4><ul class="sy-j">${p.d.map(([d, a, b, e, sk]) => `<li><b>${den(d)}</b><span>${sk ? `${cislo(a)} ${a === 1 ? 'prílet' : a > 1 && a < 5 ? 'prílety' : 'príletov'}, ${cislo(b)} ${b === 1 ? 'odlet' : b > 1 && b < 5 ? 'odlety' : 'odletov'}` : `odhad, ${lety(a + b)}`}</span><em>${suma(e)}</em></li>`).join('')}</ul>` : '';
    const ako = `<p>Za každý skutočný prílet a odlet dostaneš ${suma(p.let)}. V bežný deň je to ${lety(p.letov)}, teda asi ${suma(p.bezny)}. Za deň zarobíš najmenej ${suma(p.bezny * N.min / 100)} a najviac ${suma(p.bezny * N.max / 100)}.</p><p>Zisk za predošlý deň príde na účet sám, aj keď práve nejazdíš. Keď sa skutočné lety nedajú zistiť, hra ich odhadne podľa posledných dní.</p>`, zdroj = '<p><small>Údaje o letoch: <a href="https://flyitalyadsb.com/" target="_blank" rel="noopener">FlyItalyADSB</a>, licencia <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.sk" target="_blank" rel="noopener">CC BY-SA 4.0</a>, upravené na denné počty.</small></p>';
    if (p.ja) return [p.n, `<p><b>Letisko je tvoje.</b> Doteraz ti zarobilo ${suma(p.zar)}.</p>${maj}${dni}${ako}${zdroj}`, `<button type="button" data-a="bpredaj">${this.istota === id ? 'Naozaj predať' : 'Predať letisko'} za ${suma(p.vykup)}</button>`];
    if (p.caka) return [p.n, `<p>Predaj sa otvorí, keď hra spočíta týždeň skutočných letov. ${p.caka === 1 ? 'Chýba ešte 1 deň' : p.caka < 5 ? `Chýbajú ešte ${p.caka} dni` : `Chýba ešte ${p.caka} dní`}. Cena bude ${suma(p.cena)}.</p>${dni}${zdroj}`];
    return [p.n, `${maj}${ako}<p>To isté letisko si môže kúpiť viac hráčov. Každý zaplatí plnú cenu a dostáva celý zisk, s nikým sa nedelí. Pri predaji sa vráti ${N.vykup} % ceny.</p>${dni}${zdroj}`, this.kup(p.cena, 'Kúpiť letisko', N.zap)];
  }
  /** vráti true, keď tlačidlo patrí tejto karte */
  klik(a, v) {
    const { k, id } = this.vyb || {}; if (a === 'bmiesto') { const [d, m] = v.split('|'); this.M.ukaz(d, m); this.vyber(d, m); } else if (a === 'bpozvi') this.h.pozvi(); else if (a === 'bzavri') { this.vyb = null; this.M.oznac('', ''); this.detail(); }
    else if (a === 'bfilter') { this.filter[v] = !this.filter[v]; this.M.miesta(this.miesta()); this.B.querySelector(`[data-a=bfilter][data-v=${v}]`).setAttribute('aria-pressed', !!this.filter[v]); }
    else if (a === 'bks') { this.ks += +v; this.detail(); const e = this.B.querySelector(`[data-a=bks][data-v="${v}"]`); if (e) e.focus(); } else if (a === 'bchod') { const [t, m] = v.split('|'); this.h.chod(t, m); }
    else if (a === 'bkup' && k === 'stanica') this.posli('podiely', { akcia: 'kup', st: id, ks: this.ks, cena: this.S.find((s) => s.n === id).c * this.ks }, `Podiel ${this.ks} % v stanici ${id} je tvoj. Zarábať začne zajtra.`);
    else if (a === 'bkup' && k === 'sypka') this.posli('sypky', { akcia: 'kup', st: id, cena: this.Y.nast.cena }, `Silo ${id} je tvoje. Obilie v ňom už čaká na odvoz.`);
    else if (a === 'bkup' && k === 'bana') { const b = this.Z.bane.find((q) => q.id === id); this.posli('bane', { akcia: 'kup', bana: id, cena: b.cena }, `${b.n} je tvoja. Zlato v nej už čaká na odvoz.`); }
    else if (a === 'bkup' && k === 'priemysel') { const p = this.I.p.find((q) => q.id === id); this.posli('priemysel', { akcia: 'kup', podnik: id, cena: p.cena }, `${p.n}: podnik je tvoj. Zarobí za každý vlak, ktorý preň povezie náklad.`); }
    else if (a === 'bkup' && k === 'letisko') { const p = this.L.p.find((q) => q.id === id); this.posli('letiska', { akcia: 'kup', letisko: id, cena: p.cena }, `${p.n} je tvoje. Prvý zisk príde zajtra za dnešné lety.`); }
    else if (a === 'bpredaj') {
      if (this.istota !== id) { this.istota = id; this.detail(); const e = this.B.querySelector('[data-a=bpredaj]'); if (e) e.focus(); return true; } this.istota = '';
      if (k === 'bana') { const b = this.Z.bane.find((q) => q.id === id); this.posli('bane', { akcia: 'predaj', bana: id, cena: b.vykup }, `Baňa je predaná, na účet prišlo ${suma(b.vykup)}.`); } else if (k === 'letisko') { const p = this.L.p.find((q) => q.id === id); this.posli('letiska', { akcia: 'predaj', letisko: id, cena: p.vykup }, `Letisko je predané, na účet prišlo ${suma(p.vykup)}.`); } else { const p = this.I.p.find((q) => q.id === id); this.posli('priemysel', { akcia: 'predaj', podnik: id, cena: p.vykup }, `Podnik je predaný, na účet prišlo ${suma(p.vykup)}.`); }
    }
    else if (a === 'bkup' && k === 'farma') { const f = this.A.farmy.find((q) => q.id === id); this.posli('farmy', { akcia: 'kup', farma: id, cena: f.cena }, `${f.n} je tvoja farma. Prvá misia sa začína v stanici ${f.m[0].zac}.`); } else return false; return true;
  }
  formular(f) { const n = f.nazov.value.trim(); if (!n) return this.h.hlas('Napíš názov depa.', 1); this.robim(() => this.h.depoKup(this.vyb.id, n), 'Pozemok je tvoj. Teraz na ňom postav prvý objekt.'); }
  posli(k, b, ok) { return this.robim(async () => { const r = await this.h.posli(this.h.url(k), b); nastavMisieStanic(r.misieStanic); this.h.prisla(r); if (k === 'sypky') this.h.zmena(); if (k === 'farmy') this.h.farmaZmena(r); }, ok); }
  async robim(f, ok) {
    if (this.caka) return; this.caka = 1; this.B.classList.add('caka'); let t = ok, z = 0; try { await f(); } catch (e) { t = e.message; z = 1; }
    try { await this.nacitaj(); this.kresli(); } catch { /* ostane starý stav */ } this.caka = 0; this.B.classList.remove('caka'); this.h.hlas(t, z); this.h.hore();
  }
  vstup() { return false; }
}
