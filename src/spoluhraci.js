// Ostatní hráči ako postavy s menom: vonku, vo vozni aj v rušni, vo svojom, cudzom aj automatickom vlaku.
// Kto je vo vlaku, posiela miesto vo vozidle, nie na mape, preto postava v idúcom vlaku nepreskakuje: je pripevnená k vozidlu.
// pes = [dĺžka, šírka, natočenie, 1 = vo vlaku, vlak, diel, x, z, y, 0 stojí | 1 sedí | 2 leží]; vlak je označený ako v dvere-online.js (h12, g345, v7, p7),
// diel = poradie od čela: diely jednotky, potom vozne; x, z, y a natočenie sú v súradniciach dielu. Pri sediacom je y výška očí.
import { somTu } from './vyhybanie.js';
import * as THREE from 'three';
import { stredne } from './dvojica.js';
import { Ludia, sprievodca } from './modely/vagony/ludia.js';
import { HM, HV } from './modely/vagony/materialy.js';
import { PODLAHA } from './vlak.js';
import { Builder } from './build.js';
import { TIM, naChrbat, telo as plecia } from './zasah.js';

const OKO = 1.66, SED = 1.2, VONKU = 500, DNU = 120, NAJ = 16, ODEV = { hore: 0x24476b, dole: 0x1b2230, ciapka: 0x24476b };
/** cestujúci majú civilné oblečenie, každý hráč stále rovnaké; sprievodca, rušňovodič a policajt v službe uniformu */
const CIVIL = [[0x9a3b2c, 0x2b3a55], [0x2f6b4f, 0x23262b], [0xc98a1b, 0x35415a], [0x6b3f7a, 0x2a2c33], [0x2b7a9b, 0x4a4036]], PLET = [0xe8b896, 0xdca683, 0xf0c6a6, 0xe3b08c], VLASY = [0x2a1c14, 0x4a3020, 0x6b4a2c, 0xb08a50, 0x16120f], KTO = new Map();
/** podoba hráča podľa jeho čísla: tvár, vlasy aj oblečenie má u všetkých hráčov stále rovnaké */
const podoba = (id, civ) => { const k = (civ ? 'c' : 'u') + id; let o = KTO.get(k); if (!o) { const [hore, dole] = CIVIL[id % CIVIL.length], n = Math.imul(id + 7, 0x9E3779B1) >>> 0; KTO.set(k, (o = { ...(civ ? { hore, dole, ciapka: 0, uniforma: 0, civil: 1 } : { ...ODEV, uniforma: 1 }), id, plet: PLET[n % 4], vlasy: VLASY[(n >>> 4) % 5], sem: (n >>> 8) / 16777216 })); } return o; }, odev = (q) => (q.pol ? policajt(q.id) : podoba(q.id, !!(q.k && !q.spr)));
/** oblečenie hráča, ktorý hrá ako cestujúci: rovnaké, v akom ho vidia ostatní */
export const civil = (id) => podoba(id, true), vUniforme = (id) => podoba(id, false);
/** policajt v službe: tvár a vlasy hráča, uniforma ako u policajtov hry (src/zasah.js) */
export const policajt = (id) => { const k = 'p' + id; let o = KTO.get(k); if (!o) KTO.set(k, (o = { ...podoba(id, true), ...TIM.policia.ob, civil: 0, pol: 1 })); return o; };
/** stojaca postava hráča aj s nárameníkmi a nápisom na chrbte, ak je policajt */
let NAP = null; export function postava(mat, o) {
  const G = sprievodca(mat, { ...o, prazdne: 1 }); if (!o.pol) return G; const b = new Builder(); plecia(b, TIM.policia); const g = b.build(); g.userData.hned = 1; G.add(new THREE.Mesh(g, mat)); NAP ||= naChrbat(TIM.policia.chrbat); const n = new THREE.Mesh(NAP.geometry.clone(), NAP.material); n.position.copy(NAP.position); n.userData.nap = n.geometry.userData.hned = 1; G.add(n); return G;
}
const v = new THREE.Vector3(), q0 = new THREE.Vector3(), q1 = new THREE.Vector3();
const kam = (dx, dz) => Math.atan2(-dx, -dz), uhol = (a) => Math.atan2(Math.sin(a), Math.cos(a)), z2 = (n) => +n.toFixed(2);
const POLOHA = [null, 'sedi', 'lezi'], GEO = {};
/** sediaca (počiatok v očiach) alebo ležiaca postava, sieť je spoločná pre všetkých */
function telo(k, o) { const c = k; k = k + ':' + o.id + ':' + o.uniforma + (o.pol ? 'p' : ''); if (!GEO[k]) { const L = new Ludia(77); if (c === 1) L.sedi(0, -SED, 0.02, 0, 'nic', { zena: false, plet: 0xe0ae8a, vlasy: 0x5a4636, topanky: 0x111111, plesaty: false, okuliare: false, sluch: false, m: 1, uniforma: 1, ...o }); else L.lezi(0, 0, 0, o); GEO[k] = L.build(); } const m = new THREE.Mesh(GEO[k], HM); m.name = POLOHA[c]; return m; }
/** štítok s menom nad postavou; vys = výška v metroch, mená sú malé (majiteľ 1. 1. 2027), dlhší text reči si pýta viac */
export function menovka(t, max = 24, vys = 0.12) {
  const c = document.createElement('canvas'), F = '600 34px Arial'; let g = c.getContext('2d'); g.font = F; t = t.length > max ? t.slice(0, max - 1) + '…' : t; c.width = Math.ceil(g.measureText(t).width) + 28; c.height = 50; g = c.getContext('2d'); g.font = F; g.fillStyle = 'rgba(14,20,30,.62)'; g.beginPath(); g.roundRect(0, 0, c.width, 50, 12); g.fill(); g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.fillText(t, 14, 27);
  const x = new THREE.CanvasTexture(c); x.colorSpace = THREE.SRGBColorSpace; const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: x, transparent: true, depthWrite: false, fog: false })); s.scale.set(vys * c.width / 50, vys, 1); s.renderOrder = 6; return s;
}

