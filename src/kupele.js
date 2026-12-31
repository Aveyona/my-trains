// Kúpele Korytnica v Mojom biznise: karta kúpeľov a vlaky s vodou a s hosťami, ktoré majiteľ nájde v ponuke misií na oboch koncoch Korytničky. Kúpu a zárobok počíta server (includes/korytnica-kupele.php).
import { suma, odhad } from './misie.js';
import { typ as zakTyp } from './moje.js';
import { majiteliaHtml } from './majitelia.js';
import { cislaHtml, navrat, dni } from './biznis-opis.js';

const KUPELE = 'Korytnica kúpele', RK = 'Ružomberok, Korytnička', cfg = () => (window.MYTN_CONFIG || {}).korytnica || {}, vl = (n) => `${n} ${n === 1 ? 'vlak' : n > 1 && n < 5 ? 'vlaky' : 'vlakov'}`;
/** po kúpe a predaji: zámok trate a misií platí hneď, bez nového načítania hry */
export function nastavKupele(k) { if (k) (window.MYTN_CONFIG || (window.MYTN_CONFIG = {})).korytnica = { ...cfg(), ...k }; }

/** vlak kúpeľov do ponuky misií; o = { typ, z = názov začiatku, C = ciele(), meno(stanica), mam = rušne }; bez kúpeľov alebo rušňa Korytničky nič */
export function kupeleVlaky(o) {
  const voda = o.typ === 'nakladny' && o.z === KUPELE; if (!cfg().ma || !(voda || (o.typ === 'osobny' && o.z === RK))) return [];
  const c = o.C.find((q) => o.meno(q.ciel) === (voda ? RK : KUPELE)), rus = o.mam.find((r) => zakTyp(r) === 't47') || o.mam.find((r) => zakTyp(r) === 'u37'); if (!c || !rus) return [];
  return [voda ? { druh: 'naklad', ...c, rus, co: 'minerálna voda', pevne: 1, voz: Array(4).fill('KOZ'), od: odhad('naklad', c.d), pr: { nazov: 'Minerálna voda z tvojich kúpeľov', t: 'Bedne s minerálnou vodou sú naložené. Dovez ich do Ružomberka, kúpele ti za vlak zaplatia.' } }
    : { druh: 'osobak', ...c, rus, voz: Array(3).fill(zakTyp(rus) === 't47' ? 'KBA' : 'KOB'), od: odhad('osobak', c.d), pr: { nazov: 'Hostia do tvojich kúpeľov', t: 'Kúpeľní hostia čakajú v Ružomberku. Odvez ich až do kúpeľov, za vlak ti zaplatia.' } }];
}

/** karta na mape: [názov, text, tlačidlá]; b = Biznis */
export function kartaKupele(b, id) {
  const N = b.K, k = N.p.find((q) => q.id === id), { esc } = b.h; if (!k) return [id, '']; const nas = (N.nasob || 100) / 100, maj = majiteliaHtml(k.v, esc);
  const zi = b.zivy(`Keď sa v tvojom vlaku vezie iný hráč, za vodu dostaneš ${suma(N.voda * nas)} a za hostí ${suma(N.hostia * nas)}.`), den = suma((N.voda + N.hostia) * N.denne * nas);
  const ako = `<h4>Ako kúpele zarábajú</h4><ul><li>Vlak s minerálnou vodou z kúpeľov do Ružomberka: ${suma(N.voda)}.</li><li>Vlak s hosťami z Ružomberka do kúpeľov: ${suma(N.hostia)}.</li></ul><p>Zarábajú len tvoje jazdy po celej trati, z každého druhu najviac ${vl(N.denne)} denne. S iným hráčom vo vlaku je to najviac ${den} za deň.</p>`;
  const kde = `<h4>Kde vlaky nájdeš</h4><p>V hlavnom menu zvoľ Hrať online. Vodu ponúka stanica ${esc(N.z)} medzi nákladnými vlakmi, hostí stanica ${esc(N.c)} medzi osobnými. Odmenu za jazdu dostaneš navyše.</p>`;
  const naj = (N.voda + N.hostia) * N.denne, cis = cislaHtml([k.ja ? ['Doteraz zarobili', suma(k.zar)] : ['Cena', suma(k.cena)], ['Vlak s vodou', suma(N.voda)], ['Vlak s hosťami', suma(N.hostia)], ['Najviac za deň', suma(naj), nas > 1 ? `s iným hráčom vo vlaku ${den}` : ''], k.ja ? navrat(b.zar('kupele', id)) : naj > 0 && ['Cena sa vráti', `najskôr o ${dni(Math.ceil(k.cena / naj))}`, 'len z tvojich jázd']]);
  if (k.ja) return [k.n, `<p><b>Kúpele sú tvoje.</b> ${N.zap ? `Dnes zarobila voda ${k.dnes.voda} z ${N.denne} vlakov a hostia ${k.dnes.hostia} z ${N.denne}.` : 'Korytnička teraz nejazdí, kúpele ti ostávajú.'}</p>${cis}${maj}${zi}${ako}${kde}<p>Po predaji sa trať zatvorí. Splnené misie aj rušne ti ostanú.</p>`, `<button type="button" data-a="bpredaj">Predať kúpele za ${suma(k.vykup)}</button>`];
  return [k.n, `<h4>Čo robia</h4><p>Kúpele v doline medzi Nízkymi Tatrami a Veľkou Fatrou s vlastnou úzkou železnicou z Ružomberka, Korytničkou.</p>${cis}${maj}`, `${b.kup(k.cena, 'Kúpiť kúpele', N.zap)}${b.treba(k.cena)}<h4>Čo kúpou získaš</h4><ul><li>jazdu po Korytničke</li><li>parný rušeň U 37.006</li><li>štyri historické misie, za všetky dostaneš motorový rušeň T 47.020</li></ul>${ako}${zi}<p>Kúpiť si ich môže každý hráč, zárobok sa s nikým nedelí. Pri predaji sa vráti ${N.vykup} % ceny.</p>`];
}
