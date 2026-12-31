// Poloha druhého hráča, ktorú vidí vodič: [0 sedí | 1 chodí po vlaku | 2 je vonku, x, z v súradniciach vlaku, natočenie, čo robí, nesie náklad]. Posiela sa so spojením (src/kamarat.js, includes/vezie.php) a vodičovi príde v stave dvojice ako hr.
const POZY = ['', 'praca', 'klaci', 'tlaci', 'zapisuje', 'hlada', 'mava'];
/** číslo práce do správy */
export const pozaDo = (p) => Math.max(0, POZY.indexOf(p));
export const pozaZ = (n) => POZY[n] || '';