export class Spoluhraci {
  /** h = { S, scene, net, ces, center, cam, vlak, ai, spr, peso(), online(), ja() → id hráča, loco(), cab(), diel() = časť rušňa, v ktorej hráč je } */
  constructor(h) { this.h = h; this.P = new Map(); this.tK = 0; this.kl = ''; this.mat = HV; }

  // ---------------------------------------------------------------- vlaky, ktoré poznajú aj ostatní
  /** diely vlaku od čela; otoc = rušeň sa vedie zozadu, L.body je vtedy zadný diel */
  static diely(L, V, otoc) { const B = L ? [L.body, ...stredne(L).map((m) => m.body), ...(L.par ? [L.par.body] : [])] : []; if (otoc && B.length > 1) { const a = B[0]; B[0] = B[B.length - 1]; B[B.length - 1] = a; } return [...B, ...V.voz.map((w) => w.G)]; }
  /** vlak, ktorý hra práve vedie alebo v ktorom sa hráč vezie z mapy */
  moj() { const { S } = this.h; return S.sleduj ? (S.sleduj === 'gvd' ? 'g' + S.gvd : 'h' + S.sleduj) : 'h' + this.h.ja(); }
  /** vlak podľa označenia: { L, V, D = diely } alebo null */
  najdi(id) {
    const { S, ai, spr, vlak } = this.h, on = this.h.online(), n = id.slice(1), moj = this.moj(), daj = (L, V, o) => ({ L, V, D: Spoluhraci.diely(L, V, o) });
    if (id === moj) return S.run && vlak.H ? daj(this.h.loco(), vlak, S.flip < 0) : null; if (id[0] === 'h') { const g = on && on.duchovia.get(+n); return g && g.ok /* rušeň, v ktorom sa hráč vezie, sa nekreslí, body.visible preto nestačí */ ? daj(g.L, g.V) : null; }
    if (id[0] === 'g') { for (const [k, g] of ai.V) if (String(k) === n) return g.ok && !g.vrak ? daj(g.L, g.V) : null; return null; } for (const V of spr.vsetky) if (String(V.id) === id) return daj(null, V); return null;
  }

