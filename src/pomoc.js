// Práca pomocníka navyše v misiách pre dvoch: príprava vlaku v stanici, výhybka, pomoc pri prekážke na trati a práca počas jazdy. K práci príde vlastnou postavou (src/pomocnik-hrac.js) a vlak naňho chvíľu počká.
// Úlohu ponúkne hra vodiča, zapíše ju server (includes/pomoc.php). Druhy úloh a ich kroky sú v src/pomoc-ulohy.js. Páka je len na ukážku: jazdnú cestu aj výhybky v hre ďalej riadi src/kolajisko.js.
import * as THREE from 'three';
import { ULOHY, Z_UDALOSTI, staniceUloha, jazdnaUloha } from './pomoc-ulohy.js';
import { vetvy } from './praca.js';
import { Stavbar as Builder } from './build.js';

const CAKA = 90000, CAKA_KUF = 50000, CAS_JAZDY = 150000, NAJ = 16, NAJ_JAZDA = 6; // ms, ako dlho vlak čaká a dokedy treba stihnúť prácu za jazdy; najviac úloh na misiu
const PAUZA = 120, ROZBEH = 40; // s medzi prácami za jazdy a s, ktoré vlak musí ísť, kým príde prvá
const OD = 12, DO = 300, NAJDALEJ = 200; // m pred čelom vlaku, kde ešte výhybku hľadá, a najväčšia vzdialenosť prekážky na trati
const KLUC = 1e6; // miesto na trati v jednom čísle: hrana * KLUC + desatiny metra

