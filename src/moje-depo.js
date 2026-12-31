// Obrazovka „Môj biznis“: karta Vlastné depo a karta Stanice (src/podiely.js). Depo: výber a kúpa pozemku, stavanie na pláne zhora, vystavenie vozidiel a predaj. Peniaze a miesto overuje server (includes/pozemky.php).
import * as THREE from 'three';
import { suma } from './misie.js';
import { DRUHY, POZEMKY, KOLAJ, KROK, pozemok, zle, dovnutra, volne, prichyt, cena, vPonuke, cenaPoz, kolajDnu, vHaleDepa, OS } from './depo-pravidla.js';
import { postavDepo, zrusDepo } from './depo-tvary.js';
import { vozidlo, vystav, zrusVozidla } from './vlastne-depa.js';
import { najdiRusen } from './modely/rusne/index.js';
import { VAGONY } from './modely/vagony/index.js';
import { Podiely } from './podiely.js';
import { Sypky } from './sypky.js';
import { Biznis } from './biznis.js';
import { Financie } from './biznis-financie.js';
import { Banka } from './banka.js';
import { Bohati } from './bohati.js';
import { Potvrdenie } from './potvrdenie.js';
import { Centrala } from './centrala.js';
import { Obchod } from './obchod.js';

const KRATKO = { hala: 'Hala', sklad: 'Sklad', kanc: 'Kancelária', kolaj: 'Koľaj', plocha: 'Plocha', plot: 'Plot', lampa: 'Lampa', tabula: 'Tabuľa', bunker: 'Bunker' }, FARBA = { hala: '#8fa3ad', sklad: '#8ea689', kanc: '#d8c79a', kolaj: '#a58c74', plocha: '#8b8a84', lampa: '#ffd27a', tabula: '#4f86d9', bunker: '#7f8a72' };
const kopia = (O) => O.map((o) => ({ ...o, ...(o.v && { v: [...o.v] }) }));
export const metrov = (v) => (Math.round(v * 10) / 10).toLocaleString('sk') + ' m';

