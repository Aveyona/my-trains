// Živé polohy hráčov: hra pošle polohu niekoľkokrát za sekundu, server ju raz za 250 ms rozdá ostatným prihláseným.
// Blízkym (do 12 km) celú aj s koľajami, vzdialeným raz za sekundu len bod na mapu. Hráča pozná podľa lístka, ktorý podpísal web (includes/server.php).
// Hra, ktorá sa ohlási správou { k: 'v', v: 2 }, dostáva šetrnejšie: najbližších 40 do 1,5 km hneď, ostatných do 12 km raz za sekundu, vzdialené body len pri otvorenej mape raz za 5 s.
// Tá istá hra posiela aj lietadlá, autá a chodcov (správa 'som') a dostáva ich v správe 'obj'. Opis správ: server/premavka/SYNCHRONIZACIA.md.
import crypto from 'node:crypto';
import { Kolajisko } from './kolajisko.mjs';
import { Hlas } from './hlas.mjs';

const BLIZKO = 12000, TAKT = 250, STARE = 12000, NAJ_SPRAV = 12;
const cislo = (v, lo, hi, r) => { const n = typeof v === 'number' && Number.isFinite(v) ? Math.max(lo, Math.min(hi, v)) : 0; return +n.toFixed(r); }, zn = (v) => (v < 0 ? -1 : 1);
const dvojice = (p, max) => (Array.isArray(p) ? p.slice(0, max).filter((q) => Array.isArray(q) && Number.isInteger(q[0]) && q[0] >= 0 && q[0] < 1e7).map((q) => [q[0], zn(q[1])]) : []);
const POHYB = { s: [0, 1e6, 2], ts: [0, 1e6, 1], v: [-200, 200, 2], x: [16, 23, 5], y: [47, 50, 5], a: [-7, 7, 2], st: [-1, 5000, 0], stoji: [-1, 5000, 0], gi: [0, 120, 0], vs: [0, 1, 0], por: [0, 31, 0], rob: [0, 1, 0], hk: [0, 1, 0], zv: [0, 7, 0], lim: [0, 250, 0], mes: [-999, 999, 0] };
/** pohyb vlaku, vždy znova skontrolovaný; rozsahy ako mytn_poloha_clean v PHP */
function pohyb(d) { if (!d || typeof d !== 'object' || !Number.isInteger(d.e) || d.e < 0 || d.e > 1e7) return null; const o = { e: d.e, d: zn(d.d), f: zn(d.f), te: Number.isInteger(d.te) && d.te >= 0 && d.te < 1e7 ? d.te : -1 }; for (const [k, [lo, hi, r]] of Object.entries(POHYB)) o[k] = cislo(d[k], lo, hi, r); return o; }
const TESNE = 1500, NAJ_TESNE = 40, NAJ_BLIZKO = 160, DRUH = { lietadlo: 1, auto: 2, chodec: 3 }, DOHLAD = { lietadlo: 25000, auto: 12000, chodec: 3000 }, BUNKA = 12500, MAPA_MS = 5000;
const OBJ = { x: [16, 23, 6], y: [47, 50, 6], z: [-100, 9000, 1], a: [-7, 7, 3], v: [-100, 150, 2], vz: [-60, 60, 2], w: [-3, 3, 3], n: [-3.2, 3.2, 2], s: [-1.6, 1.6, 2], e: [0, 255, 0] };
/** lietadlo, auto alebo chodec: poloha, smer, rýchlosti a náklony, z ktorých si hra dopočíta plynulý pohyb */
function objekt(d) { if (!d || typeof d !== 'object' || typeof d.x !== 'number' || typeof d.y !== 'number') return null; const o = {}; for (const [k, [lo, hi, r]] of Object.entries(OBJ)) if (k === 'x' || k === 'y' || d[k] !== undefined) o[k] = cislo(d[k], lo, hi, r); if (typeof d.m === 'string' && /^[a-z0-9-]{1,16}$/.test(d.m)) o.m = d.m; return o; }
const dialka = (w, x, y) => Math.hypot((w.x - x) * 73200, (w.y - y) * 111200), bunka = (x, y) => Math.floor(x * 73200 / BUNKA) * 4096 + Math.floor(y * 111200 / BUNKA);
const kolaje = (d) => ({ cs: zn(d.cs), P: dvojice(d.P, 60), c: dvojice(d.c, 40), voz: (Array.isArray(d.voz) ? d.voz : []).slice(0, 60).filter((v) => typeof v === 'string' && /^[A-Z0-9]{1,10}$/.test(v)) });

