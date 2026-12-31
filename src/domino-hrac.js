// Druhý hráč v elektrárni ako vlastná postava z tretej osoby: chodí po vlaku, vystúpi zadnou plošinou, obíde vlak a prácu robí na mieste klávesom E alebo tlačidlom v paneli.
// Vo vlaku sa ráta v jeho súradniciach (x doprava, z dozadu), preto z neho za jazdy nevypadne. Vonku chodí tak isto ako rušňovodič (src/peso.js). Úlohy a miesta sú v src/domino.js, texty v src/karci.js.
import * as THREE from 'three';
import { Peso } from './peso.js';
import { pozaDo } from './domino-poloha.js';

const VLAK = 1.15, VPREDU = -2.85, VZADU = 3.02, RAD = 1.35, RADDNU = 0.8, DALEKO = 70, DALEKOP = 240, KROK = 1.55, BEH = 2.6;
const v = new THREE.Vector3(), w3 = new THREE.Vector3(), q4 = new THREE.Quaternion(), eu = new THREE.Euler(0, 0, 0, 'YXZ');
export const uhol = (a) => Math.atan2(Math.sin(a), Math.cos(a));

/** chôdza po zemi a nástupišti: prevzatá od rušňovodiča, len vlastný vlak je užší, nenastupuje sa do cudzích vlakov a postavu kreslí Domino */
class Chodza extends Peso {
  constructor(p, dom) { const h = Object.create(p.h); Object.defineProperties(h, Object.fromEntries(Object.entries({ S: Object.create(p.h.S), cest: () => true, zrazeny: null, vylez: () => 0 }).map(([k, x]) => [k, { value: x, writable: true }]))); super(h); this.dom = dom; this.on = true; this.tretia = 1; this.dl = 3.4; }
  panel() {} vkroc() { return false; } postava() {}
  vozidla(r) { const L = super.vozidla(r), V = this.h.vlak; V.voz.forEach((w, i) => L.push({ typ: 'moj', V, G: w.G, L: w.z.len / 2, car: i + 1, w, v: this.h.S.v })); return L; }
  svoj(x, z, m = 0) { const p = this.dom.lok(x, z); return Math.abs(p[0]) < VLAK + m && p[1] > VPREDU - m && p[1] < VZADU + m; }
  volne(x, z) { return !this.svoj(x, z) && super.volne(x, z); }
  prekaza(x, y, z) { return (y < this.dom.h.loco().body.position.y + 3.4 && this.svoj(x, z, 0.1)) || super.prekaza(x, y, z); }
}

export class HracDomino {
  constructor(dom) { this.dom = dom; this.kde = 'sed'; this.x = 0.45; this.z = 2.3; this.a = Math.PI; this.nes = 0; this.praca = null; this.key = ''; this.dl = 2.6; this.dk = 2.6; this.lr = new THREE.Raycaster(); this.zap = 0; this.akcia = null; this.kuri = 0; }
  get vonku() { return this.kde === 'von'; }
  /** natočenie vlaku vo svete */
  get smer() { const e = this.dom.h.loco().body.matrixWorld.elements; return Math.atan2(e[8], e[10]); }
  /** miesto postavy v súradniciach vlaku */
  get tu() { return this.vonku ? this.dom.lok(this.P.x, this.P.z) : [this.x, this.z]; }

  /** hráč nastúpil: vidí svoju postavu a dozvie sa, ako sa ovláda */
  zacni() {
    const { S, look, app, touch, klaves, toast } = this.dom.h; this.zap = 1; this.kde = 'sed'; this.nes = 0; this.praca = null; this.key = ''; S.view = 1; app.dataset.view = 1; look.yaw = 0.55; look.pitch = -0.2; this.dk = this.dl;
    toast(`Si <b>strojník Domino</b> a ovládaš vlastnú postavu. ${touch ? 'Kruhom vľavo dole chodíš, ťahaním sa rozhliadaš a prácu urobíš tlačidlom v paneli.' : `<b>W A S D</b> chodíš, myšou sa rozhliadaš, <b>${klaves()}</b> urobíš prácu.`} Žltá šípka ukazuje, kam ísť.`); this.dom.h.zmena();
  }
  skonci() { if (!this.zap) return; this.zap = 0; this.pohlad = 0; this.dom.h.app.classList.remove('mt-postava'); this.praca = null; this.akcia = null; if (this.S3) this.S3.visible = false; this.dom.h.S.hr = null; this.dom.h.zmena(); }

