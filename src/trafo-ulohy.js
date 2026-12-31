// Misie zo závodu na transformátory pri Bratislave-Rači (data/misie-trafo.json): spoločné údaje pre rušňovodiča (src/trafo.js) aj druhého hráča (src/karci.js). Bez grafiky, aby sa dali skúšať samostatne.
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo] */
export const TRAFO = {
  // Hore, dolu
  xtrf31: ['Prezri čerpadlo, ktoré transformátor zdvíha a spúšťa.', ['Doliať olej do čerpadla', 'Dotiahnuť hadicu', 'Vyskúšať zdvih'], 3, 'Čerpadlo je v poriadku a transformátor sa hýbe hladko.'],
};
/** je to úloha, ktorú sám hráč urobí tlačidlami? */
export const jeTrafo = (k) => !!TRAFO[k];

// Hore, dolu: výška nákladu v cm, 0 = jazdná poloha. Skutočný vozeň vie náklad zdvihnúť o 40 cm a spustiť o 10 cm (vlaky.net, preprava do Varína)
export const VYSKA = { hore: 40, dolu: -10, okHore: 30, okDolu: -5, v: 2.5 /* cm za sekundu */, sam: 1.8 /* obsluha, keď hrá rušňovodič sám */, vidi: 160 /* o koľko metrov vopred začne obsluha */, lim: 30, brzdi: 450 /* o koľko metrov vopred platí najvyššia rýchlosť */ };
/** povely druhého hráča, čísla v karkrok */
export const HORE = 1, DOLU = 2, STRED = 3;
export const cielVysky = (n) => (n === HORE ? VYSKA.hore : n === DOLU ? VYSKA.dolu : 0);
export const posunVysky = (h, ciel, k) => (h < ciel ? Math.min(ciel, h + k) : Math.max(ciel, h - k));
/** miesta v metroch od brány závodu: [od, do, 1 = hore alebo -1 = dolu, čo tam je, skutočné?]. Cestný most a nástupište Bratislava predmestie sú skutočné, ostatné miesta s tabuľou sú vymyslené */
export const ZONY = {
  trzdv1: [[110, 165, -1, 'cestný most', 1], [470, 530, 1, 'nízka rampa', 0], [840, 890, -1, 'rúra nad koľajou', 0]],
  trzdv2: [[3150, 3220, 1, 'nízka rampa', 0], [3600, 3660, -1, 'lávka nad koľajou', 0], [4050, 4130, 1, 'nízka rampa', 0], [4550, 4610, -1, 'rúra nad koľajou', 0], [5366, 5601, 1, 'nástupište Bratislava predmestie', 1]],
};
export const jeZdvih = (k) => !!ZONY[k];
/** je náklad v správnej výške pre miesto z? */
export const vyskaOk = (z, h) => (z[2] > 0 ? h >= VYSKA.okHore : h <= VYSKA.okDolu);
/** prvé miesto, ktoré vozeň ešte celé neprešiel; m = kde je stred vozňa */
export const dalsia = (k, m) => ZONY[k].find((z) => m < z[1] + 10) || null;
/** trať od haly závodu po koniec stanice Bratislava predmestie: zemepisná dĺžka a šírka × 1e7, ďalej len rozdiely; prvé dva body sú ešte v závode. Koľaj v stanici môže byť vedľajšia, preto sa vozeň na čiaru len premietne */
const T = [171843540,482215075,-19514,-6205,-9180,-823,-13267,-1485,-11999,-3979,-11459,-4717,-11418,-4760,-11406,-4774,-11402,-4777,-11393,-4788,-11292,-4890,-10834,-5332,-9903,-6087,-9420,-6420,-8960,-6710,-9159,-6887,-7406,-7488,-6253,-7960,-8186,-7467,-8159,-7152,-8080,-7192,-8127,-7168,-8008,-7226,-9941,-6558,-10127,-6447,-8992,-6723,-8882,-7123,-8429,-7480,-8454,-6994,-8476,-7200,-8124,-7170,-8119,-7172,-8114,-7175,-8117,-7173,-8115,-7174,-8083,-7191,-8074,-7195,-8033,-7216,-8023,-7220,-7974,-7463,-7801,-7437,-8056,-7204,-7938,-7262,-7552,-7443,-7168,-7611,-6959,-7698,-6961,-7697,-6961,-7696,-7201,-7596,-8764,-6807,-9901,-6090,-9614,-6282,-7324,-7529,-6642,-7859,-6388,-7911,-6711,-7795,-6042,-8034,-5856,-8097,-5647,-8161,-4452,-8485,-5088,-8649,-4251,-8889,-1638,-8868,3103,-8714], PRED = 231;
/** koľko metrov od brány závodu je bod x, z v mape hry */
export function metreTrate(net, x, z) {
  if (net.trafoR !== net.raw) { net.trafoR = net.raw; net.trafoT = null; } /* nový počiatok krajiny */ const B = net.trafoT || (net.trafoT = (() => { const o = []; let a = 0, b = 0, d = -PRED; for (let i = 0; i < T.length; i += 2) { a += T[i]; b += T[i + 1]; const X = net.X(a), Z = net.Z(b), p = o[o.length - 1]; if (p) d += Math.hypot(X - p[0], Z - p[1]); o.push([X, Z, d]); } return o; })()); let n = Infinity, m = 0;
  for (let i = 1; i < B.length; i++) { const [ax, az, d] = B[i - 1], [bx, bz, e] = B[i], dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz))), r = Math.hypot(ax + dx * t - x, az + dz * t - z); if (r < n) { n = r; m = d + (e - d) * t; } } return n < 400 ? m : null;
}
/** bod na trati m metrov od brány závodu a jednotkový smer jazdy */
export function bodTrate(net, m) { metreTrate(net, 0, 0); const B = net.trafoT, i = Math.max(1, B.findIndex((q) => q[2] >= m)), [ax, az, d] = B[i - 1], [bx, bz, e] = B[i], t = (m - d) / (e - d), l = Math.hypot(bx - ax, bz - az); return { x: ax + (bx - ax) * t, z: az + (bz - az) * t, tx: (bx - ax) / l, tz: (bz - az) / l }; }
/** vozeň s transformátorom vo vlaku */
export const vozenTrafo = (voz) => (voz || []).find((w) => w.t && w.t.m && w.t.m.id === 'TRF') || null;
