// Stav vozidla: ktoré časti sa opotrebúvajú, ako sa volá ich oprava a koľko stojí. Poradie je rovnaké ako na serveri (includes/opotrebenie.php).
export const CASTI = [['Podvozok a kolesá', 'Vymeniť podvozok'], ['Brzdy', 'Opraviť brzdy'], ['Motor', 'Opraviť motor'], ['Elektrina', 'Opraviť elektrinu'], ['Náter', 'Nový náter'], ['Čistota', 'Umyť'], ['Kontrola', 'Urobiť kontrolu'], ['Po zrážke', 'Vyčistiť po zrážke'], ['Čelné sklo', 'Vymeniť sklo'], ['', ''], ['Predok a pluh', 'Vyrovnať predok']];
/** od akého opotrebenia (stotiny percenta) sa v náročnej misii môže časť pokaziť; novšie a opravené vozidlo sa nepokazí nikdy */
export const PORUCHA_OD = 2000;
/** technické časti vlaku od najhoršej: { kod, rusen, cast 0–3, n = názov, p = opotrebenie v % }. K = kódy vlaku, prvý je rušeň; stav(kód) = opotrebenie() z moje.js. Pri vozňoch sa ráta podvozok a brzdy. */
export const castiVlaku = (K, stav) => K.flatMap((kod, i) => (i ? [0, 1] : [0, 1, 2, 3]).map((cast) => ({ kod, rusen: !i, cast, n: CASTI[cast][0], p: (stav(kod)[cast] || 0) / 100 }))).sort((a, b) => b.p - a.p);
/** najhoršia časť rušňa a vozňov alebo null, keď vlak nie je */
export const najhorsiaCast = (K, stav) => castiVlaku(K, stav)[0] || null;
/** šanca 0–1, že sa v jednej náročnej misii niečo pokazí: do 20 % opotrebenia nulová, pri 60 % 1 zo 6, pri úplnom opotrebení 1 z 3 */
export const riziko = (p) => Math.max(0, Math.min(1, (p * 100 - PORUCHA_OD) / (1e4 - PORUCHA_OD))) / 3;
export const KONTROLA = 6, ZNECIST = 7, SKLO = 8, KRV = 9, PREDOK = 10;
export const ZLAVA = 0.5, pol = (e) => (e ? Math.max(1, Math.round(e * ZLAVA)) : 0);
/** cena opravy vozidla v depe pri stanici, rovnako zaokrúhlená ako na serveri */
export const lacnejsie = (v, i) => (i === undefined ? (v.casti || []).reduce((a, e) => a + pol(e), 0) : pol((v.casti || [])[i]));
/** technické opotrebenie v percentách: podvozok, brzdy, motor, elektrina, náter */
export const najviac = (v) => Math.round(Math.max(0, ...(v.op || []).slice(0, 5)) / 100);
/** oplatí sa časť ponúkať samostatne: aspoň desatina opotrebenia alebo stopy po zrážke */
export const ponuka = (v, i) => (v.casti || [])[i] > 0 && (i >= ZNECIST || v.op[i] >= 1000);
/** čo vozidlo práve potrebuje, jednou vetou alebo '' */
export function treba(v) { const o = v.op || [], T = []; if (o[ZNECIST] > 0) T.push('čistenie po zrážke'); if (o[SKLO] > 0) T.push('nové sklo'); if (o[PREDOK] > 0) T.push('vyrovnať predok'); if (o[KONTROLA] >= 1e4) T.push('kontrolu'); if (najviac(v) >= 70) T.push('opravu'); if (o[5] >= 8000) T.push('umytie'); return T.join(', '); }