  // ---------------------------------------------------------------- von a dnu
  vystup() {
    const { dom } = this, { ces, look } = dom.h, a = this.smer, P = (this.P ||= new Chodza(dom.h.peso(), dom)), voz = P.h.vlak.voz.length, w = voz ? dom.W((dom.sm || dom.strana()) * 1.7, 2.4) : dom.W(this.x * 0.8, 3.4);
    P.x = w.x; P.z = w.z; P.y = P.oko = ces.zem(w.x, w.z, w.y); P.vy = 0; P.tL = 0; P.tri = null; P.dk = 1.6; look.yaw += a; this.a += a; this.kde = 'von';
  }
  nastup() { const [x] = this.tu, a = this.smer, { look } = this.dom.h; this.kde = 'dnu'; this.x = Math.max(-0.35, Math.min(0.35, x)); this.z = 2.45; look.yaw -= a; this.a -= a; this.dk = 1.2; }
  /** na vlak sa vráti, nech je kdekoľvek; t = správa */
  naVlak(t) { if (this.vonku) this.nastup(); this.x = 0.3; this.z = 2.3; this.praca = null; if (t) this.dom.h.toast(t); }

  // ---------------------------------------------------------------- úlohy
  /** miesto ďalšieho kroku úlohy key: { x, z vo vlaku, dnu, poza, t, a, zdvih = najprv treba vziať náklad } */
  ciel(key, n) {
    const { dom } = this; if (!key) return this.kuri ? { x: -0.27, z: -1.05, dnu: 1, poza: 'praca', t: 1, a: 0 } : null; const Q = dom.krokUlohy(key, n), q = Q[Q.length > 1 && this.nes ? 1 : 0]; if (typeof q[0] === 'string') { const m = dom.vnutro(q[0]); return { x: m[0], z: m[1], dnu: 1, poza: 'praca', t: 1.1, a: m[2] }; }
    const s = dom.sm || 1, x = q[0] * s, z = q[1], bx = q[4] ? 0 : Math.abs(x) > 1.4 && Math.abs(z) < 2 ? 0 : x > 0 || s > 0 ? x - s : x + 1; return { x, z, dnu: 0, poza: q[2], t: Math.min(1.4, q[3]), a: q[5] ?? Math.atan2(x - bx, 0), zdvih: Q.length > 1 && !this.nes, naSchod: Q.length > 1 && !!this.nes };
  }
  /** vzdialenosť a smer k miestu; tu = dá sa pracovať */
  kam(c) {
    const [x, z] = this.tu, pred = c.dnu && this.vonku ? [0, 3.35] : !c.dnu && !this.vonku ? [0, 2.6] : [c.x, c.z], d = Math.hypot(c.x - x, c.z - z), tu = c.dnu ? !this.vonku && d < RADDNU : this.vonku ? d < RAD : !!c.naSchod && z > 1.9; if (tu) return { tu, d: 0, slovo: '' };
    const l = Math.hypot(pred[0] - x, pred[1] - z), a = uhol(Math.atan2(x - pred[0], z - pred[1]) - (this.dom.h.look.yaw - (this.vonku ? this.smer : 0))), g = Math.abs(a); return { tu: false, d: l, slovo: g < 0.6 ? 'pred tebou' : g > 2.5 ? 'za tebou' : a > 0 ? 'vľavo' : 'vpravo', cez: c.dnu !== +this.vonku ? '' : c.dnu ? 'Nastúp zadnou plošinou.' : 'Vyjdi zadnou plošinou von.' };
  }
  /** urobí krok: postava ho najprv odpracuje, potom zavolá f; pri nosení najprv zdvihne náklad */
  rob(key, n, f) { const c = this.ciel(key, n); if (this.praca || !c) return; if (this.kde === 'sed') this.vstan(); this.praca = { t: c.t, poza: c.poza, a: c.a, f: c.zdvih ? () => { this.nes = 1; } : () => { this.nes = 0; f(); } }; }
  /** záchrana pre toho, kto cestu nenájde: postava sa objaví pri mieste */
  presun(key, n) { const c = this.ciel(key, n); if (this.kde === 'sed') this.vstan(); if (c.dnu) { this.naVlak(''); this.x = c.x; this.z = c.z; if (!this.dom.h.cab().can(this.x, this.z)) [this.x, this.z] = [0.02, -0.7]; return; } if (Math.abs(this.dom.h.S.v) > 0.1) return; if (!this.vonku) this.vystup(); const w = this.dom.W(c.x, c.z), P = this.P; P.x = w.x; P.z = w.z; P.y = P.oko = this.dom.h.ces.zem(w.x, w.z, w.y); }
  vstan() { this.kde = 'dnu'; this.x = 0.45; this.z = 2.3; }
  sadni() { if (this.kde === 'sed') return this.vstan(); if (this.vonku) return; if (this.z < 1.9) return this.dom.h.toast('Tvoje miesto na sedenie je na zadnej plošine vpravo.'); this.kde = 'sed'; }
  /** kláves E: práca, ktorá je práve po ruke, inak plošina a sedadlo */
  ukon() {
    if (this.praca) return; if (this.akcia) return this.akcia(); const { S, toast } = this.dom.h, [x, z] = this.tu; if (this.kde === 'sed') return this.vstan();
    if (this.vonku) return Math.hypot(x, z - 3.35) < 1.5 ? this.nastup() : toast('Tu nemáš čo robiť. Choď za žltou šípkou.'); if (z < 1.9) return toast('Tu nemáš čo robiť. Choď za žltou šípkou.'); if (this.key && Math.abs(S.v) < 0.1) return this.vystup(); this.sadni();
  }

