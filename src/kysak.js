// Misie okolo výrobne nosníkov v Kysaku (data/misie-kysak.json): dlhý nosník v oblúkoch a zaťažovacia skúška mosta cez Hornád. Metódy sa pridávajú k triede RadioMisie (src/radio-misie.js).
// Skúška mosta: rušeň zastaví v strede, merač odmeria priehyb, potom prejde most krokom, späť do 30 km/h a znova dopredu do 50 km/h. s.nav číta návod (src/navod.js).
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';

/** v = najvyššia rýchlosť v oblúku a na rovnej trati v km/h, dl = meraný úsek, R = polomer, pod ktorým sa oblúk počíta */
export const NOSNIK = { obluk: 40, rovno: 60, od: 1300, dl: 4000, R: 600 };
/** most cez Hornád medzi Kysakom a Veľkou Lodinou; tri prejazdy: najviac km/h */
export const MOST = { lon: 211969300, lat: 488628100, krok: 10, druhy: 30, treti: 50, meraj: 20, za: 300, pred: 420 };
const kde = (d) => (d >= 1000 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : Math.max(0, Math.round(d / 10) * 10) + ' m');
const mat = new THREE.MeshLambertMaterial({ vertexColors: true });

export function pridajKysak(P) {
  const pred = P.kPrameni;
  /** most na ceste vlaku: { e, s, sm, d, H = polovica dĺžky }; null = ešte je ďaleko alebo už za vlakom */
  P.kPrameni = function (k) {
    if (k !== 'mosttest') return pred.call(this, k); const { net, trat } = this.h, c = trat.h.celo(1); if (!c || !c.l) return null; const X = net.X(MOST.lon), Z = net.Z(MOST.lat);
    for (const q of net.ahead(c.l, 1, 4200)) for (const b of net.edges[q.e].br || []) { const s = (b[0] + b[1]) / 2, d = (s - q.from) * q.sign, a = net.at(q.e, s, {}); if (b[1] - b[0] > 90 && d >= 0 && d <= q.len + 0.01 && Math.hypot(a.x - X, a.z - Z) < 80) return { e: q.e, s, sm: q.sign, d: q.d0 + d, od: 1600, H: (b[1] - b[0]) / 2 }; } return null;
  };
  P.z_mosttest = function () { const m = this.kPrameni('mosttest'), v = Math.abs(this.h.S.v), { net } = this.h; if (!m || m.d > 1600 || m.d < v * v / 0.9 + 50) return null; const a = net.at(m.e, m.s, {}); return { ...m, a, y: net.y(m.e, m.s), f: 1, cis: 0, V: [], t: `Opravený most je o ${kde(m.d)}. Zastavte rušňom presne v jeho strede, pri žltej značke. Odmeriam, o koľko sa prehne.` }; };
  P.s_mosttest = function (s) { // žltá značka v strede mosta a merač na brehu
    const b = new Builder(), k = this.bok(s, 5) || 1, y0 = this.h.net.y(s.e, s.s); b.rod([k * 2.75, -0.3, 0], [k * 2.75, 1.9, 0], 0.035, 0x8d9394, 10).box(k * 2.75, 2.15, 0, 0.62, 0.62, 0.04, 0xf2c21a); for (const e of [-1, 1]) b.box(k * 2.75, 2.15, e * 0.025, 0.1, 0.5, 0.012, 0x17191b).box(k * 2.75, 2.15, e * 0.026, 0.5, 0.1, 0.012, 0x17191b);
    const G = (s.G = new THREE.Group()), m = new THREE.Mesh(b.build(), mat); m.castShadow = true; G.add(m); G.position.set(s.a.x, y0, s.a.z); G.rotation.y = Math.atan2(-s.a.tx * s.sm, -s.a.tz * s.sm); this.h.scene.add(G);
    const B = this.h.trat.bod(Math.max(5, s.d - s.H - 14)); if (B) { const [x, z] = this.bod(B, 0, k * 4.4); this.clovek(s, x, z, B.y, { hore: 0xe07a1c, dole: 0x2a2f36, ciapka: 0xf2f2ee }); }
  };
  /** rýchlosť pri prejazde stredom mosta, u = poloha rušňa od stredu v smere jazdy misie */
  P.k_mosttest = function (s, dt, v) {
    const { center } = this.h, kmh = v * 3.6, L = this.h.dlzka() / 2, u = ((center.x - s.a.x) * s.a.tx + (center.z - s.a.z) * s.a.tz) * s.sm, u0 = s.u ?? u, stal = v < 0.05, na = Math.abs(u) < s.H + L; s.u = u; const T = (n, d, lim, spat, txt) => { s.nav = { n, d: Math.max(0, d), lim, spat }; s.txt = txt; };
    const stred = () => (u0 < 0) !== (u < 0), hovor = (t) => this.h.radio('Merač', t); s.pod = undefined;
    if (Math.abs(u) > 1500 || (s.f === 1 && u > 600)) return this.hotovo(false, 'Most je ďaleko za vami. Skúšku dokončí iný rušeň.');
    if (s.f === 1) {
      if (s.stoji) { if (v > 0.5) { s.stoji = 0; return; } s.cis += dt; const caka = this.h.pomoc && this.h.pomoc(); s.pod = Math.min(caka ? 0.97 : 1, s.cis / MOST.meraj); s.txt = 'Stoj na moste, meria sa priehyb.'; s.nav = { stoj: s.txt }; if (s.cis >= MOST.meraj && !caka) { s.stoji = 0; s.pod = undefined; s.f = 2; hovor('Most sa prehol o štyri milimetre, to je v poriadku. Teraz zíďte z mosta krokom, najviac 10 km/h.'); } return; }
      if (stal && Math.abs(u) < s.H * 0.5) { s.stoji = 1; return; } if (u > -300 && u < 300 && this.rychlo(s, dt, MOST.druhy, 'Na skúšaný most sa vchádza pomaly. Meranie zopakuje iný rušeň.')) return;
      return T('uprostred mosta', Math.abs(u), u > -500 ? MOST.druhy : 0, u > 15, u > 15 ? 'Stred mosta je za tebou, vráť sa k žltej značke.' : `Stred mosta je o ${kde(-u)}. Zastav pri žltej značke.`);
    }
    if (s.f === 2) {
      if (na && this.rychlo(s, dt, MOST.krok, 'Prvý prejazd mal ísť najviac 10 km/h, meranie neplatí.')) return; if (u0 < s.H && u >= s.H) s.V[0] = kmh; if (stal && u > s.H + MOST.za - 60) { s.f = 3; hovor('Prvý prejazd je v poriadku. Vráťte sa cez most rýchlejšie, asi 25 km/h, najviac 30.'); return; }
      return T('za mostom', s.H + MOST.za - u, na ? MOST.krok : MOST.druhy, 0, na ? `Prvý prejazd: choď cez most krokom, najviac ${MOST.krok} km/h.` : 'Choď ešte kúsok a zastav, aby si sa mal kde rozbehnúť.');
    }
    if (s.f === 3) {
      if (na && this.rychlo(s, dt, MOST.druhy, 'Druhý prejazd mal ísť najviac 30 km/h, meranie neplatí.')) return; if (stred()) { s.V[1] = kmh; if (kmh < (s.V[0] || 0) + 3) return this.hotovo(false, 'Druhý prejazd bol príliš pomalý, prístroj rozdiel nezachytil. Skúšku dokončí iný rušeň.'); }
      if (stal && u < -(s.H + MOST.pred - 60)) { s.f = 4; hovor('Aj druhý prejazd sedí. Posledný raz dopredu, aspoň 35 a najviac 50 km/h.'); return; }
      return T('pred mostom', u + s.H + MOST.pred, MOST.druhy, 1, u > -s.H - L ? `Druhý prejazd: späť cez most asi 25 km/h, najviac ${MOST.druhy} km/h.` : 'Choď späť ešte kúsok a zastav, potrebuješ miesto na rozbeh.');
    }
    if (na && this.rychlo(s, dt, MOST.treti, 'Tretí prejazd mal ísť najviac 50 km/h, meranie neplatí.')) return; if (stred()) { s.V[2] = kmh; if (kmh < s.V[1] + 3) return this.hotovo(false, 'Tretí prejazd mal byť rýchlejší ako druhý. Skúšku dokončí iný rušeň.'); }
    s.nav = { lim: MOST.treti }; s.txt = `Tretí prejazd: rozbehni sa a prejdi most aspoň 35, najviac ${MOST.treti} km/h.`; if (u > s.H + L + 10) this.hotovo(true, `Tri prejazdy, tri dobré merania: ${s.V.map((x) => Math.round(x)).join(', ')} km/h. Most je v poriadku a môžu naň vlaky.`);
  };

  /** je najbližších r metrov pred čelom oblúk? */
  P.obluk = function (r) { const { trat } = this.h; for (let i = 0; i <= r; i += 40) { const a = trat.bod(i), b = trat.bod(i + 60); if (!a || !b) return false; const x = Math.abs(Math.atan2(a.a.tx * a.sm * b.a.tz * b.sm - a.a.tz * a.sm * b.a.tx * b.sm, (a.a.tx * b.a.tx + a.a.tz * b.a.tz) * a.sm * b.sm)); if (x > 60 / NOSNIK.R) return true; } return false; };
  P.z_nosnik = function () { return NOSNIK.od + NOSNIK.dl + 400 > this.h.trat.h.koniec() ? null : { t: `Nosník meria 42 metrov a leží na troch vozňoch. Ďalšie ${kde(NOSNIK.dl)} choďte v oblúkoch najviac ${NOSNIK.obluk} km/h a na rovnej trati najviac ${NOSNIK.rovno}. Brzdite len zľahka.` }; };
  P.k_nosnik = function (s, dt, v) {
    const { S } = this.h, d = S.dist - s.D0 - NOSNIK.od, kmh = v * 3.6; s.tO = (s.tO || 0) - dt; if (s.tO <= 0) { s.tO = 0.4; if (this.obluk(0)) s.do = S.dist + this.h.dlzka(); s.bl = this.obluk(Math.max(80, v * v / 0.5 + 60)); }
    const v0 = s.do > S.dist, lim = v0 || s.bl ? NOSNIK.obluk : NOSNIK.rovno; s.nav = { lim }; if (d < 0) { s.txt = `Meraný úsek sa začína o ${kde(-d)}. Dovtedy spomaľ na ${lim} km/h, brzdi zľahka.`; return; } s.pod = Math.min(1, d / NOSNIK.dl);
    s.prud = (S.emerg || S.brake >= 7) && v > 3 ? (s.prud || 0) + dt : 0; if (s.prud > 1) return this.hotovo(false, 'Prudké brzdenie nosníkom trhlo a posunul sa na podložkách. V najbližšej stanici ho treba pozrieť.');
    if (this.rychlo(s, dt, v0 ? NOSNIK.obluk : NOSNIK.rovno, v0 ? 'V oblúku bol vlak prirýchly a nosník sa posunul na podložkách. V najbližšej stanici ho treba pozrieť.' : `Nosník sa pri rýchlosti nad ${NOSNIK.rovno} km/h rozkýval. V najbližšej stanici ho treba pozrieť.`)) return;
    s.txt = `${v0 ? 'Vlak je v oblúku' : s.bl ? 'Pred tebou je oblúk' : 'Rovná trať'}, najviac ${lim} km/h${kmh > lim + 3 ? ', spomaľ zľahka, brzda najviac na 6. stupni' : ''}. Ešte ${kde(NOSNIK.dl - d)}.`; if (d >= NOSNIK.dl) this.hotovo(true, 'Nosník sa nepohol ani o centimeter. Pekná jazda.');
  };
}
