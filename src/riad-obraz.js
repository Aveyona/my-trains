// Jednoduchý obraz živej kamery na pulte: len koľaje, terén, vlaky, stanica a najbližšie budovy. Bez trávy, ľudí, áut, zvierat, tieňov, odrazov a stromov.
// Beží namiesto celej hry: krok() posunie len to, čo je v obraze, dostav() po malých kúskoch dokreslí okolie, kresli() nakreslí jednu snímku.
export const DOHLAD = 500; // metrov
const MS = 5, MS_PRVE = 9, NAJ_TVAR = 700; // koľko ms smie v jednej snímke trvať stavanie okolia, kým je obraz hotový a pred ním; zložitejšie drobnosti (trojuholníky jednej) sa nekreslia

export class LahkyObraz {
  /** h = časti hry z main.js */
  constructor(h) { this.h = h; this.zap = false; }
  zapni() { const { land, world, trees } = this.h; this.zap = true; land.range = DOHLAD; world.range = DOHLAD; trees.last = null; land.lahky = MS_PRVE; world.lahky = 1; }
  vypni() { this.zap = false; this.h.land.lahky = this.h.world.lahky = 0; }
  /** okolie: raz stanica, raz terén, nikdy oboje v jednej snímke */
  dostav(dt, hotovo) {
    const h = this.h, { land, world, center, cam } = h; if (!h.S.ready) return; this.par = !this.par; if (this.par && (hotovo || !(this.tri = !this.tri))) { world.update(center, 1, 1); h.spajTrat.update(cam.position, dt); return; }
    land.pocka = false; land.fast = land.stoji = false; land.lahky = hotovo ? MS : MS_PRVE; land.update(cam.position, center, h.sky, dt);
  }
  krok(dt) {
    const h = this.h, { S, online, ai } = h; if (!S.ready) { online.update(dt); return; } S.t += dt; if (S.run && S.sleduj) online.sledujKrok(dt); online.update(dt);
    h.pose(); h.camera(); h.kameraZ(dt); h.sky.u.t.value += dt; ai.volno = false; ai.zap = true; ai.update(dt, h.graf(), S.sleduj === 'gvd' ? online.zabrate().add(S.gvd) : online.zabrate(), online.telesa());
    h.navest.update(performance.now(), [], ai.O || [], false, h.sky.night, h.cam.position); h.vlak.update(0, h.cam, h.sky.night, null); if ((this.tO = (this.tO || 0) + dt) > 0.5) { this.tO = 0; h.okolie.update(h.center); } h.pocasie(dt);
  }
  /** čo sa kreslí; všetko ostatné sa na túto snímku skryje */
  treba() {
    const h = this.h, { land, world, spajTrat, sky, ai, online, vlak, loco, S, cam } = h, V = new Set([sky.dome]), x = cam.position.x, z = cam.position.z, pridaj = (L, V1) => { V.add(L.body); V.add(L.head); for (const b of L.bogies) V.add(b); for (const w of V1.voz) { V.add(w.G); for (const b of w.B) V.add(b); } };
    for (const g of world.loaded.values()) V.add(g); for (const c of land.ch.values()) V.add(c.G); for (const q of spajTrat.H.values()) { const g = q.mesh.geometry; if ((g.index ? g.index.count : g.attributes.position.count) < NAJ_TVAR * 3) V.add(q.mesh); } for (const o of h.okolie.d.values()) if (o.G) V.add(o.G); for (const o of h.navest.pool || []) V.add(o.G || o);
    const pri = (b) => Math.hypot(b.position.x - x, b.position.z - z) < DOHLAD + 100; for (const g of ai.V.values()) if (g.ok && pri(g.L.body)) pridaj(g.L, g.V); for (const g of online.duchovia.values()) if (g.L.body.visible && pri(g.L.body)) pridaj(g.L, g.V); if (S.sleduj) pridaj(loco(), vlak); return V;
  }
  kresli(hra) {
    const h = this.h, { scene, renderer, sky } = h, V = this.treba(), X = [], von = (o) => { if (o && o.visible) { o.visible = false; X.push(o); } }; const MOJ = h.S.pohlad ? new Set([h.loco().body, ...h.loco().bogies, ...h.vlak.voz.flatMap((v) => [v.G, ...v.B])]) : null; /* vlastný vlak skrýva main.js */ for (const o of scene.children) if (!o.isLight && !o.kusy && !V.has(o)) { if (MOJ && MOJ.has(o)) o.visible = false; else von(o); } for (const c of h.land.ch.values()) { von(c.imp); von(c.ihG); }
    const f = scene.fog, T = sky.tiene, s = T.sila, d = renderer.dosah, a = renderer.shadowMap.autoUpdate, b = scene.onBeforeRender; /* pred hmlou má prednosť, aby bolo stanicu vidno */ scene.onBeforeRender = () => { f.near = Math.max(f.near, -1.73 / 4000); f.far = Math.floor(f.far); }; T.sila = 0; renderer.dosah = DOHLAD; renderer.shadowMap.autoUpdate = false;
    try { hra(); } finally { for (const o of X) o.visible = true; T.sila = s; renderer.dosah = d; renderer.shadowMap.autoUpdate = a; scene.onBeforeRender = b; }
  }
}
