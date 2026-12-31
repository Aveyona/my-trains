// Misie Traťových dielní Rampová v Košiciach (data/misie-rampova.json): stavba mosta zo žeriava pri Spišských Vlachoch, nočné podbíjanie a výmena zlomených stožiarov.
// Priebeh úloh dopĺňa triedu RadioMisie (src/radio-misie.js), prácu pri vlaku kreslí src/karci.js, miesta zastavenia pri moste sú v src/mondi.js.
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { ram } from './modely/vagony/nakladne.js';

/** most na trati do Spišského Podhradia zo siete (assets/siet/12_2.json, koľaj 18067): kraje v metroch na koľaji; vlak prichádza od väčšieho čísla k menšiemu */
export const MOST = { e: 18067, a: 569.4, b: 624.1, n: 3 };
const DIEL = (MOST.b - MOST.a) / MOST.n, ODSTUP = 3, PRESNE = 6, STOJ_S = 20, STOZIARE = [3300, 2500, 1700], CIEL = 'Krásna nad Hornádom';
export const PODBI = { od: 450, dl: 700, lim: 10, min: 9 };
const kde = (d) => (d >= 1000 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : d < 30 ? Math.max(0, Math.round(d)) + ' m' : Math.round(d / 10) * 10 + ' m');
const PORADIE = ['prvý', 'druhý', 'tretí'], mat = new THREE.MeshLambertMaterial({ vertexColors: true }), hl = (t, a, b) => { const k = Math.max(0, Math.min(1, (t - a) / (b - a))); return k * k * (3 - 2 * k); };

