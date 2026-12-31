// Posunové misie s pevným plánom: presné koľaje, vozne a kroky. Navigátor, výhybky a pokyny robí src/posun.js, odmenu a čas stráži server (includes/pila.php, MYTN_PILA_POSUN).
/** limit = sekundy od začiatku; sady: e = koľaj, voz = vozne, p = prázdne; kroky ako v src/posun.js, z = koniec koľaje, z ktorého má rušeň prísť, aby ostal na správnej strane vozňov */
export const POSUN_MISIE = {
  // píla Rettenmeier v Liptovskom Hrádku: vlečka sa delí na 15609 (pri sklade dreva, tu sa nakladá) a krátku 15608, 15605 je odstavná koľaj pri nej
  hpil3: {
    st: 'Liptovský Hrádok', nazov: 'Ranný posun na píle', t: 'Prázdne vozne daj k nakladaniu a naložené priprav na odvoz, kým sa začne ranná zmena.', limit: 1500,
    sady: [{ e: 15605, voz: Array(5).fill('ES'), p: 1 }, { e: 15608, voz: Array(5).fill('ES') }],
    kroky: [{ vezmi: 15605, z: 0 }, { odstav: 15609, n: 5 }, { vezmi: 15608 }, { odstav: 15605, n: 5 }],
  },
  // vápenka Varín: osem vozňov na 11734, v jednom je špión. Vozne sa delia na polovice, kroky po každom delení pridáva src/stopy.js; 11733 je koľaj pri rampe
  hvar1: {
    st: 'Varín', nazov: 'Biele stopy', t: 'V jednom z ôsmich vozňov je špión so vzorkami z vápenky. Rozdeľ vozne na polovice a hľadaj biele stopy, kým neostane jediný.', limit: 1200, voz: 8,
    tx: ['Do odchodu vozňov', 'Stihol si to pred odchodom vozňov', 'Vozne už mali odísť'],
    sady: [{ e: 11734, voz: ['GBQ', 'HBI', 'GBQ', 'HBI', 'GBQ', 'HBI', 'GBQ', 'HBI'] }],
    volne: [11725, 11724, 11743], kroky: [{ vezmi: 11734 }, { odstav: 11734, n: 4, roz: 1 }],
    skuska: [{ vezmi: 11734 }, { odstav: 11725, n: 4 }, { odstav: 11724, n: 2 }, { odstav: 11743, n: 1 }, { odstav: 11733, n: 1 }],
  },
};
