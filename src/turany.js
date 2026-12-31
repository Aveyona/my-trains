// Misia Dym nad Drevinou (data/misie-turany.json): vo vozni tlejú piliny. Rýchla jazda ich rozdúchava, pomalá ich nechá vychladnúť.
/** teplota na začiatku a kritická (°C), rýchlosť, do ktorej piliny chladnú (km/h), dĺžka úseku (m) */
export const TEP = { od: 60, zle: 95, v: 50, dl: 3000 };
/** o koľko stupňov sa piliny zmenia za sekundu pri rýchlosti k km/h */
export const zmenaTeploty = (k) => (k > TEP.v ? 0.15 + (k - TEP.v) * 0.03 : -0.12);
const kde = (d) => (d >= 1000 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : Math.max(0, Math.round(d / 10) * 10) + ' m');
/** úloha sa pridá k misiám vysielačky (src/radio-misie.js) */
export function pridajTurany(P) {
  P.z_turteplo = function () { return TEP.dl + 400 > this.h.trat.h.koniec() ? null : { tep: TEP.od, t: `Vietor piliny zase rozdúchava. Najbližšie ${kde(TEP.dl)} sledujte teplotu. Do ${TEP.v} km/h piliny chladnú, pri rýchlejšej jazde sa rozhoria.` }; };
  P.k_turteplo = function (s, dt, v) {
    const k = Math.abs(v ?? this.h.S.v) * 3.6, d = this.h.S.dist - s.D0; s.pod = Math.min(1, d / TEP.dl); s.vela = k > TEP.v; s.cas = (s.cas || 0) + dt; if (!s.vela || s.cas > 50) s.brzdil = 1; /* kým vlak prvý raz spomalí, piliny hrejú len pomaly */ s.tep = Math.max(35, (s.tep ?? TEP.od) + (s.brzdil ? zmenaTeploty(k) : 0.15) * dt); const t = Math.round(s.tep);
    if (s.tep >= TEP.zle) return this.hotovo(false, 'Piliny sa rozhoreli a hasiči ich museli zaliať priamo na trati. Haly sú našťastie ďaleko.');
    s.txt = s.vela ? `Piliny majú ${t} °C a teplota stúpa. Spomaľ na ${TEP.v} km/h!` : `Piliny majú ${t} °C a chladnú. Choď najviac ${TEP.v} km/h, ešte ${kde(TEP.dl - d)}.`; if (d >= TEP.dl) this.hotovo(true, `Piliny majú už len ${t} °C. Hasiči vo Vrútkach ich dohasia.`);
  };
}
