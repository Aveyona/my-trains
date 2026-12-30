// Karta „Všetko“ v okne Môj biznis: mapa s voľnými, mojimi a cudzími miestami, kúpa priamo z nej, zárobky a návratnosť. Čísla počíta server (includes/biznis.php), mapu kreslí src/biznis-mapa.js.
import { suma } from './misie.js';
import { POZEMKY } from './depo-pravidla.js';
import { BiznisMapa } from './biznis-mapa.js';
import { misieHtml } from './podiely.js';
import { misieStanic, jeSpecialna, nastavMisieStanic } from './misie-stanic.js';

const HRACI = 49, DRUH = { depo: 'Vlastné depo', stanica: 'Stanica', sypka: 'Sýpka', farma: 'Farma' }, KDE = { stanica: 'st', sypka: 'sy' }, TRI = ['Depo', 'Stanice', 'Sýpky', 'Farmy'], cislo = (n) => Math.round(n).toLocaleString('sk'), den4 = (d) => d[1] + d[2] + d[3] + (d[4] || 0), dni = (n) => `${cislo(n)} ${n === 1 ? 'deň' : n < 5 ? 'dni' : 'dní'}`;

/** časti údajov: názov pre hráča, náhrada pri výpadku, kontrola odpovede */
const NIC = { maj: [], dni: [], spolu: { plat: 0, zar: 0, den: 0, predaj: 0 } }, CASTI = { R: ['zárobky', NIC, (r) => r && r.maj && r.dni && r.spolu], S: ['stanice', [], Array.isArray], P: ['tvoje podiely', { ja: [], nast: { hrac: 0, zap: 0 } }, (r) => r && r.ja && r.nast], Y: ['silá', { ja: [], sila: [], nast: { cena: 0, zap: 0 } }, (r) => r && r.ja && r.sila && r.nast], D: ['depá hráčov', [], Array.isArray], A: ['farmy', { farmy: [], zap: 0, opak: 0 }, (r) => r && Array.isArray(r.farmy)] };

