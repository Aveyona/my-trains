// Miesto zastavenia v stanici: jeden výpočet pre hru aj server premávky. Údaje o staničných koľajach pripraví tools/zastavenia.mjs do assets/zastavenia.json.
// Súbor je { v, k: Z, t: { 'a,b': záznam } }; t sú výnimky pre vlaky z poriadku, a = sled príchodu a b = sled odchodu z assets/trate.json (b prázdne v cieli).
// Z[hrana] = [[stanica, s, P, B, N1, N2], …]: s = bod stanice v metroch od začiatku hrany, P = [od, do] nástupište alebo 0, B = [od, do, …] miesta, kde by vlak prekážal
// na výhybke alebo susednej koľaji (po námedzník), N1 a N2 = hlavné návestidlá v smere hrany a proti nej. Všetko v metroch od bodu stanice, kladné v smere hrany.
// Za nimi je ešte s v dĺžkach zo sledov trate.json: počítajú v nich automatické vlaky aj server premávky, na dlhej hrane sa od skutočných metrov líši aj o desiatky metrov.
const VERZIA = 27; // zvýšiť pri každej novej výrobe súboru, aby prehliadače nedržali starý
const PRED = 12, DOSAH = 450, KROK = 2;

/** záznam pre staničnú koľaj; st = číslo stanice, bez neho prvý záznam na hrane */
export const kolajStanice = (Z, e, st) => { const l = Z[e]; return l ? (st === undefined ? l[0] : l.find((q) => q[0] === st)) || null : null; };

/** záznam pre vlak z poriadku: a, b = čísla sledov pred zastávkou a za ňou, e = hrana, kde príchod končí, st = stanica */
export const kolajVlaku = (D, a, b, e, st) => D.t[a + ',' + (b ?? '')] || kolajStanice(D.k, e, st);

/** kde má stáť čelo vlaku: q = záznam koľaje, d = smer jazdy po hrane (1 alebo -1), L = dĺžka vlaku, naklad = nákladný vlak (nástupište nepotrebuje).
 *  Vráti { celo, volny, nast }: celo = metre od bodu stanice v smere jazdy, volny = nestojí na žiadnej výhybke, nast = koľko metrov vlaku je pri nástupišti. */
export function miestoZastavenia(q, d, L, naklad = false) {
  const zr = (a) => { const o = []; for (let i = 0; i + 1 < a.length; i += 2) o.push(d > 0 ? [a[i], a[i + 1]] : [-a[i + 1], -a[i]]); return o; };
  const P = q[2] ? zr(q[2])[0] : null, B = zr(q[3]), N = d > 0 ? q[4] : q[5].map((x) => -x), kryt = (a, b, c, e) => Math.max(0, Math.min(b, e) - Math.max(a, c));
  const stred = P ? Math.max(P[0] + L / 2, Math.min(P[1] - L / 2, 0)) : 0, ciel = P && L > P[1] - P[0] ? (P[0] + P[1]) / 2 : stred, H = new Set();
  for (let k = 0; k * KROK <= DOSAH; k++) { H.add(k * KROK); H.add(-k * KROK); } let naj = null, m = Infinity;
  for (const k of H) {
    const h = ciel + L / 2 + k, c = h - L; let z = Math.abs(k) * 0.05; for (const [a, b] of B) { const o = kryt(c, h, a, b); if (o > 0) z += 600 + o * 3; }
    for (const n of N) if (n > c + 5 && n < h + PRED) z += n > h ? 150 : 300; // čelo má stáť pred návestidlom, nie za ním ani tesne pri ňom
    if (P && !naklad) z += (Math.min(L, P[1] - P[0]) - kryt(c, h, P[0], P[1])) * 2; if (z < m) { m = z; naj = h; }
  }
  const c = naj - L; return { celo: Math.round(naj * 10) / 10, volny: !B.some(([a, b]) => kryt(c, naj, a, b) > 0), nast: P ? Math.round(kryt(c, naj, P[0], P[1])) : 0 };
}

let D = null, P = null;
/** načíta údaje raz pre celú hru; base = priečinok siete (CFG.track). Vráti prísľub, null = súbor chýba a platí doterajšie miesto (stred vlaku v bode stanice) */
export const nacitajZastavenia = (base, ver = '') => P || (P = fetch(base.replace(/siet\/$/, '') + 'zastavenia.json' + (ver ? ver + '&' : '?') + 'z=' + VERZIA).then((r) => (r.ok ? r.json() : null)).catch(() => null).then((d) => (D = d && d.k ? d : null)));
/** už načítané údaje, alebo null */
export const zastavenia = () => D;
