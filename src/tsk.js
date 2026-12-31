// Misie z dielne vozňov a nákladných skladov pri stanici Trnava (data/misie-tsk.json): voda v cisterne, jazda v tieni iného vlaku a záveje. Dopĺňa triedu RadioMisie (src/radio-misie.js).
// Vlak, vedľa ktorého sa ide, je len obraz na druhej koľaji: rozbehne sa, keď ho hráč dobehne, a pred Cíferom ostane stáť. Hodiny pre dvoch sú v src/tsk-ulohy.js.
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';

/** voda: tuhosť a tlmenie kývania, spomalenie, pri ktorom by sa naklonila po okraj, koľko tlačí vlak, koľkokrát smie vyšplechnúť */
export const VODA = { k: 0.8, c: 0.16, a: 0.7, tlak: 0.05, naj: 3, most: 1400, lim: 30 };
/** krok vody v cisterne: s.w = výchylka (1 = po okraj), a = zrýchlenie vlaku; vráti true, keď práve vyšplechla */
export function voda(s, dt, a) {
  s.w = s.w || 0; s.w1 = s.w1 || 0; s.zr = (s.zr || 0) + (a - (s.zr || 0)) * Math.min(1, dt * 3); s.cak = Math.max(0, (s.cak || 0) - dt);
  for (let n = Math.ceil(dt / 0.05), h = dt / n; n > 0; n--) { s.w1 += (VODA.k * (-s.zr / VODA.a - s.w) - VODA.c * s.w1) * h; s.w += s.w1 * h; }
  if (Math.abs(s.w) < 1 || s.cak) return false; s.w *= 0.4; s.w1 *= 0.3; s.cak = 5; s.von = (s.von || 0) + 1; return true;
}
export const pokojna = (s) => Math.abs(s.w || 0) < 0.22 && Math.abs(s.w1 || 0) < 0.2;

/** dvojkoľajná trať na Cífer: q = metre od začiatku prvej koľaje, na oboch koľajach rovnaké do metra */
const LINKY = [[3551, 3432, 3430], [3552, 3435, 3434]];
/** tien: dĺžka vlaku vedľa, odkiaľ pokiaľ sa ide, koľko sekúnd smie byť hráč vidieť, kde vlak zastaví a na ako dlho, kde ostane stáť */
export const TIEN = { L: 178, usek: [[60, 2650], [3000, 5000]], vid: 12, stop: 4300, stoji: 25, koniec: 5450 };
const RYCH = [[700, 30], [1300, 40], [1900, 25], [2700, 38], [3500, 30], [4150, 40], [9e9, 30]]; /* požičaný parný rušeň hráča ide najviac 50 km/h a rozbieha sa pomaly */
/** rýchlosť v m/s, akou chce vlak vedľa ísť na metri q */
export function ciel(q, stal) { let v = RYCH.find((r) => q < r[0])[1] / 3.6; for (const s of [stal ? 0 : TIEN.stop, TIEN.koniec]) if (s && q < s + 5) v = Math.min(v, q >= s - 0.5 ? 0 : Math.sqrt(0.36 * (s - q)) + 0.15); return v; }

/** závej: úsekov, dĺžka úseku v metroch, sekúnd kopania na úsek, na akú vzdialenosť treba pristaviť vlak, najväčšia rýchlosť */
export const SNEH = { n: 5, m: 18, s: 13, pri: 15, naraz: 12, lim: 10, miesta: { tsksneh1: { e: 3317, s: 1200 }, tsksneh2: { e: 3313, s: 1300 } } };

const mat = new THREE.MeshLambertMaterial({ vertexColors: true }), SN = new THREE.MeshLambertMaterial({ color: 0xf2f6fb }), kde = (d) => (d >= 1000 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : Math.max(0, Math.round(d / 10) * 10) + ' m'), m1 = (d) => Math.max(1, Math.round(d)) + ' m';
const cele = (n) => (n === 1 ? 'raz' : n + '-krát');

