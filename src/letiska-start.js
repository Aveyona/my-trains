// Letiská, z ktorých štartuje motorové rogalo. V My Trains je to len Lisková (pre jej majiteľa), v My Planes všetky tri pre každého hráča.
// Dráhy Košíc a Popradu sú z mapy OpenStreetMap, šírky zodpovedajú skutočným dráham. Plochy letísk kreslí src/modely/stavby/letiska-drahy.js.
import { REF, DRAHY as LIS } from './letisko-udaje.js';
import { zoStavby, KX, KY } from './letisko-lety.js';

/** osi dráh: a, b = [dĺžka, šírka], w = šírka v m, tr = trávnatá */
export const DRAHY = {
  kosice: [{ meno: '01/19', a: [21.2364, 48.64945], b: [21.24591, 48.6766], w: 45 }],
  poprad: [{ meno: '09/27', a: [20.2234, 49.07443], b: [20.25876, 49.07276], w: 45 }, { meno: '07L/25R', a: [20.23558, 49.06998], b: [20.24552, 49.07189], w: 30, tr: 1 }, { meno: '07R/25L', a: [20.23575, 49.06964], b: [20.24571, 49.07159], w: 30, tr: 1 }],
};
const kx = (la) => Math.cos(la * Math.PI / 180) * 111320;
/** miesto d metrov od bodu a smerom k b, n metrov vpravo od osi, a smer letu v scéne */
function naOsi(a, b, d, n = 0) { const K = kx(a[1]), E = (b[0] - a[0]) * K, N = (b[1] - a[1]) * KY, l = Math.hypot(E, N), e = E / l, m = N / l; return { lo: a[0] + (e * d + m * n) / K, la: a[1] + (m * d - e * n) / KY, smer: Math.atan2(-e, m) }; }

const naL = ([E, N]) => [REF[0] + E / KX, REF[1] + N / KY];
const [ko] = DRAHY.kosice, po = DRAHY.poprad[1], L = zoStavby([8, -45]);
/** n = názov, kde = „na letisku …“, st = najbližšia stanica, lo a la = vzťažný bod, stoj = kde rogalo čaká, dr = čo vidí pilot pred sebou, vlek = odkiaľ štartuje závesné rogalo za ťahačom, len z trávnatej dráhy */
export const LETISKA = {
  liskova: { n: 'Letisko Lisková', st: 'Lisková zastávka', lo: REF[0], la: REF[1], stoj: { lo: REF[0] + L[0] / KX, la: REF[1] + L[1] / KY, smer: 0.285 }, kde: 'na tráve za budovou', dr: '', vlek: naOsi(naL(LIS[0].a), naL(LIS[0].b), 30) },
  kosice: { n: 'Letisko Košice', st: 'Košice', lo: 21.2411, la: 48.6631, stoj: naOsi(ko.b, ko.a, 560, 36), kde: 'na okraji hlavnej dráhy', dr: 'Dráha je hneď vedľa teba vľavo.' },
  poprad: { n: 'Letisko Poprad', st: 'Poprad-Tatry', lo: 20.2411, la: 49.0736, stoj: naOsi(po.b, po.a, 25), kde: 'na začiatku trávnatej dráhy', dr: 'Trávnatá dráha je rovno pred tebou.', vlek: naOsi(po.b, po.a, 30) },
};
