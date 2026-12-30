// Zápisník rušňovodiča: papier na pulte v kabíne a jeho otvorená podoba na obrazovke. Ukazuje trasu, časy a kde vlak je,
// vo voľnej jazde sa v ňom vyberá cieľ a zastávky (src/plan-jazdy.js). Pri misii sa len číta.
import * as THREE from 'three';
import { hm } from './cestovny.js';
import { MIESTA } from './zapisnik-miesta.js';

const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h !== undefined) e.innerHTML = h; return e; };
const km = (d) => (d >= 1000 ? (d / 1000).toFixed(d < 10000 ? 1 : 0).replace('.', ',') + ' km' : Math.round(d / 10) * 10 + ' m');
const IK = { hv: 'M12 3l2.7 5.8 6.3.8-4.6 4.3 1.2 6.2L12 17l-5.6 3.1 1.2-6.2L3 9.6l6.3-.8z', x: 'M6 6l12 12M18 6L6 18', sp: 'M15 5l-7 7 7 7' }, ik = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IK[n]}"/></svg>`;

export class Zapisnik {
  /** h = { app, S, plan, esc, toast, snd, hl, online, jazda, mysou, odomkni, otoc, cislo, druhyKoniec } */
  constructor(h) {
    this.h = h; this.str = ''; this.co = ''; this.kl = ''; const E = this.el = el('section', 'mt-zap'); E.hidden = true; E.setAttribute('role', 'dialog'); E.setAttribute('aria-label', 'Zápisník s trasou'); E.innerHTML = `<header><button type="button" class="sp" data-z="spat" aria-label="Späť na trasu" hidden>${ik('sp')}</button><h2></h2><button type="button" data-x data-z="zavri" aria-label="Zavrieť zápisník">${ik('x')}</button></header><div class="ob"></div>`; h.app.append(E); this.ob = E.querySelector('.ob');
    E.addEventListener('click', (e) => { const b = e.target.closest('[data-z]'); if (b && !b.disabled) { this.akcia(b.dataset.z, +b.dataset.i); if (b.isConnected) b.blur(); } });
    E.addEventListener('input', (e) => { if (e.target.dataset.h !== undefined) this.hladaj(e.target.value); }); E.addEventListener('keydown', (e) => { if (e.target.dataset.h === undefined) return; if (e.key === 'Escape') { e.preventDefault(); e.target.blur(); } else if (e.key === 'Enter') { const b = this.ob.querySelector('.vys [data-z=ciel]'); if (b) { e.preventDefault(); e.target.blur(); this.akcia('ciel', +b.dataset.i); } } e.stopPropagation(); });
    for (const n of ['pointerdown', 'wheel', 'touchstart']) E.addEventListener(n, (e) => e.stopPropagation(), { passive: true });
  }
  get otvoreny() { return !this.el.hidden; }
  misia() { const o = this.h.online(); return this.h.S.online && o && o.cp ? o.cp : null; }
  prepni() { if (this.otvoreny) this.zavri(); else this.otvor(); }
  /** str: 'trasa', 'ciel' (výber cieľa) alebo 'cez' (pridať zastávku) */
  async otvor(str = '', uvod = 0) {
    if (!this.h.jazda()) return; const m = this.misia(), P = this.h.plan; if (!m && !P.volna) return this.h.toast('Zápisník je teraz prázdny, trasu má len vlak, ktorý vedieš.'); this.uvod = uvod; this.co = m ? 'trasa' : str || (P.P ? 'trasa' : 'ciel'); this.chyba = ''; this.kl = ''; this.hlad = ''; this.za = -1; this.el.hidden = false; this.h.app.classList.add('mt-czap'); if (!uvod) this.h.odomkni(); this.h.snd.click(0.25, 'prep');
    if (!m && !P.m) { this.ob.innerHTML = '<p class="nic">Načítavam zoznam tratí…</p>'; if (!await P.graf()) { this.ob.innerHTML = '<p class="nic">Zoznam tratí sa nenačítal, skús to o chvíľu.</p>'; return; } if (!this.otvoreny) return; } this.kresli(); this.naTeraz();
  }
  zavri() { if (this.el.hidden) return; this.el.hidden = true; this.h.app.classList.remove('mt-czap'); if (!this.misia() && !this.h.plan.P) this.h.plan.zavrel = 1; this.h.snd.click(0.2, 'prep'); this.h.mysou(); }
  naTeraz() { const t = this.ob.querySelector('.tu'); if (t) this.ob.scrollTop = Math.max(0, t.offsetTop - this.ob.clientHeight * 0.35); }

