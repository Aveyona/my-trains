// Zem nad železničným tunelom: pri portáloch oznámi, kde sa tunel začína, nad klenbou drží zem dosť vysoko, aby kopec, stromy ani domy nezasahovali do prierezu,
// a vyberie kúsky, kde treba terén vyrezať (portál a miesta, kde zem klenbu predsa pretína). Skúška: tools/skusky/tunely.py
export const KRYT = 8, REZOV = 12; // výška zeme nad koľajou v tuneli; najviac výrezov v jednom štvorci
const OD = 3.3, SIR = 5, SKLON = 0.5; /* koľko metrov pred portálom sa ešte vyreže */ export const PRED = 0.6; // od koľkých metrov za portálom sa zem dvíha, polovica šírky krytu, sklon jeho bokov

/** ku kúskom koľají [x0, z0, x1, z1, y0, y1, 1 most / 2 tunel] dopíše tp: 1 = na začiatku je portál, 2 = na konci */
export function portaly(segs) {
  const T = segs.filter((s) => s[6] === 2); if (!T.length) return T; const O = segs.filter((s) => s[6] !== 2);
  for (const t of T) { t.tp = 0; for (const k of [0, 2]) for (const s of O) for (const j of [0, 2]) if (Math.abs(s[j] - t[k]) < 0.02 && Math.abs(s[j + 1] - t[k + 1]) < 0.02) { t.tp |= k ? 2 : 1; } }
  T.P = []; for (const t of T) { const L = Math.hypot(t[2] - t[0], t[3] - t[1]) || 1, x = (t[2] - t[0]) / L, z = (t[3] - t[1]) / L; if (t.tp & 1) T.P.push([t[0], t[1], -x, -z]); if (t.tp & 2) T.P.push([t[2], t[3], x, z]); } // portály a smer von
  return T;
}
/** poloha bodu voči kúsku: k (0–1 vnútri), vzdialenosť, dĺžka */
const voci = (s, x, z) => { const dx = s[2] - s[0], dz = s[3] - s[1], l2 = dx * dx + dz * dz || 1e-9, u = ((x - s[0]) * dx + (z - s[1]) * dz) / l2, k = u < 0 ? 0 : u > 1 ? 1 : u; return [u, k, Math.hypot(s[0] + dx * k - x, s[1] + dz * k - z), Math.sqrt(l2)]; };

