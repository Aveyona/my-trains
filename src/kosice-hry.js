// Práce v misiách Kulisy do Prešova a Veteráni na rampe (data/misie-kosice-nakladna.json) a jazda so zrkadlom.
// Každá práca má rovnaký tvar ako Vaha v src/srot-ulohy.js: nadpis, i z celkom, text a volby(prekresli, hotovo). Kreslí ju src/karci.js sám hráčovi aj vozmajstrovi.
const zamies = (L, rnd) => { const o = [...L]; for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; };

/** debny: čo sa v Prešove vykladá prvé, musí ísť do vozňa posledné */
const DEBNY = ['Veľké zrkadlo', 'Hradná veža', 'Kostýmy', 'Reflektory'];
export class Debny {
  constructor(rnd = Math.random) { this.von = zamies(DEBNY, rnd); this.dnu = []; this.ponuka = zamies(DEBNY, rnd); this.posl = ''; this.chyby = 0; }
  nadpis = 'Nakládka v sklade';
  celkom = DEBNY.length;
  get i() { return this.dnu.length; }
  /** true = debna je na svojom mieste */
  naloz(d) { const ma = this.von[this.celkom - 1 - this.i]; if (d !== ma) { this.chyby++; this.posl = `${d} by zavadzala iným debnám, skladník ju vrátil.`; if (d === 'Kostýmy' || d === 'Reflektory') this.posl = `${d} by zavadzali iným debnám, skladník ich vrátil.`; if (d === 'Veľké zrkadlo') this.posl = 'Veľké zrkadlo by zavadzalo iným debnám, skladník ho vrátil.'; return false; } this.dnu.push(d); this.posl = `${d}: naložené.`; return true; }
  get text() { return `${this.posl ? this.posl + ' ' : ''}V Prešove sa bude vykladať: ${this.von.map((d, i) => `<b>${i + 1}.</b> ${d.toLowerCase()}`).join(', ')}. Čo pôjde von posledné, naložíš prvé.`; }
  volby(zn, f) { return this.ponuka.filter((d) => !this.dnu.includes(d)).map((d) => ({ t: d, f: () => (this.naloz(d) && this.i >= this.celkom ? f() : zn()) })); }
}

/** navádzanie historických áut po rampe: o = o koľko centimetrov je auto mimo stredu, kladné číslo je vpravo */
const AUTA = ['Zelený kabriolet', 'Čierna limuzína', 'Malý dodávkový voz'], KROKY = 4, KRAJ = 30;
export class Navadzanie {
  constructor(rnd = Math.random) { this.rnd = rnd; this.i = 0; this.posl = ''; this.nove(); }
  nadpis = 'Navádzanie po rampe';
  celkom = AUTA.length;
  nove() { this.k = 0; this.pas = 0; this.o = (this.rnd() < 0.5 ? -1 : 1) * (12 + Math.round(this.rnd() * 10)); }
  /** kam má vodič krútiť, s = -1 doľava, 0 rovno, 1 doprava; auto pritom prejde štvrtinu rampy a samo trochu uhne */
  krok(s) {
    this.o += s * 14; if (Math.abs(this.o) > KRAJ) { this.o = Math.sign(this.o) * 16; this.k = Math.max(0, this.k - 1); this.posl = 'Stoj! Koleso je na kraji rampy, auto muselo kúsok späť.'; return; }
    this.k++; this.posl = this.k >= KROKY ? 'Auto stojí na vozni.' : ''; if (this.k < KROKY) this.o += Math.round((this.rnd() - 0.5) * 22);
  }
  /** true = posledné auto je pripútané */
  priputaj() { if (++this.pas < 2) { this.posl = 'Ručná brzda drží.'; return false; } this.i++; this.posl = `${AUTA[this.i - 1]} je pripútaný popruhmi.`.replace('limuzína je pripútaný', 'limuzína je pripútaná'); if (this.i >= this.celkom) return true; this.nove(); return false; }
  get text() { if (this.i >= this.celkom) return this.posl; const c = Math.abs(this.o), kde = c < 6 ? 'ide stredom' : `ide ${c} cm ${this.o < 0 ? 'vľavo' : 'vpravo'} od stredu`; return `${this.posl ? this.posl + ' ' : ''}${AUTA[this.i]}: ${this.k >= KROKY ? 'zaisti ho, aby sa cestou nepohol.' : `${kde}, ostáva ${KROKY - this.k} ${KROKY - this.k === 1 ? 'krok' : 'kroky'}. Ukáž vodičovi, kam má krútiť.`}`; }
  volby(zn, f) { if (this.k >= KROKY) return [{ t: this.pas ? 'Pripútať popruhmi' : 'Zatiahnuť ručnú brzdu', main: 1, f: () => (this.priputaj() ? f() : zn()) }]; return [['Doľava', -1], ['Rovno', 0], ['Doprava', 1]].map(([t, s]) => ({ t, f: () => { this.krok(s); zn(); } })); }
}

