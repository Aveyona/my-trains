// Padákový klzák hráča: plachta zo src/padak-plachta.js, pilot, ktorý pri štarte beží a vo vzduchu si sadne do sedačky, brzdy v rukách, nafúknutie plachty pri rozbehu a zaklopenie v turbulencii.
// Sedačka a pilot sú podľa triedy stroja: školská a rekreačná sedačka s veľkým chráničom chrbta, pokročilá užšia, výkonnostná a profesionálna kapotáž na nohy s kužeľom za chrbtom, historická len doska na popruhoch.
// Plachta visí na šnúrach ako kyvadlo: pri brzdení ostane vzadu a po pustení predbehne, v zákrute sa oneskorí, v turbulencii sa kýve. Tvary sedačiek, kyvadlo a sila pohybov sú náš odhad, nie meranie.
// Z očí pilota (kokpit kopíruje skupinu kr) vidno popruhy, šnúry, brzdy v rukách, vlastné nohy alebo kapotáž a vrecko s prístrojom na bruchu; tie časti sú v neviditeľnej skupine kok a ukážu sa len v sede.
// Na diaľku sa vypínajú ruky a nohy (400 m) a šnúry (700 m), na telefóne má plachta menej bodov a nemá švy.
// Rozhranie ako ZavesModel (src/zaves-model.js), preto ho vie použiť let z kopca (LetZ) aj kokpit bez zmeny: { G, kr, telo, pilot, hr, U, trieda, farba, daj(T, dt, zem), odlozene(), skry(), uprac() }.
// Počiatok = nohy stojaceho pilota, nos k −z, metre. Tvar, farby a letové vlastnosti sú zo src/planes/padaky.js, hra ich číta ako pri rogalách (h.rogalo()).
import * as THREE from 'three';
import { PadakPlachta, PadakMat, VISI, ZAVES, ZK } from './padak-plachta.js';
import { Builder } from './build.js';
import { PADAKY, najdiPadak, farbyPadaka, letovePadaka } from './planes/padaky.js';
import { Ruky } from './pilot.js';

/** záznam pre h.rogalo(): { padak, letove, model(scene) }. moje = { id, d: { f farby }, op } z Hangára, bez neho školský padák. Letové vlastnosti a tvar sú zo src/planes/padaky.js. */
export function padakStroj(moje = null) { const r = najdiPadak(moje && moje.id) || PADAKY[0], F = farbyPadaka(r, moje && moje.d); return { padak: true, id: r.id, n: r.n, letove: letovePadaka(r), model: (scene) => new PadakHrac(scene, [F.hlavna, F.pas, F.konce], r, { pos: F.pos, pri: F.pri }) }; }
/** telefón: jednoduchší model */
const LAHKE = typeof matchMedia === 'function' && typeof screen !== 'undefined' && matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) < 820;
/** farby padákov cudzích hráčov, kým sa farba neposiela: [hlavná, pás, konce] */
export const FARBY_PADAK = [[0xe8541e, 0xf4f4ef, 0x1f3f7a], [0x2a86c8, 0xf4f4ef, 0xd23a2a], [0x2f8f5a, 0xf0d040, 0x23262b], [0x7a3fa0, 0xf4f4ef, 0xe07a1e], [0xe8b21e, 0xf4f4ef, 0x1f5fa8]];

