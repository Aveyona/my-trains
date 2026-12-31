// Zver na trati: srnky, diviaky a líšky prebiehajú cez koľaje pred vlakom hráča. Kde a kedy čakajú, vychádza z miesta na mape a zo spoločného času,
// či prebehnú, zastanú alebo sa zľaknú húkania, závisí od vlaku. Pri strete zviera zmizne, nič sa neukazuje a hráč za to nemôže; má zastaviť a skontrolovať rušeň.
import { nah, cislo } from './plan-aut.js';
import { FARBY } from './zver.js';

const KUS = 400, SLOT = 900, DR = { srnka: { v: 10, n: 4, naj: 1, koho: 'so srnkou', kto: 'Srnka stojí' }, diviak: { v: 7, n: 6, naj: 2, koho: 's diviakom', kto: 'Diviak stojí' }, liska: { v: 6.5, n: 1, naj: 1, koho: 's líškou', kto: 'Líška stojí' }, jelen: { v: 10, n: 3, naj: 1, koho: 's jeleňom', kto: 'Jeleň stojí', kr: 1.3, dlho: 35 }, medved: { v: 7, n: 1, naj: 1, koho: 's medveďom', kto: 'Medveď stojí', kr: 1.2, dlho: 35 } };
const UTEK = 2500, CAS = 150, KONTROLA = 20; // dokedy zastaviť (m, s) a ako dlho trvá kontrola rušňa
const smer = (dx, dz) => Math.atan2(-dx, -dz);

export class ZverTrat {
  /** h = { vlaky = src/zver-vlaky.js, S, net, land, ces, world, zver, zvierata, cas(), hod(), huka(), zima(), smie(), lahka() = zver ujde vždy sama, api() → volanie servera alebo null, posun(ms), snd, toast, radio(kto, text), app } */
  constructor(h) { this.h = h; this.T = 0; this.g = null; this.tC = 0; this.dalsi = 60; this.bol = new Set(); this.kon = null; this.svah = 8; this.cast = 1; const E = (this.el = document.createElement('div')); E.className = 'mt-ud mt-nasl'; E.hidden = true; E.setAttribute('role', 'status'); h.app.append(E); }
  reset() { this.zmaz(); this.kon = null; this.el.hidden = true; this.bol.clear(); this.dalsi = this.T + 60; }
  zmaz() { this.g = null; this.h.zver.navyse = []; this.h.zvierata.navyse = []; }
  /** na trati pred vlakom stojí zver alebo sa rieši stret: prudké brzdenie sa nehodnotí */
  get bezi() { return !!(this.kon || (this.g && this.g.Z.some((q) => q.st === 'stoji' || q.st === 'bezi'))); }

