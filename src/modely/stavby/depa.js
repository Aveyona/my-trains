// Depá, sklady, prekladiská a výrobné haly pri staniciach: haly, do ktorých vedie koľaj (assets/depa.json, vytvára tools/depa-hladaj.mjs a tools/depa-vyber.py z OpenStreetMap).
// Pôdorys je skutočný, brány sú tam, kde do steny vchádza koľaj. Vzhľad stien, strechy a vybavenie dielne sú všeobecné. Osi: u = pozdĺž koľaje, v = doprava, y = 0 temeno koľajnice.
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { Mur } from '../stanice/spolocne.js';
import DEPA from '../../../assets/depa.json';

const BRANA = 2.35, BH = 5.4, HR = 0.32, FASADY = [[0xd8c9a2, 0x9a8f7c], [0xb9bdb8, 0x7c837f], [0xa9614a, 0x8b8378], [0xe0dccf, 0x8f8a80], [0xc4ad84, 0x857a68]], STRECHY = [0x6a3b32, 0x4c5054, 0x7d4a38, 0x5b6063];
/** depá, ktorých farby poznáme z fotografií: [steny, sokel, strecha] */
const VZHLAD = { '196051240,490924660': [0x4a7fc4, 0x77736b, 0x7b3a33] };
const vnutri = (P, x, y) => { let v = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > y) !== (P[j][1] > y) && x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) v = !v; return v; };

