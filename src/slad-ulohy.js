// Úlohy v misiách zo sladovne Trnava (data/misie-sladovna.json). S druhým hráčom ich robí jeho postava, sám hráč ich spraví tlačidlami. Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js.
// Nový druh hra: 'sito' = preosievanie zrniek, 'posun' = preradenie vozňov cez dve koľaje, 'vrecia' = objednávku pozná len vodič a vrecia vidí len druhý hráč.
/** [čo robiť teraz, hra alebo hľadanie, koľkokrát, hotovo] */
export const SLAD = {
  // Zrnko, ktoré neprepadne
  xsla11: ['Čo prepadne jemným sitom, musí prepadnúť aj hrubým. Nájdi zrnko, pre ktoré to neplatí.', { hra: 'sito', kusov: 4 }, 1, 'Zrnko sa dá otvoriť, ale je prázdne. Niekto nás skúša.'],
  xsla12: ['Druhá vzorka. Zase hľadaj zrnko, ktoré jemným sitom prepadne a hrubým nie.', { hra: 'sito', kusov: 5 }, 1, 'Aj toto je prázdne. Pravé musí byť ešte vo vlaku.'],
  xsla13: ['Posledná vzorka pred Bratislavou. Nájdi falošné zrnko.', { hra: 'sito', kusov: 6 }, 1, 'V zrnku je zvinutý mikrofilm. Do Japonska pôjde už len slad.'],
  // Smradľavý sused
  xsla21: ['Vlak zmenil smer a syr je zrazu prvý. Preraď vozne tak, aby bol posledný.', { hra: 'posun', slad: 3 }, 1, 'Syr je na konci a smrdí už len za vlakom.'],
  xsla22: ['Výpravca tvrdí, že smrdí iný vozeň. Ovoňaj ich.', { n: 4, co: 'vozeň', zle: 'smrdí, ale pod ním spí mokrý pes', dobre: ['vonia ako čerstvý chlieb', 'vonia ako raňajky u babky', 'nevonia nijako, čo je dnes úspech'], kl: 'Ovoňať ďalší', ozn: 'Zobudiť psa' }, 1, 'Pes odišiel urazený. Výpravca vraví, že smrad ostal.'],
  xsla23: ['Na syrovom vozni sa pootvorili dvere. Zavri ich, kým to nezistí celá stanica.', ['Zhlboka sa nadýchnuť', 'Zapchať si nos', 'Pribuchnúť dvere', 'Utiecť a až tam vydýchnuť'], 4, 'Dvere držia. Holuby sa vracajú na strechu.'],
  // Tridsať pivovarov
  xsla31: ['Prvý pivovar čaká na vrecia.', { hra: 'vrecia', druhov: 2, spolu: 3 }, 1, 'Prvý pivovar má presne to, čo chcel.'],
  xsla32: ['Druhý pivovar čaká na vrecia.', { hra: 'vrecia', druhov: 3, spolu: 5 }, 1, 'Sládok prerátal vrecia a sedia.'],
  xsla33: ['Posledný pivovar má najdlhšiu objednávku.', { hra: 'vrecia', druhov: 4, spolu: 7 }, 1, 'Všetky vrecia sú u svojich pivovarov.'],
};
/** je to úloha, ktorú sám hráč urobí tlačidlami? */
export const jeSlad = (k) => !!SLAD[k];

