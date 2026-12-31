// Karta „Príjmy a výdavky“ v okne Môj biznis. Údaje sú skutočné pohyby na hernom účte (tabuľka mytn_pohyby), spočítava ich server v includes/biznis.php.
import { suma } from './misie.js';
import { zivyHtml } from './podiely.js';

/** druh pohybu zo servera → názov a skupina v grafe; b = príjem z vlastníctva */
const PLUS = { jazda: ['Misie a jazdy', 'mis'], uloha: ['Úlohy a výzvy', 'mis'], sutaz: ['Súťaže', 'mis'], bdepo: ['Vlastné pozemky, už sa nevypláca', 'biz'], bdepoh: ['Vlastné pozemky, živí hráči', 'biz'], bstanica: ['Podiely v staniciach, automatické vlaky', 'biz'], bstanicah: ['Podiely v staniciach, živí hráči', 'biz'], bherna: ['Podiel zo zisku herne', 'biz'], bsypka: ['Obilné silá', 'biz'], bfarma: ['Farmy', 'biz'], bbana: ['Zlaté bane', 'biz'], bpriemysel: ['Priemyselné podniky', 'biz'], bkupele: ['Kúpele Korytnica', 'biz'], bletisko: ['Letiská, skutočné lety', 'biz'], bkupalisko: ['Kúpaliská, vstupné a vlaky', 'biz'], burad: ['Práca policajta', 'mis'], bpsych: ['Vyšetrovňa, denný zárobok a poplatky', 'biz'], bcbanka: ['Centrálna banka, denná výplata', 'biz'], bstadion: ['Štadióny, domáce zápasy', 'biz'], predaj: ['Predaj majetku', 'ine'], stavka: ['Výhry a vrátené stávky na futbal', 'ine'], dar: ['Uvítanie, darčeky a správca', 'ine'], herna: ['Výhry v herni', 'ine'], pozicka: ['Pôžička od banky', 'ine'], obchod: ['Predaj hráčom', 'ine'], poslane: ['Od iných hráčov', 'ine'] };
/** príjmy, ktoré priniesli jazdy a hra živých hráčov, a príjmy z automatickej prevádzky */
const HRACI = ['bdepoh', 'bstanicah', 'bherna', 'bsypka', 'bbana', 'bpriemysel', 'bkupele'], AUTO = ['bdepo', 'bstanica', 'bfarma', 'bletisko', 'bkupalisko', 'bcbanka', 'bpsych', 'bstadion'];
const MINUS = { oprava: ['Opravy a odťah', 'opr'], dotacia: ['Dotácia letiska Lisková', 'ine'], kupa: ['Kúpa podnikov a stavby', 'nak'], vozidlo: ['Rušne a vozne', 'nak'], uprava: ['Úpravy vozidiel', 'nak'], pokuta: ['Pokuty', 'ine'], kolok: ['Kolky za skúšky', 'ine'], vysetrenie: ['Vyšetrenia', 'ine'], misia: ['Reštart misie', 'ine'], herna: ['Stávky v herni', 'ine'], stavka: ['Stávky na futbal', 'ine'], pozicka: ['Splátky pôžičky', 'ine'], obchod: ['Kúpa od hráčov', 'nak'], poslane: ['Poslané hráčom', 'ine'] };
const SKP = [['mis', 'Misie'], ['biz', 'Podniky'], ['ine', 'Ostatné']], SKM = [['opr', 'Opravy'], ['nak', 'Nákupy'], ['ine', 'Ostatné']], INE = ['Ostatné', 'ine'];
const kratky = (d) => { const [, m, x] = d.split('-').map(Number); return `${x}. ${m}.`; }, sucet = (O) => Object.values(O).reduce((a, n) => a + n, 0);

