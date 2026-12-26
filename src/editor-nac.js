// Obrazovka načítania map editora: skutočná koľajová sieť Slovenska sa rozsvecuje od cieľového miesta podľa toho, koľko je hotové, na konci sa kamera ponorí do krajiny.
// Samostatný malý súbor (assets/editor-nac.js), beží skôr než editor. Kreslí sa vo vlákne na pozadí, preto sa neseká, ani keď editor stavia krajinu.

/** kreslenie; funkcia sa posiela do vlákna ako text, preto nesmie používať nič zvonka */
function malba(posli) {
  let cv, g, w = 1, h = 1, dpr = 1, p = 0, ps = 0, T = null, ciel = [0, 0], cil = [0, 0], meno = '', bezi = false, koniec = 0, pokoj = false, t0 = 0, last = 0, L = [], B = null, S = [], iskry = [], uzly = new Map(), R = 0, od = 0;
  const OR = '232,113,58', ZL = '255,196,120', km = (lon, lat) => [(lon - 19.45) * 73, -(lat - 48.68) * 111.2], sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const kluc = (x, z) => Math.round(x * 12) + ',' + Math.round(z * 12);
  const vzdial = () => { for (const l of L) { let m = 1e9; for (let i = 0; i < l.b.length; i += 2) m = Math.min(m, Math.hypot(l.b[i] - ciel[0], l.b[i + 1] - ciel[1])); l.d = m; } for (const s of S) s.d = Math.hypot(s.x - ciel[0], s.z - ciel[1]); };
  function data(d) {
    const roz = (P, o) => { let a = 0, b = 0; const r = []; for (let i = o; i < P.length; i += 2) { a += P[i]; b += P[i + 1]; r.push(...km(a / 1e4, b / 1e4)); } return r; };
    B = roz(d.h, 0); L = d.t.map((q) => ({ hl: q[0], b: roz(q, 1), d: 0 })).filter((l) => l.b.length > 3); uzly = new Map();
    for (const l of L) for (const e of [0, 1]) { const k = e ? kluc(l.b[l.b.length - 2], l.b[l.b.length - 1]) : kluc(l.b[0], l.b[1]); if (!uzly.has(k)) uzly.set(k, []); uzly.get(k).push([l, e]); } vzdial();
  }
  const nova = () => { const V = L.filter((l) => l.d < R - 6 && l.b.length > 4); if (!V.length) return null; const l = V[Math.random() * V.length | 0], e = Math.random() < 0.5 ? 1 : 0; return { l, e, i: 0, k: 0, v: 9 + Math.random() * 9, st: [], z: 0 }; };
  const bod = (l, e, i) => { const n = l.b.length / 2, j = e ? n - 1 - i : i; return [l.b[2 * j], l.b[2 * j + 1]]; };
  function kresli(t) {
    if (!bezi) return; const dt = Math.min(0.05, (t - last) / 1000 || 0.016); last = t; ps += (p - ps) * (1 - Math.exp(-dt * (koniec ? 9 : 2.6))); const cas = (t - t0) / 1000, K = koniec ? Math.min(1, (t - koniec) / 950) : 0, K3 = K * K * (3 - 2 * K); for (const i of [0, 1]) cil[i] += (ciel[i] - cil[i]) * (1 - Math.exp(-dt * 2.2));
    const uvod = pokoj ? 1 : 1 - Math.pow(1 - Math.min(1, cas / 1.8), 3), F = h, D0 = Math.max(465 * F / (w * 0.94), 300), blizko = 0.16 * ps, D = (D0 * (1.35 - 0.35 * uvod) * (1 - blizko)) * Math.pow(pokoj ? 1 : 0.012, K3), pi = pokoj ? 0.95 : 0.62 + 0.16 * ps + 0.5 * K3, ya = pokoj ? 0 : 0.2 * Math.sin(cas * 0.17 - 0.5) + 0.5 * K3, u = Math.min(1, 0.45 * ps + K3), lx = cil[0] * u, lz = cil[1] * u, ca = Math.cos(ya), sa = Math.sin(ya), cb = Math.cos(pi), sb = Math.sin(pi), CX = w / 2, CY = h * 0.44;
    const P = (x, y, z) => { const dx = x - lx, dz = z - lz, rx = dx * ca - dz * sa, f = -(dx * sa + dz * ca), q = D + f * cb - y * sb; return q < D * 0.04 + 0.5 ? null : [CX + rx / q * F, CY - (f * sb + y * cb) / q * F, q]; };
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.globalCompositeOperation = 'source-over'; const poz = g.createRadialGradient(CX, CY, 0, CX, CY, Math.max(w, h) * 0.75); poz.addColorStop(0, '#1b2a22'); poz.addColorStop(0.55, '#101a16'); poz.addColorStop(1, '#070b0a'); g.fillStyle = poz; g.fillRect(0, 0, w, h);
    // sieť poludníkov a rovnobežiek
    g.lineWidth = 1; g.strokeStyle = 'rgba(160,205,180,.07)'; g.beginPath(); for (let a = -360; a <= 360; a += 24) { for (const [m, n] of [[[a, -240], [a, 240]], [[-360, a * 0.667], [360, a * 0.667]]]) { let pr = null; for (let k = 0; k <= 12; k++) { const q = P(m[0] + (n[0] - m[0]) * k / 12, -9, m[1] + (n[1] - m[1]) * k / 12); if (q) pr ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); pr = q; } } } g.stroke();
    R = 330 * sm(0.02, 0.97, ps) + (B ? 3 : 0);
    if (B) { // Slovensko ako doska: bok, plocha, svietiaca hranica
      const a = sm(0, 0.9, (t - od) / 1000), H = [], S2 = []; for (let i = 0; i < B.length; i += 2) { const q = P(B[i], 0, B[i + 1]), r = P(B[i], -7, B[i + 1]); H.push(q); S2.push(r); }
      g.globalAlpha = a; g.fillStyle = '#0a100d'; g.beginPath(); for (let i = 0; i < H.length; i++) { const j = (i + 1) % H.length, q = H[i], r = H[j], s = S2[j], v = S2[i]; if (!q || !r || !s || !v) continue; g.moveTo(q[0], q[1]); g.lineTo(r[0], r[1]); g.lineTo(s[0], s[1]); g.lineTo(v[0], v[1]); } g.fill(); g.strokeStyle = 'rgba(150,215,175,.10)'; g.lineWidth = 1; g.stroke();
      const cesta = (X) => { g.beginPath(); let pr = 0; for (const q of X) if (q) { pr ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); pr = 1; } g.closePath(); }; cesta(H); const c = P(cil[0], 0, cil[1]), gr = c ? g.createRadialGradient(c[0], c[1], 0, c[0], c[1], Math.max(60, R * F / c[2] * 1.15)) : null; if (gr) { gr.addColorStop(0, '#3d4a2c'); gr.addColorStop(0.55, '#24382a'); gr.addColorStop(1, '#16231c'); } g.fillStyle = gr || '#16231c'; g.fill();
      g.strokeStyle = 'rgba(165,230,190,.14)'; g.lineWidth = 5; g.stroke(); g.strokeStyle = 'rgba(190,240,208,.6)'; g.lineWidth = 1.2; g.stroke(); g.globalAlpha = 1; }
    // trate: ešte tmavé, práve sa rozsvecujúce, rozsvietené
    const kopy = [[], [], [], []]; for (const l of L) { const v = R - l.d; kopy[v < 0 ? 0 : v < 16 && !koniec ? 3 : l.hl === 2 || l.hl === 3 ? 2 : 1].push(l); }
    const ciary = (X) => { g.beginPath(); for (const l of X) { let pr = null; for (let i = 0; i < l.b.length; i += 2) { const q = P(l.b[i], 0.3, l.b[i + 1]); if (q) pr ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); pr = q; } } };
    g.lineJoin = 'round'; g.lineCap = 'round'; ciary(kopy[0]); g.strokeStyle = 'rgba(190,215,200,.13)'; g.lineWidth = 1; g.stroke(); g.globalCompositeOperation = 'lighter';
    for (const [i, c, z, s] of [[1, OR, 3, 1.1], [2, OR, 6, 1.7], [3, ZL, 8, 2]]) { if (!kopy[i].length) continue; ciary(kopy[i]); g.strokeStyle = `rgba(${c},${i === 3 ? 0.2 : 0.13})`; g.lineWidth = z; g.stroke(); g.strokeStyle = `rgba(${c},${i === 1 ? 0.6 : 0.95})`; g.lineWidth = s; g.stroke(); }
    // čelo svetla po zemi a krúžky okolo cieľa
    const kruh = (r, a, s) => { if (a <= 0.01) return; g.beginPath(); let pr = null; for (let k = 0; k <= 72; k++) { const q = P(cil[0] + Math.cos(k * Math.PI / 36) * r, 0.2, cil[1] + Math.sin(k * Math.PI / 36) * r); if (q) pr ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); pr = q; } g.strokeStyle = `rgba(${ZL},${a})`; g.lineWidth = s; g.stroke(); };
    if (L.length) { kruh(R, 0.3 * (1 - ps) + 0.04, 1.4); if (!pokoj) for (let k = 0; k < 3; k++) { const f = (cas * 0.45 + k / 3) % 1; kruh(2 + f * 17, 0.55 * (1 - f), 1.6); } }
    for (const s of S) { const v = R - s.d; if (v < 0) continue; const q = P(s.x, 0.4, s.z); if (!q) continue; const n = Math.max(0, 1 - v / 14), r = Math.min(4, (s.m ? 1 : 1.7) * F / q[2] * 0.36) + n * 2.6; g.fillStyle = `rgba(255,${225 - n * 30 | 0},${190 - n * 60 | 0},${0.55 + n * 0.45})`; g.beginPath(); g.arc(q[0], q[1], r, 0, 7); g.fill(); }
    // vlaky: svetlá s chvostom, ktoré jazdia po rozsvietených tratiach
    if (!pokoj && L.length) { const N = Math.round(10 + 70 * ps); while (iskry.length < N) { const q = nova(); if (!q) break; iskry.push(q); }
      for (let n = iskry.length - 1; n >= 0; n--) { const q = iskry[n]; let s = q.v * dt; q.z += dt; while (s > 0) { const a = bod(q.l, q.e, q.i), b = bod(q.l, q.e, q.i + 1), d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-6; if (q.k + s < d) { q.k += s; s = 0; q.x = a[0] + (b[0] - a[0]) * q.k / d; q.y = a[1] + (b[1] - a[1]) * q.k / d; } else { s -= d - q.k; q.k = 0; q.x = b[0]; q.y = b[1]; if (++q.i >= q.l.b.length / 2 - 1) { const O = (uzly.get(kluc(...b)) || []).filter((o) => o[0] !== q.l && o[0].d < R); if (!O.length) { q.mrt = 1; break; } [q.l, q.e] = O[Math.random() * O.length | 0]; q.i = 0; } } }
        if (q.x !== undefined) { q.st.push([q.x, q.y]); if (q.st.length > 16) q.st.shift(); } if (q.mrt || q.z > 14) { iskry.splice(n, 1); continue; }
        let pr = null; q.st.forEach((c, i) => { const r = P(c[0], 0.6, c[1]); if (pr && r) { g.strokeStyle = `rgba(255,240,205,${i / q.st.length * 0.75})`; g.lineWidth = 2.2; g.beginPath(); g.moveTo(pr[0], pr[1]); g.lineTo(r[0], r[1]); g.stroke(); } pr = r; }); if (pr) { g.fillStyle = 'rgba(255,214,150,.22)'; g.beginPath(); g.arc(pr[0], pr[1], 7, 0, 7); g.fill(); g.fillStyle = '#fff6e2'; g.beginPath(); g.arc(pr[0], pr[1], 2, 0, 7); g.fill(); } } }
    // cieľ: stĺp svetla s názvom
    if (L.length && meno) { const a = P(cil[0], 0, cil[1]), b = P(cil[0], 34, cil[1]), v = sm(0.2, 1, (t - od) / 1000) * (1 - K); if (a && b && v > 0) { const q = g.createLinearGradient(a[0], a[1], b[0], b[1]); q.addColorStop(0, `rgba(${ZL},${0.95 * v})`); q.addColorStop(1, `rgba(${ZL},0)`); g.strokeStyle = q; for (const s of [9, 2.4]) { g.globalAlpha = s > 3 ? 0.25 : 1; g.lineWidth = s; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); } g.globalAlpha = v; g.globalCompositeOperation = 'source-over'; g.font = '650 17px "Segoe UI",system-ui,Roboto,sans-serif'; const s = g.measureText(meno).width + 24, x = Math.max(8, Math.min(w - s - 8, b[0] - s / 2)), y = Math.max(8, b[1] - 24); g.fillStyle = 'rgba(12,17,13,.86)'; g.beginPath(); g.rect(x, y, s, 30); g.fill(); g.fillStyle = '#ffe3c4'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillText(meno, x + 12, y + 16); g.globalAlpha = 1; } }
    g.globalCompositeOperation = 'source-over'; const tma = g.createLinearGradient(0, h * 0.55, 0, h); tma.addColorStop(0, 'rgba(7,11,9,0)'); tma.addColorStop(0.75, `rgba(7,11,9,${0.88 * (1 - K)})`); g.fillStyle = tma; g.fillRect(0, h * 0.5, w, h * 0.5);
    // koľaj cez celú šírku: podvaly, prejdená časť, rušeň
    g.globalAlpha = 1 - K; const y = h - 26, M = Math.max(16, Math.min(48, w * 0.04)), W = w - 2 * M, x = M + W * ps; g.fillStyle = 'rgba(200,215,200,.2)'; for (let i = M; i <= w - M; i += 11) g.fillRect(i, y - 1, 5, 9); g.fillStyle = `rgb(${OR})`; for (let i = M; i <= x; i += 11) g.fillRect(i, y - 1, 5, 9); g.fillStyle = 'rgba(200,215,200,.4)'; g.fillRect(M, y + 1, W, 1.5); g.fillRect(M, y + 5, W, 1.5); g.fillStyle = '#ffc48a'; g.fillRect(M, y + 1, W * ps, 1.5); g.fillRect(M, y + 5, W * ps, 1.5);
    { const X = Math.max(M + 58, x), Y = y + 3, kz = g.createLinearGradient(X, 0, X + 130, 0); kz.addColorStop(0, 'rgba(255,232,180,.55)'); kz.addColorStop(1, 'rgba(255,232,180,0)'); g.fillStyle = kz; g.beginPath(); g.moveTo(X - 2, Y - 12); g.lineTo(X + 130, Y - 24); g.lineTo(X + 130, Y + 3); g.lineTo(X - 2, Y - 7); g.fill(); g.fillStyle = `rgb(${OR})`; g.beginPath(); g.moveTo(X - 56, Y - 23); g.lineTo(X - 10, Y - 23); g.lineTo(X, Y - 13); g.lineTo(X, Y - 5); g.lineTo(X - 58, Y - 5); g.lineTo(X - 58, Y - 21); g.fill(); g.fillStyle = '#ffe9d2'; g.fillRect(X - 58, Y - 11, 58, 2); g.fillStyle = '#12201c'; for (const i of [-50, -38, -26]) g.fillRect(X + i, Y - 20, 8, 5); g.beginPath(); g.moveTo(X - 14, Y - 20); g.lineTo(X - 10, Y - 20); g.lineTo(X - 4, Y - 14); g.lineTo(X - 14, Y - 14); g.fill(); g.fillStyle = '#c9cfc6'; for (const i of [-48, -38, -20, -10]) { g.beginPath(); g.arc(X + i, Y - 3, 3.4, 0, 7); g.fill(); } }
    g.font = '700 64px "Segoe UI",system-ui,Roboto,sans-serif'; g.textAlign = 'right'; g.textBaseline = 'alphabetic'; g.fillStyle = '#f4f5ef'; if (w > 560) g.fillText(Math.round(ps * 100) + ' %', w - M, h - 62); else { g.font = '700 34px "Segoe UI",system-ui,sans-serif'; g.fillText(Math.round(ps * 100) + ' %', w - M, h - 58); } g.globalAlpha = 1;
    if (K >= 1) { bezi = false; posli({ hotovo: 1 }); return; } dalsi();
  }
  const dalsi = () => (self.requestAnimationFrame ? self.requestAnimationFrame(kresli) : setTimeout(() => kresli(performance.now()), 16));
  return (m) => {
    if (m.cv) { cv = m.cv; g = cv.getContext('2d'); } if (m.w) { w = m.w; h = m.h; dpr = m.dpr; cv.width = w * dpr; cv.height = h * dpr; } if (m.pokoj !== undefined) pokoj = m.pokoj; if (m.data) { data(m.data); od = performance.now(); }
    if (m.st) { S = m.st.map((s) => { const [x, z] = km(s[1] / 1e7, s[2] / 1e7); return { x, z, m: s[3], d: 0 }; }); vzdial(); } if (m.ciel) { ciel = km(...m.ciel); if (!T) cil = [...ciel]; T = 1; vzdial(); } if (m.meno !== undefined) meno = m.meno;
    if (m.p !== undefined) p = m.p; if (m.start) { koniec = 0; ps = 0; p = m.p || 0; iskry = []; t0 = last = od = performance.now(); if (!bezi) { bezi = true; dalsi(); } } if (m.koniec && !koniec) { p = 1; koniec = performance.now(); }
  };
}

