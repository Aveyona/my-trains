// Kresby oblakov pre editor My Planes na obyčajné plátno (2D): náhľad druhu v zozname, rez oblakom zboku a oblak na mape zhora.
// Tvar berie z kľúča tvar v src/planes/oblaky-druhy.js, hustotu (kr) a množstvo (mn) z objektu oblaku. Všetko je rovnaké pri každom kreslení, náhoda sa ráta z čísla.
const med = (x, a, b) => Math.max(a, Math.min(b, x)), nah = (i, s) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
const hex = (f) => [1, 3, 5].map((i) => parseInt(f.slice(i, i + 2), 16)), rgba = (c, a) => `rgba(${c.map(Math.round).join()},${med(a, 0, 1).toFixed(3)})`, mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k), TMA = [70, 80, 94];
export const semeno = (k) => { let s = 7; for (const z of String(k)) s = (s * 31 + z.charCodeAt(0)) % 9973; return s; };
const krytie = (kr) => 0.4 + med(kr, 0, 100) / 170;

/** jedna kopa: rovný spodok na y = dno, šírka asi 2,6 s, výška asi 1,3 s */
function kopka(q, cx, dno, s, f, tien, a, sd = 0) {
  q.save(); q.beginPath(); q.rect(cx - s * 2, dno - s * 2.2, s * 4, s * 2.2); q.clip(); const G = q.createLinearGradient(0, dno - s * 1.3, 0, dno); G.addColorStop(0, rgba(f, a)); G.addColorStop(0.55, rgba(f, a)); G.addColorStop(1, rgba(mix(f, TMA, tien), a)); q.fillStyle = G; q.beginPath();
  for (const [x, y, r] of [[-0.95, 0.05, 0.5], [-0.42, -0.42 - nah(1, sd) * 0.15, 0.6], [0.28, -0.55 - nah(2, sd) * 0.2, 0.68], [0.95, -0.02, 0.48], [0, 0, 0.8]]) { q.moveTo(cx + (x + r) * s, dno + y * s); q.arc(cx + x * s, dno + y * s, r * s, 0, 7); } q.fill(); q.restore();
}
/** zrážky pod spodkom oblaku až po zem */
function zrazky(q, x0, w, dno, zem, zr) { if (!zr || zem <= dno + 2) return; q.save(); q.strokeStyle = zr === 1 ? 'rgba(70,100,140,.35)' : 'rgba(30,70,160,.55)'; q.lineWidth = zr === 3 ? 1.6 : 1.1; q.setLineDash(zr === 1 ? [2, 4] : []); q.beginPath(); for (let x = x0 + 5; x < x0 + w - 2; x += zr === 3 ? 6 : 9) { q.moveTo(x + 3, dno); q.lineTo(x - 3, zem); } q.stroke(); q.restore(); }

