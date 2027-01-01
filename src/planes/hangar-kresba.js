// Hangár: nápisy, grafity, sprej, značky a vlastné obrázky na krídle. Obdoba kresby v depe (src/depo.js uKresba), vrstvy a ich kreslenie sú spoločné (src/nalepky.js, src/vlastne-znacky.js).
// Súradnice vrstvy sú v tisícinách plátna krídla: x zľava doprava, y od nosa dozadu, s = 0 obe strany, 1 zvrchu, 2 zospodu.
import * as THREE from 'three';
import { GRAF, PISMA, PRUHY } from '../nalepky.js';
import { TVARY, ZNAKY, NOVY_ZNAK, pripravSubor, zabudniZnacku } from '../vlastne-znacky.js';
import { CENY } from './rogala.js';

const VRSTVA = { text: 'Nápis', graf: 'Kresba', pruh: 'Pruh', sprej: 'Sprej', znak: 'Zložená značka', obr: 'Vlastný obrázok' }, ZN_STAV = { caka: 'čaká na schválenie', ok: 'schválený', nie: 'zamietnutý' };
const NAJ = 12, BOD = new THREE.Vector2(), RAY = new THREE.Raycaster(), med = (x, a, b) => Math.max(a, Math.min(b, x));
/** vrstvy, ktoré sa dajú kúpiť: bez prázdneho spreja, nevybraného obrázka a prázdneho nápisu */
export const uplne = (d) => { if (!d.v) return d; const v = d.v.filter((q) => (q.t === 'sprej' ? q.b.length : q.t === 'obr' ? q.k : q.t === 'text' ? q.w : 1)), o = { ...d, v }; if (!v.length) delete o.v; return o; };

