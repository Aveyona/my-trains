// Stáli cestujúci: štyria ľudia, ktorých hráč stretáva v rôznych vlakoch, a ich príbeh vždy pokračuje. Texty sú v src/stali-pribehy.js.
// Stretne ich, keď sa vezie ako cestujúci. V jednom vlaku je najviac jeden, ďalší krok je v inom vlaku a najskôr o desať minút. Poradie krokov stráži server.
import { STALI, STEFAN, FOTKY } from './stali-pribehy.js';

const hash = (s) => { let h = 7; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const MEL = [[[0, 4], [1, 7], [2, 9], [3, 7], [4, 4], [5, 2], [6, 4], [7, 0]], [[0, 9], [1, 9], [2, 7], [3, 4], [4, 5], [5, 4], [6, 2], [7, 0]]], AK = [[-12, -8, -5], [-15, -8, -3], [-19, -12, -7], [-17, -10, -5]];
/** refrén na gitare: dva riadky melódie s brnkaním; rych = ako rýchlik; vráti dĺžku v sekundách */
export function piesen(c, kam, rych, D = [0, 0]) {
  const d = rych ? 0.27 : 0.36, t0 = c.currentTime + 0.1, st = (p, t, v) => { const f = 293.66 * 2 ** (p / 12), g = c.createGain(), l = c.createBiquadFilter(); l.type = 'lowpass'; l.frequency.setValueAtTime(Math.min(7000, f * 9), t); l.frequency.exponentialRampToValueAtTime(f * 1.6, t + 0.7); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.5); l.connect(g); g.connect(kam); for (const [typ, k, q] of [['triangle', 1, 1], ['sawtooth', 1.002, 0.28]]) { const o = c.createOscillator(), m = c.createGain(); o.type = typ; o.frequency.value = f * k; m.gain.value = q; o.connect(m); m.connect(l); o.start(t); o.stop(t + 1.6); } };
  for (let r = 0; r < 4; r++) { const M = MEL[(r + (D[r % 2] || 0)) % 2], z = t0 + r * 8 * d; M.forEach(([i, p]) => st(p, z + i * d, 0.16)); for (let i = 0; i < 8; i++) { const A = AK[(r * 2 + (i >> 2)) % 4]; st(A[i % 4 === 0 ? 0 : 1 + i % 2], z + i * d, i % 4 ? 0.06 : 0.1); } } for (const p of AK[0]) st(p, t0 + 32 * d, 0.12); return 32 * d + 1.8;
}