/** starý krytý vozeň a rušeň s tendrom, os vlaku je z, predok smerom k −z */
function vozenTvar() { const b = new Builder(); b.box(0, 2.35, 0, 2.75, 2.5, 8.6, 0x5a3324); b.box(0, 1.02, 0, 2.5, 0.22, 8.9, 0x2a2724); b.geo(new THREE.CylinderGeometry(1.75, 1.75, 8.8, 14, 1, false, -0.9, 1.8).rotateX(Math.PI / 2).rotateZ(Math.PI / 2), 0x3c3a38, new THREE.Matrix4().makeRotationZ(-Math.PI / 2).setPosition(0, 2.52, 0)); for (const s of [-1, 1]) { b.box(s * 1.39, 2.25, 0, 0.06, 2.1, 1.7, 0x46281c); for (const z of [-3.6, -1.9, 1.9, 3.6]) b.box(s * 1.385, 2.35, z, 0.04, 2.5, 0.12, 0x3b2218); for (const z of [-2.6, 2.6]) b.geo(new THREE.CylinderGeometry(0.47, 0.47, 0.12, 14).rotateZ(Math.PI / 2), 0x1d1c1b, new THREE.Matrix4().setPosition(s * 0.75, 0.47, z)); for (const z of [-4.75, 4.75]) b.rod([s * 0.87, 1.05, z > 0 ? 4.4 : -4.4], [s * 0.87, 1.05, z], 0.1, 0x222222, 8); } return b.build(); }
function rusenTvar() { const b = new Builder(), C = 0x1f2221; b.box(0, 1.25, 0.4, 2.3, 0.35, 16.4, 0x2a2b2b); b.rod([0, 2.55, -7.4], [0, 2.55, -0.6], 0.82, C, 20); b.rod([0, 2.55, -7.5], [0, 2.55, -7.4], 0.7, 0x35393a, 18); b.rod([0, 3.2, -6.7], [0, 4.35, -6.7], 0.24, C, 12); b.rod([0, 3.2, -3.9], [0, 3.8, -3.9], 0.36, 0x2d3130, 12); b.box(0, 2.75, 0.7, 2.75, 2.7, 2.5, C); b.box(0, 4.16, 0.8, 3, 0.12, 2.9, 0x2c2f2f); for (const s of [-1, 1]) { b.box(s * 1.385, 3.25, 0.7, 0.03, 0.8, 1.2, 0x8fa0a0); for (const z of [-5.2, -3.6, -2]) b.geo(new THREE.CylinderGeometry(0.66, 0.66, 0.14, 18).rotateZ(Math.PI / 2), 0x6b1f1a, new THREE.Matrix4().setPosition(s * 0.75, 0.66, z)); b.box(s * 1.05, 0.95, -6.5, 0.5, 0.55, 1, 0x2f3333); b.rod([s * 1, 0.66, -5.2], [s * 1, 0.66, -2], 0.06, 0x9a9a94, 6); for (const z of [3.6, 5.2, 6.8]) b.geo(new THREE.CylinderGeometry(0.47, 0.47, 0.12, 14).rotateZ(Math.PI / 2), 0x1d1c1b, new THREE.Matrix4().setPosition(s * 0.75, 0.47, z)); } b.box(0, 2.15, 5.2, 2.7, 1.6, 6.2, C); b.box(0, 3.05, 5.4, 2.2, 0.35, 5, 0x0f0f10); return b.build(); }
let tvary = null;

/** povrch záveja: najvyšší nad koľajnicami, pozdĺž jemne zvlnený */
function zavejTvar(m, i) {
  const U = 9, V = 14, P = [], I = [], h = (u, v) => Math.max(0.02, 1.75 * Math.exp(-(((v + 0.5) / 2.9) ** 2)) * (0.82 + 0.18 * Math.sin((u + i * m) * 0.55 + v * 0.8)));
  for (let a = 0; a <= U; a++) for (let b = 0; b <= V; b++) { const u = m * a / U, v = -6.5 + 13 * b / V; P.push(v, h(u, v) - 0.3, -u); } for (let a = 0; a < U; a++) for (let b = 0; b < V; b++) { const q = a * (V + 1) + b, r = q + V + 1; I.push(q, q + 1, r, q + 1, r + 1, r); }
  const o = P.length / 3; for (let b = 0; b <= V; b++) P.push(P[b * 3], -0.6, 0); for (let b = 0; b < V; b++) I.push(o + b, o + b + 1, b, o + b + 1, b + 1, b); /* čelo záveja */ const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
}

