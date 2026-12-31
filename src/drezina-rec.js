// Rozhovor so strážnikom v nočnej misii vo dvojici: kým sa jeden hráč rozpráva, strážnik nestráži a druhý hráč prejde okolo neho. Dobrá odpoveď rozhovor predĺži, hlúpa skráti. Strážnik na odpoveď najprv zareaguje (tretí údaj odpovede) a až potom sa pýta ďalej.
const OTAZKY = [
  ['Dobrý večer. Čo tu robíte takto v noci?', ['Čakám na prvý ranný vlak.', 1, 'Na prvý? To si ešte pekne počkáte.'], ['Zle spím, tak chodím.', 1, 'To poznám. Ja zase na smene len ťažko nezaspím.'], ['Nič. A vy?', 0, 'Ja som v práci.']],
  ['Zima dnes, čo?', ['Hrozná. Ako dlho tu ešte stojíte?', 1, 'Do rána. Aspoň že mám teplé ponožky.'], ['Mne nie je.', 0, 'No, vám je dobre.'], ['Tak choďte domov.', -1, 'Lenže ja tu musím stáť!']],
  ['Viete, že tu strážim starú drezinu?', ['Drezinu? A čo to vlastne je?', 1, 'Vozík na koľajnice. Poháňa sa rukami, hore a dole.'], ['Viem. Kedy ju prestanete strážiť?', -1, 'A prečo vás to zaujíma?'], ['Aha.', 0, 'Hej, celú noc.']],
  ['Môj dedo robil na železnici štyridsať rokov.', ['Naozaj? A čo robil?', 1, 'Bol traťový robotník. Poznal každý podval po mene.'], ['Môj tiež, bol výhybkár.', 1, 'Výhybkár! Tak to sa možno poznali.'], ['To ma nezaujíma.', -1, 'No dovoľte!']],
  ['Najradšej som mal parné rušne. Tie voňali.', ['Ktorý sa vám páčil najviac?', 1, 'Štokerka. Keď išla okolo, triasli sa okná.'], ['Mne viac voňajú koláče.', 0, 'Koláč by som si teraz aj dal.'], ['Smrdeli.', -1, 'Tak vy tomu vôbec nerozumiete.']],
  ['Počuli ste to? Niečo zašuchotalo.', ['To bude mačka, videl som ju tu.', 1, 'Pásikavá? Tá sem chodí za mojou desiatou.'], ['Asi vietor.', 1, 'Máte pravdu, v noci sa človeku všeličo zdá.'], ['Áno, choďte sa pozrieť!', -1, 'Vy ma chcete poslať preč? Zvláštne.']],
  ['Neviete, koľko je hodín?', ['Niečo po jednej. Kedy končíte?', 1, 'O šiestej. Potom káva a rovno do postele.'], ['Neviem.', 0, 'Nevadí, noc je dlhá.'], ['Pozrite sa na staničné hodiny za rohom.', -1, 'Odtiaľto sa nepohnem.']],
  ['Kolega mi zjedol desiatu, predstavte si to.', ['To snáď nie! A čo ste tam mali?', 1, 'Chlieb s rezňom! Od manželky!'], ['Stáva sa.', 0, 'Mne už tretíkrát.'], ['Dobre vám tak.', -1, 'Tak to ste ma teda potešili.']],
  ['Vy ste odtiaľto, z Vrútok?', ['Z Martina, chodím sem na vlaky.', 1, 'To je kúsok. A vlakov je tu dosť.'], ['Som tu len na návšteve.', 1, 'Tak vitajte, cez deň je tu krajšie.'], ['Prečo sa pýtate?', -1, 'Ja sa tu pýtam z povinnosti.']],
  ['Raz mi tu ušla sliepka rovno na koľaje.', ['Sliepka? A chytili ste ju?', 1, 'Až pri druhom nástupišti. Vlak kvôli nej čakal.'], ['Aj to sa stáva.', 0, 'Ale len raz za život.'], ['Sliepky sú hlúpe.', -1, 'Tá moja nebola!']],
];
export const ZACIATOK = 14, NAJVIAC = 40, OTAZKA = 12, ODPOVED = { 1: 13, 0: 2, '-1': -9 };
const zamiesaj = (L, r) => L.map((q) => [r(), q]).sort((a, b) => a[0] - b[0]).map((q) => q[1]);

const REAKCIA = { 1: ['To je pravda.', 'No vidíte, aj ja to tak vravím.'], 0: ['Hm.', 'No dobre.'], '-1': ['To nie je pekné.', 'Zvláštna odpoveď.'], ticho: ['Nič nepoviete? No dobre.', 'Vy toho veľa nenahovoríte.'] };

