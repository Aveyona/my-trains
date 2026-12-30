// Online: mapa SR s hráčmi, sledovanie cudzieho vlaku, vlaky ostatných v krajine, cestovný poriadok a riadenie premávky.
import { najdiRusen } from './modely/rusne/index.js';
import { rozchod } from './uzke.js';
import { hracTl } from './riad-trasa-hraca.js';
import { GVD_ZAM } from './pult-navod.js';
import { STANV } from './stan-vlak.js';
import { kde } from './miesta-nakladky.js';
import { DLHA } from './dlha-trasa.js';
import { navodMisie } from './navod.js';
import { dotyk } from './telefon.js';
import { pripojZo, pripojDo } from './pripoj.js';
import { bezCasu, limitMisie, farmaKarta, farmaZmena } from './farmy-misia.js';
import { krokyHtml, krokyKoniec, krokyNic } from './kroky.js';
import { hybStieracmi } from './modely/rusne/stierac.js';
import { DAZD } from './auta.js';
import { bezHala } from './svetla.js';
import { hodHtml } from './hodnotenie.js';
import { skuskaHtml } from './vycvik.js';
import { ROLE } from './spolocne.js';
import { Vlak } from './vlak.js';
import { jeMuv, jeVozen, zaMotorom } from './kategorie.js';
import { DRUHY, ODZNAKY, rusenPre, supravaVlaku, odhad, profilHtml, suma, trestText } from './misie.js';
import { Grafikon, druhMisie } from './grafikon.js';
import { splnena } from './misie-moje.js';
import { BOCNE, ponuka as ponukaBocna, krok as krokBocna } from './bocne.js';
import { ZAVOD } from './preteky.js';
import { VYBER } from './vyber.js';
import { PRIBEHY_STANIC } from './pribehy-stanic.js';
import { JO } from './jo.js';
import { OBT, START_NAJ } from './obtiaznost.js';
import { NOCNY } from './nocny.js';
import { DALSIA } from './dalsia.js';
import { DNA } from './misie-dna.js';
import { ZMENA } from './zmena.js';
import { PlanStanice } from './plan.js';
import { Schema } from './pult-schema.js';
import { PULT } from './pult-panel.js';
import { HRACI } from './mapa-hracov.js';
import { STAV } from './mapa-stav.js';
import { LIETADLA } from './mapa-lietadla.js';
import { MISIE_MAPA } from './mapa-misie.js';
import { KolajiskoHry } from './kolajisko.js';
import { Praca, preber } from './praca.js';
import { odosli, cudzia } from './cudzia-praca.js';
import { OTAZKA, vyber, krok as krokChory, treba, veta } from './chory.js';
import { cestaStanic, poriadok, druhVlaku, postavCestu, hm } from './cestovny.js';

const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h !== undefined) e.innerHTML = h; return e; };
const km = (d) => (d >= 1000 ? (d / 1000).toFixed(d < 10000 ? 1 : 0).replace('.', ',') + ' km' : Math.round(d / 10) * 10 + ' m');

/** reťaz hrán od konca vlaku cez čelo až po cestu vpredu, v smere osi vlaku */
export const retaz = (d) => (d.cs > 0 ? d.P.concat(d.c) : d.c.slice().reverse().concat(d.P));
/** prestaví výhybky podľa reťaze hrán [[hrana, smer]] */
export function prestav(N, K) { for (let i = 1; i < K.length; i++) for (const [a, b, s] of [[K[i - 1], K[i], 1], [K[i], K[i - 1], -1]]) { const k = a[0] * 2 + (a[1] * s > 0 ? 1 : 0), o = N.links.get(k); if (o && o.length > 1) { const j = o.findIndex((n) => n >> 1 === b[0]); if (j >= 0 && (N.state.get(k) || 0) !== j) N.state.set(k, j); } } }
/** posunie vlak V v sieti N podľa hlásenej polohy; vráti rýchlosť alebo null, keď koľaje ešte nie sú načítané */
export function sleduj(V, N, d, vek, dt) {
  const K = retaz(d); if (!d.P.length || d.P.some((p) => !N.edges[p[0]])) return null;
  prestav(N, K);
  const u = (l) => { let q = 0; for (const [e, s] of K) { const E = N.edges[e]; if (!E) return null; if (e === l.e && s === l.d) return q + (s > 0 ? l.s : E.len - l.s); q += E.len; } return null; }, ciel = u({ e: d.e, s: d.s, d: d.d }); if (ciel === null) return null; const T = ciel + d.v * Math.min(9, vek), U = V.H && V.P.length && V.loc ? u(V.H) : null;
  if (U === null || Math.abs(T - U) > 250) { V.zPolohy(d); V.loc = true; const m = T - ciel; if (Math.abs(m) > 0.05) V.move(m); return d.v; }
  let v = d.v + (T - U) * (vek < 1 ? 1.4 : 0.6); if (Math.abs(d.v) < 0.05 && Math.abs(T - U) < 0.3) v = 0; if (v && dt) V.move(v * dt); return v;
}

export class Online {
  /** h = rozhranie hry z main.js, cfg = prihlásený hráč */
  constructor(h, cfg) {
    Object.assign(this, { h, cfg, rezim: 'volne', od: -1, hraci: [], vezu: [] /* hráči, ktorí sa vezú a vlak nevedú (src/kamarat.js) */, dispecer: null, von: [], duchovia: new Map(), zivo: new Map(), cp: null, sled: null, tS: 0, vyb: 0, zoom: 1, px: 0, py: 0, log: [], ukaz: h.store.get('ukaz', 1) });
    this.mapaP = fetch(cfg.mapa).then((r) => r.json()).then((m) => { this.m = m; this.rozbal(m); return m; }).catch(() => null); this.grafP = h.grafP.then((g) => (this.graf = g)); this.vybV = 0; this.hlad = ''; this.praca = new Praca(this); this.kol = new KolajiskoHry(this); this.plan = new PlanStanice(this); h.ai.server = this.kol.obch; this.html();
  }
  get st() { return this.h.net.stations; }
  meno(i) { return this.st[i] ? this.st[i].name : ''; }

