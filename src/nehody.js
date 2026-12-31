// Miesto nehody na trati a výstrahy pred ňou: záchranári a hasiči pri zrazenom aute, uzavreté priecestie, auto uviaznuté na priecestí a chodec na trati.
// Zastavenie, políciu pri vlaku, vinu a tresty rieši src/nasledky.js. Zranenia sa nikdy nezobrazujú: chodec zo scény zmizne a ostanú len zásahové tímy.
import * as THREE from 'three';
import { cislo } from './plan-aut.js';
import { Zasah } from './zasah.js';
import { Clen } from './clen.js';
import { tazke } from './vrak-auta.js';

export const DRUHY_N = ['auto', 'autobus', 'nakladne', 'motorka', 'traktor', 'clovek'];
const dl = (d) => (d >= 1000 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : Math.round(d / 10) * 10 + ' m');

export class Nehody {
  /** h = { app, S, I, scene, net, world, ces, cars, okolie, snd, loko, center, zas = údaje pre Zasah, zasah, nasl() = následky zrážky, loco(), vlakyAi() = automatické vlaky, esc, radio(kto, text), udal, huka(), zap(), online(), api(telo), profil(p) } */
  constructor(h) {
    this.h = h; this.T = 0; this.n = null; this.u = null; this.tymy = []; this.cudzie = new Map(); this.ai = null; this.odt = null; this.jazda = 0; this.dal = 200 + Math.random() * 240; this.tH = -99; this.mat = new THREE.MeshLambertMaterial({ vertexColors: true }); this.H = '';
    const E = (this.el = document.createElement('div')); E.className = 'mt-ud mt-neh'; E.hidden = true; E.setAttribute('role', 'status'); h.app.append(E); 
  }
  get bezi() { return !!(this.n || this.u); }
  /** chodci na trati, ktorých môže vlak zraziť */
  chodci() { const p = this.u && this.u.p; return p && !p.prec ? [p] : []; }
  /** všetky tímy pri nehodách v okolí */
  vsetky() { return [...this.tymy, ...(this.ai ? this.ai.tymy : []), ...(this.odt && this.odt.z ? [this.odt.z] : []), ...[...this.cudzie.values()].flatMap((q) => q.tymy)]; }
  /** autá zásahových tímov, aby si nestáli v ceste */
  miesta(okrem) { return [this.h.zasah, ...this.vsetky()].filter((z) => z !== okrem && z.A && z.G).map((z) => [z.A.x, z.A.z]).concat((this.odt && this.odt.zle) || []); }
  reset() { for (const z of this.tymy) z.reset(); this.tymy = []; this.koniecU(); if (this.n && this.n.c && this.n.c.zr) this.n.c.zr.drz = 0; this.n = null; this.h.cars.uz = null; this.el.hidden = true; this.H = ''; }