export class MojeDepo {
  /** h = { app, url, hrac, esc, posli(url, telo), prisla(odpoveď) → uloží profil a garáž, zmena() → depá v krajine sa načítajú znova, renderer, ukaz(pozemok) → pohľad v hre, herna() → vstup do herne v Ružomberku, nepovinné, stanice = [{ name, lon, lat }] pre mapu } */
  constructor(h) {
    this.h = h; const E = (this.el = document.createElement('div')); E.className = 'mt-menu mt-karta mt-md'; E.hidden = true; E.setAttribute('role', 'dialog'); E.setAttribute('aria-label', 'Môj biznis'); E.innerHTML = '<div class="mt-card"></div>'; h.app.append(E); this.K = E.firstChild; this.otazka = new Potvrdenie(E, h.esc, () => this.penaze); this.potvrd = (o) => this.otazka.pytaj(o); this.O = []; this.vyb = null; this.uhol = 0.6; this.tab = 'ma';
    const kryt = { dvojica: h.dvojica && { ma: h.dvojica.ma, ukaz: (n) => { this.zavri(); h.dvojica.ukaz(n); } }, maHernu: () => !!h.herna, esc: h.esc, posli: h.posli, nacitaj: async (u) => { const r = await fetch(u, { credentials: 'same-origin' }); if (!r.ok) throw new Error('Údaje sa nepodarilo načítať. Skús to o chvíľu znova.'); return r.json(); }, penaze: () => this.penaze, potvrd: this.potvrd, hlas: (t, z) => this.hlas(t, z), hore: () => { this.el.scrollTop = 0; }, prisla: (r) => { h.prisla({ garaz: h.hrac.garaz, ...r }); this.K.querySelector('.md-h b').textContent = suma(this.penaze); } }, H = (k) => ({ ...kryt, url: (h.url || '').replace(/pozemky(?=$|[?&])/, k) }); const bi = { ...kryt, okno: () => this.K, relief: (h.hrac.mapa || '').replace('mapa-sr.json', 'relief-sr.webp'), url: (k) => H(k).url, zmena: () => h.zmena(), farmaZmena: (r) => h.farmaZmena && h.farmaZmena(r), pozvi: () => { this.zavri(); h.pozvi(); }, meno: () => h.hrac.meno, depo: () => ({ ja: this.ja, obs: this.obs, N: this.N }), depoKup: async (poz, nazov) => { this.prijmi(await h.posli(h.url, { akcia: 'kup', poz, nazov, cena: cenaPoz(pozemok(poz), this.N) }), 1); h.zmena(); }, chod: (t, id) => this.chod(t, id), stanice: h.stanice || [], mapa: h.hrac.mapa, kolaje: (h.hrac.mapa || '').replace('mapa-sr', 'pozemky-kolaje') }; this.karty = { ma: new Biznis(bi), fi: new Financie(bi), ba: new Banka(bi), bo: new Bohati(bi), cb: new Centrala(bi), ob: new Obchod(bi), st: new Podiely(H('podiely')), sy: new Sypky({ ...H('sypky'), adresa: (k) => H(k).url, chod: (t, id) => this.chod(t, id), zmena: () => h.zmena() }) }; /* ďalšie karty okna */ E.addEventListener('click', (e) => { if (this.tab === 'sy') this.karty.sy.mapka(e); });
    E.addEventListener('input', (e) => { const k = this.karty[this.tab]; if (k) k.vstup(e.target); });
    E.addEventListener('click', (e) => { const b = e.target.closest('button[data-a]'); if (e.target.closest('[data-x]')) this.zavri(); else if (b && !b.disabled) this.klik(b.dataset.a, b.dataset.v); }); E.addEventListener('keydown', (e) => this.klaves(e)); addEventListener('keydown', (e) => { if (e.key === 'Escape' && !E.hidden && !E.contains(e.target)) this.klaves(e); }, true); /* Escape zavrie stránku aj bez kliknutia do nej */
    h.app.addEventListener('click', (e) => { const b = !E.hidden && e.target.closest('.mt-hm nav [data-m]'); if (!b || b.dataset.m === 'cela' || b.dataset.m === 'inst') return; if (b.dataset.m !== 'mdepo') this.zavri(); if (!E.hidden) { e.stopPropagation(); e.preventDefault(); } }, true); // iná položka menu okno zavrie
    E.addEventListener('change', (e) => { const v = e.target.dataset.voz; if (v) this.vystavVozidlo(v, e.target.checked); }); E.addEventListener('submit', (e) => { e.preventDefault(); this.formular(e.target); });
  }
  get zmenene() { return !!this.ja && JSON.stringify(this.O) !== JSON.stringify(this.ja.o); }
  get penaze() { return (this.h.hrac.profil && this.h.hrac.profil.peniaze) || 0; }
  /** okno zakrýva celú hru; 3D náhľad depa sa kreslí svojím vlastným cyklom */
  get cela() { return !this.el.hidden; }
  zavri() { if (this.zmenene && !this.odist) { this.odist = 1; return this.hlas('Nekúpené zmeny sa stratia. Klikni ešte raz, alebo ich najprv kúp.', 1); } this.otazka.hotovo(false); this.el.hidden = true; this.stranka(false); this.koniecNahladu(); }
  /** okno je stránka hlavného menu: Hrať pod ním nesmie presvitať a v ponuke je označené Môj biznis */
  stranka(on) {
    const { app } = this.h, T = [...app.querySelectorAll('.mt-hm nav [data-m]')], oz = (b) => T.forEach((q) => { if (q === b) q.setAttribute('aria-current', 'page'); else q.removeAttribute('aria-current'); });
    if (on === app.classList.contains('mt-stavby')) return; if (on) { this.pred = T.find((q) => q.hasAttribute('aria-current')); oz(T.find((q) => q.dataset.m === 'mdepo')); } else oz(this.pred); app.classList.toggle('mt-stavby', on);
  }
  /** otvorí stanicu n na karte Stanice */
  otvorStanicu(n) { this.tab = 'st'; this.karty.st.chcem = n; return this.otvor(); }
  async otvor() {
    this.el.hidden = false; this.stranka(true); this.odist = 0; this.K.innerHTML = '<h2>Môj biznis</h2><p>Načítavam…</p><div class="go"><button type="button" data-x>Zavrieť</button></div>';
    const T = (this.pokus = {}), stav = async (n) => { try { return await this.h.posli(this.h.url, { akcia: 'stav' }); } catch (e) { if (n > 2) throw e; await new Promise((r) => setTimeout(r, 1500 * 2 ** n)); if (this.pokus !== T || this.el.hidden) return null; return stav(n + 1); } }; /* krátky výpadok servera okno prečká samo */
    try { const r = await stav(0); if (r && this.pokus === T) this.prijmi(r); } catch (e) { this.K.innerHTML = `<h2>Môj biznis</h2><p>${this.h.esc(e.message)}</p><div class="go"><button type="button" data-x>Zavrieť</button></div>`; }
  }
  /** otvorí okno rovno pri stanici n na karte Stanice */
  /** otvorí inú kartu, prípadne v nej rovno stanicu alebo silo */
  async chod(t, id) { this.tab = t; if (t === 'ma' && id) { this.karty.ma.chcem = id; id = 0; } await this.kresli(); if (id && this.karty[t] && this.tab === t) this.karty[t].vyber(id); this.el.scrollTop = 0; }
  prijmi(r, bez) { this.ja = r.ja; this.obs = new Set(r.obs); this.maj = r.maj || {}; this.N = r.nast; this.zam = new Set(r.zamok || []); this.O = r.ja ? kopia(r.ja.o) : []; this.vyb = null; this.odist = 0; this.volba = null; this.presun = 0; if (r.profil) this.h.prisla(r); if (!bez) this.kresli(); else this.K.querySelector('.md-h b').textContent = suma(this.penaze); }
  async posli(b) {
    if (this.caka) return; this.caka = 1; this.K.classList.add('caka'); try { const r = await this.h.posli(this.h.url, b); this.prijmi(r); this.h.zmena(); if (r.hlavne && this.h.misie) this.h.misie(r); /* bunker otvára vojenské misie */ return true; } catch (e) { this.hlas(e.message, 1); return false; } finally { this.caka = 0; this.K.classList.remove('caka'); }
  }
  hlas(t, zleT) { const e = this.K.querySelector('.md-hl'); if (e) { e.textContent = t || ''; e.classList.toggle('zle', !!zleT); } }

