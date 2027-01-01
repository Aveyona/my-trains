// Hráč pešo pri stanici nájde auto na parkovisku alebo taxík na stanovišti a sadne si doň. Samotná jazda (src/auto.js) aj sieť ciest sa stiahnu, až keď nastúpi.
// Parkoviská a stanovištia taxíkov z OpenStreetMap sú v assets/auto-stanice.json: { stanica: { t: [lon, lat] taxík, p: [lon, lat, …] parkoviská } } (tools/cesty-sr.mjs).
import * as THREE from 'three';
import { Flota, FARBY } from './auta.js';
import { DRUHY, NAZVY, pred } from './vozidla.js';
import { povrch } from './priecestie.js';
import { sirka } from './paint.js';
import { cezPlot } from './zasah.js';
import { textMat } from './world.js';
import { naVrchu, naVozovke, hlbka, polSirky, novaZem, usad } from './auto-tvar.js';
import { Majak } from './majak.js';
import { Brod } from './brod.js';

const OSOBNE = [0, 1, 5, 6, 7], POLICIA = 15, ZLTA = 0xf2c21c, DOSAH = 1.7, OKOLO = 450;
const uhol = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const hash = (s) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };

export class Sofer {
  /** h = rozhranie hry z main.js */
  constructor(h) {
    Object.assign(this, { h, st: null, P: new Map(), nechane: [], cudzie: new Map(), J: null, t: 0, ro: null, nacitava: false, brod: new Brod(h.scene, h.land, h.snd) }); const d = h.cars.dalsie, bol = () => (d ? d() : []);
    h.cars.dalsie = () => bol().concat(this.stoja());
    h.okolie.stojace = () => this.stoja(); // na tieto miesta sa iné zaparkované autá nepostavia
    h.cars.cudzie = () => { const p = this.h.parkovanie && this.h.parkovanie(), J = this.J; return [...this.stoja(), ...this.cudzie.values(), ...(p ? p.L : []), ...(J && !J.tun ? [J.T] : [])]; }; // na tieto autá dáva premávka pozor
  }
  // ---------------------------------------------------------------- zaparkované autá a taxíky
  /** cena taxíka zo stanice z do stanice c; rovnako ráta server, includes/auto.php */
  cena(z, c) { const s = this.h.net.stations, a = s[z], b = s[c]; return this.cenaBod([a.lon / 1e7, a.lat / 1e7], [b.lon / 1e7, b.lat / 1e7]); }
  /** cena medzi dvoma miestami [lon, lat] */
  cenaBod(a, b) { return Math.round(3 + 1.2 * 1.3 * Math.hypot((a[0] - b[0]) * 73.2, (a[1] - b[1]) * 111.2)); }
  /** hráč sa ocitne pešo pri ceste, ktorá je najbližšie k miestu [lon, lat] */
  async kuCeste(lo, la) {
    const { net, land, cars, peso, S } = this.h, p = peso(); await this.h.presunBod(lo, la); for (let i = 0; i < 150; i++) { if (!p.on || p.vo || p.auto || !S.run) return; const x = net.X(lo * 1e7), z = net.Z(la * 1e7), w = land.at(x, z) && cars.naCeste(x, z, 400, (l) => !l.kr && l.c !== 'motorway' && l.c !== 'trunk'); if (w) for (const e of [1, -1]) for (const o of [1.3, 2.5, 4]) { const d = e * (sirka(w.l.f) / 2 + o), X = w.x - w.tz * d, Z = w.z + w.tx * d; if (!land.at(X, Z) || land.vDome(X, Z, 0.5) || net.near(X, Z, 6) < 4) continue; const y = land.y(X, Z); Object.assign(p, { x: X, z: Z, y, oko: y, vy: 0, px: X, pz: Z, tri: null }); return; } await new Promise((r) => setTimeout(r, 200)); }
  }
  stoja() { const o = [...this.nechane]; for (const L of this.P.values()) o.push(...L); if (this.zamky) o.push(...this.zamky()); return o.filter((q) => q.y !== undefined); }
  /** autá pri staniciach v okolí; stoja tam, kde má mapa parkovisko alebo stanovište taxíkov */
  priprav(x, z) {
    const { net, cfg } = this.h; if (!this.st) { if (!this.nacST && cfg) this.nacST = fetch(cfg.st).then((r) => r.json()).then((j) => { this.st = j; }).catch(() => { setTimeout(() => { this.nacST = 0; }, 20000); }); return; }
    net.stations.forEach((s, i) => {
      const D = Math.hypot(s.x - x, s.z - z), q = this.st[s.name], L = this.P.get(i); if (!q || D > OKOLO * 1.6) { if (L) this.P.delete(i); return; } if (D > OKOLO) return;
      if (!L) { const r = hash(s.name), A = []; if (q.t) A.push({ taxi: 1, k: 5, c: ZLTA, X: net.X(q.t[0] * 1e7), Z: net.Z(q.t[1] * 1e7), n: 0 }); for (let j = 0; j < (q.p || []).length; j += 2) for (let n = 0; n < 2; n++) { const u = (r >>> (j * 2 + n * 5)) & 255; A.push({ k: OSOBNE[u % 5], c: FARBY[(u * 7 + j + n) % FARBY.length], X: net.X(q.p[j] * 1e7), Z: net.Z(q.p[j + 1] * 1e7), n }); } A.forEach((c) => Object.assign(c, { st: i, off: true })); this.P.set(i, A); return; }
      for (const c of L) if (c.y === undefined && !c.nejde) this.poloz(c); });
  }
  /** auto sa postaví až na hotovú krajinu: mimo domov, koľají a iných áut, rovnobežne s cestou (taxík) alebo kolmo na ňu */
  poloz(c) {
    const { land, net, cars, okolie } = this.h; if (!land.at(c.X, c.Z) || !cars.lines.length) return; const w = cars.naCeste(c.X, c.Z, c.taxi ? 45 : 70), tx = w ? w.tx : 1, tz = w ? w.tz : 0, o = w && c.taxi ? sirka(w.l.f) / 2 + 1.3 : 0, sd = w && (c.X - w.x) * -tz + (c.Z - w.z) * tx < 0 ? -1 : 1;
    const X0 = o ? w.x - tz * o * sd : c.X, Z0 = o ? w.z + tx * o * sd : c.Z, a = Math.atan2(-tx * (c.taxi ? sd : 1), -tz * (c.taxi ? sd : 1)) + (c.taxi ? 0 : Math.PI / 2), ine = okolie.vsetkyAuta().concat(this.stoja()); /* aj miesta, ktoré sú práve prázdne: auto na ne príde neskôr */
    for (const e of [0, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6, -6]) for (const f of c.taxi ? [0] : [0, 3, -3, 6, -6, 9, -9, 12, -12, 16, -16]) { const s = (e + (c.taxi ? 0 : c.n)) * (c.taxi ? 6 : 2.75), x = X0 + tx * s - tz * f, z = Z0 + tz * s + tx * f, m = land.at(x, z); if (!m || m[2] > 90) continue; if (net.near(x, z, 6) < 5.5 || [-2, 0, 2].some((k) => land.vDome(x - Math.sin(a) * k, z - Math.cos(a) * k, 1.1)) || ine.some((q) => Math.abs(q.x - x) < 14 && Math.abs(q.z - z) < 14 && hlbka({ x, z, a, k: c.k }, q) > -0.3)) continue; if (this.vCeste(x, z, a)) continue; Object.assign(c, { x, z, a, y: land.y(x, z) + 0.02 }); this.sadni4(c); return; }
    c.nejde = 1;
  }
  /** stojace auto na zem všetkými kolesami; na moste a priecestí rozhoduje ich povrch */
  sadni4(c) { const { land, cars } = this.h; this.zem(c.x, c.z, c.y + 0.5, -Math.sin(c.a), -Math.cos(c.a)); if (this.most || cars.groups.some((g) => g.m.length && Math.abs(g.x - c.x) < 26 && Math.abs(g.z - c.z) < 26 && this.naPriecesti(g, c.x, c.z, 14))) this.sklon(c); else usad(land, c); }
  /** krajina sa pod stojacimi autami prekreslila podrobnejšie: znova si sadnú na zem */
  usad() { const { land } = this.h; for (const c of this.stoja()) { const prvy = c.zemA === undefined; if (!novaZem(land, c) || prvy) continue; const m = land.at(c.x, c.z); if (m && m[2] < 90) this.sadni4(c); /* auto odstavené v potoku stojí na dne, nie na hladine */ } if (this.zamky) for (const z of this.zamky()) if (z.y !== undefined) for (const [i, L] of this.P) if (L.some((q) => q !== z && q.y !== undefined && hlbka(q, z) > 0.05)) this.P.set(i, L.filter((q) => q.y === undefined || hlbka(q, z) <= 0.05)); /* kde niekto zamkol svoje auto, iné nestojí */ }
  /** zasahuje stojace auto do vozovky? Uličky na parkovisku sa rátajú tiež */
  vCeste(x, z, a) { return naVozovke(this.h.land.world, x, z, a) !== false; }
  sklon(c) { const s = -Math.sin(c.a), k = -Math.cos(c.a), Y = (a, b) => this.zem(c.x + s * a - k * b, c.z + k * a + s * b, c.y + 0.5, s, k) ?? c.y; c.p = Math.atan2(Y(1.4, 0) - Y(-1.4, 0), 2.8); c.r = Math.atan2(Y(0, 0.78) - Y(0, -0.78), 1.56); c.y = (Y(1.4, 0) + Y(-1.4, 0)) / 2; }
  /** výška vozovky pod kolesom: mostovka, priecestie alebo terén; null = krajina tu ešte nie je. y = výška auta (1e8 a viac = nemá ju), kr = most, na ktorom auto je; po volaní je v this.most most pod kolesom */
  zem(x, z, y, tx, tz, kr = null) {
    const { land, cars } = this.h, m = land.t && land.at(x, z), M0 = land.t ? land.mosty.kolo(x, z, y, tx, tz, kr) : null, M = M0 && m && M0.y < m[0] - 2.5 && y > m[0] - 1 ? null : M0; /* auto na teréne neprepadne na most hlboko pod ním */ this.most = M && M.kr; let n = M ? M.y : null; if (n === null) { if (!m) return null; n = m[0]; if (n > y + 0.5 && land.mosty.podjazd(x, z)) n = y - 0.4; } else n = naVrchu(land, x, z, n);
    for (const g of cars.groups) if (g.m.length && Math.abs(g.x - x) < 26 && Math.abs(g.z - z) < 26 && this.naPriecesti(g, x, z, 14)) { const h = povrch(g.m, land, x, z)[0]; if (h > n && h < y + 1.6) n = h; } return n + 0.02;
  }
  naPriecesti(g, x, z, r) { const dx = x - g.x, dz = z - g.z, s = dx * g.u[0] + dz * g.u[1]; return s > g.a - r && s < g.b + r && Math.abs(dz * g.u[0] - dx * g.u[1]) < g.w / 2 + 2.6; }
  /** vozidlo, do ktorého sa dá z tohto miesta nastúpiť: { meno, co, vojdi } alebo null */
  pri(x, z, y) {
    const p = this.h.peso(); if (this.J || !p.on || p.vo || this.h.zamknute()) return null; let b = null, D = DOSAH; const skus = (c, o) => { if (c.nie || !(OSOBNE.includes(c.k) || c.pol) || Math.abs(c.y - y) > 2.2) return; const dx = x - c.x, dz = z - c.z, s = Math.sin(c.a), k = Math.cos(c.a), d = Math.hypot(Math.max(0, Math.abs(dx * s + dz * k) - pred(c.k)), Math.max(0, Math.abs(dx * k - dz * s) - 0.9)); if (d < D) { D = d; b = { c, o }; } };
    for (const c of this.stoja()) if (!c.taxi || !this.h.uloha || !this.h.uloha()) skus(c); /* v misii pešo ani taxík zo stanovišťa neodvezie */ for (const o of this.h.okolie.d.values()) for (const c of o.cars || []) skus(c, o); if (!b) return null; const { c } = b; if (c.zam) return this.h.zamok().ponuka(b);
    return c.taxi ? { meno: 'Taxík', co: 'Nastúpiť', vojdi: () => this.sadni(b) } : { meno: NAZVY[c.k] + ' na parkovisku', co: 'Sadnúť za volant', vojdi: () => this.sadni(b) };
  }
  // ---------------------------------------------------------------- nástup a výstup
  nacitaj() { return this.kod || (this.kod = new Promise((ok, zle) => { if (window.MYTN_AUTO) return ok(window.MYTN_AUTO); const s = document.createElement('script'); s.src = this.h.cfg.js; s.onload = () => ok(window.MYTN_AUTO); s.onerror = () => { s.remove(); zle(new Error('siet')); }; document.head.append(s); }).catch((e) => { this.kod = null; throw e; })); }
  async sadni({ c, o }) {
    const { toast, esc, online, uid } = this.h, p = this.h.peso(); if (this.nacitava) return; this.nacitava = true; toast(c.taxi ? 'Nastupuješ do taxíka…' : 'Sadáš si do auta…');
    try {
      const K = await this.nacitaj(); if (!c.taxi && uid && online()) await online().api({ akcia: 'autovezmi' }); if (!p.on || p.vo || Math.hypot(p.x - c.x, p.z - c.z) > 12) return; if (c.zam) await this.h.zamok().odomkni(c);
      if (!this.fl) this.fl = new Flota(this.h.scene, 40); if (o) { o.cars = o.cars.filter((q) => q !== c); if (o.ed) o.ed = o.ed.filter((q) => q !== c.ed); this.h.okolie.prekresli(); } else if (this.nechane.includes(c)) this.nechane = this.nechane.filter((q) => q !== c); else { const L = this.P.get(c.st); if (L) L.splice(L.indexOf(c), 1); }
      this.J = p.auto = new K.Jazda(this, { k: c.k, c: c.c, x: c.x, y: c.y, z: c.z, a: c.a, p: c.p || 0, r: c.r || 0, ro: c.ro || 0, v: 0, taxi: c.taxi ? 1 : 0, st: c.st, ...(c.taxi && c.obj ? { obj: c.obj } : {}) }); this.h.look.yaw = c.a; this.h.look.pitch = -0.12; this.h.zmena(); if (online()) online().skor();
    } catch (e) { toast(e.message && e.message !== 'siet' ? esc(e.message) : 'Auto sa nepodarilo načítať. Skontroluj pripojenie a skús to znova.', 'bad'); } finally { this.nacitava = false; }
  }
  /**
   * Jazda v misii: hráč sám šoféruje taxík. o = { od: číslo stanice alebo [lon, lat, smer v stupňoch od severu], ciel: [lon, lat, názov], text, okruh (m, 60), prichod(stav, jazda), koniec(dovod, stav) }.
   * prichod príde raz pre každý cieľ, keď auto v okruhu cieľa zastaví; nový cieľ dá jazda.novyCiel([lon, lat, názov]). koniec: 'vystup' alebo 'zrazka'. Vráti jazdu.
   */
  async misia(o) {
    const V = o.voz || { k: 5, c: ZLTA, znak: 1 };
    const { net, land, cars, online, uid } = this.h, p = this.h.peso(); if (!p.on || p.vo) throw new Error('Do auta sa nasadá len pešo.'); if (this.nacitava) throw new Error('Auto sa už načítava.'); if (this.J) this.koniec(0); this.nacitava = true;
    try {
      const K = await this.nacitaj(); if (uid && online()) await online().api({ akcia: 'autovezmi' }); if (!this.st) this.st = await fetch(this.h.cfg.st).then((r) => r.json());
      const bod = Array.isArray(o.od), s = bod ? null : net.stations[o.od], q = s && (this.st[s.name] || {}), m = bod ? o.od : q.t || q.p || [s.lon / 1e7, s.lat / 1e7], c = { taxi: 1, k: V.k, c: V.c, X: net.X(m[0] * 1e7), Z: net.Z(m[1] * 1e7), n: 0 };
      if (Math.hypot(p.x - c.X, p.z - c.Z) > 60) await this.h.presunBod(m[0], m[1]);
      for (let i = 0; i < 200 && c.y === undefined; i++) {
        if (!p.on || !this.h.S.run) throw new Error('Jazda sa nezačala.');
        if (land.at(c.X, c.Z) && cars.lines.length) { if (!bod) this.poloz(c); if (bod || c.nejde) Object.assign(c, { x: c.X, z: c.Z, a: -((bod && m[2]) || 0) * Math.PI / 180, y: land.y(c.X, c.Z) }); }
        if (c.y === undefined) await new Promise((r) => setTimeout(r, 200));
      }
      if (c.y === undefined) throw new Error('Okolie sa nepodarilo načítať, skús to znova.');
      if (!this.fl) this.fl = new Flota(this.h.scene, 40); this.J = p.auto = new K.Jazda(this, { ...V, x: c.x, y: c.y, z: c.z, a: c.a, p: 0, r: 0, ro: 0, v: 0, taxi: 0 }, o.volne ? null : o); this.h.look.yaw = c.a; this.h.look.pitch = -0.12; this.h.zmena(); if (online()) online().skor(); return this.J;
    } finally { this.nacitava = false; }
  }
  /** jazda sa skončila; auto aj taxík ostanú stáť, kde sú, nechaj = 0 → auto zmizne */
  koniec(nechaj = 1, dovod = 'vystup') { const J = this.J, p = this.h.peso(); if (!J) return; this.J = p.auto = null; J.uprac(); p.way = null; const T = J.T; this.posledne = null; if (nechaj && !J.m) { this.nechane.push({ taxi: T.taxi, k: T.k, c: T.c, x: T.x, y: T.y, z: T.z, a: T.a, p: T.p, r: T.r, ro: T.ro, off: true, ...(T.k === POLICIA ? { pol: 1 } : {}) }); if (!T.taxi && T.k !== POLICIA) this.posledne = this.nechane[this.nechane.length - 1]; /* dá sa zamknúť, src/moje-auta.js */ if (this.nechane.length > 4) this.nechane.shift(); } this.h.zmena(); const on = this.h.online(); if (on) on.skor(); if (J.m && J.m.koniec) J.m.koniec(dovod, J.stav()); }
  /** miesto vedľa auta, kam sa dá vystúpiť: najprv dvere vodiča (taxík vpravo pri chodníku) */
  vedla(T) { const { land, net } = this.h, s = Math.sin(T.a), k = Math.cos(T.a); let n = null; for (const e of T.taxi ? [1, -1] : [-1, 1]) for (const f of [0, 2.2, -2.2]) { const x = T.x + k * e * 1.75 - s * f, z = T.z - s * e * 1.75 - k * f, y = this.zem(x, z, T.y + 0.6, -s, -k); if (y === null || Math.abs(y - T.y) > 1.2 || land.vDome(x, z, 0.4) || net.near(x, z, 5) < 2.2) continue; n = n || { x, y, z }; } return n || { x: T.x + k * 1.75, y: T.y + 0.1, z: T.z - s * 1.75 }; }
  /** po zrážke s vlakom: hráč stojí nezranený pri ceste, auto sa už nekreslí; o = { x, y, z, kmh, vlak } */
  zrazka(o) { const p = this.h.peso(), J = this.J; if (!J) return; const T = J.T, s = Math.sin(T.a), k = Math.cos(T.a); if (o && o.vysledok) { this.drzi = this.moje(); const pusti = () => { this.drzi = null; }; Promise.resolve(o.vysledok).then(pusti, pusti); } /* server overuje, že auto pri vlaku naozaj bolo */ this.koniec(0, 'zrazka'); for (const d of [9, 12, 16, 22]) { let n = null; for (const [a, b] of [[s, k], [-s, -k], [k, -s], [-k, s]]) { const x = (o ? o.x : T.x) + a * d, z = (o ? o.z : T.z) + b * d; if (this.h.net.near(x, z, 9) > 5 && !this.h.land.vDome(x, z, 0.5)) { n = [x, z]; break; } } if (n) { Object.assign(p, { x: n[0], z: n[1], y: this.h.land.y(n[0], n[1], T.y), oko: undefined, vy: 0, tri: null, px: n[0], pz: n[1] }); break; } } this.h.look.yaw = Math.atan2(-(T.x - p.x), -(T.z - p.z)); }

