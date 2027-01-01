// Ďalšie druhy strojov v Hangári popri rogalách: padákové klzáky (neskôr vetrone, lietadlá, vrtuľníky). Bez Three.js.
// Záznamy strojov pridá do spoločného zoznamu ROGALA, históriu a výrobcov k rogalám, takže obchod, kúpa, farby a opotrebenie fungujú rovnako. Modely do haly sú v src/planes/hangar.js (MODELY).
// Stroj sa sem pridáva, až keď sa s ním dá naozaj letieť. Na serveri musí mať riadok v MYPL_HG_ROGALA a MYPL_HG_FARBY (includes/planes-hangar.php).
import { ROGALA } from './rogala.js';
import { HIST, VYROBCA } from './rogala-historia.js';
import { PADAKY, PLOCHY_P, HIST_P, VYROBCA_P } from './padaky.js';

const c = (n, d = 0) => n.toLocaleString('sk-SK', { maximumFractionDigits: d });
/** druh → { n názov skupiny, jeden, zona v hale, plochy farieb, casti = názvy opotrebovaných častí a opráv, udaje(r) = riadky [názov, hodnota, kľúč odhadu], veta } */
export const DRUHY = {
  padak: { n: 'Padáky', jeden: 'padák', zona: 'padak', plochy: PLOCHY_P, casti: [['Plachta', 'Opraviť plachtu'], ['Šnúry', 'Vymeniť šnúry'], ['Popruhy', 'Vymeniť popruhy'], ['Sedačka a karabíny', 'Opraviť sedačku'], ['Čistota', 'Vyčistiť'], ['Kontrola', 'Urobiť kontrolu']],
    udaje: (r) => [['Osvedčenie', r.osv], ['Rozpätie', c(r.roz, 2) + ' m', 'roz'], ['Plocha', c(r.plo, 1) + ' m²', 'plo'], ['Počet komôr', r.kom, 'kom'], ['Štíhlosť', c(r.stih, 2), 'stih'], ['Hmotnosť padáka', c(r.kg, 2) + ' kg', 'kg'], ['Vzletová hmotnosť', r.pilot + ' kg', 'pilot'], ['Najmenšia rýchlosť', r.pad + ' km/h', 'pad'], ['Bežná rýchlosť', r.let + ' km/h', 'let'], ['Najvyššia rýchlosť', r.vne + ' km/h', 'vne'], ['Kĺzavosť', c(r.klz, 1) + ' : 1', 'klz'], ['Najmenšie klesanie', c(r.kles, 2) + ' m/s', 'kles']].filter((x) => x[1] !== undefined && x[1] !== ''),
    veta: 'Štartuješ z kopca s plachtou nad hlavou. Zatáčaš brzdami, rýchlosť pridáva speed.' },
};
export const druhStroja = (r) => (r && DRUHY[r.druh]) || null;
for (const r of PADAKY) if (!ROGALA.includes(r)) ROGALA.push(r);
Object.assign(HIST, HIST_P); for (const k in VYROBCA_P) VYROBCA[k] = { kde: VYROBCA_P[k].web || '', t: [], ...VYROBCA_P[k] };