/** oblak zboku do obdĺžnika: x0, w = šírka miesta, vrch a dno = y vrchu a spodku, zem = y zeme (pre zrážky), u = { kr, mn } */
export function zboku(q, d, x0, w, vrch, dno, zem, u = {}, sd = 1) {
  const f = hex(d.f), a = krytie(u.kr ?? d.vzor.kr), mn = (u.mn ?? d.vzor.mn) / 100, h = Math.max(3, dno - vrch), cx = x0 + w / 2;
  if (d.tvar === 'kopa') { const n = Math.max(1, Math.round(1 + mn * 3)), s = Math.min(h / 1.3, w / (n * 2.5)); for (let i = 0; i < n; i++) kopka(q, x0 + w * (i + 0.5) / n + (nah(i, sd) - 0.5) * s * 0.5, dno, s * (0.75 + nah(i, sd + 3) * 0.25), f, d.tien, a, sd + i); }
  else if (d.tvar === 'veza') {
    zrazky(q, cx - w * 0.2, w * 0.4, dno, zem, d.zr); const G = q.createLinearGradient(0, vrch, 0, dno); G.addColorStop(0, rgba(f, 0.97)); G.addColorStop(0.45, rgba(mix(f, TMA, 0.25), 0.97)); G.addColorStop(1, rgba(mix(f, [38, 46, 60], d.tien), 0.97)); q.fillStyle = G; q.beginPath(); const B = w * 0.2;
    q.save(); q.beginPath(); q.rect(x0 - 4, vrch - 4, w + 8, dno - vrch + 4); q.clip(); q.beginPath(); q.ellipse(cx, vrch + h * 0.08, w * 0.48, Math.max(2.5, h * 0.075), 0, 0, 7); q.ellipse(cx, vrch + h * 0.17, w * 0.3, Math.max(3, h * 0.1), 0, 0, 7);
    for (let i = 0; i < 9; i++) { const t = i / 8, r = Math.min(B, h * 0.3) * (1.15 - 0.4 * t) * (0.85 + nah(i, sd) * 0.3), y = dno - r * 0.35 - t * (h * 0.8 - r), x = cx + (nah(i, sd + 5) - 0.5) * B * 0.9 * (1 - t); q.moveTo(x + r, y); q.arc(x, y, r, 0, 7); } q.fill(); q.restore();
    if (zem > dno + 8) { q.beginPath(); q.moveTo(cx + 3, dno + 1); q.lineTo(cx - 3, dno + (zem - dno) * 0.45); q.lineTo(cx + 2, dno + (zem - dno) * 0.4); q.lineTo(cx - 2, zem - 1); q.strokeStyle = '#ffd23c'; q.lineWidth = 1.8; q.lineJoin = 'round'; q.stroke(); }
  } else if (d.tvar === 'vrstva') {
    zrazky(q, x0, w, dno, zem, d.zr); const G = q.createLinearGradient(0, vrch, 0, dno); G.addColorStop(0, rgba(f, a)); G.addColorStop(1, rgba(mix(f, TMA, d.tien), a)); q.fillStyle = G; const n = mn > 0.93 ? 1 : 2 + Math.round(mn * 2), dl = w * (mn > 0.93 ? 1 : med(mn, 0.15, 0.9)) / n;
    for (let i = 0; i < n; i++) { const x = n === 1 ? x0 : x0 + (w - dl) * (i / (n - 1)); q.beginPath(); q.roundRect(x, vrch, dl, h, Math.min(h / 2, 7)); q.fill(); }
  } else if (d.tvar === 'ovce') {
    const s = med(d.id === 'cc' ? h * 0.55 : d.id === 'sc' ? h * 1.1 : h * 0.8, 2.5, w / 8), krok = s * (d.id === 'sc' ? 1.55 : 2.5), n = Math.floor(w / krok), rad = d.id === 'sc' ? 1 : 2; for (let j = 0; j < rad; j++) for (let i = 0; i < n; i++) { if (nah(i + j * 31, sd) > mn + 0.12) continue; kopka(q, x0 + krok * (i + 0.5 + j * 0.5), dno - j * s * 1.25, s * (0.8 + nah(i, sd + j) * 0.3) * 0.72, f, d.tien, a, sd + i + j * 7); }
  } else if (d.tvar === 'riasa') {
    const n = Math.max(2, Math.round(2 + mn * 9)); q.save(); q.lineCap = 'round'; q.strokeStyle = rgba(f, a * 0.95); for (let i = 0; i < n; i++) { const x = x0 + w * (0.04 + 0.8 * nah(i, sd)), y = vrch + h * (0.15 + 0.8 * nah(i, sd + 2)), l = w * (0.16 + 0.2 * nah(i, sd + 4)), k = Math.max(3, h * 0.32); q.lineWidth = 1 + nah(i, sd + 6) * 1.6; q.beginPath(); q.moveTo(x, y); q.bezierCurveTo(x + l * 0.4, y + 1, x + l * 0.8, y - k * 0.25, x + l, y - k); q.stroke(); } q.restore();
  } else { const G = q.createLinearGradient(0, vrch - 2, 0, dno + 2); G.addColorStop(0, rgba(f, 0)); G.addColorStop(0.3, rgba(f, a * (0.45 + 0.5 * mn))); G.addColorStop(0.75, rgba(mix(f, TMA, d.tien), a * (0.45 + 0.5 * mn))); G.addColorStop(1, rgba(f, 0)); q.fillStyle = G; q.fillRect(x0, vrch - 2, w, h + 4); }
}