const B = (t, g, zn, main) => ({ t, main, f: () => { g(); zn(); } });
const zamiesaj = (L, rnd) => { for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } return L; };
/** zrnká podľa toho, čo s nimi spravia sitá: [prepadne hrubým 2,5 mm, prepadne jemným 2,2 mm]. Falošné má kovové viečko, hrubé oceľové sito ho udrží a jemným mosadzným prepadne. */
const FALOSNE = [0, 1], PRAVE = [[1, 1], [1, 0], [0, 0]];
export class Sito {
  constructor(q, rnd = Math.random) { this.q = q; this.rnd = rnd; this.nadpis = 'Sitá'; this.posl = ''; this.vzorka(); }
  vzorka() { this.Z = zamiesaj([FALOSNE, ...Array.from({ length: this.q.kusov - 1 }, (_, i) => PRAVE[i % 3])], this.rnd); this.V = this.Z.map(() => [-1, -1]); this.i = 0; }
  get pod() { return `zrnko ${this.i + 1} z ${this.Z.length}`; }
  skus(s) { this.V[this.i][s] = this.Z[this.i][s]; this.posl = `Zrnko ${this.V[this.i][s] ? 'prepadlo' : 'ostalo na site'}.`; }
  dalsie() { this.i = (this.i + 1) % this.Z.length; this.posl = 'Ďalšie zrnko.'; }
  /** true = je to falošné; omyl vysype vzorku a začína sa s novou */
  oznac() { if (this.Z[this.i] === FALOSNE) return true; this.vzorka(); this.posl = 'To bolo obyčajné zrnko a vzorka sa vysypala. Naber novú.'; return false; }
  get text() { const v = this.V[this.i], c = (x) => (x < 0 ? 'neskúšané' : x ? 'prepadlo' : 'neprepadlo'); return `${this.posl ? this.posl + ' ' : ''}Hrubé sito 2,5 mm: <b>${c(v[0])}</b>. Jemné sito 2,2 mm: <b>${c(v[1])}</b>.`; }
  volby(zn, f) { const v = this.V[this.i]; return [...(v[0] < 0 ? [B('Hrubé sito', () => this.skus(0), zn, 1)] : []), ...(v[1] < 0 ? [B('Jemné sito', () => this.skus(1), zn, v[0] >= 0)] : []), B('Ďalšie zrnko', () => this.dalsie(), zn, v[0] >= 0 && v[1] >= 0), { t: 'Toto je falošné', f: () => (this.oznac() ? f() : zn()) }]; }
}
/** preradenie vozňov: vlak V od rušňa ('S' = syr), na dve koľaje sa odstavuje vždy posledný vozeň a späť sa pripája ten, ktorý je na kraji */
export class Posuny {
  constructor(q) { this.nadpis = 'Posun vozňov'; this.V = ['S', ...Array(q.slad).fill('o')]; this.K = [[], []]; this.n = 0; this.posl = ''; this.min = 2 * this.V.length; }
  get pod() { return `posun ${this.n}`; }
  odstav(k) { if (!this.V.length) return; this.K[k].push(this.V.pop()); this.n++; this.posl = `Vozeň stojí na ${k + 1}. koľaji.`; }
  pripoj(k) { if (!this.K[k].length) return; this.V.push(this.K[k].pop()); this.n++; this.posl = `Vozeň z ${k + 1}. koľaje je pripojený.`; }
  get dobre() { return !this.K[0].length && !this.K[1].length && this.V[this.V.length - 1] === 'S'; }
  get text() { const m = (L) => L.map((x) => (x === 'S' ? '<b>syr</b>' : 'slad')).join(', '); return `${this.posl ? this.posl + ' ' : ''}Za rušňom: ${m(this.V) || 'nič'}. 1. koľaj: ${m(this.K[0]) || 'prázdna'}. 2. koľaj: ${m(this.K[1]) || 'prázdna'}.${this.dobre ? ` Syr je posledný.${this.n > this.min ? '' : ' Lepšie to nejde.'}` : ''}`; }
  volby(zn, f) { if (this.dobre) return [{ t: 'Hotovo, ideme', main: 1, f }]; const o = [0, 1].flatMap((k) => [...(this.V.length ? [B(`Posledný na ${k + 1}. koľaj`, () => this.odstav(k), zn, !k)] : []), ...(this.K[k].length ? [B(`Pripojiť z ${k + 1}. koľaje`, () => this.pripoj(k), zn)] : [])]); return o; }
}
const SLADY = ['svetlý', 'karamelový', 'tmavý', 'dymový'], MOTUZ = ['modrý', 'biely', 'červený', 'žltý'], PIVOVARY = ['U zvona', 'Pri mlyne', 'Na rohu', 'Pod lipou', 'U starého sládka', 'Za humnom'];
/** z toho istého čísla vyjde obom hráčom tá istá objednávka */
const los = (s) => () => { s = (s * 16807 + 11) % 2147483647; return s / 2147483647; };
/** objednávka: L = [druh sladu, farba motúza, koľko vriec]; všetky štyri farby sú pri vlaku, nepoužité len mýlia */
export function objednavka(q, cislo) {
  const r = los(cislo * 97 + q.druhov * 13 + 1); r(); const D = zamiesaj([0, 1, 2, 3], r), F = zamiesaj([0, 1, 2, 3], r), n = Array(q.druhov).fill(1); for (let i = q.druhov; i < q.spolu; i++) n[Math.floor(r() * q.druhov)]++;
  return { kto: PIVOVARY[Math.floor(r() * PIVOVARY.length)], L: n.map((x, i) => [D[i], F[i], x]) };
}
const vriec = (n) => `${n} ${n === 1 ? 'vrece' : n < 5 ? 'vrecia' : 'vriec'}`;
/** čo počuje vodič vo vysielačke: druhy sladu aj to, akým motúzom sú dnes zviazané */
export const objednavkaText = (O) => `Pivovar ${O.kto} chce: ${O.L.map(([d, , n]) => `<b>${vriec(n)}, ${SLADY[d]} slad</b>`).join('; ')}. Motúz: ${O.L.map(([d, f]) => `${SLADY[d]} má ${MOTUZ[f]}`).join(', ')}.`;
export class Vrecia {
  /** sam = hráč je sám, vidí aj objednávku */
  constructor(q, rnd, cislo, sam) { this.nadpis = 'Vrecia pre pivovar'; this.O = objednavka(q, cislo || 1); this.sam = sam; this.M = [0, 0, 0, 0]; this.posl = ''; }
  get spolu() { return this.M.reduce((a, x) => a + x, 0); }
  get pod() { return vriec(this.spolu); }
  get dobre() { const c = [0, 0, 0, 0]; for (const [, f, n] of this.O.L) c[f] = n; return c.every((x, i) => x === this.M[i]); }
  odovzdaj() { if (this.dobre) return true; this.M.fill(0); this.posl = 'Sládok krúti hlavou, toto neobjednal. Vozík je zase prázdny.'; return false; }
  get text() { return `${this.posl ? this.posl + ' ' : ''}${this.sam ? objednavkaText(this.O) : 'Objednávku počul len vodič. Povedz mu, aké motúzy vidíš, a opýtaj sa, koľko vriec z ktorej farby naložiť.'} Na vozíku: <b>${this.spolu ? this.M.flatMap((n, i) => (n ? [`${n}× ${MOTUZ[i]}`] : [])).join(', ') : 'nič'}</b>.`; }
  volby(zn, f) { return [...MOTUZ.map((m, i) => B(`${m[0].toUpperCase() + m.slice(1)} motúz`, () => { if (this.M[i] < 9) this.M[i]++; this.posl = ''; }, zn)), { t: 'Odovzdať', main: 1, f: () => (this.odovzdaj() ? f() : zn()) }]; }
}
/** hra k úlohe; cislo = spoločné číslo dvojice zo servera (karz) */
export const hraSladu = (q, cislo, sam) => new { sito: Sito, posun: Posuny, vrecia: Vrecia }[q.hra](q, Math.random, cislo, sam);
