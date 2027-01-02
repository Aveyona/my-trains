// Misie z Bratislavy predmestia: chemická továreň (Stanica, ktorá zmizla, Posledný vôl v službe, Každý hrniec má pokrievku, Prvé žiarovky) a tepláreň pri Novom Meste (Teplá stopa, Kocúr na objednávku, Električka v kroví).
// Dopĺňa triedu RadioMisie (src/radio-misie.js). Koľaje sú zo siete (assets/siet/-21_12.json a -21_13.json), začiatky a ciele v areáloch sú v src/mondi.js.
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { textMat } from './world.js';
import { vetvy } from './praca.js';
import { KABLE, HALY, hala, rozober, zapojenie } from './dynamitka-ulohy.js';

const mat = new THREE.MeshLambertMaterial({ vertexColors: true }), nah = (L) => L[Math.random() * L.length | 0];
const kde = (d) => (d >= 1000 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : d < 30 ? Math.max(0, Math.round(d)) + ' m' : Math.round(d / 10) * 10 + ' m');
/** pevné miesta na koľajach: hrana, meter a smer jazdy, v ktorom platia; tiez = to isté miesto na súbežnej koľaji */
const MIESTA = {
  dynvol: { e: 1312, s: 740, sm: 1, od: 700 }, dynkable: { e: 1379, s: 240, sm: 1, od: 1000 },
  nmtstopa1: { e: 1411, s: 465, sm: 1, od: 900, tiez: { e: 1312, s: 330, sm: -1 } }, nmtstopa2: { e: 1173, s: 330, sm: -1, od: 900 },
  nmtkon1: { e: 1173, s: 520, sm: -1, od: 700 }, nmtkon2: { e: 1168, s: 200, sm: -1, od: 700 }, nmtkon3: { e: 1167, s: 380, sm: -1, od: 700 },
};
/** vôl: dĺžka cesty pred vlakom, krok v m/s, najmenší a najväčší odstup, ako dlho leží a koľkokrát sa smie uraziť */
export const VOL = { dl: 230, v: 1.4, blizko: 12, daleko: 60, lezi: 18, najviac: 3, lim: 8 };
/** teplá stopa: počet miest na oboch úsekoch, rozostup v m, najvyššia rýchlosť, koľko chýb sa odpustí */
export const STOPA = { n: [3, 5], gap: 78, lim: 15, chyb: 1 };
const LIM_KAB = 10, KON_PRED = 10, KON_PO = 14, STOJ_S = 14, ODPOVED = 40, HALY_S = [70, 155, 240];

