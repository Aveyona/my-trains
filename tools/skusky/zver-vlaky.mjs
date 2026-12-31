// Neprebieha zver cez vozne? Rovná trať bez prehliadača: tisíc skupín zveri pred vlakom (rôzna rýchlosť, dĺžka, trúbenie, vlak oproti na druhej koľaji, odstavené vozne, stojaci vlak).
// Ráta snímky, keď je zviera vo vozidle, s ochranou a bez nej, koľko zvierat prešlo až za vlakom, koľko sa otočilo a či ostali strety pred rušňom.
// node tools/skusky/zver-vlaky.mjs   POCET=300
const vsetko = new Proxy(function () {}, { get: (o, k) => (k === Symbol.toPrimitive ? () => 0 : k === Symbol.iterator ? function* () {} : vsetko), set: () => true, apply: () => vsetko, construct: () => vsetko }); globalThis.document = { createElement: () => vsetko, createElementNS: () => vsetko }; // plátna a prvky stránky netreba
const R = new URL('../../', import.meta.url).pathname, { build } = await import('esbuild'), z = await build({ stdin: { contents: "export { ZverTrat } from './src/zver-trat.js'; export { ZverVlaky, utek } from './src/zver-vlaky.js';", resolveDir: R }, bundle: true, write: false, format: 'esm', logLevel: 'silent' });
const { ZverTrat, ZverVlaky, utek } = await (async () => { const { mkdtempSync, writeFileSync } = await import('node:fs'), { tmpdir } = await import('node:os'), f = mkdtempSync(tmpdir() + '/zver-') + '/z.mjs'; writeFileSync(f, z.outputFiles[0].text); return import(f); })();
let zle = 0; const over = (n, ok, d = '') => { console.log(ok ? 'ok  ' : 'ZLE ', n, d); if (!ok) zle++; }, N = +(process.env.POCET || 300);
let cas = 0; performance.now = () => cas * 1000;
const G = (x, z) => ({ position: { x, y: 0, z }, quaternion: { x: 0, y: 0, z: 0, w: 1 } }), nic = () => {};
/** trať ide po osi z, koľaje sú v x = K; vlak hráča ide smerom +z */
function pokus({ K = [0], v, n, huk = 0, druhy = 0, stoja = 0, zastav = 0, ochrana = 1, lahka = false }) {
  const net = { raw: { lon: 19, lat: 49, kx: 73000, ky: 111000 }, edges: [{ len: 1e5, br: [], tu: [] }], at: (e, s, o = {}) => Object.assign(o, { x: 0, z: s, tx: 0, tz: 1 }), y: () => 0, near: (x, z, r) => Math.min(r, ...K.map((k) => Math.abs(x - k))) }, r = { vnutri: 0, strety: 0, za: 0, spat: 0, cez: 0, caka: 0, zvierat: 0, najdlhsie: 0 };
  for (let i = 0; i < N; i++) {
    cas += 100; const S = { v, front: { e: 0, s: 1000, d: 1 } }, vozne = Array.from({ length: n }, () => ({ G: G(0, 0), z: { len: 25 } })), loko = { body: G(0, 0) }, ai = new Map(), cudzi = { ok: 1, L: { body: G(K[1] ?? 0, 0) }, V: { loko: { len: 17 }, voz: Array.from({ length: 8 }, () => ({ G: G(K[1] ?? 0, 0), z: { len: 25 } })) } }, odst = { voz: Array.from({ length: 10 }, (_, k) => ({ G: G(K[1] ?? 0, 1150 + k * 25), z: { len: 25 } })) }; if (druhy) ai.set(1, cudzi);
    let zc = 1300 + (i % 9) * 20; const poloz = () => { loko.body.position.z = S.front.s - 8; vozne.forEach((w, k) => { w.G.position.z = S.front.s - 16 - 12.5 - k * 25; }); cudzi.L.body.position.z = zc; cudzi.V.voz.forEach((w, k) => { w.G.position.z = zc + 21 + k * 25; }); }; poloz();
    const V = new ZverVlaky({ ai: { V: ai }, spr: { vsetky: stoja ? [odst] : [] }, vlak: { voz: vozne }, loco: () => loko, spec: () => ({ len: 16 }), online: () => null, cest: () => false }); let trubi = 0;
    const T = new ZverTrat({ vlaky: ochrana ? V : null, dlzka: () => 16 + n * 25, S, net, land: { at: () => [0, 200, 0, 0], vDome: () => false }, ces: { zem: () => 0 }, world: { platforms: [] }, zver: {}, zvierata: {}, cas: () => 0, hod: () => 12, huka: () => trubi, lahka: () => lahka, zima: () => false, toast: nic, app: { append: nic }, snd: { hit: nic }, radio: nic }); T.stret = () => { r.strety++; };
    const druh = ['srnka', 'diviak', 'liska', 'jelen'][i % 4], g = (T.g = T.skupina(0, 1300, i * 7919 + 13, druh)), Z = g.Z, str = Z.map((q) => Math.sign(q.o)), pri = Z.map(() => 0); r.zvierat += Z.length;
    for (let t = 0; t < 90 && T.g; t += 1 / 30) {
      cas += 1 / 30; if (zastav && S.front.s > 1300 + zastav) S.v = Math.max(0, S.v - 1.2 / 30 * 4); S.front.s += S.v / 30; zc -= 25 / 30; poloz(); trubi = huk && g.dial < 300 && g.dial > 200 ? 1 : 0; T.T += 1 / 30; T.krokG(1 / 30);
      Z.forEach((q, j) => { if (q.st === 'prec' || q.st === 'zrazena') return; if (q.st === 'pri') { pri[j]++; r.najdlhsie = Math.max(r.najdlhsie, pri[j] / 30); } const vo = [loko.body, ...vozne.map((w) => w.G), ...(druhy ? [cudzi.L.body, ...cudzi.V.voz.map((w) => w.G)] : []), ...(stoja ? odst.voz.map((w) => w.G) : [])].some((b, k) => Math.abs(q.x - b.position.x) < 1.3 && Math.abs(q.z - b.position.z) < (k ? 12.5 : 8)); if (vo) r.vnutri++; });
    }
    Z.forEach((q, j) => { if (pri[j]) r.caka++; if (q.st === 'prec') { if (Math.sign(q.o) !== str[j]) { r.cez++; if (pri[j]) r.za++; } else r.spat++; } });
  } r.najdlhsie = Math.round(r.najdlhsie); return r;
}
for (const [m, o] of [['rýchly vlak, 12 vozňov', { v: 33, n: 12 }], ['pomalý nákladný, 25 vozňov', { v: 14, n: 25 }], ['trúbenie', { v: 25, n: 10, huk: 1 }], ['vlak oproti na druhej koľaji', { v: 25, n: 8, K: [0, 4.5], druhy: 1 }], ['odstavené vozne na druhej koľaji', { v: 20, n: 6, K: [0, -4.5], stoja: 1 }], ['vlak zastane cez miesto zveri', { v: 16, n: 20, zastav: 120 }], ['ľahká obtiažnosť', { v: 25, n: 12, lahka: true }]]) {
  const a = pokus({ ...o, ochrana: 0 }), b = pokus(o); over(m, b.vnutri === 0 && (o.stoja ? b.cez === 0 : o.lahka ? b.strety === 0 : o.druhy ? b.za > 0 : a.strety === 0 || b.strety >= a.strety * 0.7), `snímok vo voze ${a.vnutri} → ${b.vnutri}, strety ${a.strety} → ${b.strety} | ${JSON.stringify(b)}`);
}
{ // útek: les je za koľajou
  const net = { near: (x, z, r) => Math.min(r, Math.abs(x)) }; let kriz = 0; for (let i = 0; i < 200; i++) { const x = 13 + i % 30, [u, d] = utek(net, x, 0, i * 0.7, 80); for (let m = 0; m <= d; m += 0.5) if (Math.abs(x + Math.cos(u) * m) < 2.5) { kriz++; break; } } over('úteky do lesa nejdú cez koľaj', kriz === 0, `${kriz} z 200`);
}
console.log(zle ? 'ZLE' : 'v poriadku'); process.exit(zle ? 1 : 0);