  // ---------------------------------------------------------------- miesto zrážky
  /** co = druh, r = rýchlosť v m/s, o = auto alebo človek */
  zrazka(co, r, o) {
    const { cars } = this.h, u = this.u; if (this.n || !this.h.nasl().bezi) return; const G = cars.groups.find((g) => Math.hypot(g.x - o.x, g.z - o.z) < 60); if (u && (u.p === o || u.c === o)) { if (u.p) u.p.zahod(); this.u = null; } else this.koniecU();
    this.koniecAi(); this.n = { co, r, faza: 'zastav', x: o.x, z: o.z, y: o.y, c: o.zr ? o : null }; if (o.zr) o.zr.drz = 1; if (G) cars.uz = { x: G.x, z: G.z }; this.kresli();
  }
  /** skupina s miestom nehody pre tímy; tímy stoja na strane ďalej od koľají */
  bod(x, y, z, ry, sch) { const { net } = this.h, G = new THREE.Object3D(); G.position.set(x, y + 0.8, z); G.rotation.y = ry; G.updateMatrixWorld(true); const k = (s) => { let m = 0; for (const o of [3, 6, 10]) { const v = G.localToWorld(new THREE.Vector3(s * o, 0, 0)); m += Math.min(9, net.near(v.x, v.z, 9)) - Math.min(4, Math.abs(this.h.ces.zem(v.x, v.z, y) - y)) * 0.8; } return m; }; return { w: { G }, s: k(1) >= k(-1) ? 1 : -1, z: 0, sch, F: 1.2, nad: true }; }
  /** tím k nehode: vozidlo príde po ceste s majákmi a ostatné autá mu uhýbajú, posledných 48 m už ide so scénou zásahu. Kam cesta nevedie, príde ako doteraz priamo na miesto */
  tim(kam, tim, k, d0, za) {
    const { cars, center } = this.h, druh = { zachranka: 13, policia: 15, hasici: 14 }[tim], na = (cesta) => { const z = new Zasah({ ...this.h.zas, mimo: 1, ine: () => this.miesta(z) }); z.prid(tim, -1, k, cesta ? { ...d0, cesta } : d0); kam.tymy.push(z); }; if (!druh) { kam.plan.push({ t: this.T + za, f: () => na() }); return; }
    kam.plan.push({ t: this.T + za, f: () => { const g = d0.w.G.position, i = (kam.vy = (kam.vy || 0) + 1), R = cars.priCeste(g.x, g.z, 9 + (i - 1) * 8.5), h = cislo(Math.round(g.x + g.z), i), c = R && cars.prid(druh, R.l, R.s, R.d, h, center, { maj: 1, pred: 48, min: 130, max: 620, vidno: 130, f: (q) => { q.dead = true; if (!kam.von) na(R); } }); if (!c) return na(R && !this.miesta(null).some((q) => Math.hypot(q[0] - R.x, q[1] - R.z) < 7) ? R : null);
      kam.dlho = Math.max(kam.dlho || 0, this.T + c.D / 12 - (kam.od ?? this.T)); (kam.autaV = kam.autaV || []).push(c); kam.plan.push({ t: this.T + c.D / 9 + 25, f: () => { if (!c.dead) { c.dead = true; na(R); } } }); } });
  }
  /** tímy na mieste nehody, polícia ide k vlaku */
  plan() {
    const n = this.n, c = n.c, x = c ? c.x : n.x, z = c ? c.z : n.z, y = this.h.ces.zem(x, z, c ? c.y : n.y), kam = (n.kam = { plan: [], tymy: this.tymy }), b = this.h.loco(), d = this.bod(x, y, z, c ? c.a : b.rotation.y, 1.2); n.x = x; n.z = z; n.y = y; n.a = d.w.G.rotation.y;
    this.tim(kam, 'zachranka', c && n.r > 11 ? 'infarkt' : 'lekar', { ...d, z: -2.6 }, 6); if (c) this.tim(kam, 'hasici', 'vrak', d, 9);
  }
  /** vyšetrovanie sa skončilo: tímy odídu a priecestie sa otvorí */
  hotovo() { const n = this.n; if (n.kam) this.odvolaj(n.kam); this.naOdtah(n.c); for (const z of this.tymy) z.odidi(false); this.h.cars.uz = null; if (n.c && n.c.zr) { n.c.zr.drz = 0; n.c.zr.t = 200; } this.n = null; this.jazda = 0; this.dal = 420 + Math.random() * 420; }