const CFG = window.MYTN_CONFIG || {}, el = document.getElementById('mytn-enac');
const KROKY = [['siet', 'Koľajová sieť'], ['stanice', 'Stanice a trate'], ['krajina', 'Krajina'], ['grafika', 'Grafika']];
if (el && !CFG.test) {
  const cv = el.querySelector('canvas'), txt = el.querySelector('p'), ul = el.querySelector('ul'); let posli, on = false, p = 0, plaz = 0, poistka = 0; ul.innerHTML = KROKY.map(([k, n]) => `<li data-n="${k}">${n}<span></span></li>`).join('');
  const zmiz = () => { el.classList.add('von'); setTimeout(() => { if (!on) el.hidden = true; }, 400); }, odpoved = (m) => { if (m.hotovo && !on) zmiz(); };
  try { // vlákno na pozadí; kde to prehliadač nevie, kreslí sa priamo na stránke
    const o = cv.transferControlToOffscreen(), u = URL.createObjectURL(new Blob([`const f=(${malba})((m)=>postMessage(m));onmessage=(e)=>f(e.data);`], { type: 'text/javascript' })), v = new Worker(u); v.onmessage = (e) => odpoved(e.data); v.onerror = (e) => { console.warn('My Trains: animácia načítania', e.message); el.classList.add('bez'); }; posli = (m) => v.postMessage(m); v.postMessage({ cv: o }, [o]);
  } catch (e) { try { const f = malba(odpoved); posli = f; f({ cv }); } catch (q) { posli = () => {}; } }
  const velkost = () => { if (!el.hidden) posli({ w: innerWidth, h: innerHeight, dpr: Math.min(1.5, devicePixelRatio || 1) }); }; addEventListener('resize', velkost);
  const N = window.MYTN_NAC = {
    get on() { return on; },
    /** p = 0 až 1 (späť sa neposunie), krok = kľúč z KROKY, kolko = krátky údaj pri kroku */
    stav(q, text, krok, kolko) { if (!on) return; p = Math.max(p, Math.min(1, q)); posli({ p }); el.setAttribute('aria-valuenow', Math.round(p * 100)); if (text && txt.textContent !== text) txt.textContent = text; if (krok) { let za = false; for (const l of ul.children) { const j = l.dataset.n === krok; l.className = j ? 'je' : za ? '' : 'ok'; if (j) { za = true; if (kolko !== undefined) l.lastElementChild.textContent = kolko; } } } },
    stanice(st) { posli({ st }); }, ciel(lon, lat, meno) { posli({ ciel: [lon, lat], meno }); },
    otvor(text) { on = true; p = 0; el.classList.remove('von'); el.hidden = false; for (const l of ul.children) { l.className = ''; l.lastElementChild.textContent = ''; } velkost(); posli({ start: 1, p: 0, pokoj: matchMedia('(prefers-reduced-motion:reduce)').matches }); this.stav(0.02, text, 'siet'); clearInterval(plaz); plaz = setInterval(() => { if (p < 0.12) this.stav(p + (0.12 - p) * 0.08); }, 200); clearTimeout(poistka); poistka = setTimeout(() => this.zavri(), 90000); },
    /** hned = bez priblíženia (chyba) */
    zavri(hned) { if (!on) return; on = false; clearInterval(plaz); clearTimeout(poistka); el.setAttribute('aria-valuenow', 100); el.classList.add('konci'); setTimeout(() => el.classList.remove('konci'), 1500); if (hned) { zmiz(); return; } posli({ koniec: 1 }); setTimeout(zmiz, 1000); },
  };
  const h = location.hash.slice(1).split(',').map(Number), je = h.length === 5 && h.every(Number.isFinite); N.ciel(je ? h[1] : 19.4283, je ? h[0] : 49.0906, ''); N.otvor('Sťahujem editor…');
  if (CFG.sr) fetch(CFG.sr).then((r) => r.json()).then((d) => posli({ data: { h: d.h, t: d.t } })).catch(() => {});
}
