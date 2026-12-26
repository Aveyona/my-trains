// My Trains: map editor (upravuje len správca, ostatní si môžu zverejnenú mapu prezerať). Kreslí tú istú krajinu ako hra, navyše vrstvy, výber objektov a ukladanie úprav do konceptu.
import { Napatie, NAP } from './napatie.js';
import * as THREE from 'three';
import { Net } from './net.js';
import { Sky } from './sky.js';
import { World, vnutri } from './world.js';
import { Land } from './land.js';
import { POC } from './rocne.js';
import { Zvyraznenie } from './zvyraznenie.js';
import { STAVBY } from './modely/stavby/index.js';
import { PREDLOHY } from './modely/stanice/index.js';
import { detailTex, Grass, Trees } from './nature.js';
import { Okolie } from './okolie.js';
import { Premavka } from './premavka.js';
import { Cestujuci } from './cestujuci.js';
import { setRok } from './paint.js';
import { Upravy, obnov, DRUHY, SKRYT, VR, stvorec } from './upravy.js';

const CFG = window.MYTN_CONFIG || {}, ADM = !!CFG.spravca, MU = CFG.mapa || {}, app = document.getElementById('mytn-editor');
const store = { get(k, d) { try { const v = JSON.parse(localStorage.getItem('mytned_' + k)); return v === null ? d : v; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('mytned_' + k, JSON.stringify(v)); } catch (e) { /* súkromné okno */ } } };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), bez = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const cis = (v, n = 1) => v.toFixed(n).replace('.', ','), sklon = (n, a, b, c) => n + ' ' + (n === 1 ? a : n > 1 && n < 5 ? b : c);
async function api(cesta, telo) {
  const r = await fetch(CFG.api + (cesta ? '/' + cesta : ''), telo ? { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-WP-Nonce': CFG.nonce }, body: JSON.stringify(telo) } : { headers: { 'X-WP-Nonce': CFG.nonce }, cache: 'no-store' });
  const j = await r.json().catch(() => ({})); if (!r.ok) { const e = new Error(r.status === 403 ? 'Prihlásenie vypršalo. Obnov stránku a prihlás sa.' : j.message || 'Server neodpovedá (' + r.status + ').'); e.kod = r.status; throw e; } return j;
}

/** vrstvy: kľúč, názov, čo sa v nej vyberá */
const VRSTVY = [
  ['osm', 'Mapa OSM', null], ['trate', 'Zvýrazniť trate červenou', null], ['kolaje', 'Koľaje a priecestia', ['kolaj', 'priecestie', 'most', 'cmost', 'tunel', 'zarazadlo']], ['trakcia', 'Trakčné vedenie', ['stoziar']], ['navestidla', 'Návestidlá a značky', ['navestidlo', 'znacka']],
  ['stanice', 'Stanice a stavby', ['stanica', 'nastupiste', 'lavicka', 'tabula', 'pristresok', 'strecha', 'zastavka', 'stlp', 'kontajner', 'auto', 'stavba']], ['domy', 'Domy a lampy', ['dom', 'lampa']], ['cesty', 'Cesty', null], ['stromy', 'Stromy a tráva', ['strom', 'balik']], ['premavka', 'Autá a premávka', null], ['ludia', 'Cestujúci a chodci', null], ['upravy', 'Moje úpravy', null],
].filter((v) => ADM || v[0] !== 'upravy');
const ZNACKY = { km: 'Kilometrovník', v: 'Rýchlostník', w: 'Predzvesť rýchlosti', k: 'Výstražný kolík', z: 'Tabuľka pred zastávkou', s: 'Sklonovník', n: 'Koniec nástupišťa', ep: 'Pripravte sa na stiahnutie zberača', e1: 'Vypnite prúd', e4: 'Stiahnite zberač', e5: 'Zdvihnite zberač', e2: 'Zapnite prúd', e6: 'Koniec troleja' }, NAV = { m: 'Hlavné návestidlo', d: 'Predzvesť', s: 'Zriaďovacie návestidlo' };
/** druhy stromov v poradí ako trees.types */
const STROMY = ['Smrek', 'Smrek vysoký', 'Listnatý strom', 'Listnatý strom široký', 'Ker', 'Borovica', 'Breza', 'Smrek štíhly', 'Topoľ', 'Dub alebo buk', 'Vŕba', 'Agát', 'Smrekovec', 'Kosodrevina', 'Jedľa', 'Ovocný strom'];
/** všetko, z čoho hra skladá krajinu: skupina a kľúče druhov (druh alebo druh:podtyp) */
const KATALOG = [
  ['Stanica a nástupištia', ['stanica', 'nastupiste', 'lavicka', 'tabula', 'pristresok', 'strecha', 'zastavka', 'stlp', 'kontajner', 'auto']],
  ['Trať', ['stoziar', 'priecestie', 'most', 'cmost', 'tunel', 'zarazadlo']],
  ['Návestidlá', Object.keys(NAV).map((k) => 'navestidlo:' + k)], ['Značky pri trati', Object.keys(ZNACKY).map((k) => 'znacka:' + k)],
  ['Obec a krajina', ['stavba', 'dom', 'lampa', 'balik']], ['Stromy a kry', STROMY.map((_, i) => 'strom:' + i)],
];
const podtyp = (q) => q.d === 'strom' ? 'strom:' + q.druh : q.d === 'znacka' ? 'znacka:' + q.zt : q.d === 'navestidlo' ? 'navestidlo:' + q.kind : q.d;
const menoDruhu = (k) => { const [d, p] = k.split(':'); return d === 'strom' && p !== undefined ? STROMY[p] || DRUHY.strom : d === 'znacka' && p !== undefined ? ZNACKY[p] || DRUHY.znacka : d === 'navestidlo' && p !== undefined ? NAV[p] || DRUHY.navestidlo : DRUHY[d]; };
const datum = (c) => c ? new Date(c * 1000).toLocaleString('sk-SK', { day: 'numeric', month: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '', daleko = (m) => m < 950 ? Math.round(m / 10) * 10 + ' m' : cis(m / 1000) + ' km';

app.innerHTML = '<div class="e-load"><b>Map editor</b><span>Načítavam mapu…</span></div>';
Promise.all([fetch(CFG.track + 'index.json' + (CFG.trackVer || '')).then((r) => { if (!r.ok) throw new Error('koľaje sa nenačítali (' + r.status + ')'); return r.json(); }), ADM ? api('') : { stv: {} }, CFG.napatie ? fetch(CFG.napatie).then((r) => r.json()).then((n) => new Napatie(n)).catch(() => null) : null]).then(([d, k, n]) => start(d, k, n)).catch((e) => { app.innerHTML = '<div class="e-load"><b>Map editor</b><span>Editor sa nepodarilo spustiť: ' + esc(e.message) + '</span></div>'; });

function start(data, koncept, nap) {
  app.innerHTML = `<canvas class="e-cv"></canvas>
  <header class="e-top"><b>${ADM ? 'Map editor' : 'Mapa krajiny'}</b><div class="e-hl"><input type="search" placeholder="Stanica, stavba alebo súradnice" aria-label="Hľadať stanicu" autocomplete="off"><div class="e-na" hidden></div></div>
    <span class="e-stav" role="status"></span>${ADM ? '<button data-a="spat" title="Krok späť (Ctrl+Z)">Späť</button><button data-a="znova" title="Znova (Ctrl+Y)">Znova</button><button data-a="historia">História</button>' : ''}<button data-a="pomoc" title="F1">Pomoc</button>${ADM ? '<button class="hl" data-a="zverejni">Zverejniť</button>' : `<a class="e-hra hl" href="${esc(CFG.hraUrl)}">Do hry</a>`}</header>
  <aside class="e-vr"><h2>Vrstvy</h2><ul></ul><label class="e-op">Krytie mapy OSM<input type="range" min="10" max="100" step="5"></label><h2>Pohľad</h2><div class="e-po"><button data-a="zhora" title="T">Zhora</button><button data-a="sever" title="N">Na sever</button></div><label class="e-op">Hodina <output></output><input type="range" min="0" max="23.5" step="0.5" data-h></label></aside>
  <aside class="e-ob" aria-label="Zoznam staníc a objektov"></aside><div class="e-dole"><span data-k="pol"></span><span>© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">prispievatelia OpenStreetMap</a>, Mapterhorn, <a href="https://esa-worldcover.org" target="_blank" rel="noopener">ESA WorldCover 2021</a></span></div><div class="e-toast" role="status"></div><dialog class="e-dlg"></dialog>`;
  const K = (s) => app.querySelector(s), cv = K('.e-cv'), box = K('.e-ob'), dlg = K('.e-dlg'); let tT = 0; const toast = (t, zle) => { const e = K('.e-toast'); e.textContent = t; e.className = 'e-toast on' + (zle ? ' zle' : ''); clearTimeout(tT); tT = setTimeout(() => { e.className = 'e-toast'; }, zle ? 7000 : 3500); };

  // ------------------------------------------------------------ svet ako v hre
  let renderer; try { renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }); } catch (e) { app.innerHTML = '<div class="e-load"><b>Map editor</b><span>Prehliadač nemá zapnutú 3D grafiku (WebGL).</span></div>'; return; }
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.92; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(50, 1, 0.5, 60000), net = new Net(data, CFG.track, CFG.trackVer), sky = new Sky(renderer, scene), world = new World(scene, net), land = new Land(scene, net, world, detailTex()), trees = land.trees = new Trees(renderer, scene), grass = new Grass(scene, net, world.blocked.bind(world), land), okolie = new Okolie(scene, net, land), cars = new Premavka(scene, net, world, land, { bell() {} }), ludia = new Cestujuci(scene, world, net), BEZ = { front: { e: -1 }, rear: { e: -1 }, v: 0, path: [], ext: [], veh: [] };
  net.nap = nap || null;
  const upr = world.up = land.up = ADM ? new Upravy(net) : new Upravy(net, MU.stv, MU.url); world.vrstvy = land.vrstvy = true; land.full = true; land.dens = 1.25; land.range = 1300; world.range = 1500; trees.nearR = 160; grass.set(6, 2); sky.shadow(4096, 110); sky.tiene = true;
  sky.den = 172; setRok('leto'); trees.rok('leto'); grass.rok(); // editor ukazuje letnú krajinu
  for (const t of trees.types) { t.leafM.layers.set(VR.stromy); t.trunkM.layers.set(VR.stromy); }
  const V = Object.assign(Object.fromEntries(VRSTVY.map(([k]) => [k, { on: k !== 'osm' && k !== 'trate', zam: false }])), store.get('vrstvy', {})); let hod = store.get('hodina', 12), kry = store.get('osm', 85);
  const zvyr = new Zvyraznenie(scene, net, cam), DOSAH = () => (V.trate.on ? 16000 : 6000); // pri zvýraznení treba vidieť trate aj z diaľky
  const svetlo = () => { sky.setHour(hod); world.setNight(sky.night); K('.e-vr output').textContent = Math.floor(hod) + ':' + (hod % 1 ? '30' : '00'); };

  // mapa OSM na teréne: dlaždice len pre viditeľné štvorce, bez prednačítania
  const OBR = new Map(), obr = (z, x, y) => { const k = z + '/' + x + '/' + y; let p = OBR.get(k); if (!p) { p = new Promise((ok) => { const i = new Image(); i.crossOrigin = 'anonymous'; i.referrerPolicy = 'strict-origin-when-cross-origin'; i.onload = () => ok(i); i.onerror = () => { ok(null); OBR.delete(k); }; i.src = `https://tile.openstreetmap.org/${k}.png`; }); OBR.set(k, p); if (OBR.size > 500) OBR.delete(OBR.keys().next().value); } return p; };
  const wx = (x) => (net.raw.lon + x / net.raw.kx + 180) / 360, wy = (z) => (1 - Math.asinh(Math.tan((net.raw.lat - z / net.raw.ky) * Math.PI / 180)) / Math.PI) / 2;
  land.osm = (cx, cz, lod) => {
    const C = 200, S = lod ? 256 : 512, c = document.createElement('canvas'); c.width = c.height = S; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (!V.osm.on) { t.prazdna = true; return t; }
    const g = c.getContext('2d'), z = lod ? 17 : 18, n = 2 ** z, x0 = wx(cx * C) * n, x1 = wx(cx * C + C) * n, y0 = wy(cz * C) * n, y1 = wy(cz * C + C) * n; for (let x = Math.floor(x0); x <= Math.floor(x1); x++) for (let y = Math.floor(y0); y <= Math.floor(y1); y++) obr(z, x, y).then((i) => { if (!i) return; const kx = S / (x1 - x0), ky = S / (y1 - y0); g.drawImage(i, (x - x0) * kx, (y - y0) * ky, kx + 0.5, ky + 0.5); t.needsUpdate = true; }); return t;
  };
  const pregeneruj = () => { land.reset(); trees.last = null; }, vrstvy = () => { cam.layers.enableAll(); if (V.trate.on && !zvyr.on) nacitane.x = 1e9; zvyr.zap(V.trate.on); if (ludia.on !== V.ludia.on) ludia.zap(V.ludia.on); if (!V.premavka.on) cars.reset(); for (const [k] of VRSTVY) if (VR[k] && !V[k].on) cam.layers.disable(VR[k]); land.osmKrytie(V.osm.on ? kry / 100 : 0); };
  const zoznamVr = () => { K('.e-vr ul').innerHTML = VRSTVY.map(([k, n, d]) => `<li><label><input type="checkbox" data-v="${k}" ${V[k].on ? 'checked' : ''}>${n}</label>${d ? `<button data-z="${k}" aria-pressed="${V[k].zam}" title="Zamknutá vrstva sa nedá vybrať">${V[k].zam ? 'Zamknuté' : 'Zamknúť'}</button>` : ''}</li>`).join(''); K('.e-op').hidden = !V.osm.on; };
  K('.e-vr').addEventListener('change', (e) => { const k = e.target.dataset.v; if (!k) return; V[k].on = e.target.checked; store.set('vrstvy', V); land.bezCiest = !V.cesty.on; if (k === 'osm' || k === 'cesty') pregeneruj(); vrstvy(); zoznamVr(); if (vyb && !dostupne(vyb.d)) vyber(null); });
  K('.e-vr').addEventListener('input', (e) => { if (e.target.type !== 'range') return; if ('h' in e.target.dataset) { hod = +e.target.value; store.set('hodina', hod); svetlo(); } else { kry = +e.target.value; store.set('osm', kry); vrstvy(); } });
  K('.e-vr ul').addEventListener('click', (e) => { const b = e.target.closest('[data-z]'); if (!b) return; const q = V[b.dataset.z]; q.zam = !q.zam; store.set('vrstvy', V); zoznamVr(); if (vyb && !dostupne(vyb.d)) vyber(null); });
  const dostupne = (d) => { const q = VRSTVY.find((v) => v[2] && v[2].includes(d)); return !!q && V[q[0]].on && !V[q[0]].zam; };

  // ------------------------------------------------------------ kamera: otáča sa okolo bodu na zemi
  const T = new THREE.Vector3(), P = { d: 260, yaw: 0.5, pitch: 0.75 }; let pripravene = false, chod = 0;
  const zem = (x, z) => { const y = land.at(x, z); return y ? y[0] : net.yNear(x, z, 400) ?? T.y; };
  function kamera() { const y = zem(T.x, T.z); T.y += (y - T.y) * 0.2; const c = Math.cos(P.pitch), p = cam.position; p.set(T.x + Math.sin(P.yaw) * c * P.d, T.y + Math.sin(P.pitch) * P.d, T.z + Math.cos(P.yaw) * c * P.d); const g = zem(p.x, p.z) + 1.6; if (p.y < g) p.y = g; cam.near = Math.max(0.3, P.d / 400); cam.updateProjectionMatrix(); cam.lookAt(T); cam.updateMatrixWorld(); }
  const addNet = (e, d) => land.add(world.add(e, d));
  /** presun na zemepisné miesto; ďalekú stanicu berie ako nový počiatok súradníc */
  async function prejdi(lon, lat, d) {
    const my = ++chod; let s = null, m = 1e9; for (const q of net.stations) { const k = Math.hypot((q.lon / 1e7 - lon) * 73, (q.lat / 1e7 - lat) * 111); if (k < m) { m = k; s = q; } } vyber(null); if (d) P.d = d;
    if (!net.raw || Math.hypot(net.X(lon * 1e7), net.Z(lat * 1e7)) > 30000) { pripravene = false; app.classList.add('cakaj'); net.setOrigin(s); world.reset(); grass.clear(); okolie.reset(); cars.reset(); ludia.reset(); let prvy = true; const X = net.X(lon * 1e7), Z = net.Z(lat * 1e7), add = (e, q) => { if (prvy) { prvy = false; land.origin(net.raw); } addNet(e, q); }; await Promise.race([zverejnene(X, Z, 4500), new Promise((r) => setTimeout(r, 3000))]); await Promise.all([net.load(X, Z, 4500, add), Promise.race([okolie.near(CFG.okolia || {}, X, Z, 9000), new Promise((r) => setTimeout(r, 3000))])]); if (my !== chod) return; app.classList.remove('cakaj'); if (prvy) { toast('Koľaje v okolí sa nenačítali, skús to znova.', true); return; } nacitane.x = X; nacitane.z = Z; pripravene = true; stC.clear(); znackyUprav(); }
    { const X = net.X(lon * 1e7), Z = net.Z(lat * 1e7); if (Math.hypot(X - nacitane.x, Z - nacitane.z) > 1500) { // najprv koľaje a modely staníc, až potom krajina, inak by cez model presvital dom z mapy
      app.classList.add('cakaj'); await Promise.race([Promise.all([net.load(X, Z, 3500, addNet), okolie.near(CFG.okolia || {}, X, Z, 6000)]), new Promise((r) => setTimeout(r, 8000))]); if (my !== chod) return; app.classList.remove('cakaj'); } }
    T.set(net.X(lon * 1e7), 0, net.Z(lat * 1e7)); T.y = zem(T.x, T.z); trees.last = null;
  }
  const nacitane = { x: 1e9, z: 0 };

  // ------------------------------------------------------------ výber: lúč z kamery proti objektom, ktoré vytvorila krajina
  const ray = new THREE.Raycaster(), zam = new THREE.Vector2(); const kruzok = (x, z, r, n = 14) => Array.from({ length: n }, (_, i) => [x + Math.cos(i / n * 6.2832) * r, z + Math.sin(i / n * 6.2832) * r]);
  function kandidati(R, max) {
    const ox = R.origin.x, oz = R.origin.z, l = Math.hypot(R.direction.x, R.direction.z) || 1e-6, dx = R.direction.x / l, dz = R.direction.z / l, pri = (x, z, r) => { const a = (x - ox) * dx + (z - oz) * dz; return a > -r && a < max * l + r && Math.abs((x - ox) * dz - (z - oz) * dx) < r; };
    return zber(pri, dostupne);
  }
  /** všetky objekty, ktoré prejdú cez pri(x, z, r) a chce ich druh(d) */
  function zber(pri, dostupne) {
    const o = [];
    for (const g of world.loaded.values()) for (const q of g.userData.ed || []) if (dostupne(q.d) && pri(q.x, q.z, q.r + 0.6)) o.push(q);
    if (dostupne('nastupiste')) for (const p of world.platforms) for (let i = 1; i < p.rows.length; i++) { const a = p.rows[i - 1], b = p.rows[i], x = (a[0] + a[2] + b[0] + b[2]) / 4, z = (a[1] + a[3] + b[1] + b[3]) / 4, r = Math.hypot(a[0] - x, a[1] - z) + 1; if (pri(x, z, r)) o.push({ d: 'nastupiste', x, z, y: a[4] - 0.6, r, h: 1.1, pts: [[a[0], a[1]], [b[0], b[1]], [b[2], b[3]], [a[2], a[3]]], st: p.st, pl: p }); }
    if (dostupne('priecestie')) for (const x of world.crossings) if (pri(x.x, x.z, 5)) o.push({ d: 'priecestie', x: x.x, z: x.z, y: x.y - 0.6, r: 4, h: 0.9 });
    for (const s of okolie.d.values()) for (const q of s.G ? s.ed || [] : []) if (dostupne(q.d) && pri(q.x, q.z, q.r)) o.push(q);
    for (const c of land.ch.values()) { const X = (c.cx + 0.5) * 200, Z = (c.cz + 0.5) * 200; if (!pri(X, Z, 150)) continue;
      if (dostupne('dom')) for (const h of c.hs) { const r = Math.hypot(h.x1 - h.x0, h.z1 - h.z0) / 2; if (h.ax === undefined || !pri((h.x0 + h.x1) / 2, (h.z0 + h.z1) / 2, r)) continue; if (!h.ed) { const y = land.y(h.ax, h.az), pts = []; for (let i = 0; i < h.n; i++) pts.push([h.g[2 * i], h.g[2 * i + 1]]); h.ed = { d: 'dom', x: h.ax, z: h.az, y: y - 0.5, r, h: Math.max(3, h.top - y + 0.5), pts }; } o.push(h.ed); }
      if (dostupne('lampa')) for (const q of c.lp || []) if (pri(q[0], q[2], 0.8)) o.push({ d: 'lampa', x: q[0], z: q[2], y: q[1], r: 0.5, h: 6.4 });
      if (dostupne('cmost')) for (const M of c.mo || []) { const i = M.B.length >> 1, q = M.B[i], r = Math.min(40, M.L / 2); if (pri(q[0], q[1], r)) o.push({ d: 'cmost', x: q[0], z: q[1], y: M.Y[M.na + i] - 1.5, r: Math.max(4, Math.min(r, 12)), h: 2.8, dl: M.L }); }
      if (dostupne('balik')) for (const q of c.bal || []) if (pri(q[0], q[2], 1)) o.push({ d: 'balik', x: q[0], z: q[2], y: q[1] - 0.1, r: 0.9, h: 1.6 });
      if (dostupne('strom')) for (const t of c.trees || []) { const Y = trees.types[t[3]], r = Math.max(0.5, Y.W * t[4] * 0.32); if (pri(t[0], t[2], r)) o.push({ d: 'strom', x: t[0], z: t[2], y: t[1], r, h: Y.H * t[4], druh: t[3] }); } }
    return o;
  }
  /** objekty do vzdialenosti R od miesta; nástupište len raz */
  function okolo(x, z, R) { const bolo = new Set(); return zber((a, b) => Math.hypot(a - x, b - z) < R, (d) => d !== 'kolaj').filter((q) => !q.pl || (!bolo.has(q.pl) && bolo.add(q.pl))).map((q) => ({ q, m: Math.hypot(q.x - x, q.z - z) })).sort((a, b) => a.m - b.m); }
  /** bod terénu pod kurzorom */
  function naZemi(R) { let t = 0.5; const p = new THREE.Vector3(); let minulo = 0; for (let i = 0; i < 900 && t < 6000; i++) { R.at(t, p); const y = land.at(p.x, p.z), h = p.y - (y ? y[0] : T.y); if (h <= 0) { let a = minulo, b = t; for (let k = 0; k < 12; k++) { const m = (a + b) / 2; R.at(m, p); if (p.y - (land.at(p.x, p.z)?.[0] ?? T.y) > 0) a = m; else b = m; } R.at(b, p); p.t = b; return p; } minulo = t; t += Math.max(0.4, h * 0.45); } return null; }
  function luc(e) { const r = cv.getBoundingClientRect(); zam.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(zam, cam); return ray.ray; }
  function pod(e) {
    const R = luc(e), z = naZemi(R), max = z ? z.t + 1.5 : 1500, p = new THREE.Vector3(); let naj = null, bt = max;
    for (const q of kandidati(R, max)) { const a = (q.x - R.origin.x) * R.direction.x + (q.z - R.origin.z) * R.direction.z, l2 = R.direction.x ** 2 + R.direction.z ** 2; let t0 = 0, t1 = bt; if (l2 > 1e-5) { const w = q.r / Math.sqrt(l2) + 0.5; t0 = Math.max(0, a / l2 - w); t1 = Math.min(bt, a / l2 + w); } const y0 = (q.y - R.origin.y) / R.direction.y, y1 = (q.y + q.h - R.origin.y) / R.direction.y; if (Number.isFinite(y0) && Number.isFinite(y1)) { t0 = Math.max(t0, Math.min(y0, y1)); t1 = Math.min(t1, Math.max(y0, y1)); }
      for (let t = t0; t <= t1; t += 0.2) { R.at(t, p); if (q.pts ? vnutri(q.pts, p.x, p.z) : Math.hypot(p.x - q.x, p.z - q.z) < q.r) { naj = q; bt = t; break; } } }
    if (!naj && z && dostupne('kolaj')) { let b = null, m = 1.7; for (const s of net.around(z.x, z.z, 4)) { const d = Net.segDist(s, z.x, z.z); if (d < m) { m = d; b = s; } } if (b) { const E = net.edges[b[0]], l = Math.hypot(b[4] - b[2], b[5] - b[3]) || 1, k = ((z.x - b[2]) * (b[4] - b[2]) + (z.z - b[3]) * (b[5] - b[3])) / l, s = E.s[b[1] - 1] + Math.max(0, Math.min(l, k)); const q = net.at(b[0], s); naj = { d: 'kolaj', x: q.x, z: q.z, y: net.y(b[0], s) - 0.4, r: 1.6, h: 0.5, e: b[0], s }; } }
    return naj;
  }
  // obrys vybraného objektu a značky úprav
  const ciara = (c, w) => { const l = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: c, depthTest: false, transparent: true, fog: false })); l.renderOrder = w; l.frustumCulled = false; scene.add(l); return l; }, obrys = ciara(0xffa040, 20), nad = ciara(0xffffff, 19), moje = ciara(0xff5a48, 18); moje.layers.set(VR.upravy); moje.visible = ADM;
  function obkresli(l, q) { const v = []; if (q) { const p = q.pts || kruzok(q.x, q.z, q.r), h = q.h; p.forEach((a, i) => { const b = p[(i + 1) % p.length]; v.push(a[0], q.y, a[1], b[0], q.y, b[1], a[0], q.y + h, a[1], b[0], q.y + h, b[1]); if (q.pts || i % 4 === 0) v.push(a[0], q.y, a[1], a[0], q.y + h, a[1]); }); } const g = l.geometry; l.geometry = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.dispose(); l.visible = !!q; }
  function znackyUprav() { const v = []; for (const u of upr.U.values()) { const x = net.X(u.p[0]), z = net.Z(u.p[1]); if (Math.hypot(x - T.x, z - T.z) > 2500) continue; const y = zem(x, z) + 0.3, r = u.d === 'strom' ? Math.max(1, u.r) : 1.2; if (u.d === 'strom') { const k = kruzok(x, z, r, 24); k.forEach((a, i) => { const b = k[(i + 1) % 24]; v.push(a[0], zem(...a) + 0.3, a[1], b[0], zem(...b) + 0.3, b[1]); }); } v.push(x - r * 0.7, y, z - r * 0.7, x + r * 0.7, y, z + r * 0.7, x - r * 0.7, y, z + r * 0.7, x + r * 0.7, y, z - r * 0.7, x, y, z, x, y + 3.5, z); } const g = moje.geometry; moje.geometry = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.dispose(); }

  // ------------------------------------------------------------ úpravy, krok späť a ukladanie konceptu
  const rev = {}, spinave = new Set(), nezv = new Set(); let H = [], Hi = 0, uklada = false, tU = 0, chybaU = '';
  const prevezmi = (st) => { const U = []; for (const k in rev) delete rev[k]; nezv.clear(); for (const s in st.stv) { rev[s] = st.stv[s].rev; if (!st.stv[s].z) nezv.add(s); U.push(...st.stv[s].u); } upr.nastav(U); };
  /** kto nie je správca, vidí zverejnené úpravy ako v hre */
  const zverejnene = (x, z, R) => ADM ? null : upr.load(x, z, 1e9, (l) => { stC.clear(); obnov(world, land, l); });
  function stav() { if (!ADM) { K('.e-stav').textContent = 'Len na prezeranie'; return; } const e = K('.e-stav'), n = upr.U.size; e.className = 'e-stav' + (chybaU ? ' zle' : ''); e.textContent = chybaU || (spinave.size || uklada ? 'Ukladám koncept…' : nezv.size ? 'Koncept uložený, hráči ho ešte nevidia' : n ? 'Všetko zverejnené' : 'Zatiaľ bez úprav'); K('[data-a=spat]').disabled = !Hi; K('[data-a=znova]').disabled = Hi >= H.length; K('[data-a=zverejni]').disabled = !nezv.size || !!spinave.size || uklada; }
  function pouzi(pridat, odobrat) { for (const u of odobrat) upr.odober(u.k); for (const u of pridat) upr.pridaj(u); for (const u of [...pridat, ...odobrat]) { const s = stvorec(u.p); spinave.add(s); nezv.add(s); } obnov(world, land, [...pridat, ...odobrat]); znackyUprav(); clearTimeout(tU); tU = setTimeout(uloz, 900); stav(); if (!vyb) panel(true); }
  function urob(pridat, odobrat = []) { H = H.slice(0, Hi); H.push([pridat, odobrat]); Hi++; if (H.length > 300) { H.shift(); Hi--; } pouzi(pridat, odobrat); }
  const spat = () => { if (!ADM || !Hi) return; const [a, b] = H[--Hi]; vyber(null); pouzi(b, a); }, znova = () => { if (Hi >= H.length) return; const [a, b] = H[Hi++]; vyber(null); pouzi(a, b); };
  async function uloz() {
    if (!ADM || uklada) return; uklada = true; clearTimeout(tU); try { while (spinave.size) { const s = spinave.values().next().value; spinave.delete(s); stav(); try { const j = await api('uloz', { s, rev: rev[s] || 0, u: [...upr.U.values()].filter((u) => stvorec(u.p) === s) }); rev[s] = j.rev; chybaU = ''; } catch (e) { spinave.add(s); throw e; } } } catch (e) { chybaU = 'Neuložené: ' + e.message; if (e.kod !== 409 && e.kod !== 403) tU = setTimeout(uloz, 6000); }
    uklada = false; stav();
  }
  addEventListener('beforeunload', (e) => { if (spinave.size || uklada) { e.preventDefault(); e.returnValue = ''; } });

  // ------------------------------------------------------------ panel objektu
  let vyb = null, tab = store.get('tab', 'stanice'), stan = -1; const kluc = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const nazov = (q) => q.d === 'stavba' ? q.meno : q.d === 'stanica' ? 'Staničná budova ' + net.stations[q.st].name : q.d === 'strom' ? STROMY[q.druh] || DRUHY.strom : q.d === 'nastupiste' ? 'Nástupište ' + net.stations[q.st].name : q.d === 'znacka' ? ZNACKY[q.zt] || DRUHY.znacka : q.d === 'navestidlo' ? (q.ref && !/^\d+$/.test(q.ref) ? NAV[q.kind] + ' ' + q.ref : NAV[q.kind]) || DRUHY.navestidlo : DRUHY[q.d];
  function udaje(q) {
    const o = []; if (q.d === 'kolaj') { const E = net.edges[q.e]; o.push(['Rýchlosť', net.limit(q.e, q.s) + ' km/h'], ['Trať', E.main ? 'hlavná koľaj' : 'staničná alebo vedľajšia'], ['Trolej', NAP[E.nap]]); } if (q.d === 'znacka' && q.v !== undefined && q.v !== null) o.push(['Hodnota', q.zt === 'km' ? cis(q.v / 1000, 1) + ' km' : q.zt === 's' ? q.v + ' ‰' : q.zt === 'v' || q.zt === 'w' ? q.v * (q.v < 20 ? 10 : 1) + ' km/h' : q.v]);
    if (q.dl) o.push(['Dĺžka', Math.round(q.dl) + ' m']); if (['dom', 'stanica', 'stavba', 'strom'].includes(q.d)) o.push(['Výška', cis(q.h) + ' m']); const g = upr.gps(q.x, q.z); o.push(['Poloha', cis(g[1] / 1e7, 5) + ' ; ' + cis(g[0] / 1e7, 5)], ['Pôvod', q.d === 'stavba' || (q.d === 'stanica' && q.meno) ? 'presný model podľa predlohy' : 'vytvorila hra podľa mapy']); const s = stOf(q.x, q.z); if (s >= 0) o.push(['Patrí k stanici', net.stations[s].name]); return o;
  }
  function vyber(q) {
    const bolo = vyb; vyb = q; obkresli(obrys, q); if (!q) { if (bolo) panel(true); return; } posl = ''; app.classList.remove('zbal'); const s = ADM && SKRYT.includes(q.d); 
    box.innerHTML = `<button class="e-sp" data-b="spat">Späť na zoznam</button><h2>${esc(nazov(q))}</h2><dl>${udaje(q).map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>${s && q.d === 'strom' ? '<label class="e-op">Vyčistiť okolie <output>len tento strom</output><input type="range" min="0" max="60" step="1" value="0" data-r></label>' : ''}<div class="e-tl">${s ? '<button class="hl" data-b="skry">Skryť</button>' : ''}<button data-b="kam">Ukázať zblízka</button></div>${s || !ADM ? '' : '<p>Tento objekt má v hre funkciu. Upravovať sa bude dať v ďalších etapách editora.</p>'}`;
  }
  function skry() { if (!ADM || !vyb || !SKRYT.includes(vyb.d)) return; const r = box.querySelector('[data-r]'), u = { k: kluc(), t: 'skry', d: vyb.d, p: upr.gps(vyb.x, vyb.z), c: Math.floor(Date.now() / 1000) }; { const i = stOf(vyb.x, vyb.z); if (i >= 0) u.st = net.stations[i].name; } if (vyb.d === 'strom') u.r = r && +r.value ? +r.value : 1.2; const n = nazov(vyb); vyber(null); urob([u]); toast(n + (u.r > 2 ? ' a stromy okolo sú skryté.' : ' je skryté.') + ' Ctrl+Z to vráti.'); }
  // ------------------------------------------------------------ zoznam staníc, objektov a úprav
  /** stanica = skupina objektov: budova, nástupištia a všetko do BLIZKO metrov od nich */
  const okruh = (s) => s.halt ? 180 : 350, stC = new Map(), otv = new Set(); let posl = '', kolko = 25, drzi = false, TV = new Map(), BLIZKO = 45;
  /** body, z ktorých sa skladá tvar stanice */
  function tvar(i) {
    const s = net.stations[i], P = world.platforms.filter((p) => p.st === i), B = world.buildings.filter((b) => b.st === i), k = net.gen + ':' + P.length + ':' + B.length, c = TV.get(i); if (c && c.k === k) return c; const pts = [];
    for (const p of P) p.rows.forEach((q, j) => { const x = (q[0] + q[2]) / 2, z = (q[1] + q[3]) / 2; if (j) { const o = pts[pts.length - 1], n = Math.floor(Math.hypot(x - o[0], z - o[1]) / 15); for (let e = 1; e <= n; e++) pts.push([o[0] + (x - o[0]) * e / (n + 1), o[1] + (z - o[1]) * e / (n + 1)]); } pts.push([x, z]); });
    for (const b of B) pts.push(b.c, ...b.pts); if (!pts.length) pts.push([s.x, s.z]); const o = { k, pts, R: Math.max(...pts.map((p) => Math.hypot(p[0] - s.x, p[1] - s.z))) + BLIZKO }; TV.set(i, o); return o;
  }
  const kSt = (i, x, z) => { let m = 1e9; for (const p of tvar(i).pts) m = Math.min(m, Math.hypot(p[0] - x, p[1] - z)); return m; };
  /** stanica, ku ktorej patrí miesto; -1 = žiadna */
  function stOf(x, z) { let b = -1, m = BLIZKO; net.stations.forEach((s, i) => { if (Math.abs(s.x - x) > 1200 || Math.abs(s.z - z) > 1200) return; const d = kSt(i, x, z); if (d < m) { m = d; b = i; } }); return b; }
  /** stanica zapísaná v úprave (podľa mena, pri rovnakých menách najbližšia) */
  function stU(u) { let b = -1, m = 1e9; if (u.st) net.stations.forEach((s, i) => { if (s.name !== u.st) return; const d = Math.hypot(s.lon - u.p[0], s.lat - u.p[1]); if (d < m) { m = d; b = i; } }); return b; }
  function zmeny() { const M = new Map(); for (const u of upr.U.values()) { let i = stC.get(u.k); if (i === undefined) stC.set(u.k, i = stU(u)); if (i < 0) continue; const o = M.get(i) || { n: 0, c: 0, U: [] }; o.n++; o.c = Math.max(o.c, u.c || 0); o.U.push(u); M.set(i, o); } return M; }
  const zmHtml = (z) => z ? `<small class="zm">${sklon(z.n, 'zmenený objekt', 'zmenené objekty', 'zmenených objektov')}${z.c ? ', ' + datum(z.c) : ''}</small>` : '<small>bez zmien</small>', vlastny = (s) => !!PREDLOHY[s.name], stHtml = (s, z) => (vlastny(s) ? '<small class="vm">vlastný model</small>' : '') + (z || !vlastny(s) ? zmHtml(z) : '');
  const uNazov = (u) => 'Skryté: ' + DRUHY[u.d] + (u.r > 2 ? ' do ' + Math.round(u.r) + ' m' : '');
  const uHtml = ({ u, m }) => `<li><button data-ist="${u.k}">${esc(uNazov(u))}<small>${u.c ? datum(u.c) + ', ' : ''}${daleko(m)} odtiaľto</small></button>${ADM ? `<button data-obn="${u.k}">Obnoviť</button>` : ''}</li>`, odT = (u) => ({ u, m: Math.hypot(net.X(u.p[0]) - T.x, net.Z(u.p[1]) - T.z) });
  /** objekty zoskupené podľa druhu, rozbalí sa po kliknutí */
  let vidno = [];
  function skupiny(L, prazdne) {
    const P = new Map(); for (const e of L) { const k = podtyp(e.q); if (!P.has(k)) P.set(k, []); P.get(k).push(e); }
    return KATALOG.map(([n, kl]) => { const D = kl.filter((k) => prazdne || P.has(k)); if (!D.length) return ''; return `<h3>${n}</h3><ul class="e-dr">${D.map((k) => { const l = P.get(k) || [], o = otv.has(k) && l.length; return `<li><button data-dr="${k}" aria-expanded="${!!o}" ${l.length ? '' : 'disabled'}><span>${esc(menoDruhu(k))}</span><b>${l.length}</b></button>${o ? `<ul>${l.slice(0, 40).map((e) => { vidno.push(e.q); return `<li><button data-q="${vidno.length - 1}">${esc(nazov(e.q))}<small>${Math.round(e.m)} m</small></button></li>`; }).join('')}${l.length > 40 ? `<li><p>a ďalších ${l.length - 40}, klikni na ne v krajine</p></li>` : ''}</ul>` : ''}</li>`; }).join('')}</ul>`; }).join('');
  }
  /** preddefinované stavby podľa vzdialenosti */
  const stavby = () => STAVBY.map((m, i) => { const x = net.X(m.p[0]), z = net.Z(m.p[1]), u = [...upr.U.values()].find((u) => u.d === 'stavba' && Math.hypot(net.X(u.p[0]) - x, net.Z(u.p[1]) - z) < 60); return { m, i, u, d: Math.hypot(x - T.x, z - T.z) }; }).sort((a, b) => a.d - b.d);
  /** preletí k stavbe a vyberie ju, keď je v krajine */
  function kuStavbe(i) { const m = STAVBY[i]; prejdi(m.p[0] / 1e7, m.p[1] / 1e7, 130).then(() => { let n = 0; const c = setInterval(() => { if (++n > 40 || vyb) return clearInterval(c); for (const g of world.loaded.values()) for (const q of g.userData.ed || []) if (q.d === 'stavba' && q.meno === m.nazov) { clearInterval(c); vyber(q); return; } }, 250); }); }
  function telo() {
    vidno = []; const Z = zmeny();
    if (tab === 'stavby') return `<p>Presné modely mimo staníc. Kliknutím k stavbe preletíš a vyberieš ju.</p><ul class="e-st">${stavby().map(({ m, i, u, d }) => `<li><button data-stavba="${i}" ${d < 200 ? 'aria-current="true"' : ''}><span>${esc(m.nazov)}</span><i>${daleko(d)}</i><small${u ? ' class="zm"' : ''}>${esc(m.druh)}${u ? ', skrytá' : ''}</small></button></li>`).join('')}</ul>`;
    if (tab === 'stanice' && stan >= 0) {
      const s = net.stations[stan], z = Z.get(stan), L = okolo(s.x, s.z, tvar(stan).R).filter(({ q }) => q.st === stan || kSt(stan, q.x, q.z) < BLIZKO);
      return `<button class="e-sp" data-st="-1">Späť na stanice</button><h2>${esc(s.name)}</h2><p>${s.halt ? 'Zastávka' : 'Stanica'}, ${sklon(L.length, 'objekt', 'objekty', 'objektov')}. Patrí k nej budova, nástupištia a všetko do ${BLIZKO} m od nich.</p>${stHtml(s, z)}${z ? `<h3>Zmenené v editore</h3><ul class="e-uz">${z.U.sort((a, b) => (b.c || 0) - (a.c || 0)).slice(0, 60).map((u) => uHtml(odT(u))).join('')}</ul>${ADM && z.n > 1 ? '<button class="e-siroke" data-b="obnovst">Obnoviť celú stanicu</button>' : ''}` : ''}${skupiny(L, false)}`;
    }
    if (tab === 'stanice') {
      const len = store.get('lenzm', false), lvm = store.get('lenvm', false), A = net.stations.map((s, i) => ({ s, i, m: Math.hypot(s.x - T.x, s.z - T.z), z: Z.get(i) })).filter((e) => (!len || e.z) && (!lvm || vlastny(e.s))).sort((a, b) => a.m - b.m);
      return `<label class="e-fi"><input type="checkbox" data-lvm ${lvm ? 'checked' : ''}>Len s vlastným modelom (${net.stations.filter(vlastny).length})</label><label class="e-fi"><input type="checkbox" data-len ${len ? 'checked' : ''}>Len zmenené</label>${A.length ? `<ul class="e-st">${A.slice(0, kolko).map(({ s, i, m, z }) => `<li><button data-st="${i}" ${m < okruh(s) ? 'aria-current="true"' : ''}><span>${esc(s.name)}</span><i>${daleko(m)}</i>${stHtml(s, z)}</button></li>`).join('')}</ul>${A.length > kolko ? `<button class="e-siroke" data-b="viac">Ďalšie stanice (${A.length - kolko})</button>` : ''}` : `<p>${lvm && len ? 'Žiadna stanica s vlastným modelom nie je zmenená.' : 'Zatiaľ nie je zmenená žiadna stanica.'}</p>`}`;
    }
    if (tab === 'objekty') return `<p>Všetko, z čoho hra skladá krajinu. Číslo je počet do 500 m od stredu pohľadu.</p>${skupiny(okolo(T.x, T.z, 500), true)}<p>Terén, lesy, polia, voda a cesty sa kreslia ako plochy podľa mapy.</p>`;
    const L = [...upr.U.values()].map(odT).sort((a, b) => a.m - b.m); return L.length ? `<p>${sklon(L.length, 'úprava', 'úpravy', 'úprav')}, najbližšie hore.</p><ul class="e-uz">${L.slice(0, 200).map(uHtml).join('')}</ul>` : '<p>Zatiaľ si nič neupravil. Klikni v krajine na dom, strom, stožiar alebo lavičku.</p>';
  }
  /** pravý panel; prekreslí sa len pri zmene obsahu, aby neskákal pod rukou */
  function panel(hore) {
    if (!net.raw || vyb || drzi) return; if (!ADM && tab === 'upravy') tab = 'stanice'; const h = `<div class="e-ta" role="tablist">${[['stanice', 'Stanice'], ['stavby', 'Stavby'], ['objekty', 'Objekty'], ['upravy', 'Úpravy']].filter(([k]) => ADM || k !== 'upravy').map(([k, n]) => `<button role="tab" data-tab="${k}" aria-selected="${k === tab}">${n}</button>`).join('')}<button data-b="zbal" title="Zbaliť alebo rozbaliť zoznam" aria-label="Zbaliť alebo rozbaliť zoznam">${app.classList.contains('zbal') ? '+' : '−'}</button></div>${telo()}`;
    kruhSt(); if (h === posl) return; const y = box.scrollTop; posl = h; box.innerHTML = h; box.scrollTop = hore === 'hore' ? 0 : y;
  }
  const zoznamUprav = () => { if (!ADM) return; tab = 'upravy'; app.classList.remove('zbal'); if (vyb) vyber(null); panel('hore'); };
  const kruhL = ciara(0xffc24a, 17); let kruhK = ''; function kruhSt() { const s = tab === 'stanice' && stan >= 0 && net.stations[stan], v = [], K = s ? stan + ':' + tvar(stan).k + ':' + (land.miss > 0) : ''; if (K === kruhK) return; kruhK = K; if (s) { const Q = tvar(stan).pts, vnu = (p, j) => Q.some((q, n) => n !== j && Math.hypot(q[0] - p[0], q[1] - p[1]) < BLIZKO - 0.01); Q.forEach((q, j) => { const k = kruzok(q[0], q[1], BLIZKO, 120).map((p) => [p, vnu(p, j)]); k.forEach(([a, x], i) => { const [b, y] = k[(i + 1) % 120]; if (!x || !y) v.push(a[0], zem(...a) + 0.8, a[1], b[0], zem(...b) + 0.8, b[1]); }); }); } const g = kruhL.geometry; kruhL.geometry = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.dispose(); kruhL.visible = !!s; }
  box.addEventListener('pointerdown', () => { drzi = true; }); addEventListener('pointerup', () => { setTimeout(() => { drzi = false; }, 60); }); addEventListener('pointercancel', () => { drzi = false; });
  box.addEventListener('change', (e) => { const D = e.target.dataset; if ('len' in D || 'lvm' in D) { store.set('len' in D ? 'lenzm' : 'lenvm', e.target.checked); drzi = false; panel('hore'); } });
  box.addEventListener('input', (e) => { if (!('r' in e.target.dataset)) return; const r = +e.target.value; box.querySelector('output').textContent = r ? 'do ' + r + ' m' : 'len tento strom'; obkresli(obrys, r ? { ...vyb, r, h: 0.6, y: vyb.y + 0.2 } : vyb); });
  box.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return; drzi = false; const D = b.dataset;
    if (D.b === 'skry') skry(); else if (D.b === 'kam') zblizka(); else if (D.b === 'spat') vyber(null);
    else if (D.b === 'zbal') { app.classList.toggle('zbal'); panel(); } else if (D.b === 'viac') { kolko += 50; panel(); }
    else if (D.b === 'obnovst') { const z = zmeny().get(stan); if (z) { urob([], z.U); toast('Stanica je ako z mapy. Ctrl+Z to vráti.'); } }
    else if (D.tab) { tab = D.tab; stan = -1; kolko = 25; store.set('tab', tab); app.classList.remove('zbal'); panel('hore'); }
    else if (D.st) { stan = +D.st; otv.clear(); const s = net.stations[stan]; if (s) prejdi(s.lon / 1e7, s.lat / 1e7, s.halt ? 200 : 300).then(() => panel('hore')); panel('hore'); }
    else if (D.stavba) kuStavbe(+D.stavba);
    else if (D.dr) { if (!otv.delete(D.dr)) otv.add(D.dr); panel(); }
    else if (D.q) { const q = vidno[+D.q]; if (q) { vyber(q); zblizka(); } }
    else if (D.obn) { const u = upr.U.get(D.obn); if (u) urob([], [u]); }
    else if (D.ist) { const u = upr.U.get(D.ist); if (u) prejdi(u.p[0] / 1e7, u.p[1] / 1e7, Math.max(60, (u.r || 1) * 4)).then(() => { znackyUprav(); panel(); }); }
  });
  const zblizka = () => { if (!vyb) return; T.x = vyb.x; T.z = vyb.z; P.d = Math.max(18, vyb.r * 3.4, vyb.h * 2.6); P.pitch = Math.min(P.pitch, 0.6); };

  // ------------------------------------------------------------ myš a klávesy
  const dr = new Map(); let sirka = 0, pos = 0, tl = 0, tH = 0; const chyt = new THREE.Vector3(), rov = new THREE.Plane(new THREE.Vector3(0, 1, 0)), tmp = new THREE.Vector3();
  cv.addEventListener('contextmenu', (e) => e.preventDefault());
  cv.addEventListener('pointerdown', (e) => { document.activeElement?.blur?.(); cv.setPointerCapture(e.pointerId); dr.set(e.pointerId, [e.clientX, e.clientY]); if (dr.size === 1) { pos = 0; tl = e.button; const z = naZemi(luc(e)); chyt.copy(z || T); } sirka = 0; obkresli(nad, null); });
  cv.addEventListener('pointermove', (e) => {
    const p = dr.get(e.pointerId); if (!p) { if (e.pointerType === 'mouse' && performance.now() - tH > 70) { tH = performance.now(); const q = pripravene ? pod(e) : null; obkresli(nad, q && q !== vyb ? q : null); cv.style.cursor = q ? 'pointer' : 'grab'; } return; }
    const dx = e.clientX - p[0], dy = e.clientY - p[1]; dr.set(e.pointerId, [e.clientX, e.clientY]); pos += Math.abs(dx) + Math.abs(dy); if (dr.size === 2) { const [a, b] = [...dr.values()], s = Math.hypot(a[0] - b[0], a[1] - b[1]); if (sirka) P.d = Math.max(6, Math.min(4000, P.d * sirka / s)); sirka = s; return; } if (pos < 5) return;
    if (tl === 0 && !e.altKey) { rov.constant = -chyt.y; if (luc(e).intersectPlane(rov, tmp)) { const mx = chyt.x - tmp.x, mz = chyt.z - tmp.z, l = Math.hypot(mx, mz), k = Math.min(1, P.d * 0.6 / (l || 1)); T.x += mx * k; T.z += mz * k; kamera(); } } else { P.yaw -= dx * 0.005; P.pitch = Math.max(0.03, Math.min(1.56, P.pitch + dy * 0.005)); }
  });
  const pusti = (e) => { if (!dr.delete(e.pointerId)) return; sirka = 0; if (e.type === 'pointerup' && pos < 5 && tl === 0 && pripravene) vyber(pod(e)); }; cv.addEventListener('pointerup', pusti); cv.addEventListener('pointercancel', pusti);
  cv.addEventListener('wheel', (e) => { e.preventDefault(); const k = e.deltaY > 0 ? 1.16 : 0.86, n = Math.max(6, Math.min(4000, P.d * k)), z = naZemi(luc(e)); if (z && n !== P.d) { const f = 1 - n / P.d; T.x += (z.x - T.x) * f; T.z += (z.z - T.z) * f; } P.d = n; }, { passive: false });
  const kl = new Set(); addEventListener('keyup', (e) => kl.delete(e.code)); addEventListener('blur', () => kl.clear());
  addEventListener('keydown', (e) => {
    if (e.code === 'F1') { e.preventDefault(); return akcie.pomoc(); } if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && e.target.type !== 'range' && e.target.type !== 'checkbox') return; if (dlg.open) return;
    if (e.ctrlKey || e.metaKey) { const k = e.key.toLowerCase(); if (k === 'z') { e.preventDefault(); if (e.shiftKey) znova(); else spat(); } else if (k === 'y') { e.preventDefault(); znova(); } else if (k === 's') { e.preventDefault(); uloz(); } return; }
    if (e.code === 'Delete' || e.code === 'Backspace') { e.preventDefault(); skry(); } else if (e.code === 'Escape') { if (vyb) vyber(null); else if (stan >= 0) { stan = -1; panel('hore'); } } else if (e.code === 'KeyF') zblizka(); else if (e.code === 'KeyT') akcie.zhora(); else if (e.code === 'KeyN') akcie.sever(); else if (e.code === 'KeyR') akcie.trate(); else if (e.code === 'KeyU') zoznamUprav(); else kl.add(e.code);
  });
  function let_(dt) { const v = P.d * 0.9 * dt * (kl.has('ShiftLeft') || kl.has('ShiftRight') ? 3 : 1), s = Math.sin(P.yaw), c = Math.cos(P.yaw), f = (kl.has('KeyW') || kl.has('ArrowUp') ? 1 : 0) - (kl.has('KeyS') || kl.has('ArrowDown') ? 1 : 0), r = (kl.has('KeyD') || kl.has('ArrowRight') ? 1 : 0) - (kl.has('KeyA') || kl.has('ArrowLeft') ? 1 : 0); T.x += (-s * f + c * r) * v; T.z += (-c * f - s * r) * v; P.yaw += ((kl.has('KeyQ') ? 1 : 0) - (kl.has('KeyE') ? 1 : 0)) * dt * 1.4; }

  // ------------------------------------------------------------ hľadanie, tlačidlá, okná
  const inp = K('.e-hl input'), na = K('.e-na'); const hladaj = () => { const v = inp.value.trim(), g = v.match(/^(-?\d+[.,]\d+)\s*[;, ]\s*(-?\d+[.,]\d+)$/); if (g) { na.innerHTML = `<button data-g="${g[2].replace(',', '.')},${g[1].replace(',', '.')}">Prejsť na ${esc(v)}</button>`; na.hidden = false; return; } const q = bez(v), L = q ? net.stations.map((s, i) => [s, i, bez(s.name).indexOf(q)]).filter((x) => x[2] >= 0).sort((a, b) => a[2] - b[2] || a[0].halt - b[0].halt || a[0].name.localeCompare(b[0].name, 'sk')).slice(0, 9) : []; const SV = q ? STAVBY.map((m, i) => [m, i]).filter(([m]) => bez(m.nazov).includes(q)).slice(0, 4) : []; na.innerHTML = SV.map(([m, i]) => `<button data-stavba="${i}">${esc(m.nazov)}<small>${esc(m.druh)}</small></button>`).join('') + L.map(([s, i]) => `<button data-s="${i}">${esc(s.name)}<small>${s.halt ? 'zastávka' : 'stanica'}</small></button>`).join('') || (q && !SV.length ? '<p>Takú stanicu ani stavbu nepoznám.</p>' : ''); na.hidden = !q; };
  inp.addEventListener('input', hladaj); inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') na.querySelector('button')?.click(); if (e.key === 'Escape') { na.hidden = true; inp.blur(); } }); addEventListener('pointerdown', (e) => { if (!e.target.closest('.e-hl')) na.hidden = true; });
  na.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; na.hidden = true; if (b.dataset.stavba) { tab = 'stavby'; kuStavbe(+b.dataset.stavba); } else if (b.dataset.g) { const [lo, la] = b.dataset.g.split(',').map(Number); if (lo < 16.5 || lo > 23 || la < 47.5 || la > 49.8) return toast('Tieto súradnice sú mimo Slovenska.', true); prejdi(lo, la, 200); } else { const s = net.stations[+b.dataset.s]; inp.value = s.name; tab = 'stanice'; stan = net.stations.indexOf(s); prejdi(s.lon / 1e7, s.lat / 1e7, 260).then(() => panel('hore')); } inp.blur(); });
  const okno = (h) => { dlg.innerHTML = h; if (!dlg.open) dlg.showModal(); }; dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-zavri]')) dlg.close(); });
  const akcie = {
    spat, znova, zhora() { P.pitch = P.pitch > 1.4 ? 0.75 : 1.56; }, sever() { P.yaw = 0; }, trate() { V.trate.on = !V.trate.on; store.set('vrstvy', V); vrstvy(); zoznamVr(); },
    pomoc() { okno(`<h2>Pomoc</h2><dl class="e-kl">${[['Ľavé tlačidlo a ťahanie', 'posúva mapu'], ['Pravé tlačidlo a ťahanie', 'otáča pohľad'], ['Koliesko', 'približuje k miestu pod kurzorom'], ['Klik', 'vyberie objekt'], ['W A S D, šípky', 'let nad krajinou, so Shiftom rýchlejšie'], ['Q / E', 'otáčanie pohľadu'], ['T / N', 'pohľad zhora / na sever'], ['F', 'ukáže vybraný objekt zblízka'], ['R', 'zvýrazní všetky trate červenou, ďalším stlačením to vypne'], ['Delete', 'skryje vybraný objekt'], ['U', 'zoznam mojich úprav'], ['Pravý panel', 'stanice v okolí pohľadu, objekty krajiny a tvoje úpravy'], ['Ctrl+Z / Ctrl+Y', 'krok späť / znova'], ['Esc', 'zruší výber']].filter(([a]) => ADM || !/^(Delete|U|Ctrl.*)$/.test(a)).map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl><p>${ADM ? 'Zmeny sa samy ukladajú do konceptu. Hráči ich uvidia až po stlačení Zverejniť.' : 'Mapu si môžeš prezerať a prepínať vrstvy. Upravovať ju môže len správca.'}</p><div class="e-tl"><button data-zavri class="hl">Zavrieť</button><a href="${esc(CFG.hraUrl)}" target="_blank" rel="noopener">Otvoriť hru</a>${ADM ? `<a href="${esc(CFG.adminUrl)}">Administrácia</a>` : CFG.loginUrl ? `<a href="${esc(CFG.loginUrl)}">Prihlásiť sa</a>` : ''}</div>`); },
    zverejni() { const n = upr.U.size; okno(`<h2>Zverejniť úpravy?</h2><p>Hráči po obnovení stránky uvidia mapu ${n ? 's úpravami (' + sklon(n, 'úprava', 'úpravy', 'úprav') + ')' : 'bez úprav'}. Predošlá verzia ostane v histórii.</p><label>Poznámka<input type="text" maxlength="200" placeholder="napríklad: Liptovská Teplá, okolie stanice"></label><div class="e-tl"><button class="hl" data-ok>Zverejniť</button><button data-zavri>Zrušiť</button></div>`); dlg.querySelector('[data-ok]').onclick = async (e) => { e.target.disabled = true; try { await uloz(); if (chybaU) throw new Error(chybaU); const p = dlg.querySelector('input').value; await api('zverejni', { poznamka: p }); nezv.clear(); dlg.close(); toast('Zverejnené. Hráči to uvidia po obnovení stránky.'); } catch (er) { toast(er.message, true); e.target.disabled = false; } stav(); }; },
    async historia() { okno('<h2>História</h2><p>Načítavam…</p>'); try { const L = await api('historia'); okno(`<h2>História zverejnení</h2>${L.length ? `<p>Staršia verzia sa vráti do konceptu. Hráčom sa zmení, až keď ju zverejníš.</p><ul class="e-uz">${L.map((h, i) => `<li><span><b>${esc(h.kedy)}</b> ${sklon(h.pocet, 'úprava', 'úpravy', 'úprav')}${i ? '' : ', zverejnená teraz'}<small>${esc([h.poznamka, h.kto].filter(Boolean).join(' · '))}</small></span><button data-v="${h.id}">Vrátiť</button></li>`).join('')}</ul>` : '<p>Ešte si nič nezverejnil.</p>'}<div class="e-tl"><button data-zavri>Zavrieť</button></div>`); dlg.querySelectorAll('[data-v]').forEach((b) => { b.onclick = async () => { if (!b.dataset.ist) { b.dataset.ist = 1; b.textContent = 'Naozaj vrátiť?'; return; } b.disabled = true; try { await uloz(); prevezmi(await api('vrat', { id: +b.dataset.v })); stC.clear(); land.okolie.obnov(); H = []; Hi = 0; vyber(null); for (const k of [...world.loaded.keys()]) { world.dispose(world.loaded.get(k)); world.loaded.delete(k); } pregeneruj(); znackyUprav(); stav(); dlg.close(); toast('Verzia je v koncepte. Skontroluj ju a zverejni.'); } catch (er) { toast(er.message, true); b.disabled = false; } }; }); } catch (e) { okno(`<h2>História</h2><p>${esc(e.message)}</p><div class="e-tl"><button data-zavri>Zavrieť</button></div>`); } },
  };
  app.addEventListener('click', (e) => { const b = e.target.closest('[data-a]'); if (b) { akcie[b.dataset.a](); b.blur(); } });

  // ------------------------------------------------------------ slučka
  const size = () => { const w = app.clientWidth, h = app.clientHeight; renderer.setPixelRatio(Math.min(2, devicePixelRatio)); renderer.setSize(w, h, false); cam.aspect = w / h; }; addEventListener('resize', size); size();
  let last = 0, tN = 0, tZ = 0; const pol = K('[data-k=pol]');
  function krok(dt) {
    if (!pripravene) return; let_(dt); kamera(); land.fast = land.miss > 30; world.update(T, land.fast ? 4 : 1); land.update(cam.position, T, sky, dt); trees.update(cam.position, land, null); grass.update(cam.position, dt); okolie.update(T); if (V.premavka.on) cars.update(T, BEZ, dt, sky.night); if (V.ludia.on) ludia.update(T, null, dt, hod); for (const o of okolie.d.values()) if (o.G && !o.vr) { o.vr = 1; o.G.traverse((q) => q.layers.set(VR.stanice)); } for (const t of grass.tiles.values()) t.layers.set(VR.stromy); sky.u.t.value += dt;
    tN += dt; if (tN > 0.7) { tN = 0; if (zvyr.on) zvyr.doplnit(); if (Math.hypot(T.x - nacitane.x, T.z - nacitane.z) > 700) { nacitane.x = T.x; nacitane.z = T.z; net.load(T.x, T.z, DOSAH(), addNet).catch(() => {}); zverejnene(T.x, T.z, 6000); okolie.near(CFG.okolia || {}, T.x, T.z, 6000); znackyUprav(); } if (!vyb && !app.classList.contains('zbal')) panel(); const g = upr.gps(T.x, T.z); let s = null, m = 1e9; for (const q of net.stations) { const d = Math.hypot(q.x - T.x, q.z - T.z); if (d < m) { m = d; s = q; } } pol.textContent = `${cis(g[1] / 1e7, 5)} ; ${cis(g[0] / 1e7, 5)} · ${Math.round(T.y + net.raw.h0)} m n. m. · ${s.name} ${m < 950 ? Math.round(m) + ' m' : cis(m / 1000) + ' km'}`; }
    tZ += dt; if (tZ > 2) { tZ = 0; const g = upr.gps(T.x, T.z), h = `#${(g[1] / 1e7).toFixed(5)},${(g[0] / 1e7).toFixed(5)},${Math.round(P.d)},${P.yaw.toFixed(2)},${P.pitch.toFixed(2)}`; if (h !== location.hash) history.replaceState(null, '', h); }
  }
  const kresli = () => { kamera(); sky.update(cam, 0); if (zvyr.on) { const q = renderer.getDrawingBufferSize(zvyr.v || (zvyr.v = new THREE.Vector2())); zvyr.velkost(q.x, q.y); zvyr.u.uPx.value = 0.95 * renderer.getPixelRatio(); } renderer.render(scene, cam); };
  function slucka(t) { requestAnimationFrame(slucka); const dt = Math.min(0.1, (t - last) / 1000 || 0); last = t; if (CFG.test) return; krok(dt); if (pripravene) kresli(); }
  K('.e-op input').value = kry; K('[data-h]').value = hod; land.bezCiest = !V.cesty.on; prevezmi(koncept); zoznamVr(); vrstvy(); svetlo(); stav(); requestAnimationFrame(slucka);
  const h = location.hash.slice(1).split(',').map(Number), tep = net.stations.find((s) => s.name === 'Liptovská Teplá') || net.stations[0]; if (h.length === 5 && h.every(Number.isFinite) && h[0] > 47.5 && h[0] < 49.8 && h[1] > 16.5 && h[1] < 23) { P.yaw = h[3]; P.pitch = Math.max(0.03, Math.min(1.56, h[4])); prejdi(h[1], h[0], Math.max(6, Math.min(4000, h[2]))); } else prejdi(tep.lon / 1e7, tep.lat / 1e7, 260);
  window.MYTNED = { POC, net, world, land, trees, upr, T, P, V, cam, prejdi, krok, kresli, pod, vyber, skry, spat, znova, uloz, sky, okolo, panel, cars, ludia, get vyb() { return vyb; }, get ready() { return pripravene; }, rev, spinave };
}