export function pridajDynamitku(P) {
  const uprac = P.uprac; P.uprac = function (s) { if (s.M && this.h.trat.h.zvierata) this.h.trat.h.zvierata.navyse = []; uprac.call(this, s); };
  const kP = P.kPrameni;
  P.kPrameni = function (k) {
    const M = MIESTA[k]; if (!M) return kP.call(this, k); const { net, trat } = this.h, c = net.edges[M.e] && trat.h.celo(1); if (!c || !c.l) return null;
    for (const q of net.ahead(c.l, 1, 2600)) for (const m of [M, M.tiez]) { if (!m || q.e !== m.e || q.sign !== m.sm) continue; const d = (m.s - q.from) * q.sign; if (d >= 0 && d <= q.len + 0.01) return { e: m.e, s: m.s, sm: m.sm, d: q.d0 + d, od: M.od }; } return null;
  };
  const miesto = (P0, k, x) => { const L = P0.kPrameni(k), v = Math.abs(P0.h.S.v); if (!L || L.d < v * v / 0.9 + 25) return null; const { net } = P0.h; return { ...L, a: net.at(L.e, L.s, {}), y: net.y(L.e, L.s), ...x(L) }; };
  /** otázka s jednou správnou odpoveďou; s.q = [otázka, správna odpoveď] číta aj skúška v tools/skusky/karci-jazda.mjs */
  const spytaj = (P0, s, kto, text, ok, zle, cas, f) => { const p = Math.random() < 0.5; s.q = [text, ok]; P0.pytaj(kto, text, p ? ok : zle, p ? zle : ok, cas, (i) => f(i < 0 ? 0 : (i === 0) === p)); };
  const krat = (P0, s, od) => { const d = P0.h.S.dist - s.D0; if (d < od) { s.pod = d / od; return true; } s.pod = undefined; return false; };

  // ------------------------------------------------------------ Stanica, ktorá zmizla: agent má starý cestovný poriadok
  const HLASY = ['Javor', 'Lipa', 'Breza', 'Topoľ', 'Jaseň'];
  /** vety, z ktorých len jedna použije starý názov stanice; v druhom kole je ukrytý */
  const VETY = [
    { zle: ['Stojím pri stanici Bratislava Dynamitka, čakám na vlak.', 'Bratislava Dynamitka, všetko pokojné.'], ok: ['Stojím pri stanici Bratislava predmestie, čakám na vlak.', 'Bratislava predmestie, všetko pokojné.', 'Som na predmestí, vlak ešte nejde.'] },
    { zle: ['Z Rače to mám na Dynamitku jednu zastávku, prídem načas.', 'Kúpim si lístok na Dynamitku a potom do Trnavy.'], ok: ['Idem z továrne na predmestie, prídem načas.', 'Dynamit nevezieme, len hnojivo.', 'Kúpim si lístok z predmestia do Trnavy.', 'Pri bráne továrne je pokoj.'] },
  ];
  for (let i = 0; i < 2; i++) {
    P['z_dynhlas' + (i + 1)] = function () {
      const [a, b, c] = [...HLASY].sort(() => Math.random() - 0.5), V = VETY[i], O = [...V.ok].sort(() => Math.random() - 0.5), kto = Math.random() * 3 | 0, L = [a, b, c].map((m, j) => [m, j === kto ? nah(V.zle) : O[j]]);
      return { d: 0, L, i: 0, zly: L[kto][0], iny: nah(L.filter((_, j) => j !== kto))[0], t: i ? 'Druhé kolo. Agent si už dáva pozor a názov povie len mimochodom. Počúvaj tri hlasy a zapamätaj si ich krycie mená.' : 'Píše sa rok 1957. Stanica Bratislava Dynamitka sa od rána volá Bratislava predmestie, no agent má v kabáte starý cestovný poriadok. Ozvú sa tri hlasy. Zisti, ktorý z nich použije starý názov.' };
    };
    P['k_dynhlas' + (i + 1)] = function (s, dt) {
      s.cas = (s.cas || 0) + dt; s.pod = Math.min(1, s.cas / 34); s.txt = s.i ? `Hovoril ${s.L[s.i - 1][0]}: „${s.L[s.i - 1][1]}“` : 'Počúvaj vysielačku, ozvú sa tri hlasy.';
      if (s.i < 3 && s.cas > 9 + s.i * 9) { const [m, t] = s.L[s.i++]; this.h.radio(m, `Tu ${m}. ${t}`); } if (s.cas < 36) return; s.pod = undefined;
      spytaj(this, s, 'Major', 'Ktorý hlas použil starý názov stanice?', s.zly, s.iny, ODPOVED, (ok) => (ok ? this.hotovo(true, i ? `${s.zly} sa prezradil znova. Je to ten istý človek, len si zmenil krycie meno.` : `Áno, ${s.zly}. Kto by dnes ešte povedal Dynamitka?`) : this.hotovo(false, `Bol to ${s.zly}, hlas ${s.iny} hovoril správne. Hliadka ho zatiaľ stratila z očí.`)));
    };
  }
  P.z_dynhliad = function () { return { d: 0, t: 'Agent práve ohlásil, že nastúpi do vlaku v stanici Bratislava Dynamitka. V novom poriadku ju nikto nenájde. Rozmysli si, kam pošleme hliadku.' }; };
  P.k_dynhliad = function (s) {
    s.txt = 'Rozmysli si, ako sa stanica Bratislava Dynamitka volá dnes.'; if (krat(this, s, 700)) return;
    spytaj(this, s, 'Major', 'Kam pošleme hliadku?', 'Bratislava predmestie', 'Bratislava-Vajnory', ODPOVED, (ok) => (ok ? this.hotovo(true, 'Hliadka ho našla na nástupišti. Sťažoval sa, že stanica zmizla, a ukazoval pri tom starý cestovný poriadok.') : this.hotovo(false, 'Vo Vajnoroch nebol nikto. Dynamitka je dnes predmestie, agent odtiaľ odišiel pešo.')));
  };

  // ------------------------------------------------------------ Posledný vôl v službe
  P.z_dynvol = function () { return miesto(this, 'dynvol', () => ({ r: 0, w: 0, uraz: 0, lez: 0, t: `Pred rušňom pôjde Bimbo, posledný vôl v službe. ${VOL.dl} metrov povedie vlak ku stanici, zaslúžil si to. Choďte krokom, držte sa 12 až ${VOL.daleko} metrov za ním a netrúbte, lebo sa urazí a ľahne si.` })); };
  P.s_dynvol = function (s) { s.M = { d: 'krava', h: 5, x: 0, y: 0, z: 0, a: 0, p: 2, m: 1.12, n: 0.4, f: 0, w: 0, b: 0, g: 0, t: 0, sf: 0, sb: 0, riad: 1 }; /* tvar ako Zvierata.kus (src/zvierata.js) */ const [x, z] = this.bod(s, -VOL.dl + 4, (this.bok(s, 5) || 1) * 3.4); this.clovek(s, x, z, s.y, { hore: 0x5a4a36, dole: 0x3a332a, ciapka: 0x4a3a28 }); };
  /** vôl stojí r metrov pred koncom svojej cesty; l = 1 leží */
  P.volPoz = function (s, dt, ide, l) {
    const M = s.M, { net, trat } = this.h, Z = trat.h.zvierata; if (!M || !Z) return; const u = Math.min(net.edges[s.e].len - 2, Math.max(2, s.s - s.sm * s.w0)), a = net.at(s.e, u, {}); let o = s.o || 0;
    if (s.prec) o = s.o = Math.min(4.6, o + dt * 1.1); const b = s.str || 1; M.x = a.x - a.tz * s.sm * o * b; M.z = a.z + a.tx * s.sm * o * b; s.lh = Math.max(0, Math.min(1, (s.lh || 0) + (l ? dt : -dt))); M.y = net.y(s.e, u) + (o > 2 ? -0.35 : 0.02) - s.lh * 0.62; M.a = Math.atan2(-a.tx * s.sm, -a.tz * s.sm); M.f += (ide ? VOL.v : 0) * dt / 1.7 * 6.2832; M.w = ide ? 1 : 0; M.t = Math.sin(this.T * 1.3) * 0.2; Z.navyse = [M];
  };
  P.k_dynvol = function (s, dt, v, d) {
    if (s.w0 === undefined) { s.w0 = VOL.dl; s.str = this.bok(s, 5) || 1; } const r = d - s.w0; // r = odstup čela vlaku od vola
    const uraz = (t) => { s.uraz++; s.lez = VOL.lezi; this.h.snd.beep(260, 0.35); if (s.uraz >= VOL.najviac) { s.prec = 1; this.hotovo(false, 'Bimbo sa urazil naozaj a odišiel do maštale. Vlak dôjde do stanice aj bez neho, len bez slávy.'); return true; } this.h.radio('Furman', t); return false; };
    if (s.lez > 0) { s.lez -= dt; this.volPoz(s, dt, 0, 1); s.nav = { stoj: 'Bimbo leží na koľaji. Stoj a chvíľu počkaj, kým vstane.' }; s.txt = `Bimbo si ľahol a tvári sa urazene. Zastav a počkaj ešte ${Math.max(1, Math.ceil(s.lez))} s.`; if (v > 0.3 && r < 5) s.w0 = Math.max(0, d - 5); /* vlak do vola nikdy nenarazí, odstúpi mu */ if (s.lez <= 0) this.h.radio('Furman', 'Už vstáva. Pomaly za ním a húkačky sa ani nedotknite.'); return; }
    if (s.zahukal && r < 400 && s.w0 < VOL.dl + 1 && uraz('Vy ste zatrúbili! Bimbo je na dôchodku, na také niečo si hneď ľahne.')) return;
    if (s.lez > 0) return; const ide = r < VOL.daleko && s.w0 > 0; if (ide) s.w0 = Math.max(0, s.w0 - VOL.v * dt); this.volPoz(s, dt, ide, 0); if (ide) s.pod = 1 - s.w0 / VOL.dl;
    if (s.w0 <= 0) { s.prec = 1; return this.hotovo(true, 'Bimbo dôstojne zišiel z koľaje a dostal vedro mrkvy. Vlak dorazil s oneskorením, ale s kráľovským sprievodom.'); }
    if (r < VOL.blizko && v > 0.1) { s.w0 = Math.max(0, Math.min(s.w0, d - 7)); if (uraz('Dýchate mu na chvost! Bimbo si ľahol. Držte si odstup aspoň 12 metrov.')) return; return; }
    s.nav = r > VOL.daleko ? { n: 'pred Bimbom', d: Math.max(0, r - 25), lim: 20 } : r < VOL.blizko + 6 ? { stoj: 'Nechaj Bimba trochu odísť, potom choď za ním.' } : { lim: VOL.lim }; s.txt = r > VOL.daleko ? `Bimbo čaká ${kde(r)} pred tebou. Príď k nemu krokom a netrúb.` : r < VOL.blizko + 6 ? `Si len ${Math.round(r)} m za Bimbom. Spomaľ, nech odíde ďalej.` : `Bimbo kráča ${Math.round(r)} m pred tebou. Drž sa za ním krokom, asi 5 km/h, ešte ${kde(s.w0)}.`;
  };
  P.z_dynfurm = function () { return { d: 0, t: 'Bimbo oddychuje a furman má na teba otázku. Voly ťahali vozne z továrne ešte na konci devätnásteho storočia. Rozmysli si, kto im vzal prácu.' }; };
  P.k_dynfurm = function (s) { s.txt = 'Kto vystriedal voly na vlečke továrne?'; if (krat(this, s, 500)) return; spytaj(this, s, 'Furman', 'Tak kto nahradil voly na našej vlečke?', 'Parný rušeň', 'Elektrický rušeň', ODPOVED, (ok) => (ok ? this.hotovo(true, 'Parný rušeň, veru. Hlučný, dymil a na mrkvu sa ani nepozrel.') : this.hotovo(false, 'Kdeže, bola to para. Drôty nad našou vlečkou nie sú ani dnes.'))); };

  // ------------------------------------------------------------ Každý hrniec má pokrievku
  for (let i = 0; i < 3; i++) {
    P['z_dynhrn' + (i + 1)] = function () { return { d: 0, cis: 0, t: ['Na vozni je dvanásť kameninových nádob a niekto im v sklade pomiešal pokrievky. Zastav a začni prvými štyrmi. Každá nádoba má na boku značku a tú istú má aj jej pokrievka.', 'Štyri nádoby sú v poriadku. Zastav znova a pokračuj ďalšími štyrmi.', 'Do Rače treba všetkých dvanásť. Zastav naposledy a nájdi pokrievky k posledným štyrom nádobám.'][i] }; };
    P['k_dynhrn' + (i + 1)] = function (s, dt, v) {
      if (v > 0.5 && s.stoji) s.stoji = 0; if (!s.stoji) { s.nav = { n: 'na pokojnom mieste a zabrzdi', d: Math.max(0, 180 - (this.h.S.dist - s.D0)) }; s.txt = 'Zastav vlak, na jazdu sú pokrievky pritesné.'; if (v < 0.05) s.stoji = 1; else if (this.h.S.dist - s.D0 > 2500) this.hotovo(false, 'Pokrievky ostali pomiešané, v múzeu ich budú triediť do večera.'); return; }
      s.cis += dt; s.txt = 'Hľadaj k nádobám pokrievky s rovnakou značkou.'; s.nav = { stoj: s.txt }; if (s.cis > 3 && !(this.h.pomoc && this.h.pomoc())) this.hotovo(true, ['Prvé štyri sedia. Môžeš ísť ďalej.', 'Osem z dvanástich. Majster skladu sa začervenal.', 'Dvanásť nádob, dvanásť pokrievok. V múzeu nezistia vôbec nič.'][i]);
    };
  }

  // ------------------------------------------------------------ Prvé žiarovky: vodič hlási, ktorá hala svieti
  P.z_dynkable = function () { return miesto(this, 'dynkable', () => ({ kolo: 0, chyb: 0, t: `${KABLE.meno || 'Elektrikár'} je pri dyname a má tri káble bez popisu. Nevidí, čo sa rozsvieti. Choď pomedzi haly najviac ${LIM_KAB} km/h a hlás mu, ktorá hala svieti: ${HALY.join(', ')}.` })); };
  P.s_dynkable = function (s) {
    const { net, scene, ces } = this.h, G = (s.G = new THREE.Group()), b = new Builder(); s.sv = []; HALY_S.forEach((u, i) => {
      const q = { ...s, s: u, a: net.at(s.e, u, {}), y: net.y(s.e, u) }, k = this.bok(q, 5) || 1, tx = q.a.tx, tz = q.a.tz, bod = (w, o) => this.bod(q, w, o * k), Z = [], S = new THREE.Group();
      for (const w of [-7, 0, 7]) { const [x, z] = bod(w, 4.4), y = ces.zem(x, z, q.y); b.rod([x, y - 0.3, z], [x, y + 4.1, z], 0.07, 0x5d4a35, 7).box(x, y + 4.0, z, 0.3, 0.06, 0.3, 0x4a4d4f, Math.atan2(tx, tz)); Z.push([x, y + 3.8, z]); if (!w) { const T = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.6), textMat(HALY[i].toUpperCase(), { bg: '#f2efe4', fg: '#1b2a3a', w: 512, h: 160 })), T2 = T.clone(); for (const [m, r] of [[T, 1], [T2, -1]]) { m.position.set(x - tx * 0.09 * r, y + 2.6, z - tz * 0.09 * r); m.rotation.y = Math.atan2(-tx * r, -tz * r); G.add(m); } } }
      for (let j = 1; j < 3; j++) b.rod(Z[j - 1], Z[j], 0.012, 0x222426, 4); for (const [x, y, z] of Z) { const m = new THREE.Mesh(this.ziar || (this.ziar = new THREE.SphereGeometry(0.17, 12, 8)), this.ziarM || (this.ziarM = new THREE.MeshBasicMaterial({ color: 0xffd889, fog: false }))); m.position.set(x, y, z); const g = new THREE.Mesh(this.luz || (this.luz = new THREE.CircleGeometry(4.2, 22).rotateX(-Math.PI / 2)), this.luzM || (this.luzM = new THREE.MeshBasicMaterial({ color: 0x6a5226, blending: THREE.AdditiveBlending, transparent: true, opacity: 0.55, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }))); g.position.set(x, y - 3.72, z); S.add(m, g); } S.visible = false; G.add(S); s.sv.push(S);
    }); const m = new THREE.Mesh(b.build(), mat); m.castShadow = true; G.add(m); scene.add(G);
  };
  /** čo práve svieti: poradie haly alebo −1 */
  P.svieti = function (s) { const { kolo, c } = rozober(KABLE.n); return s.kolo < 3 && kolo === s.kolo + 1 ? hala(KABLE.s, c) : -1; };
  /** vodič povedal, že svieti hala h; vráti true, keď to sedí */
  P.hlasHalu = function (h) {
    const s = this.s; if (!s || s.k !== 'dynkable' || s.vys) return false; const j = this.svieti(s); if (j < 0) return false;
    if (j !== h) { this.h.snd.beep(300, 0.2); if (++s.chyb >= 4) this.hotovo(false, 'Štítky sú pomiešané. Majster ich ráno prelepí a závod bude svietiť až zajtra.'); return false; } s.kolo++; this.h.snd.beep(990, 0.12); if (s.kolo >= 3) this.hotovo(true, 'Všetky tri haly svietia. Robotníci vyšli na dvor a tlieskajú, prvé žiarovky v kraji sú na svete.'); return true;
  };
  P.k_dynkable = function (s, dt, v, d) {
    const k1 = d - (HALY_S[2] - HALY_S[0]); if (k1 > 40) { s.nav = k1 < 330 ? { lim: LIM_KAB } : undefined; s.txt = `Prvá hala je o ${kde(k1)}. Pomedzi haly choď najviac ${LIM_KAB} km/h.`; return; } /* cestou k halám platí bežná rýchlosť, 300 m pred nimi treba začať brzdiť */
    if (!KABLE.meno && s.kolo < 3 && (s.sam = (s.sam || 0) + dt) > 8) { s.sam = 0; KABLE.n = zapojenie(s.kolo + 1, s.kolo); if (s.cakSam) { s.cakSam = 0; this.hlasHalu(this.svieti(s)); return; } s.cakSam = 1; } /* druhý hráč odišiel, káble dokončí hra */
    const j = this.svieti(s); if (s.sv) s.sv.forEach((g, i) => { g.visible = i === j; }); if (s.kolo < 3 && this.rychlo(s, dt, LIM_KAB, 'Pomedzi haly si preletel a nevidel si nič. Káble ostali bez štítkov.')) return; s.pod = s.kolo / 3;
    const kon = d < -70; s.nav = kon ? { stoj: j < 0 ? 'Zastav a počkaj, kým druhý hráč pripojí ďalší kábel.' : 'Stoj a pozri sa okolo vlaku, ktorá hala svieti.' } : { lim: LIM_KAB }; s.txt = j < 0 ? `Pripojené a overené: ${s.kolo} z 3. Počkaj, kým druhý hráč pripojí ďalší kábel.` : `Niektorá hala svieti. Pozri sa okolo vlaku, choď najviac ${LIM_KAB} km/h a názov ohlás v paneli.`;
  };

  // ------------------------------------------------------------ Teplá stopa: nad tajným potrubím sa sneh neudrží
  const FALOS = ['kopa hliny od krta', 'zamrznutá mláka', 'plachta'];
  for (let i = 0; i < 2; i++) {
    const k = 'nmtstopa' + (i + 1), N = STOPA.n[i];
    P['z_' + k] = function () { return miesto(this, k, (L) => (L.d < (N - 1) * STOPA.gap + 25 ? null : { j: 0, chyb: 0, L: this.stopy(N), t: i ? 'Stopa vedie ďalej popri koľaji. Teraz ich bude päť, označ len tie, nad ktorými sa parí.' : `Niekto v noci tajne odoberá teplo. Nad horúcou rúrou sa sneh neudrží a zem sa parí. Choď najviac ${STOPA.lim} km/h a označ také miesta. Pozor, tmavé miesto môže byť aj krtinec alebo mláka.` })); };
    P['s_' + k] = function (s) { this.sneh(s, N); };
    P['k_' + k] = function (s, dt, v, d) {
      if (s.para) { const A = s.para.geometry.attributes.position; for (let q = 0; q < A.count; q++) { let y = A.getY(q) + dt * 0.7; if (y > s.py[q] + 2.4) y = s.py[q]; A.setY(q, y); } A.needsUpdate = true; } s.pod = s.j / N; s.nav = { lim: STOPA.lim };
      const m = d - (N - 1 - s.j) * STOPA.gap; if (m < 90 && this.rychlo(s, dt, STOPA.lim, 'Išiel si prirýchlo a stopu si stratil. Zlodej tepla má ešte jednu teplú noc.')) return;
      s.txt = m > 90 ? `Prvá snehová stopa je o ${kde(m)}. Choď najviac ${STOPA.lim} km/h.` : `Pozri sa vedľa trate na ${s.j + 1}. miesto. Hľadaj pruh bez snehu, z ktorého ide para.`; if (m > 14) return;
      const j = s.j++, ma = s.L[j]; s.q = ['', ma ? 'Označiť' : 'Nechať tak']; this.pytaj('Technik', `${j + 1}. miesto: ide tadiaľ horúca rúra?`, 'Označiť', 'Nechať tak', 13, (o) => {
        const ok = o >= 0 && (o === 0) === !!ma; if (!ok) { s.chyb++; this.h.toast && this.h.toast(ma ? 'Tu sa z trávy parilo, bola to stopa.' : `To nebola rúra, len ${FALOS[j % 3]}.`, 'bad'); } if (s.chyb > STOPA.chyb) return this.hotovo(false, 'Technik kopal na zlom mieste a našiel len krta. Zlodej tepla sa zatiaľ smeje.');
        if (s.j >= N) this.hotovo(true, i ? 'Stopa sa končí pri skleníku. V januári tam dozrievajú rajčiny a majiteľ práve tvrdí, že je to od slnka.' : 'Stopa pokračuje popri vlečke smerom k teplárni. Ideme po nej ďalej.');
      });
    };
  }
  /** ktoré miesta sú pravé: aspoň jedno pravé a aspoň jedno falošné */
  P.stopy = function (N) { let L; do L = Array.from({ length: N }, () => (Math.random() < 0.6 ? 1 : 0)); while (!L.includes(0) || L.reduce((a, b) => a + b, 0) < Math.ceil(N / 3)); return L; };
  P.sneh = function (s, N) {
    const { net, ces, scene } = this.h, G = (s.G = new THREE.Group()), X = [], C = [], I = [], W = [], c = new THREE.Color(), F = (x, z, r) => { const q = Math.sin(x * 12.9 + z * 78.2 + r) * 43758.5; return q - Math.floor(q); };
    s.L.forEach((ma, j) => {
      const u = s.s - s.sm * (N - 1 - j) * STOPA.gap, q = { ...s, s: Math.max(4, Math.min(net.edges[s.e].len - 4, u)) }; q.a = net.at(s.e, q.s, {}); q.y = net.y(s.e, q.s); const k = this.bok(q, 7) || 1, n0 = X.length / 3, nu = 22, no = 14;
      for (let a = 0; a <= nu; a++) for (let b = 0; b <= no; b++) { // plát snehu 22 × 9 m vedľa koľaje, pravý má cez seba pruh holej zeme
        const w = (a / nu - 0.5) * 22, o = 3.3 + b / no * 9, okr = Math.max(Math.abs(w) / 11, Math.abs(b / no - 0.5) * 2), [x, z] = this.bod(q, w, o * k), y = ces.zem(x, z, q.y), pas = ma ? Math.abs(w - (b / no - 0.5) * 5) < 1.1 + F(x, z, 1) * 0.4 : Math.hypot(w - 2, (b / no - 0.5) * 9) < 1.7; X.push(x, y + (okr > 0.93 ? -0.05 : pas ? 0.02 : 0.11 + F(x, z, 2) * 0.05), z);
        c.set(pas ? (ma ? 0x5a5a35 : [0x4b3a2a, 0x7c8d99, 0x3f5b46][j % 3]) : 0xe9eef3); C.push(c.r, c.g, c.b); if (a < nu && b < no) { const t = n0 + a * (no + 1) + b, r = t + no + 1; k * s.sm > 0 ? I.push(t, t + 1, r, r, t + 1, r + 1) : I.push(t, r, t + 1, r, r + 1, t + 1); } if (ma && pas && b % 2 === 0) for (let e = 0; e < 3; e++) W.push(x, y + F(x, z, e) * 2.4, z);
      }
      if (!ma && j % 3 === 0) { const [x, z] = this.bod(q, 2, 7.8 * k), m = new THREE.Mesh(this.krt || (this.krt = new THREE.ConeGeometry(0.9, 0.45, 12)), this.krtM || (this.krtM = new THREE.MeshLambertMaterial({ color: 0x4b3a2a }))); m.position.set(x, ces.zem(x, z, q.y) + 0.2, z); G.add(m); }
    });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(X, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals(); const m = new THREE.Mesh(g, this.snehM || (this.snehM = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }))); m.receiveShadow = true; G.add(m);
    if (W.length) { const p = new THREE.BufferGeometry(); p.setAttribute('position', new THREE.Float32BufferAttribute(W, 3)); s.py = Array.from({ length: W.length / 3 }, (_, i) => W[i * 3 + 1] - ((W[i * 3 + 1] - s.y) % 2.4 + 2.4) % 2.4); s.para = new THREE.Points(p, this.paraM || (this.paraM = new THREE.PointsMaterial({ color: 0xdfe6ea, size: 1.1, transparent: true, opacity: 0.16, depthWrite: false }))); s.para.frustumCulled = false; G.add(s.para); } scene.add(G);
  };

  // ------------------------------------------------------------ Kocúr na objednávku
  const KOC = [
    ['Tu vrátnica teplárne. V papieroch mám, že dnes príde Kocúr. Misku s mliekom som už pripravil. O chvíľu sa ťa opýtam, čo ešte potrebuje.', 'Vrátnik chystá kocúrovi večeru. Rozmysli si, ako mu to vysvetlíš.', 'Koľko taký kocúr vypije? Liter mlieka stačí?', 'Nepije mlieko, pije naftu', 'Dva litre, je veľký', 'Naftu? Chudák zviera! Zavolám veterinára. Teda počkajte, najprv zistím, čo to vlastne je.', 'Vrátnik doniesol dva litre mlieka a teraz sa pýta, kto to zaplatí.'],
    ['Vrátnica ešte raz. Zohnal som košík s vankúšikom, veľkosť mačka. Zmestí sa doň? O chvíľu mi povieš, aký je dlhý.', 'Vrátnik meria košík. Kocúr je prezývka rušňa radu 742.', 'Tak aký je ten váš kocúr dlhý?', 'Asi trinásť metrov', 'Asi pol metra aj s chvostom', 'Trinásť metrov? To musím vziať väčší košík. Alebo bránu. Vy myslíte rušeň!', 'Košík je pripravený, no brána pre rušeň ostala zatvorená. Vrátnik ju otvára až teraz.'],
    ['Už tomu rozumiem, Kocúr je rušeň. Povedz mi ešte, čo mám naozaj pripraviť, nech tu nestojíš do rána.', 'Vrátnik si berie ceruzku. Rozmysli si, čo vlak v teplárni potrebuje.', 'Čo mám teda pripraviť?', 'Voľnú koľaj a obsluhu na stáčanie', 'Škrabadlo a klbko vlny', 'Voľná koľaj aj obsluha sú pripravené. Mlieko si vypijem sám.', 'Škrabadlo stojí pri koľaji a obsluha išla domov. Musíme ju zavolať späť.'],
  ];
  KOC.forEach(([t, caka, otazka, ok, zle, dobre, ine], i) => {
    P['z_nmtkoc' + (i + 1)] = function () { return { d: 0, t }; };
    P['k_nmtkoc' + (i + 1)] = function (s) { s.txt = caka; if (krat(this, s, 400)) return; spytaj(this, s, 'Vrátnik', otazka, ok, zle, ODPOVED, (o) => (o ? this.hotovo(true, dobre) : this.hotovo(false, ine))); };
  });

  // ------------------------------------------------------------ Električka v kroví: vlak zastaví pred konármi, druhý hráč ich odstráni
  for (let i = 0; i < 3; i++) {
    const k = 'nmtkon' + (i + 1);
    P['z_' + k] = function () { return miesto(this, k, (L) => ({ cis: 0, t: [`O ${kde(L.d)} ležia na vlečke konáre. Roky tu nič nešlo. Choď krokom, zastav pred nimi a počkaj, kým ich druhý hráč odstráni.`, `O ${kde(L.d)} rastie medzi koľajnicami krík. Zastav pred ním.`, `O ${kde(L.d)} visí nad koľajou konár, presne vo výške strechy električky. Zastav pred ním.`][i] })); };
    P['k_' + k] = function (s, dt, v, d) {
      if (d < -KON_PO) return this.hotovo(false, 'Konáre poškriabali lak električky. V múzeu budú mať čo leštiť.'); if (d < 250 && !s.stoji && this.rychlo(s, dt, 15, 'V kroví si išiel prirýchlo a vetvy bičovali okná električky.')) return;
      if (s.stoji) { if (v > 0.5) { s.stoji = 0; s.pod = undefined; return; } s.cis += dt; const caka = this.h.pomoc && this.h.pomoc(); s.pod = Math.min(caka ? 0.97 : 1, s.cis / STOJ_S); s.txt = 'Stoj, druhý hráč uvoľňuje koľaj.'; s.nav = { stoj: s.txt }; if (s.cis >= STOJ_S && !caka) this.hotovo(true, ['Koľaj je voľná. Popojdi pomaly ďalej.', 'Krík je preč. Bývalo v ňom aj hniezdo, prázdne.', 'Posledný konár je dolu. K vozovni už nič neprekáža.'][i]); return; }
      if (v < 0.05 && d <= KON_PRED + 14) { s.stoji = 1; return; } s.nav = { n: 'pred konármi', d: Math.max(0, d - KON_PRED), lim: d < 250 ? 10 : 15 }; s.txt = d < KON_PRED + 14 ? 'Zastav, konáre sú tesne pred tebou.' : `Konáre sú o ${kde(d)}. Choď krokom a zastav pred nimi.`;
    };
  }
}

