// Staničný a vlakový rozhlas: hlásenia sa skladajú z nahrávok v assets/hlasy (tools/hlasy.py, hlas Lili, CC0).
// Stanica hlási skutočné vlaky podľa grafikonu aj s meškaním, vlak nasledujúcu zastávku a príchod do stanice.
import { RadioZvuk } from './radio-zvuk.js';
import { teraz } from './hodiny.js';
import { znelka, zahraj, GONG } from './znelky.js';
import { OZVENA } from './miesta.js';
import { veta, vlakSlovom, novy } from './hlasenia.js';
import { kolajZastavky, kolajHrany, zmenaKolaje, casTabule } from './stanicne-hodiny.js';
import { bezOsobnej } from './bez-osobnej.js';
const DOSAH = 350;

export class Rozhlas {
  /** h = { snd, net, S, cam, center, url, graf(), ai, cp(), zab(), vezie(), dalsia(), osob() } */
  constructor(h) { this.h = h; this.I = null; this.B = new Map(); this.A = new Map(); this.rad = { stan: [], vlak: [] }; this.hra = {}; this.bolo = new Map(); this.t = 0; this.st = -1; this.vl = {}; }
  async index() { if (!this.I) this.I = fetch(this.h.url).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).then((I) => { this.nove = novy(I); return I; }).catch(() => { this.I = null; this.zle = performance.now() + 60000; return null; }); return this.I; }
  /** jedna nahrávka; meno stanice začína znakom @, za | je náhradné */
  async nahravka(I, k) {
    if (k === ',') return this.h.snd.c.createBuffer(1, 6600, 22050); // prestávka 0,3 s
    const q = k[0] === '@' ? k.slice(1).split('|').map((n) => I.s[n]).find(Boolean) : I.f[k]; if (!q) return null; if (this.A.has(k)) return this.A.get(k); if (!this.B.has(q[0])) { const p = fetch(this.h.url.replace(/index\.json.*$/, q[0] + '.bin?' + I.h)).then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }); this.B.set(q[0], p); p.catch(() => this.B.delete(q[0])); }
    const b = await this.B.get(q[0]), a = await this.h.snd.c.decodeAudioData(b.slice(q[1], q[1] + q[2])); if (this.A.size > 260) this.A.clear(); this.A.set(k, a); return a;
  }
  /** kde: stan, vlak alebo radio; vráti sľub, ktorý sa splní po dohraní */
  async prehraj(K, kde, sila = 1, zn) { const zac = performance.now();
    const { snd } = this.h; if (!snd.c || (this.zle || 0) > performance.now()) return false; const I = await this.index(); if (!I) return false; let L; try { L = (await Promise.all(K.map((k) => this.nahravka(I, k)))).filter(Boolean); } catch (e) { return false; } const c = snd.c; if (!L.length || !c || (this.stl && this.stl[kde] > zac)) return false;
    const cie = c.createGain(), hp = c.createBiquadFilter(), lp = c.createBiquadFilter(), [a, b] = { stan: [380, 3600], vlak: [220, 5600], radio: [200, 4000] }[kde]; hp.type = 'highpass'; hp.frequency.value = a; lp.type = 'lowpass'; lp.frequency.value = b; hp.connect(lp); let kon1 = lp; if (kde === 'stan' && snd.her) for (const f of [750, 1100]) { const m = c.createBiquadFilter(); m.type = 'lowpass'; m.frequency.value = f; m.Q.value = 0.5; kon1.connect(m); kon1 = m; } /* v herni cez stenu */ kon1.connect(cie); cie.gain.value = sila; if (kde === 'radio') { cie.gain.value = sila; cie.connect((this.rz = this.rz || new RadioZvuk(snd)).vstup()); } else cie.connect(snd.g.stan); // vysielačka má vlastné zafarbenie
    if (kde === 'stan') { const d = c.createDelay(0.5), g = c.createGain(); [d.delayTime.value, g.gain.value] = OZVENA[snd.stVel ?? 1]; kon1.connect(d); d.connect(g); g.connect(cie); g.connect(d); } // ozvena medzi budovami
    let t = c.currentTime + 0.08; if (kde === 'stan') t = zahraj(c, zn || GONG, hp, t) + 0.25; else if (kde === 'vlak') { for (const f of [698, 587]) { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.22, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0008, t + 0.75); o.connect(g); g.connect(hp); o.start(t); o.stop(t + 0.8); t += 0.36; } t += 0.55; }
    const r = kde === 'radio' ? 0.88 : 1; let z = null; for (const x of L) { z = c.createBufferSource(); z.buffer = x; z.playbackRate.value = r; z.connect(hp); z.start(t); t += x.duration / r + 0.03; }
    this.hra[kde] = cie; return new Promise((ok) => { let h = 0; const kon = () => { if (h) return; h = 1; if (this.hra[kde] === cie) this.hra[kde] = null; setTimeout(() => { try { cie.disconnect(); } catch (e) { /* zvuk medzitým postavený nanovo */ } }, 900); ok(true); }; z.onended = kon; const s = setInterval(() => { if (h || snd.c !== c) { clearInterval(s); kon(); } }, 1000); });
  }
  /** stlmí práve hrajúcu nahrávku */
  stlm(kde) { (this.stl = this.stl || {})[kde] = performance.now(); const g = this.hra[kde]; if (g) g.gain.value = 0; }
  /** zaradí hlásenie; plati = dokedy má zmysel ho povedať */
  daj(kde, K, plati, prve) { const R = this.rad[kde]; if (R.length > 2) return; R[prve ? 'unshift' : 'push']({ K, plati }); this.dalej(kde); }
  async dalej(kde) { const R = this.rad[kde]; if (R.ide) return; R.ide = 1; try { while (R.length) { const q = R.shift(); if (teraz() > q.plati || this.sila(kde) < 0.02) continue; const s = this.h.net.stations[this.st]; await this.prehraj(q.K, kde, this.sila(kde), kde !== 'stan' || q.K[0] === 'prech' ? '' : znelka(s && s.name)); // pred prechádzajúcim vlakom len krátky gong, výstraha nesmie čakať
      } } finally { R.ide = 0; } }
  /** hlasitosť podľa toho, kde hráč je */
  sila(kde) {
    const { S, cam, net } = this.h; if (!S.run || S.havaria) return 0; const v = S.view === 0, vozen = v && this.h.vozen();
    if (kde === 'vlak') return !v || !this.h.vezie() ? 0 : vozen ? 0.8 : this.h.osob() ? 0.55 : 0.2;
    const s = net.stations[this.st]; if (!s) return 0; if (this.h.snd.her) return 0.15; const d = Math.hypot(s.x - cam.position.x, s.z - cam.position.z); return Math.max(0, 1 - d / DOSAH) ** 1.2 * (v ? 0.45 : 0.95);
  }
  raz(k, now) { if (this.bolo.has(k)) return false; this.bolo.set(k, now); if (this.bolo.size > 400) for (const [q, t] of this.bolo) if (now - t > 36e5) this.bolo.delete(q); return true; }
  krok(dt) {
    if ((this.t += dt) < 0.5) return; const D = this.t; this.t = 0; const { S, net, snd, cam } = this.h; if (!S.run || !S.ready || S.havaria || (S.sleduj && !S.vezie) || !snd.c) return;
    for (const k of ['stan', 'vlak']) if (this.hra[k]) this.hra[k].gain.setTargetAtTime(this.sila(k), snd.c.currentTime, 0.2);
    const now = teraz(); let st = -1, m = DOSAH; net.stations.forEach((s, i) => { const d = Math.hypot(s.x - cam.position.x, s.z - cam.position.z); if (d < m) { m = d; st = i; } }); this.st = st; if (snd.sk.stan > 0.02) { if (st >= 0 && !bezOsobnej(net.stations[st])) this.stanica(st, now); if (this.h.vezie() && !S.vezie && !(this.h.cp() || {}).mim) this.vlak(now, D); }
  }
  stanica(st, now) {
    const { net, S, ai, center } = this.h, G = this.h.graf(), N = (i) => '@' + net.stations[i].name, cp = this.h.cp(), M = (T, i, n) => '@' + n + '|' + net.stations[T.Z[i].st].name;
    if (G && !ai.volno) {
      if (!this.I && (this.zle || 0) < performance.now()) this.index(); const V = G.dnes(now); if (this.V !== V) { this.V = V; this.zoz = new Map(); for (const T of V) T.Z.forEach((z, i) => { let l = this.zoz.get(z.st); if (!l) this.zoz.set(z.st, l = []); l.push([T, i]); }); }
      const zab = this.h.zab(); for (const [T, i] of this.zoz.get(st) || []) {
        const z = T.Z[i]; if (z.pr - now > 9e5 || now - z.od > 72e5 || T.hav || (zab && zab.has(T.id))) continue; const C = G.casySkut(T)[i], p = C.pr - now, o = C.od - now, k = T.id + '.' + i, zad = i === T.Z.length - 1, me = Math.round((C.pr - z.pr) / 3e5) * 5;
        if (['Pn', 'Sl'].includes(T.typ)) continue; const hlas = (druh, plati, prve) => { const K = veta(druh, { cislo: T.cislo, do: M(T, T.Z.length - 1, T.ciel), zo: i ? M(T, 0, T.z) : '', kol: this.nove ? kolajZastavky(T, i) : '', cas: casTabule(z.od), m: me }, this.nove); if (K) this.daj('stan', K, plati, prve); };
        if (!zad && this.nove && p < 6e5 && o > 2e4) { const zm = zmenaKolaje(T, i); if (zm && this.raz('z' + k + '.' + zm, now)) hlas('zmena', now + 60000, 1); }
        if (i && p > 12000 && p < 70000) { if (this.raz('p' + k, now)) hlas(zad ? 'konci' : 'prichod', C.pr + 5000); } else if (!zad && p < 0 && o > 3000 && o < 20000) { if (this.raz('o' + k, now)) hlas('odchod', C.od); } else if (!zad && this.nove && me < 5 && o > 1e5 && o < 24e4 && (!i || p < 0) && C.od - (i ? C.pr : 0) > 18e4) { if (this.raz('c' + k, now)) hlas('caka', C.od - 60000); } else if (!zad && me >= 5 && me < 100 && p > 15e4 && p < 72e4 && this.raz('m' + k + '.' + me, now)) hlas('meska', now + 60000);
      }
      const s = net.stations[st]; for (const [id, g] of ai.V) { if (!g.ok || g.vrak || !(g.v > 12) || !g.T || g.T.Z.some((z) => z.st === st)) continue; const b = g.L.body.position, d = Math.hypot(b.x - s.x, b.z - s.z), bl = g.rzD !== undefined && d < g.rzD; g.rzD = d; if (bl && d > 250 && d < 900 && this.raz('x' + id + '.' + st, now)) this.daj('stan', ['prech'], now + 9000, 1); }
    }
    if (cp && !cp.zav && !cp.mim && this.h.vezie()) { // vlak hráča
      const b = cp.body.findIndex((q, i) => i >= cp.i && q.st === st), p = cp.body[cp.i - 1], V1 = vlakSlovom(cp.cislo), s = net.stations[st], id = 'h' + cp.cislo + '.' + st; if (b >= 0 && cp.body[b].zast && Math.abs(S.v) > 2 && Math.hypot(s.x - center.x, s.z - center.z) < 600 && this.raz(id, now)) this.daj('stan', ['vaz', ...V1, 'dost', N(cp.ciel), 'prich', 'ustup'], now + 25000, 1);
      if (p && p.st === st && p.povol && !cp.hotovo && S.stopped === st && S.v === 0 && this.raz('o' + id, now)) this.daj('stan', veta('odchod', { cislo: cp.cislo, do: N(cp.ciel), kol: this.nove && this.h.hrana ? kolajHrany(this.h.hrana()) : '' }, this.nove), now + 15000, 1);
    }
  }
  vlak(now, dt) {
    const { S, net, center } = this.h, cp = this.h.cp(), v = Math.abs(S.v), L = this.vl, i = cp ? cp.body.findIndex((q, k) => k >= cp.i && q.zast) : -1, b = i >= 0 ? cp.body[i] : null, q = this.h.dalsia(), st = b ? b.st : cp ? -1 : q && !bezOsobnej(net.stations[q.i]) ? q.i : -1; if (cp && cp.zav) return;
    if (v < 0.05 && S.stopped < 0) { L.st = (L.st || 0) + dt; if (L.st > 40 && !L.pov && L.siel) { L.pov = 1; this.daj('vlak', ['stoji'], now + 20000); } } else if (v > 4) { if (L.pov) { L.pov = 0; this.daj('vlak', ['dakuj'], now + 20000); } L.st = 0; L.siel = 1; } else if (v < 0.05) { L.st = 0; L.siel = 0; }
    if (cp && cp.hotovo && v < 0.05) { if (L.kon !== cp) { L.kon = cp; this.daj('vlak', ['kon'], now + 30000); } return; } if (st < 0) return; const s = net.stations[st], d = q && q.i === st ? q.d : Math.hypot(s.x - center.x, s.z - center.z), k = (cp ? cp.cislo + '.' + i : 'v') + '.' + st, N = '@' + s.name; if (L.k !== k) { L.k = k; L.nas = L.bl = 0; }
    if (cp && !L.nas && v > 7 && S.stopped < 0) { L.nas = 1; if (d > 2200) this.daj('vlak', [...(cp.i === 1 && this.raz('vit' + cp.cislo, now) ? ['vitaj'] : []), 'nasl', N], now + 40000); }
    if (!L.bl && v > 3 && d < Math.max(500, Math.min(1300, v * 38)) && (cp || v < 24)) { L.bl = 1; this.daj('vlak', ['blizi', N], now + 30000); }
  }
}
