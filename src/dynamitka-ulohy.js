// Úlohy v misiách z Bratislavy predmestia: chemická továreň (data/misie-dynamitka.json) a tepláreň pri Novom Meste (data/misie-teplaren-nm.json).
// Prvé žiarovky a Električka v kroví sú vždy pre dvoch, prácu druhého hráča kreslí src/karci.js a miesta sú v src/pomocnik-miesta.js. Hrnce a pokrievky triedi rušňovodič sám, kým vlak stojí.
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo]; hrnce = číslo zastávky, na ktorej sa hľadajú štyri pokrievky */
export const DYNAMITKA = {
  // Každý hrniec má pokrievku
  dynhrn1: ['Nájdi pokrievky k prvým štyrom nádobám.', { hrnce: 0 }, 1, 'Štyri nádoby majú svoje pokrievky.'],
  dynhrn2: ['Nájdi pokrievky k ďalším štyrom nádobám.', { hrnce: 1 }, 1, 'Ostávajú už len štyri nádoby.'],
  dynhrn3: ['Nájdi pokrievky k posledným štyrom nádobám.', { hrnce: 2 }, 1, 'Všetkých dvanásť nádob má svoju pokrievku.'],
  // Prvé žiarovky
  xdyn41: ['Skontroluj, či dynamo cesta neuvoľnila.', ['Dotiahnuť popruh vpredu', 'Dotiahnuť popruh vzadu', 'Pretočiť remenicu rukou'], 3, 'Dynamo drží a točí sa zľahka.'],
  xdyn42: ['Prezri sklenené žiarovky a nájdi tú, ktorá nebude svietiť.', { n: 6, co: 'žiarovka', zle: 'má pretrhnuté vlákno', dobre: 'je celá', kl: 'Pozrieť ďalšiu proti svetlu', ozn: 'Vyradiť žiarovku' }, 1, 'Zvyšné žiarovky sú v poriadku.'],
  // Električka v kroví
  nmtkon1: ['Choď pred vlak a odstráň konáre z koľaje.', ['Odťať tenké konáre', 'Prepíliť hrubý konár', 'Odtiahnuť ho z koľaje', 'Zdvihnúť ruku, že je voľno'], 4, 'Koľaj je voľná, vlak môže popojsť.'],
  nmtkon2: ['Ďalší krík rastie rovno medzi koľajnicami. Odstráň ho.', ['Odťať vetvy vľavo', 'Odťať vetvy vpravo', 'Vytiahnuť krík aj s koreňom', 'Zdvihnúť ruku, že je voľno'], 4, 'Krík je preč, vlak môže popojsť.'],
  nmtkon3: ['Posledný konár visí vo výške strechy električky. Odrež ho.', ['Pritiahnuť konár povrazom', 'Odpíliť ho', 'Odtiahnuť ho z koľaje', 'Skontrolovať strechu električky'], 4, 'Strecha električky je celá a cesta voľná.'],
};
/** úloha, ktorú robí rušňovodič sám tlačidlami */
export const jeDynamitka = (k) => /^dynhrn/.test(k);

// ---------------------------------------------------------------- Každý hrniec má pokrievku
const ZNACKY = ['hviezda', 'kotva', 'podkova', 'tri bodky', 'polmesiac', 'kľúč', 'ryba', 'zvonček', 'kríž v kruhu', 'list', 'koruna', 'vlnovka'];
const zamiesaj = (L, r) => { const o = L.slice(); for (let i = o.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0; [o[i], o[j]] = [o[j], o[i]]; } return o; };
/** štyri nádoby a štyri pokrievky: vždy sa odkryje jedna značka nádoby a jedna značka pokrievky, treba si pamätať, čo kde bolo */
export class Hrnce {
  constructor(n, rnd = Math.random) { const Z = ZNACKY.slice(n * 4, n * 4 + 4); this.n = n; this.H = zamiesaj(Z, rnd); this.P = zamiesaj(Z, rnd); this.hot = new Set(); this.h = -1; this.posl = ''; this.pokusy = 0; }
  get i() { return this.hot.size; }
  get text() { return `${this.posl ? this.posl + ' ' : ''}${this.h < 0 ? 'Vyber nádobu a pozri sa na jej značku.' : `Na nádobe ${this.n * 4 + this.h + 1} je <b>${this.H[this.h]}</b>. Ktorá pokrievka má tú istú značku?`}`; }
  nadoba(i) { this.h = i; this.posl = ''; }
  /** vyskúša pokrievku; true = všetky štyri sú na mieste */
  pokrievka(j) { const z = this.P[j], ok = z === this.H[this.h]; this.pokusy++; if (ok) { this.hot.add(z); this.posl = `Pokrievka ${'ABCD'[j]} sedí.`; } else this.posl = `Na pokrievke ${'ABCD'[j]} je ${z}, nesedí. Zapamätaj si ju.`; this.h = -1; return ok && this.hot.size === 4; }
  volby(zn, f) {
    if (this.h < 0) return this.H.map((z, i) => ({ t: `Nádoba ${this.n * 4 + i + 1}`, z, main: 1, f: () => { this.nadoba(i); zn(); } })).filter((q) => !this.hot.has(q.z));
    return this.P.map((z, j) => ({ t: `Pokrievka ${'ABCD'[j]}`, z, f: () => (this.pokrievka(j) ? f() : zn()) })).filter((q) => !this.hot.has(q.z));
  }
}

// ---------------------------------------------------------------- Prvé žiarovky: spoločné pre vodiča (src/dynamitka.js) a druhého hráča pri dyname (src/karci.js)
export const HALY = ['Kotolňa', 'Strojovňa', 'Sklad'], KABEL = ['Hrubý kábel', 'Tenký kábel', 'Kábel s uzlom'];
const PORADIA = [[1, 0, 2], [2, 1, 0], [0, 2, 1], [1, 2, 0], [2, 0, 1]];
/** ktorá hala svieti po pripojení kábla c (0 až 2), rovnako v oboch hrách; s = číslo dvojice */
export const hala = (s, c) => PORADIA[(s || 0) % PORADIA.length][c];
/** správa druhého hráča: poradie pripojenia 1 až 3 a kábel 0 až 2 v jednom čísle */
export const zapojenie = (kolo, c) => kolo * 4 + c + 1, rozober = (n) => (n > 4 ? { kolo: n >> 2, c: (n & 3) - 1 } : { kolo: 0, c: -1 });
/** stav u vodiča: s = číslo dvojice, n = posledná správa od dynama, hlas(kolo, hala) = pošle druhému hráčovi, čo svieti */
export const KABLE = { s: 0, meno: '', n: 0 };
