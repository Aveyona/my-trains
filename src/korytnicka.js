// Korytnička (tools/uzkorozchodne.py --kor): kým ju správca nezapne, hra o jej koľajach ani staniciach nevie. Zapnutá: koľaje vidí každý, stanice len hráč, ktorý vlastní areál.
const KOR = /^kor_/, cfg = () => (globalThis.MYTN_CONFIG || {}).korytnica || {};
/** d = assets/siet/index.json. Stanice sú v zozname posledné (pole kor = [prvá, počet]), preto sa dajú vynechať bez zmeny čísel. */
export function odomkniSiet(d) {
  const [od, n] = d.kor || [0, 0]; if (!n || cfg().zap) return d;
  return { ...d, st: d.st.slice(0, od), c: d.c.filter((c) => !KOR.test(c[0])) };
}
/** cudzia stanica nemá meno, polohu ani rozchod, takže ju nenájde ponuka, hľadanie ani mapa. Číta sa vždy nanovo: kúpa a predaj areálu platí hneď, bez načítania hry. */
export function zamkniStanice(S, kor) {
  if (!kor || !cfg().zap) return S; for (const s of S.slice(kor[0], kor[0] + kor[1])) { s.kor = 1; for (const [k, bez] of [['name', ''], ['lon', 0], ['lat', 0], ['halt', true], ['rz', -1]]) { const v = s[k]; Object.defineProperty(s, k, { enumerable: true, get: () => (cfg().ma ? v : bez) }); } }
  return S;
}

let os = null; const nacitajOs = (zaklad) => os || (os = fetch(zaklad + 'korytnicka-os.json?v=1').then((r) => (r.ok ? r.json() : [])).catch(() => { os = null; return []; }));
const NA_TRATI = { path: 3, track: 3.4, service: 3.8, minor: 4.4, tertiary: 4.4 };
/** dnes vedie po telese trate cyklotrasa, lesná cesta alebo ulica: kde by ležali na koľaji, z mapy sa vynechajú, aby po trati nechodili ľudia ani autá. a = cesty dlaždice, X, Z = prevod na metre */
export async function bezCiestNaTrati(a, zaklad, X, Z) {
  if (!cfg().zap || !zaklad) return; const d = await nacitajOs(zaklad), P = []; let u = 0, v = 0; for (let i = 0; i < d.length; i += 2) { u += d[i]; v += d[i + 1]; P.push([X(u / 1e6), Z(v / 1e6)]); }
  for (let j = a.length - 1; j >= 0; j--) {
    const f = a[j], r = NA_TRATI[f.c]; if (f.t !== 2 || !r) continue; const S = []; for (let i = 1; i < P.length; i++) { const p = P[i - 1], q = P[i]; if (Math.max(p[0], q[0]) > f.x0 - r && Math.min(p[0], q[0]) < f.x1 + r && Math.max(p[1], q[1]) > f.z0 - r && Math.min(p[1], q[1]) < f.z1 + r) S.push([p[0], p[1], q[0] - p[0], q[1] - p[1]]); } if (!S.length) continue;
    const na = (x, z, dx, dz) => S.some(([sx, sz, ex, ez]) => { const l = ex * ex + ez * ez, t = Math.max(0, Math.min(1, ((x - sx) * ex + (z - sz) * ez) / l)); return Math.hypot(sx + ex * t - x, sz + ez * t - z) < r && Math.abs(ex * dx + ez * dz) > 0.9 * Math.sqrt(l) * Math.hypot(dx, dz); });
    const O = []; let zm = 0; for (const g of f.r) { let c = null; for (let i = 2; i < g.length; i += 2) { const x = g[i - 2], z = g[i - 1], dx = g[i] - x, dz = g[i + 1] - z, n = Math.max(1, Math.ceil(Math.hypot(dx, dz) / 12)); for (let k = 0; k < n; k++) { if ((dx || dz) && na(x + dx * (k + 0.5) / n, z + dz * (k + 0.5) / n, dx, dz)) { c = null; zm = 1; continue; } if (!c) O.push(c = [x + dx * k / n, z + dz * k / n]); c.push(x + dx * (k + 1) / n, z + dz * (k + 1) / n); } } }
    if (!zm) continue; a.splice(j, 1, ...O.map((o) => { const g = new Float32Array(o); let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < g.length; i += 2) { x0 = Math.min(x0, g[i]); x1 = Math.max(x1, g[i]); z0 = Math.min(z0, g[i + 1]); z1 = Math.max(z1, g[i + 1]); } return { ...f, r: [g], x0, x1, z0, z1 }; }));
  }
}