/** náhľad druhu do plátna c: obloha, zem, oblak a vpravo pásik výšok 0 až 12 km s vyznačeným miestom oblaku */
export function nahlad(c, d, u = {}) {
  const p = Math.min(2, globalThis.devicePixelRatio || 1), w = c.clientWidth || c.width, h = c.clientHeight || c.height; if (!w || !h) return; c.width = w * p; c.height = h * p; const q = c.getContext('2d'); q.scale(p, p);
  const G = q.createLinearGradient(0, 0, 0, h); G.addColorStop(0, d.ur === 'v' ? '#1f5f9c' : '#2f79b5'); G.addColorStop(1, '#bfe0f0'); q.fillStyle = G; q.fillRect(0, 0, w, h); const W = w - 12, zem = h - Math.max(5, h * 0.1);
  if (d.tvar === 'zavoj') { const x = W * 0.68, y = h * 0.36, S = q.createRadialGradient(x, y, 0, x, y, h * 0.34); S.addColorStop(0, '#fffbe0'); S.addColorStop(0.18, 'rgba(255,248,210,.95)'); S.addColorStop(0.24, 'rgba(255,248,210,.12)'); if (d.id === 'cs') { S.addColorStop(0.8, 'rgba(255,255,255,.05)'); S.addColorStop(0.9, 'rgba(255,255,255,.75)'); } S.addColorStop(1, 'rgba(255,255,255,0)'); q.fillStyle = S; q.fillRect(0, 0, W, h); }
  const M = { kopa: [0.3, 0.74], veza: [0.06, 0.66], vrstva: d.id === 'ns' ? [0.2, 0.58] : [0.5, 0.66], ovce: d.ur === 'n' ? [0.42, 0.66] : d.ur === 's' ? [0.3, 0.52] : [0.2, 0.36], riasa: [0.1, 0.6], zavoj: d.id === 'as' ? [0.12, 0.7] : [0.1, 0.62] }[d.tvar];
  zboku(q, d, 4, W - 8, h * M[0], h * M[1], zem, u, d.q + 3);
  q.fillStyle = '#4f6e3c'; q.beginPath(); q.moveTo(0, h); q.lineTo(0, zem + 2); q.quadraticCurveTo(W * 0.25, zem - 4, W * 0.5, zem + 1); q.quadraticCurveTo(W * 0.78, zem + 5, W, zem - 1); q.lineTo(W, h); q.fill();
  const Y = (m) => h - 2 - m / 12000 * (h - 4), dno = u.dno ?? d.vzor.dno, vrch = u.vrch ?? d.vzor.vrch; q.fillStyle = 'rgba(4,26,30,.82)'; q.fillRect(W, 0, 12, h); q.fillStyle = 'rgba(255,255,255,.28)'; for (let m = 2000; m < 12000; m += 2000) q.fillRect(W, Y(m), 12, 1); q.fillStyle = '#7fe3c4'; q.fillRect(W + 3, Y(Math.min(12000, vrch)), 6, Math.max(2, Y(dno) - Y(Math.min(12000, vrch))));
}

