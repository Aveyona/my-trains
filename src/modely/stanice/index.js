// Preddefinované stanice: presné modely budov podľa fotografií. Ostatné stanice kreslí world.js podľa pôdorysu z mapy.
// Nová stanica = súbor s modelom a riadok v PREDLOHY; kľúč je názov stanice presne ako v hre.
import { vlachy } from './vlachy.js';
import { tepla } from './tepla.js';
import { liskova } from './liskova.js';
import { ruzomberok } from './ruzomberok.js';
import { mikulas } from './mikulas.js';
import { paludza } from './paludza.js';

export const PREDLOHY = { 'Liptovské Vlachy': vlachy, 'Liptovská Teplá': tepla, 'Lisková zastávka': liskova, 'Ružomberok': ruzomberok, 'Liptovský Mikuláš': mikulas, 'Výhybňa Paludza': paludza };
