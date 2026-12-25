// Odstraňovanie nehody z trate: servisné vozidlo zastaví pri vrakoch, čata hasí, odťahuje a opravuje koľaj, potom sa trať otvorí.
// Online práce potvrdzuje server (includes/havarie.php), vo voľnej jazde ich hra zapíše sama.
import * as THREE from 'three';
import { Builder } from './build.js';
import { Praca } from './praca.js';
import { ODPRAC, kolajePri } from './havarie.js';

const km = (d) => (d >= 1000 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : Math.max(0, Math.round(d / 10) * 10) + ' m');
const nahoda = (n) => () => { n = (n * 16807 + 11) % 2147483647; return n / 2147483647; };

export class Odprac {
  /** h = { app, S, net, scene, world, center, esc, toast, snd, radio(kto, text), graf(), ai, servis(), celo, api(telo) | null, meno(st), hotovo(h) } */
  constructor(h) {
    this.h = h; this.ciel = 0; this.g = 0; this.kl = ''; this.T = 0; this.tr = new Map(); this.praca = new Praca({ h: { scene: h.scene, net: h.net, world: h.world } }); this.mat = new THREE.MeshLambertMaterial({ vertexColors: true });
    const E = (this.el = document.createElement('div')); E.className = 'mt-ud mt-ne'; E.hidden = true; E.setAttribute('role', 'status'); h.app.append(E);
  }
  kde(h) { return h.stanica >= 0 ? 'pri stanici ' + this.h.meno(h.stanica) : 'na trati'; }
  get zive() { const g = this.h.graf(), t = Date.now(); return g ? g.hav.filter((h) => h.koniec > t && h.x) : []; }
  miesto(h) { const { net } = this.h; return [net.X(h.x * 1e7), net.Z(h.y * 1e7)]; }
  krok(dt) {
    this.T += dt; const { S, center, ai } = this.h, Z = this.zive; let n = null, nd = 1e9; for (const h of Z) { const [x, z] = this.miesto(h), d = Math.hypot(x - center.x, z - center.z); if (d < nd) { nd = d; n = h; } } this.trosky(Z);
    if (this.vys && this.T > this.vys) { this.vys = 0; this.el.hidden = true; } const c = this.ciel && Z.find((h) => h.id === this.ciel); if (c && n !== c && nd > 700) { n = c; const [x, z] = this.miesto(c); nd = Math.hypot(x - center.x, z - center.z); }
    if (!n || !S.run || S.sleduj || S.havaria || (nd > 2500 && !c)) { this.praca.kresli(null); this.zeriav(null); if (!this.vys) this.el.hidden = true; this.akt = null; return; }
    const p = ai.pred, serv = this.h.servis(), vrak = p && p.vrak, d = vrak ? p.d : nd, tu = serv && nd < 900 && ((vrak && p.d < 60) || nd < 120), k = n.prace || 0, o = ODPRAC[k]; this.akt = tu ? n : null; if (!o) return; const kl = n.id + '-' + k; if (this.kl !== kl) { this.kl = kl; this.g = 0; this.pos = 0; }
    const robi = tu && Math.abs(S.v) < 0.05; if (robi) { if (!this.zac || this.zac !== n.id) { this.zac = n.id; this.h.radio('Dispečer údržby', 'Ste na mieste nehody. Stojte, čata začína pracovať.'); if (this.online(n)) this.zacni(n.id); } if (this.g < o.t) this.g += dt; else if (!this.pos) { this.pos = 1; this.potvrd(n, k); } if (this.T % 2.2 < dt) this.h.snd.hit(0.12, k === 2 ? 240 : 120); }
    this.kresli(robi ? n : null, k, vrak ? p.d : 20); if (this.vys) return; let t; if (!serv) { if (nd > 900 || !vrak) { this.el.hidden = true; return; } t = `<div class="hl"><b>Trať blokuje nehoda</b><span>${km(d)}</span></div><p>Zastav pred vrakmi a počkaj. Trať sa otvorí, keď ju odprace servisný vlak. Môžeš ho viesť aj ty: Jazda online, Servis trate.</p>`; } else { const pc = Math.round(Math.min(1, this.g / o.t) * 100); t = `<div class="hl"><b>${robi ? o.n : 'Odstránenie nehody'}</b><span>${robi ? (k + 1) + ' z ' + ODPRAC.length : km(d)}</span></div><p>${robi ? o.u + ', stoj.' : tu ? 'Zastav, čata môže začať.' : 'Nehoda je ' + this.h.esc(this.kde(n)) + '. Príď k vrakom pomaly a zastav pred nimi.'}</p>${tu ? `<i><u style="width:${pc}%"></u></i>` : ''}`; }
    this.el.hidden = false; this.el.dataset.s = ''; if (t !== this.H) { this.H = t; this.el.innerHTML = t; }
  }
  async zacni(id) { for (let i = 0; i < 12; i++) { try { await this.h.api({ akcia: 'havzac', havaria: id }); return; } catch (e) { await new Promise((z) => setTimeout(z, 2000)); } } }
  online(h) { return String(h.id)[0] !== 'l'; }
  async potvrd(h, k) {
    let r = { prace: k + 1 }; if (this.online(h)) { r = null; let ch = ''; for (let i = 0; i < 6 && !r; i++) { if (i) await new Promise((z) => setTimeout(z, 3000)); try { r = await this.h.api({ akcia: 'havpraca', havaria: h.id, faza: k }); } catch (e) { ch = e.message; } } if (!r) { this.g = 0; this.pos = 0; return this.h.toast(this.h.esc(ch), 'bad'); } }
    const G = this.h.graf(), ziv = G.hav.find((q) => q.id === h.id) || h; if ((ziv.prace || 0) < r.prace) ziv.prace = r.prace; this.h.snd.beep(990, 0.2); const od = r.peniaze ? ` +${r.peniaze} €, +${r.xp} XP.` : r.vinnik ? ' Bez odmeny, nehodu si zavinil ty.' : '';
    if (r.prace < ODPRAC.length) { this.h.toast(`<b>${ODPRAC[k].n}: hotovo.</b>${od}`, 'ok'); return; }
    ziv.koniec = Math.min(ziv.koniec, r.koniec || Date.now()); G.zmena = true; this.ciel = 0; this.vys = this.T + 12; this.el.hidden = false; this.el.dataset.s = 'ok'; this.H = ''; this.el.innerHTML = `<div class="hl"><b>Trať je prejazdná</b></div><p>Nehodu ste odpratali, čakajúce vlaky sa rozchádzajú.</p>${od ? `<p class="odm2">${od.trim()}</p>` : ''}`; this.h.radio('Dispečer údržby', `Trať ${this.kde(h)} je opäť prejazdná. Ďakujem za rýchlu prácu.`); this.h.hotovo(r);
  }
  // ---------------------------------------------------------------- čata, žeriav a trosky
  kresli(h, k, d) {
    if (!h) { this.praca.kresli(null); this.zeriav(null); this.pm = null; return; } const { net, celo } = this.h; if (this.pm !== h.id) { this.pm = h.id; const r = Math.max(2, Math.min(16, d - 5)), sg = this.h.S.rev >= 0 ? 1 : -1, P = net.ahead(celo(sg).l, sg, r + 8), q = P.find((x) => r + 4 >= x.d0 && r + 4 < x.d0 + x.len) || P[P.length - 1]; this.m = { typ: 'kolajnica', m: { e: q.e, s: Math.max(0, Math.min(net.edges[q.e].len, q.from + q.sign * (r + 4 - q.d0))), d: q.sign } }; } this.praca.kresli(this.m); this.zeriav(k === 1 ? this.m.m : null);
  }
  /** autožeriav vedľa koľaje, otáča sa a dvíha hák */
  zeriav(m) {
    if (!m) { if (this.Z) { this.h.scene.remove(this.Z); this.Z.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); this.Z = null; } return; } const { net, scene, world } = this.h; if (!this.Z) {
      const a = net.at(m.e, m.s), y = net.y(m.e, m.s), nx = -a.tz, nz = a.tx, v = (k) => net.near(a.x + nx * 8 * k, a.z + nz * 8 * k, 12), s = v(1) >= v(-1) ? 1 : -1, x = a.x + nx * 7.5 * s + a.tx * 9 * m.d, z = a.z + nz * 7.5 * s + a.tz * 9 * m.d, l = world.land && world.land.t ? world.land.y(x, z, null) : null, G = (this.Z = new THREE.Group()), b = new Builder(), r = new Builder(); G.position.set(x, l === null ? y - 0.5 : Math.max(y - 2.5, Math.min(y + 1, l)), z); G.rotation.y = Math.atan2(a.tx, a.tz);
      b.box(0, 1.0, 0, 2.5, 0.5, 9, 0x33383a); b.box(0, 2.0, 3.7, 2.4, 1.6, 1.6, 0xe9b21a); b.box(0, 2.25, 4.52, 2.1, 0.8, 0.04, 0x14202a); for (const q of [-1, 1]) { for (const u of [-3.4, -2, 1.6, 3.2]) b.rod([q * 1.0, 0.5, u], [q * 1.35, 0.5, u], 0.5, 0x15171a, 14); for (const u of [-4.2, 2.4]) { b.box(q * 2.2, 0.7, u, 2.2, 0.2, 0.3, 0xe9b21a); b.box(q * 3.2, 0.32, u, 0.5, 0.6, 0.5, 0x9aa0a4); } }
      r.box(0, 1.9, -0.4, 2.3, 1.3, 3, 0xe9b21a); r.box(0.75, 2.4, 0.9, 0.8, 1.4, 1.2, 0x20303a); r.rod([0, 2.6, -1.2], [0, 9.6, 8.2], 0.24, 0xe9b21a, 8); r.rod([0, 2.2, 0.6], [0, 6.2, 3.6], 0.12, 0xb9bec2, 8); const T = (this.vez = new THREE.Group()), H = (this.hak = new THREE.Group()), hb = new Builder(); T.position.y = 0; T.add(new THREE.Mesh(r.build(), this.mat)); hb.rod([0, 0, 0], [0, 6, 0], 0.03, 0x1a1c1e, 5); hb.box(0, -0.2, 0, 0.35, 0.5, 0.35, 0xc4231d); H.position.set(0, 3.5, 8.2); H.add(new THREE.Mesh(hb.build(), this.mat)); T.add(H); G.add(new THREE.Mesh(b.build(), this.mat), T); G.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); this.strZ = s; scene.add(G);
    } const t = this.T * 0.35; this.vez.rotation.y = -this.strZ * (Math.PI / 2 + Math.sin(t) * 0.75); this.hak.position.y = 3.2 + Math.sin(t * 2.3) * 1.4; this.hak.scale.y = (9.5 - this.hak.position.y) / 6;
  }
  /** rozsypané kusy vozňov, sklo, podvaly a stopy na koľaji okolo miesta nehody */
  trosky(Z) {
    const { net, scene, center } = this.h, mam = new Set(); for (const h of Z) {
      const [x, z] = this.miesto(h); if (Math.hypot(x - center.x, z - center.z) > 1500) continue; mam.add(h.id); let q = this.tr.get(h.id); if (q && q.gen === net.gen) continue; if (q) this.zmaz(h.id, q); const K = kolajePri(net, x, z); if (!K.length) continue; const a = net.at(K[0][0], K[0][1]), y = net.y(K[0][0], K[0][1]), b = new Builder(), R = nahoda(parseInt(String(h.id).replace(/\D/g, '').slice(-6), 10) + 7), F = [0x8c1d18, 0x2a2d30, 0x9a9fa3, 0x6b4a30, 0xb9bec2, 0x3a3d40, 0xe9b21a], sila = h.sila || 0.5;
      for (let i = 0; i < 40 + sila * 90; i++) { const u = (R() + R() - 1) * 34, o = (R() + R() - 1) * 9, w = 0.12 + R() * R() * 1.5, l = 0.2 + R() * R() * 2.6, v = 0.04 + R() * 0.22; b.box(a.tx * u - a.tz * o, y - 0.18 + v / 2 + R() * 0.1, a.tz * u + a.tx * o, w, v, l, F[R() * F.length | 0], R() * 3.1); }
      for (let i = 0; i < 7; i++) { const u = (R() - 0.5) * 40, o = (R() - 0.5) * 6, c = R() * 3; b.rod([a.tx * u - a.tz * o, y + 0.1, a.tz * u + a.tx * o], [a.tx * u - a.tz * o + Math.cos(c) * 4, y + 0.2 + R() * 1.3, a.tz * u + a.tx * o + Math.sin(c) * 4], 0.05, 0x7a4a2c, 6); }
      const m = new THREE.Mesh(b.build(), this.mat); m.position.set(x, 0, z); m.castShadow = m.receiveShadow = true; scene.add(m); this.tr.set(h.id, { m, gen: net.gen });
    } for (const [k, q] of this.tr) if (!mam.has(k)) this.zmaz(k, q);
  }
  zmaz(k, q) { this.h.scene.remove(q.m); q.m.geometry.dispose(); this.tr.delete(k); }
}