/** úlohy sa pridajú k misiám vysielačky; h.pomoc() = práca pri vlaku ešte nie je hotová */
export function pridajRampova(P) {
  const kP = P.kPrameni;
  P.kPrameni = function (k) {
    const m = /^(mostdiel|stoz)(\d)$/.exec(k); if (!m) return kP.call(this, k); const i = +m[2] - 1, { net, trat } = this.h, c = trat.h.celo(1); if (!c || !c.l) return null;
    if (m[1] === 'mostdiel') { if (!net.edges[MOST.e]) return null; const s = MOST.b + ODSTUP - i * DIEL; for (const q of net.ahead(c.l, 1, 1500)) { const d = (s - q.from) * q.sign; if (q.e === MOST.e && q.sign < 0 && d >= -PRESNE && d <= q.len + 0.01) return { e: MOST.e, s, sm: q.sign, d: q.d0 + d }; } return null; }
    // stožiare: ako ďaleko od cieľovej stanice sú, aby vyšli rovnako na každej koľaji
    const st = net.stations.find((x) => x && x.name === CIEL); if (!st) return null; const D = (b) => Math.hypot(b.a.x - st.x, b.a.z - st.z); let p = null; for (let r = 60; r < 4000; r += 20) { const b = trat.bod(r); if (!b) return null; const v = D(b); if (p !== null && p > STOZIARE[i] && v <= STOZIARE[i]) { for (let q = 0; q <= 300; q += 20) { const z = q ? trat.bod(r + q) : b; if (z && trat.volne(z, 0)) return { ...z, d: r + q }; } return { ...b, d: r }; } p = v; } return null;
  };
  /** spoločné zastavenie na značke: true = vlak stojí a pracuje sa */
  const znacka = function (s, dt, v, d, co) {
    if (d < -45) { this.hotovo(false, `Prešiel si značku. ${co} dokončí iná čata.`); return false; }
    if (s.stoji) { if (v > 0.5) { s.stoji = 0; s.pod = undefined; return false; } s.cis += dt; return true; } if (v < 0.05 && Math.abs(d) <= PRESNE) { s.stoji = 1; return false; }
    s.txt = d < -PRESNE ? `Značka je ${kde(-d)} za tebou. Zastav a pomaly cúvni.` : d <= PRESNE ? 'Si na značke, zastav.' : `Zastav pri značke, je o ${kde(d)}.`; return false;
  };
  for (let i = 0; i < 3; i++) {
    P['z_mostdiel' + (i + 1)] = function () { const L = this.kPrameni('mostdiel' + (i + 1)), v = Math.abs(this.h.S.v); if (!L || L.d < v * v / 0.9 - 1) return null; const { net } = this.h; return { ...L, i, cis: 0, a: net.at(L.e, L.s, {}), y: net.y(L.e, L.s), t: i ? `Diel drží. Posuňte vlak o ${kde(L.d)} dopredu, žeriav položí ${i === 1 ? 'druhý' : 'posledný'} diel.` : `Pred vami je rieka a mosta niet. Zastavte pri značke o ${kde(L.d)}, posledných 300 metrov choďte krokom, najviac 10 km/h.` }; };
    P['k_mostdiel' + (i + 1)] = function (s, dt, v, d) {
      if (d < 200 && !s.stoji && this.rychlo(s, dt, 10, 'K rieke si išiel príliš rýchlo. Majster prácu zastavil, diel položí ráno.')) return; if (!znacka.call(this, s, dt, v, d, 'Diel mosta')) return;
      const caka = this.h.pomoc && this.h.pomoc(); s.pod = Math.min(caka ? 0.97 : 1, s.cis / STOJ_S); s.txt = `Žeriav ukladá ${PORADIE[i]} diel mosta.`; if (s.cis >= STOJ_S && !caka) this.hotovo(true, ['Prvý diel leží.', 'Druhý diel leží.', 'Most je spojený. Prejdite krokom na jeho druhý koniec.'][i]);
    };
    P['z_stoz' + (i + 1)] = function () {
      const L = this.kPrameni('stoz' + (i + 1)), v = Math.abs(this.h.S.v); if (!L || L.d > 1000 || L.d < v * v / 0.9 + 60) return null; const { net, trat } = this.h, b0 = trat.bod(L.d) || L; let w = null; // skutočný stožiar pri ceste vlaku, čo najbližšie k miestu
      const P = (this.h.world.stlpy || []).filter((q) => !q.br && Math.hypot(q.x - b0.a.x, q.z - b0.a.z) < 420); for (let r = Math.max(L.d - 200, v * v / 0.9 + 60); r < L.d + 400; r += 8) { if (w && Math.abs(r - L.d) > w.m + 8) { if (r > L.d) break; continue; } const b = trat.bod(r); if (!b) break; for (const q of P) { const X = q.x - b.a.x, Z = q.z - b.a.z, u = X * b.a.tx + Z * b.a.tz, o = Math.abs(-X * b.a.tz + Z * b.a.tx), s = b.s + u, m = Math.abs(r - L.d); if (Math.abs(u) > 5 || o < 2 || o > 4.3 || Math.abs(q.y - b.y) > 2 || s < 1 || s > net.edges[b.e].len - 1 || (w && m >= w.m)) continue; w = { m, u, x: q.x, z: q.z, y: q.y, b: { ...b, s, d: r + u * b.sm } }; } }
      const T = w ? w.b : L; return { ...L, ...T, i, w, cis: 0, a: net.at(T.e, T.s, {}), y: net.y(T.e, T.s), t: `O ${kde(T.d)} leží ${PORADIE[i]} zlomený stožiar. Zastavte presne pri ňom, nech naň plošina dočiahne.` };
    };
    P['s_stoz' + (i + 1)] = function (s) { s.G = new THREE.Group(); this.h.scene.add(s.G); s.st = new Stoziar(this.h, s, s.G); for (let k = 0; k < 2; k++) { const o = this.bok(s, 5.2) || 1, [x, z] = this.bod(s, 5 + k * 1.4, o * 5.4); this.clovek(s, x, z, s.y, { hore: 0xe2661a, dole: 0x23262b, ciapka: 0xe8c22a }); } };
    P['k_stoz' + (i + 1)] = function (s, dt, v, d) {
      if (s.st) s.st.krok(s.stoji ? s.pod || 0 : 0); if (!znacka.call(this, s, dt, v, d, 'Stožiar')) return; const caka = this.h.pomoc && this.h.pomoc(); s.pod = Math.min(caka ? 0.97 : 1, s.cis / STOJ_S); s.txt = `Čata stavia ${PORADIE[i]} stožiar.`; if (s.cis < STOJ_S || caka) return; if (s.st) s.st.krok(1);
      if (i < 2) return this.hotovo(true, ['Prvý stožiar stojí.', 'Druhý stožiar stojí, ostáva posledný.'][i]); const hore = Math.random() < 0.5;
      this.pytaj('Elektrodispečer', hore ? 'Drôt je natiahnutý. Majster hlási, že jeden človek je ešte na plošine. Mám zapnúť prúd?' : 'Drôt je natiahnutý. Majster hlási, že všetci sú dolu a ďaleko od drôtu. Mám zapnúť prúd?', 'Zapnúť prúd', 'Ešte počkať', 40, (o) => (o < 0 ? this.hotovo(false, 'Hlásenie neprišlo. Dispečer si všetko overil sám a prúd zapol neskôr.') : (o === 0) !== hore ? this.hotovo(true, hore ? 'Správne. Počkali sme, kým zíde dolu, a až potom sme zapli prúd.' : 'Prúd je zapnutý, elektrické vlaky môžu znova jazdiť.') : this.hotovo(false, hore ? 'Človek bol ešte hore! Majster to našťastie zastavil včas.' : 'Čakalo sa zbytočne, všetci už boli dolu.')));
    };
  }
  // nočné podbíjanie: rovnomerne krokom, kým nepríde prvý vlak
  P.z_podbitie = function () { const { trat } = this.h, v = Math.abs(this.h.S.v), b = this.miesto(Math.max(PODBI.od, v * v / 0.9 + 250), 3000, 100, 5); return !b || b.d + PODBI.dl + 300 > trat.h.koniec() ? null : { ...b, dl: 0, t: `O ${kde(b.d)} začína rozbitá trať. Kladivá spustite tam a choďte rovnomerne, najviac ${PODBI.lim} km/h. Prvý ranný vlak príde o ${PODBI.min} minút po začiatku práce.` }; };
  P.s_podbitie = function (s) { for (let k = 0; k < 4; k++) { const [x, z] = this.bod(s, k * 3.2 - 4, s.bk * (4.6 + (k % 2) * 0.8)); this.clovek(s, x, z, s.y, { hore: 0xe2661a, dole: 0x2a2d30, ciapka: [0xe8c22a, 0xe8e4d8][k % 2] }); } };
  P.k_podbitie = function (s, dt, v, d) {
    const k = v * 3.6; if (d > 0) { s.txt = d > 400 ? `Rozbitá trať začína o ${kde(d)}.` : `Rozbitá trať začína o ${kde(d)}. Spomaľ na ${PODBI.lim} km/h.`; return; } s.cas = (s.cas ?? PODBI.min * 60) - dt; s.pod = Math.min(1, -d / PODBI.dl); const m = Math.max(1, Math.ceil(s.cas / 60)), z = ` Do prvého vlaku ${m === 1 ? 'je 1 minúta' : m < 5 ? `sú ${m} minúty` : `je ${m} minút`}.`;
    if (-d >= PODBI.dl) return this.hotovo(true, 'Koľaj je rovná a štrk pod ňou drží. Prvý vlak môže ísť načas.'); if (s.cas <= 0) return this.hotovo(false, 'Prvý ranný vlak už čaká. Zvyšok trate podbijeme nasledujúcu noc.');
    if (this.rychlo(s, dt, PODBI.lim, 'Stroj išiel príliš rýchlo a kladivá nestíhali. Úsek treba podbiť znova.')) return; s.txt = (k > PODBI.lim + 2 ? `Spomaľ, kladivá stíhajú len ${PODBI.lim} km/h!` : k < 2 ? 'Pohni sa, stroj musí ísť rovnomerne.' : `Drž rovnomerne 6 až ${PODBI.lim} km/h, ešte ${kde(PODBI.dl + d)}.`) + z;
  };
}

