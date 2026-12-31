// Zamknuté autá: hráč auto po vystúpení pri stanici zamkne, ostane tam, kým ho sám neuvoľní, a hra sa dá začať pri ňom (ponuka Hrať, Zamknuté vozidlá). Keď doň nasadne, záznam ostáva: po vystúpení sa auto zamkne na novom mieste, po páde hry čaká na poslednom. Autá ostatných hráčov vidno, nastúpiť sa do nich nedá.
// Pravidlá stráži server (includes/auto.php, akcie autozamkni, autoodomkni, autookolie). Auto, ktoré by zavadzalo na ceste, koľaji alebo priecestí, sa odloží na najbližšie parkovisko alebo voľné miesto pri ceste.
import { NAZVY } from './vozidla.js';

const PRI_STANICI = 600, NAJVIAC = 10, KRESLI = 900, OBNOV = 90; // m od stanice pre jej názov, zamknutých vozidiel, ktoré hráč nevlastní (stráži server), m kreslenia, s medzi otázkami na server
const FARBA = [['čierne', 25, 25, 28], ['biele', 235, 235, 235], ['strieborné', 175, 180, 185], ['sivé', 105, 110, 115], ['červené', 170, 35, 35], ['modré', 45, 95, 165], ['tmavomodré', 30, 45, 85], ['zelené', 50, 105, 65], ['žlté', 240, 195, 30], ['hnedé', 110, 75, 50]];
/** „Modrý sedan“ sa skloňuje zle, preto je farba pri slove auto */
export const popisAuta = (q) => { const r = q.c >> 16, g = (q.c >> 8) & 255, b = q.c & 255, f = FARBA.reduce((m, [n, R, G, B]) => { const d = (r - R) ** 2 + (g - G) ** 2 + (b - B) ** 2; return d < m[0] ? [d, n] : m; }, [1e9, ''])[1]; const n = (NAZVY[q.k] || '').toLowerCase(); return f[0].toUpperCase() + f.slice(1) + ' auto' + (n && !n.includes('auto') ? ', ' + n : ''); };

