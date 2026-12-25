// Preteky na čas: meranie, povinné pobyty v staniciach, trestné sekundy, rebríček. Metódy sa pridávajú k triede Online (this = Online).
import { profilHtml, suma, ODZNAKY } from './misie.js';

export const SUPRAVA = ['B', 'B', 'BDS', 'A']; // všetci pretekajú s rovnakým vlakom
const TOL = 1; // km/h, presnosť rýchlomera
export const hms = (s) => { s = Math.max(0, Math.round(s)); return Math.floor(s / 3600) + ':' + String(Math.floor(s / 60) % 60).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
const ms = (s) => { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const trest = (z) => Math.ceil(z.nad * z.k + z.skor);

/** trasa cez všetky stanice medzi povinnými zastávkami */
export function trasaPretekov(graf, g, Z) {
  const C = Z.map((q) => ({ st: q.st, pr: q.ex * 1000, od: (q.ex + q.pob) * 1000 })), G = Object.create(graf); G.casy = () => C; const r = G.rozpis({ cislo: 'Preteky', nazov: '', typ: 'Ex', id: 0 }, 0, g);
  r.body.forEach((b) => { if (b.gi !== undefined) { b.pob = Z[b.gi].pob; b.ex = Z[b.gi].ex; } }); return r;
}

export const ZAVOD = {
  async vstupPreteky(card) {
    const e = this.h.esc; card.innerHTML = '<h2>Preteky</h2><p>Načítavam rebríček…</p>'; await Promise.all([this.mapaP, this.grafP]); let r; try { r = await this.api({ akcia: 'preteky', trat: 'ke-ba' }); } catch (x) { card.innerHTML = `<h2>Preteky</h2><p>${e(x.message)}</p><div class="go"><button data-z>Späť</button></div>`; card.querySelector('[data-z]').onclick = () => this.vstup(card); return; }
    const Z = r.trat.z, R = r.rebricek, ex = Z[Z.length - 1].ex;
    card.innerHTML = `<h2>Preteky</h2><div class="seg"><button data-v1>Skutočné vlaky</button><button data-t>Misie</button><button aria-pressed="true">Preteky</button></div><h3 class="pn">${e(r.trat.nazov)} na čas</h3><p>Vyhráva najkratší výsledný čas. Všetci idú s rovnakým vlakom, cez deň a po voľnej trati. Skutočnému expresu trvá cesta ${hms(ex)}.</p><ul class="prav"><li>Za každú sekundu nad povolenou rýchlosťou sa pridajú <b>${r.nad} trestné sekundy</b>.</li><li>V každej stanici stoj celý predpísaný čas. Za každú chýbajúcu sekundu sú ${r.nad} trestné sekundy, za vynechanú stanicu ${r.vyn / 60} minút.</li><li>Si online: ostatní vidia tvoj vlak na trati, na mape a v dispečingu bliká. Zrážky v pretekoch neplatia.</li><li>Pauza zastaví hodiny. Hru môžeš aj zavrieť a do 24 hodín pokračovať.</li></ul><div class="cps"><table class="reb"><tr><th colspan="2">Povinné zastávky</th></tr>${Z.slice(1).map((q, i) => `<tr><td>${e(this.meno(q.st))}</td><td>${i === Z.length - 2 ? 'cieľ' : ms(q.pob)}</td></tr>`).join('')}</table><table class="reb"><tr><th colspan="2">Rebríček</th></tr>${R.top.length ? R.top.map((q, i) => `<tr${q.ja ? ' class="ja"' : ''}><td>${i + 1}. ${e(q.meno)}</td><td>${hms(q.cas)}</td></tr>`).join('') : '<tr><td colspan="2">Zatiaľ nikto nedošiel do cieľa.</td></tr>'}</table></div>${R.moj ? `<p>Tvoj najlepší čas <b>${hms(R.moj)}</b>, ${R.poradie}. miesto.</p>` : ''}<p class="odme">Za dokončenie ${suma(r.peniaze)} a ${r.xp.toLocaleString('sk')} XP.</p><div class="go"><button class="main" data-g>Štart pretekov</button><button data-z>Späť</button></div>`;
    card.querySelector('[data-v1]').onclick = () => this.vstup(card); card.querySelector('[data-t]').onclick = () => this.vstup(card, true); card.querySelector('[data-z]').onclick = () => { card.parentNode.hidden = true; this.h.openMenu(); };
    card.querySelector('[data-g]').onclick = async (ev) => { const b = ev.currentTarget; b.disabled = true; try { this.pustiVlak(b); if (this.h.S.havaria) this.h.koniecHavarie(); const cp = trasaPretekov(this.graf, this.m.g, Z), m = await this.api({ akcia: 'pretekystart', trat: r.trat.id }); cp.gvd = 0; cp.zav = { trat: r.trat.id, k: r.nad, kv: r.vyn, cas: 0, nad: 0, skor: 0, vyn: 0, ide: 0, pauza: 0, ohl: [] }; cp.misia = { id: m.id, nazov: 'Preteky ' + r.trat.nazov, eur: m.peniaze, xp: m.xp }; const st = Z[0].st; card.innerHTML = '<h2>Preteky</h2><p>Pripravujem vlak v stanici ' + e(this.meno(st)) + '…</p>'; if (this.h.S.run) this.h.koniecJazdy(); this.stop(); if (this.h.sel.st !== st) await this.h.dostan(st); card.parentNode.hidden = true; await this.h.onlineStart(!!(cp.body[0].k & 1), cp, SUPRAVA); } catch (x) { b.disabled = false; this.h.toast(e(x.message), 'bad'); } };
  },

  /** hráč ešte vedie iný vlak: druhým ťuknutím ho odovzdá a začne novú jazdu */
  pustiVlak(b) {
    const c = this.cp; if (!this.h.S.online || !c || c.hotovo) return; if (this.pustC === c && Date.now() - this.pustT < 15000) { this.pustC = null; return; }
    this.pustC = c; this.pustT = Date.now(); const m = c.zav ? 'preteky' : 'vlak ' + c.cislo; if (b) { const t = b.textContent; b.textContent = (c.zav ? 'Ukončiť ' : 'Odovzdať ') + m + ' a začať'; setTimeout(() => { if (b.isConnected) b.textContent = t; }, 15000); } throw new Error(`Ešte vedieš ${m}. Ťukni znova a ${c.zav ? 'preteky sa zrušia' : 'vlak prevezme automatika'}.`);
  },

  /** každý krok hry: hodiny, prekročená rýchlosť, pobyty a zastávky */
  zavodKrok(dt) {
    const c = this.cp, z = c.zav, { S, I, center } = this.h, now = Date.now(), v = Math.abs(S.v); if (c.hotovo || z.pauza) return;
    if (!z.ide) { if (v < 0.05) { this.vyhybky(c, now); return; } z.ide = 1; }
    z.cas += dt; const nad = v * 3.6 - I.lim; z.over = nad > TOL ? 1 : 0; if (z.over) { z.nad += dt; if (!this.nadT || now - this.nadT > 4000) { this.nadT = now; this.h.snd.beep(980, 0.25); } }
    // pobyt v stanici
    const p = c.body[c.i - 1]; if (c.i > 1 && p.zast && !p.povol) { if (v === 0 && S.stopped === p.st) { p.stal = (p.stal || 0) + dt; p.kde = S.dist; if (p.stal >= p.pob) { p.povol = 1; this.radio('Výpravca', `Odchod zo stanice ${this.meno(p.st)} povolený.`); this.h.snd.beep(660, 0.3); } } else if (S.dist - (p.kde || 0) > 80) { const ch = Math.ceil(p.pob - (p.stal || 0)); p.povol = 1; z.skor += ch * z.k; this.radio('Výpravca', `Odišli ste o ${ch} s skôr, k času sa pridáva ${ch * z.k} trestných sekúnd.`); } }
    this.tP = (this.tP || 0) + 1; if (this.tP % 10 === 0) this.zavodStanice(c, z, now, v, center); this.vyhybky(c, now); if (now - (this.tPan || 0) > 250) { this.tPan = now; this.zavodPanel(); }
  },
  zavodStanice(c, z, now, v, center) {
    const { S } = this.h, D = (b) => { const s = this.st[b.st]; return Math.hypot(s.x - center.x, s.z - center.z); }; let k = c.i; while (k < c.body.length - 1 && !c.body[k].zast) k++; if (k >= c.body.length) return;
    // stanice, ktorými vlak len prechádza: platí tá, ku ktorej je najbližšie
    let m = c.i, dm = D(c.body[c.i]); for (let j = c.i + 1; j <= k; j++) { const d = D(c.body[j]); if (d < dm) { dm = d; m = j; } } for (; c.i < m; c.i++) c.body[c.i].stav = 'presiel';
    { const q = c.body[c.i]; if (c.i < k) { const x = D(q); if (this.prS !== q.st) { this.prS = q.st; this.prM = x; } this.prM = Math.min(this.prM, x); if (this.prM < 900 && x > this.prM + 150) { q.stav = 'presiel'; c.i++; this.od2 = 0; } } } // stanica už je za vlakom
    const b = c.body[k], d = D(b), posl = k === c.body.length - 1;
    if (v === 0 && (S.stopped === b.st || (posl && d < 600))) { S.stopped = b.st; for (; c.i < k; c.i++) c.body[c.i].stav = 'presiel'; b.stav = 'stoji'; b.cas = z.cas; b.stal = 0; b.kde = S.dist; c.i = k + 1; this.minD = undefined; const o = { i: b.gi, cas: z.cas, trest: trest(z), st: b.st }; if (posl) { c.hotovo = 1; this.zavodPanel(); this.zavodCiel(o); return; } const r = b.cas - b.ex; this.radio('Výpravca', `Stojíte v stanici ${this.meno(b.st)}, pobyt ${ms(b.pob)}. Ste ${ms(Math.abs(r))} ${r < 0 ? 'pred' : 'za'} expresom.`); this.zavodOhlas(o, 6).catch((x) => this.h.toast(this.h.esc(this.meno(b.st) + ': ' + x.message), 'bad')); return; }
    if (this.minS !== b.st) { this.minS = b.st; this.minD = d; } else this.minD = Math.min(this.minD ?? d, d);
    if (!posl && this.minD < 400 && d > 1500 && d > this.minD + 1000) { b.stav = 'vynechana'; b.povol = 1; c.i = k + 1; z.vyn++; this.minD = undefined; this.radio('Výpravca', `Stanicu ${this.meno(b.st)} ste vynechali, k času sa pridáva ${z.kv / 60} minút.`); } else if (posl && this.minD < 400 && d > 1300 && !c.preslo) { c.preslo = 1; this.radio('Výpravca', 'Prešli ste cieľ. Zastavte a vráťte sa: kláves R mení smer jazdy.'); }
  },
  async zavodOhlas(o, n) { const c = this.cp; let ch; for (let i = 0; i < n; i++) { try { while (this.bezi) await new Promise((q) => setTimeout(q, 150)); await this.sync(); return await this.api({ akcia: 'pretekyst', id: c.misia.id, i: o.i, cas: +o.cas.toFixed(2), trest: o.trest }); } catch (x) { ch = x; await new Promise((q) => setTimeout(q, 3000)); } } throw ch; },
  async zavodCiel(o) {
    const c = this.cp, e = this.h.esc, K = this.h.karta(); K.innerHTML = `<h2>Si v cieli</h2><p>Čas jazdy ${hms(o.cas)}, overujem výsledok…</p>`; let r = null, chyba = ''; try { r = await this.zavodOhlas(o, 5); } catch (x) { chyba = x.message; }
    K.innerHTML = r ? `<h2>${r.osobny ? 'Nový osobný rekord' : 'Preteky dokončené'}</h2><div class="odm"><b>${hms(r.spolu)}</b><b>${r.rebricek.poradie}. miesto</b></div><table class="reb"><tr><td>Čas jazdy</td><td>${hms(r.jazda)}</td></tr><tr><td>Trestné sekundy</td><td>+${hms(r.trest)}</td></tr>${r.vynechane ? `<tr><td>Vynechané zastávky: ${r.vynechane}</td><td>+${hms(r.vynechane * c.zav.kv)}</td></tr>` : ''}<tr><td>Skutočný expres</td><td>${hms(r.ex)}</td></tr></table><p>${r.rychlejsi ? 'Bol si rýchlejší ako skutočný expres. ' : ''}Odmena ${suma(r.peniaze)} a ${r.xp.toLocaleString('sk')} XP.</p>${r.nova ? `<p class="nova">Nová úroveň ${r.profil.uroven}</p>` : ''}${r.noveOdznaky.length ? `<p class="nova">Nový odznak: ${r.noveOdznaky.map((q) => e(ODZNAKY[q] || q)).join(', ')}</p>` : ''}<table class="reb"><tr><th colspan="2">Rebríček</th></tr>${r.rebricek.top.map((q, i) => `<tr${q.ja ? ' class="ja"' : ''}><td>${i + 1}. ${e(q.meno)}</td><td>${hms(q.cas)}</td></tr>`).join('')}</table>${profilHtml(r.profil, this.cfg.meno, e)}<div class="go"><button class="main" data-z>Jazdiť ďalej</button><button data-m>Do menu</button></div>` : `<h2>Si v cieli</h2><p>Čas jazdy ${hms(o.cas)}. Výsledok sa nezapísal: ${e(chyba)}</p><div class="go"><button class="main" data-zn>Skúsiť znova</button><button data-z>Jazdiť ďalej</button></div>`;
    const kon = () => { K.parentNode.hidden = true; this.stop(); this.h.S.online = false; }; K.querySelector('[data-z]').onclick = kon; if (K.querySelector('[data-m]')) K.querySelector('[data-m]').onclick = () => { kon(); this.h.koniecJazdy(); this.h.openMenu(); }; if (K.querySelector('[data-zn]')) K.querySelector('[data-zn]').onclick = () => this.zavodCiel(o);
  },

  zavodPanel() {
    const c = this.cp, z = c.zav, P = this.panel, e = this.h.esc, S = this.h.S;
    if (this.pan !== c || !P.querySelector('.zc')) { this.pan = c; P.innerHTML = `<b>${e(c.misia.nazov)}</b><div class="zc" data-k="cas"></div><span data-k="tr"></span><span data-k="ex"></span><div class="boc"><b data-k="st"></b><span data-k="co"></span></div><em data-k="ce"></em><div class="zb"><button data-pau></button><button data-kon></button></div>`;
      P.querySelector('[data-pau]').onclick = () => { z.pauza = z.pauza ? 0 : 1; this.zavodPanel(); }; P.querySelector('[data-kon]').onclick = async () => { if (!c.odo) { c.odo = 1; this.zavodPanel(); setTimeout(() => { c.odo = 0; if (this.cp === c) this.zavodPanel(); }, 5000); return; } try { await this.api({ akcia: 'zrusit', id: c.misia.id }); } catch (x) { /* už nebeží */ } z.pauza = 0; this.stop(); this.h.S.online = false; this.h.toast('Preteky si ukončil, čas sa nezapísal. Ďalej ideš voľnú jazdu.'); }; }
    const set = (k, t) => { const q = P.querySelector(`[data-k="${k}"]`); if (q.textContent !== t) q.textContent = t; }, tr = trest(z) + z.vyn * z.kv, p = c.body[c.i - 1], n = c.body.slice(c.i).find((b) => b.zast), stoji = c.i > 1 && p.zast && !p.povol && !c.hotovo, h = c.body.slice(0, c.i).filter((b) => b.cas !== undefined).pop(); let d = 0; if (n) { const s = this.st[n.st]; d = Math.hypot(s.x - this.h.center.x, s.z - this.h.center.z); }
    set('cas', hms(z.cas + tr)); set('tr', z.over ? `Ideš nad ${this.h.I.lim} km/h, trest ${tr} s` : tr ? `z toho trest ${ms(tr)}` : 'bez trestných sekúnd'); set('ex', h ? `${ms(Math.abs(h.cas - h.ex))} ${h.cas < h.ex ? 'pred' : 'za'} expresom (${this.meno(h.st)})` : 'hodiny idú od pohnutia vlaku');
    set('st', c.hotovo ? 'Cieľ' : this.meno(stoji ? p.st : n.st)); set('co', c.hotovo ? '' : stoji ? `odchod o ${ms(p.pob - (p.stal || 0))}` : `${d > 1000 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : Math.round(d / 10) * 10 + ' m'} · ${n.pob ? 'pobyt ' + ms(n.pob) : 'cieľ'}`); set('ce', z.pauza ? 'Pauza, hodiny stoja.' : this.cestaOk === false ? 'K ďalšej stanici nevedie cesta týmto smerom. Zastav a stlač V.' : '');
    P.querySelector('[data-pau]').textContent = z.pauza ? 'Pokračovať' : 'Pauza'; P.querySelector('[data-kon]').textContent = c.odo ? 'Naozaj ukončiť?' : 'Ukončiť'; P.classList.toggle('nad', !!z.over); void S;
  },
};