/** výmena stožiara: skutočný stožiar pri trati sa skryje, na jeho mieste leží zlomený a potom sa zdvihne nový */
class Stoziar {
  constructor(h, s, G) {
    const { world } = h, w = s.w; this.G = G; if (!w) return; let im = null, i = -1; const m = new THREE.Matrix4();
    for (const g of world.loaded.values()) for (const o of g.children) if (o.isInstancedMesh && /^(mast|mreza)/.test(o.name)) for (let k = 0; k < o.count; k++) { o.getMatrixAt(k, m); if (Math.hypot(m.elements[12] + g.position.x - w.x, m.elements[14] + g.position.z - w.z) < 0.05) { im = o; i = k; } } if (!im) return;
    im.getMatrixAt(i, m); this.im = im; this.i = i; this.m = m.clone(); im.setMatrixAt(i, new THREE.Matrix4().makeScale(0, 0, 0)); im.instanceMatrix.needsUpdate = true;
    const q = new THREE.Quaternion(), p = new THREE.Vector3(), v = new THREE.Vector3(); m.decompose(p, q, v); const T = (this.T = new THREE.Group()), g = im.geometry.clone(); /* geometriu si úloha po skončení zahodí */ T.position.set(w.x, p.y, w.z); this.q = q; this.n = new THREE.Mesh(g, im.material); this.n.castShadow = true; T.add(this.n); G.add(T); this.os = new THREE.Vector3(s.a.tx, 0, s.a.tz); this.krok(0);
  }
  /** t = 0 zlomený leží pozdĺž trate, 1 = nový stojí */
  krok(t) { if (!this.T || this.vrat) return; if (t >= 1) { this.vrat = 1; this.im.setMatrixAt(this.i, this.m); this.im.instanceMatrix.needsUpdate = true; this.T.visible = false; return; } const u = t < 0.35 ? 1.42 : 1.42 * (1 - hl(t, 0.4, 0.9)), o = new THREE.Vector3(-this.os.z, 0, this.os.x); this.T.quaternion.setFromAxisAngle(o, u).multiply(this.q); this.T.visible = !(t > 0.25 && t < 0.38); }
}

