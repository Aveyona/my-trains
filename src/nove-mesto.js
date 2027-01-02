// Misie dvoch areálov v Novom Meste nad Váhom: výhybkáreň (data/misie-vyhybkaren.json) a obilné silo (data/misie-nove-mesto-silo.json). Metódy sa pridávajú k triede RadioMisie (src/radio-misie.js), miesta v areáli sú v src/mondi.js.
// Povodeň: tri merania vody nad koľajou a chodec pred rušňom. Návnada: pozornosť špióna. Klíčiaci jačmeň: poklopy podľa počasia. Výhybka cez okraj vozňa: úzke miesta podľa hlásení druhého hráča. Tri pravdy: kto z troch prezradil stanicu. Pena: rýchlosť, stierače a piesok.
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';

/** kroky, ktoré plní sám vodič; pomocníkovi sa nerátajú, rovnako na serveri includes/nove-mesto.php */
export const VODIC_NM = new Set(['nprevys', 'npravdy', 'nfot1', 'nfot2', 'nfot3', 'npena', 'nklici']);
const kde = (d) => (d >= 1000 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : Math.max(0, Math.round(d / 10) * 10) + ' m'), obm = (a, x, b) => Math.max(a, Math.min(b, x)), nah = (L) => L[Math.random() * L.length | 0];
const mat = new THREE.MeshLambertMaterial({ vertexColors: true });

/** zaplavený úsek hneď za stanicou smerom na Trenčianske Bohuslavice, na oboch hlavných koľajach (assets/siet/-15_4.json): hrana → metre prvej značky; obe idú na sever s rastúcimi metrami */
export const VODA = { E: { 4950: 200, 4946: 121 }, po: 160, od: 70, dl: 480, lim: 10, meraj: 12, presne: 25 };
/** návnada: koľko sekúnd treba udržať pozornosť, o koľko klesá za sekundu a o koľko ju zdvihne zapískanie */
export const NAVNADA = { s: 75, pokles: 2.2, pisk: 24, malo: 15, vela: 92 };
/** výhybka cez okraj vozňa: o koľko metrov je prvé úzke miesto, druhé a miesto na zastavenie, dĺžka úzkeho miesta, rýchlosť v ňom, čakanie na protiidúci vlak */
/** brzdná dráha nákladného vlaku z v na w (m/s) aj so zásobou, v metroch */
export const brzdna = (v, w = 0) => Math.max(0, v * v - w * w) / 0.62 + 350;
export const PREVYS = { M: [2900, 5100, 7000], krok: 60, dl: 160, lim: 30, caka: 22, ticho: 25 };
export const KLICI = { kol: 5, medzi: 1100, zle: 3 }, PENA = { od: 1000, dl: 4000, min: 30, max: 55 };
export const TROJA = ['skladník Hruška', 'kreslič Vrabec', 'šofér Kohút'], STANICE3 = ['Trenčianske Bohuslavice', 'Melčice', 'Kostolná-Záriečie'];

const DV = { spol: null }, NAV = { n: 0, t: -1e9 };
/** dvojica hráčov zo src/spolocne.js, dostane ju pri štarte src/karci.js */
export const nastavDvojicuNm = (spol) => { DV.spol = spol; };
const druhy = () => { const s = DV.spol, d = s && s.d; return d && d.vediem && d.rola === 'vozmajster' && s.druhy() ? d : null; };
/** čo vidí druhý hráč: 901 až 949 = úzke miesto o (n − 901) × 60 m, 951 až 999 = zastavenie pred protiidúcim vlakom; nižšie čísla patria skládke v Žiline */
export const navVonNm = (m) => (m && m.vl === 'hnmv1' && performance.now() - NAV.t < 1500 && NAV.n ? { nav: NAV.n } : {});
const HLAS = { 1: 'Voľno, pokračuj.', 2: `Spomaľ na ${PREVYS.lim}, blíži sa úzke miesto.`, 3: 'Krokom, už sme blízko.', 4: 'Stoj! Oproti ide vlak.' };

/** tri pravdy jednej jazdy: ktorému podozrivému vodič povedal ktorú stanicu a kto z nich ju prezradil */
let TAJ = null;
const novaTaj = () => (TAJ = { S: [null, null, null], vin: Math.random() * 3 | 0 });
/** stanica, na ktorej čaká fotograf; keď sa rozdelenie nepodarilo, vyberie sa náhodne */
const fotStanica = () => { if (!TAJ) novaTaj(); return TAJ.S[TAJ.vin] || (TAJ.nah ??= nah(STANICE3)); };

