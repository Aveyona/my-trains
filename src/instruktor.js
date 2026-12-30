// Inštruktor v cvičných jazdách: sleduje, ako hráč vedie vlak, a hneď napíše, čo robí zle a prečo. Len textom, bez hlasu a zvuku. Pokyny, čo robiť, dáva návod (navod.js), inštruktor len opravuje chyby.
// Ide s hráčom, ktorý ešte nemá preukaz; kto chce, zapne alebo vypne si ho v učebnici. Na skúšobnej jazde nie je, tam sedí komisia. V cvičeniach v kabíne hovorí cez okno trenažéra (trenazer.js).
import { brzdna } from './brzdna.js';

const NESKORO = 0.65, ZNOVA = 45, OKNO = 9; // podiel pohodlnej brzdnej dráhy, pri ktorom je už neskoro; sekundy: kedy sa tá istá chyba pripomenie znova, ako dlho hláška svieti
const m10 = (d) => `${Math.max(10, Math.round(d / 10) * 10)} m`;
/** chyba => ako sa volá v zhrnutí na konci jazdy */
export const CHYBY = { rych: 'prekročená rýchlosť', znizenie: 'neskoré spomalenie pred nižšou rýchlosťou', cervena: 'neskoré brzdenie pred červenou', stoj: 'prejdené návestidlo Stoj', stanica: 'neskoré brzdenie do stanice', tahbrz: 'ťah a brzda naraz', naraz: 'ťah pridaný priveľmi naraz', prudko: 'prudké brzdenie', ryc: 'zbytočná rýchlobrzda', priec: 'bez húkania pred priecestím', svetla: 'jazda v noci bez svetiel', miesto: 'nepresné zastavenie' };

/** Čo je práve teraz zle; naliehavé prvé. q = { v m/s, kmh, lim, nl, nakl, ludia, brzdi, tah, a = zrýchlenie v smere jazdy, nav, st: { n, d }, priec = metre k priecestiu bez svetiel, kde sa ešte nehúkalo, noc, svetlo, cervena, narazT, emerg }; vráti [[chyba, text, koľko sekúnd musí trvať]] */
export function posud(q) {
  const L = [], daj = (k, t, s = 0) => L.push([k, t, s]), neskoro = (d, w = 0) => q.brzdi < 0.5 && !q.emerg && q.a > -0.25 && d < brzdna(q.v, w, q.nakl, q.brz) * NESKORO; if (q.v < 0.5) return L;
  if (q.cervena) daj('stoj', 'Prešiel si návestidlo Stoj. Okamžite zastav a ohlás to výpravcovi. Na koľaji pred tebou môže byť iný vlak.');
  if (q.nav && q.nav.stav === 'stoj' && q.v > 2 && neskoro(q.nav.d - 25)) daj('cervena', `Červená je o ${m10(q.nav.d)} a ty ešte nebrzdíš. Zober brzdu hneď.`, 0.6);
  if (q.st && q.st.d > 0 && q.v > 4 && neskoro(q.st.d)) daj('stanica', `${q.st.n} je o ${m10(q.st.d)} a ty ešte nebrzdíš. Začni hneď, inak zastávku prejdeš.`, 0.6);
  if (q.kmh > q.lim + 3) daj('rych', `Ideš ${Math.round(q.kmh)} km/h, tu je najviac ${q.lim}. Uber ťah a pribrzdi.`, 2);
  if (q.nl && q.nl.v < q.lim && q.kmh > q.nl.v + 4 && neskoro(q.nl.d, q.nl.v / 3.6)) daj('znizenie', `O ${m10(q.nl.d)} platí ${q.nl.v} km/h a ty ideš ${Math.round(q.kmh)}. Brzdi už teraz, rýchlosť musí sedieť skôr, než k rýchlostníku prídeš.`, 0.6);
  if (q.priec !== undefined && q.priec < 160 && q.kmh > 5) daj('priec', 'Pred tebou je priecestie bez svetiel. Zahúkaj, vodiči o tebe nevedia.');
  if (q.emerg && q.emerg === 'zbytocne') daj('ryc', 'Rýchlobrzda je len pre nebezpečenstvo. Pri bežnom zastavení ber brzdu po stupňoch.');
  if (q.a < -0.95 && !q.emerg && q.v > 3) daj('prudko', q.ludia ? 'Brzdíš prudko, ľuďom vo vozňoch sa podlamujú nohy. Začni skôr a uber.' : 'Brzdíš prudko, vozne na seba narážajú. Začni skôr a uber.', 0.8);
  if (q.tah > 0 && q.brzdi > 0.5 && q.kmh > 5) daj('tahbrz', 'Ťaháš aj brzdíš naraz. Pred brzdením daj ťah na nulu, inak sa brzdy zbytočne hrejú.', 2);
  if (q.narazT > 3 && q.kmh < 40) daj('naraz', 'Ťah pridávaj po jednom stupni. Priveľa naraz trhne vlakom a kolesá sa môžu pretočiť.');
  if (q.noc && !q.svetlo && q.kmh > 10) daj('svetla', 'Ideš v noci bez svetiel. Zapni ich, na trati ťa nikto nevidí.', 3); return L;
}
/** po zastavení v stanici: m = metre čela od miesta zastavenia, kladné = pred ním */
export const zastavenie = (m) => (Math.abs(m) <= 15 ? [null, `Dobre. Od miesta zastavenia si ${Math.abs(m) < 1 ? 'ani nie meter' : Math.round(Math.abs(m)) + ' m'}.`] : ['miesto', `Zastavil si ${Math.round(Math.abs(m))} m ${m > 0 ? 'pred miestom zastavenia. Nabudúce brzdu ku koncu skôr povoľ' : 'za miestom zastavenia. Nabudúce začni brzdiť skôr'}.`]);