/** jeden diel mosta s koľajou, stred v nule, koľaj pozdĺž z */
function diel() { const b = new Builder(), L = DIEL - 0.06; b.box(0, -0.62, 0, 4.6, 0.22, L, 0x8f8b82); for (const q of [-1, 1]) { b.box(q * 1.5, -1.25, 0, 0.36, 1.05, L, 0x6f7f72); b.box(q * 2.3, -0.4, 0, 0.12, 0.3, L, 0x6f7f72); for (let i = 0; i <= 6; i++) b.rod([q * 2.3, -0.3, (i / 6 - 0.5) * (L - 0.3)], [q * 2.3, 0.95, (i / 6 - 0.5) * (L - 0.3)], 0.03, 0x5a6a5c, 5); b.rod([q * 2.3, 0.95, -L / 2], [q * 2.3, 0.95, L / 2], 0.03, 0x5a6a5c, 5); b.box(q * 0.7535, -0.085, 0, 0.072, 0.17, L, 0x7a5a48); } for (let z = -L / 2 + 0.3; z < L / 2; z += 0.61) b.box(0, -0.3, z, 2.5, 0.22, 0.25, 0x6b4a30); return b; }

/** strhnutý most v misii Žeriav nad Hornádom: medzera v trati, diely a žeriav na konci vlaku. h = { scene, net, world, center, on(), hot(i) = diel leží, robi() → { i, pod } alebo null, voz() → vozne vlaku [{ G }] } */
export class MostRampova {
  constructor(h) { this.h = h; this.D = []; this.t = 0; }
  krok(dt) {
    if ((this.t += dt) > 0.4) { this.t = 0; const { net, center } = this.h, on = this.h.on(); let bl = false; if (on && net.edges[MOST.e]) { const a = net.at(MOST.e, (MOST.a + MOST.b) / 2, {}); bl = Math.hypot(a.x - center.x, a.z - center.z) < 2600; } if (bl && !this.G) this.postav(); else if (!bl && this.G) this.zahod(); }
    if (!this.G) return; const r = this.h.robi(); for (let i = 0; i < 3; i++) this.D[i].visible = this.h.hot(i); this.zeriav(r && !this.h.hot(r.i) ? r : null);
  }
  bod(s) { const { net } = this.h, a = net.at(MOST.e, s, {}); return { x: a.x, y: net.y(MOST.e, s), z: a.z, r: Math.atan2(-a.tx, -a.tz) }; }
  postav() {
    const { scene, world } = this.h, G = (this.G = new THREE.Group()), g = diel().build(), b = new Builder(), c = this.bod((MOST.a + MOST.b) / 2); this.D = [0, 1, 2].map((i) => { const p = this.bod(MOST.b - (i + 0.5) * DIEL), m = new THREE.Mesh(g, mat); m.position.set(p.x, p.y, p.z); m.rotation.y = p.r; m.castShadow = m.receiveShadow = true; G.add(m); return m; });
    for (const [s, w, v] of [[MOST.b, 5.4, 4.6], [MOST.a, 5.4, 4.6], [MOST.b - DIEL, 3.6, 14], [MOST.a + DIEL, 3.6, 14]]) { const p = this.bod(s); b.box(p.x - c.x, p.y - 1.8 - v / 2 - c.y, p.z - c.z, w, v, 1.3, 0x9a958a, p.r); } const o = new THREE.Mesh(b.build(), mat); o.position.set(c.x, c.y, c.z); o.castShadow = o.receiveShadow = true; G.add(o);
    { const p = this.bod(MOST.b + ODSTUP), z = new Builder(); z.rod([-2.6, -0.9, 0], [-2.6, 1.5, 0], 0.05, 0xe8e4d8, 8).box(-2.6, 1.7, 0, 0.7, 0.5, 0.06, 0xe2661a); const m = new THREE.Mesh(z.build(), mat); m.position.set(p.x, p.y, p.z); m.rotation.y = p.r; G.add(m); } scene.add(G); world.nastavMedzeru(MOST);
  }
  zahod() { this.zeriav(null, 1); this.h.scene.remove(this.G); this.G.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); this.G = null; this.D = []; this.h.world.nastavMedzeru(null); }
  /** pracujúci žeriav nahradí nehybný model posledného vozňa: zdvihne diel za sebou, otočí ho nad rieku a spustí na miesto */
  zeriav(r, zrus) {
    const V = this.h.voz(), w = V[V.length - 1]; if (!w || !w.G) return; if (zrus || (this.w && this.w !== w)) { if (this.Z) { this.w.G.remove(this.Z); this.Z.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); this.Z = null; for (const o of this.skr) o.visible = true; } this.w = null; if (zrus) return; } if (!r && !this.Z) return;
    if (!this.Z) {
      this.w = w; this.skr = w.G.children.filter((o) => o.visible); const Z = (this.Z = new THREE.Group()), p = this.bod(MOST.b - (r.i + 0.5) * DIEL), l = w.G.worldToLocal(new THREE.Vector3(p.x, p.y, p.z)); this.sm = Math.sign(l.z) || 1; const L = 17.4, b = ram(L, 0x1f2224), t = new Builder(), ZL = 0xe9b21a; Z.rotation.y = this.sm > 0 ? 0 : Math.PI;
      b.box(0, 1.197, 0, 2.71, 0.07, L - 1.29, 0x4a4f52); for (const q of [-1, 1]) for (const z of [-7, 7]) b.box(q * 1.6, 0.9, z, 0.9, 0.2, 0.3, ZL).rod([q * 1.95, -0.2, z], [q * 1.95, 1, z], 0.09, 0xc3c7c6, 8); t.rod([0, 1.22, 0], [0, 1.65, 0], 0.95, 0x33383a, 24).box(0, 2.05, -0.6, 2.3, 0.8, 2.8, ZL).box(0, 2.6, -1.7, 2.3, 0.8, 0.8, 0x1f2224).box(-0.75, 2.9, 0.8, 0.9, 1.4, 1.3, ZL).box(-0.75, 3.05, 1.46, 0.8, 0.85, 0.03, 0x20303a);
      const vez = (this.vez = new THREE.Group()), rm = new Builder(), ln = new Builder(); vez.position.z = 5.2; rm.box(0, 0, 0.5, 0.5, 0.6, 1, ZL); ln.rod([0, 0, 0], [0, -1, 0], 0.04, 0x1a1c1e, 6); this.ram = new THREE.Mesh(rm.build(), mat); this.lan = new THREE.Mesh(ln.build(), mat); this.kus = new THREE.Mesh(diel().build(), mat); vez.add(new THREE.Mesh(t.build(), mat), this.ram, this.lan, this.kus); Z.add(new THREE.Mesh(b.build(), mat), vez); Z.traverse((o) => { if (o.isMesh) o.castShadow = true; }); for (const o of this.skr) o.visible = false; w.G.add(Z);
    }
    const t = r ? r.pod || 0 : 1, von = 5.2 - 8.7, ot = hl(t, 0.22, 0.62), D0 = DIEL / 2 + ODSTUP - von; // dosah od otoče: dopredu po stred dielu, dozadu nad vozeň s dielmi
    const d = r ? 25 + (D0 - 25) * ot : 12, dole = r ? 2.3 - 2.3 * ot : 1.9, h = dole + (r ? 4.2 * (hl(t, 0.05, 0.2) - hl(t, 0.65, 0.92)) : 2), H = 10.5; this.vez.rotation.y = r ? Math.PI * (1 - ot) : 0; const A = [0.35, 2.4, 0], B = [0, H, d], l = Math.hypot(B[1] - A[1], d); this.ram.position.set(0.35, A[1], 0); this.ram.rotation.x = -Math.atan2(B[1] - A[1], d); this.ram.scale.z = l; this.lan.position.set(0, H, d); this.lan.scale.y = H - h; this.kus.visible = !!r; this.kus.position.set(0, h, d);
  }
}
