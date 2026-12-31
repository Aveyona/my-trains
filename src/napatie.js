// Napájanie: ktorá trať má trolej a aké napätie (assets/napatie.json z tools/napatie.py) a ktorý rušeň po nej môže ísť. Dieselové rušne, motorové vozne a vozíky jazdia všade.
export const NAP = { 0: 'bez troleja', 1: '3 kV', 2: '25 kV', 3: '15 kV', 4: '1,5 kV', 5: 'ozubnica' };
/** systémy elektrických vozidiel; nové vozidlo treba dopísať, inak sa berie ako dvojsystémové (3 aj 25 kV) */
const SYSTEMY = { 110: [1], 130: [1], 140: [1], 131: [1], 460: [1], 162: [1], 163: [1], 181: [1], 183: [1], 210: [2], 230: [2], 240: [2], 263: [2], 381: [1, 2, 3], 383: [1, 2, 3], 193: [1, 2, 3], 1932: [1, 2, 3], 1933: [1, 2, 3], 1934: [1, 2, 3], 1935: [1, 2, 3], 561: [2], 425: [4], 495: [4, 5] }, DVA = [1, 2];
export const systemy = (m) => (m.spec.electric ? SYSTEMY[m.zaklad || m.id] || DVA : null);
/** môže vozidlo s týmito systémami na trať s kódmi K? null = nezávislé vozidlo */
export const moze = (sys, K) => !sys || K.every((k) => sys.includes(k));
export const slovom = (K) => K.map((k) => NAP[k]).join(' a ');

export class Napatie {
  constructor(d) { let n = 0; for (let i = 1; i < d.h.length; i += 2) n += d.h[i]; this.k = new Uint8Array(n); let x = 0; for (let i = 0; i < d.h.length; i += 2) { this.k.fill(d.h[i], x, x + d.h[i + 1]); x += d.h[i + 1]; } this.st = d.st; this.u = new Set(d.u); this.C = new Map(); }
  kod(e) { return this.k[e] || 0; }
  /** napätia na trase cez stanice p = [{ k: stanica * 2 + smer }]; 0 aj vtedy, keď trolej chýba len medzi dvoma stanicami (this.u z tools/napatie-useky.py), 5 = trasa vedie po ozubnici (stanice v this.oz) */
  trasa(p) { const K = new Set(p.map((q) => this.st[q.k >> 1])); if (this.oz && p.some((q) => this.oz.has(q.k >> 1))) K.add(5); if (p.some((q, i) => i && this.u.has(p[i - 1].k * 2000 + q.k))) K.add(0); return [...K].sort(); }
  /** napätia na celej trase vlaku z poriadku; odstavné koľaje bez troleja do 3 % trasy sa nerátajú */
  vlak(T, X) { const id = T.id % 10000; let r = this.C.get(id); if (r) return r; const L = [0, 0, 0, 0, 0]; for (const j of (X && X.t[id]) || []) { const u = X.u[j]; if (u) for (let k = 2; k < u.length; k += 2) L[this.kod(u[k] >> 1)] += u[k + 1]; } const A = L[0] + L[1] + L[2] + L[3] + L[4]; r = [0, 1, 2, 3, 4].filter((k) => (k ? L[k] > 300 : L[0] > 0 && (L[0] === A || (L[0] > 1500 && L[0] > A * 0.03)))); if (this.oz && T.Z && T.Z.some((q) => this.oz.has(q.st))) r.push(5); if (X) this.C.set(id, r); return r; }
}
const EL = { osobak: ['140', '163', '263', '381', '363', '361', '671', '660', '661', '561', '460'], rychlik: ['350', '361', '362', '162', '263'], ic: ['350', '383', '361', '193', '1932', '1933', '1934', '1935'], nocny: ['362', '350'], naklad: ['130', '131', '181', '183', '363', '163', '240', '230', '383'] }, DI = { osobak: ['735', '736', '810', '811', '812', '813', '8131', '840', '850', '861', '8611', '754', '757', '749'], rychlik: ['754', '757', '750', '749'], ic: ['754', '757'], nocny: ['754', '750'], naklad: ['781', '735', '736', '756', '751', '752', '753', '742', '7426', '754', '757'], servis: ['69muv', '69muvr'] };
/** vozidlo pre vlak z poriadku: podľa druhu vlaku a napätia na jeho trase, vždy to isté pre to isté číslo; M = modely v ponuke */
export function vozidloVlaku(id, druh, K, M) { if (K.includes(4)) return K.includes(5) ? '495' : '425'; const naj = (L) => L.map((q) => M.find((m) => m.id === q)).filter((m) => m && moze(systemy(m), K)); let L = druh === 'servis' || !K.length ? [] : naj(EL[druh] || EL.osobak).filter((m) => m.spec.electric); if (!L.length) L = naj(DI[druh] || DI.osobak); if (!L.length) L = naj(DI.rychlik); return (L.length ? L[(id * 7919 >>> 3) % L.length] : M[0]).id; }
/** návesti pre elektrickú prevádzku na hrane E: [vzdialenosť, smer, druh]. Zmena napätia: ep pripravte sa, e1 vypnite prúd, e4 stiahnite zberač, za ňou e5 zdvihnite zberač, e2 zapnite prúd. e6 = koniec troleja */
export function navestiPrudu(net, E) {
  const N = net.nap, o = []; if (!N) return o; const k = E.nap; for (const kon of [0, 1]) {
    const von = kon ? 1 : -1, od = (m) => (kon ? E.len - m : m), S = (net.links.get(E.i * 2 + kon) || []).map((q) => N.kod(q >> 1)); if (!S.length) continue;
    if (!k) { if (E.len > 40 && S.some((n) => n > 0) && !((net.links.get(E.i * 2 + 1 - kon) || []).some((q) => N.kod(q >> 1)) && E.len < 80)) o.push([od(E.main ? 4 : 14), -von, 'e6']); continue; }
    if (!S.some((n) => n && n !== k)) continue; for (const [m, d, t] of [[250, von, 'ep'], [75, von, 'e1'], [35, von, 'e4'], [35, -von, 'e5'], [75, -von, 'e2']]) if (E.len > m + 8) o.push([od(m), d, t]);
  } return o;
}