const med = (x, a, b) => Math.max(a, Math.min(b, x)), hl = (a, b, x) => { const t = med((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, NIC = { y: 0, p: 0, a: 0, r: 0 };
const KRY = 1.4 + 6.45, SED = 0.5 /* o koľko je plachta nižšie, keď pilot sedí */, V = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(() => new THREE.Vector3()), M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), EU = new THREE.Euler(), JED = new THREE.Vector3(1, 1, 1);
const TM = 0x1d2025, KOZA = 0xd9a887, NOHAV = 0x2a3444, KOV = 0xb9bec3, DL = 0.44 /* dĺžka stehna aj predkolenia */;
let SP = null;
/** spoločné materiály a tieň */
function spolocne() { return (SP ||= { m: new THREE.MeshLambertMaterial({ vertexColors: true }), tien: new THREE.CircleGeometry(1, 20).rotateX(-Math.PI / 2), tm: new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0.26, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }) }); }
/** pridá tvar na miesto: posun, mierka, otočenie okolo x */
function tv(b, g, c, p, m = [1, 1, 1], rx = 0) { b.geo(g, c, M4.compose(V[8].set(...p), Q.setFromEuler(EU.set(rx, 0, 0)), V[9].set(...m))); g.dispose(); }
const valec = (r1, r0, h, n = 10) => new THREE.CylinderGeometry(r1, r0, h, n), gula = (r) => new THREE.SphereGeometry(r, 12, 9);
/** trup s hlavou, prilbou, popruhmi, chráničom chrbta a vreckom s prístrojom; počiatok = bedrá, +y hore po chrbtici, dopredu je −z. st = trieda stroja, hist = padák z roku 1985 */
function trupTvar(st, hist, c, pri, pos) {
  const b = new Builder(); tv(b, valec(0.17, 0.15, 0.5, 12), c, [0, 0.25, 0], [1.12, 1, 0.72]); for (const k of [-1, 1]) { tv(b, gula(0.085), c, [k * 0.2, 0.45, 0]); b.box(k * 0.11, 0.36, -0.118, 0.035, 0.28, 0.02, TM); }
  tv(b, valec(0.05, 0.055, 0.1), KOZA, [0, 0.54, 0]); tv(b, gula(0.1), KOZA, [0, 0.68, -0.012], [0.9, 1.08, 1]); tv(b, gula(0.125), pri, [0, 0.716, 0.026], [1, 0.95, 1.08]);
  if (hist) b.box(0, 0.25, 0.13, 0.3, 0.34, 0.04, pos); /* len opierka z popruhov */ else { b.box(0, 0.69, -0.092, 0.15, 0.04, 0.05, TM); /* okuliare */ b.box(0.2, 0.06, 0.06, 0.03, 0.1, 0.07, 0xd23a2a); /* rukoväť záložného padáka */
    if (st <= 2) { b.box(0, 0.22, 0.24, 0.38, 0.58, 0.24, pos); b.box(0, -0.06, 0.27, 0.36, 0.22, 0.3, TM); b.box(0, 0.5, 0.2, 0.3, 0.1, 0.14, TM); } // veľký chránič chrbta
    else if (st === 3) { b.box(0, 0.22, 0.21, 0.36, 0.56, 0.18, pos); b.box(0, -0.05, 0.23, 0.34, 0.2, 0.24, TM); }
    else { b.box(0, 0.24, 0.19, 0.34, 0.54, 0.14, pos); tv(b, new THREE.ConeGeometry(0.17, 0.95, 10), pos, [0, 0.0, 0.7], [1, 1, 0.8], Math.PI / 2 + 0.22); } } // kužeľ za chrbtom vyrovnáva prúdenie
  b.box(0, 0.33, -0.125, 0.3, 0.03, 0.02, TM); vrecko(b, hist); return b.build();
}
/** vrecko na bruchu, na ktorom leží prístroj (v súradniciach trupu) */
function vrecko(b, hist) { if (hist) b.box(0, 0.16, -0.2, 0.16, 0.05, 0.12, TM); else { b.box(0, 0.12, -0.25, 0.3, 0.12, 0.22, TM); b.box(0, 0.185, -0.25, 0.26, 0.012, 0.18, 0x2e3238); for (const k of [-1, 1]) b.rod([k * 0.15, 0.14, -0.2], [k * 0.2, 0.26, -0.03], 0.01, TM, 4); } }
/** sedačka: počiatok = bedrá, stehná mieria k −z. Kapotáž (trieda 4 a 5) zakrýva nohy až po špičky */
function sedTvar(st, hist, pos) {
  const b = new Builder();
  if (hist) { b.box(0, -0.1, -0.12, 0.42, 0.03, 0.3, 0x9a7a4a); for (const k of [-1, 1]) { b.rod([k * 0.2, -0.1, -0.24], [k * 0.21, 0.27, 0.02], 0.012, pos, 4); b.rod([k * 0.2, -0.1, 0], [k * 0.21, 0.27, 0.02], 0.012, pos, 4); } return b.build(); }
  for (const k of [-1, 1]) { b.rod([k * 0.2, 0.02, -0.12], [k * 0.21, 0.27, 0.02], 0.014, TM, 4); b.box(k * 0.21, 0.27, 0.02, 0.03, 0.07, 0.035, KOV); } // popruh ku karabíne
  if (st < 4) { b.box(0, -0.1, -0.2, 0.42, 0.04, 0.44, TM); for (const k of [-1, 1]) { b.box(k * 0.205, -0.01, -0.13, 0.03, 0.2, 0.42, pos); b.rod([k * 0.12, -0.1, -0.3], [k * 0.2, 0.05, -0.1], 0.012, TM, 4); } if (st > 1) b.rod([-0.17, -0.3, -0.62], [0.17, -0.3, -0.62], 0.012, KOV, 5); /* hrazdička speedu pod nohami */ return b.build(); }
  const N = 12, R = 12, bod = (i, j) => { const q = i / R, z = 0.14 - 1.2 * q, o = Math.sqrt(Math.max(0, 1 - q ** 4)), f = (j / N) * Math.PI * 2; return [Math.sin(f) * 0.235 * o * (1 - 0.4 * q), -0.02 - 0.02 * q + Math.cos(f) * 0.17 * o * (1 - 0.3 * q), z]; };
  for (let i = 0; i < R; i++) for (let j = 0; j < N; j++) { const hore = j < 2 || j >= N - 2; if (i < 3 && hore) continue; /* otvor, z ktorého trčí pilot */ b.quad(bod(i, j), bod(i, j + 1), bod(i + 1, j + 1), bod(i + 1, j), i >= R - 2 ? TM : hore ? 0x2e3238 : pos); } return b.build();
}
/** stehno alebo predkolenie s topánkou; počiatok = horný kĺb, kosť ide po +y, špička topánky k +z */
function nohaTvar(pred) { const b = new Builder(); if (pred) { tv(b, valec(0.046, 0.06, DL, 8), NOHAV, [0, DL / 2, 0]); tv(b, gula(0.064), NOHAV, [0, 0, 0]); b.box(0, DL + 0.02, 0.07, 0.1, 0.1, 0.27, 0x17181b); } else tv(b, valec(0.066, 0.086, DL, 8), NOHAV, [0, DL / 2, 0]); return b.build(); }
/** postaví kosť z A smerom k B tak, aby jej os z ostala v rovine letu (topánka mieri dopredu) */
function kost(mesh, A, B) { const y = V[7].subVectors(B, A).normalize(), z = V[8].set(1, 0, 0).cross(y).normalize(), x = V[9].crossVectors(y, z); mesh.quaternion.setFromRotationMatrix(M4.makeBasis(x, y, z)); mesh.position.copy(A); }
/** koleno nohy z dvoch rovnakých kostí: bedro R, chodidlo D, koleno vybočí v smere L; výsledok v E */
function koleno(R, D, L, E) { const d = V[4].subVectors(D, R), l = Math.min(2 * DL - 0.01, Math.max(0.1, d.length())), v = Math.sqrt(Math.max(0.0004, DL * DL - l * l / 4)); d.normalize(); D.copy(R).addScaledVector(d, l); const p = V[5].copy(L).addScaledVector(d, -L.dot(d)).normalize(); return E.copy(R).addScaledVector(d, l / 2).addScaledVector(p, v); }
/** kam má sediaci pilot nohy: pod = v kapotáži takmer vystreté */
const vSede = (k, B, pod, D) => (pod ? D.set(k * 0.08, B.y - 0.03, B.z - 0.85) : D.set(k * 0.13, B.y - 0.16, B.z - 0.72)), kamKoleno = (pod, s, L) => L.set(0, (pod ? 0.3 : 0.5) * s, -1);
/** nohy a vrecko s prístrojom tak, ako ich vidí sediaci pilot; súradnice modelu v sede */
function lonoTvar(st, hist, pod) {
  const b = new Builder(), B = new THREE.Vector3(0, 0.28, 0.27), R = new THREE.Vector3(), D = new THREE.Vector3(), E = new THREE.Vector3(), L = new THREE.Vector3(), zk = pod ? 0.42 : 0.3, P = (v) => [v.x, v.y, v.z];
  for (const k of [-1, 1]) { R.set(k * 0.1, B.y, B.z); vSede(k, B, pod, D); koleno(R, D, kamKoleno(pod, 1, L), E); b.rod(P(R), P(E), 0.078, NOHAV, 8); if (!pod) { b.rod(P(E), P(D), 0.055, NOHAV, 8); b.box(D.x, D.y + 0.03, D.z - 0.06, 0.1, 0.27, 0.1, 0x17181b, 0, 0.5); } }
  const v = new Builder(); vrecko(v, hist); const g = v.build().applyMatrix4(M4.compose(B, Q.setFromEuler(EU.set(zk, 0, 0)), JED)); b.p.push(...g.attributes.position.array); b.n.push(...g.attributes.normal.array); b.c.push(...g.attributes.color.array); g.dispose(); return b.build();
}