/** oblak na mape zhora: kruh so stredom x, y a polomerom r v bodoch obrazovky */
export function zhora(g, d, x, y, r, u) {
  const f = hex(d.f), a = krytie(u.kr) * 0.9, mn = (u.mn === undefined ? 100 : u.mn) / 100, sd = semeno(u.k || d.id), kruh = (st) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = st; g.fill(); }, prech = (c, k, stred = 0.7) => { const G = g.createRadialGradient(x, y, r * 0.15, x, y, r); G.addColorStop(0, rgba(c, k)); G.addColorStop(stred, rgba(c, k)); G.addColorStop(1, rgba(c, 0)); return G; };
  if (r < 15) return kruh(prech(d.tvar === 'veza' ? [61, 71, 87] : f, a));
  if (d.tvar === 'veza') { kruh(prech([61, 71, 87], 0.92)); g.beginPath(); g.ellipse(x + r * 0.12, y - r * 0.08, r * 0.78, r * 0.62, 0.4, 0, 7); g.strokeStyle = 'rgba(233,237,243,.55)'; g.lineWidth = Math.max(2, r * 0.09); g.stroke(); return; }
  if (d.tvar === 'vrstva' || d.tvar === 'zavoj') { const k = a * (d.tvar === 'zavoj' ? 0.55 : 0.95) * (0.4 + 0.6 * mn), c = mix(f, TMA, d.tien * 0.6); kruh(prech(c, k, 0.82)); if (mn < 0.93) { g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.clip(); g.globalCompositeOperation = 'destination-out'; const n = Math.round((1 - mn) * 9) + 1; for (let i = 0; i < n; i++) { const t = nah(i, sd) * 6.28, e = Math.sqrt(nah(i, sd + 1)) * r * 0.8; g.beginPath(); g.ellipse(x + Math.cos(t) * e, y + Math.sin(t) * e, r * (0.16 + 0.2 * nah(i, sd + 2)), r * 0.1, nah(i, sd + 3) * 3, 0, 7); g.fillStyle = 'rgba(0,0,0,.8)'; g.fill(); } g.restore(); } return; }
  g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.clip();
  if (d.tvar === 'riasa') { const n = Math.round(4 + mn * 30), t = 0.5 + (sd % 10) * 0.05; g.lineCap = 'round'; g.strokeStyle = rgba(f, Math.min(1, a * 1.5)); for (let i = 0; i < n; i++) { const e = Math.sqrt(nah(i, sd)) * r * 0.92, o = nah(i, sd + 1) * 6.28, X = x + Math.cos(o) * e, Y = y + Math.sin(o) * e, l = r * (0.18 + 0.25 * nah(i, sd + 2)); g.lineWidth = Math.max(1.3, r * 0.028) * (0.7 + nah(i, sd + 3)); g.beginPath(); g.moveTo(X - Math.cos(t) * l, Y + Math.sin(t) * l); g.quadraticCurveTo(X, Y - l * 0.08, X + Math.cos(t) * l, Y - Math.sin(t) * l * 1.2); g.stroke(); } }
  else { const pr = d.tvar === 'kopa' ? med(r * 0.2, 6, 60) : med(r * (d.id === 'cc' ? 0.06 : d.id === 'ac' ? 0.1 : 0.15), 3, 42), n = Math.round(med(mn * (r / pr) ** 2 * 0.5, 1, 110)), c = rgba(f, a), t = rgba(mix(f, TMA, d.tien), a * 0.9);
    for (let i = 0; i < n; i++) { const e = Math.sqrt((i + 0.5) / n) * (r - pr * 0.6), o = i * 2.39996 + sd, s = pr * (0.7 + 0.6 * nah(i, sd)), X = x + Math.cos(o) * e + (nah(i, sd + 1) - 0.5) * pr, Y = y + Math.sin(o) * e + (nah(i, sd + 2) - 0.5) * pr; if (d.tien > 0.1) { g.beginPath(); g.arc(X + s * 0.18, Y + s * 0.22, s, 0, 7); g.fillStyle = t; g.fill(); } g.beginPath(); g.arc(X, Y, s, 0, 7); g.arc(X + s * 0.8, Y + s * 0.15, s * 0.7, 0, 7); g.arc(X - s * 0.75, Y + s * 0.2, s * 0.62, 0, 7); g.fillStyle = c; g.fill(); } }
  g.restore();
}