  async akcia(a, i) {
    const P = this.h.plan; if (a === 'zavri') return this.zavri(); if (a === 'spat') { this.co = P.P ? 'trasa' : 'ciel'; this.za = -1; } if (a === 'zmen') this.co = 'ciel'; if (a === 'pridat') this.co = 'cez'; if (a === 'zmen' || a === 'pridat') { this.hlad = ''; this.za = -1; }
    if (a === 'hv') P.hviezda(i); this.chyba = ''; if (a === 'uber') this.chyba = await P.uber(i); if (a === 'sam') { await P.sama(); if (P.P) this.co = 'trasa'; else this.chyba = 'Odtiaľto hra cestu nenašla. Vyber cieľ sám alebo prejdi na druhý koniec vlaku.'; }
    if (a === 'ciel') { const O = P.okolie(), q = O && O.daj(i); if (this.co === 'ciel' && q && q.z) { this.za = i; this.zaD = q; } else { this.chyba = this.co === 'cez' ? await P.pridaj(i) : await P.nastav([i]); if (!this.chyba) this.hotovo(i); } }
    if (a === 'okl') { this.chyba = await P.nastav([i]); if (!this.chyba) this.hotovo(i); }
    if (a === 'otoc') { if (Math.abs(this.h.S.v) > 0.05) this.chyba = 'Najprv zastav, potom prejdeš na druhý koniec vlaku.'; else { const f = this.h.S.flip, r = this.h.S.rv; this.h.otoc(); if (this.h.S.flip === f && this.h.S.rv === r && !this.h.otocene()) return this.kresli(1); this.chyba = await P.nastav([i]); if (!this.chyba) this.hotovo(i); } }
    this.kl = ''; this.kresli(1); if (a === 'spat' || a === 'ciel' || a === 'sam') this.naTeraz(); else if (a === 'zmen' || a === 'pridat') this.ob.scrollTop = 0;
  }
  hotovo(i) { const p = this.co === 'cez', P = this.h.plan; this.co = 'trasa'; this.za = -1; this.h.snd.click(0.3, 'prep'); this.h.toast(p ? `Zastávka <b>${this.h.esc(P.meno(i))}</b> je v pláne.` : `Cieľ <b>${this.h.esc(P.meno(P.P ? P.P.ciel : i))}</b> je v pláne. Výhybky sa prestavia samy.`, 'ok'); if (this.uvod) this.zavri(); }

