// Načítacia obrazovka stránky s majetkom (karta Mapa v časti s majetkom): tmavé Slovensko, na ktorom sa rozsvecujú miesta z častí, ktoré už prišli zo servera, a dole ide rušeň podľa skutočného priebehu.
// Mapa leží rovnako ako v src/biznis-mapa.js, aby sa obrazovka do nej plynulo rozplynula. Vzhľad je v assets/trains.css pri .mt-nm.
const KX = 0.665, RELIEF = [16.3, 47.4, 23.1, 49.95], ROZPLYN = 250, KROK = 600 /* ms, za ktoré by rušeň prešiel celú trať, keď je všetko hneď hotové */;
const rozbal = (a, od = 0) => { let x = 0, y = 0; const P = []; for (let i = od; i < a.length; i += 2) { x += a[i]; y += a[i + 1]; P.push([x / 1e4, y / 1e4]); } return P; };
const kolesa = [42, 86, 214, 258].map((x) => `<g transform="translate(${x} 103)"><circle r="15" fill="#2a2433"/><circle r="10" fill="#8b8798"/></g>`).join('');
const RUSEN = `<svg viewBox="0 0 300 118" aria-hidden="true"><path d="M60 14 78 0h40M190 14 208 0h-40" stroke="#8b8798" stroke-width="4" fill="none"/><path d="M8 96V52Q12 22 40 16H262Q286 20 294 52V96Z" fill="#d8322a"/><path d="M8 96V74H294V96Z" fill="#a51f22"/><path d="M8 66H294V74H8Z" fill="#fff"/><path d="M252 26h16q12 4 17 26h-33zM18 52Q22 30 40 26h14v26zM216 26h24v26h-24z" fill="#24324d"/><path d="M76 28h120v26H76z" fill="#b8282a"/><path d="M80 33h112M80 40h112M80 47h112" stroke="#7d181c" stroke-width="3"/><circle cx="288" cy="80" r="6" fill="#fff3c0"/><path d="M4 92H298V104H4z" fill="#4a4358"/>${kolesa}</svg>`;

/** miesta s polohou v odpovedi servera, v stupňoch */
export function polohy(r) {
  const L = []; for (const v of [r, ...Object.values(r || {})]) if (Array.isArray(v)) for (const q of v) if (q && q.lo > 16 && q.lo < 23 && q.la > 47 && q.la < 50) L.push([q.lo, q.la]);
  if (r && r.lo > 16 && r.la > 47) L.push([r.lo, r.la]); return L;
}

export class NacitanieMapy {
  /** h = { do: prvok, ktorý prekryje, nazov, kroky: počet krokov, mapa, relief: adresy súborov, hra: vzhľad hry nad enginom (MYTN_HRA.nacitanieMapy) alebo nič }
   *  hra = { trieda, stroj: kresba SVG namiesto rušňa, text: prvý nápis, miesta: adresa súboru { L: [{ p: [lo, la] }] } s miestami, ktoré svietia od začiatku, trate: jas tratí 0 až 1 } */
  constructor(h) {
    this.h = h; this.n = 0; this.p = 0; this.body = []; this.klud = matchMedia('(prefers-reduced-motion:reduce)').matches;
    const E = (this.el = document.createElement('div')); const H = (this.hra = h.hra || {}); E.className = 'mt-nm' + (H.trieda ? ' ' + H.trieda : ''); E.innerHTML = `<canvas aria-hidden="true"></canvas><button type="button" data-x>Späť do hry</button><div class="nm-t"><h2></h2><p><b>0 %</b><span role="status">Načítavam</span></p><div class="nm-k"><i></i>${H.stroj || RUSEN}</div></div>`; if (H.text) E.querySelector('p span').textContent = H.text;
    E.querySelector('h2').textContent = h.nazov; this.pct = E.querySelector('p b'); this.co = E.querySelector('p span'); this.kol = E.querySelector('.nm-k'); this.c = E.firstChild; h.do.append(E); h.do.classList.add('nm-on'); h.do.scrollTop = 0;
    this.ro = new ResizeObserver(() => this.podklad()); this.ro.observe(E); this.subory(); this.cas = performance.now(); this.raf = requestAnimationFrame((t) => this.snimka(t));
  }
  subory() {
    fetch(this.h.mapa).then((r) => (r.ok ? r.json() : Promise.reject())).then((d) => { this.hr = rozbal(d.h); this.tr = d.t.map((t) => rozbal(t, 1)); this.podklad(); }).catch(() => { /* ostane len text a rušeň */ });
    const i = new Image(); i.onload = () => { this.rel = i; this.podklad(); }; i.src = this.h.relief;
    if (this.hra.miesta) fetch(this.hra.miesta).then((r) => (r.ok ? r.json() : Promise.reject())).then((d) => { const t = performance.now(); for (const q of d.L || []) if (q.p) this.body.push({ lo: q.p[0], la: q.p[1], t: t + Math.random() * 500 }); }).catch(() => { /* bez miest ostane mapa */ });
  }
  /** hotová časť: čo = jej názov pre hráča, miesta = [[lo, la]] na rozsvietenie */
  krok(co, miesta = []) { if (this.el.isConnected) { this.n++; if (co) this.co.textContent = `Načítané: ${co}`; const t = performance.now(); for (const [lo, la] of miesta) this.body.push({ lo, la, t: t + Math.random() * 300 }); } }
  /** všetko je pripravené: na nič sa už nečaká, mapa sa dá hneď používať a obrazovka sa nad ňou rozplynie */
  hotovo() { if (this.koniec) return; this.koniec = 1; this.n = this.h.kroky; this.p = 1; this.co.textContent = 'Hotovo'; this.pct.textContent = '100 %'; this.kol.style.setProperty('--p', 1); this.h.do.classList.remove('nm-on'); this.el.classList.add('von'); this.cz = setTimeout(() => this.zrus(), this.klud ? 0 : ROZPLYN); }
  zrus() { cancelAnimationFrame(this.raf); clearTimeout(this.cz); this.ro.disconnect(); this.el.remove(); this.h.do.classList.remove('nm-on'); }

