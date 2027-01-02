// Počasie hry v Map editore My Planes: pre zvolené počasie (živé, predvoľby z hry alebo vlastné) ukáže v 3D to, čo vypočíta hra: stúpavé prúdy a klesanie ako stĺpy a vietor ako prúd šípok, ktorý obteká kopce.
// Výpočet je ten istý ako za letu: prúdy dáva trieda Stupaky (src/stupaky.js), vietor VietorLet (src/vietor-let.js), počasie MapaPocasia z predvoľby (src/planes/predvolby.js). Editor ich len kreslí, nič vlastné neodhaduje.
// Stĺpy aj šípky sú každé jedna hromada (jedno kreslenie). Počas letu sa nič z toho nezobrazuje, je to len pomôcka správcu v editore.
// Vlastné počasie má tvar záznamu PREDVOLBY (rok, hod, obl, sivo, vis, dazd, ter, dno, turb, vie) a navyše smer = odkiaľ fúka v stupňoch; hra ho môže čítať ako ďalšiu predvoľbu.
import * as THREE from 'three';
import { Stupaky } from './stupaky.js';
import { VietorLet } from './vietor-let.js';
import { MapaPocasia } from './planes/pocasie-mapa.js';
import { Vlastnosti } from './planes/mapa-vlastnosti.js';
import { PREDVOLBY, preLet, smerDna } from './planes/predvolby.js';

const med = (x, a, b) => Math.max(a, Math.min(b, x)), STRANY = ['S', 'SV', 'V', 'JV', 'J', 'JZ', 'Z', 'SZ'], DEN = { jar: 100, leto: 190, jesen: 280, zima: 30 }, NS = 260, NV = 1500;
export const VLASTNE0 = { id: 'vlastne', n: 'Vlastné počasie', rok: 'leto', hod: 13.5, obl: 0.35, sivo: 0, vis: 40000, dazd: 0, ter: 100, dno: 2200, turb: 0, smer: 180, vie: [[0, 2.5], [0, 4], [10, 5.5], [20, 8]] };
/** výška slnka v stupňoch nad Slovenskom: den = deň v roku, hod = hodina na hodinkách (letný čas od apríla do októbra) */
export function vyskaSlnka(den, hod) { const la = 48.9 * Math.PI / 180, dec = 23.44 * Math.PI / 180 * Math.sin(2 * Math.PI * (284 + den) / 365), sl = hod - (den > 88 && den < 300 ? 2 : 1) + 19.5 / 15, H = (sl - 12) * 15 * Math.PI / 180; return Math.asin(Math.sin(la) * Math.sin(dec) + Math.cos(la) * Math.cos(dec) * Math.cos(H)) * 180 / Math.PI; }
/** údaje pre MapaPocasia z vlastného počasia, rovnaký tvar ako preLet z predvoľby */
export function vlastneLet(q, upravy = []) { const o = [...upravy]; if (q.turb) o.push({ k: 'narazy', t: 'vietor', p: [197000000, 487000000], r: 9e5, turb: q.turb, od: 0, do: 24 }); return { z: { rezim: 'vlastne', ter: q.ter, od: 0, do: 24, obl: q.obl * 100, dno: q.dno, vid: q.vis / 1000, dazd: (q.dazd || 0) * 100, vie: q.vie.map(([d, v]) => [(q.smer + d) % 360, v]) }, o }; }

