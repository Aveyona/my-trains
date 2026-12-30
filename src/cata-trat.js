// Pracovná čata na trati: robotníci robia jednu z prác v src/cata-druhy.js (podvaly, trolej, zváranie, sneh…), stráž pred nimi pozoruje vlaky. Rušňovodič spomalí a zahúka,
// stráž zatrúbi a všetci ustúpia. Na koľaji nikdy nikto neostane, ani keď rušňovodič nespomalí.
// Kde, kedy a čo sa robí, vychádza z čísla koľaje a zo spoločného času (plan-aut.js), preto čatu všetci hráči vidia rovnako, aj v ľahkej misii a pri pozeraní cudzieho vlaku.
// Výstraha, hodnotenie a odmena patria len tomu, komu práve môžu nastať (zap).
import * as THREE from 'three';
import { odev, spolu } from './odev.js';
import { DRUHY, poradie, paca, lopata, kosa, roh } from './cata-druhy.js';
import { Builder } from './build.js';
import { Clen, POZY, dorobPostavy } from './clen.js';
import { efekty } from './efekty.js';
import { nah, cislo } from './plan-aut.js';

const mat = new THREE.MeshLambertMaterial({ vertexColors: true }), ORANZ = 0xff6a12;
const prilba = odev, SLOT = 2700, KUS = 700, SANCA = 0.07, VIDI = 1500; // s, ako dlho čata robí na jednom mieste; m koľaje na jedno možné miesto; pravdepodobnosť na km koľaje; m

