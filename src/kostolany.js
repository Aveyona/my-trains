// Misie na starej stanici Kostoľany nad Hornádom (data/misie-kostolany.json): vozne na lane pod rampou, šrot magnetom a výkoľajka.
// Miesta zastavenia sú v src/mondi.js, areál v src/modely/stavby/kostolany-areal.js. Navijak s lanom, rampu a výkoľajku opisuje vlaky.net (správa 5656, 2015).
// Odhad: presné miesto rampy a výkoľajky, sklápač a žľab, rýchlosť lana, hmotnosti šrotu.
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { Vlak } from './vlak.js';
import { efekty } from './efekty.js';

/** koľaj pod rampou a metre na nej od slepého konca, kde je stred žľabu; koľaj s výkoľajkou a metre od jej južného konca */
export const RAMPA_K = { e: 19301, s: 65 }, VYK = { e: 19295, s: 60 };
/** lano: najvyššia rýchlosť v m/s, o koľko metrov smie vozeň stáť vedľa značky; výkoľajka: kam zastaviť a najviac km/h za ňou */
export const LANO = { v: 0.75, tol: 1.5 }, KROKOM = 6, PRED_VYK = [6, 60];
const ZL = 0xe3a81c, DK = 0x23272a, KO = 0x7d8387, OC = 0x9aa1a5, DOL = 0xc9c3b4, SEDY = 0x8f9695, SYP = 8, MAG = 6, SIET = 3;
const m1 = (d) => (Math.round(d * 2) / 2).toLocaleString('sk'), km = (d) => (d >= 1000 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : Math.max(0, Math.round(d / 10) * 10) + ' m');
/** tri bremená šrotu pre jeden vozeň v tonách: jedno váži asi toľko, čo druhé dve spolu, takže sa dajú rozložiť rovnomerne */
export function bremena(rnd = Math.random) { const a = 7 + (rnd() * 4 | 0), b = 2 + (rnd() * (a - 3) | 0), L = [a, b, a - b + (rnd() < 0.4 ? 1 : 0)]; for (let i = 2; i > 0; i--) { const j = rnd() * (i + 1) | 0; [L[i], L[j]] = [L[j], L[i]]; } return L; }
/** strany: 0 vľavo, 1 vpravo → [ton vľavo, ton vpravo] */
export const strany = (B, S) => B.reduce((o, t, i) => (S[i] === undefined ? o : (o[S[i]] += t, o)), [0, 0]);

