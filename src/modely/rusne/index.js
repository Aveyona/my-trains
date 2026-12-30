// Zoznam rušňov v menu. Nový rušeň = nový súbor v tomto priečinku a riadok v zozname.
import { rad350 } from './rad350.js';
import { rad131 } from './rad131.js';
import { rad130, rad140, rad181, rad183 } from './rad183.js';
import { rad110, rad210 } from './rad110.js';
import { rad240, rad230 } from './rad240.js';
import { rad162, rad163, rad263, rad361, rad362, rad363 } from './rad36x.js';
import { rad383, rady193 } from './rad383.js';
import { rad381 } from './rad381.js';
import { rad749, rad751, rad752 } from './rad751.js';
import { rad742 } from './rad742.js';
import { rad7426 } from './rad7426.js';
import { rad730 } from './rad730.js';
import { rad731 } from './rad731.js';
import { rad710 } from './rad710.js';
import { vonkuStierace } from './stierac.js';
import { rad720 } from './rad720.js';
import { rad721 } from './rad721.js';
import { rad770, rad771 } from './rad771.js';
import { rad781 } from './rad781.js';
import { rad811 } from './rad811.js';
import { rad810 } from './rad810.js';
import { rad812 } from './rad812.js';
import { rad813 } from './rad813.js';
import { rad8131 } from './rad8131.js';
import { rad840 } from './rad840.js';
import { rad850 } from './rad850.js';
import { rad861, rad8611 } from './rad861.js';
import { rad425, rad495 } from './rad425.js';
import { rad460 } from './rad460.js';
import { rad671 } from './rad671.js';
import { rad660, rad661 } from './rad660.js';
import { rad561 } from './rad561.js';
import { muv69, muv69r } from './muv69.js';
import { elektraren } from './elektraren.js';
import { drezina } from './drezina.js';
import { rad735 } from './rad735.js';
import { rad736 } from './rad736.js';
import { rad750, rad753, rad754, rad756, rad757 } from './rad75x.js';

// NOVÁ JEDNOTKA ALEBO MOTOROVÝ VOZEŇ (spec.osob): treba spraviť aj úpravy pre ľudí, inak zostavenie skončí chybou (tools/zostav.mjs).
//  1. Sieť cestujúcich postaviť cez Ludia.hotove(S), S = obsadené sedadlá v poradí volania sedi(). Vzor: vnutro(t) v rad861.js, poschodová jednotka rad671.js.
//  2. Kabína: can(x, z), vSalone(z), volne(x, z), F a pri viacerých výškach podlahy vyska(z, x) a vys; pri viacerých dieloch dvojity a nastavSek.
//  3. Dvere: spec.osob.dvere, pri dieloch s inými dverami body.userData.par (dv, stred). Od nich sa počítajú cesty, ktorými ľudia chodia (src/vovlaku.js).
//  4. Rušňovodič: poloha očí v POZ v src/vodic.js, aby sedel aj v automatických vlakoch.
//  5. Overiť: pred stanicou idú ľudia k dverám v každom diele, po zastavení si sadnú noví, klávesom L sa dá hovoriť.
<<<<<<< HEAD
export const RUSNE = [rad350, rad363, rad362, rad163, rad162, rad263, rad361, rad754, rad750, rad753, rad757, rad756, rad749, rad751, rad752, rad742, rad7426, rad735, rad736, rad730, rad731, rad710, rad720, rad721, rad770, rad771, rad781, rad381, rad383, ...rady193, rad240, rad230, rad181, rad183, rad130, rad140, rad131, rad110, rad210, rad810, rad811, rad812, rad813, rad8131, rad840, rad850, rad861, rad8611, rad425, rad460, rad671, rad660, rad661, rad561, muv69, muv69r, drezina, elektraren];
||||||| merged common ancestors
<<<<<<<<< Temporary merge branch 1
export const RUSNE = [rad350, rad363, rad362, rad163, rad162, rad263, rad361, rad754, rad750, rad753, rad757, rad756, rad749, rad751, rad752, rad742, rad7426, rad735, rad736, rad730, rad731, rad710, rad720, rad721, rad770, rad771, rad781, rad381, rad383, ...rady193, rad240, rad230, rad181, rad183, rad130, rad140, rad131, rad110, rad210, rad810, rad811, rad812, rad813, rad8131, rad840, rad850, rad861, rad8611, rad460, rad671, rad660, rad661, rad561, muv69, muv69r, drezina, elektraren];
||||||||| merged common ancestors
export const RUSNE = [rad350, rad363, rad362, rad163, rad162, rad263, rad361, rad754, rad750, rad753, rad757, rad756, rad749, rad751, rad752, rad742, rad7426, rad735, rad736, rad730, rad731, rad710, rad720, rad721, rad770, rad771, rad781, rad381, rad383, ...rady193, rad240, rad230, rad181, rad183, rad130, rad140, rad131, rad110, rad210, rad810, rad811, rad812, rad813, rad8131, rad840, rad850, rad861, rad8611, rad460, rad671, rad660, rad661, rad561, muv69, muv69r];
=========
export const RUSNE = [rad350, rad363, rad362, rad163, rad162, rad263, rad361, rad754, rad750, rad753, rad757, rad756, rad749, rad751, rad752, rad742, rad7426, rad735, rad736, rad730, rad731, rad710, rad720, rad721, rad770, rad771, rad781, rad381, rad383, ...rady193, rad240, rad230, rad181, rad183, rad130, rad140, rad131, rad110, rad210, rad810, rad811, rad812, rad813, rad8131, rad840, rad850, rad861, rad8611, rad425, rad460, rad671, rad660, rad661, rad561, muv69, muv69r];
>>>>>>>>> Temporary merge branch 2
=======
export const RUSNE = [rad350, rad363, rad362, rad163, rad162, rad263, rad361, rad754, rad750, rad753, rad757, rad756, rad749, rad751, rad752, rad742, rad7426, rad735, rad736, rad730, rad731, rad710, rad720, rad721, rad770, rad771, rad781, rad381, rad383, ...rady193, rad240, rad230, rad181, rad183, rad130, rad140, rad131, rad110, rad210, rad810, rad811, rad812, rad813, rad8131, rad840, rad850, rad861, rad8611, rad425, rad495, rad460, rad671, rad660, rad661, rad561, muv69, muv69r, drezina, elektraren];
>>>>>>> origin/claude/project-thread-6aqfpw

for (const r of RUSNE) { const e = r.exterier, i = r.interier; r.exterier = function (...a) { const L = vonkuStierace(r.id, e.apply(r, a)); L.body.userData.typ = r.id; L.body.userData.kod = (this && this.id) || r.id; /* vlastný kus, napr. 350q1a */ return L; }; r.interier = (...a) => Object.assign(i.apply(r, a), { typStier: r.id }); }

import { rozloz, odvodRusen } from '../../moje.js';
/** rušeň podľa čísla radu alebo podľa kódu vlastného vozidla (350q1a) */
export function najdiRusen(id) { const r = RUSNE.find((q) => q.id === id); if (r) return r; const k = rozloz(id), z = k && RUSNE.find((q) => q.id === k.typ); return z ? odvodRusen(z, id) : undefined; }
