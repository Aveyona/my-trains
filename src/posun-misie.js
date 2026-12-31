// Posunové misie s pevným plánom: presné koľaje, vozne a kroky. Navigátor, výhybky a pokyny robí src/posun.js, odmenu a čas stráži server (includes/pila.php, MYTN_PILA_POSUN).
/** limit = sekundy od začiatku; sady: e = koľaj, voz = vozne, p = prázdne; kroky ako v src/posun.js, z = koniec koľaje, z ktorého má rušeň prísť, aby ostal na správnej strane vozňov */
export const POSUN_MISIE = {
  // píla Rettenmeier v Liptovskom Hrádku: vlečka sa delí na 15609 (pri sklade dreva, tu sa nakladá) a krátku 15608, 15605 je odstavná koľaj pri nej
  hpil3: {
    st: 'Liptovský Hrádok', nazov: 'Ranný posun na píle', t: 'Prázdne vozne daj k nakladaniu a naložené priprav na odvoz, kým sa začne ranná zmena.', limit: 1500,
    sady: [{ e: 15605, voz: Array(5).fill('ES'), p: 1 }, { e: 15608, voz: Array(5).fill('ES') }],
    kroky: [{ vezmi: 15605, z: 0 }, { odstav: 15609, n: 5 }, { vezmi: 15608 }, { odstav: 15605, n: 5 }],
  },
};
