// Pult výpravcu: pravý panel. Hore hľadanie a druhy vlakov, potom vybraný vlak s trasou, meškania, hráči a udalosti bez opakovania.
import { hm } from './cestovny.js';
import { teraz } from './hodiny.js';
import { pozvankyHtml, vDvojici, OBSADENY } from './spolocne.js';
import { planHtml } from './plan-jazdy.js';
import { GVD_ZAM, PultNavod } from './pult-navod.js';
import { hracTl } from './riad-trasa-hraca.js';
import { mimoHtml } from './riad-trasa.js';
import { Schema, druhPultu } from './pult-schema.js';

export const PULT = {
  /** v riadení premávky sa namiesto mapy ukáže schéma tratí */
  naPult() {
    const d = this.rezim === 'dispecer'; this.map.classList.toggle('pult', d); this.naHracov(!d); this.O('nadpis').textContent = d ? 'Pult výpravcu' : 'Mapa'; if (d && !this.navodP) this.navodP = new PultNavod(this); if (this.navodP) this.navodP.rezim(d && !this.map.hidden); if (!d) { if (this.schema) { this.schema = null; this.filt = ''; this.zoom = 1; this.px = this.py = 0; if (this.plan.otvoreny) this.plan.skry(); } return; }
    if (this.schema || !this.m || !this.st.length) return; this.schemaV = this.schemaV || new Schema(this); this.schema = this.schemaV; this.schema.uvod(this.h.sel.st);
  },
  /** ťuknutie na schému; stanica na počítači hneď otvorí koľajisko pod schémou */
  klikPult(k) {
    if (k && k.hrac !== undefined) { this.vyb = k.hrac; this.vybV = 0; this.vStan = -1; this.vTrasa = null; this.zoznam(true); return this.kresli(); } if (k && k.T !== undefined) return this.vyberVlak(k.T, true);
    const hrac = this.vyb; if (!k && hrac) this.vyb = 0; this.vyberStan(k ? k.st : -1); if (!hrac && !this.uzky()) { if (k) { this.plan.otvor(k.st); this.schema.ukaz(k.st); } else if (this.plan.otvoreny) this.plan.skry(); this.kresli(); }
  },
  /** trasa vybraného vlaku ako zoznam zastávok na tratovej čiare */
  trasaHtml(e) {
    const G = this.graf, T = G && G.vlak(this.vybV), p = T && G.poloha(T); if (!p) { this.vybV = 0; return ''; } const C = G.casy(T), m = G.meska(T, p.i), kon = p.i >= C.length - 1, nejde = G.nejde(T, p.i), zab = this.zabrate().has(T.id), s = e(this.meno(C[p.i].st)), od = Math.max(0, p.i - 1), cak = C[p.i].cak && p.stoji ? (C[p.i].cak === 'havária na trati' ? 'na trati je havária' : 'cestu má ' + e(C[p.i].cak)) : '';
    let H = `<div class="pvl"><div class="ph1"><b>${e(T.cislo)}</b><i class="${m || nejde ? 'mes' : ''}">${p.havaria ? 'havaroval' : nejde ? 'ďalej nejde' : m ? '+' + m + ' min' : 'načas'}</i><button data-a="zrusv" aria-label="Zavrieť vlak">×</button></div><p>${T.nazov ? e(T.nazov) + ', ' : ''}${e(T.z)} – ${e(T.ciel)}<br>${p.stoji ? 'Stojí v stanici ' + s : 'Ide do stanice ' + s + ', ' + Math.round(p.v * 3.6) + ' km/h'}${m && G.dovod(T, p.i) ? '<br>Dôvod: ' + e(G.dovod(T, p.i)) : ''}${cak ? '<br>Čaká: ' + cak : ''}${zab ? '<br>Vlak vedie hráč.' : ''}</p>${mimoHtml(T, e)}<ol class="ptr">${C.slice(od, od + 7).map((c, k) => { const i = od + k; return `<li class="${i < p.i ? 'bol' : i === p.i ? 'tu' : ''}"><span>${e(this.meno(c.st))}</span><time>${c.pr > 8e15 ? '–' : hm(i && !(i === p.i && p.stoji) ? c.pr : c.od)}</time></li>`; }).join('')}</ol>${C.length > od + 7 ? `<p><small>a ešte ${C.length - od - 7} zastávok, cieľ ${e(T.ciel)}</small></p>` : ''}`;
    if (T.hav && !p.havaria) H += `<p>Vlak sťahujú z trate, končí v stanici ${s}.</p>`; else if (!zab && !p.havaria && this.gvdZam && !T.vlastny) H += `<p>${GVD_ZAM}</p>`; else if (!zab && !p.havaria) H += kon ? '<p>Vlak končí jazdu.</p>' : nejde ? '<p>Vlak ostal stáť v tejto stanici a ďalej nepokračuje.</p>' : G.drzany(T, p.i) && p.stoji && C[p.i].od > teraz() ? `<div class="tl2"><button class="main" data-a="drz" data-s="-2">Pustiť zo stanice ${s}</button></div>` : `<div class="lab">Zadržať v stanici ${s}</div><div class="tl4">${[[120, '2 min'], [300, '5 min'], [600, '10 min'], [-1, 'Stáť']].map(([v, t]) => `<button data-a="drz" data-s="${v}"${v < 0 ? ' title="Do odvolania"' : ''}>${t}</button>`).join('')}</div>`; const hr = zab && this.hraci.find((x) => x.d.gvd === T.id); if (hr) H += hracTl(hr.id); H += this.stiahHtml(T, p, zab, kon || nejde); if (p.stoji) H += `<div class="tl2"><button data-a="plan" data-st="${C[p.i].st}">Koľajisko stanice ${s}</button></div>`; return H + '</div>';
  },
  /** stiahnutie z trate: vlak mimo grafikonu môže každý výpravca, vlak podľa grafikonu len správca (stráži to server) */
  stiahHtml(T, p, zab, kon) {
    if (kon || p.havaria || T.hav || !this.kol.novy(12) || (!T.vlastny && !this.h.spravca)) return ''; if (zab) return '<p><small>Vlak vedie hráč, preto sa nedá stiahnuť.</small></p>';
    return this.stiahP === T.id ? `<div class="lab">Naozaj stiahnuť ${T.vlastny ? 'vlak' : 'vlak podľa grafikonu'}?</div><div class="tl2"><button class="main" data-a="stiah" data-id="${T.id}" data-k="1">Áno, stiahnuť</button><button data-a="stiah" data-id="${T.id}" data-k="0">Nechať ísť</button></div>` : `<div class="tl2"><button data-a="stiah" data-id="${T.id}" data-k="2">Stiahnuť z trate</button></div>`;
  },
  stiahni(id, k) {
    const G = this.graf, T = G.vlak(id), now = teraz(); let p = T && G.poloha(T, now); if (k !== 1 || !p) { this.stiahP = k === 2 ? id : 0; return this.zoznam(true); } this.stiahP = 0; if (this.zabrate().has(id)) return this.h.toast('Vlak práve vedie hráč, stiahnuť sa nedá.', 'bad');
    if (T.vlastny) this.kol.spoj().posli({ k: 'vyp', kom: 'ukonci', id }); else { const C = G.casy(T); let i = p.i; if (p.stoji && C[i].od < now + 9000 && i < C.length - 1) i++; const pr = i === p.i && p.stoji ? now : C[i].pr, cas = Math.round(Math.max(now + 6000, Math.min(pr + 60000, i < C.length - 1 ? C[i].od - 1500 : pr + 60000))); /* zmizne, kým ešte stojí v stanici */ this.posli({ typ: 'stiahni', gvd: id, cas }); }
    this.zapis('Ty', `${T.cislo}, v najbližšej stanici ukončíte jazdu.`); this.zapis(T.cislo, 'Rozumiem, končím jazdu.'); this.zoznam(true); this.kresli();
  },
  zoznamPult(B, e) {
    const old = B.querySelector('input[data-i="text"]'), val = old ? old.value : '', t = teraz(), G = this.graf, q = this.hraci.find((x) => x.id === this.vyb), A = [], N = { o: 0, r: 0, n: 0 }; if (G) { const Z = this.zabrate(); for (const T of G.dnes(t)) { if (Z.has(T.id)) continue; const p = G.poloha(T, t); if (!p) continue; N[druhPultu(T)]++; const m = G.nejde(T, p.i) ? 0 : G.meska(T, p.i); if (m) A.push({ T, p, m }); } A.sort((a, b) => b.m - a.m); }
    let H = `<input data-i="hlad" type="text" placeholder="Hľadať číslo vlaku alebo stanicu" value="${e(this.hlad)}"><div data-o="av">${this.hlad.trim() ? this.vlakyHtml() : ''}</div><div class="pfi">${[['o', 'Osobné', N.o], ['r', 'Rýchliky', N.r], ['n', 'Nákladné', N.n], ['m', 'Meškajú', A.length]].map(([f, n, c]) => `<button data-a="filt" data-f="${f}" aria-pressed="${this.filt === f}"><u class="f-${f}"></u>${n} <b>${c}</b></button>`).join('')}</div>`;
    for (const x of (this.hav || []).filter((x) => x.koniec > t)) H += `<div class="vyp hav"><b>Havária: ${e([...x.hraci.map((u) => u.cislo), ...(x.ai ? [x.ai.cislo] : [])].join(' a '))}</b><small>${x.stanica >= 0 ? 'pri stanici ' + e(this.meno(x.stanica)) + ', ' : ''}${x.prace ? 'odpratáva sa, hotové práce ' + x.prace + ' z 3' : 'trať je zablokovaná, treba servisný vlak'}<br>${x.verdikt ? e(x.verdikt) : 'Vyšetruje sa…'}</small></div>`;
    H += this.porHtml(e); if (this.vybV) H += this.trasaHtml(e); if (this.vStan >= 0) H += `<button class="plan${this.uzky() ? ' main' : ''}" data-a="plan">Koľajisko stanice ${e(this.meno(this.vStan))}</button>`; if (q) H += planHtml(q.d, (i) => this.meno(i), e, hm) + this.riadHtml(q, val, e); else if (!this.vybV && this.vStan < 0) H += `<p class="rada">Ťukni na vlak alebo na stanicu. ${this.gvdZam ? 'Vlak mimo grafikonu' : 'Vlak'} môžeš zadržať, v stanici prestavíš výhybky a postavíš cestu.</p>`; if (this.plan.trasa) H += '<div class="tl2"><button data-a="vlastny">Vypraviť vlak mimo grafikonu</button></div>';
    if (A.length) H += `<h3>Meškajú najviac</h3>${A.slice(0, 6).map(({ T, p, m }) => `<button class="prr" data-a="av" data-id="${T.id}"><span><b>${e(T.cislo)}</b> <small>${p.stoji ? 'stojí' : 'ide'}: ${e(this.meno(T.Z[p.i].st))}</small></span><i class="mes">+${m}</i></button>`).join('')}`;
    H += `<h3>Hráči (${this.hraci.length})</h3>${this.hraci.length ? '' : '<p>Teraz nehrá nikto iný.</p>'}${this.hraci.map((x) => `<button class="prr${x.id === this.vyb ? ' on' : ''}" data-a="vyber" data-id="${x.id}"><span><b>${e(x.id === this.cfg.id ? 'Ty' : x.meno)}</b> <small>${e(x.d.vlak)}, ${x.d.stoji >= 0 && Math.abs(x.d.v) < 0.1 ? 'stojí: ' + e(this.meno(x.d.stoji)) : x.d.st >= 0 ? 'smer: ' + e(this.meno(x.d.st)) : 'na trati'}${this.kol.popis(x.id, e)}</small></span><i class="${x.d.mes > 0 ? 'mes' : ''}">${x.d.mes > 0 ? '+' + x.d.mes : Math.round(Math.abs(x.d.v) * 3.6) + ' km/h'}</i></button>${x.id === this.vyb && x.id !== this.cfg.id && !this.h.spol.d ? '<div class="lab">Jazdiť spolu</div>' + (vDvojici(x, this.cfg.id) ? `<p>${OBSADENY}</p>` : pozvankyHtml(x.id)) : ''}`).join('')}`;
    if (!q && this.log.length) H += '<h3>Vysielačka</h3><div class="lg">' + this.log.slice().reverse().map((l) => `<p><small>${l[0]} ${e(l[1])}</small>${e(l[2])}</p>`).join('') + '</div>';
    H += this.udalostiHtml(e); const sc = B.scrollTop, akt = document.activeElement, bol = B.contains(akt) && akt.dataset.i, kde = bol ? akt.selectionStart : 0; B.innerHTML = H; B.scrollTop = sc; if (bol) { const n = B.querySelector(`input[data-i="${bol}"]`); if (n) { n.focus({ preventScroll: true }); n.setSelectionRange(kde, kde); } }
  },
  /** udalosti: rovnaké sa zlúčia do jednej s počtom */
  udalostiHtml(e) {
    const M = new Map(); for (const u of this.h.historia().slice().reverse()) { const o = M.get(u.text); if (o) o.n++; else M.set(u.text, { u, n: 1 }); } const U = [...M.values()], n = this.histV ? 60 : 4; if (!U.length) return '';
    return `<h3>Udalosti</h3>${U.slice(0, n).map(({ u, n }) => `<button class="prr" ${u.x ? `data-a="udal" data-xy="${u.x},${u.y}"` : 'disabled'}><span><b>${this.casU(u.t)}</b> <small>${e(u.text)}</small></span>${n > 1 ? `<i>${n}×</i>` : ''}</button>`).join('')}${U.length > 4 ? `<button class="prr viac" data-a="histv">${this.histV ? 'Ukázať menej' : 'Ukázať viac (' + U.length + ')'}</button>` : ''}`;
  },
};
