// Ktoré stanice majú misie a aké: jeden zoznam pre Mapu vlakov aj Môj biznis. Zostavuje ho server (includes/misie-stanic.php), sú v ňom len misie, ktoré sa dajú spustiť.
let L = (typeof window !== 'undefined' && window.MYTN_CONFIG && window.MYTN_CONFIG.misieStanic) || [];

/** [{ st: názov stanice, id, n: názov, t: jedna veta, hraci: 1 | 2, eur: [od, do] | null, pod: podmienka slovami, ok: smie ju hrať tento hráč, druh: 'praca' | 'pribeh' | 'posun' | 'ina', kde: kde ju spustí, hl: 1 = misia stanice s podielmi }] */
export const misieStanic = () => L;
/** nový zoznam zo servera, napríklad po kúpe podielu */
export const nastavMisieStanic = (n) => { if (Array.isArray(n)) L = n; };
// Ktoré stanice majú misie a aké: jeden zoznam pre Mapu vlakov aj Môj biznis. Zostavuje ho server (includes/misie-stanic.php), sú v ňom len misie, ktoré sa dajú spustiť.
let L = (typeof window !== 'undefined' && window.MYTN_CONFIG && window.MYTN_CONFIG.misieStanic) || [];

/** [{ st: názov stanice, id, n: názov, t: jedna veta, hraci: 1 | 2, eur: [od, do] | null, pod: podmienka slovami, ok: smie ju hrať tento hráč, druh: 'praca' | 'pribeh' | 'posun' | 'ina', kde: kde ju spustí, typ: 'zakladna' | 'specialna' (treba ju odomknúť), hl: 1 = zo skupiny misií stanice }] */
export const misieStanic = () => L;
/** špeciálna misia: treba ju odomknúť, hlavne podielom v stanici */
export const jeSpecialna = (m) => m.typ === 'specialna';
/** nový zoznam zo servera, napríklad po kúpe podielu */
export const nastavMisieStanic = (n) => { if (Array.isArray(n)) L = n; };
