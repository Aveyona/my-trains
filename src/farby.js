// Prefarbovanie modelov: farba je vo vrcholoch, mení sa podľa pôvodnej farby dielu.
import * as THREE from 'three';
import { vzhlad } from './moje.js';
import { zlozRohy } from './narazniky.js';
import { stredne } from './dvojica.js';
import { bok, nalepka, kresliNalepku, LAKY } from './nalepky.js';
import { ocisti } from './spina.js';
import { drziak, farbyKresby, kresba, nastavKresbu, prekry, pripravSiet, snimac } from './kresby.js';

const _c = new THREE.Color();
export const hex = (n) => '#' + n.toString(16).padStart(6, '0');
export const jeFarba = (s) => typeof s === 'string' && /^#[0-9a-f]{6}$/i.test(s);
const cislo = (s) => parseInt(s.slice(1), 16), kan = (n) => [n >> 16, n >> 8 & 255, n & 255];
/** svetlosť farby 0–1, podľa nej sa volí farba nápisov */
export const jas = (s) => { const [r, g, b] = kan(cislo(s)); return (r * 0.299 + g * 0.587 + b * 0.114) / 255; };
/** tmavší alebo svetlejší odtieň dielu v rovnakom pomere, v akom bol k hlavnej farbe */
const odtien = (nova, zaklad, diel) => { const k = Math.max(...kan(diel)) / Math.max(1, ...kan(zaklad)), [r, g, b] = kan(nova).map((v) => Math.min(255, Math.round(v * k))); return r << 16 | g << 8 | b; };

