// Pult výpravcu: schéma tratí Slovenska s narovnanými traťami. Poloha na schéme sa počíta zo skutočnej polohy,
// preto sem patrí každý vlak aj hráč. Farby sú ako na skutočnom pulte: voľná koľaj sivá, obsadený úsek červený.
import { cestaStanic } from './cestovny.js';
import { teraz } from './hodiny.js';
import { TYP } from './grafikon.js';

// uzol: [stanica, stĺpec, riadok, 1 = hlavný (názov vidno vždy)]
const UZLY = {
  sc: ['Skalica na Slovensku', 4, 8], ku: ['Kúty', 4, 16, 1], jb: ['Jablonica', 14, 23], bz: ['Brezová pod Bradlom', 18, 15], zo: ['Zohor', 4, 32, 1], zv: ['Záhorská Ves', 0, 27], pp: ['Plavecké Podhradie', 10, 28],
  ba: ['Bratislava hlavná stanica', 9, 44, 1], nmb: ['Bratislava-Nové Mesto', 14, 49], ru: ['Rusovce', 8, 53], ds: ['Dunajská Streda', 25, 54, 1], kn: ['Komárno', 41, 54, 1], ga: ['Galanta', 30, 47, 1], sa: ['Šaľa', 37, 47], nd: ['Neded', 37, 51.5], nz: ['Nové Zámky', 48, 47, 1],
  tt: ['Trnava', 24, 34, 1], se: ['Sereď', 31, 38, 1], le: ['Leopoldov', 31, 30, 1], nm: ['Nové Mesto nad Váhom', 31, 20, 1], my: ['Vrbovce', 23, 16], tn: ['Trenčín', 36, 14, 1], te: ['Trenčianska Teplá', 40, 10.5], ns: ['Nemšová', 36, 8], hr: ['Horné Srnie', 32, 4.5], lr: ['Lednické Rovne', 38, 3],
  pu: ['Púchov', 46, 6, 1], sl: ['Strelenka', 46, 1], za: ['Žilina osobná stanica', 56, 6, 1], rj: ['Rajec', 52, 12], ca: ['Čadca', 56, 1, 1], cm: ['Čadca (Makovské nástupište)', 54.4, 1], mk: ['Makov', 50, 1], sk: ['Skalité-Serafínov', 64, 1],
  vr: ['Vrútky', 63, 6, 1], kr: ['Kraľovany', 69, 6, 1], ts: ['Trstená', 75, 1, 1], rk: ['Ružomberok', 75, 6, 1], lm: ['Liptovský Mikuláš', 82, 6, 1], sb: ['Štrba', 89, 6, 1], po: ['Poprad-Tatry', 97, 6, 1], sp: ['Studený Potok', 101, 2.5], tl: ['Tatranská Lomnica', 95, 1.5], pv: ['Plaveč', 113, 1, 1],
  sv: ['Spišská Nová Ves', 104, 10, 1], lo: ['Levoča', 105, 5.5], vl: ['Spišské Vlachy', 109, 12], pd: ['Spišské Podhradie', 110, 7.5], mg: ['Margecany', 114, 14, 1], ky: ['Kysak', 119, 14, 1], ps: ['Prešov', 123, 8, 1], kp: ['Kapušany pri Prešove', 127, 8], bj: ['Bardejov', 129, 1.5, 1],
  vt: ['Vranov nad Topľou', 133, 14, 1], ss: ['Strážske', 138, 17, 1], he: ['Humenné', 140, 11, 1], ml: ['Medzilaborce', 140, 2, 1], sn: ['Stakčín', 145, 7], ke: ['Košice', 122, 23, 1], kc: ['Kechnec', 121, 37], mi: ['Michaľany', 129, 38, 1], tv: ['Trebišov', 132, 30, 1], bn: ['Bánovce nad Ondavou', 138, 26, 1], mt: ['Maťovce ŠRT', 144, 34], cn: ['Čierna nad Tisou', 140, 43, 1],
  tp: ['Turčianske Teplice', 63, 14], hs: ['Horná Štubňa', 63, 18, 1], pr: ['Prievidza', 52, 18, 1], np: ['Nitrianske Pravno', 56, 13], ch: ['Chynorany', 44, 18, 1], zb: ['Zbehy', 40, 28], ra: ['Radošina', 37, 22], lu: ['Lužianky', 43, 30], nr: ['Nitra', 45, 33, 1], su: ['Šurany', 48, 40, 1],
  zm: ['Zlaté Moravce', 54, 31, 1], dz: ['Dražovce', 49, 27], tc: ['Topoľčianky', 55, 25.5], kz: ['Kozárovce', 60, 33], lv: ['Levice', 60, 40, 1], ct: ['Čata', 60, 46], st: ['Štúrovo', 60, 53, 1], sh: ['Šahy', 68, 46], hd: ['Hronská Dúbrava', 66, 27, 1], bs: ['Banská Štiavnica', 67, 33], zn: ['Zvolen osobná stanica', 73, 27, 1],
  bb: ['Banská Bystrica', 73, 20, 1], cv: ['Chvatimech', 79, 20], hc: ['Hronec', 79, 24], br: ['Brezno', 83, 20, 1], bh: ['Brezno-Halny', 87, 20], cs: ['Červená Skala', 97, 20, 1], rs: ['Rimavská Sobota', 93, 32, 1], js: ['Jesenské', 93, 41, 1], lc: ['Lučenec', 80, 37, 1], vk: ['Veľký Krtíš', 74, 42], bk: ['Breznička', 84, 33], ut: ['Utekáč', 82, 27.5], kh: ['Katarínska Huta', 88, 30],
  fi: ['Fiľakovo', 85, 41, 1], sa2: ['Šiatorská Bukovinka', 85, 46.5], pl: ['Plešivec', 101, 34, 1], mu: ['Muráň', 98, 26], so: ['Slavošovce', 103, 26], rv: ['Rožňava', 107, 30, 1], db: ['Dobšiná', 108, 22.5], mo: ['Moldava nad Bodvou', 114, 30, 1], me: ['Medzev', 113, 24.5],
};
const TRATE = 'za-vr vr-kr kr-rk rk-lm lm-sb sb-po po-sv sv-vl vl-mg mg-ky ky-ke pu-za te-pu tn-te nm-tn le-nm tt-le ba-tt zo-ba ku-zo ba-ga ba-nmb nmb-ds ds-kn kn-nz ga-sa sa-nz ga-se se-le tt-se ku-jb jb-tt za-ca nz-st lv-ct ct-st su-lv nz-su nr-su lu-nr zb-lu le-zb ch-zb tn-ch pr-ch hs-pr vr-tp tp-hs tp-bb hs-hd hd-zn zn-bb bb-cv cv-br br-bh bh-cs cs-mg kz-lv kz-hd zm-kz su-zm zn-lc lc-fi fi-js js-pl pl-rv rv-mo mo-ke ky-ps ps-pv pv-sp sp-po ps-kp kp-vt vt-ss ss-he he-ml ke-mi mi-tv mi-cn tv-bn bn-ss tv-vt ku-sc jb-bz zo-zv zo-pp nmb-ru sa-nd nm-my te-ns ns-hr ns-lr pu-sl za-rj ca-cm cm-mk ca-sk kr-ts sp-tl sv-lo vl-pd kp-bj he-sn ke-kc bn-mt pr-np zb-ra zm-dz zm-tc zn-sh sh-ct hd-bs cv-hc bh-rs rs-js lc-vk lc-bk bk-ut bk-kh fi-sa2 pl-mu pl-so rv-db mo-me'.split(' ');
const KX = 73.2, KY = 111.2, SX = 146, SY = 54, F = 'Consolas, "Cascadia Mono", "Roboto Mono", monospace', FN = '"Segoe UI", system-ui, sans-serif';
/** farby pultu, používa ich aj plán stanice */
export const PULT_F = { pod: '#0a0d0c', volna: '#8b9590', vedla: '#66706b', obs: '#ff3b30', cesta: '#35e05a', vyb: '#fff45c', text: '#e6ece8', slaby: '#aab5b0', mes: '#ff4bd0', o: '#7dff9b', r: '#6fd3ff', n: '#ffc163', mimo: '#c9a2ff' /* vlak mimo grafikonu */, hrac: '#ffffff' };
export const druhPultu = (T) => { const d = (TYP[T.typ] || TYP.Os)[0]; return d === 'osobak' ? 'o' : d === 'naklad' || d === 'servis' ? 'n' : 'r'; };
const KRAT = [[' hlavná stanica', ' hl. st.'], [' osobná stanica', ''], ['Liptovský', 'Lipt.'], [' nad Váhom', ' n. V.'], [' nad Bodvou', ' n. B.'], [' nad Ondavou', ' n. O.'], [' nad Topľou', ''], ['Spišská Nová Ves', 'Spišská N. Ves'], [' na Slovensku', ''], [' pri Prešove', '']], krat = (s) => KRAT.reduce((a, [b, c]) => a.replace(b, c), s);

