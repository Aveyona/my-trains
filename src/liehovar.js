// Misie pre liehovar a droždiareň v Trenčíne-Zlatovciach (data/misie-lieh.json). Metódy sa pridávajú k triede RadioMisie (src/radio-misie.js), s.nav číta návod (src/navod.js).
// tichy = okolo stráže sa vlak pohne len v hluku iného vlaku z poriadku, pena = droždie kysne v cisterne s melasou, kotol1 a kotol2 = úzke miesta, pred ktorými treba kotol otočiť.
import * as THREE from 'three';
import { teraz } from './hodiny.js';
import { Stavbar as Builder } from './build.js';

/** pred, okolo: metre pred strážou; pocut = z akej vzdialenosti iný vlak vlak prehluší; dozvuk = sekundy po ňom; smie = sekundy jazdy v tichu; caka = dokedy sa oplatí čakať na vlak z poriadku */
export const TICHO = { pred: 150, pocut: 1200, dozvuk: 45, smie: 8, krok: 3, naj: 30, caka: 240, burka: 80, medzi: 30 };
/** od, do = km/h, pri ktorých pena stúpa a klesá; hore, dole = za koľko sekúnd od nuly po okraj a späť */
export const PENA = { zac: 0.2, pomaly: 15, rychlo: 40, hore: 100, dole: 130, trh: 0.12, dl: 6000, voda: 0.4, fuk: 0.05, naliat: 0.45 };
export const KOTOL = { od: 15, do: 170, lim: 20, min: 4 };
const kde = (d) => (d >= 1000 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : Math.max(0, Math.round(d / 10) * 10) + ' m'), pc = (x) => Math.round(Math.max(0, Math.min(1, x)) * 100);
const mat = new THREE.MeshLambertMaterial({ vertexColors: true });

