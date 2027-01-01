import { najdiRogalo, udaje } from './rogala.js';
// Hangár ako samostatný súbor assets/planes-hangar.js: načíta sa až pri otvorení hangára alebo pri lete s vlastným rogalom (src/planes/vstup.js). Three.js berie od enginu.
import { Hangar } from './hangar.js';
import { RogaloLet, TrikeLet } from './rogalo3d.js';
import { padakStroj } from '../padak-model.js';
import { letPadak } from '../padak-let.js';
import { Padak3D } from './padak3d.js';
import { VetronLet } from './vetron3d.js';
import { LietadloLet } from './lietadlo3d.js';
import { VrtulnikLet } from './vrtulnik3d.js';
import { nastavZnacky } from '../vlastne-znacky.js';
const CFG = window.MYTN_CONFIG || {}; nastavZnacky((CFG.vzhladUrl || '').replace(/vzhlad(?=$|[?&])/, 'znacka/'), () => (CFG.hrac && CFG.hrac.nonce) || '');
/* padák: padak(moje) vráti záznam pre MYTN_HRA.rogalo() = { padak, id, n, letove, model, let }; moje = { id, d, op } z Hangára, bez neho školský padák */
window.MYPL_HANGAR = { Hangar, RogaloLet, TrikeLet, Padak3D, LETY: { vetron: VetronLet, lietadlo: LietadloLet, vrtulnik: VrtulnikLet }, padak: (moje) => { const s = padakStroj(moje), r = moje && najdiRogalo(moje.id), u = r && udaje(r, moje.d); return { ...s, ...(u && u.klz !== r.klz ? { letove: { ...s.letove, klz: u.klz, kles: +(s.letove.kles * r.klz / u.klz).toFixed(3) } } : {}), let: letPadak }; } };
