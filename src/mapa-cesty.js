// Hlavné cesty a autá hráčov na Mape. Cesty ležia pod traťami, dajú sa vypnúť v lište a pri pohľade na celé Slovensko z nich vidno len diaľnice a cesty I. triedy.
// Údaje sú z OpenStreetMap, assets/cesty-mapa.json vyrába tools/cesty-mapa.py; stiahnu sa, až keď je Mapa otvorená a cesty zapnuté.
// Autá sú v this.auta = [{ id, meno, x, y, a, v, t: 'auto' | 'taxi', n: názov vozidla, ciel: stanica alebo -1, vek }], vlastné dáva MYTN.sofer.moje().
// Sú oddelené od hráčov s vlakom: kto odstavil vlak a sadol do auta, má na Mape vlak aj auto.
const VERZIA = 1;
/** podľa triedy: od akého priblíženia, šírka, farba, okraj */
const TRIEDY = [{ z: 0, s: 2.2, f: '#f6cf62', o: '#8d7430' }, { z: 0, s: 1, f: '#fbf3d4', o: '#94957a' }, { z: 3, s: 0.8, f: '#f7f6ee', o: '#9da393' }];
const SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3L3 21h18L16 3z" fill="#5d6459"/><path d="M12 4.5v3M12 10.5v3.5M12 17v3.5" stroke="#fff" stroke-width="2"/></svg>';
/** auto zhora, predok hore */
const KAR = new Path2D('M-4.6 -7.2Q-4.4 -10 0 -10Q4.4 -10 4.6 -7.2L5 7.6Q4.8 10 0 10Q-4.8 10 -5 7.6z'), SKLO = new Path2D('M-3.5 -4.6Q0 -6.4 3.5 -4.6L3 -1.2H-3zM-3 5.2H3L3.4 7.6Q0 8.6 -3.4 7.6z');
const BOK = '<svg class="mh-au" viewBox="0 0 120 46" aria-hidden="true"><path d="M6 34V25q1-5 10-6l14-2q10-12 20-12h24q11 0 21 13l13 2q8 2 8 9v5z" fill="FARBA"/><path d="M36 17q7-7 15-7h6v8H36zM62 10h12q7 0 13 8H62z" fill="#dff0fa"/><circle cx="30" cy="35" r="9" fill="#22261f"/><circle cx="92" cy="35" r="9" fill="#22261f"/><circle cx="30" cy="35" r="4" fill="#c9cfc5"/><circle cx="92" cy="35" r="4" fill="#c9cfc5"/>TAXI</svg>';
/** cesty v jednotkách mapy, jedna hotová krivka na triedu */
export function krivky(D, X0, Y0, KY) {
  const P = TRIEDY.map(() => new Path2D()); for (const [k, p] of D.c) { let x = p[0], y = p[1]; P[k].moveTo(x / 1e4 - X0, (Y0 - y / 1e4) * KY); for (let i = 2; i < p.length; i += 2) { x += p[i]; y += p[i + 1]; P[k].lineTo(x / 1e4 - X0, (Y0 - y / 1e4) * KY); } } return P;
}
export const CESTY = {
  cestyOn() { if (this.ceOn === undefined) this.ceOn = this.h.store.get('mapaces', 1); return this.ceOn; },
  async cestyNacitaj(X0, Y0, KY) {
    if (this.ceL || (this.ceT && performance.now() - this.ceT < 60000)) return; this.ceL = 1; this.ceT = performance.now();
    try { const r = await fetch(this.subor('cesty-mapa.json?v=' + VERZIA)); if (!r.ok) throw new Error('HTTP ' + r.status); const D = await r.json(); this.ce = { P: krivky(D, X0, Y0, KY), m: D.m }; const z = this.map.querySelector('.zdr'); if (z && !z.querySelector('.ce')) z.insertAdjacentHTML('beforeend', '<i class="ce">, cesty: © OpenStreetMap</i>'); this.kresli(); } catch (e) { /* bez ciest mapa funguje ďalej, skúsi to znova o minútu */ } this.ceL = 0;
  },
  /** cesta(krivka, 0, šírka, farba) kreslí v jednotkách mapy */
  cestyMapa(cesta, z, uz, X0, Y0, KY) {
    if (!this.cestyOn()) return; if (!this.ce) { this.cestyNacitaj(X0, Y0, KY); return; }
    const r = (uz ? 0.75 : 1) * Math.min(2, 0.85 + z / 12), L = TRIEDY.map((t, k) => [t, this.ce.P[k]]).filter(([t]) => z >= t.z).reverse(); for (const [t, P] of L) cesta(P, 0, (t.s + 1.3) * r, t.o); for (const [t, P] of L) cesta(P, 0, t.s * r, t.f);
  },
  /** čísla diaľnic až po všetkých ostatných popisoch, len kde zostalo miesto */
  cestyCisla(xy, vid, z, uz, F, text) { if (!this.cestyOn() || !this.ce || z < (uz ? 2 : 1.5)) return; for (const [n, x, y] of this.ce.m) { const [a, b] = xy(x / 1e4, y / 1e4); if (vid(a, b)) text(n, a, b, `700 ${uz ? 10.5 : 12}px ${F}`, '#7a5c00', [6, 10]); } },
  /** políčko v lište: vypínač ciest */
  cestyStav() { const on = !!this.cestyOn(); return `<button type="button" data-h="cesty" aria-pressed="${on}" aria-label="Cesty na mape" title="Ukázať alebo skryť hlavné cesty">${SVG}<span>Cesty</span></button>`; },
  prepniCesty() { this.h.store.set('mapaces', this.ceOn = this.cestyOn() ? 0 : 1); },
  /** autá, ktoré práve jazdia; vlastné prvé, dlho nehlásené sa neukazujú */
  autaH() { const S = window.MYTN && window.MYTN.sofer, ja = S && S.moje && S.moje(), je = (q) => q && Number.isFinite(q.x) && Number.isFinite(q.y); return [...(je(ja) ? [{ ...ja, id: this.cfg.id, ja: 1 }] : []), ...(Array.isArray(this.auta) ? this.auta : []).filter((q) => je(q) && q.id !== this.cfg.id && !(q.vek > 60)).map((q) => this.autoTeraz(q)), ...this.bodyAuta() /* piloti sú na Mape v oboch hrách vždy, aj s vlastným počasím a časom (majiteľ 1. 1. 2027 4:35) */]; },
  /** kde je auto alebo pilot práve teraz: údaj zo servera je o vek sekúnd starý a prichádza raz za pár sekúnd, medzitým sa posúva svojím smerom a rýchlosťou (najviac 5 s, rovnako ako v 3D svete) */
  autoTeraz(q) { const s = Math.min(5, Math.max(0, (q.vek || 0) + (performance.now() - (this.tAuta || performance.now())) / 1000)) * (Math.abs(q.v) > 0.3 ? q.v : 0); if (!s || !Number.isFinite(q.a)) return q; return { ...q, x: q.x - Math.sin(q.a) * s / (111200 * Math.cos(q.y * Math.PI / 180)), y: q.y + Math.cos(q.a) * s / 111200 }; },
  vybAuto() { return this.vybA && this.autaH().find((q) => q.id === this.vybA); },
  vyberAuto(id, tu) { this.vyb = this.vybV = 0; this.vybL = ''; this.vStan = -1; this.vTrasa = null; this.vybA = id; const q = this.vybAuto(); if (q && !tu) this.priblizNa(q.x, q.y, 5); this.zoznam(true); this.kresli(); },
  menoA(q) { return q.ja ? 'Ty' : q.meno || 'Hráč'; },
  /** autá na mape: najprv miesto pre popisy, vráti kreslenie nad vlaky */
  autaMapa(g, xy, vid, uz, z, B, stitok, C) {
    this.VA = this.autaH().map((q) => { const [x, y] = xy(q.x, q.y); return { q, x, y }; }).filter((v) => vid(v.x, v.y)); for (const { q, x, y } of this.VA) B.push([x - 13, y - 13, x + 13, y + 13]); for (const { q, x, y } of this.VA) stitok(this.menoA(q) + (q.bod ? { vlak: ', vlak', liet: ', lietadlo', pesi: ', pešo', auto: ', auto' }[q.t] : q.t === 'taxi' ? ', taxík' : q.t === 'rogalo' ? ', rogalo' : ', auto') + (z > 3 ? ', ' + this.rychA(q) : ''), x, y, C.hrac);
    return () => { for (const { q, x, y } of this.VA) { if (q.id === this.vybA) { g.beginPath(); g.arc(x, y, 19, 0, 7); g.strokeStyle = C.hrac; g.lineWidth = 3; g.stroke(); } this.autoMapa(g, x, y, q, uz, C.hrac); } };
  },
  rychA(q) { return Math.abs(q.v) < 0.3 ? 'stojí' : Math.round(Math.abs(q.v) * 3.6) + ' km/h'; },
  /** koľko ľudí je v hre: s vlakom, vo vlaku aj v aute, každý raz */
  pocetH() { return new Set([...this.hraci, ...this.vezu, ...this.autaH(), ...(this.bv || []), ...this.bodyH()].map((x) => x.id)).size; },
  autaZoznam(e) { return this.autaH().filter((q) => !q.bod || q.id === this.vybA).map((q) => `<button type="button" class="mh-ri${q.id === this.vybA ? ' on' : ''}" data-au="${q.id}"><i></i><span><b>${e(this.menoA(q))}</b> ${e(this.autoPopis(q))}</span><em>${this.rychA(q)}</em></button>`).join(''); },
  autoMapa(g, x, y, q, uz, farba) { g.save(); g.translate(x, y); g.rotate(-(q.a || 0)); const k = uz ? 1.15 : 1.35; g.scale(k, k); if (q.t === 'vlak' || q.t === 'pesi') { g.beginPath(); g.arc(0, 0, q.t === 'vlak' ? 5.5 : 3.6, 0, 7); g.lineWidth = 2.4; g.strokeStyle = '#fff'; g.fillStyle = farba; g.fill(); g.stroke(); return void g.restore(); } if (q.t === 'rogalo' || q.t === 'liet') { g.beginPath(); g.moveTo(0, -9); g.lineTo(12, 6); g.lineTo(0, 2.5); g.lineTo(-12, 6); g.closePath(); g.lineJoin = 'round'; g.lineWidth = 3.2; g.strokeStyle = '#fff'; g.stroke(); g.fillStyle = farba; g.fill(); return void g.restore(); } g.lineJoin = 'round'; g.lineWidth = 3.2; g.strokeStyle = '#fff'; g.stroke(KAR); g.fillStyle = farba; g.fill(KAR); g.fillStyle = '#fff'; g.fill(SKLO); if (q.t === 'taxi') { g.fillStyle = '#ffc82e'; g.fillRect(-3, 0.4, 6, 3); } g.restore(); },
  /** „autom“, „taxíkom do stanice Zvolen“ */
  autoPopis(q) { if (q.bod && q.t !== 'auto') return { vlak: 'vo vlaku', liet: 'letí', pesi: 'pešo' }[q.t] + (q.n ? (q.t === 'vlak' ? ' ' : ', ') + q.n : ''); if (q.t === 'rogalo') return 'letí rogalom'; return (q.t === 'taxi' ? 'taxíkom' : 'autom') + (q.ciel >= 0 && this.st[q.ciel] ? ', cieľ ' + this.meno(q.ciel) : ''); },
  autoFoto(q) { return BOK.replace('FARBA', q.t === 'taxi' ? '#ffc82e' : '#d6006f').replace('TAXI', q.t === 'taxi' ? '<rect x="53" y="0" width="16" height="6" rx="1.5" fill="#22261f"/>' : ''); },
  /** karta auta: bez trasy, nastupovania a pohľadu v 3D */
  autoH(d, e, t) {
    let n = -1, m = 1e9; this.st.forEach((s, i) => { const v = Math.hypot((s.lon / 1e7 - d.x) * 73.5, (s.lat / 1e7 - d.y) * 111.3); if (v < m) { m = v; n = i; } });
    return `<div class="mh-hl"><h3 class="h">${e(this.menoA(d))}</h3><span>${d.bod && d.t !== 'auto' ? e(this.autoPopis(d)) : (d.t === 'rogalo' ? 'letí' : d.t === 'taxi' ? 'taxíkom' : 'autom') + (d.n ? ', ' + e(d.n) : '')}</span><b class="ok">${this.rychA(d)}</b>${n >= 0 ? this.pocVeta(this.pocKde(d.x, d.y, this.vyskaH(n), 1), t) : ''}</div><p>${n < 0 ? '' : m < 0.6 ? `Je pri stanici ${e(this.meno(n))}` : `Najbližšia stanica je ${e(this.meno(n))}, vzdušnou čiarou ${m < 10 ? m.toFixed(1).replace('.', ',') : Math.round(m)} km`}${d.ciel >= 0 && this.st[d.ciel] ? ', cieľ ' + e(this.meno(d.ciel)) : ''}.</p>`;
  },
};
