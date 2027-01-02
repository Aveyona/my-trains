// Podiely v staniciach v okne Môj biznis: vyťaženosť, hodnota a zisk každej stanice, kúpa a predaj. Čísla počíta a kúpu overuje server (includes/podiely.php).
import { suma } from './misie.js';
import { majiteliaHtml } from './majitelia.js';
import { misieStanic, jeSpecialna, jeMiesto, nastavMisieStanic } from './misie-stanic.js';

const HRACI = 49, bez = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), cislo = (n, d = 0) => n.toLocaleString('sk', { maximumFractionDigits: d }), den = (n) => (n < 100 ? cislo(n, 1) + ' €' : suma(n));
const TRIED = { v: ['Najvyťaženejšie', (a, b) => b.vl - a.vl], z: ['Najziskovejšie', (a, b) => b.z - a.z], c: ['Najlacnejšie', (a, b) => a.c - b.c || b.vl - a.vl], n: ['Podľa abecedy', (a, b) => a.n.localeCompare(b.n, 'sk')] };

const DRUHY = [['V stanici', jeMiesto], ['Špeciálne misie', (m) => !jeMiesto(m) && jeSpecialna(m)], ['Základné misie', (m) => !jeMiesto(m) && !jeSpecialna(m)]];
/** misie, ktoré v stanici začínajú, zo spoločného zoznamu (src/misie-stanic.js): špeciálne treba odomknúť, základné sú pre každého; čo misia nie je (herňa, hry, byt), má vlastnú skupinu */
export const misieHtml = (st, esc) => DRUHY.map(([t, f]) => { const L = misieStanic().filter((m) => m.st === st && !m.cudz && f(m)); return L.length ? `<div class="ps-mi${f({ typ: 'specialna' }) ? ' sp' : ''}"><h4>${t}</h4><ul>${L.map((m) => `<li><b>${esc(m.n)}</b>${m.hraci > 1 ? ' <em>pre dvoch hráčov</em>' : ''}${m.ok ? (m.hl && /^(pribeh|posun)$/.test(m.druh) ? ` <button type="button" class="ps-sp" data-a="mspust" data-v="${esc(m.id)}" aria-label="Spustiť misiu ${esc(m.n)}">Spustiť</button>` : '') : `<small>${esc(m.pod || 'Zatiaľ zamknutá.')}</small>`}</li>`).join('')}</ul></div>` : ''; }).join('');

/** stanica s drahým podielom: čo odomkne a čo zarobí vlak so zlatom; mam = percentá hráča */
export const zlatoHtml = (s, mam) => (s.zl ? `<p>${mam >= s.zl[0] ? '<b>Misie so zlatom máš odomknuté.</b>' : `Od <b>${s.zl[0]} %</b> sa ti odomknú tri misie so zlatom pre dvoch hráčov${mam ? `, chýba ti ${s.zl[0] - mam} %` : ''}. Stačí, že podiel má jeden z vás.`} Za každý vlak so zlatom, ktorý ktorýkoľvek hráč dovezie do cieľa, dostaneš hneď ${suma(s.zl[1])} na každé 1 %, za vlak iného hráča viac.</p>` : '');

/** „2×“ podľa nastavenia správcu a viditeľný štítok, že za iného živého hráča je odmena vyššia; '' keď je odmena vypnutá */
export const krat = (nasob) => (nasob / 100).toLocaleString('sk') + '×', zivyHtml = (nasob, t) => (nasob > 100 ? `<p class="bz-zi"><b>Živý hráč: odmena ${krat(nasob)}</b> ${t}</p>` : '');