/** obrysnica: rám, pod ktorý sa musí náklad zmestiť; miery sú v centimetroch nad podlahou vozňa a sú vymyslené */
export const RAM = 200;
export class Obrysnica {
  constructor(rnd = Math.random) { this.i = 0; this.posl = ''; this.riesi = 0; const z = Math.floor(rnd() * AUTA.length); this.V = AUTA.map((_, i) => (i === z ? RAM + 6 + Math.floor(rnd() * 12) : 150 + Math.floor(rnd() * 44))); this.nosic = z; }
  nadpis = 'Obrysnica';
  celkom = AUTA.length;
  /** true = všetky autá sú premerané */
  povedz(prejde) { const vys = this.V[this.i] > RAM; if (prejde === vys) { this.posl = vys ? 'Rám by nosič zachytil. Porovnaj výšku auta s výškou rámu.' : 'Toto auto sa pod rám zmestí, pozri ešte raz.'; return false; } if (vys) { this.riesi = 1; this.posl = ''; return false; } this.posl = `${AUTA[this.i]} prešiel.`.replace('limuzína prešiel', 'limuzína prešla'); return ++this.i >= this.celkom; }
  /** čo s privysokým autom: 0 = zložiť nosič, 1 = vypustiť pneumatiky, 2 = nechať tak */
  vyries(q) { if (q) { this.posl = q === 1 ? 'Auto kleslo len o štyri centimetre a na prázdnych pneumatikách sa nedá pripútať. Treba iné riešenie.' : 'Takto ho výpravca nepustí, nosič by v tuneli zachytil o strop.'; return false; } this.riesi = 0; this.V[this.i] -= 45; this.posl = `Strešný nosič ide do kufra, ${AUTA[this.i].toLowerCase()} už prejde.`; return ++this.i >= this.celkom; }
  get text() { if (this.i >= this.celkom) return this.posl; return `${this.posl ? this.posl + ' ' : ''}${AUTA[this.i]} meria od podlahy vozňa <b>${this.V[this.i]} cm</b>, rám je vo výške ${RAM} cm. ${this.riesi ? 'Pre strešný nosič sa nezmestí. Čo s ním?' : 'Prejde?'}`; }
  volby(zn, f) { const B = (t, g) => ({ t, f: () => (g() ? f() : zn()) }); return this.riesi ? [B('Vypustiť pneumatiky', () => this.vyries(1)), B('Zložiť strešný nosič', () => this.vyries(0)), B('Nechať to tak', () => this.vyries(2))] : [B('Prejde', () => this.povedz(true)), B('Neprejde', () => this.povedz(false))]; }
}

const km = (d) => (d >= 1000 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : Math.max(0, Math.round(d / 10) * 10) + ' m');
/** zrkadlo znesie dve prudké brzdenia, tretie ho rozbije */
export const ZRKADLO = { dl: 12000, znesie: 2 };
/** úloha sa pridá k misiám vysielačky (src/radio-misie.js) */
export function pridajKosice(P) {
  P.z_zrkadlo = function () { return { t: `Zrkadlo je vysoké ako dvere a stojí len na povrazoch. Najbližších ${km(ZRKADLO.dl)} nebrzdite prudko.` }; };
  P.k_zrkadlo = function (s, dt, v) {
    const { S, snd } = this.h, d = S.dist - s.D0; s.pod = Math.min(1, Math.max(0, d / ZRKADLO.dl)); s.pras = s.pras || 0; const prud = v > 3 && (S.emerg || S.brake >= 6);
    if (prud && !s.prud) { s.pras += S.emerg ? 2 : 1; for (const [i, f] of [2600, 3400, 2100].entries()) setTimeout(() => snd.beep(f, 0.06, 0.12), i * 70); if (s.pras <= ZRKADLO.znesie) this.h.radio('Divadelník', s.pras > 1 ? 'Povrazy sú na konci so silami. Ešte raz tak zabrzdíte a zrkadlo je v črepoch.' : 'Vo vozni to zacinkalo! Brzdite prosím zľahka a radšej skôr.'); } s.prud = prud;
    if (s.pras > ZRKADLO.znesie) return this.hotovo(false, 'Zrkadlo sa rozbilo. Herci si budú musieť pomôcť bez neho.');
    s.txt = prud ? 'Brzdíš prudko, zrkadlo sa kýve!' : `${s.pras ? 'Zrkadlo sa už kývalo. ' : ''}Brzdi zľahka, ešte ${km(ZRKADLO.dl - d)}.`;
    if (d >= ZRKADLO.dl) this.hotovo(true, s.pras ? 'Zrkadlo je celé, len sa trochu posunulo.' : 'Zrkadlo sa ani nepohlo, divadelník ďakuje.');
  };
}