export class MojeAuta {
  /** h = { S, net, land, cars, center, look, sofer, peso(), online(), hrac, volby, toast, esc, cestStart(i), zmena() → prekreslí ponuku } */
  constructor(h) { Object.assign(this, { h, M: new Map(), ine: [], t: 0, tS: 0, preskoc: null, robi: false, jazdi: null }); h.sofer.zamky = () => [...this.M.values()].filter((c) => c.y !== undefined); h.sofer.h.zamok = () => this; this.nastav(this.moje); }
  get moje() { return (this.h.hrac && this.h.hrac.autazam) || []; }
  /** koľko zamknutých vozidiel, ktoré nevlastní, hráč má */
  get pocet() { return this.moje.length + ((this.h.hrac && this.h.hrac.zamknute) || []).filter((q) => !q.vl).length; }
  nastav(L) { if (this.h.hrac) this.h.hrac.autazam = L; this.zoznam(); this.h.zmena(); }
  /** zo zoznamov servera urobí autá v krajine */
  zoznam() {
    const { net } = this.h; if (!net.raw) return; /* pred prvou stanicou krajina nemá počiatok, zoznam doplní kresli() */ const je = new Set(); for (const q of [...this.moje, ...this.ine]) { if (q.id === this.jazdi) continue; /* práve v ňom ide */ je.add(q.id); if (!this.M.has(q.id)) this.M.set(q.id, { zam: q, moje: !q.hrac, k: q.k, c: q.c, x: net.X(q.x * 1e7), z: net.Z(q.y * 1e7), a: q.a, p: 0, r: 0, ro: 0, off: true, y: undefined }); }
    for (const id of this.M.keys()) if (!je.has(id)) this.M.delete(id);
  }
  /** najbližšia stanica a vzdialenosť od nej */
  stanica(x, z) { let s = -1, m = 1e9; this.h.net.stations.forEach((q, i) => { const d = q.name ? Math.hypot(q.x - x, q.z - z) : 1e9; if (d < m) { m = d; s = i; } }); return [s, m]; }
  /** vlastné parkovisko na pozemku pri trati (src/moje-depo.js), kde auto stojí, alebo null */
  vlastne(x, z) { const d = this.h.depaH(), L = (d && d.parkoviska && d.parkoviska()) || []; return L.find((q) => q.moje && Math.hypot(q.x - x, q.z - z) < 40) || null; }
  /** prekáža auto na tomto mieste vlakom alebo na ceste? */
  prekaza(c) { const { net, cars, sofer } = this.h; return net.near(c.x, c.z, 9) < 5.5 || sofer.vCeste(c.x, c.z, c.a) || cars.groups.some((g) => g.m.length && Math.abs(g.x - c.x) < 40 && Math.abs(g.z - c.z) < 40 && sofer.naPriecesti(g, c.x, c.z, 4)); }
  /** voľné miesto na najbližšom parkovisku stanice alebo null */
  parkovisko(c, s) {
    const { net, sofer } = this.h, q = (sofer.st && sofer.st[net.stations[s].name]) || {}, P = []; for (let j = 0; j < (q.p || []).length; j += 2) P.push([net.X(q.p[j] * 1e7), net.Z(q.p[j + 1] * 1e7)]); P.sort((a, b) => Math.hypot(a[0] - c.x, a[1] - c.z) - Math.hypot(b[0] - c.x, b[1] - c.z));
    const v = this.vlastne(c.x, c.z); if (v) P.unshift([v.x, v.z]); for (const [X, Z] of P) for (const n of [0, 2, 6, -6, 10, -10]) { const t = { k: c.k, c: c.c, X, Z, n }; sofer.poloz(t); if (t.y !== undefined && !this.prekaza(t) && ((v && Math.hypot(t.x - v.x, t.z - v.z) < 40) || Math.hypot(t.x - net.stations[s].x, t.z - net.stations[s].z) < 580)) return t; } return null;
  }
  /** voľné rovné miesto vedľa cesty najbližšie k autu alebo null */
  kraj(c) {
    const { land } = this.h, y0 = land.y(c.x, c.z), ine = [...this.h.sofer.stoja()].filter((q) => q !== c && q.x !== undefined); for (let r = 3; r <= 45; r += 2) for (let i = 0; i < 16; i++) {
      const a = c.a + i * Math.PI / 8, t = { ...c, x: c.x + Math.sin(a) * r, z: c.z + Math.cos(a) * r }; if (!land.at(t.x, t.z)) continue; const Y = [[0, 0], [2, 0], [-2, 0], [0, 2], [0, -2]].map(([p, q]) => land.y(t.x + p, t.z + q));
      if (Math.abs(Y[0] - y0) > 3 || Math.max(...Y) - Math.min(...Y) > 0.7 || land.vDome(t.x, t.z, 2.4) || ine.some((q) => Math.hypot(q.x - t.x, q.z - t.z) < 5.5) || this.prekaza(t)) continue; return t;
    } return null;
  }
  async zamkni(c, id = '') {
    const { toast, esc, online, net, sofer } = this.h; if (this.robi || !online()) return; const [s] = this.stanica(c.x, c.z); let m = c, odl = 0; if (this.prekaza(c)) { m = this.parkovisko(c, s); odl = m ? 1 : 2; if (!m) m = this.kraj(c); if (!m) { toast('Auto tu prekáža a v okolí nie je voľné miesto. Prejdi s ním kúsok ďalej od cesty a koľají.' + (id ? ' Zatiaľ ostáva zamknuté na pôvodnom mieste.' : ''), 'bad'); return false; } }
    this.robi = true; try {
      const r = net.raw, j = await online().api({ akcia: 'autozamkni', ...(id ? { id } : {}), x: +(r.lon + m.x / r.kx).toFixed(6), y: +(r.lat - m.z / r.ky).toFixed(6), a: +Math.atan2(Math.sin(m.a), Math.cos(m.a)).toFixed(3), k: c.k, c: c.c }); sofer.nechane = sofer.nechane.filter((q) => q !== c); sofer.posledne = null; if (id) { this.M.delete(id); if (this.jazdi === id) this.jazdi = null; } this.nastav(j.moje); this.kresli();
      toast((odl ? `Auto by tu prekážalo, preto je zamknuté na najbližšom ${odl === 1 ? 'parkovisku' : 'voľnom mieste pri ceste'}.` : 'Auto je zamknuté.') + ' Nájdeš ho v ponuke Hrať, Zamknuté vozidlá.', 'ok'); return true;
    } catch (e) { toast(esc(e.message), 'bad'); return false; } finally { this.robi = false; this.t = 0; }
  }
  /** hráč nasadá do svojho auta (volá Sofer.sadni); záznam na serveri ostáva s poslednou polohou */
  async odomkni(c) { const j = await this.h.online().api({ akcia: 'autoodomkni', id: c.zam.id, jazda: 1 }); this.jazdi = c.zam.id; this.nastav(j.moje); }
  /** po jazde vlastným zamknutým autom: zamkne sa tam, kde ostalo stáť */
  poJazde() {
    const { sofer } = this.h, id = this.jazdi; if (!id || sofer.J || sofer.nacitava || this.robi || !this.h.online()) return; const c = sofer.posledne; if (c && c.skus !== id) { c.skus = id; this.zamkni(c, id); } else if (!c || !sofer.nechane.includes(c)) { this.jazdi = null; this.zoznam(); }
  }
  async vrat(id) { if (this.robi) return; this.robi = true; try { this.nastav((await this.h.online().api({ akcia: 'autoodomkni', id })).moje); this.h.toast('Auto je späť na parkovisku.', 'ok'); } catch (e) { this.h.toast(this.h.esc(e.message), 'bad'); } finally { this.robi = false; this.t = 0; } }
  /** čo sa dá pri zamknutom aute (Sofer.pri) */
  ponuka(b) { const { c } = b; return c.moje ? { meno: 'Tvoje auto', co: 'Odomknúť a nasadnúť', vojdi: () => this.h.sofer.sadni(b) } : { meno: 'Auto hráča ' + c.zam.meno, co: 'Zamknuté', vojdi: () => this.h.toast('Toto auto je zamknuté, patrí hráčovi <b>' + this.h.esc(c.zam.meno) + '</b>.') }; }
  /** hra začne pešo pri zamknutom aute */
  async zacni(id) {
    const q = this.moje.find((x) => x.id === id), { peso, land, look, sofer } = this.h, p = peso(); if (!q || this.robi) return; this.robi = true;
    try {
      const X = this.h.net.X(q.x * 1e7), Z = this.h.net.Z(q.y * 1e7); await this.h.cestStart(this.stanica(X, Z)[0]); await sofer.h.presunBod(q.x, q.y); let c = null; for (let i = 0; i < 150; i++) { this.kresli(); c = this.M.get(id); if (!c || c.y !== undefined || !this.h.S.run) break; await new Promise((r) => setTimeout(r, 200)); }
      if (!c || c.y === undefined) throw new Error('Okolie auta sa nepodarilo načítať, skús to znova.'); const m = sofer.vedla(c); Object.assign(p, { x: m.x, y: m.y, z: m.z, oko: m.y, vy: 0, px: m.x, pz: m.z, tri: null }); p.drzY = 0; look.yaw = Math.atan2(-(c.x - m.x), -(c.z - m.z)); look.pitch = -0.12; void land;
    } finally { this.robi = false; this.t = 0; }
    this.over = { id, n: 12 }; // cesta alebo koľaj tu po novej verzii môže viesť inak
  }
  /** auto si sadne na zem, keď je jeho krajina hotová */
  kresli() { const { land, center, sofer, net } = this.h, o = net.raw && net.raw.lon + '|' + net.raw.lat; if (o !== this.poc) { /* hra sa presunula k inej stanici a súradnice majú nový počiatok */ if (this.poc) { sofer.nechane = []; sofer.posledne = null; } this.poc = o; this.M.clear(); this.zoznam(); this.tS = 0; } for (const c of this.M.values()) { const d = Math.hypot(c.x - center.x, c.z - center.z); if (d > KRESLI * 1.3) c.y = undefined; else if (c.y === undefined && d < KRESLI && land.at(c.x, c.z)) { c.y = land.y(c.x, c.z) + 0.02; sofer.sadni4(c); } }
    const d = this.h.depaH(), P = (d && d.parkoviska && d.parkoviska()) || []; if (P.length) for (const c of [...this.M.values(), ...sofer.nechane]) { const q = c.y !== undefined && P.find((q) => Math.hypot(q.x - c.x, q.z - c.z) < 4 && q.y > c.y && q.y < c.y + 1); if (q) c.y = q.y; } } // parkovisko na pozemku je dlažba nad terénom
  async okolie() { const { center, net, online } = this.h, r = net.raw; try { const j = await online().api({ akcia: 'autookolie', x: +(r.lon + center.x / r.kx).toFixed(5), y: +(r.lat - center.z / r.ky).toFixed(5) }); this.ine = j.ine || []; if (j.moje.length !== this.moje.length) this.nastav(j.moje); else this.zoznam(); } catch (e) { /* bez spojenia ostane, čo je */ } }
  krok(dt) {
    const { S, volby, sofer, hrac, online, net } = this.h; if (!hrac) return; this.poJazde(); if (!S.run) { if (this.bol) { this.bol = 0; volby.ukaz('autozam', null); } return; } if ((this.t -= dt) > 0) return; this.t = 0.4; this.bol = 1; this.kresli();
    if ((this.tS -= 0.4) <= 0 && online() && !this.robi) { this.tS = OBNOV; this.okolie(); }
    if (this.over && this.h.cars.lines.length) { const o = this.over, a = this.M.get(o.id); if (!a || a.y === undefined || !this.prekaza(a)) this.over = null; else if (!--o.n) { /* prekáža aj po 5 s, keď sú cesty okolo načítané */ this.over = null; this.zamkni(a, o.id); } }
    const p = this.h.peso(), c = sofer.posledne; if (!p.on || p.vo || p.auto || !online() || this.robi) return volby.ukaz('autozam', null); const D = (q) => Math.hypot(q.x - p.x, q.z - p.z);
    const m = [...this.M.values()].filter((q) => q.moje && q.y !== undefined && D(q) < 6).sort((a, b) => D(a) - D(b))[0];
    if (m) return volby.ukaz('autozam', { nadpis: 'Tvoje auto', pod: this.h.esc(m.zam.poz || (net.stations[m.zam.st] || {}).name || ''), text: '<b>Teraz:</b> Odomkni auto a nasadni. Pešo môžeš ísť aj na nástupište.', volby: [{ t: 'Odomknúť a nasadnúť', main: 1, f: () => sofer.sadni({ c: m }) }, { t: 'Vrátiť auto na parkovisko', f: () => this.vrat(m.zam.id) }] });
    if (!c || c === this.preskoc || !sofer.nechane.includes(c) || D(c) > 8) return volby.ukaz('autozam', null); const [s, d] = this.stanica(c.x, c.z), v = this.vlastne(c.x, c.z), id = this.jazdi, plno = !id && this.pocet >= NAJVIAC;
    volby.ukaz('autozam', { nadpis: 'Auto', pod: this.h.esc(v ? v.nazov : d < PRI_STANICI ? net.stations[s].name : ''), text: plno ? `Zamknutých vozidiel, ktoré nevlastníš, môžeš mať najviac ${NAJVIAC}. Jedno najprv uvoľni v ponuke Hrať, Zamknuté vozidlá.` : '<b>Teraz:</b> Zamkni auto a ostane tu, kým ho neuvoľníš. Nikto iný si doň nesadne a nabudúce môžeš začať hru pri ňom.', volby: [...(plno ? [] : [{ t: 'Zamknúť auto', main: 1, f: () => this.zamkni(c, id || '') }]), { t: 'Nechať odomknuté', f: () => { this.preskoc = c; this.t = 0; } }] });
  }
}
