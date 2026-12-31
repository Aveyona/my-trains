// Práca pomocníka navyše v misiách pre dvoch: prehodí výhybku pred vlakom alebo prezrie kolesá. K práci príde vlastnou postavou (src/pomocnik-hrac.js) a vlak naňho chvíľu počká.
// Úlohu ponúkne hra vodiča, keď vlak stojí v stanici, zapíše ju server (includes/pomoc.php). Páka je len na ukážku: jazdnú cestu aj výhybky v hre ďalej riadi src/kolajisko.js.
import * as THREE from 'three';

const VYHYBKA = ['vozmajster', 'veterinar', 'strazca', 'strelec', 'tunelar', 'pomocnik'], CAKA = 90000, NAJ = 4; // ms, ako dlho vlak čaká; najviac úloh na misiu
const OD = 12, DO = 300; // m pred čelom vlaku, kde ešte výhybku hľadá
const ULOHY = {
  vyh: { n: 'Výhybka', t: 'Prehoď výhybku pred vlakom.', k: ['Odistiť páku', 'Prehodiť páku', 'Skontrolovať jazyky výhybky'], poza: ['praca', 'tlaci', 'hlada'], ok: 'Výhybka je prehodená, vlak môže ísť.' },
  preh: { n: 'Prehliadka vlaku', t: 'Obíď vlak a skontroluj kolesá.', k: Array(4).fill('Skontrolovať koleso'), ok: 'Kolesá sú v poriadku, vlak môže ísť.' },
};

/** najbližšia výhybka na ceste P pred vlakom: { key, ciel = koľaj, na ktorú má viesť } alebo null; na výhybku sa dá prísť zo spojenej aj z rozvetvenej strany */
export function vyhybkaPred(net, P) {
  for (let i = 0; i + 1 < P.length; i++) { const p = P[i], n = P[i + 1], d = p.d0 + p.len; if (d > DO) return null; if (d < OD) continue; const zad = n.e * 2 + (n.sign > 0 ? 0 : 1); if (p.opts && p.opts.length > 1) return { key: p.key, ciel: n.e }; if ((net.links.get(zad) || []).length > 1) return { key: zad, ciel: p.e }; }
  return null;
}
/** kde stojí páka výhybky key: { x, z = páka, vx, vz = výhybka, e, s } na strane, kde je ďalej od koľají; vodič aj pomocník ju vypočítajú rovnako */
export function mies(net, key) {
  const E = net.edges[key >> 1]; if (!E) return null; const s = key & 1 ? E.len : 0, q = net.at(key >> 1, s, {}), M = [1, -1].map((b) => { const x = q.x - q.tz * 2.6 * b, z = q.z + q.tx * 2.6 * b; return { x, z, d: net.near(x, z, 8) }; }), m = M[1].d > M[0].d + 0.05 ? M[1] : M[0]; return { x: m.x, z: m.z, vx: q.x, vz: q.z, e: key >> 1, s };
}
function stojan() {
  const g = new THREE.Group(), m = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.6, metalness: 0.3 }), na = (kam, geo, mat, x, y, z) => { const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); o.castShadow = true; kam.add(o); return o; }, siva = m(0x3b3f44), biela = m(0xe9e9e4);
  na(g, new THREE.BoxGeometry(0.75, 0.16, 0.4), siva, 0, 0.08, 0); na(g, new THREE.BoxGeometry(0.24, 0.42, 0.24), siva, 0, 0.35, 0); const p = (g.userData.paka = new THREE.Group()); p.position.y = 0.48; g.add(p); na(p, new THREE.CylinderGeometry(0.028, 0.028, 0.95, 8), biela, 0, 0.475, 0); na(p, new THREE.CylinderGeometry(0.13, 0.13, 0.12, 16).rotateX(Math.PI / 2), m(0xc9341f), 0, 0.72, 0); return g;
}

export class Pomoc {
  /** h = { S, I, net, scene, ces, online(), spol, karci, hrac() → HracPomocnik, volby, snd, toast, touch, klaves(), beh() = klávesy pre činnosť a beh } */
  constructor(h) { this.h = h; this.t = 0; this.zast = ''; this.u = null; this.n = 0; this.chodi = 0; this.G = null; h.spol.pomoc = this; }
  static vyhybkaPred(net, P) { return vyhybkaPred(net, P); }
  get d() { return this.h.spol.d; }
  async posli(b) { if (this.ide) return null; this.ide = 1; try { return await this.h.spol.volaj(b); } finally { this.ide = 0; } }