/** najbližšia výhybka na ceste P pred vlakom: { key, ciel = koľaj, na ktorú má viesť } alebo null; na výhybku sa dá prísť zo spojenej aj z rozvetvenej strany */
export function vyhybkaPred(net, P) {
  for (let i = 0; i + 1 < P.length; i++) { const p = P[i], n = P[i + 1], d = p.d0 + p.len; if (d > DO) return null; if (d < OD) continue; const zad = n.e * 2 + (n.sign > 0 ? 0 : 1); if (p.opts && p.opts.length > 1) return { key: p.key, ciel: n.e }; if ((net.links.get(zad) || []).length > 1) return { key: zad, ciel: p.e }; }
  return null;
}
/** kde stojí páka výhybky key: { x, z = páka, vx, vz = výhybka, e, s } na strane, kde je ďalej od koľají; vodič aj pomocník ju vypočítajú rovnako */
export function mies(net, key) {
  const E = net.edges[key >> 1]; if (!E) return null; const s = key & 1 ? E.len : 0, q = net.at(key >> 1, s, {}), M = [1, -1].map((b) => { const x = q.x - q.tz * 2.6 * b, z = q.z + q.tx * 2.6 * b; return { x, z, d: net.near(x, z, 8) }; }), m = M[1].d > M[0].d + 0.05 ? M[1] : M[0]; return { x: m.x, z: m.z, vx: q.x, vz: q.z, e: key >> 1, s };
}
/** miesto na trati z čísla key: { x, z = kde sa stojí, vx, vz = os koľaje, tx, tz = smer, y } na strane, kde je ďalej od iných koľají */
export function miestoTrate(net, key) {
  const e = Math.floor(key / KLUC), s = (key % KLUC) / 10, E = net.edges[e]; if (!E) return null; const q = net.at(e, Math.min(E.len, s), {}), M = [1, -1].map((b) => { const x = q.x - q.tz * 2.3 * b, z = q.z + q.tx * 2.3 * b; return { x, z, b, d: net.near(x, z, 8, e) }; }), m = M[1].d > M[0].d + 0.05 ? M[1] : M[0]; return { x: m.x, z: m.z, b: m.b, vx: q.x, vz: q.z, tx: q.tx, tz: q.tz, y: net.y(e, s) };
}
const mat = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.85 });
/** prekážka, ktorú vidí pomocník: kusy sa po jednom odsunú; vráti { G, K: [Mesh] } */
function prekazka(k, m) {
  const G = new THREE.Group(), K = [], daj = (o, u, w, y) => { const g = new THREE.Group(); g.add(o); g.position.set(u, y, w); g.userData.od = [u, y, w]; o.traverse((q) => { q.castShadow = q.receiveShadow = true; }); G.add(g); K.push(g); }; G.position.set(m.vx, m.y, m.vz); G.rotation.y = Math.atan2(m.tx, m.tz);
  if (k === 'strom') { for (let i = 0; i < 3; i++) { const c = new Builder(); vetvy(c, [1, 0.05, 0.1], i); const o = new THREE.Group(), kmen = new THREE.Mesh(new THREE.CylinderGeometry(0.13 - i * 0.03, 0.17 - i * 0.03, 1.7, 9).rotateZ(Math.PI / 2), mat(0x5a4632)); o.add(new THREE.Mesh(c.build(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, side: THREE.DoubleSide })), kmen); daj(o, (i - 1) * 1.6, 0, 0.35); } }
  else if (k === 'kam') for (let i = 0; i < 3; i++) daj(new THREE.Mesh(new THREE.IcosahedronGeometry(0.42 - i * 0.06, 0).rotateX(i), mat([0x7d7a72, 0x8b877d, 0x6d6a64][i])), (i - 1) * 0.9, (i % 2) * 0.7, 0.3);
  else if (k === 'sneh') for (let i = 0; i < 3; i++) daj(new THREE.Mesh(new THREE.SphereGeometry(1.1, 16, 8).scale(1, 0.55, 1.2), mat(0xe9f0f7)), (i - 1) * 1.3, 0, -0.1);
  return { G, K };
}
function stojan() {
  const g = new THREE.Group(), m = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.6, metalness: 0.3 }), na = (kam, geo, mat, x, y, z) => { const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); o.castShadow = true; kam.add(o); return o; }, siva = m(0x3b3f44), biela = m(0xe9e9e4);
  na(g, new THREE.BoxGeometry(0.75, 0.16, 0.4), siva, 0, 0.08, 0); na(g, new THREE.BoxGeometry(0.24, 0.42, 0.24), siva, 0, 0.35, 0); const p = (g.userData.paka = new THREE.Group()); p.position.y = 0.48; g.add(p); na(p, new THREE.CylinderGeometry(0.028, 0.028, 0.95, 8), biela, 0, 0.475, 0); na(p, new THREE.CylinderGeometry(0.13, 0.13, 0.12, 16).rotateX(Math.PI / 2), m(0xc9341f), 0, 0.72, 0); return g;
}

export class Pomoc {
  /** h = { S, I, net, scene, ces, online(), spol, karci, hrac() → HracPomocnik, volby, snd, toast, touch, klaves(), beh() = klávesy pre činnosť a beh, udal, por = Poruchy, cars, dlzka() = m vlaku } */
  constructor(h) { this.h = h; this.t = 0; this.zast = ''; this.u = null; this.n = 0; this.chodi = 0; this.G = null; this.nova(); h.spol.pomoc = this; }
  /** nová misia: počítadlá úloh od začiatku; bolo = { druh: koľkokrát }, zast = zastávky */
  nova() { this.bolo = { zast: 0, jazda: 0 }; this.los = Math.random() * 2 | 0; this.tJ = 0; this.tI = 0; }
  /** čo robí pomocník, pre vodiča */
  robi(u) { return u && ULOHY[u.k] ? ULOHY[u.k].robi : ''; }
  static vyhybkaPred(net, P) { return vyhybkaPred(net, P); }
  get d() { return this.h.spol.d; }
  async posli(b) { if (this.ide) return null; this.ide = 1; try { return await this.h.spol.volaj(b); } finally { this.ide = 0; } }