  /** nehoda automatického vlaku: tímy prídu, popracujú a odídu, vlak dovtedy stojí. Naraz sa rieši jedna */
  aiNehoda(g, co, r, o) {
    const { center, cars } = this.h; if (this.n || this.ai || !o || Math.hypot(o.x - center.x, o.z - center.z) > 700) return false; const c = o.zr ? o : null, G = cars.groups.find((q) => Math.hypot(q.x - o.x, q.z - o.z) < 60); if (c) c.zr.drz = 1; this.ai = { g, c, r, x: o.x, z: o.z, y: o.y, od: this.T, plan: [], tymy: [], uz: G ? { x: G.x, z: G.z } : null, faza: 0 }; cars.uz = this.ai.uz; return true;
  }
  koniecAi() { const a = this.ai; if (!a) return; this.odvolaj(a); for (const z of a.tymy) z.reset(); if (a.c && a.c.zr) a.c.zr.drz = 0; if (this.h.cars.uz === a.uz) this.h.cars.uz = null; this.ai = null; }
  krokAi(dt) {
    const a = this.ai; if (!a) return; if (Math.hypot(a.x - this.h.center.x, a.z - this.h.center.z) > 1500) return this.koniecAi(); if (a.faza < 2) a.g.nudza = Date.now() + 3000;
    if (!a.faza && this.T - a.od > 5) { a.faza = 1; const c = a.c; if (c) { a.x = c.x; a.z = c.z; } const y = this.h.ces.zem(a.x, a.z, c ? c.y : a.y), d = this.bod(a.x, y, a.z, c ? c.a : 0, 1.2); this.tim(a, 'zachranka', c && a.r > 11 ? 'infarkt' : 'lekar', { ...d, z: -2.6 }, 1); this.tim(a, 'policia', 'hliadka', { ...d, z: 5 }, 3); if (c) this.tim(a, 'hasici', 'vrak', d, 5); }
    this.casovac(a); for (const z of a.tymy) z.krok(dt); if (a.faza === 1 && this.T - a.od > 60 + (a.dlho || 0)) { a.faza = 2; this.odvolaj(a); for (const z of a.tymy) z.odidi(false); if (this.h.cars.uz === a.uz) this.h.cars.uz = null; this.naOdtah(a.c); } if (a.faza === 2 && a.tymy.every((z) => !z.G)) this.ai = null;
  }
  /** vlaky na vedľajších koľajach pred miestom nehody zastavia, kým na ňom pracujú tímy */
  stojVlaky() {
    const m = this.n && this.n.kam ? this.n : this.ai && this.ai.faza === 1 ? this.ai : null; if (!m) return; const { net } = this.h, t = Date.now();
    for (const g of this.h.vlakyAi()) { const V = g.V, H = V && V.H; if (!H || !net.edges[H.e] || g === m.g) continue; const p = net.at(H.e, H.s), v = Math.abs(g.v || 0), brz = v * v / 2.3; if (Math.hypot(p.x - m.x, p.z - m.z) > brz + 700) continue; let D = null; for (const q of net.ahead(H, 1, brz + 400)) { for (let k = 0; k < q.len; k += 15) { const b = net.at(q.e, q.from + k * q.sign); if (Math.hypot(b.x - m.x, b.z - m.z) < 22) { D = q.d0 + k; break; } } if (D !== null) break; }
      if (D === null || D < brz * 0.9) { g.uNehody = 0; continue; } /* už by nezastavil, alebo ide inam */ if (g.uNehody || D < brz + 130) { g.uNehody = 1; g.nudza = t + 2500; } }
  }
  /** vrak odvezie odťahovka; väčšie vozidlá sa na ňu nezmestia, tie zmiznú až v diaľke alebo po čase */
  naOdtah(c) { if (!c || !c.zr || this.odt || tazke(c.k) || c.k === 12) return; c.zr.drz = 1; this.odt = { c, t: this.T + 16, k: 0, z: null }; }
  zrusOdt() { const o = this.odt; if (!o) return; if (o.z) o.z.reset(); if (o.c.zr) { o.c.zr.drz = 0; if (o.k > 0) o.c.dead = true; } this.odt = null; }
  krokOdt(dt) {
    const o = this.odt; if (!o) return; const c = o.c; if (c.dead || !c.zr || Math.hypot(c.x - this.h.center.x, c.z - this.h.center.z) > 1200) return this.zrusOdt(); if (!o.z) { if (this.T < o.t) return; const k = { plan: [], tymy: [] }; this.tim(k, 'odtah', 'odtah', { ...this.bod(c.x, this.h.ces.zem(c.x, c.z, c.y), c.z, c.a, 1.2), cesta: o.zle ? null : this.h.cars.priCeste(c.x, c.z) }, 0); for (const q of k.plan) q.f(); o.z = k.tymy[0]; const A = o.z.A; if (!A || !A.g || !A.S) { /* sem sa autom nedostane, skúsi iné miesto */ (o.zle = o.zle || []).push([A.x, A.z]); o.z.reset(); o.z = null; o.t = this.T + 0.3; if (o.zle.length > 9) this.zrusOdt(); } return; }
    const z = o.z; z.krok(dt); if (!z.G) { c.dead = true; this.odt = null; return; } if (!z.namieste && !(o.k > 0)) return; if (!o.p) o.p = { x: c.x, y: c.y, z: c.z, a: c.a, r: c.r || 0 }; const nal = o.k < 1; o.k = Math.min(1, o.k + dt / 6); const A = z.A.g; A.updateMatrixWorld(true); const b = A.localToWorld(new THREE.Vector3(0, 1.03, 1.25)), e = o.k * o.k * (3 - 2 * o.k); let da = A.rotation.y - o.p.a; while (da > Math.PI) da -= 6.283185; while (da < -Math.PI) da += 6.283185;
    c.x = o.p.x + (b.x - o.p.x) * e; c.z = o.p.z + (b.z - o.p.z) * e; c.y = o.p.y + (b.y - o.p.y) * e + Math.sin(o.k * Math.PI) * 0.9; c.a = o.p.a + da * e; c.r = o.p.r * (1 - e); c.p = 0; if (o.k >= 1) { c.y = b.y; c.p = A.rotation.x; if (nal) z.odidi(false); }
  }