  /** reliéf, hranica a trate sa kreslia raz, v každej snímke sa mení len jas a svetlá */
  podklad() {
    const w = this.el.clientWidth, v = this.el.clientHeight; if (!w || !v) return; const d = Math.min(2, devicePixelRatio || 1), siroko = w >= 1100 && v >= 600, o = siroko ? { l: w < 1500 ? 170 : 0, h: 64, d: v * 0.25 } : { l: 0, h: 0, d: v * 0.28 };
    this.c.width = w * d; this.c.height = v * d; this.d = d; const m = Math.min((w - o.l) / (5.85 * KX), (v - o.h - o.d) / 1.98) * 0.94, X = w / 2 + o.l / 2 - 19.7 * KX * m, Y = v / 2 + (o.h - o.d) / 2 + 48.67 * m; this.na = (lo, la) => [lo * KX * m + X, Y - la * m]; this.r = Math.max(12, m / 11);
    const vrstva = (kresli) => { const c = document.createElement('canvas'); c.width = this.c.width; c.height = this.c.height; const g = c.getContext('2d'); g.scale(d, d); g.lineJoin = 'round'; kresli(g); return c; }, ciara = (g, P) => P.forEach((q, i) => { const a = this.na(...q); if (i) g.lineTo(...a); else g.moveTo(...a); });
    this.zem = this.rel && vrstva((g) => { const a = this.na(RELIEF[0], RELIEF[3]), b = this.na(RELIEF[2], RELIEF[1]); g.imageSmoothingQuality = 'high'; g.drawImage(this.rel, a[0], a[1], b[0] - a[0], b[1] - a[1]); });
    this.cary = this.hr && [vrstva((g) => { g.beginPath(); ciara(g, this.hr); g.closePath(); g.strokeStyle = 'rgba(168,205,190,.7)'; g.lineWidth = 1.4; g.stroke(); }), vrstva((g) => { g.beginPath(); for (const P of this.tr) ciara(g, P); g.strokeStyle = '#ffd68c'; g.lineWidth = Math.max(0.7, m / 600); g.stroke(); })];
    const R = Math.ceil(this.r * d), z = (this.ziara = document.createElement('canvas')), g = z.getContext('2d'); z.width = z.height = R * 2; const s = g.createRadialGradient(R, R, 0, R, R, R); s.addColorStop(0, 'rgba(255,246,220,1)'); s.addColorStop(0.1, 'rgba(255,240,205,1)'); s.addColorStop(0.16, 'rgba(255,174,69,.8)'); s.addColorStop(0.45, 'rgba(255,150,45,.42)'); s.addColorStop(1, 'rgba(255,138,30,0)'); g.fillStyle = s; g.fillRect(0, 0, R * 2, R * 2); this.maluj(performance.now());
  }
  snimka(t) {
    const dt = Math.min(100, t - this.cas), ciel = Math.min(0.98, this.n / this.h.kroky); this.cas = t; this.p = this.klud ? ciel : Math.min(ciel, this.p + dt / KROK); this.pct.textContent = `${Math.round(this.p * 100)} %`; this.kol.style.setProperty('--p', this.p); this.maluj(t);
    if (!this.koniec) this.raf = requestAnimationFrame((q) => this.snimka(q));
  }
  maluj(t) {
    const { c, d, p } = this; if (!d) return; const g = c.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, c.width, c.height);
    if (this.zem) { g.globalAlpha = 0.25 + 0.75 * p; g.drawImage(this.zem, 0, 0); } if (this.cary) { g.globalAlpha = 1; g.drawImage(this.cary[0], 0, 0); g.globalAlpha = (0.2 + 0.7 * p) * (this.hra.trate ?? 1); g.drawImage(this.cary[1], 0, 0); }
    g.globalCompositeOperation = 'lighter'; for (const b of this.body) { const a = this.klud ? 1 : Math.max(0, Math.min(1, (t - b.t) / 400)); if (!a) continue; const [x, y] = this.na(b.lo, b.la), R = this.r * d * (1 + 0.6 * (1 - a)); g.globalAlpha = a * 0.85; g.drawImage(this.ziara, x * d - R, y * d - R, R * 2, R * 2); } g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
  }
}
