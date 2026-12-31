// Skúšobná miestnosť komisie rušňovodičov v stanici Vrútky: vojde sa dverami priečneho traktu od mesta (DVERE_V v src/stanica-vnutri.js), kreslí ju src/herna.js len, kým je hráč dnu.
// Pri stoloch sa otvorí tá istá skúška ako vo Výcviku (src/vycvik.js, skuska()), hodnotí ju server. Budova ani okolie stanice sa kvôli miestnosti nemení.
// Podľa modelu budovy (src/modely/stanice/vrutky.js) je poloha dverí a dvoch okien. VYMYSLENÉ: celé vnútro, zariadenie, členovia komisie aj to, že tu komisia sídli.
// Os x = pozdĺž koľají, z = od koľají k mestu, y = 0 podlaha; x = 0 je stred dverí.
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { rucicky } from './stanicne-hodiny.js';
import { sprievodca } from './modely/vagony/ludia.js';
import { nah, obr, parkety, sten, vyhlad } from './herna-izba.js';

const PI = Math.PI, W = 5.2, ZA = 8.4, ZB = 15.05, H = 3.7, OKO = 0.3; // polovica šírky, stena k chodbe a k mestu, strop, polomer hráča
const KO = { z: 9.95, w: 3.7 }, PI_ = { x: -3.55, z: [11.2, 12.75] }, PS = { x: 4.45, z: 11.6 }, JA = { x: 3.2 }; // stôl komisie, lavice na písomný test, stôl s prístrojom, tabuľa so skúšobnou jazdou
const M = '#1b3f94', B = '#ffffff';
const pismo = (g, h, v) => { g.font = `600 ${h * v}px BarlowC, Arial Narrow, sans-serif`; };
const napis = (t, bg, fg, vel = 0.6) => (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; pismo(g, h, vel); g.fillText(t, w / 2, h * 0.54, w * 0.92); };
/** papierová tabuľa: nadpis a riadky */
const tabula = (n, R) => (g, w, h) => { g.fillStyle = '#fbf8ef'; g.fillRect(0, 0, w, h); g.fillStyle = M; g.fillRect(0, 0, w, h * 0.2); g.fillStyle = B; g.textBaseline = 'middle'; g.textAlign = 'center'; pismo(g, h, 0.115); g.fillText(n, w / 2, h * 0.108, w * 0.92); g.textAlign = 'left'; const d = 0.76 / R.length; R.forEach((t, i) => { const y = h * (0.225 + d * (i + 0.5)); g.fillStyle = '#c0392b'; g.beginPath(); g.arc(w * 0.085, y, h * 0.052, 0, 7); g.fill(); g.fillStyle = B; g.textAlign = 'center'; pismo(g, h, 0.07); g.fillText(i + 1, w * 0.085, y + h * 0.004); g.fillStyle = '#15171a'; g.textAlign = 'left'; pismo(g, h, 0.085); g.fillText(t, w * 0.16, y, w * 0.8); }); };
/** nástenka s návesťami: svetlá na štíte zhora nadol a význam */
const NAV = [['Stoj', [2, '#ff3b30']], ['Výstraha', [0, '#ffc21a']], ['Voľno', [1, '#35d15a']], ['40 a Výstraha', [1, '#35d15a'], [3, '#ffc21a']]];
function navesti(g, w, h) { g.fillStyle = '#e9e2cf'; g.fillRect(0, 0, w, h); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#15171a'; pismo(g, h, 0.1); g.fillText('SVETELNÉ NÁVESTI', w / 2, h * 0.09); NAV.forEach(([t, ...S], i) => { const x = w * (i + 0.5) / 4, s = w * 0.075; g.fillStyle = '#8b9098'; g.fillRect(x - 5, h * 0.66, 10, h * 0.16); g.fillStyle = '#0c0e12'; g.beginPath(); g.roundRect(x - s, h * 0.18, s * 2, h * 0.5, s * 0.8); g.fill(); for (let j = 0; j < 4; j++) { const q = S.find((z) => z[0] === j); g.fillStyle = q ? q[1] : '#23262c'; g.beginPath(); g.arc(x, h * (0.25 + j * 0.12), h * 0.042, 0, 7); g.fill(); } g.fillStyle = '#15171a'; pismo(g, h, 0.068); g.fillText(t, x, h * 0.89, w * 0.235); }); }

export class Komisia {
  constructor(noc) {
    this.nazov = 'Skúšobná komisia, Vrútky'; this.noc = noc; const S = (this.scena = new THREE.Scene()), v = (this.volne = []); S.background = new THREE.Color(noc ? 0x0c0d0f : 0xb4c3d0); this.t = 0; this.ludia = [];
    /** hodiny majú spoločný materiál, s miestnosťou sa ruší len tvar */
    this.pridaj = (m) => { v.push(m.geometry); S.add(m); };
    this.M = (g, m, x = 0, y = 0, z = 0) => { const q = new THREE.Mesh(g, m); q.position.set(x, y, z); v.push(g, m); if (m.map) v.push(m.map); S.add(q); return q; };
    /** prekážky: [x0, x1, z0, z1]; za stôl komisie sa nechodí */
    this.prek = [[-W, W, ZA, KO.z + 0.4], [-0.27, 0.27, 11.0, 11.5], ...PI_.z.map((z) => [PI_.x - 1.05, PI_.x + 1.05, z - 0.3, z + 0.75]), [PS.x - 0.4, W, PS.z - 0.8, PS.z + 0.8], [PS.x - 0.98, PS.x - 0.48, PS.z - 0.25, PS.z + 0.25], [-W, -W + 0.5, 13.9, ZB]];
    this.steny(); this.vybava(); this.postavy(); this.svetla();
  }
  navod(dotyk) { return `Si v skúšobnej miestnosti. ${dotyk ? 'Kruhom vľavo chodíš, ťahaním sa rozhliadaš.' : 'Chodíš klávesmi W A S D, po kliknutí sa rozhliadaš myšou.'} Rovno pred tebou sedí komisia, vľavo sa píše test a vpravo je psychotest.`; }
  tab(w, h, f, x, y, z, a, o = {}) { const m = this.M(new THREE.PlaneGeometry(w, h), new (o.svieti ? THREE.MeshBasicMaterial : THREE.MeshStandardMaterial)({ map: obr(o.px || 768, Math.round((o.px || 768) * h / w), f), transparent: !!o.priesvit, ...(o.svieti ? {} : { roughness: 0.7 }) }), x, y, z); m.rotation.y = a; return m; }

  steny() {
    const b = new Builder(), T = 0xe9e1cc, SO = 0x7a5138, KR = 0xf4f0e6, RA = 0xf0ebde, HN = 0x5a3328, h = 0.25;
    // stena k mestu s dverami a dvomi oknami
    let x = -W; const B2 = (p, q, u, w) => { if (q - p > 0.001 && w - u > 0.001) b.box((p + q) / 2, (u + w) / 2, ZB + h / 2, q - p, w - u, h, T); };
    for (const [m, w, u, v] of [[-3.7, 1.15, 1.05, 3.05], [0, 1.7, 0, 2.7], [3.7, 1.15, 1.05, 3.05]]) { B2(x, m - w / 2, 0, H); B2(m - w / 2, m + w / 2, 0, u); B2(m - w / 2, m + w / 2, v, H); x = m + w / 2; } B2(x, W, 0, H);
    for (const m of [-3.7, 3.7]) { for (const e of [-1, 1]) b.box(m + e * 0.54, 2.05, ZB + 0.12, 0.07, 2, 0.08, RA); for (const y of [1.085, 2.42, 3.015]) b.box(m, y, ZB + 0.12, 1.15, 0.07, 0.08, RA); b.box(m, 1.72, ZB + 0.12, 0.06, 1.3, 0.06, RA).box(m, 1.03, ZB - 0.05, 1.35, 0.05, 0.3, HN); for (let i = 0; i < 10; i++) b.box(m - 0.45 + i * 0.1, 0.52, ZB - 0.09, 0.075, 0.62, 0.1, 0xe9e6da); }
    for (const e of [-1, 1]) { const c = e * 0.425; for (const q of [-1, 1]) b.box(c + q * 0.36, 1.2, ZB + 0.08, 0.11, 2.4, 0.06, HN); b.box(c, 0.45, ZB + 0.08, 0.82, 0.9, 0.05, HN).box(c, 0.45, ZB + 0.045, 0.56, 0.6, 0.02, 0x74463a).box(c, 2.36, ZB + 0.08, 0.82, 0.12, 0.06, HN).rod([e * 0.09, 1.02, ZB + 0.02], [e * 0.09, 1.24, ZB + 0.02], 0.014, 0xc9cccb, 8); b.box(e * 0.9, 1.36, ZB - 0.02, 0.1, 2.72, 0.06, RA); } b.box(0, 2.55, ZB + 0.08, 1.7, 0.3, 0.06, HN).box(0, 2.76, ZB - 0.02, 1.9, 0.1, 0.06, RA);
    b.box(0, H / 2, ZA - h / 2, 2 * W, H, h, T); for (const s of [-1, 1]) b.box(s * (W + h / 2), H / 2, (ZA + ZB) / 2, h, H, ZB - ZA, T); b.box(0, H + 0.05, (ZA + ZB) / 2, 2 * W, 0.1, ZB - ZA, KR);
    // drevené obloženie po obvode, lišta pod stropom
    for (const s of [-1, 1]) { b.box(s * (W - 0.02), 0.55, (ZA + ZB) / 2, 0.04, 1.1, ZB - ZA, SO).box(s * (W - 0.03), 1.12, (ZA + ZB) / 2, 0.06, 0.05, ZB - ZA, HN).box(s * (W - 0.05), H - 0.06, (ZA + ZB) / 2, 0.1, 0.12, ZB - ZA, KR); for (let z = ZA + 0.4; z < ZB; z += 0.62) b.box(s * (W - 0.045), 0.55, z, 0.012, 0.86, 0.44, 0x8a6045); }
    b.box(0, 0.55, ZA + 0.02, 2 * W, 1.1, 0.04, SO).box(0, 1.12, ZA + 0.03, 2 * W, 0.05, 0.06, HN).box(0, H - 0.06, ZA + 0.05, 2 * W, 0.12, 0.1, KR); for (const [p, q] of [[-W, -0.95], [0.95, W]]) b.box((p + q) / 2, 0.06, ZB - 0.015, q - p, 0.12, 0.03, HN);
    this.M(b.build(), sten({ roughness: 0.85 }));
    const F = this.M(new THREE.PlaneGeometry(2 * W, ZB - ZA), new THREE.MeshStandardMaterial({ map: obr(1024, 1024, parkety, [2 * W / 2.2, (ZB - ZA) / 2.2]), roughness: 0.55 }), 0, 0, (ZA + ZB) / 2); F.rotation.x = -PI / 2;
    const V = this.M(new THREE.PlaneGeometry(26, 9), new THREE.MeshBasicMaterial({ map: obr(2048, 710, (g, w, q) => vyhlad(g, w, q, this.noc)) }), 0, 3, ZB + 5); V.rotation.y = PI;
  }
  vybava() {
    const b = new Builder(), T = 0x6d482e, T1 = 0x5a3826, ZE = 0x2b2f31, PA = 0xfaf7ee, z = KO.z;
    b.box(0, 0.012, 12.6, 1.5, 0.02, 4.2, 0x7a2430).box(0, 0.014, 12.6, 1.3, 0.02, 4, 0x8f2f3a); // koberec od dverí ku komisii
    /** stolička; a = kam sa pozerá sediaci (0 = ku komisii) */
    const stolicka = (x, q, c = T) => { b.box(x, 0.45, q, 0.42, 0.04, 0.42, c).box(x, 0.78, q + 0.2, 0.4, 0.3, 0.03, c); for (const e of [-1, 1]) b.box(x + e * 0.18, 0.46, q + 0.2, 0.035, 0.92, 0.035, ZE).box(x + e * 0.18, 0.22, q - 0.18, 0.035, 0.45, 0.035, ZE); };
    // stôl komisie: plná predná doska až po zem, menovky, spisy, karafa
    b.box(0, 0.76, z, KO.w, 0.05, 0.85, T).box(0, 0.37, z + 0.36, KO.w - 0.1, 0.74, 0.04, T1); for (const e of [-1, 1]) b.box(e * (KO.w / 2 - 0.05), 0.37, z, 0.05, 0.74, 0.76, T1); for (let i = -3; i <= 3; i++) b.box(i * 0.5, 0.4, z + 0.385, 0.4, 0.5, 0.012, 0x74492f);
    for (const x of [-1.15, 0, 1.15]) { b.box(x, 0.79, z + 0.02, 0.3, 0.012, 0.4, PA).box(x + 0.32, 0.8, z - 0.02, 0.22, 0.03, 0.3, [0x2f5a86, 0x7a2430, 0x3f6b4a][Math.round(x) + 1]); }
    b.rod([-0.58, 0.785, z + 0.12], [-0.58, 0.97, z + 0.12], 0.045, 0xbcd6dd, 12); for (const x of [-0.47, 0.55]) b.rod([x, 0.785, z + 0.16], [x, 0.88, z + 0.16], 0.03, 0xd4e4e8, 10); stolicka(0, 11.25);
    // lavice na písomný test
    for (const q of PI_.z) { b.box(PI_.x, 0.74, q, 2, 0.04, 0.55, 0xc09a68); for (const e of [-1, 1]) b.box(PI_.x + e * 0.92, 0.37, q, 0.05, 0.72, 0.5, ZE); for (const e of [-0.5, 0.5]) { b.box(PI_.x + e, 0.768, q + 0.04, 0.21, 0.008, 0.297, PA).rod([PI_.x + e + 0.17, 0.768, q - 0.06], [PI_.x + e + 0.19, 0.768, q + 0.08], 0.006, 0x1d4fa3, 6); stolicka(PI_.x + e, q + 0.5, 0xc09a68); } }
    // stôl s prístrojom na psychotest: skrinka so svetlami a tlačidlom
    b.box(PS.x + 0.15, 0.74, PS.z, 1.1, 0.04, 1.5, 0xc09a68); for (const e of [-1, 1]) b.box(PS.x + 0.15, 0.37, PS.z + e * 0.68, 1, 0.72, 0.05, ZE); b.box(PS.x + 0.3, 0.98, PS.z, 0.34, 0.44, 0.8, 0x4b545a).box(PS.x + 0.12, 0.98, PS.z, 0.02, 0.38, 0.74, 0x1c2226).box(PS.x - 0.14, 0.785, PS.z, 0.3, 0.05, 0.5, 0x4b545a).rod([PS.x - 0.14, 0.81, PS.z], [PS.x - 0.14, 0.84, PS.z], 0.07, 0xb3261a, 20);
    b.box(PS.x - 0.73, 0.45, PS.z, 0.42, 0.04, 0.42, 0xc09a68).box(PS.x - 0.93, 0.78, PS.z, 0.03, 0.3, 0.4, 0xc09a68); for (const e of [-1, 1]) b.box(PS.x - 0.93, 0.46, PS.z + e * 0.18, 0.035, 0.92, 0.035, ZE).box(PS.x - 0.55, 0.22, PS.z + e * 0.18, 0.035, 0.45, 0.035, ZE);
    // skriňa so spismi pri okne, vešiak a kvet
    b.box(-W + 0.24, 1, 14.45, 0.44, 2, 1.1, T1); const r = nah(7); for (let p = 0; p < 4; p++) { b.box(-W + 0.47, 0.35 + p * 0.47, 14.45, 0.02, 0.4, 1, 0x2a1b12); for (let i = 0; i < 13; i++) { const v = 0.28 + r() * 0.09; b.box(-W + 0.49, 0.16 + p * 0.47 + v / 2, 14 + i * 0.075, 0.03, v, 0.06, [0x2f5a86, 0x7a2430, 0x3f6b4a, 0xb08a4a, 0xd9d2bd][r() * 5 | 0]); } }
    b.rod([W - 0.4, 0, 14.6], [W - 0.4, 0.42, 14.6], 0.2, 0x9a5a3a, 16); for (let i = 0; i < 20; i++) { const a = r() * 6.28, q = 0.1 + r() * 0.24, y = 0.8 + r() * 0.8; b.rod([W - 0.4, 0.4, 14.6], [W - 0.4 + Math.cos(a) * q * 0.9, y, 14.6 + Math.sin(a) * q], 0.008, 0x4f6b34, 4).box(W - 0.4 + Math.cos(a) * q * 0.9, y, 14.6 + Math.sin(a) * q, 0.14, 0.02, 0.09, i % 2 ? 0x4f7a34 : 0x5f8438, a, 0.4); }
    for (const [x, q] of [[-2.4, 11.8], [2.4, 11.8], [0, 9.6]]) b.box(x, H - 0.2, q, 1.5, 0.05, 0.24, 0xd8d8d2).rod([x - 0.6, H, q], [x - 0.6, H - 0.18, q], 0.008, ZE, 5).rod([x + 0.6, H, q], [x + 0.6, H - 0.18, q], 0.008, ZE, 5);
    this.M(b.build(), sten({ roughness: 0.55 })); const s = new Builder(); for (const [x, q] of [[-2.4, 11.8], [2.4, 11.8], [0, 9.6]]) s.box(x, H - 0.235, q, 1.4, 0.03, 0.18, 0xfff3d8); for (const [e, c] of [[-0.24, 0xff3b30], [0, 0xffc21a], [0.24, 0x35d15a]]) s.rod([PS.x + 0.1, 1.05, PS.z + e], [PS.x + 0.115, 1.05, PS.z + e], 0.055, c, 18); this.M(s.build(), new THREE.MeshBasicMaterial({ vertexColors: true }));
    // nápisy a nástenky
    const zad = ZA + 0.03; this.tab(4.2, 0.46, napis('SKÚŠOBNÁ KOMISIA RUŠŇOVODIČOV', M, B), 0, 3.1, zad, 0, { px: 1400 }); for (const [x, t] of [[-1.15, 'ČLEN KOMISIE'], [0, 'PREDSEDA'], [1.15, 'ČLEN KOMISIE']]) this.tab(0.42, 0.1, napis(t, '#f4f1e8', '#26323a'), x, 0.66, z + 0.395, 0, { px: 384 });
    this.tab(1.75, 1.3, navesti, -3.35, 2.05, zad, 0, { px: 1024 }); this.tab(1.75, 1.3, tabula('SKÚŠOBNÁ JAZDA', ['Osobný vlak z Vrútok', 'Aspoň 10 km', 'Zastaviť v každej stanici', 'Neprejsť Stoj, bez nehody']), JA.x, 2.05, zad, 0, { px: 1024 });
    this.tab(1.7, 0.3, napis('PÍSOMNÝ TEST', M, B), -W + 0.03, 2.75, 12, PI / 2); this.tab(1.7, 1.15, tabula('POSTUP SKÚŠKY', ['Písomný test', 'Ústna skúška', 'Cvičné jazdy', 'Skúšobná jazda']), -W + 0.03, 1.9, 12, PI / 2, { px: 1024 }); this.tab(1.5, 0.3, napis('PSYCHOTEST', M, B), W - 0.03, 2.1, PS.z, -PI / 2); this.tab(1.1, 0.22, napis('VÝCHOD', M, B), 0, 2.98, ZB - 0.02, PI);
    // hodiny nad psychotestom ukazujú skutočný čas
    this.tab(0.5, 0.5, (g, w) => { g.clearRect(0, 0, w, w); for (const [q, c] of [[0.5, '#26323a'], [0.45, '#fbf8ef']]) { g.fillStyle = c; g.beginPath(); g.arc(w / 2, w / 2, w * q, 0, 7); g.fill(); } g.strokeStyle = '#15171a'; for (let i = 0; i < 12; i++) { const a = i * PI / 6; g.lineWidth = 9; g.beginPath(); g.moveTo(w / 2 + Math.cos(a) * w * 0.36, w / 2 + Math.sin(a) * w * 0.36); g.lineTo(w / 2 + Math.cos(a) * w * 0.43, w / 2 + Math.sin(a) * w * 0.43); g.stroke(); } }, W - 0.03, 2.75, PS.z, -PI / 2, { priesvit: 1, px: 384 }); this.pridaj(rucicky(W - 0.045, 2.75, PS.z, -PI / 2, 0.21, { c: 0x15171a }));
  }
  /** vymyslená trojčlenná komisia; sedí za stolom, nohy zakrýva plná doska */
  postavy() {
    const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 }); this.volne.push(m);
    for (const [x, a, o] of [[-1.15, PI - 0.18, { zena: 1, hore: 0x2f4a6b, vlasy: 0x7a4b2a }], [0, PI, { hore: 0x1d2b4a, vlasy: 0xb9b4ac }], [1.15, PI + 0.18, { hore: 0x4a4f55, vlasy: 0x3a2f28 }]]) { const G = sprievodca(m, { uniforma: 0, ciapka: 0, prazdne: 1, topanky: 0x1b1714, dole: 0x23262b, golier: 1, ...o }); G.traverse((q) => { if (q.isMesh) this.volne.push(q.geometry); }); G.position.set(x, -0.42, KO.z - 0.62); G.rotation.y = a; this.scena.add(G); this.ludia.push(G); }
  }
  svetla() { const S = this.scena, n = this.noc; S.add(new THREE.HemisphereLight(n ? 0xffe8c8 : 0xf4f2ea, 0x6a5a48, n ? 1.35 : 1.9)); for (const [x, y, z, i, d] of [[-2.4, 3.1, 11.8, 8, 9], [2.4, 3.1, 11.8, 8, 9], [0, 3, 10.4, 5, 7]]) { const p = new THREE.PointLight(0xffe0b0, i, d, 1.5); p.position.set(x, y, z); S.add(p); } }

  /** výška podlahy pod bodom; null = sem sa nedá */
  zem(x, z) { return Math.abs(x) < W - OKO && z > ZA + OKO && z < ZB - OKO && !this.prek.some(([a, b, c, d]) => x > a - OKO && x < b + OKO && z > c - OKO && z < d + OKO) ? 0 : null; }
  /** čo sa dá v tomto mieste spraviť: [popis, tlačidlo, úkon]; úkony sk-… otvoria skúšku (src/vycvik.js) */
  pri(x, y, z) {
    if (Math.hypot(x, z - ZB) < 1.4) return ['Východ', 'Vyjsť pred stanicu', 'VS'];
    if (x > 2.5 && z > 11.2 && z < 13.4) return ['Psychotest, dobrovoľný', 'Sadnúť si k prístroju', 'sk-psy']; if (x < -1.6 && z > 10.6 && z < 14) return ['Písomný test', 'Pristúpiť k testu', 'sk-pis'];
    if (x > 1.75 && z <= 11.2) return ['Skúšobná jazda', 'Pozrieť podmienky', 'sk-jazda']; if (Math.abs(x) < 1.8 && z < 12.6) return ['Skúšobná komisia', 'Predstúpiť pred komisiu', 'sk-ust']; return null;
  }
  vstup() { return { x: 0, y: 0, z: ZB - 1, yaw: 0 }; }
  krok(dt) { this.t += dt; this.ludia.forEach((G, i) => G.userData.hyb(0, 0, this.t + i * 7.3)); }
  zrus() { for (const q of this.volne) q.dispose(); this.scena.clear(); }
}
