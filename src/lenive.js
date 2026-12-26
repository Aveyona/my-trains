// Kreslenie, ktoré nikdy nečaká na grafickú kartu. Karta naraz pripravuje len niekoľko programov (otázka na hotový program by inak čakala
// za dlhým radom) a v jednej snímke sa prvýkrát použije najviac toľko nových, koľko dovolí prvych. Miesto v Three.js pridáva tools/zostav.mjs.
const NARAZ = 6; // koľko programov smie karta pripravovať súčasne; pri väčšom rade by nestíhala ukazovať obraz
// Nové tvary a textúry sa na kartu posielajú po dávkach: celá stanica naraz (17 MB) zastavila obraz na štvrť sekundy.
const DAVKA = 3e6, MALE = 6e4, nahrate = new WeakSet();
const vaha = (o) => { const g = o.geometry; let n = g.index ? g.index.array.byteLength : 0; for (const k in g.attributes) n += (g.attributes[k].array || g.attributes[k].data.array).byteLength; for (const m of [].concat(o.material)) { const i = m && m.map && !nahrate.has(m.map) && m.map.image; if (i && i.width) n += i.width * i.height * 4; } return n; };
/** smie sa objekt nakresliť už v tejto snímke? */
export function smie(R, o) {
  if (nahrate.has(o.geometry)) return true; const n = vaha(o); if (R.davka <= 0 && n > MALE && !o.geometry.userData.hned) { R.caka++; return false; }
  R.davka -= n; nahrate.add(o.geometry); for (const m of [].concat(o.material)) if (m && m.map) nahrate.add(m.map); return true;
}
/** vykoná f a vráti počet vecí, ktoré sa ešte nenakreslili */
export function lenivo(R, f, prvych = 4, naraz = NARAZ) {
  const st = [R.lenive, R.caka]; R.lenive = true; R.caka = 0; R.nehotove = nehotove(R); R.prvych = prvych; R.naraz = naraz; R.davka = prvych > 4 ? Infinity : DAVKA; R.smie = smie; try { f(); } finally { const n = R.caka; [R.lenive, R.caka] = st; R.poslCaka = n; } return R.poslCaka;
}
export const nehotove = (R) => R.info.programs.reduce((a, p) => a + (p.uzPouzity || p.isReady() ? 0 : 1), 0);
