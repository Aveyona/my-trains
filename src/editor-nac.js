// Obrazovka načítania map editora: mapa Slovenska sa skladá z dielikov od cieľového miesta podľa toho, koľko je naozaj hotové, na konci sa pohľad priblíži k cieľu.
// Samostatný malý súbor (assets/editor-nac.js), beží skôr než editor. Kreslí sa vo vlákne na pozadí, preto sa neseká, ani keď editor stavia krajinu.

/** kreslenie; funkcia sa posiela do vlákna ako text, preto nesmie používať nič zvonka */
function malba(posli) {
  // výrez obrázka assets/relief.webp: ľavý horný roh v stupňoch, šírka v stupňoch a pomer strán mriežky
  const LO = 16.2, LA = 49.95, SI = 7, PO = 1.515;
  let cv, g, w = 1, h = 1, dpr = 1, p = 0, ps = 0, ciel = [19.43, 49.09], meno = '', bezi = false, koniec = 0, pokoj = false, t0 = 0, last = 0, B = null, L = [], S = [], rel = null, k = 1, ox = 0, oy = 0, D = [], n = 0, leti = [], mapa = null, spod = null, hot = null, zle = true;
  const dl = (a, b) => Math.sqrt(a * a + b * b); /* nie Math.hypot: zostavenie ho nahrádza funkciou zvonka, ktorá vo vlákne nie je */
  const X = (l) => (l - ox) * k, Y = (b) => (oy - b) * PO * k, med = (a, x, b) => Math.max(a, Math.min(b, x)), H = 1434 / 2600 * SI / PO;
  const platno = () => { const c = typeof OffscreenCanvas !== 'undefined' ? new OffscreenCanvas(cv.width, cv.height) : Object.assign(document.createElement('canvas'), { width: cv.width, height: cv.height }), q = c.getContext('2d'); q.setTransform(dpr, 0, 0, dpr, 0, 0); return [c, q]; };
  function data(d) { const roz = (P, o) => { let a = 0, b = 0; const r = []; for (let i = o; i < P.length; i += 2) { a += P[i]; b += P[i + 1]; r.push([a / 1e4, b / 1e4]); } return r; }; B = roz(d.h, 0); L = d.t.map((q) => [q[0], roz(q, 1)]).filter((l) => l[1].length > 1); }
  const cesta = (q, P) => { q.beginPath(); for (let i = 0; i < P.length; i++) i ? q.lineTo(X(P[i][0]), Y(P[i][1])) : q.moveTo(X(P[i][0]), Y(P[i][1])); };
  /** hotová mapa: terén, hranica, trate a stanice; dieliky sa z nej vystrihujú */
  function kresliMapu() {
    const q = mapa[1]; if (rel) q.drawImage(rel, X(LO), Y(LA), SI * k, H * PO * k); else { q.fillStyle = '#7f9f62'; q.fillRect(0, 0, w, h); } q.lineJoin = 'round';
    if (B) { cesta(q, B); q.closePath(); q.lineWidth = 5; q.strokeStyle = 'rgba(255,255,255,.55)'; q.stroke(); q.lineWidth = 2; q.strokeStyle = '#5b4a3a'; q.stroke(); }
    for (const c of [0, 1]) for (const [d, P] of L) { const v = d === 2 || d === 3; cesta(q, P); q.lineWidth = c ? (v ? 3.2 : 1.8) : v ? 6 : 4; q.strokeStyle = c ? (v ? '#b8380a' : '#7a3a20') : 'rgba(255,250,240,.75)'; q.stroke(); }
    q.fillStyle = '#fff'; for (const s of S) { q.beginPath(); q.arc(X(s[0]), Y(s[1]), s[2] ? 1.1 : 1.7, 0, 7); q.fill(); }
  }
  const poloz = (d) => { const [i, j, a, b] = d, q = hot[1]; q.drawImage(mapa[0], i * dpr, j * dpr, a * dpr, b * dpr, i, j, a, b); };
  /** nová veľkosť, cieľ alebo údaje: rozloženie dielikov a obrázky, ktoré sa potom už len skladajú */
  function priprav(poradie) {
    zle = false; k = Math.min(Math.max(w / 5.95, h / 3.71), h / 3.03); const V = w / k, U = h / (PO * k);
    ox = V >= 5.9 ? 19.69 - V / 2 : med(LO, ciel[0] - V / 2, LO + SI - V); oy = U >= H ? LA : med(LA - H + U, 48.67 + 0.54 * U, LA); if (Y(ciel[1]) > h * 0.6 && w < 760) oy = med(LA - H + U, ciel[1] + 0.45 * U, LA);
    if (poradie) {
      const s = Math.round(med(56, w / 16, 130)), cx = X(ciel[0]), cy = Y(ciel[1]), zx = Math.max(0, Math.round(X(LO))), zy = Math.max(0, Math.round(Y(LA))), kx = Math.min(w, Math.round(X(LO + SI))), ky = Math.min(h, Math.round(Y(LA - H))); D = [];
      for (let j = zy; j < ky; j += s) for (let i = zx; i < kx; i += s) D.push([i, j, Math.min(s, kx - i), Math.min(s, ky - j), dl(i + s / 2 - cx, j + s / 2 - cy) + Math.random() * s * 1.2, (Math.random() - 0.5) * 0.5]); D.sort((a, b) => a[4] - b[4]); n = Math.min(D.length, Math.floor(ps * D.length)); leti = [];
    }
    mapa = platno(); hot = platno(); spod = platno(); kresliMapu();
    const q = spod[1]; q.fillStyle = '#1d2a24'; q.fillRect(0, 0, w, h); q.strokeStyle = 'rgba(225,235,215,.14)'; q.lineWidth = 1; for (const d of D) q.strokeRect(d[0], d[1], d[2], d[3]); if (B) { cesta(q, B); q.closePath(); q.strokeStyle = 'rgba(225,235,215,.35)'; q.lineWidth = 2; q.stroke(); }
    const L2 = new Set(leti.map((l) => l.d)); for (let i = 0; i < n; i++) if (!L2.has(D[i])) poloz(D[i]);
  }
  function kresli(t) {
    if (!bezi) return; const dt = med(0, (t - last) / 1000, 0.05); last = t; /* prvá snímka môže mať čas spred spustenia */ ps += (p - ps) * (1 - Math.exp(-dt * (koniec ? 9 : 2.6))); const K = koniec ? Math.min(1, (t - koniec) / 950) : 0, K3 = pokoj ? 0 : K * K * (3 - 2 * K); if (zle) priprav(true);
    const ma = koniec && K > 0.35 ? D.length : Math.min(D.length, Math.floor(ps * D.length + 0.001)); while (n < ma) { const d = D[n++]; if (pokoj || leti.length > 24) poloz(d); else leti.push({ d, t }); }
    g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#1d2a24'; g.fillRect(0, 0, cv.width, cv.height); const cx = X(ciel[0]), cy = Y(ciel[1]), z = 1 + 4 * K3; g.setTransform(dpr * z, 0, 0, dpr * z, dpr * cx * (1 - z), dpr * cy * (1 - z)); g.drawImage(spod[0], 0, 0, w, h); g.drawImage(hot[0], 0, 0, w, h);
    // dieliky, ktoré práve padajú na svoje miesto
    for (let i = leti.length - 1; i >= 0; i--) if (t - leti[i].t >= 620) { poloz(leti[i].d); g.drawImage(mapa[0], leti[i].d[0] * dpr, leti[i].d[1] * dpr, leti[i].d[2] * dpr, leti[i].d[3] * dpr, ...leti[i].d.slice(0, 4)); leti.splice(i, 1); }
    for (const l of leti) { const [i, j, a, b, , r] = l.d, f = med(0, (t - l.t) / 620, 1), e = Math.pow(1 - f, 2.4), v = 1 + 0.22 * e; g.save(); g.globalAlpha = Math.min(1, f * 5); g.translate(i + a / 2, j + b / 2 - e * 70); g.rotate(r * e); g.scale(v, v); g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 26 * e * dpr; g.shadowOffsetY = 40 * e * dpr; g.fillStyle = '#fff'; g.fillRect(-a / 2, -b / 2, a, b); g.shadowColor = 'transparent'; const o = Math.min(2, e * 12); g.drawImage(mapa[0], i * dpr, j * dpr, a * dpr, b * dpr, -a / 2 + o, -b / 2 + o, a - 2 * o, b - 2 * o); g.restore(); }
    // špendlík a názov cieľa
    if (meno && K < 1) {
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.globalAlpha = Math.min(1, (t - t0) / 500) * (1 - K); g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(cx, cy, 9, 4, 0, 0, 7); g.fill(); const y = cy - (pokoj ? 0 : Math.abs(Math.sin((t - t0) / 700)) * 5);
      g.fillStyle = '#c2410c'; g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.moveTo(cx, y); g.bezierCurveTo(cx - 8, y - 20, cx - 20, y - 26, cx - 20, y - 42); g.arc(cx, y - 42, 20, Math.PI, 0); g.bezierCurveTo(cx + 20, y - 26, cx + 8, y - 20, cx, y); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.arc(cx, y - 42, 7, 0, 7); g.fill();
      g.font = '600 18px "Segoe UI",system-ui,Roboto,sans-serif'; const s = g.measureText(meno).width + 28, x = cx + 30 + s < w - 8 ? cx + 30 : Math.max(8, cx - 30 - s); g.fillStyle = '#23291f'; g.beginPath(); g.roundRect ? g.roundRect(x, cy - 60, s, 36, 8) : g.rect(x, cy - 60, s, 36); g.fill(); g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.fillText(meno, x + 14, cy - 41); g.globalAlpha = 1;
    }
    if (K >= 1) { bezi = false; mapa = hot = spod = null; zle = true; posli({ hotovo: 1 }); return; } dalsi();
  }
  const dalsi = () => (self.requestAnimationFrame ? self.requestAnimationFrame(kresli) : setTimeout(() => kresli(performance.now()), 16));
  return (m) => {
    if (m.cv) { cv = m.cv; g = cv.getContext('2d'); } if (m.w) { w = m.w; h = m.h; dpr = m.dpr; cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); zle = true; } if (m.pokoj !== undefined) pokoj = m.pokoj;
    if (m.data) data(m.data); if (m.rel) rel = m.rel; if (m.st) S = m.st.map((s) => [s[1] / 1e7, s[2] / 1e7, s[3]]); if (m.ciel) { zle = zle || dl(m.ciel[0] - ciel[0], m.ciel[1] - ciel[1]) > 0.02; ciel = m.ciel; } if (m.meno !== undefined) meno = m.meno;
    if ((m.data || m.rel || m.st) && bezi && !zle) priprav(false);
    if (m.p !== undefined) p = m.p; if (m.start) { koniec = 0; ps = 0; p = m.p || 0; n = 0; zle = true; t0 = last = performance.now(); if (!bezi) { bezi = true; dalsi(); } } if (m.koniec && !koniec) { p = 1; koniec = performance.now(); }
  };
}

