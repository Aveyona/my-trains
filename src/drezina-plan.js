// Vlaky v nočnej misii vo Vrútkach: kde sú v ktorej sekunde. Čistý výpočet bez grafiky, aby ho vedeli čítať aj skúšky. Kreslí ich src/drezina-vlaky.js.
// Všetko závisí len od dvoch hodín (osobný vlak, posunovanie), preto druhému hráčovi stačí poslať ich stav a vidí to isté.
// Súradnice sú ako v src/drezina-miesta.js: x popri koľaji na východ, z od koľají k mestu.

/** osobný vlak: príde od východu na koľaj pri prvom nástupišti, zastane a odíde na západ. Koľaje úteku sa nedotkne, vedie vedľa nej */
export const OSOBNY = { od: [1250, -36], cez: [[619, -14.9], [426, -9.7], [135, -9.9], [-408, -9.4], [-540, -19.5], [-626, -20.1], [-2831, -762]], stoji: 20, rus: '361', voz: ['BDT', 'BDT', 'BDT'], v: 15, brzdi: 0.55, rozbeh: 0.4, stanie: 55, kon: -1500, pauza: 150, prvy: 5 };
/** posunovanie na koľaji oproti drezine: k = kde stoja odstavené vozne, w = kam rušeň odíde sám, t = kam vozne odtiahne (vždy čelo rušňa na západnom konci) */
export const POSUN = { od: [383, -14.3], do: [-540, -19.5], z: -14.8, rus: '742', voz: ['EAS', 'EAS'], stoja: ['HBB', 'EAS'], k: 170, w: 35, t: 60, v: 3.2, a: 0.35 };
/** posunovač: kam vidí, chodí len na východ od dreziny a na drezinu nedovidí */
export const POSUNOVAC = { vidi: 12, uhol: 0.6, x: 172, z: -12.3 };

/** dráha s rozbehom a brzdením: [prejdené, rýchlosť] v čase t; d = celá dĺžka */
export function presun(d, t, v, a, b = a) {
  if (t <= 0) return [0, 0]; const k = Math.min(v, Math.sqrt(2 * d * a * b / (a + b))), ta = k / a, tb = k / b, da = k * ta / 2, db = k * tb / 2, tc = (d - da - db) / k; if (t < ta) return [a * t * t / 2, a * t]; if (t < ta + tc) return [da + k * (t - ta), k]; const z = ta + tc + tb - t; return z > 0 ? [d - b * z * z / 2, b * z] : [d, 0];
}
export const trva = (d, v, a, b = a) => { const k = Math.min(v, Math.sqrt(2 * d * a * b / (a + b))); return d / k + k / a / 2 + k / b / 2; };

/** plán osobného vlaku; uS, uK = metre od začiatku dráhy po zastavenie a po koniec */
export class PlanOsobny {
  constructor(uS, uK, O = OSOBNY) { Object.assign(this, { uS, uK, O }); this.t1 = trva(uS, O.v, 1, O.brzdi); this.t2 = this.t1 + O.stanie; this.t3 = this.t2 + trva(uK - uS, O.v, O.rozbeh, 1); this.per = this.t3 + O.pauza; }
  /** { u, v, st }: st 0 = nie je tu, 1 = prichádza, 2 = stojí, 3 = odchádza; n = poradie jazdy */
  v(t) { const O = this.O, q = t - O.prvy; if (q < 0) return { u: 0, v: 0, st: 0, n: 0 }; const n = Math.floor(q / this.per), c = q - n * this.per; if (c < this.t1) { const [d, v] = presun(this.uS, c, O.v, 1, O.brzdi); return { u: d, v, st: 1, n, c }; } if (c < this.t2) return { u: this.uS, v: 0, st: 2, n, c }; if (c < this.t3) { const [d, v] = presun(this.uK - this.uS, c - this.t2, O.v, O.rozbeh, 1); return { u: this.uS + d, v, st: 3, n, c }; } return { u: 0, v: 0, st: 0, n: n + 1, c }; }
}
/** plán posunovania; dl = dĺžka rušňa s jeho vozňami. x = čelo rušňa, kx = začiatok odstavených vozňov, v = rýchlosť (na východ je kladná) */
export class PlanPosun {
  constructor(dl, P = POSUN) {
    this.P = P; this.dl = dl; const xk = P.k - dl, T = (d) => trva(d, P.v, P.a), s = [[6, P.w, P.w, 0], [T(xk - P.w), P.w, xk, 0], [12, xk, xk, 0], [T(xk - P.t), xk, P.t, 1], [16, P.t, P.t, 1], [T(xk - P.t), P.t, xk, 1], [10, xk, xk, 1], [T(xk - P.w), xk, P.w, 0], [14, P.w, P.w, 0]]; let t = 0; this.K = s.map(([d, a, b, spoj]) => { const q = { t, d, a, b, spoj }; t += d; return q; }); this.per = t;
    // posunovač: [od času, x, z, čo robí, kam sa díva ('z' = k rušňu na západ, 'v' = na východ)]
    const X = POSUNOVAC.x, Z = POSUNOVAC.z, [, b, c, d, , f, g, h, i] = this.K; this.U = [[0, X, Z, 'volny', 'v'], [b.t, X, Z, 'bOdbrzdi', 'z'], [c.t - 3, X, Z, 'bZabrzdi', 'z'], [c.t + 1, P.k, Z - 1.7, 'zapaja', 'j'], [c.t + 9, X, Z, 'bDobre', 'z'], [d.t + 4, X + 16, Z, 'volny', 'v'], [d.t + 24, X + 2, Z, 'volny', 'j'], [f.t, X, Z, 'bOdbrzdi', 'z'], [g.t - 3, X, Z, 'bZabrzdi', 'z'], [g.t + 0.5, P.k, Z - 1.7, 'zapaja', 'j'], [g.t + 7.5, X, Z, 'bDobre', 'z'], [h.t + 5, X + 20, Z, 'volny', 'v'], [i.t - 6, X, Z, 'volny', 'z']];
  }
  v(t) { const c = ((t % this.per) + this.per) % this.per; let i = this.K.length - 1; while (this.K[i].t > c) i--; const q = this.K[i], s = Math.sign(q.b - q.a), [d, v] = q.a === q.b ? [0, 0] : presun(Math.abs(q.b - q.a), c - q.t, this.P.v, this.P.a), x = q.a + s * d; return { x, v: v * s, i, kx: q.spoj ? x + this.dl : this.P.k, spoj: q.spoj, naraz: (i === 2 || i === 6) && c - q.t < 1.2 ? 1 : 0 }; }
  /** kde je posunovač: { x, z, poza, dir = [dx, dz] pohľadu, ide } */
  clovek(t) { const c = ((t % this.per) + this.per) % this.per, U = this.U; let i = U.length - 1; while (i && U[i][0] > c) i--; const [od, x, z, poza, kam] = U[i], p = U[(i + U.length - 1) % U.length], d = Math.hypot(x - p[1], z - p[2]), k = d ? Math.min(1, (c - od) * 1.35 / d) : 1; if (k < 1) return { x: p[1] + (x - p[1]) * k, z: p[2] + (z - p[2]) * k, poza: 'volny', dir: [(x - p[1]) / d, (z - p[2]) / d], ide: 1.35 }; return { x, z, poza, dir: { z: [-1, 0], v: [1, 0], j: [0, 1] }[kam], ide: 0 }; }
}
