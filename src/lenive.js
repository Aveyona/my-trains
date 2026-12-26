// Kreslenie, ktoré nikdy nečaká na grafickú kartu. Nový program sa použije, až keď karta nič nepripravuje (aj otázka na hotový program by inak čakala
// za celým radom), a v jednej snímke ich pribudne len toľko, koľko sa zmestí do času ms. Miesto v Three.js pridáva tools/zostav.mjs.
const NARAZ = 6; // koľko programov smie karta pripravovať súčasne; pri väčšom rade by nestíhala ukazovať obraz
/** vykoná f a vráti počet vecí, ktoré sa ešte nenakreslili */
export function lenivo(R, f, ms = 10, naraz = NARAZ) {
  const st = [R.lenive, R.caka]; R.lenive = true; R.caka = 0; R.nehotove = nehotove(R); R.rozpocet = performance.now() + ms; R.naraz = naraz; try { f(); } finally { const n = R.caka; [R.lenive, R.caka] = st; R.poslCaka = n; } return R.poslCaka;
}
export const nehotove = (R) => R.info.programs.reduce((a, p) => a + (p.uzPouzity || p.isReady() ? 0 : 1), 0);
