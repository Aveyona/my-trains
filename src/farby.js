// Prefarbovanie modelov: farba je vo vrcholoch, mení sa podľa pôvodnej farby dielu.
import * as THREE from 'three';

const _c = new THREE.Color();
export const hex = (n) => '#' + n.toString(16).padStart(6, '0');
export const jeFarba = (s) => typeof s === 'string' && /^#[0-9a-f]{6}$/i.test(s);
const cislo = (s) => parseInt(s.slice(1), 16), kan = (n) => [n >> 16, n >> 8 & 255, n & 255];
/** svetlosť farby 0–1, podľa nej sa volí farba nápisov */
export const jas = (s) => { const [r, g, b] = kan(cislo(s)); return (r * 0.299 + g * 0.587 + b * 0.114) / 255; };
/** tmavší alebo svetlejší odtieň dielu v rovnakom pomere, v akom bol k hlavnej farbe */
const odtien = (nova, zaklad, diel) => { const k = Math.max(...kan(diel)) / Math.max(1, ...kan(zaklad)), [r, g, b] = kan(nova).map((v) => Math.min(255, Math.round(v * k))); return r << 16 | g << 8 | b; };

/** vrcholy podľa pôvodnej farby: Map(číslo farby → indexy); pôvodné farby ostanú uložené */
function skupiny(geo) {
  if (geo.userData.skup) return geo.userData.skup; const a = geo.attributes.color.array, M = new Map();
  for (let i = 0; i < a.length; i += 3) { const k = _c.setRGB(a[i], a[i + 1], a[i + 2]).getHex(); let L = M.get(k); if (!L) M.set(k, (L = [])); L.push(i); }
  return (geo.userData.skup = M);
}
/** mapa = Map(pôvodná farba → nová), čo v nej nie je, dostane späť pôvodnú */
export function prefarbi(geo, mapa) {
  const A = geo.attributes.color, a = A.array, M = skupiny(geo), bolo = geo.userData.zmenene || new Set(), teraz = new Set();
  for (const k of new Set([...bolo, ...mapa.keys()])) { const L = M.get(k); if (!L) continue; const n = mapa.has(k) ? mapa.get(k) : k; if (n !== k) teraz.add(k); _c.setHex(n); for (const i of L) { a[i] = _c.r; a[i + 1] = _c.g; a[i + 2] = _c.b; } }
  if (bolo.size || teraz.size) A.needsUpdate = true; geo.userData.zmenene = teraz;
}
/** najväčšie farebné plochy modelu */
export function paleta(geo, n = 6) {
  const P = geo.attributes.position.array, o = []; for (const [k, L] of skupiny(geo)) { let s = 0; for (let q = 0; q + 2 < L.length; q += 3) { const [i, j, l] = [L[q], L[q + 1], L[q + 2]], u = [P[j] - P[i], P[j + 1] - P[i + 1], P[j + 2] - P[i + 2]], v = [P[l] - P[i], P[l + 1] - P[i + 1], P[l + 2] - P[i + 2]]; s += Math.hypot(u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]); } o.push([hex(k), s]); }
  return o.sort((a, b) => b[1] - a[1]).slice(0, n).map((q) => q[0]);
}
/** farby rušňa: pôvodné z modelu, potom od správcu, potom od hráča */
export function farbyRusna(m, moje) { const o = {}; for (const f of m.farby || []) o[f.id] = [moje, m.zakladFarby].map((q) => q && q[f.id]).find(jeFarba) || hex(f.diely[0]); return o; }
/** nafarbí postavený rušeň L (exterier) modelu m */
export function nafarbi(L, m, moje) {
  const F = farbyRusna(m, moje), mapa = new Map(); for (const f of m.farby || []) for (const d of f.diely) { const n = cislo(F[f.id]); mapa.set(d, n === f.diely[0] ? d : odtien(n, f.diely[0], d)); }
  for (const o of [L.body, ...L.bogies]) o.traverse((q) => { if (q.isMesh && q.geometry.attributes.color && !q.material.isMeshBasicMaterial) prefarbi(q.geometry, mapa); });
  for (const [q, na] of L.napisy || []) q.material.color.set(jas(F[na]) > 0.55 ? '#26221c' : '#f0e6cc');
  return F;
}
