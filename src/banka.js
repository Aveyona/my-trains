// Karta „Banka“ v okne Môj biznis: pôžička v herných eurách, splátky a predčasné splatenie. O všetkom rozhoduje server (includes/banka.php), tu je len náhľad splátky pred požičaním.
import { suma } from './misie.js';

const RYCHLE = [10000, 50000, 100000, 500000, 1500000], den = (n) => `${n} ${n === 1 ? 'deň' : n < 5 ? 'dni' : 'dní'}`, datum = (d) => { const [, m, x] = d.split('-').map(Number); return `${x}. ${m}.`; }, perc = (u) => (u / 10).toLocaleString('sk') + ' %';

/** denná splátka, rovnaký výpočet ako mytn_banka_splatka() v includes/banka.php */
export function splatka(s, dni, urok) { const r = urok / 1000; return Math.ceil((r > 0 ? s * r / (1 - (1 + r) ** -dni) : s / dni) - 1e-6); }
/** koľko hráč zaplatí spolu, keď spláca načas */
export function spolu(s, dni, urok) { const p = splatka(s, dni, urok); let z = 0, i = s; for (let k = 1; i > 0; k++) { const u = Math.ceil(i * urok / 1000), x = k >= dni ? i + u : Math.min(i + u, p); i += u - x; z += x; } return z; }
/** najvyššia pôžička, ktorej splátku príjem unesie */
export function najviac(b, dni) { const r = b.urok / 1000; let s = Math.min(b.max, Math.floor((r > 0 ? b.unesie * (1 - (1 + r) ** -dni) / r : b.unesie * dni) / 1000) * 1000); while (s > 0 && splatka(s, dni, b.urok) > b.unesie) s -= 1000; return Math.max(s, Math.min(b.volne, b.max)); }