/** výška zeme h zdvihnutá nad klenbu; cudziu voľnú koľaj ani stanicu (volne) nezasype. plan = výška pláne pod koľajou, sir = polovica jej šírky */
export function nadKlenbu(T, segs, x, z, h, plan, sir) {
  let m = -1e9;
  for (const s of T) {
    if (Math.max(s[0], s[2]) < x - 22 || Math.min(s[0], s[2]) > x + 22 || Math.max(s[1], s[3]) < z - 22 || Math.min(s[1], s[3]) > z + 22) continue;
    const [u, k, d, L] = voci(s, x, z); if (d > 21 || (s.tp & 1 && u * L < OD) || (s.tp & 2 && (1 - u) * L < OD)) continue;
    m = Math.max(m, s[4] + (s[5] - s[4]) * k + KRYT - Math.max(0, d - SIR) / SKLON);
  }
  if (m <= h) return h;
  const Z = T.P.filter(([a, b, u, v]) => { const e = (x - a) * u + (z - b) * v; return e < 0 && e > -45 && Math.abs((x - a) * v - (z - b) * u) < 25; }); // za ktorými portálmi bod leží: trať pred nimi ho už neobmedzuje
  for (const s of segs) { if (s[6] === 2 || Z.some(([a, b, u, v]) => (s[0] - a) * u + (s[1] - b) * v > -1 && (s[2] - a) * u + (s[3] - b) * v > -1)) continue; const [, k, d] = voci(s, x, z); if (d > 30) continue; const y = s[4] + (s[5] - s[4]) * k; if (s[6]) { if (d < 5) m = Math.min(m, y - 1.3); } else m = Math.min(m, y + plan + Math.max(0, d - sir) / 1.6); }
  return Math.max(h, m);
}
/** kúsky tunela, pri ktorých zem naozaj zasahuje do prierezu; zem(x, z) = výška v štvorci alebo null mimo neho */
export function vyrezy(T, zem) {
  const V = [];
  for (const s of T) {
    const dx = s[2] - s[0], dz = s[3] - s[1], L = Math.hypot(dx, dz) || 1, a0 = s.tp & 1 ? -PRED : 0, a1 = L + (s.tp & 2 ? PRED : 0), n = Math.max(1, Math.ceil((a1 - a0) / 1.2)); let je = 0;
    for (let i = 0; i <= n; i++) for (const o of [-3.3, -1.7, 0, 1.7, 3.3]) { const a = a0 + (a1 - a0) * i / n, h = zem(s[0] + (dx * a - dz * o) / L, s[1] + (dz * a + dx * o) / L); if (h === null) continue; const y = s[4] + (s[5] - s[4]) * Math.max(0, Math.min(1, a / L)); if (h > y - 1.3 && h < y + 7.6) je++; }
    if (je) V.push([je + (s.tp ? 100 : 0), s]);
  }
  return V.sort((a, b) => b[0] - a[0]).slice(0, REZOV).map((q) => q[1]);
}
/** najnižšie, kam smie siahať zvislý okraj štvorca (sukňa proti škáram), aby netrčal do klenby */
export const strop = (T, x, z, r = 5.8) => { let m = -1e9; for (const s of T) { if (Math.max(s[0], s[2]) < x - r || Math.min(s[0], s[2]) > x + r || Math.max(s[1], s[3]) < z - r || Math.min(s[1], s[3]) > z + r) continue; const [, k, d] = voci(s, x, z); if (d < r) m = Math.max(m, s[4] + (s[5] - s[4]) * k + 7.4); } return m; };
/** zasahuje strom s korunou R (m) do prierezu tunela? h = výška zeme pod ním */
export const vKlenbe = (T, x, z, h, R) => T.some((s) => { if (Math.max(s[0], s[2]) < x - 12 || Math.min(s[0], s[2]) > x + 12 || Math.max(s[1], s[3]) < z - 12 || Math.min(s[1], s[3]) > z + 12) return false; const [, k, d] = voci(s, x, z); return d < 3.4 + R * 0.85 && h < s[4] + (s[5] - s[4]) * k + 7; });
/** do shadera zeme: vynechá body vo vnútri klenby a pred portálom; uTa = os, uTh = výška koľaje na začiatku a konci, uTp = portál na začiatku a konci */
export const VYREZ = `if(uTh[0].x<1e5) for(int i=0;i<${REZOV};i++){ if(uTh[i].x>1e5) break; vec2 a=uTa[i].xy,d=uTa[i].zw-a; float L=max(length(d),0.01),u=dot(vW.xz-a,d)/L,o=max(-u,u-L); if(o>(o==-u?uTh[i].z:uTh[i].w)) continue; float e=abs(d.x*(vW.z-a.y)-d.y*(vW.x-a.x))/L,y=vW.y-mix(uTh[i].x,uTh[i].y,clamp(u/L,0.0,1.0)); if(e<3.3&&y>(o<0.05?-1.2:-0.45)&&y<7.2) discard; }`;

/** čelný múr portálu s krídlami a rímsou: zakryje schod medzi zárezom trate a zemou nad klenbou. q = koniec tunela, f = smer von (−1 alebo 1), pf = prierez, ram(v) = vonkajší okraj rámu, volne(o) = nie je v odstupe o iná koľaj? */
export function mur(b, at, q, f, pf, ram, volne) {
  const V = 8.9, H = 6.8, Z = f * 0.2, C = 0x8f887a, D = 0xa29b8c, kraj = [pf[0][0], pf[pf.length - 1][0]], qd = (A, B, E, F, c) => { b.quad(at(q, ...A), at(q, ...B), at(q, ...E), at(q, ...F), c); };
  for (let k = 1; k < pf.length; k++) { const a = ram(pf[k - 1]), c = ram(pf[k]); if (Math.abs(a[0] - c[0]) > 0.05) { qd([a[0], a[1], Z], [c[0], c[1], Z], [c[0], V, Z], [a[0], V, Z], C); qd([a[0], V, Z], [c[0], V, Z], [c[0], V, -f * H], [a[0], V, -f * H], D); } }
  for (const [i, s] of [[0, -1], [1, 1]]) { if (Math.abs(kraj[i]) < 3) continue; // na tejto strane pokračuje klenba susednej koľaje
    const y = (o) => (o <= 5.5 ? V : V - (o - 5.5) / SKLON); let o0 = 4.3; for (const o1 of [5.5, 6.5, 7.5, 8.5, 9.7]) { if (!volne(s * (o1 + 2.4))) { qd([s * o0, -1, Z], [s * o0, -1, -f * H], [s * o0, y(o0), -f * H], [s * o0, y(o0), Z], C); break; } qd([s * o0, -1.2, Z], [s * o1, -1.2, Z], [s * o1, y(o1), Z], [s * o0, y(o0), Z], C); qd([s * o0, y(o0), Z], [s * o1, y(o1), Z], [s * o1, y(o1), -f * H], [s * o0, y(o0), -f * H], D); o0 = o1; } }
}
