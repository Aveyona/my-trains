// Chodec, ktorý sa ocitol pred vlakom, uskočí nabok a počká, kým vlak prejde. Platí na každej koľaji: na priecestí, na vlečke aj v areáli, kde závory ani výstražník nie sú.
// Netýka sa človeka v koľajisku z mimoriadnej udalosti (src/nehody.js), pred ním treba naozaj zastaviť.
const VOLNE = 2 /* tak ďaleko od osi koľaje je bezpečne */, CAKA = 2.9 /* bližšie ku koľaji sa stojí, kým vlak prejde */, UTEK = 3.4;

/** h = { ces, net }, V = [[vozidlo, polovica dĺžky]], fx, fz = kam vlak ide, r = rýchlosť v m/s, dt = čas od minulého volania */
export function uhni(h, V, fx, fz, r, dt) {
  const { net } = h, A = h.ces.naCeste; if (!net || !A || !A.length || !V.length || r < 0.3) return; const px = -fz, pz = fx; let P = V[0], m = -1e9; for (const v of V) { const u = v[0].position.x * fx + v[0].position.z * fz + v[1]; if (u > m) { m = u; P = v; } } // P = vozidlo na čele
  const C = P[0].position, vpred = 6 + r * 2.4;
  for (const q of A) {
    if (q.koniec || q.skry || q.x === undefined || q.a === null) continue; let blizko = false;
    { const x = q.x - C.x, z = q.z - C.z, u = x * fx + z * fz - P[1]; blizko = u > -1 && u < vpred && Math.abs(x * px + z * pz) < 3 + u * u / 300 && Math.abs(q.y - C.y) < 3 + u * 0.04; }
    if (!blizko) for (const [G, L] of V) { const x = q.x - G.position.x, z = q.z - G.position.z; if (Math.abs(x) + Math.abs(z) > L * 1.5 + 5 || Math.abs(q.y - G.position.y) > 1.8) continue; const e = G.matrixWorld.elements, u = x * e[8] + z * e[10], b = x * e[0] + z * e[2]; if (Math.abs(u) < L + 1 && Math.abs(b) < 3) { blizko = true; break; } }
    if (!blizko) { q.uhs = 0; continue; } const n = net.near(q.x, q.z, 3); if (n >= CAKA) { q.uhs = 0; continue; } const k = net.yNear(q.x, q.z, 4); if (k === null || Math.abs(k - q.y) > 1.6) continue; if (n >= VOLNE && !q.uhs && q.p && !q.pm && q.stav !== 'odchadza' && q.stav !== 'prichadza') continue; // na nástupišti sa pri okraji stojí bežne
    if (!q.uhs) { const g = (net.near(q.x + px * 0.2, q.z + pz * 0.2, 3.5) - net.near(q.x - px * 0.2, q.z - pz * 0.2, 3.5)), s = q.tx !== undefined ? (q.tx * px + q.tz * pz) * (q.d || 1) : 0; q.uhs = n > 0.3 && Math.abs(g) > 0.05 ? Math.sign(g) : s < 0 ? -1 : 1; } // na bližšiu stranu; kto je v strede, dokončí krok tam, kam šiel
    q.hov = 0.4; q.hx = { x: q.x + px * q.uhs * 4, z: q.z + pz * q.uhs * 4 }; if (n >= VOLNE) continue;
    const u = Math.max(0.3, (q.x - C.x) * fx + (q.z - C.z) * fz - P[1]), t = Math.min(7, Math.max(UTEK, (VOLNE - n) * r / u * 1.3)) * dt; q.x += px * q.uhs * t; q.z += pz * q.uhs * t; q.ux = q.uz = q.gx = q.gz = 0; q.v = q.w = 1; q.f = (q.f || 0) + dt * 9; q.a = Math.atan2(-px * q.uhs, -pz * q.uhs);
  }
}