  // ---------------------------------------------------------------- stránky
  /** riadky trasy, spoločné pre obrazovku aj papier na pulte */
  riadky() {
    const m = this.misia(), P = this.h.plan, S = this.h.S, t = Date.now(); if (m) { const mes = m.zav ? 0 : this.h.online().meskanie(); return { n: m.cislo || 'Vlak', ciel: m.ciel, i: m.i, mes, B: m.body.map((b, k) => ({ st: b.st, k, pr: b.pr, od: b.od, zast: b.zast !== false, bol: k < m.i - 1 || (k < m.i && S.stopped !== b.st), tu: k === m.i - 1 && S.stopped === b.st && S.v === 0, dalsia: k === m.i, skut: b.skut || 0, vyn: b.stav === 'vynechana' })).filter((b) => P.meno(b.st)), misia: 1, zav: m.zav }; }
    const p = P.P; if (!p) return null; return { n: this.h.cislo(), ciel: p.ciel, i: p.i, mes: P.meska(), B: p.body.map((b, k) => ({ st: b.st, k, pr: b.pr, od: b.od, zast: b.zast, cez: b.cez, tu: S.v === 0 && S.stopped === b.st && k >= p.i - 1 && k <= p.i, bol: k < p.i, dalsia: k === p.i, skut: b.skut || 0 })), este: P.este() };
  }
  kresli(hned) {
    if (this.el.hidden) return; const m = this.misia(), P = this.h.plan, e = this.h.esc; if (m) this.co = 'trasa'; else if (this.co === 'trasa' && !P.P) this.co = 'ciel'; const H = this.co === 'trasa' ? this.trasaH(e) : this.cielH(e, hned); if (H === null || H === this.kl) return; this.kl = H; const n = this.ob.scrollTop, f = document.activeElement, pis = f && f.dataset && f.dataset.h !== undefined && this.el.contains(f) ? f.selectionStart : -1;
    this.el.querySelector('h2').textContent = this.co === 'trasa' ? 'Trasa vlaku' : this.co === 'cez' ? 'Pridať zastávku' : P.P ? 'Zmeniť cieľ' : 'Kam pôjdeš?'; this.el.querySelector('.sp').hidden = this.co === 'trasa' || !P.P; this.ob.innerHTML = H; this.ob.scrollTop = n; if (this.co !== 'trasa' && this.hlad) this.hladaj(this.hlad); if (pis >= 0) { const q = this.ob.querySelector('[data-h]'); if (q) { q.focus({ preventScroll: true }); q.setSelectionRange(pis, pis); } }
  }
  trasaH(e) {
    const R = this.riadky(), P = this.h.plan; if (!R) return ''; const c = P.caka(), mes = R.mes, z = R.B[R.B.length - 1], pos = Math.max(0, mes) * 60000, kon = z && z.pr + pos;
    const rad = R.B.map((b) => { const pl = b.k ? b.pr : b.od, sk = b.skut || (b.bol ? 0 : pl + pos), zm = sk && Math.abs(sk - pl) >= 60000; return `<li class="${b.tu ? 'tu' : b.bol ? 'bol' : b.dalsia ? 'dal' : ''}${b.zast ? '' : ' prej'}"><i></i><span>${e(P.meno(b.st))}${b.tu ? '<small>tu stojíš</small>' : b.dalsia && !b.bol ? `<small>${b.st === R.ciel && b === z ? 'cieľ' : 'najbližšia'}, ${km(this.kdal(b.st))}</small>` : b.vyn ? '<small>vynechaná</small>' : b.cez && !b.bol ? '<small>tvoja zastávka</small>' : ''}</span><b>${hm(pl)}${zm && !R.zav ? `<s class="${sk > pl ? 'mes' : 'skor'}">${hm(sk)}</s>` : ''}</b>${b.cez && !b.bol && !R.misia ? `<button type="button" data-z="uber" data-i="${b.st}" aria-label="Zrušiť zastávku ${e(P.meno(b.st))}">${ik('x')}</button>` : '<em></em>'}</li>`; }).join('');
    return `<div class="hl"><b>${e(P.meno(R.ciel))}</b><span>${e(R.n)}${R.este ? ', ešte ' + km(R.este) : ''}${kon && !R.zav ? ', príchod o ' + hm(kon) : ''}</span>${!R.zav && mes > 1 ? `<span class="mes">Meškáš ${mes} min</span>` : ''}</div>${c ? `<p class="cak">${e(c)}</p>` : ''}${this.chyba ? `<p class="cak">${e(this.chyba)}</p>` : ''}<ol>${rad}</ol>${R.misia ? '<p class="nic">Trasu misie určuje jej poriadok, meniť sa nedá.</p>' : '<div class="tl"><button type="button" class="hlv" data-z="zmen">Zmeniť cieľ</button><button type="button" data-z="pridat">Pridať zastávku</button></div>'}`;
  }
  kdal(st) { const q = this.h.plan.st[st], c = this.h.plan.h.center; return Math.hypot(q.x - c.x, q.z - c.z); }
  polozka(i, q, e, pozn = '') { const P = this.h.plan, o = P.oblubene().includes(i), s = P.st[i]; return `<li><button type="button" class="vy" data-z="ciel" data-i="${i}"${q ? '' : ' disabled'}><b>${e(s.name)}</b><small>${q ? `${km(q.d)}, asi ${this.cas(q.d)}${q.z ? ', za tebou' : ''}` : 'z tejto trate sa tam nedostaneš'}${pozn ? ', ' + pozn : ''}</small></button><button type="button" class="hv" data-z="hv" data-i="${i}" aria-pressed="${o}" aria-label="${o ? 'Odobrať z obľúbených' : 'Pridať medzi obľúbené'}: ${e(s.name)}">${ik('hv')}</button></li>`; }
  cas(d) { const m = Math.max(1, Math.round(d / 1000)); return m < 60 ? m + ' min' : `${Math.floor(m / 60)} h${m % 60 ? ' ' + (m % 60) + ' min' : ''}`; }
  cielH(e, hned) {
    // zoznam sa počas výberu neprekresľuje sám, aby neutekal pod prstom
    if (!hned && this.kl) return null; const P = this.h.plan, cez = this.co === 'cez'; const { O, bl, dal } = P.ponuky(); this.O = O; const daj = (i) => (O ? O.daj(i) : null);
    if (this.za >= 0) { const q = this.zaD, n = e(P.meno(this.za)), ide = Math.abs(this.h.S.v) > 0.05; return `<div class="hl"><b>${n} je za tebou</b><span>${km(q.d)} opačným smerom</span></div>${this.chyba ? `<p class="cak">${e(this.chyba)}</p>` : ''}<p class="nic">${ide ? 'Najprv zastav. Potom prejdeš na druhý koniec vlaku a pôjdeš tam priamo.' : this.h.druhyKoniec()}</p><div class="tl st"><button type="button" class="hlv" data-z="otoc" data-i="${this.za}"${ide ? ' disabled' : ''}>Prejsť na druhý koniec a ísť</button>${q.okl ? `<button type="button" data-z="okl" data-i="${this.za}">Ísť okľukou, ${km(q.okl)}</button>` : ''}<button type="button" data-z="zmen">Vybrať inú stanicu</button></div>`; }
    const ob = P.oblubene(), nap = P.naposledy().filter((i) => !ob.includes(i)).slice(0, 4), sek = (n, L) => (L.length ? `<h3>${n}</h3><ul>${L.join('')}</ul>` : '');
    return `${cez || P.P ? '' : '<p class="uv">Vyber cieľovú stanicu. Výhybky sa po ceste prestavia samy a výpravca uvidí, kam ideš.</p>'}${this.chyba ? `<p class="cak">${e(this.chyba)}</p>` : ''}<input type="search" data-h placeholder="Hľadať stanicu alebo obec" aria-label="Hľadať stanicu alebo obec" autocomplete="off" enterkeyhint="go" value="${e(this.hlad || '')}"><div class="vys" hidden></div><div class="zoz">${cez ? '' : sek('Obľúbené', ob.map((i) => this.polozka(i, daj(i), e)))}${sek('Blízke stanice', bl.map((q) => this.polozka(q.i, q, e)))}${cez ? '' : sek('Ďalej', dal.map((q) => this.polozka(q.i, q, e)))}${cez ? '' : sek('Naposledy', nap.map((i) => this.polozka(i, daj(i), e)))}${bl.length || dal.length ? '' : '<p class="nic">Pred vlakom sa trať končí. Skús hľadať stanicu za tebou.</p>'}</div>${cez || P.P ? '' : '<div class="tl"><button type="button" data-z="sam">Vyber za mňa</button></div>'}`;
  }
  hladaj(t) {
    this.hlad = t; const V = this.ob.querySelector('.vys'), Z = this.ob.querySelector('.zoz'); if (!V) return; const q = t.trim(); V.hidden = !q; Z.hidden = !!q; if (!q) return; const e = this.h.esc, HL = this.h.hl; HL.nacitaj(() => { if (this.hlad === t && this.otvoreny) this.vysledky(q, V, e, HL); }); this.vysledky(q, V, e, HL);
  }
  vysledky(q, V, e, HL) { if (!V.isConnected) return; const r = HL.najdi(q, 8, 6), daj = (i) => (this.O ? this.O.daj(i) : null), L = [...r.st.map((s) => this.polozka(s.st, daj(s.st), e)), ...r.ob.filter((o) => !r.st.some((s) => s.st === o.st)).map((o) => this.polozka(o.st, daj(o.st), e, `najbližšie k obci ${e(o.n)}`))]; const H = L.length ? `<ul>${L.join('')}</ul>` : '<p class="nic">Taká stanica ani obec v zozname nie je.</p>'; if (V.hs !== H) { V.hs = H; V.innerHTML = H; } }

