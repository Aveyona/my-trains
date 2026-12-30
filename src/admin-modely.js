// Administrácia My Trains: zoznam uložených modelov s 3D náhľadom a zostavovanie súprav. Kreslí tie isté modely ako hra.
import { ZARAZADLA } from './zarazadla.js';
import { KAT_RUSNE, KAT_VOZNE, katRusna, katVozna, skupiny } from './kategorie.js';
import { celkom, posunDielu, rozloz } from './dvojica.js';
import * as THREE from 'three';
import { RUSNE } from './modely/rusne/index.js';
import { VAGONY, SUPRAVY, SUBORY } from './modely/vagony/index.js';
import { ROZ } from './modely/vagony/spolocne.js';
import { Vlak } from './vlak.js';
import { Builder } from './build.js';
import { Net } from './net.js';
import { World, textMat } from './world.js';
import { NASYPKY, NAKLAD } from './modely/stavby/nasypky.js';
import { tvar, stoziarTrate } from './trolej.js';
import { Trees } from './nature.js';
import { STROMY } from './stromy.js';
import { DRUHY_ZVERI, ukazka as zverina } from './zver.js';
import { DRUHY as ZVERI, ukazka as zver } from './modely/zvierata/zviera.js';
import { DRUHY_IHRISK, UKAZKY, ukazka } from './ihriska.js';
import { model, NAZVY } from './vozidla.js';
import { Premavka } from './premavka.js';
import { nafarbi } from './farby.js';
import { vsetky } from './upravy-modelov.js';
import { katalog } from './katalog.js';

const root = document.getElementById('mytn-modely'), K = (k) => root.querySelector(`[data-k="${k}"]`), CFG = window.MYTN_ADMIN || {}, esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h !== undefined) e.innerHTML = h; return e; };
vsetky(CFG.modely);
const ZOZ = [...skupiny(RUSNE, KAT_RUSNE, katRusna).flatMap(([, n, L]) => L.map((r) => ({ id: 'R' + r.id, druh: 'Rušne: ' + n.toLowerCase().replace(' kv', ' kV'), nazov: r.nazov, r }))), ...skupiny(Object.values(VAGONY), KAT_VOZNE, katVozna).flatMap(([, n, L]) => L.map((v) => ({ id: v.id, druh: (n === 'Údržba' ? 'Vozne údržby' : n + ' vozne'), nazov: v.nazov, v })))];

