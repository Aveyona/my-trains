// Let rogalom: ovládanie, výškomer, variometer, pristátie. Motorové rogalo je tu, bez motora ho upravuje LetZ v src/choc.js.
import { RogaloModel } from './rogalo-model.js';
import { Kokpit } from './let-kokpit.js';
import { LetPocit } from './let-pocit.js';
import { LetZvuk } from './let-zvuk.js';
import { odkial } from './vietor-let.js';
import { blizko, narazStrom, slucka } from './lietanie.js';
import { havaria, tvrde } from './let-havaria.js';

export const stred = (x, a, b) => Math.max(a, Math.min(b, x)), uhol = (a) => Math.atan2(Math.sin(a), Math.cos(a));
export const DOLET = 20000, VAROVANIE = 18000, STROP = 350; // m od letiska a m nad terénom
const V_VZLET = 13.5, V_LET = 24;
export const km = (d) => (d < 950 ? Math.round(d / 10) * 10 + ' m' : (d / 1000).toFixed(1).replace('.', ',') + ' km');
/** údaj variometra: +1,2 alebo -0,8 m/s */
const vario = (v) => (v > 0.04 ? '+' : v < -0.04 ? '−' : '') + Math.abs(v).toFixed(1).replace('.', ',');
const CSS = '.mt-rog{position:absolute;right:16px;bottom:16px;z-index:3;min-width:150px;padding:10px 14px;border-radius:14px;background:rgba(12,15,10,.72);color:#f4f1e8;text-align:center;pointer-events:none}.mt-rog b{font:600 30px/1 BarlowC,sans-serif;font-variant-numeric:tabular-nums}.mt-rog small{display:block;font-size:12px;color:#c3cbb9}.mt-rog .r{display:flex;gap:14px;justify-content:center}.mt-rog .s{display:flex;gap:8px;align-items:center;justify-content:center;margin-top:7px;font-size:13px}.mt-rog svg{width:20px;height:20px;fill:#ffd84a}.mt-rog.kok .r{display:none}.mt-rog.kok .s{margin:0}@media(max-height:480px){.mt-rog{padding:6px 10px;min-width:130px}.mt-rog b{font-size:21px}.mt-rog .r{gap:10px}.mt-rog small{font-size:11px}}';

/** let rogalom; správa sa ako auto hráča (peso.auto), kláves E alebo tlačidlo vystúpiť volá von() */
/** stroj z hangára, ak je daného druhu ('vetron', 'lietadlo', 'vrtulnik'): { druh, id, n, letove, model(scene) }, docs/engine.md */
export const stroj = (druh) => { const H = window.MYTN_HRA, s = H && H.stroj ? H.stroj() : null; return s && s.druh === druh ? s : null; };