export class Stali {
  /** h = { S, volby, vagon, miesto = MiestoVozen, listok(), kluc() = vlak, v ktorom sa hráč vezie ako cestujúci, alebo '', druh() = e/d/j podľa rušňa, api, esc, toast, snd, store, ui } */
  constructor(h) { this.h = h; this.t = 0; this.I = null; this.tr = ''; this.o = null; this.nie = ''; const E = (this.el = document.createElement('div')); E.className = 'mt-blesk'; h.ui.prepend(E); }
  krokOf(id) { const q = this.I && this.I.S[id]; return q ? STALI[id].kroky[q.k] || null : null; }
  /** rozrobená úloha: [id, krok] */
  uloha(druh) { for (const id in STALI) { const k = this.krokOf(id); if (k && k.uloha === druh) return [id, k]; } return null; }
  poznamka() { const q = this.h.store.get('stali', {}); return { pytaj: Math.min(2, q.pytaj | 0), fotka: String(q.fotka || '') }; }
  uloz(z) { this.h.store.set('stali', { ...this.poznamka(), ...z }); }
  async nacitaj() { if (this.caka) return; this.caka = 1; try { const r = await this.h.api({ akcia: 'stalinfo' }); if (r && r.S) { this.I = r; this.tI = Date.now(); } } catch { this.tZ = Date.now(); } finally { this.caka = 0; } }
  /** kto sa dá v tomto vlaku stretnúť */
  vyber(tr) { const L = Object.keys(STALI).filter((id) => { const q = this.I.S[id], k = this.krokOf(id); return k && k.r && q.tr !== tr && q.cakaj <= Date.now() - this.tI; }); return L.length ? L[hash(tr) % L.length] : null; }
  /** nájde v tomto vozni sediaceho, ktorý sa na neho podobá */
  usad() { const V = this.h.vagon, P = STALI[this.id], K = V.K; if (!V.W || !K || !V.lu || !V.lu.vz) return null; let n = null, m = 1e9; for (const k of V.sediaci()) { const z = V.lu.vz[k]; if (!z || !!z.zena !== P.zena) continue; const s = V.lu.sedia[k], sivy = z.vlasy === 0x9a9690, d = Math.abs(s.z - K.z); if (P.stary !== null && sivy !== P.stary) continue; if (d < m) { m = d; n = k; } } return n === null ? null : { W: V.W, k: n }; }
  /** hráč oslovil k-teho sediaceho; true = je to stály cestujúci */
  oslov(W, k) { const M = this.M; if (!M || M.W !== W || M.k !== k || !this.id) return false; const kr = this.krokOf(this.id); if (!kr || !kr.r) return false; this.o = { id: this.id, W, k, i: 0, R: kr.r(this.I.S[this.id].d || []), pred: '', D: [] }; this.replika(); return true; }
  replika() { const o = this.o, q = o.R[o.i], e = STALI[o.id]; this.h.volby.ukaz('pribeh', { rec: 1, nadpis: e.meno[0].toUpperCase() + e.meno.slice(1), pod: `príbeh ${this.I.S[o.id].k + 1} z ${e.kroky.length}`, text: (o.pred ? o.pred + ' ' : '') + q.t, volby: q.v.map((v) => ({ t: v[0], f: () => this.odpoved(v) })) }); }
  odpoved(v) { const o = this.o; if (!o) return; if (v[2] !== undefined && v[3] !== 'hraj') o.D.push(v[2]); if (v[3] === 'hraj') this.hraj(); o.pred = v[1]; if (++o.i < o.R.length) return this.replika(); this.zavri(); this.dalej(o.id, o.D); }
  hraj() { const { snd } = this.h, D = this.I.S.matej.d || []; if (snd.c) piesen(snd.c, snd.g.jazda, D[2], D); }
  zavri() { this.o = null; this.h.volby.ukaz('pribeh', null); this.t = 1; }
  /** krok je hotový, server posunie príbeh */
  async dalej(id, d = []) {
    const q = this.I.S[id], { h } = this; if (this.pise) return false; this.pise = 1; try { const r = await h.api({ akcia: 'stalkrok', id, k: q.k, tr: this.tr, d }); this.I = r; this.tI = Date.now(); if (this.id === id) this.id = this.M = null; const kon = r.S[id].k >= STALI[id].kroky.length; h.toast((kon ? `<b>Príbeh je dokončený:</b> ${STALI[id].meno}.` : 'Príbeh pokračuje nabudúce, v inom vlaku.') + (r.xp ? ` Získal si ${r.xp} XP.` : ''), 'ok'); return true; }
    catch (e) { h.toast(h.esc(e.message || 'Príbeh sa nepodarilo uložiť, skús to znova.'), 'bad'); return false; } finally { this.pise = 0; }
  }
  /** ďalšia otázka v rozhovore s obyčajným cestujúcim: pozná Štefana? */
  moznosti(o, rozh) { const u = this.tr && this.uloha('pytaj'); if (!u || o.q.stefan) return []; return [{ t: 'Nepoznáte kuriča Štefana?', f: async () => { if (o.q.stefan || this.pise) return; o.q.stefan = 1; const n = this.poznamka().pytaj; rozh.povie(STEFAN[n]); if (n < u[1].n - 1) this.uloz({ pytaj: n + 1 }); else if (await this.dalej(u[0])) this.uloz({ pytaj: 0 }); else o.q.stefan = 0; } }]; }
  /** tlačidlo na odfotenie rušňa pri pohľade na vlak zvonku */
  foto() { const u = this.tr && this.uloha('fotka'), d = this.h.druh(); return u && !this.poznamka().fotka.includes(d) ? { t: 'Odfotiť vlak', f: () => this.odfot(u, d) } : null; }
  async odfot(u, d) { const f = this.poznamka().fotka; if (this.pise || f.includes(d)) return; this.el.classList.remove('on'); void this.el.offsetWidth; this.el.classList.add('on'); this.h.snd.click(0.4); const n = f + d; if (n.length < u[1].n) { this.uloz({ fotka: n }); this.h.toast(`Odfotil si: ${FOTKY[d]}. Ešte chýba ${this.chyba(n)}.`, 'ok'); } else if (await this.dalej(u[0])) this.uloz({ fotka: '' }); }
  chyba(f) { return Object.keys(FOTKY).filter((k) => !f.includes(k)).map((k) => FOTKY[k]).join(' a '); }
  /** krátky pokyn k rozrobenej úlohe v tomto vlaku */
  pokyn() { let u = this.uloha('pytaj'); if (u) { const n = u[1].n - this.poznamka().pytaj; return ['Hľadáš kuriča Štefana', `Prihovor sa cestujúcim a spýtaj sa na neho, ešte ${n === 1 ? 'jedného človeka' : n + ' ľudí'}.`]; } u = this.uloha('fotka'); if (u && this.foto()) return ['Fotky pre Hanu', `Pozri sa na vlak zvonku a odfoť ho. Tento je ${FOTKY[this.h.druh()]}.`]; return null; }
  krok(dt) {
    if ((this.t += dt) < 0.5) return; this.t = 0; const { h } = this, { volby, vagon: V } = h, tr = h.kluc(), nic = () => { if (volby.je('stali')) volby.ukaz('stali', null); };
    if (!tr) { if (this.o) this.zavri(); this.tr = ''; this.id = this.M = null; return nic(); }
    if (tr !== this.tr) { this.tr = tr; this.id = this.M = null; this.vybral = 0; this.nacitaj(); } if (!this.I) { if (Date.now() - (this.tZ || 0) > 60000) this.nacitaj(); return nic(); }
    if (this.o) { const p = V.K && V.kdeJe(this.o.W, this.o.k); if (!p || Math.hypot(p[0] - V.K.x, p[1] - V.K.z) > 2.8) this.zavri(); return nic(); }
    if (!this.caka && !this.vybral) { this.vybral = 1; this.id = this.vyber(tr); }
    if (this.id && V.W && (!this.M || (this.M.W === V.W && !V.kdeJe(V.W, this.M.k)))) { this.M = this.usad(); if (this.M && !this.ohl) { this.ohl = tr; if ((h.miesto.stav() || {}).ws) h.toast(`Vo vozni sedí <b>${STALI[this.id].meno}</b>.`); } } if (this.ohl !== tr) this.ohl = '';
    const L = h.listok(), s = h.miesto.stav(); if (!s || s.von || s.ws || this.nie === tr || (L && L.P && L.P.faza === 'vyber')) return nic();
    let nad, tx; if (this.id && this.M) { if (this.M.W !== V.W) return nic(); const p = V.kdeJe(V.W, this.M.k); if (!p) return nic(); const d = p[1] - V.K.z; nad = STALI[this.id].meno; nad = nad[0].toUpperCase() + nad.slice(1); tx = Math.hypot(p[0] - V.K.x, d) < 1.35 ? 'Porozprávaj sa.' : `Prejdi ${Math.max(1, Math.round(Math.abs(d)))} m ${d > 0 ? 'dozadu' : 'dopredu'} a oslov ${STALI[this.id].koho}.`; } else { const u = this.pokyn(); if (!u) return nic(); [nad, tx] = u; }
    const blizko = tx === 'Porozprávaj sa.'; if (!blizko && L && L.on && L.P.m && !L.P.sedel) return nic(); /* najprv nech hráč nájde svoje miesto */ volby.ukaz('stali', { nadpis: nad, text: `<b>Teraz:</b> ${tx}`, volby: [...(blizko ? [{ t: 'Porozprávať sa', main: 1, f: () => V.rozprava(this.M.k, 'sedi') }] : []), { t: 'Teraz nie', f: () => { this.nie = tr; nic(); } }] });
  }
}
