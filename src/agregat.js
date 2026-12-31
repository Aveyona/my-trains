// Benzínový agregát Karčiho elektrárne (spec.agregat): nádržka pri motore, sud s benzínom, ručná pumpa a teplota motora. Bez 3D, kabínu a zvuk robia src/modely/rusne/elektraren.js, src/pristroje.js a src/prvky.js.
// Benzín sa do nádržky pumpuje rukou. V ľahkej a normálnej jazde to robí Domino, v náročnej misii hráč, vo dvojici druhý hráč (src/karci.js). Bez benzínu motor slabne, ale nezastaví, aby vlak neostal stáť na trati.
// Spotreba je zjednodušená, aby sa pumpovanie stíhalo počas jednej jazdy; skutočný malý motor by z nádržky išiel dlhšie.
import { dotyk } from './telefon.js';
import { misiaCislo } from './zachrana-ulohy.js';
import { laznicky } from './laznicky.js';

const PUMP = 5 /* s na jedno prečerpanie */, DAVKA = 0.16; // podiel nádržky na jedno prečerpanie
/** nadrz a sud = zásoby 0 až 1, teplota motora v °C, pump = sekundy do konca pumpovania, v = rýchlosť m/s, sam = pumpuje hra, druhy = pumpuje druhý hráč, fero = druhý hráč zabudol a robí to hra, dom = čo robí Domino mimo svojho miesta (src/domino.js) */
export const AGR = { nadrz: 0.7, sud: 1, teplota: 35, pump: 0, v: 0, sam: 1, druhy: 0, slabo: 0, fero: 0, dom: 0, sp: { sud: 200, nadrz: 40 } };
export function novyAgregat() { Object.assign(AGR, { nadrz: 0.7, sud: 1, teplota: 35, pump: 0, slabo: 0, fero: 0 }); }
/** litre pre prístroje a texty */
export const litre = () => ({ nadrz: Math.round(AGR.nadrz * AGR.sp.nadrz), sud: Math.round(AGR.sud * AGR.sp.sud) });
/** prečerpá benzín zo suda do nádržky; vráti text, keď sa nedá */
export function pumpuj() { const A = AGR; if (A.pump > 0) return 'Benzín sa práve pumpuje.'; if (A.sud <= 0.001) return 'Sud je prázdny. Doplní sa, keď zastavíš v stanici.'; if (A.nadrz > 0.9) return 'Nádržka pri motore je plná.'; A.pump = PUMP; return ''; }
/** podiel ťahu podľa benzínu v nádržke; nikdy neklesne na nulu */
export const silaAgregatu = () => Math.max(0.25, Math.min(1, AGR.nadrz / 0.2));
/** stav agregátu pre druhého hráča: nádržka v stotinách, teplota, sud v stotinách a číslo misie kvôli postupu, desiatky = koľko lazníčok sa vezie, štyridsiatky = kde Domino pracuje */
export const agregatVon = (m) => ({ kot: [Math.round(AGR.nadrz * 100), Math.round(AGR.teplota), Math.round(AGR.sud * 100), misiaCislo(m && !m.koniec && m.vl) + 10 * laznicky(m) + 40 * AGR.dom] });

/** h = { S, snd, spec, sam: () => pumpuje hra?, stanica: () => stojí vlak v stanici?, povedz(k, text, c, po), pumpa: () => zvuk jedného ťahu pumpou (nepovinné) } */
export function krokAgregat(dt, h) {
  const { S } = h, A = AGR, zap = S.hv !== false, zat = zap ? Math.max(0, Math.min(1.15, Math.abs(S.F || 0) * Math.max(Math.abs(S.v), 1.5) / h.spec.power)) : 0; A.sp = h.spec.agregat; A.sam = h.sam() ? 1 : 0; A.v = Math.abs(S.v);
  if (A.druhy) { if (A.nadrz < 0.3) A.slabo += dt; else if (A.nadrz > 0.45) A.slabo = A.fero = 0; if (A.slabo > 40 && !A.fero) { A.fero = 1; h.povedz('fero', 'Benzín dochádzal, Fero ho prečerpal.', '', 5); } } else A.slabo = A.fero = 0; // druhý hráč zabudol pumpovať: po chvíli to urobí hra, jedno oneskorenie misiu nepokazí
  if (zap && (A.druhy ? A.fero : A.sam) && A.nadrz < 0.55 && A.pump <= 0) pumpuj();
  if (A.pump > 0) { const o = A.pump; A.pump = Math.max(0, o - dt); const q = Math.min((o - A.pump) / PUMP * DAVKA, 1 - A.nadrz, A.sud * A.sp.sud / A.sp.nadrz); A.nadrz += q; A.sud = Math.max(0, A.sud - q * A.sp.nadrz / A.sp.sud); const t = Math.floor(A.pump / 1.2); if (t !== A.tah) { A.tah = t; if (h.pumpa) h.pumpa(); } } else A.tah = -1;
  if (zap) A.nadrz = Math.max(0, A.nadrz - dt * (0.0011 + zat * 0.0034) * (A.druhy && !A.fero ? 1.4 : 1)); /* keď pumpuje druhý hráč, ubúda rýchlejšie, aby na jeho práci záležalo */
  A.teplota += ((zap ? 74 + zat * 16 : 20) - A.teplota) * Math.min(1, dt / (zap ? 90 : 600));
  if (Math.abs(S.v) < 0.1 && h.stanica()) A.sud = Math.min(1, A.sud + dt / 90);
  if (S.start || !zap || !S.run) return;
  if (A.nadrz < 0.3 && !A.fero) { if (A.druhy) h.povedz('nafta', 'V nádržke je málo benzínu. Pumpuje druhý hráč, zatiaľ uber ťah.', 'bad', 40); else if (!A.sam) h.povedz('nafta', `V nádržke je málo benzínu. Prečerpaj ho zo suda, ${dotyk ? 'ťukni' : 'klikni'} na <b>ručnú pumpu</b>.`, 'bad', 40); }
  if (A.sud < 0.1) h.povedz('sud', 'Benzín v sude sa míňa. Doplní sa, keď zastavíš v stanici.', 'bad', 120);
}
