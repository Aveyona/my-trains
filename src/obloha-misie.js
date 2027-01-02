// Obloha misie (hodina a počasie) pre druhého hráča. Vodič ju posiela v údajoch o vlaku ako jedno číslo obm, lebo druhý hráč misiu sám rozbehnutú nemá.
// obm = počasie * 10000 + hodina * 100 + 1, bez hodiny počasie * 10000, 0 = misia oblohu neurčuje. Rozsah stráži includes/online.php.
const POC = ['', 'jasno', 'zamracene', 'dazd', 'sneh', 'hmla', 'burka', 'oblacno'];
export const oblohaVon = (hod, poc) => Math.max(0, POC.indexOf(poc || '')) * 10000 + (hod === null || hod === undefined ? 0 : Math.round((((hod % 24) + 24) % 24) * 100) + 1);
/** [hodina alebo null, počasie] */
export const oblohaZo = (n) => { const z = (n || 0) % 10000; return [z ? (z - 1) / 100 : null, POC[Math.floor((n || 0) / 10000)] || '']; };