/** veta počasia, správna voľba (1 = otvoriť) a počasie po nej */
const OBLOHA = [
  ['Slnko vyliezlo spoza mrakov a fúka suchý vietor.', 1, 'jasno'], ['Od Považského Inovca sa ženie čierny mrak.', 0, 'dazd'], ['Teraz svieti slnko, no vlak pred vami hlási lejak hneď za zákrutou.', 0, 'dazd'],
  ['Prestalo pršať a obloha sa trhá. Vlak pred vami hlási sucho.', 1, 'jasno'], ['Prvé kvapky na skle.', 0, 'dazd'], ['Mraky odišli na východ, pred nami je modro.', 1, 'jasno'],
];

export function pridajNoveMesto(P) {
  const kP = P.kPrameni, upr = P.uprac;
  P.uprac = function (s) { for (const o of s.vis || []) { o.removeFromParent(); if (o.geometry) o.geometry.dispose(); } s.vis = null; if (s.dom) { s.dom.remove(); s.dom = null; } return upr.call(this, s); };
  // ------------------------------------------------------------ povodeň v auguste 1925 (misia Voda siaha k stanici)
  P.kPrameni = function (k) {
    const m = /^nvoda([123])$/.exec(k); if (!m) return kP.call(this, k); const { net, trat } = this.h, c = trat.h.celo(1); if (!c || !c.l) return null;
    for (const q of net.ahead(c.l, 1, 2600)) { if (VODA.E[q.e] === undefined || q.sign < 0) continue; const s = VODA.E[q.e] + (m[1] - 1) * VODA.po, d = s - q.from; if (d >= -5 && d <= q.len + 0.01) return { e: q.e, s, sm: 1, d: q.d0 + d, od: 900 }; } return null;
  };
  for (const i of [0, 1, 2]) {
    P['z_nvoda' + (i + 1)] = function () { const L = this.kPrameni('nvoda' + (i + 1)), v = Math.abs(this.h.S.v), { net } = this.h; if (!L || L.d < v * v / 0.9 - 1) return null; return { ...L, i, cis: 0, vod: 18 + i * 7 + (Math.random() * 6 | 0), a: net.at(L.e, L.s, {}), y: net.y(L.e, L.s), t: i ? `Pokračujte krokom. ${i === 1 ? 'Druhá' : 'Posledná'} značka je o ${kde(L.d)}, tam odmeriame vodu znova.` : `Voda siaha až ku koľajniciam. Choďte najviac ${VODA.lim} km/h za človekom s tyčou a o ${kde(L.d)} zastavte pri žltej značke, odmeriame vodu.` }; };
    P['s_nvoda' + (i + 1)] = function (s) {
      const { net } = this.h, E = net.edges[s.e], z0 = Math.max(0, VODA.E[s.e] - VODA.od), z1 = Math.min(E.len, z0 + VODA.dl + VODA.od), n = 28, p = [], ix = [], x0 = s.a.x, y0 = s.y, zz = s.a.z, G = (s.G = new THREE.Group());
      for (let k = 0; k <= n; k++) { const q = z0 + (z1 - z0) * k / n, a = net.at(s.e, q, {}), y = net.y(s.e, q) - 0.27, sir = 85 * Math.min(1, 0.35 + Math.min(k, n - k) * 0.12); for (const o of [-sir, sir]) p.push(a.x - a.tz * o - x0, y - y0, a.z + a.tx * o - zz); if (k) { const b = k * 2; ix.push(b - 2, b, b - 1, b - 1, b, b + 1); } }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); const w = new THREE.Mesh(g, new THREE.MeshPhongMaterial({ color: 0x6d6146, transparent: true, opacity: 0.86, shininess: 70, specular: 0x9aa5ab, side: THREE.DoubleSide, depthWrite: false })); w.receiveShadow = true; w.renderOrder = 1; G.add(w);
      const b = new Builder(); for (let k = 0; k < 3; k++) { const a = net.at(s.e, Math.min(E.len, VODA.E[s.e] + k * VODA.po), {}), y = net.y(s.e, Math.min(E.len, VODA.E[s.e] + k * VODA.po)) - y0, X = a.x + a.tz * 2.6 - x0, Z = a.z - a.tx * 2.6 - zz; b.rod([X, y - 1.2, Z], [X, y + 1.7, Z], 0.045, 0xe9b61c, 10); for (let j = 0; j < 6; j++) b.rod([X, y - 0.2 + j * 0.3, Z], [X, y - 0.12 + j * 0.3, Z], 0.05, 0x1c1e20, 10); }
      const m = new THREE.Mesh(b.build(), mat); m.castShadow = true; G.add(m); G.position.set(x0, y0, zz); this.h.scene.add(G);
      const q = this.h.trat.bod(Math.max(16, Math.min(s.d - 2, 24))); if (q) { const [x, z] = this.bod(q, 0, 0); s.ch = this.clovek(s, x, z, q.y, { hore: 0x4c4a40, dole: 0x2d2a26, ciapka: 0x2b2622 }, { nastroj: (t) => t.rod([0, -0.62, 0.9], [0, -0.62, -1.5], 0.022, 0xb08a52, 8) }); }
    };
    P['k_nvoda' + (i + 1)] = function (s, dt, v, d) {
      if (s.ch && s.ch.volny && !s.stoji && d > 8 && d < 400) { const q = this.h.trat.bod(22); if (q) { const c = this.h.center, D = Math.hypot(s.ch.x - c.x, s.ch.z - c.z), [x, z] = this.bod(q, 0, 0); if (D < 26 || D > 90) s.ch.chod(x, z, D > 90 ? 40 : 3.1); } }
      if (d < -40) return this.hotovo(false, 'Prešiel si značku a vodu nikto neodmeral. Koľaj za tebou musí prezrieť traťmajster.');
      if (s.stoji) { if (v > 0.5) { s.stoji = 0; s.pod = undefined; return; } s.cis += dt; const caka = this.h.pomoc && this.h.pomoc(); s.pod = Math.min(caka ? 0.97 : 1, s.cis / VODA.meraj); s.txt = 'Stoj, meria sa voda nad koľajou.'; s.nav = { stoj: s.txt }; if (s.cis >= VODA.meraj && !caka) this.hotovo(true, [`Voda siaha ${s.vod} cm pod temeno koľajnice, štrk drží. Choďte krokom ďalej.`, `Tu je ${s.vod} cm vody, vlak ešte prejde. Dymnica ostane suchá.`, `Posledné meranie, ${s.vod} cm. Za značkou koľaj stúpa a je na suchu.`][i]); return; }
      if (v < 0.05 && Math.abs(d) <= VODA.presne) { s.stoji = 1; return; } if (d < (i ? 130 : 80) && this.rychlo(s, dt, VODA.lim, 'Išiel si príliš rýchlo a vlna podmyla štrk. Koľaj musia prezrieť, až keď voda opadne.')) return;
      s.nav = { n: 'pri žltej značke', d: Math.max(0, d), lim: i || d < 170 ? VODA.lim : d < 380 ? 20 : 40 }; s.txt = v * 3.6 > VODA.lim + 3 && d < (i ? 420 : 170) ? `Spomaľ, vo vode choď najviac ${VODA.lim} km/h!` : d < 0 ? 'Zastav hneď, značka je už pri tebe.' : `Choď krokom za človekom s tyčou a zastav pri žltej značke o ${kde(d)}.`;
    };
  }
  // ------------------------------------------------------------ návnada pre špióna v máji 1938 (misia Vlak ako návnada)
  P.z_nnavnada = function () { const x = this.h.pred().find((q) => this.h.net.stations[q.st].name === 'Nové Mesto nad Váhom'), v = Math.abs(this.h.S.v), b = x && this.h.trat.bod(x.d); if (!b || x.d < v * v / 0.9 + 80) return null; return { ...b, d: x.d, poz: 55, drz: 0, malo: 0, vela: 0, t: 'V Novom Meste zastavte pri nástupišti. Špión tam sedí na lavičke s novinami. Musí pozerať na vás, nie na Čachtickú spojku.' }; };
  P.s_nnavnada = function (s) { const k = this.bok(s, 5) || 1, [x, z] = this.bod(s, 6, k * 4.4); this.clovek(s, x, z, s.y, { hore: 0x6a5f4c, dole: 0x3a352e, ciapka: 0x4a4236 }).cakaj(9999, 'zapisuje', Math.atan2(this.bod(s, 6, 0)[0] - x, this.bod(s, 6, 0)[1] - z) + Math.PI); };
  P.k_nnavnada = function (s, dt, v, d) {
    if (d < -220) return this.hotovo(false, 'Stanicou si len prešiel. Špión zložil noviny a išiel sa pozrieť na spojku.');
    if (!s.f) { if (v < 0.05 && Math.abs(d) < 200) { s.f = 1; s.stoji = 1; s.cis = 0; return; } s.nav = { n: 'v stanici Nové Mesto nad Váhom', d: Math.max(0, d), lim: d < 500 ? 40 : 0 }; s.txt = `Zastav v stanici Nové Mesto nad Váhom, je o ${kde(d)}.`; return; }
    if (v > 1.5) return this.hotovo(false, 'Odišiel si priskoro. Špión pribehol na koniec nástupišťa a uvidel aj druhý vlak.');
    if (s.stoji) { s.cis += dt; const caka = this.h.pomoc && this.h.pomoc(); s.txt = 'Stoj, pod plachtami sa zapaľuje mokré seno, nech je veľa dymu.'; s.nav = { stoj: s.txt }; if (s.cis > 8 && !caka) { s.stoji = 0; this.dymSena(s); this.h.radio('Výpravca', 'Dymí sa z vás parádne, celé nástupište sa pozerá. Teraz občas zapískajte, skutočný transport práve ide po spojke.'); } return; }
    if (s.zahukal) { const rychlo = this.T - (s.tP ?? -99) < 4; s.tP = this.T; s.poz += NAVNADA.pisk * (rychlo ? 1.5 : 1); } s.poz = obm(0, s.poz - NAVNADA.pokles * dt, 110); s.drz += dt; s.malo = s.poz < NAVNADA.malo ? s.malo + dt : 0; s.vela = s.poz > NAVNADA.vela ? s.vela + dt : 0; s.pisk = s.poz < 42; s.pod = Math.min(1, s.drz / NAVNADA.s);
    if (s.malo > 7) return this.hotovo(false, 'Špión sa začal nudiť, zložil noviny a pozrel sa opačným smerom. Transport na spojke si stihol zapísať.'); if (s.vela > 4) return this.hotovo(false, 'Toľko pískania mu bolo podozrivé. Pochopil, že ho niekto zdržiava, a rozbehol sa ku spojke.');
    s.txt = `Pozornosť špióna ${Math.round(Math.min(100, s.poz))} zo 100. ${s.poz > 75 ? 'Dosť, chvíľu nepískaj, bolo by to podozrivé.' : s.pisk ? 'Klesá, zapískaj!' : 'Kreslí si váš vlak do zošita. Čakaj.'}`; s.nav = { stoj: s.txt }; if (s.drz >= NAVNADA.s) this.hotovo(true, 'Transport je za spojkou a nikto si ho nevšimol. Špión má v zošite štyri strany o vlaku so senom.');
  };
  /** dym z mokrého sena nad prvým vozňom: sivé gule, ktoré stúpajú a miznú */
  P.dymSena = function (s) { const w = this.h.vlak().voz[0]; if (!w || !w.G) return; const g = new THREE.SphereGeometry(1, 10, 7), G = new THREE.Group(); G.dym = 1; for (let i = 0; i < 9; i++) { const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ color: 0xb9b7ae, transparent: true, opacity: 0.4, depthWrite: false })); m.f = i / 9; G.add(m); } w.G.add(G); (s.vis = s.vis || []).push(G); s.dym = G; };
  // ------------------------------------------------------------ jačmeň, ktorý klíči (misia Vlak, ktorý klíči)
  P.z_nklici = function () { if (KLICI.medzi * KLICI.kol + 800 > this.h.trat.h.koniec()) return null; const L = [...OBLOHA].sort(() => Math.random() - 0.5), o = []; for (const q of L) if (o.length < KLICI.kol && !(o.length > 1 && o.at(-1)[1] === q[1] && o.at(-2)[1] === q[1])) o.push(q); while (o.length < KLICI.kol) o.push(OBLOHA[o.at(-1)[1] ? 1 : 0]); return { L: o, i: 0, rast: 0, otv: 0, t: 'Jačmeň navlhol a začína klíčiť. Na slnku mu treba otvoriť poklopy na strechách, pred dažďom ich zavrieť. Budem sa pýtať, čo s nimi.' }; };
  P.k_nklici = function (s, dt, v) {
    const { S } = this.h, d = S.dist - s.D0; s.pod = s.i / KLICI.kol; if (d >= 300 + s.i * KLICI.medzi) {
      const [t, dob, poc] = s.L[s.i], pr = Math.random() < 0.5; s.q = ['', dob ? 'Otvoriť poklopy' : 'Zavrieť poklopy']; return this.pytaj('Agronóm', `${t} Čo s poklopmi?`, pr ? 'Otvoriť poklopy' : 'Zavrieť poklopy', pr ? 'Zavrieť poklopy' : 'Otvoriť poklopy', 25, (i) => {
        const o = i < 0 ? s.otv : (i === 0) === pr ? 1 : 0; s.otv = o; s.poc = poc; s.i++; const ok = o === dob; if (!ok) { s.rast++; this.klicky(s); }
        if (s.rast >= KLICI.zle) return this.hotovo(false, 'Z vozňov je pojazdná lúka. Sladovňa jačmeň odmietla, ale susedova koza má dnes sviatok.');
        this.h.radio('Agronóm', ok ? (dob ? 'Poklopy sú otvorené, jačmeň schne.' : 'Poklopy sú zavreté, ani kvapka dnu.') : dob ? 'Zavreté na slnku? Je tam ako v skleníku, rastie to pred očami!' : 'Prší rovno do vozňov! Klíčky sa potešili a ja nie.'); if (s.i >= KLICI.kol) this.hotovo(true, s.rast ? 'Jačmeň je skoro suchý. Tie klíčky na streche ostrihám nožnicami.' : 'Jačmeň je suchý a poslušný. Klíčiť bude až v sladovni, tam to má dovolené.');
      });
    }
    s.txt = `Poklopy sú ${s.otv ? 'otvorené' : 'zavreté'}, ${['jačmeň zatiaľ spí', 'vozne sa trochu zelenajú', 'na strechách je už trávnik'][Math.min(2, s.rast)]}. ${s.otv && v < 9 ? 'Zrýchli aspoň na 35 km/h, nech cez poklopy fúka.' : 'Sleduj oblohu a počúvaj agronóma.'}`; s.nav = {};
  };
  /** zelené klíčky na strechách vozňov, s každou chybou vyššie */
  P.klicky = function (s) { const V = this.h.vlak().voz; for (const o of s.vis || []) { o.removeFromParent(); o.geometry.dispose(); } s.vis = []; const h = 0.22 * s.rast; for (const w of V.slice(0, 8)) { if (!w.G || !w.z) continue; const b = new Builder(), l = w.z.len - 2.4; for (let i = 0; i < 46; i++) { const x = Math.sin(i * 12.9) * 0.62, z = ((i * 0.618) % 1 - 0.5) * l, k = h * (0.7 + Math.abs(Math.sin(i * 7.7)) * 0.6), y = 4.02 - x * x * 0.25; b.rod([x, y - 0.1, z], [x + Math.sin(i) * 0.06, y + k, z + Math.cos(i * 3) * 0.06], 0.022, i % 3 ? 0x5f9a38 : 0x83b84a, 4); } const m = new THREE.Mesh(b.build(), mat); w.G.add(m); s.vis.push(m); } };
  // ------------------------------------------------------------ výhybka cez okraj vozňa (misia Výhybka pre rýchlu trať)
  P.z_nprevys = function () { return PREVYS.M[2] + 600 > this.h.trat.h.koniec() ? null : { t: `Výhybky trčia cez okraj vozňov. Pred nami sú dve úzke miesta, cez ne najviac ${PREVYS.lim} km/h. Potom treba zastaviť, kým dispečer zadrží vlak oproti.` }; };
  P.k_nprevys = function (s, dt, v) {
    const D = druhy(), x = this.h.S.dist - s.D0, L = this.h.dlzka(), kmh = v * 3.6; s.f = s.f || 0; s.tajne = D ? 1 : 0; const m = PREVYS.M[s.f], d = m - x; s.pod = Math.min(1, x / PREVYS.M[2]); NAV.t = performance.now(); NAV.n = (s.f < 2 ? 901 : 951) + Math.round(obm(0, d, 48 * PREVYS.krok) / PREVYS.krok); const bz = brzdna(v, s.f < 2 ? PREVYS.lim / 3.6 : 0);
    if (D && s.zn === undefined) s.zn = D.znav || 0; if (D && D.znav && D.znav !== s.zn) { s.zn = D.znav; s.po = D.znav % 10; s.tH = this.T; this.h.radio(D.meno, HLAS[s.po]); }
    if (!s.auto && d < bz + v * 4 && (!D || this.T - (s.tH ?? -99) > PREVYS.ticho)) { s.auto = 1; s.po = s.f < 2 ? 2 : 4; this.h.radio(D ? 'Dispečer' : 'Stráž nákladu', s.f < 2 ? `O ${kde(d)} je úzke miesto. Spomaľte na ${PREVYS.lim} km/h.` : `Oproti ide vlak. Zastavte do ${kde(d)}.`); }
    if (s.f < 2) {
      if (d < 0 && this.rychlo(s, dt, PREVYS.lim, 'V úzkom mieste výhybka škrtla o stĺp. V Trnave ju musia znova premerať.')) return; if (d < -PREVYS.dl - L) { s.f++; s.auto = 0; s.po = 1; s.zle = 0; this.h.radio('Stráž nákladu', s.f < 2 ? 'Prešli sme, z okraja chýba len kus farby na stĺpe. Teda na tom stĺpe.' : 'Aj druhé úzke miesto je za nami.'); return; }
      s.nav = { lim: d < bz && (!D || s.po > 1) ? PREVYS.lim : 0 }; s.txt = d < 0 ? `Vlak ide úzkym miestom. Drž najviac ${PREVYS.lim} km/h.` : D ? `Úzke miesto nevidíš. ${D.meno} hlási: ${HLAS[s.po || 1]}` : `Úzke miesto je o ${kde(d)}. Spomaľ na ${PREVYS.lim} km/h.`; return;
    }
    if (s.caka !== undefined) { s.caka += dt; s.txt = 'Stoj, dispečer púšťa vlak oproti na bezpečnú koľaj.'; s.nav = { stoj: s.txt }; if (s.caka > PREVYS.caka) this.hotovo(true, 'Cesta je voľná a výhybky sú celé. Do Trnavy už nič úzke nie je.'); return; }
    if (d < 0) return this.hotovo(false, 'Nezastavil si včas. Vlak oproti musel prudko zabrzdiť a výhybky ho minuli o dlaň.'); if (kmh < 0.2 && d < 1700) { s.caka = 0; this.h.radio('Dispečer', 'Vidím, že stojíte. Dvadsať sekúnd a môžete ísť.'); return; }
    s.nav = D && s.po !== 4 ? {} : { n: 'pred vlakom oproti', d, lim: d < 900 && kmh > 60 ? 60 : 0 }; s.txt = D ? `${D.meno} hlási: ${HLAS[s.po || 1]}` : s.auto ? `Zastav, oproti ide vlak. Máš na to ${kde(d)}.` : 'Pokračuj a počúvaj vysielačku.';
  };
  // ------------------------------------------------------------ tri rôzne pravdy (misia Tri rôzne pravdy)
  P.z_npravdy = function () { novaTaj(); return { i: 0, t: 'Výkresy výhybiek niekto fotí. Podozriví sú traja a všetci chcú vedieť, kde zastavíte. Každému povedzte inú stanicu a dobre si zapamätajte, komu ktorú.' }; };
  P.k_npravdy = function (s) {
    s.txt = 'Prvý podozrivý už ide k vysielačke.'; s.pod = s.i / 3; s.nav = {}; if (s.pyt || this.T - (s.tD ?? s.t0) < 4) return; s.pyt = 1; const i = s.i, kto = TROJA[i], pov = TAJ.S.filter(Boolean), vol = STANICE3.filter((q) => !pov.includes(q)), a = nah(vol), b = i ? nah(pov) : nah(vol.filter((q) => q !== a)), pr = Math.random() < 0.5;
    s.q = ['', a]; this.pytaj(kto[0].toUpperCase() + kto.slice(1), ['Tu skladník Hruška. Len tak, zo zvedavosti, kde dnes zastavíte?', 'Kreslič Vrabec. Potrebujem vedieť stanicu, kvôli výkresu. Kde to bude?', 'Šofér Kohút, šéfe. Kam mám prísť s autom, kde stojíte?'][i], pr ? a : b, pr ? b : a, 40, (o) => {
      s.pyt = 0; s.tD = this.T; if (o < 0) { TAJ.S[i] = null; return this.hotovo(false, `${kto[0].toUpperCase() + kto.slice(1)} nedostal odpoveď a prestal sa pýtať. Pasca má dieru, hádať budeš naslepo.`); } const st = (o === 0) === pr ? a : b; if (pov.includes(st)) return this.hotovo(false, `Stanicu ${st} si už povedal inému. Teraz nezistíš, kto z nich ju prezradil.`);
      TAJ.S[i] = st; s.i++; if (s.i >= 3) this.hotovo(true, `Zapamätaj si: ${TAJ.S.map((q, k) => `${TROJA[k]} ${q}`).join(', ')}. Sleduj, kde bude čakať fotograf.`);
    });
  };
  for (const i of [0, 1, 2]) {
    P['z_nfot' + (i + 1)] = function () { const x = this.h.pred().find((q) => this.h.net.stations[q.st].name === STANICE3[i]), b = x && x.d > 300 && this.h.trat.bod(x.d); return b ? { ...b, d: x.d, fotak: fotStanica() === STANICE3[i], t: `Blíži sa stanica ${STANICE3[i]}. Spomaľte a pozrite sa, či na nástupišti nestojí niekto s fotoaparátom.` } : null; };
    P['s_nfot' + (i + 1)] = function (s) { const k = this.bok(s, 5) || 1, [x, z] = this.bod(s, 0, k * 4.6), [cx, cz] = this.bod(s, -30, 0); if (s.fotak) this.clovek(s, x, z, s.y, { hore: 0x8a2f2a, dole: 0x24282c, ciapka: 0x1c1c1e }, { nastroj: (b) => b.box(0, -0.6, -0.04, 0.16, 0.12, 0.1, 0x17181a).rod([0, -0.62, -0.05], [0, -0.7, -0.05], 0.04, 0x3a3d40, 12) }).cakaj(9999, 'foti', Math.atan2(x - cx, z - cz)); else this.clovek(s, x, z, s.y, { hore: 0x3f5f7a, dole: 0x2a2f36 }).cakaj(9999, 'volny', Math.atan2(x - cx, z - cz)); };
    P['k_nfot' + (i + 1)] = function (s, dt, v, d) {
      s.nav = { lim: d < 700 && d > -20 ? 60 : 0 }; s.txt = d > 0 ? `Stanica ${STANICE3[i]} je o ${kde(d)}. ${v * 3.6 > 65 && d < 900 ? 'Spomaľ na 60 km/h a s' : 'S'}leduj nástupište.` : 'Nástupište máš za sebou.'; if (d > -15 && !(i === 1 && v < 0.5 && d < 200)) return; /* Melčice sú cieľ skrátenej misie: otázka príde aj po zastavení v stanici */
      s.q = ['', s.fotak ? 'Fotografoval vlak' : 'Len čakal']; this.pytaj('Vyšetrovateľ', `Čo robil človek na nástupišti v stanici ${STANICE3[i]}?`, 'Fotografoval vlak', 'Len čakal', 40, (o) => (o < 0 ? this.hotovo(false, 'Nič si nenahlásil, stanicu prezrieme podľa kamier.') : (o === 0) === s.fotak ? i === 1 /* tretiu stanicu vlak už neprejde */ ? this.vinnik(s) : this.hotovo(true, s.fotak ? 'Máme ho! Teraz už len spomenúť si, kto o tejto stanici vedel.' : 'Dobre, táto stanica je čistá.') : this.hotovo(false, s.fotak ? 'Bol to fotograf. Kamera ho zachytila, ako nakrúca výhybky.' : 'Bol to len cestujúci, meškal mu vlak.')));
    };
  }
  /** posledná stanica je za vlakom: kto z trojice prezradil tú, v ktorej čakal fotograf */
  P.vinnik = function (s) {
    const st = fotStanica(), vin = TAJ.vin, iny = nah([0, 1, 2].filter((q) => q !== vin)), pr = Math.random() < 0.5, V = (q) => TROJA[q][0].toUpperCase() + TROJA[q].slice(1); s.q = ['', V(vin)];
    this.pytaj('Vyšetrovateľ', `Fotografa sme zadržali v stanici ${st}. Komu z trojice si ju povedal?`, V(pr ? vin : iny), V(pr ? iny : vin), 45, (o) => (o >= 0 && (o === 0) === pr ? this.hotovo(true, `Áno, bol to ${TROJA[vin]}. Priznal sa skôr, než si dopil kávu.`) : this.hotovo(false, `${o < 0 ? 'Odpoveď neprišla.' : 'Obvinil si nevinného a musíš sa ospravedlniť.'} Stanicu prezradil ${TROJA[vin]}.`)));
  };
  // ------------------------------------------------------------ pena na trati (misia Pena na trati)
  P.z_npena = function () { return PENA.od + PENA.dl + 400 > this.h.trat.h.koniec() ? null : { sklo: 20, smyk: 20, t: `Z vozňa sa sype prací prášok a v daždi pení. Ďalšie ${kde(PENA.dl)} choďte ${PENA.min + 5} až ${PENA.max - 5} km/h, zapnite stierače a sypte piesok.` }; };
  P.s_npena = function () {};
  P.k_npena = function (s, dt, v) {
    const { S } = this.h, d = S.dist - s.D0 - PENA.od, k = v * 3.6, st = !!S.stier, pi = this.h.piesok ? this.h.piesok() : 1; s.stT = st ? (s.stT || 0) + dt : 0; if (!s.vis) this.penaVoz(s); const zle = Math.max(s.sklo, s.smyk) / 100; for (const o of s.vis || []) o.scale.y = 0.3 + zle * 1.3; this.penaSklo(s);
    if (d < 0) { s.nav = { lim: PENA.max }; s.txt = `Pena je už pri kolesách. ${st ? '' : 'Zapni stierače. '}${pi > 1 ? '' : 'Zapni piesok. '}O ${kde(-d)} musíš ísť ${PENA.min + 5} až ${PENA.max - 5} km/h.`; return; }
    s.sklo = obm(0, s.sklo + (st ? -7 : 3.2) * dt, 101); s.smyk = obm(0, s.smyk + (k > PENA.max ? 5 : k < PENA.min ? 2.4 : pi > 1 ? -4 : pi ? 0.35 : 1.4) * dt, 101); s.pod = Math.min(1, d / PENA.dl); s.nav = { lim: PENA.max };
    if (s.sklo > 100) return this.hotovo(false, 'Cez penu už nevidno ani nos rušňa. Zastavili vás a sklo umyli hadicou.'); if (s.smyk > 100) return this.hotovo(false, 'Kolesá sa pretočili a vlak sa kĺzal ako mydlo vo vani. Koľaj opláchnu hasiči.');
    s.txt = `Pena na skle ${Math.round(s.sklo)} %, šmyk ${Math.round(s.smyk)} %. ${!st && s.sklo > 35 ? 'Zapni stierače!' : k > PENA.max ? 'Spomaľ, kolesá kĺžu!' : k < PENA.min ? `Zrýchli nad ${PENA.min} km/h, inak ťa pena dobehne.` : pi < 2 && s.smyk > 40 ? 'Zapni piesok!' : `Dobre, drž ${PENA.min + 5} až ${PENA.max - 5} km/h.`} Ešte ${kde(PENA.dl - d)}.`; if (d >= PENA.dl) this.hotovo(true, 'Prášok sa minul. Tieto koľajnice sú teraz najčistejšie na Slovensku a voňajú po fialkách.');
  };
  /** pena okolo prvých vozňov a na skle rušňa */
  P.penaVoz = function (s) { s.vis = []; const g = new THREE.IcosahedronGeometry(1, 1); for (const w of this.h.vlak().voz.slice(0, 3)) { if (!w.G || !w.z) continue; const b = new Builder(), M = new THREE.Matrix4(); for (let i = 0; i < 40; i++) { const a = Math.sin(i * 45.7), r = 0.16 + Math.abs(Math.sin(i * 9.1)) * 0.24; b.geo(g, i % 4 ? 0xf6f8fa : 0xe3edf6, M.clone().makeScale(r, r, r).setPosition((i % 2 ? 1 : -1) * (1.25 + Math.abs(a) * 0.3), 0.35 + Math.abs(Math.sin(i * 3.3)) * 0.6, ((i * 0.618) % 1 - 0.5) * (w.z.len - 1))); } const m = new THREE.Mesh(b.build(), mat); w.G.add(m); s.vis.push(m); } };
  P.penaSklo = function (s) { const A = typeof document !== 'undefined' && document.getElementById('mytn-app'); if (!A) return; if (!s.dom) { const E = (s.dom = document.createElement('div')); E.setAttribute('aria-hidden', 'true'); E.style.cssText = 'position:absolute;inset:0;pointer-events:none;z-index:1;transition:opacity .4s;background:radial-gradient(ellipse at 50% 45%,rgba(255,255,255,0) 35%,rgba(255,255,255,.95) 100%),radial-gradient(circle at 12% 80%,#fff 0 7%,transparent 9%),radial-gradient(circle at 88% 74%,#fff 0 9%,transparent 11%),radial-gradient(circle at 70% 92%,#fff 0 8%,transparent 10%),radial-gradient(circle at 30% 95%,#fff 0 9%,transparent 11%)'; A.append(E); } const o = String(Math.round(Math.min(0.75, s.sklo / 110) * (this.h.S.view === 0 ? 100 : 45)) / 100); if (s.op !== o) s.dom.style.opacity = s.op = o; };
  const kr = P.krok; P.krok = function (dt) { kr.call(this, dt); const s = this.s; if (s && s.dym) for (const m of s.dym.children) { m.f = (m.f + dt * 0.16) % 1; m.position.set(Math.sin(m.f * 7 + m.id) * 0.8 * m.f, 2.6 + m.f * 8, Math.cos(m.f * 5 + m.id * 2) * 1.4); m.scale.setScalar(0.5 + m.f * 2.2); m.material.opacity = 0.42 * (1 - m.f); } };
}
/** panel druhého hráča pri výhybkách: vidí úzke miesta a vlak oproti, vodič nie; false = teraz sa nehlási */
export function hlasiPrevys(K, d) {
  const { spol, volby, S } = K.h, q = d.rola === 'vozmajster' && !d.vediem && S.sleduj === d.s && spol.druhy(), n = q && q.d && q.d.nav; if (!n || n <= 900) return false; const stop = n > 950, m = (n - (stop ? 951 : 901)) * PREVYS.krok, k = Math.round(Math.abs((q.d.v || 0) * 3.6)), bz = brzdna(k / 3.6, stop ? 0 : PREVYS.lim / 3.6) + k * 2, rada = m < bz ? (stop ? 4 : 2) : 1, T = { 1: 'Voľno, pokračuj', 2: `Spomaľ na ${PREVYS.lim}`, 4: 'Stoj!' };
  const posli = (h) => () => { if (K.nvT && performance.now() - K.nvT < 1200) return; K.nvT = performance.now(); K.nvH = h; spol.volaj({ akcia: 'zilnav', h }); K.t = 1; K.krok(0); };
  volby.ukaz('karci', { nadpis: 'Stráž pri výhybkách', pod: `${k} km/h`, text: `<b>Teraz:</b> ${stop ? `Oproti ide vlak. Vodič musí zastať do <b>${m} m</b>.` : m ? `Úzke miesto je o <b>${m} m</b>, cez neho najviac ${PREVYS.lim} km/h.` : `Vlak ide úzkym miestom, najviac ${PREVYS.lim} km/h.`} Vodič to nevidí, hlás mu, čo má robiť. Hlásenie príde o chvíľu, preto volaj radšej skôr.${K.nvH ? ` Naposledy si hlásil: ${T[K.nvH] || ''}` : ''}`, volby: [1, 2, 4].map((h) => ({ t: T[h], main: h === rada, f: posli(h) })) }); return true;
}
