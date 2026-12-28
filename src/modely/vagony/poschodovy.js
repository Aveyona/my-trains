// Poschodová súprava push-pull ZSSK (Škoda Vagonka, 2009 až 2013): vložený vozeň 051 a riadiaci vozeň 951 so stanovišťom na konci vlaku.
// Skriňa aj vnútro sú spoločné s jednotkou 671 (podľa výrobného listu 951 je vozeň odvodený od jej riadiaceho vozňa), líši sa tu len ťahadlom, nárazníkmi a číslami.
// Vozeň má tri výšky podlahy: dolu, na koncoch a hore. podlaha(x, z, y) vráti tú, ktorá je najbližšie k y; os = cesta sprievodcu [z, x, výška].
import { Builder } from '../../build.js';
import { karoseria, salon, PLAN, podvozok, LAMPY, stanVonku, celneNapisy, DOLU, KONIEC, HORE, SIRKA, DOL, DVJ } from '../rusne/rad671.js';
import { pohybDveri } from './dvere-von.js';
import { vnutDvere } from './dvere-jed.js';
import { zloz, pisar } from '../rusne/kapota.js';
import { celoStieracov } from '../rusne/stierac.js';

const f = { CE: 0xc0141b, BI: 0xe2e5e5, SE: 0x6b7276, ST: 0xb4babd, DV: 0xb5121a, POD: 0x3a3f43, ZL: 0xe0b41a }, M = { f, pp: 1 }, ROZ = (mass, bv) => ({ len: 26.4, bogie: 9.5, wheel: 0.46, mass, bv });
/** kabína 951 je na konci vlaku (+z), preto je celý vozeň otočený; ZK = dvere do kabíny */
export const ZK = 10.5;
const vypni = (t, z) => t === 3 && z < -ZK;
const podlahaT = (t) => (x, z, y) => { if (t === 3) { x = -x; z = -z; } if (vypni(t, z)) return null; let b = null; for (const [x0, x1, a, c, y0, y1] of PLAN[t]) if (x >= x0 - 1e-6 && x <= x1 + 1e-6 && z >= a - 1e-6 && z <= c + 1e-6) { const h = y0 + (y1 - y0) * (z - a) / (c - a); if (b === null || (y === null ? h < b : Math.abs(h - y) < Math.abs(b - y))) b = h; } return b; };
const CESTA = [[-13.2, 0, KONIEC], [-9.1, 0, KONIEC], [-8.72, 0.23, KONIEC], [-6.96, 0.23, HORE], [-6.2, 0, HORE], [6.2, 0, HORE], [6.96, -0.23, HORE], [8.72, -0.23, KONIEC], [9.1, 0, KONIEC], [13.2, 0, KONIEC]];

function vozen(t, o) {
  const otoc = (g) => (t === 3 ? g.rotateY(Math.PI) : g), dv = t === 3 ? [-6.205, 4.465] : [-6.205, 6.205], dolu = t === 3 ? [-5.22, 3.48] : [-5.22, 5.22];
  return { napis: ['', ''], novy: false, obsad: 0.45, zad: [[-0.42, 0.42], [-0.42, 0.42]], priecky: [], wc: [], dvere: dv, F: DOLU, sirka: SIRKA, podlaha: podlahaT(t), chodba: [], podv: () => podvozok(f.POD),
    os: t === 3 ? [...CESTA.slice(0, -2), [8.9, -0.23, KONIEC]] : CESTA, osD: [[dolu[0] - 1.1, 0, DOLU], [dolu[1] + 1.1, 0, DOLU]],
    exterier() { const { b, sk } = karoseria(M, t), ot = t === 3 ? -1 : 1; b.dvo = ot; b.dvv = b.dvv.map((d) => ({ s: d.s * ot, z: d.z * ot, tv: { p: [d.tv.p[0] * ot, d.tv.p[1], d.tv.p[2] * ot], z: d.tv.z * ot } })); return { telo: otoc(pohybDveri(b.build(), b)), sklo: otoc(sk.build()), dvere: { ...b.dvd, ot } }; },
    interier() {
      const b = new Builder(), S = salon(b, t).map((q) => { const z = q.z + (q.ry ? 0.06 : -0.06); return t === 3 ? { x: -q.x, z: -z, y: q.y, ry: q.ry + Math.PI } : { ...q, z }; });
      if (t === 3) b.box(-0.79, KONIEC + 0.96, -10.63, 0.6, 1.94, 0.04, 0xc4c9cb).box(-0.56, KONIEC + 1.0, -10.6, 0.05, 0.16, 0.04, 0x1b1d1f).box(-0.79, KONIEC + 1.5, -10.605, 0.2, 0.2, 0.006, 0x2f5fa8);
      return { b: { build: () => otoc(vnutDvere(b, DVJ(t)).build()) }, S };
    },
    svetla() { const b = new Builder(), T = 0xfff3d6; b.box(0, 4.424, 0, 0.14, 0.012, 12.6, T); for (const s of [-1, 1]) b.box(s * 0.32, HORE - 0.142, 0, 0.1, 0.012, 13.0, T); for (const e of [-1, 1]) b.box(0, 3.394, e * 10.6, 0.14, 0.012, 2.4, T); return otoc(b.build()); }, ...o };
}
export const vlozeny = vozen(2, { id: 'PV', nazov: 'Poschodový vložený vozeň 051', roz: ROZ(47500, 69),
  texty: [['SK-ZSSK 94 56 0 051 001-6', 0.09, 0.66, 0, '#ffffff', SIRKA + 0.006], ['160 km/h', 0.07, 0.66, 2.6, '#ffffff', SIRKA + 0.006], ['2', 0.28, 2.25, 7.2, '#b3161c', SIRKA + 0.006], ['2', 0.28, 2.25, -7.2, '#b3161c', SIRKA + 0.006]] });
export const riadiaci = vozen(3, { id: 'PR', nazov: 'Poschodový riadiaci vozeň 951', riadiaci: 1, bezMecha: 1, roz: ROZ(46200, 68),
  texty: [['SK-ZSSK 96 56 4 951 001-7', 0.09, 0.66, 0, '#ffffff', SIRKA + 0.006], ['160 km/h', 0.07, 0.66, -2.6, '#ffffff', SIRKA + 0.006], ['2', 0.28, 2.25, -7.2, '#b3161c', SIRKA + 0.006], ['2', 0.28, 2.25, 5.46, '#b3161c', SIRKA + 0.006]],
  /** čelo: svetlá, stanovište za sklom a číslo; každý vozeň má vlastné, aby sa dali svetlá prepínať */
  celo() { const sk = new Builder(); sk.box(0, 2, -11.5, 0.001, 0.001, 0.001, 0); const R = zloz(stanVonku(), sk, LAMPY, 13.3), g = R.g; celneNapisy(pisar(g), g, '951 001-7', 'Žilina'); const st = celoStieracov('671'); g.add(st.G); g.rotation.y = Math.PI; return { g, lampy: R.lamps[0], stier: [st] }; } });
