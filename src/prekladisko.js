// Misie z kontajnerového prekladiska v Žiline (data/misie-prekladisko.json): kontrolná číslica kontajnera, nenápadná jazda a kačičky, ktoré pri prudkom brzdení padajú na trať. Koľaje prekladiska sú v src/mondi.js.
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';

const kde = (d) => (d >= 1000 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : Math.max(0, Math.round(d / 10) * 10) + ' m'), cislo = (n) => Math.round(n).toLocaleString('sk-SK');
/** súčet podľa ISO 6346: písmená majú hodnoty od 10 a preskakujú násobky 11, každé miesto má váhu 1, 2, 4, 8 … Zvyšok po delení 11 je kontrolná číslica */
const HOD = Object.fromEntries([...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((z, i) => { let n = 10; for (let k = 0; k < i; k++) { n++; if (n % 11 === 0) n++; } return [z, n]; }));
export const sucetIso = (c) => [...c].reduce((a, z, i) => a + (HOD[z] ?? +z) * 2 ** i, 0);
/** dvojica čísel, ktorá sa líši len poslednou číslicou; zvyšok 10 sa v praxi nepoužíva. Kódy majiteľov sú vymyslené */
export function dvojica(rnd = Math.random) {
  for (;;) { const c = ['VAHU', 'KYSU', 'ZLNU', 'RAJU'][rnd() * 4 | 0] + String(100000 + (rnd() * 900000 | 0)), n = sucetIso(c), ok = n % 11; if (ok > 9) continue; const zle = (ok + 1 + (rnd() * 9 | 0)) % 10; return { c, n, ok, zle }; }
}

/** nenápadná jazda: dĺžka úseku, koľko sekúnd smie vlak stáť len tak a meškanie v minútach, ktoré si už všimnú */
export const NENAPAD = { dl: 8000, stoj: 20, mesk: 10 }, KACKY = { vsetky: 28800, naj: 2500, dl: 10000 };
const PO = 60; // kačičiek viditeľných po jednom brzdení

let tvar = null, mat = null;
const kacka = () => { if (!tvar) { const b = new Builder(), Z = 0xf4c81e; b.geo(new THREE.SphereGeometry(0.16, 10, 7).scale(0.85, 0.75, 1.15), Z, new THREE.Matrix4().setPosition(0, 0.12, 0)).geo(new THREE.SphereGeometry(0.1, 9, 7), Z, new THREE.Matrix4().setPosition(0, 0.3, -0.11)).box(0, 0.28, -0.23, 0.08, 0.03, 0.08, 0xe8641c).box(0, 0.2, 0.19, 0.1, 0.05, 0.1, Z); for (const s of [-1, 1]) b.box(s * 0.055, 0.33, -0.2, 0.02, 0.025, 0.02, 0x17181a); tvar = b.build(); mat = new THREE.MeshLambertMaterial({ vertexColors: true }); } return tvar; };

/** úlohy sa pridajú k misiám vysielačky (src/radio-misie.js) */
export function pridajPrekladisko(P) {
  P.z_dvojca = function () { const q = dvojica(); return { ...q, t: `Dva kontajnery na vašom vlaku majú číslo ${q.c}, líšia sa len poslednou číslicou, ${Math.min(q.ok, q.zle)} a ${Math.max(q.ok, q.zle)}. Jeden je falošný.` }; };
  P.k_dvojca = function (s) {
    s.pod = 0.5; if (s.pytal) { s.txt = `Súčet je ${s.n}. Zvyšok po delení 11 je správna posledná číslica.`; return; } s.pytal = 1; const [a, b] = s.ok < s.zle ? [s.ok, s.zle] : [s.zle, s.ok];
    this.pytaj('Colníci', `Súčet podľa tabuľky vyšiel ${s.n}. Vydeľte ho jedenástimi, zvyšok je správna posledná číslica. Ktorý kontajner je falošný?`, `${s.c} ${a}`, `${s.c} ${b}`, 120, (i) => (i < 0 ? this.hotovo(false, 'Odpoveď neprišla. Falošný kontajner ide ďalej a nikto nevie, ktorý to je.') : (i ? b : a) === s.zle ? this.hotovo(true, `Presne tak, ${s.n} delené 11 má zvyšok ${s.ok}. Nechajte falošný kontajner na vozni a tvárte sa, že nič neviete.`) : this.hotovo(false, `${s.n} delené 11 má zvyšok ${s.ok}. Označili ste pravý kontajner a falošný ide ďalej.`)));
  };
  P.z_nenapad = function () { return { t: `Vlak odteraz niekto sleduje. Najbližších ${kde(NENAPAD.dl)} choďte ako vždy: bez zbytočného státia, bez trúbenia a načas.` }; };
  P.k_nenapad = function (s, dt, v) {
    const { S } = this.h, on = this.h.on(), pridaj = (n, co) => { s.podo = Math.min(100, (s.podo || 0) + n); s.co = co; s.coT = this.T; }; s.podo = Math.max(0, (s.podo || 0) - dt * 0.15);
    if (s.zahukal && !this.priecestie()) pridaj(35, 'trúbil si mimo priecestia'); if (S.emerg && !s.em && v > 3) pridaj(35, 'prudko si zabrzdil'); s.em = S.emerg;
    const cerv = !!(on && on.kol && on.kol.stoji && on.kol.stoji()); s.st = v < 0.3 && !cerv ? (s.st || 0) + dt : 0; if (s.st > NENAPAD.stoj) pridaj(dt * 2, 'stojíš a niet prečo');
    if (!s.mes && on && on.cp && on.meskanie() > NENAPAD.mesk) { s.mes = 1; pridaj(35, 'vlak veľmi mešká'); }
    const d = S.dist - s.D0; s.pod = Math.min(1, Math.max(0, d / NENAPAD.dl)); if (s.podo >= 100) return this.hotovo(false, `Prezradil si sa, ${s.co}. ${s.prezradil || 'Špión si po kontajner nepríde.'}`);
    s.txt = s.co && this.T - s.coT < 8 ? `Pozor, ${s.co}. Podozrenie je na ${Math.round(s.podo)} %.` : `Tvár sa, že nič nevieš. Podozrenie ${Math.round(s.podo)} %, ešte ${kde(NENAPAD.dl - d)}.`; if (d >= NENAPAD.dl) this.hotovo(true, s.nikto || 'Nikto si nič nevšimol. Pokračujte do Ružomberka.');
  };
  P.z_kacky = function () { return { t: `Povraz na dverách dlho nevydrží. Najbližších ${kde(KACKY.dl)} nebrzdite prudko, kačičky by vypadli na trať.` }; };
  P.k_kacky = function (s, dt, v) {
    const { S, snd } = this.h, d = S.dist - s.D0; s.pod = Math.min(1, Math.max(0, d / KACKY.dl)); s.prec = s.prec || 0; const prud = v > 3 && (S.emerg || S.brake >= 6);
    if (prud && !s.prud) { const n = Math.round((S.emerg ? 700 : 250) + Math.random() * 300); s.prec += n; this.kackyPadaju(s); s.sprava = { n, t: this.T + 12 + Math.random() * 12 }; s.pip = 6; } s.prud = prud;
    if (s.pip > 0 && this.T - (s.pipT || 0) > 0.22) { s.pipT = this.T; s.pip--; snd.beep(s.pip % 2 ? 1500 + Math.random() * 300 : 2100 + Math.random() * 300, 0.07, 0.1); } this.kackyKrok(s, dt);
    if (s.sprava && this.T > s.sprava.t) { const { net, center } = this.h, q = net.stations.reduce((a, x) => { const r = x.areal || !x.name ? 1e9 : Math.hypot(x.x - center.x, x.z - center.z); return r < a.r ? { r, n: x.name } : a; }, { r: 1e9, n: '' }); this.h.radio('Výpravca ' + q.n, `Pri koľaji máme ${cislo(s.sprava.n)} gumených kačičiek. Nepatria náhodou vám?`); s.sprava = null; }
    if (s.prec > KACKY.naj) return this.hotovo(false, `Na trati ostalo ${cislo(s.prec)} kačičiek. Zbierajú ich robotníci, výpravcovia aj deti z okolia.`);
    s.txt = prud ? 'Brzdíš prudko, kačičky padajú!' : `Vypadlo ${cislo(s.prec)} kačičiek. Brzdi zľahka, ešte ${kde(KACKY.dl - d)}.`;
    const on = this.h.on(), dom = on && on.cp.vlecka && on.cp.i >= on.cp.body.length - 1 && d > 3500; /* vlak už len tlačí vozne na prekladisko, kačičky sa spočítajú skôr */
    if (d >= KACKY.dl || dom) this.hotovo(true, s.prec ? `Spočítané: v kontajneri ostalo ${cislo(KACKY.vsetky - s.prec)} z ${cislo(KACKY.vsetky)} kačičiek.` : `Spočítané: všetkých ${cislo(KACKY.vsetky)} kačičiek je na mieste.`);
  };
  /** kačičky vypadnú popri treťom vozni a ostanú ležať vedľa koľaje, kým úloha trvá */
  P.kackyPadaju = function (s) {
    const { net, scene, trat } = this.h, c = trat.h.celo(1); if (!c || !c.l) return; const L = net.ahead(c.l, -1, 130); if (!s.G) { s.G = new THREE.Group(); scene.add(s.G); s.K = []; }
    if (s.K.length >= 5) { const x = s.K.shift(); s.G.remove(x.M); } const M = new THREE.InstancedMesh(kacka().clone(), mat, PO), b = []; M.frustumCulled = false; M.castShadow = true;
    for (let i = 0; i < PO; i++) { const r = 40 + Math.random() * 45, q = L.find((x) => r >= x.d0 && r < x.d0 + x.len); if (!q) continue; const m = q.from + q.sign * (r - q.d0), a = net.at(q.e, m, {}), o = (1.7 + Math.random() * 1.6) * (Math.random() < 0.75 ? 1 : -1); b.push({ x: a.x - a.tz * o, z: a.z + a.tx * o, y: net.y(q.e, m) - 0.22 - Math.max(0, Math.abs(o) - 2.2) * 0.25, a: Math.random() * 6.28, v: 1.5 + Math.random(), h: 1.6 }); } M.count = b.length; s.K.push({ M, b, t: 0 }); s.G.add(M);
  };
  P.kackyKrok = function (s, dt) {
    for (const k of s.K || []) { if (k.t > 4) continue; k.t += dt; const o = new THREE.Object3D(); k.b.forEach((q, i) => { const t = Math.max(0, k.t - i * 0.03); q.h = Math.abs(1.6 * Math.cos(Math.min(t, 3) * 2.6)) * Math.exp(-t * 1.1); if (t > 3) q.h = 0; o.position.set(q.x, q.y + q.h, q.z); o.rotation.set(0, q.a + Math.min(t, 3) * 2, 0); o.updateMatrix(); k.M.setMatrixAt(i, o.matrix); }); k.M.instanceMatrix.needsUpdate = true; }
  };
}