  // ---------------------------------------------------------------- vlastné miesto
  /** kde vo vlaku hráč je: [vlak, diel, x, z, y, poloha, natočenie, objekt]; null = vonku alebo vedie svoj vlak */
  miesto() {
    const { S, vlak, look } = this.h, p = this.h.peso(), w = p.on ? p.vo : null; let id, V, car, K, x, z, s, l, G; if (!S.run || (S.sleduj && !S.vezie)) return null;
    if (p.on) { if (!w) return null; id = w.typ === 'hrac' ? 'h' + w.id : w.typ === 'ai' ? 'g' + w.id : String(w.id); ({ V, car, x, z } = w); K = w.cab; s = w.ws; l = w.lezi; G = p.G(); }
    else { if (!vlak.car && S.sit >= 0) return null; id = this.moj(); V = vlak; car = vlak.car; K = this.h.cab(); x = S.wx; z = S.wz; s = S.ws; l = S.lezi; G = car ? vlak.voz[car - 1].G : this.h.diel(); }
    if (!/^[hgvp]\d{1,10}$/.test(id)) return null; const t = this.najdi(id), i = t ? t.D.indexOf(G) : -1; if (i < 0) return null;
    if (l && s) return [id, i, z2(l.x), z2(l.z), z2(l.y), 2, 0, G]; if (s) return [id, i, z2(s.x), z2(s.z), z2((s.y ?? (car ? PODLAHA : K.F ?? PODLAHA)) + SED), 1, z2(uhol(s.ry ?? look.yaw)), G];
    return [id, i, z2(x), z2(z), z2(car ? V.podl(x, z) : K.eyeStand - OKO + (K.vyska ? K.vyska(z, x) : 0)), 0, z2(uhol(look.yaw)), G];
  }
  /** pre server; null = sedí na svojom stanovišti */
  poloha() { if (this.h.S.sleduj) return null; const p = this.h.peso(), m = this.miesto(); if (!p.on && !m) return null; const r = this.h.net.raw, o = m ? m[7].position : p, a = m ? m[6] : z2(uhol(this.h.look.yaw)); return [+(r.lon + o.x / r.kx).toFixed(6), +(r.lat - o.z / r.ky).toFixed(6), a, m || p.vo ? 1 : 0, ...(m ? m.slice(0, 6) : [])]; }

