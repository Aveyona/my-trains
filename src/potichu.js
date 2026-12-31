// Tichá jazda rušňa bez svetiel v misii Rušeň, ktorý nikto nevidel (data/misie-depa-trencin.json). Pridáva sa k misiám vysielačky (src/radio-misie.js).
/** najvyššia rýchlosť, dĺžka úseku v metroch a koľko sekúnd so svetlami ešte nikto nezbadá */
export const TICHO = { v: 30, dl: 700, sv: 10 };
const m0 = (d) => Math.max(0, Math.round(d / 10) * 10);
export function pridajPotichu(P) {
  P.z_potichu = function () { const d = Math.max(400, this.od), b = this.h.trat.bod(d); return b && { ...b, d, hk: 0, sv: 0, t: `O ${m0(d)} m sa začínajú domy a niekto tam donáša. Zhasnite svetlá, netrúbte a ${TICHO.dl} m choďte najviac ${TICHO.v} km/h.` }; };
  P.k_potichu = function (s, dt, v, d) {
    const { S } = this.h, kmh = v * 3.6; s.svetlo = S.light ? 1 : 0;
    if (d > 0) { s.txt = `Domy sú o ${m0(d)} m. Spomaľ na ${TICHO.v} km/h.`; return; } s.pod = Math.min(1, -d / TICHO.dl);
    if (this.rychlo(s, dt, TICHO.v, `Išiel si rýchlejšie ako ${TICHO.v} km/h. Rušeň bolo počuť až na stanicu.`)) return;
    if (S.light && (s.sv += dt) > TICHO.sv) return this.hotovo(false, 'Svetlá rušňa bolo vidieť cez celé mesto.');
    if (s.zahukal && !this.priecestie() && ++s.hk > 1) return this.hotovo(false, 'Trúbil si. Teraz o rušni vie už každý.');
    s.txt = kmh > TICHO.v + 4 ? `Spomaľ na ${TICHO.v} km/h!` : s.hk ? 'Raz si zatrúbil. Druhý raz by ťa prezradil.' : `Tichá jazda, ešte ${m0(TICHO.dl + d)} m.`;
    if (d < -TICHO.dl) this.hotovo(true, 'V oknách ostala tma, nikto si rušeň nevšimol. Svetlá si môžeš znova zapnúť.');
  };
}