  // ---------------------------------------------------------------- vodič
  /** zastávka, v ktorej vlak vodiča stojí a ešte nemá odchod */
  stanica() { const { S } = this.h, o = this.h.online(), c = S.online && !S.sleduj && o && o.cp, p = c && !c.zav && !c.hotovo && c.body[c.i - 1]; return p && !p.povol && S.stopped === p.st && Math.abs(S.v) < 0.05 && !S.start && !S.havaria ? { c, p, o } : null; }
  /** cestu pred vlakom má niekto iný, alebo sa práve vyhýba druhému hráčovi: vtedy má prednosť premávka */
  zabrane(o, v) { const s = this.h.online().h.stret; return !!((s && (s.s || s.rada)) || o.kol.stoji() || o.kol.obsadene({}, 1) || (v && o.kol.drzi(v.key, v.ciel))); }
  /** čaká vlak ešte na pomocníka? */
  caka() { const u = this.u; return !!u && !!this.d && this.d.vediem && Date.now() - u.od < CAKA; }
  /** je pri stanici iný hráč, ktorému by čakajúci vlak zavadzal? */
  ini(o) { const { S } = this.h, s = this.h.net.stations[S.stopped], N = this.h.net; return !!s && o.hraci.some((q) => q.id !== o.cfg.id && q.id !== this.d.s && q.rezim === 'online' && o.vek(q) < 25 && Math.hypot(N.X(q.d.x * 1e7) - s.x, N.Z(q.d.y * 1e7) - s.z) < 5000); }
  vodic(d) {
    const st = this.stanica(), { toast, esc } = this.h; if (this.u) {
      if (d.pom) this.u.bola = 1; if (this.u.bola && !d.pom) { this.u = null; return; } const nic = st && this.zabrane(st.o, this.u.v); if (this.u.bola && (nic || !st || !this.caka())) { const bez = nic || (!st && !this.caka()) ? 1 : 0; this.u = null; this.posli({ akcia: 'pomkon', nic: nic ? 1 : 0 }); if (bez && nic) toast('Cestu pred tebou má iný vlak, úloha pomocníka sa zrušila.'); } return;
    }
    if (d.pom && !this.ide) return void this.posli({ akcia: 'pomkon' }); // ostala po načítaní hry znova
    if (!st || !d.vovlaku || !this.h.hrac().constructor.ma(d.rola) || d.pomv >= NAJ || this.ide) return; const { c, p, o } = st, kl = `${c.id || c.cislo}:${c.i}`; if (this.zast === kl || this.h.karci.caka()) return;
    if (c.i === 1 && p.od - Date.now() < CAKA && this.ini(o)) return; // na začiatku trasy sa kvôli úlohe nečaká, keď na stanicu ide iný hráč
    const v = VYHYBKA.includes(d.rola) ? vyhybkaPred(this.h.net, this.h.I.path || []) : null, k = v ? 'vyh' : d.rola === 'pomocnik' ? 'preh' : ''; if (!k || this.zabrane(o, v)) return; this.zast = kl; this.u = { od: Date.now(), k, v };
    this.posli({ akcia: 'pomstoj', k, key: v ? v.key : 0 }).then((r) => { if (!r) this.u = null; else toast(`<b>${esc(d.meno)}</b> ${k === 'vyh' ? 'ide prehodiť výhybku pred vlakom' : 'ide skontrolovať kolesá vlaku'}. Vlak naňho počká najviac minútu a pol, do meškania sa to neráta.`); });
  }

