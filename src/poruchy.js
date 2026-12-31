// Poruchy rušňa počas jazdy: niečo vypadne a rušňovodič to vyrieši prvkami v kabíne. Účinok na jazdu číta src/pristroje.js cez P.ma(druh).
// kroky: [prvok v kabíne, čo urobiť, kedy je hotovo]; mozna = kedy sa porucha môže stať; zac = čo sa pokazí v prvej chvíli

import { opotrebenie } from './moje.js';
import { castiVlaku, riziko } from './stav.js';

export const PORUCHY = {
  hv: { n: 'Vypadol hlavný vypínač', t: 'Nadprúdová ochrana odpojila rušeň od troleja, motory nemajú ťah.', mozna: (h) => h.el && h.ma('hvzap') && h.S.power > 0, zac: (h) => { h.S.hv = false; h.snd.hit(0.6, 80); },
    kroky: [['tah', 'Stiahni ťah na nulu', (h) => !h.S.power], ['hvzap', 'Zapni hlavný vypínač', (h) => h.S.hv !== false]] },
  ventil: { n: 'Zastavili sa ventilátory motorov', t: 'Automatika chladenia zlyhala a trakčné motory sa prehrievajú.', mozna: (h) => h.ma('ventil') && h.P.ventil === 1 && h.S.power > 2, zac: (h) => { h.prist.tm = Math.max(h.prist.tm, 112); h.snd.click(0.5); },
    kroky: [['ventil', 'Prepni ventilátory na trvalo zapnuté', (h) => h.P.ventil === 2]] },
  kompresor: { n: 'Kompresor sa nezapína', t: 'Tlakový spínač nereaguje a vzduch vo vzduchojeme klesá.', mozna: (h) => h.ma('kompresor') && h.P.kompresor === 1, zac: (h) => { h.S.vzd = Math.min(h.S.vzd, 6.6); h.snd.click(0.4); },
    kroky: [['kompresor', 'Prepni kompresor na trvalo zapnutý', (h) => h.P.kompresor === 2], ['vzduch', 'Počkaj na 8 barov', (h) => h.S.vzd >= 8]] },
  unik: { n: 'Uniká vzduch z potrubia', t: 'Pod rušňom syčí prasknutá hadica. Kým stojíš, pomocník ju uzavrie.', tv: 'Pod vozňom syčí prasknutá hadica. Kým stojíš, pomocník ju uzavrie.', mozna: (h) => !h.rucna && (!h.S.online || h.S.v < 18), zac: (h) => { h.snd.puff(0.4, 2.5); },
    kroky: [['brzda', 'Zastav vlak', (h) => Math.abs(h.S.v) < 0.05], ['brzda', 'Zabrzdi aspoň na 4 a počkaj 15 sekúnd', (h, t) => Math.abs(h.S.v) < 0.05 && h.S.brake >= 4 && t > 15 && !(h.por.h.pomoc && h.por.h.pomoc())]] },
  motor: { n: 'Porucha trakčného motora', t: 'Ochrana odpojila motory druhého podvozka a s nimi celý ťah.', mozna: (h) => h.ma('radenie') && h.P.radenie === 0 && h.S.power > 3, zac: (h) => { h.S.tract = 0; h.snd.hit(0.5, 70); },
    kroky: [['radenie', 'Prepni voľbu motorov na podvozok 1, ťah bude polovičný', (h) => h.P.radenie === 1]], trva: 'Druhý podvozok nechaj do konca jazdy odpojený.' },
  palivo: { n: 'Motor stráca palivo', t: 'V palivovom potrubí je vzduch. Motor o chvíľu zhasne.', mozna: (h) => !h.el && h.ma('cerpadlo') && h.ma('motorzap') && h.P.cerpadlo === 1, zac: (h) => { h.por.zhas = 9; },
    kroky: [['cerpadlo', 'Vypni palivové čerpadlo', (h) => h.P.cerpadlo === 0], ['cerpadlo', 'Znova ho zapni, potrubie sa odvzdušní', (h) => h.P.cerpadlo === 1], ['motorzap', 'Naštartuj motor', (h) => h.S.hv !== false]] },
  svetla: { n: 'Zhasli reflektory', t: 'Vypadol istič osvetlenia.', mozna: (h) => h.noc() > 0.4 && h.S.light && h.ma('svetla'), zac: (h) => { h.S.light = 0; h.snd.click(0.5); }, kroky: [['svetla', 'Zapni reflektory (A)', (h) => !!h.S.light]] },
  lozisko: { n: 'Zahrieva sa ložisko', t: 'Zariadenie pri trati hlási horúce ložisko rušňa. Pomalšou jazdou vychladne.', tv: 'Zariadenie pri trati hlási horúce ložisko vozňa. Pomalšou jazdou vychladne.', stav: 1, mozna: (h) => h.S.v * 3.6 > 50, zac: (h) => { h.snd.click(0.4); },
    kroky: [['brzda', 'Spomaľ pod 40 km/h', (h) => Math.abs(h.S.v) * 3.6 <= 40], ['brzda', 'Drž sa 40 sekúnd pod 40 km/h', (h, t) => t > 40]], trva: 'V depe daj opraviť podvozok.' },
  prehriatie: { n: 'Motory sú horúce', t: 'Snímač hlási vysokú teplotu trakčných motorov.', mozna: (h) => h.S.power > 5 && h.S.v > 8, zac: (h) => { h.prist.tm = 138; },
    kroky: [['tah', 'Uber ťah najviac na 3 a nechaj motory vychladnúť', (h) => h.S.power <= 3 && h.prist.tm < 118]] },
};

