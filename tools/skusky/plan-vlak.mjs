// Kroky pre plan.mjs: výpravca pošle automatický vlak po inej koľaji a vlak v krajine po nej naozaj prejde.
// CHROME=… KROKY=tools/skusky/plan-vlak.mjs node tools/skusky/plan.mjs "Liptovský Mikuláš" 07:33:00
export default async (g, snim, chyba) => {
  const v = await g.evaluate(async () => {
    const { VlakyNaTrati } = await import('/server/premavka/vlaky.mjs'), M = MYTN, O = M.online, P = O.plan, G = O.graf, st = P.st; await M.goTo(st, true); await M.net.load(M.center.x, M.center.z, 9000, () => 0); G.krok(Date.now()); const V = new VlakyNaTrati(G, M.ai.trate); K.h.vlaky = () => V; const s = O.h.spojenie(); O.h.spojenie = () => ({ ...s, posledne: { ver: '1.10.0' } });
    const toast = O.h.toast; O.h.toast = () => 0; P.vC = null; P.vlaky(); let naj = null; for (const min of [300, 60]) for (const v of P.AV) for (const k of P.D.K) { const f = k.P.find(Boolean); if (naj || !v.q || !f || Math.abs(f[1]) > 40) continue; P.vC = null; P.vl = v.T.id; P.nav = null; P.kolajVlaku(k.e); if (!P.nav || P.nav.zle || P.nav.r.La < min) continue; const popis = P.nav.popis; P.postav(); if (O.kol.obch.mam.get(v.T.id)) naj = { T: v.T, popis }; } O.h.toast = toast; if (!naj) return null; P.vl = naj.T.id; P.vC = null; P.lista(); P.kresli();
    // jazda: poloha vlaku každé 2 sekundy, kým neprejde
    const T = naj.T, r = O.kol.obch.mam.get(T.id), nove = new Set(r.nove.map((q) => q[0])), stare = new Set(r.povodne.map((q) => q[0])), vid = new Set(), zle = new Set(), F = { len: 180, L: 170, loko: { len: 17, bogie: 4 } }; M.ai.server = O.kol.obch; let skok = 0, pr = null, n = 0; const t0 = Date.now();
    for (let t = t0; t < t0 + 9e5; t += 2000) { const p = G.poloha(T, t); if (!p) break; const d = M.ai.hlas(T, p, F); if (!d) { if (vid.size) break; continue; } n++; if (nove.has(d.e)) vid.add(d.e); if (stare.has(d.e)) zle.add(d.e); const u = M.net.at(d.e, d.s); if (pr) { const m = Math.hypot(u.x - pr.x, u.z - pr.z); if (m > skok) skok = m; } pr = { x: u.x, z: u.z }; }
    return { popis: naj.popis, nove: nove.size, vid: vid.size, zle: zle.size, skok: Math.round(skok), n };
  });
  chyba(!!v, 'niektorému vlaku sa dá zmeniť koľaj'); if (v) { console.log(JSON.stringify(v)); chyba(v.vid > 0 && !v.zle, `vlak prešiel po novej koľaji (${v.popis})`); chyba(v.skok < 120, 'bez skoku v polohe, najviac ' + v.skok + ' m za 2 s'); } await snim('vlak');
};