export class Kostolany {
  /** h = { S, net, scene, center, vlak(), volby, snd, online(), radioM(), toast } */
  constructor(h) { this.h = h; this.t = 0; this.mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, metalness: 0.1, side: THREE.DoubleSide }); }
  get cp() { const o = this.h.online(); return this.h.S.online && !this.h.S.sleduj && o ? o.cp : null; }
  /** rozrobená práca v areáli */
  get p() { const c = this.cp; return (c && c.prace && c.prace.find((q) => q.kos > 0 && q.kos < 4 && !q.stav)) || null; }
  ukaz(o) { this.h.volby.ukaz('kostolany', o); this.pan = !!o; }
  hovor(kto, t) { this.h.online().radio(kto, `Vlak ${this.cp.cislo}, ${t}`); }

  krok(dt) {
    this.t += dt; const c = this.cp, p = this.p, { S } = this.h, ide = p && c.i === p.i + 1 && S.run && !S.havaria, vy = this.vyk(dt); this.scena(dt, ide ? p : null);
    if (c && c.misia && /^hkos/.test(c.misia.vl || '') && !c.hotovo) { const b = c.body[c.i - 1]; if (b && b.uvrat && b.stav && !ide && b.od > Date.now() + 5000) b.od = Date.now() + 5000; } /* práca trvá každému inak dlho, po nej aj po zmene smeru sa na čas odchodu nečaká */
    if (ide) { if (!p.q) p.q = { f: '', i: 0, t: 0 }; p.q.t += dt; S.power = 0; this['prac' + p.kos](c, p, p.q, dt); if (p.stav) this.ukaz(null); return; } if (vy) return this.ukaz(vy); if (this.pan) this.ukaz(null);
  }
  /** vlak stojí a brzdy držia, pohne ním len navijak */
  stoj() { const { S } = this.h; if (S.brake < 4) S.brake = 4; }

  // ------------------------------------------------------------ 1 vozne na lane
  /** vzdialenosť stredu vozňa od rampy v metroch, kladná = ešte ho treba pritiahnuť na sever */
  odRampy(w) { const a = this.miesto(); return (w.G.position.x - a.x) * a.tx + (w.G.position.z - a.z) * a.tz; }
  miesto() { const { net } = this.h; if (this.gen !== net.gen || !this.aR) { const E = net.edges[RAMPA_K.e]; if (!E) return this.aR || { x: 1e9, z: 0, tx: 0, tz: 1, y: 0 }; this.gen = net.gen; const a = net.at(RAMPA_K.e, RAMPA_K.s, {}); this.aR = { x: a.x, z: a.z, tx: a.tx, tz: a.tz, y: net.y(RAMPA_K.e, RAMPA_K.s) }; } return this.aR; }
  prac1(c, p, q, dt) {
    const { S, snd } = this.h, V = this.h.vlak(), N = V.nakladne, n = N.length, w = N[n - 1 - q.i], nk = this.h.online().praca.nk; if (!w) return this.h.online().praca.hotova(c, p);
    if (!q.f) { V.naloz(0, 0); q.f = 'lano'; q.v = 0; q.chod = 0; this.hovor('Obsluha navijaka', `lano je zaháknuté za posledný vozeň. Vozne sa plnia od konca, rušeň nechajte tak, vlak potiahne navijak.`); }
    const d = this.odRampy(w), kto = `${q.i + 1}. vozeň z ${n}`; q.d = d;
    if (q.f === 'lano') {
      if (q.chod > 0 && d < -6) q.chod = 0; if (q.chod < 0 && d > 6) q.chod = 0; const ciel = q.chod * (q.chod < 0 ? 0.4 : LANO.v); q.v += Math.max(-0.5 * dt, Math.min(0.5 * dt, ciel - q.v));
      if (q.chod || Math.abs(q.v) > 0.02) { S.brake = 0; S.cyl = 0; S.emerg = false; S.v = -q.v * S.flip; nk.motor(0.7); q.zv = 1; } else { q.v = 0; S.v = 0; this.stoj(); if (q.zv) { q.zv = 0; nk.motor(0); snd.hit(0.35, 70); } }
      const ok = Math.abs(d) <= LANO.tol, st = !q.chod && !q.v; q.txt = q.chod ? (q.chod > 0 ? (d > 2.2 ? `Navijak ťahá, ${kto} má k značke ${m1(d)} m.` : d > -LANO.tol ? 'Zastav navijak, vozeň je pri značke!' : 'Zastav navijak, vozeň je už za značkou!') : `Lano sa povoľuje, k značke je ${m1(Math.abs(d))} m.`) : ok ? `${kto} stojí pod žľabom. Zabrzdi ho.` : d > 0 ? `Pritiahni ${kto} pod rampu, chýba ${m1(d)} m.` : `Vozeň zašiel o ${m1(-d)} m ďalej. Povoľ lano, spustí sa späť.`;
      const T = q.chod ? [{ t: 'Zastaviť navijak', main: 1, f: () => { q.chod = 0; snd.beep(620, 0.1); } }] : ok && st ? [{ t: 'Zabrzdiť vozeň', main: 1, f: () => { q.f = 'sype'; q.t = 0; snd.hit(0.4, 95); } }] : [d > 0 ? { t: 'Zapnúť navijak', main: 1, f: () => { q.chod = 1; snd.beep(880, 0.12); } } : { t: 'Povoliť lano', main: 1, f: () => { q.chod = -1; snd.beep(740, 0.12); } }];
      return this.ukaz({ nadpis: 'Navijak a rampa', pod: kto, text: q.txt, volby: T });
    }
    S.v = 0; this.stoj(); const k = Math.min(1, Math.max(0, (q.t - 1.6) / SYP)); if (k !== w.nal) Vlak.nalozVoz(w, k); q.k = k; q.txt = `Sklápač sype dolomit, ${kto} je plný na ${Math.round(k * 100)} %. Stoj.`; this.ukaz({ nadpis: 'Navijak a rampa', pod: kto, text: q.txt, volby: [] });
    if (q.t > SYP + 3) { V.odvaz(); q.i++; q.f = 'lano'; q.k = 0; q.t = 0; if (q.i >= n) { this.h.online().praca.hotova(c, p); this.hovor('Obsluha navijaka', 'lano je odháknuté a vozne odbrzdené. Choďte na juh na výťažnú koľaj, tam zmeníte smer.'); } }
  }

  // ------------------------------------------------------------ 2 šrot magnetom
  prac2(c, p, q, dt) {
    const { snd } = this.h, V = this.h.vlak(), N = V.nakladne, n = N.length, w = N[n - 1 - q.i], pr = this.h.online().praca, nk = pr.nk; if (!w) return pr.hotova(c, p); this.h.S.v = 0; this.stoj();
    const novy = () => { q.B = bremena(); q.S = []; q.j = 0; q.f = 'vyber'; }; if (!q.f) { V.naloz(0, 0); novy(); this.hovor('Žeriavnik', 'šrot ukladám magnetom. Povedzte mi, na ktorú stranu vozňa. Keď je jedna strana ťažšia, vozeň sa v oblúku nakláňa.'); }
    const kto = `${q.i + 1}. vozeň z ${n}`, [L, P] = strany(q.B, q.S), f = q.f === 'nesie' ? Math.min(0.999, q.t / MAG) : 0; nk.pracuj(false, (q.i * 3 + q.j + f) / (n * 3), null); const na = `Vľavo ${L} t, vpravo ${P} t.`;
    if (q.f === 'vyber') {
      if (nk.ide) { q.txt = 'Stoj, žeriav prichádza po vedľajšej koľaji.'; return this.ukaz({ nadpis: 'Magnetový žeriav', pod: kto, text: q.txt, volby: [] }); }
      const z = q.B.slice(q.j + 1); q.txt = `Na magnete je ${q.B[q.j]} t šrotu. ${na} ${z.length ? `Potom príde ${z.join(' t a ')} t.` : 'Je to posledné bremeno.'}`; const daj = (s) => () => { q.S[q.j] = s; q.f = 'nesie'; q.t = 0; snd.beep(820, 0.1); };
      return this.ukaz({ nadpis: 'Magnetový žeriav', pod: kto, text: q.txt, volby: [{ t: 'Uložiť vľavo', f: daj(0) }, { t: 'Uložiť vpravo', f: daj(1) }] });
    }
    if (q.f === 'nesie') { if (f > 0.62) Vlak.nalozVoz(w, (q.j + 1) / 3); if (q.t >= MAG) { q.j++; q.f = q.j < 3 ? 'vyber' : 'vyvaz'; q.t = 0; } q.txt = `Žeriav ukladá bremeno. ${na}`; return this.ukaz({ nadpis: 'Magnetový žeriav', pod: kto, text: q.txt, volby: [] }); }
    if (q.f === 'vyvaz') {
      if (Math.abs(L - P) <= 2) { q.txt = `${na} Vozeň je vyvážený. Prikry plechy sieťou, aby ich nestrhol vietor.`; return this.ukaz({ nadpis: 'Magnetový žeriav', pod: kto, text: q.txt, volby: [{ t: 'Prehodiť sieť', main: 1, f: () => { q.f = 'siet'; q.t = 0; snd.hit(0.25, 210); } }] }); }
      q.txt = `${na} Vozeň je na jednej strane ťažší. Preložte niektoré bremeno, rozdiel smie byť najviac 2 t.`; return this.ukaz({ nadpis: 'Magnetový žeriav', pod: kto, text: q.txt, volby: q.B.map((t, i) => ({ t: `Preložiť ${t} t ${q.S[i] ? 'doľava' : 'doprava'}`, f: () => { q.S[i] = 1 - q.S[i]; q.f = 'pres'; q.t = 0; snd.hit(0.4, 130); } })) });
    }
    if (q.f === 'pres') { q.txt = `Žeriav prekladá bremeno. ${na}`; if (q.t > 4) { q.f = 'vyvaz'; q.t = 0; snd.hit(0.5, 150); } return this.ukaz({ nadpis: 'Magnetový žeriav', pod: kto, text: q.txt, volby: [] }); }
    q.txt = 'Sieť sa napína a priväzuje.'; this.ukaz({ nadpis: 'Magnetový žeriav', pod: kto, text: q.txt, volby: [] }); if (q.t > SIET) { this.siet(w); V.odvaz(); q.i++; q.t = 0; if (q.i >= n) pr.hotova(c, p); else novy(); }
  }
  /** sieť cez náklad, ostane na vozni do konca jazdy */
  siet(w) { const b = new Builder(), L = w.z.len / 2 - 1.1, C = 0x2f5d46, y = (x) => 3.62 + 0.22 * Math.cos(x * 1.1); for (let z = -L; z <= L + 0.01; z += L / 9) for (let i = 0; i < 6; i++) { const x = -1.36 + i * 2.72 / 6, x2 = x + 2.72 / 6; b.rod([x, y(x), z], [x2, y(x2), z], 0.014, C, 5); } for (let i = 0; i <= 6; i++) { const x = -1.36 + i * 2.72 / 6; b.rod([x, y(x), -L], [x, y(x), L], 0.014, C, 5); } const m = new THREE.Mesh(b.build(), this.mat); w.G.add(m); (this.siete = this.siete || []).push(m); }

  // ------------------------------------------------------------ 3 zaistenie vozňov pri rampe
  prac3(c, p, q) {
    const { snd, S } = this.h, n = this.h.vlak().nakladne.length, pr = this.h.online().praca; S.v = 0; this.stoj(); const T = [...Array.from({ length: n }, (_, i) => [`Vozne stoja pri rampe. Utiahni ručnú brzdu na ${i + 1}. vozni z ${n}.`, 'Utiahnuť ručnú brzdu']), ['Podlož koleso posledného vozňa zarážkou, koľaj je v svahu.', 'Podložiť zarážku'], ['Vlakvedúci čaká pri výkoľajke. Povedz mu vysielačkou, že ju môže vrátiť na koľaj a zamknúť.', 'Vrátiť výkoľajku']];
    const [t, tl] = T[q.i]; q.txt = t; this.ukaz({ nadpis: 'Zaistiť vozne', pod: `${q.i + 1} z ${T.length}`, text: t, volby: q.t < 0.8 ? [] : [{ t: tl, main: 1, f: () => { snd.hit(0.4, 80 + q.i * 12); q.t = 0; if (++q.i >= T.length) { this.zam = 1; this.hovor('Vlakvedúci', 'výkoľajka je na koľaji a zamknutá.'); pr.hotova(c, p); } } }] });
  }

  // ------------------------------------------------------------ výkoľajka
  /** úloha kosvyk: ponuka tlačidiel, keď vlak stojí pred výkoľajkou */
  vyk(dt) {
    const s = this.h.radioM().s, { S, snd } = this.h, je = s && s.k === 'kosvyk' && s.prijate && !s.vys; if (!je) return null; if (s.ok || S.v !== 0 && Math.abs(S.v) > 0.05 || !(s.d < PRED_VYK[1] && s.d > 0)) return null; s.pr = (s.pr || 0) + dt; const K = [['Vlakvedúci stojí pri výkoľajke s kľúčom. Povedz mu, nech odomkne zámok.', 'Odomknúť zámok'], ['Zámok je dole. Výkoľajku treba sklopiť z koľajnice.', 'Sklopiť výkoľajku']], i = s.krok || 0;
    return { nadpis: 'Výkoľajka', pod: `${i + 1} z 2`, text: K[i][0], volby: s.pr < 1 ? [] : [{ t: K[i][1], main: 1, f: () => { s.pr = 0; snd.hit(0.45, i ? 60 : 180); s.krok = i + 1; if (i) { s.ok = 1; this.zam = 0; } } }] };
  }

  // ------------------------------------------------------------ čo vidno
  mesh(b) { const m = new THREE.Mesh(b.build(), this.mat); m.castShadow = m.receiveShadow = true; return m; }
  /** sklápač na nájazdovom mostíku, žľab, lano a výkoľajka; stoja tu stále, nielen počas misie */
  scena(dt, p) {
    const { net, scene, center } = this.h, a = this.miesto(), D = Math.hypot(a.x - center.x, a.z - center.z); if (D > 1500 || !net.edges[VYK.e] || !net.edges[RAMPA_K.e]) { if (this.G && D > 1900) this.zahod(); return; } if (!this.G || this.gG !== net.gen) this.postav(a);
    const q = p && p.kos === 1 ? p.q : null, zdvih = q && q.f === 'sype' ? Math.min(1, q.t / 1.6) * Math.min(1, Math.max(0, SYP + 3 - q.t)) : 0; this.kor.rotation.z = zdvih * 0.82; this.nak.scale.y = Math.max(0.02, 1 - (q ? (q.i + (q.k || 0)) / 6 : 0));
    if (q && q.f === 'sype' && q.k > 0 && q.k < 1) { const P = this.G.localToWorld(new THREE.Vector3(1.3, 4.05, (Math.random() - 0.5) * 1.6)), E = efekty(scene); E.daj('strk', [P.x, P.y, P.z], [0, -1.4, 0], 110 * dt, 0.6, 0.5); E.daj('prach', [P.x, P.y, P.z], [0, 0.5, 0], 9 * dt, 0.8, 0.5); if (Math.random() < dt * 9) this.h.snd.hit(0.2, 70 + Math.random() * 60); }
    const V = this.h.vlak(), z = q && V.voz[V.voz.length - 1]; this.lano.visible = !!z; if (z) { const l = V.at(V.loko.bogie + z.D + z.z.len / 2), e = net.at(l.e, l.s, {}), A = new THREE.Vector3(e.x, net.y(l.e, l.s) + 1.02, e.z), B = this.bub, m = this.lano; m.position.copy(A).add(B).multiplyScalar(0.5); m.scale.z = A.distanceTo(B); m.lookAt(B); if (q.v) this.toc.rotation.x += q.v * dt / 0.42; }
    const s = this.h.radioM().s, uloha = s && s.k === 'kosvyk' && !s.vys, W = this.v3, naK = !uloha && Math.hypot(W.x - center.x, W.z - center.z) < 150, otv = this.zam ? 0 : uloha ? (s.ok || (s.krok || 0) > 1 ? 1 : 0) : naK || (this.cp && /^hkos/.test((this.cp.misia || {}).vl || '')) ? 1 : 0; this.ot += Math.max(-dt, Math.min(dt, otv - this.ot)); this.klin.rotation.z = -this.ot * 2.3;
  }
  zahod() { for (const g of [this.G, this.Gv, this.lano, this.toc]) if (g) { this.h.scene.remove(g); g.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); } for (const m of this.siete || []) { m.removeFromParent(); m.geometry.dispose(); } this.siete = null; this.G = null; }
  postav(a) {
    this.zahod(); const { net, scene } = this.h; this.gG = net.gen; const G = (this.G = new THREE.Group()); G.position.set(a.x, a.y, a.z); G.rotation.y = Math.atan2(a.tx, a.tz); // miestne osi: x od koľaje na východ k rampe, z na juh
    { const b = new Builder(), y0 = 2.0, y1 = 3.25, x0 = 3.4, x1 = 10.6; for (const s of [-1, 1]) { const z = s * 1.05; b.quad([x0, y1, z + 0.45], [x1, y0, z + 0.45], [x1, y0, z - 0.45], [x0, y1, z - 0.45], SEDY); b.quad([x0, y0, z + 0.45], [x1, y0, z + 0.45], [x1, y0, z + 0.45], [x0, y1, z + 0.45], KO); b.quad([x0, y1, z - 0.45], [x1, y0, z - 0.45], [x1, y0, z - 0.45], [x0, y0, z - 0.45], KO); for (let i = 0; i < 4; i++) { const x = x0 + 0.2 + i * 1.5, y = y1 - (x - x0) * (y1 - y0) / (x1 - x0); b.box(x, (y0 + y) / 2, z, 0.14, y - y0, 0.8, DK); } }
      for (const s of [-1, 1]) { b.rod([3.6, 2, s * 1.75], [3.6, 4.5, s * 1.75], 0.07, ZL, 8); b.rod([3.6, 2.4, s * 1.75], [2.0, 4.1, s * 1.6], 0.05, ZL, 8); } b.quad([3.75, 4.42, 1.6], [3.75, 4.42, -1.6], [1.35, 4.12, -1.3], [1.35, 4.12, 1.3], OC); for (const s of [-1, 1]) b.quad([3.75, 4.42, s * 1.6], [1.35, 4.12, s * 1.3], [1.35, 4.5, s * 1.36], [3.75, 4.85, s * 1.7], ZL); // žľab nad vozeň
      b.box(2.4, 0.9, 0, 0.06, 1.2, 0.06, 0xf2f2ec).box(2.4, 1.6, 0, 0.08, 0.5, 0.5, 0xc4231d).box(2.35, 1.6, 0, 0.02, 0.5, 0.1, 0xf2f2ec); G.add(this.mesh(b)); } // značka, pri ktorej má vozeň stáť
    const T = new THREE.Group(); T.position.set(3.55, 3.24, 0); T.rotation.z = -Math.atan2(1.25, 7.2); G.add(T); { const b = new Builder(), F = 0xd9dcd8; b.box(3.6, 0.86, 0, 6.6, 0.24, 0.9, DK); for (const x of [1.25, 2.6, 5.7]) for (const s of [-1, 1]) { b.rod([x, 0.5, s * 0.72], [x, 0.5, s * 1.18], 0.5, 0x1a1c1d, 20); b.rod([x, 0.5, s * 1.18], [x, 0.5, s * 1.2], 0.26, OC, 14); } b.box(6.05, 1.75, 0, 1.7, 1.9, 2.36, F).box(6.05, 0.72, 0, 1.9, 0.3, 2.4, DK).box(6.91, 2.15, 0, 0.03, 0.8, 2.1, 0x22303a).box(6.93, 1.15, 0, 0.05, 0.4, 2.0, DK); for (const s of [-1, 1]) b.box(6.2, 2.15, s * 1.19, 0.95, 0.75, 0.03, 0x22303a).box(6.95, 0.86, s * 0.9, 0.05, 0.18, 0.3, 0xf4efd8).box(0.42, 0.86, s * 0.95, 0.05, 0.14, 0.34, 0xa81f1a); b.box(6.05, 2.76, 0, 0.5, 0.14, 0.9, 0xffa11a); T.add(this.mesh(b)); }
    const K = (this.kor = new THREE.Group()); K.position.set(0.3, 1.08, 0); T.add(K); { const b = new Builder(), Z = 0xc8651b; b.box(2.4, 0.04, 0, 4.7, 0.1, 2.36, Z).box(4.72, 0.72, 0, 0.08, 1.36, 2.36, Z); for (const s of [-1, 1]) { b.box(2.4, 0.62, s * 1.16, 4.7, 1.14, 0.07, Z); for (let i = 0; i < 6; i++) b.box(0.3 + i * 0.85, 0.6, s * 1.22, 0.09, 1.1, 0.07, 0xa04f13); } K.add(this.mesh(b)); const n = new Builder(), H = [[0.15, 0.1], [1.2, 0.95], [2.5, 1.35], [3.8, 1.15], [4.65, 0.7]]; for (let i = 1; i < H.length; i++) for (const s of [-1, 1]) n.quad([H[i - 1][0], H[i - 1][1], 0], [H[i][0], H[i][1], 0], [H[i][0], H[i][1] * 0.6, s * 1.12], [H[i - 1][0], H[i - 1][1] * 0.6, s * 1.12], i % 2 ? DOL : 0xbdb7a8); this.nak = this.mesh(n); K.add(this.nak); }
    scene.add(G); const e = net.at(RAMPA_K.e, 1, {}), y = net.y(RAMPA_K.e, 1); this.bub = new THREE.Vector3(e.x - e.tx * 4.4, y + 1.45, e.z - e.tz * 4.4); { const b = new Builder(); b.rod([-0.85, 0, 0], [0.85, 0, 0], 0.43, 0x55595a, 18); for (let i = 0; i < 3; i++) b.box(0, 0.4 * Math.cos(i * 2.1), 0.4 * Math.sin(i * 2.1), 1.5, 0.08, 0.08, KO); this.toc = this.mesh(b); this.toc.position.copy(this.bub); this.toc.rotation.order = 'YXZ'; this.toc.rotation.y = Math.atan2(e.tx, e.tz); scene.add(this.toc); }
    this.lano = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1, 7).rotateX(Math.PI / 2), new THREE.MeshLambertMaterial({ color: 0x4b4f50 })); this.lano.visible = false; scene.add(this.lano);
    const g = net.at(VYK.e, VYK.s, {}), yv = net.y(VYK.e, VYK.s), Gv = (this.Gv = new THREE.Group()); this.v3 = new THREE.Vector3(g.x, yv, g.z); Gv.position.copy(this.v3); Gv.rotation.y = Math.atan2(g.tx, g.tz); { const b = new Builder(); b.box(1.15, -0.1, 0, 0.7, 0.1, 1.1, DK).rod([1.7, -0.2, 0], [1.7, 1.25, 0], 0.03, OC, 8).box(1.7, 1.35, 0.02, 0.42, 0.42, 0.03, 0x2459a6).box(1.7, 1.35, 0.04, 0.32, 0.08, 0.02, 0xf2f2ec).box(1.45, 0.02, 0.35, 0.12, 0.16, 0.08, 0xc99a2e); Gv.add(this.mesh(b)); const k = new Builder(); k.box(-0.2, 0.06, 0, 0.5, 0.09, 0.5, ZL).box(-0.33, 0.15, 0, 0.16, 0.12, 0.46, ZL).box(-0.02, 0.03, 0.2, 0.3, 0.06, 0.08, DK); this.klin = new THREE.Group(); this.klin.position.set(1.0, 0.02, 0); this.klin.add(this.mesh(k)); Gv.add(this.klin); } this.ot = 0; scene.add(Gv);
  }
}