  // ---------------------------------------------------------------- výstrahy pred nehodou
  koniecU(t) { const u = this.u; if (!u) return; this.u = null; if (u.p) u.p.zahod(); if (u.c) u.c.stuck = 0; this.jazda = 0; this.dal = 420 + Math.random() * 480; if (t) this.vys = { n: u.typ === 'auto' ? 'Auto na priecestí' : 'Chodec na trati', text: t, t: this.T + 8 }; this.kresli(); }
  /** auto uviazne na priecestí pred vlakom, ďalej než je brzdná dráha */
  uviaznute() {
    const { S, I, cars, net } = this.h, brz = S.v * S.v / 0.9 + 350, P = []; for (const p of I.path || []) { if (p.d0 > 2600) break; for (const g of cars.groups) for (const m of g.m) if (m.e === p.e) { const d = p.d0 + (m.s - p.from) * p.sign; if (d > Math.max(500, brz) && d < 2600 && d <= p.d0 + p.len) P.push({ g, m, d }); } }
    const q = P.sort((a, b) => a.d - b.d)[0]; if (!q || Math.hypot(q.g.x - this.h.center.x, q.g.z - this.h.center.z) > 2100) return false; this.u = { typ: 'auto', od: this.T, x: q.m.x, z: q.m.z, m: { e: q.m.e, s: q.m.s, x: q.m.x, z: q.m.z }, d: q.d, stoji: 0 };
    this.h.radio('Dispečer', `Pozor! Na priecestí ${dl(q.d)} pred vami uviazlo auto. Okamžite zastavte pred ním!`); this.h.snd.beep(1100, 0.2); setTimeout(() => this.h.snd.beep(1100, 0.2), 280); void net; this.kresli(); return true;
  }
  /** chodec so slúchadlami kráča po trati, na húkačku odskočí */
  chodec() {
    const { S, I, net, world } = this.h, D = Math.max(260, Math.min(800, Math.abs(S.v) * 24)), p = (I.path || []).find((q) => D >= q.d0 && D < q.d0 + q.len - 45); if (!p) return false; const s = p.from + (D - p.d0) * p.sign, E = net.edges[p.e], a = net.at(p.e, s), y = net.y(p.e, s); if (E.tu && E.tu.some((q) => s > q[0] - 60 && s < q[1] + 60)) return false;
    if (net.stations.some((q) => Math.hypot(q.x - a.x, q.z - a.z) < 500)) return false; const zem = this.h.ces.zem(a.x + a.tz * 5, a.z - a.tx * 5, y), z2 = this.h.ces.zem(a.x - a.tz * 5, a.z + a.tx * 5, y); if (Math.max(Math.abs(zem - y), Math.abs(z2 - y)) > 2.2 || (world.land && world.land.mosty && world.land.mosty.pri(a.x, a.z).length)) return false; // nie na moste ani v hlbokom záreze
    const c = new Clen({ scene: this.h.scene, ces: this.h.ces }, this.mat, { hore: 0xd2622a, dole: 0x2b3440, ciapka: 0x23272b, uniforma: 0 }), t = net.at(p.e, Math.max(0, Math.min(E.len, s + p.sign * 40))); c.na(a.x, a.z, y); c.a = Math.atan2(-(t.x - a.x), -(t.z - a.z)); c.chod(t.x, t.z, 1.1).cakaj(999); this.u = { typ: 'clovek', od: this.T, p: c, tx: a.tx, tz: a.tz, d: D }; this.kresli(); return true;
  }
  /** odskočí na stranu ďalej od ostatných koľají */
  odskoc(rychlo) { const u = this.u, p = u.p, { net } = this.h, b = [1, -1].map((k) => [p.x + u.tz * 5.5 * k, p.z - u.tx * 5.5 * k]).sort((a, c) => net.near(...c, 12) - net.near(...a, 12))[0]; u.bezi = this.T; p.zrus().chod(b[0], b[1], rychlo ? 5 : 3.6).cakaj(5, 'mava', Math.atan2(-(p.x - b[0]), -(p.z - b[1]))).chod(b[0] + (b[0] - p.x) * 3, b[1] + (b[1] - p.z) * 3, 1.4).zmiz(); }
  krokU(dt) {
    const u = this.u, { S, cars, center, loko } = this.h, v = Math.abs(S.v); if (u.typ === 'auto') {
      const D = Math.hypot(u.x - loko.x, u.z - loko.z); u.min = Math.min(u.min ?? 1e9, D); if (!u.c && !u.ide && Math.hypot(u.x - center.x, u.z - center.z) < 930) { const g = cars.groups.find((q) => q.m.some((m) => m.e === u.m.e && Math.abs(m.s - u.m.s) < 1)); u.c = g ? cars.uviazni(g, u.m, center) : null; if (!u.c && (u.sk = (u.sk || 0) + dt) > 3) return this.koniecU('Auto sa medzitým rozbehlo, priecestie je voľné.'); }
      if (u.c && u.c.dead) return this.koniecU('Auto sa medzitým rozbehlo, priecestie je voľné.');
      if (v < 0.5) u.stoji += dt; if (!u.ide && ((u.stoji > 9 && (u.c || D > 930)) || this.T - u.od > 240)) { const ok = u.stoji > 9; if (u.c) u.c.stuck = 0; u.ide = 1; this.h.radio('Dispečer', ok ? 'Okoloidúci auto odtlačili a priecestie je voľné. Výborná reakcia, môžete ísť ďalej.' : 'Auto z priecestia odišlo, môžete ísť ďalej.'); this.koniecU(ok ? 'Zastavil si včas, nikomu sa nič nestalo.' : 'Priecestie je voľné.'); if (ok) this.odmena(); return; }
      if (u.min < 60 && D > u.min + 80) return this.koniecU();
    } else {
      const p = u.p, D = Math.hypot(p.x - loko.x, p.z - loko.z), t = D / Math.max(0.5, v); p.krok(dt, this.T); u.D = D; if (!u.bezi) { if (this.h.huka() && D < 650) { u.hukal = 1; this.odskoc(false); } else if (t < 3 && v > 1) this.odskoc(true); /* pred vlakom ustúpi vždy, trúbenie ho len varuje skôr */ else if (v < 0.3 && this.T - u.od > 6 && (u.st = (u.st || 0) + dt) > 4) { u.stal = 1; this.odskoc(false); } else if (this.T - u.od > 150) this.odskoc(false); }
      else if (p.hotovy || D > 900) return this.koniecU(u.hukal ? 'Chodec počul húkačku a odskočil. Dobrá reakcia.' : u.stal ? 'Zastavil si a chodec odišiel z trate.' : 'Chodec odskočil v poslednej chvíli. Nabudúce skôr zatrúb.'); if (!u.bezi && (u.min = Math.min(u.min ?? 1e9, D)) < D - 60) this.koniecU();
    }
  }
  async odmena() { const v = this.vys; try { await this.z; const r = await this.h.api({ akcia: 'udalost', typ: 'uviaznute' }); if (v) { v.odm = `+${r.peniaze} €, +${r.xp} XP, +${r.body} bodov`; v.t = this.T + 9; } if (r.profil) this.h.profil(r.profil); this.kresli(); } catch (e) { void e; } }