  // ---------------------------------------------------------------- vodič
  /** zastávka, v ktorej vlak vodiča stojí a ešte nemá odchod */
  stanica() { const { S } = this.h, o = this.h.online(), c = S.online && !S.sleduj && o && o.cp, p = c && !c.zav && !c.hotovo && c.body[c.i - 1]; return p && !p.povol && S.stopped === p.st && Math.abs(S.v) < 0.05 && !S.start && !S.havaria ? { c, p, o } : null; }
  /** cestu pred vlakom má niekto iný, alebo sa práve vyhýba druhému hráčovi: vtedy má prednosť premávka */
  zabrane(o, v) { const s = this.h.online().h.stret; return !!((s && (s.s || s.rada)) || o.kol.stoji() || o.kol.obsadene({}, 1) || (v && o.kol.drzi(v.key, v.ciel))); }
  /** čaká vlak ešte na pomocníka? pri práci za jazdy a pri nakládke nečaká */
  caka() { const u = this.u; return !!u && !u.bezc && !!this.d && this.d.vediem && Date.now() - u.od < (u.k === 'kuf' ? CAKA_KUF : CAKA); }
  /** čaká naňho čata, porucha alebo zásielka? (udalosť sa dovtedy neskončí) */
  cakaU() { return !!this.u && this.u.typ === 'u' && this.caka(); }
  /** je pri stanici iný hráč, ktorému by čakajúci vlak zavadzal? */
  ini(o) { const { S } = this.h, s = this.h.net.stations[S.stopped], N = this.h.net; return !!s && o.hraci.some((q) => q.id !== o.cfg.id && q.id !== this.d.s && q.rezim === 'online' && o.vek(q) < 25 && Math.hypot(N.X(q.d.x * 1e7) - s.x, N.Z(q.d.y * 1e7) - s.z) < 5000); }
  /** práve sa nakladá alebo vykladá a ostáva na to dosť času */
  nakladka() { const o = this.h.online(), c = o && o.cp, p = c && !c.zav && (c.prace || []).find((q) => !q.stav); return p && /^(nak|vyk)ladka$/.test(p.typ) && !p.nas && c.i === p.i + 1 && Math.abs(this.h.S.v) < 0.05 && (p.g > 0 || p.stroj) ? p : null; }
  /** práca, ktorú priniesla prekážka, porucha alebo zásielka: { k, key, id } alebo null. Úlohy z príbehu, ktoré má druhý hráč vo vlastnej role, rieši src/karci.js */
  udalost() {
    const { udal, por, S, karci } = this.h, u = udal.u; if (Math.abs(S.v) > 0.05 || karci.teraz() >= 0) return null; if (por.d === 'unik' && por.i === 1) return { k: 'had', key: 0, id: por.pc ||= Date.now() }; por.pc = 0; if (!u || !Z_UDALOSTI[u.k]) return null; const s = u.sc;
    if (s) return !s.vys && /^(praca|auta)$/.test(s.faza) && !s.kto && s.d > 0 && s.d < NAJDALEJ ? { k: Z_UDALOSTI[u.k], key: s.e * KLUC + Math.round(s.s * 10), id: u.od } : null; return u.faza === 'stoji' && !u.pyta ? { k: u.k === 'balik' && u.druha ? 'vyz' : Z_UDALOSTI[u.k], key: 0, id: u.od } : null;
  }
  /** pošle úlohu pomocníkovi; u = { typ: 's' stanica | 'u' udalosť | 'j' jazda | 'n' nakládka, k, v = výhybka, id }, text = oznam pre vodiča */
  ponukni(u, key, text) { const { toast, esc } = this.h; this.u = { od: Date.now(), bezc: u.typ === 'j' || u.typ === 'n', ...u }; this.bolo[u.k] = (this.bolo[u.k] || 0) + 1; this.tJ = 0; this.posli({ akcia: 'pomstoj', k: u.k, key: key || 0 }).then((r) => { if (!r) this.u = null; else toast(`<b>${esc(this.d.meno)}</b>: ${ULOHY[u.k].n}. ${text}`); }); }
  /** má bežiaca úloha skončiť? '' = nie, 'cas' = pomocník ju nestihol, 'nic' = odpadla, neráta sa */
  konci(st) {
    const u = this.u, { S } = this.h, preslo = Date.now() - u.od; if (u.typ === 'j') return st || this.udalost() ? 'nic' : preslo > CAS_JAZDY ? 'cas' : ''; if (u.typ === 'n') return this.nakladka() || preslo < 5000 ? '' : 'nic';
    if (u.typ === 'u') { const q = this.udalost(); return !this.caka() ? 'cas' : Math.abs(S.v) > 0.5 || !q || q.id !== u.id ? 'nic' : ''; } return st && this.zabrane(st.o, u.v) ? 'nic' : !st || !this.caka() ? 'cas' : '';
  }
  vodic(d, T) {
    const st = this.stanica(), { toast, S } = this.h, cp = (this.h.online() || {}).cp; if (cp && this.cid !== (cp.id || cp.cislo)) { this.cid = cp.id || cp.cislo; this.nova(); } this.tJ += T; this.tI = Math.abs(S.v) > 5 ? this.tI + T : 0; if (this.u) {
      if (d.pom) this.u.bola = 1; if (!this.u.bola) return; if (!d.pom) { this.u = null; return; } const k = this.konci(st); if (k) { const s = this.u.typ === 's'; this.u = null; this.posli({ akcia: 'pomkon', nic: k === 'nic' ? 1 : 0 }); if (k === 'nic' && s) toast('Cestu pred tebou má iný vlak, úloha pomocníka sa zrušila.'); } return;
    }
    if (d.pom && !this.ide) return void this.posli({ akcia: 'pomkon', nic: 1 }); // ostala po načítaní hry znova
    if (!d.vovlaku || !S.online || S.sleduj || !this.h.hrac().constructor.ma(d.rola) || d.pomv >= NAJ || this.ide || !cp || cp.zav) return;
    const q = this.udalost(); if (q) { if (this.uid !== q.id) { this.uid = q.id; this.ponukni({ typ: 'u', ...q }, q.key, 'Stoj, kým to dokončí, najviac minútu a pol.'); } return; } if (this.h.udal.drzi || this.h.karci.caka()) return;
    const nk = d.rola === 'pomocnik' && this.nakladka(); if (nk) { if (!nk.pom) { nk.pom = 1; this.ponukni({ typ: 'n', k: 'nak' }, 0, 'Vlak kvôli tomu dlhšie nestojí.'); } return; }
    if (st) {
      const { c, p, o } = st, kl = `${c.id || c.cislo}:${c.i}`; if (this.zast === kl || c.hotovo || (c.prace || []).some((x) => !x.stav && x.typ === 'nakladka' && x.i === c.i - 1)) return; if (c.i === 1 && p.od - Date.now() < CAKA && this.ini(o)) return; // na začiatku trasy sa kvôli úlohe nečaká, keď na stanicu ide iný hráč
      const v = vyhybkaPred(this.h.net, this.h.I.path || []), V = this.h.hrac().vlak, k = staniceUloha(d.rola, { prva: c.i === 1, voz: V.voz.length, dlzka: this.h.dlzka(), vyh: !!v && !o.kol.drzi(v.key, v.ciel), bolo: this.bolo, los: this.los }); if (k && this.zabrane(o, null)) return; this.zast = kl; this.bolo.zast++; if (!k) return;
      this.ponukni({ typ: 's', k, v: k === 'vyh' ? v : null }, k === 'vyh' ? v.key : 0, `Vlak počká najviac ${k === 'kuf' ? '50 sekúnd' : 'minútu a pol'}, do meškania sa to neráta.`); return;
    }
    if (this.tI > ROZBEH && this.tJ > PAUZA && this.bolo.jazda < NAJ_JAZDA && this.h.volnaTrat()) { const H = this.h.hrac(), k = jazdnaUloha(d.rola, { osob: H.vlak.osob || (H.vlak.voz.length ? 0 : +!!H.h.spec().osob), okna: !!H.kabina(1), bolo: this.bolo }); this.tJ = 0; if (k) { this.bolo.jazda++; this.ponukni({ typ: 'j', k }, 0, 'Pokračuj v jazde.'); } }
  }