// ---------------------------------------------------------------- ostatné modely, ktoré hra používa
const siet = { stations: [{ name: 'Stanica' }], near: () => 9, at: () => ({ x: 0, z: 0, tx: 0, tz: 1 }) };
let SV = null; const svet = () => { if (!SV) { SV = new World(new THREE.Scene(), siet); SV.LA ||= []; } return SV; }, zBud = (f) => () => { const w = svet(), b = new Builder(), gl = new Builder(), G = new THREE.Group(); f(w, b, gl, G); if (!b.empty) G.add(new THREE.Mesh(b.build(), w.m.stat)); if (!gl.empty) G.add(new THREE.Mesh(gl.build(), w.m.glow)); return G; };
const KAT0 = { Stanice: 'budovy', Násypky: 'budovy', 'Cestné vozidlá': 'vozidla', Zvieratá: 'tvory' }, daj = (id, druh, nazov, subor, f, popis, kat, lahky, x) => ZOZ.push({ id, druh, nazov, subor, f, popis, kat: kat || KAT0[druh] || 'trat', lahky, x });
let ST = 'Liptovská Teplá', INDEX = null;
/** skutočná stanica zo siete: koľaje, nástupištia, budova, trolej, návestidlá */
async function stanica(meno) {
  INDEX = INDEX || await fetch(CFG.track + 'index.json' + CFG.trackVer).then((r) => r.json()); const s = scena(true), N = new Net(INDEX, CFG.track, CFG.trackVer), W = new World(s, N), st = N.stations.find((q) => q.name === meno); if (!st) return null; N.setOrigin(st); await N.load(0, 0, 900, (e, d) => W.add(e, d)); W.range = 420; for (let i = 0; i < 60; i++) if (!W.update({ x: 0, y: 0, z: 0 }, 4)) break; const n = N.around(0, 0, 200), kol = new Set(n.map((q) => q[0])).size;
  let bud = 0; const c = INDEX.st.findIndex((q) => q[0] === meno); for (const b of W.buildings || []) if (b.st === c) bud++;
  const Y = N.yNear(0, 0, 80) || 0; s.zem.position.y = Y - 0.86; return { s, vn: null, dl: 70, cy: Y + 4, ud: [['Názov', meno], ['Druh', st.halt ? 'zastávka' : 'stanica'], ['Poloha', (st.lat / 1e7).toFixed(5) + ', ' + (st.lon / 1e7).toFixed(5)], ['Úseky koľají do 200 m', kol], ['Nástupištia', new Set((W.platforms || []).filter((p) => p.st === c)).size], ['Trojuholníky', troj(s).toLocaleString('sk')], ['Súbor', 'assets/siet (sieť) a src/world.js']] };
}
daj('ST', 'Stanice', 'Stanica Liptovská Teplá', '', null, 'koľaje, nástupištia, budova; dá sa vybrať každá zo SR');
daj('BUD', 'Stanice', 'Staničná budova', 'src/world.js', zBud((w, b, gl, G) => w.building(b, gl, G, { pts: [[-9, -5], [9, -5], [9, 5], [-9, 5]], l: 2, st: 0 }, 0, 0)));
daj('NAS', 'Stanice', 'Nástupište s lampou, lavičkou a tabuľou', 'src/world.js', zBud((w, b, gl, G) => { const rows = []; for (let i = 0; i < 9; i++) rows.push([-1.6, i * 6 - 24, 1.6, i * 6 - 24, 0]); for (let i = 1; i < 9; i++) w.platform(b, gl, G, { p: { rows, st: 0 }, i }, 0, 0); }));
for (const [k, n, sys] of [['STO', 'Trakčný stožiar 3 kV', 1], ['STO2', 'Trakčný stožiar 25 kV', 2]]) daj(k, 'Trať', n, 'src/trolej.js', () => { const G = new THREE.Group(); G.add(new THREE.Mesh(stoziarTrate(sys), svet().m.stat)); return G; });
for (const [k, n] of [['mreza', 'Priehradový trakčný stožiar'], ['kotva', 'Kotevný stožiar na konci troleja'], ['lampa', 'Lampa JŽ so stúpačkami'], ['veza', 'Osvetľovací stožiar s košom']]) daj('T' + k.toUpperCase(), 'Trať', n, 'src/trolej.js', () => { const G = new THREE.Group(); G.add(new THREE.Mesh(tvar(k), svet().m.stat)); return G; });
for (const [k, n, ref, dwarf] of [['m', 'Hlavné návestidlo', 'S1'], ['d', 'Predzvesť', 'PrL'], ['s', 'Zriaďovacie návestidlo', 'Se1'], ['mv', 'Vchodové návestidlo', '1L'], ['mb', 'Oddielové návestidlo autobloku', '1-2537'], ['mn', 'Nízke hlavné návestidlo', 'L5', 1], ['sn', 'Nízke zriaďovacie návestidlo', 'Se2', 1]]) daj('N' + k.toUpperCase(), 'Trať', n, 'src/world.js', zBud((w, b, gl) => w.signal(b, gl, { x: -2.36, z: 0, fx: 0, fz: 1, kind: k[0], ref, dwarf }, 0, 0)));
ZARAZADLA.forEach((n, i) => daj('ZAR' + (i || ''), 'Trať', 'Zarážadlo: ' + n, 'src/zarazadla.js', zBud((w, b) => w.buffer(b, { x: 0, z: 0, fx: 0, fz: 1 }, 0, 0, i))));
daj('ZAV', 'Trať', 'Priecestie so závorami', 'src/premavka.js', () => { const G = new THREE.Group(), w = svet(), P = new Premavka(new THREE.Scene(), siet, w, null, { bell() {} }), g = { u: [1, 0], x: 0, z: 0, y: 0, a: 0, b: 0, w: 6, bar: true, sk: 1, m: [] }; P.gear(g); G.add(g.G); g.lamps.forEach((l, i) => { l.material = i % 2 ? P.red : P.off; l.children[0].visible = i % 2 === 1; }); const b = new Builder(); b.box(0, -0.06, 0, 16, 0.08, 6, 0x5a5a5b); G.add(new THREE.Mesh(b.build(), w.m.stat)); return G; });
daj('ZAVB', 'Trať', 'Priecestie bez svetiel', 'src/premavka.js', () => { const G = new THREE.Group(), w = svet(), P = new Premavka(new THREE.Scene(), siet, w, null, { bell() {} }), g = { u: [1, 0], x: 0, z: 0, y: 0, a: 0, b: 0, w: 6, bar: false, bez: true, sk: 1, m: [] }; P.gear(g); G.add(g.G); g.lamps.forEach((l, i) => { l.material = i % 2 ? P.red : P.off; l.children[0].visible = i % 2 === 1; }); const b = new Builder(); b.box(0, -0.06, 0, 16, 0.08, 6, 0x5a5a5b); G.add(new THREE.Mesh(b.build(), w.m.stat)); return G; });
const FARBA_AUT = [0xc23a2a, 0x2f6db5, 0xf0f0ee, 0x3b7a4a, 0xd98a1e, 0x5d646b, 0x243a5e, 0xc9b27a, 0x7a2a1c, 0xe9eaec, 0x2f5f3f, 0x9c1f1f, 0x3b7a4a, 0xf2dc2a, 0xb81c16, 0xeef0f2, 0xb02a22, 0xd9762a, 0x2f6db5, 0x2f6b3f, 0x5d646b, 0x3f6f9a, 0xe87a1c];
const auto = (i, farba = FARBA_AUT[i] ?? 0x5d646b) => { const g = model(i, true), C = g.attributes.color, M = g.attributes.mt, f = new THREE.Color(farba); for (let k = 0; k < C.count; k++) if (M.getX(k) < 0.5) C.setXYZ(k, f.r, f.g, f.b); return new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.35, metalness: 0.25 })); };
NAZVY.forEach((n, i) => daj('A' + i, 'Cestné vozidlá', n, 'src/vozidla.js', () => auto(i)));
for (const u of UKAZKY) daj('I' + u[0], 'Športoviská', DRUHY_IHRISK[u[0]], 'src/ihriska.js', () => ukazka(u));
for (const [k, z] of Object.entries(ZVERI)) daj('Z' + k, 'Zvieratá', z.nazov, 'src/modely/zvierata/zviera.js', () => zver(k), z.plemena.join(', ')); for (const [k, [n]] of Object.entries(DRUHY_ZVERI)) daj('Z' + k, 'Zvieratá', n, 'src/zver-model.js', () => zverina(k));
for (const [k, n] of Object.entries(NAKLAD)) { const L = NASYPKY.filter((m) => m.naklad === k), v = L.find((m) => m.d.h) || L[0]; if (v) daj('Y' + k, 'Násypky', 'Násypka: ' + n.n, 'src/modely/stavby/nasypky.js', () => { const w = svet(), q = v.postav(v.nazov, textMat); q.G.add(new THREE.Mesh(q.b.build(), w.m.stat)); return q.G; }, L.map((m) => m.nazov).join(', ')); }
let TR = null; const strom = (i) => { TR = TR || new Trees(R, new THREE.Scene()); return TR.types[i]; }; STROMY.forEach((n, i) => daj('S' + i, 'Stromy', n, 'src/stromy.js', () => { const t = strom(i), G = new THREE.Group(); G.add(new THREE.Mesh(t.leaf, t.leafM.material), new THREE.Mesh(t.trunk, t.trunkM.material)); return G; }));
const HOTOVY = katalog(daj, String(CFG.track).replace(/siet\/$/, ''), auto, { strom, ihrisko: ukazka, okolia: CFG.okolia, pridane: CFG.pridane });