  // ------------------------------------------------ kde
  /** ako ďaleko od koľaje na strane s je voľné miesto; 0 = nedá sa, null = krajina ešte nie je */
  strana(p, s, y) {
    const { net, land, ces } = this.h; for (let o = 3; o <= 46; o += 1.5) { const x = p.x + p.tz * s * o, z = p.z - p.tx * s * o, a = land.at(x, z); if (!a) return null; if (a[2] > 50 || land.vDome(x, z, 5) || Math.abs(ces.zem(x, z, y) - y) > 4.5) return 0; if (o > 11 && net.near(x, z, 11) > 9.5) { const X = p.x + p.tz * s * (o + 14), Z = p.z - p.tx * s * (o + 14), b = land.at(X, Z); if (!b) return null; return b[2] < 50 && !land.vDome(X, Z, 3) && Math.abs(b[0] - y) < this.svah && net.near(X, Z, 8) > 7 ? o : 0; } } return 0;
  }
  /** skupina zveri na hrane e v mieste s; null = krajina tam ešte nie je, false = nevhodné miesto */
  skupina(e, s, h, k, m) {
    const { net, land, world } = this.h, E = net.edges[e], p = net.at(e, s, {}), y = net.y(e, s), a0 = land.at(p.x, p.z); if (!a0) return null; if ([...E.br, ...E.tu].some((q) => s > q[0] - 50 && s < q[1] + 50) || world.platforms.some((q) => { const r = q.rows[q.rows.length >> 1]; return r && Math.hypot(r[0] - p.x, r[1] - p.z) < 260; })) return false;
    const A = this.strana(p, 1, y), B = this.strana(p, -1, y); if (A === null || B === null) return null; if (!A || !B) return false; const les = (S, o) => (land.at(p.x + p.tz * S * (o + 10), p.z - p.tx * S * (o + 10)) || [0, 0, 0, 0])[3], od = les(1, A) === les(-1, B) ? (nah(h, 1) < 0.5 ? 1 : -1) : les(1, A) > les(-1, B) ? 1 : -1, D = DR[k], n = k === 'liska' || k === 'medved' ? 1 : D.naj + (nah(h, 2) * D.n | 0), C = FARBY[k];
    const Z = Array.from({ length: n }, (_, i) => { const c = C && C[nah(h, i, 3) * C.length | 0]; return { k, d: k, i, riad: 1, h: cislo(h, i), st: 'caka', tp: 0, o: od * ((od > 0 ? A : B) + nah(h, i, 4) * 3), u: (i - (n - 1) / 2) * 2.2 + (nah(h, i, 5) - 0.5) * 2, cak: i * 0.45 + nah(h, i, 6) * 0.5, s: nah(h, i, 7), n: nah(h, i, 7), p: k === 'srnka' ? (i ? 0 : +(nah(h, 8) < 0.45)) : 0, m: k === 'jelen' && i ? 0.84 : i && nah(h, i, 9) < 0.35 ? 0.72 : 0.96, par: k === 'jelen' && !i ? 1 : 0, ticho: 1, c1: c && c[0], c2: c && c[1], f: 0, w: 0, hl: 0, b: 0, g: 0, t: 0, a: 0, sf: 0, sb: 0, x: 0, z: 0, y }; });
    /* kraj koľajiska na oboch stranách: pred ním zver počká, kým vlak prejde */ const kraj = (S, O) => { let n = 0; for (let o = 0; o < O; o += 0.7) if (net.near(p.x + p.tz * S * o, p.z - p.tx * S * o, 1.5) < 1.2) n = o; return n + 3.4; };
    return { K1: kraj(1, A), K2: kraj(-1, B), e, s, p, y, od, A, B, k, m: m ?? nah(h, 10), h, Z, hukal: 0 };
  }
  hladaj() {
    const { S, net } = this.h, od = Math.max(260, S.v * 13), max = od + 420, t = this.h.cas(), hod = this.h.hod(), noc = hod < 7.5 || hod > 17.5;
    for (const q of net.ahead(S.front, 1, max)) for (let i = 0; i * KUS < net.edges[q.e].len; i++) {
      const s = (i + 0.5) * KUS; if (s > net.edges[q.e].len) break; const d = q.d0 + (s - q.from) * q.sign; if (d < Math.max(q.d0, od) || d > max) continue; const p = net.at(q.e, s, {}), id = cislo(Math.round((net.raw.lon + p.x / net.raw.kx) * 1500), Math.round((net.raw.lat - p.z / net.raw.ky) * 2200), Math.floor(t / SLOT)); if (this.bol.has(id)) continue;
      if (nah(id, 21) > (noc ? 0.15 : 0.03) * this.cast) { this.bol.add(id); continue; } const u = nah(id, 22), g = this.skupina(q.e, s, id, this.druh(p, noc, u)); if (g === null) continue; this.bol.add(id); if (g) { this.g = g; return; }
    }
    if (this.bol.size > 600) this.bol.clear();
  }

  /** vo vyšších polohách aj jelene, mimo zimy zriedka medveď */
  druh(p, noc, u) { const { land } = this.h, a = land.at(p.x, p.z), h = a ? a[0] + (land.t ? land.t.h0 : 0) : 0; if (h > 560 && !this.h.zima() && u > 0.95) return 'medved'; if (h > 330 && u > (noc ? 0.72 : 0.84)) return 'jelen'; return noc ? (u < 0.36 ? 'srnka' : u < 0.6 ? 'diviak' : 'liska') : u < 0.76 ? 'srnka' : 'liska'; }

  /** predok vlaku a smer reflektora */
  predok() { const { S, net } = this.h; if (!S.front || !net.edges[S.front.e]) return null; const F = net.at(S.front.e, S.front.s, {}), d = S.front.d; return { x: F.x, z: F.z, dx: F.tx * d, dz: F.tz * d }; }
  /** zver na koľaji alebo tesne pred ňou, ktorú má rušňovodič odplašiť; 0 nič, 1 zatrúb, 2 už uteká */
  get pozor() { const g = this.g; if (!g || !(g.dial > 0 && g.dial < 520)) return 0; let p = 0; for (const q of g.Z) { if (q.st === 'stoji') p = Math.max(p, q.boji ? 2 : 3); else if ((q.st === 'chce' && q.ku > 0) || (q.st === 'bezi' && (q.ciel - q.o) * q.o < 0 && Math.abs(q.o) > 2)) p = Math.max(p, g.hukal ? 2 : 3); else if (q.st === 'bezi' && Math.abs(q.o) < 4) p = Math.max(p, 2); } return p === 3 ? 1 : p; }