export function pridajTsk(P) {
  const kP = P.kPrameni, krok0 = P.krok;
  P.kPrameni = function (k) {
    const t = k === 'tsktien1' ? 0 : k === 'tsktien2' ? 1 : -1, sn = SNEH.miesta[k]; if (t < 0 && !sn) return kP.call(this, k); const { net, trat } = this.h, c = trat.h.celo(1); if (!c || !c.l) return null;
    for (const q of net.ahead(c.l, 1, 1600)) for (const [e, s] of sn ? [[sn.e, sn.s]] : LINKY.map((L) => (t ? [L[2], 3001 - (3000 - net.edges[L[1]].len) + (net.edges[L[2]].len - 3001)] : [L[1], net.edges[L[1]].len - 60]))) { const d = (s - q.from) * q.sign; if (q.e === e && d >= 0 && d <= q.len + 0.01) return { e, s, sm: q.sign, d: q.d0 + d }; } return null;
  };
  P.krok = function (dt) { krok0.call(this, dt); if (this.tien) this.tienIde(dt); };

  // ------------------------------------------------------------ Kapor v cisterne
  P.vodaKrok = function (s, dt) {
    const { S, snd } = this.h, v = S.v; if (s.v0 === undefined) s.v0 = v; const sm = v < 0 ? -1 : 1, a = (v - s.v0) * sm / Math.max(1e-3, dt); s.v0 = v; if (dt > 0 && voda(s, dt, a)) { s.tV = this.T; snd.hit(0.35, 60); this.sprcha(); }
    if (Math.abs(v) > 0.6) s.v0 = S.v += sm * s.w * VODA.tlak * dt; /* voda tlačí vlak */ s.pod = Math.min(1, Math.abs(s.w));
    if (s.von >= VODA.naj) { this.hotovo(false, 'Voda vyšplechla tretí raz. Kapry prežijú, ale v cisterne sa tlačia a pozerajú na teba veľmi vyčítavo.'); return 1; } return 0;
  };
  /** kvapky z poklopu prvej cisterny */
  P.sprcha = function () {
    const V = this.h.vlak(), w = V && V.voz && V.voz[0]; if (!w || !w.G) return; const g = new THREE.SphereGeometry(0.09, 6, 5), m = new THREE.InstancedMesh(g, new THREE.MeshLambertMaterial({ color: 0xbfe0ea }), 40), K = [...Array(40)].map(() => [(Math.random() - 0.5) * 3, 3 + Math.random() * 3, (Math.random() - 0.5) * 4]); m.frustumCulled = false; w.G.add(m); this.kv = { m, K, t: 0 }; this.sprchaKrok(0);
  };
  P.sprchaKrok = function (dt) { const q = this.kv; if (!q) return; q.t += dt; const M = new THREE.Matrix4(); q.K.forEach(([x, y, z], i) => q.m.setMatrixAt(i, M.makeTranslation(x * q.t, Math.max(0, 3.9 + y * q.t - 4.9 * q.t * q.t), z * q.t))); q.m.instanceMatrix.needsUpdate = true; if (q.t > 1.8) { q.m.removeFromParent(); q.m.geometry.dispose(); q.m.material.dispose(); q.m.dispose(); this.kv = null; } };
  const hladina = (s, T) => (s.tV && T - s.tV < 6 ? `Vyšplechlo sa ${cele(s.von)}, tretí raz už nesmie. ` : '') + (pokojna(s) ? 'Hladina je pokojná.' : s.w > 0.65 || s.w < -0.65 ? 'Voda je skoro po okraj, povoľ!' : 'Voda sa kýve.');
  P.z_tskvlna1 = function () { return VODA.most + 300 > this.h.trat.h.koniec() ? null : { t: `V cisternách je voda a kapry. Keď brzdíš, voda sa prevalí dopredu a potlačí vlak. O ${kde(VODA.most)} prejdi najviac ${VODA.lim} km/h a s pokojnou hladinou. Brzdi zľahka na etapy a medzi nimi počkaj, kým sa voda upokojí.` }; };
  P.k_tskvlna1 = function (s, dt, v) {
    this.sprchaKrok(dt); if (this.vodaKrok(s, dt)) return; const d = VODA.most - (this.h.S.dist - s.D0), kmh = v * 3.6; s.nav = d < 700 ? { lim: VODA.lim } : {};
    s.txt = `${hladina(s, this.T)} O ${kde(d)} choď najviac ${VODA.lim} km/h.`; if (d > 0) return;
    if (kmh > VODA.lim + 5) this.hotovo(false, 'Bolo to prirýchlo. Voda preskočila cez poklop a jeden kapor videl kus sveta.'); else if (!pokojna(s) && Math.abs(s.w) > 0.45) this.hotovo(false, 'Brzdil si na poslednú chvíľu a voda sa ešte valila. Kapry majú morskú chorobu.'); else this.hotovo(true, 'Hladina ako zrkadlo. Kapry si nič nevšimli.');
  };
  P.z_tskvlna2 = function () { return { t: 'Blížite sa k dielni. Pred ňou vlak zastaví a zmení smer. Zastavte na etapy, voda musí ostať v cisternách.' }; };
  P.k_tskvlna2 = function (s, dt, v) {
    this.sprchaKrok(dt); if (this.vodaKrok(s, dt)) return; s.nav = {}; if (v > 1) s.isiel = 1; if (!s.isiel || v > 0.05) { s.txt = `${hladina(s, this.T)} Brzdi zľahka a medzi brzdením počkaj.`; return; }
    s.nav = { stoj: 'Stoj, kým sa voda upokojí.' }; s.txt = 'Stoj, kým sa voda upokojí.'; if (pokojna(s) && this.T - (s.tS = s.tS || this.T) > 3) this.hotovo(true, 'Zastavil si a nevyšplechla ani kvapka. Aspoň nie na koľaje.');
  };

  // ------------------------------------------------------------ V tieni vlaku
  /** metre od začiatku úseku podľa koľaje a polohy na nej */
  P.tienQ = function (e, s) { const { net } = this.h; for (const L of LINKY) { const i = L.indexOf(e); if (i === 0) return -s; if (i === 1) return net.edges[e].len - s; if (i === 2) return net.edges[L[1]].len + net.edges[e].len - s; } return null; };
  P.tienBod = function (L, q, o) { const { net } = this.h, a = net.edges[L[1]], b = net.edges[L[2]]; if (!a || !b) return null; const [e, s] = q < 0 ? [L[0], Math.min(-q, net.edges[L[0]].len)] : q < a.len ? [L[1], a.len - q] : [L[2], Math.max(0, a.len + b.len - q)]; net.at(e, s, o); o.y = net.y(e, s); return o; };
  P.tienStart = function (L, q) {
    if (!tvary) tvary = [rusenTvar(), vozenTvar()]; const G = new THREE.Group(), V = []; let z = 9; const daj = (g, polo) => { const m = new THREE.Mesh(g, mat); m.castShadow = m.receiveShadow = true; z += polo; V.push([m, z]); z += polo; G.add(m); };
    daj(tvary[0], 0); z += 9; while (z + 9.7 <= TIEN.L) daj(tvary[1], 4.85); this.h.scene.add(G); this.tien = { G, V, L, q, v: 0, stoj: 0, ide: 0 }; this.tienKresli();
  };
  P.tienKresli = function () { const t = this.tien, a = {}, b = {}; for (const [m, z] of t.V) { if (!this.tienBod(t.L, t.q - z + 3.5, a) || !this.tienBod(t.L, t.q - z - 3.5, b)) return; m.position.set((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2); m.rotation.set(Math.atan2(a.y - b.y, 7), Math.atan2(-(a.x - b.x), -(a.z - b.z)), 0, 'YXZ'); } };
  P.tienPrec = function () { if (this.tien) { this.h.scene.remove(this.tien.G); this.tien = null; } };
  P.tienIde = function (dt) {
    const t = this.tien, { S, net, center } = this.h; if (!S.run || S.sleduj || S.havaria || t.L.some((e) => !net.edges[e])) return this.tienPrec(); const p = t.V[t.V.length >> 1][0].position; if (Math.hypot(p.x - center.x, p.z - center.z) > 1600) return this.tienPrec(); if (!t.ide) return;
    if (!t.stal && t.q >= TIEN.stop - 1 && t.v < 0.2 && (t.stoj += dt) > TIEN.stoji) t.stal = 1; const c = ciel(t.q, t.stal); t.c = c; t.v = c > t.v ? Math.min(c, t.v + Math.min(0.12, 0.6 / Math.max(1, t.v)) * dt) : Math.max(c, t.v - 0.25 * dt); if (t.v > 0) { t.q += t.v * dt; this.tienKresli(); }
  };
  const tien = (i) => {
    P['z_tsktien' + (i + 1)] = function () { const M = this.kPrameni('tsktien' + (i + 1)); if (!M) return null; const { net } = this.h; return { ...M, a: net.at(M.e, M.s, {}), y: net.y(M.e, M.s), vid: 0, bezD: 1, t: i ? 'Vlak vedľa čoskoro spomalí a zastaví. Drž sa stále vedľa neho a zastav spolu s ním, hliadky sú aj ďalej pri trati.' : `O ${kde(M.d)} stojí na vedľajšej koľaji dlhý nákladný vlak. Rozbehne sa, keď ho dobehneš. Drž sa celý čas presne vedľa neho, hliadky ťa cez neho neuvidia.` }; };
    P['s_tsktien' + (i + 1)] = function (s) {
      const L = LINKY.find((q) => !q.includes(s.e)); if (!this.tien) this.tienStart(L, TIEN.usek[i][0] + TIEN.L + 40); const o = {}, b = {}; for (const q of i ? [3700, 4350, 4800] : [900, 1700, 2450]) { this.tienBod(L, q, o); this.tienBod(LINKY.find((x) => x !== L), q, b); const l = Math.hypot(o.x - b.x, o.z - b.z) || 1, k = 6.5 / l; this.clovek(s, o.x + (o.x - b.x) * k, o.z + (o.z - b.z) * k, o.y, { hore: 0x6d6a55, dole: 0x57543f, ciapka: 0x57543f }, { nastroj: (B) => B.box(0, -0.72, 0, 0.14, 0.2, 0.14, 0xd9a516) }).cakaj(1e6, 'hlada'); } // hliadka s lampou za vlakom
    };
    P['k_tsktien' + (i + 1)] = function (s, dt, v) {
      const { S } = this.h, F = S.front && this.tienQ(S.front.e, S.front.s), t = this.tien, kon = TIEN.usek[i][1]; if (F === null || F === undefined || F === false) { if (s.bol) this.hotovo(null, 'Vlak odišiel z trate na Cífer, hliadky sú inde.'); else s.txt = 'Pokračuj na trať smerom na Cífer.'; return; } s.bol = 1;
      if (!t) { if (F > kon) return this.hotovo(null, 'Vlak vedľa už odišiel.'); s.txt = `Dlhý vlak stojí na vedľajšej koľaji o ${kde(TIEN.usek[i][0] - F)}.`; s.nav = { lim: 40 }; return; }
      const zad = F - this.h.dlzka(), zt = t.q - TIEN.L; if (!t.ide) { if (F > zt + 10) { t.ide = 1; s.t1 = this.T; } else { s.txt = `Dlhý vlak stojí na vedľajšej koľaji, jeho koniec je o ${kde(zt - F)}. Dobehni ho najviac 20 km/h, potom sa pohne.`; s.nav = { lim: zt - F > 250 ? 40 : 20 }; return; } } s.t1 = s.t1 ?? this.T;
      const pred = F - t.q, za = zt - zad, von = Math.max(pred, za), skryty = von <= 0; if (skryty) { s.bolS = 1; s.vid = Math.max(0, s.vid - dt / 4); } else if (s.bolS || this.T - s.t1 > 70) s.vid += dt * (1 + von / 60);
      if (s.vid >= TIEN.vid) return this.hotovo(false, 'Hliadka zbadala vlak bez povolenia. Nikto nestrieľal, len ťa zdržali a spísali. Náklad ide ďalej, ale už o ňom vedia.');
      const kt = Math.round(t.v * 3.6), cs = Math.min(t.c, ciel(t.q + t.v * 10, t.stal)), cz = Math.max(t.c, ciel(t.q + t.v * 5, t.stal)), zmena = t.c < t.v - 0.4 ? ' Vlak vedľa brzdí!' : cs < t.v - 0.4 ? ` Vlak vedľa o chvíľu ${cs < 2 ? 'zastaví' : `spomalí na ${Math.round(cs * 3.6)} km/h`}.` : t.c > t.v + 0.4 ? ' Vlak vedľa zrýchľuje.' : cz > t.v + 0.8 ? ' Vlak vedľa o chvíľu zrýchli.' : '', chyba = t.q - (TIEN.L - this.h.dlzka()) / 2 - F; /* kladné = hráč je za stredom vlaku */ s.pod = Math.min(1, s.vid / TIEN.vid); s.nav = { lim: Math.max(8, Math.round(Math.min(t.v, cs + 1.5) * 3.6 + Math.max(-10, Math.min(12, chyba / 4)))) };
      s.txt = (pred > 0 ? `Trčíš o ${m1(pred)} dopredu, spomaľ!` : za > 0 ? `${s.bolS ? 'Zaostávaš' : 'Vojdi celý vedľa vlaku, chýba'} ${s.bolS ? 'o ' : ''}${m1(za)}${s.bolS ? ', pridaj!' : '.'}` : `Si v tieni, vlak vedľa ide ${kt} km/h.`) + zmena;
      if (t.v < 0.05 && t.q > TIEN.stop - 20 && skryty) { s.txt = 'Vlak vedľa stojí. Stoj aj ty, o chvíľu sa znova pohne.'; s.nav = { stoj: s.txt }; } if (t.q >= kon) this.hotovo(true, i ? 'Hliadky sú za vami a nikto si nič nevšimol. Do Cífera je to už len kúsok.' : 'Prvé hliadky sú za vami. Pre nich išiel okolo len jeden vlak.');
    };
  };
  tien(0); tien(1);

  // ------------------------------------------------------------ Vlak číslo 919
  for (const i of [1, 2]) {
    P['z_tsksneh' + i] = function () { const M = this.kPrameni('tsksneh' + i); if (!M || M.d < 150) return null; const { net } = this.h; return { ...M, a: net.at(M.e, M.s, {}), y: net.y(M.e, M.s), us: 0, kt: 0, bezD: 1, t: `O ${kde(M.d)} je trať zaviata do výšky človeka. Zastav tesne pred závejom, najviac ${SNEH.pri} m. Ľudia vystúpia a prekopú cestu po kúskoch, ty vždy popotiahneš za nimi.` }; };
    P['s_tsksneh' + i] = function (s) {
      const { net, scene } = this.h, G = (s.G = new THREE.Group()), o = {}; s.Z = []; for (let k = 0; k < SNEH.n; k++) { const m = new THREE.Mesh(zavejTvar(SNEH.m, k), SN), r = s.s + s.sm * k * SNEH.m; net.at(s.e, r, o); m.receiveShadow = true; m.position.set(o.x, net.y(s.e, r), o.z); m.rotation.y = Math.atan2(-o.tx * s.sm, -o.tz * s.sm); G.add(m); s.Z.push(m); } scene.add(G);
      for (const [u, b] of [[3, 2.1], [5, -2.2], [8, 2.4]]) { const [x, z] = this.bod(s, u - 6, b); this.clovek(s, x, z, s.y, { hore: [0x4a4a52, 0x5b4633, 0x3e4b3f][b > 2.3 ? 2 : b > 0 ? 0 : 1], dole: 0x2b2a2c, ciapka: 0x2b2a2c }, { nastroj: (B) => { B.rod([0, -0.4, -0.05], [0, -1.35, -0.45], 0.022, 0x8a6a45, 6).box(0, -1.45, -0.5, 0.26, 0.32, 0.04, 0x6d7376); } }); }
    };
    P['k_tsksneh' + i] = function (s, dt, v, d) {
      const { S } = this.h, hr = d + s.us * SNEH.m, voz = v < 0.05; if (s.Z) s.Z.forEach((m, k) => { const c = k < s.us ? 0.02 : k === s.us ? 1 - 0.95 * s.kt / SNEH.s : 1, y = m.scale.y + (c - m.scale.y) * Math.min(1, dt * 3); m.scale.y = y; m.visible = y > 0.05; });
      if (s.us < SNEH.n && s.C && d < 300) { const kope = s.kop ? 1 : 0; if (s.kopU !== kope + 2 * s.us) { s.kopU = kope + 2 * s.us; s.C.forEach((c, j) => { const [x, z] = this.bod(s, s.us * SNEH.m + (kope ? 1.5 + j * 2.5 : j), [1.2, -1.3, 0][j] + (kope ? 0 : j === 2 ? 3.4 : Math.sign([1.2, -1.3, 0][j]) * 2.2)); c.zrus && c.zrus(); c.chod(x, z, 1.5).cakaj(1e6, kope ? 'praca' : 'volny', Math.atan2(s.a.tx * s.sm, s.a.tz * s.sm)); }); } }
      if (s.us >= SNEH.n) { s.pod = 1; s.nav = { lim: 15 }; s.txt = 'Cesta je prekopaná. Prejdi ju najviac 15 km/h.'; if (d < -SNEH.n * SNEH.m) this.hotovo(true, i === 1 ? 'Prvý závej je za vami. Ľudia nastúpili a fúkajú si do dlaní.' : 'Posledný závej je za vami. V Jablonici už svietia lampy.'); return; }
      s.pod = (s.us + s.kt / SNEH.s) / SNEH.n; if (hr < 0.8 && v > 0) { if (v * 3.6 > SNEH.naraz) { s.us = SNEH.n; return this.hotovo(false, 'Vlak vrazil do záveja a zaboril sa. Ľudia ho vykopali, ale stálo to hodinu a dve lopaty.'); } S.v = 0; s.nar = this.T; }
      s.kop = voz && hr <= SNEH.pri; if (s.kop) { s.kt += dt; s.txt = `Stoj, ľudia kopú. Úsek ${s.us + 1} z ${SNEH.n}, ešte ${Math.max(1, Math.ceil(SNEH.s - s.kt))} s.`; s.nav = { stoj: s.txt }; if (s.kt >= SNEH.s) { s.us++; s.kt = 0; this.h.snd.beep(740, 0.08); } return; }
      s.nav = hr < 900 ? { lim: hr < 250 ? SNEH.lim : 30, n: 'pred závejom', d: Math.max(0, hr - 6) } : {}; s.txt = hr > 250 ? `Závej je o ${kde(hr)}. Spomaľ a zastav pred ním.` : `${s.us ? 'Popotiahni za ľuďmi' : 'Zastav pred závejom'}, sneh je o ${m1(hr)}. Stáť treba najviac ${SNEH.pri} m od neho.`;
    };
  }
}
