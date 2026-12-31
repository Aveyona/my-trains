// Leopoldov: úlohy samotného rušňovodiča v misiách z areálov (data/misie-leopoldov.json) a s väzňami (data/misie-vaznica.json) a termín misií s väzňami.
// Všetky idú cez vysielačku (src/radio-misie.js) a riešia sa dvomi tlačidlami počas jazdy.
import { VAZ_CAS } from './leopoldov-ulohy.js';

/** listy sa zohrievajú pri kúrení: rozsah, v ktorom vidno písmo, teplota, pri ktorej papier zhorí (°C), koľko sekúnd treba čítať a najviac to smie trvať; ust = kam sa teplota ustáli pri stupni kúrenia 0 až 3 */
export const LISTY = { od: 60, po: 85, zle: 100, cit: 45, cas: 300, ust: [20, 50, 95, 130], s: 28 };
const nahodne = (a) => a[Math.floor(Math.random() * a.length)], BRANY = [['Alessandrina', 'sand'], ['Gonzaga', 'zaga']], ODP = 45;
/** hlásenia pre zbor: [celé, prehlušené] */
const HLAS = [
  ['Pred stanicou sa pracuje na trati, robotníci o vás vedia.', 'Pred stanicou sa pra... tralala... vedia.'],
  ['V Piešťanoch vás čaká autobus so zvukárom.', 'V Piešťanoch vás čaká... ó, dolina... zvukárom.'],
  ['Koncert sa začína načas, sála je plná.', 'Koncert sa... hej, sokoly... plná.'],
  ['Na nástupišti stojí klavír, dávajte si pozor pri vystupovaní.', 'Na nástupišti stojí... láska, bože, láska... vystupovaní.'],
];
/** zemina z pevnosti: rýchlosť vlaku (km/h) a ako dlho by 192 km vlaku išlo cez priecestie, vedľa zlá odpoveď */
const ZAVORY = [[48, '4 hodiny', '40 minút'], [64, '3 hodiny', '30 minút'], [96, '2 hodiny', '20 minút'], [60, '3 hodiny a 12 minút', '32 minút']];
const VOZNE = [[16, '12 000', '1 200'], [12, '16 000', '1 600'], [24, '8 000', '800']];

