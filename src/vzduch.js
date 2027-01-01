// Vzduch nad Slovenskom: vietor v každej výške a prúdenie cez kopce. Samostatný modul bez väzby na vlaky a na Three.js, aby sa dal prevziať do My Planes.
// Vplyv terénu je vopred vypočítaný (tools/vietor/teren.py, assets/vietor), je lineárny vo vetre, preto platí pre každý smer aj silu. Predpoveď po výškach dáva includes/vietor.php.
// Použitie: const V = new Vzduch({ url: '…/assets/vietor/' }); V.profil = juzny(8) alebo predpoved.profil(lon, lat); await V.nacitaj(lon, lat); V.vzduch(lon, lat, nadZemou, zemNadMorom) → { v, s, h, t }.
// Termiku nerieši, tá sa k h len pripočíta (stupaky.js).
const med = (x, a, b) => Math.max(a, Math.min(b, x)), DRSNOST = 0.3, VOLNY = 300;
/** vietor zo smeru (stupne, odkiaľ fúka) a rýchlosti na zložky { v: na východ, s: na sever } */
export const zlozky = (smer, r) => ({ v: -r * Math.sin(smer * Math.PI / 180), s: -r * Math.cos(smer * Math.PI / 180) });
/** pevný vietor zo zadaného smeru, s výškou mierne silnie; r = m/s vo voľnom vzduchu 1 000 m n. m. */
export const staly = (smer, r) => [[0, 0.7], [1000, 1], [2000, 1.25], [4000, 1.6]].map(([m, k]) => ({ m, ...zlozky(smer, r * k) }));
export const juzny = (r = 8) => staly(180, r);
/** vietor voľného vzduchu vo výške m nad morom */
export function vProfile(P, m) {
  if (!P || !P.length) return { v: 0, s: 0 }; if (m <= P[0].m) return P[0]; const n = P.length - 1; if (m >= P[n].m) return P[n];
  let i = 1; while (P[i].m < m) i++; const a = P[i - 1], b = P[i], k = (m - a.m) / (b.m - a.m || 1); return { v: a.v + (b.v - a.v) * k, s: a.s + (b.s - a.s) * k };
}
/** pri zemi vietor brzdí trenie, od 300 m nad zemou je voľný */
export const trenie = (z) => Math.min(1, Math.log(1 + Math.max(0, z) / DRSNOST) / Math.log(1 + VOLNY / DRSNOST));

/** zmena rýchlosti od terénu, doladená podľa veternej mapy Global Wind Atlas (tools/vietor/porovnanie.py): hrebeň zrýchli najviac o 40 %, dolina spomalí najviac o 35 % */
export const zmena = (q) => q > 0 ? 0.4 * Math.tanh(q * 1.5 / 0.4) : 0.35 * Math.tanh(q * 2 / 0.35);

/** Predpoveď vetra po výškach z includes/vietor.php (SHMÚ, ALADIN). await nacitaj() raz za 15 minút, profil(lon, lat, ms) dá profil pre Vzduch, null = nie je. */
export class Predpoved {
  constructor({ url, fetch: f }) { this.url = url; this.f = f || ((u) => fetch(u)); this.d = null; }
  async nacitaj() { const r = await this.f(this.url); if (!r.ok) return false; const d = await r.json(); if (!d.hodiny?.length) return false; this.d = d; return true; }
  /** hodnota poľa k v čase, plynulo medzi bodmi mriežky a hodinami */
  daj(k, lon, lat, ms) {
    const { mriezka: [x0, y0, dx, dy, W, H], hodiny: C } = this.d, X = med((lon - x0) / dx, 0, W - 1.001), Y = med((lat - y0) / dy, 0, H - 1.001), i = Math.floor(X), j = Math.floor(Y), a = X - i, b = Y - j, q = j * W + i;
    const v = (k === 'zem' ? [this.d] : C).map((c) => (c[k][q] * (1 - a) + c[k][q + 1] * a) * (1 - b) + (c[k][q + W] * (1 - a) + c[k][q + W + 1] * a) * b); return v.length < 2 ? v[0] : v[0] + (v[1] - v[0]) * med((ms / 1000 - C[0].cas) / (C[1].cas - C[0].cas), 0, 1);
  }
  /** Spodok profilu je vietor modelu 10 m nad jeho hladkou zemou, prepočítaný tak, aby po trení vyšiel rovnaký. Vrchol, ktorý z hladkej zeme vyčnieva, má preto vietor z voľného vzduchu. */
  profil(lon, lat, ms = Date.now()) {
    if (!this.d) return null; const g = (k) => this.daj(k, lon, lat, ms), k = 10 * trenie(10), P = [{ m: g('zem') + 10, v: g('u0') / k, s: g('v0') / k }]; for (const l of [1, 2, 3]) { const m = g('z' + l); if (m > P[P.length - 1].m + 100) P.push({ m, v: g('u' + l) / 10, s: g('v' + l) / 10 }); } return P;
  }
  /** energia pre búrky a silnú termiku v J/kg */
  cape(lon, lat, ms = Date.now()) { return this.d ? this.daj('cape', lon, lat, ms) : 0; }
}