/** úloha výkoľajka sa pridá k misiám vysielačky (src/radio-misie.js), miesto má pevné */
export function pridajKostolany(P) {
  const kP = P.kPrameni;
  P.kPrameni = function (k) {
    if (k !== 'kosvyk') return kP.call(this, k); const { net, trat } = this.h, c = net.edges[VYK.e] && trat.h.celo(this.h.S.v < -0.05 ? -1 : 1); if (!c || !c.l) return null;
    for (const q of net.ahead(c.l, 1, 1500)) { const d = (VYK.s - q.from) * q.sign; if (q.e === VYK.e && d >= 0 && d <= q.len + 0.01) return { ...VYK, sm: q.sign, d: q.d0 + d }; } return null;
  };
  P.z_kosvyk = function () { const L = this.kPrameni('kosvyk'); if (!L || L.d < 70) return null; const { net } = this.h; return { ...L, a: net.at(L.e, L.s, {}), y: net.y(L.e, L.s), t: `O ${km(L.d)} je na koľaji výkoľajka. Je to železný klin, ktorý chráni trať pred ujdenými vozňami. Zastavte pred ním, vlakvedúci ho odomkne.` }; };
  P.k_kosvyk = function (s, dt, v, d) {
    const { S } = this.h, L = this.h.dlzka() + 6; if (!s.ok) { if (d < 3 && d > -20 && S.v) { S.v = 0; S.power = 0; S.brake = Math.max(S.brake, 8); this.h.snd.hit(0.5, 60); s.tesne = 1; } s.txt = d > PRED_VYK[1] ? `Zastav pred výkoľajkou, je o ${km(d)}.` : v > 0.05 ? 'Zastav, výkoľajka je hneď pred tebou!' : 'Stoj. Povedz vlakvedúcemu, nech výkoľajku odomkne a sklopí.'; return; }
    if (this.rychlo(s, dt, KROKOM, 'Za výkoľajkou si išiel príliš rýchlo. V hmle sa po starej koľaji chodí len krokom.')) return; s.txt = d > -L ? `Cesta je voľná. Choď krokom, najviac ${KROKOM} km/h, kým celý vlak neprejde výkoľajku.` : ''; if (d < -L) this.hotovo(true, s.tesne ? 'Celý vlak je za výkoľajkou. Nabudúce zastav skôr, bolo to tesné.' : 'Celý vlak je za výkoľajkou. Pokračuj pomaly k rampe.');
  };
}