/** konáre na vlečke k vozovni (Električka v kroví); vidia ich obaja hráči a po odstránení ležia vedľa koľaje */
export class Konare {
  /** h = { scene, net, center, S, ces, on() = beží misia, hot(i) = i-ty zátaras je preč } */
  constructor(h) { this.h = h; this.t = 0; this.G = []; }
  zahod(i) { const g = this.G[i]; if (!g) return; this.h.scene.remove(g); g.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); this.G[i] = null; }
  krok(dt) {
    if ((this.t += dt) < 0.5) return; this.t = 0; const { net, center, S } = this.h, on = S.run && this.h.on();
    for (let i = 0; i < 3; i++) { const M = MIESTA['nmtkon' + (i + 1)], a = on && net.edges[M.e] && net.at(M.e, M.s, {}), je = !!a && Math.hypot(a.x - center.x, a.z - center.z) < 700, hot = je && this.h.hot(i) ? 1 : 0; if (this.G[i] && (!je || this.G[i].hot !== hot)) this.zahod(i); if (je && !this.G[i]) this.postav(i, M, a, hot); }
  }
  postav(i, M, a, hot) {
    const { net, scene, ces } = this.h, b = new Builder(), y0 = net.y(M.e, M.s), bod = (u, o) => [a.tx * M.sm * u - a.tz * M.sm * o, a.tz * M.sm * u + a.tx * M.sm * o], kon = (u, o, h, u2, o2, h2, r, n) => { const [x, z] = bod(u, o), [X, Z] = bod(u2, o2); b.rod([x, h, z], [X, h2, Z], r, 0x5c4029, 8); for (let j = 1; j <= n; j++) { const f = j / (n + 0.5), T = new THREE.Matrix4().setPosition(x + (X - x) * f, h + (h2 - h) * f, z + (Z - z) * f); vetvy({ geo: (g, c, m) => b.geo(g, c, m.clone().premultiply(T)) }, [X - x, h2 - h, Z - z], 2 + (j + i) % 4); } };
    const zem = (o) => { const [x, z] = bod(0, o); return ces.zem(a.x + x, a.z + z, y0) - y0; };
    if (hot) kon(-2, 4.6, zem(4.6) + 0.2, 3, 5.4, zem(5.4) + 0.25, 0.1, 3); else if (i === 0) { kon(0.5, -3.4, 0.3, -0.4, 2.6, 0.42, 0.13, 4); kon(1.8, 3.1, 0.3, 1.0, -1.6, 0.36, 0.09, 3); } else if (i === 1) for (const [u, o] of [[0, 0], [0.5, 0.4], [-0.4, -0.35], [0.2, -0.7], [-0.2, 0.75]]) kon(u, o * 0.4, 0, u * 1.6, o * 1.7, 1.7, 0.045, 3); else { kon(0, 3.9, zem(3.9), 0.3, 3.5, 4.6, 0.16, 1); kon(0.3, 3.5, 4.3, -0.2, -1.2, 3.7, 0.09, 4); }
    const G = new THREE.Group(), m = new THREE.Mesh(b.build(), mat); m.castShadow = m.receiveShadow = true; G.add(m); G.position.set(a.x, y0, a.z); G.hot = hot; scene.add(G); this.G[i] = G;
  }
}