  // ---------------------------------------------------------------- pomocník
  miesto(u) {
    const H = this.h.hrac(), U = ULOHY[u.k]; if (U.kab) return H.kabina(U.kab[this.n], U.k[this.n]); if (U.svet) { const q = miestoTrate(this.h.net, u.key), o = (this.n % 3 - 1) * 1.1; return q && { w: [q.x + q.tx * o, q.z + q.tz * o], k: [q.vx + q.tx * o, q.vz + q.tz * o], poza: U.poza ? U.poza[this.n] : this.n < 3 ? 'tlaci' : 'hlada', t: 1.6, dnu: 0, mimo: 1 }; }
    if (u.k !== 'vyh') { const c = H.ciel('pom' + u.k, this.n, U.k.length, U.k[this.n]); return U.poza ? { ...c, poza: U.poza[this.n] } : c; } const m = mies(this.h.net, u.key); return m && { w: [m.x, m.z], k: [m.vx, m.vz], poza: U.poza[this.n], t: 1.3, dnu: 0, mimo: 1 };
  }
  pesi(d, T) {
    const { volby, S, toast, snd } = this.h, H = this.h.hrac(), u = d.pom, U = u && ULOHY[u.k], on = U && H.zap && S.sleduj === d.s && this.odl !== u.id; if (this.id !== (on ? u.id : 0)) {
      if (this.id && !on) toast(d.pomn > this.pn ? `<b>${ULOHY[this.uk].ok}</b>` : d.pomv < this.pv ? (this.uk === 'vyh' ? 'Cestu dostal iný vlak, táto úloha odpadla.' : 'Táto úloha odpadla a neráta sa. Ďalšia príde o chvíľu.') : ULOHY[this.uk].jazda ? 'Čas na túto úlohu sa minul. Ďalšia príde o chvíľu.' : 'Vlak už nemohol čakať. Ďalšia úloha príde neskôr.'); this.id = on ? u.id : 0; this.n = 0; this.chodi = 0; if (on) { this.uk = u.k; this.pn = d.pomn; this.pv = d.pomv; snd.radio(0.6); }
    }
    this.vidno(on ? u : null); H.daleko = on && (u.k === 'vyh' || U.svet) ? DO + 60 : 0; if (!on) { H.ponuka('pomoc', null); if (volby.je('pomoc')) volby.ukaz('pomoc', null); return; }
    const c = this.n < U.k.length && this.miesto(u), zn = () => { this.t = 1; this.krok(0); }; if (!c) { H.ponuka('pomoc', null); volby.ukaz('pomoc', { nadpis: U.n, text: U.ok, volby: this.ide ? [] : [{ t: 'Ohlásiť vodičovi', main: 1, f: () => this.hotovo(u) }] }); return; }
    const k = H.kam(c), robi = !!H.praca, ide = Math.abs(this.h.S.v) > 0.05 && !c.dnu, V = [], urob = () => { H.rob(c, () => { this.n++; snd.hit(0.2, u.k === 'vyh' ? 160 : 700); if (this.n >= U.k.length) this.hotovo(u); zn(); }); zn(); }; H.ukaz(k); this.chodi = k.tu || robi || ide ? 0 : this.chodi + T;
    if (!robi && !ide) { if (k.tu) V.push({ t: U.k[this.n], main: 1, f: urob }); else if (k.pomoc) V.push({ t: k.pomoc.t, main: 1, f: () => { k.pomoc.f(); zn(); } }); if (!k.tu && (this.chodi > 25 || H.zasek > 3)) V.push({ t: 'Presunúť ma na miesto', f: () => { H.presun(c); zn(); } }); } const hl = V.find((x) => x.main); if (U.jazda && !robi && d.rola !== 'pomocnik') V.push({ t: 'Teraz nie', f: () => { this.odl = u.id; this.id = 0; zn(); } }); H.ponuka('pomoc', hl ? hl.f : null, 1);
    volby.ukaz('pomoc', { nadpis: U.n, pod: `${this.n} z ${U.k.length}`, text: `<b>Teraz:</b> ${robi ? `${U.k[this.n]}…` : `${U.t}${k.cez ? ' ' + k.cez : ''}${ide ? ' Von pôjdeš, keď vlak zastaví.' : hl ? (this.h.touch ? '' : ` Stlač <b>${this.h.klaves()}</b>.`) : k.d ? ` ${U.k[this.n]}: žltá šípka, ${Math.max(1, Math.round(k.d))} m ${k.slovo}.${k.d > 60 ? ` Vlak čaká krátko, bež${this.h.touch ? '' : ` (<b>${this.h.beh()}</b>)`}.` : ''}` : ''}`}`, volby: V });
  }
  /** prekážka na koľaji v hre pomocníka (vodič má vlastnú, s čatou) a autá na priecestí, kým ich pomocník drží */
  vidno(u) {
    const id = u && ULOHY[u.k].svet ? u.id : 0; if (this.pid !== id) { this.pid = id; if (this.Q) { this.Q.G.removeFromParent(); this.Q.G.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } }); this.Q = null; } if (this.gr) { this.gr.rucne = 0; this.gr = null; } const m = id && miestoTrate(this.h.net, u.key); if (m) { if (u.k !== 'aut') { this.Q = prekazka(u.k, m); this.h.scene.add(this.Q.G); } else this.gr = this.h.cars.groups.reduce((a, g) => { const l = Math.hypot(g.x - m.vx, g.z - m.vz); return l < 40 && (!a || l < a.l) ? { g, l } : a; }, null)?.g || null; } }
    if (this.gr) this.gr.rucne = this.n ? 2 : 1;
  }
  hotovo(u) { this.posli({ akcia: 'pomhot', id: u.id }); }

  // ---------------------------------------------------------------- páka pri výhybke
  paka(d, dt) {
    const u = d && d.pom, k = u && u.k === 'vyh' ? u : null; if (k && this.pk !== k.key) { this.zrus(); const m = mies(this.h.net, k.key); if (m) { const G = (this.G = stojan()); this.pk = k.key; this.po = d.pomn; this.tP = 0; this.a = -0.75; G.position.set(m.x, this.h.ces.zem(m.x, m.z, this.h.net.y(m.e, m.s)), m.z); G.rotation.y = Math.atan2(m.vx - m.x, m.vz - m.z); this.h.scene.add(G); } }
    if (!this.G) return; if (!k && (this.tP += dt) > 12) return this.zrus(); const hod = (!k && d && d.pomn > this.po) || (k && d && !d.vediem && this.n > 1); this.a += ((hod ? 0.75 : -0.75) - this.a) * Math.min(1, dt * 5); this.G.userData.paka.rotation.z = this.a;
  }
  zrus() { this.pk = -1; if (!this.G) return; this.G.removeFromParent(); this.G.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } }); this.G = null; }
  krok(dt) {
    if (this.Q) this.Q.K.forEach((g, i) => { const [x, y, z] = g.userData.od, c = (g.userData.c = Math.min(1, (g.userData.c || 0) + (i < this.n ? dt * 0.8 : 0))); g.position.set(x + c * 3.4 * (i - 1 || 1), y - c * 0.1 + Math.sin(c * Math.PI) * 0.25, z); });
    const d = this.d; this.paka(this.h.S.run ? d : null, dt); if ((this.t += dt) < 0.4) return; const T = this.t; this.t = 0; if (d && d.vediem) { if (this.h.volby.je('pomoc')) this.h.volby.ukaz('pomoc', null); this.vidno(null); return this.vodic(d, T); }
    this.u = null; if (d) this.pesi(d, T); else { this.id = 0; this.vidno(null); if (this.h.volby.je('pomoc')) { this.h.volby.ukaz('pomoc', null); this.h.hrac().ponuka('pomoc', null); } }
  }
}