  // ---------------------------------------------------------------- papier v kabíne
  /** položí papier na pult a pridá ho medzi prvky, na ktoré sa dá kliknúť */
  doKabiny(C, id) {
    if (!C || C.zapisnik) return; const M = MIESTA[id] || MIESTA[String(id).replace(/[a-z]+$/, '')]; C.zapisnik = 1; if (!M || !C.prvky) { C.zapisnik = 2; return; } if (!this.cv) { this.cv = document.createElement('canvas'); this.cv.width = 384; this.cv.height = 512; this.tx = new THREE.CanvasTexture(this.cv); this.tx.colorSpace = THREE.SRGBColorSpace; this.tx.anisotropy = 8; this.papier = new THREE.MeshStandardMaterial({ map: this.tx, roughness: 0.9, metalness: 0 }); this.doska = new THREE.MeshStandardMaterial({ color: 0x3a2a1e, roughness: 0.8 }); this.kresliPapier(1); }
    const [x, y, z, nx, ny, nz, w, h, papier] = M, os = C.os || 0, dva = C.levers && C.levers.length > 1 && C.levers[1]; for (const m of dva ? [1, -1] : [1]) { const G = new THREE.Group(), up = new THREE.Vector3(nx * m, ny, nz * m), dole = new THREE.Vector3(0, 0, m), vp = new THREE.Vector3().crossVectors(up, dole).normalize(); dole.crossVectors(vp, up).normalize(); G.matrixAutoUpdate = true; G.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(vp, dole.clone().negate(), up)); G.position.set(x * m, y, z * m + (m < 0 ? 2 * os : 0)).addScaledVector(up, 0.004);
      const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), this.papier); p.position.z = papier ? 0.002 : 0.005; G.add(p); if (!papier) { const d = new THREE.Mesh(new THREE.BoxGeometry(w + 0.012, h + 0.012, 0.006), this.doska); G.add(d); } G.userData.zapisnik = 1; C.scene.add(G); }
    C.prvky.push({ id: 'zapisnik', p: [x, y + 0.006, z], r: Math.max(0.07, Math.min(w, h) * 0.62) });
  }
  /** papier sa kreslí len pri zmene */
  kresliPapier(nutne) {
    if (!this.cv) return; const R = this.riadky(), P = this.h.plan; let L = [], k = 'prazdny'; if (R) { const i = Math.max(0, R.B.findIndex((b) => b.dalsia)), od = Math.max(0, Math.min(R.B.length - 9, i - 2)); L = R.B.slice(od, od + 9); k = JSON.stringify([R.n, R.ciel, L.map((b) => [b.st, b.pr, b.bol, b.tu, b.dalsia])]); } if (k === this.pk && !nutne) return; this.pk = k;
    const g = this.cv.getContext('2d'), W = 384, H = 512, F = 'BarlowT, "Segoe UI", system-ui, sans-serif', orez = (t, w) => { if (g.measureText(t).width <= w) return t; while (t.length > 2 && g.measureText(t + '…').width > w) t = t.slice(0, -1); return t + '…'; }; g.fillStyle = '#f3efe2'; g.fillRect(0, 0, W, H); g.fillStyle = '#23405f'; g.fillRect(0, 0, W, 74); g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.font = `600 22px ${F}`; g.fillText(orez(R ? R.n : 'Zápisník', W - 32), 16, 22); g.font = `700 30px ${F}`; g.fillText(orez(R ? P.meno(R.ciel) : 'Kam pôjdeš?', W - 32), 16, 52); g.strokeStyle = '#c9c1aa'; g.lineWidth = 2; for (let i = 0; i < 9; i++) { const y = 74 + (i + 1) * 47; g.beginPath(); g.moveTo(12, y); g.lineTo(W - 12, y); g.stroke(); }
    L.forEach((b, i) => { const y = 74 + i * 47 + 24; if (b.dalsia && !b.bol) { g.fillStyle = '#ffe08a'; g.fillRect(6, y - 22, W - 12, 44); } g.fillStyle = b.bol && !b.tu ? '#8d8878' : '#1c1f1c'; g.font = `${b.zast ? 600 : 400} 26px ${F}`; g.fillText(orez(P.meno(b.st), W - 120), 16, y); g.textAlign = 'right'; g.fillText(hm(b.k ? b.pr : b.od), W - 14, y); g.textAlign = 'left'; }); if (!R) { g.fillStyle = '#1c1f1c'; g.font = `400 26px ${F}`; ['Klikni sem a vyber', 'cieľovú stanicu.'].forEach((t, i) => g.fillText(t, 16, 98 + i * 47)); } this.tx.needsUpdate = true;
  }
  krok(dt) { if ((this.tk = (this.tk || 0) + dt) < 0.5) return; this.tk = 0; if (!this.h.jazda()) { if (this.otvoreny) { this.el.hidden = true; this.h.app.classList.remove('mt-czap'); } return; } this.kresliPapier(); if (this.otvoreny) this.kresli(); }
}