  // ---------------------------------------------------------------- obsah
  kresli() {
    this.koniecNahladu(); const st = this.karty[this.tab], krok = !this.ja ? (this.volba ? 2 : 1) : this.ja.o.length ? 4 : 3; this.K.classList.toggle('sir', this.tab === 'ma'); this.K.innerHTML = `<div class="md-h"><h2>Môj biznis</h2><span>Na účte <b>${suma(this.penaze)}</b></span></div><div class="ps-t">${[['ma', 'Mapa'], ['fi', 'Príjmy a výdavky'], ['ba', 'Banka'], ['cb', 'Centrálna banka'], ['ob', 'Obchod'], ['bo', 'Hráči'], ['depo', 'Vlastné depo'], ['st', 'Stanice'], ['sy', 'Farmy a priemysel']].map(([k, t]) => `<button type="button" data-a="tab" data-v="${k}" aria-pressed="${k === this.tab}">${t}</button>`).join('')}<button type="button" class="md-x" data-x>Späť do hry</button></div>${st ? '<p class="md-hl" role="alert"></p><div class="md-o"></div>' : `${this.ja ? `<h3>${this.h.esc(this.ja.nazov)}</h3>` : ''}<ol class="md-k">${['Vyber pozemok', 'Kúp ho', 'Postav objekty', 'Hotové depo'].map((t, i) => `<li class="${i + 1 < krok ? 'ok' : i + 1 === krok ? 'ide' : ''}"${i + 1 === krok ? ' aria-current="step"' : ''}>${t}</li>`).join('')}</ol><p class="md-t" role="status"></p><div class="md-o"></div><p class="md-hl" role="alert"></p>`}`; { const a = this.K.querySelector('.ps-t [aria-pressed=true]'), p = a && a.parentNode; if (p && p.scrollWidth > p.clientWidth) p.scrollLeft += a.getBoundingClientRect().left - p.getBoundingClientRect().left - (p.clientWidth - a.offsetWidth) / 2; } /* na telefóne je otvorená karta vždy v zábere */ if (st) return st.otvor(this.K.querySelector('.md-o'));
    if (this.ja && !this.presun) this.stavanie(); else this.ponuka(); this.teraz();
  }
  /** riadok „Teraz“: čo má hráč práve urobiť */
  teraz() {
    const N = this.N, m = this.ja && pozemok(this.ja.poz); let t;
    if (!this.ja) t = !N.stavat ? 'Kupovanie pozemkov je teraz vypnuté.' : this.volba ? 'Napíš názov depa a klikni na Kúpiť pozemok.' : 'Vyber si voľný pozemok. Má 90 × 40 metrov a po postavení haly naň zadarmo povedie koľaj zo skutočnej trate.';
    else if (this.volba) t = 'Potvrď presun. Je zadarmo, stavby idú s tebou a pôvodný pozemok sa uvoľní.'; else if (this.presun) t = 'Vyber si nové miesto. Kým presun nepotvrdíš, depo ostáva tam, kde je.';
    else if (this.zmenene) t = 'Potiahni objekty na miesto. Zelený stojí dobre, červený treba posunúť. Potom klikni na <b>Kúpiť a postaviť</b>, dovtedy nič neplatíš.';
    else if (!this.O.length) t = (m && m.od ? 'Pozemok je zatiaľ prázdny. Keď naň postavíš <b>halu</b>, zadarmo k nemu pribudne prípojka z trate. ' : 'Pridaj prvý objekt zo zoznamu. ') + '<b>Hala</b> zlacní opravy tvojich vozidiel.';
    else t = `Depo stojí pri trati, ${this.h.esc(m ? m.m : '')}. Vidia ho všetci hráči, ktorí idú okolo.${this.O.some((o) => o.t === 'kolaj' && !(o.v || []).length) ? ' Klikni na koľaj a vystav na nej vlastné vozidlá.' : ''}${this.oKolaji(m)}`;
    this.K.querySelector('.md-t').innerHTML = '<b>Teraz:</b> ' + t;
  }
  /** kam vedie prípojka */
  oKolaji(m) { if (!m || !m.od) return m && m.star ? ' Na trať sa toto miesto pripojiť nedá, pod plánom sa môžeš zadarmo presunúť tam, kam vedie koľaj.' : ''; return !this.O.some((o) => o.t === 'hala') ? ' Prípojka z trate pribudne zadarmo, keď postavíš halu.' : vHaleDepa(this.O, m) ? ' Koľaj z trate vedie až do haly.' : ' Koľaj z trate končí pred halou. Posuň halu na prerušovanú čiaru a uvoľni k nej cestu.'; }
  ponuka() {
    const { esc } = this.h, N = this.N, pr = !!this.ja, B = this.K.querySelector('.md-o'), v = this.volba && pozemok(this.volba), D = [...new Set(POZEMKY.filter((p) => vPonuke(p, N)).map((p) => p.m))];
    if (v && pr) { B.innerHTML = `<h3>Presunúť depo ${esc(this.ja.nazov)} na ${esc(v.n)}</h3><p>Presun je zadarmo. Všetky stavby aj vystavené vozidlá idú s tebou, hala sa postaví rovno na prípojku z trate. Naspäť sa presunúť nedá.</p><div class="go"><button type="button" class="main" data-a="presunut" data-v="${v.id}">Presunúť zadarmo</button><button type="button" data-a="spat">Späť na výber</button></div>`; return; }
    const C = v ? cenaPoz(v, N) : 0; if (v) { const malo = this.penaze < C; B.innerHTML = `<form class="md-f"><h3>${esc(v.n)}</h3><p>Pozemok 90 × 40 metrov za ${suma(C)}. Koľaj z trate pribudne zadarmo, keď naň postavíš halu. Pri predaji dostaneš späť ${N.vykup} % z toho, čo si zaplatil.</p><label>Názov depa<input name="nazov" maxlength="28" required value="${esc(('Depo ' + (this.h.hrac.meno || '')).trim().slice(0, 28))}"></label><div class="go"><button type="submit" class="main"${malo || !N.stavat ? ' disabled' : ''}>Kúpiť pozemok za ${suma(C)}</button><button type="button" data-a="spat">Späť na výber</button></div>${malo ? `<p class="zle">Chýba ti ${suma(C - this.penaze)}. Zarobíš ich v jazde online.</p>` : ''}</form>`; B.querySelector('input').select(); return; }
    B.innerHTML = (pr ? '<p><button type="button" data-a="nepresun">Späť na moje depo</button></p>' : '') + D.map((m) => `<h3>${esc(m)}</h3><div class="md-p">${POZEMKY.filter((p) => p.m === m && vPonuke(p, N)).map((p) => { const o = this.obs.has(p.id); return `<button type="button" data-a="vyber" data-v="${p.id}"${o || !N.stavat ? ' disabled' : ''}><b>${esc(p.n)}</b><small>${o ? 'Obsadený' + (this.maj[p.id] ? ', patrí hráčovi ' + esc(this.maj[p.id]) : '') : pr ? 'Voľný, presun zadarmo' : 'Voľný, ' + suma(cenaPoz(p, N))}</small></button>`; }).join('')}</div>`).join('') + (pr ? '' : `<h3>Čo na ňom postavíš</h3><ul class="md-c">${Object.entries(DRUHY).map(([k, d]) => `<li><b>${d.n}</b> <span>${suma(N.c[k])}</span><small>${this.popis(k)}</small></li>`).join('')}</ul>`);
  }
  popis(k) { return (DRUHY[k].p + (this.zam.has(k) ? ` ${DRUHY[k].zamok}` : '')).replace(/\{(\w+)\}/g, (_, q) => this.N[q]).replace(/ %/g, '\u00a0%'); }
  stavanie() {
    const m = pozemok(this.ja.poz), S = m.od && m.sm > 0 ? -1 : 1, W = m.w / 2, H = m.h / 2, B = this.K.querySelector('.md-o');
    B.innerHTML = `<div class="md-pl"><svg viewBox="${-W - 2} ${-H - 2} ${m.w + 4} ${m.h + 9}" tabindex="0" role="application" aria-label="Plán pozemku. Šípky posúvajú vybraný objekt, R ho otočí, Delete odstráni."><defs><pattern id="md-m" width="5" height="5" patternUnits="userSpaceOnUse" x="${-W}" y="${-H}"><path d="M5 0H0V5" fill="none" stroke="rgba(255,255,255,.14)" stroke-width=".12"/></pattern></defs><rect x="${-W}" y="${-H}" width="${m.w}" height="${m.h}" fill="#3e5a34"/><rect x="${-W}" y="${-H}" width="${m.w}" height="${m.h}" fill="url(#md-m)"/>${m.od ? `<g class="tr"><path d="M${S * (W + 2)} ${OS}H${-S * W}" stroke="#c9b9a4" stroke-width=".3" stroke-dasharray="2 1.4"/><path class="pk" stroke="#e8dcc8" stroke-width=".35"/><text x="${S * (W - 13)}" y="${H + 3}">Prípojka z trate</text></g>` : `<g class="tr"><path d="M${-W} ${H + 3.2}H${W}M${-W} ${H + 4.6}H${W}" stroke="#c9b9a4" stroke-width=".35"/><text x="0" y="${H + 2.4}">Skutočná trať je na tejto strane</text></g>`}<g class="ob"></g></svg><div class="md-n"></div></div><div class="md-s"></div><div class="md-z"></div>`;
    this.svg = B.querySelector('svg'); this.svg.addEventListener('pointerdown', (e) => this.chyt(e)); this.svg.addEventListener('pointermove', (e) => this.tahaj(e)); for (const n of ['pointerup', 'pointercancel']) this.svg.addEventListener(n, () => { if (this.tah) { this.tah = null; this.obnov(); } });
    this.svg.addEventListener('wheel', (e) => { if (!this.vyb) return; e.preventDefault(); if (performance.now() - (this.tK || 0) < 90) return; this.tK = performance.now(); this.otoc(e.deltaY > 0 ? 15 : -15); }, { passive: false }); this.obnov();
  }
  /** prekreslí plán, zoznam aj cenu; tah = počas ťahania sa mení len plán */
  obnov(tah) {
    const m = pozemok(this.ja.poz), { esc } = this.h, N = this.N, chyby = this.O.map((o) => zle(o, this.O, m)), ch = chyby.find(Boolean) || ''; this.chyba = ch;
    this.svg.querySelector('.ob').innerHTML = this.O.map((o, i) => [o, i]).sort(([a], [b]) => (a.t === 'plocha' || a.t === 'plot' ? 0 : 1) - (b.t === 'plocha' || b.t === 'plot' ? 0 : 1)).map(([o, i]) => {
      const d = DRUHY[o.t], v = o === this.vyb, c = `${v ? ' v' : ''}${chyby[i] ? ' zle' : ''}${o.i ? '' : ' nov'}`; if (o.t === 'plot') { const s = Math.round(o.r / 90) % 4, X = m.w / 2 - 0.3, Z = m.h / 2 - 0.3, b = [[0, -Z], [X, 0], [0, Z], [-X, 0]][s], g = s % 2 ? [0.9, 8] : [8, 0.9]; return `<g data-i="${i}" class="plot${c}"><rect x="${-X}" y="${-Z}" width="${2 * X}" height="${2 * Z}" fill="none" stroke-width="${v ? 0.8 : 0.45}"/><rect class="br" x="${b[0] - g[0] / 2}" y="${b[1] - g[1] / 2}" width="${g[0]}" height="${g[1]}"/><text x="${b[0] + (s === 1 ? -4 : s === 3 ? 4 : 0)}" y="${b[1] + (s === 0 ? 3.4 : s === 2 ? -1.6 : 1)}">Brána</text></g>`; }
      const mal = d.l < 4; return `<g data-i="${i}" class="${o.t}${c}" transform="translate(${o.x} ${o.z}) rotate(${o.r})"><rect x="${-Math.max(d.l, 5) / 2}" y="${-Math.max(d.w, 5) / 2}" width="${Math.max(d.l, 5)}" height="${Math.max(d.w, 5)}" fill="transparent" class="dot"/>${mal ? `<circle r="1.1" fill="${FARBA[o.t]}" class="t"/>` : `<rect x="${-d.l / 2}" y="${-d.w / 2}" width="${d.l}" height="${d.w}" fill="${FARBA[o.t]}" class="t"/>`}${o.t === 'kolaj' ? `<path d="M${-d.l / 2} -.75H${d.l / 2}M${-d.l / 2} .75H${d.l / 2}" stroke="#40352b" stroke-width=".25"/>${this.vozy(o)}` : ''}${mal || o.t === 'tabula' ? '' : `<text y="${o.t === 'kolaj' ? -2.2 : 1}" ${o.r > 90 && o.r < 270 ? 'transform="rotate(180)"' : ''}>${KRATKO[o.t]}</text>`}</g>`;
    }).join('');
    if (m.od) { const l = kolajDnu(this.O, m), S = m.sm > 0 ? -1 : 1, a = S * m.w / 2, b = a - S * l; this.svg.querySelector('.pk').setAttribute('d', l ? `M${a} ${OS - 0.75}H${b}M${a} ${OS + 0.75}H${b}` : ''); }
    if (tah) return; const e = cena(this.O, this.ja.o, N), nove = this.zmenene, v = this.vyb, S = this.K.querySelector('.md-s'), poc = (k) => this.O.filter((o) => o.t === k).length;
    this.K.querySelector('.md-n').innerHTML = v ? `<b>${DRUHY[v.t].n}</b><button type="button" data-a="otoc">Otočiť</button><button type="button" data-a="zbur">${v.i ? `Zbúrať, vráti sa ${suma(Math.round(v.c * N.vykup / 100))}` : 'Odobrať'}</button>${v.t === 'kolaj' ? this.vozidla(v) : ''}` : `<span>${this.O.length ? (this.h.touch ?? matchMedia('(pointer:coarse)').matches) ? 'Ťukni na objekt a potiahni ho. Tlačidlo Otočiť ho otočí.' : 'Klikni na objekt a potiahni ho. Koliesko myši alebo tlačidlo ho otočí.' : ''}</span>`;
    S.innerHTML = `${m.star ? '<h3>Presun na pozemok s koľajou</h3><p>Toto miesto sa na trať pripojiť nedá. Depo si môžeš zadarmo presunúť aj so stavbami na pozemok, kam vedie koľaj z trate.</p><p><button type="button" class="main" data-a="presun">Vybrať nové miesto</button></p>' : ''}<h3>Pridať objekt</h3><ul class="md-c">${Object.entries(DRUHY).map(([k, d]) => { const n = poc(k), plno = n >= d.max || this.O.length >= N.spolu; return `<li><b>${d.n}</b> <span>${suma(N.c[k])}</span><small>${this.popis(k)}</small><button type="button" data-a="pridaj" data-v="${k}"${plno || !N.stavat || (this.zam.has(k) && !n) ? ' disabled' : ''}>${n >= d.max ? (d.max > 1 ? `Máš všetky ${d.max}` : 'Už ho máš') : this.zam.has(k) ? 'Zamknutý' : 'Pridať'}</button></li>`; }).join('')}</ul><h3>Depo</h3><form class="md-r"><label>Názov depa<input name="nazov" maxlength="28" value="${esc(this.ja.nazov)}"></label><button type="submit">Premenovať</button></form><p><button type="button" data-a="predaj">Predať celé depo</button></p>`;
    this.K.querySelector('.md-z').innerHTML = `<span class="${ch ? 'zle' : ''}">${ch ? esc(ch) + ' Posuň ho, potom môžeš stavať.' : nove ? (e > this.penaze ? `Chýba ti ${suma(e - this.penaze)}.` : e > 0 ? `Zaplatíš <b>${suma(e)}</b>` : e < 0 ? `Dostaneš späť <b>${suma(-e)}</b>` : 'Presun a vystavenie je zadarmo') : this.O.length ? 'Všetko je postavené' : 'Pozemok je tvoj, zatiaľ je prázdny'}</span><button type="button" data-a="nahlad">Pozrieť v 3D</button>${this.h.ukaz && !nove && this.O.length ? '<button type="button" data-a="ukaz">Pozrieť v hre</button>' : ''}${nove ? '<button type="button" data-a="zahod">Zahodiť zmeny</button>' : ''}${!nove ? '' : `<button type="button" class="main" data-a="uloz"${ch || e > this.penaze || !N.stavat ? ' disabled' : ''}>${e > 0 ? 'Kúpiť a postaviť' : 'Uložiť'}</button>`}`; this.teraz(); this.hlas('');
  }
  vykup() { return Math.round((this.ja.plat + this.ja.o.reduce((a, o) => a + o.c, 0)) * this.N.vykup / 100); }
  vozy(o) { let z = 0; const L = (o.v || []).map((k) => vozidlo(k)).filter(Boolean), l = L.reduce((a, q) => a + q.len, 0); return L.map((q) => { const x = -l / 2 + z; z += q.len; return `<rect x="${x + 0.3}" y="-1.4" width="${q.len - 0.6}" height="2.8" rx=".5" fill="${q.rusen ? '#c9452f' : '#3f7f5a'}"/>`; }).join(''); }
  meno(v) { const m = v.rusen ? najdiRusen(v.kod) : VAGONY[v.kod]; return (m && m.nazov) || v.typ; }
  vozidla(o) {
    const V = ((this.h.hrac.garaz || {}).vozidla || []), inde = new Set(this.O.filter((q) => q !== o).flatMap((q) => q.v || [])), je = o.v || [], l = je.reduce((a, k) => a + ((vozidlo(k) || {}).len || 0), 0); if (!V.length) return '<p>Zatiaľ nemáš vlastné vozidlá. Kúpiš ich v hlavnom menu v ponuke Depo.</p>';
    return `<div class="md-v"><p>Vystavené vozidlá zaberajú ${metrov(l)} z ${KOLAJ} metrov. Jazdiť s nimi môžeš ďalej.</p>${V.map((v) => { const q = vozidlo(v.kod); if (!q) return ''; const mam = je.includes(v.kod), nie = !mam && (inde.has(v.kod) || l + q.len > KOLAJ || je.length >= 4); return `<label><input type="checkbox" data-voz="${v.kod}"${mam ? ' checked' : ''}${nie ? ' disabled' : ''}> ${this.h.esc(this.meno(v))} <small>${inde.has(v.kod) ? 'stojí na druhej koľaji' : metrov(q.len)}</small></label>`; }).join('')}</div>`;
  }
  vystavVozidlo(k, on) { const o = this.vyb; if (!o || o.t !== 'kolaj') return; o.v = (o.v || []).filter((q) => q !== k); if (on) o.v.push(k); this.obnov(); const e = this.K.querySelector(`[data-voz="${k}"]`); if (e) e.focus(); }