export class Banka {
  /** h ako v biznis.js */
  constructor(h) { this.h = h; this.s = 50000; this.dni = 30; }
  async otvor(B) {
    this.B = B; B.innerHTML = '<p>Načítavam banku…</p>';
    try { const r = await this.h.posli(this.h.url('banka'), { akcia: 'stav' }); if (!r || !r.lehoty) throw new Error('Banku sa nepodarilo načítať. Skús to o chvíľu znova.'); if (this.B !== B || !B.isConnected) return; this.prijmi(r); } catch (e) { if (this.B === B) B.innerHTML = `<p class="zle">${this.h.esc(e.message)}</p>`; }
  }
  prijmi(r) { this.r = r; if (!r.lehoty.includes(this.dni)) this.dni = r.lehoty[r.lehoty.length - 1]; this.s = Math.min(this.s, r.max); this.h.prisla(r); this.kresli(); }
  /** z mapy: predvyplní sumu, ktorá na kúpu chýba, zaokrúhlenú nahor na tisíce, a dobu splácania, ktorú príjem unesie */
  vyber(ch) { const b = this.r; if (!b || b.p) return; this.s = Math.min(b.max, Math.max(b.min, Math.ceil(ch / 1000) * 1000)); this.dni = b.lehoty.find((d) => d >= 30 && this.s <= najviac(b, d)) || b.lehoty[b.lehoty.length - 1]; this.kresli(); }
  kresli() { this.B.innerHTML = `<div class="fi bk">${this.r.p ? this.dlh() : this.ponuka()}</div>`; if (!this.r.p) this.prepocitaj(); }
  ponuka() {
    const b = this.r; if (!b.zap) return '<section><h3>Banka teraz nové pôžičky nedáva</h3><p>Skús to neskôr.</p></section>';
    return `<section><h3>Požičať si od banky</h3><label class="bk-s">Koľko si chceš požičať (€)<input type="number" name="bsuma" inputmode="numeric" min="${b.min}" max="${b.max}" step="1000" value="${this.s}"></label>
      <div class="fi-o" role="group" aria-label="Rýchly výber sumy">${[...new Set([...RYCHLE.filter((n) => n < b.max), b.max])].map((n) => `<button type="button" data-a="bksuma" data-v="${n}">${suma(n)}</button>`).join('')}</div>
      <p>Ako dlho budeš splácať</p><div class="fi-o" role="group" aria-label="Doba splácania">${b.lehoty.map((n) => `<button type="button" data-a="bkdni" data-v="${n}">${den(n)}</button>`).join('')}</div>
      <dl class="fi-s"></dl><p class="bk-v" role="status"></p><button type="button" class="main" data-a="bkber"></button></section>
      <section><h3>Tvoj príjem</h3><p>Za posledné dni zarábaš priemerne <b>${suma(b.prijem)}</b> za deň. Splátka pôžičky nad ${suma(b.volne)} môže byť najviac ${b.podiel} % z toho, teda <b>${suma(b.unesie)}</b> za deň.</p><p>Počítajú sa zárobky z jázd, úloh a podnikov za ${den(b.okno)}, bez opráv a pokút. Darčeky, predaj majetku a výhry sa nepočítajú.</p></section>
      <section><h3>Ako to funguje</h3><p>Do ${suma(b.volne)} si môže požičať každý. Naraz môžeš mať jednu pôžičku. Úrok je ${perc(b.urok)} za deň z toho, čo ešte dlhuješ. Splátku ti banka strhne z účtu každý deň o polnoci, aj keď nehráš.</p><p>${this.omeskanie()}</p></section>`;
  }
  omeskanie() { const b = this.r; return `Keď na splátku nemáš, dlh ostane omeškaný${b.pokuta && b.pokmax ? ` a každý deň k nemu pribudne ${b.pokuta} %, spolu najviac ${b.pokmax} % z pôžičky` : ''}. Banka si ho stiahne skôr, ako niečo kúpiš. Opravy vlaku zaplatíš aj tak. Majetok ti banka nezoberie.`; }
  /** prepočíta splátku bez prekreslenia, aby pole so sumou nestratilo kurzor */
  prepocitaj() {
    const b = this.r, E = this.B.querySelector('.bk'), K = E.querySelector('[data-a=bkber]'); if (!K) return; const s = this.s, d = this.dni, zla = !Number.isInteger(s) || s < b.min || s > b.max, p = zla ? 0 : splatka(s, d, b.urok), v = zla ? 0 : spolu(s, d, b.urok), nie = !zla && s > b.volne && p > b.unesie;
    for (const q of E.querySelectorAll('[data-a=bksuma]')) q.setAttribute('aria-pressed', +q.dataset.v === s); for (const q of E.querySelectorAll('[data-a=bkdni]')) q.setAttribute('aria-pressed', +q.dataset.v === d);
    E.querySelector('.fi-s').innerHTML = zla ? '' : `<div><dt>Splátka za deň</dt><dd>${suma(p)}</dd></div><div><dt>Zaplatíš spolu</dt><dd>${suma(v)}</dd></div><div><dt>Z toho úrok</dt><dd>${suma(v - s)}</dd></div>`;
    const t = E.querySelector('.bk-v'); t.classList.toggle('zle', zla || nie); t.textContent = zla ? `Banka požičiava od ${suma(b.min)} do ${suma(b.max)}.` : nie ? `Na túto pôžičku nemáš dosť vysoký príjem. Pri splácaní ${den(d)} ti banka požičia najviac ${suma(najviac(b, d))}.` : `Prvú splátku ti banka strhne o ${den(b.odklad)}.`;
    K.disabled = zla || nie; K.textContent = zla ? 'Požičať si' : `Požičať si ${suma(s)}`;
  }
  dlh() {
    const { p } = this.r, ch = p.vsetko - this.h.penaze(), hot = Math.max(0, Math.min(100, (1 - p.dlh / p.suma) * 100));
    return `<section><h3>Tvoja pôžička ${suma(p.suma)}</h3><dl class="fi-s"><div><dt>Ešte dlhuješ</dt><dd>${suma(p.dlh)}</dd></div><div><dt>Splátka za deň</dt><dd>${suma(p.splatka)}</dd></div><div><dt>Zostáva splácať</dt><dd>${den(p.zostava)}</dd></div></dl><i class="bk-p" role="img" aria-label="Splatené ${Math.round(hot)} %"><u style="width:${hot.toFixed(1)}%"></u></i>
      ${p.dlzne ? `<p class="zle">Omeškané máš ${suma(p.dlzne)}. Banka si ich stiahne z toho, čo najbližšie zarobíš.</p>` : `<p>Ďalšiu splátku ti banka strhne ${datum(p.dalsia)} o polnoci.</p>`}<p>Doteraz si zaplatil ${suma(p.zapl)}. Úrok je ${perc(p.urok)} za deň z toho, čo ešte dlhuješ.</p></section>
      <section><h3>Splatiť skôr</h3><p>Celú pôžičku môžeš splatiť kedykoľvek. Zaplatíš, čo ešte dlhuješ, a úrok za dnešok. Potom si môžeš požičať znova.</p><button type="button" class="main" data-a="bksplat"${ch > 0 ? ' disabled' : ''}>Splatiť všetko za ${suma(p.vsetko)}</button>${ch > 0 ? `<p class="zle">Chýba ti ${suma(ch)}.</p>` : ''}</section><section><h3>Keď nemáš na splátku</h3><p>${this.omeskanie()}</p></section>`;
  }
  klik(a, v) {
    if (a === 'bksuma') { this.s = +v; this.B.querySelector('[name=bsuma]').value = v; this.prepocitaj(); } else if (a === 'bkdni') { this.dni = +v; this.prepocitaj(); }
    else if (a === 'bkber') this.posli({ akcia: 'pozicaj', suma: this.s, dni: this.dni, splatka: splatka(this.s, this.dni, this.r.urok) }, `Banka ti požičala ${suma(this.s)}, peniaze sú na účte.`);
    else if (a === 'bksplat') this.posli({ akcia: 'splat', cena: this.r.p.vsetko }, 'Pôžička je splatená.'); else return false; return true;
  }
  async posli(b, ok) {
    if (this.caka || !(await this.h.potvrd(b.akcia === 'splat' ? { co: 'splatiť', n: 'Celá pôžička', eur: -b.cena } : { co: 'požičať si', n: 'Pôžička od banky', eur: b.suma, t: `Banka ti bude ${den(b.dni)} strhávať ${suma(b.splatka)} za deň.` }))) return; this.caka = 1; this.B.classList.add('caka');
    try { const r = await this.h.posli(this.h.url('banka'), b); this.prijmi(r); this.h.hlas(ok); } catch (e) { this.h.hlas(e.message, 1); if (this.r.p) this.kresli(); } this.caka = 0; this.B.classList.remove('caka'); this.h.hore();
  }
  vstup(e) { if (e.name !== 'bsuma') return false; this.s = e.value === '' ? NaN : +e.value; this.prepocitaj(); return true; }
}
