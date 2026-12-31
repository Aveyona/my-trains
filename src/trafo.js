// Misie zo závodu na transformátory pri Bratislave-Rači (data/misie-trafo.json). Metódy sa pridávajú k triede RadioMisie (src/radio-misie.js), s.nav číta návod (src/navod.js).
// trbal1 až trbal3 = zhodiť balík za jazdy agentovi pri trati, trvec1 až trvec3 = veci zo záhradky na vlečke, trzdv1 a trzdv2 = náklad, ktorý sa za jazdy zdvíha a spúšťa (vo dvojici ho ovláda druhý hráč, inak obsluha).
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { HLAS } from './puchov-ulohy.js';
import { VYSKA, ZONY, HORE, DOLU, STRED, cielVysky, posunVysky, vyskaOk, dalsia, metreTrate, bodTrate, vozenTrafo } from './trafo-ulohy.js';

const kde = (d) => (d >= 1000 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : Math.max(0, Math.round(d / 10) * 10) + ' m'), mat = new THREE.MeshLambertMaterial({ vertexColors: true });
const siet = (b) => { const m = new THREE.Mesh(b.build(), mat); m.castShadow = m.receiveShadow = true; return m; };
// ------------------------------------------------------------ Balík pre cudzieho agenta
/** okno = o koľko metrov môže balík dopadnúť inde, let = koľko sekúnd letí, stal = koľko sekúnd smie vlak pri agentovi stáť */
export const BALIK = { okno: 14, let: 0.9, od: 170, stal: 3 };
const AGENTI = [
  { lim: 40, kto: 'Pán s dáždnikom', t: 'stojí pán s dáždnikom, hoci neprší', o: { hore: 0x8d7a5c, dole: 0x3a3a3f, ciapka: 0x4a4238 }, vec: (b) => b.rod([0, -0.2, 0], [0, 0.9, 0], 0.02, 0x2a2a2a, 6).geo(new THREE.ConeGeometry(0.75, 0.32, 10, 1, true), 0x23262b, new THREE.Matrix4().setPosition(0, 0.95, 0)), ok: 'Pán s dáždnikom balík zdvihol a tvári sa, že ide zo zastávky.' },
  { lim: 30, kto: 'Hubár bez húb', t: 'kľačí hubár, ktorý má v košíku ďalekohľad', o: { hore: 0x55603f, dole: 0x4b4234, ciapka: 0x3f4a2e }, vec: (b) => b.box(0, -0.75, 0, 0.42, 0.26, 0.3, 0xa9793f), ok: 'Balík zmizol v košíku. Hubár tvrdí, že našiel obrovský hríb.' },
  { lim: 20, kto: 'Maliar bez farieb', t: 'stojí maliar a už hodinu maľuje prázdne plátno', o: { hore: 0xd8d4c8, dole: 0x3b4a63, ciapka: 0x7a2f2f }, vec: (b) => b.rod([0, -0.7, 0], [0, -0.35, 0], 0.012, 0xb8864a, 6), ok: 'Posledný balík je za plátnom. Maliar zrazu nemá čas a uteká na autobus.' },
];
// ------------------------------------------------------------ Trpaslík na vlečke: veci na hrane 2004, s = meter hrany (vlak ide od závodu, teda k menším číslam)
export const VLECKA = 2004;
const VECI = [
  { s: 1085, n: 'hojdačka', pred: 'pred hojdačkou', t: 'Na koľaji leží detská hojdačka, priniesol ju vietor.', ok: 'Hojdačka je späť v záhradke. Deti si už našli miesto v rade.', zle: 'Hojdačka má odteraz o jednu nohu menej. Záhradkár z nej spraví lavičku.', f: (b) => { for (const x of [-1.1, 1.1]) for (const z of [-0.7, 0.7]) b.rod([x, 0.1, z], [x, 2.1, 0], 0.045, 0xc23a2c, 8); b.rod([-1.25, 2.1, 0], [1.25, 2.1, 0], 0.05, 0xc23a2c, 8); for (const x of [-0.3, 0.3]) b.rod([x, 2.1, 0], [x, 0.7, 0.12], 0.012, 0x8d9394, 5); b.box(0, 0.68, 0.12, 0.72, 0.05, 0.26, 0xe0b34a); } },
  { s: 640, n: 'bazénik', pred: 'pred bazénikom', t: 'Ďalej na koľaji leží detský bazénik. Je v ňom ešte trochu vody a jedna kačička.', ok: 'Bazénik je preč z koľaje a kačička to prežila bez ujmy.', zle: 'Bazénik urobil veľké prásk. Kačička odletela, hoci je gumená.', f: (b) => { b.geo(new THREE.TorusGeometry(0.95, 0.2, 8, 24).rotateX(Math.PI / 2), 0x3f9bd1, new THREE.Matrix4().setPosition(0, 0.32, 0)).geo(new THREE.TorusGeometry(0.95, 0.18, 8, 24).rotateX(Math.PI / 2), 0xf2f0e6, new THREE.Matrix4().setPosition(0, 0.6, 0)).geo(new THREE.CylinderGeometry(0.9, 0.9, 0.05, 24), 0x7cc4e6, new THREE.Matrix4().setPosition(0, 0.42, 0)).geo(new THREE.SphereGeometry(0.13, 10, 8), 0xf4c81e, new THREE.Matrix4().setPosition(0.3, 0.53, 0.2)).geo(new THREE.SphereGeometry(0.08, 8, 6), 0xf4c81e, new THREE.Matrix4().setPosition(0.38, 0.68, 0.2)); } },
  { s: 130, n: 'trpaslík', pred: 'pred trpaslíkom', t: 'Uprostred koľaje stojí sadrový trpaslík, usmieva sa a neuhýba.', ok: 'Trpaslík nastúpil do kabíny. Záhradkár prosí, aby ste ho odviezli na výstavu do Pezinka.', zle: 'Trpaslík odskočil do trávy a má odbité ucho. Na výstavu chce ísť aj tak, sedí už v kabíne.', f: (b) => { const M = (y, z = 0, x = 0) => new THREE.Matrix4().setPosition(x, y, z); b.geo(new THREE.CylinderGeometry(0.3, 0.34, 0.12, 14), 0x6f8f4a, M(0.06)).box(-0.12, 0.2, -0.05, 0.16, 0.18, 0.28, 0x3a2a1c).box(0.12, 0.2, -0.05, 0.16, 0.18, 0.28, 0x3a2a1c).geo(new THREE.SphereGeometry(0.27, 14, 10), 0x2f5fa8, M(0.5)).geo(new THREE.SphereGeometry(0.19, 14, 10), 0xe7b595, M(0.86)).geo(new THREE.ConeGeometry(0.17, 0.36, 10).rotateX(Math.PI), 0xf3f1ea, M(0.68, -0.1)).geo(new THREE.ConeGeometry(0.21, 0.5, 14), 0xc9241d, M(1.18)).geo(new THREE.SphereGeometry(0.045, 8, 6), 0xd98a72, M(0.86, -0.2)); for (const x of [-0.07, 0.07]) b.geo(new THREE.SphereGeometry(0.025, 8, 6), 0x1c1a18, M(0.91, -0.175, x)); for (const x of [-0.29, 0.29]) b.rod([x * 0.8, 0.62, 0], [x * 1.1, 0.4, -0.12], 0.06, 0x2f5fa8, 8); } },
];
const ODNOS = 7.5; // ako dlho záhradkár vec odnáša (s)