function scena(bezKol) { const s = new THREE.Scene(); s.background = new THREE.Color(0xcfdbe2); const h = new THREE.HemisphereLight(0xffffff, 0x8d958f, 2.0), d = new THREE.DirectionalLight(0xffffff, 2.4); d.position.set(-14, 20, -10); s.add(h, d); const z = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.MeshLambertMaterial({ color: 0xaeb8b4 })); z.rotation.x = -Math.PI / 2; z.position.y = -0.18; s.add(z); s.zem = z; if (!bezKol) for (const x of [-0.75, 0.75]) { const k = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.16, 200), new THREE.MeshStandardMaterial({ color: 0x7d7a76, metalness: 0.6, roughness: 0.4 })); k.position.set(x, -0.08, 0); s.add(k); } return s; }
const suborR = (id) => (/^69/.test(id) ? 'muv69.js' : 'rad' + ({ 661: '660', 8611: '861', 210: '110', 230: '240', 749: '751', 130: '183', 140: '183', 181: '183', 752: '751', 770: '771', 363: '36x', 362: '36x', 163: '36x', 162: '36x', 263: '36x', 361: '36x', 754: '75x', 750: '75x', 753: '75x', 757: '75x', 756: '75x' }[id] || id) + '.js');
const troj = (o) => { let n = 0; o.traverse((m) => { if (m.isMesh && m.geometry.attributes.position) n += (m.isInstancedMesh ? m.count : 1) * (m.geometry.index ? m.geometry.index.count : m.geometry.attributes.position.count) / 3; }); return Math.round(n); };
const gps = (p) => [(p[1] / 1e7).toFixed(5), (p[0] / 1e7).toFixed(5)];
/** postaví model a vráti pohľad zvonku, vnútro a údaje */
function postav(m) {
  if (m.hotovo) return m.hotovo; if (m.f) { const s = scena(true), o = m.f(), B = o.userData.ram || new THREE.Box3().setFromObject(o), v = B.getSize(new THREE.Vector3()), c = B.getCenter(new THREE.Vector3()); o.position.x -= c.x; o.position.z -= c.z; const zem = o.userData.zem; o.position.y -= (zem ?? B.min.y) + (zem === undefined ? 0.18 : 0.13); if (zem !== undefined) { s.zem.material.color.set(0x7f9a58); v.y = B.max.y - zem; } s.add(o); return (m.hotovo = { s, ob: o, vn: null, dl: m.kat === 'arealy' ? Math.hypot(v.y * 1.3, Math.max(v.x, v.z) * 0.72) : Math.max(1.2, v.y * 1.3, Math.max(v.x, v.z) * 0.85), cy: v.y / 2, ud: [['Rozmery (š × v × d)', [v.x, v.y, v.z].map((q) => q.toFixed(1).replace('.', ',')).join(' × ') + ' m'], ['Trojuholníky', troj(o).toLocaleString('sk')], ...(m.x && m.x.p ? [['Poloha na mape', gps(m.x.p).join(', ')]] : []), ['Súbor', m.subor]] }); }
  const s = scena(); let vn, miesta, dl, ud, os;
  if (m.r) {
    const e = m.r.exterier(), p = m.r.spec, i = m.r.interier(); nafarbi(e, m.r); rozloz(e, p, -posunDielu(p) / 2); s.add(e.body, ...e.bogies); e.lamps.forEach((l, k) => { l.white.visible = !k; l.red.visible = !!k; }); dl = celkom(p); vn = i.scene; i.hemi.intensity = 2; i.sun.position.set(-3, 5, -4); i.lamp.forEach((l) => { l.intensity = 1.2; }); const D = { time: '12:00', dir: 'VPRED', st: 'Liptovská Teplá', kv: 3.05, i1: 0, ia: 0, ib: 0, v: 0, kn: 0, km: 0, pipe: 5, cyl: 0, vz: 8.5, vzd: 8.5, power: 0, brake: 0, lim: 120, ziv: true, hv: true, bezi: true, ol: 4, tO: 72, tV: 76, pal: 0.8, ot: p.ot ? p.ot[0] : 0, light: 1, osv: 1 }; i.panel(D, 0);
    ud = [['Dĺžka', celkom(p).toFixed(2).replace('.', ',') + ' m'], ['Hmotnosť', (p.mass / 1000).toFixed(1).replace('.', ',') + ' t'], ['Výkon', (p.power / 1000).toLocaleString('sk') + ' kW'], ['Ťažná sila', p.force / 1000 + ' kN'], ['Najvyššia rýchlosť', p.vmax + ' km/h'], ['Trojuholníky', (troj(e.body) + troj(e.bogies[0]) * 2 + troj(vn)).toLocaleString('sk')], ['Súbor', 'src/modely/rusne/' + suborR(m.r.id)]];
    return (m.hotovo = { s, vn, kab: i, teleso: [e.body, ...e.bogies], posun: e.body.position.z, dl, ud });
  } else {
    const V = new Vlak(s, null); V.set([m.v.id], { len: 0, bogie: 0, mass: 0, brake: 0 }); const w = V.voz[0]; const z = w.z; w.B.forEach((b, k) => b.position.set(0, 0, (k ? 1 : -1) * z.bogie));
    if (m.v.nakl) return (m.hotovo = { s, vn: null, dl: z.len, ud: [['Označenie', m.v.id + ' (' + m.v.napis[1] + ')'], ['Dĺžka', z.len.toFixed(2).replace('.', ',') + ' m'], ['Hmotnosť s nákladom', z.mass / 1000 + ' t'], ...(m.v.tara ? [['Prázdny vozeň', (m.v.tara / 1000).toLocaleString('sk') + ' t']] : []), ['Trojuholníky', (troj(w.G) + troj(w.B[0]) * 2).toLocaleString('sk')], ['Súbor', 'src/modely/vagony/' + SUBORY[m.v.id]]] });
    V.vstup(1); V.hemi.intensity = 1.7; V.sun.position.set(-3, 6, -3); vn = V.sc; dl = z.len; const O = m.v.os; os = (z) => { let i = 1; while (i < O.length - 1 && O[i][0] < z) i++; const k = Math.max(0, Math.min(1, (z - O[i - 1][0]) / (O[i][0] - O[i - 1][0]))); return [O[i - 1][1] + (O[i][1] - O[i - 1][1]) * k, 2.9, z]; }; miesta = [0.95 - z.len / 2, z.len / 2 - 0.95];
    ud = [['Označenie', m.v.id], ['Dĺžka', z.len.toFixed(2).replace('.', ',') + ' m'], ['Hmotnosť', z.mass / 1000 + ' t'], [w.t.lezia.length ? 'Lôžka' : 'Miesta na sedenie', w.t.lezia.length || w.seats.length], ['Ľudia vo vozni', w.n], ['Trojuholníky', (troj(w.G) + troj(w.B[0]) * 2).toLocaleString('sk')], ['Súbor', 'src/modely/vagony/' + SUBORY[m.v.id]]];
  }
  return (m.hotovo = { s, vn, os, miesta, dl, ud });
}