export class Zive {
  constructor(kluc, vyhybky, vlaky, vlastne) { this.kluc = kluc; this.H = new Map(); this.O = new Map(); this.W = new Set(); this.hlas = new Hlas(kluc, this.W, (id) => this.H.has(id), (id) => this.K.dis.has(id)); this.K = new Kolajisko(vyhybky, { vlaky, vlastne, rychlost: (id) => { const q = this.H.get(id); return q ? q.p.v : 0; }, stoji: (id) => { const q = this.H.get(id); return q && q.st0 ? Date.now() - q.st0 : 0; }, posli: (id, d) => { const q = this.H.get(id); if (q && q.w.readyState === 1) q.w.send(JSON.stringify(d)); }, posliDis: (d, id) => { for (const w of this.W) if (w.h && w.h.id === id && w.readyState === 1) w.send(JSON.stringify(d)); }, vsetkym: (d) => { const t = JSON.stringify(d); for (const w of this.W) if (w.readyState === 1 && w.bufferedAmount < 1e6) w.send(t); } }); this.vlaky = vlaky; this.tk = setInterval(() => { this.K.tik(this.H); const V = vlaky(), L = V ? V.uprac() : []; if (L.length) this.vsetkym({ k: 'obch', V: Object.fromEntries(L.map((id) => [id, null])) }); }, 1000); this.tik = setInterval(() => this.rozdaj(), TAKT); }
  /** lístok id.platnosť.podpis; vráti id a platnosť alebo null */
  listok(t) { const m = /^(\d{1,12})\.(\d{10})\.([a-f0-9]{64})$/.exec(String(t || '')); if (!m || this.kluc.length < 31) return null; const o = crypto.createHmac('sha256', this.kluc).update('hrac.' + m[1] + '.' + m[2]).digest(); if (!crypto.timingSafeEqual(o, Buffer.from(m[3], 'hex')) || +m[2] * 1000 < Date.now() - 60000 || +m[2] * 1000 > Date.now() + 36e5) return null; return { id: +m[1], plati: +m[2] * 1000 + 60000 }; }
  pridaj(w) { w.h = null; w.on('message', (b, bin) => { if (bin) return this.hlas.ramec(w, b); /* hlas má vlastný limit */ const s = Math.floor(Date.now() / 1000); if (w.sek !== s) { w.sek = s; w.pocet = 0; } if (++w.pocet > NAJ_SPRAV) { if (w.pocet > 80) w.terminate(); return; } let d; try { d = JSON.parse(b.toString()); } catch { return; } if (d && typeof d === 'object') this.sprava(w, d); }); w.on('close', () => this.odid(w)); }
  odid(w) { this.hlas.skonci(w); w.hl = null; this.W.delete(w); if (w.h) { const q = this.H.get(w.h.id); if (q && q.w === w) this.H.delete(w.h.id); const o = this.O.get(w.h.id); if (o && o.w === w) this.O.delete(w.h.id); } }
  sprava(w, d) {
    const now = Date.now(); if (d.k === 'prihlas') { const h = this.listok(d.t); if (!h) return w.send('{"k":"listok"}'); if (w.h && w.h.id !== h.id) this.odid(w); w.h = h; w.dal = w.dal || new Map(); this.W.add(w); w.send('{"k":"prihlaseny"}'); for (const q of this.K.cele()) w.send(JSON.stringify(q)); { const V = this.vlaky(); if (V) w.send(JSON.stringify({ k: 'obch', cele: 1, V: Object.fromEntries([...V.ob].map(([id, o]) => [id, o.r])) })); } return; }
    if (!w.h) return; if (w.h.plati < now) { this.odid(w); w.h = null; return w.send('{"k":"listok"}'); }
    if (this.hlas.sprava(w, d)) return; if (d.k === 'v') { w.v2 = d.v >= 2; w.mapa = d.m ? 1 : 0; w.dalO = w.dalO || new Map(); if (w.v2) w.send('{"k":"v","v":2}'); return; }
    if (d.k === 'som') { const p = objekt(d.d), t = DOHLAD[d.t] ? d.t : null; if (!p || !t) return; const o = this.O.get(w.h.id); this.O.set(w.h.id, { w, t, d: p, cas: now, n: (o ? o.n : 0) + 1 }); w.x = p.x; w.y = p.y; return; } if (d.k === 'nesom') { const o = this.O.get(w.h.id); if (o && o.w === w) this.O.delete(w.h.id); return; }
    if (d.k === 'kde') { w.x = cislo(d.x, 16, 23, 5); w.y = cislo(d.y, 47, 50, 5); return; } if (d.k === 'stoj') { const q = this.H.get(w.h.id); if (q && q.w === w) this.H.delete(w.h.id); return; } if (d.k === 'ziad') { const q = this.H.get(w.h.id); if (q && q.w === w) this.K.ziadost(w.h.id, d); return; } if (d.k === 'vyp') return this.K.prikaz(w.h.id, d); if (d.k === 'obch') { const V = this.vlaky(), r = V && Number.isInteger(d.id) ? V.obchadzka(this.naTrati().find((h) => h.id === w.h.id), d.id, d.r) : null; if (r) this.vsetkym({ k: 'obch', V: { [d.id]: r } }); return; } if (d.k !== 'ja') return;
    const p = pohyb(d.d); if (!p) return; let q = this.H.get(w.h.id); if (d.cele) { q = { w, n: (q ? q.n : 0) + 1, pv: ((q && q.pv) || now) + 1, kol: kolaje(d.d), st0: q ? q.st0 : 0 }; this.H.set(w.h.id, q); } else if (!q || q.w !== w) return w.send('{"k":"cele?"}'); else q.n++;
    q.p = p; q.t = now; q.st0 = Math.abs(p.v) < 0.1 ? q.st0 || now : 0; w.x = p.x; w.y = p.y;
  }
  vsetkym(d) { const t = JSON.stringify(d); for (const w of this.W) if (w.readyState === 1) w.send(t); }
  /** na trati sa niečo zmenilo (vozne, nehoda, zásah výpravcu): hry si to hneď vypýtajú z webu */
  obnov() { for (const w of this.W) if (w.readyState === 1) w.send('{"k":"obnov"}'); }
  /** jazdiaci hráči s pridelenou cestou, pre vlaky z poriadku */
  naTrati() { return [...this.K.H].map(([id, q]) => { const h = this.H.get(id); return h && { id, g: q.g, z: q.z, n: q.n, zn: q.zn, p: h.p, v: h.p.v, stoji: h.st0 ? Date.now() - h.st0 : 0 }; }).filter(Boolean); }
  rozdaj() {
    this.hlas.uprac(); const now = Date.now(); for (const [id, q] of this.H) if (now - q.t > STARE) this.H.delete(id); for (const [id, o] of this.O) if (now - o.cas > STARE) this.O.delete(id); if (!this.H.size && !this.O.size) return;
    let G = null; /* mriežka pre šetrné rozdávanie, stavia sa len keď ju niekto potrebuje */ const mriezka = () => { if (G) return G; G = new Map(); const daj = (x, y, z) => { const b = bunka(x, y); let a = G.get(b); if (!a) G.set(b, a = []); a.push(z); }; for (const [id, q] of this.H) daj(q.p.x, q.p.y, [id, q, null]); for (const [id, o] of this.O) daj(o.d.x, o.d.y, [id, null, o]); return G; };
    for (const w of this.W) {
      if (w.readyState !== 1 || !w.h || w.h.plati < now || w.bufferedAmount > 2e5) continue; if (w.v2) { this.rozdaj2(w, now, mriezka()); continue; } if (!this.H.size) continue; const H = []; for (const [id, q] of this.H) {
        if (id === w.h.id) continue; let m = w.dal.get(id); if (!m) w.dal.set(id, m = { n: -1, pv: 0, t: 0 }); if (m.q !== q && m.pv !== q.pv) m.n = -1; if (m.n === q.n) continue; const blizko = w.x && Math.hypot((w.x - q.p.x) * 73200, (w.y - q.p.y) * 111200) < BLIZKO;
        if (!blizko) { m.pv = 0; if (now - m.t < 1000) continue; m.n = q.n; m.t = now; m.q = q; H.push({ i: id, x: q.p.x, y: q.p.y, a: q.p.a }); continue; }
        H.push(m.pv === q.pv ? { i: id, o: now - q.t, d: q.p } : { i: id, o: now - q.t, cele: 1, d: { ...q.p, ...q.kol } }); m.n = q.n; m.pv = q.pv; m.t = now; m.q = q;
      } for (const id of w.dal.keys()) if (!this.H.has(id)) w.dal.delete(id); if (H.length) w.send(JSON.stringify({ k: 'hraci', H }));
    }
  }
  /** šetrné rozdávanie hre verzie 2: len okolie hráča z mriežky, najbližších 40 hneď, ďalších 120 raz za sekundu, zvyšok raz za 5 s, celá mapa len na požiadanie ako krátke body */
  rozdaj2(w, now, G) {
    const H = [], O = [], X = [], ja = w.h.id, B = []; if (w.x) { const bx = Math.floor(w.x * 73200 / BUNKA), by = Math.floor(w.y * 111200 / BUNKA); for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) { const a = G.get((bx + i) * 4096 + by + j); if (a) for (const z of a) { if (z[0] === ja) continue; const q = z[1], o = z[2], dl = q ? dialka(w, q.p.x, q.p.y) : dialka(w, o.d.x, o.d.y); if (dl < (q ? BLIZKO : DOHLAD[o.t])) B.push([dl, z]); } } }
    /* v dave sa hranice tesného a blízkeho okolia stiahnu k hráčovi; prepočet raz za sekundu, nie v každom takte */
    if (now - (w.tHr || 0) >= 1000) { w.tHr = now; w.d1 = TESNE; w.d2 = Infinity; if (B.length > NAJ_TESNE) { const D = B.map((b) => b[0]).sort((a, b) => a - b); w.d1 = Math.min(TESNE, D[NAJ_TESNE]); if (D.length > NAJ_BLIZKO) w.d2 = D[NAJ_BLIZKO]; } }
    for (const [dl, [id, q, o]] of B) {
      const krok = dl < w.d1 ? 0 : dl >= w.d2 ? MAPA_MS : o && o.t === 'chodec' ? 3000 : 1000;
      if (q) { let m = w.dal.get(id); if (!m) w.dal.set(id, m = { n: -1, pv: 0, t: 0 }); m.b = now; if (m.q !== q && m.pv !== q.pv) m.n = -1; if (m.n === q.n || now - m.t < krok) continue; if (m.pv === q.pv) { if (q.jt !== now) { q.jt = now; q.j = JSON.stringify({ i: id, o: now - q.t, d: q.p }); } H.push(q.j); } else { if (q.jct !== now) { q.jct = now; q.jc = JSON.stringify({ i: id, o: now - q.t, cele: 1, d: { ...q.p, ...q.kol } }); } H.push(q.jc); } m.n = q.n; m.pv = q.pv; m.t = now; m.q = q; } else { let m = w.dalO.get(id); if (!m) w.dalO.set(id, m = { n: -1, t: 0 }); m.b = now; if (m.n === o.n || now - m.t < krok) continue; if (o.jt !== now) { o.jt = now; o.j = JSON.stringify({ i: id, t: o.t, o: now - o.cas, d: o.d }); } O.push(o.j); m.n = o.n; m.t = now; }
    }
    /* kto z dohľadu odišiel alebo skončil: vlak dostane posledný bod (hra ho prestane dopočítavať), objekt sa odhlási */
    for (const [id, m] of w.dal) { const q = this.H.get(id); if (!q) w.dal.delete(id); else if (m.b !== now && m.pv) { m.pv = 0; m.n = q.n; m.t = now; H.push(JSON.stringify({ i: id, x: q.p.x, y: q.p.y, a: q.p.a })); } }
    for (const [id, m] of w.dalO) { const o = this.O.get(id); if (!o) { w.dalO.delete(id); X.push(id); } else if (m.b !== now && !m.mimo) { m.mimo = 1; m.n = -1; X.push(id); } else if (m.b === now) m.mimo = 0; }
    if (H.length) w.send('{"k":"hraci","H":[' + H.join(',') + ']}'); if (O.length || X.length) w.send('{"k":"obj","O":[' + O.join(',') + '],"X":' + JSON.stringify(X) + '}');
    /* otvorená mapa: všetci mimo dohľadu ako krátke body [kto, dĺžka, šírka, smer, druh], raz za 5 s, každý hráč v inom takte */
    if (!w.mapa) return; if (!w.tMapa) w.tMapa = now - Math.floor(Math.random() * MAPA_MS); if (now - w.tMapa < MAPA_MS) return; w.tMapa = now; const Bd = [];
    for (const [id, q] of this.H) { if (id === ja) continue; const m = w.dal.get(id); if (m && m.b === now) continue; Bd.push('[' + id + ',' + q.p.x.toFixed(4) + ',' + q.p.y.toFixed(4) + ',' + q.p.a.toFixed(1) + ',0,' + q.p.v.toFixed(1) + ']'); }
    for (const [id, o] of this.O) { if (id === ja) continue; const m = w.dalO.get(id); if (m && m.b === now) continue; Bd.push('[' + id + ',' + o.d.x.toFixed(4) + ',' + o.d.y.toFixed(4) + ',' + (o.d.a || 0).toFixed(1) + ',' + DRUH[o.t] + ',' + (o.d.v || 0).toFixed(1) + ']'); }
    if (Bd.length) w.send('{"k":"body","B":[' + Bd.join(',') + ']}');
  }
}
