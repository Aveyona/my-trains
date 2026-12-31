// Misie Teplárne Košice (data/misie-teplaren.json): koľajová váha s papiermi na vlečke, kvások v pohári, pomaly cez mosty s motorom a zastavenie presne pod závesom.
// Váha na vlečke je skutočná (zmluva so ŽSR, crz.gov.sk), jej presné miesto a záves pri ceste k strojovni sú odhad. Poloha je zo siete koľají (assets/siet), miesta zastavenia v areáli sú v src/mondi.js.
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';

/** kroky, ktoré plní sám vodič, rovnako MYTN_TEPLAREN_VODIC v includes/teplaren.php */
export const VODIC_TEPLAREN = new Set(['tepvaha', 'tepkvas', 'tepmost', 'tepznac']);
const VAHA = { e: 19468, s: 100 } /* spoločný začiatok vlečky, za ním sa koľaje delia */, KROK = 10;
/** značka pod závesom, to isté miesto ako AREALY[-155]; presne = tolerancia v metroch, inak = potiaľ sa ešte dá popotiahnuť */
export const ZAVES = { e: 19448, s: 330, presne: 8, od: 700 };
/** kvások: prvé miešanie po koľkých metroch, rozostup, koľko ich je, koľko sekúnd držať rýchlosť, o koľko km/h sa smie zmeniť, dokedy vydrží */
export const KVAS = { od: 700, krok: 2000, n: 3, drz: 12, od_kmh: 20, tol: 3, cas: 100 };
/** mosty: najviac km/h, koľko mostov, najkratší most, odkiaľ sa brzdí (nákladný vlak zo 100 km/h potrebuje aspoň 800 m) */
export const MOSTY = { v: 30, n: 3, min: 25, od: 1200 };
const kde = (d) => (d >= 1000 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : d < 30 ? Math.max(0, Math.round(d)) + ' m' : Math.round(d / 10) * 10 + ' m'), mat = new THREE.MeshLambertMaterial({ vertexColors: true }), t1 = (x) => x.toFixed(1).replace('.', ',');
const KTORY = ['', 'prvý', 'druhý', 'tretí', 'štvrtý', 'piaty', 'šiesty', 'siedmy', 'ôsmy', 'deviaty'], PORADIE = ['Prvý', 'Druhý', 'Tretí'];

