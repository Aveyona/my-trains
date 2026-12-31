// Úlohy za jazdy v misiách Železničných opravovní vo Vrútkach (data/misie-opravovne.json): falošné rýchlosti pre špióna, spiaci majster, pomaly s električkou, skúšobná rýchlosť a brzdenie pri tabuli.
// Kreslí a odmeňuje ich src/udalosti.js ako misie vysielačky, sem patrí len miesto a priebeh. Areál a miesta zastavenia sú v src/mondi.js.
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';

/** falošné rýchlosti v km/h, každú treba držať PAS metrov s odchýlkou OD km/h */
export const FALOS = { v: [60, 35, 50], pas: 400, od: 5, do: 7000 };
/** spánok majstra: dĺžka úseku v metroch, zmena rýchlosti v m/s za sekundu, ktorá ešte nebudí, a najvyššia rýchlosť */
export const SPANOK = { dl: 3500, trh: 0.35, lim: 80 };
export const VEZIE = { lim: 40, dl: 2000, od: 700 };
export const SKUSKA = { v: 60, od: 6, dl: 1500, do: 6000 };
/** brzdenie pri tabuli: o koľko metrov pred ňou a za ňou smie čelo zastať */
export const TABULA = { pred: 30, za: 8 };
const mat = new THREE.MeshLambertMaterial({ vertexColors: true }), kde = (d) => (d >= 1000 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : Math.max(0, Math.round(d / 10) * 10) + ' m');
const miesta = (P, dl) => dl + 500 <= P.h.trat.h.koniec();

