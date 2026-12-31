// Kamene na koľaji pri zastávke Letanovce, nikde inde. Rušňovodič ich má zbadať alebo o nich počuť vo vysielačke, zastaviť pred nimi a privolať servis trate. Kto nezastaví, má poškodený podvozok.
// Či kamene ležia a kde, vychádza zo spoločného času (plan-aut.js), preto ich všetci hráči vidia rovnako. Keď ich servis odprace alebo ich vlak odhodí, zapíše sa to na server a zmiznú všetkým.
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { nah, cislo } from './plan-aut.js';
import { Praca } from './praca.js';
import { kamen } from './trat-ulohy.js';

/** dĺžka jedného okna v s, šanca na kamene v okne, práca servisu a jeho príchod v s, z akej diaľky sa dá servis privolať v m */
export const SLOT = 3600, SANCA = 0.12, PRACA = 45, PRICHOD = 10, ZDIALKY = 700;
/** možné miesta [dĺžka, šírka]: rovná trať mimo mosta, priecestia a stanice, 700 až 1 700 m od zastávky */
export const MIESTA = [[20.44661, 48.97794], [20.44447, 48.97906], [20.44234, 48.98018], [20.44127, 48.98074], [20.46679, 48.96791]];
const VIDI = 1500, RADIO = 3000, mat = new THREE.MeshLambertMaterial({ vertexColors: true });
/** okno v čase t (s): { sl, i = číslo miesta } alebo null, keď je trať voľná; u každého hráča rovnaké */
export const okno = (t, sanca = SANCA) => { const sl = Math.floor(t / SLOT), h = cislo(sl, 7193); return nah(h, 1) < sanca ? { sl, i: Math.floor(nah(h, 2) * MIESTA.length) } : null; };
/** koľko metrov treba na pokojné zastavenie z rýchlosti v (m/s) */
export const treba = (v) => v * v / 0.7 + 250;
const dl = (d) => (d >= 950 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : Math.max(0, Math.round(d / 10) * 10) + ' m');

