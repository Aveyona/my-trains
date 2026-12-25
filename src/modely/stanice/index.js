// Preddefinované stanice: presné modely budov podľa fotografií. Ostatné stanice kreslí world.js podľa pôdorysu z mapy.
// Nová stanica = súbor s modelom a riadok v PREDLOHY; kľúč je názov stanice presne ako v hre.
import { vlachy } from './vlachy.js';
import { tepla } from './tepla.js';
import { liskova } from './liskova.js';
import { ruzomberok } from './ruzomberok.js';
import { mikulas } from './mikulas.js';
import { paludza } from './paludza.js';
import { okolicne } from './okolicne.js';
import { podturen } from './podturen.js';
import { hradok } from './hradok.js';
import { lehota } from './lehota.js';
import { vychodna } from './vychodna.js';
import { strba } from './strba.js';
import { svit } from './svit.js';
import { poprad } from './poprad.js';
import { vydrnik } from './vydrnik.js';
import { snv } from './snv.js';
import { markusovce } from './markusovce.js';
import { spvlachy } from './spvlachy.js';
import { krompachy } from './krompachy.js';
import { margecany } from './margecany.js';
import { margecanyz } from './margecanyz.js';
import { kysak } from './kysak.js';
import { kostolany } from './kostolany.js';
import { richnava } from './richnava.js';
import { olcnava } from './olcnava.js';
import { strbaz } from './strbaz.js';
import { kralovany } from './kralovany.js';
import { turany } from './turany.js';
import { sucany } from './sucany.js';
import { vrutky } from './vrutky.js';
import { kezmarok } from './kezmarok.js';
import { levoca } from './levoca.js';
import { podhradie } from './podhradie.js';
import { lubochna } from './lubochna.js';
import { kosice } from './kosice.js';
import { martin } from './martin.js';
import { trencin } from './trencin.js';
import { puchov } from './puchov.js';
import { zvolen } from './zvolen.js';
import { bystrica } from './bystrica.js';
import { presov } from './presov.js';
import { trnava } from './trnava.js';
import { zilina } from './zilina.js';
import { blava } from './blava.js';

export const PREDLOHY = { 'Liptovské Vlachy': vlachy, 'Liptovská Teplá': tepla, 'Lisková zastávka': liskova, 'Ružomberok': ruzomberok, 'Liptovský Mikuláš': mikulas, 'Výhybňa Paludza': paludza,
  'Okoličné': okolicne, 'Podtureň': podturen, 'Liptovský Hrádok': hradok, 'Kráľova Lehota': lehota, 'Východná': vychodna, 'Štrba': strba, 'Svit': svit,
  'Poprad-Tatry': poprad, 'Vydrník': vydrnik, 'Spišská Nová Ves': snv, 'Markušovce': markusovce, 'Spišské Vlachy': spvlachy, 'Krompachy': krompachy, 'Margecany': margecany, 'Margecany zastávka': margecanyz, 'Kysak': kysak,
  'Kostoľany nad Hornádom': kostolany, 'Richnava': richnava, 'Olcnava': olcnava, 'Štrba zastávka': strbaz, 'Kraľovany': kralovany, 'Turany': turany, 'Sučany': sucany, 'Vrútky': vrutky, 'Kežmarok': kezmarok, 'Levoča': levoca, 'Spišské Podhradie': podhradie, 'Ľubochňa': lubochna, 'Košice': kosice,
  'Martin': martin, 'Trenčín': trencin, 'Púchov': puchov, 'Zvolen osobná stanica': zvolen, 'Banská Bystrica': bystrica, 'Prešov': presov, 'Trnava': trnava, 'Žilina osobná stanica': zilina, 'Bratislava hlavná stanica': blava };
