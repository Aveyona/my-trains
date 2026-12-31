// Odstraňovanie nehody z trate: servisné vozidlo zastaví pri vrakoch, čata hasí, odťahuje a opravuje koľaj, potom sa trať otvorí.
// Online práce potvrdzuje server (includes/havarie.php), vo voľnej jazde ich hra zapíše sama.
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { Praca } from './praca.js';
import { ODPRAC, kolajePri } from './havarie.js';
import { slova } from './navod-nakladky.js';
import { dotyk } from './telefon.js';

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
    if (!n || !S.run || S.sleduj || S.havaria || (nd > 2500 && !c)) { this.h.zasah.hasVrak(null); this.praca.kresli(null); this.zeriav(null); if (!this.vys) this.el.hidden = true; this.akt = null; this.robi = 0; return; }
    const p = ai.pred, serv = this.h.servis(), vrak = p && p.vrak, d = vrak ? p.d : nd, tu = serv && nd < 900 && ((vrak && p.d < 60) || nd < 120), k = n.prace || 0, o = ODPRAC[k]; this.akt = tu ? n : null; if (!o) return; const kl = n.id + '-' + k; if (this.kl !== kl) { this.kl = kl; this.g = 0; this.pos = 0; }
    const robi = tu && Math.abs(S.v) < 0.05; if (robi) { if (!this.zac || this.zac !== n.id) { this.zac = n.id; this.h.radio('Dispečer údržby', 'Ste na mieste nehody. Stojte, čata začína pracovať.'); if (this.online(n)) this.zacni(n.id); } if (this.g < o.t) this.g += dt; else if (!this.pos) { this.pos = 1; this.potvrd(n, k); } } this.robi = robi ? k + 1 : 0;
    this.kresli(robi ? n : null, k, vrak ? p.d : 20); if (this.vys) return; let t; if (!serv) { if (nd > 900 || !vrak) { this.el.hidden = true; return; } t = `<div class="hl"><b>Trať blokuje nehoda</b><span>${km(d)}</span></div><p>Zastav pred vrakmi a počkaj. Trať sa otvorí, keď ju odprace servisný vlak. Môžeš ho viesť aj ty, je za to extra odmena: Hrať online, Servis trate.</p>`; } else { const pc = Math.round(Math.min(1, this.g / o.t) * 100); t = `<div class="hl"><b>${robi ? o.n : 'Odstránenie nehody'}</b><span>${robi ? (k + 1) + ' z ' + ODPRAC.length : km(d)}</span></div><p>${robi ? o.u + ', stoj.' : tu ? this.h.klText(`Zastav: ${slova(dotyk).brzdi}. Čata môže začať, až keď stojíš.`) : 'Nehoda je ' + this.h.esc(this.kde(n)) + '. Príď k vrakom pomaly a zastav pred nimi.'}</p>${tu ? `<i><u style="width:${pc}%"></u></i>` : ''}`; }
    this.el.hidden = false; this.el.dataset.s = ''; if (t !== this.H) { this.H = t; this.el.innerHTML = t; }
  }
  async zacni(id) { for (let i = 0; i < 12; i++) { try { await this.h.api({ akcia: 'havzac', havaria: id }); return; } catch (e) { await new Promise((z) => setTimeout(z, 2000)); } } }
  online(h) { return String(h.id)[0] !== 'l'; }
  async potvrd(h, k) {
    let r = { prace: k + 1 }; if (this.online(h)) { r = null; let ch = ''; for (let i = 0; i < 6 && !r; i++) { if (i) await new Promise((z) => setTimeout(z, 3000)); try { r = await this.h.api({ akcia: 'havpraca', havaria: h.id, faza: k }); } catch (e) { ch = e.message; } } if (!r) { this.g = 0; this.pos = 0; return this.h.toast(this.h.esc(ch), 'bad'); } }
    const G = this.h.graf(), ziv = G.hav.find((q) => q.id === h.id) || h; if ((ziv.prace || 0) < r.prace) ziv.prace = r.prace; this.h.snd.beep(990, 0.2); const od = r.peniaze ? ` +${r.peniaze.toLocaleString('sk')} €, +${r.xp} XP${r.extra ? `, z toho extra odmena ${r.extra.toLocaleString('sk')} €` : ''}.${r.spol && r.spol.podiel ? ` ${this.h.esc(r.spol.meno)} dostane ${r.spol.jeho.toLocaleString('sk')} €.` : ''}` : r.bez ? ' Bez odmeny, tá je len v jazde online bez cheatu.' : r.vinnik ? ' Bez odmeny, nehodu si zavinil ty.' : '';
    if (r.prace < ODPRAC.length) { this.h.toast(`<b>${ODPRAC[k].n}: hotovo.</b>${od}`, 'ok'); return; }
    ziv.koniec = Math.min(ziv.koniec, r.koniec || Date.now()); G.zmena = true; this.ciel = 0; this.vys = this.T + 12; this.el.hidden = false; this.el.dataset.s = 'ok'; this.H = ''; this.el.innerHTML = `<div class="hl"><b>Trať je prejazdná</b></div><p>Nehodu ste odpratali, čakajúce vlaky sa rozchádzajú.</p>${od ? `<p class="odm2">${od.trim()}</p>` : ''}`; this.h.radio('Dispečer údržby', `Trať ${this.kde(h)} je opäť prejazdná. Ďakujem za rýchlu prácu.`); this.h.hotovo(r);
  }
  // ---------------------------------------------------------------- čata, žeriav a trosky
  kresli(h, k, d) {
    if (!h) { this.h.zasah.hasVrak(null); this.praca.kresli(null); this.zeriav(null); this.pm = null; return; } const { net, celo } = this.h; if (this.pm !== h.id) { this.pm = h.id; const r = Math.max(2, Math.min(16, d - 5)), sg = this.h.S.rev >= 0 ? 1 : -1, P = net.ahead(celo(sg).l, sg, r + 8), q = P.find((x) => r + 4 >= x.d0 && r + 4 < x.d0 + x.len) || P[P.length - 1]; this.m = { typ: 'kolajnica', m: { e: q.e, s: Math.max(0, Math.min(net.edges[q.e].len, q.from + q.sign * (r + 4 - q.d0))), d: q.sign } }; } this.m.robi = 1; this.m.g = this.g; this.m.t = ODPRAC[k].t; this.praca.kresli(k ? this.m : null); if (k) this.h.zasah.hasVrak(null); else { const { net, celo } = this.h, sg = this.h.S.rev >= 0 ? 1 : -1, l = celo(sg).l, a = net.at(l.e, l.s), r = Math.max(4, Math.min(28, d)), P = net.ahead(l, sg, r + 6), q = P.find((x) => r >= x.d0 && r < x.d0 + x.len) || P[P.length - 1], s = Math.max(0, Math.min(net.edges[q.e].len, q.from + q.sign * (r - q.d0))), b = net.at(q.e, s); this.h.zasah.hasVrak({ x: b.x, y: net.y(q.e, s), z: b.z, ox: a.x, oz: a.z, bx: -a.tz, bz: a.tx }); if (this.h.zasah.vrak) this.h.zasah.vrak.postup = this.g / ODPRAC[0].t; } if (k !== 1) this.dz = undefined; else if (this.dz === undefined) this.dz = d; this.zeriav(k === 1 ? this.dz : null);
  }
  /** miesto pre koľajový žeriav: susedná voľná koľaj tesne pred vrakmi, inak vlastná koľaj medzi vozidlom a vrakmi */
  kdeZeriav(d) {
    const { net, celo, ai } = this.h, sg = this.h.S.rev >= 0 ? 1 : -1, na = (r) => { const P = net.ahead(celo(sg).l, sg, r + 60), q = P.find((x) => r >= x.d0 && r < x.d0 + x.len) || P[P.length - 1], s = Math.max(0, Math.min(net.edges[q.e].len, q.from + q.sign * (r - q.d0))), a = net.at(q.e, s); return { e: q.e, s, x: a.x, z: a.z, fx: a.tx * q.sign, fz: a.tz * q.sign }; };
    const obs = (e, s) => (ai.O || []).some((o) => o.id !== 'ja' && o.id[0] !== 'z' && o.M && o.M.has(e) && o.M.get(e)[0] < s + 7 && o.M.get(e)[1] > s - 7);
    for (const r of [d - 3, d - 10, d - 18, d - 28]) { if (r < 4) continue; const m = na(r), K = kolajePri(net, m.x, m.z, 14).map(([e, s]) => { const a = net.at(e, s), k = a.tx * m.fx + a.tz * m.fz, bok = (a.x - m.x) * -m.fz + (a.z - m.z) * m.fx; return { e, s, x: a.x, z: a.z, k, bok }; }).filter((q) => Math.abs(q.k) > 0.98 && Math.abs(q.bok) > 3.4 && q.s > 6 && q.s < net.edges[q.e].len - 6 && !obs(q.e, q.s)).sort((a, b) => Math.abs(a.bok) - Math.abs(b.bok)); if (K.length) { const q = K[0], a = net.at(q.e, q.s), z = Math.sign(q.k); return { e: q.e, s: q.s, x: q.x, z: q.z, fx: a.tx * z, fz: a.tz * z, bok: Math.sign(q.bok) }; } }
    return { ...na(Math.max(6.5, d - 6.5)), bok: 1 };
  }
  /** koľajový žeriav: výložník sa otáča od vrakov nabok a odnáša kusy */
  zeriav(d) {
    if (d === null) { if (this.Z) { this.h.scene.remove(this.Z); this.Z.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); this.Z = null; } return; } if (!this.Z) {
      const { net, scene } = this.h, m = this.kdeZeriav(d), y = net.y(m.e, m.s), G = (this.Z = new THREE.Group()), b = new Builder(), r = new Builder(), ZL = 0xe9b21a, CI = 0x2a2e31; this.bok = m.bok; G.position.set(m.x, y, m.z); G.rotation.y = Math.atan2(m.fx, m.fz);
      b.box(0, 1.02, 0, 2.5, 0.42, 9.6, CI); b.box(0, 1.28, 0, 2.6, 0.12, 9.4, ZL); for (const u of [-3.3, -1.9, 1.9, 3.3]) { b.rod([-0.86, 0.46, u], [0.86, 0.46, u], 0.08, 0x55595c, 8); for (const q of [-1, 1]) { b.rod([q * 0.7, 0.46, u], [q * 0.83, 0.46, u], 0.46, 0x6b6f72, 22); b.box(q * 1.0, 0.62, u, 0.16, 0.42, 0.9, CI); } } for (const q of [-1, 1]) { for (const u of [-1, 1]) { b.rod([q * 0.88, 1.05, u * 4.8], [q * 0.88, 1.05, u * 5.35], 0.09, 0x1a1c1e, 10); b.rod([q * 0.88, 1.05, u * 5.3], [q * 0.88, 1.05, u * 5.38], 0.22, 0x3a3e41, 16); } for (const u of [-4.3, 4.3]) { b.box(q * 1.55, 0.9, u, 0.9, 0.2, 0.3, ZL); b.box(q * 1.9, 0.42, u, 0.16, 0.9, 0.16, 0x9aa0a4); b.box(q * 1.9, -0.06, u, 0.5, 0.1, 0.5, CI); } }
      r.rod([0, 1.3, 0], [0, 1.62, 0], 1.15, CI, 24); r.box(0, 2.35, -1.5, 2.5, 1.5, 3.4, ZL); r.box(0, 2.1, -3.4, 2.5, 1.3, 0.7, CI); r.box(-0.75, 2.6, 1.1, 0.95, 1.9, 1.7, ZL); r.box(-0.75, 2.95, 1.97, 0.8, 0.9, 0.04, 0x14202a); for (const q of [-1.24, -0.26]) r.box(q, 2.95, 1.2, 0.04, 0.85, 1.2, 0x14202a); r.rod([0.35, 2.3, 0.6], [0.35, 8.4, 11.2], 0.27, ZL, 10); r.rod([0.35, 8.1, 10.7], [0.35, 9.4, 13], 0.18, ZL, 10); r.rod([0.35, 1.9, 1.5], [0.35, 5.2, 5.6], 0.14, 0xc3c8ca, 10);
      const T = (this.vez = new THREE.Group()), H = (this.hak = new THREE.Group()), L = (this.lano = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1, 6), this.cierna || (this.cierna = new THREE.MeshLambertMaterial({ color: 0x1a1c1e })))), hb = new Builder(), nb = new Builder(); hb.box(0, 0, 0, 0.4, 0.55, 0.4, 0xc4231d); nb.box(0, -1.3, 0, 2.4, 0.9, 3.2, 0x8c1d18, 0.4); nb.box(0.2, -0.8, 0.3, 1.8, 0.1, 2.4, 0x9a9fa3, 0.9); for (const q of [-1, 1]) nb.rod([0, -0.2, 0], [q * 0.9, -0.9, q * 1.1], 0.03, 0x1a1c1e, 5); this.naklad = new THREE.Mesh(nb.build(), this.mat); H.add(new THREE.Mesh(hb.build(), this.mat), this.naklad); T.add(new THREE.Mesh(r.build(), this.mat), L, H); G.add(new THREE.Mesh(b.build(), this.mat), T); G.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); this.t0 = this.T; scene.add(G);
    }
    // 16 s cyklus: zdvihne kus pri vrakoch, otočí sa nabok, položí ho a vráti sa
    const c = ((this.T - this.t0) / 16) % 1, hl = (a, b) => { const k = Math.max(0, Math.min(1, (c - a) / (b - a))); return k * k * (3 - 2 * k); }, ot = hl(0.22, 0.45) - hl(0.72, 0.95), dole = 1 - hl(0.08, 0.22) + hl(0.45, 0.56) - hl(0.62, 0.72) + hl(0.95, 1), h = 5.2 - 3 * dole; this.vez.rotation.y = -this.bok * ot * 1.25; this.hak.position.set(0.35, h, 13); this.lano.position.set(0.35, (h + 9.4) / 2, 13); this.lano.scale.y = 9.4 - h; this.naklad.visible = c > 0.08 && c < 0.6;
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