export function pridajTeplaren(P) {
  const kP = P.kPrameni, M = { tepvaha: VAHA, tepznac: ZAVES };
  P.kPrameni = function (k) {
    const m = M[k]; if (!m) return kP.call(this, k); const { net, trat } = this.h, c = net.edges[m.e] && trat.h.celo(1); if (!c || !c.l) return null;
    for (const q of net.ahead(c.l, 1, 2600)) { const d = (m.s - q.from) * q.sign; if (q.e === m.e && d >= 0 && d <= q.len + 0.01) return { e: m.e, s: m.s, sm: q.sign, d: q.d0 + d, od: m.od }; } return null;
  };
  // ------------------------------------------------------------ Čo do uhlia nepatrí: váha ukáže každý vozeň, jeden nesedí s papiermi
  P.z_tepvaha = function () {
    const L = this.kPrameni('tepvaha'); if (!L || L.d < 60) return null; const { net } = this.h, n = Math.max(3, this.h.vlak().voz.length), zly = 1 + Math.floor(Math.random() * n), V = Array.from({ length: n }, () => 74 + Math.round(Math.random() * 50) / 10);
    return { ...L, n, zly, V, i: 0, a: net.at(L.e, L.s, {}), y: net.y(L.e, L.s), t: `O ${kde(L.d)} je na vlečke koľajová váha. Prejdite cez ňu najviac ${KROK} km/h. Pri každom vozni vám poviem, čo je v papieroch a čo ukázala váha. Zapamätajte si ten, ktorý nesedí.` };
  };
  P.s_tepvaha = function (s) { s.bk = this.bok(s, 5) || 1; this.s_meranie(s); };
  P.k_tepvaha = function (s, dt, v, d) {
    if (d > 0) { s.nav = d < 700 ? { lim: KROK } : null; s.txt = d > 700 ? `Koľajová váha je o ${kde(d)}.` : `Váha je o ${kde(d)}. Choď najviac ${KROK} km/h.`; return; }
    s.nav = { lim: KROK }; if (this.rychlo(s, dt, KROK, 'Vlak išiel cez váhu rýchlejšie ako 10 km/h a čísla sa rozsypali. Železo budú hľadať v zásobníku poslepu.')) return;
    const L = this.h.dlzka(), rus = Math.max(8, L - this.h.vlak().voz.reduce((o, q) => o + q.t.m.roz.len, 0)), i = Math.min(s.n, Math.floor((-d - rus) / ((L - rus) / s.n)) + 1); s.pod = Math.min(1, -d / (L + 5));
    s.txt = i < 1 ? 'Cez váhu ide rušeň. Vozne prídu hneď za ním.' : `${i}. vozeň: v papieroch ${t1(s.V[i - 1])} t, na váhe ${t1(s.V[i - 1] + (i === s.zly ? 0.3 : 0))} t.`;
    if (-d < L + 5) return; s.pod = undefined; let iny = s.zly; while (iny === s.zly) iny = 1 + Math.floor(Math.random() * s.n); const o = Math.random() < 0.5 ? [s.zly, iny] : [iny, s.zly]; s.dobre = o.indexOf(s.zly); const N = (q) => (KTORY[q] ? KTORY[q][0].toUpperCase() + KTORY[q].slice(1) : q + '.') + ' vozeň';
    this.pytaj('Váha', 'Vlak je odvážený. Ktorý vozeň je ťažší, než má v papieroch?', N(o[0]), N(o[1]), 40, (q) => (q === s.dobre ? this.hotovo(true, `Presne. ${N(s.zly)} je o tristo kíl ťažší, dáme naň pozor.`) : this.hotovo(false, `${q < 0 ? 'Neodpovedali ste.' : 'Ten sedel.'} Nesedel ${KTORY[s.zly] || s.zly + '.'} vozeň, našla ho až druhá kontrola.`)));
  };
  // ------------------------------------------------------------ Z teplárne do mlyna: kvások kysne a mlynár ho premieša, len keď vlak ide rovnomerne
  P.z_tepkvas = function () { return KVAS.od + KVAS.krok * KVAS.n > this.h.trat.h.koniec() ? null : { i: 0, dr: 0, cas: 0, t: `Kvások mi v pohári rastie a už sa pozerá cez okraj. Trikrát ho musím premiešať. Keď poviem, držte ${KVAS.drz} sekúnd rovnakú rýchlosť, aspoň ${KVAS.od_kmh} km/h.` }; };
  P.k_tepkvas = function (s, dt, v) {
    const k = v * 3.6, d = KVAS.od + s.i * KVAS.krok - Math.abs(this.h.S.dist - s.D0); s.pod = undefined; if (d > 0) { s.txt = `${s.i ? `Premiešané ${s.i} z ${KVAS.n}. ` : ''}Kvások rastie, ${s.i ? 'ďalej' : 'prvýkrát'} ho mlynár premieša o ${kde(d)}.`; return; }
    if (!s.hl) { s.hl = 1; this.h.radio('Mlynár', s.i ? 'Zasa rastie, idem miešať. Držte rýchlosť.' : 'Už je po okraj, idem miešať. Držte rýchlosť.'); }
    if (k < KVAS.od_kmh) { s.dr = 0; s.v0 = undefined; if (k > 1) s.cas += dt / 3; s.txt = `Kvások je po okraj. Choď rovnomerne aspoň ${KVAS.od_kmh} km/h, aby ho mlynár premiešal.`; } else {
      if (s.v0 === undefined || Math.abs(k - s.v0) > KVAS.tol) { s.v0 = k; s.dr = 0; } s.dr += dt; s.cas += dt; s.pod = Math.min(1, s.dr / KVAS.drz); s.txt = `Mlynár mieša. Drž asi ${Math.round(s.v0)} km/h ešte ${Math.max(0, Math.ceil(KVAS.drz - s.dr))} s.`;
      if (s.dr >= KVAS.drz) { s.i++; s.dr = s.cas = s.hl = 0; s.v0 = undefined; if (s.i >= KVAS.n) return this.hotovo(true, 'Klesol a vonia. Pán rušňovodič, vy by ste mohli piecť.'); return; }
    }
    if (s.cas > KVAS.cas) this.hotovo(false, 'Kvások utiekol z pohára rovno na sedadlo. Kúsok zostal, bude stačiť.');
  };
  // ------------------------------------------------------------ Motor pre mesto: najbližšie mosty pomaly
  P.z_tepmost = function () {
    const { net, trat, S } = this.h, c = trat.h.celo(1), v = Math.abs(S.v); if (!c || !c.l) return null; const B = [];
    for (const q of net.ahead(c.l, 1, 6000)) for (const b of net.edges[q.e].br || []) { if (b[1] - b[0] < MOSTY.min) continue; const x = (b[0] - q.from) * q.sign, y = (b[1] - q.from) * q.sign, od = q.d0 + Math.min(x, y), po = q.d0 + Math.max(x, y); if (Math.min(x, y) < 0 || Math.max(x, y) > q.len + 1 || od < v * v / 0.7 + 500) continue; B.push([S.dist + od, S.dist + po]); }
    B.sort((a, b) => a[0] - b[0]); const M = B.slice(0, MOSTY.n); if (!M.length || M[M.length - 1][1] - S.dist > trat.h.koniec()) return null;
    return { M, i: 0, t: `Motor váži toľko ako dva rušne a stojí na jednom vozni. ${M.length === 1 ? 'Najbližší most prejdite' : M.length === 2 ? 'Najbližšie dva mosty prejdite' : 'Najbližšie tri mosty prejdite'} najviac ${MOSTY.v} km/h, prvý je o ${kde(M[0][0] - S.dist)}.` };
  };
  P.k_tepmost = function (s, dt, v) {
    const x = this.h.S.dist, m = s.M[s.i], L = this.h.dlzka(), d = m[0] - x; s.d = Math.max(0, d); s.nav = d < MOSTY.od ? { lim: MOSTY.v } : null; s.pod = undefined;
    if (d > 0) { s.zle = 0; s.txt = `${PORADIE[s.i]} most je o ${kde(d)}.${d < MOSTY.od ? ` Spomaľ na ${MOSTY.v} km/h.` : ''}`; return; }
    if (this.rychlo(s, dt, MOSTY.v, 'Na moste bol vlak rýchlejší ako 30 km/h. Mostár si to zapísal a motor si vedúci prepravy radšej prezrie.')) return; s.pod = Math.min(1, -d / (m[1] - m[0] + L)); s.txt = v * 3.6 > MOSTY.v + 3 ? `Spomaľ na ${MOSTY.v} km/h!` : `Motor ide cez most. Najviac ${MOSTY.v} km/h, kým neprejde celý vlak, ešte ${kde(m[1] + L - x)}.`;
    if (x > m[1] + L && ++s.i >= s.M.length) this.hotovo(true, 'Mosty sú za nami a ani jeden sa nesťažoval. V Margecanoch pozrieme reťaze.');
  };
  // ------------------------------------------------------------ Motor pre mesto: zastaviť presne pri žltej značke
  P.z_tepznac = function () { const L = this.kPrameni('tepznac'), v = Math.abs(this.h.S.v); if (!L || L.d > ZAVES.od || L.d < v * v / 0.9 + 40) return null; const { net } = this.h; return { ...L, a: net.at(L.e, L.s, {}), y: net.y(L.e, L.s), cis: 0, t: `Záves žeriavu je o ${kde(L.d)} a nepohne sa. Zastavte rušňom presne pri žltej značke, tolerancia je ${ZAVES.presne} metrov.` }; };
  P.s_tepznac = function (s) {
    const b = new Builder(), k = this.bok(s, 5) || 1; b.rod([k * 2.75, -0.3, 0], [k * 2.75, 1.9, 0], 0.035, 0x8d9394, 10).box(k * 2.75, 2.15, 0, 0.62, 0.62, 0.04, 0xf2c21a); for (const e of [-1, 1]) b.box(k * 2.75, 2.15, e * 0.026, 0.1, 0.5, 0.012, 0x17191b).box(k * 2.75, 2.15, e * 0.027, 0.5, 0.1, 0.012, 0x17191b);
    const G = (s.G = new THREE.Group()), m = new THREE.Mesh(b.build(), mat); m.castShadow = true; G.add(m); G.position.set(s.a.x, s.y, s.a.z); G.rotation.y = Math.atan2(-s.a.tx * s.sm, -s.a.tz * s.sm); this.h.scene.add(G); const [x, z] = this.bod(s, 3, k * 4.4); this.clovek(s, x, z, s.y, { hore: 0xe07a1c, dole: 0x2a2f36, ciapka: 0xf2f2ee });
  };
  P.k_tepznac = function (s, dt, v, d) {
    const lim = d > 250 ? 25 : d > 60 ? 12 : 6; if (v < 0.05 && Math.abs(d) <= ZAVES.presne) { s.cis += dt; s.txt = 'Stoj, montážnici merajú polohu závesu.'; s.nav = { stoj: s.txt }; if (s.cis > 2) this.hotovo(true, `Sedí to na ${Math.max(1, Math.round(Math.abs(d) * 10)) * 10} centimetrov. Motor beriem.`); return; } s.cis = 0; s.mimo = v < 0.05 && Math.abs(d) < 14 ? (s.mimo || 0) + dt : 0; if (s.mimo > 8) return this.hotovo(false, `Značka je o ${kde(Math.abs(d))} vedľa. Motor dotiahneme bokom.`); /* cieľ misie (AREALY[-155].r) je o kúsok širší, úloha by inak visela a misia by sa nedokončila */
    if (d < -40) return this.hotovo(false, 'Značka je ďaleko za vami. Motor musia dotiahnuť bokom.'); const za = d < -ZAVES.presne;
    s.txt = za ? `Značka je ${kde(-d)} za tebou. Zastav a pomaly cúvni.` : d <= ZAVES.presne ? 'Si pri značke, zastav.' : `Zastav pri žltej značke, je o ${kde(d)}.`; s.nav = { n: 'pri žltej značke', d: Math.abs(d), lim, spat: za ? 1 : 0 };
  };
}