export class Vzduch {
  constructor({ url, fetch: f }) { this.url = url; this.f = f || ((u) => fetch(u)); this.D = new Map(); this.profil = null; this.meta = null; }
  async index() { return (this.meta ||= await this.f(this.url + 'index.json').then((r) => r.json())); }
  /** načíta dlaždice do okolia bodu (jemné pri Choči aj hrubé), volať pri štarte a potom raz za pár sekúnd */
  async nacitaj(lon, lat) {
    const M = await this.index(), C = [];
    for (const [m, o] of Object.entries(M.oblasti)) { const x = Math.floor((lon - o.okno[0]) / o.dlazdica[0]), y = Math.floor((o.okno[3] - lat) / o.dlazdica[1]); for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) if (x + i >= 0 && y + j >= 0 && x + i < o.pocet[0] && y + j < o.pocet[1]) C.push(this.dlazdica(`${m}-${x + i}-${y + j}`)); }
    await Promise.all(C);
  }
  dlazdica(k) {
    let d = this.D.get(k); if (!d) { d = { p: null }; d.c = this.f(this.url + k + '.bin').then((r) => { if (!r.ok) throw new Error(k); return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); }).then((b) => { d.p = new Int8Array(b); }).catch(() => { this.D.delete(k); }); this.D.set(k, d); if (this.D.size > 60) this.D.delete(this.D.keys().next().value); } return d.c;
  }
  /** jedna hodnota poľa f na hladine l v bode mriežky, null = dlaždica chýba */
  bod(m, o, l, f, X, Y) {
    const M = this.meta, r = M.riedenie[l], bx = o.bodov[0] / r, by = o.bodov[1] / r; X = med(X, 0, bx * o.pocet[0] - 1); Y = med(Y, 0, by * o.pocet[1] - 1);
    const x = Math.floor(X / bx), y = Math.floor(Y / by), p = this.D.get(`${m}-${x}-${y}`)?.p; if (!p) return null;
    let z = 0; for (let i = 0; i < l; i++) z += 5 * (o.bodov[0] / M.riedenie[i]) * (o.bodov[1] / M.riedenie[i]); return p[z + f * bx * by + (Y - y * by) * bx + X - x * bx];
  }
  /** päť polí na hladine l, plynulo medzi bodmi mriežky */
  hladina(m, o, l, lon, lat) {
    const r = this.meta.riedenie[l], gx = (lon - o.okno[0]) / o.dlazdica[0] * o.bodov[0] / r - 0.5, gy = (o.okno[3] - lat) / o.dlazdica[1] * o.bodov[1] / r - 0.5, i = Math.floor(gx), j = Math.floor(gy), a = gx - i, b = gy - j, V = [];
    for (let f = 0; f < 5; f++) { const q = [this.bod(m, o, l, f, i, j), this.bod(m, o, l, f, i + 1, j), this.bod(m, o, l, f, i, j + 1), this.bod(m, o, l, f, i + 1, j + 1)]; if (q.includes(null)) return null; V.push((q[0] * (1 - a) + q[1] * a) * (1 - b) + (q[2] * (1 - a) + q[3] * a) * b); }
    return V.map((x, f) => x / (f < 2 ? this.meta.delMK : this.meta.delMD));
  }
  /** vplyv terénu [hx, hy, a, b, c] v bode, výška nad zemou v m */
  teren(lon, lat, z) {
    const M = this.meta; if (!M) return null; const H = M.hladiny;
    for (const m of Object.keys(M.oblasti).reverse()) { // najprv jemná oblasť
      const o = M.oblasti[m]; if (lon < o.okno[0] || lon > o.okno[2] || lat < o.okno[1] || lat > o.okno[3]) continue; let l = 0; while (l < H.length - 2 && H[l + 1] < z) l++;
      const A = this.hladina(m, o, l, lon, lat), B = this.hladina(m, o, l + 1, lon, lat); if (!A || !B) continue; const k = med((z - H[l]) / (H[l + 1] - H[l]), 0, 1), u = z > H[H.length - 1] ? Math.exp(1 - z / H[H.length - 1]) : 1; return A.map((q, i) => (q + (B[i] - q) * k) * u);
    } return null;
  }
  /** vzduch v bode: v = m/s na východ, s = m/s na sever, h = m/s hore, t = turbulencia 0 až 1 (závetrie). nad = m nad zemou, zem = výška zeme nad morom */
  vzduch(lon, lat, nad, zem) {
    const z = Math.max(0, nad), P = vProfile(this.profil, zem + z), k = trenie(z), U = P.v, S = P.s, T = this.teren(lon, lat, z); if (!T) return { v: U * k, s: S * k, h: 0, t: 0 };
    const [hx, hy, a, b, c] = T, du = U * a + S * b, ds = U * b + S * c, r = Math.hypot(U, S), zm = zmena(r ? (U * du + S * ds) / (r * r) : 0), g = r ? (U * ds - S * du) / (r * r) : 0; // zmena pozdĺž a naprieč vetra
    let h = (U * hx + S * hy) * Math.min(1, 0.55 + 0.45 * k + Math.max(0, zm) * 0.3), t = 0; if (h < 0) { const sklon = r ? -h / r : 0; t = med((sklon - 0.12) / 0.3, 0, 1) * med(r / 10, 0, 1); h *= 1 - 0.35 * med((sklon - 0.12) / 0.3, 0, 1); } // za strmým hrebeňom sa prúd odtrhne: menší pokles, viac vírov
    return { v: (U * (1 + zm) - S * med(g, -0.5, 0.5)) * k, s: (S * (1 + zm) + U * med(g, -0.5, 0.5)) * k, h: h * Math.min(1, z / 5), t };
  }
  /** Vlnové prúdenie za hrebeňmi v stabilnom vzduchu (zima, ráno, inverzia): vzduch, ktorý hrebeň vytlačil hore, za ním kmitá. Pol vlnovej dĺžky za náveterným svahom klesá (tam je pri zemi rotor),
   *  o celú dĺžku ďalej znova stúpa, hladko a vysoko nad hrebene. Vráti m/s hore. stab = stabilita vzduchu 0 až 1, pri termike 0. Vlnová dĺžka rastie s vetrom (asi 0,5 km na každý m/s). */
  vlna(lon, lat, nad, zem, stab = 1) {
    if (stab < 0.05 || !this.meta) return 0; const P = vProfile(this.profil, zem + Math.max(300, nad)), r = Math.hypot(P.v, P.s), sila = stab * med((r - 5) / 4, 0, 1); if (sila < 0.02) return 0;
    const lam = 524 * r, ex = P.v / r, ey = P.s / r, kx = 111320 * Math.cos(lat * Math.PI / 180); let w = 0;
    for (let n = 1; n <= 4; n++) { const d = n * lam / 2, T = this.teren(lon - ex * d / kx, lat - ey * d / 111320, 400); if (T) w += (n % 2 ? -1 : 1) * 0.72 ** n * (P.v * T[0] + P.s * T[1]); }
    return med(w * sila * 1.5, -3, 3.5) * med((nad - 120) / 500, 0, 1) * (1 - 0.6 * med((nad - 2500) / 2500, 0, 1));
  }
}