export class Biznis {
  /** h ako v podiely.js a k tomu: url(k) adresa rozhrania, depo() → { ja, obs, N }, depoKup(pozemok, názov), chod(karta, id), stanice = [{ name, lon, lat }] v stupňoch * 1e7, mapa, kolaje = adresy súborov */
  constructor(h) { this.h = h; this.vyb = null; this.ks = 1; this.filter = { z: 1, s: 1 }; }
  async otvor(B) {
    this.B = B; if (this.M) this.M.zrus(); this.M = null; B.innerHTML = '<p>Načítavam mapu a zárobky…</p>';
    try { await this.nacitaj(); if (this.B === B) { this.kresli(); this.znova(B, 0); } } catch (e) { B.innerHTML = `<p class="zle">${this.h.esc(e.message)}</p>`; }
  }
  /** každá časť sa načíta zvlášť: keď jedna zlyhá, mapa sa ukáže bez nej (alebo so starým stavom) a znova() ju doplní; co = len tieto časti */
  async nacitaj(co = Object.keys(CASTI)) {
    const { nacitaj, posli, url } = this.h, stav = (k) => posli(url(k), { akcia: 'stav' }), Z = { R: () => posli(url('biznis'), {}), S: () => nacitaj(url('podiely')), P: () => stav('podiely'), Y: () => stav('sypky'), D: () => nacitaj(url('pozemky')), A: () => stav('farmy') };
    this.chyba = (await Promise.all(co.map(async (k) => { try { const r = await Z[k](); if (!CASTI[k][2](r)) throw new Error('neúplná odpoveď'); this[k] = r; } catch (e) { console.warn('Môj biznis, ' + CASTI[k][0], e.message); this[k] = this[k] || CASTI[k][1]; return k; } }))).filter(Boolean);
  }
  /** chýbajúce časti skúša po 3, 6, 12, 24 a 48 sekundách, kým je karta otvorená */
  async znova(B, n) {
    if (!this.chyba.length || n > 4) return; await new Promise((r) => setTimeout(r, 3000 * 2 ** n)); if (this.B !== B || !B.offsetParent) return;
    if (!this.caka) { const pred = this.chyba.length; await this.nacitaj(this.chyba); if (this.B !== B) return; if (this.chyba.length < pred) { const f = B.querySelector('.bz-d input'), t = f && f.value; this.kresli(); const e = B.querySelector('.bz-d input'); if (e && t) e.value = t; } }
    this.znova(B, n + 1);
  }
  /** stanice s misiami: názov => { z, s } základné a špeciálne, 1 = zamknuté, 2 = aspoň jedna sa dá hrať */
  sMisiami() { const O = new Map(); for (const m of misieStanic()) { const q = O.get(m.st) || {}, k = jeSpecialna(m) ? 's' : 'z'; q[k] = Math.max(q[k] || 1, m.ok ? 2 : 1); O.set(m.st, q); } return O; }
  /** všetky miesta na mape: s = vo voľné, mo moje, cu cudzie alebo vypredané, ne podiely sa nepredávajú; mi = hviezdy misií podľa filtra */
  miesta() {
    const { ja, obs, N } = this.h.depo(), bez = N.bez || [], O = new Map(this.D.map((d) => [d.p, d])), G = new Map(this.h.stanice.map((s) => [s.name, s])), moje = new Set(this.P.ja.map((j) => j.n)), mx = Math.max(1, ...this.S.filter((s) => !s.m).map((s) => s.z)), L = [], MI = this.sMisiami(), F = this.filter, mi = (n) => { const q = MI.get(n), o = q && { z: F.z && q.z, s: F.s && q.s }; return o && (o.z || o.s) ? o : null; };
    for (const p of POZEMKY) { const m = ja && ja.poz === p.id, o = obs.has(p.id); if (m || o || !bez.includes(p.m)) L.push({ k: 'depo', id: p.id, m: p.m, n: p.n, lo: p.lo / 1e7, la: p.la / 1e7, u: p.u, s: m ? 'mo' : o ? 'cu' : 'vo', t: m ? 'Tvoj' : o ? (O.get(p.id) || {}).m || 'Iný hráč' : suma(N.pozemok) }); }
    for (const s of this.S) { const g = G.get(s.n); if (g) L.push({ k: 'stanica', id: s.n, n: s.n, mi: mi(s.n), lo: g.lon / 1e7, la: g.lat / 1e7, v: Math.min(1, s.z / mx), s: moje.has(s.n) ? 'mo' : s.p < HRACI ? 'vo' : 'cu' }); }
    for (const n of MI.keys()) { const g = G.get(n); if (g && mi(n) && !this.S.some((s) => s.n === n)) L.push({ k: 'stanica', id: n, n, mi: mi(n), lo: g.lon / 1e7, la: g.lat / 1e7, v: 0, s: 'ne' }); }
    for (const s of this.Y.sila) L.push({ k: 'sypka', id: s.st, n: 'Silo ' + s.st, lo: s.lo, la: s.la, s: this.Y.ja.some((j) => j.st === s.st) ? 'mo' : s.m ? 'cu' : 'vo' });
    for (const f of this.A.farmy) L.push({ k: 'farma', id: f.id, n: f.n, lo: f.lo, la: f.la, s: f.ja ? 'mo' : 'vo' }); return L;
  }
  kresli() {
    const M = this.M || new BiznisMapa({ mapa: this.h.mapa, kolaje: this.h.kolaje, vyber: (q) => this.vyber(q.k, q.id) }); this.M = M;
    this.B.innerHTML = `${this.chyba.length ? `<p class="zle bz-ch" role="status">Teraz sa nenačítalo: ${this.chyba.map((k) => CASTI[k][0]).join(', ')}. Hra to o chvíľu skúsi znova.</p>` : ''}<div class="bz"><div class="bz-b"><div class="bz-d" aria-live="polite"></div><div class="bz-l"></div></div><div class="bz-m"><div class="bz-c"></div><ul class="bz-g"><li class="vo">Voľné</li><li class="mo">Tvoje</li><li class="cu">Iných hráčov</li><li class="k">Stanica</li><li class="s">Silo</li>${this.A.farmy.length ? '<li class="fa">Farma</li>' : ''}<li class="p">Počet voľných pozemkov</li></ul>${this.filtre()}</div><div class="bz-h"></div></div>`;
    this.B.querySelector('.bz-c').append(M.el); M.miesta(this.miesta()); this.lavy(); this.graf(); this.detail();
  }
  /** prepínače hviezd, rovnaké ako na Mape vlakov */
  filtre() { const M = [...this.sMisiami()].filter(([n]) => this.h.stanice.some((s) => s.name === n)).map(([, q]) => q), t = (k, n) => { const p = M.filter((q) => q[k]).length; return p ? `<button type="button" data-a="bfilter" data-v="${k}" aria-pressed="${!!this.filter[k]}"><i class="${k}">★</i>${n} <span>${p}</span></button>` : ''; }; return M.length ? `<div class="bz-f" role="group" aria-label="Stanice s misiami"><b>Stanice s misiami</b>${t('z', 'Základné')}${t('s', 'Špeciálne')}<small>Zlatá hviezda sa dá hrať, biela je zamknutá. Špeciálne treba odomknúť.</small></div>` : ''; }
  lavy() {
    const { esc } = this.h, { maj, spolu: s } = this.R, E = this.B.querySelector('.bz-l'), nazov = (q) => (q.k === 'sypka' ? 'Silo ' : '') + q.n;
    if (this.chyba.includes('R') && !maj.length) { E.innerHTML = '<h3>Tvoj majetok</h3><p>Zárobky sa ešte nenačítali.</p>'; return; } E.innerHTML = maj.length ? `<p>Zarobené za všetko</p><strong>${suma(s.zar)}</strong><div class="bz-r"><span>Vložené ${suma(s.plat)}</span><span>Vrátilo sa ${cislo(s.zar / Math.max(1, s.plat) * 100)} %</span></div><div class="bz-r"><span>Priemerne za deň ${suma(s.den)}</span><span>Pri predaji ${suma(s.predaj)}</span></div><ul>${maj.map((q) => `<li><button type="button" data-a="bmiesto" data-v="${q.k}|${esc(q.kde)}"><b>${esc(nazov(q))}</b><em>${q.den ? '+' + suma(q.den) + ' za deň' : 'zatiaľ nič'}</em><small>${DRUH[q.k]}${q.k === 'stanica' ? `, ${q.ks} %` : q.k === 'farma' ? (q.ks ? ', zachránená' : ', v nákaze') : ''}</small><small>zarobilo ${suma(q.zar)} z ${suma(q.plat)}</small><i><b style="width:${Math.min(100, q.zar / Math.max(1, q.plat) * 100).toFixed(1)}%"></b></i><small>${q.k === 'farma' && !q.ks ? 'Zarábať začne po troch misiách' : q.vrati === null ? 'Návratnosť ukážeme po prvom zisku' : q.vrati ? `Cena sa vráti asi o ${dni(q.vrati)}` : 'Cena sa už vrátila'}</small></button></li>`).join('')}</ul>` : `<h3>Zatiaľ nič nevlastníš</h3><p>Na mape vidíš, čo je voľné. Klikni na miesto, uvidíš cenu aj zárobok a môžeš ho hneď kúpiť.</p><ul class="bz-u"><li><b>Pozemok na depo</b> ${suma(this.h.depo().N.pozemok)}</li>${this.S.length ? `<li><b>Podiel v stanici</b> 1 % už od ${suma(Math.min(...this.S.filter((q) => !q.m && q.p < HRACI).map((q) => q.c)))}</li>` : ''}${this.Y.sila.length ? `<li><b>Silo na obilie</b> ${suma(this.Y.nast.cena)}</li>` : ''}${this.A.farmy.map((f) => `<li><b>${this.h.esc(f.n)}</b> farma s tromi misiami za ${suma(f.cena)}</li>`).join('')}</ul>`;
  }
  graf() {
    const D = this.R.dni, mx = Math.max(0, ...D.map(den4)), E = this.B.querySelector('.bz-h'); if (!mx) { E.innerHTML = this.R.maj.length ? '<h3>Posledných 14 dní</h3><p>Zatiaľ bez príjmu. Zisk sa pripíše v deň, keď dokončíš jazdu online.</p>' : ''; E.hidden = !this.R.maj.length; return; }
    const den = (d) => { const [, m, x] = d.split('-').map(Number); return `${x}. ${m}.`; }; E.innerHTML = `<div class="bz-r"><h3>Posledných 14 dní</h3><span class="bz-k">${TRI.map((t, i) => `<span class="f${i}">${t}</span>`).join('')}</span></div><ol>${D.map((d) => { const s = den4(d), t = `${den(d[0])}: ${s ? TRI.map((n, i) => d[i + 1] && `${n} ${suma(d[i + 1])}`).filter(Boolean).join(', ') : 'bez príjmu'}`; return `<li title="${t}"><span class="mt-sr">${t}</span><div aria-hidden="true">${[3, 2, 1, 0].map((i) => (d[i + 1] ? `<i class="f${i}" style="height:${(d[i + 1] / mx * 100).toFixed(1)}%"></i>` : '')).join('')}</div><small aria-hidden="true">${den(d[0]).split(' ')[0]}</small></li>`; }).join('')}</ol><p>Najlepší deň: ${suma(mx)}</p>`;
  }
  vyber(k, id) { this.vyb = { k, id }; this.ks = 1; this.h.hlas(''); this.detail(); const e = this.B.querySelector('.bz-d'); e.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
  detail() {
    const E = this.B.querySelector('.bz-d'), v = this.vyb; E.hidden = !v; if (!v) return; const [n, t, a] = this['d_' + v.k](v.id); E.innerHTML = `<button type="button" data-a="bzavri" aria-label="Zavrieť podrobnosti">×</button><h3>${this.h.esc(n)}</h3>${t}${a || ''}`;
  }
  kup(cena, text, on, a = 'bkup') { const ch = cena - this.h.penaze(); return `<button type="${a ? 'button' : 'submit'}" class="main"${a ? ` data-a="${a}"` : ''}${ch > 0 || !on ? ' disabled' : ''}>${text} za ${suma(cena)}</button>${!on ? '<p>Kupovanie je teraz vypnuté.</p>' : ch > 0 ? `<p class="zle">Chýba ti ${suma(ch)}.</p>` : ''}`; }
  d_depo(id) {
    const { ja, obs, N } = this.h.depo(), { esc } = this.h, p = POZEMKY.find((q) => q.id === id), d = this.D.find((q) => q.p === id);
    if (ja && ja.poz === id) return [ja.nazov, `<p>Tvoj pozemok ${esc(p.n)}. ${ja.o.length ? 'Môžeš ho prestavať alebo pristavať.' : 'Je prázdny, postav na ňom prvý objekt.'}</p>`, '<button type="button" class="main" data-a="bchod" data-v="depo">Stavať na pozemku</button>'];
    if (obs.has(id)) return [d ? d.n : p.n, `<p>Pozemok ${esc(p.n)} patrí ${d && d.m ? `hráčovi ${esc(d.m)}` : 'inému hráčovi'}.</p>`]; const t = '<p>Voľný pozemok 90 × 40 metrov pri trati. Kancelária na ňom zarába každý deň, keď jazdíš.</p>'; if (ja) return [p.n, t + '<p>Jeden hráč môže mať jedno depo. Ak chceš tento pozemok, najprv svoje depo predaj.</p>'];
    return [p.n, t, `<form><label>Názov depa<input name="nazov" maxlength="28" required value="${esc(('Depo ' + (this.h.meno() || '')).trim().slice(0, 28))}"></label>${this.kup(N.pozemok, 'Kúpiť pozemok', N.stavat, '')}</form>`];
  }
  d_stanica(id) {
    const mi = misieHtml(id, this.h.esc), s = this.S.find((q) => q.n === id); if (!s) return [id, mi + '<p>Podiely sa v tejto stanici nepredávajú.</p>'];
    const j = this.P.ja.find((q) => q.n === id), N = this.P.nast, mam = j ? j.ks : 0, max = Math.min(HRACI - s.p, N.hrac - mam), k = (this.ks = Math.max(1, Math.min(this.ks, max))), viac = `<button type="button" data-a="bchod" data-v="st|${this.h.esc(id)}">Podrobnosti stanice</button>`;
    if (s.m) return [id, `<p>${this.h.esc(s.m)}</p>${mi}`, viac]; const t = `${mi}<p>${mam ? `Máš ${mam} %. ` : ''}Voľných je ${HRACI - s.p} %. Denne tu zastaví ${cislo(s.v[0] + s.v[1] + s.v[2])} vlakov.</p>`; if (this.chyba.includes('P') && !N.hrac) return [id, t + '<p>Kúpa podielu sa ešte nenačítala, skús to o chvíľu.</p>', viac]; if (max < 1) return [id, t + `<p>${s.p >= HRACI ? 'Všetky podiely sú predané.' : `Máš najviac, koľko môže mať jeden hráč, ${N.hrac} %.`}</p>`, viac];
    return [id, t, `<div class="ps-c" role="group" aria-label="Počet percent"><button type="button" data-a="bks" data-v="-1" aria-label="O jedno percento menej"${k <= 1 ? ' disabled' : ''}>−</button><output>${k} %</output><button type="button" data-a="bks" data-v="1" aria-label="O jedno percento viac"${k >= max ? ' disabled' : ''}>+</button><span>asi ${suma(s.z * k / 100)} za deň</span></div>${this.kup(s.c * k, `Kúpiť ${k} %`, N.zap)}${viac}`];
  }
  d_sypka(id) {
    const s = this.Y.sila.find((q) => q.st === id), j = this.Y.ja.find((q) => q.st === id), N = this.Y.nast, n = 'Silo ' + id, z = s.m || j ? `V sile čaká obilie na ${(j || s).z} z ${N.zasoba} vlakov.` : '', viac = `<button type="button" data-a="bchod" data-v="sy|${this.h.esc(id)}">Podrobnosti sila</button>`;
    if (j) return [n, `<p>Tvoje silo. ${z} Zarobilo ${suma(j.zar)}.</p>`, viac]; if (s.m) return [n, `<p>Silo patrí hráčovi ${this.h.esc(s.m)}. ${z}</p>`, viac];
    return [n, `<p>Za každý vlak obilia, ktorý odtiaľto odvezie ktorýkoľvek hráč, dostaneš ${suma(N.vlak)}.</p>`, this.Y.ja.length >= N.najviac ? `<p>Jeden hráč môže mať najviac ${N.najviac} silá.</p>` : this.kup(N.cena, 'Kúpiť silo', N.zap)];
  }
  /** farma: cena, tri misie po poradí, príjem po záchrane a koľko hráčov treba */
  d_farma(id) {
    const f = this.A.farmy.find((q) => q.id === id), { esc } = this.h; if (!f) return [id, '']; const i = f.m.findIndex((q) => !q.ok), sam = f.hraci < 2;
    const M = `<ol class="bz-mi">${f.m.map((q, k) => `<li class="${f.ja ? (q.ok ? 'ok' : k === i ? 'ide' : '') : ''}"><b>${esc(q.n)}</b><span>${esc(q.zac)} › ${esc(q.ciel)}</span><em>${suma(q.eur)}</em>${q.min ? `<small>Limit ${q.min >= 60 ? `${q.min / 60 | 0} h ${q.min % 60} min` : `${q.min} min`}</small>` : ''}${f.ja ? `<small>${q.ok ? 'Splnená' : k === i ? 'Môžeš ju hrať' : 'Odomkne sa po predchádzajúcej'}</small>` : ''}</li>`).join('')}</ol><p>Odmeny sú pre ľahkú obtiažnosť, v normálnej sú dvojnásobné a v náročnej päťnásobné. Opakovaná misia dáva ${this.A.opak} %.</p>`, hr = sam ? '<p>Misie môžeš hrať aj sám a nemajú časový limit.</p>' : `<p><b>Tieto misie sa sám hrať nedajú, potrebuješ druhého hráča.</b> ${f.cas ? 'Všetky tri sú na čas.' : 'Časový limit nemajú.'}</p>`, ako = sam || f.zach ? '' : `<h4>Ako pozvať druhého hráča</h4><ol><li>Klikni na Pozvať druhého hráča a vyber, s kým pôjdeš.</li><li>Pozvi ho ako veterinára. Stačí, že farmu máš ty.</li><li>Keď pozvánku prijme, spusti misiu. Ty vedieš vlak, on robí úlohy, keď vlak stojí, a dostane až polovicu tvojej odmeny.</li></ol>${f.ja ? '<p class="tl2"><button type="button" class="main" data-a="bpozvi">Pozvať druhého hráča</button></p>' : ''}`;
    if (f.zach) return [f.n, `<p>Farma je zachránená. Každý deň, keď dokončíš jazdu online, zarobí ${suma(f.prijem)}. Doteraz zarobila ${suma(f.zar)}.</p>${M}`];
    if (f.ja) return [f.n, `<p>Farma je v nákaze. Ďalšia misia je <b>${esc(f.m[i].n)}</b>: v ponuke Hrať zvoľ Jazda online, stanicu ${esc(f.m[i].zac)} a nákladný vlak.</p>${hr}${ako}${M}`];
    return [f.n, `<p>Farma pri trati v stanici ${esc(f.st)} je uzavretá pre nákazu zvierat. Kúpou sa ti odomknú tri misie. Keď ich splníš, farma je zachránená a zarába ${suma(f.prijem)} za deň, keď jazdíš.</p>${hr}${ako.replace('Klikni na Pozvať druhého hráča a vyber,', 'Po kúpe klikni na Pozvať druhého hráča a vyber,')}${M}${this.A.vsetky ? `<p>Za záchranu všetkých fariem dostaneš navyše ${suma(this.A.vsetky)} a odznak.</p>` : ''}`, this.kup(f.cena, 'Kúpiť farmu', this.A.zap)];
  }
  /** vráti true, keď tlačidlo patrí tejto karte */
  klik(a, v) {
    const { k, id } = this.vyb || {}; if (a === 'bmiesto') { const [d, m] = v.split('|'); this.M.ukaz(d, m); this.vyber(d, m); } else if (a === 'bpozvi') this.h.pozvi(); else if (a === 'bzavri') { this.vyb = null; this.M.oznac('', ''); this.detail(); }
    else if (a === 'bfilter') { this.filter[v] = !this.filter[v]; this.M.miesta(this.miesta()); this.B.querySelector(`[data-a=bfilter][data-v=${v}]`).setAttribute('aria-pressed', !!this.filter[v]); }
    else if (a === 'bks') { this.ks += +v; this.detail(); const e = this.B.querySelector(`[data-a=bks][data-v="${v}"]`); if (e) e.focus(); } else if (a === 'bchod') { const [t, m] = v.split('|'); this.h.chod(t, m); }
    else if (a === 'bkup' && k === 'stanica') this.posli('podiely', { akcia: 'kup', st: id, ks: this.ks, cena: this.S.find((s) => s.n === id).c * this.ks }, `Podiel ${this.ks} % v stanici ${id} je tvoj. Zarábať začne zajtra.`);
    else if (a === 'bkup' && k === 'sypka') this.posli('sypky', { akcia: 'kup', st: id, cena: this.Y.nast.cena }, `Silo ${id} je tvoje. Obilie v ňom už čaká na odvoz.`);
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