export class Rozhovor {
  /** i = ktorý strážnik, vlastne = otázky inej misie namiesto tých o drezine a Vrútkach */
  constructor(i, nah = Math.random, vlastne = null) { this.i = i; this.t = ZACIATOK; this.r = nah; this.L = zamiesaj(vlastne ? OTAZKY.filter(([t]) => !/drezin|Vrút/.test(t)).concat(vlastne) : OTAZKY, nah); this.n = -1; this.cas = 0; this.dalsia(); }
  /** pred = čo strážnik povie na hráčovu odpoveď, kým sa opýta ďalej */
  dalsia(pred = '') { this.n++; this.to = OTAZKA; const [t, ...V] = this.L[this.n % this.L.length]; this.q = { t: pred ? `${pred} ${t}` : t, v: zamiesaj(V, this.r) }; }
  reakcia(k) { const L = REAKCIA[k]; return L[this.r() * L.length | 0]; }
  odpovedz(k) { const o = this.q.v[k]; if (!o) return 0; this.t = Math.min(NAJVIAC, this.t + ODPOVED[o[1]]); this.dalsia(o[2] || this.reakcia(o[1])); return o[1]; }
  /** vráti false, keď strážnika rozhovor prestal baviť */
  krok(dt) { this.cas += dt; if ((this.to -= dt) <= 0) this.dalsia(this.reakcia('ticho')); return (this.t -= dt) > 0; }
}

// ---- výsluch druhého hráča: hliadka ho zastaví, vypytuje sa a on ju pošle hľadať drezinu inam. Rozhoduje len druhá otázka.
const VYS = {
  a: [['Stojte! Čo tu robíte takto v noci?', 'Počkajte! Niekto sa tu motal pri vozňoch. Boli ste to vy?', 'Hej, vy tam! Koho ste to tu videli?'], [['Bol tu nejaký bezdomovec, hľadal si teplé miesto. Už odišiel.', 1, 'Chudák, v takej zime.'], ['Ale nič, len sa tak prechádzam.', 0, 'Po koľajisku? Zvláštne.'], ['Čo je vás do toho?', 0, 'To je práve moja robota.']]],
  b: [['Zase vy? Čo tu ešte robíte?', 'Vás som tu už dnes videl. Čo sa deje?'], [['Ten bezdomovec sa vrátil, chcel som mu dať desiatu.', 1, 'To je od vás pekné.'], ['Ale nič, len sa tak prechádzam.', 0, 'To ste hovorili aj minule.'], ['Čo je vás do toho?', 0, 'To je práve moja robota.']]],
  u: [['Stojte! Pri koľajach niekto bol. Kto to bol?', 'Počkajte! Niečo tu zahrkotalo. Videli ste niekoho?'], [['Nejaký bezdomovec, hľadal si teplé miesto. Už odišiel.', 1, 'Chudák, v takej zime.'], ['Nikoho som nevidel.', 0, 'Nikoho? A ten hluk?'], ['Čo je vás do toho?', 0, 'To je práve moja robota.']]],
};
export const VYS_CAS = [15, 12, 9]; // s na odpoveď, pri každom ďalšom výsluchu menej
export class Vysluch {
  /** kolko = koľký výsluch v tejto misii (od 0), utek = drezina je už preč */
  constructor(kolko = 0, utek = 0, nah = Math.random) { const [T, V] = VYS[utek ? 'u' : kolko ? 'b' : 'a']; this.r = nah; this.cas = VYS_CAS[Math.min(kolko, VYS_CAS.length - 1)]; this.krok1 = 1; this.vys = 0; this.t = this.naj = this.cas; this.q = { t: T[nah() * T.length | 0], v: zamiesaj(V, nah) }; }
  /** vráti 1 = dobre, 0 = nič sa nestalo, -1 = prezradil sa; po poslednej otázke je výsledok vo vys (1 = strážnik ide hľadať, 2 = prezradil sa) */
  odpovedz(k) {
    const o = this.q.v[k]; if (!o || this.vys) return 0; if (!this.krok1) { this.vys = o[1] > 0 ? 1 : 2; return o[1]; }
    this.krok1 = 0; this.t = this.naj = o[1] ? this.cas : this.cas * 0.6; this.q = { t: `${o[2]} A kde je drezina?`, v: zamiesaj([['Neviem.', -1], ['Parkuje vedľa, išiel som popri nej.', 1]], this.r) }; return o[1];
  }
  /** mlčanie je ako „Neviem“ */
  krok(dt) { if (!this.vys && (this.t -= dt) <= 0) this.vys = 2; return this.vys; }
}