/** zvislá poloha nákladu na vozni; nk = sieť nákladu */
export const zdvihni = (voz, h) => { const w = vozenTrafo(voz); if (w && w.nk) w.nk.position.y = h / 100; return w; };
/** kde je vozeň s transformátorom, v metroch od brány závodu; null = mimo trasy */
export const metreVozna = (net, voz) => { const w = vozenTrafo(voz); return w ? metreTrate(net, w.G.position.x, w.G.position.z) : null; };
const uprav = (z) => (z[2] > 0 ? 'zdvihnúť' : 'spustiť'), vyska = (h) => (Math.abs(h) < 0.5 ? 'v jazdnej polohe' : `${Math.abs(Math.round(h))} cm ${h > 0 ? 'nad' : 'pod'} jazdnou polohou`);

export function pridajTrafo(P) {
  const kP = P.kPrameni, uprac = P.uprac;
  P.kPrameni = function (k) {
    const { net, trat } = this.h, i = /^trvec[123]$/.test(k) ? +k[5] - 1 : -1;
    if (i >= 0) { const c = net.edges[VLECKA] && trat.h.celo(1), s = VECI[i].s; if (!c || !c.l) return null; for (const q of net.ahead(c.l, 1, 2600)) { if (q.e !== VLECKA || q.sign > 0) continue; const d = q.from - s; if (d >= 0 && d <= q.len + 0.01) return { e: VLECKA, s, sm: -1, d: q.d0 + d, od: 520 }; } return null; }
    if (ZONY[k]) { const m = metreVozna(net, this.h.vlak().voz), z = ZONY[k][0]; return m === null || m > z[0] - 10 ? null : { d: z[0] - m, od: k === 'trzdv1' ? 500 : 900 }; } return kP.call(this, k);
  };
  P.uprac = function (s) { uprac.call(this, s); if (ZONY[s.k]) zdvihni(this.h.vlak().voz, 0); };

  AGENTI.forEach((A, i) => {
    const k = 'trbal' + (i + 1);
    P['z_' + k] = function () { const b = this.miesto(this.od + 350, 2600, 150, 5.5); if (!b || b.d + 1200 > this.h.trat.h.koniec()) return null; return { ...b, st: 0, t: `O ${kde(b.d)} pri trati ${A.t}. To je náš človek, teda vlastne ich. Spomaľte na ${A.lim} km/h, nezastavujte a zhoďte mu balík rovno k nohám.` }; };
    P['s_' + k] = function (s) {
      const [x, z] = this.bod(s, 0, s.bk * 5), C = this.clovek(s, x, z, s.y, A.o, { nastroj: A.vec }); C.cakaj(1e6, i === 1 ? 'klaci' : 'volny', Math.atan2((s.a.x - x) * -1, (s.a.z - z) * -1));
      const b = new Builder(); b.box(0, 0.12, 0, 0.42, 0.24, 0.3, 0xa87a48).box(0, 0.125, 0, 0.44, 0.25, 0.05, 0xe9e2cf).box(0, 0.125, 0, 0.05, 0.25, 0.32, 0xe9e2cf); const G = (s.G = new THREE.Group()); s.bal = siet(b); s.bal.visible = false; G.add(s.bal);
      if (i === 2) { const e = new Builder(); for (const q of [-0.4, 0.4]) e.rod([q, 0, 0], [0, 1.7, 0], 0.025, 0x9a6b3a, 6); e.rod([0, 0, 0.5], [0, 1.6, 0], 0.025, 0x9a6b3a, 6).box(0, 1.2, -0.06, 0.9, 0.7, 0.04, 0xf5f2ea); const m = siet(e), [px, pz] = this.bod(s, 1, s.bk * 5.2); m.position.set(px, this.h.ces.zem(px, pz, s.y), pz); m.rotation.y = Math.random() * 6; G.add(m); } this.h.scene.add(G);
    };
    /** balík letí dopredu s vlakom a padá k agentovi */
    P['k_' + k] = function (s, dt, v, d) {
      const kmh = v * 3.6, X = BALIK; if (s.let !== undefined) { s.txt = 'Balík letí…'; s.let += dt; const t = Math.min(1, s.let / X.let), u = s.u0 + (s.u1 - s.u0) * t; if (s.bal) { const [x, z] = this.bod(s, u, s.bk * (1.6 + 2.6 * t)), y = this.h.ces.zem(x, z, s.y); s.bal.visible = true; s.bal.position.set(x, y + 2.2 * (1 - t * t), z); s.bal.rotation.set(t < 1 ? t * 5 : 0, t * 3, 0); }
        if (s.let < X.let + 0.7) return; const r = s.u1, a = Math.round(Math.abs(r)); if (s.rychlo) return this.hotovo(false, 'Balík sa pri tej rýchlosti rozsypal a výkresy lietajú po poli. Agent ich zbiera do klobúka.'); return Math.abs(r) <= X.okno ? this.hotovo(true, A.ok) : this.hotovo(false, `Balík dopadol ${a} m ${r < 0 ? 'pred' : 'za'} miesto. ${A.kto} sa tvári, že ho nevidel, lebo by ho musel hľadať.`); }
      if (d < 700 && d > -X.okno && v < 0.5) { s.st += dt; if (s.st > X.stal) { s.otazka = null; return this.hotovo(false, 'Vlak zastavil a to je podozrivé. Agent zmizol v kríkoch aj s dáždnikom, ktorý nebol jeho.'); } }
      if (d < -X.okno - 6) { s.otazka = null; return this.hotovo(false, `${A.kto} zostal vzadu bez balíka a máva. Nenápadné to nie je.`); }
      s.nav = d < 900 ? { lim: A.lim } : {}; if (d < X.od && !s.otazka && this.T > (s.tC || 0)) this.pytaj(A.kto, i ? 'Pst.' : 'Pst, tu som.', 'Zhodiť balík', 'Ešte počkať', 60, (n) => { if (n === 0) { const q = this.s.d, w = Math.abs(this.h.S.v); s.let = 0; s.u0 = -q; s.u1 = w * X.let - q; s.rychlo = w * 3.6 > A.lim + 5; this.h.snd.beep(420, 0.1); } else s.tC = this.T + 1.5; });
      if (s.otazka) { s.otazka.do = this.T + Math.max(1, d / Math.max(1, v)); s.otazka.text = `${A.kto} je o ${Math.max(0, Math.round(d / 5) * 5)} m. Balík letí ešte kúsok s vlakom, zhoď ho chvíľu pred ním.${kmh > A.lim + 5 ? ` Spomaľ na ${A.lim} km/h!` : ''}`; } else s.txt = `Pri trati ${A.t}, je o ${kde(d)}. Spomaľ na ${A.lim} km/h a nezastavuj.`;
    };
  });

  VECI.forEach((V, i) => {
    const k = 'trvec' + (i + 1);
    P['z_' + k] = function () { const L = this.kPrameni(k); if (!L || L.d < 45) return null; const { net } = this.h; return { ...L, a: net.at(L.e, L.s, {}), y: net.y(L.e, L.s), t: `${V.t} Choďte pomaly, zastavte čo najbližšie a zatrúbte, záhradkár to počuje.` }; };
    P['s_' + k] = function (s) { const b = new Builder(); V.f(b); const G = (s.G = new THREE.Group()), m = siet(b); G.add(m); G.position.set(s.a.x, s.y + 0.05, s.a.z); G.rotation.y = Math.atan2(s.a.tx, s.a.tz) + (i === 0 ? 0.35 : i === 2 ? Math.PI : 0); /* trpaslík sa pozerá na vlak */ this.h.scene.add(G); const [x, z] = this.bod(s, 3, i === 2 ? -7 : 9); /* pri trpaslíkovi sú vpravo koľaje stanice, záhradkár čaká vľavo */ this.clovek(s, x, z, s.y, { hore: [0x8a3b32, 0x3f6b46, 0x3f6b46][i], dole: 0x46505c, ciapka: 0xd9c58a }); };
    P['k_' + k] = function (s, dt, v, d) {
      const c = s.C && s.C[0];
      if (s.nesie !== undefined) { s.nesie += dt; s.nav = { stoj: 'Záhradkár je na koľaji.' }; s.txt = 'Stoj, záhradkár je na koľaji.'; const t = s.nesie; if (c && s.G && t > 3.2) { s.G.position.set(c.x + Math.sin(c.a) * -0.7, c.y + (i === 1 ? 0.7 : 0.45), c.z + Math.cos(c.a) * -0.7); }
        if (v > 0.6 && t < ODNOS) { s.zle += dt; if (s.zle > 1.5) return this.hotovo(false, 'Vlak sa pohol priskoro a záhradkár musel odskočiť. Vec je preč, no dobrú náladu si vzal so sebou.'); } if (t > ODNOS) { if (i === 2 && s.G) s.G.visible = false; this.hotovo(true, `${s.kolko <= 8 ? `Len ${s.kolko} m, to je presnosť! ` : ''}${V.ok}`); } return; }
      if (d < 1.2 && !s.naraz) { s.naraz = 1; if (s.G) s.G.visible = false; this.h.snd.beep(180, 0.3); return this.hotovo(false, V.zle); }
      const blizko = d <= 40; if (v < 0.05 && blizko) { s.nav = { stoj: `Zatrúb (D), záhradkár odnesie ${['hojdačku', 'bazénik', 'trpaslíka'][i]}.` }; s.txt = s.nav.stoj; if (s.zahukal) { s.nesie = 0; s.kolko = Math.max(1, Math.round(d)); this.h.radio('Záhradkár', ['Už bežím! Vydržte, prosím.', 'Idem, idem! Len si obujem čižmy.', 'Ó, tu si, ty jeden! Hľadám ťa od jari.'][i]); if (c) { const L = i === 2 ? -1 : 1, [ax, az] = this.bod(s, 0, L), [bx, bz] = this.bod(s, 2, L * (i === 2 ? 8 : 10)); c.r = 3; c.chod(ax, az).cakaj(0.8, 'praca').chod(bx, bz, 2.4); } } return; }
      s.nav = { n: V.pred, d: Math.max(0, d - 6) }; s.txt = v < 0.05 ? `Popojdi bližšie, ${V.n} je ešte o ${Math.round(d)} m.` : d < 60 ? `Zastav tesne ${V.pred}, ostáva ${Math.round(d)} m.` : `${V.n[0].toUpperCase() + V.n.slice(1)} leží na koľaji o ${kde(d)}. Choď pomaly a zastav čo najbližšie.`;
    };
  });

  for (const k of Object.keys(ZONY)) {
    P['z_' + k] = function () { const L = this.kPrameni(k); return L ? { ...L, h: 0, kto: HLAS.meno || 'Obsluha vozňa', zas: 0, bolo: null, t: k === 'trzdv1' ? `Transformátor visí medzi dvoma polovicami vozňa. ${HLAS.meno ? `${HLAS.meno} ho za jazdy` : 'Obsluha ho za jazdy'} zdvíha nad rampy a spúšťa pod mosty. Choďte najviac ${VYSKA.lim} km/h a spomaľte, keď nestíha.` : `Pred nami je hlavná trať a znova úzke miesta, posledné je nástupište. Pri nich choďte najviac ${VYSKA.lim} km/h a sledujte výšku nákladu.` } : null; };
    /** tabule pri vymyslených miestach: šípka hore alebo dolu */
    P.tabule = function (s) { const G = (s.G = new THREE.Group()), { net } = this.h; for (const z of ZONY[s.k]) { if (z[4]) continue; const q = bodTrate(net, z[0] - 25), x = q.x - q.tz * 3.1, w = q.z + q.tx * 3.1; if (net.near(x, w, 12, -1) < 2.3) continue; const b = new Builder(); b.rod([0, -0.4, 0], [0, 2.3, 0], 0.045, 0x8f9598, 8).box(0, 2.35, 0, 0.8, 0.8, 0.04, 0xf2c21a).box(0, 2.35, -0.025, 0.12, 0.5, 0.02, 0x17191b); for (const e of [-1, 1]) b.rod([0, 2.35 + z[2] * 0.3, -0.03], [e * 0.2, 2.35 + z[2] * 0.08, -0.03], 0.04, 0x17191b, 6); const m = siet(b); m.position.set(x, this.h.ces.zem(x, w, 0), w); m.rotation.y = Math.atan2(q.tx, q.tz); G.add(m); } this.h.scene.add(G); };
    P['k_' + k] = function (s, dt, v) {
      const { net } = this.h, voz = this.h.vlak().voz, m = metreVozna(net, voz); if (m === null) return this.hotovo(null, 'Vlak ide inou koľajou, náklad ostane v jazdnej polohe.'); if (!s.G) this.tabule(s);
      const h2 = HLAS.meno, z = dalsia(k, m); if (h2) s.kto = h2; if (!z) { zdvihni(voz, 0); return this.hotovo(true, s.zas ? 'Úzke miesta sú za nami. Raz to škrablo, na obale ostala čiara.' : k === 'trzdv1' ? 'Prvé úzke miesta sú za nami a náklad nemá ani škrabanec.' : 'Aj nástupište je za nami. Obsluha si utiera čelo a Nové Mesto je kúsok.'); }
      const o = z[0] - m, ok = vyskaOk(z, s.h), ciel = h2 ? cielVysky(HLAS.n) : o < VYSKA.vidi ? cielVysky(z[2] > 0 ? HORE : DOLU) : 0; s.h = posunVysky(s.h, ciel, dt * (h2 ? VYSKA.v : VYSKA.sam)); zdvihni(voz, s.h); s.d = Math.max(0, o); const blizko = o < VYSKA.brzdi; s.nav = blizko ? { lim: VYSKA.lim } : {}; /* medzi úzkymi miestami ide vlak bežne */ s.pod = (s.h - VYSKA.dolu) / (VYSKA.hore - VYSKA.dolu);
      if (o < 60 && this.rychlo(s, dt, VYSKA.lim, 'Vlak išiel prirýchlo, náklad sa rozkýval a obsluha ho nestíhala dvíhať.')) return;
      if (o < 0 && m < z[1] && !ok && v > 0.3 && s.bolo !== z) { s.bolo = z; s.zas++; this.h.snd.beep(170, 0.35); if (s.zas > 1) return this.hotovo(false, 'Náklad zavadil druhýkrát. Transformátor je v poriadku, no obal pôjde na opravu.'); this.h.radio(s.kto, `Škrablo to! ${z[2] > 0 ? 'Náklad bol prinízko.' : 'Náklad bol privysoko.'} Ešte raz a nedovolia nám ísť ďalej.`); }
      if (o < 45 && o > 0 && !ok) { s.nav = { stoj: `Zastav, náklad treba ešte ${uprav(z)}.` }; s.txt = `${s.nav.stoj} Je ${vyska(s.h)}.`; return; }
      s.txt = `${o > 0 && blizko ? `Najviac ${VYSKA.lim} km/h. ` : ''}${z[3][0].toUpperCase() + z[3].slice(1)}${o > 0 ? ` je o ${kde(o)}` : ', ešte ' + kde(z[1] - m)}. Náklad je ${vyska(s.h)}${ok ? ', to stačí.' : `, treba ho ${uprav(z)}.${o < VYSKA.vidi + 60 ? ' Spomaľ, kým sa to stihne.' : ''}`}`;
    };
  }
}

