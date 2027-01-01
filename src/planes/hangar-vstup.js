// Hangár ako samostatný súbor assets/planes-hangar.js: načíta sa až pri otvorení hangára alebo pri lete s vlastným rogalom (src/planes/vstup.js). Three.js berie od enginu.
import { Hangar } from './hangar.js';
import { RogaloLet } from './rogalo3d.js';
import { padakStroj } from '../padak-model.js';
import { letPadak } from '../padak-let.js';
import { nastavZnacky } from '../vlastne-znacky.js';
const CFG = window.MYTN_CONFIG || {}; nastavZnacky((CFG.vzhladUrl || '').replace(/vzhlad(?=$|[?&])/, 'znacka/'), () => (CFG.hrac && CFG.hrac.nonce) || '');
window.MYPL_HANGAR = { Hangar, RogaloLet, padak: () => ({ ...padakStroj(), let: letPadak }) };