export class Schema {
  /** o = Online s mapou (o.m.g) a stanicami */
  constructor(o) {
    this.o = o; const st = o.st, g = o.m.g, ix = new Map(st.map((s, i) => [s.name, i])); this.U = {}; this.uz = new Map(); this.H = [];
    for (const [k, [n, x, y, hl]] of Object.entries(UZLY)) { const s = ix.get(n); if (s === undefined) continue; this.U[k] = { s, x, y, hl, n: krat(n), ticho: k === 'cm' }; this.uz.set(s, this.U[k]); }
    for (const t of TRATE) { const [a, b] = t.split('-').map((k) => this.U[k]); if (!a || !b) continue; let p = null; for (const s of [0, 1]) { const q = cestaStanic(g, a.s * 2 + s, b.s); if (q && (!p || q[q.length - 1].d < p[p.length - 1].d)) p = q; } const vz = () => Math.hypot((st[a.s].lon - st[b.s].lon) / 1e7 * KX, (st[a.s].lat - st[b.s].lat) / 1e7 * KY); if (p && p[p.length - 1].d > vz() * 2500 + 8000) p = null; /* vedie okľukou cez iné trate */ if (!p) p = [{ k: a.s * 2, d: 0 }, { k: b.s * 2, d: 1 }]; const D = p[p.length - 1].d || 1; this.H.push({ a, b, P: p.map((q) => { const s = st[q.k >> 1]; return [s.lon / 1e7 * KX, s.lat / 1e7 * KY, q.d / D, q.k >> 1]; }) }); }
    this.na = new Map(); this.H.forEach((h, i) => h.P.forEach((p) => { if (!this.na.has(p[3])) this.na.set(p[3], [i, p[2]]); })); this.W = 0;
  }
  /** najbližšie miesto na tratiach: { h = trať, f = podiel dĺžky, j = medzistaničný úsek, d = km od nej, dx, dy = smer trate } */
  miesto(lon, lat) {
    const x = lon * KX, y = lat * KY; let m = 1e9, o = null; this.H.forEach((h, i) => { for (let j = 1; j < h.P.length; j++) { const A = h.P[j - 1], B = h.P[j], dx = B[0] - A[0], dy = B[1] - A[1], k = Math.max(0, Math.min(1, ((x - A[0]) * dx + (y - A[1]) * dy) / (dx * dx + dy * dy || 1))), ex = x - A[0] - dx * k, ey = y - A[1] - dy * k, d = ex * ex + ey * ey; if (d < m - 1e-6) { m = d; o = { h: i, f: A[2] + (B[2] - A[2]) * k, j, dx, dy }; } } }); o.d = Math.sqrt(m); return o;
  }
  /** kreslená plocha: pri malej obrazovke ostane schéma čitateľná a posúva sa */
  plocha() {
    const c = this.o.cv, w = c.clientWidth, h = c.clientHeight, W = Math.max(w - 70, 940), V = Math.max(h - 64, 470); if (W === this.W && V === this.V) return; this.W = W; this.V = V;
    for (const k in this.U) { const u = this.U[k]; u.X = u.x / SX * W; u.Y = u.y / SY * V; }
    for (const h of this.H) { const a = [h.a.X, h.a.Y], b = [h.b.X, h.b.Y], dx = b[0] - a[0], dy = b[1] - a[1], m = Math.min(Math.abs(dx), Math.abs(dy)), sx = Math.sign(dx), sy = Math.sign(dy); h.C = Math.abs(dx) > Math.abs(dy) ? [a, [a[0] + (dx - sx * m) / 2, a[1]], [a[0] + (dx - sx * m) / 2 + sx * m, b[1]], b] : [a, [a[0], a[1] + (dy - sy * m) / 2], [b[0], a[1] + (dy - sy * m) / 2 + sy * m], b]; h.L = [0]; for (let i = 1; i < 4; i++) h.L.push(h.L[i - 1] + Math.hypot(h.C[i][0] - h.C[i - 1][0], h.C[i][1] - h.C[i - 1][1])); }
  }
  /** bod trate h v podiele f na schéme bez posunu: [x, y, uhol] */
  bod(i, f) { const { C, L } = this.H[i], t = f * L[3]; let k = 1; while (k < 3 && L[k] < t) k++; while (k > 1 && L[k] === L[k - 1]) k--; const q = L[k] > L[k - 1] ? (t - L[k - 1]) / (L[k] - L[k - 1]) : 0; return [C[k - 1][0] + (C[k][0] - C[k - 1][0]) * q, C[k - 1][1] + (C[k][1] - C[k - 1][1]) * q, Math.atan2(C[k][1] - C[k - 1][1], C[k][0] - C[k - 1][0])]; }
  /** časť trate medzi podielmi f1 a f2 ako lomená čiara */
  cast(i, f1, f2) { if (f1 > f2) [f1, f2] = [f2, f1]; const { C, L } = this.H[i], o = [this.bod(i, f1)]; for (let k = 1; k < 3; k++) if (L[k] > f1 * L[3] + 0.01 && L[k] < f2 * L[3] - 0.01) o.push(C[k]); o.push(this.bod(i, f2)); return o; }
  naPlochu([x, y]) { const { o } = this, w = o.cv.clientWidth, h = o.cv.clientHeight; return [(w - this.W) / 2 * o.zoom + x * o.zoom + o.px, ((h - this.V) / 2 + 6) * o.zoom + y * o.zoom + o.py]; }
  xy(lon, lat) { this.plocha(); const m = this.miesto(lon, lat); return this.naPlochu(this.bod(m.h, m.f)); }
  /** stanica na schéme alebo null, keď na nej nie je */
  stan(s) { const n = this.na.get(s); if (!n) return null; this.plocha(); return this.naPlochu(this.bod(n[0], n[1])); }
  /** ktoré stanice vidno pri tomto priblížení */
  vidno(i) { return this.uz.has(i) || (this.na.has(i) && this.o.zoom > (this.o.st[i].halt ? 3.4 : 1.7)); }
  /** úvodný pohľad: na veľkej obrazovke celá schéma, na malej okolie stanice s */
  uvod(s) { const { o } = this; this.plocha(); o.zoom = 1; o.px = o.py = 0; const q = this.stan(s), w = o.cv.clientWidth, h = o.cv.clientHeight; if (q && this.W > w) o.px = Math.max(Math.min(w / 2 - q[0], (this.W - w) / 2 + 40), -(this.W - w) / 2 - 40); if (q && this.V > h) o.py = Math.max(Math.min(h / 2 - q[1], (this.V - h) / 2 + 30), -(this.V - h) / 2 - 30); }

