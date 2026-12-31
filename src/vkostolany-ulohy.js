// Úlohy vozmajstra v misiách z dozrievarne banánov vo Veľkých Kostoľanoch (data/misie-vkostolany.json). Kto zje vagón banánov si sám hráč spraví tlačidlami, Po troch k rampe je pre dvoch. Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js.
// hra = trieda, ktorá si sama vedie text aj tlačidlá: { nadpis, pod, i, posl, text, volby(prekresli, hotovo, zle) }; zle = sám hráč úlohu pokazil, druhý hráč ho nemá a dostane prácu navyše.

/** dozrievanie: koľko debien je zrelých na začiatku, koľko ich pribudne samo od seba (v teple viac), koľko sa smie najviac rozdať a koľko zrelých smie ostať na konci */
export const ZRENIE = { zac: 30, samo: 10, teplo: 30, rozdaj: 40, rozdajT: 60, ostane: 30, daj: [0, 10, 20, 30] };
/** koľko debien bude zrelých pri ďalšej zastávke, keď ich teraz ostane r */
export const dozreje = (r, teplo) => 2 * r + (teplo ? ZRENIE.teplo : ZRENIE.samo);
/** stav vozňa medzi zastávkami: z = zrelé debny, dal = už rozdané, i = posledná zastávka */
const B = { z: ZRENIE.zac, dal: 0, teplo: 0, i: 9 };
export const bananyStav = () => ({ ...B });
export class Banany {
  /** i = koľká zastávka (0 až 2), teplo = od nej je horúci deň */
  constructor(i, teplo = 0) {
    if (i === 0 || i <= B.i) Object.assign(B, { z: ZRENIE.zac, dal: 0, teplo: 0 }); this.i0 = i; if (teplo) B.teplo = 1; Object.assign(this, { i: i + 1, posl: '', nadpis: 'Banány vo vozni', praca: 0, z0: B.z, dal0: B.dal }); B.i = i;
  }
  get naj() { return B.teplo ? ZRENIE.rozdajT : ZRENIE.rozdaj; }
  get pod() { return `zastávka ${this.i} z 3`; }
  get text() {
    if (this.praca) return `${this.posl} Prebraté debny: ${6 - this.praca} zo 6.`; const p = this.i0 === 2;
    return `${B.teplo && !p ? 'Je horúci deň a banány dozrievajú rýchlejšie. ' : ''}Zrelých je <b>${this.z0} debien</b>, rozdal si ${this.dal0} z najviac ${this.naj}. ${p ? `Je to posledná zastávka, v sklade smie byť zrelých najviac ${ZRENIE.ostane} debien.` : `Čo tu ostane, sa do ďalšej zastávky zdvojnásobí a ${B.teplo ? ZRENIE.teplo : ZRENIE.samo} debien dozreje navyše. Na konci smie ostať najviac ${ZRENIE.ostane} zrelých.`} Koľko ich rozdáš ľuďom na stanici?`;
  }
  /** výsledok rozhodnutia: '' = v poriadku, inak čo sa stalo */
  daj(n) {
    B.dal = this.dal0 + n; const r = this.z0 - n; B.z = dozreje(r, B.teplo); if (this.i0 < 2) return ''; if (B.dal > this.naj) return `Rozdal si ${B.dal} debien a v sklade teraz chýbajú. Skladník ich počíta už tretí raz.`; return r > ZRENIE.ostane ? `Zrelých ostalo ${r} debien a celý vlak zožltol skôr, než prišiel k rampe.` : '';
  }
  volby(zn, f, zle) {
    if (this.praca) return [{ t: 'Prebrať debnu', main: 1, f: () => { if (--this.praca) zn(); else f(); } }];
    return ZRENIE.daj.filter((n) => n <= this.z0).map((n, i) => ({ t: n ? `Rozdať ${n} debien` : 'Nerozdať nič', main: i === 1, f: () => { const t = this.daj(n); if (!t) return f(); if (zle) return zle(t); this.posl = t + ' Preber ich.'; this.praca = 6; zn(); } }));
  }
}

