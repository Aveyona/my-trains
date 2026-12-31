// Rušeň, ktorý ide dlhšie rýchlejšie, než sám smie (spec.vmax), sa rýchlejšie opotrebuje. Trestné body za to nie sú, tie sú len za rýchlosť trate.
// Hra pošle kilometre navyše (karta.js, op.r), pripočíta ich includes/opotrebenie.php len podvozku a motoru rušňa.
/** o koľko km/h smie rušeň krátko aj dlho prekročiť; po koľkých sekundách príde upozornenie a po koľkých sa začne opotrebúvať */
export const REZERVA = 5, UPOZORNI = 5, ZACNI = 15, NAJVIAC = 9;
/** koľko kilometrov opotrebenia pribudne za jeden prejdený: o 10 % nad = 2, o 45 % a viac = 9 (spolu desaťkrát rýchlejšie) */
export const navyse = (kmh, vmax) => (vmax > 0 && kmh > vmax + REZERVA ? Math.min(NAJVIAC, 20 * (kmh / vmax - 1)) : 0);
const cis = (n) => (n < 10 ? n.toFixed(1).replace('.', ',') : String(Math.round(n)));
export class Pretah {
  /** toast(text, trieda) */
  constructor(toast) { this.toast = toast || (() => {}); this.nova(); }
  nova() { this.t = 0; this.x = 0; this.km = 0; this.var = 0; }
  /** d = prejdené metre, vmax = 0, keď sa rýchlosť rušňa neráta; vráti kilometre opotrebenia navyše */
  krok(dt, d, kmh, vmax) {
    if (!vmax) { this.nova(); return 0; } const n = navyse(kmh, vmax);
    if (!n) { if (this.t && kmh <= vmax + 1) { this.t = Math.max(0, this.t - dt); if (!this.t) this.koniec(); } return 0; } // pri rýchlosti okolo hranice sa upozornenie neopakuje
    this.t = Math.min(ZACNI + 10, this.t + dt);
    if (!this.var && this.t >= UPOZORNI) { this.var = 1; this.toast(`Tento rušeň smie ísť najviac ${vmax} km/h. Pribrzdi, inak sa bude rýchlo opotrebúvať.`, 'bad'); }
    if (this.t < ZACNI) return 0;
    if (this.var < 2) { this.var = 2; this.toast(`Ideš rýchlejšie, než rušeň smie. Opotrebúva sa ${Math.round(1 + n)}-krát rýchlejšie, pribrzdi na ${vmax} km/h.`, 'bad'); }
    const km = Math.max(0, d) / 1000; this.km += km; this.x += km * n; return km * n;
  }
  koniec() { if (this.x > 0.5) this.toast(`Rušeň ide znova bezpečne. Za ${cis(this.km)} km nad jeho rýchlosť sa opotreboval ako za ${cis(this.km + this.x)} km.`); this.nova(); }
}
