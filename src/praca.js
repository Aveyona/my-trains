// Práca vlaku počas online misie: nakládka a vykládka, počítanie cestujúcich a pracoviská servisného vlaku na trati.
import * as THREE from 'three';
import { Builder } from './build.js';
import { sprievodca } from './modely/vagony/ludia.js';
import { supravaVlaku } from './misie.js';

/** t = koľko sekúnd treba stáť; km = kontrolný úsek v metroch pri najviac vmax km/h */
export const PRACE = {
  nakladka: { n: 'Nakládka', t: 40 }, vykladka: { n: 'Vykládka', t: 30 },
  podbitie: { n: 'Podbíjanie koľaje', t: 50, z: 'koľaj sadla, treba ju podbiť' }, podval: { n: 'Výmena podvalov', t: 55, z: 'treba vymeniť prasknuté podvaly' }, kolajnica: { n: 'Výmena koľajnice', t: 60, z: 'na koľajnici je trhlina, treba ju vymeniť' },
  trolej: { n: 'Oprava trakčného vedenia', t: 50, z: 'uvoľnil sa záves trolejového vedenia' }, izolator: { n: 'Výmena izolátora', t: 45, z: 'na stožiari praskol izolátor' }, strom: { n: 'Odstránenie stromu', t: 40, z: 'pri koľaji leží spadnutý strom' },
  kontrola: { n: 'Kontrolná jazda', km: 1000, vmax: 40, z: 'odmeriame stav koľaje' },
};
const PRE = { trolej: ['trolej', 'izolator', 'strom', 'trolej'], podbijanie: ['podbitie', 'podbitie', 'kontrola', 'podval'], kontrola: ['kontrola', 'kontrola', 'podbitie', 'strom'], sam: ['kontrola', 'strom', 'izolator', 'kontrola'], oprava: ['podval', 'kolajnica', 'podbitie', 'strom'] };
const km = (d) => (d >= 1000 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : Math.max(0, Math.round(d / 10) * 10) + ' m');
const naMieste = (p) => p.typ === 'nakladka' || p.typ === 'vykladka';

/** doplní do poriadku prácu a posunie časy; voz = súprava, VAG = vozne */
export function naplanuj(cp, druh, voz, VAG, rnd = Math.random) {
  const B = cp.body, z = B.length - 1, posun = (i, ms) => { for (let k = i; k <= z; k++) { if (k > i || i === 0) B[k].pr += k ? ms : 0; B[k].od += ms; } }; cp.prace = [];
  if (druh === 'naklad' && voz.length) { posun(0, PRACE.nakladka.t * 1000 + 15000); cp.prace = [{ typ: 'nakladka', i: 0, g: 0 }, { typ: 'vykladka', i: z, g: 0 }]; cp.tony = tony(voz, VAG); }
  else if (druh === 'servis') {
    const T = PRE[!voz.length ? 'sam' : voz.includes('UTR') || voz.includes('UPP') ? 'trolej' : voz.includes('UKO') || voz.includes('UZE') || voz.includes('UPK') ? 'oprava' : voz.length > 2 || voz.includes('UPS') ? 'podbijanie' : 'kontrola'], U = []; for (let i = 1; i <= z; i++) if (B[i].d - B[i - 1].d > 1900) U.push(i); const n = Math.min(4, U.length, 1 + Math.floor(B[z].d / 8000)); for (let k = 0; k < n; k++) { const i = U[Math.floor((k + 0.5) * U.length / n)], typ = T[(k + (rnd() * 4 | 0)) % 4]; cp.prace.push({ typ, i, f: 0.3 + rnd() * 0.4, g: 0 }); const o = PRACE[typ]; for (let q = i; q <= z; q++) { const ms = (o.t || 60) * 1000 + 100000; B[q].pr += ms; B[q].od += ms; } }
  } else if (druh !== 'rusen') cp.ludia = { kap: voz.reduce((a, v) => a + (VAG[v] && !VAG[v].nakl ? (v === 'WR' ? 12 : v === 'WL' || v === 'LE' ? 40 : 62) : 0), 0) || 90, vo: 0, spolu: 0 };
  return cp;
}