/** h = { scene, net, land, sky, T, P, store, esc, nonce, cfg: { mapa, url, vetry, api, vlastne }, hodina(h) nastaví hodinu v editore, hod() hodina editora, zem(x, z) } */
export function editorPocasie(h) {
  const { scene, net, land, T, P, store, esc, cfg } = h, cas = () => Date.now() / 1000;
  const S = Object.assign({ id: 'termika', stup: false, vie: false }, store.get('pocHry', {})), VL = Object.assign({}, VLASTNE0, cfg.vlastne || store.get('pocVlastne', {})); let upravy = [], M = null, q = null, sm = 180, info = '', el = null, stavU = '';
  if (cfg.api) fetch(cfg.api).then((r) => r.json()).then((d) => { upravy = ((d && d.d && d.d.o) || []).filter((u) => u.t === 'uprava'); zmena(); }).catch(() => 0); // ručné opravy krajiny zo stránky Počasie platia pri každom počasí
  /** zvolené počasie ako záznam predvoľby a MapaPocasia pre výpočet; pri živom M = null a berie sa predpoveď */
  function zmena() {
    q = S.id === 'vlastne' ? VL : PREDVOLBY.find((x) => x.id === S.id) || PREDVOLBY[0]; sm = q.id === 'vlastne' ? VL.smer : smerDna(cfg.vetry);
    if (!q.rok) M = upravy.length ? null : null; else { const d = q.id === 'vlastne' ? vlastneLet(VL, upravy) : preLet(q, sm); M = new MapaPocasia(q.id === 'vlastne' ? d : { z: d.z, o: [...d.o, ...upravy] }); }
    if (q.rok && h.hodina) h.hodina(q.hod); Pr.clear(); kolo = null; vlast.upravy = upravy; popis();
  }
  const hodina = () => (q && q.rok ? q.hod : h.hod()), rok = () => (q && q.rok ? q.rok : h.rok()), E = () => vyskaSlnka(q && q.den ? q.den : DEN[rok()] || 190, hodina());
  const vlast = new Vlastnosti({ url: cfg.mapa.replace(/vietor\/?$/, 'termika/') }), vietor = new VietorLet({ mapa: cfg.mapa, url: cfg.url }, () => net.raw, cas, () => M, () => upravy);
  let stred = { x: 0, y: 0, z: 0 }, w0 = [0, 0];
  const stup = new Stupaky({ scene, net, land, cas, E, rok, sky: () => null, vlast: () => vlast, lahke: () => true, pilot: () => stred, mapa: () => M, poc: () => ({ sivo: q && q.rok ? q.sivo || 0 : (h.sky.sivo || 0), dazd: q && q.rok ? q.dazd || 0 : 0, sneh: 0, w: w0 }) }); stup.O = new Map();
  vietor.stab = () => 1 - med((stup.S * (stup.ter ?? 1) - 0.1) / 0.35, 0, 1);

  // ------------------------------------------------------------ stĺpy: stúpavé prúdy a klesanie, jedna hromada
  const uT = { value: 0 }, mS = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uT },
    vertexShader: 'varying vec3 vC; varying float vY; varying float vH; void main() { vC = instanceColor; vY = position.y; vH = length(vec3(instanceMatrix[1])); gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform float uT; varying vec3 vC; varying float vY; varying float vH; void main() { float sm = vC.b > vC.r ? -1.0 : 1.0; float p = fract(vY * vH / 170.0 - uT * 0.35 * sm); float pas = smoothstep(0.0, 0.18, p) * (1.0 - smoothstep(0.55, 0.95, p)); float okraj = smoothstep(0.0, 0.06, vY) * (1.0 - smoothstep(0.86, 1.0, vY)); gl_FragColor = vec4(vC * (0.75 + 0.45 * pas), (0.2 + 0.34 * pas) * okraj); }' });
  const gS = new THREE.CylinderGeometry(1, 1, 1, 18, 1, true).translate(0, 0.5, 0), stlpy = new THREE.InstancedMesh(gS, mS, NS); stlpy.frustumCulled = false; stlpy.count = 0; stlpy.renderOrder = 6; stlpy.visible = false; stlpy.setColorAt(0, new THREE.Color(1, 1, 1)); scene.add(stlpy);
  // ------------------------------------------------------------ šípky vetra, jedna hromada; každá letí s vetrom a drží sa nad terénom
  const gV = new THREE.BufferGeometry(); gV.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, -0.5, -0.3, 0, 0.05, 0.3, 0, 0.05, -0.09, 0, 0.05, 0.09, 0, 0.05, 0.09, 0, 0.5, -0.09, 0, 0.05, 0.09, 0, 0.5, -0.09, 0, 0.5], 3));
  const sipky = new THREE.InstancedMesh(gV, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, transparent: true, opacity: 0.9, depthWrite: false, toneMapped: false }), NV); sipky.frustumCulled = false; sipky.count = 0; sipky.renderOrder = 7; sipky.visible = false; sipky.setColorAt(0, new THREE.Color(1, 1, 1)); scene.add(sipky);
  const C = Array.from({ length: NV }, () => ({ x: 0, y: 0, z: 0, n: 0, vx: 0, vy: 0, vz: 0, t: 9, zi: 1, ok: 0 })), F = new THREE.Color(), m4 = new THREE.Matrix4(), X = new THREE.Vector3(), Y = new THREE.Vector3(), Z = new THREE.Vector3(), HORE = new THREE.Vector3(0, 1, 0);
  const dosah = () => med(P.d * 1.15, 900, 6500), zem = (x, z) => { const m = land.at(x, z); return m ? m[0] : null; };

  // prúdy z hry: hladaj() pozná len okolie 2,6 km od pilota, preto sa okolie pohľadu prejde po stredoch a prúdy sa spoja podľa čísla; jeden stred na krok, aby editor nestál
  const Pr = new Map(), Kl = []; let kolo = null, tK = 0, tKl = 0;
  function dalsiStred() {
    if (!kolo) { const R = dosah(), n = Math.max(0, Math.ceil((R - 1800) / 3000)), L = []; for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) L.push([T.x + i * 3000, T.z + j * 3000]); kolo = { L, i: 0, id: new Set(), x: T.x, z: T.z }; }
    const [x, z] = kolo.L[kolo.i++], y = zem(x, z); if (y !== null) { stred = { x, y: y + 300, z }; const f = vietor.daj({ x, y, z }, 300, y); w0 = f ? f.w : [0, 0]; stup.hladaj(stred); for (const t of stup.L) { Pr.set(t.id, t); kolo.id.add(t.id); } popis(); }
    if (kolo.i >= kolo.L.length) { for (const k of [...Pr.keys()]) if (!kolo.id.has(k)) Pr.delete(k); kolo = null; popis(); }
  }
  /** klesanie za hrebeňmi: miesta, kde prúdenie okolo kopca tlačí vzduch dole najviac (to isté pole, ktoré cíti pilot) */
  function klesaky() {
    Kl.length = 0; const R = dosah(), k = Math.max(250, R / 14), B = [], n = Math.floor(R / k); for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) { const x = T.x + i * k, z = T.z + j * k, y = zem(x, z); if (y === null) { B.push(0); continue; } const f = vietor.daj({ x, y, z }, 150, y); B.push(f ? f.up - f.vlna : 0); }
    const w = 2 * n + 1, b = (i, j) => (i < 0 || j < 0 || i >= w || j >= w ? 0 : B[i * w + j]); for (let i = 0; i < w; i++) for (let j = 0; j < w; j++) { const u = b(i, j); if (u > -0.7) continue; if (u <= b(i - 1, j) && u <= b(i + 1, j) && u <= b(i, j - 1) && u <= b(i, j + 1)) { const x = T.x + (i - n) * k, z = T.z + (j - n) * k; Kl.push({ x, z, y: zem(x, z), W: u, R: k * 0.55, H: 420 }); } }
    Kl.sort((a, c) => a.W - c.W); Kl.length = Math.min(Kl.length, 70);
  }
  function kresliStlpy() {
    let n = 0; const daj = (x, y, z, R, H, nx, nz, r, g, b) => { if (n >= NS) return; m4.set(R, nx * H, 0, x, 0, H, 0, y, 0, nz * H, R, z, 0, 0, 0, 1); stlpy.setMatrixAt(n, m4); stlpy.setColorAt(n++, F.setRGB(r, g, b)); };
    for (const t of Pr.values()) { if (t.k < 0.05) continue; const s = med(t.W / 5, 0, 1); daj(t.x, t.y + (t.y0 || 0), t.z, t.R, Math.max(60, t.H - (t.y0 || 0)), t.nx || 0, t.nz || 0, 1, 0.78 - 0.55 * s, 0.16 * (1 - s)); }
    for (const t of Kl) daj(t.x, t.y, t.z, t.R, t.H, 0, 0, 0.16, 0.45, 1);
    stlpy.count = n; stlpy.instanceMatrix.needsUpdate = true; if (stlpy.instanceColor) stlpy.instanceColor.needsUpdate = true;
  }
  let ci = 0;
  function krokSipok(dt) {
    const R = dosah(), zr = med(P.d / 160, 3, 28), vel = med(P.d * 0.02, 6, 90), pocet = Math.round(NV * med(R / 3500, 0.35, 1)); let n = 0;
    for (let k = 0; k < pocet / 6; k++) { // vietor sa pre každú šípku pýta len raz za šesť snímok
      const c = C[ci = (ci + 1) % pocet]; if (c.t >= c.zi || Math.hypot(c.x - T.x, c.z - T.z) > R) { const a = Math.random() * 6.2832, r = Math.sqrt(Math.random()) * R; c.x = T.x + Math.cos(a) * r; c.z = T.z + Math.sin(a) * r; c.n = 40 + Math.random() * 260; c.t = 0; c.zi = 5 + Math.random() * 5; c.ok = 0; }
      const y = zem(c.x, c.z); if (y === null) { c.ok = 0; c.t = 99; continue; } const f = vietor.daj({ x: c.x, y, z: c.z }, c.n, y); if (!f) { c.ok = 0; continue; } c.vx = f.w[0]; c.vz = f.w[1]; c.vy = f.up; c.y = y + c.n; c.ok = 1;
    }
    for (let i = 0; i < pocet; i++) {
      const c = C[i]; if (!c.ok) continue; c.t += dt; c.x += c.vx * dt * zr; c.z += c.vz * dt * zr; c.n = med(c.n + c.vy * dt * zr, 15, 600); const r = Math.hypot(c.vx, c.vz); if (r < 0.3) continue;
      const fade = med(c.t / 0.6, 0, 1) * med((c.zi - c.t) / 0.8, 0, 1), s = vel * (0.55 + 0.1 * Math.min(8, r)) * fade; Z.set(-c.vx, -c.vy, -c.vz).normalize(); X.crossVectors(HORE, Z).normalize(); Y.crossVectors(Z, X);
      m4.makeBasis(X, Y, Z); m4.scale(X.set(s, s, s)); m4.setPosition(c.x, c.y + c.vy * 0, c.z); sipky.setMatrixAt(n, m4); const u = med(c.vy / 2.5, -1, 1); sipky.setColorAt(n++, u > 0.12 ? F.setRGB(1, 0.86 - 0.5 * u, 0.3 - 0.25 * u) : u < -0.12 ? F.setRGB(0.45 + 0.3 * u, 0.72 + 0.2 * u, 1) : F.setRGB(0.93, 0.97, 0.95));
    }
    sipky.count = n; sipky.instanceMatrix.needsUpdate = true; if (sipky.instanceColor) sipky.instanceColor.needsUpdate = true;
  }
  function popis() {
    if (!net.raw) return; const L = [...Pr.values()].filter((t) => t.k > 0.3), naj = L.reduce((a, t) => Math.max(a, t.W), 0), f = vietor.vo(net.raw.lon + T.x / net.raw.kx, net.raw.lat - T.z / net.raw.ky, 1000), r = f ? Math.hypot(f[0], f[1]) : 0, a = f ? ((Math.atan2(-f[0], f[1]) * 180 / Math.PI) + 360) % 360 : 0;
    info = (S.stup ? (L.length ? `${L.length} ${L.length === 1 ? 'stúpavý prúd' : L.length < 5 ? 'stúpavé prúdy' : 'stúpavých prúdov'}, najsilnejší +${naj.toFixed(1).replace('.', ',')} m/s` : stup.S * (stup.ter ?? 1) < 0.12 ? 'Termika pri tomto počasí nie je' : 'V pohľade práve žiadny stúpavý prúd') + (Kl.length ? `, klesanie na ${Kl.length} miestach` : '') + '. ' : '') + (f ? (r < 0.5 ? 'Bezvetrie' : `Vietor ${STRANY[Math.round(a / 45) % 8]} ${r.toFixed(1).replace('.', ',')} m/s`) + ' v 1 000 m.' : 'Vietor sa načítava.') + (S.id === 'vlastne' && stavU ? ' ' + stavU : '');
    if (el) { const e = el.querySelector('.e-phi'); if (e) e.textContent = info; }
  }
  const pos = (k, n, od, po, kr, v, j = '') => `<label class="e-phs">${n}<output>${v}${j}</output><input type="range" data-pv="${k}" min="${od}" max="${po}" step="${kr}" value="${v}"></label>`;
  function html() {
    return `<h2>Počasie hry</h2><label class="e-vb">Počasie<select data-ph="id">${[...PREDVOLBY, VL].map((x) => `<option value="${x.id}"${x.id === S.id ? ' selected' : ''}>${esc(x.n)}</option>`).join('')}</select></label>
    <label class="e-pht"><input type="checkbox" data-ph="stup"${S.stup ? ' checked' : ''}>Stúpavé prúdy a klesanie</label><label class="e-pht"><input type="checkbox" data-ph="vie"${S.vie ? ' checked' : ''}>Prúdenie vetra okolo kopcov</label>
    <div class="e-phv"${S.id === 'vlastne' ? '' : ' hidden'}><label class="e-vb">Ročné obdobie<select data-pv="rok">${[['jar', 'Jar'], ['leto', 'Leto'], ['jesen', 'Jeseň'], ['zima', 'Zima']].map(([k, n]) => `<option value="${k}"${VL.rok === k ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
    ${pos('hod', 'Hodina', 5, 21, 0.5, VL.hod)}${pos('smer', 'Vietor fúka od', 0, 355, 5, VL.smer, '°')}${pos('sila', 'Sila vetra v 1 000 m', 0, 15, 0.5, VL.vie[1][1], ' m/s')}${pos('ter', 'Sila termiky', 0, 200, 5, VL.ter, ' %')}${pos('dno', 'Spodok oblakov', 800, 3500, 50, VL.dno, ' m')}${pos('obl', 'Oblačnosť', 0, 100, 5, Math.round(VL.obl * 100), ' %')}${pos('sivo', 'Zamračené', 0, 100, 5, Math.round((VL.sivo || 0) * 100), ' %')}${pos('turb', 'Nárazy vetra', 0, 100, 5, VL.turb || 0, ' %')}</div>
    <p class="e-phi">${esc(info)}</p>`;
  }
  function vstup(e) {
    const t = e.target, d = t.dataset; if (d.ph === 'id') { S.id = t.value; el.querySelector('.e-phv').hidden = S.id !== 'vlastne'; if (!S.stup && !S.vie) { S.stup = S.vie = true; for (const c of el.querySelectorAll('input[data-ph]')) c.checked = true; } } else if (d.ph) S[d.ph] = t.checked; else if (d.pv) {
      const v = d.pv === 'rok' ? t.value : +t.value; if (d.pv === 'sila') { const k = [0.62, 1, 1.4, 2]; VL.vie = VL.vie.map(([u], i) => [u, Math.round(v * k[i] * 10) / 10]); } else if (d.pv === 'obl' || d.pv === 'sivo') VL[d.pv] = v / 100; else VL[d.pv] = v; const o = t.parentNode.querySelector('output'); if (o) o.textContent = String(v).replace('.', ',') + (o.textContent.match(/[^\d,.-].*$/) || [''])[0]; store.set('pocVlastne', VL); uloz();
    } else return; store.set('pocHry', S); zmena(); zap();
  }
  /** vlastné počasie sa ukladá na server (chvíľu po poslednej zmene), odtiaľ ho číta hra pre Voľné lietanie osamote */
  let tU = 0; const uloz = () => { clearTimeout(tU); if (!cfg.api || !h.nonce) return; tU = setTimeout(() => fetch(cfg.api + '/vlastne/uloz', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json', 'X-WP-Nonce': h.nonce }, body: JSON.stringify({ d: VL }) }).then((r) => { stavU = r.ok ? 'Vlastné počasie je uložené pre Voľné lietanie.' : 'Vlastné počasie sa nepodarilo uložiť.'; popis(); }).catch(() => { stavU = 'Vlastné počasie sa nepodarilo uložiť.'; popis(); }), 900); };
  const zap = () => { stlpy.visible = !!S.stup; sipky.visible = !!S.vie; if (!S.stup) { Pr.clear(); Kl.length = 0; stlpy.count = 0; } };
  zmena(); zap();
  return {
    html, get stav() { return { ...S, prudy: [...Pr.values()], klesaky: Kl, sipok: sipky.count, info, M, q }; }, vlastne: () => ({ ...VL }),
    pripoj(e) { el = e; e.addEventListener('input', vstup); e.addEventListener('change', vstup); },
    /** volať každú snímku; hyb = pohľad sa práve hýbe (rátanie vtedy počká) */
    krok(dt, hyb) {
      if ((!S.stup && !S.vie) || !net.raw) return; uT.value += dt; const n = performance.now();
      if (S.stup) { let zm = false; if (!hyb && n - tK > 90) { tK = n; dalsiStred(); zm = true; } if (!hyb && n - tKl > 2500) { tKl = n; klesaky(); zm = true; } if (zm) kresliStlpy(); }
      if (S.vie) krokSipok(Math.min(0.05, dt));
    },
  };
}