let R; const cv = K('platno'), cam = new THREE.PerspectiveCamera(32, 2, 0.05, 300), P = { m: null, rez: 'vonku', a: 0.75, b: 0.16, d: 0.74, ya: 0, yb: -0.12, st: 0 };
function velkost() { const w = cv.clientWidth, h = cv.clientHeight; R.setPixelRatio(Math.min(2, devicePixelRatio)); R.setSize(w, h, false); cam.aspect = w / h; }
function zvonku(q, a, b, d) { const D = q.dl * 1.62 * d; cam.fov = 32; const y = q.cy ?? 2; cam.near = Math.max(0.05, D * 0.01); cam.far = Math.max(300, D * 5); if (q.ob) q.s.zem.scale.setScalar(Math.max(1, q.dl / 40)); cam.position.set(-Math.sin(a) * Math.cos(b) * D, y + 0.4 + Math.max(-0.3, Math.sin(b) * D), -Math.cos(a) * Math.cos(b) * D); cam.lookAt(0, y, 0); cam.updateProjectionMatrix(); }
/** pohľad rušňovodiča zo stoličky, rovnaký ako v hre: najprv trať pred rušňom, cez ňu kabína */
function stolicka(q) {
  const c = q.kab, i = P.st % c.seats.length, o = c.seats[i]; if (c.dvojity && c.sek !== i) c.nastavSek(i); cam.near = 0.05; cam.far = 300; cam.fov = 62; cam.position.set(o.x, c.eyeSit, o.z); cam.rotation.set(P.yb, o.yaw + P.ya, 0, 'YXZ'); cam.updateProjectionMatrix();
  q.teleso.forEach((t) => { t.visible = false; }); q.vn.background = null; R.render(q.s, cam); q.teleso.forEach((t) => { t.visible = true; }); R.autoClear = false; R.clearDepth(); R.render(q.vn, cam); R.autoClear = true;
}
function kresli() {
  if (!P.m) return; const q = postav(P.m); velkost();
  root.querySelector('[data-r="vnutri"]').disabled = K('miesto').disabled = !q.vn; K('miesto').parentNode.hidden = !!q.kab || !q.vn; K('stan').hidden = !q.kab || q.kab.seats.length < 2 || P.rez === 'vonku'; K('stan').textContent = 'Stanovište ' + (P.st ? 1 : 2); if (P.rez === 'vonku' || !q.vn) { zvonku(q, P.a, P.b, P.d); R.render(q.s, cam); } else if (q.kab) stolicka(q); else { const t = +K('miesto').value / 100, p = q.os(q.miesta[0] + (q.miesta[1] - q.miesta[0]) * t); cam.near = 0.05; cam.far = 300; cam.fov = 66; cam.position.set(p[0], p[1], p[2]); cam.rotation.set(P.yb, Math.PI + P.ya, 0, 'YXZ'); cam.updateProjectionMatrix(); q.vn.background = new THREE.Color(0xb9d3e2); R.render(q.vn, cam); }
}
let CAKA = null;
async function vyber(m) {
  const V = K('stanica'); V.hidden = m.id !== 'ST'; if (m.id === 'ST' && !m.hotovo) { K('nazov').textContent = 'Načítavam stanicu ' + ST + '…'; m.hotovo = await stanica(ST); if (!m.hotovo) return; m.nazov = 'Stanica ' + ST; zoznamStanic(); }
  if (m.x && m.x.pred && !m.hotovo) { K('nazov').textContent = 'Načítavam ' + m.nazov + '…'; CAKA = m; try { await m.x.pred(); } catch { K('nazov').textContent = m.nazov + ': údaje sa nepodarilo načítať'; return; } if (CAKA !== m) return; } CAKA = m;
  if (katM(m) !== KAT) return; if (KAT === 'arealy' !== (P.m && P.m.kat === 'arealy')) P.b = KAT === 'arealy' ? 0.42 : 0.16; if (P.m && P.m !== m && P.m.lahky) uvolni(P.m); P.m = m; POSL[KAT] = m; if (m.f || m.id === 'ST') { P.rez = 'vonku'; root.querySelectorAll('[data-r]').forEach((q) => q.classList.toggle('button-primary', q.dataset.r === 'vonku')); } P.ya = 0; P.yb = m.r ? -0.12 : 0; P.st = 0; P.d = m.r || m.v ? 0.74 : 1; K('miesto').value = 14; K('nazov').textContent = m.nazov; K('udaje').innerHTML = postav(m).ud.map(([a, b]) => `<tr><th scope="row">${esc(a)}</th><td>${esc(b)}</td></tr>`).join(''); { const a = K('namape'), p = m.x && m.x.p; a.hidden = !p || !CFG.editor; if (p && CFG.editor) a.querySelector('a').href = `${CFG.editor}#${gps(p).join(',')},${Math.round(Math.max(60, Math.min(900, m.hotovo.dl * 1.6)))},0.60,0.55`; } root.querySelectorAll('.mm-karta').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.id === m.id))); kresli(); }