/** vlak prevzatý z grafikonu je už naložený, v cieli sa vyloží; servisný má pracoviská pred sebou */
export function preber(cp, druh, T, VAG) {
  if (druh === 'naklad') { const voz = supravaVlaku(druh, T.nazov, T.id); cp.co = T.nazov; cp.tony = tony(voz, VAG); cp.prace = [{ typ: 'vykladka', i: cp.body.length - 1, g: 0 }]; } else if (druh === 'osobak' || druh === 'rychlik' || druh === 'ic' || druh === 'nocny') cp.ludia = { kap: druh === 'osobak' ? 200 : 420, vo: 0, spolu: 0 };
  return cp;
}
const tony = (voz, VAG) => Math.round(voz.reduce((a, v) => a + Math.max(0, (VAG[v] ? VAG[v].roz.mass : 0) - 23000), 0) / 1000);

export class Praca {
  constructor(o) { this.o = o; this.h = o.h; this.t = 0; this.tH = 0; this.d = null; }
  /** cestujúci pri zastavení: časť vystúpi, noví nastúpia; v cieli vystúpia všetci */
  zastavka(c, i) {
    const L = c.ludia, b = c.body[i]; if (!L || !b || L.i === i || !b.zast) return; L.i = i; const s = this.o.st[b.st], kon = i >= c.body.length - 1, von = kon ? L.vo : Math.round(L.vo * (0.06 + Math.random() * 0.22) * (s && s.halt ? 0.5 : 1)), volne = L.kap - L.vo + von, dnu = kon ? 0 : Math.min(volne, Math.round(L.kap * (i ? 0.05 + Math.random() * 0.13 : 0.28 + Math.random() * 0.25) * (s && s.halt ? 0.35 : 1)));
    L.vo += dnu - von; L.spolu += dnu; L.dnu = dnu; L.von = von;
  }
  /** nákladný vlak nesmie odísť, kým sa nakladá */
  drzi(c) { const p = c && c.prace && c.prace[0]; return !!(p && p.typ === 'nakladka' && !p.stav && this.h.S.stopped === c.body[0].st); }
  zostava(c) { return !!(c.prace || []).find((p) => p.typ === 'vykladka' && !p.stav); }
  hotovych(c) { return (c.prace || []).filter((p) => p.stav === 'hotova').length; }
  hovor(c, t) { this.o.radio('Dispečer údržby', `Vlak ${c.cislo}, ${t}`); }
  hotova(c, p) {
    p.stav = 'hotova'; this.d = null; const n = PRACE[p.typ].n; this.h.snd.beep(990, 0.2);
    if (p.typ === 'nakladka') this.o.radio('Výpravca', `Vlak ${c.cislo}, je naložené${c.co ? ', veziete ' + c.co : ''}. Po povolení môžete odísť.`); else if (p.typ === 'vykladka') { this.h.toast('<b>Vyložené.</b> Náklad je v cieli.', 'ok'); this.o.dokonci(); } else { const z = c.prace.filter((q) => !q.stav).length; this.hovor(c, `${n.toLowerCase()}: hotovo. ${z ? 'Zostáva pracovísk: ' + z + '.' : 'To bolo posledné pracovisko, pokračujte do cieľa.'}`); }
    this.o.cpPanel();
  }
  /** nájde na trati miesto pre pracovisko: mimo tunela, mosta, priecestia a stanice */
  miesto(c, p) {
    const { S, net, celo } = this.h; if (p.m) return net.edges[p.m.e] ? p.m : null; const B = c.body, L = B[p.i].d - B[p.i - 1].d; if (p.ciel === undefined) p.ciel = S.dist + Math.max(700, Math.min(L - 700, L * p.f)); const r0 = p.ciel - S.dist; if (r0 > 2400) return null;
    const P = net.ahead(celo(1).l, 1, 3400), W = this.h.world; for (let r = Math.max(260, r0); r < r0 + 900; r += 60) { const q = P.find((x) => r >= x.d0 && r < x.d0 + x.len); if (!q) return null; const s = q.from + q.sign * (r - q.d0), E = net.edges[q.e], v = (l, m) => l.some((x) => s > x[0] - m && s < x[1] + m); if (v(E.tu, 60) || v(E.br, 40)) continue; const a = net.at(q.e, s); if (W.crossings.some((x) => Math.hypot(x.x - a.x, x.z - a.z) < 60) || this.o.st.some((x) => Math.hypot(x.x - a.x, x.z - a.z) < 320)) continue; return (p.m = { e: q.e, s: +s.toFixed(1), d: q.sign }); }
    if (r0 < 300) p.ciel += 500; return null;
  }
  /** vzdialenosť čela vlaku od miesta, za čelom záporná */
  kolko(m) { const { net, celo, center } = this.h; for (const q of net.ahead(celo(1).l, 1, 3600)) if (q.e === m.e && (m.s - q.from) * q.sign >= 0) return q.d0 + Math.abs(m.s - q.from); const a = net.at(m.e, m.s); return -Math.max(1, Math.hypot(a.x - center.x, a.z - center.z) - 8); }
  krok(c) {
    const now = performance.now(), dt = Math.min(0.5, (now - this.t) / 1000); this.t = now; const { S } = this.h, st = S.v === 0; if (!c.prace || !c.prace.length) { if (c.ludia && c.ludia.i === undefined) this.zastavka(c, 0); return; } let akt = null;
    for (const p of c.prace) {
      if (p.stav) continue; const o = PRACE[p.typ];
      if (naMieste(p)) { const b = c.body[p.i], tu = S.stopped === b.st; if (tu && st && c.i === p.i + 1) { akt = p; p.g += dt; if (p.g >= o.t) this.hotova(c, p); } else if (p.typ === 'nakladka' && !tu && Math.abs(S.v) > 1) { p.stav = 'vynechana'; this.o.radio('Výpravca', `Vlak ${c.cislo}, odišli ste skôr, ako sa dokončila nakládka. Odmena bude nižšia.`); } break; }
      if (c.i > p.i) { p.stav = 'vynechana'; this.hovor(c, `pracovisko ${o.n.toLowerCase()} ste vynechali, urobí ho iný vlak.`); this.o.cpPanel(); continue; } if (c.i < p.i) break; akt = p; const m = this.miesto(c, p); if (!m) break; const d = (this.d = this.kolko(m));
      if (!p.h1 && d < 1700) { p.h1 = 1; this.hovor(c, o.km ? `o ${km(d)} začína kontrolný úsek dlhý 1 km, ${o.z}. Choďte najviac ${o.vmax} km/h.` : `o ${km(d)} je pracovisko: ${o.z}. Zastavte pri pracovníkoch v oranžovom.`); }
      if (o.km) { if (d < 0) { const v = Math.abs(S.v) * 3.6; if (v <= o.vmax + 3) { p.g += Math.abs(S.v) * dt; p.nad = 0; } else if (!p.nad) { p.nad = 1; this.h.toast(`Pri kontrolnej jazde choď najviac <b>${o.vmax} km/h</b>, rýchlejší úsek sa nepočíta.`, 'bad'); } if (p.g >= o.km) this.hotova(c, p); } }
      else if (st && d > -80 && d < 45) { p.g += dt; if (p.g >= o.t) this.hotova(c, p); } else if (d < -140 && !p.h2) { p.h2 = 1; this.hovor(c, 'prešli ste pracovisko. Zastavte a vráťte sa, kláves R mení smer. Ak pôjdete ďalej, práca sa nezapočíta.'); }
      break;
    }
    this.kresli(akt && akt.m && !akt.stav ? akt : null); if (now - this.tH > 400) { this.tH = now; const e = this.o.panel.querySelector('[data-pr]'); if (e) e.innerHTML = this.html(c); }
  }
  /** riadky do panela s poriadkom */
  html(c) {
    const e = this.h.esc, L = c.ludia; let H = ''; if (L) H += `<span>Vo vlaku <strong>${L.vo}</strong> ľudí${L.i !== undefined && (L.dnu || L.von) ? `, nastúpilo ${L.dnu}, vystúpilo ${L.von}` : ''} · spolu ${L.spolu}</span>`; if (c.co || c.tony) H += `<span>Náklad: ${e(c.co || 'zmiešaný')}${c.tony ? ', ' + c.tony + ' t' : ''}</span>`; const P = c.prace || [], p = P.find((q) => !q.stav); if (!P.length) return H; const tr = P.filter((q) => !naMieste(q)); if (tr.length) H += `<span>Pracoviská: hotové ${tr.filter((q) => q.stav === 'hotova').length} z ${tr.length}</span>`; if (!p) return H;
    const o = PRACE[p.typ], k = Math.min(100, Math.round(p.g / (o.t || o.km) * 100)), d = this.d; let t = ''; if (p.typ === 'nakladka') t = 'stoj v stanici, kým sa nenaloží'; else if (p.typ === 'vykladka') t = c.hotovo ? 'stoj, vykladá sa' : 'v cieľovej stanici'; else if (!p.m || c.i !== p.i || d === null) t = `medzi stanicami ${e(this.o.meno(c.body[p.i - 1].st))} a ${e(this.o.meno(c.body[p.i].st))}`; else if (o.km) t = d > 0 ? `začne o ${km(d)}, najviac ${o.vmax} km/h` : `drž najviac ${o.vmax} km/h`; else t = d >= 45 ? `o ${km(d)}, zastav pri pracovníkoch` : d > -80 ? (this.h.S.v === 0 ? 'pracuje sa, stoj' : 'zastav tu') : `${km(-d)} za tebou, vráť sa (R)`;
    return H + `<div class="boc"><b>${o.n}</b>${t}${k > 0 ? `<i class="pg"><u style="width:${k}%"></u></i>` : ''}</div>`;
  }
  skry() { if (this.G) { this.h.scene.remove(this.G); this.G.traverse((o) => { if (o.geometry && !o.userData.spol) o.geometry.dispose(); }); this.G = null; this.p = null; } this.d = null; }
  /** pracovníci, náradie a výstražné terče vedľa koľaje */
  kresli(p) {
    if (this.p !== p) { const d = this.d; this.skry(); this.d = d; if (p) this.postav(p); this.p = p; } if (!this.G) return; const t = performance.now() / 1000; this.Z.forEach((g, i) => g.userData.hyb(t * 3.2 + i * 1.7, 0.55, t + i)); this.maj.visible = t * 1.6 % 1 < 0.45;
  }
  postav(p) {
    const { net, scene } = this.h, land = this.h.world.land, a = net.at(p.m.e, p.m.s), y = net.y(p.m.e, p.m.s), nx = -a.tz, nz = a.tx, voz = (k) => net.near(a.x + nx * 4.2 * k, a.z + nz * 4.2 * k, 9, p.m.e), s = voz(1) >= voz(-1) ? 1 : -1, zem = (x, z) => { const h = land && land.t ? land.y(x, z, null) : null; return Math.max(y - 1.4, Math.min(y - 0.22, h === null ? y - 0.6 : h)); }, G = (this.G = new THREE.Group()), bod = (u, o) => { const x = a.x + a.tx * u + nx * o * s, z = a.z + a.tz * u + nz * o * s; return [x, o < 2.5 ? y - 0.24 : zem(x, z), z]; }; G.position.set(a.x, 0, a.z); const m = (this.mat = this.mat || new THREE.MeshLambertMaterial({ vertexColors: true })); this.Z = []; const strom = p.typ === 'strom';
    if (!PRACE[p.typ].km) for (const [u, o, na, c] of [[-3.4, 2.9, 1, 0xf2d022], [-1.2, 2.3, 1, 0xf2d022], [1.4, 2.5, 1, 0xf4f4ee], [3.6, 3.1, 0, 0xf2d022], [6.4, 3.4, 0, 0xc4231d]]) { const g = sprievodca(m, { hore: 0xff6a12, dole: 0x2c3a52, ciapka: c, uniforma: 0, prazdne: 1 }), q = bod(u, o); g.position.set(q[0] - a.x, q[1], q[2] - a.z); g.rotation.y = na ? Math.atan2(nx * s, nz * s) : Math.atan2(a.tx, a.tz) + u; g.traverse((x) => { if (x.isMesh) x.castShadow = true; }); G.add(g); this.Z.push(g); }
    const b = new Builder(), ry = Math.atan2(a.tx, a.tz), kv = (u, o, h, w, v, l, c) => { const q = bod(u, o); b.box(q[0] - a.x, q[1] + h, q[2] - a.z, w, v, l, c, ry); }, tyc = (u, o, h0, h1, r, c) => { const q = bod(u, o); b.rod([q[0] - a.x, q[1] + h0, q[2] - a.z], [q[0] - a.x, q[1] + h1, q[2] - a.z], r, c, 10); };
    for (const u of PRACE[p.typ].km ? [0] : [-45, 45]) { tyc(u, 2.6, -0.4, 1.75, 0.03, 0xd8d8d2); const q = bod(u, 2.6), R = new THREE.Matrix4().makeRotationX(Math.PI / 2).premultiply(new THREE.Matrix4().makeRotationY(ry)); b.geo(new THREE.CylinderGeometry(0.34, 0.34, 0.03, 24), 0xf4f4ee, R.clone().setPosition(q[0] - a.x, q[1] + 1.85, q[2] - a.z)); b.geo(new THREE.CylinderGeometry(0.28, 0.28, 0.045, 24), 0xff6a12, R.clone().setPosition(q[0] - a.x, q[1] + 1.85, q[2] - a.z)); }
    if (!PRACE[p.typ].km) { kv(5.4, 3.6, 0.35, 0.8, 0.7, 1.3, 0xe9b21a); kv(5.4, 3.6, 0.75, 0.6, 0.12, 1.0, 0x33383a); if (strom) { const q0 = bod(-4, 3.6), q1 = bod(4.6, 2.2); b.rod([q0[0] - a.x, q0[1] + 0.3, q0[2] - a.z], [q1[0] - a.x, q1[1] + 0.25, q1[2] - a.z], 0.19, 0x5c4029, 9); for (let i = 0; i < 9; i++) kv(1 + i * 0.45, 2.7 + (i % 3) * 0.35, 0.3 + (i % 2) * 0.3, 0.9, 0.5, 0.7, i % 2 ? 0x3f5f2f : 0x4c6e36); } else if (p.typ === 'trolej' || p.typ === 'izolator') { for (const o of [2.7, 3.15]) { tyc(0, o, 0, 5.2, 0.035, 0xc3c8c8); } for (let h = 0.4; h < 5.2; h += 0.35) kv(0, 2.92, h, 0.42, 0.035, 0.035, 0xc3c8c8); } else for (let i = 0; i < 5; i++) kv(-6.6 + (i % 2) * 0.1, 3.3, 0.1 + i * 0.17, 0.26, 0.15, 2.3, i % 2 ? 0x9c988e : 0x8b877d); tyc(7.6, 3.2, 0, 1.6, 0.04, 0x33383a); }
    const o = new THREE.Mesh(b.build(), m); o.castShadow = o.receiveShadow = true; G.add(o); const q = bod(PRACE[p.typ].km ? 0 : 7.6, PRACE[p.typ].km ? 2.6 : 3.2); this.maj = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), new THREE.MeshBasicMaterial({ color: 0xffa11a, fog: false })); this.maj.position.set(q[0] - a.x, q[1] + (PRACE[p.typ].km ? 2.4 : 1.7), q[2] - a.z); G.add(this.maj); scene.add(G);
  }
}
