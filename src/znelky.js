// Znelky staníc: krátke melódie pred hlásením, hrá ich zvonkohra počítaná v prehliadači (žiadne nahrávky).
// Zápis: nota s oktávou a dĺžka v osminách, napr. "G4 2" je štvrťová; # zvyšuje, b znižuje.
// ĽUDOVÉ: voľné nápevy podľa starých zbierok, skrátené na úryvok. SlS = Slovenské spevy I (zápisy 1867 – 1881), čítané na ludoslovensky.sk;
// Bartoš = Národní písně moravské v nově nasbírané (1889), č. 640. VLASTNÉ: pôvodné motívy pre My Trains.
const LUDOVE = {
  'Bratislava hlavná stanica': 'G4 2 A4 2 B4 2 D5 2 A4 2 B4 1 A4 1 G4 4', // Pod Prešpurkem kraj Dunaja (Bartoš)
  'Bratislava-Petržalka': 'F4 1 A4 1 C5 1 C5 1 C5 1 C5 1 A4 1 F4 1 D5 1 C5 1 Bb4 1 E4 1 F4 4', // Pri Prešporku na Dunaji (SlS)
  'Bratislava-Rača': 'C5 1 B4 1 C5 1 D5 1 Eb5 1 D5 1 C5 2 Eb5 2 D5 1 C5 1 B4 1 Ab4 1 G4 2 F4 4', // Pri Prešporku verbujú (SlS)
  'Košice': 'F4 1 G4 1 A4 1 Bb4 1 A4 2 Bb4 2 D5 3 Bb4 1 A4 1 A4 1 G4 2 F4 4', // Košice, Košice (SlS)
  'Prešov': 'B4 1 B4 1 D5 1 D5 1 C5 2 B4 1 G4 1 B4 1 C5 1 A4 2 G4 4', // Keď som išiel z Prešova (SlS)
  'Nitra': 'B4 1 D5 1 C#5 1 A#4 1 B4 2 F#4 2 E4 1 G4 1 F#4 1 D4 1 D4 1 C#4 1 B3 4', // Nitra milá, Nitra (SlS)
  'Zvolen osobná stanica': 'G4 1 F#4 1 G4 1 A4 1 F4 2 D4 2 Bb4 1 A4 1 G4 1 F#4 1 G4 4', // Tá zvolenská brána (SlS)
  'Banská Bystrica': 'A4 1 C5 1 C5 1 C5 1 D5 2 C5 2 C5 1 Bb4 1 A4 1 G4 1 G4 1 F4 4', // Na bystrickej bráne (SlS)
  'Kysucké Nové Mesto': 'G4 1 F#4 1 D4 2 E4 2 F#4 2 G4 4', // Kysuca, Kysuca (SlS)
  'Liptovský Mikuláš': 'D5 2 D5 1 D5 1 B4 1 C5 1 D5 2 A4 2 D5 1 C5 1 B4 2 A4 2 G4 4', // Boženku, boženku (SlS)
  'Ružomberok': 'D4 1 F#4 1 A4 2 A4 1 B4 1 A4 2 D5 2 D5 2 C#5 2 B4 2 A4 4', // V tom našom Liptove (SlS)
  'Kraľovany': 'D4 1.5 E4 0.5 F#4 0.5 D4 1.5 F#4 1 G4 1 A4 2 B4 1 B4 1 A4 1 G4 1 F#4 2 E4 2 D4 4', // Od Oravy dážď ide (SlS)
  'Nové Zámky': 'C4 1 C4 1 D4 2 E4 1 G4 2 F4 1 E4 2 D4 2 C4 4', // Prídi ty, šuhajko (SlS)
};
LUDOVE['Liptovská Teplá'] = LUDOVE['Ružomberok'];
const VLASTNE = {
  'Trnava': 'E4 1 G4 1 C5 2 A4 1 G4 1 F4 1 D4 1 E4 2 C4 4', 'Margecany': 'A4 2 E4 1 G4 1 F4 2 D4 2 E4 3 A4 4', 'Trebišov': 'G4 1 G4 1 E4 1 C5 1 B4 2 D5 1 A4 1 G4 4', 'Galanta': 'C5 1.5 A4 0.5 F4 2 G4 1 Bb4 1 D5 2 C5 1 E4 1 F4 4',
  'Michalovce': 'D4 1 A4 1 F4 1 A4 1 G4 2 E4 2 C#4 1 E4 1 D4 4', 'Považská Bystrica': 'F4 2 C5 1 A4 1 D5 2 Bb4 1 G4 1 A4 2 F4 4', 'Bernolákovo': 'C5 2 G4 2 E4 1 F4 1 G4 4', 'Piešťany': 'G4 2 B4 1 D5 1 E5 3 D5 1 B4 1 C5 1 A4 2 G4 4',
  'Spišská Nová Ves': 'E4 2 A4 2 C5 1 B4 1 G#4 2 A4 1 E4 1 A4 4', 'Žilina osobná stanica': 'D4 2 G4 1 A4 1 B4 2 E5 2 D5 1 B4 1 A4 1 F#4 1 G4 4', 'Vrútky': 'A4 1 F4 1 D5 2 C5 1 A4 1 G4 2 F4 4', 'Poprad-Tatry': 'C4 1 G4 1 E5 3 D5 1 C5 2 A4 1 B4 1 C5 4',
  'Leopoldov': 'F4 1 A4 1 G4 1 C5 1 A4 2 F4 4', 'Trenčín': 'G4 1 C5 1 E5 2 D5 1 C5 1 A4 1 B4 1 C5 4', 'Púchov': 'D5 2 A4 1 B4 1 G4 2 F#4 1 E4 1 D4 4', 'Čadca': 'E5 1 C5 1 G4 2 A4 1 F4 1 D4 1 G4 1 C4 4',
  'Kúty': 'C5 1 E4 1 G4 2 F4 1 A4 1 G4 4', 'Humenné': 'A4 1 C5 1 E5 2 D5 1 F4 1 E4 1 G#4 1 A4 4', 'Lučenec': 'Bb4 2 F4 1 G4 1 D5 2 C5 1 A4 1 Bb4 4', 'Martin': 'F#4 1 D4 1 B4 2 A4 1 C#5 1 E5 1 C#5 1 D5 4', 'Štrba': 'G4 2 D5 2 B4 1 C5 1 E5 3 F#4 1 G4 4', 'Kysak': 'E4 1 B4 1 G4 2 F#4 1 D#4 1 E4 4',
};
/** malé stanice a zastávky: jednoduchý gong, každá má stále ten istý */
const GONGY = ['C5 2 E5 2 G5 4', 'G5 2 E5 2 C5 4', 'E5 2 C5 2 D5 2 G4 4', 'A4 2 D5 2 F#5 4', 'F5 3 C5 4', 'D5 2 B4 2 E5 2 G4 4'];
export const GONG = 'C5 1.5 E5 1.5 G5 4';
const TON = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
/** text zápisu → [[Hz, začiatok s, dĺžka s]], osmina trvá os sekúnd; hrá sa o malú septimu vyššie, aby to preniesol staničný reproduktor */
export function noty(z, os = 0.235) { const P = z.split(' '), o = []; let t = 0; for (let i = 0; i < P.length; i += 2) { const m = /^([A-G])([#b]?)(\d)$/.exec(P[i]), n = TON[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + 12 * (+m[3] + 1) + 10, d = +P[i + 1] * os; o.push([440 * 2 ** ((n - 69) / 12), t, d]); t += d; } return o; }
export const menovite = () => [...Object.keys(LUDOVE), ...Object.keys(VLASTNE)];
export function znelka(meno) { const z = LUDOVE[meno] || VLASTNE[meno]; if (z) return z; let h = 7; for (const c of meno || '') h = (h * 31 + c.charCodeAt(0)) % 9973; return GONGY[h % GONGY.length]; }
/** zahrá znelku do uzla kam od času t0 a vráti čas, keď môže začať hlas */
export function zahraj(c, z, kam, t0) {
  const N = noty(z);
  for (const [f, t, d] of N) for (const [k, a, l] of [[1, 0.2, 0.75], [2.0, 0.035, 0.4], [3.01, 0.045, 0.22], [5.4, 0.012, 0.08]]) { // doska zvonkohry: základ a rýchlo miznúce vyššie tóny
    const o = c.createOscillator(), g = c.createGain(), T = t0 + t, L = Math.max(0.35, l + d * 0.8 * (k === 1 ? 1 : 0.3)); o.frequency.value = f * k; g.gain.setValueAtTime(0.0001, T); g.gain.exponentialRampToValueAtTime(a, T + 0.008); g.gain.exponentialRampToValueAtTime(0.0004, T + L); o.connect(g); g.connect(kam); o.start(T); o.stop(T + L + 0.02);
  }
  const p = N[N.length - 1]; return t0 + p[1] + Math.min(p[2], 0.95);
}