/** druhý hráč pri čerpadle: vidí, čo príde, a posiela povely; K = Karci (src/karci.js), i = poradie úlohy, key = trzdv1 alebo trzdv2 */
export function zdvihac(K, d, i, key, T) {
  const { volby, snd } = K.h, voz = K.h.voz(), m = metreVozna(K.h.net(), voz), H = K.hrac(d); if (H) H.akcia = null; if (K.zdk !== key + d.s) { K.zdk = key + d.s; K.zdh = 0; } K.zdn = d.karp && d.karp[0] === i && d.karp[1] ? d.karp[1] : STRED; // posledný povel si pamätá server
  const z = m === null ? null : dalsia(key, m); if (m !== null && !z) { if (!K.ide) K.posli({ akcia: 'karkrok', i }); zdvihni(voz, 0); volby.ukaz('karci', { nadpis: 'Čerpadlo', text: 'Úzke miesta sú za vami, dobrá práca.', volby: [] }); return; }
  K.zdh = posunVysky(K.zdh, cielVysky(K.zdn), T * VYSKA.v); zdvihni(voz, K.zdh); const daj = (n) => () => { if (K.ide || K.zdn === n) return; snd.beep(n === HORE ? 880 : 520, 0.08); K.posli({ akcia: 'karkrok', i, n }); };
  const o = z ? z[0] - m : 0, t = !z ? 'Drž sa čerpadla, vlak sa rozbieha.' : vyskaOk(z, K.zdh) ? `${o > 0 ? `O ${kde(o)}` : 'Teraz'} ${z[3]}. Výška stačí, nechaj ju tak.` : `${o > 0 ? `O ${kde(o)}` : 'Teraz'} ${z[3]}: náklad treba ${uprav(z)}!`;
  volby.ukaz('karci', { nadpis: 'Čerpadlo', pod: vyska(K.zdh), text: `<b>Teraz:</b> ${t}`, volby: [[HORE, 'Hore'], [DOLU, 'Dolu']].map(([n, x]) => ({ t: x + (K.zdn === n ? ' ✓' : ''), main: z && !vyskaOk(z, K.zdh) && (z[2] > 0) === (n === HORE) ? 1 : 0, f: daj(n) })) });
}
