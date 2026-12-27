// Stav vozidla: ktoré časti sa opotrebúvajú, ako sa volá ich oprava a koľko stojí. Poradie je rovnaké ako na serveri (includes/opotrebenie.php).
export const CASTI = [['Podvozok a kolesá', 'Vymeniť podvozok'], ['Brzdy', 'Opraviť brzdy'], ['Motor', 'Opraviť motor'], ['Elektrina', 'Opraviť elektrinu'], ['Náter', 'Nový náter'], ['Čistota', 'Umyť'], ['Kontrola', 'Urobiť kontrolu'], ['Po zrážke', 'Vyčistiť po zrážke'], ['Čelné sklo', 'Vymeniť sklo'], ['', ''], ['Predok a pluh', 'Vyrovnať predok']];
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