  /** stanica s nesmie ostať mimo obrazovky */
  ukaz(s) { const { o } = this, q = this.stan(s), w = o.cv.clientWidth, h = o.cv.clientHeight; if (!q) return; if (q[0] < 60 || q[0] > w - 60) o.px += w / 2 - q[0]; if (q[1] < 40 || q[1] > h - 40) o.py += h / 2 - q[1]; }
  kresli(g, w, h) {
    const { o } = this, z = o.zoom, t = teraz(), P = PULT_F; this.plocha(); g.fillStyle = P.pod; g.fillRect(0, 0, w, h); g.lineJoin = 'round'; g.lineCap = 'butt';
    const cesta = (B, f, s) => { g.beginPath(); B.forEach((q, i) => { const [x, y] = this.naPlochu(q); if (i) g.lineTo(x, y); else g.moveTo(x, y); }); g.strokeStyle = f; g.lineWidth = s; g.stroke(); }, hr = Math.min(6, 3 + z * 0.8), mimo = (x, y, r = 30) => x < -r || y < -r || x > w + r || y > h + r;
    for (const q of this.H) cesta(q.C, P.volna, hr);
    // obsadené medzistaničné úseky a vlaky
    const A = [], Z = o.graf ? o.zabrate() : new Set(), fl = o.filt || ''; if (o.graf) for (const T of o.graf.dnes(t)) { if (Z.has(T.id)) continue; const p = o.graf.poloha(T, t); if (!p) continue; const m = this.miesto(p.x, p.y), d = druhPultu(T), ms = o.graf.nejde(T, p.i) ? 0 : o.graf.meska(T, p.i); A.push({ T, p, m, d, ms, sm: -Math.sin(p.a) * m.dx + Math.cos(p.a) * m.dy >= 0 ? 1 : -1 }); }
    const X = o.hraci.map((q) => { const m = this.miesto(q.d.x, q.d.y); return { q, m, sm: -Math.sin(q.d.a) * m.dx + Math.cos(q.d.a) * m.dy >= 0 ? 1 : -1 }; });
    for (const { m } of [...A, ...X]) { const B = this.H[m.h].P; cesta(this.cast(m.h, B[m.j - 1][2], B[m.j][2]), P.obs, hr); }
    // vybraná trasa: zastávky vlaku alebo trasa pre hráča
    const vT = o.vybV && A.find((q) => q.T.id === o.vybV), trasa = o.vTrasa ? o.vTrasa.map((q) => q.k >> 1) : vT ? this.trasa(vT.T, vT.p.i) : null; if (trasa) for (const [i, f1, f2] of this.useky(trasa)) cesta(this.cast(i, f1, f2), P.vyb, hr + 2);
    // návestné body medzi stanicami
    g.fillStyle = P.pod; for (const [s, [i, f]] of this.na) { if (this.uz.has(s)) continue; const [x, y] = this.naPlochu(this.bod(i, f)); if (mimo(x, y)) continue; const r = z > 1.7 ? 2.6 : 1.4; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
    const box = [], volno = (r) => !box.some((b) => r[0] < b[2] && r[2] > b[0] && r[1] < b[3] && r[3] > b[1]);
    for (const q of [...A, ...X]) { const [x, y, a] = this.bod(q.m.h, q.m.f); [q.x, q.y] = this.naPlochu([x, y]); q.a = a; box.push([q.x - 5, q.y - 5, q.x + 5, q.y + 5]); }
    // stanice: štvorec na trati a názov na voľnom mieste
    const S = [...this.uz].map(([s, u]) => ({ s, u })); if (z > 1.7) for (const s of this.na.keys()) if (!this.uz.has(s) && this.vidno(s)) S.push({ s }); const K = S.map((q) => ({ ...q, p: this.stan(q.s) })).filter((q) => q.p && !mimo(...q.p, 60)); for (const q of K) if (q.u) box.push([q.p[0] - 7, q.p[1] - 7, q.p[0] + 7, q.p[1] + 7]);
    const CI = []; for (const q of this.H) for (let i = 1; i < 4; i++) { const a = this.naPlochu(q.C[i - 1]), b = this.naPlochu(q.C[i]); if (Math.hypot(a[0] - b[0], a[1] - b[1]) > 1 && Math.max(a[0], b[0]) > 0 && Math.min(a[0], b[0]) < w && Math.max(a[1], b[1]) > 0 && Math.min(a[1], b[1]) < h) CI.push([a, b]); }
    /* neleží obdĺžnik na trati alebo na štvorčeku inej stanice? */ const cisto = (r) => { for (const [a, b] of CI) { let t0 = 0, t1 = 1; for (const [p, d, lo, hi] of [[a[0], b[0] - a[0], r[0], r[2]], [a[1], b[1] - a[1], r[1], r[3]]]) { if (Math.abs(d) < 1e-6) { if (p < lo || p > hi) t1 = -1; } else { const u = (lo - p) / d, v = (hi - p) / d; t0 = Math.max(t0, Math.min(u, v)); t1 = Math.min(t1, Math.max(u, v)); } } if (t0 <= t1) return false; } return !K.some(({ p }) => p[0] + 5 > r[0] && p[0] - 5 < r[2] && p[1] + 5 > r[1] && p[1] - 5 < r[3]); };
    this.kl = []; /* miesta na ťuknutie: názvy staníc a okienka s číslom */ const nazvy = [], pis = () => { g.textBaseline = 'middle'; g.textAlign = 'left'; for (const [n, x, y, on, f, velke] of nazvy) { g.font = f; g.strokeStyle = P.pod; g.lineWidth = 4; g.strokeText(n, x, y); g.fillStyle = on ? P.vyb : velke ? P.text : P.slaby; g.fillText(n, x, y); } nazvy.length = 0; }, nazov = (q, on, velke) => { const [x, y] = q.p; g.font = `600 ${velke || on ? 13 : 12}px ` + FN; const n = q.u ? q.u.n : krat(o.meno(q.s)), W = g.measureText(n).width; let m = null; for (const prisne of velke || on ? [1, 0] : [1]) { for (const r of [16, 24, 33]) { for (const [a, b] of [[0, -1], [0, 1], [1, 0], [-1, 0], [0.6, -1], [0.6, 1], [-0.6, -1], [-0.6, 1]]) { const X = a > 0 ? x + r * 0.7 : a < 0 ? x - W - r * 0.7 : x - W / 2, Y = y + b * r; if ((x > 0 && x < w && (X < 3 || X + W > w - 3)) || !volno([X - 2, Y - 8, X + W + 2, Y + 8]) || (prisne && !cisto([X - 1, Y - 7, X + W + 1, Y + 7]))) continue; const od = ([a, b]) => Math.hypot(Math.max(X - a, 0, a - X - W), Math.max(Y - 7 - b, 0, b - Y - 7)), moj = od(q.p); if (!K.some((k) => k !== q && (k.u || !velke) && od(k.p) < moj + (k.u ? 3 : 0))) { /* názov nesmie byť bližšie k inej stanici */ m = [X, Y]; break; } } if (m) break; } if (m) break; } if (!m && on) m = [x - W / 2, y - 18]; if (!m) return; const B = [m[0] - 2, m[1] - 8, m[0] + W + 2, m[1] + 8]; box.push(B); this.kl.push({ r: B, st: q.s }); nazvy.push([n, m[0], m[1], on, g.font, velke]); };
    for (const q of K.sort((a, b) => (b.s === o.vStan) - (a.s === o.vStan) || !!b.u - !!a.u || (b.u && b.u.hl || 0) - (a.u && a.u.hl || 0))) {
      const [x, y] = q.p, on = q.s === o.vStan, velke = q.u && q.u.hl; if (velke || on) nazov(q, on, velke);
      const r = q.u ? 5.5 : 3.5; g.fillStyle = on ? P.vyb : P.pod; g.strokeStyle = on ? P.vyb : velke ? P.text : P.slaby; g.lineWidth = 2; g.beginPath(); g.rect(x - r, y - r, 2 * r, 2 * r); g.fill(); g.stroke();
    }
    pis();
    // vlaky: šípka smeru a okienko s číslom
    const sip = (q, f, r) => { g.save(); g.translate(q.x, q.y); g.rotate(q.a + (q.sm < 0 ? Math.PI : 0)); g.beginPath(); g.moveTo(r, 0); g.lineTo(-r * 0.75, r * 0.75); g.lineTo(-r * 0.75, -r * 0.75); g.closePath(); g.fillStyle = f; g.fill(); g.strokeStyle = P.pod; g.lineWidth = 1.2; g.stroke(); g.restore(); };
    const okno = (n, q, f, plne, vzdy, ciel) => { g.font = '700 11.5px ' + F; const W = g.measureText(n).width + 8, M = [[0, -16], [0, 16], [0, -32], [0, 32], [W / 2 + 10, 0], [-W / 2 - 10, 0], ...(vzdy ? [[34, -32], [-34, -32], [34, 32], [-34, 32], [0, -48], [0, 48], [0, -16]] : [])]; let L = null; for (const [a, b] of M) { const r = [q.x + a - W / 2, q.y + b - 8, q.x + a + W / 2, q.y + b + 8]; if (volno(r)) { L = r; break; } } if (!L) { if (!vzdy) return; L = [q.x - W / 2, q.y - 24, q.x + W / 2, q.y - 8]; } box.push(L); this.kl.push({ r: L, ...ciel }); if (Math.abs(L[1] + 8 - q.y) > 20) { g.strokeStyle = f; g.lineWidth = 1; g.beginPath(); g.moveTo(q.x, q.y); g.lineTo((L[0] + L[2]) / 2, L[1] < q.y ? L[3] : L[1]); g.stroke(); } g.fillStyle = plne ? f : P.pod; g.fillRect(L[0], L[1], W, 16); g.strokeStyle = f; g.lineWidth = 1; g.strokeRect(L[0] + 0.5, L[1] + 0.5, W - 1, 15); g.fillStyle = plne ? '#0a0d0c' : f; g.textAlign = 'center'; g.fillText(n, L[0] + W / 2, L[1] + 8.5); };
    o.AV = A; const pas = (q) => !fl || (fl === 'm' ? q.ms > 0 : q.d === fl), V = A.filter((q) => !mimo(q.x, q.y));
    V.sort((a, b) => (b === vT) - (a === vT) || pas(b) - pas(a) || b.ms - a.ms || 'nor'.indexOf(b.d) - 'nor'.indexOf(a.d)); g.globalAlpha = 1; for (const q of V) { g.globalAlpha = pas(q) || q === vT ? 1 : 0.3; sip(q, q === vT ? P.vyb : q.ms ? P.mes : q.T.vlastny ? P.mimo : P[q.d], q === vT ? 10 : 7); }
    g.globalAlpha = 1; const hr2 = X.filter((q) => !mimo(q.x, q.y)); for (const { q, ...k } of hr2) { sip(k, q.d.por ? P.obs : P.hrac, 10); okno((q.id === o.cfg.id ? 'Ty' : q.meno) + (q.d.mes > 0 ? ' +' + q.d.mes : ''), k, q.d.por ? P.obs : P.hrac, true, true, { hrac: q.id }); }
    for (const q of V) if (q === vT || pas(q)) okno((/^(Pn|Os|REX|Zr|Sl) /.test(q.T.cislo) && z < 2 ? q.T.cislo.replace(/^\S+ /, '') : q.T.cislo).trim() + (q.T.vlastny ? ' mimo grafikonu' : '') + (q.ms ? ' +' + q.ms : ''), q, q === vT ? P.vyb : q.ms ? P.mes : q.T.vlastny ? P.mimo : P[q.d], q === vT || q.ms > 0 || !!q.T.vlastny, q === vT, { T: q.T.id });
    for (const q of K) if (q.s !== o.vStan && !(q.u && (q.u.hl || (q.u.ticho && z < 1.7)))) nazov(q, false, 0); pis(); // menšie stanice, kde ostalo miesto
    // havárie, odstavené vozne a vybraná udalosť
    for (const q of o.vozne || []) { const [x, y] = this.xy(q.x, q.y); g.fillStyle = '#e8b21a'; g.strokeStyle = P.pod; g.lineWidth = 2; g.beginPath(); g.rect(x - 8, y - 4, 16, 8); g.fill(); g.stroke(); }
    for (const q of o.hav || []) { if (q.koniec < t) continue; const [x, y] = this.xy(q.x, q.y); g.fillStyle = '#d92d20'; g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y - 14); g.lineTo(x + 13, y + 9); g.lineTo(x - 13, y + 9); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.font = '800 15px ' + FN; g.textAlign = 'center'; g.fillText('!', x, y + 2); }
    if (o.udOn) { const [x, y] = this.xy(...o.udOn.split(',').map(Number)); g.strokeStyle = P.vyb; g.lineWidth = 3; g.strokeRect(x - 11, y - 11, 22, 22); }
  }
  /** čo je na mieste ťuknutia: { T }, { hrac } alebo { st }; ciel = vyberá sa stanica pre hráča */
  tuk(X, Y, prst, ciel) {
    const o = this.o, v = prst ? 8 : 2, k = (this.kl || []).find((q) => (!ciel || q.st !== undefined) && X > q.r[0] - v && X < q.r[2] + v && Y > q.r[1] - v && Y < q.r[3] + v); if (k) return k; let b = null, m = prst ? 26 : 15; const skus = (x, y, c, vaha = 1) => { const d = Math.hypot(x - X, y - Y) * vaha; if (d < m) { m = d; b = c; } };
    if (!ciel) { for (const q of o.hraci) skus(...this.xy(q.d.x, q.d.y), { hrac: q.id }, 0.7); for (const q of o.AV || []) skus(q.x, q.y, { T: q.T.id }, 0.9); } for (const s of this.na.keys()) if (this.vidno(s)) skus(...this.stan(s), { st: s }); return b;
  }
  /** stanice na ceste vlaku od predošlej zastávky do cieľa */
  trasa(T, i) { const k = T.id + ':' + i; if (this.tK === k) return this.tV; const o = [], g = this.o.m.g; for (let q = Math.max(1, i); q < T.Z.length; q++) { const a = T.Z[q - 1].st, b = T.Z[q].st; let p = null; for (const s of [0, 1]) { const r = cestaStanic(g, a * 2 + s, b); if (r && (!p || r[r.length - 1].d < p[p.length - 1].d)) p = r; } for (const s of p ? p.map((r) => r.k >> 1) : [a, b]) if (o[o.length - 1] !== s) o.push(s); } this.tK = k; return (this.tV = o); }
  /** úseky schémy medzi stanicami za sebou: [trať, od, do] */
  useky(S) {
    const o = []; for (let i = 1; i < S.length; i++) { for (let h = 0; h < this.H.length; h++) { const P = this.H[h].P, a = P.findIndex((p) => p[3] === S[i - 1]); if (a < 0) continue; const b = P.findIndex((p) => p[3] === S[i]); if (b < 0) continue; o.push([h, P[a][2], P[b][2]]); break; } } return o;
  }
}