export class KameneLetanovce {
  /** h = { app, S, scene, net, world, land, snd, celo(smer), center, vlaky() → polohy cudzích vozidiel, predo() → vzdialenosť vlaku vpredu, radio(kto, text), toast, cas(), lahka(), zap(), naraz(v) = poškodenie a porucha podvozka, posun() = zdržanie sa neráta, api() → funkcia alebo null } */
  constructor(h) {
    this.h = h; this.T = 0; this.tH = 0; this.m = null; this.hot = -1; this.cast = SANCA; const E = (this.el = document.createElement('div')); E.className = 'mt-ud mt-kam'; E.dataset.d = 'chyba'; E.hidden = true; E.setAttribute('role', 'status'); h.app.append(E);
    E.addEventListener('click', (e) => { const b = e.target.closest('[data-k]'); if (b) { b.blur(); this.zavolaj(); } });
  }
  /** kamene sú pred vlakom hráča a treba ich vyriešiť */
  get bezi() { return !!(this.m && this.m.akt && !this.m.von); }
  get mozeVolat() { const m = this.m; return !!(this.bezi && m.faza === 'cesta' && m.d > 0 && m.d <= ZDIALKY && Math.abs(this.h.S.v) < 0.05); }
  reset() { this.zrus(); this.el.hidden = true; this.H = ''; }
  zrus() { const m = this.m; if (!m) return; if (m.P) m.P.skry(); this.h.scene.remove(m.G); m.G.traverse((o) => o.geometry && o.geometry.dispose()); this.m = null; this.el.hidden = true; this.H = ''; }
  /** iný hráč už kamene vyriešil */
  zoServera(sl) { if (!sl || sl <= this.hot) return; this.hot = sl; const m = this.m; if (!m || m.von || m.sl !== sl) return; if (m.akt) this.h.radio('Dispečer', 'Kamene pri Letanovciach už servis trate odpratal, trať je voľná.'); this.volno(''); }
  /** koľaje na mieste i: [{ e, s, a, y, k = strana von od druhej koľaje }] */
  kolaje(i) {
    const { net } = this.h, r = net.raw, x = (MIESTA[i][0] - r.lon) * r.kx, z = (r.lat - MIESTA[i][1]) * r.ky, L = []; if (Math.hypot(x - this.h.center.x, z - this.h.center.z) > RADIO + 1200) return null;
    for (const E of net.list) { let D = 9, naj = 0; const p = {}, n = Math.ceil(E.len / 100); let blizko = 0; for (let j = 0; j <= n; j++) { net.at(E.i, E.len * j / n, p); if (Math.hypot(p.x - x, p.z - z) < 110) { blizko = 1; for (let s = Math.max(0, E.len * j / n - 60); s <= Math.min(E.len, E.len * j / n + 60); s += 2) { net.at(E.i, s, p); const d = Math.hypot(p.x - x, p.z - z); if (d < D) { D = d; naj = s; } } } } if (blizko && D < 9) L.push({ e: E.i, s: naj, a: net.at(E.i, naj, {}), y: net.y(E.i, naj) }); }
    for (const q of L) { const o = L.find((w) => w !== q); q.k = o && (o.a.x - q.a.x) * -q.a.tz + (o.a.z - q.a.z) * q.a.tx > 0 ? -1 : 1; } return L.length ? L : null;
  }
  hladaj() {
    const { h } = this; if (!h.net.raw || h.lahka()) return; const o = okno(h.cas(), this.cast); if (!o || o.sl <= this.hot) return; const L = this.kolaje(o.i); if (!L) return;
    const m = (this.m = { ...o, L, a: L[0].a, y: L[0].y, G: new THREE.Group(), faza: 'cesta', d: null, g: 0, akt: 0 }); m.G.position.set(m.a.x, m.y, m.a.z); m.G.visible = false;
    L.forEach((q, n) => { q.K = []; for (let i = 0; i < 11; i++) { const j = i + n * 11, r = 0.17 + nah(o.sl, j, 3) * 0.2, u = (nah(o.sl, j, 4) - 0.5) * 7, ob = i % 4 === 3 ? (nah(o.sl, j, 5) - 0.5) * 0.9 : (i % 2 ? 0.75 : -0.75) + (nah(o.sl, j, 5) - 0.5) * 0.2, b = new Builder(); b.geo(kamen(j), [0x8d8a80, 0x9b978c, 0x7b776f, 0xa39c8d][j % 4]);
      const w = new THREE.Mesh(b.build(), mat), P = (U, O, Y) => new THREE.Vector3(q.a.x + q.a.tx * U - q.a.tz * O * q.k - m.a.x, q.y + Y - m.y, q.a.z + q.a.tz * U + q.a.tx * O * q.k - m.a.z); w.scale.setScalar(r); w.rotation.set(j, j * 2.3, j * 0.7); w.castShadow = w.receiveShadow = true; const z = P(u, ob, Math.abs(ob) > 0.5 ? r * 0.6 : r * 0.6 - 0.17); w.position.copy(z); m.G.add(w); q.K.push({ w, z, do: P(u * 1.15, 2.7 + nah(o.sl, j, 6) * 1.1, r * 0.3 - 0.4) }); } }); h.scene.add(m.G);
  }
  /** vzdialenosť čela od kameňov na koľaji hráča, null = vlak k nim nejde */
  kolko(m) { const { net, celo, S } = this.h, sg = S.v < -0.05 ? -1 : 1; for (const p of net.ahead(celo(sg).l, sg, RADIO)) for (const q of m.L) if (q.e === p.e && (q.s - p.from) * p.sign >= 0) { m.q = q; return p.d0 + Math.abs(q.s - p.from); } return null; }
  /** zmiznú z koľaje; ako = '' odpratané, 'odhodene' = rozhodil ich vlak */
  volno(ako) { const m = this.m; m.von = this.T; m.ako = ako; this.hot = Math.max(this.hot, m.sl); if (m.P && ako) m.P.skry(); this.H = ''; }
  ohlas(m) { const api = this.h.api(); if (api) api({ akcia: 'kamene', slot: m.sl }).catch(() => {}); }
  zavolaj() {
    const m = this.m, h = this.h; if (!this.mozeVolat) return false; m.faza = 'cesta2'; m.t = this.T; m.p = { typ: 'kamene', m: { e: m.q.e, s: m.q.s, d: 1 }, g: 0, t: PRACA };
    m.P = new Praca({ h: { S: h.S, scene: h.scene, net: h.net, world: h.world, center: h.center, snd: h.snd, toast: h.toast }, st: [], duchovia: new Map(), cp: null, radio() {}, cpPanel() {} }); h.radio('Servis trate', 'Rozumieme, kamene na koľaji pri Letanovciach. Sme blízko, vyrážame. Zostaňte stáť.'); this.kresli(1); return true;
  }
  krok(dt) {
    this.T += dt; const { S, h } = { S: this.h.S, h: this.h }; if (!S.run && !S.sleduj) { if (this.m) this.reset(); return; }
    const m = this.m; if (!m) { if ((this.tH -= dt) <= 0) { this.tH = 2; this.hladaj(); } return; } if (!h.net.edges[m.L[0].e] || h.lahka()) return this.zrus();
    const v = Math.abs(S.v), vl = S.run && !S.sleduj && !S.havaria, D = Math.hypot(m.a.x - h.center.x, m.a.z - h.center.z); if (D > RADIO + 1500) return this.zrus();
    if (m.von) { this.uprac(m, dt); if (this.T - m.von > 6) this.el.hidden = true; if (this.T - m.von > 12 && (m.ako || D > 250 || this.T - m.von > 90)) { if (D > 400) this.zrus(); else if (m.P) { m.P.skry(); m.P = null; } } return; }
    if (!vl && m.akt) return this.zrus(); const pr = m.d; m.d = vl ? this.kolko(m) : null;
    if (vl && m.d !== null && !m.akt && !m.nie) { const d = m.d; if (d < treba(v)) m.nie = 1; /* už by sa zastaviť nedalo, tomuto vlaku sa kamene neukážu */ else if (S.v > 0.5 && d < treba(v) + 1500 && h.zap() && !(h.predo() < d + 50)) this.vystraha(m); }
    if (m.akt && m.d === null && !(pr !== null && pr < 12)) { m.akt = 0; m.nie = 1; if (m.P) m.P.skry(); this.el.hidden = true; return; /* vlak odbočil alebo sa otočil */ }
    if (m.akt && v > 0.3 && ((m.d !== null && m.d < 2) || (m.d === null && pr < 12))) return this.naraz(m, v);
    if ((this.tV = (this.tV || 0) - dt) <= 0) { this.tV = 0.1; m.G.visible = D < VIDI && (!!m.akt || !vl || (m.d === null && !m.nie)); for (const p of h.vlaky()) for (const q of m.L) { const dx = p.x - q.a.x, dz = p.z - q.a.z; if (Math.abs(p.y - q.y) < 6 && Math.abs(dx * q.a.tx + dz * q.a.tz) < 9 && Math.abs(dx * -q.a.tz + dz * q.a.tx) < 2) { if (m.akt) h.radio('Dispečer', 'Kamene z koľaje odhodil iný vlak, trať je voľná. Môžete pokračovať.'); return this.volno('odhodene'); } } }
    if (m.akt) this.praca(m, dt, v); else if (D > 600 && Math.floor(h.cas() / SLOT) !== m.sl) return this.zrus(); if (m.akt) this.kresli();
  }
  vystraha(m) { m.akt = 1; this.H = ''; this.h.snd.beep(1040, 0.18); this.h.radio('Dispečer', `Pozor, o ${dl(m.d)} pri Letanovciach deti nanosili na koľaje kamene. Na trati už nikto nie je. Zastavte pred kameňmi a privolajte servis trate.`); }
  praca(m, dt, v) {
    if (m.faza === 'cesta') return; const h = this.h, stoji = v < 0.05; if (m.faza === 'cesta2' && this.T - m.t > PRICHOD) { m.faza = 'praca'; h.radio('Servis trate', 'Sme na mieste, odpratávame kamene. Zostaňte stáť.'); }
    if (m.faza !== 'praca') return; if (stoji) m.p.g = Math.min(PRACA, m.p.g + dt); m.P.d = m.d; m.P.kresli(m.p); m.L.forEach((q) => this.kopa(q, m.p.g / PRACA)); if (m.p.g >= PRACA) { this.ohlas(m); this.volno(''); h.posun(); h.snd.beep(990, 0.2); h.radio('Servis trate', 'Kamene sú preč, koľajnice sú v poriadku. Trať je voľná, môžete pokračovať.'); this.kresli(1); }
  }
  /** kamene sa odnášajú po jednom vedľa trate */
  kopa(q, p) { const n = q.K.length; q.K.forEach((w, i) => { const c = Math.max(0, Math.min(1, p * (n + 2) - i)), e = c * c * (3 - 2 * c); w.w.position.lerpVectors(w.z, w.do, e); w.w.position.y += Math.sin(e * Math.PI) * 0.45; }); }
  uprac(m, dt) { const t = this.T - m.von; if (m.P) { m.P.d = m.d; m.P.kresli(m.p); } m.k = Math.min(1, m.ako ? t / 0.7 : Math.max(m.k ?? (m.p ? m.p.g / PRACA : 0), 0) + dt / 4); m.L.forEach((q) => { if (m.ako) q.K.forEach((w) => { const e = m.k; w.w.position.lerpVectors(w.z, w.do, e); w.w.position.y += Math.sin(e * Math.PI) * 1.1; }); else this.kopa(q, m.k); }); }
  naraz(m, v) { const h = this.h; m.G.visible = true; h.snd.hit(Math.min(1, 0.4 + v / 25), 70); this.ohlas(m); this.volno('odhodene'); this.el.hidden = true; h.radio('Dispečer', 'Vlak narazil do kameňov, podvozok môže byť poškodený. Zastavte a privolajte servis.'); h.naraz(v); }
  /** pokyn do riadku Teraz; null = ešte platí bežná jazda */
  pokyn() {
    const m = this.m; if (!this.bezi || m.d === null) return null; const v = Math.abs(this.h.S.v), stoji = v < 0.05;
    if (m.faza === 'cesta') { if (this.mozeVolat) return 'volaj'; return m.d < treba(v) + 350 && !stoji ? 'brzdi' : stoji && this.h.S.stopped < 0 ? 'popojdi' : null; } return stoji ? (m.faza === 'praca' ? 'stoj' : 'caka') : 'zastav';
  }
  kresli(hned) {
    const m = this.m, E = this.el; if (!m || (!hned && this.T - (this.tK || 0) < 0.25)) return; this.tK = this.T; const v = Math.abs(this.h.S.v), st = v < 0.05, moze = this.mozeVolat;
    const H = `<div class="dr">Prekážka</div><div class="hl"><b>Kamene na koľaji</b><span>${m.von ? '' : dl(m.d || 0)}</span></div>` + (m.von ? '<p>Trať je voľná, pokračuj v jazde.</p>' : m.faza === 'cesta' ? `<p>${st ? (moze ? 'Privolaj servis trate, kamene odprace.' : 'Popojdi bližšie, najviac 700 m od kameňov.') : 'Zastav pred kameňmi a privolaj servis trate. Kto do nich narazí, poškodí si podvozok.'}</p><div class="tl"><button type="button" class="main" data-k="1"${moze ? '' : ' disabled'}>Privolať servis trate</button></div>` : !st ? '<p>Zastav, servis trate ešte pracuje.</p>' : m.faza === 'cesta2' ? '<p>Servis trate je na ceste. Stoj a počkaj.</p>' : `<p>Servis trate odpratáva kamene. Stoj.</p><i><u style="width:${Math.round(m.p.g / PRACA * 20) * 5}%"></u></i>`);
    E.dataset.s = m.von ? 'ok' : 'pyta'; E.hidden = false; if (H !== this.H) { this.H = H; E.innerHTML = H; }
  }
}