  // ---------------------------------------------------------------- pomocník
  miesto(u) {
    const H = this.h.hrac(), U = ULOHY[u.k]; if (u.k === 'preh') return H.ciel('preh', this.n, U.k.length, U.k[this.n]); const m = mies(this.h.net, u.key); return m && { w: [m.x, m.z], k: [m.vx, m.vz], poza: U.poza[this.n], t: 1.3, dnu: 0, mimo: 1 };
  }
  pesi(d, T) {
    const { volby, S, toast, snd } = this.h, H = this.h.hrac(), u = d.pom, U = u && ULOHY[u.k], on = U && H.zap && S.sleduj === d.s; if (this.id !== (on ? u.id : 0)) {
      if (this.id && !on) toast(d.pomn > this.pn ? `<b>${ULOHY[this.uk].ok}</b>` : d.pomv < this.pv ? 'Cestu dostal iný vlak, táto úloha odpadla.' : 'Vlak už nemohol čakať. Ďalšia úloha príde v inej stanici.'); this.id = on ? u.id : 0; this.n = 0; this.chodi = 0; if (on) { this.uk = u.k; this.pn = d.pomn; this.pv = d.pomv; snd.radio(0.6); }
    }
    H.daleko = on && u.k === 'vyh' ? DO + 60 : 0; if (!on) { H.ponuka('pomoc', null); if (volby.je('pomoc')) volby.ukaz('pomoc', null); return; }
    const c = this.n < U.k.length && this.miesto(u), zn = () => { this.t = 1; this.krok(0); }; if (!c) { H.ponuka('pomoc', null); volby.ukaz('pomoc', { nadpis: U.n, text: U.ok, volby: this.ide ? [] : [{ t: 'Ohlásiť vodičovi', main: 1, f: () => this.hotovo(u) }] }); return; }
    const k = H.kam(c), robi = !!H.praca, V = [], urob = () => { H.rob(c, () => { this.n++; snd.hit(0.2, u.k === 'vyh' ? 160 : 700); if (this.n >= U.k.length) this.hotovo(u); zn(); }); zn(); }; H.ukaz(k); this.chodi = k.tu || robi ? 0 : this.chodi + T;
    if (!robi) { if (k.tu) V.push({ t: U.k[this.n], main: 1, f: urob }); else if (k.pomoc) V.push({ t: k.pomoc.t, main: 1, f: () => { k.pomoc.f(); zn(); } }); if (!k.tu && (this.chodi > 25 || H.zasek > 3)) V.push({ t: 'Presunúť ma na miesto', f: () => { H.presun(c); zn(); } }); } const hl = V.find((x) => x.main); H.ponuka('pomoc', hl ? hl.f : null);
    volby.ukaz('pomoc', { nadpis: U.n, pod: `${this.n} z ${U.k.length}`, text: `<b>Teraz:</b> ${robi ? `${U.k[this.n]}…` : `${U.t}${k.cez ? ' ' + k.cez : ''}${hl ? (this.h.touch ? '' : ` Stlač <b>${this.h.klaves()}</b>.`) : k.d ? ` ${u.k === 'vyh' ? 'Páka' : 'Koleso'}: žltá šípka, ${Math.max(1, Math.round(k.d))} m ${k.slovo}.${k.d > 60 ? ` Vlak čaká krátko, bež${this.h.touch ? '' : ` (<b>${this.h.beh()}</b>)`}.` : ''}` : ''}`}`, volby: V });
  }
  hotovo(u) { this.posli({ akcia: 'pomhot', id: u.id }); }

  // ---------------------------------------------------------------- páka pri výhybke
  paka(d, dt) {
    const u = d && d.pom, k = u && u.k === 'vyh' ? u : null; if (k && this.pk !== k.key) { this.zrus(); const m = mies(this.h.net, k.key); if (m) { const G = (this.G = stojan()); this.pk = k.key; this.po = d.pomn; this.tP = 0; this.a = -0.75; G.position.set(m.x, this.h.ces.zem(m.x, m.z, this.h.net.y(m.e, m.s)), m.z); G.rotation.y = Math.atan2(m.vx - m.x, m.vz - m.z); this.h.scene.add(G); } }
    if (!this.G) return; if (!k && (this.tP += dt) > 12) return this.zrus(); const hod = (!k && d && d.pomn > this.po) || (k && d && !d.vediem && this.n > 1); this.a += ((hod ? 0.75 : -0.75) - this.a) * Math.min(1, dt * 5); this.G.userData.paka.rotation.z = this.a;
  }
  zrus() { this.pk = -1; if (!this.G) return; this.G.removeFromParent(); this.G.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } }); this.G = null; }
  krok(dt) {
    const d = this.d; this.paka(this.h.S.run ? d : null, dt); if ((this.t += dt) < 0.4) return; const T = this.t; this.t = 0; if (d && d.vediem) { if (this.h.volby.je('pomoc')) this.h.volby.ukaz('pomoc', null); return this.vodic(d); }
    this.u = null; if (d) this.pesi(d, T); else { this.id = 0; if (this.h.volby.je('pomoc')) { this.h.volby.ukaz('pomoc', null); this.h.hrac().ponuka('pomoc', null); } }
  }
}