  // ------------------------------------------------ čo robia
  /** ku: +1 cez koľaj na druhú stranu, −1 späť do lesa */
  bez(q, ku) { const g = this.g; if (q.st === 'prec' || q.st === 'zrazena') return; q.st = 'bezi'; q.ciel = ku > 0 ? -g.od * ((g.od > 0 ? g.B : g.A) + 14) : g.od * ((g.od > 0 ? g.A : g.B) + 14); q.zas = 0; }
  /** späť na tú stranu koľají, na ktorej práve je */
  naspat(q) { const g = this.g; if (q.st === 'prec' || q.st === 'zrazena') return; q.st = 'bezi'; q.zas = 0; q.tp = 0; q.ry = Math.min(q.ry || 0, 1.5); q.ciel = q.o > 0 ? g.A + 14 : -(g.B + 14); }
  /** vlak v ceste: pred koľajiskom spomalí a počká (stav pri), na koľajach sa pred vozidlom otočí */
  predVlakom(q, s, dt) {
    const g = this.g, V = this.h.vlaky, X = g.p.tz * s, Z = -g.p.tx * s, zv = s > 0 ? -g.K2 - q.o : q.o - g.K1; if (!V || (q.ciel - (s > 0 ? -g.K2 : g.K1)) * s <= 0) return;
    if (zv > 0) { if (zv < q.ry * q.ry / 24 + 1.2 && V.cesta(q.x, g.y, q.z, X, Z, zv + g.K1 + g.K2, 3) < Infinity) { q.ry = Math.min(q.ry, Math.sqrt(24 * zv)); if (zv < 0.5) { q.st = 'pri'; q.ry = q.tp = 0; q.volno = 0; q.otoc = nah(q.h, 14) < 0.45 ? 0.8 + q.s * 2 : 25 + q.s * 8; } } }
    else if (V.cesta(q.x, g.y, q.z, X, Z, 1.6 + q.ry * dt) < Infinity) { if ((q.ot || 0) < this.T) { q.ot = this.T + 1; this.naspat(q); } q.ry = 0; }
  }
  /** čaká pri vlaku: prejde, až keď je za posledným vozňom voľno, alebo sa po chvíli otočí; húkanie ju pošle späť hneď */
  caka(q, dt) {
    const g = this.g, V = this.h.vlaky, s = q.ciel > q.o ? 1 : -1; q.tp += dt; if (this.h.huka() && g.dial > -60) q.otoc = Math.min(q.otoc, q.tp + 0.3 + q.s * 0.4); if (q.tp > q.otoc) return this.naspat(q);
    if ((q.tk = (q.tk || 0) - dt) > 0) return; q.tk = 0.2; if (V.cesta(q.x, g.y, q.z, g.p.tz * s, -g.p.tx * s, g.K1 + g.K2 + 1, 3) < Infinity) q.volno = 0; else if ((q.volno += 0.2) > 0.8 + q.s * 1.4) { q.st = 'bezi'; q.ry = 1.5; }
  }
  krokG(dt) {
    const g = this.g, { S, net, ces } = this.h, F = net.at(S.front.e, S.front.s, {}), sg = S.front.d, fx = F.tx * sg, fz = F.tz * sg, v = Math.max(0, S.v), vz = (g.p.x - F.x) * fx + (g.p.z - F.z) * fz, dial = Math.hypot(g.p.x - F.x, g.p.z - F.z) * (vz < 0 ? -1 : 1), tt = dial / Math.max(v, 0.1), D = DR[g.k], huk = this.h.huka() && dial > -30 && dial < 520 * this.h.huka(), sam = this.h.lahka(), hod = this.h.hod(), noc = hod < 7.5 || hod > 17.5; g.dial = dial;
    if (dial < -260 - ((this.h.dlzka && this.h.dlzka()) || 0) || dial > 1600) return this.zmaz(); if (huk && !g.hukal) { g.hukal = 1; if (g.Z.every((q) => q.st === 'caka')) { const spat = nah(g.h, 11) < 0.75; for (const q of g.Z) { q.st = 'chce'; q.tc = 0.2 + q.cak; q.ku = spat || tt < 5 ? -1 : 1; } } }
    if (huk) for (const q of g.Z) if (q.st === 'stoji' && !q.boji) q.boji = 0.35 + q.s * 0.5 + (noc && q.s > 0.6 && tt > 6 ? 1.6 : 0); /* v reflektore niektoré najprv zamrzne */
    if (g.Z[0].st === 'caka' && dial > 0) { const neskoro = g.m > 0.82 && !noc && !sam; /* v noci vybehne vždy dosť skoro na zatrúbenie */ if (v < 1.5 ? dial < 60 : neskoro ? tt < 3.6 : tt < 13 || dial < 150) for (const q of g.Z) { q.st = 'chce'; q.tc = q.cak * (neskoro ? 0.7 : 1); q.ku = !neskoro && tt < (sam ? 9 : 4) ? -1 : 1; q.zas = !sam && !neskoro && g.m > 0.5 && q.i === g.Z.length - 1 ? 1 : 0; } }
    let ziju = 0; for (const q of g.Z) {
      const x0 = q.x, z0 = q.z; if (q.st === 'chce' && (q.tc -= dt) <= 0) { if (q.ku > 0 && dial > 0 && tt < 1.6 && Math.abs(q.o) > 6) q.ku = -1; const z = q.zas; this.bez(q, q.ku); q.zas = z; }
      if (q.st === 'stoji') { q.ts += dt; if (q.boji && (q.boji -= dt) <= 0) this.bez(q, 1); else if ((dial < 14 && v < 3) || (v < 0.5 && q.ts > 5) || (tt < 2.1 && !q.skok)) { q.skok = 1; if (v < 3 || nah(q.h, 12) < 0.45) this.bez(q, 1); } }
      if (q.st === 'pri') this.caka(q, dt); let r = 0; if (q.st === 'bezi') { q.ry = Math.min(D.v, (q.ry || 1.5) + dt * 11); this.predVlakom(q, Math.sign(q.ciel - q.o), dt); } if (q.st === 'bezi') { const s = Math.sign(q.ciel - q.o); q.o += s * q.ry * dt; r = q.ry; if (q.zas && Math.abs(q.o) < 0.5) { q.st = 'stoji'; q.ts = 0; q.zas = q.ry = 0; if (!g.hlas) { g.hlas = 1; this.h.toast(`${D.kto} na trati. Zahúkaj a brzdi.`); } } if ((q.ciel - q.o) * s <= 0) q.st = 'prec'; }
      if (q.st === 'prec' || q.st === 'zrazena') continue; ziju++; if (this.h.vlaky && Math.abs(q.o) < Math.max(g.K1, g.K2)) { /* vlak ho dobehol z boku: uskočí */ const w = this.h.vlaky.von(g.p.x + g.p.tz * q.o + g.p.tx * q.u, g.y, g.p.z - g.p.tx * q.o + g.p.tz * q.u); if (w && !(q.st === 'stoji' && dial > 0)) { const k = w[0] * g.p.tz - w[1] * g.p.tx; q.o += Math.sign(k) * Math.min(Math.abs(k), dt * 9); if (q.st === 'bezi' && (q.ot || 0) < this.T) { q.ot = this.T + 1; this.naspat(q); } } } q.x = g.p.x + g.p.tz * q.o + g.p.tx * q.u; q.z = g.p.z - g.p.tx * q.o + g.p.tz * q.u; if (Math.abs(q.x - (q.yx ?? 1e9)) + Math.abs(q.z - (q.yz ?? 0)) > 0.1) { q.y = ces.zem(q.x, q.z, g.y - 0.4); q.yx = q.x; q.yz = q.z; }
      // pohyb a natočenie
      const ka = r ? smer(q.x - x0, q.z - z0) : smer(F.x - q.x, F.z - q.z); let da = ka - q.a; da = Math.atan2(Math.sin(da), Math.cos(da)); if (r) q.a += da * Math.min(1, dt * 9); else if (q.st === 'caka' && q.a === 0) q.a = smer(g.p.x - q.x, g.p.z - q.z) + (q.s - 0.5) * 1.6;
      const pas = q.st === 'caka' && Math.sin(this.T * 0.35 + q.s * 9) > 0; if (g.k === 'srnka') { const K = Math.min(1, dt * 5); q.b += ((r ? 1 : 0) - q.b) * K; q.g += ((pas ? 0.95 : 0) - q.g) * K * 0.4; let c = r || pas ? 0 : ka - q.a; c = Math.atan2(Math.sin(c), Math.cos(c)); q.t += (Math.max(-1.1, Math.min(1.1, c)) - q.t) * K * 0.6; q.f += r ? dt * 13 : 0; } else { q.st_ = r ? 1 : 0; q.w = r ? 1 : 0; q.f += r * dt / ((D.kr || 0.75) * 3.2) * 6.2832; q.hl += ((pas ? 0.9 : 0.1) - q.hl) * Math.min(1, dt * 2); }
      // stret s predkom vlaku
      const l = (q.x - F.x) * fx + (q.z - F.z) * fz, o = Math.abs((q.x - F.x) * -fz + (q.z - F.z) * fx); if (!sam && S.v > 1.2 && l < 0.7 && l > -3 - v * dt && o < 1.35) { q.st = 'zrazena'; this.stret(g.k, v); }
    }
    if (!ziju) return this.zmaz(); const L = g.Z.filter((q) => q.st !== 'prec' && q.st !== 'zrazena' && q.yx !== undefined); if (g.k === 'srnka') this.h.zvierata.navyse = L; else this.h.zver.navyse = L.map((q) => { q.kr = q.kr || { ...q }; return Object.assign(q.kr, { x: q.x, y: q.y, z: q.z, a: q.a, f: q.f, w: q.w, hl: q.hl, st: q.st_ || 0 }); });
  }