export class Podiely {
  /** h ako v moje-depo.js; url = …/podiely, hlas(text, chyba), zostatok() → prepíše peniaze v hlavičke okna */
  constructor(h) { this.h = h; this.tr = 'v'; this.q = ''; this.kolko = 12; this.st = ''; }
  async otvor(B) {
    this.B = B; this.st = ''; B.innerHTML = '<p>Načítavam stanice…</p>'; const { posli, nacitaj, esc } = this.h;
    try { const [S, r] = await Promise.all([nacitaj(this.h.url), posli(this.h.url, { akcia: 'stav' })]); this.stanice(S); this.R = r; if (this.B === B) this.kresli(); const n = this.chcem; this.chcem = ''; if (n && this.B === B && this.S.some((s) => s.n === n)) this.vyber(n); } catch (e) { B.innerHTML = `<p class="zle">${esc(e.message)}</p>`; }
  }
  stanice(S) { this.S = S.map((s) => ({ ...s, ...(s.mz && { z: s.mz[0], y: s.mz[1] }), vl: s.v[0] + s.v[1] + s.v[2], k: bez(s.n) })); }
  moje(n) { return this.R.ja.find((j) => j.n === n); }
  maMisie(n) { return (this.R.misie || []).includes(n); }
  /** stanica s pevnou cenou podielu, ktorý odomkne misie */
  misie(s) {
    const { esc } = this.h, N = this.R.nast, chyba = s.mc - this.h.penaze(); if (this.maMisie(s.n)) return '<h3>Misie sú odomknuté</h3><p>Podiel ti ostáva natrvalo. Misie nájdeš v ponuke Hrať.</p>'; if (!N.zap) return '<p>Kupovanie podielov je teraz vypnuté.</p>';
    return `<h3>Kúpiť podiel</h3><p>${esc(s.m)} ${s.p < HRACI ? 'Dostaneš k nemu aj 1 % stanice.' : 'Percentá stanice sú už rozdané, misie však odomkne každému.'} Kupuje sa raz a späť sa predať nedá.</p><div class="ps-k"><button type="button" class="main" data-a="kupm"${chyba > 0 ? ' disabled' : ''}>Kúpiť podiel za ${suma(s.mc)}</button></div>${chyba > 0 ? `<p class="zle">Chýba ti ${suma(chyba)}.</p>` : ''}`;
  }
  kresli() { if (this.st) this.detail(); else this.zoznam(); }
  teraz() {
    const { ja, dnes, mam } = this.R; if (this.st) { const s = this.S.find((x) => x.n === this.st); if (s && s.m) return this.maMisie(s.n) ? 'Misie tejto stanice máš odomknuté.' : 'Kúp podiel a odomkni si misie.'; return this.moje(this.st) ? 'Prikúp alebo predaj podiel, prípadne sa vráť na zoznam.' : 'Vyber, koľko percent chceš, a klikni na Kúpiť.'; } if (!ja.length) return 'Vyber si stanicu. Čím viac vlakov v nej stojí, tým viac zarába, ale tým je drahšia.';
    if (mam) return `Dnes ti stanice už vyplatili <b>${suma(dnes)}</b>. Ďalší zisk dostaneš zajtra po prvej jazde online.`; return dnes ? `Dokonči dnes jednu jazdu online a dostaneš zisk <b>${suma(dnes)}</b>${this.R.hraci ? `, z toho ${suma(this.R.hraci)} priniesli živí hráči` : ''}.` : 'Podiely kúpené dnes začnú zarábať zajtra.';
  }
  zoznam() {
    const { esc } = this.h, { ja } = this.R, M = ja.map((j) => ({ ...this.S.find((s) => s.n === j.n), ...j })).sort((a, b) => b.plat - a.plat);
    this.B.innerHTML = `<p class="md-t"><b>Teraz:</b> ${this.teraz()}</p>${M.length ? `<h3>Tvoje podiely</h3><ul class="md-c">${M.map((j) => `<li><b>${esc(j.n)}</b> <span>${j.ks} %</span><small>Zarába priemerne ${den(j.z * j.ks / 100)} za deň${j.nove ? `, ${j.nove} % od zajtra` : ''}. Zaplatil si ${suma(j.plat)}.</small><button type="button" data-a="stanica" data-v="${esc(j.n)}">Otvoriť</button></li>`).join('')}</ul>` : ''}
      <h3>Všetky stanice</h3><div class="ps-h"><label>Hľadať<input type="search" name="hladaj" value="${esc(this.q)}" autocomplete="off"></label><label>Zoradiť<select name="zorad">${Object.entries(TRIED).map(([k, t]) => `<option value="${k}"${k === this.tr ? ' selected' : ''}>${t[0]}</option>`).join('')}</select></label></div><div class="ps-z"></div>
      <p class="ps-p">Štát vlastní v každej stanici vždy ${100 - HRACI} %. Hráči si delia zvyšných ${HRACI} %, jeden hráč môže mať najviac ${this.R.nast.hrac} % jednej stanice. Stanice, v ktorých podľa grafikonu nezastaví ani jeden osobný vlak, v ponuke nie sú.</p>`; this.riadky();
  }
  riadky() {
    const { esc } = this.h, q = bez(this.q.trim()), L = this.S.filter((s) => s.k.includes(q) && (!s.bez || this.moje(s.n))).sort(TRIED[this.tr][1]), E = this.B.querySelector('.ps-z');
    E.innerHTML = L.length ? `<ul>${L.slice(0, this.kolko).map((s) => { const v = HRACI - s.p; return `<li><button type="button" data-a="stanica" data-v="${esc(s.n)}"><b>${esc(s.n)}</b><span>${cislo(s.vl)} ${s.vl < 1.5 ? 'vlak' : s.vl < 4.5 ? 'vlaky' : 'vlakov'} za deň</span>${s.m ? `<span>Podiel za ${suma(s.mc)}</span><small>${this.maMisie(s.n) ? 'Misie máš' : 'Odomkne misie'}</small>` : `<span>1 % za ${suma(s.c)}</span><small>${v ? `Voľných ${v} %` : 'Vypredané'}</small>`}</button></li>`; }).join('')}</ul>${L.length > this.kolko ? `<button type="button" data-a="dalsie">Ukázať ďalšie, ostáva ${L.length - this.kolko}</button>` : ''}` : '<p>Takú stanicu v ponuke nemáme. Skontroluj názov.</p>';
  }
  detail() {
    const { esc } = this.h, s = this.S.find((x) => x.n === this.st), j = this.moje(this.st), N = this.R.nast; if (!s) { this.st = ''; return this.zoznam(); }
    const mam = j ? j.ks : 0, max = Math.min(HRACI - s.p, N.hrac - mam), ks = (this.ks = Math.max(1, Math.min(this.ks || 1, max))), pr = (this.pr = Math.max(1, Math.min(this.pr || 1, mam))), h = s.v[3] / 60, P = (this.R.maja || {})[s.n];
    this.B.innerHTML = `<p class="md-t"><b>Teraz:</b> ${this.teraz()}</p><button type="button" data-a="spatst">Späť na zoznam</button><h3 class="ps-n">${esc(s.n)}</h3>
      <dl class="ps-d">${s.m ? '' : `<div><dt>Hodnota stanice</dt><dd>${suma(s.c * 100)}</dd></div>`}<div><dt>Priemerný zisk za deň</dt><dd>${suma(s.z)}</dd></div><div><dt>Včerajší zisk</dt><dd>${suma(s.y)}</dd></div><div><dt>Vlaky stoja v stanici spolu</dt><dd>${h < 1 ? cislo(s.v[3]) + ' min' : cislo(h, 1) + ' h'} za deň</dd></div></dl>${zivyHtml(N.nasob, s.m ? 'Za iného hráča, ktorý tu dokončí svoju prvú misiu, je zisk vyšší.' : 'Keď tu zastaví iný hráč, za jeho vlak zarobíš viac ako za automatický. Za vlastnú jazdu ostáva základ.')}${this.herna(s, mam)}${misieHtml(s.n, esc)}${zlatoHtml(s, mam)}
      <h3>Vlaky, ktoré tu za deň zastavia</h3>${this.graf(s)}${s.m ? `<p>Táto stanica nezarába na vlakoch, ale na nových hráčoch. Za každého, kto s podielom dokončí svoju prvú misiu, získa ${suma(s.mn)}, teda ${suma(s.mn / 100)} na každé 1 %. Včera ich bolo ${s.mz[2]}.</p>` : ''}<h3>Kto stanicu vlastní</h3><div class="ps-v" role="img" aria-label="Štát 51 %, hráči ${s.p} %, voľné ${HRACI - s.p} %"><i style="flex:51">Štát 51 %</i>${s.p ? `<i class="hr" style="flex:${s.p}">${s.p > 13 ? `Hráči ${s.p} %` : ''}</i>` : ''}${HRACI - s.p ? `<i class="vo" style="flex:${HRACI - s.p}">${HRACI - s.p > 13 ? `Voľné ${HRACI - s.p} %` : ''}</i>` : ''}</div>${P ? majiteliaHtml(P, esc) : ''}
      ${s.m ? this.misie(s) : max > 0 && N.zap && !s.bez ? `<h3>Kúpiť podiel</h3><div class="ps-k">${this.pocet('ks', ks, max)}<span>Zarobí priemerne <b>${den(s.z * ks / 100)}</b> za deň</span><button type="button" class="main" data-a="kupp"${s.c * ks > this.h.penaze() ? ' disabled' : ''}>Kúpiť ${ks} % za ${suma(s.c * ks)}</button></div>${s.c * ks > this.h.penaze() ? `<p class="zle">Chýba ti ${suma(s.c * ks - this.h.penaze())}.</p>` : ''}` : `<p>${s.bez ? 'Osobné vlaky v tejto stanici nestoja, preto sa ďalšie podiely nepredávajú. Čo máš, to ti ostáva a zarába ďalej.' : !N.zap ? 'Kupovanie podielov je teraz vypnuté.' : s.p >= HRACI ? 'Všetky podiely sú predané. Uvoľnia sa, keď niektorý hráč svoj podiel predá.' : `Máš najviac, koľko môže mať jeden hráč, ${N.hrac} %.`}</p>`}
      ${mam && !s.m ? `<h3>Predať podiel</h3><p>Máš ${mam} %${j.nove ? `, z toho ${j.nove} % zarába až od zajtra` : ''}. Pri predaji dostaneš späť ${N.vykup} % z ceny, ktorú si zaplatil, alebo z dnešnej ceny, ak je nižšia.</p><div class="ps-k">${this.pocet('pr', pr, mam)}<button type="button" data-a="predajp">Predať ${pr} % za ${suma(j.vykup[pr - 1])}</button></div>` : ''}
      ${this.h.dvojica && this.h.dvojica.ma(s.n) ? `<h3>Posun vo dvojici</h3><p>V tejto stanici je misia pre dvoch hráčov. Majiteľ aspoň 1 % je výhybkár, pozvaný hráč posunuje, odmenu dostanú obaja.</p><div class="ps-k"><button type="button" data-a="dvojica">${mam ? 'Pozvať hráča' : 'Pozrieť misie'}</button></div>` : ''}
      <p class="ps-p">Zisk za včerajšok sa vypláca raz denne po prvej dokončenej jazde online, za všetky stanice spolu najviac ${suma(N.strop)} základného zisku. Odmena za živých hráčov ide navyše. V deň, keď nejazdíš, zisk nedostaneš.${s.zl ? ' Zisk za vlaky so zlatom do tohto stropu nepatrí a príde aj vtedy, keď nejazdíš.' : ''} Zastavenia hráčov základný zisk stanice zvyšujú, najviac o ${N.hrmax} %.</p>`;
  }
  /** herňa na poschodí stanice Ružomberok (src/herna.js) je pre všetkých; ukáže sa, až keď ju hra má */
  herna(s, mam) { const N = this.R.nast, he = this.R.he; return s.n !== 'Ružomberok' || !this.h.maHernu() ? '' : `<h3>Herňa v stanici</h3><p>Hrať môže každý. Vlastné prehry sa majiteľovi nerátajú. Majitelia podielov dostanú za každé 1 % stanice ${cislo(N.herna / 100, 2)} % zo zisku herne, teda z toho, čo hráči za deň prehrajú po odčítaní výhier, najviac ${suma(N.hernamax)} denne.${mam && he ? ` Zo včerajška máš <b>${suma(he)}</b>, ${this.R.mam ? 'už ti prišli' : 'prídu po prvej dokončenej jazde online'}.` : ''}</p><p>Do herne sa ide len pešo: začni v stanici Ružomberok ako cestujúci alebo tam vystúp z vlaku, vojdi do budovy a choď po schodoch hore.</p>`; }
  pocet(k, v, max) { return `<div class="ps-c" role="group" aria-label="Počet percent"><button type="button" data-a="menej" data-v="${k}" aria-label="O jedno percento menej"${v <= 1 ? ' disabled' : ''}>−</button><output>${v} %</output><button type="button" data-a="viac" data-v="${k}" aria-label="O jedno percento viac"${v >= max ? ' disabled' : ''}>+</button></div>`; }
  graf(s) { const R = [['Osobné', s.v[0]], ['Rýchliky a expresy', s.v[1]], ['Nákladné', s.v[2]], ['Hráči včera', s.h]], m = Math.max(1, ...R.map((r) => r[1])); return `<ul class="ps-g">${R.map(([t, n]) => `<li><span>${t}</span><i><b style="width:${(n / m) * 100}%"></b></i><em>${cislo(n, n < 10 ? 1 : 0)}</em></li>`).join('')}</ul>`; }