export class Let {
  constructor(l, T, m = null) {
    T.r = T.r || 0; T.p = T.p || 0; // bez náklonu by prvý krok na zemi počítal s nečíslom a let by ostal celý rozbitý
    Object.assign(this, { l, h: l.h, T, m, vz: 0, let: 0, dl: 9, dk: 9, tret: 1, tM: 1, mys: 9, ly: T.a, lp: -0.12, cas: 0, naj: 0, km: 0, dom: 0, zv: 0, ag: 0, vr: 0 });
    if (!document.getElementById('mt-rog-css')) { const c = document.createElement('style'); c.id = 'mt-rog-css'; c.textContent = CSS; document.head.append(c); }
    const e = (this.hud = document.createElement('div')); e.className = 'mt-rog'; e.innerHTML = '<div class="r"><span><b></b><small>km/h</small></span><span><b></b><small>m nad zemou</small></span><span><b></b><small>m/s zvislo</small></span><span><b></b><small>m n. m.</small></span></div><div class="s"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l7 19-7-4-7 4z"/></svg><span></span></div>'; this.h.ui.append(e); { const H = window.MYTN_HRA, M = H && H.trojkolka && H.trojkolka(); this.L = { vz: V_VZLET, vl: V_LET, sto: 4, ...((M && M.letove) || {}) }; } /* vlastné motorové rogalo z hangára má svoje rýchlosti */ this.mo = this.model(); this.po = new LetPocit({ kyv: () => (this.h.kyv ? this.h.kyv() : 1), up: (x, y, z) => this.l.stup.vz(x, y, z), motor: this.mo.trieda === 'motor' }); this.kok = this.mo.kr ? new Kokpit(this.mo, { lahke: this.h.lahke && this.h.lahke() }) : { stopa: [], vysky: [], krok() {}, uprac() {}, kresli() {} }; /* stroj s vlastnou kabínou (model.kabina, model.oci) kokpit rogala nepotrebuje */ this.zvukZap();
  }
  model() { const H = window.MYTN_HRA, M = H && H.trojkolka && H.trojkolka(); return M && M.model ? M.model(this.h.scene) : new RogaloModel(this.h.scene); }
  uprac() { this.uz = 1; this.ohlas(); if (this.hv) this.hv.zrus(); this.hud.remove(); this.kok.uprac(); this.mo.uprac(); this.h.volby.ukaz('auto', null); this.zvukVyp(); }
  dnu() { return !this.tret; }
  vidno() { return false; }
  // ------------------------------------------------------------ zvuk: motor, vietor a plachta sú v src/let-zvuk.js
  zvukZap() { this.Z = new LetZvuk(this.h.snd, { motor: 1 }); }
  zvukVyp() { if (this.Z) this.Z.vyp(); this.Z = null; }
  zvuk() { if (this.Z) this.Z.krok({ v: this.T.v, let: this.let, vs: this.vz, plyn: this.zv, r: this.T.r }); }
  // ------------------------------------------------------------ let
  /** zem pod rogalom v m scény; null = krajina tam ešte nie je */
  zem(x, z) { const { land } = this.h, m = land.t && land.at(x, z); return m ? m[0] : null; }
  /** prečo sa tu nedá bezpečne pristáť; '' = dá sa */
  zle(x, z) {
    const { land, net } = this.h, m = land.at(x, z); if (!m) return ''; if (m[2] > 140) return 'voda'; if (land.vDome(x, z, 1.2)) return 'dom'; if (net.near(x, z, 5) < 3.5) return 'kolaj'; if (m[3] > 120) return 'les'; const s = Math.sin(this.T.a), k = Math.cos(this.T.a), a = this.zem(x - s * 6, z - k * 6), b = this.zem(x + s * 6, z + k * 6), c = this.zem(x + k * 6, z - s * 6), d = this.zem(x - k * 6, z + s * 6); return Math.max(Math.abs((a ?? m[0]) - (b ?? m[0])), Math.abs((c ?? m[0]) - (d ?? m[0]))) > 3.4 ? 'svah' : '';
  }
  /** vietor a zvislý prúd v mieste letu, null = údaje ešte nie sú */
  vetry(H, zem, juh = false) { const q = this.l.vetry.daj(this.T, H, zem, juh); this.turb = q ? q.t || 0 : 0; /* hádzanie 0 až 1 (nárazy, rotor v závetrí), pre kokpit a zvuk */ this.vlna = q ? q.vlna || 0 : 0; return q; }
  /** kreslené stromy okolo bodu, pre zrážky */
  stromy(x, z, R) { const { land } = this.h, o = [], C = 200, K = land.trees && land.trees.types; if (!K) return o; for (let i = Math.floor((x - R) / C); i <= Math.floor((x + R) / C); i++) for (let j = Math.floor((z - R) / C); j <= Math.floor((z + R) / C); j++) { const c = land.ch.get(i + ',' + j); for (const t of (c && c.trees) || []) if (Math.abs(t[0] - x) < R && Math.abs(t[2] - z) < R) o.push({ x: t[0], z: t[2], r: K[t[3]].W * t[4] * 0.5, vrch: t[1] + K[t[3]].H * t[4] }); } return o; }
  /** zrážka so stromom alebo s iným rogalom vo vzduchu; true = let sa skončil */
  zrazka(od) {
    if (od < 6) return false; if (narazStrom(this.T, (x, z, R) => this.stromy(x, z, R))) { this.nudzove('strom'); return true; } const n = blizko(this.T, this.l.voVzduchu()); this.pri = n && n.D < 90 ? n.D : 0; if (n && n.naraz) { this.nudzove('rogalo'); return true; } return false;
  }
  /** ohlási iné hre (My Planes) začiatok a koniec letu; v My Trains sa nestane nič */
  ohlas() {
    const H = window.MYTN_HRA; if (!H || !H.let) return; const T = this.T, r = this.h.net.raw, l = this.let && !this.uz && !this.caka, nm = T.y + r.h0, m = { lo: +(r.lon + T.x / r.kx).toFixed(6), la: +(r.lat - T.z / r.ky).toFixed(6), nm: Math.round(nm) }, z = this.zaz; if (z) z.max = Math.max(z.max, nm); if (l && z && H.poloha) H.poloha(m);
    try { if (l && !z) { this.zaz = { cas: this.cas, km: this.km, max: nm }; H.let('start', { stroj: this.druh || (this.nazov ? 'zaves' : 'motor'), miesto: this.miesto || (this.nazov ? 'choc' : this.l.id), ...m }); } else if (!l && z) { this.zaz = null; H.let('koniec', { pristal: this.let || this.uz || this.caka || (this.hv && !this.hv.o.ostane) ? 0 : 1, naraz: this.naraz || '', sk: this.skoda || null, ...m, m: Math.round(this.km - z.km), max: Math.round(z.max), s: Math.round(this.cas - z.cas) }); } } catch (e) { console.warn(e); }
  }
  krok(dt, f, r) {
    const T = this.T, p = this.h.peso(), { look } = this.h; dt = Math.min(dt, 0.1); this.cas += dt; if (this.caka || this.hv) f = r = 0; const a0 = T.a, g = this.zem(T.x, T.z), dal = Math.max(20, T.v * 3), g1 = this.zem(T.x - Math.sin(T.a) * dal, T.z - Math.cos(T.a) * dal);
    if (g === null || (!this.let && g1 === null)) { this.nac = 1; if (g !== null) T.v *= Math.exp(-dt * 5); } else { this.nac = 0; if (this.hv) this.hv.krok(dt, g); /* havária: pohyb riadi src/let-havaria.js */ else if (this.let) this.vzduch(dt, f, r, g, g1 ?? g); else this.poZemi(dt, f, r, g); }
    this.ohlas(); if (this.uz) return; const mo = this.let ? (f > 0 ? 1 : f < 0 ? 0.3 : 0.66) : f > 0 ? 1 : 0.08; this.zv += (mo - this.zv) * Math.min(1, dt * 2.5); T.ot = 0.35 + this.zv; this.zvuk(); T.let = this.let; T.nm = T.y + this.h.net.raw.h0; /* výška nad morom pre prístroje v modeli */ this.mo.G.visible = true; this.ag = g === null ? this.ag : T.y - g; this.po.krok(dt, T, f, r, this.ag, this.vt); T.po = this.po.o; this.mo.daj(T, dt, g); if (T.lpa && this.mo.G) this.mo.G.rotation.x = T.lp; /* v loopingu sa stroj otočí celý, aj hlavou dole */ if (this.hv) this.hv.poloz(); { const M = this.mo; if (M.kabina) M.kabina(!this.tret); for (const k of ['telo', 'kr']) if (M[k]) M[k].visible = !!this.tret; if (!this.tret) for (const k of ['di', 'vr']) if (M[k]) M[k].visible = false; } /* z vlastných očí kreslí krídlo aj ruky kokpit */ this.kok.krok(dt, this, this.ag, this.po); this.naj = Math.max(this.naj, this.ag);
    Object.assign(p, { x: T.x, y: T.y, z: T.z, oko: T.y, px: T.x, pz: T.z, vy: 0 });
    if (Math.abs(look.yaw - this.ly) + Math.abs(look.pitch - this.lp) > 1e-4) this.mys = 0; else this.mys += dt; look.yaw += uhol(T.a - a0); if (this.mys > 2.2 && T.v > 2) { const j = Math.min(1, dt * 1.6); look.yaw += uhol(T.a - look.yaw) * j; look.pitch += ((this.let ? -0.2 : -0.13) - look.pitch) * j; } this.ly = look.yaw; this.lp = look.pitch;
    if ((this.tM += dt) > 0.2) { this.tM = 0; const W = []; for (let n = 0; n < 4500; n += 150) W.push([T.x - Math.sin(T.a) * n, T.z - Math.cos(T.a) * n, n]); p.way = W; if (this.m) this.m.krok(this); if (!this.uz) this.panel(); }
  }
  poZemi(dt, f, r, g) {
    const T = this.T; let a = -T.v * (this.L.odp || 0.05) - (T.v > 0 ? 0.35 : 0); if (f > 0) a += (this.L.akc || 4.4) * f * Math.max(0, 1 - (T.v / (this.L.vz * (this.L.kv || 1.26))) ** 2); else if (f < 0) a += 5.5 * f; T.v = Math.max(0, T.v + a * dt); if (T.v < 0.05 && f <= 0) T.v = 0;
    T.a -= r * dt * 0.75 * Math.min(1, T.v / 3) * (T.v > 9 ? 9 / T.v : 1); const d = T.v * dt, x = T.x - Math.sin(T.a) * d, z = T.z - Math.cos(T.a) * d, w = d ? this.zle(x - Math.sin(T.a) * 1.6, z - Math.cos(T.a) * 1.6) : '';
    if (w && w !== 'svah' && !this.zle(T.x, T.z)) { if (T.v > 1.5) this.h.toast({ voda: 'Ďalej je voda, otoč sa.', dom: 'Pozor, budova! Otoč sa.', kolaj: 'Cez koľaje rogalo po zemi neprejde.', les: 'Ďalej je les, otoč sa.' }[w]); T.v = 0; if (r) T.a -= r * dt * 0.8; } else { T.x = x; T.z = z; this.km += d; }
    if (T.v < 0.2 && f > 0 && w) T.a -= (r || 0) * dt * 0.8; const y = this.zem(T.x, T.z) ?? g; T.y += (y - T.y) * Math.min(1, dt * 14); const L = this.zem(T.x - Math.sin(T.a) * 1.5, T.z - Math.cos(T.a) * 1.5) ?? y; T.p += (stred(Math.atan2(L - y, 1.5), -0.3, 0.3) - T.p) * Math.min(1, dt * 6); T.r += (r * T.v * 0.008 - T.r) * Math.min(1, dt * 4);
    if (T.v > this.L.vz && f > 0) { this.let = 1; this.vz = 0.8; this.tV = this.cas; this.vzlet = (this.vzlet || 0) + 1; }
  }
  vzduch(dt, f, r, g, g1) {
    const T = this.T, { land } = this.h, D = this.odLetiska(), H = T.y - g, dolu = f < -0.2;
    const DL = this.L.dolet || DOLET, SP = this.L.strop || STROP; if (D > DL) this.dom = 1; else if (D < DL - 900) this.dom = 0; if (this.dom) { const u = uhol(this.kLetisku() - T.a); if (Math.abs(u) > 0.15) r = u > 0 ? -1 : 1; }
    T.kri = r; T.vys = f; T.sme = r * 0.4; /* výchylky pre kormidlá modelu */ const Lm = this.L; if (Lm.akro) { const str = dolu && H > 150 ? (this.str = (this.str || 0) + dt) > 1.2 : ((this.str = 0), false); /* S držané vo výške: strmý let na rýchlosť pre looping */ if (str && !T.lpa) { T.v += stred(Lm.vl * 1.4 - T.v, -2 * dt, 4 * dt); this.strm = 1; if (T.v > Lm.vl * 1.2) this.strT = 4; } else { this.strm = 0; this.strT = Math.max(0, (this.strT || 0) - dt); } T.vz = this.vz; const s = slucka(T, dt, { tah: f > 0.5, smie: this.strT > 0, vs: Lm.vz / 1.15, nmax: Lm.akro, klz: 9, motor: 1.5, H }); if (s !== null) { this.vz = T.vz; this.km += s || 0; const z = this.zem(T.x, T.z) ?? g; if (s === 'pad') { this.h.toast('Hore ti došla rýchlosť, lietadlo prepadlo. Nabudúce naber viac rýchlosti.', 'bad'); this.vz = -6; } if (this.zrazka(this.cas - this.tV)) return; if (T.y <= z + 0.3) { T.y = z; T.lpa = 0; T.lp = 0; return void this.nudzove('zem'); } return; } }
    T.r += (r * 0.52 - T.r) * Math.min(1, dt * 3); T.a -= 9.81 * Math.tan(T.r) / Math.max(14, T.v) * dt * 1.15; const vm = this.strm ? T.v : dolu ? (H < (Lm.hpri || 14) ? Lm.vz * 1.185 : Lm.vl * (Lm.hpri ? 0.85 : 1.125)) : f > 0.2 ? Lm.vl / 1.2 : Lm.vl; T.v += stred(vm - T.v, -3 * dt, 3 * dt);
    // nad kopcom rogalo stúpa samo, nízko nad zemou mäkko dosadne
    const pr = land.at(T.x - Math.sin(T.a) * 45, T.z - Math.cos(T.a) * 45), dom = !dolu && (land.vDome(T.x - Math.sin(T.a) * 45, T.z - Math.cos(T.a) * 45, 4) || (pr && pr[3] > 120) || this.stromy(T.x - Math.sin(T.a) * 30, T.z - Math.cos(T.a) * 30, 14).length > 0), min = dom ? 34 : 13, H1 = T.y - Math.max(g, g1); let vc = f > 0.2 ? Lm.sto * f : dolu ? -(Lm.dole || 4.2) * (this.strm ? 3 : 1) : 0; if (dolu) vc = Math.max(vc, -Math.max(0.7, H * 0.32)); else if (H1 < min) vc = Math.max(vc, Math.min(9, 1.5 + (min - H1) * 0.6)); if (dolu && H1 < 4 && H > 12) vc = Math.max(vc, -0.5); this.up = H > 30 ? this.l.stup.vz(T.x, T.y, T.z) : 0; vc += this.up * 0.6; /* stupák rogalo nadnáša */ const vt = this.vetry(H, g), vk = stred((H - 8) / 30, 0, 1); this.vt = vt && vt.w; if (vt) { vc += stred(vt.up, -2, 3) * 0.5 * vk; T.x += vt.w[0] * vk * dt; T.z += vt.w[1] * vk * dt; } /* skutočný vietor rogalo unáša, pri zemi nie, aby sa dalo pristáť */ if (H > SP && vc > 0) vc = 0; if (H > SP + 25) vc = Math.min(vc, -2.5);
    this.vz += stred(vc - this.vz, -8 * dt, 8 * dt); const d = T.v * dt; T.x -= Math.sin(T.a) * d; T.z -= Math.cos(T.a) * d; T.y += this.vz * dt; this.km += d; T.p += (stred(this.vz * 0.05, -0.22, 0.24) - T.p) * Math.min(1, dt * 4); const z = this.zem(T.x, T.z) ?? g;
    if (this.zrazka(this.cas - this.tV)) return; if (!dolu && T.y < z + 1.5 && this.cas - this.tV > 4) T.y = z + 1.5; const w = T.y - z < 9 && (T.y - z < 0.4 || land.vDome(T.x, T.z, 1)) ? this.zle(T.x, T.z) : ''; if (w) return void this.nudzove(w); if (T.y <= z + 0.05 && (dolu || this.vz <= 0) && this.cas - this.tV > 1) { T.y = z; if (tvrde(this, f, 'na letisko')) { this.vz = 0; return; } /* tvrdé dosadnutie poškodí podvozok, prudké je havária (src/let-havaria.js) */ this.let = 0; this.vz = 0; T.r *= 0.3; this.h.snd.hit(0.25, 70); this.pristal = 1; }
  }
  odLetiska() { const H = window.MYTN_HRA; return H && H.bezDoletu && H.bezDoletu() ? 0 /* súťažný prelet cez letiská nemá hranicu doletu */ : Math.hypot(this.T.x - this.l.x, this.T.z - this.l.z); }
  kLetisku() { return this.k(this.l.sx, this.l.sz); }
  k(x, z) { return Math.atan2(-(x - this.T.x), -(z - this.T.z)); }
  /** pristátie tam, kde sa nedá: nikomu sa nič nestane, hráč je späť na letisku */
  nudzove(w) { if (havaria(this, w, 'na letisko')) return; this.naraz = w; const t = { voda: 'Pod tebou bola voda', dom: 'Priletel si príliš nízko k budove', kolaj: 'Na koľajach sa pristávať nedá', les: 'Medzi stromami sa pristávať nedá', strom: 'Zachytil si krídlom o strom', rogalo: 'Zrazil si sa s iným rogalom', svah: 'Svah bol príliš strmý' }[w]; this.h.snd.hit(0.5, 60); this.spat(`${t}, bolo to núdzové pristátie. Nič sa ti nestalo, záchranári ťa odviezli späť na letisko.`, 'bad'); }
  /** koniec letu a návrat pešo na letisko */
  async spat(t, c = 'ok') { if (this.caka) return; this.caka = 1; const { l, h } = this; if (this.m) this.m.prerus(c === 'bad' ? 'nudz' : 'spat'); l.koniec(); try { await l.naLetisko(); h.toast(t, c); } catch { h.toast('Letisko sa nepodarilo načítať, skús to znova.', 'bad'); } }
  von() {
    const T = this.T, { toast } = this.h; if (this.caka) return; if (this.let) return toast('Vystúpiť môžeš, až keď pristaneš.'); if (T.v > 0.6) return toast('Vystúpiť môžeš, až keď rogalo stojí.'); if (this.m && this.m.drzi && this.m.drzi(this)) return;
    const p = this.h.peso(), s = Math.sin(T.a), k = Math.cos(T.a), x = T.x - k * 1.9, z = T.z + s * 1.9, doma = Math.hypot(T.x - this.l.sx, T.z - this.l.sz) < 1200, y = this.zem(x, z) ?? T.y; if (this.m) this.m.prerus('vystup'); this.l.koniec(doma ? null : { x: T.x, y: T.y, z: T.z, a: T.a, p: 0, r: 0 }); Object.assign(p, { x, y, z, oko: y, vy: 0, px: x, pz: z, tri: null, L: [], dk: 0.8, pa: T.a }); this.h.look.pitch = p.tretia ? -0.08 : 0; toast(doma ? 'Vystúpil si. Mechanik odtlačí rogalo na jeho miesto pri hangári.' : 'Vystúpil si, rogalo ťa tu počká.');
  }
  // ------------------------------------------------------------ pohľad a panel
  kamera(cam, cc) {
    const T = this.T, { look } = this.h; if (!this.tret && cc && this.kok.kamera) return this.kok.kamera(cam, cc, look, T); const cp = Math.cos(look.pitch), fx = -Math.sin(look.yaw) * cp, fy = Math.sin(look.pitch), fz = -Math.cos(look.yaw) * cp; cam.rotation.order = 'YXZ'; { const o = this.mo.oci || (this.mo.R && this.mo.R.oci); cam.rotation.set(look.pitch, look.yaw, this.tret ? 0 : -(T.r || 0) * (o ? 1 : 0.5)); if (!this.tret && T.lpa && this.mo.G) { /* v loopingu sa pohľad z kabíny otáča so strojom: zem je nad hlavou */ const G = this.mo.G; G.updateMatrixWorld(); cam.position.set(o ? o[0] : 0, o ? o[1] : 1.5, o ? o[2] : 0).applyQuaternion(G.quaternion).add(G.position); cam.rotation.set(look.pitch, look.yaw - T.a, 0); cam.quaternion.premultiply(G.quaternion); return; } if (!this.tret) { if (o) { const c = Math.cos(T.a), s = Math.sin(T.a); cam.position.set(T.x + o[0] * c + o[2] * s, T.y + o[1], T.z - o[0] * s + o[2] * c); } else cam.position.set(T.x, T.y + 1.5, T.z); return; } }
    const d = this.dl, y = T.y + 1.8 - fy * d + 0.08 * d, x = T.x - fx * d, z = T.z - fz * d, g = this.zem(x, z); cam.position.set(x, Math.max(y, (g ?? -1e9) + 0.5), z);
  }
  pohlad() { this.tret = this.tret ? 0 : 1; this.h.toast(this.tret ? 'Pohľad zvonku.' : 'Pohľad pilota.'); }
  priblizenie(k) { if (!this.tret) return false; this.dl = stred(this.dl * k, 6, 30); return true; }
  popis() { return ['Rogalo', this.let ? '' : this.T.v < 0.6 ? 'Vystúpiť' : '']; }
  stav() { return { cas: Math.round(this.cas), km: +(this.km / 1000).toFixed(2), vyska: Math.round(this.ag) }; }
  /** čo má hráč teraz urobiť */
  teraz() {
    const { touch } = this.h, T = this.T, D = this.odLetiska(), h = touch ? 'kruh vľavo hore' : 'W', d = touch ? 'kruh dole' : 'S', b = touch ? 'kruhom do strán' : 'A a D'; if (this.nac) return 'Pripravuje sa krajina…'; if (this.dom) return 'Ďalej palivo nestačí, rogalo sa samo otáča k letisku.'; if (this.let && D > (this.L.dolet || DOLET) - 2000) return `Palivo sa míňa, otoč sa späť k letisku. Zatáčaš ${b}.`; if (this.let && this.pri) return `Pozor, ${km(this.pri)} od teba letí iné rogalo. Vyhni sa mu ${b}.`;
    if (!this.let) return T.v > 2 ? this.pristal && T.v < 13 ? `Brzdi: drž ${d}. Ak chceš letieť ďalej, drž ${h}.` : `Drž ${h}, pri 50 km/h sa rogalo samo odlepí. Smer drž ${b}.` : `Na vzlet drž ${h} a mier na voľnú lúku alebo dráhu.${this.vzlet ? '' : ' Pri 50 km/h sa rogalo samo zdvihne.'}`;
    if (this.ag < 25 && this.vz < 0) return `Pristávaš. Drž ${d}, tesne nad zemou rogalo samo spomalí.`; if (this.cas - (this.tV || 0) < 14) return `Letíš! Drž ${h} a stúpaj, zatáčaš ${b}. Keď pustíš, rogalo drží výšku.`; if (this.up > 0.9) return `Si v stúpavom prúde, rogalo stúpa samo. ${h} stúpa ešte rýchlejšie, ${d} klesá.`; return `Výšku drží samo. ${h} stúpa, ${d} klesá a pristane, ${b} zatáčaš.`;
  }
  /** kam ukazuje šípka, prístroje aj mapka: cieľ misie alebo letisko */
  ciel() { return (this.m && this.m.ciel && this.m.ciel()) || { x: this.l.sx, z: this.l.sz, n: 'letisko' }; }
  /** kokpit sa kreslí nad hotovú krajinu, len pri pohľade z vlastných očí */
  get znutra() { return !this.tret; }
  /** m k najbližšej časti stroja, ktorú ešte kreslí hlavná kamera: z vlastných očí žiadna, všetko kreslí kokpit, začiatok obrazu sa preto môže s výškou posunúť (src/hlbka.js) */
  get odstup() { return this.tret ? 0 : 20; }
  kresliKokpit(renderer, cc, sky, tma) { this.kok.kresli(renderer, cc, sky, tma, this.T, performance.now()); }
  panel() {
    this.hud.classList.toggle('kok', !this.tret && !this.h.touch); /* čísla sú na prístrojoch, na telefóne ostanú aj tu */
    const T = this.T, B = this.hud.querySelectorAll('b'), s = this.hud.querySelector('.s'), C = this.ciel(), D = Math.hypot(C.x - T.x, C.z - T.z), da = (e, t) => { if (e.textContent !== t) e.textContent = t; }; da(B[0], '' + Math.round(T.v * 3.6)); da(B[1], '' + Math.max(0, Math.round(this.ag))); da(B[2], this.let ? vario(this.vz) : '0,0'); da(B[3], '' + Math.round(T.y + this.h.net.raw.h0)); s.firstChild.style.transform = `rotate(${-uhol(this.k(C.x, C.z) - this.h.look.yaw)}rad)`; da(s.lastChild, `${C.n} ${km(D)}${this.let && this.vt ? ', ' + odkial(this.vt) : ''}`);
    if (this.caka) return this.h.volby.ukaz('auto', null); const dom = { t: 'Vrátiť sa na letisko', f: () => this.spat('Si späť na letisku.') }, ra = { t: 'Rádio', f: () => this.h.radio() }, M = this.m; if (M) return this.h.volby.ukaz('auto', M.panel(this, [dom, ...this.l.dymTlacidlo(), ra]));
    const V = this.l.misie.vysledok(); if (V) return this.h.volby.ukaz('auto', V); this.h.volby.ukaz('auto', { nadpis: this.meno || 'Motorové rogalo', text: '<b>Teraz:</b> ' + this.teraz(), volby: [...(this.let ? [] : this.l.misie.tlacidla()), ...this.l.dymTlacidlo(), ...(this.vgTlacidlo ? this.vgTlacidlo() : []), dom, ra] });
  }
}