/** posledných n dní: { d, p: { skupina: € }, m: { skupina: € } } a súčty podľa druhu */
export function spocitaj(fin, n) {
  const dni = fin.dni.slice(-n), je = new Map(dni.map((d) => [d, { d, p: {}, m: {} }])), P = {}, M = {};
  for (const [d, k, s] of fin.p) { const q = je.get(d); if (!q) continue; const pl = s > 0, g = ((pl ? PLUS : MINUS)[k] || INE)[1], O = pl ? q.p : q.m, T = pl ? P : M; O[g] = (O[g] || 0) + Math.abs(s); T[k] = (T[k] || 0) + Math.abs(s); }
  return { dni: [...je.values()], P, M, plus: sucet(P), minus: sucet(M) };
}
const slovom = (q) => { const T = (S, O, z) => S.filter(([g]) => O[g]).map(([g, n]) => `${n.toLowerCase()} ${z}${suma(O[g])}`); return [...T(SKP, q.p, '+'), ...T(SKM, q.m, '−')].join(', ') || 'bez pohybu'; };
/** stĺpce: príjmy nad čiarou, výdavky pod ňou, v rovnakej mierke */
export function stlpce(R, popis = 1) {
  const mp = Math.max(0, ...R.dni.map((q) => sucet(q.p))), mm = Math.max(0, ...R.dni.map((q) => sucet(q.m))), v = mp + mm || 1, dil = (S, O, mx) => S.filter(([g]) => O[g]).map(([g]) => `<i class="g-${g}" style="height:${(O[g] / mx * 100).toFixed(2)}%"></i>`).join(''), k = R.dni.length > 20 ? 3 : R.dni.length > 10 ? 2 : 1;
  return `<div class="fi-g${popis ? '' : ' mini'}"><ol style="--hp:${(mp / v * 100).toFixed(1)}%">${R.dni.map((q, i) => `<li${popis ? ` tabindex="0" data-den="${i}"` : ''}><span class="mt-sr">${kratky(q.d)}: ${slovom(q)}</span><div class="p" aria-hidden="true">${mp ? dil([...SKP].reverse(), q.p, mp) : ''}</div><div class="m" aria-hidden="true">${mm ? dil(SKM, q.m, mm) : ''}</div>${popis ? `<small aria-hidden="true">${(R.dni.length - 1 - i) % k ? '' : kratky(q.d)}</small>` : ''}</li>`).join('')}</ol>${popis ? `<b class="fi-mx">Najviac za deň: ${[mp && '+' + suma(mp), mm && '−' + suma(mm)].filter(Boolean).join(', ')}</b>` : ''}</div>`;
}
const legenda = (S) => S.map(([g, n]) => `<span class="g-${g}">${n}</span>`).join('');