/** metódy triedy Hangar */
export const Kresba = {
  uKresba() {
    const { esc, suma } = this.h, u = this.up, V = u.d.v || [], v = V[u.i], pos = (n, k, a, b, j) => `<label class="dp-pos">${n}<input type="range" min="${a}" max="${b}" step="1" data-w="${k}" value="${v[k]}"><output>${Math.round(v[k] / (j === '%' ? 10 : 1))}${j}</output></label>`, vyb = (M) => `<div class="dp-cip">${M.map((n, i) => `<button type="button" data-kk="${i}" aria-pressed="${i === v.k}">${Array.isArray(n) ? n[0] : n}</button>`).join('')}</div>`;
    const meno = (q) => (q.t === 'text' ? esc(q.w) : q.t === 'graf' ? GRAF[q.k][0] : q.t === 'pruh' ? PRUHY[q.k] + ' pruh' : q.t === 'znak' ? 'Značka ' + (q.w ? esc(q.w) : TVARY[q.k][0]) : q.t === 'obr' ? esc(((this.G.znacky || []).find((z) => z.id === q.k) || { nazov: 'Obrázok' }).nazov) : 'Sprej');
    let H = `<div class="dp-seg"><button type="button" data-po="malz">Krídlo zvrchu</button><button type="button" data-po="mals">Krídlo zospodu</button></div><h3>Pridať na krídlo <small>najviac ${NAJ} vrstiev</small></h3><div class="dp-seg dp-prid">${Object.entries(VRSTVA).map(([k, n]) => `<button type="button" data-pr="${k}"${V.length >= NAJ ? ' disabled' : ''}>${n}<small>${suma(CENY[k])}</small></button>`).join('')}</div>`;
    if (V.length) H += `<ul class="dp-vr">${V.map((q, i) => `<li class="${i === u.i ? 'on' : ''}"><button type="button" data-i="${i}" aria-pressed="${i === u.i}"><i style="background:${q.t === 'sprej' && q.b.length ? q.b[0].c : q.c}"></i>${meno(q)}</button><button type="button" data-hore="${i}" aria-label="Presunúť navrch"${i < V.length - 1 ? '' : ' disabled'}>▲</button><button type="button" data-x="${i}" aria-label="Zmazať vrstvu">✕</button></li>`).join('')}</ul>`;
    if (v && v.t !== 'sprej') H += `<div class="dp-vrd">${v.t === 'text' ? `<label class="dp-po">Text<input type="text" maxlength="28" data-w="w" value="${esc(v.w)}"></label>${vyb(PISMA)}` : v.t === 'graf' ? vyb(GRAF) : v.t === 'znak' ? `<h4>Tvar</h4>${vyb(TVARY)}<h4>Znak v strede</h4><div class="dp-cip">${ZNAKY.map((n, i) => `<button type="button" data-zm="${i}" aria-pressed="${i === v.m}">${n[0]}</button>`).join('')}</div><label class="dp-po">Písmená <small>najviac 8</small><input type="text" maxlength="8" data-w="w" data-prazdne value="${esc(v.w)}"></label>` : v.t === 'obr' ? this.uObrazky(v) : vyb(PRUHY)}${v.t === 'obr' ? '' : `<div class="dp-f"><label>${v.t === 'znak' ? 'Plocha' : 'Farba'}<input type="color" data-w="c" value="${v.c}"></label><label>${v.t === 'znak' ? 'Okraj' : 'Druhá farba'}<input type="color" data-w="d" value="${v.d}"></label>${v.t === 'znak' ? `<label>Znak a písmená<input type="color" data-w="e" value="${v.e}"></label>` : ''}</div>`}${v.t === 'pruh' ? '' : pos('Do strany', 'x', 0, 1000, '%')}${pos('Dozadu', 'y', 0, 1000, '%')}${pos('Veľkosť', 'h', v.t === 'pruh' ? 30 : 100, v.t === 'pruh' ? 700 : 1200, '%')}${v.t === 'pruh' ? '' : pos('Natočenie', 'r', -90, 90, '°')}<div class="dp-seg">${['Obe strany', 'Zvrchu', 'Zospodu'].map((n, i) => `<button type="button" data-ss="${i}" aria-pressed="${i === v.s}">${n}</button>`).join('')}</div></div>`;
    if (v && v.t === 'sprej') H += `<div class="dp-vrd"><div class="dp-f"><label>Farba spreja<input type="color" data-spf value="${u.farba}"></label></div><label class="dp-pos">Hrúbka<input type="range" min="8" max="200" data-sph value="${u.hr}"><output>${u.hr}</output></label><div class="dp-g"><button type="button" data-spz${v.b.length ? '' : ' disabled'}>Vrátiť ťah</button><button type="button" data-spk>${u.sprej ? 'Hotovo' : 'Sprejovať ďalej'}</button></div></div>`;
    return H;
  },
  kresbaKlik() {
    const u = this.up, V = u.d.v || [], v = V[u.i], D = this.T, pri = (s, f) => D.querySelectorAll(s).forEach((b) => { b.onclick = () => { f(b); this.zmena(); this.tip(); }; });
    D.querySelectorAll('[data-po]').forEach((b) => { b.onclick = () => this.pohlad(b.dataset.po); });
    pri('[data-pr]', (b) => { const t = b.dataset.pr, n = { t, x: 500, y: t === 'pruh' ? 420 : 480, h: t === 'pruh' ? 90 : t === 'graf' ? 420 : 200, r: 0, c: t === 'text' ? '#ffffff' : '#ffc21f', d: '#c8322a', k: t === 'text' ? 2 : 0, s: 0 }; if (t === 'text') n.w = 'Moje krídlo'; if (t === 'znak') Object.assign(n, NOVY_ZNAK, { m: 11, h: 400 }); if (t === 'obr') { const z = (this.G.znacky || []).find((q) => q.stav !== 'nie'); Object.assign(n, { h: 400, k: z ? z.id : 0 }); } if (t === 'sprej') Object.assign(n, { b: [] }); u.sprej = t === 'sprej' ? 1 : 0; u.d.v = [...V, n]; u.i = V.length; if (this.ph !== 'mals') this.pohlad('malz'); });
    pri('[data-i]', (b) => { u.i = +b.dataset.i; u.sprej = 0; }); pri('[data-x]', (b) => { V.splice(+b.dataset.x, 1); if (!V.length) delete u.d.v; u.i = -1; u.sprej = 0; }); pri('[data-hore]', (b) => { const i = +b.dataset.hore; [V[i], V[i + 1]] = [V[i + 1], V[i]]; u.i = i + 1; }); pri('[data-kk]', (b) => { v.k = +b.dataset.kk; }); pri('[data-zm]', (b) => { v.m = +b.dataset.zm; }); pri('[data-zo]', (b) => { v.k = +b.dataset.zo; });
    pri('[data-ss]', (b) => { v.s = +b.dataset.ss; if (v.s) this.pohlad(v.s === 1 ? 'malz' : 'mals'); }); pri('[data-spz]', () => { v.b.pop(); }); pri('[data-spk]', () => { u.sprej = u.sprej ? 0 : 1; });
    const ob = D.querySelector('[data-obr]'); if (ob) ob.onchange = () => { if (ob.files[0]) this.nahrajObrazok(ob.files[0], v); }; D.querySelectorAll('[data-zx]').forEach((b) => { b.onclick = () => { if (!b.dataset.iste) { b.dataset.iste = 1; b.textContent = 'Naozaj zmazať?'; return; } this.zmazObrazok(+b.dataset.zx); }; });
    D.querySelectorAll('[data-w]').forEach((e) => { const k = e.dataset.w, posuv = e.type === 'range'; e.oninput = () => { if (k === 'w') { if (!e.value.trim() && e.dataset.prazdne === undefined) return; v.w = e.value.trim(); } else v[k] = posuv ? Math.round(+e.value) : e.value; if (posuv) { e.nextElementSibling.textContent = k === 'r' ? v[k] + '°' : Math.round(v[k] / 10) + '%'; this.hrubo(1); } this.kMen = 1; }; if (posuv) e.onchange = () => this.hrubo(0); });
    const f = D.querySelector('[data-spf]'), h = D.querySelector('[data-sph]'); if (f) f.oninput = () => { u.farba = f.value; }; if (h) h.oninput = () => { u.hr = +h.value; h.nextElementSibling.textContent = h.value; };
  },
  uObrazky(v) {
    const { esc, cfg } = this.h, Z = this.G.znacky || []; if (!cfg.hrac) return '<p class="dp-p">Vlastné obrázky môžeš nahrať po prihlásení.</p>';
    return `${Z.length ? `<ul class="dp-zn">${Z.map((q) => `<li><button type="button" data-zo="${q.id}" aria-pressed="${q.id === v.k}"${q.stav === 'nie' ? ' disabled' : ''}>${esc(q.nazov)}<small>${ZN_STAV[q.stav]}</small></button><button type="button" data-zx="${q.id}">Zmazať</button></li>`).join('')}</ul>` : ''}${Z.length < 6 ? '<label class="dp-po dp-nahraj">Nahrať obrázok <small>PNG, JPG alebo WebP</small><input type="file" accept="image/png,image/jpeg,image/webp" data-obr></label>' : ''}<p class="dp-p">Obrázok najprv schváli správca, dovtedy ho na krídle vidíš len ty. Obrázky máš spoločné s vlakmi v My Trains. Použi len vlastnú kresbu alebo obrázok, ktorý smieš použiť.</p>`;
  },
  async nahrajObrazok(f, v) {
    let obr; try { obr = await pripravSubor(f); } catch (e) { return this.sprava(e.message, true); }
    const r = await this.posli({ akcia: 'znacka', obr, nazov: f.name.replace(/\.[a-z]+$/i, '').slice(0, 30) }, () => 'Obrázok je nahraný.'); if (!r) return; if (this.up) { v.k = r.znacka; this.zmena(); } else this.obsah();
  },
  async zmazObrazok(id) {
    const r = await this.posli({ akcia: 'zmazznacku', id }, () => 'Obrázok je zmazaný.'); if (!r) return; zabudniZnacku(id); const u = this.up, bez = (d) => { if (d.v) { d.v = d.v.filter((q) => q.t !== 'obr' || q.k !== id); if (!d.v.length) delete d.v; } }; if (u) { bez(u.d); bez(u.stare); u.i = -1; this.zmena(); } else this.obsah();
  },
  /** počas ťahania sa kreslí menšie plátno, aby to bolo plynulé */
  hrubo(on) { const q = this.miesto().R; if (!q) return; if (on) { if (!q.plne) { q.plne = q.w; q.w = Math.min(q.w, 1024); } } else if (q.plne) { q.w = q.plne; q.plne = 0; q.kF = ''; this.kMen = 1; } },
  /** bod na krídle pod ukazovateľom: { x, y v tisícinách, s = strana } */
  naKridle(e) { const R = this.miesto().R; if (!R) return null; BOD.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2); this.h.cam.updateMatrixWorld(); RAY.setFromCamera(BOD, this.h.cam); const p = RAY.intersectObjects([R.v, R.s], false)[0]; return p ? { x: p.uv.x * 1000, y: (1 - p.uv.y) * 1000, s: p.object === R.v ? 1 : 2 } : null; },
  /** začiatok ťahania po krídle: sprej alebo posun vybranej vrstvy; null = otáča sa pohľad */
  chyt(e) {
    const u = this.up, v = u && u.sek === 'napis' && u.d.v && u.d.v[u.i]; if (!v || (v.t === 'sprej' && !u.sprej)) return null; const p = this.naKridle(e); if (!p) return null; const cele = (x, n) => med(Math.round(x), 0, n);
    if (v.t === 'sprej') {
      if (v.b.length >= 60 || v.b.reduce((a, q) => a + q.p.length, 0) > 3800) { this.sprava('Táto vrstva je plná, pridaj ďalší sprej.', true); return null; } const T = { c: u.farba, w: u.hr, s: p.s, p: [cele(p.x * 4, 4000), cele(p.y, 1000)] }; v.b.push(T); this.hrubo(1); this.kMen = 1;
      return (q) => { const n = this.naKridle(q); if (!n || n.s !== T.s || T.p.length > 396) return; const a = cele(n.x * 4, 4000), b = cele(n.y, 1000), l = T.p.length; if (Math.hypot((a - T.p[l - 2]) * 0.65, b - T.p[l - 1]) < 12) return; T.p.push(a, b); this.kMen = 1; };
    }
    if (v.s && v.s !== p.s) return null; const dx = v.x - p.x, dy = v.y - p.y; this.hrubo(1);
    return (q) => { const n = this.naKridle(q); if (!n || n.s !== p.s) return; if (v.t !== 'pruh') v.x = cele(n.x + dx, 1000); v.y = cele(n.y + dy, 1000); for (const k of ['x', 'y']) { const i = this.T.querySelector(`[data-w="${k}"]`); if (i) { i.value = v[k]; i.nextElementSibling.textContent = Math.round(v[k] / 10) + '%'; } } this.kMen = 1; };
  },
};