  // ---------------------------------------------------------------- nehody ostatných hráčov
  /** pre server: [dĺžka, šírka, druh, natočenie, model auta, farba, semeno, tvar vraku 4×], kým na mieste pracujú tímy */
  poloha() { const n = this.n; if (!n || n.faza !== 'zasah') return null; const r = this.h.net.raw; return [+(r.lon + n.x / r.kx).toFixed(6), +(r.lat - n.z / r.ky).toFixed(6), DRUHY_N.indexOf(n.co), +((n.c ? n.c.a : n.a || 0) % 6.2832).toFixed(2), ...(n.c && n.c.vrk ? [n.c.k, n.c.c, Math.abs((n.c.h || 1) % 9973), ...n.c.vrk.U.map((q) => +q.toFixed(2))] : [])]; }
  ini(dt) {
    const on = this.h.online(), { net, center, S, cars } = this.h, je = new Set(); if (on && S.run) for (const q of on.hraci) {
      const p = q.d && q.d.neh; if (!p || q.id === on.cfg.id || on.vek(q) > 25) continue; const X = net.X(p[0] * 1e7), Z = net.Z(p[1] * 1e7); if (Math.hypot(X - center.x, Z - center.z) > 900) continue; je.add(q.id); if (this.cudzie.has(q.id)) continue; const y = this.h.ces.zem(X, Z, net.yNear(X, Z, 60) ?? center.y), k = { plan: [], tymy: [] }, d = this.bod(X, y, Z, p[3], 1.2), auto = p[2] < 5; this.cudzie.set(q.id, k);
      if (auto && !cars.cars.some((c) => c.zr && Math.hypot(c.x - X, c.z - Z) < 12)) { const c = { k: p[4] ?? ({ 1: 4, 2: 3, 3: 11, 4: 12 }[p[2]] || 0), h: p[6] || 1, x: X, y: y + 0.02, z: Z, a: p[3], r: 0, p: 0, v: 0, c: p[5] ?? 0x8a9096, nc: 0xe9eaec, zr: { stoji: 1, t: 0, vx: 0, vy: 0, vz: 0, drz: 1 } }; cars.cars.push(c); if (p.length > 10) this.h.vraky().zo(c, p.slice(7, 11)); k.c = c; }
      this.tim(k, 'zachranka', 'lekar', { ...d, z: -2.6 }, 0.5); this.tim(k, 'policia', 'hliadka', { ...d, z: 5 }, 2); if (auto) this.tim(k, 'hasici', 'vrak', d, 4);
    }
    for (const [id, k] of this.cudzie) { this.casovac(k); for (const z of k.tymy) z.krok(dt); if (!je.has(id)) { if (!k.von) { k.von = 1; this.odvolaj(k); for (const z of k.tymy) z.odidi(false); if (k.c) { k.c.zr.drz = 0; k.c.zr.t = 240; } } if (k.tymy.every((z) => !z.G)) this.cudzie.delete(id); } }
  }
  /** kto ešte nedorazil, vypne majáky a ide ďalej */
  odvolaj(k) { k.plan = []; k.von = 1; for (const c of k.autaV || []) { c.ciel = null; c.maj = c.vyj = 0; c.us = 0; } k.autaV = []; }
  casovac(k) { for (const q of k.plan.slice()) if (this.T >= q.t) { q.hot = 1; q.f(); } k.plan = k.plan.filter((q) => !q.hot); }