  // ---------------------------------------------------------------- spojenie
  poloha() {
    if (this.h.S.havaria) return null; return this.poza(); }
  /** úplná poloha vlaku, aj pre záznam havárie */
  poza() {
    const { S, net, I, loko: center, celo } = this.h, V = this.h.vlak; if (!S.run || !S.front || !V.H || S.sleduj || S.cest /* cestujúci vlak nemá (src/cestujuci-online.js) */) return null; const os = I.sg * S.flip, vpred = (I.path || []).slice(1, 36).filter((p) => p.d0 < 5000).map((p) => [p.e, p.sign * os]); void celo;
    return { e: V.H.e, s: +V.H.s.toFixed(2), d: V.H.d, te: V.T.e, ts: +V.T.s.toFixed(1), v: +(this.h.stoji() ? 0 : S.v * S.flip).toFixed(2), f: S.flip, x: +(net.raw.lon + center.x / net.raw.kx).toFixed(5), y: +(net.raw.lat - center.z / net.raw.ky).toFixed(5), a: +S.yaw.toFixed(2), cs: os < 0 ? -1 : 1, P: V.P.slice(-60).map((p) => [p.e, p.d]), c: vpred, voz: V.voz.map((v) => v.t.m.id), nl: V.nl, ...odosli(this.praca), rus: this.h.rusen(), vz: this.h.skiny(), st: I.st ? I.st.i : -1, stoji: S.stopped, ...this.planVon(), mes: this.cp ? this.meskanie() : 0, vlak: this.cp ? this.cp.cislo : S.plne ? 'vlastný vlak' : 'voľná jazda', misia: this.cp && this.cp.misia ? this.cp.misia.nazov : '', gvd: (this.cp && this.cp.gvd) || 0, zav: this.cp && this.cp.zav ? 1 : 0, por: this.porusenia(), rob: this.h.robi() ? 1 : 0, brz: S.cyl > 0.8 || S.emerg ? 1 : 0, pes: this.h.pes(), dv: this.h.dvere(), rad: this.h.hudba ? this.h.hudba() : 0, neh: this.h.neh(), pk: this.h.stopy.moje(), hk: this.h.huka() ? 1 : 0, zv: 4 + ((S.zbv ?? 1) >= 0.98 ? 1 : 0) + (S.hv !== false ? 2 : 0), lim: I.lim || 0, ...this.kdeSom() };
  }
  /** cieľ a plán jazdy pre výpravcu a mapu; vlak bez misie ho má zo zápisníka (src/plan-jazdy.js) */
  planVon() { if (this.cp) return { ciel: this.cp.ciel }; const p = this.h.plan(), pl = p.von(); return pl && pl.length ? { ciel: p.P.ciel, pl } : { ciel: -1 }; }
  /** porušené pravidlá: 1 rýchlosť, 2 návestidlo Stoj, 4 odchod bez povolenia, 8 vynechaná zastávka (posledné tri svietia 5 minút) */
  porusenia() { const { S } = this.h, c = this.cp, t = Date.now(), ned = (x) => x && t - x < 3e5; return (S.over >= 4 ? 1 : 0) | (S.ev && S.ev.cervena ? 2 : 0) | (c && ned(c.bezpov) ? 4 : 0) | (c && ned(c.vynT) ? 8 : 0) | (S.zla ? 16 : 0); }
  porText(d) { const p = d.por || 0, o = []; if (p & 2) o.push('prešiel návestidlo Stoj'); if (p & 1) o.push('ide ' + Math.round(Math.abs(d.v) * 3.6) + ' km/h' + (d.lim ? ', povolené ' + d.lim : ', prekročená rýchlosť')); if (p & 4) o.push('odišiel bez povolenia'); if (p & 8) o.push('vynechal zastávku'); if (p & 16) o.push('ide po nesprávnej koľaji'); return o.join(', '); }
  porHtml(e) { const P = this.hraci.filter((x) => x.d.por); return P.length ? `<h3>Porušenie pravidiel</h3>${P.map((x) => `<button class="por" data-a="vyber" data-id="${x.id}"><b>${e(x.d.vlak)} · ${e(x.id === this.cfg.id ? 'Ty' : x.meno)}</b><small>${e(this.porText(x.d))}${x.d.st >= 0 ? '<br>pri stanici ' + e(this.meno(x.d.st)) : ''}</small></button>`).join('')}` : ''; }
  casU(t) { const d = new Date(t), z = (n) => String(n).padStart(2, '0'); return (Date.now() - t > 6e7 ? d.getDate() + '. ' + (d.getMonth() + 1) + '. ' : '') + z(d.getHours()) + ':' + z(d.getMinutes()); }
  /** výpravcu upozorní na nové porušenie */
  strazPor() { const W = this.porW || (this.porW = new Map()); if (this.rezim !== 'dispecer') return W.clear(); for (const q of this.hraci) { const p = q.d.por || 0, n = p & ~(W.get(q.id) || 0); W.set(q.id, p); if (n && q.id !== this.cfg.id) { const t = `Vlak ${q.d.vlak} (${q.meno}): ${this.porText({ ...q.d, por: n })}.`; this.h.toast('<b>Porušenie pravidiel.</b> ' + this.h.esc(t), 'bad'); this.h.snd.beep(760, 0.35); this.zapis('Dohľad', t); } } }
  /** poradie zastávky v grafikone, v ktorej vlak stojí (vs = 1) alebo ku ktorej ide */
  kdeSom() { const c = this.cp; if (!c || !c.gvd) return { gi: 0, vs: 0 }; const p = c.body[c.i - 1]; if (p && p.gi !== undefined && this.h.S.stopped === p.st && Math.abs(this.h.S.v) < 0.1) return { gi: p.gi, vs: 1 }; const n = c.body.slice(c.i).find((b) => b.gi !== undefined); return { gi: n ? n.gi : 0, vs: 0 }; }
  /** živé meškania vlakov, ktoré vedú hráči, pre automatiku */
  zive() {
    const Z = new Map(), pr = (id, gi, vs, x, y) => { const T = this.graf.vlak(id); if (!T || !T.Z[gi]) return; const s = this.st[T.Z[gi].st]; Z.set(id, { i: gi, stoji: !!vs, este: Math.max(20000, Math.hypot((s.lon / 1e7 - x) * 73200, (s.lat / 1e7 - y) * 111200) / 20 * 1000) }); };
    for (const q of this.hraci) if (q.d.gvd && q.id !== this.cfg.id && this.vek(q) < 25) pr(q.d.gvd, q.d.gi || 0, q.d.vs, q.d.x, q.d.y); const c = this.cp; if (c && c.gvd && this.h.S.run && !this.h.S.havaria) { const k = this.kdeSom(), n = this.h.net, p = this.h.center; pr(c.gvd, k.gi, k.vs, n.raw.lon + p.x / n.raw.kx, n.raw.lat - p.z / n.raw.ky); } this.graf.ziv = Z;
  }
  /** obsadené koľaje pod vlakmi ostatných hráčov (len online) */
  telesa() { const o = []; for (const [id, g] of this.duchovia) { const q = this.hraci.find((x) => x.id === id); if (!q || q.rezim !== 'online' || q.d.zav || !g.V.H || !g.L.body.visible) continue; const t = this.h.ai.teleso(g.V, 'h' + id, { v: Math.abs(q.d.v), hrac: this.rezim === 'online' && !q.d.nar ? id : 0, cislo: q.d.vlak, sm: q.d.v < -0.1 ? -1 : 1 }); if (t) { t.cesta = new Map((q.d.c || []).map((c) => [c[0], c[1] * (q.d.cs || 1)])); o.push(t); } } return o; }
  /** odchod zo stanice ešte nie je povolený */
  zakaz() { const c = this.cp, p = c && c.body[c.i - 1]; if (c && this.praca.drzi(c)) return true; if (c && c.zav) return !!(p && c.i > 1 && p.zast && !p.povol && !c.hotovo && this.h.S.stopped === p.st); return !!(p && c.gvd && !c.hotovo && !p.povol && this.h.S.stopped === p.st); }
  async sync() {
    if (this.bezi) return; this.bezi = true; this.tS = performance.now(); const ja = this.rezim === 'dispecer' || (!this.ukaz && this.rezim !== 'online') ? null : this.poloha(), von = this.von; this.von = [];
    try {
      const pos = () => fetch(this.cfg.sync, { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json', 'X-WP-Nonce': this.cfg.nonce }, body: JSON.stringify({ rezim: this.rezim === 'dispecer' ? 'dispecer' : ja ? this.rezim : 'mapa', ja, vez: ja ? null : this.h.kam ? this.h.kam().stav() : null, od: this.od, poslat: von, ...(this.rezim === 'dispecer' && this.plan.otvoreny && !this.plan.ma ? { st: this.vStan } : {}), zv: this.graf ? this.graf.zv : -1, zt: this.h.spojenie && this.h.spojenie() && this.h.spojenie().chceListok() ? 1 : 0 }) });
      let r = await pos(); if (r.status === 403 || r.status === 401) { const n = await fetch(this.cfg.nonceUrl, { credentials: 'same-origin' }).then((q) => q.text()); if (!/^[a-f0-9]{8,12}$/.test(n)) throw new Error('odhlásený'); this.cfg.nonce = n; r = await pos(); }
      if (!r.ok) throw new Error('HTTP ' + r.status); const j = await r.json(), t = performance.now(); this.od = j.od; this.chyba = ''; this.tOk = t; const spolD = j.spol; this.dispecer = j.dispecer; this.vyp = j.vyp; this.hraci = j.hraci.filter((q) => !(this.odtH && this.odtH.id === q.id && t - this.odtH.t < 30000)).map((q) => this.zlucZive({ ...q, t, dvT: t - q.vek * 1000 /* kedy odišiel zoznam dverí */ })); if (j.zt !== undefined && this.h.spojenie()) this.h.spojenie().novyListok(j.zt); this.vezu = (j.vez || []).filter((q) => q.id !== this.cfg.id).map((q) => ({ ...q, t, d: { pes: q.pes } })); this.strazPor(); if (this.graf && j.zasahy) this.graf.zasahy(j.zasahy); if (this.h.kanon) for (const q of j.hraci) if (q.ka) this.h.kanon().zoServera(q.id, q.ka); if (j.nic) { this.h.ai.nic.zoServera(j.nic); this.h.ai.h.nicMoj(j.nic.moj); } if (this.graf && j.havarie) this.noveHavarie(j.havarie); if (j.vozne) this.vozne = j.vozne; this.gvdZam = !!j.gvdzam; if (j.stan) this.stan = new Set(j.stan); if (this.graf && j.odt && JSON.stringify(j.odt) !== JSON.stringify(this.odtS)) { const bolo = this.odtS; this.odtS = j.odt; if (bolo) for (const [id, cas] of j.odt) if (cas > Date.now() && !bolo.some((q) => q[0] === id)) { const T = this.graf.vlak(id), p = T && this.graf.poloha(T); if (p) this.stiahnuty(id, T.Z[p.i].st); } this.graf.odt = j.odt; this.graf.zmena = true; } for (const m of j.spravy) this.sprava(m);
      this.h.spol.stav(spolD); if (j.rv) this.h.rv(j.rv); if (this.rezim === 'dispecer' && (!j.dispecer || j.dispecer.id !== this.cfg.id)) { this.rezim = 'volne'; this.naPult(); this.h.toast(j.dispecer ? 'Premávku teraz riadi ' + this.h.esc(j.dispecer.meno) + '.' : 'Riadenie premávky máš zamknuté. ' + ((this.h.riadZam && this.h.riadZam()) || 'Skús to znova.')); if (!this.map.hidden) this.prepni(false); }
    } catch (e) { this.von = von.concat(this.von).slice(-5); this.chyba = e.message === 'odhlásený' ? 'Prihlásenie vypršalo, obnov stránku.' : 'Spojenie so serverom vypadlo, skúšam znova.'; }
    this.bezi = false; this.zoznam(); this.kresli();
  }
  async api(b) { const pos = () => fetch(this.cfg.misia, { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json', 'X-WP-Nonce': this.cfg.nonce }, body: JSON.stringify(b) }); let r = await pos(); if (r.status === 403) { const n = await fetch(this.cfg.nonceUrl, { credentials: 'same-origin' }).then((q) => q.text()); if (/^[a-f0-9]{8,12}$/.test(n)) { this.cfg.nonce = n; r = await pos(); } } const j = await r.json(); if (!r.ok) throw Object.assign(new Error(j.message || 'HTTP ' + r.status), { status: r.status }); if (j.profil) { this.cfg.profil = j.profil; this.h.profil(); } return j; }
  koniec() { try { navigator.sendBeacon(this.cfg.sync + (this.cfg.sync.includes('?') ? '&' : '?') + '_wpnonce=' + this.cfg.nonce, new Blob(['{"koniec":1}'], { type: 'application/json' })); } catch (e) { /* staršie prehliadače */ } }
  /** hráč vlak opustil sám: server naňho nečaká */
  opustil() { fetch(this.cfg.sync, { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json', 'X-WP-Nonce': this.cfg.nonce }, body: '{"koniec":1,"opustil":1}' }).catch(() => {}); }
  /** vlak id končí v stanici st, lebo ho výpravca alebo správca stiahol: kto sa v ňom vezie alebo ho pozerá, dozvie sa to vopred */
  stiahnuty(id, st) { const vez = this.h.vezie && this.h.vezie() === id, T = this.graf && this.graf.vlak(id); if (!T || (!vez && this.h.S.gvd !== id)) return; this.h.toast(`Vlak <b>${this.h.esc(T.cislo)}</b> sťahujú z trate, končí v stanici <b>${this.h.esc(this.meno(st))}</b>.${vez ? ' Vystúp tam, klávesom O.' : ''}`, 'bad'); this.h.snd.beep(620, 0.2); }
  posli(m) { this.von.push(m); if (performance.now() - this.tS > 700) this.sync(); }
  /** niečo sa zmenilo, poslať skôr než pri ďalšej pravidelnej otázke */
  skor() { const t = performance.now(); if (t - this.tS > 700) this.tS = Math.min(this.tS, t - 2900); else this.tS = Math.min(this.tS, t - 2300); }
  // ---------------------------------------------------------------- živé polohy cez server premávky, zoznam hráčov s menami dáva web
  zlucZive(q) { const z = this.zivo.get(q.id); if (!z || this.vek(z) > this.vek(q)) return q; return { ...q, d: { ...q.d, ...z.d }, vek: z.vek, t: z.t }; }
  zivePolohy(H) {
    const t = performance.now(); for (const m of H) { const q = this.hraci.find((x) => x.id === m.i); if (!m.d) { if (q) Object.assign(q.d, { x: m.x, y: m.y, a: m.a }); this.zivo.delete(m.i); continue; }
      let z = this.zivo.get(m.i); if (!z) { if (!m.cele) continue; this.zivo.set(m.i, z = {}); } z.d = m.cele ? m.d : { ...z.d, ...m.d }; z.vek = m.o / 1000 + 0.05; z.t = t; if (q) { Object.assign(q.d, z.d); q.vek = z.vek; q.t = t; } else if (!(this.odtH && this.odtH.id === m.i) && t - this.tS > 1000) this.sync(); }
  }
  /** server hlási zmenu vozňov alebo nehody: nečakať na ďalšiu pravidelnú otázku; rozptyl, aby sa web nepýtali všetci naraz */
  obnovHned() { const { S } = this.h; if (this.tOb || (this.map.hidden && !S.sleduj && !(S.run && (this.ukaz || this.rezim === 'online')))) return; this.tOb = setTimeout(() => { this.tOb = 0; this.sync(); }, 100 + Math.random() * 500); }
  /** pošle vlastnú polohu 4-krát za sekundu, stojaci vlak raz za 2 sekundy; koľaje len keď sa zmenia */
  posliZivo(now) {
    const s = this.h.spojenie && this.h.spojenie(); if (!s || !s.prihl || now - (this.tP || 0) < 240) return; const ja = this.rezim === 'dispecer' || (!this.ukaz && this.rezim !== 'online') ? null : this.poloha(), n = this.h.net, c = this.h.center;
    if (!ja) { if (this.bolZivo) { this.bolZivo = 0; s.posli({ k: 'stoj' }); } if (now - (this.tP || 0) < 2000) return; this.tP = now; s.posli({ k: 'kde', x: +(n.raw.lon + c.x / n.raw.kx).toFixed(5), y: +(n.raw.lat - c.z / n.raw.ky).toFixed(5) }); return; }
    const { P, c: vp, cs, voz, nl, nk, ns, rus, ciel, pl, vlak, misia, gvd, zav, pes, neh, dv, rad, ...d } = ja, kol = JSON.stringify([P, vp, cs, voz]), cele = s.cele || !this.bolZivo || kol !== this.kolZ, k = JSON.stringify(d); void pes; void neh; void dv; void rad; void nl; void nk; void ns; void rus; void ciel; void pl; void vlak; void misia; void gvd; void zav; if (!cele && k === this.polZ && now - this.tP < 2000) return; this.tP = now;
    if (s.posli({ k: 'ja', cele: cele ? 1 : 0, d: cele ? { ...d, P, c: vp, cs, voz } : d })) { this.bolZivo = 1; this.kolZ = kol; this.polZ = k; s.cele = 0; }
  }
  vek(q) { return q.vek + (performance.now() - q.t) / 1000; }

  // ---------------------------------------------------------------- každý snímok
  update(dt) {
    if (this.slPr && !this.h.S.sleduj) this.slKoniec(); const { S, center } = this.h, now = performance.now(), treba = !this.map.hidden || S.sleduj || S.pohlad || (S.run && (S.cest || this.ukaz || this.rezim === 'online')); if (treba && now - this.tS > (this.chyba ? 8000 : this.von.length ? 700 : this.rychlo ? 1800 : 3000)) this.sync();
    if (treba || this.bolZivo) this.posliZivo(now); this.kol.krok(now); if (this.graf && now - (this.tZi || 0) > 3000) { this.tZi = now; this.zive(); }
    if (this.cp && S.run && !S.sleduj && !S.havaria) { if (this.cp.zav) this.zavodKrok(dt); else this.poriadokBezi(); } else if (this.cielM) this.prisielPoMisiu(); if (!this.map.hidden && this.graf && now - (this.tK || 0) > 400) { this.tK = now; this.kresli(); if (now - (this.tZ || 0) > 2500) { this.tZ = now; this.zoznam(); } }
    // vlaky ostatných hráčov v okolí
    const blizko = new Set(); if (S.run || S.pohlad || !this.map.hidden) for (const q of this.hraci) { if (q.id === this.cfg.id || (S.sleduj && q.id === S.sleduj) || this.vek(q) > 20) continue; const x = this.h.net.X(q.d.x * 1e7), z = this.h.net.Z(q.d.y * 1e7); if (Math.hypot(x - center.x, z - center.z) > 7000 || blizko.size >= 6) continue; blizko.add(q.id); this.duch(q, dt); }
    for (const [id, g] of this.duchovia) if (!blizko.has(id)) { g.zrus(); this.duchovia.delete(id); }
  }
  duch(q, dt) {
    let g = this.duchovia.get(q.id); const vz = Array.isArray(q.d.vz) ? null : q.d.vz, kl = (q.d.rus || '350') + ':' + q.d.voz.join() + JSON.stringify(vz || ''); if (g && (g.kl !== kl || g.gen !== this.h.net.gen)) { if (g.gen === this.h.net.gen && !q.d.voz.length && g.L.body.visible) this.h.zanechane(g.V, q.id); g.zrus(); g = null; }
    if (!g) { const N = Object.create(this.h.net); N.state = new Map(); const V = new Vlak(this.h.scene, N), L = this.h.lokoNova(q.fa, q.d.rus || '350', vz); V.spolu = true; V.skiny = vz; V.set(q.d.voz, L.spec); V.telo = L.body; V.det = this.h.vlak.det; V.detail(V.det); g = { kl, fa: JSON.stringify(q.fa), gen: this.h.net.gen, N, V, L, w: 0, dist: 0, zrus: () => { if (g.pr) g.pr.zrus(); if (L.halo) bezHala(L.halo); V.set([], this.h.spec()); this.h.scene.remove(L.body, L.head, ...L.bogies); } }; this.h.scene.add(L.body, L.head, ...L.bogies); this.duchovia.set(q.id, g); }
    if (q.gr !== g.gr) { if (g.gr !== undefined || q.gr) { if (g.gr !== undefined) this.h.obnovVzhlad([q.d.rus, ...q.d.voz, ...Object.values(vz || {})]); } g.gr = q.gr || 0; }
    const fa = JSON.stringify(q.fa); if (fa !== g.fa) { g.fa = fa; this.h.natri(g.L, q.fa); } this.h.stopy.cudzie(g.L, q.d.pk || 0);
    const v = sleduj(g.V, g.N, q.d, this.vek(q), dt), ok = g.ok = v !== null; g.L.body.visible = g.L.head.visible = ok; g.L.bogies.forEach((b) => { b.visible = ok; }); g.V.voz.forEach((w) => { w.G.visible = ok; w.B.forEach((b) => { b.visible = ok; }); }); if (!ok) { if (g.pr) { g.pr.zrus(); g.pr = null; } return; }
    g.dist += Math.abs(v) * dt; g.w += v * dt / this.h.spec().wheel; this.h.polozLoko(g.L, g.V, q.d.f, g.w); g.V.pose(g.dist, g.w, v); { const w = g.V.riadiaci; hybStieracmi(g.L, dt, w && v < 0 ? 0 : DAZD.value, v < 0); if (w) hybStieracmi(w, dt, v < 0 ? DAZD.value : 0); } cudzia(g, this, g.V, g.N, q.d, v, dt); g.V.blizko(this.h.cam);
  }

  // ---------------------------------------------------------------- sledovanie hráča
  async sledujHraca(id) {
    const q = this.hraci.find((x) => x.id === id); if (!q) return this.h.toast('Tento hráč už nehrá.'); if (id === this.cfg.id) return; this.zavri(); this.h.toast('Pripájam sa k vlaku hráča <b>' + this.h.esc(q.meno) + '</b>…');
    await this.h.sledujStart(id, this.naj(q.d.x, q.d.y), q);
  }
  /** najbližšia stanica k miestu */
  naj(x, y) { const X = x * 1e7, Y = y * 1e7; let k = 0, m = 1e18; this.st.forEach((s, i) => { const d = Math.hypot((s.lon - X) * 0.66, s.lat - Y); if (d < m) { m = d; k = i; } }); return k; }
  /** hráč pozerá vlak z grafikonu, ktorý vedie automatika; keď ho vedie hráč, pozerá hráča */
  async sledujVlak(id) {
    if (this.pripaja) return; const e = this.h.esc, S = this.h.S, H = this.hraci.find((x) => x.d.gvd === id && this.vek(x) < 25); if (H) return this.sledujHraca(H.id); if (S.havaria) return this.h.toast('Najprv dokonči haváriu.', 'bad'); if (this.cp && this.cp.zav) return this.h.toast('Najprv dokonči preteky.', 'bad');
    const T = this.graf && this.graf.vlak(id), p = T && this.graf.poloha(T); if (!p) return this.h.toast('Vlak už skončil jazdu, vyber iný.', 'bad'); if (!this.h.ai.trate) return this.h.toast('Trate sa ešte načítavajú, skús to o chvíľu.', 'bad');
    this.pripaja = 1; this.zavri(); this.h.toast('Pripájam sa k vlaku <b>' + e(T.cislo) + '</b>…'); try { const { rus, voz } = this.h.ai.zlozenie(T); this.bez = 0; S.gvd = id; await this.h.sledujStart('gvd', this.naj(p.x, p.y), { meno: T.cislo, d: { x: p.x, y: p.y, rus, voz } }); } finally { this.pripaja = 0; }
  }
  /** server si pred pozeraním zapíše, že hráčov online vlak naňho čaká v stanici; medzitým sa nič iné neposiela */
  async odist() { for (let i = 0; i < 30 && this.bezi; i++) await new Promise((r) => setTimeout(r, 100)); this.bezi = true; try { await fetch(this.cfg.sync, { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json', 'X-WP-Nonce': this.cfg.nonce }, body: '{"koniec":1}' }); } catch (e) { /* bez spojenia si odchod všimne server sám */ } this.bezi = false; }
  /** panel pri pozeraní cudzieho vlaku; tlačidlo sa neprekresľuje, aby sa dalo stlačiť */
  slPanel(a, b, c) {
    let P = this.slP; if (!P || !P.isConnected) { this.panel.innerHTML = '<b></b><span></span><span></span><button type="button"></button><small></small>'; P = this.slP = this.panel.firstChild; this.panel.querySelector('button').onclick = () => { const v = this.h.vezieT(); if (v) v.f(); else this.h.sledujKoniec(); }; }
    const o = this.h.sledujMoj(), vz = this.h.vezieT(), T = [a, b, c, vz ? vz.t : o ? 'Vrátiť sa k svojmu vlaku' : 'Skončiť pozeranie', o && o.do !== undefined ? (o.do > 0 ? `Tvoj vlak čaká v stanici ešte ${Math.floor(o.do / 60)}:${String(o.do % 60).padStart(2, '0')}` : 'Tvoj vlak už prevzala automatika.') : '']; [...this.panel.children].forEach((x, i) => { if (x.textContent !== T[i]) x.textContent = T[i]; });
  }
  gvdKrok(dt) {
    const { S, net } = this.h, V = this.h.vlak, G = this.graf, T = G && G.vlak(S.gvd), r = T && this.h.ai.pozerany(T, V, G); if (!r) return this.h.sledujKoniec('Vlak skončil jazdu.'); if (this.zabrate().has(S.gvd)) return this.h.sledujKoniec('Vlak prevzal hráč.');
    const { p, d } = r, v = d && sleduj(V, net, d, 0, dt), m = G.meska(T, p.i), s = this.meno(T.Z[p.i].st); this.slPanel(T.cislo + (T.nazov ? ' ' + T.nazov : ''), T.z + ' › ' + T.ciel, p.havaria ? 'Havaroval' : (p.stoji ? 'Stojí v stanici ' + s : Math.round(Math.abs(p.v) * 3.6) + ' km/h, ide do stanice ' + s) + (m > 0 ? ', mešká ' + m + ' min' : ''));
    if (!d || v === null) { if ((this.bez = (this.bez || 0) + dt) > 3) { this.bez = -5; this.h.sledujTrat(p.x, p.y); } return; } this.bez = 0; S.flip = 1; S.v = p.v; /* rýchlosť podľa poriadku, v obsahuje aj dobiehanie po sekaní */ S.rev = 1; S.dist += Math.abs(v) * dt; S.wheel = (S.wheel || 0) + v * dt / this.h.spec().wheel; this.h.locs();
  }
  slKoniec() { if (this.slPr && this.slPr.pr) this.slPr.pr.zrus(); this.slPr = null; }
  sledujKrok(dt) {
    if (this.h.S.sleduj === 'gvd') return this.gvdKrok(dt);
    const { S, net } = this.h, V = this.h.vlak, q = this.hraci.find((x) => x.id === S.sleduj); if (!q || this.vek(q) > 20) { this.bez = (this.bez || 0) + dt; if (this.bez > 6) { this.bez = 0; this.h.sledujKoniec('Hráč skončil jazdu.'); } return; } this.bez = 0;
    if (V.voz.map((v) => v.t.m.id).join() !== q.d.voz.join()) { if (!q.d.voz.length && V.loc) this.h.zanechane(V, q.id); V.set(q.d.voz, this.h.spec()); V.ids = null; V.loc = false; } if (this.slPr && this.slPr.id !== q.id) this.slKoniec(); const v = sleduj(V, net, q.d, this.vek(q), dt); if (v === null) return; S.flip = q.d.f; S.v = v * S.flip; S.rev = 1; S.dist += Math.abs(v) * dt; S.wheel = (S.wheel || 0) + S.v * dt / this.h.spec().wheel; this.h.locs(); cudzia(this.slPr || (this.slPr = { id: q.id, gen: net.gen }), this, V, net, q.d, v, dt, 1); this.slPanel(q.meno, `${q.d.vlak} · ${Math.round(Math.abs(q.d.v) * 3.6)} km/h`, q.d.st >= 0 ? 'ide k stanici ' + this.meno(q.d.st) : '');
  }

  // ---------------------------------------------------------------- cestovný poriadok
  uzolVpredu() { const { net, S, celo } = this.h, L = celo(1).l; if (S.stopped >= 0) { for (const o of net.onEdge.get(L.e) || []) if (o.st === S.stopped) return { st: o.st, k: this.uzol(L.e, o.s, L.d, o.st), d: 0 }; } for (const p of net.ahead(L, 1, 30000)) { let b = null; for (const o of net.onEdge.get(p.e) || []) { const d = p.d0 + (o.s - p.from) * p.sign; if (d > 0 && d >= p.d0 - 1 && (!b || d < b.d)) b = { st: o.st, k: this.uzol(p.e, o.s, p.sign, o.st), d }; } if (b) return b; } return null; }
  /** smer v grafe staníc: 1 = východ (alebo juh) */
  uzol(e, s, dir, st) { const p = this.h.net.at(e, s), x = p.tx * dir, z = p.tz * dir; return st * 2 + ((Math.abs(x) > 0.15 ? x : -z) > 0 ? 1 : 0); }
  start(cp, dalej) { this.pan = null; this.cp = cp; this.rezim = 'online'; this.ukaz = 1; if (dalej) { if (!cp.hotovo && cp.i >= cp.body.length) cp.i = cp.body.length - 1; /* cieľ sa nedá vynechať */ this.od2 = 0; this.panel.hidden = false; this.cpPanel(); this.sync(); return; } cp.i = 1; this.cestaDo = null; this.od2 = 0; this.panel.hidden = false; if (cp.zav) this.radio('Výpravca', 'Preteky na čas. Hodiny sa spustia, keď sa vlak pohne. Trať je voľná, šťastnú cestu.'); else this.radio(this.dispecer ? this.dispecer.meno : 'Výpravca', `Vlak ${cp.cislo} do stanice ${this.meno(cp.ciel)}, cesta je postavená, odchod o ${hm(cp.body[0].od)}.`); this.sync(); }
  /** vlastný vlak bez misie: tá istá premávka, hráči aj výpravca ako pri misii */
  volny() { this.cp = null; this.rezim = 'online'; this.ukaz = 1; this.panel.hidden = true; this.sync(); }
  /** misia sa skončila, ale hráč ide tým istým vlakom ďalej: ostáva online, inak by ho server nevidel a vlak by sa nedal zamknúť */
  bezMisie() { const { S } = this.h; this.h.radio.ticho('misia'); this.stop(); S.online = false; if (S.run && S.plne && !S.havaria) this.volny(); }
  /** náročná misia: spúšťanie rušňa trvalo s sekúnd; čas po plánovanom odchode nie je meškanie */
  async nastartovane(s) {
    const c = this.cp; if (!c || !c.misia || c.misia.st) return; c.misia.st = 1; let ms = Math.round(Math.min(s, START_NAJ) * 1000); ms = Math.min(ms, Date.now() - (c.body[0].od + (c.gvd ? c.cakal || 0 : 0))); if (ms < 1000) return;
    if (c.gvd) c.cakal = Math.min(36e5, (c.cakal || 0) + ms); else { try { ms = (await this.api({ akcia: 'nastartovane', id: c.misia.id, ms })).ms; } catch (e) { return; } c.body.forEach((b, i) => { if (i) b.pr += ms; b.od += ms; }); } this.cpPanel();
  }
  stop() { this.cp = null; this.praca.skry(); if (this.h.S.run) (this.praca.nk.uloha = null, this.praca.nk.caka = 0); /* stroj odíde sám */ else this.praca.nk.zrus(1); this.praca.ns.zrus(); if (this.rezim === 'online') this.rezim = 'volne'; this.panel.hidden = !this.h.S.sleduj; }
  /** splnená misia: server overí polohu a pripíše odmenu */
  /** kto tovar naloží v stanici z a vyloží v stanici c */
  kde(co, z, c) { return kde(co, z === null ? '' : this.meno(z), this.meno(c)); }
  async dokonci() {
    const c = this.cp, m = c && c.misia; if (!m || m.koniec) return; if (this.h.udalCaka(c.ciel)) { c.caka = 1; return; } // úloha v cieľovej stanici sa najprv dorieši
    m.koniec = 1; const e = this.h.esc; let r = null, chyba = ''; for (let i = 0; i < 3 && !r; i++) { try { await this.sync(); if (c.gvd) await this.zastavka(c.body.length - 1).catch(() => {}); r = await this.api({ akcia: 'hotovo', id: m.id, ...krokyNic(m.kroky), ...(this.h.farma ? this.h.farma().telo(m) : {}), ...this.nocApi(), vynechane: c.vyn || 0, prace: this.praca.preServer(c), ludia: c.ludia ? c.ludia.spolu : 0, rychlost: c.ryc || 0, hod: this.h.hodnotenie.telo(c), zastavok: Math.max(1, c.body.filter((b) => b.zast !== false).length - 1), cak: Math.round((c.cakal || 0) / 1000), kriz: Math.round((c.kriz || 0) / 1000), nakl: Math.round((c.nakl || 0) / 1000) }); } catch (x) { chyba = x.message; await new Promise((q) => setTimeout(q, 2500)); } }
    if (r && r.farma) farmaZmena(r.farma, this.h.farma && this.h.farma().h.krajina); if (r && m.vl) { splnena(m.vl); this.h.misieNove(r); /* ďalšia misia z radu sa otvorí hneď */ if (this.vy) this.vy.V = null; }
    const zz = r && await this.h.zazn().hotovo(m.id, r).catch(() => false);
    const zm = r && r.zmena; if (zm) { this.cfg.zmena = zm.stav; if (zm.zas && this.graf) this.graf.zasahy(zm.zas); }
    const K = this.h.karta(); K.innerHTML = r ? `<h2>${r.nezap ? 'Misia sa nezapísala' : c.gvd ? 'Vlak je v cieli' : 'Misia splnená'}</h2><p>${e(m.nazov)}, ${r.km} km</p>${r.nezap ? this.nezapisane(r) : this.zaver(m, r, e)}${r.uz ? `<p>Za túto misiu si dnes už dostal ${suma(r.uz)}. Odmena je raz za deň, preto teraz ${r.peniaze ? 'pribudol len rozdiel' : 'nepribudlo nič'}.</p>` : ''}${krokyKoniec(r.kroky)}${this.h.partak.koniec(c)}${this.h.instruktor ? this.h.instruktor.koniec(c) : ''}<div class="odm"><b>+${suma(r.peniaze)}</b><b>+${r.xp} XP</b></div>${hodHtml(r.hod)}${skuskaHtml(r.skuska)}${this.zmenaHtml(zm)}${r.karci ? `<p class="nova">Karčiho misie: ${r.karci.n} zo ${r.karci.z}.${r.karci.dar ? ' Za všetky štyri máš v depe elektráreň na koľajniciach.' : ''}</p>` : ''}${r.pancier ? `<p class="nova">Po stopách pancierových vlakov: ${r.pancier.n} zo ${r.pancier.z}.${r.pancier.dar ? ' Historický parný rušeň je tvoj, máš ho v depe.' : ''}</p>` : ''}${r.vojna ? `<p class="nova">Vojenské misie s Hurbanom: ${r.vojna.n} zo ${r.vojna.z}.</p>` : ''}${farmaKarta(r, e)}${r.depo ? `<p class="nova">Tvoje depo dnes zarobilo ${suma(r.depo)}, už ich máš na účte.</p>` : ''}${r.stanice ? `<p class="nova">Tvoje podiely v staniciach včera zarobili ${suma(r.stanice)}, už ich máš na účte.</p>` : ''}${r.zlato ? `<p class="nova">Tvoj podiel v Kremnici na tomto vlaku zarobil ${suma(r.zlato)}, už ich máš na účte.</p>` : ''}${r.bana ? `<p class="nova">${[r.bana.pr ? `Zlato bolo z bane hráča, za jazdu máš navyše ${suma(r.bana.pr)}.` : '', r.bana.moje && r.bana.eur ? `Tvoja ${e(r.bana.n)} zarobila ${suma(r.bana.eur)}.` : ''].join(' ')}</p>` : ''}${r.priemysel ? `<p class="nova">${[r.priemysel.pr ? `Viezol si náklad pre podnik hráča, za jazdu máš navyše ${suma(r.priemysel.pr)}.` : '', ...r.priemysel.p.filter((p) => p[1] && p[2]).map((p) => `Tvoj podnik ${e(p[0])} zarobil ${suma(p[2])}.`)].join(' ')}</p>` : ''}${r.sypka ? `<p class="nova">${[r.sypka.pr ? `Obilie bolo zo sila hráča, za jazdu máš navyše ${suma(r.sypka.pr)}.` : '', r.sypka.moje && r.sypka.eur ? `Tvoje silo ${e(r.sypka.st)} zarobilo ${suma(r.sypka.eur)}.` : ''].join(' ')}</p>` : ''}${r.drez ? `<p class="nova">${r.drez.sam ? 'Parťák neurobil žiadnu úlohu, misia sa do dreziny neráta. Skúste ju ešte raz spolu.' : `Misie s drezinou: ${r.drez.n} z ${r.drez.z}.${r.drez.dar ? ' Drezina je odteraz vaša, máš ju v depe.' : ''}`}</p>` : ''}${r.nosnost ? `<p class="nova">Zosilnené vozne odviezli viac nákladu: ${suma(r.nosnost)} navyše, už je v odmene.</p>` : ''}${r.noc ? `<p class="nova">Nočný príplatok ${String(r.noc.n).replace('.', ',')}×: ${suma(r.noc.eur)} navyše, už je v odmene.</p>` : ''}${r.priplatok ? `<p>Príplatok za hodnosť ${r.priplatok} % je už v odmene.</p>` : ''}${r.spol ? `<p class="nova">${e(r.spol.meno)}, ${ROLE[r.spol.rola].n}, urobil ${r.spol.podiel} % práce.${!r.spol.podiel ? '' : r.spol.eur ? ` Za spoluprácu máš navyše ${suma(r.spol.eur)} a ${r.spol.xp} XP, on dostal ${suma(r.spol.jeho)}.` : ` Celú odmenu za misiu máte obaja, ${e(r.spol.meno)} má ${suma(r.spol.jeho)}.`}</p>` : ''}${(r.vyzvy || []).map((q) => `<p class="nova">Výzva splnená: ${e(q.n)}, +${suma(q.eur)} a ${q.xp} XP</p>`).join('')}${(r.opravnenia || []).map((q) => `<p class="nova">Nové oprávnenie: ${e(q)}</p>`).join('')}${c.gvd ? `<p>Body za jazdu podľa rozpisu: <b>${c.bodov || 0}</b>, bočné misie: ${c.bocnych || 0}.</p>` : ''}<p>${bezCasu(m) ? 'Misia bola bez časového limitu.' : r.nacas ? 'Príchod načas, bonus 20 %.' : 'Meškanie ' + r.mes + ' min.'}${r.vynechane ? ' Vynechané zastávky: ' + r.vynechane + '.' : ''}${r.rychlost ? ' Prekročená rýchlosť: ' + r.rychlost + '×.' : ''}</p>${r.bonus ? `<p>${r.prace ? 'Hotové práce na trati: <b>' + r.prace + '</b>' : 'Prepravených cestujúcich: <b>' + r.ludia + '</b>'}, príplatok ${suma(r.bonus)}.</p>` : ''}${r.nova ? `<p class="nova">Nová úroveň ${r.profil.uroven}</p>` : ''}${r.noveOdznaky.length ? `<p class="nova">Nový odznak: ${r.noveOdznaky.map((q) => e(ODZNAKY[q] || q)).join(', ')}</p>` : ''}${profilHtml(r.profil, this.cfg.meno, e)}<div class="go">${zm && !zm.koniec ? '<button class="main" data-zm>Ďalší vlak zmeny</button>' : ''}<button${zm && !zm.koniec ? '' : ' class="main"'} data-n>Ďalšia misia pre tento vlak</button><button data-d>Vystúpiť a vybrať inú misiu</button><button data-z>Voľná jazda s týmto vlakom</button>${zz ? '<button data-zz>Pozrieť jazdu</button>' : ''}</div>` : `<h2>Si v cieli</h2><p>Odmena sa nepripísala: ${e(chyba)}</p><div class="go"><button class="main" data-n>Ďalšia misia pre tento vlak</button><button data-d>Vystúpiť a vybrať inú misiu</button><button data-z>Voľná jazda s týmto vlakom</button></div>`;
    this.poMisii(K, c.ciel); K.querySelector('[data-n]').onclick = () => this.dalsia(K, c.ciel); { const b = K.querySelector('[data-zz]'); if (b) b.onclick = () => { K.parentNode.hidden = true; this.h.zazn().otvor(m.id); }; } { const b = K.querySelector('[data-zm]'); if (b) b.onclick = async () => { b.disabled = true; try { await this.zmenaDalej(); } catch (x) { b.disabled = false; this.h.toast(e(x.message), 'bad'); } }; }
  }
  /** misia pre dvoch bez práce pomocníka: čo chýbalo a čo urobiť */
  nezapisane(r) {
    const s = r.nezap.rola === 'strelec', kto = s ? 'strelec' : 'vozmajster', K = s ? 'Strelec' : 'Vozmajster';
    return `<p class="nova"><b>${r.nezap.preco === 2 ? `V cieli už s tebou nebol ${kto}` : `${K} neurobil ani jednu úlohu`}, preto sa misia nezapísala.</b> Môžete ju ísť hneď znova. Stačí, aby ${kto} aspoň v jednej stanici ${s ? 'trafil všetky ciele' : 'dokončil svoju prácu'}, keď vlak zastaví.</p>`;
  }
  /** záver príbehu: iný, keď hráč nesplnil všetky kroky */
  zaver(m, r, e) { const t = (r.kroky && r.kroky[0] < r.kroky[1] && m.zz) || m.z; return t ? `<p>${e(t)}</p>` : ''; }
  meskanie() { if (this.cp.zav || bezCasu(this.cp.misia)) return 0; const b = this.cp.body[limitMisie(this.cp.misia) ? this.cp.body.length - 1 : Math.min(this.cp.i, this.cp.body.length - 1)], p = this.cp.body[this.cp.i - 1]; const m = (this.h.S.stopped === (p && p.st) && this.h.S.v === 0 && !limitMisie(this.cp.misia) ? Date.now() - p.od : Date.now() - b.pr) - (this.cp.cakal || 0) - (this.cp.kriz || 0) - (this.cp.nakl || 0); return m > 0 ? Math.round(m / 60000) : 0; }
  /** jeden pokyn, čo má hráč urobiť práve teraz (src/navod.js) */
  navodHtml() { const n = navodMisie(this, dotyk), e = this.h.esc, k = this.h.klText || ((x) => x); return n ? `<div class="boc nvd${n.zle ? ' zle' : ''}"><b>Teraz</b><span class="teraz">${k(e(n.t))}</span>${n.p ? `<small>${k(e(n.p))}</small>` : ''}</div>` : ''; }
  navodKresli() { const t = performance.now(); if (t - (this.tNv || 0) < 300) return; this.tNv = t; const E = this.panel.querySelector('[data-nv]'); if (!E) return; const H = this.navodHtml(); if (H !== E.h0) { E.h0 = H; E.innerHTML = H; } }
  poriadokBezi() {
    const c = this.cp, { S, net, center } = this.h, now = Date.now(); this.praca.krok(c); if (this.cp !== c) return; this.navodKresli(); if (c.caka && !this.h.udalCaka(c.ciel)) { c.caka = 0; this.dokonci(); return; } this.tP = (this.tP || 0) + 1; if (S.over >= 8) { if (!this.ov) c.ryc = (c.ryc || 0) + 1; this.ov = 1; } else if (!S.over) this.ov = 0; if (this.tP % 20) return; const b = c.body[c.i];
    if (b) { const s = this.st[b.st], d = Math.hypot(s.x - center.x, s.z - center.z), posl = c.i === c.body.length - 1, pb = c.body[c.i - 1], okr = pb && b.d > pb.d ? Math.min(1200, Math.max(400, (b.d - pb.d) * 0.4)) : 1200; /* cieľ sa ráta aj kúsok pred stanicou, no nie z predchádzajúcej zastávky */ if (S.v === 0 && S.run && (c.ludia || c.tony) && this.h.odpojene() && (S.stopped === b.st || (posl && d < okr))) { if (this.odp !== c.i) { this.odp = c.i; this.radio('Výpravca', `Vlak ${c.cislo}, prišli ste bez vozňov. Zastávka sa počíta až s celou súpravou.`); } } else if (S.v === 0 && S.run && (S.stopped === b.st || (posl && d < okr))) { S.stopped = b.st; b.stav = 'stoji'; b.skut = now; if (b.zast !== false) this.h.hodnotenie.zastal(c, s, b.st); c.i++; c.pris = now; this.praca.zastavka(c, c.i - 1); if (c.gvd && b.gi !== undefined && c.i < c.body.length) this.zastavka(c.i - 1).catch((x) => this.h.toast(this.h.esc(x.message), 'bad')); const kon = c.i >= c.body.length, m = Math.round((now - b.pr) / 60000); this.radio(this.dispecer ? this.dispecer.meno : 'Výpravca', kon ? `Vlak ${c.cislo}, ste v cieľovej stanici ${s.name}${m > 1 ? ', meškanie ' + m + ' min' : ', príchod načas'}. Ďakujem za jazdu.` : `Vlak ${c.cislo}, stojíte v stanici ${s.name}. Odchod o ${hm(b.od)}.${b.uvrat ? ' Vlak tu mení smer, prejdite na druhé stanovište pešo, alebo rušňom obíďte súpravu po vedľajšej koľaji.' : ''}`); if (kon) { c.hotovo = 1; if (this.praca.zostava(c)) { this.radio('Výpravca', `Vlak ${c.cislo}, začína sa vykládka. Počkajte v stanici.`); this.cpPanel(); } else this.dokonci(); } }
      else if (posl) { if (d >= 1200 && this.minS === b.st && this.minD < 400 && !c.preslo) { c.preslo = 1; this.radio('Výpravca', `Vlak ${c.cislo}, prešli ste cieľovú stanicu ${s.name}. Zastavte a vráťte sa: kláves R mení smer jazdy.`); } if (this.minS !== b.st) { this.minS = b.st; this.minD = d; } else this.minD = Math.min(this.minD ?? d, d); }
      else if (this.minD !== undefined && this.minS === b.st && d > this.minD + 180 && d > 420 && this.minD < 260) { b.stav = b.zast ? 'vynechana' : 'presiel'; c.i++; this.minD = undefined; if (b.zast) { c.vyn = (c.vyn || 0) + 1; c.vynT = now; } if (b.zast) this.radio('Výpravca', `Vlak ${c.cislo}, prešli ste stanicu ${s.name} bez zastavenia.`); } else if (this.minS !== b.st) { this.minS = b.st; this.minD = d; } else this.minD = Math.min(this.minD ?? d, d); }
    const p = c.body[c.i - 1]; if (c.gvd && p && !p.povol && !c.hotovo && p.gi !== undefined) { // križovanie a obsadená trať: odchod povolí automatika
      const T = this.graf.vlak(c.gvd), z = T && T.S && T.S[p.gi], od0 = p.od0 || (p.od0 = p.od); if (S.stopped === p.st && z && z.cak && z.od > now + 16000) { if (p.cak !== z.cak) { p.cak = z.cak; this.radio(this.dispecer ? this.dispecer.meno : 'Výpravca', `Vlak ${c.cislo}, čakajte v stanici ${this.meno(p.st)}, ${z.cak === 'havária na trati' ? 'na trati je havária' : 'cestu má vlak ' + z.cak}. Odchod približne o ${hm(z.od)}.`); } p.od = Math.max(od0, z.od); } else if (p.cak && S.stopped === p.st) { p.od = Math.max(od0, now); }
      if (S.stopped !== p.st && Math.abs(S.v) > 0.8 && !c.bezpov) { c.bezpov = now; p.povol = 1; this.radio('Výpravca', `Vlak ${c.cislo}, odišli ste bez povolenia! Zastavte.`); }
    }
    if (p && !p.povol && S.v === 0 && S.stopped === p.st && !c.hotovo && now >= p.od && !this.praca.drzi(c) && !this.h.partak.drzi() && this.h.spol.smie(p.st, now) && !(this.kol.stoji() && (p.cak = p.cak || (this.kol.blok.vlak || this.kol.kto(this.kol.blok.kto))))) { p.povol = 1; if (this.h.spol.cak) { c.cakal = Math.min(36e5, (c.cakal || 0) + now - this.h.spol.cak); this.h.spol.odisiel(); } if (p.cak) c.cakal = Math.min(36e5, (c.cakal || 0) + Math.max(0, now - Math.max(p.od0 || p.od, c.pris || 0))); this.radio(this.h.spol.vediem && this.h.spol.ok === p.st ? this.h.spol.d.meno : this.dispecer ? this.dispecer.meno : 'Výpravca', `Vlak ${c.cislo}, odchod zo stanice ${this.meno(p.st)} povolený.`); }
    if (c.gvd && !c.hotovo) this.bocne(now);
    // výhybky k ďalším staniciam sa prestavia vopred
    this.vyhybky(c, now);
  }
  vyhybky(c, now) { if (this.h.rucnaVpredu()) return; if (now - (this.od2 || 0) < 2500) return; this.od2 = now; const cesta = (o = c.i) => postavCestu(this.h.net, this.h.celo(1).l, c.body.slice(o, o + 5).map((q) => q.st)); this.cestaOk = cesta() || !!this.h.I.path.open;
    // Stanica tesne za vlakom: poradie ju prejde až po 420 m, hláška o ceste a návod by dovtedy radili otočiť vlak. Rozhoduje preto cesta k staniciam za ňou, tým sa im postavia aj výhybky.
    const b = c.body[c.i], posl = c.i === c.body.length - 1, d = b ? Math.hypot(this.st[b.st].x - this.h.center.x, this.st[b.st].z - this.h.center.z) : 0;
    if (!this.cestaOk && b && this.minS === b.st && this.minD < 400 && d > this.minD + 20) {
      if (posl) this.cestaOk = !c.preslo && d < (c.zav ? 600 : 1200); // cieľ sa ešte počíta, stačí zastaviť
      else if (cesta(c.i + 1)) { this.cestaOk = true; if (b.zast === false) { c.i++; b.stav = 'presiel'; this.minD = undefined; } } // kde sa má zastaviť, tam poradie ostáva
      else if (!c.zav && b.zast !== false) this.cestaOk = d < 420; // úvrať: zastavenie sa ešte počíta, ďalej sa ide až po zmene smeru
    }
    this.cestaZle = this.cestaOk ? 0 : (this.cestaZle || 0) + 1; this.cpPanel(); }
  /** voľná jazda: stanice na ceste do cieľa, alebo null, keď tam týmto smerom nevedie */
  trasaDo(ciel) { const u = this.m && this.uzolVpredu(), c = u && cestaStanic(this.m.g, u.k, ciel); return c ? c.map((q) => q.k >> 1).slice(u.d === 0 ? 1 : 0) : null; }
  /** ohlási serveru zastavenie podľa rozpisu: body a XP podľa presnosti */
  async zastavka(k) {
    const c = this.cp, b = c && c.body[k]; if (!b || !c.misia || b.gi === undefined || b.ohl) return; b.ohl = 1; let r = null, ch = null; for (let i = 0; i < 3 && !r; i++) { try { while (this.bezi) await new Promise((q) => setTimeout(q, 150)); await this.sync(); r = await this.api({ akcia: 'zastavka', id: c.misia.id, i: b.gi, cak: Math.round(((c.cakal || 0) + (c.kriz || 0)) / 1000) }); } catch (x) { ch = x; await new Promise((q) => setTimeout(q, 2000)); } } if (!r) throw ch;
    c.bodov = (c.bodov || 0) + r.body; this.h.toast(`${this.h.esc(this.meno(b.st))}: ${r.mes > 0 ? 'meškanie ' + r.mes + ' min' : 'načas'}, <b>+${r.body} bodov, +${r.xp} XP</b>`); if (this.cp === c) this.cpPanel();
  }
  /** skutočný vlak, na ktorý sa dá prestúpiť v stanici st; a vlak, z ktorého chcú prestúpiť k hráčovi */
  ja(st) { const c = this.cp, i = c.body.findIndex((b, k) => k >= c.i - 1 && b.st === st); return { gvd: c.gvd, dalej: c.body.slice(i < 0 ? c.i : i + 1).map((b) => b.st) }; }
  pripoj(st, pr) { return this.cp ? pripojZo(this.graf, (i) => this.meno(i), st, pr, this.ja(st)) : null; }
  prestupuju(st, od) { return this.cp ? pripojDo(this.graf, (i) => this.meno(i), st, od, this.ja(st)) : null; }
  /** chorý cestujúci vo vlaku podľa poriadku: stav, správy sprievodcu a text v paneli */
  chory(q, stoji, now) {
    const { S } = this.h, dt = Math.min(2, (now - (q.chT || now)) / 1000); q.chT = now; if (stoji) { if (!q.chS) { q.chS = 1; vyber(q.ch, 1); if (q.ch.f === 'hlada') q.ch.f = 'neskoro'; q.u = `stoj aspoň ${treba(q.ch)} s, ${q.ch.f === 'lekar' ? 'lekárka je s cestujúcim na čerstvom vzduchu' : 'záchranár ošetruje cestujúceho'}`; this.cpPanel(); } return; }
    const t = krokChory(q.ch, dt, Math.abs(S.v) > 3 && (S.emerg || S.brake >= 7)); if (t) this.radio('Sprievodca', t); const u = `v stanici ${this.meno(q.st)} mu pomôžu. ${veta(q.ch)}`; if (u !== q.u) { q.u = u; this.cpPanel(); }
  }
  /** bočné misie počas jazdy */
  bocne(now) {
    if (this.h.udalost()) return;
    const c = this.cp, { S } = this.h, p = c.body[c.i - 1], stoji = S.v === 0 && p && S.stopped === p.st ? c.i - 1 : -1;
    if (c.bocna) {
      const q = c.bocna; if (q.ch) this.chory(q, stoji === q.a, now); const r = krokBocna(q, { stoji, i: c.i, now, prisiel: c.pris || now, prudko: S.emerg || (S.brake >= 8 && Math.abs(S.v) > 3), over: S.over >= 8 }); if (q.zmena) { q.zmena = 0; this.radio('Výpravca', `Vlak ${c.cislo}, naložené. Teraz ${q.u}.`); this.cpPanel(); } if (!r) return; c.bocna = null; c.bolTyp = q.typ; c.dalsia = now + 90000 + Math.random() * 120000; this.cpPanel();
      if (q.pri) this.h.partak.prestup(q.pri, q.st, r === 'ok');
      if (r === 'zle') return this.radio('Výpravca', `Vlak ${c.cislo}, bočná misia ${(BOCNE[q.typ] || { n: "" }).n} sa nepodarila. Pokračujte podľa rozpisu.`);
      (async () => { let o = null, ch = null; for (let i = 0; i < 4 && !o; i++) { await new Promise((z) => setTimeout(z, i ? 2500 : 1500)); try { o = await this.api({ akcia: 'bocna', id: c.misia.id, typ: q.typ }); } catch (x) { ch = x; } } if (!o) return this.h.toast(this.h.esc(ch.message), 'bad'); c.bocnych = (c.bocnych || 0) + 1; c.bodov = (c.bodov || 0) + o.body; this.h.toast(`Bočná misia splnená: <b>+${suma(o.peniaze)}, +${o.xp} XP, +${o.body} bodov</b>`); if (this.cp === c) this.cpPanel(); })(); return;
    }
    if (!c.dalsia) c.dalsia = Math.max(now, c.body[c.i - 1].od) + 30000 + Math.random() * 40000; if (now < c.dalsia || stoji >= 0 || Math.abs(S.v) < 5 || c.ponuka) return; const q = ponukaBocna(c, (i) => this.meno(i), hm, this.meskanie(), Math.random, (st, pr) => this.pripoj(st, pr)); c.dalsia = now + 150000; if (!q) return; const o = BOCNE[q.typ]; c.ponuka = 1; const zrus = setTimeout(() => { c.ponuka = 0; }, 60000);
    this.radio(this.dispecer ? this.dispecer.meno : 'Výpravca', `Vlak ${c.cislo}, bočná misia: ${q.t} Odmena ${suma(o.eur)} a ${o.xp} XP.`, () => { clearTimeout(zrus); c.ponuka = 0; if (this.cp !== c || c.hotovo) return; if (c.i > q.a) return this.h.toast('Táto stanica je už za tebou, misia prepadla.', 'bad'); c.bocna = q; this.cpPanel(); if (q.ch) this.radio('Sprievodca', OTAZKA[0], () => vyber(q.ch, 0), () => vyber(q.ch, 1), [OTAZKA[1], OTAZKA[2], 'Vyhláste to.', 'Zavolajte sanitku.']); }, () => { clearTimeout(zrus); c.ponuka = 0; });
  }
  // ---------------------------------------------------------------- havárie
  noveHavarie(H) {
    const G = this.graf, loc = G.hav.filter((h) => String(h.id)[0] === 'l'), old = JSON.stringify(G.hav.filter((h) => String(h.id)[0] !== 'l').map((h) => [h.id, h.stavV, h.koniec, h.prace])); const N = H.map((h) => ({ ...h, stavV: h.verdikt ? 1 : 0, hraci: (h.hraci || []).map((u) => ({ ...u, ja: u.id === this.cfg.id })) })); /* vlastný vrak sa nesmie postaviť druhý raz */ this.hav = N; G.hav = loc.filter((h) => h.koniec > Date.now()).concat(N); if (JSON.stringify(N.map((h) => [h.id, h.stavV, h.koniec, h.prace])) !== old) G.zmena = true;
    this.oznamHavarie(N);
    for (const h of N) { const u = h.hraci.find((q) => q.id === this.cfg.id); if (!u) continue; if (!this.h.S.havaria && (this.cp || h.typ === 'kanon') && this.h.S.run && this.moja !== h.id && Date.now() - h.cas < 30000) { this.moja = h.id; const b = h.hraci.find((q) => q.id !== this.cfg.id); this.h.narazil(b ? 'h' + b.id : 0, h, this.cfg.id); this.vysetri(h.id); } else if (h.id === this.moja && h.verdikt && !this.ukazana) { this.ukazana = h.id; this.verdikt(h); } }
  }
  /** rušňovodiči sa cez vysielačku dozvedia o nehode aj o otvorení trate */
  oznamHavarie(N) {
    const t = Date.now(), M = this.havM || (this.havM = new Map()), kto = 'Dispečer údržby'; for (const h of N) { const b = M.get(h.id), ziva = h.koniec > t; if (b === undefined) { M.set(h.id, ziva); if (ziva && t - h.cas < 180000 && this.h.S.run && !this.h.S.havaria && this.havM.uz) this.radio(kto, `Nehoda ${h.stanica >= 0 ? 'pri stanici ' + this.meno(h.stanica) : 'na trati'}, trať je zablokovaná a vlaky stoja. Treba servisný vlak na odstránenie nehody.`); } else if (b && !ziva) { M.set(h.id, false); const c = this.cp; if (c && !c.gvd && !c.zav && !c.hotovo) { const q = Math.max(0, h.koniec - Math.max(h.cas, c.body[0].od)); for (let i = c.i; i < c.body.length; i++) { c.body[i].pr += q; c.body[i].od += q; } this.cpPanel(); } if (this.h.S.run && !this.h.S.havaria && h.koniec > t - 60000) this.radio(kto, 'Nehoda je odpratená, trať je opäť prejazdná.'); } } M.uz = 1;
  }
  /** nahlási haváriu serveru, ten uzavrie trať a dá vec vyšetriť */
  async havaria(z) {
    this.ukazana = 0; const cp = this.cp; this.z = z = { ...z, misia: !!(cp && cp.misia) }; this.h.havKarta({ ...z, online: 1 }); let r = null, ch = ''; for (let i = 0; i < 3 && !r; i++) try { r = await this.api({ akcia: 'havaria', id: cp && cp.misia ? cp.misia.id : 0, gvd: (cp && cp.gvd) || 0, z }); } catch (x) { ch = x.message; await new Promise((q) => setTimeout(q, 1500)); }
    this.cp = null; this.panel.hidden = true; if (!r) { const v = this.h.vina(z.ja, z.iny, z.typ); return this.h.havKarta({ ...z, online: 1, ...v, trest: 'Server haváriu nezapísal: ' + ch }); } this.moja = r.id; this.vysetri(r.id);
  }
  async vysetri(id) { for (let i = 0; i < 8 && this.ukazana !== id; i++) { await new Promise((q) => setTimeout(q, i ? 4000 : 2500)); try { const r = await this.api({ akcia: 'vysetri', havaria: id }); if (r.verdikt) { this.ukazana = id; return this.verdikt(r); } } catch (x) { /* skúsi znova */ } } }
  verdikt(h) {
    const i = h.hraci.findIndex((q) => q.id === this.cfg.id), j = h.hraci[i] || {}, b = h.hraci.find((q) => q.id !== this.cfg.id) || h.ai || {}, z = this.z || { typ: h.typ, stanica: h.stanica, ja: { cislo: j.cislo, v: j.v || 0 }, iny: { cislo: b.cislo, v: b.v || 0 } }; if (h.profil) { this.cfg.profil = h.profil; this.h.profil(); }
    this.h.havKarta({ ...z, online: 1, vina: { a: !!j.vinny, b: !!b.vinny }, tr: h.trest, text: h.verdikt, podpis: h.podpis, trest: j.vinny ? 'Do tvojho profilu pribudla zavinená havária. ' + (h.trest ? trestText(h.trest) + ' ' : '') + 'Body za prejdené zastávky ti ostávajú.' : 'V profile máš zapísanú haváriu bez zavinenia, o nič neprichádzaš.' }); this.z = null;
  }
  /** vráti prevzatý vlak automatike */
  /** cheat 666: misia sa zruší, vlak ide ďalej bez odmien */
  cheat(on) { const c = on && this.cp; this.api({ akcia: 'cheat', on: on ? 1 : 0 }).catch(() => {}); if (c) { this.stop(); this.h.S.online = false; this.volny(); } return !!c; }
  /** hráč presadol do iného vlaku: jazda sa skončí, vlak z cestovného poriadku ide ďalej s automatikou */
  async uvolni() { const c = this.cp; if (!c) return; try { if (c.misia) await this.api({ akcia: 'zrusit', id: c.misia.id }); } catch (x) { /* už nebeží */ } this.bezMisie(); this.sync(); }
  async odovzdaj() { const c = this.cp; if (!c) return; if (!c.odo) { c.odo = 1; this.cpPanel(); setTimeout(() => { c.odo = 0; if (this.cp === c) this.cpPanel(); }, 5000); return; } try { await this.api({ akcia: 'zrusit', id: c.misia.id }); } catch (x) { /* už nebeží */ } this.bezMisie(); this.sync(); this.h.toast(`Vlak ${this.h.esc(c.cislo)} prevzala automatika. Získané body ti ostávajú, ďalej ideš bez misie.`); }

  cpPanel() {
    const c = this.cp, P = this.panel; if (!c) return; if (c.zav) return this.zavodPanel(); const m = this.meskanie(), e = this.h.esc, rad = c.body.map((b, i) => ({ b, i })).filter(({ b, i }) => i >= c.i - 1 && (b.zast || i === c.i)).slice(0, 5);
    P.innerHTML = `<b>${e(c.cislo)} › ${e(this.meno(c.ciel))}</b>${c.nazov ? `<span>${e(c.nazov)}</span>` : ''}${c.misia ? `<span>${c.gvd ? 'V cieli' : e(c.misia.nazov)} · ${suma(this.eurNoc(c.misia.eur, ...this.casJazdy(c)))}${this.nocText(...this.casJazdy(c))}, ${c.misia.xp} XP</span>${c.misia.dl ? `<span>Trasa ${this.dlhaText(...c.misia.dl)}</span>` : ''}` : ''}<span class="${m > 2 ? 'zle' : ''}">${c.hotovo ? 'Si v cieli' : m > 0 ? 'meškanie ' + m + ' min' : bezCasu(c.misia) ? 'bez časového limitu' : 'načas'}${c.gvd ? ' · ' + (c.bodov || 0) + ' bodov' : ''}</span><div data-nv>${this.navodHtml()}</div><div data-pr>${this.praca.html(c)}</div>${this.h.farma ? this.h.farma().html() : ''}${krokyHtml(c.misia && c.misia.kroky, e)}${c.bocna ? `<span class="boc"><b>${(BOCNE[c.bocna.typ] || { n: "" }).n}</b>${e(c.bocna.u)}</span>` : ''}<table>${rad.map(({ b, i }) => `<tr class="${i < c.i ? 'bol' : ''}"><td>${e(this.meno(b.st))}</td><td>${i < c.i ? (c.hotovo ? 'cieľ' : 'odch. ' + hm(b.od)) : b.zast ? hm(b.pr) : 'prejsť'}</td></tr>`).join('')}</table>${this.cestaOk === false ? '<em>K ďalšej stanici nevedie cesta týmto smerom.</em>' : ''}${c.gvd && !c.hotovo ? `<button data-odo>${c.odo ? 'Naozaj odovzdať?' : 'Odovzdať vlak automatike'}</button>` : ''}`; const o = P.querySelector('[data-odo]'); if (o) o.onclick = () => this.odovzdaj();
  }

  // ---------------------------------------------------------------- vysielačka
  radio(kto, text, odp, nie, T) { this.h.radio.prijmi(kto, text, odp, nie, T); }
  sprava(m) {
    if (m.typ === 'odtiahnute') { if (!this.h.S.run || this.h.S.havaria) return; const K = this.h.karta(); this.h.koniecJazdy(); this.stop(); K.innerHTML = `<h2>Tvoj vlak ${m.text === 'prevzal' ? 'prevzal iný hráč' : 'odtiahli'}</h2><p>Dlho stál bez pohybu, preto ${m.text === 'prevzal' ? `ho prevzal hráč <b>${this.h.esc(m.meno)}</b>.` : `si ho pripojil hráč <b>${this.h.esc(m.meno)}</b> a odtiahol ho z trate.`}</p><div class="go"><button class="main" data-d>Vybrať iný vlak</button></div>`; K.querySelector('[data-d]').onclick = () => this.vstup(K); return; }
    if (/^vys/.test(m.typ)) return this.h.radio.cudzia(m); if (/^kanon/.test(m.typ)) return this.h.kanon().sprava(m);
    if (this.h.spol.sprava(m) || (this.h.posunD && this.h.posunD.sprava(m)) || this.h.sprSprava(m) || this.h.kam().sprava(m)) return; if (/^nastup/.test(m.typ)) return this.h.nastup(m); if (m.typ === 'prisadni') return this.otazkaPrisadnut(m);
    if (m.typ === 'odpoved') { this.zapis(m.meno, m.text); this.h.snd.radio(0.6); return; } if (this.cp && this.cp.zav && (m.typ === 'trasa' || m.typ === 'misia')) return this.posli({ typ: 'odpoved', text: 'Idem preteky na čas, inú trasu teraz neberiem.' }); if (!this.h.S.online && m.typ === 'trasa') { const T = this.trasaDo(m.ciel); if (!T || !T.length) { this.posli({ typ: 'odpoved', text: 'Do stanice ' + this.meno(m.ciel) + ' sa týmto smerom nedostanem.' }); return this.radio(m.meno, 'Trasa do stanice ' + this.meno(m.ciel) + ', ale týmto smerom k nej koľaj nevedie.'); } return this.radio(m.meno, `Trasa do stanice ${this.meno(m.ciel)}. ${m.text || ''}`, () => { this.h.trasa(T); this.posli({ typ: 'odpoved', text: 'Rozumiem, idem do stanice ' + this.meno(m.ciel) + '.' }); }); }
    if (m.typ === 'misia') { const u = this.uzolVpredu(), c = u && this.m && cestaStanic(this.m.g, u.k, m.ciel), voz = this.h.vlak.voz.map((v) => v.t.m.id), dr = this.typMisie(voz, c); if (!c) return this.posli({ typ: 'odpoved', text: 'Misiu nemôžem vziať, týmto smerom sa tam nedostanem.' }); const o = odhad(dr, c[c.length - 1].d);
      return this.radio(m.meno, `Ponúkam misiu: ${DRUHY[dr].n} do stanice ${this.meno(m.ciel)}, ${km(c[c.length - 1].d)}, odmena ${suma(this.eurNoc(this.eurObt(o.eur), Date.now(), Date.now() + c[c.length - 1].d / 18 * 1000))} a ${o.xp} XP. ${m.text || ''}`, async () => { if (!this.h.S.online) { this.h.S.online = true; this.rezim = 'online'; } this.sprava({ ...m, typ: 'trasa', ticho: 1 }); if (!this.cp) return; try { const v = u.d === 0 && this.h.S.stopped >= 0 ? this.h.S.stopped : u.st, q = await this.api({ akcia: 'prijat', druh: dr, zac: v === m.ciel ? c[0].k >> 1 : v, ciel: m.ciel, plan: this.cp.body[this.cp.body.length - 1].pr, ponuka: m.id, ...this.obtApi(), ...this.nocApi() }); this.cp.misia = { id: q.id, nazov: DRUHY[dr].n + ' do stanice ' + this.meno(m.ciel), eur: q.peniaze, xp: q.xp, ob: q.ob, st: 1 }; if (this.h.novaMisia) this.h.novaMisia(); this.cp.vyn = this.cp.ryc = 0; this.cpPanel(); this.posli({ typ: 'odpoved', text: 'Misiu prijímam, idem do stanice ' + this.meno(m.ciel) + '.' }); } catch (x) { this.h.toast(this.h.esc(x.message), 'bad'); } }, () => this.posli({ typ: 'odpoved', text: 'Misiu teraz neberiem.' })); }
    if (m.typ === 'trasa') { const u = this.uzolVpredu(), c = m.cesta || u && this.m && cestaStanic(this.m.g, u.k, m.ciel); if (!c) { this.posli({ typ: 'odpoved', text: 'Do stanice ' + this.meno(m.ciel) + ' sa týmto smerom nedostanem.' }); return this.radio(m.meno, m.text || 'Nová trasa do stanice ' + this.meno(m.ciel) + ', ale týmto smerom k nej koľaj nevedie.'); }
      const stoji = u.d === 0, vz = stoji ? c : [{ k: u.k, d: 0 }].concat(c.slice(1)); const n = poriadok(this.st, vz, druhVlaku(this.h.vlak.voz.map((v) => v.t.m.id), this.h.VAG, this.h.rusen()), Date.now() + (stoji ? 60000 : u.d / 18 * 1000), 0, this.vmaxRusna()); n.cislo = this.cp ? this.cp.cislo : n.cislo; if (this.cp && this.cp.misia && this.cp.ciel === m.ciel) Object.assign(n, { misia: this.cp.misia, vyn: this.cp.vyn, ryc: this.cp.ryc, ludia: this.cp.ludia, co: this.cp.co, tony: this.cp.tony, prace: (this.cp.prace || []).filter((q) => q.stav).concat((this.cp.prace || []).some((q) => q.typ === 'vykladka' && !q.stav) ? [{ typ: 'vykladka', i: -1, g: 0 }] : []) }); n.i = stoji ? 1 : 0; if (!stoji) { n.body[0].stav = ''; n.body.unshift({ st: this.st.length, d: 0, pr: 0, od: Date.now(), zast: false, stav: 'presiel' }); n.i = 1; } for (const q of n.prace || []) if (q.i === -1) q.i = n.body.length - 1; this.cp = n; this.od2 = 0; this.minD = undefined; this.panel.hidden = false;
      if (m.ticho) return this.cpPanel(); this.radio(m.meno, `Vlak ${n.cislo}, nová trasa: pokračujete do stanice ${this.meno(m.ciel)}. ${m.text || ''}`, () => this.posli({ typ: 'odpoved', text: `Vlak ${n.cislo}, rozumiem, idem do stanice ${this.meno(m.ciel)}.` })); this.cpPanel(); return; }
    this.radio(m.meno, m.text, () => this.posli({ typ: 'odpoved', text: 'Rozumiem.' }));
  }
  typMisie(voz, c, rus = this.h.rusen()) { const d = druhVlaku(voz, this.h.VAG, rus), l = c ? c[c.length - 1].d : 0; return d === 'Lv' ? 'rusen' : d === 'Sl' ? 'servis' : d === 'Pn' ? 'naklad' : voz.some((v) => v.split('Q')[0] === 'WL') ? 'nocny' : d === 'Os' ? 'osobak' : l > 150000 ? 'ic' : 'rychlik'; }
  /** hlásenie rušňovodiča živému výpravcovi; false = nikto neriadi */
  /** úzka obrazovka: plán stanice je cez celú plochu */
  uzky() { return this.map.clientWidth <= 760; }
  hlas(text) { if (!this.dispecer || this.rezim !== 'online') return false; this.posli({ typ: 'odpoved', text }); return true; }
  zapis(kto, t) { this.log.push([hm(Date.now()), kto, t]); this.log = this.log.slice(-30); this.zoznam(); }

  // ---------------------------------------------------------------- mapa SR
  rozbal(m) {
    const cum = (a, i0) => { const o = []; let x = 0, y = 0; for (let i = i0; i < a.length; i += 2) { x += a[i]; y += a[i + 1]; o.push(x / 1e4, y / 1e4); } return o; }; this.hr = cum(m.h, 0); this.tr = m.t.map((t) => ({ m: t[0], p: cum(t, 1) }));
  }
  html() {
    const M = this.map = el('div', 'mt-mapa', `<div class="hl"><h2 data-o="nadpis">Mapa</h2><span class="kr">Krajina: Slovensko</span><div data-o="hl"></div><span data-o="stav"></span><small class="zdr">Cestovný poriadok: ŽSR, data.slovensko.sk, CC BY<i>, počasie: Open-Meteo.com, CC BY 4.0, lietadlá: FlyItalyADSB, CC BY-SA 4.0, upravené</i></small><button data-o="zavri">Zavrieť</button></div><div class="tl"><canvas></canvas><aside data-o="bok"></aside></div>`); M.hidden = true; this.h.app.append(M); this.panel = el('div', 'mt-cp'); this.panel.hidden = true; this.panel.addEventListener('click', (ev) => { if (!ev.target.closest('button')) this.panel.classList.toggle('siroky'); }); /* na mobile rozbalí podrobnosti */ this.h.app.append(this.panel); this.O = (k) => M.querySelector(`[data-o="${k}"]`);
    this.O('zavri').onclick = () => this.zavri(true);
    const c = this.cv = M.querySelector('canvas'); const D = new Map(); let mv = 0; c.addEventListener('pointerdown', (e) => { c.setPointerCapture(e.pointerId); if (!D.size) mv = 0; D.set(e.pointerId, [e.clientX, e.clientY]); }); c.addEventListener('pointermove', (e) => { const p = D.get(e.pointerId); if (!p) return; const x = e.clientX - p[0], y = e.clientY - p[1], I = [...D].find(([k]) => k !== e.pointerId); mv += Math.abs(x) + Math.abs(y); if (I) { const q = I[1], r = c.getBoundingClientRect(), a = Math.hypot(p[0] - q[0], p[1] - q[1]), b = Math.hypot(e.clientX - q[0], e.clientY - q[1]); mv = 99; this.px += x / 2; this.py += y / 2; D.set(e.pointerId, [e.clientX, e.clientY]); return zoom(b / Math.max(20, a), (e.clientX + q[0]) / 2 - r.left, (e.clientY + q[1]) / 2 - r.top); } D.set(e.pointerId, [e.clientX, e.clientY]); if (mv < 6) return; this.px += x; this.py += y; this.kresli(); }); const pusti = (e) => { const bol = D.delete(e.pointerId); if (bol && !D.size && mv < 6 && e.type === 'pointerup') this.klik(e); }; c.addEventListener('pointerup', pusti); c.addEventListener('pointercancel', pusti);
    const zoom = (k, x, y) => { const z = Math.max(this.schema ? 0.4 : 0.8, Math.min(this.schema ? 9 : 60, this.zoom * k)), f = z / this.zoom; this.px = x - (x - this.px) * f; this.py = y - (y - this.py) * f; this.zoom = z; this.kresli(); }; c.addEventListener('wheel', (e) => { e.preventDefault(); const r = c.getBoundingClientRect(); zoom(e.deltaY > 0 ? 0.84 : 1.19, e.clientX - r.left, e.clientY - r.top); }, { passive: false });
    M.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key !== 'Escape') return; if (this.gt && this.gt.otvoreny) this.gt.zavri(); else this.zavri(true); });
    this.O('bok').addEventListener('click', (e) => { const b = e.target.closest('[data-a]'); if (!b) return; const id = +b.dataset.id; ({ mstan: () => this.klikHl({ h: 'stan', id }), mfil: () => { const k = b.dataset.f + 'On'; this.h.store.set('mapa' + b.dataset.f, this[k] = this[k] ? 0 : 1); this.zoznam(true); this.kresli(); }, filt: () => { this.filt = this.filt === b.dataset.f ? '' : b.dataset.f; this.zoznam(true); this.kresli(); }, zrusv: () => { this.vybV = this.vyb = 0; this.vTrasa = null; this.zoznam(true); this.kresli(); }, vlastny: () => this.plan.trasa && this.plan.trasa.otvor(), udal: () => { const [x, y] = b.dataset.xy.split(',').map(Number); if (this.schema) { this.zoom = Math.max(this.zoom, 2); const [a, c] = this.xy(x, y); this.px += this.cv.clientWidth / 2 - a; this.py += this.cv.clientHeight / 2 - c; } else this.priblizNa(x, y, 12); this.udOn = b.dataset.xy; this.zoznam(true); this.kresli(); }, histv: () => { this.histV = !this.histV; this.zoznam(true); }, pozri: () => this.pozriZ('h' + id), pozriv: () => this.pozriZ('v' + id), nastup: () => this.h.nastupZ(b.dataset.k, b.dataset.r), prisadni: () => this.h.kam().kHracovi(b.dataset.k, id), vezie: () => { const k = b.dataset.k, n = +k.slice(1); if (k[0] === 'g') this.vyberVlak(n, true); else { this.vyberHraca(n); this.stred(n); this.zoznam(true); this.kresli(); } }, graft: () => this.gt.otvor(this.vybV || (this.hraci.find((x) => x.id === this.vyb) || { d: {} }).d.gvd), vyber: () => { if (!this.schema) this.vyberHraca(id); this.vyb = id; this.stred(id); this.zoznam(true); this.kresli(); }, trasa: () => this.trasa(), misia: () => this.trasa('misia'), trasah: () => this.plan.trasa.hr.otvor(id), trasaja: () => { const T = this.trasaDo(id); if (!T || !T.length) return this.h.toast('Do stanice <b>' + this.h.esc(this.meno(id)) + '</b> sa týmto smerom nedostaneš.', 'bad'); this.zavri(); this.h.trasa(T); }, tu: () => { this.zavri(); this.h.choose(id); this.h.openMenu(); }, av: () => this.vyberVlak(id), prevz: () => this.prevezmi(id).catch((x) => this.h.toast(this.h.esc(x.message), 'bad')), drz: () => this.zadrz(+b.dataset.s), stiah: () => this.stiahni(id, +b.dataset.k), plan: () => { if (b.dataset.st) this.vStan = +b.dataset.st; this.plan.otvor(this.vStan); if (this.schema && !this.uzky()) this.schema.ukaz(this.vStan); this.kresli(); }, cestah: () => this.kol.prikaz(id, b.dataset.k), spolu: () => (b.dataset.r === 'posun' ? this.h.posunD.ponuka('', id) : this.h.spol.pozvi(id, b.dataset.r, b.dataset.p)), ukaz: () => { this.ukaz = this.ukaz ? 0 : 1; this.h.store.set('ukaz', this.ukaz); this.zoznam(true); } })[b.dataset.a](); });
    this.O('bok').addEventListener('input', (e) => { if (e.target.dataset.i === 'hlad') { this.hlad = e.target.value; const q = this.O('bok').querySelector('[data-o="av"]'); if (q) q.innerHTML = this.vlakyHtml(); } });
    addEventListener('resize', () => { if (this.map.hidden) return; if (!this.schema && this.graf) this.naVyber(); this.kresli(); });
  }
  async otvor() { this.map.hidden = false; this.prepni(this.rezim === 'dispecer'); await Promise.all([this.mapaP, this.grafP]); this.naPult(); this.kresli(); this.zoznam(true); this.sync(); }
  zavri(menu) { this.plan.zavri(); this.map.hidden = true; if (this.rezim === 'dispecer') { this.rezim = 'volne'; this.sync(); } if (menu && !this.h.S.run) this.h.openMenu(); }
  prepni(d) { const vl = this.h.S.run && this.h.S.plne; if (d && (this.h.S.online || vl)) { this.h.toast('Najprv dokonči alebo ukonči online jazdu.'); d = false; } const zam = d && !(this.dispecer && this.dispecer.id === this.cfg.id) && this.h.riadZam && this.h.riadZam(); if (zam) { this.h.toast('<b>Riadenie premávky</b> je zamknuté. ' + zam); d = false; } this.rezim = d ? 'dispecer' : this.cp || vl ? 'online' : 'volne'; this.vStan = -1; this.naPult(); this.plan.popisHned(); this.zoznam(true); this.sync(); }
  xy(lon, lat) { return this.schema ? this.schema.xy(lon, lat) : this.xyH(lon, lat); }
  stred(id) { const q = this.hraci.find((x) => x.id === id); if (!q) return; if (!this.schema) return this.priblizNa(q.d.x, q.d.y, 6); this.zoom = Math.max(this.zoom, 1.6); const [x, y] = this.xy(q.d.x, q.d.y); this.px += this.cv.clientWidth / 2 - x; this.py += this.cv.clientHeight / 2 - y; }
  kresli() {
    if (this.plan && this.plan.otvoreny) { this.plan.kresli(); if (!this.schema || this.uzky()) return; } if (this.map.hidden || !this.tr) return; const c = this.cv, w = c.clientWidth, h = c.clientHeight, p = Math.min(2, devicePixelRatio), g = c.getContext('2d', { willReadFrequently: false }); if (c.width !== Math.round(w * p) || c.height !== Math.round(h * p)) { c.width = Math.round(w * p); c.height = Math.round(h * p); } g.setTransform(p, 0, 0, p, 0, 0); if (this.schema) { this.schema.kresli(g, w, h); return this.kol.kresli(g, w, h); } if (this.rezim !== 'dispecer') this.kresliHracov(g, w, h);
  }
  klik(e) {
    const r = this.cv.getBoundingClientRect(), X = e.clientX - r.left, Y = e.clientY - r.top; if (this.schema) return this.klikPult(this.schema.tuk(X, Y, e.pointerType === 'touch', !!this.vyb)); this.klikHracov(X, Y, e.pointerType === 'touch');
  }
  /** id vlakov z grafikonu, ktoré práve vedú hráči */
  zabrate() { return new Set(this.hraci.filter((q) => q.d.gvd && this.vek(q) < 25).map((q) => q.d.gvd)); }
  vyberVlak(id, tu) { this.vybV = id; this.vyb = 0; this.vStan = -1; this.vTrasa = null; const T = this.graf.vlak(id), p = T && this.graf.poloha(T); if (p && !tu && !this.schema) this.priblizNa(p.x, p.y, 5); else if (p && !tu) { this.zoom = Math.max(this.zoom, 1.6); const [x, y] = this.xy(p.x, p.y); this.px += this.cv.clientWidth / 2 - x; this.py += this.cv.clientHeight / 2 - y; } this.zoznam(true); this.kresli(); }
  vlakyHtml() {
    if (!this.graf) return '<p>Načítavam grafikon…</p>'; const e = this.h.esc, h = this.hlad.trim().toLowerCase(), t = Date.now(), Z = this.zabrate(), s = this.st[this.h.sel.st], A = this.graf.dnes(t).filter((T) => !Z.has(T.id)).map((T) => ({ T, p: this.graf.poloha(T, t) })).filter((q) => q.p); this.pocetA = A.length; const o = (h ? A.filter((q) => (q.T.cislo + ' ' + q.T.nazov + ' ' + q.T.z + ' ' + q.T.ciel).toLowerCase().includes(h)) : A).sort((a, b) => Math.hypot((a.p.x - s.lon / 1e7) * 0.66, a.p.y - s.lat / 1e7) - Math.hypot((b.p.x - s.lon / 1e7) * 0.66, b.p.y - s.lat / 1e7));
    return `<p><small>${A.length} vlakov je práve na trati, ${h ? 'nájdených ' + o.length : 'najbližšie k stanici ' + e(s.name)}</small></p>` + o.slice(0, 10).map(({ T, p }) => { const m = this.graf.meska(T, p.i); return `<div class="hr"><button data-a="av" data-id="${T.id}"><b>${e(T.cislo)}${T.nazov ? ' <i>' + e(T.nazov) + '</i>' : ''}</b><small>${e(T.z)} › ${e(T.ciel)}<br>${p.stoji ? 'stojí: ' : 'ide: '}${e(this.meno(T.Z[p.i].st))}${m ? ', mešká ' + m + ' min' : ''}</small></button>${this.rezim === 'dispecer' ? '' : `<button data-a="pozriv" data-id="${T.id}">Pozerať</button>`}</div>`; }).join('');
  }
  /** výpravca zadrží AI vlak: s = sekundy, -1 do odvolania, -2 pustiť */
  zadrz(s) {
    const G = this.graf, T = G.vlak(this.vybV), p = T && G.poloha(T); if (!p) return; if (this.gvdZam && !T.vlastny) return this.h.toast(GVD_ZAM, 'bad'); const i = p.i, z = { ...(G.zas.get(T.id) || {}) }, st = this.meno(T.Z[i].st); delete z[i]; G.zas.set(T.id, z); T.S = null; const zakl = G.casy(T)[i].od, d = s === -1 ? 7200 : s === -2 ? Math.max(0, Math.ceil((Date.now() + 5000 - zakl) / 1000)) : s === 120 || s === 300 || s === 600 ? s + (p.stoji ? Math.max(0, Math.round((Date.now() - zakl) / 1000)) : 0) : 0; if (d) z[i] = d; T.S = null;
    this.posli({ typ: 'zasah', gvd: T.id, i, d }); this.zapis('Ty', s === -2 ? `${T.cislo}, odchod zo stanice ${st} povolený.` : `${T.cislo}, v stanici ${st} čakajte ${s === -1 ? 'do odvolania' : s / 60 + ' min'}.`); this.zapis(T.cislo, s === -2 ? 'Rozumiem, odchádzam.' : `Rozumiem, v stanici ${st} čakám.`); this.h.snd.radio(0.5); this.zoznam(true); this.kresli();
  }
  /** stanica, kde na hráča čaká vlak uloženej jazdy j: { st, i, k }; i = zastávka z grafikonu od servera */
  cakaV(j, i) { const c = j.cp, T = c && c.gvd && this.graf && this.graf.vlak(c.gvd); if (c && c.gvd) return T && T.Z[i] ? { st: T.Z[i].st, i, T } : null; if (c) { const k = Math.max(0, Math.min(c.i, c.body.length - 1) - 1); return { st: c.body[k].st, k }; } let b = 0, m = 1e18; this.st.forEach((s, n) => { const d = Math.hypot((s.lon / 1e7 - j.x) * 0.66, s.lat / 1e7 - j.y); if (d < m) { m = d; b = n; } }); return { st: b }; }
  /** hráč sa vracia do vlaku, ktorý naňho čaká v stanici; misia, body, cestujúci aj hodnotenie ostávajú */
  async navrat(j) {
    await Promise.all([this.mapaP, this.grafP]); const c = j.cp; let cp = null, r = null; if (c) { r = await this.api({ akcia: 'navrat', id: c.misia.id }); if (r.zas && this.graf) this.graf.zasahy(r.zas); } const w = this.cakaV(j, r ? r.i : 0); if (!w) throw new Error('Vlak už nejazdí.');
    if (c && c.gvd) { const G = this.graf, T = w.T, cak = Math.max(0, G.casy(T)[w.i].od - G.zaklad(T)[w.i].od); cp = G.rozpis(T, w.i, this.m.g, c.gdo); preber(cp, druhMisie(T), T, this.h.VAG, this.kde(T.nazov, null, cp.body[cp.body.length - 1].st)); cp.cakal = cak; cp.misia = c.misia; if (c.ludia) cp.ludia = { ...c.ludia, i: 0 }; for (const k of ['hod', 'bp', 'co', 'tony']) if (c[k] !== undefined) cp[k] = c[k]; }
    else if (c) {
      cp = { ...c, odo: 0, i: 1 }; for (const k of ['bocna', 'ponuka', 'dalsia', 'povol']) delete cp[k]; const B = c.body.slice(w.k), d0 = B[0].d, ms = Math.max(0, Date.now() + 60000 - B[0].od); cp.body = B.map((b, i) => ({ ...b, d: b.d - d0, pr: b.pr + ms, od: b.od + ms, ...(i ? {} : { zast: true, stav: 'stoji', povol: 0 }) }));
      cp.prace = (c.prace || []).map((p) => { const q = { ...p, i: p.stav || p.typ === 'nakladka' ? p.i - w.k : Math.max(1, p.i - w.k) }; delete q.ciel; if (q.us) q.us = { ...q.us, m: null }; /* vlak stojí inde ako predtým, pokračuje sa na mieste */ return q; }); if (c.ludia) cp.ludia = { ...c.ludia, ...(c.ludia.i === undefined ? {} : { i: 0 }) };
    }
    if (this.h.S.run) this.h.koniecJazdy(); this.stop(); if (this.h.sel.st !== w.st || j.znova) await this.h.dostan(w.st); if (j.rus) this.h.rusenAko(j.rus); if (cp) await this.h.onlineStart(!!(cp.body[0].k & 1), cp, j.voz); else { this.ukaz = 1; await this.h.volnyStart(j.voz, j.east); }
  }
  /** hráč preberá vlak z grafikonu */
  async prevezmi(id, i, kon) {
    if (this.h.S.havaria) this.h.koniecHavarie();
    await Promise.all([this.mapaP, this.grafP]); const G = this.graf, T = G && G.vlak(id); if (!T) throw new Error('Vlak už nejazdí.'); this.pustiVlak(); if (i === undefined) { const p = G.poloha(T); if (!p) throw new Error('Vlak už nejazdí.'); i = p.i; } if (i >= T.Z.length - 1) throw new Error('Vlak už končí jazdu, vyber iný.'); let inde = false; try {
    const cp = G.rozpis(T, i, this.m.g, kon), dr = druhMisie(T), cak = Math.max(0, G.casy(T)[i].od - G.zaklad(T)[i].od), m = await this.api({ akcia: 'prijat', nova: 1, gvd: id, od: i, cak: Math.round(cak / 1000), ...(kon === undefined ? this.obtApi() : {}), ...this.nocApi() }); cp.cakal = cak; preber(cp, dr, T, this.h.VAG, this.kde(T.nazov, null, cp.body[cp.body.length - 1].st)); cp.misia = { id: m.id, nazov: DRUHY[dr].n + ' do stanice ' + this.meno(cp.ciel), eur: m.peniaze, xp: m.xp, ob: m.ob, dl: m.dl }; const st = cp.body[0].st; if (this.pohlad) inde = await this.pohlad.pusti(); this.map.hidden = true; const K = this.h.karta(); K.innerHTML = `<h2>${this.h.esc(T.cislo)}</h2><p>Preberáš vlak v stanici ${this.h.esc(this.meno(st))}…</p>`;
    if (this.h.S.run) this.h.koniecJazdy(); this.stop(); if (inde || this.h.sel.st !== st) await this.h.dostan(st); K.parentNode.hidden = true; const nap = this.h.nap, KN = nap && nap.vlak(T), pom = T.vlastny && T.vlastny.druh === 'l', /* pomocný rušeň ide bez vozňov */ zleN = nap && nap.skut() && (dr !== 'servis' || pom) && !nap.moze(this.h.rusen(), KN); if ((dr === 'servis' && !pom) || zleN || rozchod(najdiRusen(this.h.rusen())) !== 1435 || jeMuv(this.h.rusen()) || (jeVozen(this.h.rusen()) && dr !== 'osobak')) { const r = rusenPre(pom ? 'naklad' : dr, this.h.rusne().map((q) => q.id), KN || !this.h.elektro || this.h.elektro()); if (r) { this.h.rusenAko(r); if (zleN) this.h.toast(`Vlak ide po trati ${KN.map((k) => nap.slovo(k)).join(' a ')}, dostal rušeň <b>${this.h.esc(r)}</b>.`); } } const sv = this.vlastneVozy(this.vy && this.vy.typ); if (this.vlastnyRus()) this.h.rusenAko(this.vlastnyRus()); await this.h.onlineStart(!!(cp.body[0].k & 1), cp, pom ? [] : jeVozen(this.h.rusen()) ? zaMotorom(this.h.rusen()) : sv ? sv : dr === 'osobak' && G.dlzka(T) < 60000 ? ['B', 'BC', 'B'] : dr === 'servis' && this.h.store.get('jbezv', 0) ? [] : supravaVlaku(dr, T.nazov, T.id)); } finally { if (this.pohlad) this.pohlad.zamok = 0; }
  }
  vyberStan(s) { this.vybV = 0; this.vStan = s; this.vTrasa = null; const q = this.hraci.find((x) => x.id === this.vyb); if (s >= 0 && q && this.rezim === 'dispecer') { const z = q.d.stoji >= 0 ? q.d.stoji : q.d.st; if (z >= 0) for (const k of [Math.abs(Math.sin(q.d.a)) > 0.15 ? (Math.sin(q.d.a) < 0 ? 1 : 0) : (Math.cos(q.d.a) > 0 ? 1 : 0)]) this.vTrasa = cestaStanic(this.m.g, z * 2 + k, s); } this.zoznam(true); this.kresli(); }
  trasa(typ = 'trasa') { if (!this.vyb || this.vStan < 0) return; const i = this.O('bok').querySelector('input[data-i="text"]'), t = i ? i.value.trim() : ''; this.posli({ typ, komu: this.vyb, ciel: this.vStan, text: t }); this.zapis('Ty', (typ === 'misia' ? 'Ponuka misie do stanice ' : 'Trasa do stanice ') + this.meno(this.vStan) + (t ? ': ' + t : '')); if (i) i.value = ''; }
  /** voľná stanica: nikto z online hráčov nestojí do 1,5 km */
  volna(i) { const s = this.st[i]; return !!s && !this.hraci.some((q) => q.id !== this.cfg.id && Math.hypot((q.d.x - s.lon / 1e7) * 73200, (q.d.y - s.lat / 1e7) * 111200) < 1500); }
  /** príkazy výpravcu vybranému hráčovi q */
  riadHtml(q, val, e) { let H = '<h3>Riadenie</h3>'; if (!q) H += this.vybV ? '<p>Vybraný vlak riadi automatika.</p>' : '<p>Klikni na vlak na mape. Vlak mimo grafikonu môžeš zadržať, hráčovi dáš príkaz vysielačkou, novú trasu alebo misiu.</p>'; else if (q.rezim !== 'online') H += '<p>Tento hráč ide voľnú jazdu. Trasu mu poslať môžeš, výhybky sa vlaku prestavia podľa nej.</p>'; if (q) H += `<p>Vlak <b>${e(q.d.vlak)}</b>, ${q.d.stoji >= 0 ? 'stojí v stanici ' + e(this.meno(q.d.stoji)) : q.d.st >= 0 ? 'ide k stanici ' + e(this.meno(q.d.st)) : 'na trati'}</p>${hracTl(q.id)}<div class="tl2">${this.vTrasa ? `<button data-a="trasa">Poslať trasu: ${e(this.meno(this.vStan))} (${km(this.vTrasa[this.vTrasa.length - 1].d)})</button>` : ''}${this.vTrasa ? (() => { const dr = this.typMisie(q.d.voz, this.vTrasa), o = odhad(dr, this.vTrasa[this.vTrasa.length - 1].d); return `<button data-a="misia">Ponúknuť misiu: ${e(DRUHY[dr].n)}, ${suma(o.eur)}, ${o.xp} XP</button>`; })() : ''}</div>${this.vStan >= 0 && !this.vTrasa && q.rezim === 'online' ? '<p class="zle">Týmto smerom sa tam vlak bez obrátenia nedostane.</p>' : ''}${this.kol.tlacidlo(q.id)}`; if (this.log.length) H += '<h3>Vysielačka</h3><div class="lg">' + this.log.slice().reverse().map((l) => `<p><small>${l[0]} ${e(l[1])}</small>${e(l[2])}</p>`).join('') + '</div>'; return H; }
  zoznam(sila) {
    if (this.map.hidden) return; const e = this.h.esc, B = this.O('bok'), dis = this.rezim === 'dispecer', stav = this.chyba || (this.dispecer ? (this.dispecer.id === this.cfg.id ? 'Premávku riadiš ty' : 'Premávku riadi ' + this.dispecer.meno) : 'Premávku riadi automatika podľa skutočného poriadku'); this.O('stav').textContent = stav; const akt = document.activeElement; if (!sila && B.contains(akt) && akt.tagName === 'INPUT') return; if (this.schema) this.zoznamPult(B, e); else if (!dis) this.zoznamHracov(B, e);
  }

}
Object.assign(Online.prototype, ZAVOD, VYBER, JO, STANV, ZMENA, OBT, NOCNY, DLHA, DALSIA, DNA, PULT, HRACI, STAV, LIETADLA, MISIE_MAPA, PRIBEHY_STANIC);