  // ---------------------------------------------------------------- každý snímok
  krok(dt, noc) {
    this.noc = noc; this.brod.krok(dt, noc, !!this.J);
    const { S, center, online } = this.h, p = this.h.peso(), on = online(); if (!S.run) { if (this.J) this.koniec(); if (this.fl && this.ro) { this.fl.clear(); this.ro = 0; } for (const m of this.tab || []) m.visible = false; return; }
    if ((this.t -= dt) <= 0) { this.t = 0.5; if (p.on && !p.vo && !this.J && this.h.cfg) this.priprav(p.x, p.z); else if (!p.on && this.P.size) this.P.clear(); this.usad(); }
    const L = [], J = this.J; if (J && J.vidno()) L.push(J.T); this.ostatni(on, dt, L); if (this.naviac) this.naviac(L); this.svetla(L); if (L.length && !this.fl) this.fl = new Flota(this.h.scene, 40);
    if (this.fl && (L.length || this.ro)) { this.ro = L.length; this.fl.draw(L, Math.round(center.x / 200) * 200, Math.round(center.z / 200) * 200, noc > 0.4, this.h.cam.position); } this.tabule(L);
  }
  /** autá ostatných hráčov: medzi správami zo servera idú ďalej svojou rýchlosťou */
  ostatni(on, dt, L) {
    const { net, center, vrak } = this.h, je = new Set(), A = (on && on.auta) || []; for (const q of A) {
      const vek = q.vek + (performance.now() - (on.tAuta || 0)) / 1000; if (vek > 25 || vrak(q.id) || q.t === 'rogalo') continue; const X0 = net.X(q.x * 1e7), Z0 = net.Z(q.y * 1e7); if (Math.hypot(X0 - center.x, Z0 - center.z) > 1500) continue; je.add(q.id); const e = Math.min(vek, 4) * q.v, X = X0 - Math.sin(q.a) * e, Z = Z0 - Math.cos(q.a) * e; let g = this.cudzie.get(q.id); if (!g || Math.hypot(g.x - X, g.z - Z) > 90) this.cudzie.set(q.id, (g = { x: X, z: Z, a: q.a, p: 0, r: 0, ro: 0, y: undefined }));
      Object.assign(g, { id: q.id, k: OSOBNE.includes(q.k) || q.k === POLICIA ? q.k : 5, maj: q.k === POLICIA && q.m ? 1 : 0, hu: q.k === POLICIA && q.s ? 1 : 0, c: q.c, v: q.v, taxi: q.t === 'taxi' ? 1 : 0, znak: q.n === 'Taxík' ? 1 : 0 }); const j = 1 - Math.exp(-dt * 2.5), vx = -Math.sin(q.a) * q.v * dt, vz = -Math.cos(q.a) * q.v * dt; g.x += vx + (X - g.x) * j; g.z += vz + (Z - g.z) * j; g.a += uhol(q.a - g.a) * Math.min(1, dt * 4); g.ro += q.v * dt; g.brz = Math.abs(q.v) < 0.3; const y = this.zem(g.x, g.z, (g.y ?? 1e9) + 2, -Math.sin(g.a), -Math.cos(g.a)); if (y === null) continue; g.y = g.y === undefined ? y : g.y + (y - g.y) * Math.min(1, dt * 12); const yy = g.y; this.sklon(g); g.y = yy; L.push(g); }
    for (const id of this.cudzie.keys()) if (!je.has(id)) this.cudzie.delete(id);
  }
  /** modré majáky policajných áut hráčov a siréna najbližšieho z nich */
  svetla(L) {
    const { snd, cam, scene } = this.h, M = this.maj || (this.maj = []), V = L.filter((q) => (q.maj || q.hu) && q.k === POLICIA && q.y !== undefined).map((q) => ({ q, D: Math.hypot(q.x - cam.position.x, q.z - cam.position.z) })).sort((a, b) => a.D - b.D), M4 = V.filter((q) => q.q.maj).slice(0, 4), Q = V.filter((q) => q.q.hu); if (!V.length && !this.majD && !M.some((m) => m.G && m.G.visible)) return;
    while (M.length < M4.length) M.push(new Majak(scene, null)); M.forEach((m, i) => m.update(M4[i] ? M4[i].q : null, cam.position, null, this.noc)); if (!snd.policia) return; if (!Q.length) { this.majD = 0; snd.policia(0); return; }
    const { q, D } = Q[0], E = cam.matrixWorld.elements, x = q.x - cam.position.x, z = q.z - cam.position.z, l = Math.max(5, Math.hypot(x, z)), t = performance.now(), w = this.majD && this.majQ === q && t > this.majT ? Math.max(-100, Math.min(100, (D - this.majD) / Math.max(0.005, (t - this.majT) / 1000))) : 0; this.majW = (this.majW || 0) + (w - (this.majW || 0)) * 0.08; this.majD = D || 1; this.majT = t; this.majQ = q; const J = this.J;
    snd.policia(1, { dnu: !!J && q === J.T && J.dnu(), d: D, smer: (x * E[0] + z * E[2]) / l, vpred: -(x * E[8] + z * E[10]) / l, k: 340 / (340 + this.majW) });
  }
  /** svietiaci nápis TAXI na streche */
  tabule(L) {
    const T = L.concat(this.stoja(), this.prich && !this.prich.dead && this.prich.x !== undefined ? [Object.assign(this.prich, { taxi: 1 })] : [] /* objednaný taxík na ceste */).filter((q) => (q.taxi || q.znak) && Math.hypot(q.x - this.h.center.x, q.z - this.h.center.z) < 300), M = this.tab || (this.tab = []); while (M.length < T.length) { if (!this.tabG) { this.tabG = new THREE.BoxGeometry(0.62, 0.17, 0.16); this.tabM = textMat('TAXI', { bg: '#ffd21f', fg: '#16181b', w: 256, h: 72 }); } const m = new THREE.Mesh(this.tabG, this.tabM); m.rotation.order = 'YXZ'; this.h.scene.add(m); M.push(m); }
    M.forEach((m, i) => { const q = T[i]; m.visible = !!q && !(this.J && q === this.J.T && this.J.dnu()); if (q) { m.rotation.set(q.p || 0, q.a, q.r || 0); m.position.set(0, 1.53, -0.05).applyEuler(m.rotation); m.position.x += q.x; m.position.y += q.y; m.position.z += q.z; } });
  }
  /** auto hráča v tvare, v akom chodia autá ostatných (pre server a Mapu), null = nešoféruje */
  moje() { const J = this.J; if (!J) return this.drzi || (this.ine && this.ine()) || null; const r = this.h.net.raw, T = J.T, on = this.h.online(); return { id: this.h.uid || 0, meno: this.h.meno || '', x: +(r.lon + T.x / r.kx).toFixed(6), y: +(r.lat - T.z / r.ky).toFixed(6), a: +uhol(T.a).toFixed(3), v: +T.v.toFixed(1), t: T.taxi ? 'taxi' : 'auto', k: T.k, c: T.c, ...(T.maj ? { m: 1 } : {}), ...(T.hu ? { s: 1 } : {}), n: T.taxi || T.znak ? 'Taxík' : NAZVY[T.k], ciel: J.ciel, vek: 0, ...(on && !on.ukaz ? { taj: 1 } : {}) }; }
  /** autá hráčov pre zrážky s vlakom */
  preZrazky() { const o = [], J = this.J; if (J && !J.tun) o.push({ id: this.h.uid || 0, ja: 1, k: J.T.k, c: J.T.c, x: J.T.x, y: J.T.y, z: J.T.z, a: J.T.a, v: J.T.v, ...(J.T.taxi ? { taxi: 1 } : {}) }); for (const g of this.cudzie.values()) if (g.y !== undefined) o.push({ id: g.id, k: g.k, c: g.c, x: g.x, y: g.y, z: g.z, a: g.a, v: g.v }); return o; }
  zvuk() { const J = this.J; return J ? (0.35 + Math.min(1, Math.abs(J.T.v) / 30) * 0.9) * (this.h.snd.rad ? 0.35 : 1) : 0; }
}
Object.assign(Sofer.prototype, { DRUHY, pred, sirka, cezPlot, THREE, hlbka, polSirky });
