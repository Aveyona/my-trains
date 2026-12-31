// Rozhovor so strážnikom v nočnej misii vo dvojici: kým sa jeden hráč rozpráva, strážnik nestráži a druhý hráč prejde okolo neho. Dobrá odpoveď rozhovor predĺži, hlúpa skráti.
const OTAZKY = [
  ['Dobrý večer. Čo tu robíte takto v noci?', ['Čakám na prvý ranný vlak.', 1], ['Zle spím, tak chodím.', 1], ['Nič. A vy?', 0]],
  ['Zima dnes, čo?', ['Hrozná. Ako dlho tu ešte stojíte?', 1], ['Mne nie je.', 0], ['Tak choďte domov.', -1]],
  ['Viete, že tu strážim starú drezinu?', ['Drezinu? A čo to vlastne je?', 1], ['Viem. Kedy ju prestanete strážiť?', -1], ['Aha.', 0]],
  ['Môj dedo robil na železnici štyridsať rokov.', ['Naozaj? A čo robil?', 1], ['Môj tiež, bol výhybkár.', 1], ['To ma nezaujíma.', -1]],
  ['Najradšej som mal parné rušne. Tie voňali.', ['Ktorý sa vám páčil najviac?', 1], ['Mne viac voňajú koláče.', 0], ['Smrdeli.', -1]],
  ['Počuli ste to? Niečo zašuchotalo.', ['To bude mačka, videl som ju tu.', 1], ['Asi vietor.', 1], ['Áno, choďte sa pozrieť!', -1]],
  ['Neviete, koľko je hodín?', ['Niečo po jednej. Kedy končíte?', 1], ['Neviem.', 0], ['Pozrite sa na staničné hodiny za rohom.', -1]],
  ['Kolega mi zjedol desiatu, predstavte si to.', ['To snáď nie! A čo ste tam mali?', 1], ['Stáva sa.', 0], ['Dobre vám tak.', -1]],
  ['Vy ste odtiaľto, z Vrútok?', ['Z Martina, chodím sem na vlaky.', 1], ['Som tu len na návšteve.', 1], ['Prečo sa pýtate?', -1]],
  ['Raz mi tu ušla sliepka rovno na koľaje.', ['Sliepka? A chytili ste ju?', 1], ['Aj také sa stane.', 0], ['Sliepky sú hlúpe.', -1]],
];
export const ZACIATOK = 14, NAJVIAC = 40, OTAZKA = 9, ODPOVED = { 1: 13, 0: 2, '-1': -9 };
const zamiesaj = (L, r) => L.map((q) => [r(), q]).sort((a, b) => a[0] - b[0]).map((q) => q[1]);

export class Rozhovor {
  /** i = ktorý strážnik, vlastne = otázky inej misie namiesto tých o drezine a Vrútkach */
  constructor(i, nah = Math.random, vlastne = null) { this.i = i; this.t = ZACIATOK; this.r = nah; this.L = zamiesaj(vlastne ? OTAZKY.filter(([t]) => !/drezin|Vrút/.test(t)).concat(vlastne) : OTAZKY, nah); this.n = -1; this.cas = 0; this.dalsia(); }
  dalsia() { this.n++; this.to = OTAZKA; const [t, ...V] = this.L[this.n % this.L.length]; this.q = { t, v: zamiesaj(V, this.r) }; }
  odpovedz(k) { const o = this.q.v[k]; if (!o) return 0; this.t = Math.min(NAJVIAC, this.t + ODPOVED[o[1]]); this.dalsia(); return o[1]; }
  /** vráti false, keď strážnika rozhovor prestal baviť */
  krok(dt) { this.cas += dt; if ((this.to -= dt) <= 0) this.dalsia(); return (this.t -= dt) > 0; }
}