export function pridajLieh(P) {
  // ------------------------------------------------------------ Trinásť cisterien
  P.z_tichy = function () { const b = this.miesto(this.od + 300, 2600, 200, 7); if (!b || b.d + 1600 > this.h.trat.h.koniec()) return null; return { ...b, hl: 0, ti: 0, tP: 0, cak: 0, t: `O ${kde(b.d)} stojí pri trati stráž. Zastavte pred ňou a počkajte na iný vlak. Pohnite sa, len keď vás jeho hluk prehluší, a netrúbte.` }; };
  P.s_tichy = function (s) { // stráž pri ohni, stan a debna
    const b = new Builder(), h = this.h.ces.zem(...this.bod(s, 0, s.bk * 8), s.y) - s.y; for (let i = 0; i < 6; i++) { const a = i * 1.05; b.rod([Math.cos(a) * 0.5, h + 0.05, Math.sin(a) * 0.5], [0, h + 0.45, 0], 0.06, 0x4a3322, 6); } b.geo(new THREE.ConeGeometry(0.28, 0.8, 7), 0xffa030, new THREE.Matrix4().setPosition(0, h + 0.55, 0)).geo(new THREE.ConeGeometry(0.15, 0.5, 6), 0xffe07a, new THREE.Matrix4().setPosition(0.05, h + 0.5, 0.1));
    { const u = 3.4, w = 1.5, l = 2.2, c = 0x6b6f52, A = [[u - w, h, -l], [u, h + 1.9, -l], [u + w, h, -l]], B = A.map((q) => [q[0], q[1], l]); b.quad(A[0], B[0], B[1], A[1], c); b.quad(B[0], A[0], A[1], B[1], c); b.quad(A[1], B[1], B[2], A[2], c); b.quad(B[1], A[1], A[2], B[2], c); b.tri(A[0], A[1], A[2], 0x5a5e45); b.tri(A[2], A[1], A[0], 0x5a5e45); b.tri(B[0], B[1], B[2], 0x2c2f24); b.tri(B[2], B[1], B[0], 0x2c2f24); } b.box(-1.9, h + 0.25, 0.8, 0.9, 0.5, 0.5, 0x7a5c38);
    const G = (s.G = new THREE.Group()), m = new THREE.Mesh(b.build(), mat), [x, z] = this.bod(s, 0, s.bk * 8); m.castShadow = true; G.add(m); G.position.set(x, s.y, z); G.rotation.y = Math.atan2(-s.a.tz * s.sm, s.a.tx * s.sm); this.h.scene.add(G);
    for (const [u, o] of [[1.1, 7.6], [-1, 8.7]]) { const [cx, cz] = this.bod(s, u, s.bk * o); this.clovek(s, cx, cz, s.y, { hore: 0x5b5f4a, dole: 0x3b3e33, ciapka: 0x5b5f4a }); }
  };
  /** vlaky z poriadku pri stráži: { id: ako ďaleko je teraz, za: o koľko sekúnd bude najbližšie } */
  P.hlukTrate = function (s) {
    const graf = this.h.graf(); if (!graf || !graf.trate) return { tu: 0, za: Infinity }; const now = teraz(); let tu = 0, za = Infinity, cislo = '';
    for (const T of graf.dnes(now)) { if (T.id === this.h.moj()) continue; const p = graf.poloha(T, now); if (!p || p.havaria) continue; const [x, z] = this.mapa(p), D = Math.hypot(x - s.a.x, z - s.a.z); if (D > 14000) continue; if (D < TICHO.pocut) { const q = graf.poloha(T, now + 5000); if (q) { const [x2, z2] = this.mapa(q); if (Math.hypot(x2 - x, z2 - z) > 15) tu = 1; } if (tu) continue; } let px = x, pz = z; for (let t = 15; t <= TICHO.caka; t += 15) { if (t >= za) break; const q = graf.poloha(T, now + t * 1000); if (!q) break; const [a, c] = this.mapa(q), ide = Math.hypot(a - px, c - pz) > 45; px = a; pz = c; /* stojaci vlak nepočuť */ if (ide && Math.hypot(a - s.a.x, c - s.a.z) < TICHO.pocut) { za = t; cislo = T.cislo; break; } } }
    return { tu, za, cislo };
  };
  P.k_tichy = function (s, dt, v, d) {
    const L = this.h.dlzka() + 10, kmh = v * 3.6, X = TICHO, v0 = d < X.pred && d > -L; s.pod = v0 ? Math.min(1, (X.pred - d) / (X.pred + L)) : undefined; s.nav = {}; if (d < -L) return this.hotovo(true, 'Celý vlak je za strážou a nikto si nič nevšimol. Cisterny sú v bezpečí.');
    if (d > 1500) { s.txt = `Stráž je o ${kde(d)}. Pred ňou zastav a počkaj na iný vlak.`; return; }
    if ((s.tP -= dt) <= 0) { s.tP = 3; s.H = this.hlukTrate(s); if (s.H.tu) s.hl = X.dozvuk; s.zaT = this.T; } const H = s.H || { za: Infinity }, za = H.za - (this.T - s.zaT); s.hl = Math.max(0, s.hl - (H.tu ? 0 : dt)); s.cak += dt;
    // v poriadku nič nejde: zahrmí búrka, aby sa čakalo najviac chvíľu
    if (!s.hl && v < 0.05) s.st = (s.st || 0) + dt; else if (s.hl) s.st = 0;
    if (!s.hl && (!(za < X.caka) || s.st > X.caka + 30) && (s.tb = (s.tb ?? (d < 700 ? 6 : 20)) - dt) <= 0) { s.hl = X.burka; s.bur = 1; s.tb = X.medzi; this.h.radio('Železničiar', 'Počujete? Začína hrmieť. Teraz choďte, kým to duní.'); }
    const hlucno = s.hl > 0, slabne = hlucno && !H.tu && s.hl < 15; if (hlucno) s.ti = Math.max(0, s.ti - dt); else if (s.bur) s.bur = 0;
    if (v0 && this.h.huka()) return this.hotovo(false, 'Trúbenie prebudilo celú stráž. Vlak musel zastaviť a cisterny prezreli.'); if (v0 && this.rychlo(s, dt, X.naj, 'Vlak išiel prirýchlo, kolesá rachotili viac ako všetko okolo a stráž ho zbadala.')) return;
    if (v0 && !hlucno && kmh > X.krok) { s.ti += dt; if (s.ti > X.smie) return this.hotovo(false, 'V tichu bolo počuť každé koleso. Stráž vlak zastavila a cisterny prezrela.'); s.txt = 'Je ticho a vlak počuť! Hneď zastav!'; return; }
    if (hlucno) { s.nav = { lim: X.naj }; s.txt = `${s.bur ? 'Hrmí a vlak nepočuť' : 'Okolo ide iný vlak a tvoj nepočuť'}. ${slabne ? 'Hluk už slabne, priprav sa zastaviť.' : `Choď, najviac ${X.naj} km/h.`}${d < 0 ? ` Ešte ${kde(L + d)}.` : ''}`; return; }
    const co = za < X.caka ? `Podľa poriadku prejde vlak ${H.cislo} asi o ${za < 50 ? 'chvíľu' : `${Math.ceil(za / 60)} min`}.` : 'V poriadku teraz nič nie je, ale blíži sa búrka.'; if (v < 0.05 && d < X.pred + 250) { s.nav = { stoj: `Je ticho, stoj. ${co}` }; s.txt = `Je ticho, stoj. ${co}`; return; }
    s.nav = v0 ? {} : { n: 'pred strážou', d: Math.max(0, d - X.pred - 40) }; s.txt = v0 ? `Je ticho, zastav! ${co}` : `Zastav pred strážou, je o ${kde(d)}. ${co}`;
  };

  // ------------------------------------------------------------ Vlak nám kysne
  P.z_pena = function () { return PENA.dl + 1600 > this.h.trat.h.koniec() ? null : { h: PENA.zac, t: `Do prvej cisterny s melasou sa dostali kvasnice a začína peniť. Choďte svižne, vietor ju chladí. Keď stojíte alebo sa vlečiete, pena rastie. Vydržte ${kde(PENA.dl)}.` }; };
  /** pena na prvej cisterne, h = 0 až 1 */
  P.penaTvar = function (s) { const w = (this.h.vlak().voz || [])[0]; if (!w || !w.G) return; if (!s.G) { const b = new Builder(); [[0, 0, 0.62], [0.42, 0.7, 0.45], [-0.45, 0.6, 0.5], [0.3, -0.75, 0.52], [-0.38, -0.65, 0.44], [0.75, 0.1, 0.38], [-0.8, -0.05, 0.4], [0, 1.25, 0.36], [0.05, -1.3, 0.34]].forEach(([x, z, r], i) => b.geo(new THREE.SphereGeometry(r, 12, 9), i % 3 ? 0xf3ead2 : 0xe9dcbd, new THREE.Matrix4().setPosition(x, r * 0.35, z))); s.G = new THREE.Group(); s.G.add(new THREE.Mesh(b.build(), mat)); this.h.scene.add(s.G); } const q = 0.25 + s.h * 1.15, vy = this.h.vrchVozna ? this.h.vrchVozna(w) : 3.95; s.G.visible = s.h > 0.04; s.G.position.set(w.G.position.x, w.G.position.y, w.G.position.z); s.G.quaternion.copy(w.G.quaternion); s.G.children[0].position.y = vy; s.G.children[0].scale.set(q, q * (0.7 + s.h * 0.7), q * 1.15); };
  P.k_pena = function (s, dt, v) {
    const { S } = this.h, kmh = v * 3.6, X = PENA, d = S.dist - s.D0; this.penaTvar(s); s.h += kmh < X.pomaly ? dt / X.hore : kmh > X.rychlo ? -dt / X.dole : (0.35 - (kmh - X.pomaly) / (X.rychlo - X.pomaly)) * dt / X.hore; s.h = Math.max(0.02, s.h); const trh = S.emerg && v > 3; if (trh && !s.trh) s.h += X.trh; s.trh = trh; s.pod = Math.min(1, s.h); s.nav = {};
    if (s.h >= 1) return this.hotovo(false, 'Pena preliala okraj a zostala po celom nástupišti. Deti sa tešia, výpravca menej.'); if (d >= X.dl) return this.hotovo(true, 'Pena spľasla a droždie sa upokojilo. V droždiarni budú mať čo robiť.');
    if (v < 0.3 && s.h > X.naliat && this.T > (s.tO || 0)) { s.tO = this.T + 25; return this.pytaj('Vozmajster', `Pena je na ${pc(s.h)} %. Čo s ňou?`, 'Poliať vodou', 'Ofúkať klobúkom', 20, (i) => { s.h = Math.max(0.05, s.h - (i === 0 ? X.voda : i === 1 ? X.fuk : 0)); this.h.radio('Vozmajster', i === 0 ? 'Studená voda zabrala, pena klesla.' : i === 1 ? 'Fúkam, čo mi pľúca stačia, ale pene sa to asi páči.' : 'Nikto nič nepovedal, tak rastie ďalej.'); }); }
    s.txt = `Pena je na ${pc(s.h)} %, ešte ${kde(X.dl - d)}. ${kmh < X.pomaly ? (v < 0.3 && s.h <= X.naliat ? 'Stojíš a pena rastie. Keď bude vyššie, poleje sa vodou.' : 'Ideš pomaly a pena rastie, zrýchli.') : kmh > X.rychlo ? 'Vietor ju chladí a klesá.' : `Drž viac ako ${X.rychlo} km/h, ak to trať dovolí.`}`;
  };

  // ------------------------------------------------------------ Medený kotol
  const uprac = P.uprac; P.uprac = function (s) { uprac.call(this, s); if (s.kv) s.kv.rotation.y = s.kc; };
  for (const [k, c] of [['kotol1', 1], ['kotol2', 2]]) {
    P['z_' + k] = function () { const b = this.miesto(this.od + 200, 2400, 200, 5); if (!b || b.d + 1500 > this.h.trat.h.koniec()) return null; return { ...b, f: 0, cis: 0, t: `O ${kde(b.d)} je úzke miesto so žltočiernymi tabuľami. Medený kotol je širší ako vozeň a rúra z neho trčí. Zastavte pred tabuľami, kotol treba otočiť.` }; };
    P['s_' + k] = function (s) { // žltočierne tabule po stranách, len tam, kde nie je druhá koľaj
      const b = new Builder(), { net } = this.h, y0 = net.y(s.e, s.s); for (const o of [1, -1]) { if (net.near(s.a.x - s.a.tz * s.sm * 5 * o, s.a.z + s.a.tx * s.sm * 5 * o, 12, s.e) < 4.2) continue; const h = this.h.ces.zem(...this.bod(s, 0, o * 2.9), s.y) - y0; b.box(o * 2.95, h + 1.6, 0, 0.16, 3.4, 0.16, 0x6b7074); for (let i = 0; i < 6; i++) b.box(o * 2.75, 1.5 + i * 0.36, 0, 0.62, 0.36, 0.05, i % 2 ? 0x17191b : 0xf2c21a); }
      const G = (s.G = new THREE.Group()), m = new THREE.Mesh(b.build(), mat); m.castShadow = true; G.add(m); G.position.set(s.a.x, y0, s.a.z); G.rotation.y = Math.atan2(-s.a.tx * s.sm, -s.a.tz * s.sm); this.h.scene.add(G);
    };
    P['k_' + k] = function (s, dt, v, d) {
      const X = KOTOL, L = this.h.dlzka() + 8, w = (this.h.vlak().voz || []).find((q) => q.t && q.t.m && q.t.m.id === 'KOT'); if (!s.kv && w && w.nk) { s.kv = w.nk; s.kc = c === 1 ? Math.PI : 0; } if (s.kv && s.f) s.kv.rotation.y += (s.kc - s.kv.rotation.y) * Math.min(1, dt * 0.8);
      if (s.f === 0) {
        if (s.stoji) { if (v > 0.5) { s.stoji = 0; return; } s.cis += dt; const caka = this.h.pomoc && this.h.pomoc(); s.txt = 'Stoj, kotol sa otáča.'; s.nav = { stoj: s.txt }; if (s.cis >= X.min && !caka) { s.stoji = 0; s.f = 1; this.h.radio('Vozmajster', `Rúra je otočená. Prejdite okolo tabúľ najviac ${X.lim} km/h, kým neprejde celý vlak.`); } return; }
        if (v < 0.05 && d > X.od && d < X.do) { s.stoji = 1; return; } if (d < 5) return this.hotovo(false, 'Kotol nebol otočený a rúra škrabla o tabuľu. Nič sa nestalo, len je z nej teraz umelecké dielo.');
        s.nav = { n: 'pred žltočiernymi tabuľami', d: Math.max(0, d - 60) }; s.txt = `Úzke miesto je o ${kde(d)}. Zastav 20 až 150 m pred tabuľami, kotol sa otočí.`; return;
      }
      if (d < 60) { s.pod = Math.min(1, Math.max(0, (60 - d) / (60 + L))); if (this.rychlo(s, dt, X.lim, 'Vlak išiel cez úzke miesto prirýchlo, kotol sa rozkýval a rúra ťukla o tabuľu.')) return; } s.nav = { lim: X.lim }; s.txt = `Kotol je otočený. Prejdi okolo tabúľ najviac ${X.lim} km/h${d < 0 ? `, ešte ${kde(L + d)}` : ''}.`; if (d < -L) this.hotovo(true, c === 1 ? 'Prešlo to o vlások. Kotol nemá ani škrabanec.' : 'Aj druhé úzke miesto je za nami. Kotol môže do liehovaru.');
    };
  }
}
