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
import { topolcany } from './topolcany.js';
import { komarno } from './komarno.js';
import { filakovo } from './filakovo.js';
import { roznava } from './roznava.js';
import { kuty } from './kuty.js';
import { dnv } from './dnv.js';
import { galanta } from './galanta.js';
import { ttepla } from './ttepla.js';
import { kremnica } from './kremnica.js';
import { stiavnica } from './stiavnica.js';
import { tlomnica } from './tlomnica.js';
import { trebisov } from './trebisov.js';
import { lipany } from './lipany.js';
import { sabinov } from './sabinov.js';
import { handlova } from './handlova.js';
import { sered } from './sered.js';
import { senica } from './senica.js';
import { skalica } from './skalica.js';
import { dkubin } from './dkubin.js';
import { spotok } from './spotok.js';
import { gelnica } from './gelnica.js';
import { kozelnik } from './kozelnik.js';
import { ziar } from './ziar.js';
import { krupina } from './krupina.js';
import { surany } from './surany.js';
import { zmoravce } from './zmoravce.js';
import { myjava } from './myjava.js';
import { dstreda } from './dstreda.js';
import { malacky } from './malacky.js';
import { nmesto } from './nmesto.js';
import { plesivec } from './plesivec.js';
import { nzamky } from './nzamky.js';
import { leopoldov } from './leopoldov.js';
import { piestany } from './piestany.js';
import { pbystrica } from './pbystrica.js';
import { cadca } from './cadca.js';
import { prievidza } from './prievidza.js';
import { lucenec } from './lucenec.js';
import { humenne } from './humenne.js';
import { michalovce } from './michalovce.js';
import { nitra } from './nitra.js';
import { pezinok } from './pezinok.js';
import { brezno } from './brezno.js';
import { levice } from './levice.js';
import { vranov } from './vranov.js';
import { plavec } from './plavec.js';
import { medzilaborce } from './medzilaborce.js';
import { snina } from './snina.js';
import { banm } from './banm.js';
import { hdubrava } from './hdubrava.js';
import { podbrezova } from './podbrezova.js';
import { cierna } from './cierna.js';
import { rsobota } from './rsobota.js';
import { moldava } from './moldava.js';

export const PREDLOHY = { 'Liptovské Vlachy': vlachy, 'Liptovská Teplá': tepla, 'Lisková zastávka': liskova, 'Ružomberok': ruzomberok, 'Liptovský Mikuláš': mikulas, 'Výhybňa Paludza': paludza,
  'Okoličné': okolicne, 'Podtureň': podturen, 'Liptovský Hrádok': hradok, 'Kráľova Lehota': lehota, 'Východná': vychodna, 'Štrba': strba, 'Svit': svit,
  'Poprad-Tatry': poprad, 'Vydrník': vydrnik, 'Spišská Nová Ves': snv, 'Markušovce': markusovce, 'Spišské Vlachy': spvlachy, 'Krompachy': krompachy, 'Margecany': margecany, 'Margecany zastávka': margecanyz, 'Kysak': kysak,
  'Kostoľany nad Hornádom': kostolany, 'Richnava': richnava, 'Olcnava': olcnava, 'Štrba zastávka': strbaz, 'Kraľovany': kralovany, 'Turany': turany, 'Sučany': sucany, 'Vrútky': vrutky, 'Kežmarok': kezmarok, 'Levoča': levoca, 'Spišské Podhradie': podhradie, 'Ľubochňa': lubochna, 'Košice': kosice,
  'Martin': martin, 'Trenčín': trencin, 'Púchov': puchov, 'Zvolen osobná stanica': zvolen, 'Banská Bystrica': bystrica, 'Prešov': presov, 'Trnava': trnava, 'Žilina osobná stanica': zilina, 'Bratislava hlavná stanica': blava,
  'Topoľčany': topolcany, 'Komárno': komarno, 'Fiľakovo': filakovo, 'Rožňava': roznava, 'Kúty': kuty, 'Devínska Nová Ves': dnv, 'Galanta': galanta, 'Trenčianska Teplá': ttepla, 'Kremnica': kremnica, 'Banská Štiavnica': stiavnica, 'Tatranská Lomnica': tlomnica, 'Trebišov': trebisov, 'Lipany': lipany, 'Sabinov': sabinov, 'Handlová': handlova, 'Sereď': sered, 'Senica': senica, 'Skalica na Slovensku': skalica, 'Dolný Kubín': dkubin, 'Studený Potok': spotok, 'Gelnica': gelnica, 'Kozelník': kozelnik, 'Žiar nad Hronom': ziar, 'Krupina': krupina, 'Šurany': surany, 'Zlaté Moravce': zmoravce, 'Myjava': myjava, 'Dunajská Streda': dstreda, 'Malacky': malacky, 'Nové Mesto nad Váhom': nmesto, 'Plešivec': plesivec,
  'Nové Zámky': nzamky, 'Leopoldov': leopoldov, 'Piešťany': piestany, 'Považská Bystrica': pbystrica, 'Čadca': cadca, 'Prievidza': prievidza, 'Lučenec': lucenec, 'Humenné': humenne, 'Michalovce': michalovce, 'Nitra': nitra, 'Pezinok': pezinok, 'Brezno': brezno, 'Levice': levice,
  'Vranov nad Topľou': vranov, 'Plaveč': plavec, 'Medzilaborce': medzilaborce, 'Snina': snina, 'Bratislava-Nové Mesto': banm, 'Hronská Dúbrava': hdubrava, 'Podbrezová': podbrezova, 'Čierna nad Tisou': cierna, 'Rimavská Sobota': rsobota, 'Moldava nad Bodvou': moldava };