export function pridajLeopoldov(P) {
  /** otázka s dobrou a zlou odpoveďou v náhodnom poradí */
  P.leoPytaj = function (kto, text, dobra, zla, f) { const p = Math.random() < 0.5; this.pytaj(kto, text, p ? dobra : zla, p ? zla : dobra, ODP, (i) => f(i < 0 ? -1 : (i === 0) === p ? 1 : 0)); };

  // ---------------------------------------------------------------- Neviditeľný atrament
  P.z_leoatr = function () { this.leoB = nahodne(BRANY); return { tep: 20, st: 1, cit: 0, t: `Na listoch je neviditeľný atrament. Držte ich pri kúrení, písmo vidno medzi ${LISTY.od} a ${LISTY.po} stupňami. Pri ${LISTY.zle} stupňoch papier zhorí.` }; };
  P.k_leoatr = function (s, dt) {
    s.kon = s.kon || this.T + LISTY.cas; s.tep += (LISTY.ust[s.st] - s.tep) * Math.min(1, dt / LISTY.s); const t = Math.round(s.tep), [meno, zv] = this.leoB, vidno = s.tep >= LISTY.od && s.tep <= LISTY.po; if (vidno) s.cit += dt;
    if (s.tep >= LISTY.zle) return this.hotovo(false, `Listy zhoreli. Ostal len kúsok papiera, na ktorom je z mena brány „${zv}“.`);
    if (s.cit >= LISTY.cit) return this.hotovo(true, `Písmo je čitateľné. Heslo je meno brány pevnosti: ${meno}.`);
    const text = `Papier má ${t} °C, kúrenie je na stupni ${s.st} z 3. ${vidno ? 'Písmo vidno, drž to tak.' : s.tep < LISTY.od ? 'Písmo ešte nevidno, papier je studený.' : 'Papier hnedne, uber kúrenie!'} Prečítané ${Math.floor(s.cit / LISTY.cit * 100)} %.`;
    if (s.otazka) s.otazka.text = text; else s.otazka = { text, tl: ['Pridať kúrenie', 'Ubrať kúrenie'], do: s.kon, f: (i) => { if (i < 0) this.hotovo(false, `Nestihli ste to. Prečítať sa dal len kúsok mena brány: „${zv}“.`); else s.st = Math.max(0, Math.min(3, s.st + (i ? -1 : 1))); } };
  };
  P.z_leohes = function () { const bez = !this.leoB; this.leoB = this.leoB || nahodne(BRANY); return { t: `Dobrý deň, som kuriér a idem po listy. Povedzte mi heslo a stretneme sa v Trnave.${bez ? ` Na liste stojí: ${this.leoB[0]}.` : ''}` }; };
  P.k_leohes = function (s, dt) {
    if ((s.cas = (s.cas || 0) + dt) < 6) { s.txt = 'Spomeň si na meno brány z listov.'; return; } const [meno] = this.leoB, iny = BRANY.find((b) => b[0] !== meno)[0];
    this.leoPytaj('Kuriér', 'Tak ako znie heslo? Je to meno jednej z brán leopoldovskej pevnosti.', meno, iny, (i) => { this.leoB = null; if (i === 1) this.hotovo(true, 'Správne. A pánovi z ministerstva nič nehovorte! Neskoro, pán z ministerstva počúva s vami.'); else this.hotovo(false, i ? 'Kuriér nedostal odpoveď a stíchol. Listy však máme my.' : 'To nie je ono. Kuriér zavesil, listy však máme my.'); });
  };

  // ---------------------------------------------------------------- Vlak dlhý 192 kilometrov
  const km = (kto, V, text) => function () { const [a, dobra, zla] = nahodne(V); return { q: [text(a), dobra, zla], t: kto }; };
  P.z_leokm1 = km('Podľa výkazu má váš vlak 192 kilometrov. Musím vedieť, ako dlho mám nechať spustené závory.', ZAVORY, (v) => `Vlak dlhý 192 kilometrov ide cez priecestie rýchlosťou ${v} km/h. Ako dlho budú závory dole?`);
  P.z_leokm2 = km('Zvyšok vlaku stále nevidím. Zapíšem si aspoň, koľko vozňov má mať.', VOZNE, (m) => `Vlak má mať 192 kilometrov a jeden vozeň meria ${m} metrov. Koľko vozňov mám hľadať?`);
  const kmK = (dobre, zle) => function (s, dt) { if ((s.cas = (s.cas || 0) + dt) < 7) { s.txt = 'Dispečer hľadá zvyšok vlaku.'; return; } this.leoPytaj('Dispečer', ...s.q, (i) => this.hotovo(i === 1, i === 1 ? dobre : i ? 'Neodpovedáte. Asi ste príliš ďaleko od konca svojho vlaku.' : zle)); };
  P.k_leokm1 = kmK('Sedí mi to. Šoférom odkážem, nech si donesú večeru.', 'To mi nevychádza. Závory nechám radšej dole do rána.');
  P.k_leokm2 = kmK('Ďakujem. Jeden vidím, ostatné vyhlásim v rozhlase.', 'To mi nesedí. Prepočítam to ešte raz, na papieri.');

  // ---------------------------------------------------------------- Zbor má vystúpenie
  P.z_vazspev = function () { const H = [...HLAS].sort(() => Math.random() - 0.5).slice(0, 3); return { H, i: 0, ruch: H.map((_, i) => (i === 0 ? 1 : Math.random() < 0.6 ? 1 : 0)), pauza: 9, t: 'Mám pre vás tri hlásenia. Potvrďte len to, čo počujete celé, inak si ho vypýtajte znova. Čo to tam máte za hluk?' }; };
  P.k_vazspev = function (s, dt) {
    s.txt = `Zbor spieva, počúvaj vysielačku. Potvrdené hlásenia: ${s.i} z ${s.H.length}.`; s.pod = s.i / s.H.length; if ((s.pauza -= dt) > 0) return; const zle = s.ruch[s.i], [cele, kus] = s.H[s.i];
    this.pytaj('Výpravca', zle ? kus : cele, 'Rozumiem', 'Zopakujte', ODP, (i) => {
      if (i < 0) return this.hotovo(false, 'Neodpovedáte. Hlásenia vám odovzdám v Piešťanoch na papieri.'); if (i === 1) { s.ruch[s.i] = 0; s.pauza = 5; return; }
      if (zle) return this.hotovo(false, 'Rozumiete? Veď ja som sám nerozumel ani slovo. Hlásenia dostanete v Piešťanoch na papieri.'); s.i++; s.pauza = 7; if (s.i >= s.H.length) this.hotovo(true, 'Všetky hlásenia máte. A ten tenor na konci, to bolo pekné.');
    });
  };

  // ---------------------------------------------------------------- Šach cez dva vozne
  const kilometer = (tah, a, b) => {
    const z = function () { return { t: `Dozorca má falošný ťah: ${tah}. Čísla z políčok dávajú po poradí kilometer, kde je korisť.` }; };
    const k = function (s, dt) {
      s.txt = s.povedal ? 'Polícia je na ceste. Kilometer už nikomu nehovor.' : 'Zlož kilometer z čísel v ťahu.'; if ((s.cas = (s.cas || 0) + dt) < (s.povedal ? 12 : 8)) return;
      if (!s.povedal) return this.leoPytaj('Policajt Milan', `Falošný ťah je ${tah}. Na ktorý kilometer máme ísť?`, `Kilometer ${a}`, `Kilometer ${b}`, (i) => { if (i === 1) { s.povedal = 1; s.cas = 0; } else this.hotovo(false, i ? 'Nepočujeme vás. Miesto budeme hľadať sami.' : 'Tam nič nie je. Miesto budeme hľadať ďalej.'); });
      this.pytaj('Neznámy hlas', 'Tu druhá hliadka. Zle som počul, ktorý kilometer ste hovorili?', 'Povedať mu ho', 'Spýtať sa Milana', ODP, (i) => (i === 0 ? this.hotovo(false, 'Druhú hliadku nemáme, to bol ich spoločník. Pokúsime sa byť tam skôr.') : this.hotovo(true, 'Druhú hliadku nemáme, to bol ich spoločník. Na mieste sme prví.')));
    };
    return [z, k];
  };
  [P.z_vazkm, P.k_vazkm] = kilometer('kôň z b1 na b4', 14, 41); [P.z_vazkm2, P.k_vazkm2] = kilometer('veža z a1 na c3', 13, 31);
}

/** koľko ms ostáva do termínu misie s väzňami, null pri iných misiách; rovnaký termín ráta meskanie() v src/online.js a server v includes/misie.php */
export const doTerminu = (c, now = Date.now()) => (!c || c.zav || c.hotovo || !c.misia || !VAZ_CAS[c.misia.vl] || !c.body.length ? null : c.body[c.body.length - 1].pr + (c.cakal || 0) + (c.kriz || 0) + (c.nakl || 0) - now);
/** odsek panela jazdy */
export function terminHtml(c) { const ms = doTerminu(c); if (ms === null) return ''; const m = Math.ceil(ms / 60000); return `<div class="boc${m <= 5 ? ' zle' : ''}"><b>${ms > 0 ? `Do termínu ostáva ${m} min` : 'Termín už uplynul'}</b>${ms > 0 ? '' : '<span>Odmena už nebude, misiu môžete ísť znova.</span>'}</div>`; }
/** karta v cieli, keď vlak s väzňami prišiel po termíne */
export const terminZle = () => '<p class="nova"><b>Vlak prišiel po termíne, preto odmena nie je a misia sa nezapísala.</b> Môžete ju ísť hneď znova. V paneli jazdy vidíš, koľko ostáva do termínu.</p>';