const CFG = window.MYTN_CONFIG || {}, el = document.getElementById('mytn-enac');
/** čo je hotové a čo ešte čaká v danom kroku; n = koľko staníc má mapa */
const KROKY = { siet: () => 'Najprv koľaje a stanice, potom krajina a grafika', stanice: () => 'Koľaje sú hotové, krajina a grafika ešte čakajú', krajina: (n) => `Koľaje${n ? ' a ' + n + ' staníc' : ' a stanice'} sú hotové, grafika ešte čaká`, grafika: (n) => `Koľaje, ${n ? n + ' staníc' : 'stanice'} aj krajina sú hotové` };
if (el && !CFG.test) {
  const cv = el.querySelector('canvas'), txt = el.querySelector('p'), kr = el.querySelector('small'), pc = el.querySelector('i'), pas = el.querySelector('u'); let posli, on = false, p = 0, plaz = 0, poistka = 0, nst = 0;
  const zmiz = () => { el.classList.add('von'); setTimeout(() => { if (!on) el.hidden = true; }, 400); }, odpoved = (m) => { if (m.hotovo && !on) zmiz(); };
  try { // vlákno na pozadí; kde to prehliadač nevie, kreslí sa priamo na stránke
    const o = cv.transferControlToOffscreen(), u = URL.createObjectURL(new Blob([`const f=(${malba})((m)=>postMessage(m));onmessage=(e)=>f(e.data);`], { type: 'text/javascript' })), v = new Worker(u); v.onmessage = (e) => odpoved(e.data); v.onerror = (e) => { console.warn('My Trains: animácia načítania', e.message); el.classList.add('bez'); }; posli = (m) => v.postMessage(m); v.postMessage({ cv: o }, [o]);
  } catch (e) { try { const f = malba(odpoved); posli = f; f({ cv }); } catch (q) { posli = () => {}; } }
  const velkost = () => { if (!el.hidden) posli({ w: innerWidth, h: innerHeight, dpr: Math.min(1.5, devicePixelRatio || 1) }); }; addEventListener('resize', velkost);
  const N = window.MYTN_NAC = {
    get on() { return on; },
    /** p = 0 až 1 (späť sa neposunie), krok = kľúč z KROKY */
    stav(q, text, krok) { if (!on) return; p = Math.max(p, Math.min(1, q)); posli({ p }); const c = Math.round(p * 100); el.setAttribute('aria-valuenow', c); pc.textContent = c + ' %'; pas.style.width = c + '%'; if (text && txt.textContent !== text) txt.textContent = text; if (krok) { const s = KROKY[krok](nst); if (kr.textContent !== s) kr.textContent = s; } },
    /** st = zoznam staníc siete */
    stanice(st) { nst = st.length; posli({ st }); }, ciel(lon, lat, meno) { posli({ ciel: [lon, lat], meno }); },
    otvor(text) { on = true; p = 0; el.classList.remove('von'); el.hidden = false; velkost(); posli({ start: 1, p: 0, pokoj: matchMedia('(prefers-reduced-motion:reduce)').matches }); this.stav(0.02, text, 'siet'); clearInterval(plaz); plaz = setInterval(() => { if (p < 0.12) this.stav(p + (0.12 - p) * 0.08); }, 200); clearTimeout(poistka); poistka = setTimeout(() => this.zavri(), 90000); },
    /** hned = bez priblíženia (chyba) */
    zavri(hned) { if (!on) return; on = false; clearInterval(plaz); clearTimeout(poistka); el.setAttribute('aria-valuenow', 100); pc.textContent = '100 %'; pas.style.width = '100%'; el.classList.add('konci'); setTimeout(() => el.classList.remove('konci'), 1500); if (hned) { zmiz(); return; } posli({ koniec: 1 }); setTimeout(zmiz, 1000); },
  };
  const h = location.hash.slice(1).split(',').map(Number), je = h.length === 5 && h.every(Number.isFinite); N.ciel(je ? h[1] : 19.4283, je ? h[0] : 49.0906, ''); N.otvor('Sťahujem editor…');
  if (CFG.sr) fetch(CFG.sr).then((r) => r.json()).then((d) => posli({ data: { h: d.h, t: d.t } })).catch(() => {});
  if (CFG.relief && window.createImageBitmap) fetch(CFG.relief).then((r) => (r.ok ? r.blob() : Promise.reject())).then((b) => createImageBitmap(b)).then((rel) => posli({ rel })).catch(() => {}); /* bez obrázka sa skladá jednofarebná mapa */
}