function zoznamStanic() { const L = K('stlist'); if (L.children.length || !INDEX) return; for (const s of INDEX.st) { const o = document.createElement('option'); o.value = s[0]; L.append(o); } }
K('stvyber').onchange = async (e) => { const m = ZOZ.find((q) => q.id === 'ST'); if (!INDEX || !INDEX.st.some((s) => s[0] === e.target.value)) return; ST = e.target.value; m.hotovo = null; await vyber(m); };
const obr = {};
/** kategórie: vozidlá na jazdenie a objekty, z ktorých sa skladá prostredie mapy */
const KATEG = { vlaky: 'Rušne a vozne, ktorými sa jazdí, a pod nimi súpravy do menu hry.', budovy: 'Stanice, domy, priemysel, kostoly, hrady a ostatné stavby, ktoré hra stavia okolo trate.', arealy: 'Areály a stavby, ktoré majú na mape svoje presné miesto: kúpaliská, elektrárne, priehrady, hrady, okolie staníc a objekty pridané v map editore. Pri každom je odkaz na jeho miesto v map editore.', vozidla: 'Cestné vozidlá a stroje, ktoré v hre stretneš. Rušne a vozne majú vlastnú kategóriu.', tvory: 'Ľudia, ktorí chodia po svete hry, zamestnanci železnice, záchranári a zvieratá.', trat: 'Stožiare, návestidlá, značky, ploty, stromy, športoviská a drobné veci v okolí trate.' };
const katM = (m) => (m.r || m.v ? 'vlaky' : m.kat), POSL = {}; let KAT = KATEG[location.hash.slice(1)] ? location.hash.slice(1) : location.hash === '#mapa' ? 'budovy' : 'vlaky';
const bezDiakr = (t) => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const prva = (k) => { const b = root.querySelector(`[data-z="${k}"] .mm-karta`); return ZOZ.find((m) => b && m.id === b.dataset.id); };
function prepni(k, start) {
  KAT = k; const mapa = k !== 'vlaky'; for (const d of K('zoznam').children) if (d.dataset.z) d.hidden = d.dataset.z !== k; root.querySelectorAll('[data-kat]').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.kat === k)); b.querySelector('span').textContent = '(' + ZOZ.filter((m) => katM(m) === b.dataset.kat).length + ')'; });
  K('katpopis').textContent = KATEG[k]; K('cast').hidden = mapa; K('vnpopis').hidden = mapa; root.querySelector('[data-r="vnutri"]').hidden = mapa; K('hladaj').value = ''; hladaj();
  if (start) return; history.replaceState(null, '', mapa ? '#' + k : location.pathname + location.search); vyber(POSL[k] || prva(k));
}
root.querySelectorAll('[data-kat]').forEach((b) => { b.onclick = () => { if (b.dataset.kat !== KAT) prepni(b.dataset.kat); }; });
/** nechá len karty, ktorých názov, skupina alebo popis obsahuje hľadaný text */
function hladaj() { const q = bezDiakr(K('hladaj').value.trim()); for (const d of root.querySelectorAll('.mm-zoznam details')) { let n = 0; for (const b of d.querySelectorAll('.mm-karta')) { b.hidden = !!q && !b.dataset.text.includes(q); n += !b.hidden; } d.hidden = !n; if (q) d.open = true; else d.open = d.dataset.ot === '1'; } K('nic').hidden = !q || !!root.querySelector(`[data-z="${KAT}"] details:not([hidden])`); }
K('hladaj').oninput = hladaj;
/** veľké stavby sa po náhľade uvoľnia z pamäte, pri výbere sa postavia znova */
function uvolni(m) { const q = m.hotovo; if (!q || !q.ob) return; q.ob.traverse((o) => { if (o.geometry && !(o.userData.spolocne)) o.geometry.dispose(); if (o.isInstancedMesh) o.dispose(); }); m.hotovo = null; }
const RAD = []; let bezi = false;
/** náhľady sa kreslia po jednom a len pre karty, ktoré práve vidno */
async function nahlady() {
  if (bezi) return; bezi = true; while (RAD.length) { const m = RAD.shift(); if (obr[m.id] || m.zle) continue; const b = K('zoznam').querySelector(`[data-id="${CSS.escape(m.id)}"]`); if (!b || !b.offsetParent) { m.caka = 0; if (b) OKO.unobserve(b), OKO.observe(b); if (!RAD.length) await new Promise((r) => setTimeout(r, 60)); continue; }
    if (m.id === 'ST') { m.hotovo = m.hotovo || await stanica(ST).catch(() => null); if (!m.hotovo) { m.zle = 1; continue; } } let q; try { if (m.x && m.x.pred && !m.hotovo) await m.x.pred(); q = postav(m); } catch (e) { m.zle = 1; console.warn('Model ' + m.id, e); continue; }
    R.setPixelRatio(1); R.setSize(480, 232, false); cam.aspect = 480 / 232; zvonku(q, m.r ? 0.75 : m.kat === 'tvory' ? 0.45 : 0.95, m.id === 'ST' ? 0.35 : m.kat === 'arealy' ? 0.42 : m.kat === 'tvory' ? 0.06 : 0.12, m.r ? 0.74 : m.v ? 0.72 : 0.95); R.render(q.s, cam); obr[m.id] = cv.toDataURL('image/jpeg', 0.86); b.querySelector('img').src = obr[m.id]; root.querySelectorAll(`.mm-voz img[data-v="${m.id}"]`).forEach((i) => { i.src = obr[m.id]; }); if (m.lahky && P.m !== m) uvolni(m); if (!P.m && katM(m) === KAT) await vyber(m); else kresli(); await new Promise((r) => setTimeout(r, 15)); } bezi = false;
}
const OKO = new IntersectionObserver((L) => { for (const e of L) { const m = ZOZ.find((q) => q.id === e.target.dataset.id); if (!m) continue; if (!e.isIntersecting) { const i = RAD.indexOf(m); if (i >= 0) { RAD.splice(i, 1); m.caka = 0; } } else if (!obr[m.id] && !RAD.includes(m)) RAD.push(m); } nahlady(); }, { rootMargin: '300px' });
async function zoznam() {
  await HOTOVY; const Z = K('zoznam'); Z.innerHTML = ''; for (const k of Object.keys(KATEG)) { const D = el('div'); D.dataset.z = k; Z.append(D); const S = new Map(); for (const m of ZOZ) if (katM(m) === k) { if (!S.has(m.druh)) S.set(m.druh, []); S.get(m.druh).push(m); }
    for (const [druh, L] of [...S].sort((a, b) => b[0].startsWith('Ľudia') - a[0].startsWith('Ľudia'))) { const Q = el('details', '', `<summary>${esc(druh)} (${L.length})</summary>`); Q.open = L.length <= 60; Q.dataset.ot = Q.open ? '1' : '0'; D.append(Q); for (const m of L) { const b = el('button', 'mm-karta', `<img alt=""><span><strong>${esc(m.nazov)}</strong><small>${esc(m.r ? m.r.popis : m.v ? 'označenie ' + m.id : m.popis || m.subor)}</small></span>`); b.type = 'button'; b.dataset.id = m.id; b.dataset.text = bezDiakr([m.nazov, druh, m.popis || '', m.id].join(' ')); b.setAttribute('aria-pressed', 'false'); b.onclick = () => vyber(m); Q.append(b); } } }
  prepni(KAT, true); Z.querySelectorAll('.mm-karta').forEach((b) => OKO.observe(b)); vyber(prva(KAT)); for (const m of ZOZ) if (m.v || m.id === 'R' + RUSNE[0].id) RAD.push(m); // vozne potrebuje aj zostavovanie súprav
}