/** druh budovy: názov a vozne, ktoré sa v nej nakladajú a vykladajú; v depe sa opravuje */
const KRYTE = ['GAG', 'GBQ', 'TAE', 'HBI', 'HIR', 'HEI', 'HAB', 'HBB'];
export const DRUHY_HAL = { depo: { n: 'Depo' }, sklad: { n: 'Sklad', co: KRYTE, t: 'kryté vozne s paletami' }, prekladisko: { n: 'Prekladisko', co: [...KRYTE, 'SGS', 'SGM', 'SDG', 'SDC', 'SHI', 'SHB', 'RES', 'RIS', 'RIL', 'SNP', 'SPS', 'LAD', 'EAN', 'EAD'], t: 'kryté vozne, kontajnery, zvitky plechu, drevo a kovový šrot' }, vyroba: { n: 'Výrobná hala', co: [...KRYTE, 'SHI', 'SHB', 'RES', 'RIS', 'RIL', 'SNP', 'SPS', 'LAD', 'EAN', 'EAD'], t: 'kryté vozne, zvitky plechu, drevo a kovový šrot' } };
/** jedna hala; miery sa počítajú až z načítanej koľajovej siete, aby brány presne sedeli na koľaj */
function depo(d, i) {
  const m = { nazov: DRUHY_HAL[d.t || 'depo'].n + ' ' + d.s, depo: i, hrany: d.e, stanica: d.s, druh: d.t || 'depo', p: d.p, os: [1, 0], podlazia: 1, dosah: 80, zem: -0.32, casti: [], stred: [0, 0], obrys: [[0, 0]], oblast: true, stropy: [] };
  /** false = koľaje ešte nie sú načítané */
  m.priprav = (net) => {
    const X0 = net.X(d.p[0]), Z0 = net.Z(d.p[1]), P = d.o.map(([a, b]) => [net.X(d.p[0] + a) - X0, net.Z(d.p[1] + b) - Z0]), K = []; for (const e of d.e) { const E = net.edges[e]; if (!E) return false; const q = []; for (let k = 0; k < E.n; k++) q.push([E.x[k] - X0, E.z[k] - Z0]); K.push(q); }
    // os haly = smer najdlhšieho kúska koľaje vnútri
    let naj = 0, ux = 1, uz = 0; for (const q of K) for (let k = 1; k < q.length; k++) { const [a, b] = [q[k - 1], q[k]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(L / 2) || 1; let s = 0; for (let t = 0; t <= n; t++) if (vnutri(P, a[0] + (b[0] - a[0]) * t / n, a[1] + (b[1] - a[1]) * t / n)) s += L / n; if (s > naj) { naj = s; ux = (b[0] - a[0]) / L; uz = (b[1] - a[1]) / L; } }
    const D = ([x, z]) => [x * ux + z * uz, -x * uz + z * ux]; let O = P.map(D); const T = K.map((q) => q.map(D)); let U = O.map((q) => q[0]), W = O.map((q) => q[1]), B = [Math.min(...U), Math.max(...U), Math.min(...W), Math.max(...W)], ar = 0; for (let k = 0; k < O.length; k++) { const a = O[k], b = O[(k + 1) % O.length]; ar += a[0] * b[1] - b[0] * a[1]; }
    const rov = Math.abs(ar) / 2 > (B[1] - B[0]) * (B[3] - B[2]) * 0.86 && B[3] - B[2] < 34; if (rov) O = [[B[0], B[2]], [B[1], B[2]], [B[1], B[3]], [B[0], B[3]]]; else if (ar < 0) O.reverse();
    // koľaje vnútri a miesta, kde pretínajú stenu
    const G = O.map(() => []), V = []; for (const q of T) for (let k = 1; k < q.length; k++) { const [a, b] = [q[k - 1], q[k]], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-9; O.forEach((c, j) => { const e = O[(j + 1) % O.length], x = e[0] - c[0], y = e[1] - c[1], w = (b[0] - a[0]) * y - (b[1] - a[1]) * x; if (Math.abs(w) < 1e-6) return; const t = ((c[0] - a[0]) * y - (c[1] - a[1]) * x) / w, s = ((c[0] - a[0]) * (b[1] - a[1]) - (c[1] - a[1]) * (b[0] - a[0])) / w; if (t < 0 || t > 1 || s < 0 || s > 1) return; const l = Math.hypot(x, y), sin = Math.abs(w) / L / l; G[j].push([s * l, Math.min(9, BRANA / Math.max(0.3, sin))]); }); const n = Math.max(1, Math.ceil(L / 2)); for (let t = 0; t < n; t++) { const f = (e) => [a[0] + (b[0] - a[0]) * e / n, a[1] + (b[1] - a[1]) * e / n], c = f(t), e = f(t + 1); if (vnutri(O, (c[0] + e[0]) / 2, (c[1] + e[1]) / 2)) V.push([c, e]); } }
    U = O.map((q) => q[0]); W = O.map((q) => q[1]); B = [Math.min(...U), Math.max(...U), Math.min(...W), Math.max(...W)]; const H = Math.max(6.7, Math.min(11, d.h > 5.5 ? d.h : 6.7)); Object.assign(m, { os: [ux, uz], obrys: O.map((q) => [...q]), plocha: B, stropy: [[...B, H - 0.6]], geo: { O, G, V, B, H, rov, i, vz: VZHLAD[d.p.join()] } }); return true;
  };
  m.postav = (_, textMat) => postav(m, textMat); m.vnutri = (x, z) => !!m.geo && vnutri(m.geo.O, x, z); return m;
}

function postav(m, textMat) {
  const { O, G: GA, V, B, H, rov, i, vz } = m.geo, G = new THREE.Group(), b = new Builder(), [ST, SO] = vz || FASADY[i % FASADY.length], SR = vz ? vz[2] : STRECHY[(i * 7 >> 1) % STRECHY.length], svetla = [], SI = 0x7c8386, TM = 0x33383b, ZL = 0xe0b020, naj = { s: 0 };
  const plocha = (P, y, col, dole) => { for (const t of THREE.ShapeUtils.triangulateShape(P.map((q) => new THREE.Vector2(q[0], q[1])), [])) { const [p, q, r] = t.map((k) => [P[k][0], y, P[k][1]]), hore = (q[2] - p[2]) * (r[0] - p[0]) - (q[0] - p[0]) * (r[2] - p[2]) > 0; if (hore !== !!dole) b.tri(p, q, r, col); else b.tri(p, r, q, col); } };
  const kolaj = (x, z) => { let d = 99; for (const [p, q] of V) { const dx = q[0] - p[0], dz = q[1] - p[1], t = Math.max(0, Math.min(1, ((x - p[0]) * dx + (z - p[1]) * dz) / (dx * dx + dz * dz || 1e-9))); d = Math.min(d, Math.hypot(p[0] + dx * t - x, p[1] + dz * t - z)); } return d; };
  O.forEach((c, j) => { // steny s bránami a oknami
    const e = O[(j + 1) % O.length], L = Math.hypot(e[0] - c[0], e[1] - c[1]); if (L < 0.2) return; const x = (e[0] - c[0]) / L, z = (e[1] - c[1]) / L, ry = Math.atan2(-z, x), nx = z, nz = -x, kus = (s0, s1, y0, y1, w, col, von = 0) => { if (s1 - s0 > 0.02) b.box(c[0] + x * (s0 + s1) / 2 + nx * von, (y0 + y1) / 2, c[1] + z * (s0 + s1) / 2 + nz * von, s1 - s0, y1 - y0, w, col, ry); };
    const R = []; for (const [s, w] of GA[j].sort((p, q) => p[0] - q[0])) { const a = Math.max(0.15, s - w), q = Math.min(L - 0.15, s + w), l = R[R.length - 1]; if (l && a < l[1] + 0.45) l[1] = Math.max(l[1], q); else R.push([a, q]); }
    let s = 0; const steny = []; for (const [a, q] of R) { steny.push([s, a]); kus(a, q, BH, H, HR, ST); kus(a - 0.12, q + 0.12, BH - 0.1, BH + 0.5, 0.62, SI, 0.02); kus(a, q, BH - 0.32, BH - 0.1, 0.3, TM); for (const k of [a, q]) for (let y = 0; y < 3; y++) kus(k - 0.09, k + 0.09, y * 0.55 - 0.1, y * 0.55 + 0.45, 0.42, y % 2 ? 0x1c1c1c : ZL); if (q - a > naj.s) Object.assign(naj, { s: q - a, x: c[0] + x * (a + q) / 2 + nx * 0.36, z: c[1] + z * (a + q) / 2 + nz * 0.36, ry: Math.atan2(nx, nz) }); const lx = c[0] + x * (a + q) / 2 + nx * 0.7, lz = c[1] + z * (a + q) / 2 + nz * 0.7; b.box(lx, BH + 0.62, lz, 0.5, 0.18, 0.5, TM, ry); svetla.push([lx, BH + 0.52, lz, 0.42, 0.42]); s = q; } steny.push([s, L]);
    for (const [a, q] of steny) { const l = q - a; if (l < 0.02) continue; kus(a, q, -1.6, H, HR, ST); kus(a, q, -1.6, 0.55, HR + 0.1, SO); const n = Math.floor((l - 1.2) / 3.6); for (let k = 0; k < n; k++) { const o = a + l * (k + 0.5) / n; kus(o - 0.95, o + 0.95, 2.1, 4.5, HR + 0.05, 0xe4e2da); for (const [u, w] of [[-0.86, -0.03], [0.03, 0.86]]) for (const [y0, y1] of [[2.2, 3.27], [3.33, 4.4]]) kus(o + u, o + w, y0, y1, HR + 0.09, 0x39505a); } }
    kus(-0.05, L + 0.05, H - 0.22, H, HR + 0.16, SO);
  });
  plocha(O, -0.05, 0x8d8a82); // podlaha
  const DE = m.druh === 'depo'; if (DE) for (const [p, q] of V) { const L = Math.hypot(q[0] - p[0], q[1] - p[1]) + 0.04, ry = Math.atan2(-(q[1] - p[1]), q[0] - p[0]), x = (p[0] + q[0]) / 2, z = (p[1] + q[1]) / 2, nx = Math.sin(ry), nz = Math.cos(ry); b.box(x, -0.045, z, L, 0.03, 0.96, 0x2b2e30, ry); for (const e of [-1, 1]) { b.box(x + nx * e * 0.54, -0.035, z + nz * e * 0.54, L, 0.03, 0.12, ZL, ry); b.box(x + nx * e * 1.75, -0.043, z + nz * e * 1.75, L, 0.02, 0.09, 0xd8d6cc, ry); } } // rošt nad jamou a čiary
  if (rov) { // sedlová strecha, hrebeň pozdĺž dlhšej strany
    const [u0, u1, v0, v1] = B, dl = u1 - u0 >= v1 - v0, w = (dl ? v1 - v0 : u1 - u0) / 2, vy = Math.min(3.4, w * 0.34), a0 = (dl ? u0 : v0) - 0.5, a1 = (dl ? u1 : v1) + 0.5, s = dl ? (v0 + v1) / 2 : (u0 + u1) / 2, Q = (a, o, y) => (dl ? [a, y, s + o] : [s + o, y, a]), ob = (p, q, r, t, col) => { b.quad(p, q, r, t, col); b.quad(t, r, q, p, col); }, k = vy / w; for (const e of [-1, 1]) { ob(Q(a0, e * (w + 0.55), H - 0.55 * k), Q(a1, e * (w + 0.55), H - 0.55 * k), Q(a1, 0, H + vy), Q(a0, 0, H + vy), SR); ob(Q(a0, e * (w + 0.55), H - 0.55 * k - 0.16), Q(a1, e * (w + 0.55), H - 0.55 * k - 0.16), Q(a1, 0, H + vy - 0.16), Q(a0, 0, H + vy - 0.16), 0xf2e6ff); for (let a = a0 + 4; a < a1 - 4; a += 7.5) ob(Q(a, e * w * 0.72, H + vy * 0.28 + 0.06), Q(a + 3, e * w * 0.72, H + vy * 0.28 + 0.06), Q(a + 3, e * w * 0.38, H + vy * 0.62 + 0.06), Q(a, e * w * 0.38, H + vy * 0.62 + 0.06), 0x8fa9b3); }
    for (const a of [a0 + 0.5, a1 - 0.5]) { const p = Q(a, -w, H), q = Q(a, w, H), r = Q(a, 0, H + vy - 0.1); b.tri(p, q, r, ST); b.tri(p, r, q, ST); } for (let a = a0 + 3; a < a1 - 2; a += 6) { b.rod(Q(a, -w, H - 0.25), Q(a, w, H - 0.25), 0.09, SI, 4); for (const e of [-0.5, 0, 0.5]) b.rod(Q(a, e * w, H - 0.25), Q(a, e * w, H + vy * (1 - Math.abs(e)) - 0.2), 0.05, SI, 4); }
  } else { plocha(O, H + 0.05, SR === 0x6a3b32 || SR === 0x7d4a38 ? 0x565b5e : SR); plocha(O, H - 0.12, 0xf2e6ff, true); O.forEach((c, j) => { const e = O[(j + 1) % O.length], L = Math.hypot(e[0] - c[0], e[1] - c[1]); if (L > 0.2) b.box((c[0] + e[0]) / 2, H + 0.28, (c[1] + e[1]) / 2, L + 0.3, 0.56, 0.36, SO, Math.atan2(-(e[1] - c[1]), e[0] - c[0])); }); }
  // svetlá pod stropom a vybavenie popri stenách, ďaleko od koľají
  let n = 0; for (let u = B[0] + 4; u < B[1] - 2; u += 8) for (let v = B[2] + 3; v < B[3] - 1; v += 7) if (n < 40 && vnutri(O, u, v)) { b.box(u, H - 0.4, v, 1.5, 0.12, 0.3, 0xf2efe2); svetla.push([u, H - 0.48, v, 1.4, 0.24]); if (!rov && n % 2) b.box(u, H + 0.24, v, 3.2, 0.42, 1.7, 0xc9cdca).box(u, H + 0.47, v, 3, 0.06, 1.5, 0x8fa9b3); n++; }
  const volne = (x, z, r) => vnutri(O, x + r, z) && vnutri(O, x - r, z) && vnutri(O, x, z + r) && vnutri(O, x, z - r) && kolaj(x, z) > 2.5 + r * 0.6; let k = 0;
  for (let u = B[0] + 2; u < B[1] - 1.5 && k < 26; u += 2.6) for (const v of [B[2] + 1.1, B[3] - 1.1]) { if (!volne(u, v, 0.75)) continue; const t = DE ? (k * 5 + i) % 7 : [6, 7, 6, 4, 7][(k + i) % 5]; k++;
    if (t === 0) { b.box(u, 0.86, v, 2.1, 0.09, 0.8, 0x8a6a45); for (const e of [-0.9, 0.9]) b.box(u + e, 0.4, v, 0.12, 0.85, 0.7, 0x3d5a6b); b.box(u + 0.4, 1.05, v, 0.3, 0.3, 0.26, 0x3a6ea5); } // pracovný stôl so zverákom
    else if (t === 1) { b.box(u, 0.95, v, 1.1, 1.9, 0.5, 0x5e7f8f).box(u, 0.95, v + (v < 0 ? 0.26 : -0.26), 0.03, 1.8, 0.02, TM); } // skriňa
    else if (t === 2) for (const e of [-0.55, 0.55]) { b.rod([u + e, 0.46, v - 0.09], [u + e, 0.46, v + 0.05], 0.46, 0x565a5c, 18); b.rod([u - 0.7, 0.46, v], [u + 0.7, 0.46, v], 0.08, 0x6d7173, 8); } // dvojkolesie
    else if (t === 3) { b.box(u, 0.55, v, 1.2, 0.95, 0.6, 0xb3262b); for (let y = 0; y < 4; y++) b.box(u, 0.24 + y * 0.22, v + (v < 0 ? 0.31 : -0.31), 1.05, 0.16, 0.02, 0x8e1c20); } // vozík s náradím
    else if (t === 4) for (const [x, z] of [[-0.35, -0.2], [0.35, -0.15], [0, 0.35]]) b.rod([u + x, 0, v + z], [u + x, 0.88, v + z], 0.29, k % 2 ? 0x2f5f8f : 0x6d6f3a, 12); // sudy
    else if (t === 7) { b.box(u, 0.08, v, 1.2, 0.14, 0.8, 0x9b7443); for (let y = 0; y < 1 + (k % 3); y++) b.box(u, 0.42 + y * 0.56, v, 1.1, 0.52, 0.74, [0xb08a55, 0xd9d5c8, 0x6f8fa8][(k + y) % 3]); } // paleta s tovarom
    else if (t === 5) { b.box(u, 1.35, v, 0.62, 2.7, 0.62, 0x2a66a8).box(u, 0.12, v, 1.2, 0.24, 1.1, 0x23557f).box(u, 1.1, v + (v < 0 ? 0.5 : -0.5), 0.4, 0.22, 0.5, ZL); } // zdvíhací stojan
    else { b.box(u, 0.5, v, 1.5, 0.12, 0.6, SI).box(u, 1.2, v, 1.5, 0.12, 0.6, SI).box(u, 1.9, v, 1.5, 0.12, 0.6, SI); for (const e of [-0.7, 0.7]) b.box(u + e, 1, v, 0.08, 2, 0.6, SI); for (const [x, y] of [[-0.4, 0.75], [0.2, 0.7], [-0.1, 1.42], [0.45, 1.45]]) b.box(u + x, y, v, 0.42, 0.36, 0.42, k % 2 ? 0x9c7a4c : 0x4d6b52); } // regál
  }
  if (naj.s) { const w = Math.min(7, Math.max(3.4, naj.s * 0.95)), t = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 0.12), textMat(m.nazov.toUpperCase(), { bg: '#f3efe2', fg: '#1d2b3a', w: 1024, h: 123, frame: false })); t.position.set(naj.x, Math.min(H - 0.45, BH + 1.05), naj.z); t.rotation.y = naj.ry; G.add(t); }
  return { G, b, o: new Mur(1.1), t: new Mur(0.62), svetla };
}

export const DEPA_STAVBY = DEPA.map(depo);