export function pridajOpravovne(P) {
  // ---- Falošné čísla: druhý hráč krabičku nechal na mieste, vodič do nej „hovorí“ nezmyselné rýchlosti
  P.z_vrucisla = function () { return miesta(this, 3000) ? { i: 0, m: 0, t: `Krabička vysiela každú rýchlosť, ktorou idete. Podstrčíme jej nezmysly. Najprv držte ${FALOS.v[0]} km/h.` } : null; };
  P.k_vrucisla = function (s, dt, v) {
    const c = FALOS.v[s.i], k = v * 3.6, ok = Math.abs(k - c) <= FALOS.od, n = FALOS.v.length; if (ok) s.m += v * dt; s.nav = { lim: c }; s.pod = (s.i + Math.min(1, s.m / FALOS.pas)) / n;
    if (s.m >= FALOS.pas) { s.m = 0; if (++s.i >= n) return this.hotovo(true, 'Špión má tri strany nezmyslov. Podľa nich by podvozok fungoval len pospiatky.'); this.h.snd.beep(990, 0.12); this.h.radio('Konštruktérka', `Zapísané. Teraz držte ${FALOS.v[s.i]} km/h.`); return; }
    s.txt = ok ? `Výborne, drž ${c} km/h ešte ${kde(FALOS.pas - s.m)}.` : `${k > c ? 'Spomaľ' : 'Zrýchli'} na ${c} km/h, odchýlka smie byť ${FALOS.od} km/h.`;
    if (this.h.S.dist - s.D0 > FALOS.do) this.hotovo(false, 'Krabičke došla baterka skôr, než dostala všetky falošné čísla.');
  };
  // ---- Majster zaspal: každé trhnutie, zatrúbenie a priveľká rýchlosť ho budí
  P.z_vruspanok = function () { return miesta(this, SPANOK.dl) ? { z: 0, vm: Math.abs(this.h.S.v), t: `Majster tvrdo spí. Najbližších ${kde(SPANOK.dl)} ani netrhni, netrúb a neprekroč ${SPANOK.lim} km/h.` } : null; };
  P.k_vruspanok = function (s, dt, v) {
    s.nav = { lim: SPANOK.lim }; const { S } = this.h, a = dt > 0 ? Math.abs(v - s.vm) / dt : 0; s.vm = v; s.a = (s.a || 0) + (a - (s.a || 0)) * Math.min(1, dt * 1.5); const trh = s.a > SPANOK.trh, trub = this.h.huka(), rych = v * 3.6 > SPANOK.lim + 3;
    if (S.emerg && v > 3) return this.hotovo(false, 'Rýchlobrzda zhodila majstra z lôžka. Hľadá papuče a chce vedieť, kto vedie vlak.');
    s.z = Math.max(0, s.z + dt * (trh ? 9 + (s.a - SPANOK.trh) * 40 : 0) + dt * (trub ? 22 : 0) + dt * (rych ? 6 : 0) - dt * (trh || trub || rych ? 0 : 2.5)); const d = S.dist - s.D0; s.pod = Math.min(1, d / SPANOK.dl);
    if (s.z >= 100) return this.hotovo(false, 'Majster sa zobudil a tvári sa, že celý čas kontroloval lôžko.');
    const stav = s.z < 15 ? 'Majster chrápe.' : s.z < 45 ? 'Majster zamrmlal.' : s.z < 75 ? 'Majster sa prehadzuje!' : 'Majster otvára jedno oko!'; s.txt = `${stav} ${trub ? 'Netrúb!' : rych ? `Spomaľ na ${SPANOK.lim} km/h.` : trh ? 'Pridávaj aj brzdi zľahka.' : `Drž pokojnú jazdu ešte ${kde(SPANOK.dl - d)}.`}`;
    if (d >= SPANOK.dl) this.hotovo(true, 'Majster spí ako drevo. Do haly ho dovez rovnako jemne.');
  };
  // ---- Električka na vozni: úsek, kde sa ide pomaly
  P.z_vrupomaly = function () { return miesta(this, VEZIE.od + VEZIE.dl) ? { t: `Električka sa v oblúkoch kolíše. O ${kde(VEZIE.od)} spomaľte na ${VEZIE.lim} km/h a držte to ${kde(VEZIE.dl)}.` } : null; };
  P.k_vrupomaly = function (s, dt, v) {
    const d = this.h.S.dist - s.D0 - VEZIE.od; s.nav = { lim: VEZIE.lim }; if (d < 0) { s.txt = `Pomalý úsek začína o ${kde(-d)}. Spomaľ na ${VEZIE.lim} km/h.`; return; } s.pod = Math.min(1, d / VEZIE.dl);
    if (this.rychlo(s, dt, VEZIE.lim, 'Išiel si príliš rýchlo a jedna reťaz povolila. Vozmajster ju dotiahne v cieli.')) return; s.txt = v * 3.6 > VEZIE.lim + 3 ? `Spomaľ na ${VEZIE.lim} km/h!` : `Choď najviac ${VEZIE.lim} km/h, ešte ${kde(VEZIE.dl - d)}.`; if (d >= VEZIE.dl) this.hotovo(true, 'Električka stojí na vozni ako prikovaná. Môžeš zrýchliť.');
  };
  // ---- Skúšobná jazda 1960: predpísaná rýchlosť
  P.z_vruskuska = function () { return miesta(this, 2500) ? { m: 0, t: `Skúška rýchlosti. Držte ${SKUSKA.v} km/h, kým neprejdete ${kde(SKUSKA.dl)}. Majster počúva, či rušeň neklope.` } : null; };
  P.k_vruskuska = function (s, dt, v) {
    const k = v * 3.6, ok = Math.abs(k - SKUSKA.v) <= SKUSKA.od; if (ok) s.m += v * dt; s.nav = { lim: SKUSKA.v }; s.pod = Math.min(1, s.m / SKUSKA.dl); s.txt = ok ? `Drž ${SKUSKA.v} km/h ešte ${kde(SKUSKA.dl - s.m)}.` : `${k > SKUSKA.v ? 'Spomaľ' : 'Zrýchli'} na ${SKUSKA.v} km/h, odchýlka smie byť ${SKUSKA.od} km/h.`;
    if (s.m >= SKUSKA.dl) return this.hotovo(true, 'Beží ticho a rovnomerne. Majster to zapísal do protokolu.'); if (this.h.S.dist - s.D0 > SKUSKA.do) this.hotovo(false, 'Rýchlosť si na dosť dlhom úseku neudržal. Skúšku zopakujú zajtra.');
  };
  // ---- Skúšobná jazda 1960: zastavenie čelom pri tabuli
  P.z_vrubrzda = function () { const b = this.miesto(this.od + 300, 1800, 500, 3.6); return b && b.d + 400 < this.h.trat.h.koniec() ? { ...b, t: `Skúška brzdy. O ${kde(b.d)} stojí pri trati biela tabuľa s čiernym krížom. Zastavte čelom rušňa tesne pred ňou, bez rýchlobrzdy.` } : null; };
  P.s_vrubrzda = function (s) {
    const b = new Builder(), y0 = this.h.net.y(s.e, s.s), [x, z] = this.bod(s, 0, s.bk * 3.4), h = this.h.ces.zem(x, z, s.y) - y0; b.rod([0, h - 0.2, 0], [0, 2.5, 0], 0.045, 0x8c9296, 10); b.box(0, 2.1, 0, 0.92, 0.92, 0.04, 0x1d2022).box(0, 2.1, 0.012, 0.84, 0.84, 0.04, 0xf4f4ee);
    for (const k of [1, -1]) b.rod([-0.36, 2.1 - 0.36 * k, 0.036], [0.36, 2.1 + 0.36 * k, 0.036], 0.045, 0x1d2022, 6); const G = (s.G = new THREE.Group()), m = new THREE.Mesh(b.build(), mat); m.castShadow = true; G.add(m); G.position.set(x, y0, z); G.rotation.y = Math.atan2(-s.a.tx * s.sm, -s.a.tz * s.sm); this.h.scene.add(G);
  };
  P.k_vrubrzda = function (s, dt, v, d) {
    s.nav = { ciel: { n: 'pri bielej tabuli', d: Math.max(0, d - 12), presne: 1, p: 'Zastav čelom tesne pred tabuľou, bez rýchlobrzdy.' } };
    if (this.h.S.emerg && v > 1) return this.hotovo(false, 'Rýchlobrzda sa do skúšky neráta. Majster chcel vidieť obyčajnú brzdu.'); if (d < -TABULA.za) return this.hotovo(false, 'Tabuľu si prešiel. Brzda drží, len ju treba začať používať skôr.');
    if (v < 0.05 && d <= TABULA.pred) return this.hotovo(true, 'Zastavil si presne pri tabuli. Brzda je v poriadku.'); s.txt = d > 900 ? `Tabuľa je o ${kde(d)}. Priprav sa brzdiť.` : v < 0.05 ? `Popojdi ešte ${Math.round(d)} m k tabuli.` : `Zastav čelom tesne pred tabuľou, ostáva ${d > 100 ? kde(d) : Math.max(0, Math.round(d)) + ' m'}.`;
  };
}