export class PadakHrac {
  constructor(scene, f = FARBY_PADAK[0], tvar = null, far = {}) {
    const t = spolocne(), c = far.pos ?? f[2], st = (tvar && tvar.stup) || 1, hist = !!(tvar && tvar.kom < 20), pod = st >= 4, o = (g) => { const m = new THREE.Mesh(g, t.m); m.castShadow = true; return m; }; this.scene = scene; this.G = new THREE.Group(); this.G.rotation.order = 'YXZ'; this.pod = pod; this.lahke = far.lahke ?? LAHKE;
    this.zakS = tvar && tvar.zak !== undefined ? tvar.zak : 0.3; /* ochota zaklápať */ this.P = new PadakPlachta(f, tvar || undefined, this.lahke); this.U = this.P.U; this.kr = this.P.G; this.kr.position.set(0, KRY, 0.3); this.telo = new THREE.Group();
    this.trup = o(trupTvar(st, hist, c, far.pri ?? 0xf0f0ea, c)); this.sed = o(sedTvar(st, hist, c)); const gs = nohaTvar(0), gp = nohaTvar(1); this.nohy = [0, 1].map(() => [o(gs), o(gp)]); this.ruky = new Ruky(c, t.m); this.geo = [this.trup.geometry, this.sed.geometry, gs, gp];
    this.telo.add(this.trup, this.sed, ...this.nohy.flat(), this.ruky.G); this.G.add(this.kr, this.telo); this.tien = new THREE.Mesh(t.tien, t.tm); this.tien.renderOrder = 2; scene.add(this.G, this.tien);
    // čo vidí len pilot z očí: vlastné nohy, sedačka a vrecko s prístrojom. Kokpit kopíruje aj neviditeľné časti skupiny kr, zvonku sa nekreslia.
    this.mK = new PadakMat({ vertexColors: true }, this.U, 2); this.kok = new THREE.Group(); this.kok.visible = false; const lono = new THREE.Mesh(lonoTvar(st, hist, pod), this.mK), sed2 = new THREE.Mesh(this.sed.geometry, this.mK); lono.position.set(0, SED - KRY, -0.3); sed2.position.set(0, 0.28 + SED - KRY, -0.03); this.kok.add(lono, sed2); this.kr.add(this.kok); this.geo.push(lono.geometry);
    this.P.pl.onBeforeRender = (r, s, kam) => { this.dK = kam.position.distanceTo(this.G.position); }; // vzdialenosť od kamery pre vypínanie detailov
    const my = this; this.trieda = hist ? 1 : st; /* prístroj podľa triedy stroja */ this.farba = c; this.pilot = { hop: 0 }; this.hr = { bx: 0.3, get by() { return 0.48 - my.kr.position.y; }, bz: -0.02 }; /* kde má kokpit prístroj: na vrecku na bruchu */ this.di = this.vr = { visible: false };
    Object.assign(this, { s: 0, n: 0, fz: 0, ft: 0, cl: 0, vy: 0, tur: 0, zak: 0, zs: 1, zt: 99, bl: 0, br: 0, f: 0, k: 0, tah: 0, kriz: 0, kp: 0, kpv: 0, kn: 0, knv: 0, dK: 0, hand: [new THREE.Vector3(), new THREE.Vector3()] }); this.U.uN.value = 0;
  }
  /** zaklopí stranu plachty (1 pravá, −1 ľavá) na pár sekúnd */
  zaklop(strana = Math.random() < 0.5 ? -1 : 1) { if (this.zt < 6) return; this.zt = 0; this.zs = strana; this.U.uZs.value = strana; }
  daj(T, dt, zem) {
    const l = !!T.let, P = T.po, o = P || NIC, v = T.v || 0, h = zem === null || zem === undefined ? 1e9 : T.y - zem, U = this.U, J = (r) => Math.min(1, dt * r); dt = Math.min(dt, 0.1);
    if (this.y0 !== undefined && dt > 0) { const vy = med((T.y - this.y0) / dt, -9, 9), zr = Math.abs(vy - this.vy0) / dt; this.vy0 = vy; this.vy += (vy - this.vy) * J(3); this.tur += ((l ? med((zr - 1.2) / 7, 0, 1) : 0) - this.tur) * J(zr > 4 ? 4 : 0.7); } else this.vy0 = 0; this.y0 = T.y; if (l && !this.bol) this.cl = this.cl0 === undefined ? 9 : 0; this.cl0 = 1; this.bol = l; if (l) this.cl += dt;
    const pris = l && this.cl > 3 && h < 8 && this.vy < -0.1, dosad = pris && h < 2.6 ? 1 - med(h / 2.6, 0, 1) : 0; this.pris = pris;
    this.s += ((l && this.cl > 1.3 && !pris ? 1 : 0) - this.s) * J(2.2);
    // štart: T.pk = { n zdvihnutie, f naplnenie, k pád nabok (−1 až 1), tah: pilot ťahá, sklon zeme } dáva let; bez neho sa plachta dvíha podľa rýchlosti behu
    const S = T.pk; if (l) { this.n += (1 - this.n) * J(4); this.f = 1; this.k = 0; } else if (S) { this.n = S.n; this.f = S.f; this.k = S.k || 0; } else { const c = hl(0.5, 3.2, v); this.n += (c - this.n) * J(v > 0.5 ? 1.5 : 0.8); this.f += ((v > 0.3 ? 1 : 0) - this.f) * J(1.2); this.k = 0; }
    this.tah = !l && S ? S.tah || 0 : 0; U.uN.value = this.n; U.uF.value = this.f; U.uK.value = this.k; U.uG.value = l ? -1e3 : -this.kr.position.y; U.uS.value = S && !l ? S.sklon || 0 : 0; U.uSd.value = this.s;
    // zaklopenie: len u hráča, vysoko a v silnej turbulencii; na pár sekúnd krídlo stočí a prepadne sa
    this.zt += dt; if (P && l && h > 30 && this.tur > 0.75 - 0.5 * this.zakS && Math.random() < dt * (0.08 + 0.6 * this.zakS)) this.zaklop(); this.zak = this.zt < 3.2 ? hl(0, 0.5, this.zt) * (1 - hl(2.2, 3.2, this.zt)) : 0; U.uZ.value = this.zak * 0.58; if (this.zak > 0 && P && l) { T.r += this.zs * 0.9 * this.zak * dt; if (T.vz !== undefined) T.vz -= 2 * this.zak * dt; }
    // brzdy: pribrzdenie oboma, zatáčanie jednou, pri dosadnutí obe naplno
    const fi = P ? P.fi : 0, ri = P ? P.ri : med((T.r || 0) * 1.6, -1, 1), pd = l ? T.pad || 0 : 0 /* pretiahnutý padák: obe brzdy dole, plachta sa trepe */, zak = l ? Math.max(0, -fi) * 0.8 + dosad + pd : 0, bl = med(zak + Math.max(0, -ri) * 0.75, 0, 1), br = med(zak + Math.max(0, ri) * 0.75, 0, 1); this.bl += (bl - this.bl) * J(5); this.br += (br - this.br) * J(5); U.uBL.value = this.bl * this.n; U.uBR.value = this.br * this.n;
    this.kriz += ((!l && S && S.kriz && this.n < 0.9 ? 1 : 0) - this.kriz) * J(3.5); U.uV.value = l ? 0.14 + pd * 0.9 + (T.pt || 0) * 0.4 + this.tur * 0.95 + Math.max(0, fi) * 0.2 + this.zak * 0.5 : 0.25 + 1.1 * this.n * (1 - this.n) * 4 * this.f; U.uD.value = l ? 1 : 0.4; this.P.daj(dt);
    // kyvadlo: plachta je nad pilotom na šnúrach. Pri brzdení ostane vzadu a po pustení predbehne, so speedom ide dopredu, v zákrute sa oneskorí, turbulencia ju rozkýve. kp = dozadu, kn = doľava (rad)
    this.ft += dt; const sp = l ? Math.max(0, fi) : 0, ck = l ? 0.15 * (this.bl + this.br) / 2 - 0.07 * sp + this.tur * 0.09 * Math.sin(this.ft * 2.3) + this.zak * 0.08 : 0, cn = l ? (this.bl - this.br) * 0.09 + this.tur * 0.07 * Math.sin(this.ft * 1.7 + 1) - this.zs * this.zak * 0.1 : 0;
    this.kpv += ((ck - this.kp) * 6.5 - this.kpv * 1.6) * dt; this.kp += this.kpv * dt; this.knv += ((cn - this.kn) * 8 - this.knv * 1.8) * dt; this.kn += this.knv * dt;
    this.G.visible = true; this.G.position.set(T.x, T.y + o.y, T.z); this.G.rotation.set((T.p || 0) * 0.35 + o.p * 0.6, T.a + o.a, -(T.r || 0) - o.r + this.zs * this.zak * 0.12);
    { const kr = this.kr, os = V[0].set(0, -ZK, 0); kr.rotation.set(this.kp, 0, this.kn); kr.position.set(0, KRY - SED * this.s, 0.3).add(os).sub(os.applyEuler(kr.rotation)); } // otáča sa okolo karabín, nie okolo vrchu plachty
    const blizko = this.dK < 400; this.ruky.G.visible = blizko; for (const n of this.nohy) { n[0].visible = blizko; n[1].visible = blizko && !(this.pod && this.s > 0.7); /* v kapotáži sú predkolenia schované */ } this.P.sn.visible = this.dK < 700;
    this.postav(dt, l ? 0 : v, (l && this.cl < 1.3 ? 1 : pris ? 0.3 + dosad * 0.5 : 0) + (l ? this.tur * 0.6 : 0), sp); { const a = Math.PI * this.kriz, z = 0.33; this.telo.rotation.set(-this.kp * 0.5 * this.s, a, l ? -ri * 0.1 * this.s - this.kn * 0.5 : 0); this.telo.position.set(-z * Math.sin(a), 0, z - z * Math.cos(a)); } // krížový štart: pilot stojí tvárou k plachte a otočí sa, keď je nad hlavou; vo vzduchu sa nakláňa do zákruty a kýve proti plachte
    for (const i of [0, 1]) { const H = V[0].copy(this.hand[i]).applyEuler(this.telo.rotation).add(this.telo.position).sub(this.kr.position).applyQuaternion(Q.copy(this.kr.quaternion).invert()); (i ? U.uHR : U.uHL).value.copy(H); } // brzdové šnúry končia v rukách
    this.tien.visible = h > 0.4 && h < 160; if (this.tien.visible) { this.tien.position.set(T.x, zem + 0.12, T.z); const s = 3.4 + h * 0.012; this.tien.scale.set(s, 1, s * 0.5); this.tien.rotation.y = T.a; }
  }
  /** postava: s = 0 stojí a beží, 1 sedí v sedačke; sp = tlačí nohami speed */
  postav(dt, v, kmit, sp = 0) {
    const s = this.s * this.s * (3 - 2 * this.s), pod = this.pod, beh = v > 0.3 ? 1 : Math.min(1, kmit), nakl = Math.min(0.55, v * 0.06 + (this.tah || 0) * 0.4) * (1 - s); this.fz += dt * (4 + Math.min(9, v) * 1.1) * (beh > 0 ? 1 : 0); this.pilot.hop = beh * (1 - s) * Math.abs(Math.sin(this.fz)) * 0.05;
    const B = V[0].set(0, 0.93 + (0.28 - 0.93) * s + this.pilot.hop, 0.33 - 0.06 * s), zk = -nakl + (pod ? 0.42 : 0.3) * s, K = V[1].set(0, Math.cos(zk) * 0.5, Math.sin(zk) * 0.5).add(B); this.trup.position.copy(B); this.trup.rotation.x = zk;
    // sedačka: v stoji visí za stehnami, v sede je pod pilotom (kapotáž sa prehupne dopredu cez nohy)
    this.sed.position.set(0, B.y, B.z + 0.1 * (1 - s)); this.sed.rotation.x = -1.9 * (1 - s);
    const zy = this.kr.position.y - ZAVES, zz = this.kr.position.z, nn = hl(0.05, 0.75, this.n), R = V[2], D = V[3], E = V[6];
    for (const i of [0, 1]) { const k = i ? 1 : -1, f = this.fz + i * Math.PI; R.set(k * 0.1, B.y, B.z); D.set(k * 0.11, 0.05 + Math.max(0, Math.cos(f)) * 0.2 * beh, B.z + Math.sin(f) * 0.36 * beh); if (s > 0) { vSede(k, B, pod, V[4]); V[4].y += Math.sin(f) * 0.05 * kmit + 0.05 * sp; V[4].z -= 0.1 * sp * (pod ? 0.2 : 1); D.lerp(V[4], s); } if (this.bol && s < 1) D.y = Math.max(D.y, 0.05 + (B.y - 0.9) * (1 - s)); /* po odlepení nohy visia */
      koleno(R, D, kamKoleno(pod, s, V[5]), E); kost(this.nohy[i][0], R, E); kost(this.nohy[i][1], E, D);
      // ruky držia brzdy pri sponách popruhov a ťahajú ich dole; kým plachta leží, držia popruhy za chrbtom, pri krížovom štarte pred sebou
      const b = i ? this.br : this.bl, H = this.hand[i].set(k * (0.26 - 0.03 * b), zy - 0.03 - 0.5 * b, zz - 0.3 + 0.05 * b); if (!this.bol && nn < 1) H.lerp(V[4].set(k * 0.32, 1.05, 0.6), 1 - nn); if (this.kriz > 0.01) H.lerp(V[4].set(k * 0.28, 1.25, -0.02), this.kriz);
      this.ruky.poloz(i, V[4].set(k * 0.2, K.y - 0.06, K.z), H, V[5].set(k, -0.4, 0.5), 0.05); }
  }
  /** pohľad z očí: kokpit sa pýta, kde má pilot ruky; drží brzdy tam, kde ich vidno aj zvonku. i = 0 ľavá, 1 pravá, D = dlaň (mení sa), E = oko */
  rukyKok(i, R, D, E) { const k = i ? 1 : -1, b = i ? this.br : this.bl; if (this.kriz > 0.5) D.set(E.x + k * (0.3 - 0.05 * b), E.y + 0.24 - 0.5 * b, E.z - 0.3 + 0.06 * b); else D.copy(this.hand[i]); }
  /** bez pilota: padák rozprestretý na zemi pred štartom */
  odlozene(x, y, z, a) { this.telo.visible = this.tien.visible = false; this.G.visible = true; this.G.position.set(x, y, z); this.G.rotation.set(0, a, 0); this.kr.rotation.set(0, 0, 0); this.kr.position.set(0, KRY, 0.3); this.n = this.f = 0; const U = this.U; U.uN.value = U.uF.value = U.uK.value = U.uSd.value = 0; U.uG.value = -KRY; U.uV.value = 0.25; U.uHL.value.set(-0.25, -ZK, 0.5); U.uHR.value.set(0.25, -ZK, 0.5); this.P.daj(0.016); }
  skry() { this.G.visible = this.tien.visible = false; }
  uprac() { this.scene.remove(this.G, this.tien); this.P.uprac(); this.mK.dispose(); for (const g of this.geo) g.dispose(); }
}
/** padák rozložený na tráve (paraglajdisti na štartovisku): (x, y, z) = miesto pilota pred plachtou, plachta leží 6,5 m za ním v smere a, sklon = o koľko metrov na meter zem smerom k plachte stúpa */
export function rozlozenyPadak(scene, f, x, y, z, a, sklon = 0, tvar = null) { const P = new PadakPlachta(f, tvar || undefined, LAHKE), U = P.U; P.G.position.set(x, y + KRY, z); P.G.rotation.y = a; U.uN.value = U.uF.value = 0; U.uG.value = -KRY; U.uS.value = sklon; U.uV.value = 0.25; U.uHL.value.set(-0.25, -ZK, 0.5); U.uHR.value.set(0.25, -ZK, 0.5); P.pl.receiveShadow = true; scene.add(P.G); return { P, uprac() { scene.remove(P.G); P.uprac(); } }; }
export { VISI, sedTvar };
