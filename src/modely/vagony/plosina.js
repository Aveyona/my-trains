// Zdvíhacia plošina pre vozíčkarov pri stredných dverách vozňa. Zložená stojí zvislo vo dverách, vysunie sa von, sklopí a spustí na nástupište.
import * as THREE from 'three';
import { Builder } from '../../build.js';

const F = 1.25, XS = 1.19, XV = 1.56, DL = 1.12, SIR = 0.84, ZS = -0.55, RAM = 0x8d9294, PLECH = 0x5f6668, ZLT = 0xe8bd1c, CI = 0x17191b, OC = 0xb9bdbb, STLP = [1.22, F + 0.98], VZP = 0.78;
const hlad = (x, a, b) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
let G = null;
/** siete spoločné pre všetky vozne: doska leží od závesu smerom +x, stĺpik stojí na závese, rameno je dlhé 1 m pozdĺž +x */
function siete() {
  if (G) return G; const d = new Builder(), z0 = -SIR / 2; d.box(DL / 2, 0, 0, DL, 0.03, SIR, PLECH); for (const s of [-1, 1]) d.box(DL / 2, 0.02, s * (SIR / 2 - 0.012), DL + 0.006, 0.05, 0.03, RAM);
  for (let i = 0; i < 12; i++) d.box(DL - 0.03, 0.0165, z0 + SIR * (i + 0.5) / 12, 0.06, 0.004, SIR / 12, i % 2 ? CI : ZLT); for (let i = 1; i < 9; i++) d.box(i * DL / 9.6, 0.017, 0, 0.012, 0.004, SIR - 0.1, 0x7b8285); d.box(0.02, 0.05, 0, 0.03, 0.1, SIR - 0.02, RAM);
  const m = new Builder(); m.rod([0, 0, 0], [0, VZP, 0], 0.02, ZLT, 12).rod([0, VZP, 0], [0.55, VZP, 0], 0.017, ZLT, 10).rod([0.55, VZP, 0], [0.55, 0.42, 0], 0.017, ZLT, 10).rod([0, 0.42, 0], [0.55, 0.42, 0], 0.014, ZLT, 10);
  const r = new Builder(); r.box(0.5, 0, 0, 1, 0.05, 0.045, OC); return (G = [d.build(), m.build(), r.build()]);
}
export const HORE = 0.46; // poloha, v ktorej je doska vysunutá vo výške podlahy vozňa; 1 = dole
/** kde je doska pri polohe p a výške nástupišťa Y: x = stred, x0 a x1 = kraje od osi vozňa, z = stred od stredu dverí, sz = polovica šírky, y = výška */
export function doska(p, Y) { const h = geom(p, Y); return { x: h.x + DL / 2, x0: h.x, x1: h.x + DL, z: ZS, sz: SIR / 2, y: h.y + 0.017 }; }
const geom = (p, Y) => ({ x: XS + (XV - XS) * hlad(p, 0, 0.22), u: hlad(p, 0.12, 0.42), y: F + 0.03 - (F + 0.03 - Math.min(F, Y ?? 0.55) - 0.02) * hlad(p, HORE, 1) });
/** plošiny vozňa s dverami dvv vložené do skupiny K */
export function plosiny(K, dvv, mat) {
  const L = []; dvv.forEach((q, i) => { if (!q.pl) return; const g = new THREE.Group(), [d, m, r] = siete().map((x) => { const o = new THREE.Mesh(x, mat); o.castShadow = o.receiveShadow = true; g.add(o); return o; }); g.position.z = q.z + ZS; if (q.s < 0) { g.rotation.y = Math.PI; } K.add(g); L.push({ i, d, m, r, f: q.s }); }); poloz(L, [], []); return L;
}
/** P[i] = 0 zložená až 1 spustená, Y[i] = výška nástupišťa v súradniciach vozňa */
export function poloz(L, P, Y) {
  for (const { i, d, m, r, f } of L) { const { x, u, y } = geom(P[i] || 0, Y[i]), zm = -f * (SIR / 2 + 0.03);
    d.position.set(x, y, 0); d.rotation.z = Math.PI / 2 * (1 - u); m.position.set(x, y, zm); m.scale.x = Math.max(0.05, u); const dx = x - STLP[0], dy = y + VZP - 0.05 - STLP[1]; r.position.set(STLP[0], STLP[1], zm); r.rotation.z = Math.atan2(dy, dx); r.scale.x = Math.max(0.06, Math.hypot(dx, dy)); }
}