  // ---------------------------------------------------------------- pohyb
  chodDnu(dt, f, r, beh) {
    const { h } = this.dom, C = h.cab(), l = Math.hypot(f, r), y = h.look.yaw, s = Math.sin(y), c = Math.cos(y), ux = (-s * f + c * r) / l, uz = (-c * f - s * r) / l, d = (beh ? BEH : KROK) * Math.min(1, l) * Math.min(dt, 0.1), n = Math.max(1, Math.ceil(d / 0.06)); let ide = 0;
    for (let i = 0; i < n; i++) for (const [a, b] of [[ux, uz], [ux, 0], [0, uz]]) { const X = this.x + a * d / n, Z = this.z + b * d / n; if ((!a && !b) || !C.can(X, Z)) continue; this.x = X; this.z = Z; ide = 1; break; }
    if (uz > 0.35 && this.z > 2.5 && Math.abs(this.x) < 0.5) { if (Math.abs(h.S.v) < 0.1) { this.vystup(); return 1; } if (performance.now() - (this.tT || -1e9) > 5000) { this.tT = performance.now(); h.toast('Vlak ide. Vystúpiš, až keď zastaví.'); } }
    this.a += uhol(Math.atan2(-ux, -uz) - this.a) * Math.min(1, dt * 10); return ide;
  }
  /** kto vrazí do vlaku, ide popri ňom: z pohybu ostane časť pozdĺž steny */
  popri(p, f, r) {
    if (!f && !r) return [0, 0]; const y = this.dom.h.look.yaw - this.smer, s = Math.sin(y), c = Math.cos(y), lx = -s * f + c * r, lz = -c * f - s * r, l = Math.hypot(lx, lz), dnu = (a, b) => Math.abs(p[0] + a) < VLAK + 0.02 && p[1] + b > VPREDU - 0.02 && p[1] + b < VZADU + 0.02, k = 0.14 / l; if (dnu(0, 0) || !dnu(lx * k, lz * k)) return [f, r];
    const boky = !dnu(0, lz * k), celo = !dnu(lx * k, 0); if (!boky && !celo) return [f, r]; const [a, b] = boky && (!celo || Math.abs(lz) > Math.abs(lx)) ? [0, lz] : [lx, 0]; return [-s * a - c * b, c * a - s * b];
  }
  chodVon(dt, f, r, beh, noc) {
    const { P, dom } = this, x = P.x, z = P.z, p0 = this.tu; P.krok(dt, ...this.popri(p0, f, r), beh, noc); const p = this.tu, l = Math.hypot(P.x - x, P.z - z), medza = this.key === 'zavprud' ? DALEKOP : DALEKO; if (Math.hypot(...p) > medza && Math.hypot(...p) > Math.hypot(...p0)) { P.x = x; P.z = z; if (performance.now() - (this.tT || -1e9) > 5000) { this.tT = performance.now(); dom.h.toast('Ďalej od vlaku nechoď, vlak na teba čaká.'); } }
    if (!f && !r) return 0; const y = dom.h.look.yaw, s = Math.sin(y), c = Math.cos(y), m = Math.hypot(f, r), ux = (-s * f + c * r) / m, uz = (-c * f - s * r) / m, k = dom.lok(P.x + ux, P.z + uz); this.a += uhol(Math.atan2(-ux, -uz) - this.a) * Math.min(1, dt * 10);
    if (!P.h.vlak.voz.length && Math.abs(p[0]) < 0.8 && p[1] > VZADU - 0.1 && p[1] < VZADU + 0.55 && k[1] - p[1] < -0.5) { this.nastup(); return 1; } return l > 1e-4 ? 1 : 0; // vykročil na schodík
  }
  krok(s, dt) {
    const { dom } = this, { h } = dom, { S, app } = h, D = dom.d; if (!this.zap) this.zacni(); if (s.key !== this.key) { this.key = s.key; this.nes = 0; this.praca = null; if (s.key && S.view !== 1) { S.view = 1; app.dataset.view = 1; } }
    const bol = this.pohlad; this.pohlad = S.view === 1 && !S.rv ? 1 : 0; if (bol !== this.pohlad) { app.classList.toggle('mt-postava', !!this.pohlad); h.zmena(); } if (this.vonku && Math.abs(S.v) > 0.3) this.naVlak('Vlak sa pohol. Na poslednú chvíľu si naskočil na plošinu.');
    let ide = 0, [f, r] = this.pohlad && h.volno() ? h.chodza() : [0, 0]; const beh = h.beh(); if (this.praca) { f = r = 0; const q = this.praca; if (q.a !== undefined) this.a += uhol(q.a + (this.vonku ? this.smer : 0) - this.a) * Math.min(1, dt * 9); if ((q.t -= dt) <= 0) { this.praca = null; q.f(); } }
    if ((f || r) && this.kde === 'sed') this.vstan(); if (this.vonku) ide = this.chodVon(dt, f, r, beh, h.noc()); else if (f || r) ide = this.chodDnu(dt, f, r, beh);
    // postava: vo vlaku časť vlaku, vonku samostatná
    const poza = this.praca ? this.praca.poza : this.nes ? 'nesie' : 'volny'; D.von = this.vonku ? 1 : 0; D.sedi = this.kde === 'sed' ? 1 : 0; D.w += ((ide ? (beh ? 1.5 : 1) : 0) - D.w) * Math.min(1, dt * 9); D.f += dt * ide * (beh ? 9 : 6.6); const moc = this.pohlad && (this.vonku ? this.P.dk : this.dk) < 0.7;
    if (this.vonku) { const c = D.c, P = this.P; c.x = P.x; c.z = P.z; c.y = P.oko ?? P.y; c.a = this.a; c.w = D.w; c.kr = D.f; c.g.visible = !moc; c.kresli(c.g, c.x, c.y, c.z, c.a, poza, dom.T); D.x = 0; D.z = 2.7; } else { D.x = this.x; D.z = this.z; D.a = this.a; D.c.g.visible = false; } D.skry = moc;
    dom.kresliDnu(poza); const br = D.br[s.key.startsWith('xlaz') ? 1 : 0], kam = this.vonku ? D.c.g : D.g; if (this.nes && br.parent !== kam) kam.add(br); D.br.forEach((m) => { m.visible = !!this.nes && m === br; }); D.j = s.key ? s.p + this.nes + 1 : 0;
    const p = this.tu; h.S.hr = [this.vonku ? 2 : this.kde === 'sed' ? 0 : 1, +p[0].toFixed(2), +p[1].toFixed(2), +uhol(this.a - (this.vonku ? this.smer : 0)).toFixed(2), pozaDo(this.praca ? this.praca.poza : ''), this.nes]; this.sipka(s);
  }
  /** žltá šípka nad miestom ďalšieho kroku, vidno ju aj cez vlak */
  sipka(s) {
    const { h, T } = this.dom, c = !this.praca && this.pohlad && (s.key ? s.p < s.n : 1) ? this.ciel(s.key, s.p) : null; if (!c) { if (this.S3) this.S3.visible = false; return; }
    if (!this.S3) { const m = new THREE.MeshBasicMaterial({ color: 0xffc21f, transparent: true, opacity: 0.92, depthTest: false, depthWrite: false, fog: false }), G = (this.S3 = new THREE.Group()), k = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.3, 16).rotateX(Math.PI), m), t = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.26, 12).translate(0, 0.27, 0), m); G.add(k, t); G.traverse((o) => { o.renderOrder = 999; }); h.scene.add(G); }
    const k = this.kam(c), [x, z, dnu] = c.dnu && this.vonku ? [0, 3.35, 0] : !c.dnu && !this.vonku && !k.tu ? [0, 2.55, 1] : [c.x, c.z, c.dnu], G = this.S3, w = this.dom.W(x, z), y = dnu ? h.loco().body.position.y + 2.55 : h.ces.zem(w.x, w.z, w.y) + (k.tu ? 2.15 : 1.75), m = Math.max(1, Math.min(7, Math.hypot(h.cam.position.x - w.x, h.cam.position.z - w.z) / 7)); G.visible = true; G.scale.setScalar(m * (dnu ? 0.6 : 1)); G.position.set(w.x, y + Math.sin(T * 4) * 0.08 * m, w.z);
  }

  // ---------------------------------------------------------------- kamera za chrbtom
  priblizenie(k) { this.dl = Math.max(1.2, Math.min(7, this.dl * k)); if (this.P) this.P.dl = Math.max(1.8, Math.min(9, this.P.dl * k)); }
  kamera(cam) {
    if (!this.zap || !this.pohlad) return false; if (this.vonku) { this.P.kamera(cam, null, 60); return true; }
    const { h } = this.dom, B = h.loco().body, { look } = h, sed = this.kde === 'sed', px = sed ? 0.66 : this.x, pz = sed ? 1.82 : this.z, py = 0.78 + (sed ? 1.15 : 1.5), cp = Math.cos(look.pitch), bx = Math.sin(look.yaw) * cp, by = -Math.sin(look.pitch) + 0.1, bz = Math.cos(look.yaw) * cp, l = Math.hypot(bx, by, bz);
    B.updateWorldMatrix(true, false); q4.setFromRotationMatrix(B.matrixWorld); const od = B.localToWorld(v.set(px, py, pz)), sm = w3.set(bx / l, by / l, bz / l).applyQuaternion(q4); this.lr.set(od, sm); this.lr.far = this.dl + 0.3; const T = this.telo(B), H = T ? this.lr.intersectObject(T, false)[0] : null, m = H ? Math.max(0.35, H.distance - 0.25) : this.dl; this.dk = m < this.dk ? m : this.dk + (m - this.dk) * 0.12;
    cam.position.copy(od).addScaledVector(sm, this.dk); if (h.land.t) cam.position.y = Math.max(cam.position.y, h.land.y(cam.position.x, cam.position.z, -99) + 0.4); cam.quaternion.copy(q4).multiply(new THREE.Quaternion().setFromEuler(eu.set(look.pitch, look.yaw, 0))); cam.fov = 62; return true;
  }
  /** najväčšia sieť vlaku: steny, strecha a stroje */
  telo(B) { if (this.tB !== B) { this.tB = B; let n = 0; this.tM = null; for (const o of B.children) if (o.isMesh && o.geometry.attributes.position && o.geometry.attributes.position.count > n) { n = o.geometry.attributes.position.count; this.tM = o; } } return this.tM; }
}