  // ---------------------------------------------------------------- ovládanie
  async formular(f) { if (this.tab === 'ma') return this.karty.ma.formular(f); const nazov = f.nazov.value.trim(); if (!nazov) return this.hlas('Napíš názov depa.', 1); if (!this.ja) { const poz = this.volba, p = pozemok(poz), c = cenaPoz(p, this.N); if (await this.potvrd({ co: 'kúpiť', n: `Pozemok ${p.n}`, eur: -c })) this.posli({ akcia: 'kup', poz, nazov, cena: c }); } else if (this.zmenene) this.hlas('Najprv kúp alebo zahoď zmeny na pláne, potom zmeň názov.', 1); else this.posli({ akcia: 'premenuj', nazov }).then((ok) => ok && this.hlas('Názov je zmenený.')); }
  async klik(a, v) {
    this.odist = 0; if (a === 'tab') { this.tab = v; this.kresli(); const e = this.K.querySelector(`[data-a=tab][data-v=${v}]`); if (e) e.focus(); return; } if (this.karty[this.tab] && this.karty[this.tab].klik(a, v)) return;
    if (a === 'vyber') { this.volba = v; this.kresli(); } else if (a === 'spat') { this.volba = null; this.kresli(); } else if (a === 'presun') { if (this.zmenene) return this.hlas('Najprv kúp alebo zahoď zmeny na pláne.', 1); this.presun = 1; this.volba = null; this.kresli(); this.el.scrollTop = 0; } else if (a === 'nepresun') { this.presun = 0; this.volba = null; this.kresli(); } else if (a === 'presunut') { if (await this.posli({ akcia: 'presun', poz: v })) this.hlas(this.oKolaji(pozemok(this.ja.poz)).trim() || 'Presunuté.'); }
    else if (a === 'pridaj') { const o = volne(v, this.O, pozemok(this.ja.poz)); if (!o) return this.hlas(`Pre objekt ${DRUHY[v].n} tu už nie je voľné miesto. Posuň alebo otoč niektorý iný.`, 1); if (v === 'plot') o.r = 90; if (v === 'kolaj') o.v = []; this.O.push(o); this.vyb = o; this.obnov(); this.svg.scrollIntoView({ block: 'nearest' }); }
    else if (a === 'otoc') this.otoc(this.vyb && this.vyb.t === 'plot' ? 90 : 15); else if (a === 'zbur') this.odober(); else if (a === 'zahod') { this.O = kopia(this.ja.o); this.vyb = null; this.obnov(); }
    else if (a === 'uloz') { const e = cena(this.O, this.ja.o, this.N); if (e && !(await this.potvrd(this.oStavbe(e)))) return; if (await this.posli({ akcia: 'uloz', rev: this.ja.rev, cena: e, o: this.O })) this.hlas(e > 0 ? 'Postavené. Depo už vidia aj ostatní hráči.' : 'Uložené.'); }
    else if (a === 'predaj') { const c = this.vykup(); if (await this.potvrd({ co: 'predať', n: this.ja.nazov, eur: c, t: 'Prídeš o pozemok aj všetky budovy na ňom.' })) this.posli({ akcia: 'predaj', cena: c }); }
    else if (a === 'nahlad') this.nahlad(); else if (a === 'plan') this.koniecNahladu(); else if (a === 'ukaz') { this.zavri(); this.h.ukaz(pozemok(this.ja.poz)); }
  }
  /** čo sa na pozemku postaví a zbúra, pre potvrdenie */
  oStavbe(e) {
    const sup = (L) => Object.entries(L.reduce((a, o) => ({ ...a, [o.t]: (a[o.t] || 0) + 1 }), {})).map(([k, n]) => DRUHY[k].n + (n > 1 ? ` (${n}×)` : '')).join(', '), je = new Set(this.O.map((o) => o.i)), nove = sup(this.O.filter((o) => !o.i)), prec = sup(this.ja.o.filter((o) => !je.has(o.i)));
    return { co: !nove ? 'zbúrať' : prec ? 'prestavať' : 'postaviť', n: nove || prec, eur: -e, t: nove && prec ? `Zbúra sa: ${prec}.` : '' };
  }
  otoc(u) { const o = this.vyb; if (!o) return; if (o.t === 'plot') u = 90 * Math.sign(u); o.r = (o.r + u + 360) % 360; dovnutra(o, pozemok(this.ja.poz)); this.obnov(); }
  odober() { if (!this.vyb) return; this.O = this.O.filter((o) => o !== this.vyb); this.vyb = null; this.obnov(); }
  klaves(e) {
    e.stopPropagation(); if (e.key === 'Escape') return this.nah ? this.koniecNahladu() : this.zavri(); if (e.target !== this.svg || !this.vyb) return; const s = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (s) { this.vyb.x += s[0] * KROK; this.vyb.z += s[1] * KROK; dovnutra(this.vyb, pozemok(this.ja.poz)); this.obnov(); } else if (e.key === 'r' || e.key === 'R') this.otoc(15); else if (e.key === 'Delete') this.odober(); else return; e.preventDefault();
  }
  bod(e) { const p = this.svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(this.svg.getScreenCTM().inverse()); }
  chyt(e) {
    const g = e.target.closest('g[data-i]'), o = g ? this.O[+g.dataset.i] : null; this.vyb = o; this.obnov(); this.svg.focus({ preventScroll: true }); if (!o || o.t === 'plot') return; const p = this.bod(e); this.tah = { dx: o.x - p.x, dz: o.z - p.y }; this.svg.setPointerCapture(e.pointerId); e.preventDefault();
  }
  tahaj(e) { if (!this.tah || !this.vyb) return; const o = this.vyb, p = this.bod(e), k = (v) => Math.round(v / KROK) * KROK; o.x = k(p.x + this.tah.dx); o.z = k(p.y + this.tah.dz); prichyt(o, this.O, pozemok(this.ja.poz)); dovnutra(o, pozemok(this.ja.poz)); this.obnov(1); }