/** vrcholy podľa pôvodnej farby: Map(číslo farby → indexy); pôvodné farby ostanú uložené */
export function skupiny(geo) {
  if (geo.userData.skup) return geo.userData.skup; const a = geo.attributes.color.array, M = new Map();
  for (let i = 0; i < a.length; i += 3) { const k = _c.setRGB(a[i], a[i + 1], a[i + 2]).getHex(); let L = M.get(k); if (!L) M.set(k, (L = [])); L.push(i); }
  return (geo.userData.skup = M);
}
/** kópia geometrie pre vlastné vozidlo: farby si mení samo, pôvodné skupiny farieb ostanú */
export function kopia(geo) { const S = skupiny(geo), Z = geo.userData.zmenene, g = geo.clone(); g.userData = { skup: S, zmenene: new Set(Z || []) }; return g; }
/** mapa = Map(pôvodná farba → nová), čo v nej nie je, dostane späť pôvodnú */
export function prefarbi(geo, mapa) {
  const A = geo.attributes.color, a = A.array, M = skupiny(geo), bolo = geo.userData.zmenene || new Set(), teraz = new Set();
  for (const k of new Set([...bolo, ...mapa.keys()])) { const L = M.get(k); if (!L) continue; const n = mapa.has(k) ? mapa.get(k) : k; if (n !== k) teraz.add(k); _c.setHex(n); for (const i of L) { a[i] = _c.r; a[i + 1] = _c.g; a[i + 2] = _c.b; } }
  if (bolo.size || teraz.size) A.needsUpdate = true; geo.userData.zmenene = teraz;
}
/** farby, ktoré na vozni vidno zvonku: strecha a najväčšie plochy bokov a čiel; vráti [[farba, názov]] */
export function paletaZvonku(geo) {
  const P = geo.attributes.position.array, B = [], T = []; for (const [k, L] of skupiny(geo)) { let b = 0, t = 0; for (let q = 0; q + 2 < L.length; q += 3) { const [i, j, l] = [L[q], L[q + 1], L[q + 2]], u = [P[j] - P[i], P[j + 1] - P[i + 1], P[j + 2] - P[i + 2]], v = [P[l] - P[i], P[l + 1] - P[i + 1], P[l + 2] - P[i + 2]], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], S = Math.hypot(...n), x = (P[i] + P[j] + P[l]) / 3, y = (P[i + 1] + P[j + 1] + P[l + 1]) / 3; if (S < 1e-9) continue; if (n[0] / S * Math.sign(x) > 0.6 && Math.abs(x) > 1 && y > 0.9) b += S; else if (n[1] / S > 0.5 && y > 2.6) t += S; } B.push([k, b]); T.push([k, t]); }
  const naj = (A) => A.sort((a, b) => b[1] - a[1]), [s] = naj(T), M = ['Skriňa', 'Druhá farba', 'Tretia farba', 'Štvrtá farba', 'Piata farba'], o = naj(B).filter((q) => q[1] > 0.4).slice(0, 5).map((q, i) => [hex(q[0]), M[i]]); if (s && s[1] > 4) { const f = hex(s[0]); if (!o.some((q) => q[0] === f)) o.push([f, 'Strecha']); } return o;
}
/** najväčšie farebné plochy modelu */
export function paleta(geo, n = 6) {
  const P = geo.attributes.position.array, o = []; for (const [k, L] of skupiny(geo)) { let s = 0; for (let q = 0; q + 2 < L.length; q += 3) { const [i, j, l] = [L[q], L[q + 1], L[q + 2]], u = [P[j] - P[i], P[j + 1] - P[i + 1], P[j + 2] - P[i + 2]], v = [P[l] - P[i], P[l + 1] - P[i + 1], P[l + 2] - P[i + 2]]; s += Math.hypot(u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]); } o.push([hex(k), s]); }
  return o.sort((a, b) => b[1] - a[1]).slice(0, n).map((q) => q[0]);
}
/** farby rušňa: pôvodné z modelu, potom od správcu, potom od hráča */
export function farbyRusna(m, moje) { const o = {}; for (const f of m.farby || []) o[f.id] = [moje, m.zakladFarby].map((q) => q && q[f.id]).find(jeFarba) || hex(f.diely[0]); return o; }
/** postavené vlastné rušne podľa kódu, aby sa po zmene vzhľadu prefarbili */
const ZIVE = new Map();
export function prekresliRusne(kod) { const S = ZIVE.get(kod); if (S) for (const w of [...S]) { const L = w.deref(); if (L) { if (L.rozchod) L.rozchod(L.mojM.spec.rozchod); nafarbi(L, L.mojM); } else S.delete(w); } }
/** lak, nápisy a kresby vlastného rušňa */
function ozdob(L, m, d) {
  if (!L.nalepky) { L.nalepky = []; const T = [['', L.body], ...(L.par ? [['p', L.par.body]] : [])]; for (const [k, B] of T) { B.updateWorldMatrix(true, true); const I = B.matrixWorld.clone().invert(), D = []; B.traverse((q) => { if (q.isMesh && !q.userData.nalepka && q.geometry.attributes.color && !q.material.isMeshBasicMaterial && !q.material.transparent) D.push([q.geometry, new THREE.Matrix4().multiplyMatrices(I, q.matrixWorld)]); }); const n = nalepka(bok('R' + m.zaklad + k, D)); B.add(n); L.nalepky.push(n); } const mat = new Map(); for (const [, B] of T) B.traverse((q) => { if (!q.isMesh || q.userData.nalepka || !q.material.isMeshStandardMaterial || q.material.transparent || q.material.map) return; if (!mat.has(q.material)) { const c = q.material.clone(); c.userData.zak = [c.roughness, c.metalness]; mat.set(q.material, c); } q.material = mat.get(q.material); }); L.laky = [...mat.values()]; }
  const l = (LAKY[d.l || 0] || LAKY[0])[1]; for (const c of L.laky) [c.roughness, c.metalness] = l || c.userData.zak; for (const n of L.nalepky) kresliNalepku(n.material, n.geometry, d.v, L.upravuje);
}
/** kresba cez celý rušeň; maskáč prekryje aj strechu a rám, ostatné kresby len skriňu */
const BEZ = ['podvozok', 'doplnky', 'linka', 'linky', 'okna', 'zaluzie', 'zberac'], VRCH = ['strecha', 'streckab', 'ram', 'plosina', 'zabradlie'];
function omaluj(L, m, id) {
  const k = kresba(id); if (!k && !L.kresba) return; const o = L.kresba || (L.kresba = drziak()), F = new Map(); if (k) for (const f of m.farby || []) if (!BEZ.includes(f.id) && (k[3] || !VRCH.includes(f.id))) for (const d of f.diely) F.set(d, Math.max(0.55, Math.min(1.15, Math.max(...kan(d)) / Math.max(1, ...kan(f.diely[0])))));
  if (k && k[4] && m.lem) F.delete(m.lem);
  for (const B of [L.body, ...(L.par ? [L.par.body, ...stredne(L).map((s) => s.body)] : [])]) { B.updateWorldMatrix(true, true); const I = B.matrixWorld.clone().invert(); B.traverse((q) => { if (!q.isMesh || q.userData.nalepka || !q.geometry.attributes.color || Array.isArray(q.material) || q.material.isMeshBasicMaterial || q.material.transparent) return; if (!q.material.kresba) { if (!L.laky.includes(q.material)) { const c = q.material, n = q.material = c.clone(); n.onBeforeCompile = c.onBeforeCompile; n.customProgramCacheKey = c.customProgramCacheKey; } snimac(q.material, o); } pripravSiet(q.geometry, I.clone().multiply(q.matrixWorld)); prekry(q.geometry, skupiny(q.geometry), q.userData.kresba && k ? new Map([...skupiny(q.geometry).keys()].map((f) => [f, 1])) : F); /* bok s pôvodnou kresbou typu prekryje celý */ }); }
  nastavKresbu(o, id);
}
/** ohorený vrak: farby hráča stmavnú sadzami, nápisy a kresby zhoria */
export function ohoreny(m, moje) { const F = farbyRusna(m, moje), o = {}; for (const [k, f] of Object.entries(F)) { const [r, g, b] = kan(cislo(f)), s = (r + g + b) / 3; o[k] = hex([r, g, b].map((v, i) => Math.round((v * 0.55 + s * 0.45) * 0.36 + [16, 13, 11][i])).reduce((a, v) => a << 8 | v, 0)); } return o; }
/** nafarbí postavený rušeň L (exterier) modelu m */
export function nafarbi(L, m, moje) {
  for (const B of [L.body, ...(L.par ? [L.par.body, ...stredne(L).map((s) => s.body)] : []), ...L.bogies]) ocisti(B); zlozRohy(L.body); if (L.par) zlozRohy(L.par.body);
  const kod = m.skin || m.id, d = m.moj || m.skin ? vzhlad(kod) : null; if (d) { moje = d.f; if (L.mojM !== m) { L.mojM = m; if (!ZIVE.has(kod)) ZIVE.set(kod, new Set()); ZIVE.get(kod).add(new WeakRef(L)); } ozdob(L, m, d); omaluj(L, m, d.k); }
  const F = farbyRusna(m, moje), mapa = new Map(); for (const f of m.farby || []) for (const d of f.diely) { const n = cislo(F[f.id]); mapa.set(d, n === f.diely[0] ? d : odtien(n, f.diely[0], d)); }
  if (d && d.k) for (const [a, b] of farbyKresby(m, d.k)) mapa.set(a, b);
  for (const o of [L.body, ...L.bogies]) o.traverse((q) => { if (q.isMesh && q.geometry.attributes.color && !q.material.isMeshBasicMaterial) prefarbi(q.geometry, mapa); });
  for (const [q, na] of L.napisy || []) q.material.color.set(jas(F[na]) > 0.55 ? '#26221c' : '#f0e6cc');
  return F;
}