export class Instruktor {
  /** h = { app, S, I, store, ucen() → či je hráč vo výcviku bez preukazu, skuska() → či beží skúšobná jazda, cp() → misia, ine() → vedie iné okno alebo mimoriadna udalosť, vynimka() → rýchlobrzda bola potrebná, huka(), nav() → { stav, d }, meno(st), noc() → 0–1, priecestia() → [{ e, s, bez }], nakl() } */
  constructor(h) {
    this.h = h; this.T = this.tK = 0; this.c = null; const E = (this.el = document.createElement('div')); E.className = 'mt-ud mt-ins'; E.hidden = true; E.setAttribute('role', 'status'); h.app.append(E);
    E.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; b.blur(); if (this.c) this.c.insNie = 1; this.skry(); });
  }
  /** ide s hráčom? bez voľby hráča len s tým, kto ešte nemá preukaz */
  get zap() { const v = this.h.store.get('instruktor', null); return v === null ? !!this.h.ucen() : !!v; }
  prepni() { this.h.store.set('instruktor', this.zap ? 0 : 1); this.skry(); }
  skry() { this.el.hidden = true; this.do = 0; }
  povedz(t, ako) { this.do = this.T + OKNO; this.tP = this.T; const E = this.el; E.dataset.s = ako; E.innerHTML = '<div class="hl"><b>Inštruktor</b><button type="button">Bez inštruktora</button></div><p></p>'; E.querySelector('p').textContent = t; E.hidden = false; }
  krok(dt) {
    this.T += dt; if (this.do && this.T > this.do) this.skry(); const { S } = this.h; if (S.power > (this.p0 ?? S.power)) { this.nP = this.T - this.tT < 1.5 ? this.nP + S.power - this.p0 : S.power - this.p0; this.tT = this.T; } else if (this.T - this.tT > 1.5) this.nP = 0; this.p0 = S.power; if (this.h.huka()) this.tH = this.T;
    if ((this.tK += dt) < 0.2) return; const d = this.tK; this.tK = 0; const c = this.h.cp(); if (!c || !c.misia || c.zav || c.hotovo || c.insNie || !S.run || S.sleduj || S.havaria || !this.zap || this.h.skuska()) { this.c = null; if (this.do) this.skry(); return; }
    if (c !== this.c) { this.c = c; this.M = {}; this.Z = new Set(); this.zast = this.h.S.stopped; this.tP = -99; if (!c.ins) { c.ins = {}; this.povedz('Idem s tebou. Keď niečo urobíš zle, hneď ti to napíšem.', ''); } } if (this.h.ine()) return;
    for (const [k, t, s] of posud(this.stav(c))) { const M = (this.M[k] ||= { t: 0, od: -99 }); M.je = 1; M.t += d; if (M.t < s || M.hl || this.T - M.od < ZNOVA) continue; if (this.T - this.tP < (['stoj', 'cervena', 'stanica'].includes(k) ? 1.5 : 5)) continue; M.hl = 1; M.od = this.T; c.ins[k] = (c.ins[k] || 0) + 1; this.povedz(t, 'zle'); break; }
    for (const M of Object.values(this.M)) { if (!M.je) M.t = M.hl = 0; M.je = 0; } this.vStanici(c, d);
  }
  stav(c) {
    const { S, I } = this.h, v = Math.abs(S.v), q = { v, kmh: v * 3.6, lim: I.lim, nl: I.nl, nakl: this.h.nakl(), brz: this.h.brz(), ludia: !!c.ludia, brzdi: S.brake, tah: S.power, a: (S.a || 0) * Math.sign(S.v || 1), nav: this.h.nav(), noc: this.h.noc() > 0.5, svetlo: S.light, cervena: !!(S.ev && S.ev.cervena && performance.now() - S.ev.cervena < 5000), narazT: this.nP || 0 };
    if (!S.emerg) this.em = ''; else if (!this.em) this.em = v > 3 && !this.h.vynimka() && !(q.nav && q.nav.stav === 'stoj' && q.nav.d < 400) ? 'zbytocne' : 'treba'; q.emerg = this.em;
    const b = c.body.find((x, i) => i >= c.i && (x.zast !== false || i === c.body.length - 1)); if (b && I.st && I.st.i === b.st && S.stopped !== b.st) q.st = { n: this.h.meno(b.st), d: I.mz && I.mz.st === b.st ? I.mz.d : I.st.d };
    for (const x of this.h.priecestia()) { if (!x.bez || this.Z.has(x)) continue; const p = I.path.find((r) => r.e === x.e && (x.s - r.from) * r.sign >= 0 && (x.s - r.from) * r.sign <= r.len); if (!p) continue; const d = p.d0 + (x.s - p.from) * p.sign; if (d > 400) continue; if (this.T - (this.tH ?? -99) < 4) this.Z.add(x); else if (q.priec === undefined || d < q.priec) q.priec = d; } return q;
  }
  /** po zastavení v stanici povie, ako presne; chvíľu počká, či vlak ešte nepopôjde bližšie */
  vStanici(c, d) {
    const { S, I } = this.h; if (S.v !== 0 || S.stopped < 0) { this.stal = 0; if (Math.abs(S.v) > 5) this.zast = -1; return; } if ((this.stal = (this.stal || 0) + d) < 3 || this.zast === S.stopped || !I.mz || I.mz.st !== S.stopped || !c.body.some((b, i) => i <= c.i && b.st === S.stopped)) return;
    this.zast = S.stopped; const [k, t] = zastavenie(I.mz.d); if (k) c.ins[k] = (c.ins[k] || 0) + 1; this.povedz(t, k ? 'zle' : 'ok');
  }
  /** zhrnutie na kartu po misii */
  koniec(c) { if (!c.ins || c.insNie) return ''; const L = Object.entries(c.ins).filter(([k]) => CHYBY[k]).sort((a, b) => b[1] - a[1]).slice(0, 3); return `<div class="mt-insk"><b>Inštruktor</b><p>${L.length ? `Na toto si daj nabudúce pozor: ${L.map(([k, n]) => CHYBY[k] + (n > 1 ? ` (${n}×)` : '')).join(', ')}.` : 'Celá jazda bez chyby, takto to má vyzerať.'}</p></div>`; }
}