  // ------------------------------------------------ po strete
  stret(k, v) {
    const { h } = this; if (h.stopy) h.stopy(k, v); h.snd.hit(Math.min(0.42, (DR[k].dlho ? 0.2 : 0.12) + v / 120), DR[k].dlho ? 60 : 80); if (this.kon) { this.kon.n++; return; } this.kon = { k, n: 1, faza: 'zastav', od: this.T, draha: 0, p: 0 };
    setTimeout(() => this.kon && h.radio('Výpravca', `Rozumiem, stret ${DR[k].koho}. Zastavte, skontrolujte rušeň a potom môžete pokračovať. Poľovníkov posielam na miesto.`), 1800);
  }
  krokK(dt) {
    const K = this.kon, { S, h } = { S: this.h.S, h: this.h }, v = Math.abs(S.v); if (K.faza === 'hotovo') { if (this.T > K.t) { this.kon = null; this.el.hidden = true; } return; }
    const hotovo = (t) => { K.faza = 'hotovo'; K.text = t; K.t = this.T + 9; h.radio('Výpravca', t); }; if (K.faza === 'zastav') { K.draha += v * dt; if (v < 0.05) K.faza = 'kontrola'; else if (K.draha > UTEK || this.T - K.od > CAS) hotovo('Dobre, pokračujte opatrne. Rušeň skontrolujú v najbližšej stanici.'); } else { if (v < 0.05) K.p += dt; else if (v > 1.5) hotovo('Dobre, pokračujte opatrne. Rušeň skontrolujú v najbližšej stanici.'); if (K.p > (DR[K.k].dlho || KONTROLA)) { h.snd.beep(990, 0.2); hotovo('Rušeň je v poriadku, môžete pokračovať v jazde.'); const api = h.api && h.api(); if (api) api({ akcia: 'zvertrat' }).then((r) => { if (r && r.ms) h.posun(r.ms); }).catch(() => {}); /* zdržanie sa neráta ako meškanie */ } }
  }
  kresli() {
    const K = this.kon, E = this.el; if (!K) return; E.hidden = false; const p = Math.min(1, K.p / (DR[K.k].dlho || KONTROLA)), H = K.faza === 'hotovo' ? `<div class="hl"><b>Kontrola po strete</b></div><p>${K.text}</p><p>Za stret so zverou nemôžeš, pokuta nie je.</p>` : K.faza === 'zastav' ? `<div class="hl"><b>Stret ${DR[K.k].koho}</b></div><p>Zastav vlak a skontroluj rušeň. Za stret so zverou nemôžeš, pokuta nehrozí.</p>` : `<div class="hl"><b>Kontrola rušňa</b><span>stoj</span></div><p>${['Prezeráš nárazníky a pluh.', 'Kontroluješ brzdové hadice.', 'Skúšaš svetlá a stierače.', 'Prezeráš podvozok.'][Math.min(3, Math.floor(p * 4))]}</p><i><u style="width:${Math.round(p * 20) * 5}%"></u></i>`; E.dataset.s = K.faza === 'hotovo' ? 'ok' : K.faza === 'zastav' ? 'pyta' : ''; if (H !== this.H) { this.H = H; E.innerHTML = H; }
  }
  krok(dt) {
    this.T += dt; const { S, h } = { S: this.h.S, h: this.h }; if (!S.run || S.sleduj || S.havaria) { if (this.g || this.kon) this.reset(); return; }
    if (this.g) { this.krokG(dt); if (!this.g) { const h = this.h.hod(); this.dalsi = this.T + (h < 7.5 || h > 17.5 ? 110 : 200) + Math.random() * 120; } } else if (S.v > 6 && this.T > this.dalsi && (this.tC -= dt) <= 0) { this.tC = 1; if (h.smie() && !this.kon) this.hladaj(); } if (this.kon) { this.krokK(dt); this.kresli(); }
  }
}