  // ---------------------------------------------------------------- náhľad v 3D
  /** kreslí ho karta hry do malého obrázka, len keď sa niečo zmení alebo hráč otáča pohľad */
  nahlad() {
    this.koniecNahladu(); const m = pozemok(this.ja.poz), P = this.K.querySelector('.md-pl'), c = document.createElement('canvas'), s = new THREE.Scene(), mat = (this.mat = this.mat || new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 })), D = postavDepo({ o: this.O, n: this.ja.nazov, m: this.h.hrac.meno || '', k: kolajDnu(this.O, m), ky: 0.6, plan: 1 }, m, () => 0, mat); c.className = 'md-3d'; c.width = 960; c.height = 480; c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'Náhľad depa v 3D, potiahnutím ho otočíš');
    s.background = new THREE.Color(0x9dbdd6); s.add(new THREE.HemisphereLight(0xffffff, 0x7d8a63, 2)); const L = new THREE.DirectionalLight(0xfff2da, 2.4); L.position.set(-40, 70, 60); s.add(L); const z = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), new THREE.MeshLambertMaterial({ color: 0x64804c })); z.rotation.x = -Math.PI / 2; z.position.y = -0.03; s.add(z, D.G); const voz = D.kolaje.map((k) => k.v.length && vystav(k)).filter(Boolean); for (const v of voz) D.G.add(v);
    this.nah = { c, s, D, z, voz }; P.classList.add('v3d'); P.prepend(c); const N = P.querySelector('.md-n'); N.innerHTML = '<span>Potiahnutím otočíš pohľad.</span><button type="button" data-a="plan">Späť na plán</button>'; let x = null; c.addEventListener('pointerdown', (e) => { x = e.clientX; c.setPointerCapture(e.pointerId); }); c.addEventListener('pointermove', (e) => { if (x === null) return; this.uhol += (e.clientX - x) * 0.008; x = e.clientX; this.obraz(); }); c.addEventListener('pointerup', () => { x = null; }); this.obraz(); let n = 0; this.nah.t = setInterval(() => { this.obraz(); if (++n > 8) clearInterval(this.nah && this.nah.t); }, 250); // modely vozidiel sa na karte pripravujú postupne
  }
  obraz() {
    const n = this.nah, R = this.h.renderer; if (!n) return; const w = n.c.width, h = n.c.height, k = n.k || (n.k = new THREE.PerspectiveCamera(38, w / h, 0.5, 900)), T = n.T || (n.T = new THREE.WebGLRenderTarget(w, h, { samples: 4 })); k.position.set(Math.sin(this.uhol) * 78, 36, Math.cos(this.uhol) * 78); k.lookAt(0, 1, 0);
    const st = [R.getRenderTarget(), R.lenive, R.shadowMap.autoUpdate, R.autoClear]; R.lenive = false; R.shadowMap.autoUpdate = false; R.autoClear = true; R.setRenderTarget(T); R.render(n.s, k); const b = new Uint8Array(w * h * 4); R.readRenderTargetPixels(T, 0, 0, w, h, b); R.setRenderTarget(st[0]); [, R.lenive, R.shadowMap.autoUpdate, R.autoClear] = st;
    const g = n.c.getContext('2d'), I = g.createImageData(w, h), t = GAMA; for (let y = 0; y < h; y++) for (let x = 0, i = (h - 1 - y) * w * 4, j = y * w * 4; x < w; x++, i += 4, j += 4) { I.data[j] = t[b[i]]; I.data[j + 1] = t[b[i + 1]]; I.data[j + 2] = t[b[i + 2]]; I.data[j + 3] = 255; } g.putImageData(I, 0, 0);
  }
  koniecNahladu() { const n = this.nah; if (!n) return; this.nah = null; clearInterval(n.t); for (const v of n.voz) zrusVozidla(v); zrusDepo(n.D.G); n.z.geometry.dispose(); n.z.material.dispose(); if (n.T) n.T.dispose(); n.c.remove(); const P = this.K.querySelector('.md-pl'); if (P) { P.classList.remove('v3d'); this.obnov(); } }
}
const GAMA = Uint8ClampedArray.from({ length: 256 }, (_, i) => { const v = i / 255; return 255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055); });