export class CataTrat {
  /** h = { app, S, I, scene, net, world, land, ces, snd, esc, celo(smer), center, radio(kto, text), huka(), prsi(), hod(), stanice(), zap(), api() → funkcia alebo null, cas() = spoločný čas v s, pokryv(y) → či je v tej výške sneh, profil(p), toast } */
  constructor(h) { this.h = h; this.T = 0; this.dal = 120; this.m = null; this.vm = new Map(); this.bolo = new Set(); this.prve = 1; this.tM = 0; const E = (this.el = document.createElement('div')); E.className = 'mt-ud mt-cata'; E.hidden = true; E.setAttribute('role', 'status'); h.app.append(E); }
  /** hráč má práve pred sebou čatu, o ktorej vie: iné udalosti počkajú */
  get bezi() { const m = this.m; return !!(m && m.akt && !(m.pres && this.T - m.tP > 12)); }
  reset() { this.zrus(); this.vm.clear(); this.prve = 1; this.tM = 0; this.el.hidden = true; this.H = ''; }
  zrus() { const m = this.m; if (!m) return; for (const q of m.C) q.c.zahod(); this.h.scene.remove(m.G); m.G.traverse((o) => o.geometry && o.geometry.dispose()); this.m = null; this.do = this.T + 9; }
  /** čata na i-tom kuse hrany e v čase t: { id, k, … } | null = nie je | undefined = okolie ešte nie je načítané. Nesmie závisieť od hráča ani od jeho vlaku. */
  plan(e, i, n, t) {
    const { net } = this.h, E = net.edges[e], L = E.len / n, h0 = cislo(e, i, 811), sl = Math.floor(t / SLOT + nah(h0, 1)), id = cislo(h0, sl); if (nah(id, 2) > (this.cast ?? L / 1000 * SANCA)) return null;
    const y = net.y(e, (i + 0.5) * L); let w = 3; for (const k of poradie(this.h.pokryv && this.h.pokryv(y), '', () => nah(id, w++))) { const m = this.miesto(DRUHY[k].miesto, e, i * L, L, id); if (m === undefined) return m; if (m) return { ...m, id, sl, h0, k, V: DRUHY[k].v }; } return null;
  }
  /** miesto mimo tunela, mosta, priecestia a stanice na kuse hrany e od metra s0, dlhom L; pri = stoziar alebo znak: presne pri trolejovom stožiari alebo návestidle */
  miesto(pri, e, s0, L, id) {
    const { net, world, ces, land } = this.h, E = net.edges[e], kde = [];
    if (pri === 'znak') for (const z of world.navest.get(e) || []) { if (!z.dwarf && z.s >= s0 && z.s < s0 + L) kde.push({ s: z.s, X: z.x - z.fz * z.o, Z: z.z + z.fx * z.o }); }
    if (pri === 'stoziar' && !E.el) return null;
    if (pri !== 'znak') for (let j = 0; j < 9; j++) kde.push({ s: s0 + L * ((j + nah(id, 40)) * 0.618034 % 1) });
    for (const q of kde) {
      if (q.s < 45 || q.s > E.len - 45) continue; const v = (l, m) => (l || []).some((x) => q.s > x[0] - m && q.s < x[1] + m); if (v(E.tu, 90) || v(E.br, 60)) continue; let a = net.at(e, q.s, {}); const y = net.y(e, q.s); if (world.crossings.some((x) => Math.hypot(x.x - a.x, x.z - a.z) < 90) || this.h.stanice().some((x) => Math.hypot(x.x - a.x, x.z - a.z) < (pri === 'znak' ? 380 : 550))) continue;
      if (land && !land.at(a.x, a.z)) return undefined; if (pri === 'stoziar') { const T = (world.stlpy || []).map((w) => ({ w, u: (w.x - a.x) * a.tx + (w.z - a.z) * a.tz, o: Math.abs((w.x - a.x) * -a.tz + (w.z - a.z) * a.tx) })).filter(({ w, u, o }) => Math.abs(u) < 90 && o < 9 && Math.abs(w.y - y) < 4); if (!T.length) return undefined; const t = T.filter(({ w, u, o }) => !w.br && Math.abs(u) < 60 && o > 2 && o < 4.2 && Math.abs(w.y - y) < 2).sort((x, z) => Math.abs(x.u) - Math.abs(z.u))[0]; if (!t) continue; q.s += t.u; q.X = t.w.x; q.Z = t.w.z; if (q.s < 45 || q.s > E.len - 45) continue; a = net.at(e, q.s, {}); }
      const k = (g) => { let n = 9; for (const o of [3.5, 5, 7]) { const x = a.x - a.tz * o * g, z = a.z + a.tx * o * g; n = Math.min(n, net.near(x, z, 9, e), 6 - Math.min(6, Math.abs(ces.zem(x, z, y) - y + 0.5) * 2.2)); } return n; }; let g = nah(id, 41) < 0.5 ? 1 : -1, kraj = 3; if (k(g) < 2.4) g = -g; if (q.X !== undefined) { const o = (q.X - a.x) * -a.tz + (q.Z - a.z) * a.tx; g = o > 0 ? 1 : -1; kraj = Math.abs(o); if (kraj < 1.8 || kraj > 4.4) continue; } if (k(g) < 2.4) continue; return { e, s: q.s, sm: nah(id, 42) < 0.5 ? 1 : -1, a, y, g, d: 0, kraj };
    } return null;
  }
  /** najbližšia čata v okolí hráča; pred očami sa zjaví len hneď po načítaní miesta */
  hladaj() {
    const { h } = this, { net, center } = h, H = h.hod(); if (!net.raw || H < 6 || H > 18.5 || h.prsi()) return; const t = h.cas(); if (this.gen !== net.gen) { this.gen = net.gen; this.vm.clear(); this.prve = 1; } if (this.prve === 1) this.prve = this.T + 12; const prve = this.T < this.prve; let naj = null, D = VIDI;
    for (let e = 0; e < net.edges.length; e++) {
      const E = net.edges[e]; if (!E || E.len < 90) continue; let U = this.vm.get(e); if (!U) { const n = Math.max(1, Math.round(E.len / KUS)); U = Array.from({ length: n }, (_, i) => { const p = net.at(e, (i + 0.5) * E.len / n, {}); return { x: p.x, z: p.z, h0: cislo(e, i, 811), sl: NaN, m: null }; }); this.vm.set(e, U); }
      for (let i = 0; i < U.length; i++) { const u = U[i]; if (Math.abs(u.x - center.x) > VIDI + KUS || Math.abs(u.z - center.z) > VIDI + KUS) continue; const sl = Math.floor(t / SLOT + nah(u.h0, 1)); if (u.sl !== sl) { u.m = this.plan(e, i, U.length, t); if (u.m !== undefined) u.sl = sl; } const m = u.m; if (!m) continue; const d = Math.hypot(m.a.x - center.x, m.a.z - center.z); if (d < D && (d > 350 || prve)) { D = d; naj = m; } }
    } return naj && { ...naj };
  }
  /** svet: u pozdĺž trate v smere jazdy, o na stranu čaty */
  W(m, u, o) { const { a, sm, g } = m; return [a.x + a.tx * u * sm - a.tz * o * g, a.z + a.tz * u * sm + a.tx * o * g]; }
  zacni(m) {
    const { scene, ces } = this.h, D = DRUHY[m.k], G = (m.G = new THREE.Group()), b = new Builder(), Y = (x, z) => Math.max(m.y - 1.7, Math.min(m.y - 0.15, ces.zem(x, z, m.y))); m.C = []; m.stav = 'praca'; m.od = this.T; m.huk = 0; m.vmax = 0; const zem = (x, z) => (this.h.net.near(x, z, 3) < 1.7 ? m.y - 0.16 : Y(x, z)), os = (o) => (o === 'kraj' ? m.kraj : o);
    const daj = (d) => { const p = prilba(d.vz ? 0xf4f4ee : d.prilba || 0xf2d022), c = new Clen({ scene, ces: { zem } }, mat, { hore: ORANZ, dole: 0x2c3a52, ciapka: 0, uniforma: 0, vlasy: [0x3a2618, 0x1d1713, 0x9a958c][m.C.length % 3] }, { doplnky: d.tvar ? spolu(p, d.tvar) : p, nastroj: d.nastroj, neskor: 1 }), q = { ...d, c, o: os(d.o), na: d.na && d.na.map(os) }, [x, z] = this.W(m, q.u, q.o); c.na(x, z, m.y); m.C.push(q); if (q.vys) { c.strecha = 1; q.h = q.vys; } this.praca(m, q); c.a = c.U[c.U.length - 1].a; return q; };
    for (const d of D.L) daj(d); m.straz = daj({ u: -38, o: 3.1, u2: -38, o2: 3.6, poza: 'straz', nastroj: roh, vz: 1 });
    const B = (u, o, h) => { const [x, z] = this.W(m, u, o); return [x - m.a.x, zem(x, z) - m.y + h, z - m.a.z]; }, kus = (u, o, h, w, v, l, c) => { const P = B(u, o, h); b.box(P[0], P[1], P[2], w, v, l, c, Math.atan2(m.a.tx, m.a.tz)); }; D.veci({ b, B, kus, m, sneh: !!(this.h.pokryv && this.h.pokryv(m.y)) });
    for (const [u, c] of [[-120, 0xf4f4ee], [120, 0xf4f4ee]]) { const [x, z] = this.W(m, u, 2.9), y = Y(x, z) - m.y, X = x - m.a.x, Z = z - m.a.z, dx = m.a.tx * m.sm * 0.02, dz = m.a.tz * m.sm * 0.02; b.rod([X, y - 0.2, Z], [X, y + 2.1, Z], 0.03, 0xd8d8d2, 7).rod([X - dx, y + 2.15, Z - dz], [X + dx, y + 2.15, Z + dz], 0.36, c, 22).rod([X - dx * 1.4, y + 2.15, Z - dz * 1.4], [X + dx * 1.4, y + 2.15, Z + dz * 1.4], 0.28, ORANZ, 22); }
    b.rod(B(-9.5, 3.6, 0), B(-9.5, 3.6, 0.95), 0.03, 0x3a3d40, 7); /* výstražné svetlo na stojane */ const o = new THREE.Mesh(b.build(), mat); o.castShadow = o.receiveShadow = true; G.add(o); G.position.set(m.a.x, m.y, m.a.z); this.maj = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 7), new THREE.MeshBasicMaterial({ color: 0xffa11a, fog: false })); const M = B(-9.5, 3.6, 1.05); this.maj.position.set(...M); G.add(this.maj); scene.add(G); this.m = m;
  }
  /** čata je na ceste hráča a môže jej venovať pozornosť: výstraha, hodnotenie a odmena */
  vystraha(m) {
    m.akt = 1; m.huk = 0; m.vmax = 0; this.bolo.add(m.id); this.do = 0; this.H = ''; this.h.radio('Dispečer', `Pozor, o ${(Math.round(m.d / 100) / 10).toFixed(1).replace('.', ',')} km pracuje pri koľaji čata, ${DRUHY[m.k].co}. Spomaľte na ${m.V} km/h a zahúkajte.`); const api = this.h.api(); if (api) this.z = api({ akcia: 'udalostzac', typ: 'cata', st: -1 }).then(() => 1).catch(() => 0); else this.z = null;
  }
  praca(m, q) { const [X, Z] = q.vz ? this.W(m, q.u - 9, 0) : q.na ? this.W(m, ...q.na) : this.W(m, q.u + (q.o < 0.6 ? 0.6 : 0), q.o < 0.6 ? 1.2 : 0), [x, z] = this.W(m, q.vys ? q.pata : q.u, q.o), a = Math.atan2(-(X - x), -(Z - z)); q.dolu = 0; if (q.vys) q.c.zrus().chod(x, z, 1.3).cakaj(0.6, 'volny', a).robi(() => { q.lez = 1; }).cakaj(1e6, q.poza, a); else q.c.zrus().chod(x, z, 1.3).cakaj(1e6, q.poza, a); if (q.h) q.c.U.splice(0, 3); }
  /** výstup a zostup po rebríku: h = výška chodidiel nad zemou */
  rebrik(m, q, dt) { const c = q.c, ide = (d) => { q.h = Math.max(0, Math.min(q.vys, (q.h || 0) + d * dt)); const [x, z] = this.W(m, q.pata + (q.u - q.pata) * q.h / q.vys, q.o); c.x = x; c.z = z; }; if (q.dolu) { ide(-1.5); if (!q.h) { q.dolu = q.lez = 0; const f = q.potom; q.potom = 0; if (f) f(); } } else if (q.lez) ide(0.8); c.strecha = q.h > 0 ? 1 : 0; if (q.h > 0) { const [x, z] = this.W(m, q.pata, q.o); c.y = c.h.ces.zem(x, z, m.y) + q.h; } }
  ustup(m) { m.stav = 'ustup'; m.tU = this.T; m.C.forEach((q, i) => { const [x, z] = this.W(m, q.u2, q.o2), [X, Z] = this.W(m, q.u2 - 14, 0), a = Math.atan2(-(X - x), -(Z - z)), f = () => q.c.zrus().cakaj(0.25 + i * 0.25).chod(x, z, 2.6).cakaj(1e6, i % 2 ? 'volny' : 'mava', a); if (q.vz) q.c.zrus().cakaj(3.2, 'trubi', a).chod(x, z, 1.4).cakaj(1e6, 'mava', a); else if (q.h > 0) { q.dolu = 1; q.potom = f; q.c.zrus().cakaj(1e6, 'nesie', q.c.a); } else { q.lez = 0; f(); } }); this.trub(3); }
  /** trúbka stráže, čím ďalej, tým tichšia */
  trub(n) { const { snd, center } = this.h, m = this.m; for (let i = 0; i < n; i++) setTimeout(() => { if (this.m !== m) return; const [x, z] = this.W(m, -38, 3), d = Math.hypot(x - center.x, z - center.z); if (d < 600) snd.beep(466, 0.55, 0.06 / (1 + (d / 120) ** 1.5), 'okolie'); }, i * 800); }
  /** vzdialenosť čela vlaku od čaty, za ňou záporná */
  kolko(m) { const { net, celo, center } = this.h; for (const q of net.ahead(celo(1).l, 1, 2600)) if (q.e === m.e && (m.s - q.from) * q.sign >= 0) return q.d0 + Math.abs(m.s - q.from); return -Math.hypot(m.a.x - center.x, m.a.z - center.z); }
  krok(dt) {
    this.T += dt; if (this.m) dorobPostavy(); const { S, h } = { S: this.h.S, h: this.h }, v = Math.abs(S.v); const vlastny = S.run && !S.sleduj && !S.havaria; if (!S.run && !S.sleduj) { if (this.m) this.reset(); return; } if (this.do && this.T > this.do && !this.bezi) { this.do = 0; this.el.hidden = true; }
    const m = this.m; if (!m) { if ((this.tM -= dt) <= 0) { this.tM = 1.3; const n = this.hladaj(); if (n) this.zacni(n); } return; }
    if ((this.tD = (this.tD || 0) - dt) <= 0) { this.tD = 0.2; const d = this.kolko(m), pr = m.d; m.d = d; if (vlastny && !m.akt && !m.pres && d > Math.max(500, v * v / 0.7 + 250) && this.T > this.dal && !this.bolo.has(m.id) && h.zap()) this.vystraha(m); if (vlastny && h.huka() && d > 0 && d < 750) m.huk = 1; const L = (r) => h.vlaky().some((p) => Math.hypot(p.x - m.a.x, p.z - m.a.z) < r); if (m.stav === 'praca' && ((d > 0 && ((m.huk && d < 750) || d < Math.max(230, v * 12))) || L(300))) this.ustup(m); /* ustúpia pred každým vlakom, aj cudzím */ if (d > -60 && d < 45) m.vmax = Math.max(m.vmax, v * 3.6); if (m.akt && d < 0 && pr >= 0 && !m.pres) { m.pres = 1; m.vmax = Math.max(m.vmax, v * 3.6); } if (m.pres === 1 && d < -40) this.presiel(m); if (m.stav === 'ustup' && this.T - m.tU > 14 && (m.pres === 2 || !m.akt || (!m.huk && d > 400)) && !L(330)) { m.huk = m.akt && !m.pres ? m.huk : 0; m.stav = 'praca'; for (const q of m.C) this.praca(m, q); } const D = Math.hypot(m.a.x - h.center.x, m.a.z - h.center.z); if (D > VIDI + 200 || (D > 430 && !this.bezi && Math.floor(h.cas() / SLOT + nah(m.h0, 1)) !== m.sl)) return this.zrus(); { const vi = D < 900; if (m.G.visible !== vi) { m.G.visible = vi; for (const q of m.C) q.c.g.visible = vi; } } if (m.akt && d < 0 && !m.pres) { /* vlak odbočil inam */ m.pres = 2; m.tP = this.T; this.el.hidden = true; } this.kresli(); }
    const bl = Math.hypot(m.a.x - h.center.x, m.a.z - h.center.z) < 420; if (!bl) return; for (const q of m.C) { if (q.vys) this.rebrik(m, q, dt); q.c.krok(dt, this.T); } this.maj.visible = this.T * 1.6 % 1 < 0.45; const ef = DRUHY[m.k].ef; if (m.stav === 'praca' && ef) { const E = efekty(h.scene); for (const q of m.C) if (!q.vz && !q.ticho && q.c.akt === q.poza) { const c = q.c, x = c.x - Math.sin(c.a) * 0.85, z = c.z - Math.cos(c.a) * 0.85, y = c.y, o = Math.sin(this.T * 0.9 + q.u) > 0.6; if (ef === 'piliny') E.daj(ef, [x, y + 0.4, z], [0, 0.9, 0], 9 * dt, 1.4, 0.15); else if (ef === 'iskry') { if (Math.sin(this.T * 0.7) > -0.5) { E.daj(ef, [x, y + 0.28, z], [0, 1.5, 0], 70 * dt, 1.1, 0.04); E.daj('biely', [x, y + 0.4, z], [0, 0.5, 0], 2.5 * dt, 0.15, 0.05); } } else if (ef === 'strk') { if (q.poza === 'stroj') E.daj(ef, [x, y + 0.08, z], [0, 0.6, 0], 9 * dt, 0.35, 0.1); } else if (ef === 'sneh') { if (Math.sin(this.T * 2.2 + c.f) > 0.75) E.daj(ef, [x, y + 0.5, z], [-m.a.tz * m.g * 2.2, 1.9, m.a.tx * m.g * 2.2], 30 * dt, 0.35, 0.12); } else if (o) E.daj('prach', [x, y + 0.1, z], [0, 0.35, 0], 5 * dt, 0.4, 0.15); } }
  }
  async presiel(m) {
    m.pres = 2; m.tP = this.T; this.dal = this.T + 600; const h = this.h, pom = m.vmax <= m.V + 4, ok = pom && m.huk; m.vys = ok ? 'Spomalil si a zahúkal, čata mala dosť času ustúpiť. Výborne.' : !pom && !m.huk ? 'Prešiel si rýchlo a bez húkania. Čata ustúpila len vďaka stráži.' : !pom ? `Okolo čaty sa jazdí najviac ${m.V} km/h, išiel si ${Math.round(m.vmax)}.` : 'Spomalil si, ale nezahúkal. Nabudúce daj čate vedieť.'; m.ok = ok; this.kresli(1); if (ok) h.radio('Vedúci čaty', 'Ďakujeme, šťastnú cestu.'); else h.radio('Vedúci čaty', 'Kolega, nabudúce opatrnejšie, máme tu ľudí.');
    if (ok && this.z) { const api = h.api(); if (api && (await this.z)) try { const r = await api({ akcia: 'udalost', typ: 'cata' }); m.odm = `+${r.peniaze} €, +${r.xp} XP, +${r.body} bodov`; if (r.profil) h.profil(r.profil); } catch (e) { void e; } if (this.m === m) this.kresli(1); } setTimeout(() => { if (this.m === m) this.el.hidden = true; m.skry = 1; }, 9000);
  }
  kresli() { const m = this.m, E = this.el; if (!m || !m.akt || m.skry) return; if (m.pres && !m.vys) return; const d = m.d, H = m.vys ? `<div class="hl"><b>Pracovná čata</b></div><p>${m.vys}</p>${m.odm ? `<p class="odm2">${m.odm}</p>` : ''}` : `<div class="hl"><b>${DRUHY[m.k].n}</b><span>${d >= 1000 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : Math.max(0, Math.round(d / 10) * 10) + ' m'}</span></div><p>${Math.abs(this.h.S.v) * 3.6 > m.V + 4 ? `Spomaľ na ${m.V} km/h.` : 'Rýchlosť je v poriadku.'} ${m.huk ? 'Čata o tebe vie a ustupuje.' : d < 750 ? 'Zahúkaj.' : 'Keď budeš bližšie, zahúkaj.'}</p>`; E.dataset.s = m.vys ? (m.ok ? 'ok' : 'zle') : 'pyta'; E.hidden = false; if (H !== this.H) { this.H = H; E.innerHTML = H; } }
}
// pre prehľad modelov v administrácii (katalog.js)
export { prilba, paca, lopata, kosa, roh };