// ---------------------------------------------------------------- súpravy
let S = JSON.parse(JSON.stringify(CFG.supravy || SUPRAVY));
function editor() {
  const E = K('editor'); E.innerHTML = ''; S.forEach((s, i) => {
    const d = el('div', 'mm-sup'), h = el('div', 'mm-hlava', `<label>Názov <input type="text" maxlength="60" value="${esc(s.nazov)}"></label><label>Pridať vozeň <select>${Object.values(VAGONY).map((v) => `<option value="${v.id}">${esc(v.nazov)}</option>`).join('')}</select></label><button type="button" class="button" data-p>Pridať</button><span data-i></span><button type="button" class="button-link-delete" data-z>Odstrániť súpravu</button>`), v = el('div', 'mm-vlak');
    h.querySelector('input').oninput = (e) => { s.nazov = e.target.value; }; h.querySelector('[data-p]').onclick = () => { if (s.voz.length < (CFG.max || 15)) { s.voz.push(h.querySelector('select').value); editor(); } }; h.querySelector('[data-z]').onclick = () => { S.splice(i, 1); editor(); };
    h.querySelector('[data-i]').textContent = s.voz.length ? `${s.voz.length} vozňov, ${Math.round(s.voz.reduce((a, v) => a + ((VAGONY[v] && VAGONY[v].roz) || ROZ).len, 16.74))} m, ${Math.round(s.voz.reduce((a, v) => a + ((VAGONY[v] && VAGONY[v].roz) || ROZ).mass / 1000, 89.6))} t` : 'len rušeň';
    const karta = (id, n, t) => { const k = el('div', 'mm-voz', `<img alt="" data-v="${id}"${obr[id] ? ` src="${obr[id]}"` : ''}><b>${esc(n)}</b>`); if (t !== undefined) { const b = el('div'); for (const [z, txt, f] of [['◄', 'Posunúť dopredu', () => { if (t) [s.voz[t - 1], s.voz[t]] = [s.voz[t], s.voz[t - 1]]; }], ['✕', 'Odobrať', () => s.voz.splice(t, 1)], ['►', 'Posunúť dozadu', () => { if (t < s.voz.length - 1) [s.voz[t + 1], s.voz[t]] = [s.voz[t], s.voz[t + 1]]; }]]) { const q = el('button', '', z); q.type = 'button'; q.title = txt; q.setAttribute('aria-label', txt); q.onclick = () => { f(); editor(); }; b.append(q); } k.append(b); } return k; };
    v.append(karta('R' + RUSNE[0].id, 'Rušeň 350')); s.voz.forEach((id, t) => v.append(karta(id, VAGONY[id] ? VAGONY[id].nazov : id, t))); d.append(h, v); E.append(d); });
}
K('nova').onclick = () => { S.push({ id: '', nazov: 'Nová súprava', voz: ['B'] }); editor(); K('editor').lastChild.scrollIntoView({ behavior: 'smooth', block: 'center' }); };
K('form').addEventListener('submit', () => { K('supravy').value = JSON.stringify(S); });

