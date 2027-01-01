// Ďalšie druhy strojov v Hangári popri rogalách: padákové klzáky (neskôr vetrone, lietadlá, vrtuľníky). Bez Three.js.
// Záznamy strojov pridá do spoločného zoznamu ROGALA, históriu a výrobcov k rogalám, takže obchod, kúpa, farby a opotrebenie fungujú rovnako. Modely do haly sú v src/planes/hangar.js (MODELY).
// Stroj sa sem pridáva, až keď sa s ním dá naozaj letieť. Na serveri musí mať riadok v MYPL_HG_ROGALA a MYPL_HG_FARBY (includes/planes-hangar.php).
import { ROGALA } from './rogala.js';
import { HIST, VYROBCA } from './rogala-historia.js';
import { PADAKY, PLOCHY_P, HIST_P, VYROBCA_P } from './padaky.js';
import { VETRONE, HIST_V, VYROBCA_V } from './vetrone.js';
import { LIETADLA, HIST_L, VYROBCA_L } from './lietadla.js';
import { VRTULNIKY, HIST_H, VYROBCA_H } from './vrtulniky.js';

const TRUP = [['trup', 'Trup'], ['kridlo', 'Krídlo'], ['pruh', 'Pruh'], ['prk', 'Doplnky'], ['kabina', 'Kabína']], CASTI_L = [['Poťah a krídlo', 'Opraviť poťah'], ['Podvozok', 'Opraviť podvozok'], ['Riadenie', 'Nastaviť riadenie'], ['Kabína a prístroje', 'Opraviť kabínu'], ['Čistota', 'Umyť'], ['Kontrola', 'Urobiť kontrolu']];
const c = (n, d = 0) => n.toLocaleString('sk-SK', { maximumFractionDigits: d });
/** druh → { n názov skupiny, jeden, zona v hale, plochy farieb, casti = názvy opotrebovaných častí a opráv, udaje(r) = riadky [názov, hodnota, kľúč odhadu], veta } */
export const DRUHY = {
  padak: { n: 'Padáky', jeden: 'padák', zona: 'padak', plochy: PLOCHY_P, casti: [['Plachta', 'Opraviť plachtu'], ['Šnúry', 'Vymeniť šnúry'], ['Popruhy', 'Vymeniť popruhy'], ['Sedačka a karabíny', 'Opraviť sedačku'], ['Čistota', 'Vyčistiť'], ['Kontrola', 'Urobiť kontrolu']],
    udaje: (r) => [['Osvedčenie', r.osv], ['Rozpätie', c(r.roz, 2) + ' m', 'roz'], ['Plocha', c(r.plo, 1) + ' m²', 'plo'], ['Počet komôr', r.kom, 'kom'], ['Štíhlosť', c(r.stih, 2), 'stih'], ['Hmotnosť padáka', c(r.kg, 2) + ' kg', 'kg'], ['Vzletová hmotnosť', r.pilot + ' kg', 'pilot'], ['Najmenšia rýchlosť', r.pad + ' km/h', 'pad'], ['Bežná rýchlosť', r.let + ' km/h', 'let'], ['Najvyššia rýchlosť', r.vne + ' km/h', 'vne'], ['Kĺzavosť', c(r.klz, 1) + ' : 1', 'klz'], ['Najmenšie klesanie', c(r.kles, 2) + ' m/s', 'kles']].filter((x) => x[1] !== undefined && x[1] !== ''),
    veta: 'Štartuješ z kopca s plachtou nad hlavou. Zatáčaš brzdami, rýchlosť pridáva speed.', vyska: 4.2, dalej: () => 1.8 },
  vetron: { n: 'Vetrone', jeden: 'vetroň', zona: 'klzak', plochy: TRUP, casti: CASTI_L, dalej: (r) => Math.max(1, r.roz / 9),
    udaje: (r) => [['Posádka', r.pilot], ['Rozpätie', c(r.roz, 2) + ' m', 'roz'], ['Dĺžka', c(r.dl, 2) + ' m', 'dl'], ['Plocha krídla', c(r.plo, 2) + ' m²', 'plo'], ['Prázdna hmotnosť', c(r.kg) + ' kg', 'kg'], ['Najvyššia vzletová', c(r.mtow) + ' kg', 'mtow'], ['Najmenšia rýchlosť', r.pad + ' km/h', 'pad'], ['Rýchlosť najlepšieho kĺzania', r.let + ' km/h', 'let'], ['Najvyššia dovolená', r.vne + ' km/h', 'vne'], ['Kĺzavosť', c(r.klz, 1) + ' : 1', 'klz'], ['Najmenšie klesanie', c(r.kles, 2) + ' m/s', 'kles'], ['Vzdušné brzdy', r.brzdy ? 'áno' : 'nie'], ['Klapky', r.klapky ? 'áno' : 'nie'], ['Podvozok', r.podvozok === 'zatahovaci' ? 'zaťahovací' : 'pevný']],
    veta: 'Nemá motor. Do výšky ho vytiahne vlečné lietadlo z letiska, ďalej letíš v stúpavých prúdoch.' },
  lietadlo: { n: 'Lietadlá', jeden: 'lietadlo', zona: 'lietadlo', plochy: TRUP, casti: CASTI_L.map((q, i) => (i === 2 ? ['Motor a vrtuľa', 'Opraviť motor'] : q)), dalej: (r) => Math.max(1, r.roz / 9),
    udaje: (r) => [['Posádka', r.pilot], ['Motor', r.mot], ['Výkon', c(r.hp) + ' koní', 'hp'], ['Rozpätie', c(r.roz, 2) + ' m', 'roz'], ['Dĺžka', c(r.dlz, 2) + ' m', 'dlz'], ['Prázdna hmotnosť', c(r.kg) + ' kg', 'kg'], ['Najvyššia vzletová', c(r.mtow) + ' kg', 'mtow'], ['Nádrž', c(r.nad) + ' l', 'nad'], ['Najmenšia rýchlosť', r.pad + ' km/h', 'pad'], ['Cestovná rýchlosť', r.let + ' km/h', 'let'], ['Najvyššia dovolená', r.vne + ' km/h', 'vne'], ['Stúpanie', c(r.sto, 1) + ' m/s', 'sto'], ['Dolet', c(r.dolet) + ' km', 'dolet'], ...(r.strop ? [['Dostup', c(r.strop) + ' m', 'strop']] : []), ['Klapky', r.klapky ? 'áno' : 'nie'], ['Podvozok', r.podvozok === 'zatahovaci' ? 'zaťahovací' : 'pevný']],
    veta: 'Vzlietaš z dráhy letiska. Plynom držíš rýchlosť a výšku, pri pristátí pomôžu klapky.' },
  vrtulnik: { n: 'Vrtuľníky', jeden: 'vrtuľník', zona: 'vrtulnik', plochy: [...TRUP, ['list', 'Listy rotora']], casti: [['Trup a poťah', 'Opraviť poťah'], ['Podvozok', 'Opraviť podvozok'], ['Rotor a motor', 'Opraviť rotor'], ['Kabína a prístroje', 'Opraviť kabínu'], ['Čistota', 'Umyť'], ['Kontrola', 'Urobiť kontrolu']], dalej: (r) => Math.max(1, r.dl / 8), vyska: 2.4,
    udaje: (r) => [['Posádka', r.pilot], ['Motor', (r.motory > 1 ? r.motory + ' × ' : '') + r.mot], ['Výkon', c(r.kw * (r.motory || 1)) + ' kW', 'kw'], ['Priemer rotora', c(r.roz, 2) + ' m', 'roz'], ['Listy rotora', r.listy], ['Dĺžka s rotorom', c(r.dl, 2) + ' m', 'dl'], ['Výška', c(r.vys, 2) + ' m', 'vys'], ['Prázdna hmotnosť', c(r.kg) + ' kg', 'kg'], ['Najvyššia vzletová', c(r.mtow) + ' kg', 'mtow'], ['Nádrž', c(r.nad) + ' l', 'nad'], ['Cestovná rýchlosť', r.let + ' km/h', 'let'], ['Najvyššia dovolená', r.vne + ' km/h', 'vne'], ['Stúpanie', c(r.sto, 1) + ' m/s', 'sto'], ['Dolet', c(r.dolet) + ' km', 'dolet'], ['Dostup', c(r.strop) + ' m', 'strop'], ['Podvozok', r.podvozok === 'lyziny' ? 'lyžiny' : 'kolesá']],
    veta: 'Vzlieta a pristáva kolmo, dráhu nepotrebuje. Vie visieť na mieste aj letieť bokom.' },
};
export const druhStroja = (r) => (r && DRUHY[r.druh]) || null;
/** výrobcovia majú v každom súbore vlastné skratky, preto dostanú predponu druhu */
for (const [L, Hi, Vy, p] of [[PADAKY, HIST_P, VYROBCA_P, ''], [VETRONE, HIST_V, VYROBCA_V, 'v_'], [LIETADLA, HIST_L, VYROBCA_L, 'l_'], [VRTULNIKY, HIST_H, VYROBCA_H, 'h_']]) {
  for (const r of L) if (!ROGALA.includes(r)) { r.vyr = p + r.vyr; r.odhad ||= []; if (!r.spec && ['Špeciálne', 'Historický'].includes(r.kat)) r.spec = 'Historický stroj'; ROGALA.push(r); }
  Object.assign(HIST, Hi); for (const k in Vy) VYROBCA[p + k] = { kde: Vy[k].web || '', t: [], ...Vy[k] };
}
/** letové údaje vetroňa, lietadla a vrtuľníka pre MYTN_HRA.stroj() (docs/engine.md), jednotky ako v zázname */
export const letoveS = (r) => ({ ...(r.kw && !r.hp ? { hp: Math.round(r.kw * (r.motory || 1) * 1.341) } : {}), ...Object.fromEntries(['pad', 'let', 'vne', 'sto', 'kles', 'klz', 'kg', 'mtow', 'hp', 'kw', 'klapky', 'podvozok', 'brzdy'].filter((k) => r[k] !== undefined).map((k) => [k, r[k]])) });
