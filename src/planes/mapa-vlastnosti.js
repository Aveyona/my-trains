// Vlastnosti mapy pre počasie: druh povrchu, ako sa miesto prehrieva, kde sa odtrhávajú stúpavé prúdy a hĺbka doliny. Hra z nich, zo slnka, vetra a počasia ráta termiku, editor ich ukazuje a opravuje.
// Vrstvy sú vopred vyrobené pre celé Slovensko (tools/termika/vyrob.py, assets/termika), druhy povrchu a poradie vrstiev musia sedieť s tým súborom. Samostatný modul bez väzby na Three.js.
// Použitie: const V = new Vlastnosti({ url: '…/assets/termika/' }); await V.nacitaj(lon, lat); V.bod(lon, lat) → { povrch, ohrev, spust, dolina } alebo null, kým dlaždica nie je načítaná.
// Ručné opravy z editora (objekty { t: 'uprava', p, r, vr: 0 ohrev | 1 spust | 2 povrch | 3 prúdenie okolo kopca v % | 4 rotor v %, h }) sa priradia do V.upravy a prekryjú vrstvu, k okraju kruhu plynule.
// Ktorý svah je náveterný a kde je závetrie s rotorom, sa neukladá: ráta sa pre každý vietor z assets/vietor (Vzduch.vzduch v src/vzduch.js, polia h a t).
export const POVRCHY = [
  { id: 'voda', n: 'Voda', ohrev: 0, f: '#3c78c8' }, { id: 'les', n: 'Les', ohrev: 55, f: '#286e32' }, { id: 'luka', n: 'Lúka a pasienok', ohrev: 100, f: '#96c86e' },
  { id: 'pole', n: 'Pole', ohrev: 120, f: '#e1d278' }, { id: 'mesto', n: 'Zástavba', ohrev: 140, f: '#c85050' }, { id: 'skala', n: 'Skala a holina', ohrev: 150, f: '#969696' },
  { id: 'mokrad', n: 'Mokraď', ohrev: 35, f: '#5aa0a0' }, { id: 'lad', n: 'Sneh a ľad', ohrev: 10, f: '#ffffff' }, { id: 'krovie', n: 'Krovie a kosodrevina', ohrev: 75, f: '#789646' },
];
export const VRSTVY = ['povrch', 'ohrev', 'spust', 'dolina'], UPRAVA_VR = ['ohrev', 'spust', 'povrch', 'prud', 'rotor'];
/** Oprava výpočtu vetra z editora: koľko percent vypočítaného stúpania na svahu (vr 3) alebo rotora v závetrí (vr 4) platí v bode, 100 = bez zmeny, h je 0 až 200. Vráti násobok. */
export function oprava(upravy, vr, lon, lat) { let k = 1; for (const u of upravy || []) { if (u.vr !== vr) continue; const r = Math.hypot((lon - u.p[0] / 1e7) * 111320 * Math.cos(lat * Math.PI / 180), (lat - u.p[1] / 1e7) * 111320); if (r < u.r) k += (Math.min(200, Math.max(0, u.h)) / 100 - k) * (1 - hl(u.r * 0.7, u.r, r)); } return k; }
const hl = (a, b, x) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
export class Vlastnosti {
  constructor({ url, fetch: f }) { this.url = url; this.f = f || ((u) => fetch(u)); this.D = new Map(); this.meta = null; this.upravy = []; }
  async index() { return (this.meta ||= await this.f(this.url + 'index.json').then((r) => { if (!r.ok) throw new Error('vlastnosti mapy ' + r.status); return r.json(); })); }
  /** načíta dlaždicu pod bodom a susedné, ak je bod do 3 km od jej okraja; volať pri štarte a potom raz za pár sekúnd */
  async nacitaj(lon, lat) {
    const M = await this.index(), [dx, dy] = M.dlazdica, x = (lon - M.okno[0]) / dx, y = (M.okno[3] - lat) / dy, ox = 0.04 / dx, oy = 0.027 / dy, C = new Set();
    for (const i of [Math.floor(x - ox), Math.floor(x + ox)]) for (const j of [Math.floor(y - oy), Math.floor(y + oy)]) if (i >= 0 && j >= 0 && i < Math.round((M.okno[2] - M.okno[0]) / dx) && j < Math.round((M.okno[3] - M.okno[1]) / dy)) C.add(`${i}-${j}`);
    await Promise.all([...C].map((k) => this.dlazdica(k)));
  }
  dlazdica(k) {
    let d = this.D.get(k); if (!d) { d = { p: null }; d.c = this.f(this.url + k + '.bin').then((r) => { if (!r.ok) throw new Error(k); return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); }).then((b) => { d.p = new Uint8Array(b); }).catch(() => { this.D.delete(k); }); this.D.set(k, d); if (this.D.size > 12) this.D.delete(this.D.keys().next().value); } return d.c;
  }
  /** vlastnosti v bode (najbližšia bunka mriežky asi 230 m) s ručnými opravami; null = dlaždica ešte nie je */
  bod(lon, lat) {
    const M = this.meta; if (!M) return null; const [dx, dy] = M.dlazdica, [W, H] = M.bodov, x = (lon - M.okno[0]) / dx, y = (M.okno[3] - lat) / dy, i = Math.floor(x), j = Math.floor(y), p = this.D.get(`${i}-${j}`)?.p; if (!p) return null;
    const n = W * H, q = Math.min(H - 1, Math.floor((y - j) * H)) * W + Math.min(W - 1, Math.floor((x - i) * W)), o = { povrch: p[q], ohrev: p[n + q], spust: p[2 * n + q], dolina: p[3 * n + q] };
    for (const u of this.upravy) { const r = Math.hypot((lon - u.p[0] / 1e7) * 111320 * Math.cos(lat * Math.PI / 180), (lat - u.p[1] / 1e7) * 111320); if (r >= u.r || u.vr > 2) continue; const k = 1 - hl(u.r * 0.7, u.r, r); if (u.vr === 2) { if (k > 0.5 && POVRCHY[u.h]) { o.povrch = u.h; o.ohrev = POVRCHY[u.h].ohrev; } } else { const v = UPRAVA_VR[u.vr]; if (v) o[v] += (Math.min(u.h, v === 'ohrev' ? 200 : 255) - o[v]) * k; } }
    return o;
  }
}
