// Tri plošinové vozne s mostným nosníkom dlhým 42 m, len v misii Štyridsaťdva metrov. Nosník leží na krajných vozňoch, prostredný je pod ním prázdny.
// Celý nosník je nákladom prostredného vozňa, preto je rovný aj v oblúku. Krajné vozne majú široké podložky, po ktorých sa posúva. Dĺžka 42 m a výška 2 m sú podľa článku o výrobni (asb.sk), prierez a vozne sú odhad.
import { V } from './nakladne.js';
import { y25 } from './sggmrss.js';
import { Builder } from '../../build.js';
import { plosina } from './handlova.js';

const L = 13.4, SPAN = 14.58, BE = 0xb9b5ab, B2 = 0xa9a59b, DK = 0x24282a, SP = 1.62, D = 42, OC = 0x8d9394;
const krajny = () => { const b = new Builder(); plosina(b, L); b.box(0, 1.33, 0, 2.6, 0.18, 0.7, 0x5a6266).box(0, 1.5, 0, 2.4, 0.16, 0.5, 0x3a3f42).box(0, 1.595, 0, 2.2, 0.03, 0.44, 0x17191a); for (const s of [-1, 1]) b.box(s * 1.24, 1.68, 0, 0.1, 0.24, 0.5, 0x5a6266); return b; };
function prostredny() {
  const b = new Builder(), n = (b.nk = new Builder()), z = D / 2; plosina(b, L); for (const s of [-1, 1]) for (const e of [-1, 1]) b.box(s * 0.9, 1.29, e * 5.6, 0.5, 0.1, 0.9, 0xa8834f);
  // prierez: dolná pásnica, stojina so skosením, horná pásnica; pri koncoch je stojina plná
  n.box(0, SP + 0.12, 0, 0.72, 0.24, D, BE).box(0, SP + 1.05, 0, 0.2, 1.7, D, B2).box(0, SP + 1.92, 0, 1.2, 0.16, D, BE); for (const s of [-1, 1]) { const q = (x0, y0, x1, y1) => { const A = [[s * x0, y0, -z], [s * x0, y0, z], [s * x1, y1, z], [s * x1, y1, -z]]; n.quad(...A, B2); n.quad(...A.slice().reverse(), B2); }; q(0.36, SP + 0.24, 0.1, SP + 0.46); q(0.1, SP + 1.7, 0.6, SP + 1.84); for (const e of [-1, 1]) n.box(s * 0.2, SP + 1.04, e * (z - 0.7), 0.24, 1.6, 1.4, BE); }
  for (let i = -20; i <= 20; i++) n.rod([-0.2, SP + 1.98, i], [-0.2, SP + 2.1, i], 0.012, 0x6e4a34, 5).rod([0.2, SP + 1.98, i], [0.2, SP + 2.1, i], 0.012, 0x6e4a34, 5); // strmienka na spojenie s vozovkou
  for (const e of [-1, 1]) { for (const x of [-0.12, 0, 0.12]) n.rod([x, SP + 0.14, e * z], [x, SP + 0.14, e * (z + 0.12)], 0.035, OC, 10); n.box(0, SP + 1.05, e * (z + 0.01), 0.5, 0.5, 0.02, 0xc4231d); // kotvy lán a červený terč na konci
    for (const s of [-1, 1]) for (const k of [-1, 1]) n.rod([s * 0.62, SP + 1.84, e * SPAN], [s * 1.28, 1.26, e * SPAN + k * 1.5], 0.028, DK, 7); n.box(0, SP + 2.02, e * SPAN, 1.26, 0.05, 0.12, DK); } // reťaze na krajných vozňoch
  return b;
}
const len = { odmena: true, lenKupa: true, zisk: 'Kúpiť sa nedá. Vezieš ho v misii Štyridsaťdva metrov.', podv: () => y25(), texty: [['PREFA Kysak', 0.13, 1.02, 0, '#f2f4f4', 1.395]] };
export const NOSNIK_VOZNE = {
  NOK: { ...V('NOK', 'Krajný vozeň pod mostným nosníkom', 'mostný nosník', SPAN, 4.3, 54000, krajny), ...len, tara: 20000 },
  NOS: { ...V('NOS', 'Prostredný vozeň s mostným nosníkom', 'mostný nosník', SPAN, 4.3, 22000, prostredny), ...len, tara: 20000 },
};
