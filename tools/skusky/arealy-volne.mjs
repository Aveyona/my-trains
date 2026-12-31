// Nestojí odstavená súprava na vlečke, po ktorej ide misia do areálu? node tools/skusky/arealy-volne.mjs
// Z koľaje areálu (AREALY v src/mondi.js) hľadá po sieti najkratšiu cestu na koľaj s premávkou a z nej do stanice; na každej ceste do 3 km musí byť aspoň jedna voľná.
import { readFileSync } from 'node:fs'; import { build } from 'esbuild'; import path from 'node:path';
const R = path.resolve(import.meta.dirname, '../..'), js = (f) => JSON.parse(readFileSync(path.join(R, f), 'utf8'));
const mod = async (f) => { const o = await build({ entryPoints: [path.join(R, f)], bundle: true, write: false, format: 'esm', platform: 'node', logLevel: 'silent' }); return import('data:text/javascript;base64,' + Buffer.from(o.outputFiles[0].contents).toString('base64')); };
const { Net } = await mod('src/net.js'), { AREALY } = await mod('src/mondi.js'), idx = js('assets/siet/index.json'), net = new Net(idx, '', ''); net.setOrigin({ lat: 487000000, lon: 194000000 }); net.pridajTocne = () => {};
for (const [n] of idx.c) net.add(js(`assets/siet/${n}.json`));
const O = new Map(js('assets/odstavene.json').s.map((q) => [q[0], q])), T = new Set(); let zle = 0, c0 = 0; for (const r of js('assets/bocne.json').trat) T.add((c0 += r));
for (const [n, A] of Object.entries(AREALY)) {
  const naj = (volne, obrat = 0, uv) => { const D = new Map([[A.e * 2, 0], [A.e * 2 + 1, 0]]), Q = [...D.keys()], od = new Map(); while (Q.length) { Q.sort((a, b) => D.get(a) - D.get(b)); const k = Q.shift(), d = D.get(k); if (T.has(k >> 1)) { const C = []; for (let q = k; q !== undefined; q = od.get(q)) C.push(q >> 1); return { d, C }; } if (d > 5000) continue;
    for (const s of [...(net.links.get(k) || []), ...(obrat ? [k] : [])]), ...(uv ? [k] : [])]) { const e = s >> 1, v = s ^ 1; if (volne && O.has(e)) continue; const w = d + (s === k ? 0 : (s === k ? 100 : net.edges[e].len); if (!(D.get(v) <= w)) { D.set(v, w); od.set(v, k); Q.push(v); } } } return null; };
  const o = naj(0) ? 0 : 1 /* do areálu sa ide len so zmenou smeru */, u = naj(0) ? 0 : 1 /* k miestu sa ide cez úvrať */, a = naj(0, o, u), b = naj(1, o, u), st = a ? a.C.filter((e) => O.has(e)) : [], ok = !O.has(A.e) && a && b && !st.length; if (!ok) zle++;
  console.log(ok ? 'ok ' : 'ZLE', n, A.name, a ? Math.round(a.d) + ' m na trať, hrany ' + [...new Set(a.C)].filter((e) => !T.has(e)) : 'cesta sa nenašla', st.length ? 'stojí na ' + st + (b ? ', obchádzka ' + Math.round(b.d) : ', bez obchádzky') : '');
}
process.exit(zle ? 1 : 0);