  /** vráti true, keď tlačidlo patrí staniciam */
  klik(a, v) {
    const s = this.st && this.S.find((x) => x.n === this.st);
    if (a === 'stanica') this.vyber(v); else if (a === 'spatst') { this.st = ''; this.h.hlas(''); this.zoznam(); } else if (a === 'dalsie') { this.kolko += 24; this.riadky(); }
    else if (a === 'menej' || a === 'viac') { this[v] += a === 'viac' ? 1 : -1; this.detail(); const e = this.B.querySelector(`[data-a="${a}"][data-v="${v}"]`); if (e) e.focus(); }
    else if (a === 'kupp') this.posli({ akcia: 'kup', st: s.n, ks: this.ks, cena: s.c * this.ks }, `Podiel ${this.ks} % je tvoj. Zarábať začne zajtra.`);
    else if (a === 'dvojica') this.h.dvojica.ukaz(s.n);
    else if (a === 'kupm') this.posli({ akcia: 'misie', st: s.n, cena: s.mc }, 'Podiel je tvoj, misie sú odomknuté.');
    else if (a === 'predajp') { const j = this.moje(s.n), e = j.vykup[this.pr - 1]; this.posli({ akcia: 'predaj', st: s.n, ks: this.pr, cena: e }, `Predané, na účet prišlo ${suma(e)}.`); }
    else return false; return true;
  }
  async vyber(n) { this.st = n; this.ks = this.pr = 1; this.h.hlas(''); this.detail(); this.h.hore(); try { const r = await this.h.posli(this.h.url, { akcia: 'stav', st: n }); if (this.st === n) { this.R = r; this.detail(); } } catch (e) { this.h.hlas(e.message, 1); } }
  async posli(b, ok) {
    if (this.caka) return; const pr = b.akcia === 'predaj'; if (!(await this.h.potvrd({ co: pr ? 'predať' : 'kúpiť', n: `Podiel${b.ks ? ` ${b.ks} %` : ''} v stanici ${b.st}`, eur: pr ? b.cena : -b.cena, t: b.akcia === 'misie' ? 'Odomkne misie stanice. Späť sa predať nedá.' : '' }))) return; this.caka = 1; this.B.classList.add('caka');
    try { const r = await this.h.posli(this.h.url, b); this.R = r; nastavMisieStanic(r.misieStanic); this.stanice(r.stanice); this.h.prisla(r); this.kresli(); this.h.hlas(ok); this.h.hore(); }
    catch (e) { this.h.hlas(e.message, 1); this.h.hore(); try { this.stanice(await this.h.nacitaj(this.h.url)); this.detail(); } catch { /* ostane starý stav */ } } finally { this.caka = 0; this.B.classList.remove('caka'); }
  }
  vstup(e) { if (e.name === 'hladaj') { this.q = e.value; this.kolko = 12; this.riadky(); return true; } if (e.name === 'zorad') { this.tr = e.value; this.kolko = 12; this.riadky(); return true; } return false; }
}