export class Financie {
  /** h ako v biznis.js */
  constructor(h) { this.h = h; this.n = 14; }
  async otvor(B) {
    this.B = B; B.innerHTML = '<p>Načítavam príjmy a výdavky…</p>'; const skus = async (i) => { try { const r = await this.h.posli(this.h.url('biznis'), {}); if (!r || !r.fin) throw new Error('Príjmy a výdavky sa nepodarilo načítať. Skús to o chvíľu znova.'); return r; } catch (e) { if (i > 2 || this.B !== B) throw e; await new Promise((r) => setTimeout(r, 1500 * 2 ** i)); return skus(i + 1); } };
    try { const r = await skus(0); this.R = r; if (this.B === B) this.kresli(); } catch (e) { if (this.B === B) B.innerHTML = `<p class="zle">${this.h.esc(e.message)}</p>`; }
  }
  kresli() {
    const F = this.R.fin, R = spocitaj(F, this.n), roz = R.plus - R.minus, od = new Date(F.od), cely = F.od <= new Date(F.dni[F.dni.length - this.n] + 'T00:00').getTime();
    const zoz = (T, N, S, n) => { const L = Object.entries(T).sort((a, b) => b[1] - a[1]), mx = L.length ? L[0][1] : 1; return `<section><div class="bz-r"><h3>${n}</h3><strong>${suma(sucet(T))}</strong></div>${L.length ? `<ul>${L.map(([k, v]) => { const q = N[k] || INE; return `<li class="g-${q[1]}"><b>${q[0]}</b><em>${suma(v)}</em><i><u style="width:${(v / mx * 100).toFixed(1)}%"></u></i></li>`; }).join('')}</ul>` : `<p>V týchto dňoch nič.</p>`}</section>`; };
    this.B.innerHTML = `<div class="fi"><div class="fi-o" role="group" aria-label="Obdobie">${[7, 14, 30].map((n) => `<button type="button" data-a="fdni" data-v="${n}" aria-pressed="${n === this.n}">${n} dní</button>`).join('')}</div>
      <dl class="fi-s"><div><dt>Príjmy</dt><dd>${suma(R.plus)}</dd></div><div><dt>Výdavky</dt><dd>${suma(R.minus)}</dd></div><div><dt>${roz < 0 ? 'Strata' : 'Zostalo ti'}</dt><dd class="${roz < 0 ? 'zle' : 'dob'}">${roz < 0 ? '−' : ''}${suma(Math.abs(roz))}</dd></div></dl>
      <section class="fi-h"><div class="fi-l"><div><b>Príjmy</b>${legenda(SKP)}</div><div><b>Výdavky</b>${legenda(SKM)}</div></div>${R.plus || R.minus ? stlpce(R) : '<p>V týchto dňoch sa na účte nič nezmenilo.</p>'}<p class="fi-d" role="status"></p></section>
      <div class="fi-z">${zoz(R.P, PLUS, SKP, 'Odkiaľ prišli peniaze')}${zoz(R.M, MINUS, SKM, 'Kam išli peniaze')}</div>
      <section><h3>Tvoje podniky</h3>${this.zivi(R)}${this.podniky()}</section>
      <p class="ps-p">Hra zapisuje každý pohyb na účte od ${od.toLocaleDateString('sk')}.${cely ? '' : ' Čo bolo skôr, v grafe nie je.'}</p></div>`;
    this.D = R.dni; this.den(R.dni.length - 1); const o = this.B.querySelector('.fi-g'); if (o) for (const t of ['pointerover', 'focusin', 'click']) o.addEventListener(t, (e) => { const l = e.target.closest('[data-den]'); if (l) this.den(+l.dataset.den); });
  }
  den(i) { const q = this.D[i], E = this.B.querySelector('.fi-d'); if (!this.B.querySelector('.fi-g')) return; this.B.querySelectorAll('[data-den]').forEach((l) => l.classList.toggle('on', +l.dataset.den === i)); E.innerHTML = `<b>${kratky(q.d)}</b> ${slovom(q)}`; }
  /** čo priniesli živí hráči a čo automatika v zvolenom období */
  zivi(R) {
    const s = (K) => K.reduce((a, k) => a + (R.P[k] || 0), 0), h = s(HRACI), a = s(AUTO), n = this.R.nasob || 100; if (!this.R.maj.length && !h && !a) return '';
    return `<dl class="fi-v"><div><dt>Priniesli živí hráči</dt><dd>${suma(h)}</dd></div><div><dt>Priniesla automatika</dt><dd>${suma(a)}</dd></div></dl>${zivyHtml(n, 'Keď tvoj majetok použije iný hráč, dostaneš viac ako za automatický vlak. Za vlastnú jazdu ostáva základ.')}`;
  }
  podniky() {
    const { esc } = this.h, { maj, spolu: s } = this.R, D = { depo: 'Súkromný pozemok', stanica: 'Stanica', sypka: 'Sýpka', farma: 'Farma', bana: 'Zlatá baňa', priemysel: 'Priemyselný podnik', kupele: 'Kúpele', letisko: 'Letisko', kupalisko: 'Kúpalisko', rdepo: 'Rušňové depo', urad: 'Dopravný úrad', psych: 'Pezinok', cbanka: 'Bratislava', stadion: 'Futbalový štadión' }, dni = (n) => `${n.toLocaleString('sk')} ${n === 1 ? 'deň' : n < 5 ? 'dni' : 'dní'}`; if (!maj.length) return '<p>Zatiaľ nič nevlastníš. Na mape si vyber miesto a kúp ho, potom tu uvidíš, koľko zarába.</p><p><button type="button" class="main" data-a="tab" data-v="ma">Otvoriť mapu</button></p>';
    return `<p>Vložené ${suma(s.plat)}, doteraz zarobili ${suma(s.zar)}. Pri predaji by si dostal ${suma(s.predaj)}.</p><ul class="fi-p">${maj.map((q) => `<li><button type="button" data-a="fmiesto" data-v="${q.k}|${esc(q.kde)}"><b>${q.k === 'sypka' ? 'Silo ' : ''}${esc(q.n)}</b><em>${q.k === 'depo' || q.k === 'rdepo' ? 'nezarába' : q.den ? '+' + suma(q.den) + ' za deň' : 'zatiaľ nič'}</em><small>${D[q.k]}${q.k === 'stanica' ? `, ${q.ks} %` : q.k === 'farma' ? (q.ks ? ', zachránená' : ', v nákaze') : ''}</small><small>${q.k === 'depo' && !q.zar ? 'zaplatené' : `zarobilo ${suma(q.zar)} z`} ${suma(q.plat)}</small><i><u style="width:${Math.min(100, q.zar / Math.max(1, q.plat) * 100).toFixed(1)}%"></u></i><small>${q.k === 'rdepo' ? 'Depo nezarába, začneš z neho jazdu' : q.k === 'depo' ? 'Pozemky nezarábajú' : q.k === 'urad' && !q.zar ? 'Zarábaš prácou policajta' : q.k === 'farma' && !q.ks ? 'Zarábať začne po troch misiách' : q.vrati === null ? 'Návratnosť ukážeme po prvom zisku' : q.vrati ? `Cena sa vráti asi o ${dni(q.vrati)}` : 'Cena sa už vrátila'}</small></button></li>`).join('')}</ul>`;
  }
  klik(a, v) { if (a === 'fdni') { this.n = +v; this.kresli(); const e = this.B.querySelector(`[data-a=fdni][data-v="${v}"]`); if (e) e.focus(); } else if (a === 'fmiesto') { const [k, id] = v.split('|'); this.h.chod('ma', { k, id }); } else return false; return true; }
  vstup() { return false; }
}