  krok(dt) {
    this.T += dt; if (this.h.S.run && !this.h.S.havaria) { this.krokAi(dt); this.krokOdt(dt); if ((this.tV = (this.tV || 0) - dt) <= 0) { this.tV = 0.8; this.stojVlaky(); } } else { this.koniecAi(); this.zrusOdt(); } const { S, loko } = this.h, v = Math.abs(S.v); if (this.h.huka()) this.tH = this.T; if (!S.run || S.sleduj || S.havaria) { if (this.n || this.u || this.vys || this.tymy.length) { this.vys = null; this.reset(); } this.ini(dt); return; } this.ini(dt); for (const z of this.tymy) z.krok(dt); this.tymy = this.tymy.filter((z) => z.G); if (this.n && this.n.kam) this.n.kam.tymy = this.tymy;
    if (this.vys && this.T > this.vys.t) { this.vys = null; this.kresli(); } const n = this.n; if (this.u) this.krokU(dt);
    if (!n) { if (v > 6) this.jazda += dt; if (this.jazda > this.dal && !this.u && !this.vys) { if (this.h.zap() && !this.h.udal.bezi && (Math.random() < 0.6 ? this.uviaznute() || this.chodec() : this.chodec() || this.uviaznute())) { if (this.u.typ === 'auto') this.z = this.h.api({ akcia: 'udalostzac', typ: 'uviaznute', st: -1 }).catch(() => {}); } else this.dal = this.jazda + 12; } if (this.u && (this.tK = (this.tK || 0) - dt) <= 0) { this.tK = 0.4; this.kresli(); } return; }
    if (n.faza === 'zastav' && this.h.nasl().drzi) { n.faza = 'zasah'; this.plan(); } if (n.kam) this.casovac(n.kam); if (!this.h.nasl().bezi) this.hotovo();
  }
  kresli() {
    const n = this.n, u = this.u, w = this.vys, e = this.h.esc, E = this.el; E.hidden = !!n || !(u || w); let H = '', s = ''; if (n) return;
    if (u) { s = 'pyta'; if (u.typ === 'auto') H = `<div class="hl"><b>Auto na priecestí</b><span>${dl(Math.hypot(u.x - this.h.loko.x, u.z - this.h.loko.z))}</span></div><p>${Math.abs(this.h.S.v) < 0.5 ? 'Stojíš. Ľudia auto odtláčajú, chvíľu počkaj.' : 'Uviazlo na koľajach. Zastav pred ním.'}</p>`; else H = `<div class="hl"><b>Chodec na trati</b><span>${dl(u.D ?? u.d)}</span></div><p>${u.bezi ? 'Uhýba z trate.' : 'Má slúchadlá a nevidí ťa. Zatrúb!'}</p>`; }
    else if (w) { s = 'ok'; H = `<div class="hl"><b>${w.n}</b></div><p>${e(w.text)}</p>${w.odm ? `<p class="odm2">${e(w.odm)}</p>` : ''}`; }
    if (s !== E.dataset.s) E.dataset.s = s; if (H !== this.H) { this.H = H; E.innerHTML = H; }
  }
}
