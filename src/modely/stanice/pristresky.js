// Čakárne a prístrešky na malých zastávkach: otvorené ku koľaji, s lavičkou, cestovným poriadkom a názvom zastávky.
// w, d, h = šírka, hĺbka a výška pri prednej hrane; c = farba stien, r = farba strechy, ram = farba kostry.
// typ: p = vlnitý plech, b = dosky, s = sklo v ráme, m = murovaný, n = strecha na stĺpoch s nízkou zadnou stenou, t = len tabuľa s lavičkou.
// otv = otvor v prednej stene [od, do] v podieloch šírky, sedlo = prevýšenie sedlovej strechy, modra = biely názov na modrej tabuli.
import { stavebnica } from './stavebnica.js';

const tmav = (c, k) => ((((c >> 16) & 255) * k) << 16) | (((((c >> 8) & 255) * k) & 255) << 8) | (((c & 255) * k) & 255);
export function pristresok(o) {
  const { w = 4, d = 2.2, h = 2.5, typ = 'p', c = 0x7f8c86, r = tmav(c, 0.6), ram = tmav(c, 0.7), otv = [0.25, 0.75], sedlo = 0, modra = 0, dl = 1.5, lampa = 1, kraj = 1, F = 0.35, podlazia = 1, ...zv } = o;
  const postav = (nazov, textMat) => {
    const S = stavebnica({ F, OM: c, SOK: tmav(c, 0.75), vs: 0.35, KR: r, LEM: tmav(r, 0.8) }, textMat), { b } = S, H = F + h, Hz = sedlo ? H : H - 0.3, TX = nazov.toUpperCase(), M = modra ? { bg: '#2549a0', fg: '#ffffff' } : { bg: '#e9e6dc', fg: '#2f2c28' }, tw = Math.min(Math.max(1.8, TX.length * 0.2), Math.max(w, 2.6)), th = Math.min(0.5, tw * 1.7 / TX.length + 0.1);
    // stena medzi dvomi bodmi: a, e = konce, y0, y1 = výšky na konci a, y2 = horná výška na konci e
    const stena = (x0, z0, x1, z1, y0, y1) => {
      const l = Math.hypot(x1 - x0, z1 - z0), pz = Math.abs(z1 - z0) > Math.abs(x1 - x0), X = (x0 + x1) / 2, Z = (z0 + z1) / 2, y = (y0 + y1) / 2, v = y1 - y0; if (l < 0.05) return;
      const kv = (u, hr, s, V, Y, f) => (pz ? b.box(X, Y, z0 + u, hr, V, s, f) : b.box(x0 + u, Y, Z, s, V, hr, f));
      if (typ === 'm') { kv(l / 2, 0.24, l, v, y, c); kv(l / 2, 0.28, l + 0.02, 0.4, y0 + 0.2, tmav(c, 0.72)); return; }
      if (typ === 's' || typ === 'n') { kv(l / 2, 0.025, l, v - 0.25, y + 0.1, typ === 's' ? 0xb4c8ce : c); const n = Math.max(1, Math.round(l / 1.1)); for (let i = 0; i <= n; i++) kv(l * i / n, 0.07, 0.07, v, y, ram); for (const q of [y0 + 0.2, y0 + v * 0.5, y1 - 0.04]) kv(l / 2, 0.06, l, 0.06, q, ram); return; }
      kv(l / 2, 0.05, l, v, y, c); const k = typ === 'b' ? 0.2 : 0.16, n = Math.floor(l / k), f = tmav(c, typ === 'b' ? 0.62 : 0.84); for (let i = 1; i < n; i++) kv(i * l / n, typ === 'b' ? 0.06 : 0.09, typ === 'b' ? 0.025 : 0.06, v - 0.04, y, f); for (const u of [0, l]) kv(u, 0.1, 0.1, v, y, ram);
    };
    if (typ === 't') { for (const x of [w / 2 - tw / 2 + 0.15, w / 2 + tw / 2 - 0.15]) b.rod([x, F - 0.4, d], [x, F + 2.5, d], 0.04, 0x8d9498, 8); S.tab(TX, tw, th, w / 2, F + 2.3, d - 0.08, Math.PI, M); S.lavicka(w / 2, d - 0.35, { w: 1.7 }); }
    else {
      const nizka = typ === 'n', Y0 = F, a = otv[0] * w, e = otv[1] * w; stena(0, d, w, d, nizka ? F + 0.3 : Y0, nizka ? F + 1.7 : Hz);
      if (!nizka) { for (const x of [0, w]) stena(x, 0, x, d, Y0, Hz); if (!sedlo) for (const x of [0, w]) { const f = typ === 'm' ? 0.12 : 0.03, q = [[0, Hz, 0], [0, H, 0], [0, Hz, d]]; for (const s of [-f, f]) { const T = q.map(([, y, z]) => [x + s, y, z]); b.tri(T[0], T[1], T[2], c); b.tri(T[0], T[2], T[1], c); } } const vp = typ === 's' ? F + 1.1 : H - 0.45; if (a > 0.3) stena(0, 0, a, 0, Y0, vp); if (e < w - 0.3) stena(e, 0, w, 0, Y0, vp); if (typ !== 's') stena(0, 0, w, 0, H - 0.45, H); }
      const n = Math.max(1, Math.round(w / 3)); if (nizka || typ === 's') for (let i = 0; i <= n; i++) for (const [z, y] of [[0, H], [d, Hz]]) b.box(w * i / n, (F + y) / 2, z, 0.1, y - F, 0.1, ram);
      if (sedlo) S.sedlo(0, 0, w, 0, d, H, H + sedlo, { pe: 0.35, pr: 0.3, st: c }); else S.pult(-0.25, w + 0.25, d + 0.3, Hz + 0.04 - 0.3 * 0.3 / d, -0.45, H + 0.04 + 0.45 * 0.3 / d, { c: r, l: tmav(r, 0.75), pod: tmav(r, 0.9) });
      S.lavicka(w / 2, d - 0.45, { w: Math.min(3.4, w * 0.62) }); S.tab(TX, tw, th, w / 2, sedlo ? H - 0.1 : H + 0.22, sedlo ? -0.42 : -0.5, Math.PI, M); b.box(Math.min(w - 0.5, e + 0.3), F + 1.5, a > 0.3 || nizka ? -0.08 : d - 0.12, 0.5, 0.7, 0.03, 0xf0efe8);
    }
    S.kos(w + 0.5, 0.1); S.dlazba(-kraj, w + kraj, -dl, d + 0.25, { c: 0x968f84 }); if (lampa) S.nizka(-0.6, F, -0.3, -1, 4.6); return S.von();
  };
  return { zem: F - 0.1, podlazia, obrys: [[0, 0], [w, 0], [w, d], [0, d]], casti: [[0, w, typ === 't' ? d - 0.7 : 0, d]], plocha: [-kraj - 0.6, w + kraj + 0.6, -dl - 0.1, d + 1], stred: [w / 2, d / 2], dosah: 45, dlazba: [-kraj, w + kraj, -dl, 0.1, F], perony: { dlazba: 0x968f84, hrana: 0xa39b8c, bok: 0x6f685c, pas: [0xe6e2d6, 0x6b645a], krok: 1.2 }, ...zv, postav };
}