editor();
try {
  R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, preserveDrawingBuffer: true }); R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.0;
  let t = null; cv.addEventListener('pointerdown', (e) => { cv.setPointerCapture(e.pointerId); t = [e.clientX, e.clientY]; }); cv.addEventListener('pointerup', () => { t = null; }); cv.addEventListener('pointermove', (e) => { if (!t) return; const x = e.clientX - t[0], y = e.clientY - t[1]; t = [e.clientX, e.clientY]; if (P.rez === 'vonku') { P.a += x * 0.008; P.b = Math.max(-0.02, Math.min(1.3, P.b + y * 0.006)); } else { P.ya += x * 0.005; P.yb = Math.max(-1.1, Math.min(1.1, P.yb + y * 0.004)); } kresli(); });
  cv.addEventListener('wheel', (e) => { if (P.rez !== 'vonku') return; e.preventDefault(); P.d = Math.max(0.25, Math.min(1.8, P.d * (e.deltaY > 0 ? 1.1 : 0.91))); kresli(); }, { passive: false });
  root.querySelectorAll('[data-r]').forEach((b) => { b.onclick = () => { P.rez = b.dataset.r; root.querySelectorAll('[data-r]').forEach((q) => q.classList.toggle('button-primary', q === b)); kresli(); }; }); root.querySelector('[data-r="vonku"]').classList.add('button-primary'); K('stan').onclick = () => { P.st = P.st ? 0 : 1; P.ya = 0; P.yb = -0.12; kresli(); }; K('miesto').oninput = () => { if (P.rez !== 'vnutri') root.querySelector('[data-r="vnutri"]').click(); else kresli(); }; addEventListener('resize', kresli); zoznam().then(() => kresli());
} catch (e) { K('zoznam').innerHTML = '<p>Prehliadač nemá zapnutú 3D grafiku, náhľady modelov sa nedajú ukázať. ' + esc(e.message) + '</p>'; }
