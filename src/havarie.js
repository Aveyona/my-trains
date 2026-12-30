// Havárie: vykoľajené vozidlá, dym a určenie viny (vo voľnej jazde; online rozhoduje server v includes/havarie.php podľa rovnakých pravidiel).
import * as THREE from 'three';

export const TRVA = 3600000; // keď trať nikto neodprace, po hodine to urobí čata správcu
/** práce pri odstraňovaní nehody: názov a sekundy státia; najkratší čas stráži aj server (MYTN_HAV_PRACE) */
export const ODPRAC = [{ n: 'Hasenie požiaru', t: 40, u: 'Hasiči hasia vraky' }, { n: 'Odťahovanie vrakov žeriavom', t: 60, u: 'Žeriav odťahuje vozne z trate' }, { n: 'Oprava koľaje', t: 50, u: 'Čata mení koľajnice a podvaly' }];
const ROLL = [0.42, -1.46, 0.3, 1.4, -0.5, 0.24, -0.34, 0.12], ZDVIH = [0, 0, 1, 0, 0.5, 0, 0, 0];

/** dĺžka jazdy vozidiel po náraze: každé ďalšie narazí o ONES sekúnd neskôr a do pokoja sa dostane za DOBEH sekúnd */
const ONES = 0.13, DOBEH = 1.7, dobeh = (t) => { t = Math.max(0, Math.min(1, t)); return 1 - (1 - t) ** 3; };
/** ako veľmi vozidlo i pri tejto sile vybočí, 0 až 1; pri 15 km/h poskočí len prvé, od 60 km/h ide do harmoniky celý predok vlaku */
export function vyboc(i, sila) { const q = Math.max(0, Math.min(1, (sila - 0.3) / 0.6)), n = 1.5 + q * 7.5; return i < n ? Math.min(1, 0.1 + 1.05 * q) * (1 - 0.75 * i / n) : 0; }
/** poskladá vozidlá od miesta nárazu do harmoniky cez celú trať; T = [[skupina telies, …], …] v poradí od nárazu, sila 0–1, t = sekundy od nárazu (bez neho hneď konečný stav), seme = číslo nehody, aby bola pre všetkých hráčov rovnaká a zakaždým iná */
export function vykolaj(T, sila, strana = 1, t = 99, seme = 0) {
  const P = T.map((L) => L[0].position.clone()); let sx = 0, sz = 0;
  T.forEach((L, i) => {
    const G = L[0], A = P[i], B = P[i ? i - 1 : 1] || A, zn = i ? 1 : -1, dx = (B.x - A.x) * zn, dz = (B.z - A.z) * zn, d = Math.hypot(dx, dz) || 1, j = i ? i + seme % ROLL.length : 0, e = dobeh((t - i * ONES) / DOBEH), k0 = vyboc(i, sila), k = k0 * e, yaw = (i % 2 ? -1 : 1) * strana * (0.6 + 0.24 * ((seme * 7 + i * 5) % 11) / 10) * k, ciel = ROLL[j % ROLL.length] * Math.min(1, k0 * 1.7) * strana, roll = ciel * e, zd = ZDVIH[j % ZDVIH.length] * k, skr = d * (1 - Math.cos(yaw)), px = sx + dx / d * skr * 0.5, pz = sz + dz / d * skr * 0.5; sx += dx / d * skr; sz += dz / d * skr;
    const cx = G.position.x, cz = G.position.z, s = Math.sin(yaw), c = Math.cos(yaw), skok = k0 && e < 1 ? Math.sin(Math.min(1, e * 1.25) * Math.PI) * 0.7 * k0 : 0, hore = 1.35 * Math.abs(Math.sin(roll)) + zd * 1.7 - Math.min(0.22, k) + skok, lezi = Math.abs(ciel) > 0.9; let b = 0;
    for (const o of L) {
      const x = o.position.x - cx, z = o.position.z - cz; o.position.x = cx + px + x * c + z * s; o.position.z = cz + pz - x * s + z * c; o.rotation.y += yaw; if (!k) continue;
      if (o.userData.wheels) { b++; const von = lezi ? 2.1 : !i && b === 1 && sila > 0.8 ? 3.4 : 0; /* prvý podvozok ťažký náraz vytrhne */ if (von) { const w = von * e * (lezi ? Math.sign(-ciel) : strana); o.position.x += c * w; o.position.z -= s * w; o.position.y -= (lezi ? 0 : 0.2) * e; o.rotation.y += b * 0.7 * e; o.rotation.z += 0.25 * e; } else { o.position.y += hore; o.rotation.z += roll * 0.7; } } else { o.position.y += hore; o.rotation.z += roll; if (zd) o.rotation.x += 0.09 * zd; }
    }
  });
}
/** koľaje do r metrov od miesta nehody: [[hrana, poloha na nej], …] */
export function kolajePri(net, x, z, r = 15) {
  const o = []; for (const e of new Set(net.around(x, z, r).map((s) => s[0]))) { const E = net.edges[e], v = (s) => { const p = net.at(e, s); return Math.hypot(p.x - x, p.z - z); }; let b = 0, m = 1e9; const skus = (a, c, k) => { for (let s = Math.max(0, a); s <= Math.min(E.len, c); s += k) { const d = v(s); if (d < m) { m = d; b = s; } } }; skus(0, E.len, 12); skus(E.len, E.len, 1); skus(b - 12, b + 12, 1); if (m <= r) o.push([e, b]); } return o;
}
/** koľajové úseky automatiky, ktoré vedú cez dané miesta: trať sa zavrie na všetkých koľajach a v oboch smeroch */
export function usekyMiest(trate, net, K) {
  const M = new Map(K), o = new Set(); if (!trate || !K.length) return []; trate.u.forEach((u, j) => { const R = trate.r[j]; if (!u || !R) return; let L = 0; for (let k = 2; k < u.length; k += 2) L += u[k + 1]; let d = 0; for (let k = 2; k < u.length; k += 2) { const e = u[k] >> 1; if (M.has(e)) { const E = net.edges[e], a = u[k] & 1 ? E.len - M.get(e) : M.get(e), l = u[k + 1]; for (const g of [d + Math.min(l, a), d + l - Math.min(l, E.len - a)]) { const f = g / L * 1000, t = 60 / L * 1000; for (let q = 0; q < R.length; q += 3) if (f > R[q + 1] - t && f < R[q + 2] + t) o.add(R[q] >> 1); } } d += u[k + 1]; } }); return [...o].slice(0, 24);
}
export class Dym {
  constructor(scene) { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), q = g.createRadialGradient(32, 32, 2, 32, 32, 31); q.addColorStop(0, 'rgba(255,255,255,.75)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); this.tex = new THREE.CanvasTexture(c); this.scene = scene; this.M = new Map(); }
  /** miesta = [[id, x, y, z, sila]], svetlo 0–1 */
  update(miesta, dt, svetlo) {
    const id = new Set(miesta.map((m) => m[0])); for (const [k, g] of this.M) if (!id.has(k)) { for (const s of g.s) { this.scene.remove(s); s.material.dispose(); } this.M.delete(k); }
    this.ohen(miesta, dt);
    for (const [k, x, y, z, sila] of miesta) { let g = this.M.get(k); if (!g) { g = { s: [], t: 0 }; for (let i = 0; i < 16; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.tex, transparent: true, depthWrite: false })); s.userData.f = i / 16; this.scene.add(s); g.s.push(s); } this.M.set(k, g); }
      g.t += dt; g.s.forEach((s, i) => { const f = (g.t / 11 + s.userData.f) % 1, w = Math.sin(i * 7.3) * 0.8; s.position.set(x + w + f * 7, y + 2.5 + f * 17 * (0.5 + sila), z + Math.cos(i * 4.1) * 0.8 + f * 2); s.scale.setScalar((2 + f * 9) * (0.6 + sila)); s.material.opacity = Math.min(1, f * 8) * (1 - f) * 0.8 * (0.5 + sila * 0.6); s.material.color.setScalar((0.16 + f * 0.25) * (0.2 + 0.8 * svetlo)); }); }
  }
  /** plamene pri vrakoch; m[5] = 1, kým sa požiar neuhasí */
  ohen(miesta, dt) {
    const F = this.F || (this.F = []), H = miesta.filter((m) => m[5]).slice(0, 4); this.tF = (this.tF || 0) + dt; while (F.length < H.length * 12) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.tex, transparent: true, depthWrite: false, blending: F.length % 3 ? THREE.NormalBlending : THREE.AdditiveBlending, fog: false })); this.scene.add(s); F.push(s); }
    F.forEach((s, i) => { const m = H[i / 12 | 0]; s.visible = !!m; if (!m) return; const j = i % 12, f = (this.tF * (0.7 + j % 3 * 0.2) + j / 12) % 1, a = j * 2.4; s.position.set(m[1] + Math.cos(a) * (1.2 + j * 0.45) * (1 - f * 0.5), m[2] + 0.6 + f * 4.2, m[3] + Math.sin(a) * (1.2 + j * 0.45) * (1 - f * 0.5)); s.scale.setScalar((3.6 - f * 2.3) * (0.7 + m[4] * 0.6)); s.material.opacity = Math.min(1, f * 6) * Math.min(1, (1 - f) * 1.8); s.material.color.setRGB(1, 0.5 - f * 0.36, 0.06 - f * 0.05); });
  }
}
/** previnenia jedného účastníka: [body, dôvody] */
export function previnenia(u, typ, druhy) {
  const D = []; let b = 0, p = (n, t) => { b += n; D.push(t); };
  if (u.typ === 'ai') { if (typ === 'zozadu' && u.naraza) p(2, 'automatika včas nezastavila'); return [b, D]; }
  if (u.cervena) p(3, 'prešiel návestidlo Stoj'); if (u.bezpov) p(3, 'odišiel zo stanice bez povolenia'); if (u.naraza && typ === 'zozadu' && !druhy.cuval) p(u.vystraha >= 12 || u.stalPred ? 3 : 1, druhy.typ === 'vozne' ? 'narazil do odstavených vozňov' : druhy.typ === 'zakruta' ? 'išiel v zákrute rýchlejšie, než bolo bezpečné' : druhy.typ === 'zarazadlo' ? 'nezastavil pred zarážadlom' : 'narazil do vlaku pred sebou'); if (u.vystraha >= 12 && !u.brzdil && u.v > 1) p(2, 'napriek výstrahe nebrzdil'); if (u.nadrych > 5) p(1, 'išiel o ' + Math.round(u.nadrych) + ' km/h rýchlejšie, než bolo povolené'); if (u.cuval) p(3, 'cúval proti vlaku'); if (typ === 'oproti' && u.v > 1 && u.vystraha >= 20 && !u.brzdil) p(1, 'nezastavil pred protiidúcim vlakom'); return [b, D];
}
export function vina(a, b, typ) { const A = previnenia(a, typ, b), B = previnenia(b, typ, a); return { a: A[0] >= 2, b: B[0] >= 2, da: A[1], db: B[1] }; }
export function verdiktText(a, b, v) {
  const m = (u, d) => u.cislo + (d.length ? ' ' + d.join(', ') : ''), t = v.a && v.b ? 'Vinu nesú obaja.' : v.a ? `Vinníkom je ${a.cislo}.` : v.b ? `Vinníkom je ${b.cislo}.` : 'Nehodu nezavinil nikto, zhoda okolností.'; return t + (v.a || v.da.length ? ' ' + m(a, v.da) + '.' : '') + (v.b || v.db.length ? ' ' + m(b, v.db) + '.' : '');
}