  // ---------------------------------------------------------------- postavy ostatných
  /** peší hráči mimo vlakov, pre zvuk krokov */
  *vonku() { for (const g of this.P.values()) if (!g.O) yield g; }
  /** hráč id vstal alebo odišiel zo svojho stanovišťa */
  vstal(id) { const on = this.h.online(), q = on && on.hraci.find((x) => x.id === id); return !!(q && q.d && q.d.pes); }
  /** vozidlo O kreslí hra práve zvnútra? Vráti [rodič postavy, diel, v ktorého súradniciach sa kreslí] */
  rodic(O, t) {
    const { S, vlak } = this.h, p = this.h.peso(), w = p.on ? p.vo : null; let V, car, K, G; if (w && !w.von) { V = w.V; car = w.car; K = w.cab; G = p.G(); } else if (!p.on && S.run && (!S.sleduj || S.vezie) && S.view === 0) { V = vlak; car = vlak.car; K = this.h.cab(); G = this.h.diel(); }
    if (V && V === t.V) { if (car) { const u = V.voz.find((q) => q.G === O); if (u && u.I && u.I.parent) return [u.I, O]; } else if (G === O) return [K.scene, O]; else if (K.dvojity && t.D.indexOf(O) < t.D.length - V.voz.length && O.position.distanceTo(G.position) < 30) return [K.scene, G]; }
    return [O, O];
  }
  novy(q) { const G = new THREE.Group(), st = postava(this.mat, odev(q)), m = menovka(q.meno || 'Hráč'); st.traverse((o) => { if (o.isMesh) o.castShadow = true; }); G.add(st, m); G.rotation.order = 'YXZ'; return { G, T: [st, null, null], m, od: odev(q), meno: q.meno, x: 0, y: 0, z: 0, a: 0, f: 0, w: 0, t: 0, dnu: null, O: null, V: null }; }
  /** bublina nad hlavou hráča id */
  povedal(id, t) { const g = this.P.get(id); if (!g) return; this.ticho(g); const s = (g.rec = menovka('„' + t + '“', 46)); s.t = 4 + t.length * 0.06; g.G.add(s); }
  ticho(g) { if (!g.rec) return; g.rec.removeFromParent(); g.rec.material.map.dispose(); g.rec.material.dispose(); g.rec = null; }
  zrus(id) { const g = this.P.get(id); this.ticho(g); g.G.removeFromParent(); g.T[0].traverse((m) => { if (m.isMesh) m.geometry.dispose(); }); g.m.material.map.dispose(); g.m.material.dispose(); this.P.delete(id); }
  /** stred uličky v mieste z */
  static ulicka(w, z) { const O = w && w.t && w.t.m && w.t.m.os; if (!O || O.length < 2) return null; let i = 1; while (i < O.length - 1 && O[i][0] < z) i++; const k = Math.max(0, Math.min(1, (z - O[i - 1][0]) / (O[i][0] - O[i - 1][0]))); return O[i - 1][1] + (O[i][1] - O[i - 1][1]) * k; }
  krok(dt) {
    const { S, net, center, cam } = this.h, on = this.h.online(), je = new Set(); if (on && S.run) {
      if ((this.tK -= dt) <= 0) { this.tK = 0.3; const m = this.miesto(), k = m ? m[0] + m[1] + m[5] : this.h.peso().on ? 'von' : ''; if (k !== this.kl) { this.kl = k; on.skor(); } } // vstal, sadol si, prešiel inam: nech to ostatní vidia skôr
      for (const [id, g] of on.duchovia) if (g.L.vodic) g.L.vodic.visible = !this.vstal(id);
      for (const q of on.vezu.length ? on.hraci.concat(on.vezu) : on.hraci) {
        const p = q.d && q.d.pes; if (!p || q.id === on.cfg.id || (on.auta && on.auta.some((a) => a.id === q.id)) /* sedí v aute, kreslí ho src/sofer.js */ || on.vek(q) > 20 || je.size >= NAJ) continue; let t = null, O = null; if (p[3]) { if (!p[4]) continue; t = this.najdi(p[4]); O = t && t.D[p[5]]; if (!O || O.position.distanceTo(cam.position) > DNU) continue; } else if (Math.hypot(net.X(p[0] * 1e7) - center.x, net.Z(p[1] * 1e7) - center.z) > VONKU) continue;
        je.add(q.id); let g = this.P.get(q.id); if (g && (g.meno !== q.meno || g.od !== odev(q))) { this.zrus(q.id); g = null; } const nova = !g; if (!g) this.P.set(q.id, (g = this.novy(q))); { const j = on.skokP && on.skokP.get(q.id); if (j !== undefined) { if (g.j !== undefined && j !== g.j && !O) { g.sk = 1e-4; g.skv = 3; } g.j = j; } } /* skok iného hráča: počítadlo zo servera premávky */ this.poloz(g, p, t, O, dt, nova, on.vek(q));
      }
    }
    for (const id of [...this.P.keys()]) if (!je.has(id)) this.zrus(id);
  }
  poloz(g, p, t, O, dt, nova, vek = 0) {
    const { net, center, ces, scene } = this.h; let X, Z, st = 0; const L = !O && this.h.lod && this.h.lod().cudzi(g, net.X(p[0] * 1e7), net.Z(p[1] * 1e7), vek);
    if (O) { X = p[6]; Z = p[7]; st = p[9]; } else { X = net.X(p[0] * 1e7); Z = net.Z(p[1] * 1e7); if (L) { /* pláva na lodi (src/lod.js) */ g.x = X = L.x; g.z = Z = L.z; g.y = L.y; } }
    if (g.O !== O || nova) { // prešiel do iného vozidla, nastúpil alebo vystúpil: pokračuje z toho istého miesta v súradniciach nového
      let da = 0; q0.set(g.x, g.y, g.z); if (g.O && !nova) { g.O.updateMatrixWorld(true); g.O.localToWorld(q0); da += g.O.rotation.y; } if (O && !nova) { O.updateMatrixWorld(true); O.worldToLocal(q0); da -= O.rotation.y; }
      if (nova || Math.hypot(q0.x - X, q0.z - Z) > 40) { g.x = X; g.z = Z; g.y = O ? p[8] - (st === 1 ? SED : 0) : net.yNear(X, Z, 200) ?? center.y; g.a = p[2]; } else { g.x = q0.x; g.y = q0.y; g.z = q0.z; g.a += da; } g.O = O;
    }
    const w = O && t.V.voz.find((u) => u.G === O), dz = Z - g.z; let ax = X, az = Z; if (w && Math.abs(dz) > 0.9) { const u = Spoluhraci.ulicka(w, g.z); if (u !== null) { ax = u; if (Math.abs(g.x - u) > 0.25) az = g.z; } } // po vozni sa chodí uličkou, nie cez sedadlá
    const dx = ax - g.x, dy = az - g.z, l = Math.hypot(dx, dy), cele = Math.hypot(X - g.x, dz), s = l > 40 ? l : Math.min(l, Math.max(1.2, cele / 2.5) * dt), ide = cele > 0.15; if (l > 0.01) { g.x += dx / l * s; g.z += dy / l * s; }
    const k = !O || ide ? 0 : st, ciel = ide && l > 0.05 ? kam(dx, dy) : p[2]; g.a += uhol(ciel - g.a) * Math.min(1, dt * 9); g.w += ((ide ? 1 : 0) - g.w) * Math.min(1, dt * 6); g.f += s * 4.2; g.t += dt;
    if (O) { const y = st === 2 ? (w ? w.F || PODLAHA : PODLAHA) : p[8] - (st === 1 ? SED : 0); g.y += (y - g.y) * Math.min(1, dt * 7); } else if (!L) { g.y = ces.zem(g.x, g.z, g.y); somTu(g.x, g.y, g.z); }
    // vzhľad: stojí, sedí alebo leží
    if (k && !g.T[k]) g.G.add((g.T[k] = telo(k, g.od))); g.T.forEach((m, i) => { if (m) m.visible = i === k; }); if (g.dnu !== !!O) { g.dnu = !!O; g.T[0].traverse((m) => { if (m.isMesh && !m.userData.nap) m.material = O ? HM : this.mat; }); }
    if (k) q1.set(X, p[8], Z); else { if (g.sk > 0) { g.sk += g.skv * dt; g.skv -= 9.8 * dt; if (g.sk <= 0 || O) g.sk = 0; } q1.set(g.x, g.y + (g.sk || 0), g.z); g.T[0].userData.hyb(g.f, g.w, g.t); } let a = k ? p[2] : g.a; g.m.position.y = k === 1 ? 0.36 : k === 2 ? 0.5 : 1.98; if (g.rec) { g.rec.position.y = g.m.position.y + 0.2; if ((g.rec.t -= dt) < 0) this.ticho(g); }
    const [R, B] = O ? this.rodic(O, t) : [scene, null]; if (B !== O && O) { O.updateMatrixWorld(true); B.updateMatrixWorld(true); B.worldToLocal(O.localToWorld(q1)); a += O.rotation.y - B.rotation.y; } if (g.G.parent !== R) R.add(g.G); g.G.position.copy(q1); g.G.rotation.y = a; g.m.visible = g.G.getWorldPosition(v).distanceTo(R === scene || R === O ? this.h.cam.position : v) < 70;
  }
}
