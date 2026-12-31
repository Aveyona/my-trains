// Úlohy v misiách z areálov pri stanici Bratislava-Rača (data/misie-raca.json). Klobásový sprievod a Stratené litre: s druhým hráčom ich robí jeho postava, sám hráč tlačidlami pri zastavení. Farebné konce sú vždy pre dvoch. Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js.
/** benzín v chlade zmenší objem; v hre zjednodušene: na každých 5 °C klesne hladina v cisterne o 1 cm */
export const NA_CM = 5;
const nah = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), CISTERNY = 6;
let C = []; // o koľko stupňov sa ochladila ktorá cisterna
const klesla = (i, hz) => (C[i] || 1) + (i === hz ? 2 : 0);
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo] */
export const RACA = {
  // Klobásový sprievod
  xrac11: ['Priprav návnadu na poslednom vozni.', ['Zaviazať plachtu', 'Prevesiť klobásy cez stenu vozňa', 'Spočítať klobásy'], 3, 'Klobásy voňajú až k bráne. Dvanásť psov vstalo.'],
  xrac12: ['Vo vlaku niečo chrápe. Prilož ucho k vozňom.', { n: 7, co: 'miesto', zle: 'chrápe a mľaská zo sna', dobre: ['je ticho', 'vonia, ale mlčí', 'len vŕzga'], kl: 'Počúvať ďalej', ozn: 'Zobudiť' }, 1, 'Pes sa zobudil, zívol a vzal si klobásu na cestu.'],
  // Stratené litre
  xrac21: ['Zmeraj hladinu a teplotu v cisterne.', ['Otvoriť veko', 'Spustiť meraciu tyč', 'Prečítať teplotu', 'Zapísať hladinu', 'Zavrieť veko'], 5, 'Namerané. Hladina klesla skoro všade a mrzne.'],
  xrac22: [`Na každých ${NA_CM} °C smie hladina klesnúť o 1 cm. Nájdi cisternu, v ktorej chýba viac.`, { n: CISTERNY, co: 'cisterna', skry: 1, zacni: () => { C = Array.from({ length: CISTERNY }, () => nah(1, 4)); }, veta: (i, hz) => `sa ochladila o ${(C[i] || 1) * NA_CM} °C a hladina klesla o ${klesla(i, hz)} cm`, kl: 'Zmerať ďalšiu', ozn: 'Tu chýba benzín', chyba: `Tu to sedí: 1 cm na každých ${NA_CM} °C. Toto spravila zima.`, cas: 120, neskoro: 'Zlodej uvidel svetlo a zmizol medzi vagónmi. Cisternu zapečatia v termináli.' }, 1, 'Máš ju. Zlodej sedí za podvozkom aj s hadicou.'],
  // Farebné konce
  xrac31: ['Skontroluj viazanie tyčí, aby sa v oblúku nepohli.', ['Pritiahnuť prvý pás', 'Pritiahnuť druhý pás', 'Poklepať konce do roviny', 'Zapísať kontrolu'], 4, 'Tyče držia.'],
  racfarby: ['Hlás rušňovodičovi farby tyčí a píš na vozne číslo koľaje.', 'Farba', 6, 'Všetky vozne majú číslo koľaje.'],
};
/** je to úloha, ktorú sám hráč urobí tlačidlami? */
export const jeRaca = (k) => /^xrac/.test(k) && !!RACA[k];
/** farby koncov tyčí: [mnohé číslo, farba na obrazovke, farba v 3D] */
export const FARBY = [['červené', '#d8392c', 0xc8281e], ['modré', '#2f78d8', 0x1f5fb8], ['žlté', '#e8c020', 0xe8c020], ['zelené', '#35a552', 0x2f9a45]];
/** koľko vozňov sa triedi, po koľkom sa zoznam zmení, koľko chýb sklad odpustí a koľko má koľají */
export const TYCE = { voz: 6, zmena: 3, chyb: 1, kolaje: 3 };
/** hlásenie druhého hráča v jednom čísle 1 až 20: poradie vozňa a farba */
export const kod = (n, f) => 1 + (n % 5) * 4 + f, zKodu = (k) => (k > 0 ? { n: Math.floor((k - 1) / 4), f: (k - 1) % 4 } : null);
/** zoznam skladu: farba → koľaj; po zmene ide jedna z farieb inam, a to tá, ktorá v ďalších vozňoch ešte príde */
export function zoznam() { const L = [1, 2, 3, nah(1, TYCE.kolaje)]; for (let i = 3; i > 0; i--) { const j = nah(0, i); [L[i], L[j]] = [L[j], L[i]]; } return L; }
export function zmenZoznam(L) { const f = nah(0, 3), k = 1 + (L[f] - 1 + nah(1, TYCE.kolaje - 1)) % TYCE.kolaje; return { L: L.map((q, i) => (i === f ? k : q)), f, k }; }
/** farby vozňov, za sebou nie sú rovnaké */
export function vozneFarby(n = TYCE.voz) { const o = []; while (o.length < n) { const f = nah(0, 3); if (f !== o[o.length - 1]) o.push(f); } return o; }
