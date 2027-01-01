// Štartoviská závesných rogál. V My Trains je len Predný Choč, ostatné sú v hre My Planes. Ceny sú na serveri (MYTN_STARTY v includes/planes-let.php).
// stred a rozbeh = [dĺžka, šírka]; smer = kam sa štartuje (0 = sever, π = juh, null = všetky smery, podľa vetra); moje = kde stojí rogalo hráča (východ a juh od stredu v m); ľudia sú zapísaní pre svah na juh, zrk = −1 ich otočí na severný svah.
import { ROZBEH, STRED } from './choc-udaje.js';
import { HSTART } from './choc-lety.js';

export const STARTY = {
  choc: { id: 'choc', n: 'Predný Choč', kde: 'na Prednom Choči', kam: 'na Predný Choč', nm: 1180, stred: STRED, rozbeh: ROZBEH, smer: Math.PI, zrk: 1, moje: [3.5, -5], h0: HSTART, faza: 0, ludia: 1, trener: 1, lavicky: 1, stuzka: 1, lisk: 1 },
  // trávnatý kopec medzi Ludrovou a Bielym Potokom, severný svah nad poliami k Ružomberku; miesto podľa snímky majiteľa, leteckej snímky a výšok ÚGKK SR
  kopec: { id: 'kopec', n: 'Jakubcová', kde: 'na Jakubcovej', kam: 'na Jakubcovú', nm: 682, stred: [19.32195, 49.046926], rozbeh: [19.32195, 49.046926], smer: 0, zrk: -1, moje: [3.5, 5], h0: 682, faza: 390, ludia: 1, stuzka: 1, lisk: 1 },
  // holý vrchol, štartuje sa na všetky smery; okrem skutočných hráčov tu nikto nelieta
  velky: { id: 'velky', n: 'Veľký Choč', kde: 'na Veľkom Choči', kam: 'na Veľký Choč', nm: 1611, stred: [19.34338, 49.15086], rozbeh: [19.34338, 49.15086], smer: null, zrk: 1, moje: [-14, 0], h0: 1611, faza: 0 },
};
const STRANY = ['sever', 'severozápad', 'západ', 'juhozápad', 'juh', 'juhovýchod', 'východ', 'severovýchod'];
/** uhol hry (0 = sever, kladný doľava) slovom: na sever, na juhozápad */
export const naStranu = (a) => 'na ' + STRANY[((Math.round(a / (Math.PI / 4)) % 8) + 8) % 8];
/** zložka vetra w [východ, juh] proti pilotovi, ktorý štartuje smerom a; záporná = fúka do chrbta */
export const proti = (w, a) => w[0] * Math.sin(a) + w[1] * Math.cos(a);
/** smer štartu: pevný podľa svahu, na holom vrchole proti vetru */
export const smerStartu = (M, w) => M.smer ?? (w && Math.hypot(w[0], w[1]) > 0.5 ? Math.atan2(w[0], w[1]) : Math.PI);
/** suma v paneli: 1 200 € */
export const eura = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, ' ') + ' €';