const FARBY = [['žlté s hnedými bodkami', 'najzrelšie'], ['žltozelené', 'dozrievajú'], ['celkom zelené', 'ešte tvrdé']], TROJICE = ['Vozne 1 až 3', 'Vozne 4 až 6', 'Vozne 7 až 9'];
/** poradie pri rampe podľa farby: prvé tri vozne za rušňom sú vždy najzrelšie, farba ďalších dvoch trojíc sa mení */
export class Poradie {
  constructor(rnd = Math.random) { this.F = [0, ...(rnd() < 0.5 ? [1, 2] : [2, 1])]; this.v = 0; this.p = 0; this.posl = ''; this.nadpis = 'Poradie k rampe'; this.i = 0; }
  get pod() { return this.v < 3 ? `${this.v} z 3 trojíc` : `${this.p} z 2`; }
  get text() { return this.v < 3 ? (this.v ? '' : 'Otvor dvere a pozri sa, akú farbu majú banány.') : this.p ? 'Ktorá trojica pôjde druhá?' : 'Ktorá trojica musí ísť k rampe prvá?'; }
  volby(zn, f) {
    if (this.v < 3) return [{ t: `Pozrieť ${TROJICE[this.v].toLowerCase()}`, main: 1, f: () => { this.posl = [0, 1, 2].slice(0, ++this.v).map((i) => `${TROJICE[i]}: ${FARBY[this.F[i]][0]}.`).join(' '); zn(); } }];
    return TROJICE.map((t, i) => ({ t, f: () => { if (this.F[i] === this.p) { if (++this.p > 1) return f(); this.posl = `${t} idú prvé.` + [0, 1, 2].filter((j) => j !== i).map((j) => ` ${TROJICE[j]}: ${FARBY[this.F[j]][0]}.`).join(''); } else if (!/Tie/.test(this.posl)) this.posl += this.F[i] < this.p ? ' Tie už poradie majú.' : ' Tie môžu počkať, sú zelenšie.'; zn(); } })).filter((_, i) => !(this.p && this.F[i] === 0));
  }
}

/** [čo robiť teraz, tlačidlo, zoznam tlačidiel alebo hra, koľkokrát, hotovo] */
export const VKOSTOLANY = {
  // Kto zje vagón banánov
  xvko11: ['V jednom vozni banány dozreli priskoro a plyn z nich urýchľuje dozrievanie ostatných.', { hra: () => new Banany(0) }, 1, 'Dvere sú zavreté, debny spočítané.'],
  xvko12: ['Otvor dvere a pozri sa, koľko debien medzitým dozrelo.', { hra: () => new Banany(1) }, 1, 'Na stanici rozvoniava ovocie.'],
  xvko14: ['Slnko praží na strechu vozňa a teplo banánom pridáva.', { hra: () => new Banany(1, 1) }, 1, 'Dvere sú pootvorené, vo vozni je o čosi chladnejšie.'],
  xvko13: ['Posledná zastávka pred skladom.', { hra: () => new Banany(2) }, 1, 'Banány dôjdu zelené a je ich dosť.'],
  // Po troch k rampe
  vkot1: ['Urč poradie vozňov podľa farby banánov.', { hra: () => new Poradie() }, 1, 'Poradie je jasné, najzrelšie idú prvé.'],
  vkot2: ['Odpoj posledné tri vozne, ostanú na tejto koľaji.', ['Zatvoriť kohúty', 'Rozpojiť hadice', 'Zvesiť spriahlo', 'Prehodiť výhybku pred rušňom'], 4, 'Tri vozne ostali stáť, výhybka je prehodená.'],
  vkot3: ['Odpoj ďalšie tri vozne. K rampe pôjdu len tri najzrelšie.', ['Zatvoriť kohúty', 'Rozpojiť hadice', 'Zvesiť spriahlo', 'Prehodiť výhybku k rampe'], 4, 'K rampe idú posledné tri.'],
};
/** je to úloha, ktorú sám hráč urobí tlačidlami? Po troch k rampe je len pre dvoch */
export const jeVko = (k) => /^xvko/.test(k) && !!VKOSTOLANY[k];