/** poruchy sú vzácne: prvá možnosť až po PRVA km jednej jazdy, potom vždy po DALSIA km, a aj vtedy len so šancou SANCA; po poruche je dlho pokoj */
const SERVIS = 240; /* sekúnd státia s poruchou, kým ju odstráni servis */
const PRVA = 40, DALSIA = 30, SANCA = 0.12, POKOJ = 100;

/** náročná misia: čo sa pokazí na opotrebovanej časti (poradie častí v src/stav.js) a po koľkých km jazdy sa to stane */
const PODLA = [['lozisko'], ['unik', 'kompresor'], ['motor', 'palivo', 'ventil', 'prehriatie'], ['hv', 'svetla']], ZAC_KM = 2, DO_KM = 14;

export class Poruchy {
  /** h = { app, S, snd, toast, esc, start, prist, prv, cab(), spec(), noc(), zap(), ob() = obtiažnosť misie alebo '', kody() = kódy vlaku, prvý rušeň } */
  constructor(h) {
    this.h = h; const E = (this.el = document.createElement('div')); E.className = 'mt-ud mt-por'; E.hidden = true; E.dataset.s = 'zle'; E.dataset.d = 'chyba'; E.setAttribute('role', 'status'); E.innerHTML = '<div class="dr">Porucha</div><div class="hl"><b></b><span></span></div><p></p><ol></ol>'; this.reset();
    this.c = { S: h.S, snd: h.snd, prist: h.prist, por: this, P: null, noc: h.noc, el: true, ma: (id) => h.prist.ma && h.prist.ma.has(id) };
  }
  reset() { this.stoj = 0; this.d = null; this.i = 0; this.t = 0; this.cas = 0; this.dal = PRVA + Math.random() * 20; this.ma = 0; this.vyr = new Set(); this.zhas = 0; this.posl = ''; this.los = null; this.h.S.poruch = 0; this.h.S.zanLos = null; if (this.el) this.el.hidden = true; }
  /** má rušeň práve túto nevyriešenú poruchu? */
  je(d) { return this.d === d; }
  ctx() { const c = this.c; c.P = this.h.prv.P; c.el = this.h.spec().electric; c.rucna = this.h.spec().rucna; return c; }
  /** spustí poruchu; bez udania druhu náhodnú z možných */
  zacni(d, Z = null, voz = false) {
    const c = this.ctx(); c.prist.p('kurenie'); const M = d ? [d] : (Z || Object.keys(PORUCHY).filter((k) => !PORUCHY[k].stav)).filter((k) => k !== this.posl && !this.vyr.has(k) && PORUCHY[k].mozna(c)); if (!M.length) return false; this.d = d || M[Math.random() * M.length | 0]; const p = PORUCHY[this.d]; this.i = 0; this.t = 0; this.cas = 0; p.zac(c); this.h.snd.beep(760, 0.5, 0.12); setTimeout(() => this.h.snd.beep(760, 0.5, 0.12), 700);
    const E = this.el; if (!E.parentNode) this.h.app.append(E); E.querySelector('b').textContent = p.n; E.querySelector('span').textContent = ''; E.querySelector('p').textContent = (voz && p.tv) || p.t; this.kresli(); E.hidden = false; return true;
  }
  kresli() { const p = PORUCHY[this.d]; this.el.querySelector('ol').innerHTML = p.kroky.map((k, i) => `<li class="${i < this.i ? 'ok' : i === this.i ? 'teraz' : ''}">${this.h.esc(k[1])}</li>`).join(''); }
  /** krok, ktorý je na rade, do riadka „Teraz“ */
  pokyn() { const p = this.d && PORUCHY[this.d]; return p ? { n: p.n, t: p.kroky[this.i][1] } : null; }
  /** hráč dlho stojí a nič nerobí: poruchu odstráni servis, aby na trati neostal navždy */
  servis() { const { S, prist } = this.h; S.power = 0; S.hv = true; S.vzd = Math.max(S.vzd || 0, 8); S.light = S.light || 1; prist.tm = Math.min(prist.tm, 90); this.zhas = 0; this.hotovo('Dlho si stál, poruchu odstránil servis. Pokračuj v jazde.'); }
  /** misia s obtiažnosťou: v ľahkej a normálnej sa nič nekazí, v náročnej najviac raz za jazdu a len to, čo je opotrebované */
  podlaStavu(dt, ob) {
    const { S } = this.h; if (ob !== 'narocna' || S.poruch || Math.abs(S.v) < 6) return; let L = this.los;
    if (!L) { const T = castiVlaku(this.h.kody ? this.h.kody() : [], opotrebenie), W = T.filter((q) => riziko(q.p) > 0); L = this.los = { km: ZAC_KM + Math.random() * (DO_KM - ZAC_KM), q: null }; if (W.length && Math.random() < riziko(W[0].p)) { let x = Math.random() * W.reduce((a, q) => a + riziko(q.p), 0); L.q = W.find((q) => (x -= riziko(q.p)) <= 0) || W[0]; } }
    if (!L.q || (L.km -= Math.abs(S.v) * dt / 1000) > 0 || !this.h.zap()) return; if (L.q.p >= 60) { S.zanLos = [L.q.cast, L.q.p * 100, L.q.kod]; S.poruch = 1; L.q = null; return; } /* zanedbaná časť vypovie úplne, rieši to src/zanedbane.js */ if (this.zacni(null, PODLA[L.q.cast], !L.q.rusen)) { S.poruch = 1; L.q = null; } else L.km = 0.3;
  }
  krok(dt) {
    const { S, snd, start } = this.h, ob = this.h.ob ? this.h.ob() : ''; if (!this.d && ob) return this.podlaStavu(dt, ob); if (!this.d) { this.dal -= Math.abs(S.v) * dt / 1000; if (this.dal > 0 || !this.h.zap() || Math.abs(S.v) < 6) return; if (!this.ma && Math.random() > SANCA) { this.dal = DALSIA; return; } this.ma = 1; /* porucha príde, len čo je na ňu vhodná chvíľa */ if (this.zacni()) { this.ma = 0; this.dal = POKOJ; } else this.dal = 1; return; }
    const c = this.ctx(), p = PORUCHY[this.d]; this.cas += dt; this.t += dt; if (S.havaria || S.start) return this.reset(); this.stoj = Math.abs(S.v) < 0.05 ? (this.stoj || 0) + dt : 0; if (this.stoj > SERVIS) return this.servis();
    if (this.d === 'hv' && !this.i && S.hv !== false) { S.hv = false; snd.hit(0.5, 90); this.h.toast('Vypínač znova vypadol. Najprv stiahni ťah na nulu.', 'bad'); }
    if (this.zhas > 0 && (this.zhas -= dt) <= 0 && this.i < 2) { S.hv = false; S.power = 0; snd.hit(0.4, 55); }
    if (this.d === 'palivo' && this.i < 2 && S.hv !== false && !(this.zhas > 0)) { S.hv = false; }
    if (this.d === 'lozisko' && this.i && Math.abs(S.v) * 3.6 > 42) this.t = 0;
    if (this.d === 'unik' && this.i && (Math.abs(S.v) >= 0.05 || S.brake < 4)) this.t = 0; if (this.d === 'unik' && (this.sy = (this.sy || 0) - dt) < 0) { this.sy = 0.9; snd.puff(0.06, 1); }
    const k = p.kroky[this.i]; if (k[2](c, this.t)) { this.i++; this.t = 0; snd.beep(1250, 0.07, 0.07); if (this.i >= p.kroky.length) return this.hotovo(); this.kresli(); } if (!start.r.parentNode) this.h.app.append(start.r); if (k[0] !== 'vzduch' || c.ma('vzduch')) start.terc({ prvok: k[0], druh: k[0] });
  }
  hotovo(text) { this.stoj = 0; const p = PORUCHY[this.d], m = Math.floor(this.cas / 60), s = Math.round(this.cas % 60); this.posl = this.d; if (this.d === 'motor') this.vyr.add('motor'); this.d = null; this.el.hidden = true; this.h.toast(text || `Porucha odstránená za ${m ? m + ' min ' : ''}${s} s. ` + (p.trva || 'Pokračuj v jazde.'), 'ok'); }
}
