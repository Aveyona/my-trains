// My Trains: simulátor rušňovodiča. Trať z OpenStreetMap, zatiaľ na holej lúke.
import './platno.js';
import { ROT } from './brzda.js';
import { KAT_RUSNE, katRusna, moznosti, prepinac, skupiny, jeMuv, jeVozen, zaMotorom, smieTahat, pushPull } from './kategorie.js';
import { polozDiel, polozModul, posunDielu, prejdi, dielSek } from './dvojica.js';
import * as THREE from 'three';
import { Net } from './net.js';
import { Sky } from './sky.js';
import { Grafikon, druhMisie } from './grafikon.js';
import { AiVlaky, TUK } from './ai.js';
import { Stierace } from './stierace.js';
import { rozmery, lista, skrina } from './modely/rusne/stierac.js';
import { halo, svetla } from './svetla.js';
import { teplo } from './kraj.js';
import { Dotyk } from './dotyk.js';
import { Prvky, VYCH } from './prvky.js';
import { Pristroje } from './pristroje.js';
import { Poruchy } from './poruchy.js';
import { Zrkadla, sirkaR } from './zrkadla.js';
import { VoVlaku } from './vovlaku.js';
import { posad } from './vodic.js';
import { Peso } from './peso.js';
import { Dvere } from './dvere.js';
import { DvereOnline } from './dvere-online.js';
import { NaPlosine } from './plosina-ludia.js';
import { obsad } from './modely/vagony/ludia.js';
import { Mapa } from './mapa.js';
import { Navestidla } from './navestidla.js';
import { vykolaj, vina, verdiktText, TRVA, kolajePri, usekyMiest } from './havarie.js';
import { Odprac } from './odprac.js';
import { Pocasie, ROKY, TYPY } from './pocasie.js';
import { POC } from './rocne.js';
import { postavCestu, mimoSlepej } from './cestovny.js';
import { setRok } from './paint.js';
import { detailTex, Grass, Trees, GROUND_Y } from './nature.js';
import { Land } from './land.js';
import { World, odBudovy } from './world.js';
import { RUSNE, najdiRusen } from './modely/rusne/index.js';
import { Diesel } from './diesel.js';
import { Vysielacka } from './vysielacka.js';
import { Rozhlas } from './rozhlas.js';
import { Ruch } from './ruch.js';
import { Blizko } from './blizko.js';
import { Technika } from './technika.js';
import { Klik } from './klik.js';
import { Vozne } from './vozne.js';
import { Miesta } from './miesta.js';
import { znelka } from './znelky.js';
import { Premavka } from './premavka.js';
import { Okolie } from './okolie.js';
import { Parkovanie } from './parkovanie.js';
import { Zvierata } from './zvierata.js';
import { Zverinec } from './zver.js';
import { PriDomoch } from './pri-domoch.js';
import { HlasyZvierat } from './hlasy-zvierat.js';
import { HlasyLudi } from './hlasy-ludi.js';
import { Posunovaci } from './posunovaci.js';
import { Cestujuci } from './cestujuci.js';
import { Vypravca } from './vypravca.js';
import { Upravy, obnov } from './upravy.js';
import { kabina951 } from './modely/rusne/rad671.js';
import { Vlak, PODLAHA, obnovVozen } from './vlak.js';
import { profilHtml } from './misie.js';
import { prihlasovanie } from './prihlas.js';
import { Online, prestav, retaz } from './online.js';
import { SUPRAVY as ZAKLAD, SUPRAVY_SERVIS, SUPRAVY_MUV, VAGONY } from './modely/vagony/index.js';
import { Sound, ZVUKY } from './sound.js';
import { Depo } from './depo.js';
import { Opravy } from './opravy.js';
import { Tocne } from './tocne.js';
import { NasypkyMiesta } from './nasypky-miesta.js';
import { Spriahlo } from './spriahlo.js';
import { Napatie, NAP, systemy, moze, slovom, vozidloVlaku } from './napatie.js';
import { drotySvetlo } from './drot.js';
import { Spojenie } from './spojenie.js';
import { Udalosti } from './udalosti.js';
import { Zasah } from './zasah.js';
import { Nehody } from './nehody.js';
import { Zivot } from './zivot.js';
import { EXPOZICIA } from './tonovanie.js';
import { lenivo, nehotove } from './lenive.js';
import { kartaGrafiky, navodAkceleracia } from './karta-grafiky.js';
import { Zrazky } from './zrazky.js';
import { ZverTrat } from './zver-trat.js';
import { Casnik } from './casnik.js';
import { Zima } from './zima.js';
import { PodVlakom } from './podvlakom.js';
import { LesPraca } from './les-praca.js';
import { Vrtulnik } from './vrtulnik.js';
import { Poskodenie } from './poskodenie.js';
import { Leto } from './leto.js';
import { Zapas } from './zapas.js';
import { Cvicenie } from './cvicenie.js';
import { Dedina } from './dedina.js';
import { Dvory } from './dvory.js';
import { ArealZivot } from './areal-zivot.js';
import { ZimaRano } from './zima-rano.js';
import { Expedicia } from './expedicia.js';
import { Krdel } from './krdel.js';
import { Oslava } from './oslava.js';
import { Dazd } from './dazd.js';
import { Stavba } from './stavba.js';
import { Noc } from './noc.js';
import { Trh } from './trh.js';
import { PriVode } from './pri-vode.js';
import { Pochodzkar } from './pochodzkar.js';
import { CataTrat } from './cata-trat.js';
import { ZivotDepa } from './zivot-depa.js';
import { Reakcie } from './reakcie.js';
import { Zanedbane } from './zanedbane.js';
import { Mechanici, praceNa } from './mechanici.js';
import { NaPoli, strojePole } from './na-poli.js';
import { Fotografi, Vozickar, PesVoVozni } from './spolucest.js';
import { Revizor } from './revizor.js';
import { Stojaci, spicka } from './stojaci.js';
import { Striedanie } from './striedanie.js';
import { Jazda } from './jazda.js';
import { Nasledky } from './nasledky.js';
import { Hodnotenie } from './hodnotenie.js';
import { efekty } from './efekty.js';
import { Karta } from './karta.js';
import { Hlasenie } from './hlasenie.js';
import { Cesta } from './cesta.js';
import { Start } from './start.js';
import { nafarbi, prekresliRusne } from './farby.js';
import { vsetky } from './upravy-modelov.js';
import { Klavesy } from './klavesy.js';
import { BalikTrate } from './baliky.js';
import { Hladanie, HladacMapy, fold, kmt } from './hladanie.js';
import { Nacitanie } from './nacitanie.js';
import { nastavMisie } from './misie-moje.js';
import { menuHtml, klavHtml, Menu, cela, supMoznosti } from './menu.js';
import { instalacia } from './instalacia.js';
import { Spolocne } from './spolocne.js';
import { Upozornenia } from './upozornenia.js';
import { Zaznam } from './zaznam.js';
import { Telefon, bezKlaves } from './telefon.js';
import { nastavOpotrebenie, opotrebenie, specHraca, rozloz, nastavZdroj, nastavVzhlad, priZmene, obnov as obnovVzhlad } from './moje.js';
import { Posun } from './posun.js';

const CFG = window.MYTN_CONFIG || {}, app = document.getElementById('mytn-app'), touch = matchMedia('(pointer:coarse)').matches;
const store = { get(k, d) { try { const v = JSON.parse(localStorage.getItem('mytn_' + k)); return v === null ? d : v; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('mytn_' + k, JSON.stringify(v)); } catch (e) { /* súkromné okno */ } } };
const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h !== undefined) e.innerHTML = h; return e; };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const QUAL = {
  low: { name: 'Nízka', pr: 1, grass: 0, gr: 2, range: 800, tn: 45, td: 0.45, dens: 0.55, cars: 35, ai: 2, ah: 1400, aa: false },
  mid: { name: 'Stredná', pr: 1.25, grass: 5, gr: 2, range: 1300, tn: 110, td: 0.7, dens: 0.9, cars: 70, ai: 3, ah: 2200, aa: true },
  high: { name: 'Vysoká', pr: 2, grass: 10, gr: 3, range: 1900, tn: 180, td: 0.85, dens: 1.15, cars: 115, ai: 6, ah: 3000, aa: true },
  full: { name: 'Plné', pr: 2, grass: 12, gr: 3, range: 2600, tn: 185, td: 1, dens: 1.25, cars: 150, ai: 8, ah: 4200, aa: true },
};
nastavMisie(CFG.misie); vsetky(CFG.modely); // úpravy modelov od správcu, musia byť pred prvým postavením modelov
/** súpravy zostavené v administrácii majú prednosť pred predvolenými */
const SUPRAVY = (Array.isArray(CFG.supravy) ? CFG.supravy : ZAKLAD).map((s) => ({ ...s, voz: s.voz.filter((v) => VAGONY[v] && !VAGONY[v].udrzba) })); if (!SUPRAVY.length) SUPRAVY.push(...ZAKLAD); if (!SUPRAVY.some((s) => s.voz.some((v) => VAGONY[v].servis))) SUPRAVY.push(...SUPRAVY_MUV, ...SUPRAVY_SERVIS); if (!SUPRAVY.some((s) => !s.voz.length)) SUPRAVY.push({ id: 'sam', nazov: 'Len rušeň, bez vozňov', voz: [] });
const HOURS = [['teraz', 'Teraz'], [7, 'Ráno'], [13, 'Poludnie'], [20.1, 'Večer'], [0, 'Noc']];

const nac = new Nacitanie(); { let n = 0; addEventListener('error', (e) => { if (nac.on && e.message && ++n === 40) nac.sprava('<b>Pri spúšťaní nastala chyba</b>Skús obnoviť stránku. Ak to nepomôže, pošli nám túto správu.<i>' + esc(e.message + (CFG.karta ? ' · ' + CFG.karta : '')) + '</i>', [['Obnoviť stránku', () => location.reload()]]); }); } /* chyba, ktorá sa opakuje v každej snímke, by inak nechala načítanie ticho visieť */ nac.stav(0.28, 'Načítavam koľaje a stanice…'); if (CFG.test) nac.zavri();
const napP = CFG.napatie ? fetch(CFG.napatie).then((r) => r.json()).then((d) => new Napatie(d)).catch(() => null) : Promise.resolve(null);
fetch(CFG.track + 'index.json' + (CFG.trackVer || '')).then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).then(async (d) => { const n = await napP; nac.stav(0.38, 'Skladám rušeň a vozne…'); await nac.dych();
  const G = CFG.test || navigator.webdriver ? null : kartaGrafiky(); CFG.karta = G ? G.meno : ''; if (G && G.soft) await new Promise((r) => nac.sprava(`<b>Prehliadač nepoužíva grafickú kartu</b>Kreslí len procesorom, hra by bola veľmi pomalá alebo by sa nespustila. ${navodAkceleracia()}`, [['Skúsiť aj tak', () => { CFG.soft = 1; nac.bezSpravy(); r(); }]]));
  start(d, n); }).catch((e) => { nac.zavri(); app.innerHTML = '<div class="mt-load"><b>My Trains</b><span>Hru sa nepodarilo spustiť: ' + esc(e.message) + '. Skús obnoviť stránku.</span></div>'; });

function start(data, napD) {
  let qn = CFG.soft ? 'low' : store.get('detaily', touch ? 'low' : 'full'); if (!QUAL[qn]) qn = 'full';
  let Q = QUAL[qn]; const vlast = Object.assign({ on: 0, d: Q.range, s: Math.round(Q.dens * 100) }, store.get('vlastne', {}));
  let renderer; const cv = el('canvas', 'mt-cv');
  try { renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: Q.aa, powerPreference: 'high-performance' }); } catch (e) { throw new Error('prehliadač nemá zapnutú 3D grafiku (WebGL)'); }
  renderer.debug.checkShaderErrors = !!CFG.test; /* kontrola by na každý program čakala */ renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = EXPOZICIA; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.autoClear = false;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(62, 1, 0.5, 60000), cabCam = new THREE.PerspectiveCamera(62, 1, 0.03, 20);
  const net = new Net(data, CFG.track, CFG.trackVer); net.nap = napD || null; const sky = new Sky(renderer, scene), world = new World(scene, net), blocked = world.blocked.bind(world);
  const land = new Land(scene, net, world, detailTex()), trees = land.trees = new Trees(renderer, scene), grass = new Grass(scene, net, blocked, land), okolie = new Okolie(scene, net, land), snd = new Sound(), cars = new Premavka(scene, net, world, land, snd), cestujuci = new Cestujuci(scene, world, net), povel = (id, co, zast) => { if (id !== 'ja') return; if (co === 'pisk') { snd.pistala(); setTimeout(() => snd.pistala(), 1050); } else if (co === 'dvere') { snd.dvere(0, 0.8); toast('<b>Sprievodca</b> nastúpil, dvere sú zatvorené. Odchod!', 'ok'); } }, sprv = new Vypravca(scene, cestujuci, world, net, povel), vypravca = new Vypravca(scene, cestujuci, world, net, povel, sprv);
land.baliky(renderer); // krajina sa kreslí v balíkoch
  cars.posun = () => (spojenie ? spojenie.posun : 0); okolie.cas = () => cars.plan.cas(); okolie.cesty = cars; cestujuci.okolie = okolie; cestujuci.chodci.cars = cars; cars.vzhlad = (h) => cestujuci.vzhlad(h); const parkovanie = new Parkovanie({ cars, okolie, ces: cestujuci, land, net, bicykle: () => cestujuci.bicykle(sky.hour ?? 12).concat(cestujuci.chodci.bicykle()) }), zvierata = new Zvierata(scene, net, land); zvierata.cas = () => cars.plan.cas(); const zver = new Zverinec({ scene, net, world, land, plan: cars.plan, ces: cestujuci, kravy: () => zvierata.L, pole: (x, z) => zvierata.pole(x, z), rok: () => pocasie.rok(), hod: () => sky.hour ?? 12 }); const priDomoch = new PriDomoch({ scene, net, land, world, ces: cestujuci, plan: cars.plan, hod: () => sky.hour ?? 12 }); const osobnyDo = (i) => { const n = Date.now(); return graf.odchody(i, n - 15000, n + 1800000).find((q) => ['osobak', 'rychlik', 'ic', 'nocny'].includes(druhMisie(q.T))); };
  /** osobné vlaky, ktoré v stanici i stoja alebo do nej o chvíľu prídu: [{ k, E }], k = koľko ľudí ich čaká, E = hrany ich koľaje. Rozhoduje skutočný vlak v krajine, nie cestovný poriadok: meškajúci, zrušený ani prechádzajúci vlak na perón nikoho nevyláka */
  const PRED = 150, blizi = new Map(), osobne = (i) => {
    const now = performance.now(), m = blizi.get(i); if (m && m.gen === net.gen && now - m.t < 1500) return m.V; const V = [], s = net.stations[i], st = m && m.gen === net.gen ? m : { D: new Map() }, dl = (p) => Math.hypot(p.x - s.x, p.z - s.z);
    if (moj(i, m && m.moj)) { const E = new Set(); for (const p of vlak.P) E.add(p.e); for (const p of I.path || []) if (p.d0 < 6000) E.add(p.e); V.push({ id: 'h' + (online ? online.cfg.id : 0), k: 1.2, E, moj: 1 }); }
    if (graf && ai.trate) for (const [id, g] of ai.V) { const T = g.T; if (!g.ok || g.vrak || !T || !g.V.vezie || cestujuci.obsluzeny(id, i, g.V)) continue; const k = T.Z.findIndex((z) => z.st === i); if (k < 0 || k === T.Z.length - 1) continue; const C = graf.casySkut(T)[k], n = Date.now() - (ai.off.get(id) || 0), za = (C.pr - n) / 1000; if (n > C.od + 5000 || za > PRED) continue; const E = new Set(), R = ai.trate.t[T.id % 10000] || []; for (const j of [R[k - 1], R[k]]) { const u = j === undefined ? null : ai.trate.u[j]; if (u) for (let q = 2; q < u.length; q += 2) E.add(u[q] >> 1); } V.push({ id: String(id), k: za < 90 ? 1.2 : 0.7, E }); }
    if (online) for (const [id, g] of online.duchovia) { if (!g.V || !g.V.H || !g.V.vezie || !g.L.body.visible || cestujuci.obsluzeny('h' + id, i, g.V)) continue; const d = dl(g.L.body.position), p = st.D.get(id), v = p ? (p[0] - d) / Math.max(0.5, (now - p[1]) / 1000) : 0; st.D.set(id, [d, now]); if (d < 250 ? v > -1 : v > 2 && d < 2500 && d / v < PRED) V.push({ id: 'h' + id, k: 1, E: new Set((g.V.P || []).map((q) => q.e)) }); }
    blizi.set(i, { ...st, t: now, gen: net.gen, V, moj: V.some((q) => q.moj) }); return V;
  };
  /** ide do stanice i hráč s osobným vlakom, alebo tam stojí? Po odchode už nie. bol = minule áno: krátke zastavenie pred stanicou ľudí nepošle preč */
  const moj = (i, bol) => {
    if (!S.run || S.sleduj || S.havaria || !vlak.vezie || cestujuci.obsluzeny('ja', i, vlak)) return false; const c = S.online && online && online.cp; if (c && c.body && !c.body.some((b, k) => k >= c.i - 1 && b.st === i && b.zast)) return false; const v = Math.abs(S.v); if (S.stopped === i && v < 0.3) return true;
    for (const p of I.path || []) for (const o of net.onEdge.get(p.e) || []) if (o.st === i) { const d = p.d0 + (o.s - p.from) * p.sign; if (d > -40 && d < 2500 && (bol || (v > 1 && d / v < PRED))) return true; } return false;
  };
  cestujuci.ja = () => (online ? online.cfg.id : 0); cestujuci.vlakKl = (i) => osobne(i).map((q) => q.id).sort()[0] || '';
  cestujuci.vlakDo = (i) => osobne(i).reduce((a, q) => Math.max(a, q.k), 0);
  /** nástupištia pri koľaji týchto vlakov */
  cestujuci.nastupistia = (i, vs) => {
    const E = new Set(osobne(i).flatMap((q) => [...q.E])); if (!E.size) return null;
    return vs.filter((p) => { for (const r of [p.rows[p.rows.length >> 2], p.rows[p.rows.length >> 1], p.rows[p.rows.length * 3 >> 2]]) for (const q of [0, 2]) if (net.around(r[q], r[q + 1], 3).some((s) => E.has(s[0]) && net.constructor.segDist(s, r[q], r[q + 1]) < 2.6)) return true; return false; });
  };
  const MU = CFG.mapa || {}, upravy = world.up = land.up = new Upravy(net, MU.stv, MU.url); // úpravy z map editora
  const pocasie = new Pocasie(scene, sky, CFG.pocasie); Object.assign(pocasie.volba, store.get('pocasie', {}));
  nastavZdroj(CFG.vzhladUrl); const vPonuke = RUSNE.filter((r) => !r.udrzba), RUS = vPonuke.length ? vPonuke : [...RUSNE];
  /** kúpené vozidlá hráča pridá do zoznamu rušňov a súprav */
  const vlozMoje = () => { const G = CFG.hrac && CFG.hrac.garaz; for (const P of [RUS, SUPRAVY]) for (let i = P.length - 1; i >= 0; i--) if (P[i].moj) P.splice(i, 1); if (!G) return; for (const v of G.vozidla) if (v.rusen) { const m = najdiRusen(v.kod); if (m) RUS.push(m); } const V = new Set(G.vozidla.map((v) => v.kod)); SUPRAVY.push(...G.supravy.map((q) => ({ ...q, moj: 1, voz: q.voz.filter((k) => V.has(k) && VAGONY[k]) }))); };
  /** stav vlastných aj požičaných vozidiel zo servera */
  const stavVozidiel = (G) => { for (const v of [...G.vozidla, ...(G.pozicane || [])]) nastavOpotrebenie(v.kod, v.op); for (const k of stavVozidiel.poz || []) if (!(G.pozicane || []).some((v) => v.kod === k)) nastavOpotrebenie(k); stavVozidiel.poz = (G.pozicane || []).map((v) => v.kod); };
  if (CFG.hrac && CFG.hrac.garaz) { stavVozidiel(CFG.hrac.garaz); for (const v of CFG.hrac.garaz.vozidla) nastavVzhlad(v.kod, v.d); } vlozMoje(); let model = RUS.find((r) => r.id === store.get('rusen', '')) || RUS[0], SPEC = specHraca(model), loco = model.exterier(), cab = model.interier();
  let stier = new Stierace(cab), mojeHalo = halo(loco, false);
  /** skorší náter hráča, dostane ho pri kúpe rušňa */
  const mojeFarby = (CFG.hrac && CFG.hrac.farby) || {}, naterLoko = () => nafarbi(loco, model, null); naterLoko(); // požičaný rušeň má pôvodné farby, vlastný si ich nesie so sebou
  scene.add(loco.body, loco.head, ...loco.bogies);
  const BEZ = []; // motorový vozeň ide bez vozňov, aj keď je v menu vybraná súprava
  const vlak = new Vlak(scene, net); vlak.zvuk = (o, v) => snd.dvere(o, v); let sup = SUPRAVY.find((q) => q.id === store.get('supr', '')) || SUPRAVY[0];
  const ai = new AiVlaky({ net, scene, S: null, vlak, I: null, center: null, cam, spec: () => SPEC, lokoNova: (f, id) => lokoNova(f, id), polozLoko: (...a) => polozLoko(...a) }, druhMisie);
  const navest = new Navestidla(scene, net, world);
  const pools = [0, 1, 2, 3, 4].map(() => { const l = new THREE.PointLight(0xffd9a0, 0, 26, 1.3); scene.add(l); return l; }); // najbližšie lampy na nástupišti 
  const radio = new Vysielacka(app, snd, () => ({ vlak: (online && online.cp && online.cp.cislo) || (model.cislo || '350 001').replace(/-\d$/, ''), stanica: (net.stations[S.stopped >= 0 ? S.stopped : I.st ? I.st.i : sel.st] || {}).name || '' }));

  // ------------------------------------------------------------ stav
  const S = { run: false, v: 0, power: 0, tract: 0, brake: 0, cyl: 0, emerg: false, hv: true, rev: 1, light: 1, view: 0, flip: 1, dist: 0, hour: 13, t: 0, front: null, rear: null, blockedMsg: 0, ended: false, stopped: -1, over: 0, ws: null };
  snd.vol = store.get('vol', 0.7); { const z = store.get('zvuky', {}); if (z.rych === undefined && z.upoz !== undefined) z.rych = z.upoz; Object.assign(snd.sk, z); }

  let graf = null, spojenie = null; const grafP = CFG.grafikon ? fetch(CFG.grafikon).then((r) => r.json()).then((d) => { graf = new Grafikon(d); graf.bezMim = CFG.mimoriadne === 0; return graf; }).catch(() => null) : Promise.resolve(null);
  let online = null; // hra s ostatnými, len pre prihlásených
  const addNet = (edges, d) => { land.add(world.add(edges, d)); };
  let loading = 0, krajina0 = 0, krajinaM = 0, snimok = 0, skusT = 0, zostava = 0;
  /** obrazovka načítania: true = snímka sa ešte nekreslí. Zmizne, keď je okolie vlaku hotové, najneskôr po 25 s */
  const nacitavam = () => {
    if (doDepa) return true; if (!nac.on) return false; if (!S.ready || !land.t) { if (performance.now() - nac.od > 60000) { nac.zavri(); toast('Načítanie trvá príliš dlho, skontroluj internet a obnov stránku.', 'bad'); } return true; } const zb = world.update(center, 3), m = land.miss || 0, cas = performance.now() - krajina0; krajinaM = Math.max(krajinaM, m, 1); const ciel = Math.min(Q.range - 60, S.run ? 700 : 1100), blizko = land.pokial === undefined ? 0 : land.pokial, h = Math.max(1 - m / krajinaM, Math.min(1, blizko / ciel));
    nac.stav(0.64 + 0.32 * h, h < 0.45 ? 'Vyťahujem kopce a rieky z mapy…' : h < 0.8 ? 'Sadím stromy a staviam domy…' : 'Dolaďujem okolie trate…'); const hotovo = (blizko >= ciel || (m === 0 && cas > 500)) && zb < 4; if (!hotovo && cas < 25000 && !(S.run && Math.abs(S.v) > 1 && cas > 6000)) { snimok = 0; const t = performance.now(); if (t - skusT < 700) return true; skusT = t; return false; } /* pod obrazovkou načítania sa občas nakreslí, aby karta začala pripravovať programy hneď */
    if (snimok > 1 && cas < 45000 && !(S.run && Math.abs(S.v) > 1 && cas > 6000)) { const P = renderer.info.programs, c = nehotove(renderer); if (c || zostava) { nac.stav(0.96 + 0.03 * (1 - c / P.length), 'Pripravujem grafiku, zostáva ' + Math.max(1, c) + '…'); snimok = 2; const t = performance.now(); if (t - skusT < 120) return true; skusT = t; return false; } }
    if (snimok++ < 3) { nac.stav(0.98, 'Zapínam svetlá…'); return false; } nac.stav(1, 'Odchod!'); nac.zavri(); return false;
  };
  /** pripraví okolie stanice: koľaje okolo a nový počiatok súradníc */
  async function goTo(si, east) {
    const my = ++loading, st = net.stations[si]; S.ready = false; app.classList.add('mt-wait'); land.pokial = 0; nac.stav(0.5, 'Staviam stanicu ' + st.name + '…'); net.setOrigin(st); world.reset(); grass.clear(); ai.reset(); navest.reset(); cars.reset(); parkovanie.reset(); zvierata.reset(); zver.reset(); priDomoch.reset(); okolie.reset(); cestujuci.reset(); vypravca.reset(); sprv.reset();
    const upr = upravy.load(net.X(st.lon), net.Z(st.lat), 14000);
    let first = true; const add = (e, d) => { if (first) { first = false; land.origin(net.raw); } addNet(e, d); };
    await Promise.all([net.load(0, 0, 4500, add), Promise.race([upr, new Promise((r) => setTimeout(r, 4000))]), Promise.race([okolie.near(CFG.okolia || {}, 0, 0, 14000), new Promise((r) => setTimeout(r, 3000))])]); if (my !== loading) return;
    if (!st.on.length) { nac.zavri(); app.classList.remove('mt-wait'); toast('Koľaje tejto stanice sa nepodarilo načítať, skús to znova.', 'bad'); return; }
    nac.stav(0.6, 'Pristavujem vlak k nástupišťu…'); if (nac.on) await nac.dych(); if (my !== loading) return; place(si, east); S.ready = true; krajina0 = performance.now(); krajinaM = 0; pripravGpu(); app.classList.remove('mt-wait'); await net.load(0, 0, 13000, add); if (my === loading) dirs();
  }
  function pick2(si, east) {
    const st = net.stations[si]; let c = st.on; const top = Math.max(...c.map((o) => net.edges[o.e].main)); c = c.filter((o) => net.edges[o.e].main === top);
    const sgn = east ? 1 : -1; let best = null, sysR = systemy(model), podTrol = (o) => (sysR ? sysR.includes(net.edges[o.e].nap) : net.edges[o.e].el), e0 = c.some(podTrol);
    for (const o of c) { if (e0 && !podTrol(o)) continue; const p = net.at(o.e, o.s), d = (Math.abs(p.tx) > 0.15 ? p.tx : -p.tz) * sgn > 0 ? 1 : -1, fx = p.tx * d, fz = p.tz * d, lat = (p.x - st.x) * -fz + (p.z - st.z) * fx; if (!best || lat > best.lat) best = { lat, e: o.e, s: o.s, d }; }
    return best;
  }
  /** názvy smerov v menu podľa najbližšej stanice na oboch stranách */
  function dirs() {
    [false, true].forEach((east) => { const b = pick2(sel.st, east); let name = '', alt = ''; if (b) for (const p of net.ahead(b, 1, 30000)) { for (const o of net.onEdge.get(p.e) || []) if (o.st !== sel.st && (o.s - p.from) * p.sign > 0) { if (!net.stations[o.st].halt) name = name || net.stations[o.st].name; else alt = alt || net.stations[o.st].name; } if (name) break; }
      const e = M('east').querySelector(`[data-v="${east ? 1 : 0}"]`), t = name || alt || (east ? 'východ' : 'západ'); e.textContent = east ? t + ' ►' : '◄ ' + t; });
  }
  /** polohy podvozkov rušňa z pohľadu rušňovodiča */
  /** polovica rušňa, v ktorej je hráč; pri obyčajnom rušni je to celý rušeň */
  /** riadenie z vozňa 951 na konci vlaku: S.rv = 1, rušeň tlačí. Vie to len rušeň s výstrojom push-pull (263 a 381) */
  const rvG = new THREE.Group(); /* reflektor riadiaceho vozňa, samostatne, lebo vozeň sa v pohľade z kabíny skrýva */
  let cabL = null, stierL = null, cabR = null, stierR = null;
  const mozeRv = () => !!vlak.riadiaci && pushPull(model.zaklad || model.id), vedie = () => (S.rv && vlak.riadiaci ? vlak.riadiaci.G : loco.body);
  function setRv(on) {
    if (!!S.rv === !!on) return; const s = loco.spots[1], G = on ? rvG : loco.head; scene.add(rvG);
    if (on) { cabR = cabR || kabina951(); stierR = stierR || new Stierace(cabR, '671'); cabL = cab; stierL = stier; cab = cabR; stier = stierR; S.flip = -1; if (s) s.userData.z = s.position.z; } else { cab = cabL; stier = stierL; S.flip = 1; S.sit = S.sit >= 0 || !vlak.car ? 0 : S.sit; }
    S.rv = on ? 1 : 0; if (s) { s.position.z = on ? 13.4 : s.userData.z; G.add(s, s.target); } if (prv.obnov) prv.obnov(); locs();
  }
  const diel = () => (S.rv ? vedie() : cab.sek > 1 ? dielSek(loco, cab.sek).body : cab.dvojity && cab.sek !== (S.flip > 0 ? 0 : 1) ? loco.par.body : loco.body);
  function locs() { if (S.rv) { const w = vlak.riadiaci; if (!w) return setRv(0); const D = SPEC.bogie + w.D, a = vlak.at(D + w.z.bogie), b = vlak.at(D - w.z.bogie); a.d *= -1; b.d *= -1; S.front = a; S.rear = b; return; } const g = S.flip > 0 ? 0 : posunDielu(SPEC), a = vlak.at(g), b = vlak.at(g + 2 * SPEC.bogie); if (S.flip > 0) { S.front = a; S.rear = b; } else { a.d *= -1; b.d *= -1; S.front = b; S.rear = a; } }
  function celo(sg) { const c = vlak.celo(sg * S.flip); return { l: { e: c.l.e, s: c.l.s, d: c.l.d * S.flip }, over: c.over }; }
  /** kým si hráč vyberá v menu, pripravia sa programy grafickej karty pre všetko, čo sa inak prvýkrát ukáže až počas jazdy: autá, zvieratá, rušne a vozne iných vlakov */
  let priprava = 0; const pripravVozidla = () => { const G = priprava++ ? ai.pripravRusen() || ai.priprav() : scene; if (G) renderer.compile(G, cam, scene); };
  const pripravGpu = () => { renderer.compile(cab.scene, cabCam); vlak.priprav(renderer, cabCam); };
  function place(si, east, mid) {
    spr.zrus(); posunU.zrus(); posLudia.reset(); zverT.reset(); striedR.reset(); fotografi.reset(); naPoli.reset(); zima.reset(); leto.reset(); nocT.reset(); trh.reset(); priVode.reset(); stavba.reset(); zapasT.reset(); cvicenie.reset(); dedina.reset(); dvory.reset(); arealZ.reset(); zimaR.reset(); exped.reset(); krdel.reset(); dazdT.reset(); reakcie.reset(); cataT.reset(); pochodz.reset(); zivotD.reset(); lesP.reset(); cata.reset(); zaned.reset(); vrtulnik.reset(); vozickar.reset(); vozPl.reset(); odprac.ciel = 0;
    const best = mid || pick2(si, east); net.state.clear(); if (S.rv) setRv(0); S.flip = 1; S.ws = null; if (peso) peso.zrus(); if (vlak.car) { vlak.vstup(0); app.classList.remove('mt-walk'); }
    const voz = smieTahat(model.id, sup.voz) ? sup.voz : BEZ; if (vlak.loko !== SPEC || vlak.ids !== voz || (voz.length && vlak.plny !== !!Vlak.spicka())) { vlak.set(voz, SPEC); vlak.ids = voz; } vlak.nl = sup.prazdne && voz === sup.voz ? '0'.repeat(voz.length) : ''; for (const z of cab.znaky || []) z.visible = vlak.osob > 0; vlak.place({ e: best.e, s: best.s, d: best.d }, !!mid); locs();
    Object.assign(S, { v: 0, power: 0, tract: 0, brake: 4, cyl: 4, emerg: false, rev: 1, flip: 1, dist: 0, t: 0, stopped: si, ended: false, oknoO: 0, havaria: null, ev: null, sit: 0, wx: 0, wz: 0, noel: 0 }); look.yaw = look.pitch = 0;
    start.zrus(); side.pos = null; pose(); trees.last = null; for (let i = 0; i < 6; i++) world.update(center, 1); info(); draw();
  }

  // ------------------------------------------------------------ jazda
  /** cheat 666 z chatu: rýchlosť, ťah a brzdy ako najrýchlejší vlak, v každom rušni; v pretekoch neplatí */
  const turbo = () => !!(S.turbo && !(S.online && online && online.cp && online.cp.zav));
  /** najprv pošle serveru čerstvú polohu, potom požiadavku, ktorá ju overuje */
  const apiPo = async (b) => { for (let i = 0; i < 40 && online.bezi; i++) await new Promise((q) => setTimeout(q, 150)); await online.sync(); return online.api(b); };
  /** hráč je na trati s ostatnými (aj vo voľnej jazde, keď ho na mape vidia): menu mu vlak nezastaví */
  const zive = () => !!(S.run && !S.havaria && !S.sleduj && (S.online || S.plne || (online && online.ukaz)));
  let tVstup = performance.now(); for (const n of ['keydown', 'pointerdown', 'wheel']) addEventListener(n, () => { tVstup = performance.now(); }, { passive: true, capture: true });
  let stojace = []; const prazdnaM = new Set(); if (CFG.odstavene) fetch(CFG.odstavene).then((r) => r.json()).then((d) => { stojace = d.s; }).catch(() => { /* bez odstavených vlakov sa dá jazdiť */ });
  let hlavneE = null; // koľaje, po ktorých jazdia vlaky podľa cestovného poriadku
  const spr = new Spriahlo({ telo: () => loco.body, hlavna: (e) => { if (!hlavneE && ai.trate) { hlavneE = new Set(); for (const u of ai.trate.u) for (let k = 2; u && k < u.length; k += 2) hlavneE.add(u[k] >> 1); } return !!hlavneE && hlavneE.has(e); }, S, net, scene, vlak, app, klavesy: (t) => kl.text(t), odomkni: () => odomkni(), mysou: () => mysou(), celo: (sg) => celo(sg), locs: () => locs(), spec: () => SPEC, get center() { return center; }, esc, ver: CFG.trackVer, ja: CFG.hrac ? CFG.hrac.id : 0, get loko() { return loko; }, zname: (v) => !!VAGONY[v] || (Vlak.jeRusen(v) && najdiRusen(v.slice(1).toLowerCase())),
    cudzie: () => { const o = [], t = Date.now(); for (const [id, g] of ai.V) { if (!g.ok || g.vrak || !g.T || Math.abs(g.v || 0) > 0.05) continue; const p = graf.poloha(g.T, t - (ai.off.get(id) || 0)), C = graf.casy(g.T), od = p && C[p.i] ? C[p.i].od : 0; o.push({ typ: 'ai', id, V: g.V, L: g.L, rus: g.L.model.id, cislo: g.T.cislo, dovod: g.stal < 4 ? 'Vlak ' + g.T.cislo + ' práve zastavuje, chvíľu počkaj.' : p && p.stoji && p.i < C.length - 1 && od - t < 25000 && g.rate !== 0 ? 'Vlak ' + g.T.cislo + ' o chvíľu odchádza podľa cestovného poriadku.' : '' }); }
      if (online) for (const [id, g] of online.duchovia) { const q = online.hraci.find((x) => x.id === id); if (!q || !g.V.H || !g.L.body.visible || q.rezim !== 'online' || Math.abs(q.d.v) > 0.05) continue; o.push({ typ: 'hrac', id, V: g.V, L: g.L, rus: q.d.rus || '350', cislo: q.meno, nec: q.d.rob ? 0 : q.d.nec || 0 }); } return o; },
    odtiahnuty: (c) => { if (c.typ === 'hrac') { online.odtH = { id: c.id, t: performance.now() }; online.hraci = online.hraci.filter((x) => x.id !== c.id); const g = online.duchovia.get(c.id); if (g) { g.zrus(); online.duchovia.delete(c.id); } } else { graf.odt = graf.odt.filter((q) => q[0] !== c.id).concat([[c.id, Date.now() - 1]]); graf.zmena = true; const g = ai.V.get(c.id); if (g) ai.von(c.id, g); } }, online: () => (online && (S.online || S.plne) && S.run && !S.sleduj && !posunU.akt && !(online.cp && online.cp.zav) ? { vozne: online.vozne, api: apiPo } : null), posun: () => posunU.akt, dlzkaVoz: (v) => { const m = Vlak.jeRusen(v) && najdiRusen(v.slice(1).toLowerCase()); return m ? m.spec.len + posunDielu(m.spec) : ((VAGONY[v] || {}).roz || {}).len || 24.5; }, stanicne: () => (stojace.length && S.run && !posunU.akt && !(online && online.cp && online.cp.zav) ? { L: stojace, prec: online && online.stan || prazdnaM } : null),
    vidno: () => (online && S.run && (S.online || S.plne || (S.sleduj && S.sleduj !== 'zaznam') || online.ukaz) && !(online.cp && online.cp.zav) ? online.vozne || [] : null), zemepis: (p) => [+(net.raw.lon + p.x / net.raw.kx).toFixed(5), +(net.raw.lat - p.z / net.raw.ky).toFixed(5)], vzdial: (q) => Math.hypot(net.X(q.x * 1e7) - center.x, net.Z(q.y * 1e7) - center.z), toast: (t, c) => toast(t, c), snd, povol: (odchod) => (nasl.drzi ? 'Počkaj, kým sa skončí vyšetrovanie.' : udal.drzi ? 'Počkaj, kým sa skončí zásah.' : S.online && online && online.cp && online.cp.zav ? 'V pretekoch sa vozne odpojiť nedajú.' : S.online && online && online.cp && !odchod && (online.praca.drzi(online.cp) || (online.cp.hotovo && online.praca.zostava(online.cp))) ? 'Počkaj, kým sa dokončí nakládka alebo vykládka.' : ''),
    hotovo: () => { for (const q of cab.znaky || []) q.visible = vlak.osob > 0; side.pos = null; look.yaw = look.pitch = 0; app.classList.toggle('mt-walk', false); pose(); info(); hud(); } });
  const nasypky = new NasypkyMiesta({ app, S, net, scene, vlak, snd, esc, get center() { return loko; }, get cam() { return cam; }, toast: (t, c) => toast(t, c), posun: () => posunU.akt, misia: () => !!(online && online.cp && online.cp.prace && online.cp.prace.length), volne: () => menu.hidden && !depo.otv && !vPretekoch() && opravy.el.hidden && tocne.el.hidden });
  const posunU = new Posun({ nasypky, odvoz: { ponuky: (v, co) => (online && online.odvozy ? online.odvozy(v, co) : []), start: (q) => online.odvez(q) }, telo: () => loco.body, app, S, net, scene, vlak, spr, snd, esc, celo: (sg) => celo(sg), spec: () => SPEC, stanica: () => net.stations[sel.st], stanicaI: () => sel.st, api: CFG.hrac ? (b) => online.api(b) : null, toast: (t, c) => toast(t, c), dist: (d) => dist(d), klavesy: (t) => kl.text(t), rucna: () => rucnaVpredu(), blizi: () => blizVlak() });
  /** číslo vlaku, ktorý sa blíži k posunujúcemu rušňu, alebo '' */
  const blizVlak = () => { const o = []; for (const g of ai.V.values()) if (g.ok && !g.vrak && Math.abs(g.v || 0) > 2) o.push([g, 'vlak ' + g.T.cislo]); if (online) for (const [id, g] of online.duchovia) { const q = online.hraci.find((x) => x.id === id); if (q && g.L.body.visible && Math.abs(q.d.v) > 2) o.push([g, 'hráč ' + q.meno]); } let n = null; for (const [g, t] of o) { const d = g.L.body.position.distanceTo(loko), bol = g.dPos === undefined ? d : g.dPos; g.dPos = d; if (d < 1200 && d < bol - 0.3 && (!n || d < n.d)) n = { d, t }; } return n ? n.t : ''; };
  const jazda1 = new Jazda({ S, snd, spec: () => SPEC, vlak: () => vlak, zap: () => S.run && !S.havaria && store.get('kyvanie', 1) }), hlava = {};
  function physics(dt) {
    if (S.havaria) { S.v = 0; S.tract = S.power = 0; return; }
    const kmh = Math.abs(S.v) * 3.6;
    const plos = S.power > 0 && Math.abs(S.v) < 0.05 && vlak.dvereV && vlak.dvereV.sklop(vlak.voz); if (plos && !S.plos) toast(vlak.voz.some((w) => w.vd && w.vd.drzi.some((q) => q)) ? 'Nastupuje alebo vystupuje cestujúci na vozíku, vlak sa pohne, keď bude hotový.' : 'Plošina sa skladá a dvere sa zatvárajú, potom sa vlak pohne.'); S.plos = plos; const tb = turbo(), want = plos || (!tb && (prist.bezVzduchu() || S.bezN)) || S.hv === false || S.zbv < 0.98 || S.emerg || S.brake > 0.5 || !S.rev || S.ended ? 0 : S.power / 10;
    S.tract += Math.max(-1.6 * dt, Math.min(0.45 * dt, want - S.tract));
    const cut = Math.max(0, Math.min(1, ((tb ? 666 : SPEC.vmax) + 1 - kmh) / 3)), odpor = vlak.mass * 9.81 * (0.0022 + 0.00000032 * kmh * kmh), F0 = S.tract * cut * (tb ? vlak.mass * 2.2 + odpor : Math.min(SPEC.force, SPEC.power * (1 - prist.odber) / Math.max(2, Math.abs(S.v)))), F = S.F = tb ? F0 : prist.tah(F0, dt);
    const target = S.emerg ? 5 : Math.max(S.brake * 0.4, tb ? 0 : prist.samobrzda); S.cyl += Math.max(-1.5 * dt, Math.min((S.emerg ? 6 : 2) * dt, target - S.cyl));
    const brz = jazda1.brzda(dt, target), res = odpor + (tb ? S.cyl / 4 * vlak.brake * 3 : brz * prist.brzdaK) + prist.brzdaR(), m = vlak.mass * ROT;
    const nv0 = vlak.voz.length, grade = Math.sin(((S.pitch || 0) * 2 + (vlak.sklon || 0) * S.flip) / (nv0 + 2)), drive = F * S.rev - vlak.mass * 9.81 * grade; let a; S.grade = grade;
    if (Math.abs(S.v) < 0.02 && Math.abs(drive) <= res) { S.v = 0; a = 0; } else {
      const dir = Math.abs(S.v) < 0.02 ? Math.sign(drive) : Math.sign(S.v); a = (drive - dir * res) / m; const nv = S.v + a * dt; S.v = Math.abs(S.v) >= 0.02 && Math.sign(nv) !== Math.sign(S.v) && Math.abs(drive) <= res ? 0 : nv;
    }
    S.a = a; const ds = S.v * dt; if (!ds) return;
    // čelo je kúsok pred podvozkom: zastav pri zarážadle
    const sg = Math.sign(ds), { l: lead, over } = celo(sg), vozne = spr.volno(sg), free = Math.min(vozne, probeFree(lead, sg, Math.abs(ds) + over) - over);
    let go = Math.min(Math.abs(ds), Math.max(0, free));
    const hit = (sw) => { if (sw) { snd.kolo(Math.min(0.9, 0.2 + kmh / 90), kmh); jazda1.otras(1, Math.abs(S.v)); } };
    if (go > 0) { go = vlak.move(go * sg * S.flip, hit); locs(); }
    S.dist += go; jazda1.posun(go, kmh); S.wheel = (S.wheel || 0) + go * Math.sign(ds) / SPEC.wheel;
    if (go < Math.abs(ds) - 1e-6) { if (vozne <= free && Math.abs(S.v) >= TUK && !posunU.akt && !turbo()) { const n = spr.pred(sg, 90); if (n) return havaria({ id: 'odst' + n.o.id, odst: n.o.id, v: 0, cislo: 'odstavené vozne' }, { typ: 'zozadu', naraza: 'ja', vr: Math.abs(S.v) }); } if (vozne <= free) { posunU.naraz(kmh); technika.naraznik(kmh, Math.max(vlak.voz.length, 3)); toast(kmh > 8 ? 'Tvrdý náraz do odstavených vozňov, ' + Math.round(kmh) + ' km/h. Pripojíš ich klávesom <b>G</b>.' : 'Dotkol si sa vozňov. Pripojíš ich klávesom <b>G</b>.', kmh > 8 ? 'bad' : ''); } else if (kmh > 4) { snd.hit(1, 60); toast('Náraz do zarážadla rýchlosťou ' + Math.round(kmh) + ' km/h', 'bad'); } else toast(probeOpen ? 'Koľaje sa ešte načítavajú, chvíľu počkaj.' : 'Koniec koľaje. Prepni smer (R) a vráť sa.'); S.v = 0; S.power = 0; S.tract = 0; }
    S.joint = (S.joint || 0) + go; if (S.joint > 25) { S.joint -= 25; jazda1.otras(0, Math.abs(S.v)); snd.kolo(Math.min(0.4, kmh / (net.edges[S.front.e].main > 1 ? 330 : 140)), kmh, vlak.car ? [0, 2.5, 19, 21.5] : undefined); }
  }
  let probeOpen = false; function probeFree(l, sg, max) { let d = 0; const P = net.ahead(l, sg, max); probeOpen = !!P.open; for (const p of P) d = p.d0 + p.len; return d; }

  let peso = null; const center = new THREE.Vector3(), loko = new THREE.Vector3(), fwd = new THREE.Vector3(), pf = {}, pr = {};
  function pose() {
    if (S.rv && !vlak.riadiaci) setRv(0);
    net.at(S.front.e, S.front.s, pf); net.at(S.rear.e, S.rear.s, pr);
    fwd.set(pf.x - pr.x, 0, pf.z - pr.z).normalize(); pf.y = net.y(S.front.e, S.front.s); pr.y = net.y(S.rear.e, S.rear.s); loko.set((pf.x + pr.x) / 2, (pf.y + pr.y) / 2, (pf.z + pr.z) / 2); const rv = S.rv && vlak.riadiaci; if (peso && peso.on) center.set(peso.x, peso.y, peso.z); else center.copy(loko); S.pitch = Math.atan2(pf.y - pr.y, 2 * (rv ? rv.z.bogie : SPEC.bogie));
    S.yaw = Math.atan2(-fwd.x, -fwd.z);
    loco.body.position.copy(loko); loco.body.rotation.y = S.yaw + (S.flip < 0 ? Math.PI : 0); const k = Math.min(1, Math.abs(S.v) / 30);
    loco.head.position.copy(loko); loco.body.rotation.order = loco.head.rotation.order = 'YXZ'; loco.head.rotation.y = loco.body.rotation.y; loco.body.rotation.x = loco.head.rotation.x = S.pitch * S.flip; loco.body.position.y = loko.y + Math.sin(S.dist * 0.9) * 0.004 * k; loco.body.rotation.z = Math.sin(S.dist * 0.31) * 0.0022 * k;
    vlak.pose(S.dist, (S.wheel || 0) * S.flip, S.v); if (S.havaria) loco.head.rotation.z = 0;
    [[pf, S.front], [pr, S.rear]].forEach(([p, l], i) => { const b = loco.bogies[i], d = l.d; b.position.set(p.x, p.y, p.z); b.rotation.order = 'YXZ'; b.rotation.x = S.pitch; b.rotation.y = Math.atan2(-p.tx * d, -p.tz * d); b.userData.wheels.forEach((w) => { w.rotation.x = -(S.wheel || 0); }); });
    if (rv) { polozDiel(net, loco, vlak.at(0), vlak.at(2 * SPEC.bogie), SPEC.bogie, -(S.wheel || 0)); loco.head.position.copy(loco.body.position); loco.head.rotation.copy(loco.body.rotation); rvG.position.copy(rv.G.position); rvG.quaternion.copy(rv.G.quaternion); }
    if (loco.par) { const g = S.flip > 0 ? posunDielu(SPEC) : 0; loco.strana(S.flip); polozDiel(net, loco.par, vlak.at(g), vlak.at(g + 2 * SPEC.bogie), SPEC.bogie, (S.wheel || 0) * S.flip); if (loco.mod) polozModul(net, loco, SPEC, (D) => vlak.at(D), (S.wheel || 0) * S.flip); }
    if (S.havaria) { for (const b of loco.bogies) b.rotation.z = 0; const L = [[loco.body, loco.head, ...loco.bogies], ...vlak.voz.map((w) => [w.G, ...w.B])]; vykolaj(S.havaria.zad ? L.reverse() : L, S.havaria.sila, S.havaria.strana); }
  }

  // ------------------------------------------------------------ cesta vpredu
  const I = { sw: null, st: null, lim: 40, nl: null, path: [] };
  function info() {
    const sg = S.v < -0.05 || (S.v > -0.05 && S.v < 0.05 && S.rev < 0) ? -1 : 1, ce = celo(sg), from = ce.l, P = I.path = net.ahead(from, sg, 9000); I.over = ce.over; { const W = []; let nx = 0; for (const p of P) { while (nx <= p.d0 + p.len && nx <= 6600) { if (nx >= p.d0) { const q = net.at(p.e, p.from + p.sign * (nx - p.d0)); W.push([q.x, q.z, nx]); } nx += 150; } if (nx > 6600) break; } land.way = world.way = cars.way = peso && peso.on ? peso.way || [] : W; }
    I.sg = sg; I.lim = Math.min(net.limit(S.front.e, S.front.s), ...vlak.voz.map((q) => q.lim || 999)); I.sw = I.st = I.nl = I.kn = null; I.end = null; for (const p of P) { if (p.d0 > 1500) break; for (const c of world.konce || []) if (c.e === p.e && c.d === p.sign && (c.s - p.from) * p.sign >= 0) { const d = p.d0 + Math.abs(c.s - p.from); if (!I.kn || d < I.kn.d) I.kn = { d, st: c.st }; } if (I.kn) break; }
    for (const p of P) {
      if (!I.sw && p.opts && p.opts.length > 1) { const lr = net.leftRight(p.key), cur = Math.min(net.state.get(p.key) || 0, p.opts.length - 1); I.sw = { key: p.key, d: p.d0 + p.len, lr, pos: lr.findIndex((o) => o.i === cur), n: lr.length }; const w = I.sw, st = lr.reduce((b, o, i) => (Math.abs(o.a) < Math.abs(lr[b].a) ? i : b), 0); w.dir = Math.sign(w.pos - st); }
      if (!I.nl) for (const [a, v] of p.sign > 0 ? net.edges[p.e].v : [...net.edges[p.e].v].reverse()) {
        const V = net.edges[p.e].v, ix = V.findIndex((q) => q[0] === a), at = p.sign > 0 ? a : (V[ix + 1] ? V[ix + 1][0] : net.edges[p.e].len), d = p.d0 + (at - p.from) * p.sign;
        if (d > 0 && v !== I.lim && d < 2500) { I.nl = { v, d }; break; }
      }
      if (!I.st) for (const o of net.onEdge.get(p.e) || []) { const d = p.d0 + (o.s - p.from) * p.sign + SPEC.bogie; if (d > -60 && (d >= p.d0 - 60) && (d <= p.d0 + p.len + SPEC.bogie) && !(S.stopped === o.st)) { if (!I.st || d < I.st.d) I.st = { i: o.st, d }; } }
    }
    const last = P[P.length - 1]; if (last && !P.open && last.d0 + last.len < 9000) I.end = last.d0 + last.len;
    // zastavenie v stanici
    let near = null; for (const s of net.stations.keys()) { const q = net.stations[s], d = Math.hypot(q.x - loko.x, q.z - loko.z); if (d < (q.halt ? 220 : 350) && (!near || d < near.d)) near = { s, d }; }
    const jcp = S.online && online && online.cp; if (jcp) for (const b of [jcp.body[jcp.i - 1], jcp.body[jcp.i]]) if (b) { const q = net.stations[b.st], d = Math.hypot(q.x - loko.x, q.z - loko.z); if (d < 500) near = { s: b.st, d }; } // dve blízke zastávky: platí tá z rozpisu
    if (S.run && near && S.v === 0 && S.stopped !== near.s) { S.stopped = near.s; toast('<b>' + esc(net.stations[near.s].name) + '</b> – zastavil si v stanici, ' + Math.round(near.d) + ' m od jej stredu. ' + (vlak.vezie && (world.konce || []).some((c) => c.st === near.s) ? (I.kn && I.kn.st === near.s ? 'Čelo vlaku je ' + Math.round(I.kn.d) + ' m pred koncom nástupišťa. ' : '<b>Čelo vlaku je už za koncom nástupišťa.</b> ') : '') + (touch ? 'Cez Okienko' : 'Klávesom F') + ' sa pozrieš na nástupište.', 'ok'); }
    if (!near) S.stopped = -1;
    if (S.run) { net.load(center.x, center.z, 13000, addNet); okolie.near(CFG.okolia || {}, center.x, center.z, 12000); upravy.load(center.x, center.z, 14000, (l) => { obnov(world, land, l, 4000, center.x, center.z); }); }
    napajanie(P);
    if (S.run && Math.abs(S.v) * 3.6 > I.lim + 5) { if (++S.over === 8) { toast('Prekračuješ traťovú rýchlosť ' + I.lim + ' km/h.', 'bad'); snd.beep(880, 0.35, 0.16, 'rych'); } if (S.over % 12 === 0) snd.beep(880, 0.12, 0.16, 'rych'); } else S.over = 0;
  }
  // ------------------------------------------------------------ výhybky: podľa trasy samy, ručne len na mape
  // ------------------------------------------------------------ napájanie: trolej a napätie pod elektrickým rušňom
  let napSkut = store.get('napajanie', 1); const napVolne = () => !net.nap || !napSkut || !!S.napVsade || (S.online && online && online.cp && online.cp.zav);
  net.bezNapajania = (E) => !!SPEC.electric && !napVolne() && !systemy(model).includes(E.nap);
  function napajanie(P) {
    I.nap = null; if (!S.run || !SPEC.electric || S.sleduj || S.havaria || napVolne()) { S.bezN = 0; return; } const sys = systemy(model), k = net.edges[S.front.e].nap, now = performance.now(), moje = slovom(sys);
    if (!sys.includes(k)) { if (S.napD === undefined) S.napD = S.dist; if (!S.bezN && Math.abs(S.dist - S.napD) < 60 && Math.abs(S.v) > 0.5) return; const n = k ? 2 : 1; if (S.bezN !== n) { S.bezN = n; snd.click(0.5); toast(n === 1 ? '<b>Koniec troleja.</b> Motory sú bez prúdu, vlak ide už len zotrvačnosťou.' : `<b>Trolej má ${NAP[k]}</b>, tvoj rušeň je na ${moje}. Hlavný vypínač vypol.`, 'bad'); } if (S.v === 0 && nap0.hidden && !S.napP) { nap0.hidden = false; nap0.querySelector('p').textContent = k ? `Stojíš pod trolejom ${NAP[k]}, rušeň ${model.zaklad || model.id} je na ${moje}.` : 'Stojíš na trati bez troleja, elektrický rušeň tu nemá prúd.'; } }
    else { S.napD = undefined; if (S.napK && S.napK !== k) { S.napT = now + 5000; snd.click(0.5); toast(`Zmena napätia z ${NAP[S.napK]} na <b>${NAP[k]}</b>. Rušeň sa prepne sám, chvíľu je bez ťahu.`); } S.napK = k; S.bezN = now < (S.napT || 0) ? 3 : 0; if (!nap0.hidden) nap0.hidden = true; }
    if (S.bezN !== 1 && S.bezN !== 2) for (const p of P) { if (p.d0 > 4000) break; const n = net.edges[p.e].nap; if (n === k || (p.len < 80 && !n) || !p.d0) continue; I.nap = { d: p.d0, k: n, ok: sys.includes(n) }; if (S.napH !== p.e && !I.nap.ok && p.d0 < 3000) { S.napH = p.e; toast(`O ${dist(p.d0)} ${n ? 'je trolej s napätím <b>' + NAP[n] + '</b>, tvoj rušeň je na ' + moje : 'sa končí <b>trolej</b>'}. Zastav, alebo na výhybke zvoľ inú koľaj.`, 'bad'); snd.beep(700, 0.25); } break; }
  }
  const napSlovo = () => (S.bezN === 1 ? 'Bez troleja, motory nejdú' : S.bezN === 2 ? 'Nevhodné napätie, motory nejdú' : S.bezN === 3 ? 'Prepína sa napätie' : I.nap ? (I.nap.ok ? 'Zmena na ' + NAP[I.nap.k] : I.nap.k ? 'Nevhodné napätie ' + NAP[I.nap.k] : 'Koniec troleja') + ' o ' + dist(I.nap.d) : '');
  /** pred jazdou: elektrický rušeň v stanici bez vhodného troleja môže vyraziť, v tejto jazde sa napájanie nekontroluje */
  const napStart = () => { Object.assign(S, { bezN: 0, napK: 0, napT: 0, napD: undefined, napH: -1, napP: 0, napVsade: 0 }); nap0.hidden = true; if (!SPEC.electric || napVolne() || !S.front) return; const k = net.edges[S.front.e].nap; if (!systemy(model).includes(k)) { S.napVsade = 1; toast(`Rušeň ${esc(model.zaklad || model.id)} je na ${slovom(systemy(model))}, v tejto stanici je ${k ? 'trolej ' + NAP[k] : 'trať bez troleja'}. V tejto jazde pôjde aj tak.`); } };
  let trasa = null, tV = 0, rucne = new Set();
  const nastavTrasu = (T) => { trasa = T && T.length ? { st: T, i: 0, min: 1e9, zle: 0 } : null; rucne.clear(); tV = -9; if (trasa) toast('Trasa do stanice <b>' + esc(net.stations[T[T.length - 1]].name) + '</b>. Výhybky sa prestavia samy.', 'ok'); };
  /** výhybky stavia v každej jazde aj rušňovodič klávesmi Q a E */
  const smieVyh = () => !!(S.run && !S.sleduj && !S.havaria);
  const cesta = new Cesta({ scene, net, I });
  /** kým je pred vlakom ručne postavená výhybka, automatika čaká; za ňou postaví zvyšok trasy z novej koľaje */
  const rucnaVpredu = () => { if (!rucne.size || !smieVyh()) return false; for (const k of rucne) if (!(I.path || []).some((p) => p.key === k)) rucne.delete(k); if (!rucne.size) { tV = -9; if (online) online.od2 = 0; } return rucne.size > 0; };
  /** výhybku drží jazdná cesta iného hráča */
  const drzana = (key, i) => { if (!online || !online.kol.jazdim()) return false; const l = net.links.get(key), k = l && online.kol.drzi(key, l[i] >> 1); if (k) toast('Výhybku má v postavenej ceste <b>' + esc(k) + '</b>. Prestaví sa, až keď prejde.'); return !!k; };
  function vyhybka(kam) {
    const w = I.sw; if (!smieVyh()) return; if (!w || w.d > 3000) return toast('Do 3 km pred vlakom nie je výhybka, ktorú by si mohol prestaviť.'); if (w.d < I.over + 1) return toast('Výhybka je už pod vlakom, nedá sa prestaviť.');
    const n = w.pos + kam; if (n < 0 || n >= w.n) return toast(kam < 0 ? 'Výhybka už vedie vľavo.' : 'Výhybka už vedie vpravo.'); if (drzana(w.key, w.lr[n].i)) return; net.state.set(w.key, w.lr[n].i); rucne.add(w.key); blizko.vyhybka(w.d); info(); hud(); drawMap(); toast('Výhybka o ' + dist(I.sw ? I.sw.d : w.d) + ': ' + ['vľavo', 'rovno', 'vpravo'][(I.sw ? I.sw.dir : 0) + 1] + '.');
  }
  function vyhybky() {
    if (!S.run || S.online || S.sleduj || S.havaria || posunU.akt || Math.abs(S.t - tV) < 1.5) return; tV = S.t; const l = celo(1).l;
    if (!trasa) return mimoSlepej(net, l, rucne); if (rucnaVpredu()) return;
    for (let k = 0; k < 4 && trasa; k++) { const q = net.stations[trasa.st[trasa.i]], d = Math.hypot(q.x - loko.x, q.z - loko.z), n = net.stations[trasa.st[trasa.i + 1]]; trasa.min = Math.min(trasa.min, d); if (!((trasa.min < 900 && d > trasa.min + 150) || (n && Math.hypot(n.x - loko.x, n.z - loko.z) < d) || (!n && d < 250 && S.v === 0))) break; trasa.min = 1e9; if (++trasa.i >= trasa.st.length) { toast('Si v cieli trasy: <b>' + esc(q.name) + '</b>.', 'ok'); trasa = null; } }
    if (trasa) { if (postavCestu(net, l, trasa.st.slice(trasa.i, trasa.i + 5)) || I.path.open || (trasa.i === trasa.st.length - 1 && trasa.min < 900)) trasa.zle = 0; else if (++trasa.zle > 8) { toast('Do stanice ' + esc(net.stations[trasa.st[trasa.st.length - 1]].name) + ' týmto smerom koľaj nevedie. Trasu som zrušil.', 'bad'); trasa = null; } }
  }
  /** jazda po nesprávnej koľaji: hlásenie hráčovi, výpravcovi a na mape riadenia */
  let zlaOd = 0; function zlaKolaj() {
    const p = I.path && I.path[0], now = performance.now(), zav = S.online && online && online.cp && online.cp.zav; if (!S.run || S.sleduj || S.havaria || zav || posunU.akt || !p) { S.zla = 0; zlaOd = 0; return; }
    if (!ai.zla(p.e, p.sign)) { S.zla = 0; zlaOd = 0; return; } if (S.zla || Math.abs(S.v) < 1) return; if (net.stations.some((q) => Math.abs(q.x - center.x) < 450 && Math.hypot(q.x - center.x, q.z - center.z) < 450)) return; if (!zlaOd) { zlaOd = now; return; } if (now - zlaOd < 4000) return;
    S.zla = 1; toast('Ideš po <b>nesprávnej koľaji</b>. Na najbližšej výhybke prejdi späť (Q alebo E).', 'bad'); if (S.plne && online) { online.radio((online.dispecer && online.dispecer.meno) || 'Výpravca', 'Pozor, idete po nesprávnej koľaji. Protiidúce vlaky odkláňame na druhú koľaj, na najbližšej výhybke prejdite späť.'); online.sync(); }
  }
  /** ťuknutie do veľkej mapy: výhybka na ceste vlaku alebo cieľová stanica */
  function mapaKlik(x, y) {
    if (S.online) return toast('V online jazde stavia výhybky automatika podľa trasy. Najbližšiu prehodíš klávesmi Q a E.'); let b = null;
    if (mapa.mpp[1] < 14) for (const [q, k] of I.path.filter((q) => q.opts && q.opts.length > 1).map((q) => [net.at(q.e, q.sign > 0 ? net.edges[q.e].len : 0, {}), q])) { const [u, v] = mT(q.x, q.z), d = Math.hypot(u - x, v - y); if (d < 20 && (!b || d < b.d)) b = { d, k }; }
    let t = null; net.stations.forEach((q, i) => { const [u, v] = mT(q.x, q.z), d = Math.min(Math.hypot(u - x, v - y), Math.abs(u - x) < 50 && v - y > 0 && v - y < 24 ? 10 : 99); if (d < 18 && (!t || d < t.d)) t = { d, i }; });
    if (b && (!t || b.d <= t.d)) { const w = b.k, n = w.opts.length; if (w.d0 + w.len < I.over + 1) return toast('Výhybka je už pod vlakom, nedá sa prestaviť.'); const nova = (Math.min(net.state.get(w.key) || 0, n - 1) + 1) % n; if (drzana(w.key, nova)) return; trasa = null; net.state.set(w.key, nova); rucne.add(w.key); blizko.vyhybka(w.d0 + w.len); info(); hud(); drawMap(); return toast('Výhybka o ' + dist(w.d0 + w.len) + ' prestavená.'); }
    if (t) trasaDoStanice(t.i);
  }
  /** trasa vlaku do stanice i zvolenej na mape alebo v hľadaní */
  function trasaDoStanice(i) { const T = online && online.trasaDo(i); if (!(T && T.length) && !postavCestu(net, celo(1).l, [i])) return toast('Do stanice <b>' + esc(net.stations[i].name) + '</b> sa týmto smerom nedostaneš.', 'bad'); nastavTrasu(T && T.length ? T : [i]); vyhybky(); info(); hud(); drawMap();
    { const q = net.stations, c = q[i], priamo = Math.hypot(c.x - center.x, c.z - center.z); let d = 0, p = center; for (const k of T || []) { d += Math.hypot(q[k].x - p.x, q[k].z - p.z); p = q[k]; } if (d > priamo * 3 + 8000) toast('Stanica <b>' + esc(c.name) + '</b> je za tebou (' + kmt(priamo) + '), táto trasa vedie okľukou asi ' + kmt(d) + '. Kratšie to bude, keď prejdeš na druhý koniec vlaku (' + kl.prve('cabin') + ').', 'bad'); } }

  /** chat vo vlaku: miestnosti Nahlásenie poruchy a Vlaky */
  const chat = CFG.chat ? new Hlasenie(app, CFG.chat, { hrac: CFG.hrac, login: CFG.loginUrl || '/', esc, snd, toast: (t, c) => toast(t, c), udalost: () => { if (S.cheat) toast('Po zapnutí cheatu sú misie do konca jazdy vypnuté.', 'bad'); else if (!naTrati()) toast('Udalosti sú len v jazde online.', 'bad'); else if (udal.bezi || !udal.vyvolaj('', 1)) toast('Teraz sa udalosť vyvolať nedá, skús to o chvíľu.', 'bad'); }, cheat: () => { if (!S.run) { toast('Kód 666 platí až počas jazdy.', 'bad'); return ''; } if (vPretekoch()) { toast('V pretekoch kód 666 neplatí.', 'bad'); return ''; } S.turbo = S.turbo ? 0 : 1; let bola = false; if (S.turbo) { kartaR.cheat(); if (!S.cheat) { S.cheat = 1; store.set('cheat', 1); udal.reset(); bola = online ? online.cheat(true) : false; } } snd.beep(S.turbo ? 1320 : 520, 0.3); toast(S.turbo ? '<b>Šinkanzen zapnutý.</b> Najvyššia rýchlosť je 666 km/h.' + (CFG.hrac ? (bola ? ' Misia sa zrušila.' : '') + ' Do konca tejto jazdy nezískaš peniaze, XP ani body.' : '') : 'Šinkanzen vypnutý, rušeň má svoje pôvodné hodnoty.' + (CFG.hrac ? ' Odmeny sa začnú počítať až v novej jazde.' : ''), 'ok'); return S.turbo ? 'Šinkanzen zapnutý, rušeň ide až 666 km/h. Misie a odmeny sú do konca jazdy vypnuté. Ďalšie 666 ho vypne.' : 'Šinkanzen vypnutý.'; },
    zavrete: () => mysou(), udaje: () => [(S.online && online && online.cp && online.cp.cislo) || (S.plne ? 'vlastný vlak' : 'voľná jazda'), model.nazov, (I.st ? 'pri stanici ' + net.stations[I.st.i].name : net.stations[sel.st].name), Math.round(Math.abs(S.v) * 3.6) + ' km/h', net.raw ? (net.raw.lat - center.z / net.raw.ky).toFixed(4) + ', ' + (net.raw.lon + center.x / net.raw.kx).toFixed(4) : '', 'verzia ' + (CFG.version || '')].filter(Boolean).join(' · ') }) : null;

  // ------------------------------------------------------------ ovládanie
  const act = {
    up() { S.emerg = false; if (S.brake > 0) { S.brake--; snd.stupen('brzda', true); } else if (S.power < 10) { S.power++; snd.stupen('tah'); } },
    down() { if (S.power > 0) { S.power--; snd.stupen('tah'); } else { S.brake = Math.min(10, S.brake + 1); snd.stupen('brzda'); } },
    brake() { S.power = 0; S.brake = Math.min(10, S.brake + 1); snd.stupen('brzda'); },
    release() { S.emerg = false; S.brake = Math.max(0, S.brake - 1); snd.stupen('brzda', true); },
    emerg() { S.emerg = !S.emerg; S.power = 0; if (S.emerg) { S.brake = 10; snd.puff(0.4, 2.2); toast('Rýchlobrzda', 'bad'); } },
    rev() { if (start.klaves('rev')) return; if (Math.abs(S.v) > 0.05) return toast('Smer sa dá zmeniť, až keď stojíš.'); S.rev = -S.rev; S.power = 0; toast(S.rev > 0 ? 'Smer: vpred' : 'Smer: vzad'); info(); },
    cabin(len) { if (S.online && len !== 'sed') return toast('V online jazde sa vlak klávesom otočiť nedá. Na druhé stanovište prejdi pešo, rušeň otočíš na točni pri depe.'); if (vlak.car) return toast('Najprv sa vráť do rušňa (K).'); if (S.ws) S.ws = null; if (Math.abs(S.v) > 0.05) return toast(vlak.voz.length ? 'Rušeň môže obehnúť vlak, až keď stojíš.' : 'Stanovište sa dá prejsť, až keď stojíš.');
      if (len !== 'sed' && (S.rv || mozeRv())) { if (!S.rv && start.k) return toast('Najprv dokonči oživenie rušňa, potom prejdi do riadiaceho vozňa.'); const on = !S.rv; setRv(on); S.rev = 1; S.power = 0; S.brake = Math.max(4, S.brake); S.wheel = 0; S.sit = on ? 1 : 0; app.classList.remove('mt-walk'); side.pos = null; look.yaw = look.pitch = 0; pose(); info(); toast(on ? 'Si na stanovišti riadiaceho vozňa 951. Vpred je teraz opačný smer a rušeň vlak tlačí.' : 'Si späť na stanovišti rušňa, vlak teraz ťahá.'); return; }
      if (vlak.voz.length && len !== 'sed') { vlak.obeh(); S.flip = 1; locs(); S.rev = 1; S.power = 0; S.brake = Math.max(4, S.brake); S.wheel = 0; S.sit = 0; app.classList.remove('mt-walk'); side.pos = null; look.yaw = look.pitch = 0; pose(); info(); toast('Rušeň obehol súpravu a je na druhom konci vlaku. Vpred je teraz opačný smer.'); return; }
      S.flip *= -1; locs(); S.rev = 1; S.power = 0; S.brake = Math.max(4, S.brake); S.wheel = 0; S.sit = S.flip > 0 ? 0 : 1; look.yaw = look.pitch = 0; pose(); info(); toast('Si na druhom stanovišti, vpred je teraz opačný smer.'); },
    hladaj() { if (mapa.mode !== 1) nastavMapu(1); setTimeout(() => hladac.otvor(), 60); },
    spriahlo() { if (!S.run || S.sleduj || S.havaria) return; spr.prepni(); }, vyhL() { vyhybka(-1); }, vyhP() { vyhybka(1); },
    light() { if (start.klaves('light')) return; S.light = S.light ? 0 : 1; snd.click(0.3, 'prep'); toast(S.light ? 'Svetlá zapnuté' : 'Svetlá vypnuté'); }, wiper() { S.stier = ((S.stier || 0) + 1) % 3; snd.click(0.3, 'prep'); toast(['Stierače vypnuté', 'Stierače: pomaly', 'Stierače: rýchlo'][S.stier]); }, view(n) { S.view = n === 0 || S.view === 3 ? 0 : (S.view + 1) % 3; side.pos = null; look.yaw = look.pitch = 0; app.dataset.view = S.view; toast(['Kabína', 'Pohľad zvonku', 'Kamera pri trati'][S.view]); },
    /** rušňovodič sa vykloní z okienka na stranu nástupišťa */
    okno() {
      if (S.view === 3) { S.view = 0; app.dataset.view = 0; if (pesi()) mysou(); return; } if (vlak.car) return toast('Najprv sa vráť do rušňa (K).'); if (Math.abs(S.v) > 0.05 || S.stopped < 0) { if (S.view !== 0) return; S.oknoO = S.oknoO ? 0 : 1; snd.click(0.35); return toast(S.oknoO ? 'Okienko je otvorené, počuješ okolie.' : 'Okienko je zatvorené.'); } // počas jazdy sa okienko len otvorí
      const o = vypravca.strana('ja', vedie(), S.flip), st = net.stations[S.stopped]; if (o) S.okno = o.s; else { const B = world.buildings.filter((b) => b.st === S.stopped).sort((a, b) => b.r - a.r)[0], v = vedie().worldToLocal(new THREE.Vector3(B ? B.c[0] : st.x, 0, B ? B.c[1] : st.z)); S.okno = v.x < 0 ? -1 : 1; }
      odomkni(); look.fa = Math.PI - (o && o.dv ? 0.2 : 0.42); look.fp = -0.1; look.ff = 58; S.view = 3; app.dataset.view = 3; snd.click(0.4); toast(touch ? 'Pozeráš sa z okienka. Ťahaním sa rozhliadaš, späť cez Okienko.' : 'Pozeráš sa z okienka. Myšou sa rozhliadaš, F = späť do kabíny.');
    },
    map() { nastavMapu((mapMode + 1) % 3); },
    von() { peso.von(); info(); },
    walk() { // vstať zo sedačky, sadnúť si
      if (peso.on) return peso.sadni();
      if (S.lezi && vlak.car && S.ws) { S.lezi = null; S.view = 0; app.dataset.view = 0; look.yaw = look.pitch = 0; } else if (S.view === 0 && vlak.car && S.ws) { const b = vlak.lozko(S.ws.x, S.ws.z); if (b) { S.lezi = b; S.view = 1; app.dataset.view = 1; return toast('Ležíš a vlak vidíš zvonku. ' + (touch ? 'Sadnúť znova = vstať.' : 'L = vstať.')); } } S.lezi = null;
      if (S.view !== 0) return; if (vlak.car) {
        if (!S.ws && dvereL(vlak.voz[vlak.car - 1], S.wx, S.wz, S.v, vlak.vys)) return;
        if (S.ws) { const w = S.ws; S.ws = null; const v = vlak.voz[vlak.car - 1].t.m; for (const [dx, dz] of [[0, 0.45], [0, -0.45], [0.5, 0.45], [-0.5, 0.45], [0.5, -0.45], [-0.5, -0.45], [0.8, 0.45], [-0.8, 0.45], [0.8, -0.45], [-0.8, -0.45], [1.1, 0.45], [-1.1, 0.45], [1.1, -0.45], [-1.1, -0.45]]) if (vlak.can(w.x + dx, w.z + dz)) { S.wx = w.x + dx; S.wz = w.z + dz; return; } S.wx = v.os[Math.floor(v.os.length / 2)][1]; S.wz = w.z; return; }
        const c = vlak.con; if (c.car === vlak.car && Math.hypot(c.x - S.wx, c.z - S.wz) < 1.5) { const st = I.st && net.stations[I.st.i], T = ['Dobrý deň, vo vlaku je ' + vlak.ludi + ' cestujúcich a všetko je v poriadku.', st ? 'Najbližšia stanica je ' + esc(st.name) + ', ešte ' + dist(Math.max(0, I.st.d)) + '.' : 'Dobrý deň, prajem príjemnú cestu.', 'Lístky mám skontrolované. V reštauračnom vozni majú dnes rezeň a kapustnicu.']; toast('<b>Sprievodca:</b> ' + T[(S.rec = (S.rec || 0) + 1) % 3]); return; }
        const q = vlak.volne(S.wx, S.wz); if (vagon.oslov(q ? q.d : 9)) return; if (!q) return toast('Tu nie je voľné miesto. Sadnúť si môžeš pri voľnom sedadle, pri sprievodcovi sa cez L porozprávaš.'); S.ws = q; look.yaw = q.ry; look.pitch = 0; if (vlak.lozko(q.x, q.z)) toast('Sedíš na lôžku. ' + (touch ? 'Sadnúť ešte raz' : 'L ešte raz') + ' = ľahnúť si.'); return; }
      if (!S.ws && S.sit < 0 && SPEC.osob && dvereL({ G: diel() }, S.wx, S.wz, S.v, cab.vys)) return;
      if (S.ws) { const p = cab.vstan(S.ws); S.ws = null; S.wx = p.x; S.wz = p.z; return; }
      const seats = cab.seats;
      if (S.sit >= 0) { const p = cab.standAt[S.sit]; S.wx = p.x; S.wz = p.z; look.yaw += seats[S.sit].yaw; S.sit = -1; app.classList.add('mt-walk'); if (SPEC.osob) return toast(touch ? 'Kruhom vľavo dole chodíš, ťahaním sa rozhliadaš. Dverami za tebou prejdeš k cestujúcim.' : 'W A S D = chôdza, myšou sa pozeráš. Dverami za tebou prejdeš k cestujúcim, L pri voľnom sedadle = sadnúť si.'); toast((touch ? 'Chodíš po rušni. Kruhom vľavo dole chodíš, ťahaním sa rozhliadaš.' : 'Chodíš po rušni: W A S D, myšou sa pozeráš. L pri sedačke = sadnúť si.') + (vlak.osob ? ' Strojovňou dozadu prídeš do vlaku, K ťa tam presunie hneď.' : '')); return; }
      const i = seats.findIndex((q) => Math.hypot(q.x - S.wx, q.z - S.wz) < 1.05); if (i < 0) { const q = cab.volne && cab.volne(S.wx, S.wz); if (vagon.oslov(q ? q.d : 9)) return; if (q) { S.ws = q; look.yaw = q.ry; look.pitch = 0; return; } return toast(cab.volne ? 'Tu nie je voľné miesto. Sadnúť si môžeš pri voľnom sedadle alebo na stanovišti.' : 'Sadnúť si môžeš len pri sedačke rušňovodiča.'); }
      if ((i === 0) !== (S.flip > 0)) { if (Math.abs(S.v) > 0.05) return toast('Na druhé stanovište si sadneš, až keď vlak stojí.'); act.cabin('sed'); } S.sit = i; look.yaw = look.pitch = 0; app.classList.remove('mt-walk');
    },
    /** rušeň nemá prechod do vozňov, hra ťa presunie */
    vlak() { if (peso.on) return Math.abs(peso.rych()) > 0.05 ? toast('Vlak ide. Do svojho rušňa sa vrátiš, až keď zastaví.') : peso.spat('Si späť na stanovišti svojho rušňa.'); if (S.view !== 0) act.view.call(null, 0); if (cab.salon) { S.ws = null; if (S.sit < 0 && cab.vSalone(S.wz)) { S.sit = S.flip > 0 ? 0 : 1; look.yaw = look.pitch = 0; app.classList.remove('mt-walk'); return toast('Si späť na stanovišti rušňovodiča.'); } S.sit = -1; S.wx = cab.salon.x; S.wz = cab.salon.z; look.yaw = Math.PI; look.pitch = 0; app.classList.add('mt-walk'); return toast(touch ? 'Si medzi cestujúcimi. Kruhom vľavo dole chodíš.' : 'Si medzi cestujúcimi: W A S D, L pri voľnom sedadle = sadnúť si, K = späť na stanovište.'); } if (!vlak.osob) return toast(vlak.voz.length ? 'Nákladným vlakom sa prejsť nedá. Osobný vlak vyberieš v menu.' : 'Rušeň ide bez vozňov. Súpravu vyberieš v menu.'); S.ws = null; if (vlak.car) { vlak.vstup(0); S.sit = S.flip > 0 ? 0 : 1; look.yaw = look.pitch = 0; app.classList.remove('mt-walk'); toast('Si späť na stanovišti rušňovodiča.'); return; }
      { const n = S.rv ? vlak.voz.length : 1; if (n > vlak.osob) return toast('Do vozňa sa odtiaľto prejsť nedá.'); vlak.vstup(n); S.wz = S.rv ? vlak.pred(n) : -vlak.pred(1); } S.sit = -1; S.wx = 0; look.yaw = S.rv ? 0 : Math.PI; look.pitch = 0; app.classList.add('mt-walk'); toast(touch ? 'Si vo vlaku. Kruhom vľavo dole chodíš, ťahaním sa rozhliadaš.' : 'Si vo vlaku: W A S D, L pri voľnom sedadle = sadnúť si, K = späť do rušňa.'); },
    karta() { odomkni(); kartaR.otvor(); },
    volba1() { udal.volba(0); }, volba2() { udal.volba(1); },
    chat() { if (!chat) return toast('Chat teraz nie je dostupný.'); odomkni(); chat.prepni(); },
    radio() { if (start.klaves('radio')) return; radio.toggle(); }, krok() { start.urob(); },
    help() { if (help.hidden) pomoc(); help.hidden = !help.hidden; mysou(); }, menu() { menu.hidden ? openMenu() : closeMenu(); }, horn(on) { snd.horn(on !== false); }, hud() { app.classList.toggle('mt-nohud'); },
  };
  for (const n of ['up', 'down', 'brake', 'release', 'emerg', 'rev', 'cabin', 'spriahlo', 'vyhL', 'vyhP', 'light', 'wiper', 'view', 'okno', 'krok', 'horn']) { const f = act[n]; act[n] = (...a) => (peso.on ? (n === 'view' ? peso.pohlad() : undefined) : f.apply(act, a)); } // mimo rušňa sa neovláda
  const kl = new Klavesy(store); kl.zmena = () => { vyPopis(); if (mn) mn.klav(); };
  const ONCE = { up: 0, down: 0 };
  if (cela.da()) addEventListener('keydown', (e) => { if (e.code === 'F11' && !e.repeat) { e.preventDefault(); cela.prepni(); } });
  addEventListener('keydown', (e) => {
    if (nac.on || (depo && depo.otv)) return; // v depe má klávesy depo
    if (e.code === 'F1') { e.preventDefault(); if (menu.hidden || !help.hidden) act.help(); else mn.otvor('ovl'); return; }
    if (e.code === 'Escape') { if (!help.hidden) help.hidden = true; else if (S.sleduj) sledujKoniec(); else if (!menu.hidden && mn.str && mn.str !== 'hrat') mn.otvor(mn.str === 'vlak' ? 'hrat' : ''); else if (S.run) act.menu(); return; }
    if (!S.run || !menu.hidden || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === '+' || e.key === '-' || e.code === 'NumpadAdd' || e.code === 'NumpadSubtract') { e.preventDefault(); return zoom(e.key === '-' || e.code === 'NumpadSubtract' ? 1.07 : 0.935); }
    const k = kl.akcia(e.code), ch = kl.chodza(e.code); if (k === undefined && !ch && !kl.je('beh', e.code)) return; e.preventDefault(); const pes = (S.sit < 0 && S.view === 0) || S.view === 4; if (S.sleduj && !/^(view|walk|vlak|map|hud)$/.test(k) && !(pes && ch)) return; held.add(e.code); if (!k || (pes && (ch || /^(up|down|vyh[LP])$/.test(k)))) return; if (e.repeat && !(k in ONCE)) return; act[k](true); hud(); if (/^(walk|vlak|view|cabin|von)$/.test(k)) mysou();
  });
  const held = new Set(); addEventListener('keyup', (e) => { held.delete(e.code); if (kl.je('horn', e.code)) snd.horn(false); });
  addEventListener('blur', () => { snd.horn(false); held.clear(); });
  /** L pri vonkajších dverách vozňa alebo kliknutie na ich tlačidlo: otvoriť alebo zatvoriť */
  const dvereL = (o, x, z, v, vys) => { const k = Dvere.vnutri(o, x, z, vys); return k ? prepniDv(k, v) : false; };
  const prepniDv = (k, v, von) => { if (Math.abs(v) > 0.05) { toast('Počas jazdy sú dvere zablokované. Otvoríš ich, až keď vlak zastaví.'); return true; } { const d = k.w.vd; if (d && d.drzi[k.i]) { toast('Práve tu nastupuje alebo vystupuje cestujúci na vozíku.'); return true; } if (von && peso.naPlosine()) { toast('Najprv zíď z plošiny.'); return true; } } const o = vlak.dvereV.prepni(k.w, k.i); if (o && k.w.t.dvv[k.i].pl) vlak.dvereV.uroven(k.w, k.i, von ? 0 : 1); if (k.w.t.dvv[k.i].pl) toast(o ? (von ? 'Dvere sa otvárajú, potom sa vysunie a spustí plošina.' : 'Dvere sa otvárajú a vysunie sa plošina. Keď zastane, vykroč na ňu.') : 'Plošina sa skladá, potom sa dvere zatvoria.'); else toast(o ? (von ? 'Dvere sa otvárajú, vojdi dnu.' : 'Dvere sa otvárajú, vykroč von. ' + (touch ? 'Sadnúť' : 'L') + ' = zatvoriť.') : 'Dvere sa zatvárajú.'); return true; };
  /** vozeň alebo diel jednotky, v ktorom hráč stojí */
  const mojVoz = () => (vlak.car ? vlak.voz[vlak.car - 1] : SPEC.osob && S.sit < 0 ? { G: diel() } : null);
  /** klik alebo ťuknutie na tlačidlo dverí; nx, ny = miesto na obrazovke −1 až 1 */
  const klikDvere = (nx, ny) => { let k, C = cabCam, v = S.v, von = 0; const w = peso.vo; if (peso.on && !w) { k = peso.priDverach(); C = cam; v = 0; von = 1; } else if (w) { k = w.ws ? null : Dvere.vnutri(w.car ? w.V.voz[w.car - 1] : peso.G(), w.x, w.z, w.car ? w.V.vys : w.cab.vys); v = peso.rych(); } else k = S.ws ? null : Dvere.vnutri(mojVoz(), S.wx, S.wz, vlak.car ? vlak.vys : cab.vys); return k && Dvere.mieri(C, nx, ny, von ? Dvere.tlVon(k) : Dvere.tlDnu(k)) ? prepniDv(k, v, von) : false; };
  function walkStep(dt) {
    if (S.sit >= 0 || S.view !== 0 || S.ws) return; const can = vlak.car ? (x, z) => vlak.can(x, z) : SPEC.osob ? (x, z) => cab.can(x, z) || Dvere.von(diel(), x, z, cab.vys) : cab.can, h = (a) => kl.drzi(a, held), f = h('chV') - h('chZ') + (S.tw || 0), r = h('chP') - h('chL') + (S.tr || 0); if (!f && !r) return;
    const l = Math.hypot(f, r), v = (h('beh') ? 2.6 : 1.5) * Math.min(1, l) * dt / l, s = Math.sin(look.yaw), c = Math.cos(look.yaw), dx = (-s * f + c * r) * v, dz = (-c * f - s * r) * v; let ok = 0; if (can(S.wx + dx, S.wz + dz)) { S.wx += dx; S.wz += dz; ok = 1; } else if (can(S.wx + dx, S.wz)) { S.wx += dx; ok = 1; } else if (can(S.wx, S.wz + dz)) { S.wz += dz; ok = 1; } if (ok) { S.steps = (S.steps || 0) + l * v; if (S.steps > 0.72) { S.steps = 0; snd.hit(0.10, 60); } S.bob = (S.bob || 0) + v * 8.6; }
    if ((vlak.car || SPEC.osob) && Math.abs(S.wx) > 1.45) { const s = S.wx < 0 ? -1 : 1; peso.vykroc(s); if (!peso.on) S.wx = s * 1.2; else mysou(); info(); return; }
    if ((vlak.car || SPEC.osob) && Math.abs(S.v) < 0.05 && performance.now() - (S.dvT || -1e9) > 25000) { const k = Dvere.vnutri(mojVoz(), S.wx, S.wz, vlak.car ? vlak.vys : cab.vys); if (k && !vlak.dvereV.otvorene(k.w, k.i)) { S.dvT = performance.now(); toast(touch ? 'Dvere otvoríš tlačidlom Sadnúť alebo ťuknutím na tlačidlo pri nich.' : 'L alebo klik na tlačidlo pri dverách = otvoriť dvere.'); } }
    if (!vlak.car) { const a = diel().rotation.y, n = prejdi(cab, S.wz); if (n !== null) { S.wz = n; look.yaw += a - diel().rotation.y; } }
    if (S.rv && !vlak.car) { if (S.wz < cab.dvereVoz + 0.1 && dz < 0 && S.wx > 0.6) { const n = vlak.voz.length; if (n > vlak.osob) return; vlak.vstup(n); S.wx = 0.9; S.wz = 10.2; snd.dvere(1, 0.8); toast('Si medzi cestujúcimi, K = späť na stanovište.'); } return; }
    if (vlak.car && vlak.car === vlak.voz.length && vlak.riadiaci && S.wz > 10.38 && dz > 0 && S.wx > 0.6) { // dvere na stanovište 951
      if (!S.rv) { S.wz = 10.3; if (!mozeRv()) return toast('Z tohto stanovišťa sa dajú riadiť len rušne 263 a 381.'); if (Math.abs(S.v) > 0.05) return toast('Na druhé stanovište prejdeš, až keď vlak stojí.'); if (start.k) return toast('Najprv dokonči oživenie rušňa.'); vlak.vstup(0); setRv(1); S.rev = 1; S.power = 0; S.brake = Math.max(4, S.brake); S.wheel = 0; pose(); info(); } else vlak.vstup(0); S.sit = -1; S.wx = 0.9; S.wz = cab.dvereVoz + 0.3; cab.nastavSek(1); snd.dvere(1, 0.8); toast('Si na stanovišti riadiaceho vozňa 951. L pri sedačke = sadnúť si.'); return; }
    if (!vlak.car && vlak.osob && S.wz > 6.6 && dz > 0 && (!cab.dvojity || cab.sek)) { vlak.vstup(1); S.wx = 0; S.wz = 0.9 - vlak.pol(1); look.yaw = Math.PI; snd.dvere(1, 1); toast('Si vo vlaku. Dvere sa otvárajú samy, K = späť na stanovište.'); return; }
    if (vlak.car && Math.abs(S.wz) > vlak.pol(vlak.car)) { const n = vlak.car + Math.sign(S.wz); if (n === 0 && S.rv) { S.wz = 0.15 - vlak.pol(1); } else if (n === 0) { vlak.vstup(0); if (cab.dvojity) cab.nastavSek(1); S.wx = cab.dvojity ? -0.96 : 0; S.wz = 6.25; look.yaw += 0; snd.dvere(1, 0.9); toast('Si v rušni. Strojovňou prejdeš dopredu na stanovište, alebo stlač K.'); } else if (n <= vlak.osob) { const o = vlak.voz[vlak.car - 1].G.rotation.y; S.wz = vlak.prechod(vlak.car, n, S.wz); vlak.vstup(n); look.yaw += o - vlak.voz[n - 1].G.rotation.y; toast(esc(vlak.voz[n - 1].t.m.nazov)); } }
  }

  // po vstaní (L) alebo vo vlaku sa pozerá pohybom myši, bez držania tlačidla
  const zamok = () => { if (touch || !cv.requestPointerLock || document.pointerLockElement === cv) return; try { const p = cv.requestPointerLock(); if (p && p.catch) p.catch(() => {}); } catch (e) { /* prehliadač nedovolil */ } }, odomkni = () => { if (document.pointerLockElement) document.exitPointerLock(); }, pesi = () => S.run && menu.hidden && help.hidden && (S.view === 4 || (S.view === 0 && (vlak.car > 0 || S.sit < 0)));
  document.addEventListener('mousemove', (e) => { if (document.pointerLockElement !== cv || !pesi()) return; const k = 0.0022 * fov / 62, c = (v) => Math.max(-150, Math.min(150, v)); look.yaw -= c(e.movementX) * k; look.pitch = Math.max(-1.2, Math.min(1.1, look.pitch - c(e.movementY) * k)); });
  const mysou = () => (pesi() ? zamok() : odomkni());
  const look = { yaw: 0, pitch: 0, dist: 24, oy: 2.45, op: 0.24 }, ptr = new Map(); let pinch = 0;
  cv.addEventListener('pointerdown', (e) => { if (pesi() && !touch) { if (document.pointerLockElement === cv) { if (klikDvere(0, 0)) return; if (S.view !== 4) stlac(e); } else zamok(); return; } posun = 0; if (!ptr.size && S.view !== 4) stlac(e); else chyt = null; cv.setPointerCapture(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]); pinch = 0; });
  cv.addEventListener('pointermove', (e) => {
    if (document.pointerLockElement === cv) return; if (!ptr.size && e.pointerType === 'mouse') { const [id, x, y] = podM(e); prv.ukaz(id, x, y); cv.style.cursor = id ? 'pointer' : ''; return; }
    if (chyt && chyt.k && ptr.size === 1) { const n = Math.max(0, Math.min(10, Math.round(chyt.v0 + (chyt.y0 - e.clientY) / 16))); if (Math.abs(e.clientY - chyt.y0) > 6) chyt.m = 1; if (chyt.m && n !== S[chyt.k[1]]) { if (chyt.id === 'pbrzda') prv.pbrzda(n); else dot[chyt.k[0]](n); hud(); } prv.obnov(); return; }
    const p = ptr.get(e.pointerId); if (!p) return; posun += Math.abs(e.clientX - p[0]) + Math.abs(e.clientY - p[1]); if (posun > 7 && chyt && chyt.id !== 'hukacka') { chyt = null; prv.ukaz(null); } const dx = e.clientX - p[0], dy = e.clientY - p[1]; ptr.set(e.pointerId, [e.clientX, e.clientY]);
    if (ptr.size === 2) { const [a, b] = [...ptr.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) zoom(pinch / d); pinch = d; return; }
    if (S.view === 3) { look.fa = Math.max(0.12, Math.min(Math.PI - 0.1, look.fa - S.okno * S.flip * dx * 0.0035)); look.fp = Math.max(-0.9, Math.min(0.6, look.fp + dy * 0.003)); return; }
    if (S.view === 0 || S.view === 4) { look.yaw += dx * 0.0035; if (S.view === 0 && S.sit >= 0 && !vlak.car) look.yaw = Math.max(-2.6, Math.min(2.6, look.yaw)); look.pitch = Math.max(-1.1, Math.min(0.8, look.pitch + dy * 0.003)); } else { look.oy -= dx * 0.006; look.op = Math.max(0.03, Math.min(1.4, look.op + dy * 0.005)); }
  });
  const up = (e) => { if (touch && e.type === 'pointerup' && ptr.size === 1 && posun < 8 && pesi()) { const r = cv.getBoundingClientRect(); if (klikDvere((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2)) chyt = null; } pusti(e, e.type === 'pointerup'); ptr.delete(e.pointerId); pinch = 0; if (e.pointerType !== 'mouse') setTimeout(() => { if (!chyt) prv.ukaz(null); }, 1600); }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  // prvky v kabíne: bublina pri kurzore, klik, ťahanie pák; pri chôdzi mieri stred obrazovky
  const rozhlas = new Rozhlas({ snd, net, S, cam, center, get ai() { return ai; }, url: CFG.track.replace(/siet\/$/, 'hlasy/') + 'index.json?' + CFG.version, graf: () => graf, cp: () => (S.online && online && online.cp) || null, zab: () => online && online.zabrate(), vezie: () => vlak.vezie, dalsia: () => I.st, vozen: () => !!vlak.car, osob: () => !!SPEC.osob }); radio.nahravka = (k) => rozhlas.prehraj([k], 'radio', 1);
  const start = new Start(app, { S, snd, radio, esc, toast: (t, c) => toast(t, c), cab: () => cab, cam: cabCam, hud: () => hud(), online: () => (S.online ? online : null), stanica: () => (net.stations[sel.st] || {}).name || '', vlak: () => (S.online && online && online.cp && online.cp.cislo) || (model.cislo || '350 001').replace(/-\d$/, '') }), startuj = () => { if ((S.plne || store.get('start', 1)) && start.zacni(model)) { prv.otoc(); look.pitch = -0.2; } };
  const prv = new Prvky(app, { start: (id) => start.klik(id), S, act, snd, toast, cab: () => cab, cam: cabCam, vozen: () => vlak.car > 0, udaje: () => udaje, hodnota: (id) => prist.hodnota(id), ostrek: () => { stier.ostrek(); snd.puff(0.05, 0.7); }, dot: { tah: (v) => dot.tah(v), brzda: (v) => dot.brzda(v) } });
  const prist = new Pristroje({ S, snd, start, VYCH, P: () => prv.P, toast: (t, c) => toast(t, c), cab: () => cab, spec: () => SPEC, vlak: () => vlak, tlak: () => model.tlak || 8.5, pocasie, tunel: () => S.front && tunnel(), noc: () => sky.night, ot: () => diesel.ot, voda: () => diesel.voda });
  const poruchy = new Poruchy({ app, S, snd, toast: (t, c) => toast(t, c), esc, start, prist, prv, spec: () => SPEC, noc: () => sky.night, zap: () => !!store.get('poruchy', 1) && zaned.d === null && !cataT.m && !S.start && !udal.bezi && !neh.bezi && !vPretekoch() && !S.bezN && !S.sleduj && !turbo() && !odprac.akt && !(I.st && I.st.d < 900) }); prist.h.poruchy = poruchy;
  const zrk = new Zrkadla({ scene, renderer, S, id: () => model.zaklad || model.id, cab: () => cab, nizka: () => qn === 'low', sirka: () => sirkaR(model.id, SPEC) });
  let chyt = null, posun = 0;
  const podM = (e) => { const r = cv.getBoundingClientRect(), z = document.pointerLockElement === cv, x = z ? r.width / 2 : e.clientX - r.left, y = z ? r.height / 2 : e.clientY - r.top; return [menu.hidden && help.hidden ? prv.najdi(x / r.width * 2 - 1, 1 - y / r.height * 2) : null, x, y]; };
  const PAKY = { tah: ['tah', 'power'], brzda: ['brzda', 'brake'], pbrzda: ['pbrzda', 'pb'] };
  const stlac = (e) => { const [id, x, y] = podM(e); prv.ukaz(id, x, y); if (!id) return false; chyt = { id, y0: e.clientY, y: e.clientY, k: PAKY[id], v0: S[(PAKY[id] || [])[1]], b: e.button, m: 0 }; if (id === 'hukacka') snd.horn(true); return !!PAKY[id] || id === 'hukacka'; };
  const pusti = (e, klik) => { const c = chyt; chyt = null; if (!c) return; if (c.id === 'hukacka') return snd.horn(false); if (!klik || c.m) return; prv.klik(c.id, c.b === 2 ? -1 : 1); hud(); if (/^(vstat|pohlad)$/.test(c.id)) { mysou(); prv.ukaz(null); } else prv.obnov(); };
  cv.addEventListener('contextmenu', (e) => e.preventDefault()); cv.addEventListener('pointerleave', () => { if (!chyt) prv.ukaz(null); cv.style.cursor = ''; });
  document.addEventListener('mousemove', () => { if (document.pointerLockElement === cv && S.sit < 0) { const [id, x, y] = podM(null); if (id || prv.id) prv.ukaz(id, x, y); } });
  const zoom = (k) => { if (S.view === 3) look.ff = Math.max(22, Math.min(75, look.ff * k)); else if (S.view === 0) fov = Math.max(30, Math.min(75, fov * k)); else look.dist = Math.max(11, Math.min(600, look.dist * k)); };
  let fov = 62; let kol = 0, kolT = 0;
  // koliesko je jedna páka: hore odbrzdí a pridá ťah, dole ťah uberie a od nuly brzdí; s Ctrl, v menu a pri chôdzi približuje
  cv.addEventListener('wheel', (e) => { e.preventDefault(); const d = (e.deltaY || e.deltaX) * (e.deltaMode ? 33 : 1); if (e.ctrlKey || e.metaKey || !S.run || !menu.hidden || S.sleduj || S.view === 4 || (S.view === 0 && S.sit < 0)) return !e.ctrlKey && S.view === 4 && peso.priblizenie(d > 0 ? 1.12 : 0.89) ? undefined : zoom(d > 0 ? 1.1 : 0.91); if (e.timeStamp - kolT > 300 || Math.sign(d) !== Math.sign(kol)) kol = 0; kolT = e.timeStamp; kol += d; if (Math.abs(kol) < 60) return; act[kol > 0 ? 'down' : 'up'](); kol = 0; hud(); }, { passive: false });

  // ------------------------------------------------------------ kamery
  const side = { pos: null }, lp = new THREE.Vector3(), eu = new THREE.Euler();
  let opE = null, camT = 0;
  function camera() {
    if (S.view === 3 && (!S.run || Math.abs(S.v) > 0.08 || !S.okno || look.fa === undefined || S.havaria)) { S.view = 0; app.dataset.view = 0; } // vlak sa pohol: späť do kabíny
    if (S.run && S.view !== 1) opE = null; const nr = S.view === 3 ? 0.15 : S.view === 4 && !peso.vo ? 0.22 : 0.5; if (cam.near !== nr) cam.near = nr;
    const cabv = S.run && S.view === 0, vz = cabv ? vlak.car : -1; loco.body.visible = vz !== 0 || !!S.rv; loco.bogies.forEach((b) => { b.visible = vz !== 0 || !!S.rv; }); vlak.voz.forEach((v, i) => { v.G.visible = vz !== i + 1 && !(S.rv && vz === 0 && i === vlak.voz.length - 1); });
    cam.fov = cabv ? fov : S.view === 3 ? look.ff : S.view === 2 && S.run ? side.fov || 40 : 50;
    if (cabv) {
      cabCam.far = vz || cab.vyska ? 70 : 20;
      const k = Math.min(1, Math.abs(S.v) / 35), by = Math.sin(S.dist * 1.7) * 0.003 * k + Math.sin(S.dist * 0.53) * 0.0035 * k, st = S.sit < 0, w = S.ws, q = w ? { x: w.x, z: w.z, yaw: 0 } : st ? { x: S.wx, z: S.wz, yaw: 0 } : cab.seats[S.sit];
      lp.set(q.x + Math.sin(S.dist * 0.4) * 0.002 * k, (w ? (vlak.car ? w.y ?? PODLAHA : w.y ?? cab.F ?? PODLAHA) + 1.2 : st ? (vlak.car ? vlak.podl(S.wx, S.wz) + 1.66 : cab.eyeStand + (cab.vyska ? cab.vyska(S.wz, S.wx) : 0)) + Math.sin(S.bob || 0) * 0.018 : cab.eyeSit) + by, q.z); if (cab.dvojity && !st && cab.sek !== (S.flip > 0 ? 0 : 1)) cab.nastavSek(S.flip > 0 ? 0 : 1); const O = vz ? vlak.voz[vz - 1].G : diel(); eu.set(look.pitch - (st ? 0.05 : 0.13), q.yaw + look.yaw, 0, 'YXZ'); jazda1.kam(hlava); lp.x += hlava.x; lp.y += hlava.y; lp.z += hlava.z * S.flip; eu.x += hlava.p * Math.cos(eu.y) * S.flip; eu.z = hlava.r * Math.cos(eu.y);
      cabCam.fov = fov; cabCam.position.copy(lp); cabCam.quaternion.setFromEuler(eu); cabCam.updateProjectionMatrix();
      cam.position.copy(lp).applyQuaternion(O.quaternion).add(O.position); cam.quaternion.copy(O.quaternion).multiply(cabCam.quaternion);
    } else if (S.view === 4 && peso.on) { peso.kamera(cam, cabCam, fov);
    } else if (S.view === 3) {
      const O = vedie(), A = S.flip > 0 ? look.fa : Math.PI - look.fa; { const o = cab.okno || [1.76, 3.12, -6.62, 6.62]; lp.set(S.okno * o[0], o[1], S.flip > 0 ? o[2] : o[3]); } eu.set(look.fp, -S.okno * A, 0, 'YXZ'); cabCam.quaternion.setFromEuler(eu); cam.position.copy(lp).applyQuaternion(O.quaternion).add(O.position); cam.quaternion.copy(O.quaternion).multiply(cabCam.quaternion);
    } else if (S.view === 2 && S.run) {
      if (!side.pos || side.pos.distanceTo(center) > side.max) {
        const sg = S.v < -0.05 ? -1 : 1, P = net.ahead(sg > 0 ? S.front : S.rear, sg, 95), p = P[P.length - 1], sq = p.from + p.sign * Math.min(p.len, Math.max(0, 90 - p.d0)), q = net.at(p.e, sq); q.y0 = net.y(p.e, sq);
        let best = null; for (const o of [6, -6, 8.5, -8.5, 12, -12, 18, -18, 30, -30, 3.2, -3.2]) { const x = q.x - q.tz * o, z = q.z + q.tx * o, h = Math.max(land.y(x, z, -99) + 2, q.y0 + 1.4); let n = net.near(x, z, 9); if (land.hit(x, h, z, center.x, center.y + 2.5, center.z)) n -= 20; if (!best || n > best.n + 1) best = { x, z, n }; if (n > 4.5) break; }
        side.pos = new THREE.Vector3(best.x, 0, best.z); side.pos.y = Math.max(land.y(best.x, best.z, -99) + 2, net.y(p.e, p.from + p.sign * Math.min(p.len, Math.max(0, 90 - p.d0))) + 1.4); side.max = Math.max(110, side.pos.distanceTo(center) + 15);
      }
      cam.position.copy(side.pos); const d = side.pos.distanceTo(center); side.fov = Math.max(14, Math.min(58, 1500 / Math.max(20, d))); cam.lookAt(center.x, center.y + 2.2, center.z);
    } else {
      if (!S.run && mn && !mn.str.replace(/hrat|karta/, '')) look.oy += 0.0006; const y = S.yaw + look.oy, d = look.dist, P = (w, o) => [center.x - Math.sin(w) * Math.cos(o) * d, center.y + 2.0 + Math.sin(o) * d, center.z - Math.cos(w) * Math.cos(o) * d], free = (w, o) => { const p = P(w, o); return !land.hit(center.x, center.y + 3, center.z, p[0], p[1], p[2]); }, need = (w) => { let o = look.op; while (o < 1.35 && !free(w, o)) o += 0.06; return o; };
      // budovy: kamera sa zdvihne ponad ne, s predstihom, aby to bolo plynulé
      const now = performance.now(), dt = Math.min(0.1, (now - (camT || now)) / 1000), want = Math.max(need(y), need(y + 0.16), need(y - 0.16)); camT = now; if (opE === null) opE = want; opE += (want - opE) * (1 - Math.exp(-dt * (want > opE ? 5 : 2))); if (!free(y, opE)) opE = Math.max(opE, need(y));
      const q = P(y, opE); cam.position.set(q[0], q[1], q[2]); cam.position.y = Math.max(cam.position.y, center.y + 0.6, land.y(cam.position.x, cam.position.z, -99) + 1.2); cam.lookAt(center.x, center.y + 2.0, center.z);
    }
    { const w = innerWidth, h = innerHeight, m = !menu.hidden && !S.run && !depo.otv; if (m) cam.setViewOffset(w, h, w > 900 ? -w * 0.13 : 0, w > 900 ? h * 0.13 : w < h ? h * 0.2 : 0, w, h); else if (cam.view && cam.view.enabled) cam.clearViewOffset(); }
    cam.updateProjectionMatrix();
  }

  // ------------------------------------------------------------ prístroje v kabíne
  const diesel = new Diesel(scene, S); let udaje = { v: 0, kv: 0, i1: 0, pipe: 5, cyl: 0, km: 0 };
  const LV = { power: 0, brake: 0, rev: 0 };
  function dash() {
    const kmh = Math.abs(S.v) * 3.6, st = I.st && net.stations[I.st.i], el = net.edges[S.front.e].el;
    const D = udaje = { time: clock(), zap: S.riad !== 0, vzd: S.vzd, dir: S.rev > 0 ? 'VPRED' : S.rev < 0 ? 'VZAD' : 'NULA', st: st ? st.name : '', sd: st ? dist(Math.max(0, I.st.d)) : '', nl: I.nl ? 'o ' + dist(I.nl.d) + ': ' + I.nl.v + ' km/h' : '', sw: I.sw ? 'Výhybka o ' + dist(I.sw.d) + ' ' + ['▲ rovno', '► vpravo', '◄ vľavo'][(I.sw.dir + 3) % 3] : '', gr: Math.abs(S.pitch) > 0.0008 ? (S.pitch > 0 ? 'Stúpanie ' : 'Klesanie ') + Math.round(Math.abs(S.pitch) * 1000) + ' ‰' : 'Rovina',
      v: kmh, km: S.dist / 1000, lim: I.lim, over: kmh > I.lim + 3, ciel: I.nl ? I.nl.d : I.st ? Math.max(0, I.st.d) : -1, kv: el && !S.bezN && S.zbv >= 0.98 ? 3.05 - S.tract * 0.25 : 0, hv: S.hv, vk: prv.P.vlakkur || 0, osv: S.osv, sed: S.sit >= 0 ? S.sit : cab.dvojity ? cab.sek : S.wz < (cab.os || 0) ? 0 : 1, i1: S.tract * 760, ia: S.tract * (prv.P.radenie === 2 ? 0 : 760), ib: S.tract * (prv.P.radenie === 1 ? 0 : 745), kn: Math.abs(S.F || 0) / 1000, ...(SPEC.electric ? null : diesel.stav), pipe: S.emerg ? 0 : 5 - S.brake * 0.15, cyl: Math.max(S.cyl, (S.pb || 0) * 0.4), power: S.power, brake: S.brake, emerg: S.emerg }; cab.panel(D, Math.max(sky.night, tunnel() ? 1 : 0)); prv.obnov();
  }
  const clock = () => { const h = (S.hour + S.t / 3600 + 24) % 24; return String(Math.floor(h)).padStart(2, '0') + ':' + String(Math.floor(h * 60 % 60)).padStart(2, '0'); };
  const dist = (d) => (d >= 1000 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : Math.round(d / 10) * 10 + ' m');

  // ------------------------------------------------------------ HUD
  let dot = null; app.innerHTML = ''; app.append(cv, radio.el); if (chat) app.append(chat.el);
  const ui = el('div', 'mt-ui'), fps = el('div', 'mt-fps'); app.append(ui, fps); let fN = 0, fT = 0;
  ui.innerHTML = `<div class="mt-next"><p class="ry"><b data-k="v">0</b> km/h<i data-k="lim"></i></p><p><b data-k="st"></b> <span data-k="sd"></span></p><p data-k="tb" class="nv"></p><p data-k="zk" class="vp bad"></p><p data-k="kn"></p><p data-k="nl2"></p><p data-k="nav" class="nv"></p><p data-k="vpred" class="vp"></p><p data-k="tr"></p><p data-k="cas" class="cs"></p></div>
    <div class="mt-map"></div>
    <div class="mt-toast" role="status"></div>`;
  const nap0 = document.createElement('div'); nap0.className = 'mt-nap'; nap0.hidden = true; nap0.innerHTML = '<p></p><div><button type="button" data-n="1">Jazdiť aj bez prúdu</button><button type="button" data-n="0">Zostať stáť</button></div>'; ui.append(nap0); nap0.onclick = (e) => { const n = e.target.dataset.n; if (n === undefined) return; nap0.hidden = true; if (+n) { S.napVsade = 1; S.bezN = 0; toast('V tejto jazde rušeň pôjde aj bez správneho troleja. Natrvalo to zmeníš v nastaveniach.'); } else S.napP = 1; };
  const vyEl = document.createElement('div'); vyEl.className = 'mt-vy'; vyEl.hidden = true; vyEl.innerHTML = '<button type="button" data-q="-1" aria-label="Výhybka vľavo">◄ Q</button><div><small></small><b></b></div><button type="button" data-q="1" aria-label="Výhybka vpravo">E ►</button>'; ui.appendChild(vyEl); vyEl.onclick = (e) => { const b = e.target.closest('[data-q]'); if (b) { vyhybka(+b.dataset.q); b.blur(); vyPanel(); } };
  const vyPopis = () => { const B = vyEl.querySelectorAll('button'); B[0].textContent = '◄ ' + kl.prve('vyhL'); B[1].textContent = kl.prve('vyhP') + ' ►'; }; vyPopis();
  function vyPanel() { const w = I.sw, ok = smieVyh() && !S.start && w && w.d < 3000; vyEl.hidden = !ok; if (!ok) return; const B = vyEl.querySelectorAll('button'); vyEl.querySelector('small').textContent = 'Výhybka o ' + dist(Math.max(0, w.d)); vyEl.querySelector('b').textContent = ['vľavo', 'rovno', 'vpravo'][w.dir + 1]; const pod = w.d < I.over + 1; B[0].disabled = pod || w.pos <= 0; B[1].disabled = pod || w.pos >= w.n - 1; }
  const K = {}; ui.querySelectorAll('[data-k]').forEach((e) => { K[e.dataset.k] = e; });
  ui.querySelectorAll('[data-a]').forEach((b) => { const a = b.dataset.a; let rep; const off = () => { clearInterval(rep); if (a === 'horn') snd.horn(false); S.tw = 0; };
    b.addEventListener('pointerdown', (e) => { e.preventDefault(); if (S.sit < 0 && S.view === 0 && (a === 'up' || a === 'down')) { S.tw = a === 'up' ? 1 : -1; return; } act[a](true); hud(); if (a === 'up' || a === 'down') rep = setInterval(() => { act[a](); hud(); }, 260); }); b.addEventListener('pointerup', () => { off(); if (a === 'walk' || a === 'vlak') mysou(); }); b.addEventListener('pointerleave', off); b.addEventListener('pointercancel', off); b.addEventListener('keydown', (e) => { if (e.code === 'Enter') { act[a](true); hud(); if (a === 'horn') setTimeout(off, 600); } }); });
  const toastE = ui.querySelector('.mt-toast'); let tt; function toast(h, c = '') { toastE.innerHTML = kl.text(bezKlaves(h)); toastE.className = 'mt-toast on ' + c; clearTimeout(tt); tt = setTimeout(() => { toastE.className = 'mt-toast'; }, 4200); }
  dot = new Dotyk(app, { S, act, snd, vozne: () => (S.run && !S.sleduj ? spr.popis : ''), hud: () => hud(), mysou: () => mysou() }); dot.pult(model);
  const set = (k, v) => { if (K[k]._v !== v) { K[k]._v = v; K[k].textContent = v; } };
  function hud() {
    app.classList.toggle('mt-online', !!S.online); if (dot) dot.krok();
    const kmh = Math.abs(S.v) * 3.6; set('v', String(Math.round(kmh))); set('lim', String(I.lim)); set('nl2', I.nl ? 'o ' + dist(I.nl.d) + ' bude ' + I.nl.v + ' km/h' : ''); K.v.parentNode.classList.toggle('bad', kmh > I.lim + 3);
    set('st', I.st ? net.stations[I.st.i].name : I.end !== null ? 'Koniec koľaje' : '–'); set('tb', turbo() ? 'Šinkanzen 666' : ''); set('zk', S.zla ? 'Nesprávna koľaj' : napSlovo()); set('kn', I.kn && I.kn.d < 1200 && vlak.vezie ? 'Koniec nástupišťa o ' + dist(I.kn.d) : ''); set('sd', I.st ? dist(Math.max(0, I.st.d)) : I.end !== null ? dist(I.end) : '');
    set('cas', [clock(), pocasie.popis(), pocasie.slovo()].filter(Boolean).join(' · ')); set('vpred', ai.pred ? (ai.pred.vrak ? 'Havária na trati' : ai.pred.oproti ? 'Oproti ide ' + ai.pred.cislo : 'Pred tebou ' + ai.pred.cislo) + ', ' + dist(ai.pred.d) : ''); K.vpred.classList.toggle('bad', !!ai.pred && (ai.pred.oproti || ai.pred.d < 60 + S.v * S.v * 0.9)); { const q = S.run && navest.text(); set('nav', q ? q[0] + ' o ' + dist(q[1]) : ''); K.nav.dataset.s = q ? q[2] : ''; }
set('tr', trasa && !S.online ? 'Trasa: ' + net.stations[trasa.st[trasa.st.length - 1]].name : '');
  }

  // ------------------------------------------------------------ mapa trate
  const nastavMapu = (m) => { mapMode = m; app.dataset.map = m; mapa.nastav(m); if (m === 1) odomkni(); else mysou(); };
  const HL = new Hladanie(net, CFG.obce);
  const mapa = new Mapa(ui.querySelector('.mt-map'), { odst: () => spr.vsetky, noc: () => sky.night > 0.45, S, net, I, center, store, esc, ai, online: () => (S.online ? online : online && { tr: online.tr }), trasa: () => (S.online ? null : trasa), rucne, hraci: () => online, klik: (x, y) => mapaKlik(x, y), rezim: (m) => nastavMapu(m) });
  const hladac = new HladacMapy(ui.querySelector('.mt-map'), { hl: HL, esc, stav: () => ({ idem: S.run && !S.sleduj, online: S.online }), ukaz: (r) => mapa.ukaz(r), trasa: (i) => trasaDoStanice(i), zacni: (i) => { nastavMapu(0); choose(i); } });
  let mapMode = mapa.mode; const mT = (x, z) => (mapa.T ? mapa.T(x, z) : [0, 0]), sizeMap = () => mapa.velkost(), drawMap = () => mapa.kresli();

  // ------------------------------------------------------------ menu a nápoveda
  const menu = el('div', 'mt-menu'), help = el('div', 'mt-help'); help.hidden = true; app.append(menu, help);
  const teplá = Math.max(0, net.stations.findIndex((s) => s.name === 'Liptovská Teplá')); const sel = { st: teplá, east: true, hour: store.get('hodina2', 'teraz') };
  menu.classList.add('mt-hm'); menu.innerHTML = menuHtml({ esc, cfg: CFG, qual: QUAL, supravy: SUPRAVY, sup, roky: ROKY, pocasie, typy: TYPY, hodiny: HOURS, stanica: net.stations[teplá].name, get: (k, d) => store.get(k, d), profil: CFG.hrac ? profilHtml(CFG.hrac.profil, CFG.hrac.meno, esc) : '', sk: snd.sk, vol: snd.vol, cela: cela.da(), touch });
  prihlasovanie(app, CFG, esc, (t, c) => toast(t, c));
  const pomoc = () => { help.innerHTML = `<div class="mt-card mt-pom"><h2>Ovládanie</h2><div class="kly">${klavHtml(kl, false)}<div class="kls"><h3>Myš a stále klávesy</h3><div class="klr"><span>Koliesko: hore pridá ťah, dole brzdí</span></div><div class="klr"><span>S Ctrl približuje a odďaľuje</span><kbd>+ / −</kbd></div><div class="klr"><span>Ukáž na prvok v kabíne: klik ho prepne, páku ťaháš</span></div><div class="klr"><span>Ťahaním sa rozhliadaš, po vstaní stačí myšou hýbať</span></div><div class="klr"><span>Vo veľkej mape klik na stanicu nastaví trasu, hore sa dá hľadať obec alebo stanica</span></div><div class="klr"><span>Menu</span><kbd>Esc</kbd></div>${cela.da() ? '<div class="klr"><span>Celá obrazovka</span><kbd>F11</kbd></div>' : ''}</div></div><div class="go"><button class="main">Rozumiem</button><button data-zmen>Zmeniť klávesy</button></div></div>`; help.querySelector('.main').onclick = () => { help.hidden = true; mysou(); }; help.querySelector('[data-zmen]').onclick = () => { help.hidden = true; openMenu(); mn.otvor('ovl'); }; };
  const M = (k) => menu.querySelector(`[data-m="${k}"]`), mark = () => { for (const [k, v] of [['east', sel.east ? '1' : '0'], ['hour', String(sel.hour)], ['q', vlast.on ? 'vl' : qn], ['tien', tienov()]]) M(k).querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === v)); posuv(); };
  const again = () => { if (!S.run && S.ready) place(sel.st, sel.east); };
  // výber stanice: hľadanie bez diakritiky v zozname celej SR
  const inp = M('st'), list = menu.querySelector('.list'), names = net.stations.map((q, i) => [fold(q.name), i]); let cur = 0;
  const showList = () => { const q = fold(inp.value.trim()), all = inp.dataset.all === '1', r = names.filter(([n]) => all || n.includes(q)).sort((a, b) => (all ? 0 : b[0].startsWith(q) - a[0].startsWith(q)) || net.stations[a[1]].halt - net.stations[b[1]].halt || a[0].localeCompare(b[0], 'sk')).slice(0, 60); const O = all || !q ? [] : HL.najdi(inp.value, 0, 12).ob; cur = 0; list.innerHTML = r.length || O.length ? r.map(([, i], k) => `<button type="button" data-i="${i}"${k ? '' : ' class="on"'}>${esc(net.stations[i].name)}${net.stations[i].halt ? '<small> zastávka</small>' : ''}</button>`).join('') + O.map((o, k) => `<button type="button" data-i="${o.st}"${k || r.length ? '' : ' class="on"'}>${esc(o.n)}<small> ${o.druh}, najbližšia stanica ${esc(net.stations[o.st].name)} ${kmt(o.d)}</small></button>`).join('') : '<em>Taká stanica ani obec v zozname nie je.</em>'; list.hidden = false; };
  // Robo: počas jazdy sa vlak neopustí výberom v menu – stanica, rušeň a súprava sa použijú až po „Opustiť vlak“
  let novaSt = false; const jazdim = () => S.run && !S.sleduj;
  const choose = (i) => { list.hidden = true; inp.value = net.stations[i].name; if (i === sel.st && S.ready) return; if (jazdim()) { sel.st = i; novaSt = true; toast('Stanicu <b>' + esc(net.stations[i].name) + '</b> použiješ, keď opustíš vlak.'); return; } sel.st = i; S.run = false; app.classList.remove('mt-walk'); M('back').hidden = true; markR(); look.oy = 0.62; look.op = 0.12; look.dist = 21; goTo(i, sel.east); };
  inp.onfocus = () => { HL.nacitaj(() => { if (document.activeElement === inp) showList(); }); inp.select(); inp.dataset.all = '1'; showList(); }; inp.oninput = () => { inp.dataset.all = ''; showList(); }; inp.onblur = () => setTimeout(() => { list.hidden = true; inp.value = net.stations[sel.st].name; }, 180);
  list.addEventListener('pointerdown', (e) => { const b = e.target.closest('[data-i]'); if (b) { e.preventDefault(); choose(+b.dataset.i); inp.blur(); } });
  inp.onkeydown = (e) => { const b = [...list.querySelectorAll('button')]; if (e.key === 'Enter') { e.preventDefault(); if (b[cur]) { choose(+b[cur].dataset.i); inp.blur(); } } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (b[cur]) b[cur].className = ''; cur = Math.max(0, Math.min(b.length - 1, cur + (e.key === 'ArrowDown' ? 1 : -1))); if (b[cur]) { b[cur].className = 'on'; b[cur].scrollIntoView({ block: 'nearest' }); } } else if (e.key === 'Escape') inp.blur(); e.stopPropagation(); };
  /** vymení rušeň v hre; pri sledovaní iného hráča len dočasne */
  const zamenRusen = (id) => { if (S.rv) setRv(0); const r = najdiRusen(id); if (!r || r === model) return false; scene.remove(loco.body, loco.head, ...loco.bogies); model = r; SPEC = specHraca(r); loco = r.exterier(); cab = r.interier(); stier = new Stierace(cab); mojeHalo = halo(loco, false); dot.pult(r); naterLoko(); scene.add(loco.body, loco.head, ...loco.bogies); vlak.ids = null; return true; }, vymenRusen = (id) => { store.set('rusen', id); if (jazdim()) return toast('Rušeň sa vymení, keď opustíš vlak.'); const v = SUPRAVY_MUV.some((q) => q.id === sup.id), chce = jeMuv(id) ? !v && sup.voz.length && 'muvoprava' : zaMotorom(id).length ? !smieTahat(id, sup.voz) && 'motorak1' : (v || (sup.id.startsWith('motorak') && !jeVozen(id))) && 'osobny', n = chce && SUPRAVY.find((q) => q.id === chce); if (n) { sup = n; store.set('supr', n.id); M('supr').value = n.id; } if (zamenRusen(id) || n) again(); markR(); }; M('rusen').onchange = (e) => vymenRusen(e.target.value); // motorový vozík osobný vlak neutiahne
  // rušne podľa kategórie a abecedy; k = zvolená kategória
  const zoznamRus = (id, k = store.get('katr', '')) => { const S = skupiny(RUS, KAT_RUSNE, katRusna); if (!S.some((q) => q[0] === k && q[2].some((r) => r.id === id))) k = ''; M('katr').innerHTML = prepinac(S, k); M('rusen').innerHTML = moznosti(S.filter((q) => !k || q[0] === k), id, esc); }; zoznamRus(model.id);
  M('katr').onclick = (e) => { const b = e.target.closest('[data-k]'); if (!b) return; const k = b.dataset.k, L = skupiny(RUS, KAT_RUSNE, katRusna, k); let id = M('rusen').value; if (k && !L[0][2].some((r) => r.id === id)) { id = L[0][2][0].id; vymenRusen(id); } store.set('katr', k); zoznamRus(id, k); const n = M('katr').querySelector(`[data-k="${k}"]`); if (n) n.focus({ preventScroll: true }); };
  M('supr').onchange = (e) => { store.set('supr', e.target.value); sup = SUPRAVY.find((q) => q.id === e.target.value); if (sup.moj && sup.rus && najdiRusen(sup.rus)) { vymenRusen(sup.rus); zoznamRus(sup.rus); } again(); if (!S.run) pripravGpu(); };
  M('east').onclick = (e) => { if (e.target.dataset.v) { sel.east = e.target.dataset.v === '1'; mark(); again(); } };
  for (const [m, q] of [['rok', 'rok'], ['poc', 'typ']]) M(m).onchange = (e) => { pocasie.volba[q] = e.target.value; store.set('pocasie', pocasie.volba); pocasie.a = null; pocasie.pok = 0; obdobieKrajiny(); obloha(); };
  const volba = (k, f) => { M(k).onclick = (e) => { const v = e.target.dataset.v; if (v === undefined) return; M(k).querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === e.target))); f(v); }; };
  volba('start', (v) => store.set('start', +v));
  volba('napaj', (v) => { napSkut = +v; store.set('napajanie', napSkut); napText(); });
  volba('ostr', (v) => { ostr = v; store.set('ostrost', ostr); scale = zacScale(); slow = rychle = 0; size(); usporit(0); });
  // zvuk: na slabšom telefóne sa úsporný režim zapne sám
  const zvRezim = () => { const k = store.get('zvkv', 'auto'), slaby = touch && ((navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 3); snd.rezim(k === 'usporna' || (k === 'auto' && slaby) ? 1 : 0, +store.get('sluch', 0) ? 1 : 0); }; zvRezim(); volba('zvkv', (v) => { store.set('zvkv', v); zvRezim(); }); volba('sluch', (v) => { store.set('sluch', +v); zvRezim(); });
  const ZVPR = { kabina: { lok: 0.55, jazda: 0.6, okolie: 0.7, priroda: 0.6, huk: 0.8 }, okolie: { lok: 0.7, jazda: 0.85, okolie: 1.35, priroda: 1.5, stan: 1.2 } }; M('zvpr').onclick = (e) => { const p = ZVPR[e.target.dataset.v]; if (!p) return; M('zv').querySelectorAll('[data-z]').forEach((q) => { const k = q.dataset.z, v = p[k] ?? 1; q.value = v; snd.setSk(k, v); }); store.set('zvuky', snd.sk); ukaz(e.target.dataset.v === 'okolie' ? 'priroda' : 'lok'); };
  volba('poru', (v) => { store.set('poruchy', +v); if (!+v) poruchy.reset(); });
  volba('udal', (v) => store.set('udalosti', +v));
  volba('kyv', (v) => store.set('kyvanie', +v)); volba('noc', (v) => { store.set('noc', +v); obloha(); });
  volba('ai', (v) => { store.set('aivlaky', +v); ai.zap = !!+v; });
  M('hour').onclick = (e) => { if (e.target.dataset.v) { const v = e.target.dataset.v; sel.hour = v === 'teraz' ? v : +v; store.set('hodina2', sel.hour); setHour(sel.hour); mark(); } };
  // kvalita: hotový stupeň, alebo vlastná vzdialenosť objektov a počet stromov
  M('q').onclick = (e) => { const v = e.target.dataset.v; if (!v) return; if (v === 'vl') vlast.on = 1; else { qn = v; vlast.on = 0; vlast.d = QUAL[qn].range; vlast.s = Math.round(QUAL[qn].dens * 100); } store.set('detaily', qn); store.set('vlastne', vlast); quality(); mark(); };
  const stromyDT = (v) => { M('stromyDT').textContent = v ? v.toLocaleString('sk') + ' m' : 'podľa kvality'; }; M('stromyD').oninput = (e) => stromyDT(+e.target.value); M('stromyD').onchange = (e) => { store.set('stromyD', +e.target.value); quality(); posuv(); };
  const posuv = () => { { const v = +store.get('stromyD', 0) || 0; M('stromyD').value = v; stromyDT(v); } const f = (v) => v.toLocaleString('sk'), d = vlast.on ? vlast.d : QUAL[qn].range, s = vlast.on ? vlast.s : Math.round(QUAL[qn].dens * 100); M('dohlad').value = d; M('stromy').value = s; M('dohladT').textContent = f(d) + ' m'; M('stromyT').textContent = s + ' %'; };
  for (const [k, p, j] of [['dohlad', 'd', ' m'], ['stromy', 's', ' %']]) { M(k).oninput = (e) => { M(k + 'T').textContent = (+e.target.value).toLocaleString('sk') + j; }; M(k).onchange = (e) => { if (!vlast.on) { vlast.d = QUAL[qn].range; vlast.s = Math.round(QUAL[qn].dens * 100); } vlast.on = 1; vlast[p] = +e.target.value; store.set('vlastne', vlast); quality(); mark(); }; }
  M('grafOn').onclick = () => { M('q').querySelector(`[data-v=${touch ? 'low' : 'full'}]`).click(); M('ostr').querySelector('[data-v=auto]').click(); M('noc').querySelector('[data-v="1"]').click(); store.set('tiene', ''); quality(); mark(); };
  M('tien').onclick = (e) => { const v = e.target.dataset.v; if (!v) return; store.set('tiene', v); quality(); mark(); };
  const celaT = () => { const on = cela.je(); if (M('cela2')) M('cela2').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.v === (on ? '1' : '0')))); if (M('cela')) M('cela').firstChild.textContent = on ? 'Zavrieť celú obrazovku ' : 'Celá obrazovka '; };
  if (M('cela')) { M('cela').onclick = () => cela.prepni(); M('cela2').onclick = (e) => { if (e.target.dataset.v) cela.prepni(e.target.dataset.v === '1'); }; for (const q of ['fullscreenchange', 'webkitfullscreenchange']) document.addEventListener(q, celaT); }
  const paky = () => { app.classList.toggle('mt-pl', store.get('paky', 'lp') === 'pl'); app.style.setProperty('--pk', store.get('pakyV', '1')); }; volba('paky', (v) => { store.set('paky', v); paky(); }); volba('telcela', (v) => store.set('telcela', +v)); volba('pakyV', (v) => { store.set('pakyV', v); paky(); }); paky();
  const miestna = () => rez === 'volna'; // jazda bez servera
  const suhrn = () => { const E = M('suhrn'), t = (k) => { const o = M(k).selectedOptions[0]; return o ? o.textContent : ''; }; E.hidden = M('zmen').hidden = !miestna() || jazdim(); E.innerHTML = [['Rušeň', t('rusen')], ['Vlak', jeVozen(M('rusen').value) && !zaMotorom(M('rusen').value).length ? 'Motorový vozeň' : t('supr')], ['Začať v stanici', net.stations[sel.st].name]].map(([a, b]) => `<div>${a}<b>${esc(b)}</b></div>`).join(''); };
  menu.addEventListener('change', () => suhrn());
  const zvuky = () => store.set('zvuky', snd.sk), ukaz = (k) => { if (k === 'hlas') radio.hovor('Vlak Os 3045, odchod povolený. Šťastnú cestu.', { kto: 'Výpravca' }); else if (k === 'stan') { snd.ukazka('upoz', () => {}); rozhlas.prehraj(['@' + net.stations[sel.st].name], 'stan', 0.8, znelka(net.stations[sel.st].name)).then(() => { if (!menu.hidden) snd.pause(!zive()); }); } else snd.ukazka(k, () => { if (!menu.hidden) snd.pause(!zive()); }); };
  M('zv').addEventListener('input', (e) => { const k = e.target.dataset.z; if (k) { snd.setSk(k, +e.target.value); zvuky(); } }); M('zv').addEventListener('change', (e) => { const k = e.target.dataset.z; if (k) ukaz(k); });
  for (const [b, v] of [['zvOn', 1], ['zvOff', 0]]) M(b).onclick = () => { M('zv').querySelectorAll('[data-z]').forEach((q) => { q.value = v; snd.setSk(q.dataset.z, v); }); zvuky(); hudbaZap(v); };
  M('vol').oninput = (e) => { snd.set(+e.target.value); store.set('vol', +e.target.value); }; M('snd').onclick = () => { snd.test(); const e = menu.querySelector('.snd'), u = e.querySelector('u'), t = e.querySelector('span'), t0 = performance.now(); let mx = 0; const f = () => { const l = snd.level(); mx = Math.max(mx, l); u.style.width = Math.min(100, l * 330) + '%'; if (performance.now() - t0 < 1700) requestAnimationFrame(f); else { u.style.width = 0; t.textContent = snd.vol < 0.03 ? 'Hlasitosť v hre je na nule.' : mx > 0.01 ? 'Hra zvuk posiela. Ak nič nepočuješ, pozri stlmenie karty v Chrome alebo zvuk vo Windows.' : 'Prehliadač zvuk nepustil (' + (snd.c ? snd.c.state : 'nepodporuje') + ').'; if (!S.run) snd.pause(true); } }; f(); }; M('back').onclick = () => closeMenu();
  M('leave').onclick = () => { if (!jazdim()) return; let pj = null; if (peso.on && !S.havaria && !S.sleduj) { uloz(); pj = store.get('jazda', null); if (pj && (pj.cp || pj.plne)) pj = pj.S.cheat ? null : { ...pj, cp: null, plne: 1, bezV: 1, voz: pj.cp ? [] : pj.voz }; } if (online && !zamyka && (S.online || S.plne)) { online.opustil(); store.set('jazda', null); } nasl.reset(); zverT.reset(); peso.zrus(); if (S.online && online) online.stop(); S.run = false; S.havaria = null; S.online = false; S.plne = 0; app.classList.remove('mt-walk'); if (vlak.car) vlak.vstup(0); S.sit = Math.max(0, S.sit); look.oy = 0.62; look.op = 0.12; look.dist = 21; if (M('rusen').value !== model.id) vymenRusen(M('rusen').value); if (novaSt) { novaSt = false; goTo(sel.st, sel.east); } else again(); openMenu(); if (!zamyka) toast('Opustil si vlak. Novú jazdu začneš tlačidlom ' + M('go').textContent + '.'); if (pj) { store.set('jazda', pj); ponukni(pj); } };
  const POPIS = { volna: 'Jazdíš, kam chceš. Cieľ zadáš klikom na stanicu vo veľkej mape (M), výhybky sa postavia samy.', online: 'Vyberieš si osobný vlak, nákladný vlak, servis trate alebo posunovač v stanici. Vlak dostaneš podľa misie, prevezmeš skutočný podľa poriadku, alebo si zostavíš vlastný a zvolíš stanicu. Za jazdu zbieraš XP a peniaze. Platí skutočný čas a počasie, jazdia všetky vlaky. Spúšťanie rušňa sa dá preskočiť.', riadit: 'Na mape Slovenska idú vlaky podľa skutočného poriadku. AI vlaky vieš zadržať, hráčom ponúkaš misie, posielaš trasy a hlásenia.' }; let rez = CFG.hrac ? store.get('rezim', 'volna') : 'volna', naOnline = null; if (!POPIS[rez]) rez = 'volna';
  /** v menu: hodí sa vybraný rušeň do začiatočnej stanice? */
  const napText = () => { const E = M('napt'), s = systemy(model), k = net.nap && net.nap.st[sel.st]; E.hidden = !net.nap || !s || !napSkut || s.includes(k) || rez === 'riadit'; if (!E.hidden) E.textContent = `V stanici ${net.stations[sel.st].name} je ${k ? 'trolej ' + NAP[k] : 'trať bez troleja'}, tento rušeň je na ${slovom(s)}. Ísť môže, len bez kontroly napájania.`; };
  // zamknutý vlak: ostane stáť na bočnej koľaji a hráč sa doň vráti presne tam, kde ho nechal (includes/zamknute.php)
  let zamyka = false; const kresliZam = () => {
    const E = M('zam'), L = (CFG.hrac && CFG.hrac.zamknute) || []; E.hidden = !L.length || jazdim(); if (E.hidden) return; const kde = (q) => { let k = 0, m = 1e18; net.stations.forEach((s, i) => { const d = Math.hypot((s.lon / 1e7 - q.x) * 0.66, s.lat / 1e7 - q.y); if (d < m) { m = d; k = i; } }); return net.stations[k] ? net.stations[k].name : ''; };
    E.innerHTML = L.map((q) => { const r = najdiRusen(q.rus); return `<div><p><b>Zamknutý vlak: ${esc(r ? r.nazov : 'rušeň ' + q.rus)}</b><small>${q.voz ? 'vozňov ' + q.voz + ', ' : ''}stojí pri stanici ${esc(kde(q))}${q.misia ? ', misia ' + esc(q.misia) + ' čaká' : ''}. Počká do ${new Date(q.do).toLocaleDateString('sk-SK', { weekday: 'long', day: 'numeric', month: 'numeric' })}</small></p><button type="button" class="main" data-od="${q.id}">Vrátiť sa do vlaku</button><button type="button" data-zah="${q.id}">Poslať do depa</button></div>`; }).join('');
    E.querySelectorAll('[data-od]').forEach((b) => { b.onclick = () => odomkni1(+b.dataset.od, E); }); E.querySelectorAll('[data-zah]').forEach((b) => { b.onclick = async () => { if (!b.dataset.iste) { b.dataset.iste = 1; b.textContent = 'Naozaj do depa?'; return; } b.disabled = true; try { CFG.hrac.zamknute = (await online.api({ akcia: 'zamzrus', vlak: +b.dataset.zah })).zamknute; } catch (x) { toast(esc(x.message), 'bad'); } kresliZam(); }; });
  };
  M('lock').onclick = async () => {
    const c = online && online.cp; if (!jazdim() || !online) return; if (Math.abs(S.v) > 0.05) return toast('Vlak musí stáť. Zastav ho na bočnej koľaji.', 'bad'); if (S.cheat) return toast('So zapnutým cheatom sa vlak zamknúť nedá.', 'bad'); if (peso.on) return toast('Najprv sa vráť do rušňa.', 'bad'); if (S.havaria || (c && (c.zav || c.hotovo))) return toast('Teraz sa vlak zamknúť nedá.', 'bad');
    if (vlak.car) vlak.vstup(0); store.set('jazda', null); uloz(); const jz = store.get('jazda', null); if (!jz) return toast('Teraz sa vlak zamknúť nedá, skús to o chvíľu.', 'bad'); const u = spr.sRusnom(vlak, loco, model.id), b = M('lock'); b.disabled = true;
    try { if (online.rezim !== 'online') online.volny(); for (let i = 0; i < 40 && online.bezi; i++) await new Promise((q) => setTimeout(q, 150)); await online.sync(); if (online.chyba) throw new Error(online.chyba); const r = await online.api({ akcia: 'zamkni', ver: CFG.trackVer, d: { voz: u.ids, nl: u.nakl, P: u.P.slice(-60).map((p) => [p.e, p.d]), e: u.H.e, s: +u.H.s.toFixed(2), d: u.H.d, x: jz.x, y: jz.y }, jazda: jz }); CFG.hrac.zamknute = r.zamknute; zamyka = true; store.set('jazda', null); M('leave').onclick(); store.set('jazda', null); toast('Vlak je zamknutý a odstavený. Vrátiš sa doň v menu Hrať.', 'ok'); } catch (x) { toast(esc(x.message), 'bad'); } zamyka = false; b.disabled = false;
  };
  async function odomkni1(id, E) {
    E.querySelectorAll('button').forEach((b) => { b.disabled = true; }); try {
      const r = await online.api({ akcia: 'odomkni', vlak: id }), j = r.jazda, c = j.cp, D = new Date(), ok = j.ver === CFG.trackVer && najdiRusen(j.rus) && j.voz.every((v) => VAGONY[v]); CFG.hrac.zamknute = r.zamknute; j.t = Date.now(); if (j.S) j.S.hour = D.getHours() + D.getMinutes() / 60; if (c) { for (let i = Math.max(0, c.i - 1); i < c.body.length; i++) { c.body[i].pr += r.stal + 60000; c.body[i].od += r.stal + 60000; } delete c.bocna; delete c.ponuka; delete c.dalsia; } spr.vzate.set('v' + id, performance.now()); if (online.vozne) online.vozne = online.vozne.filter((q) => q.id !== id);
      if (ok) await obnov(j); else { if (c) online.api({ akcia: 'zrusit', id: c.misia.id }).catch(() => {}); j.cp = null; j.voz = j.voz.filter((v) => VAGONY[v]); if (!najdiRusen(j.rus)) j.rus = ''; toast('Koľaje sa medzitým zmenili, vlak čaká v najbližšej stanici.'); await online.navrat(j); }
    } catch (x) { toast(esc(x.message), 'bad'); } kresliZam();
  }
  const markR = () => { napText(); M('okol').hidden = !miestna(); { const id = M('rusen').value; M('supr').closest('label').hidden = jeVozen(id) && !zaMotorom(id).length; for (const o of M('supr').options) { const q = SUPRAVY.find((x) => x.id === o.value); o.hidden = o.disabled = !!q && !smieTahat(id, q.voz); } } suhrn(); M('rezim').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.v === rez))); M('rezim').hidden = jazdim(); M('popis').hidden = !jazdim() && miestna() && !!CFG.hrac; M('popis').innerHTML = jazdim() ? 'Práve jazdíš. Iný režim, rušeň alebo stanicu vyberieš, keď opustíš vlak.' : POPIS[rez] + (CFG.hrac ? '' : ' Online režimy sú len pre registrovaných, <a href="' + esc(CFG.loginUrl || '/') + '">prihlás sa</a>.'); if (!S.run) M('go').textContent = rez === 'riadit' ? 'Riadiť premávku' : rez === 'online' ? 'Vybrať jazdu' : 'Jazdiť'; M('go').hidden = jazdim(); M('leave').hidden = !jazdim(); M('lock').hidden = !(jazdim() && CFG.hrac && (S.online || S.plne)); kresliZam(); };
  M('rezim').onclick = (e) => { const b = e.target.closest('button'), v = b && b.dataset.v; if (!v || b.disabled || jazdim()) return; rez = v; store.set('rezim', v); markR(); };
  const jazdi = (mis) => { S.turbo = 0; S.cheat = 0; if (store.get('cheat', 0)) { store.set('cheat', 0); if (online) online.cheat(false); } if (!S.ready) return; trasa = null; rucne.clear(); if (!mis) { zamenRusen(M('rusen').value); sup = SUPRAVY.find((q) => q.id === M('supr').value) || SUPRAVY[0]; } S.online = false; S.plne = mis ? 1 : 0; S.sleduj = 0; if (online) online.stop(); snd.start(); app.classList.remove('mt-walk'); place(sel.st, sel.east); S.run = true; if (!nac.on && !CFG.test && (land.pokial === undefined || land.pokial < Math.min(400, Q.range - 60))) nac.otvor('Pripravujem odchod…'); prist.nova(); jazda1.nova(); poruchy.reset(); kartaR.jazda(); const napT0 = toastE.innerHTML; napStart(); const napT1 = toastE.innerHTML !== napT0; udal.reset(); nasl.reset(); S.view = 0; app.dataset.view = 0; look.yaw = look.pitch = 0; closeMenu(); if (!store.get('seen', 0)) { store.set('seen', 1); if (!touch) { pomoc(); help.hidden = false; } } if (!napT1) toast('<b>' + esc(net.stations[sel.st].name) + '</b> – ' + (S.plne || store.get('start', 1) ? 'najprv spusti rušeň podľa postupu hore.' : touch ? 'ľavou pákou odbrzdi, pravou pridaj ťah.' : 'klávesom W alebo kolieskom myši pridáš ťah.')); if (!mis) startuj(); };
  M('go').onclick = () => { if (rez === 'online' && naOnline) return naOnline(); if (rez === 'riadit' && online) { if (S.run) { S.run = false; S.online = false; online.stop(); } menu.hidden = true; online.rezim = 'dispecer'; online.otvor(); return; } jazdi(); };
  const mn = new Menu(menu, { kl, upo: () => upo.nastavenia(), zavriKartu: () => { const k = app.querySelector('.mt-karta'); if (k && !k.hidden) kartaR.zavri(); }, zmena: () => { celaT(); suhrn(); } });
  instalacia({ b: M('inst'), kroky: M('instK'), otvor: () => mn.otvor('inst'), toast });
  M('karta').onclick = () => { mn.otvor('karta'); act.karta(); }; M('mapa').onclick = () => toast('Mapa je pre prihlásených. <b>Prihlás sa</b> na hedlajner.sk.');
  /** online jazda sa v menu nezastaví: vlak ide ďalej aj so zvukom */
  const naTrati = () => !!(S.run && (S.online || S.plne) && !S.havaria), ideD = () => { const t = zive() ? 'Vlak ide ďalej, ' + Math.round(Math.abs(S.v) * 3.6) + ' km/h. Vlak vidia ostatní hráči, preto sa v menu nezastaví.' : ''; if (M('ide').textContent !== t) M('ide').textContent = t; };
  function openMenu() { if (menu.hidden) mn.otvor(''); menu.hidden = false; odomkni(); app.classList.add('mt-inmenu'); M('back').hidden = !S.run; M('leave').hidden = !jazdim(); M('go').hidden = jazdim(); markR(); snd.pause(!zive()); ideD(); }
  // hudbu spustil assets/hudba.js ešte pred hrou; hrá počas prvého načítania a potom len v menu
  const hudba = window.MYTN_HUDBA || { h: {}, krok() {} }; let prve = nac.on; hudba.h.vol = () => snd.vol; hudba.h.hra = () => { if (prve && nac.on) return true; prve = false; return !menu.hidden && !nac.on; };
  snd.klik = new Klik({ vol: () => snd.vol * snd.sk.tlac, menu: () => !menu.hidden, kabina: () => !!snd.h || performance.now() - Math.max(snd.tC || -1e9, snd.tH || -1e9) < 120 });
  const hudbaZap = (v) => { hudba.on = !!v; store.set('hudba', v ? 1 : 0); M('hudba').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(!!+b.dataset.v === !!v))); hudba.krok(); };
  volba('hudba', (v) => hudbaZap(+v));
  function closeMenu() { menu.hidden = true; kartaR.zavri(); app.classList.remove('mt-inmenu'); snd.pause(false); sizeMap(); if (S.run) mysou(); }
  /** čas na Slovensku ako číslo hodiny */
  const teraz = () => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Bratislava', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map((q) => [q.type, +q.value])); return p.hour + p.minute / 60 + p.second / 3600; };
  /** preteky sú vždy cez deň: štart o 9:00, slnko nezapadne ani pomalému */
  const vPretekoch = () => !!(S.online && online && online.cp && online.cp.zav);
  let bolaNoc = false; const obloha = () => { sky.den = pocasie.den(); const h = (S.hour + S.t / 3600 + 24) % 24; sky.setHour(vPretekoch() || (pocasie.real && !store.get('noc', 1)) ? Math.max(9, Math.min(14, h)) : h); world.setNight(sky.night); const n = sky.night > 0.45; if (n !== bolaNoc) { bolaNoc = n; if (n) S.light = 1; } };
  function setHour(h) { S.hour = h === 'teraz' ? teraz() : h; S.t = 0; obloha(); }
  /** ročné obdobie: farby polí, lúk a stromov; krajina sa vygeneruje nanovo */
  let obd = ''; function obdobieKrajiny() { const r = pocasie.rok(); if (r === obd) return; const prve = !obd; obd = r; setRok(r); POC.uRok.value.set(r === 'zima' ? 1 : 0, r === 'jesen' ? 1 : 0, r === 'jar' ? 1 : 0); trees.rok(r); grass.rok(); if (!prve) { land.reset(); land.fRe = true; grass.clear(); } }
  /** počasie: online platí skutočné, vo voľnej jazde výber z menu */
  let tPr = 0, tO = 0, tip = false; function pocasieKrok(dt) {
    if (S.run && !(S.view === 0 && !vlak.car)) { const a = pocasie.a || {}; stier.update(dt, S.stier || 0, a.dazd || 0, a.sneh || 0, 1 - sky.night * 0.86, sky.u.hor.value); } if (loco.stier) loco.stier.forEach((c, i) => c.nastav(i === (S.flip < 0 ? loco.stier.length - 1 : 0) ? stier.faza : 0));
    if (S.view === 0 && !vlak.car) { const a = pocasie.a || {}, t = S.front && tunnel(); stier.u.uR.value = prist.rosa; if (stier.update(dt, S.stier || 0, t ? 0 : a.dazd || 0, t ? 0 : a.sneh || 0, 1 - sky.night * 0.86, sky.u.hor.value)); if (!tip && S.run && !S.stier && ((a.dazd || 0) > 0.15 || (a.sneh || 0) > 0.15) && S.t > 6) { tip = true; toast('Na sklo padá ' + (a.sneh > 0.15 ? 'sneh' : 'dážď') + ', stierače zapneš klávesom <b>D</b>.'); } }
    const real = S.run && (S.online || !!S.plne || (!!S.sleduj && S.sleduj !== 'zaznam')); if (real !== pocasie.real) { pocasie.real = real; pocasie.a = null; obdobieKrajiny(); if (vPretekoch() || S.sleduj === 'zaznam') obloha(); else setHour(real ? 'teraz' : sel.hour); }
    if ((tO += dt) > 40) { tO = 0; if (vPretekoch() || S.sleduj === 'zaznam') obloha(); else if (real || sel.hour === 'teraz') setHour('teraz'); else obloha(); } if (S.ready && net.raw) pocasie.nacitaj(net.raw.lon + center.x / net.raw.kx, net.raw.lat - center.z / net.raw.ky, center.y + POC.uAlt.value); if (pocasie.update(dt, cam, center.y + POC.uAlt.value, !!(S.run && S.front && tunnel()))) obloha();
  }

  function size() { const w = innerWidth, h = innerHeight; renderer.setPixelRatio(Math.min(devicePixelRatio, Q.pr) * scale); renderer.setSize(w, h, false); cam.aspect = cabCam.aspect = w / h; cam.updateProjectionMatrix(); cabCam.updateProjectionMatrix(); sizeMap(); }
  let scale = 1, rychle = 0, cakajO = 12, zvysene = -1e9; let ostr = store.get('ostrost', 'auto'); const zacScale = () => ({ stredna: 0.8, usporna: 0.6 })[ostr] || 1;
  /** tiene: kým si ich hráč nenastaví, nízka kvalita ich nemá */
  function tienov() { const t = store.get('tiene', ''); return ['vyp', 'niz', 'norm'].includes(t) ? t : qn === 'low' ? 'vyp' : 'norm'; } let tn = '', tnB = '';
  /** stupne úspory: [odraz vody, tráva (o koľko dlaždíc menej), dohľad, blízke stromy, tiene menej často]; ďalšie dva znížia rozlíšenie */
  let usp = 0; const USP = [[0, 0, 1, 1, 0], [0, 1, 0.85, 0.8, 1], [0, 2, 0.65, 0.65, 1]];
  function usporit(n) { usp = n; const u = n ? USP[Math.min(n, USP.length) - 1] : [1, 0, 1, 1, 0]; land.bezOdrazu = !u[0]; sky.tiene.setri = u[4]; const R = Math.max(2, Q.gr - u[1]); if (Q.grass && grass.R !== R) grass.set(Q.grass, R); land.range = Q.range * u[2]; world.range = Math.max(600, Math.min(vlast.on ? 3000 : 1700, Q.range + 200) * u[2]); trees.nearR = Math.round(Q.tn * u[3]); trees.last = null; const k = zacScale() - Math.max(0, n - USP.length) * 0.18; if (k !== scale) { scale = k; size(); } }
  function quality() { Q = vlast.on ? { ...QUAL[qn], range: vlast.d, dens: Math.max(0.02, vlast.s / 100), ah: Math.max(QUAL[qn].ah, vlast.d + 400) } : QUAL[qn]; cestujuci.max = Math.min(180, Q.cars + 20); zver.max = { low: 24, mid: 50, high: 80 }[qn] ?? 110; scale = zacScale(); tn = tienov(); { const k = tn + (tn === 'vyp' ? '' : qn); if (k !== tnB) { tnB = k; sky.nastavTiene(tn, qn); } } depo.tiene = tn; grass.set(Q.grass, Q.gr); world.range = Math.min(vlast.on ? 3000 : 1700, Q.range + 200); trees.nearR = Q.tn; { const D = Math.max(0, Math.min(7000, +store.get('stromyD', 0) || 0)); if ((land.stromyD || 0) !== D) { land.stromyD = D; land.fRe = true; } } trees.detail(Q.td); land.voda({ low: 0, mid: 1, high: 2 }[qn] ?? 3); land.ihD = 250 + 650 * Q.td; trees.last = null; if (land.dens !== Q.dens) { land.dens = Q.dens; land.reset(); } land.range = Q.range; land.ah = world.ah = Q.ah; vlak.detail(qn === 'high' || qn === 'full' ? 190 : qn === 'mid' ? 60 : 0); cars.max = Q.cars; zvierata.kval = qn; ai.max = Q.ai; if (land.full !== (qn === 'full')) { land.full = qn === 'full'; land.reset(); land.fRe = true; } size(); usporit(ostr === 'auto' ? usp : 0); }

  // ------------------------------------------------------------ depo
  // počas pozastavenej jazdy si depo vystavuje vlastný rušeň, vlak na trati ostane, aký je
  let vystava = null; const vDepe = () => (vystava ? vystava.m : model), depo = new Depo({ nizka: () => qn === 'low',
    app, renderer, cam, cabCam, esc, store, touch, cfg: CFG, svetla: (k) => svetla(k, 0, null, false), model: vDepe, cab: () => (vystava ? vystava.cab || (vystava.cab = vystava.m.interier()) : cab), farby: (id) => mojeFarby[id],
    cisti: () => posk.volne(), vycisti: (id) => posk.vycisti(id),
    ukaz: (id) => { const m = najdiRusen(id); vystava = !m || m === model ? null : { m, cab: null }; }, menu: () => { depo.zavri(); vystava = null; openMenu(); }, post: (u, b) => posli(u, b),
    api: async (b) => { const r = await posli(CFG.hrac.garazUrl, b); CFG.hrac.garaz = r.garaz; stavVozidiel(r.garaz); for (const v of r.garaz.vozidla) if (!depo.up || depo.up.kod !== v.kod) nastavVzhlad(v.kod, v.d); if (r.profil) { CFG.hrac.profil = r.profil; M('prof').innerHTML = profilHtml(r.profil, CFG.hrac.meno, esc); } obnovGaraz(); return r; },
    hraj: ({ rus, supr }) => {
      depo.zavri(); vystava = null; if (jazdim()) { openMenu(); return toast('Máš rozohranú jazdu. Klikni na <b>Opustiť vlak</b>, potom si vyberieš vlastný vlak.'); }
      if (supr) { const n = SUPRAVY.find((q) => q.id === supr); if (n) { sup = n; store.set('supr', supr); M('supr').value = supr; } } if (rus) { vymenRusen(rus); zoznamRus(rus); } again(); openMenu(); mn.otvor('hrat'); toast('Vlak je pripravený v stanici <b>' + esc(net.stations[sel.st].name) + '</b>. Vyber si režim a jazdi.');
    },
    zmenene: (id) => { if (!VAGONY[id]) { naterLoko(); if (vlak.loko) vlak.odvaz(); } for (const o of M('rusen').options) { const r = najdiRusen(o.value); if (r) o.textContent = r.nazov; } },
  });
  /** vlastné rušne a súpravy v ponukách menu a jazdy online */
  function obnovGaraz() {
    vlozMoje(); const s = M('supr'), v = sup.id; s.innerHTML = supMoznosti(SUPRAVY, sup, esc); if (!SUPRAVY.some((q) => q.id === v) && !jazdim() && v !== 'misia') { sup = SUPRAVY[0]; store.set('supr', sup.id); } s.value = sup.id; if (!jazdim() && model.moj && !RUS.includes(model)) { store.set('rusen', RUS[0].id); zamenRusen(RUS.find((q) => !q.moj).id); } zoznamRus(RUS.includes(najdiRusen(M('rusen').value)) ? M('rusen').value : model.id); vlak.ids = null; again();
  }
  priZmene((kod) => { prekresliRusne(kod); obnovVozen(kod); });
  /** odošle údaje na server, po vypršaní si vypýta nový nonce */
  async function posli(url, b, velke) { const H = CFG.hrac, pos = () => fetch(url, { method: 'POST', keepalive: !velke, /* s keepalive prehliadač pošle najviac 64 kB */ credentials: 'same-origin', headers: { 'Content-Type': 'application/json', 'X-WP-Nonce': H.nonce }, body: JSON.stringify(b) }); let r = await pos(); if (r.status === 403 || r.status === 401) { const n = await fetch(H.nonceUrl, { credentials: 'same-origin' }).then((q) => q.text()); if (/^[a-f0-9]{8,12}$/.test(n)) { H.nonce = n; r = await pos(); } } const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.message || 'server odpovedal ' + r.status); return j; }
  // ------------------------------------------------------------ mimoriadne udalosti
  const zas = { scene, ces: cestujuci, world, net, vypravca, loco: () => vedie(), flip: () => S.flip, vlak: () => { vlak.telo = loco.body; return vlak; }, snd, ine: () => neh.miesta(zasah), ploty: () => okolie.ploty() }, zasah = new Zasah(zas), udal = new Udalosti({ app, S, I, net, center: loko, esc, toast: (t, c) => toast(t, c), snd, radio: (k, t) => radio.prijmi(k, t), vlak: () => vlak, zasah, api: (b) => online.api(b),
    zap: () => !!(online && !posunU.akt && !neh.bezi && !nasl.bezi && !S.cheat && !poruchy.d && zaned.d === null && !cataT.m && !odprac.akt && !odprac.ciel && !(ai.pred && ai.pred.vrak) && naTrati() && store.get('udalosti', 1) && !S.start && !S.zla && !(online.cp && (online.cp.zav || online.cp.bocna || online.cp.ponuka || online.cp.hotovo || (online.praca.d !== null && online.praca.d < 4000)))),
    gvd: () => !!(online && online.cp && online.cp.gvd), uroven: () => (CFG.hrac && CFG.hrac.profil ? CFG.hrac.profil.uroven : 1), pridelene: () => (online && online.cp && online.cp.bp) || [],
    brzda: () => { S.power = 0; S.emerg = true; S.brake = 10; snd.puff(0.4, 2.2); },
    posun: () => { const c = online && online.cp; if (!c) return; c.cakal = Math.min(36e5, (c.cakal || 0) + 18e4); if (!c.gvd) for (let i = c.i; i < c.body.length; i++) { c.body[i].pr += 18e4; c.body[i].od += 18e4; } online.cpPanel(); } });
  const neh = new Nehody({ app, S, I, scene, net, world, ces: cestujuci, cars, okolie, snd, loko, center, zas, zasah, nasl: () => nasl, vlakyAi: () => [...ai.V.values()].filter((g) => g.ok && !g.vrak), loco: () => loco.body, esc, radio: (k, t) => radio.prijmi(k, t), udal, zap: () => udal.h.zap() && Math.abs(S.v) > 8, online: () => online, api: (b) => (b.akcia === 'udalostzac' ? online.api(b) : apiPo(b)), huka: () => !!snd.h || performance.now() - (snd.tH || -9e9) < 320, profil: (p) => { CFG.hrac.profil = p; M('prof').innerHTML = profilHtml(p, CFG.hrac.meno, esc); } });
  const KOHO = { auto: 'auto', autobus: 'autobus', nakladne: 'nákladné auto', motorka: 'motorku', traktor: 'traktor', clovek: 'chodca' };
  const spol = new Spolocne({ app, S, esc, toast, snd, api: (b) => online.api(b), on: () => online, mapa: () => !!(online && online.map && !online.map.hidden) });
  const CO_ZR = { auto: ['autom', 'na priecestí'], autobus: ['autobusom', 'na priecestí'], nakladne: ['nákladným autom', 'na priecestí'], motorka: ['motorkou', 'na priecestí'], traktor: ['traktorom', 'na priecestí'], clovek: ['chodcom', 'na trati'] }, zrazkyV = new Zrazky({ S, loco: () => loco.body, spec: () => SPEC, vlak: () => vlak, cars, ces: cestujuci, snd, cudzie: () => [...[...ai.V.values()].filter((g) => g.ok && !g.vrak && g.T).map((g) => ({ g, V: g.V, L: g.L, meno: 'vlak ' + g.T.cislo, ai: 1 })), ...(online && S.run ? [...online.duchovia.values()].filter((g) => g.V && g.V.H).map((g) => ({ g, V: g.V, L: g.L, meno: 'vlak iného hráča' })) : [])], staloCudzi: (o, co, r, q) => { if (o.ai) { o.g.nudza = Date.now() + 40000; neh.aiNehoda(o.g, co, r, q); } if (S.run && o.L.body.position.distanceTo(center) < 1500) toast(`<b>${o.ai ? 'V' + esc(o.meno.slice(1)) : 'Vlak iného hráča'} zrazil ${KOHO[co]}</b>, ${Math.round(r * 3.6)} km/h.${o.ai ? ' Rýchlobrzdou zastavuje.' : ''}`, ''); }, chodci: () => neh.chodci(), stalo: (co, r, o) => { toast(`<b>Zrážka s ${CO_ZR[co][0]}</b> ${CO_ZR[co][1]}, ${Math.round(r * 3.6)} km/h. Zastav vlak.`, 'bad'); posk.zrazka(co, r); nasl.stalo(co, r); neh.zrazka(co, r, o); } }), zrazky = (dt) => zrazkyV.krok(dt);
  const nasl = new Nasledky({ cestujuci: () => { const j = !!(vlak.osob || SPEC.osob); if (j) vagon.nehoda(); return j; }, store, uid: CFG.hrac ? CFG.hrac.id : 0, toast: (t, c) => toast(t, c), server: () => (online ? (b) => online.api(b) : null), app, S, esc, snd, center: loko, radio: (k, t) => radio.prijmi(k, t), zasah, udal, lim: () => I.lim, huka: () => !!snd.h, turbo: () => !!turbo() || !!S.cheat, vPretekoch: () => vPretekoch(), koniecMisie: () => { if (!online || !S.online || !online.cp) return false; online.stop(); S.online = false; online.volny(); return true; }, profil: (p) => { CFG.hrac.profil = p; M('prof').innerHTML = profilHtml(p, CFG.hrac.meno, esc); }, api: () => (online && (S.online || S.plne) ? (b) => online.api(b) : null), posun: () => { const c = online && S.online && online.cp; if (!c) return; c.cakal = Math.min(36e5, (c.cakal || 0) + 18e4); if (!c.gvd) for (let i = c.i; i < c.body.length; i++) { c.body[i].pr += 18e4; c.body[i].od += 18e4; } online.cpPanel(); } });
  const zverT = new ZverTrat({ stopy: (k, v) => posk.zrazka(k, v), S, net, land, ces: cestujuci, world, zver, zvierata, cas: () => cars.plan.cas(), hod: () => sky.hour ?? 12, huka: () => !!snd.h, zima: () => pocasie.rok() === 'zima', smie: () => !nasl.bezi && !udal.bezi && !vPretekoch(), api: () => (online && S.online && online.cp ? (b) => online.api(b) : null), posun: (ms) => { const c = online && S.online && online.cp; if (!c) return; c.cakal = Math.min(36e5, (c.cakal || 0) + ms); if (!c.gvd) for (let i = c.i; i < c.body.length; i++) { c.body[i].pr += ms; c.body[i].od += ms; } online.cpPanel(); }, snd, toast: (t) => toast(t), radio: (k, t) => radio.prijmi(k, t), app });
  const hodn = new Hodnotenie({ S, lim: () => I.lim, vynimka: () => nasl.bezi || zverT.bezi || udal.bezi || !!(S.ev && S.ev.vystraha), stred: () => { const V = vlak.voz; return V.length ? V[Math.floor((V.length - 1) / 2)].G.position : loko; }, os: () => [Math.sin(S.yaw), Math.cos(S.yaw)] });
  const odprac = new Odprac({ app, S, net, scene, world, center: loko, esc, toast: (t, c) => toast(t, c), snd, radio: (k, t) => radio.prijmi(k, t), graf: () => graf, ai, celo: (sg) => celo(sg), servis: () => jeMuv(model.id) || vlak.voz.some((v) => v.t.m.servis), meno: (i) => (net.stations[i] || {}).name || '?',
    zasah, api: (b) => apiPo(b), hotovo: (r) => { if (r.profil) { CFG.hrac.profil = r.profil; M('prof').innerHTML = profilHtml(r.profil, CFG.hrac.meno, esc); } } });
  const upo = new Upozornenia({ cfg: CFG.hrac ? CFG.push : null, app, el: M('upo'), esc, toast, posli: (u, b) => posli(u, b), spol: () => (CFG.hrac ? spol : null), mapa: () => { menu.hidden = true; online.otvor(); } });
  // záznam jazdy (src/zaznam.js): prehráva sa rovnako ako sledovanie iného hráča
  const zazn = new Zaznam({ url: CFG.zaznamUrl, posli: CFG.hrac && CFG.zaznamUrl ? (b) => posli(CFG.zaznamUrl, b, true) : null, app, S, I, net, vlak, center: loko, land, cam, uid: CFG.hrac ? CFG.hrac.id : 0, ver: CFG.trackVer, zem: (p) => [+(net.raw.lon + p.x / net.raw.kx).toFixed(5), +(net.raw.lat - p.z / net.raw.ky).toFixed(5)], cp: () => (S.online && online ? online.cp : null), rusen: () => model.id, meno: (i) => (net.stations[i] ? net.stations[i].name : ''), esc, toast, locs: () => locs(), spec: () => SPEC, hodina: (h) => setHour(h), koniec: () => sledujKoniec(), nacitaj: (x, y) => net.load(net.X(x * 1e7), net.Z(y * 1e7), 7000, addNet),
    spusti: async (z, d) => {
      if (!najdiRusen(z.rus) || z.V.some((q) => q[1].some((v) => !VAGONY[v]))) { toast('Rušeň alebo vozne z tejto jazdy už v hre nie sú.', 'bad'); return false; } if (jazdim() && Math.abs(S.v) > 0.05) { toast('Najprv zastav vlak.', 'bad'); return false; } peso.zrus(); if (jazdim() && online && (S.online || S.plne)) online.opustil(); S.run = false; S.online = false; S.plne = 0; S.havaria = null; if (online) online.stop(); store.set('jazda', null); if (vlak.car) vlak.vstup(0); S.sit = Math.max(0, S.sit); app.classList.remove('mt-walk');
      let k = 0, m = 1e18; net.stations.forEach((q, i) => { const e = Math.hypot((q.lon / 1e7 - d[7]) * 0.66, q.lat / 1e7 - d[8]); if (e < m) { m = e; k = i; } }); sel.st = k; inp.value = net.stations[k].name; closeMenu(); await goTo(k, sel.east); await net.load(net.X(d[7] * 1e7), net.Z(d[8] * 1e7), 7000, addNet); if (!net.edges[d[1]]) { toast('Trať zo záznamu sa nepodarilo načítať.', 'bad'); openMenu(); return false; }
      zamenRusen(z.rus); naterLoko(); start.zrus(); spr.zrus(); vlak.set(z.V[0][1], SPEC); vlak.ids = null; vlak.nl = z.V[0][2]; vlak.zPolohy({ P: z.P[0][1], e: d[1], s: d[2], d: d[3] }); S.flip = d[6]; locs(); S.sleduj = 'zaznam'; S.run = true; S.ended = false; S.sit = 0; S.view = 1; app.dataset.view = 1; app.classList.add('mt-sled', 'mt-zazn'); look.oy = 2.6; look.op = 0.14; look.dist = 60; help.hidden = true; closeMenu(); return true;
    } });
  { const q = new URLSearchParams(location.search), k = q.get('zaznam'), t = Math.max(0, +q.get('t') || 0); if (k && /^[a-z0-9]{14}$/.test(k)) { history.replaceState(null, '', location.pathname); const i = setInterval(() => { if (!S.ready || nac.on || S.run) return; clearInterval(i); zazn.zOdkazu(k, t); }, 300); } }
  /** stav jedného vozidla po jazde alebo zrážke */
  const prijmiVozidlo = (v) => { const G = CFG.hrac.garaz, L = v.poz ? (G.pozicane = G.pozicane || []) : G.vozidla, q = L.find((x) => x.kod === v.kod && x.rusen === v.rusen); if (q) Object.assign(q, v); else if (v.poz) L.push(v); nastavOpotrebenie(v.kod, v.op); if (v.poz) stavVozidiel.poz = G.pozicane.map((x) => x.kod); };
  const posk = new Poskodenie({ S, store, toast: (t, c) => toast(t, c), rusen: () => model.id, meno: () => esc(model.nazov), online: () => !!(CFG.hrac && online && (S.online || S.plne) && !turbo()), api: (b) => online.api(b), prijmi: prijmiVozidlo, loco: () => loco, dlzka: () => SPEC.len, vlak: () => vlak });
  const zaned = new Zanedbane({ app, S, snd, esc, toast: (t, c) => toast(t, c), radio: (k, t) => radio.prijmi(k, t), rusen: () => model.id, kody: () => [model.id, ...vlak.voz.map((v) => v.t.m.id)], zas, neh, net, telo: () => loco.body, brzda: (k) => { jazda1.slabe = k; }, api: (b) => online.api(b), prijmi: (v) => prijmiVozidlo(v), profil: (p) => nasl.h.profil(p),
    zap: () => !!(CFG.hrac && online && (S.online || S.plne) && store.get('poruchy', 1)) && !S.start && !poruchy.d && !udal.bezi && !neh.bezi && !nasl.bezi && !vPretekoch() && !S.bezN && !turbo() && !odprac.akt && !(I.st && I.st.d < 900),
    osoby: () => !!(vlak.osob || SPEC.osob), vagon: () => vagon, tah: { scene, ces: cestujuci, net, celo: (sg) => celo(sg), motorak: () => najdiRusen(model.zaklad === '812' || model.id === '812' ? '811' : '812') || RUSNE[0], vyprazdni: (k) => { const W = vlak.voz.filter((w) => !w.t.m.nakl); W.forEach((w, i) => { if (w.n > 0 && (i + 1) / W.length <= k + 1e-6) obsad(w, -999); }); }, rusen: () => najdiRusen(model.zaklad === '742' || model.id === '742' ? '754' : '742') || RUSNE[0] },
    odtiahni: (kod) => { nasl.h.koniecMisie(); store.set('jazda', null); M('leave').click(); store.set('jazda', null); depo.karta = 'moje'; M('depo').click(); void kod; } });
  const kartaR = new Karta(app, { zaznamy: zazn,  spolujazdci: CFG.hrac && CFG.push ? (K, z) => upo.spolujazdci(K, z) : null, smyk: () => prist.smyk, moje: () => (S.online || S.plne ? [model.id, ...vlak.voz.map((v) => v.t.m.id)].filter((k, i) => CFG.hrac.garaz && (rozloz(k) ? CFG.hrac.garaz.vozidla.some((q) => q.kod === k) : i ? VAGONY[k] : najdiRusen(k))) : []), opot: (O) => { for (const [k, v] of Object.entries(O)) { const p = opotrebenie(k), a = Math.max(...p.slice(0, 5)), ko = p[6] || 0; prijmiVozidlo(v); const n = Math.max(...v.op.slice(0, 5)), m = esc(((v.rusen ? najdiRusen(k) : VAGONY[k]) || {}).nazov || k); if (a < 7000 && n >= 7000) toast(`<b>${m}</b> je opotrebované na ${Math.round(n / 100)} %. Oprav ho v depe, v depe pri stanici je to za polovicu.`, 'bad'); else if (ko < 1e4 && v.op[6] >= 1e4) toast(`<b>${m}</b> má po termíne kontroly. Kým ju v depe neurobíš, opotrebúva sa rýchlejšie.`, ''); } }, hrac: CFG.hrac, S, posli, esc, login: CFG.loginUrl || '/', stanica: (i) => (net.stations[i] || {}).name || '?', rusen: () => model.zaklad || model.id, menoRusna: (id) => (najdiRusen(id) || { nazov: 'Rad ' + id }).nazov,
    stav: () => (!S.run ? 'Mimo vlaku' : S.sleduj ? 'Sleduje iného hráča' : S.havaria ? 'Po havárii' : `Vedie ${S.online && online && online.cp ? 'vlak ' + online.cp.cislo : S.plne ? 'vlastný vlak' : 'voľnú jazdu'}, ${model.nazov}, ${Math.round(Math.abs(S.v) * 3.6)} km/h${I.st ? ', pri stanici ' + net.stations[I.st.i].name : ''}`) + (S.turbo ? ' · Šinkanzen zapnutý' : '') }); kartaR.h.zavrete = () => { if (!menu.hidden && mn.str === 'karta') mn.otvor(''); };
  /** hala, modely a textúry sa prvý raz stavajú dlhšie, preto cez obrazovku načítania */
  let doDepa = false; async function otvorDepo() {
    if (doDepa || nac.on) return; doDepa = true; try { nac.otvor('Otváram bránu depa…'); nac.stav(0.2, 'Otváram bránu depa…'); await nac.dych(); await nac.dych(); if (!depo.scene) depo.postav(); nac.stav(0.6, 'Pristavujem vozidlo do haly…'); await nac.dych(); depo.otvor(); nac.stav(0.85, 'Rozsvecujem lampy…'); await nac.dych(); depo.krok(0.016); depo.kresli(); nac.stav(1, 'Hotovo'); await nac.dych(); } catch (e) { depo.zavri(); openMenu(); toast('Depo sa nepodarilo otvoriť: ' + esc(e.message), 'bad'); } nac.zavri(); doDepa = false;
  }
  M('depo').onclick = () => { if (S.run && (S.online || S.plne || S.sleduj)) return toast('Do depa sa dostaneš, keď skončíš online jazdu.'); held.clear(); odomkni(); app.classList.remove('mt-walk'); otvorDepo(); }; M('depo2').onclick = () => M('depo').click();

  // ------------------------------------------------------------ dozor nad jazdou a havária
  /** zbiera okolnosti pre vyšetrenie: návestidlá, výstrahy, brzdenie, rýchlosť */
  const tocne = new Tocne({ app, S, net, vlak, center: loko, esc, toast: (t, c) => toast(t, c), snd, ticho: () => !!(opravy.d && opravy.d.dnu), volne: () => menu.hidden && !depo.otv && !vPretekoch() && !S.rv, duchovia: () => (online ? online.hraci.filter((q) => q.d && online.duchovia.has(q.id)).map((q) => ({ e: q.d.e, d: q.d.d, f: q.d.f, a: q.d.a, P: q.d.P })) : []) });
  const cata = new Mechanici(scene, { snd, efekt: 1 }), opravy = new Opravy({ cata: (v, co) => {
      const V = v || { rusen: 1 }, w = V.rusen ? null : vlak.voz.find((q) => q.t.m.id === V.kod), G = w ? w.G : loco.body, D = opravy.d && opravy.d.m, x0 = D ? net.X(D.p[0]) : 0, z0 = D ? net.Z(D.p[1]) : 0, vn = (s) => { let n = 0; for (const o of [2.6, 3.6, 4.6, 5.6, 6.6]) { const p = G.localToWorld(new THREE.Vector3(s * o, 0, 0)), dx = p.x - x0, dz = p.z - z0; if (!D || !D.os || !D.vnutri(dx * D.os[0] + dz * D.os[1], -dx * D.os[1] + dz * D.os[0])) break; n = o; } return n; }, a = vn(1), b = vn(-1);
      cata.zacni(G, { L: w ? w.z.len : SPEC.len, sir: w ? w.sirka || 1.45 : 1.5, casti: praceNa(V, co), celo: S.flip < 0 ? 1 : -1, bok: a >= b ? 1 : -1, y: G.position.y - 0.05, von: Math.max(1.6, Math.min(4.6, Math.max(a, b) - 1.7)) }); }, cataKoniec: () => cata.odidi(), app, S, net, vlak, ticho: () => !tocne.el.hidden, misia: () => !!(online && online.cp && online.cp.prace && online.cp.prace.length), stroje: () => (online ? online.praca.nk : null), center: loko, esc, toast: (t, c) => toast(t, c), snd, prihlaseny: !!CFG.hrac, volne: () => menu.hidden && !depo.otv && !vPretekoch(), vidno: () => !!online && (!!online.ukaz || online.rezim === 'online'),
    vozidla: () => { const G = CFG.hrac && CFG.hrac.garaz; if (!G) return []; const K = [model.id, ...vlak.voz.map((v) => v.t.m.id)]; return [...G.vozidla.filter((v) => K.includes(v.kod)), ...(G.pozicane || []).filter((v) => (v.rusen ? v.kod === K[0] : K.indexOf(v.kod, 1) > 0))]; }, cisti: () => posk.volne().includes(model.id), vycisti: () => posk.vycisti(model.id), meno: (v) => ((v.rusen ? najdiRusen(v.kod) : VAGONY[v.kod]) || {}).nazov || v.kod,
    api: async (b) => { const r = await posli(CFG.hrac.garazUrl, b); CFG.hrac.garaz = r.garaz; stavVozidiel(r.garaz); if (!posk.stav().spina) posk.vycisti(model.id); if (r.profil) { CFG.hrac.profil = r.profil; M('prof').innerHTML = profilHtml(r.profil, CFG.hrac.meno, esc); } return r; } });
  /** ľavý stĺpec: údaje vlaku, vysielačka, karty udalostí, nová verzia a hlášky idú pod sebou, aby nezakrývali výhľad na trať */
  const tel = new Telefon({ app, store, cela, toast: (t) => toast(t), jazdi: () => S.run && menu.hidden && !depo.otv });
  const LAVE = ['.mt-pos', '.mt-cp', '.mt-radio', '.mt-ud', '.mt-nasl', '.mt-spol', '.mt-nova', '.mt-toast'], lave = []; function rozlozLavy() {
    const on = S.run && menu.hidden && !depo.otv; app.classList.toggle('mt-lavo', on); for (const e of lave) { e.style.top = e.style.left = e.style.bottom = e.style.width = e.style.maxHeight = ''; e.classList.remove('mt-telskry'); } lave.length = 0; if (!on) return;
    if (tel.on) { lave.push(...tel.rozloz(['.mt-start', ...LAVE])); return; }
    const R = app.getBoundingClientRect(), hud0 = app.querySelector('.mt-next'), sw = app.querySelector('.mt-sw'), dno = (e) => { const r = e && e.offsetWidth ? e.getBoundingClientRect() : null; return r && r.height && r.left - R.left < 60 && r.top - R.top < 180 ? r.bottom - R.top : 0; }; let y = Math.max(54, dno(hud0), dno(sw)) + 8; const paka = R.height - Math.max(200, R.height * 0.36), ch = app.querySelector('.mt-chat'), cr = ch && !ch.hidden && ch.offsetHeight ? ch.getBoundingClientRect() : null; let vedla = 0; /* otvorený chat hlášky nezakryje: idú vedľa neho, na úzkej obrazovke pod neho */ if (cr) { if (R.width - (cr.right - R.left) > 330) vedla = cr.right - R.left + 8; else y = cr.bottom - R.top + 8; }
    for (const s of LAVE) for (const e of app.querySelectorAll(s)) { const h = e.offsetHeight; if (!h) continue; e.style.top = y + 'px'; e.style.bottom = 'auto'; if (vedla && s !== '.mt-cp') e.style.left = vedla + 'px'; else if (y + h > paka && e.className.indexOf('mt-cp') < 0) e.style.left = '96px'; lave.push(e); y += h + 8; }
  }
  let tD = 0; function dozor(dt) {
    if (!S.run || S.havaria || S.sleduj) return; const e = S.ev || (S.ev = { cervena: 0, vystraha: 0, kto: null, brzdil: false, nadrych: 0 }), now = performance.now(), m = navest.minule;
    if (m) { navest.minule = null; if (m.stav === 'stoj' && now - m.od > 1500 && Math.abs(S.v) > 0.8) { e.cervena = now; toast('Prešiel si návestidlo <b>Stoj</b>. Okamžite zastav!', 'bad'); snd.beep(700, 0.6); } } if (e.cervena && now - e.cervena > 3e5) e.cervena = 0;
    { const q = ai.pred; if (q && !q.vrak && q.v < 0.3 && q.d < 160 && q.d > 3 && Math.abs(S.v) > 0.3 && S.kVlaku !== q.id) { S.kVlaku = q.id; toast(`Pred tebou stojí <b>${esc(q.cislo)}</b>. Príď k nemu pomaly, do 5 km/h, zastav pri nárazníkoch a pripoj ho klávesom <b>G</b>.`); } else if (!q || q.d > 600) S.kVlaku = 0; }
    const over = Math.abs(S.v) * 3.6 - I.lim; e.nadrych = Math.max(0, over > 3 ? over : e.nadrych - dt * 2); const p = ai.pred; if (S.brake >= 4 || S.emerg) e.brzdil = true;
    if (p && p.d < Math.max(700, S.v * S.v * 1.25 + 250) && (p.oproti || p.vrak || Math.abs(S.v) > p.v + 1) && Math.abs(S.v) > (p.vrak || p.v > 0.3 ? 1 : TUK)) { if (e.kto !== p.id) { e.kto = p.id; e.vystraha = now; e.brzdil = S.brake >= 4 || S.emerg; radio.prijmi(online && online.dispecer ? online.dispecer.meno : 'Výpravca', `Pozor, ${p.vrak ? 'pred vami je havária na trati' : p.oproti ? 'oproti vám ide ' + p.cislo + ' po tej istej koľaji' : 'pred vami je ' + p.cislo}, vzdialenosť ${dist(p.d)}. Okamžite zastavte!`); } if ((tD += dt) > 1.2) { tD = 0; snd.beep(1100, 0.18); } } else if (!p || p.d > 2600 || (!p.oproti && Math.abs(S.v) <= p.v)) { if (e.kto && (!p || p.id !== e.kto)) { e.kto = null; e.vystraha = 0; } }
  }
  /** zrážka s vlakom o; q = { typ, naraza: 'ja' | 'iny', vr } */
  function havaria(o, q) {
    const now = performance.now(), e = S.ev || {}, sila = Math.max(0.3, Math.min(1, 0.2 + q.vr / 22)), zad = q.typ === 'zozadu' && q.naraza !== 'ja', c = online && S.online && online.cp, mp = (zad && vlak.voz.length ? vlak.voz[vlak.voz.length - 1].G.position : center).clone();
    const ja = { typ: 'hrac', cislo: c ? c.cislo : 'tvoj vlak', v: +Math.abs(S.v).toFixed(1), naraza: q.naraza === 'ja', cervena: !!e.cervena, bezpov: !!(c && c.bezpov && Date.now() - c.bezpov < 9e5), vystraha: e.vystraha ? Math.round((now - e.vystraha) / 1000) : 0, brzdil: !!e.brzdil, nadrych: Math.round(e.nadrych || 0), cuval: S.v < -0.3, stalPred: Math.abs(o.v) < 0.3 };
    const iny = { typ: o.hrac ? 'hrac' : o.odst ? 'vozne' : 'ai', id: o.hrac || 0, cislo: o.cislo || 'iný vlak', gvd: o.T ? o.T.id : 0, v: +Math.abs(o.v || 0).toFixed(1), naraza: q.naraza !== 'ja', vrak: !!o.vrak }; const strana = Math.random() < 0.5 ? 1 : -1, onl = !!((S.online || S.plne) && online), poz = online ? online.poza() : null;
    S.havaria = { sila, zad, strana, miesto: mp, od: Date.now() }; S.v = 0; S.power = 0; S.emerg = true; S.brake = 10; if (vlak.car) { vlak.vstup(0); } app.classList.remove('mt-walk'); S.sit = Math.max(0, S.sit); snd.naraz(sila); snd.puff(0.6, 3); S.view = 1; app.dataset.view = 1; look.dist = 58; look.oy = 0.8; look.op = 0.24; store.set('jazda', null);
    const T = o.T, tp = T ? Date.now() - (ai.off.get(T.id) || 0) : 0, p = T && graf.poloha(T, tp), useky = [...new Set([...(p ? graf.useky(T, p) : []), ...(ai.trate ? usekyMiest(ai.trate, net, kolajePri(net, mp.x, mp.z)) : [])])], stav = {}; if (T) stav[T.id] = { zad: q.typ === 'zozadu' && q.naraza === 'ja', strana: -strana };
    const odst = o.odst ? spr.vrak(o.odst, mp) : null; if (odst) ai.docV.push({ id: 'l' + Date.now(), koniec: Date.now() + 25000, sila, prace: 0, odst });
    const zaz = { typ: q.typ, ja, iny, ...(odst ? { odst } : {}), sila: +sila.toFixed(2), x: +(net.raw.lon + mp.x / net.raw.kx).toFixed(5), y: +(net.raw.lat - mp.z / net.raw.ky).toFixed(5), stanica: I.st ? I.st.i : -1, useky, tp, stav, zad, strana, poz };
    if (onl) return online.havaria(zaz); const h = { id: 'l' + Date.now(), cas: Date.now(), koniec: Date.now() + TRVA, vlaky: T ? [T.id] : [], tp: T ? { [T.id]: tp } : {}, useky, prace: 0, x: zaz.x, y: zaz.y, stanica: zaz.stanica, stav: { ...stav, h0: { zad, strana } }, sila, ...(odst ? { odst } : {}), hraci: poz ? [{ id: 0, ja: true, cislo: 'tvoj vlak', poz }] : [] }; if (graf) { graf.hav.push(h); graf.zmena = true; } ai.off.delete(T && T.id);
    const v = vina(ja, iny, q.typ); setTimeout(() => kartaHavarie({ ...zaz, vina: v, text: verdiktText(ja, iny, v) }), 2600);
  }
  /** automatický vlak T narazil do vozňov, do iného automatického vlaku alebo do vraku; h = predbežný záznam, q = { T, o, vr, miesto } */
  function nehodaAi(h, q) {
    const { T, o, vr, miesto: mp } = q, D = mp.distanceTo(cam.position), kam = o.vrak ? 'do vraku' : String(o.id).startsWith('odst') ? 'do odstavených vozňov' : 'do vlaku ' + (o.cislo || ''), p = graf.poloha(T, h.tp[T.id]), onl = !!((S.online || S.plne) && online); if (D < 2500) { snd.naraz(h.sila * Math.max(0.08, Math.min(1, 60 / D))); }
    const odst = String(o.id).startsWith('odst') ? spr.vrak(String(o.id).slice(4), mp) : null; if (odst) { h.odst = odst; ai.docV.push({ id: h.id, koniec: h.koniec, sila: h.sila, prace: 0, odst }); }
    Object.assign(h, { x: +(net.raw.lon + mp.x / net.raw.kx).toFixed(5), y: +(net.raw.lat - mp.z / net.raw.ky).toFixed(5), stanica: -1, useky: [...new Set([...(p ? graf.useky(T, p) : []), ...(ai.trate ? usekyMiest(ai.trate, net, kolajePri(net, mp.x, mp.z)) : [])])].slice(0, 24), text: `Vlak ${T.cislo} narazil ${kam}, rýchlosť nárazu ${Math.round(vr * 3.6)} km/h.` }); let nd = 2500; net.stations.forEach((s, i) => { const d = Math.hypot(s.x - mp.x, s.z - mp.z); if (d < nd) { nd = d; h.stanica = i; } });
    toast('<b>Nehoda na trati.</b> ' + esc(h.text), 'bad'); if (onl) { online.api({ akcia: 'havaiav', z: h }).then(() => online.sync()).catch((e) => toast('Nehodu server nezapísal: ' + esc(e.message), 'bad')); return; }
    graf.hav.push({ ...h, koniec: h.cas + TRVA }); graf.zmena = true; for (const id of h.vlaky) ai.off.delete(id);
  }
  /** karta s výsledkom vyšetrovania */
  function kartaHavarie(z) {
    const K = okno2(), v = z.vina, moja = v && v.a, kde = z.stanica >= 0 && net.stations[z.stanica] ? 'pri stanici ' + net.stations[z.stanica].name : 'na trati';
    K.innerHTML = `<h2>Havária na trati</h2><p>${z.typ === 'oproti' ? 'Čelná zrážka' : 'Náraz zozadu'} ${esc(kde)}: ${esc(z.ja.cislo)} (${Math.round(z.ja.v * 3.6)} km/h) a ${esc(z.iny.cislo)} (${Math.round(z.iny.v * 3.6)} km/h). Cestujúcich prevzali záchranári, trať je zablokovaná a vlaky stoja, kým nehodu neodprace servisný vlak.</p>${v ? `<div class="mt-verd ${moja ? 'zle' : 'ok'}"><b>${v.a && v.b ? 'Vinní sú obaja' : v.a ? 'Vina je na tvojej strane' : v.b ? 'Si nevinný' : 'Nevinný je každý'}</b><p>${esc(z.text)}</p>${z.podpis ? `<small>${esc(z.podpis)}</small>` : ''}</div>${z.trest ? `<p>${esc(z.trest)}</p>` : ''}` : '<div class="mt-verd"><b>Vyšetrovanie prebieha…</b><p>Komisia prechádza návestidlá, rýchlosti a záznam z vysielačky.</p></div>'}<div class="go"><button class="main" data-n>${z.online ? 'Vybrať iný vlak' : 'Začať znova'}</button><button data-p>Pozrieť miesto nehody</button></div>`;
    K.querySelector('[data-p]').onclick = () => { K.parentNode.hidden = true; toast('Trať je zablokovaná, kým nehodu neodprace servisný vlak. Nový vlak si vyberieš cez Menu (Esc).'); }; K.querySelector('[data-n]').onclick = () => { K.parentNode.hidden = true; S.run = false; S.online = false; S.havaria = null; if (online) online.stop(); app.classList.add('mt-inmenu'); if (z.online && naOnline) { place(sel.st, sel.east); naOnline(); } else { place(sel.st, sel.east); openMenu(); } };
  }
  let okno3 = null; function okno2() { if (!okno3) { const o = el('div', 'mt-menu mt-on'); okno3 = el('div', 'mt-card'); o.append(okno3); app.append(o); } okno3.parentNode.hidden = false; odomkni(); return okno3; }

  /** vlaky ostatných hráčov v okolí v tvare ako ai.V, aby zneli rovnako */
  function* hraci() { if (online) for (const [id, g] of online.duchovia) { const q = online.hraci.find((x) => x.id === id); if (!q || !g.V.H || !g.L.body.visible) continue; const rad = q.d.rus || '350'; yield ['h' + id, Object.assign(g, { ok: 1, vrak: 0, v: Math.abs(q.d.v || 0), rad, el: ai.h.jeEl(rad), hk: q.d.hk })]; } }
  const ruch = new Ruch({ snd, S, net, world, land, cam, center, ai, vlak, pocasie, sky, cestujuci, cars, path: () => I.path, hraci, posunovaci: () => posunovaci(), body: () => loco.body, spec: () => SPEC, tunel: () => tunel(), dnu: () => S.view === 0 || !!(peso && peso.vo), peso: () => peso }); snd.priroda = () => ruch.ukazka(); cars.oko = cam; cestujuci.oko = cam.position;

  // ------------------------------------------------------------ pešo po mape
  const dvereV = cestujuci.dvereV = new Dvere({ snd, cam, zem: (x, z, y) => (peso ? peso.podlaha(x, z, y) : null), vnutri: () => (!S.run ? null : peso.on ? (peso.vo && peso.vo.cab ? { G: peso.G(), C: peso.vo.cab } : null) : S.view === 0 && !vlak.car && SPEC.osob ? { G: diel(), C: cab } : null) }); vlak.dvereV = dvereV; const dvereO = new DvereOnline({ dvere: dvereV, online: () => online, ai, spr, ja: () => ({ id: S.sleduj || (CFG.hrac && CFG.hrac.id), L: loco, V: vlak }) });
  const podV = new PodVlakom({ app, snd, api: () => nasl.h.api(), profil: (p) => nasl.h.profil(p), koniecMisie: () => nasl.h.koniecMisie(), toast: (t, c) => toast(t, c), menu: () => { peso.zrus(); store.set('jazda', null); M('leave').click(); store.set('jazda', null); } });
  peso = new Peso({ zrazeny: (v) => podV.start(v), dvere: dvereV, get vagon() { return vagon; }, pytaj: (m, t, a, n, L) => radio.prijmi(m, t, a, n, L), store, krokZvuk: (b) => blizko.krok0(b), S, net, world, land, scene, cam, look, center, loko, vlak, ai, spr, ces: cestujuci, snd, app, najdi: najdiRusen, posun: () => posunU.akt, touch, esc, toast: (t, c) => toast(t, c), dist: (d) => dist(d), loco: () => loco, cab: () => cab, diel: () => diel(), spec: () => SPEC, model: () => model, online: () => online, casy: (T) => graf && graf.casy(T), drzi: () => udal.drzi, ploty: () => okolie.ploty(), polAuta: (k) => cars.pol(k), klaves: (k = 'von') => kl.prve(k),
    zmena: () => { side.pos = null; if (!pesi()) held.clear(); /* pri nástupe a výstupe chôdza pokračuje */ mysou(); hud(); }, panel: (f) => { const e = el('div', 'mt-pes'); e.innerHTML = '<b></b><button type="button" class="main"></button>'; e.hidden = true; ui.append(e); e.querySelector('button').onclick = (q) => { q.currentTarget.blur(); f(); mysou(); }; return e; },
    /** hráč prevzal iný rušeň: n = { voz, P, H } od spriahadla rušňa */
    vymen: (id, n, prazdny) => { zamenRusen(id); vlak.set(n.voz, SPEC); vlak.nl = n.nl; if (prazdny) for (const w of vlak.voz) obsad(w, -999); vlak.ids = null; vlak.P = n.P; vlak.H = n.H; vlak.H = vlak.at(SPEC.len / 2 - SPEC.bogie); while (vlak.P.length > 1 && vlak.P[vlak.P.length - 1] !== vlak.H.p) vlak.P.pop(); vlak.T = vlak.at(vlak.L); while (vlak.P.length > 1 && vlak.P[0] !== vlak.T.p) vlak.P.shift(); Object.assign(S, { v: 0, flip: 1, rev: 1, power: 0, tract: 0, brake: 10, emerg: false, wheel: 0, sit: 0, stopped: -1 }); locs(); vlak.detail(vlak.det); for (const q of cab.znaky || []) q.visible = vlak.osob > 0; look.yaw = look.pitch = 0; pose(); info(); start.zrus(); startuj(); uloz(); } });

  // ------------------------------------------------------------ slučka
  const naNast = (x, z) => world.platforms.some((p) => { const q = p.rows[p.rows.length >> 1]; return p.rows.length > 1 && Math.abs(q[0] - x) + Math.abs(q[1] - z) < cestujuci.os(p).L + 40 && !!cestujuci.naPerone(p, x, z, 0.1); });
  /** ktorý zásahový tím práve znie: prichádzajúci so sirénou má prednosť, inak najbližší */
  const tymZvuk = () => { if (zasah.vrak) return zasah; const L = [zasah, ...neh.tymy, ...[...neh.cudzie.values()].flatMap((q) => q.tymy)].filter((z) => z.G && z.A); if (L.length < 2) return L[0] || zasah; const t = performance.now(); if (tymZvuk.z && L.includes(tymZvuk.z) && t - tymZvuk.t < 1500) return tymZvuk.z; const c = cam.position, d = (z) => Math.hypot(z.A.x - c.x, z.A.z - c.z) - (z.faza === 'prichod' && z.t < 9 ? 500 - z.t * 20 : 0); tymZvuk.t = t; return (tymZvuk.z = L.reduce((a, b) => (d(b) < d(a) ? b : a))); };
  /** Posunovač, ktorý práve odváža zabudnuté vozne */
  const posunovaci = () => { const o = []; for (const q of spr.vsetky) { if (!q.odv || !q.voz.length) continue; const D = q.odv, t = performance.now(); if (D.zt === undefined) { D.zt = t; D.zs = D.s; D.zv = 0; D.g = { ok: 1, vrak: 0, rad: '742', el: false, L: { body: q.voz[0].G }, V: { voz: q.voz.slice(1) }, v: 0 }; } else if (t - D.zt > 250) { D.zv = D.s < 1e8 ? Math.max(0, Math.min(12, (D.s - D.zs) / (t - D.zt) * 1000)) : 0; D.zt = t; D.zs = D.s; } D.g.v = D.zv; o.push(['p' + q.id, D.g]); } return o; };
  const blizko = new Blizko({ snd, ruch, S, cam, net, land, pocasie, sky, get zasah() { return tymZvuk(); }, chodec: () => neh.u && neh.u.p, odprac, loko, peso: () => peso, stier: () => stier, vozen: () => vlak.car > 0, dnu: () => S.view === 0 || !!peso.vo, alt: () => POC.uAlt.value, tunel: () => tunel(), nast: naNast }); const hlasyZv = new HlasyZvierat({ snd, ruch, zver, zvierata, cam, dnu: () => S.view === 0 || !!peso.vo }); const hlasyL = new HlasyLudi({ hlasy: hlasyZv, dom: priDomoch, snd, cam });
  const technika = snd.tech = new Technika({ snd, ruch, S, loko, cars, start, prist, poruchy: () => poruchy, pocasie, spec: () => SPEC, rad: () => model.zaklad || model.id, voznov: () => vlak.voz.length, dnu: () => S.view === 0 || !!peso.vo, tunel: () => tunel(),
    ini: () => { const o = []; for (const [id, g] of hraci()) { const q = online.hraci.find((x) => 'h' + x.id === id), V = g.V.voz; o.push({ id, rad: g.rad, el: g.el, zv: q.d.zv || 0, n: V.length, p: g.L.body.position, kon: V.length ? V[V.length - 1].G.position : null }); } return o; },
    havarie: () => (graf && S.run ? graf.hav : []).filter((h) => h.x && Date.now() - h.cas < 60000).map((h) => ({ id: h.id, cas: h.cas, sila: h.sila, x: net.X(h.x * 1e7), z: net.Z(h.y * 1e7), moja: String(h.id)[0] === 'l' || (h.hraci || []).some((u) => u.ja) })) });
  const vozneZ = snd.vozne = new Vozne({ snd, ruch, S, vlak, cam, peso: () => peso, dnu: () => S.view === 0 || !!peso.vo });
  const miesta = snd.miesta = new Miesta({ snd, ruch, S, cam, net, world, land, pocasie, sky, strecha: (x, z) => (world.stropy || []).some((q) => odBudovy(q, x, z) <= 0), dnu: () => S.view === 0 || !!peso.vo, tunel: () => tunel() });
  /** ľudia vo vozni, v ktorom hráč je (src/vovlaku.js) */
  /** vlak nepôjde, kým hráč práve vystupuje alebo nastupuje: stojí vnútri pri dverách, alebo vonku pri otvorených */
  const vozPl = new NaPlosine({ ces: cestujuci, dvere: dvereV, cam, toast: (t) => toast(t) });
  ai.pocka = (id) => { if (vozPl.drzi(id)) return true; if (!peso) return false; const w = peso.vo; if (w) { if (w.typ !== 'ai' || w.id !== id || !(w.car || w.V.loko.osob)) return false; return !!Dvere.vnutri(w.car ? w.V.voz[w.car - 1] : peso.G(), w.x, w.z, w.car ? w.V.vys : w.cab.vys); } const d = peso.on && peso.priDverach(); return !!d && d.p.q.typ === 'ai' && d.p.q.id === id && d.dz < 1.5 && d.p.d < 2 && dvereV.otvorene(d.w, d.i); };
  const vagon = new VoVlaku({ huka: () => !!snd.h, S, vlak, cab: () => cab, telo: () => loco.body, osob: () => SPEC.osob, rus: () => model.id, peso: () => peso, esc, toast: (t) => toast(t), hod: () => sky.hour ?? 12, prsi: () => !!pocasie.a && pocasie.a.dazd > 0.12, rych: (host) => (host ? peso.rych() : S.v), ciel: (host) => {
    if (!host) { const st = I.st, vSt = S.stopped >= 0 && Math.abs(S.v) < 0.05, cp = S.online && online && online.cp, b = cp && !cp.hotovo && cp.body[cp.i]; if (!st) return null; const m = Math.max(0, st.d), s = m / Math.max(5, Math.abs(S.v)); if (cp && cp.body.some((q, k) => k >= cp.i && q.st === st.i && !q.zast) && !vSt) return { id: 'x' + st.i, m, s: 1e6, nazov: net.stations[(b || { st: st.i }).st].name, mesk: null }; return { id: st.i, m, s, nazov: net.stations[st.i].name, mesk: b ? online.meskanie() : null, vStanici: vSt }; }
    const T = host.typ === 'ai' && host.g.T; if (!T || !graf) return null; const C = graf.casySkut(T), n = Date.now() - (ai.off.get(T.id) || 0), tu = C.findIndex((q) => n > q.pr - 12000 && n < q.od + 12000), k = C.findIndex((q) => q.pr > n); if (k < 0 && tu < 0) return null; const c = C[k < 0 ? tu : k]; return { id: T.id + ':' + (k < 0 ? tu : k), m: 0, s: Math.max(0, (c.pr - n) / 1000), nazov: net.stations[c.st].name, mesk: graf.meska(T, k < 0 ? tu : k), vStanici: tu >= 0 && Math.abs(peso.rych()) < 0.05 };
  } });
  const casnik = new Casnik({ vagon, ws: () => (peso.vo ? peso.vo.ws : S.ws) || null, app, toast: (t) => toast(t), esc });
  const zima = new Zima({ scene, net, land, ces: cestujuci, plan: cars.plan, hod: () => sky.hour ?? 12, center, domoch: priDomoch });
  /** najbližší idúci vlak k miestu: { x, z, d, v } alebo null */
  const idVlak = (x, z) => { let n = null; for (const t of cestujuci.T || []) { const v = Math.abs(t.v ?? t.V.lv ?? 0); if (v < 0.5) continue; const G = [t.V.telo, ...t.V.voz.map((w) => w.G)]; for (const g of G) { if (!g) continue; const d = Math.hypot(g.position.x - x, g.position.z - z); if (!n || d < n.d) n = { x: g.position.x, z: g.position.z, d, v }; } } return n; };
  const leto = new Leto({ scene, net, land, ces: cestujuci, plan: cars.plan, zver, hod: () => sky.hour ?? 12, domoch: priDomoch, vlak: idVlak });
  const reakcie = new Reakcie({ ces: cestujuci, cars, domoch: priDomoch, land, net, vlak: idVlak, huka: () => (snd.h || performance.now() - (snd.tH || -9e9) < 320 ? loco.body.position : null) }); cestujuci.chodci.vlak = idVlak; cestujuci.chodci.huka = reakcie.h.huka;
  /** ľudia v hale depa, ku ktorej sa hráč priblíži */
  const zivotD = new ZivotDepa(scene, { efekt: 1 }); let tZd = 0; const depaKrok = (dt) => { if ((tZd -= dt) <= 0) { tZd = 1.5; const n = opravy.najdi(); if (n && n.d < 190) zivotD.stanica(n.m, net); else if (zivotD.kl) zivotD.reset(); } zivotD.krok(dt); };
  const cataT = new CataTrat({ app, S, I, scene, net, world, land, ces: cestujuci, snd, esc, celo: (sg) => celo(sg), center, radio: (k, t) => radio.prijmi(k, t), vlaky: () => { const o = [loko, ...vlak.voz.map((w) => w.G.position)]; for (const g of [...[...ai.V.values()].filter((q) => q.ok), ...(online ? online.duchovia.values() : [])]) o.push(g.L.body.position, ...g.V.voz.map((w) => w.G.position)); return o; }, huka: () => !!snd.h || performance.now() - (snd.tH || -9e9) < 320, prsi: () => !!pocasie.a && pocasie.a.dazd > 0.3, hod: () => sky.hour ?? 12, stanice: () => net.stations, profil: (p) => nasl.h.profil(p), toast: (t, c) => toast(t, c),
    zap: () => store.get('udalosti', 1) && Math.abs(S.v) > 8 && S.v > 0 && !udal.bezi && !neh.bezi && !nasl.bezi && zaned.d === null && !poruchy.d && !vPretekoch() && !turbo() && !odprac.akt && !zverT.g && !(I.st && I.st.d < 1200) && !(online && online.cp && online.cp.prace && online.cp.prace.some((p) => p.m && !p.stav)), api: () => (online && S.online && CFG.hrac && !S.cheat ? (b) => (b.akcia === 'udalostzac' ? online.api(b) : apiPo(b)) : null) });
  const pochodz = new Pochodzkar({ S, I, scene, net, world, ces: cestujuci, center, cas: () => cars.plan.cas(), hod: () => sky.hour ?? 12, prsi: () => !!pocasie.a && pocasie.a.dazd > 0.3, vlaky: () => cataT.h.vlaky(), huka: () => !!snd.h || performance.now() - (snd.tH || -9e9) < 320, volne: () => !cataT.m });
  const zivH = { scene, net, land, world, ces: cestujuci, plan: cars.plan, hod: () => sky.hour ?? 12, domoch: priDomoch, okolie, noc: () => sky.night || 0 }, nocT = new Noc(zivH), trh = new Trh(zivH), priVode = new PriVode(zivH), stavba = new Stavba(zivH), zapasT = new Zapas(zivH), cvicenie = new Cvicenie(zivH), dedina = new Dedina({ ...zivH, cars }), oslava = new Oslava(zivH), dazdT = new Dazd({ scene, ces: cestujuci, cars, cam, dazd: () => (pocasie.a ? pocasie.a.dazd : 0), mokro: () => pocasie.mokro || 0 });
  const dvory = new Dvory({ ...zivH, rok: () => pocasie.rok() }), krdel = new Krdel({ ...zivH, rok: () => pocasie.rok() }), arealZ = new ArealZivot(zivH), zimaR = new ZimaRano({ ...zivH, cam }), exped = new Expedicia(zivH);
  const vrtulnik = new Vrtulnik({ scene, ces: cestujuci, net, land, world, cars, snd, ruch, center, ploty: () => okolie.ploty(), zasahy: () => [zasah, ...neh.vsetky()], pocasie: () => ({ dazd: pocasie.a ? pocasie.a.dazd || 0 : 0, sneh: pocasie.a ? pocasie.a.sneh || 0 : 0, vietor: pocasie.a && pocasie.a.w ? Math.hypot(...pocasie.a.w) : 0 }), dnu: () => S.view === 0 || !!peso.vo });
  const lesP = new LesPraca({ scene, net, land, ces: cestujuci, center, cas: () => cars.plan.cas(), hod: () => sky.hour ?? 12, prsi: () => !!pocasie.a && pocasie.a.dazd > 0.12 });
  const naPoli = new NaPoli({ scene, net, land, center, cas: () => cars.plan.cas(), rok: () => pocasie.rok(), hod: () => sky.hour ?? 12, prsi: () => !!pocasie.a && pocasie.a.dazd > 0.12, pole: (x, z) => zvierata.pole(x, z) });
  const pesV = new PesVoVozni({ vagon }), fotografi = new Fotografi({ scene, net, ces: cestujuci, world, center, cas: () => cars.plan.cas(), hod: () => sky.hour ?? 12, prsi: () => !!pocasie.a && pocasie.a.dazd > 0.12, huka: () => !!snd.h, vlaky: () => { const o = [{ x: loco.body.position.x, z: loco.body.position.z, v: Math.abs(S.v), ja: 1 }]; for (const g of ai.V.values()) if (g.ok && !g.vrak) o.push({ x: g.L.body.position.x, z: g.L.body.position.z, v: Math.abs(g.v || 0) }); return o; } });
  const vozickar = new Vozickar({ S, scene, net, ces: cestujuci, center, stojace: () => { const o = [], now = Date.now(); if (S.run && S.stopped >= 0 && Math.abs(S.v) < 0.05 && vlak.vezie) o.push({ id: 'ja', zostava: 60, stoji: () => S.run && Math.abs(S.v) < 0.05 }); for (const [id, g] of ai.V) if (g.ok && !g.vrak && g.T && (g.stal || 0) > 3) { const c = graf.casy(g.T).find((q) => q.od > now); if (c && c.pr <= now + 5000) o.push({ id, zostava: (c.od - now) / 1000, stoji: () => ai.V.get(id) === g && g.ok && Math.abs(g.v || 0) < 0.05 }); } return o.filter((t) => !vozPl.ma(t.id)); /* vozeň s plošinou nepotrebuje rampu */ } });
  const revizor = new Revizor({ vagon, vlak, ws: () => (peso.vo ? peso.vo.ws : S.ws) || null, toast: (t) => toast(t) });
  const stojaci = new Stojaci({ vlak, vagon });
  const striedR = new Striedanie({ S, scene, net, ces: cestujuci, ai: () => ai.V, casy: (T) => graf.casySkut(T), strany: (b) => sprv.okna(b, 1).filter((s) => s.p.st >= 0), center });
  cestujuci.vozen = vagon; vlak.oslovSpr = () => toast('<b>Sprievodca:</b> ' + ['Dobrý deň, kolega. Vy lístok nepotrebujete.', 'Všetko v poriadku, lístky mám skontrolované.', 'Prejdite, prosím, idem kontrolovať lístky ďalej.'][Math.random() * 3 | 0]);
  const posLudia = new Posunovaci({ S, scene, net, ces: cestujuci, vlak, spr, loko: () => loco.body, posun: () => posunU.akt, ai: () => [...ai.V.values()].filter((g) => g.ok && !g.vrak), center, tuk: (c) => hlasyL.daj(c, 'kladivko') }); const zivot = new Zivot({ peso, ces: cestujuci, cars, net, neh, zasah, vypravca, sprievodca: sprv, nasl: () => nasl, hod: () => sky.hour ?? 12, trub: (c, l) => technika.zatrub(c, l), toast: (t, c) => toast(t, c), esc, odchod: (i) => { const o = graf && osobnyDo(i); if (!o) return null; const Z = o.T.Z, c = Z && Z[Z.length - 1], q = c && net.stations[c.st]; return { m: (o.od - Date.now()) / 60000, cislo: o.T.cislo, ciel: q && c.st !== i ? q.name : '' }; } });
  const tunel = () => (peso.on ? peso.tunel() : tunnel());
  const tunnel = () => { const e = net.edges[S.front.e]; return e.tu.some((q) => S.front.s > q[0] && S.front.s < q[1]) ? 1 : 0; };
  let last = 0, tI = 0, slow = 0; const cc = new THREE.Vector3();
  /** kreslenie nikdy nečaká na grafickú kartu: čo ešte nemá pripravený program, sa ukáže o chvíľu */
  function draw() { renderer.snimka = (renderer.snimka || 0) + 1; /* zrkadlá a odraz vody sa kreslia v rôznych snímkach */ zostava = lenivo(renderer, kresli, nac.on ? 12 : 4, nac.on ? 10 : undefined); }
  function kresli() {
    if (!S.front) return;
    camera(); if (S.sleduj === 'zaznam') { zazn.kamera(cam, 0); cam.updateMatrixWorld(); } sky.update(cam, 0, S.view !== 0);
    S.zbN = Math.max(0, Math.min(1, (S.zbN ?? 1) + (S.bezN === 1 || (S.bezN === 3 && performance.now() < S.napT - 2200) ? -0.012 : 0.012))); if (loco.zberac) loco.zberac(Math.min(S.zbv ?? 1, S.zbN)); const ln = S.light ? 1 : 0, dirI = S.flip > 0 ? 0 : 1; loco.lamps.forEach((l, i) => { l.white.visible = ln && i === dirI && !S.rv; l.red.visible = ln && i !== dirI; }); { const w = vlak.riadiaci; if (w && w.lampy) { w.lampy.white.visible = !!(ln && S.rv); w.lampy.red.visible = !!(ln && !S.rv); } } loco.spots.forEach((l, i) => { l.intensity = ln && i === dirI ? 20 + sky.night * 1500 * (1 - 0.65 * sky.biela) : 0; });
    zrk.poloz(loco.body);
    svetla(cam, sky.night, mojeHalo, S.view === 0); if (S.run && S.view === 0 && !vlak.car && !S.rv) { cam.updateMatrixWorld(); zrk.kresli(cam, prist.rosaZ, pocasie.a && !tunnel() ? Math.min(1, pocasie.a.dazd * 1.5) : 0, 1 - sky.night * 0.9, (u) => { loco.body.visible = u; loco.bogies.forEach((b) => { b.visible = u; }); }); }
    land.odraz(renderer, scene, cam, [...grass.tiles.values(), ...cestujuci.S.map((q) => q.o), cestujuci.dv]); renderer.clear(); renderer.render(scene, cam);
    if (S.run && S.view === 0 && vlak.car) { vlak.svetlo(sky, tunnel(), vlak.voz[vlak.car - 1].G.rotation.y); renderer.clearDepth(); renderer.render(vlak.sc, cabCam); } else if (S.run && S.view === 0) {
      LV.power += (S.power / 10 - LV.power) * 0.25; LV.brake += (S.brake / 10 - LV.brake) * 0.25; LV.rev += (S.rev - LV.rev) * 0.25; const L = cab.levers[S.flip > 0 ? 0 : 1]; L.power.rotation.x = (0.55 - LV.power * 1.1) * (L.power.userData.nas || 1); L.brake.rotation.y = 0.6 - LV.brake * 1.6; L.rev.rotation.x = -LV.rev * 0.42;
      const tun = tunnel(); if (cab.sklo) cab.sklo.opacity = Math.max(0.08, 1 - Math.max(sky.night, tun) * 0.92); cab.hemi.color.copy(sky.hemi.color); cab.hemi.intensity = (0.14 + sky.hemi.intensity * 0.95) * (1 - tun * 0.85); cab.sun.color.copy(sky.sun.color); cab.sun.intensity = sky.sun.intensity * 0.26 * (1 - tun); cab.sun.position.copy(sky.dir).applyAxisAngle(THREE.Object3D.DEFAULT_UP, -vedie().rotation.y).multiplyScalar(5); cab.lamp.forEach((l, i) => { l.intensity = i === 1 || i === 2 ? 2.2 : S.lampa ? 1.5 : S.sit < 0 ? 0.6 + sky.night * 0.5 : tun ? 0.35 : sky.night * 0.25; if (prv.P.budik && (i === 0 || i === 3) && !S.lampa && S.sit >= 0) l.intensity += 0.12 + sky.night * 0.3; });
      renderer.clearDepth(); renderer.render(cab.scene, cabCam);
    } else if (S.run && S.view === 4 && peso.vo && !peso.vo.lezi) {
      const w = peso.vo, tun = tunel(); if (w.car) { w.V.svetlo(sky, tun, peso.G().rotation.y); renderer.clearDepth(); renderer.render(w.V.sc, cabCam); } else {
        const K = w.cab; if (K.sklo) K.sklo.opacity = Math.max(0.08, 1 - Math.max(sky.night, tun) * 0.92); K.hemi.color.copy(sky.hemi.color); K.hemi.intensity = (0.14 + sky.hemi.intensity * 0.95) * (1 - tun * 0.85); K.sun.color.copy(sky.sun.color); K.sun.intensity = sky.sun.intensity * 0.26 * (1 - tun); K.sun.position.copy(sky.dir).applyAxisAngle(THREE.Object3D.DEFAULT_UP, -peso.G().rotation.y).multiplyScalar(5); K.lamp.forEach((l, i) => { l.intensity = i === 1 || i === 2 ? 2.2 : 0.6 + sky.night * 0.5; });
        renderer.clearDepth(); renderer.render(K.scene, cabCam); }
    }
  }
  const spajTrat = new BalikTrate(world, scene); let dA = 0, dB = 0, dobieha = false; // dobiehacie kroky po pomalej snímke nestavajú terén, inak by sa spomalenie samo predlžovalo
  function step(dt) {
    if (!S.ready) return;
    const zav = S.run && S.online && online && online.cp && online.cp.zav; ai.volno = !!zav; ai.zap = S.sleduj !== 'zaznam' && !!((S.run ? S.plne : !miestna()) || store.get('aivlaky', 1)); /* online sa ostatné vlaky vypnúť nedajú */ // preteky majú voľnú trať
    if (zav && zav.pauza) { S.tract = 0; } else if (S.run && S.sleduj) { if (S.sleduj === 'zaznam') zazn.krok(dt); else online.sledujKrok(dt); S.t += dt; walkStep(dt); } else if (S.run && (menu.hidden || S.online || S.plne || zive())) { const n = Math.ceil(dt / 0.02); for (let i = 0; i < n; i++) physics(dt / n); start.krok(dt); poruchy.krok(dt); prist.krok(dt); S.maz = prv.P.mazanie; snd.repro = prist.p('repro'); S.t += dt; walkStep(dt); if (S.havaria) { peso.zrus(); S.view = S.view || 1; kartaR.stoj(); } else kartaR.krok(dt, turbo()); }
    udal.krok(dt); nasl.krok(dt); zverT.krok(dt); neh.krok(dt); zivot.krok(dt); vagon.krok(dt); casnik.krok(dt); stojaci.krok(dt); revizor.krok(dt); pesV.krok(dt); dvereO.krok(); vozPl.krok(dt); vlak.dvereV.krok(dt); if (S.online && online && !S.havaria) { hodn.krok(dt, online.cp); zazn.krokNahravania(dt); } zasah.krok(dt); if (online) { online.praca.nk.krok(dt); online.praca.ns.krok(dt); } spr.krok(dt, cam); posunU.krok(dt); posLudia.krok(dt); striedR.krok(dt); fotografi.krok(dt); naPoli.krok(dt, cam.position); zima.krok(dt, center); leto.krok(dt, center); nocT.krok(dt, center); trh.krok(dt, center); priVode.krok(dt, center); stavba.krok(dt, center); zapasT.krok(dt, center); cvicenie.krok(dt, center); dedina.krok(dt, center); oslava.krok(dt, center); dvory.krok(dt, center); arealZ.krok(dt, center); zimaR.krok(dt, center); exped.krok(dt, center); krdel.krok(dt, center); dazdT.krok(dt); reakcie.krok(dt); cataT.krok(dt); pochodz.krok(dt); depaKrok(dt); lesP.krok(dt, cam.position); posk.krok(dt, stier); cata.krok(dt); zaned.krok(dt); vrtulnik.krok(dt); vozickar.krok(dt); odprac.krok(dt); zrazky(dt); efekty(scene).krok(dt, renderer.domElement.height);
    rozhlas.krok(dt); diesel.krok(dt, SPEC, loco, sky.night);
    if (online) online.update(dt);
    { const h = (a) => kl.drzi(a, held), k = menu.hidden; if (!podV.on) peso.krok(dt, k ? h('chV') - h('chZ') + (S.tw || 0) : 0, k ? h('chP') - h('chL') + (S.tr || 0) : 0, h('beh'), sky.night); }
    /* pri vysokom FPS sa autá, ľudia, zvieratá a zvuk rátajú asi 60-krát za sekundu, striedavo v dvoch skupinách; vlak, ostatné vlaky a pohľad v každej snímke */
    dA += dt; dB += dt; const tiA = nac.on || dA >= 0.0152, tiB = nac.on || (dB >= 0.0152 && (!tiA || dt >= 0.0152 || dB > 0.035)), tA = dA, tB = dB; if (tiA) dA = 0; if (tiB) dB = 0;
    jazda1.krok(dt, S.run ? prist.smyk : 0); pose(); camera(); if (S.sleduj === 'zaznam') zazn.kamera(cam, dt); drotySvetlo(renderer.domElement.height, sky.night); world.update(center, 1, nac.on ? 0 : 1); spajTrat.update(cam.position, dt); land.pocka = world.stavalo; land.lim = nac.on ? 140 : dobieha ? 2 : 60; land.fast = nac.on || !S.run || (land.miss > 60 && Math.abs(S.v) < 1); land.update(cam.position, center, sky, dt, tiB); trees.update(cc.copy(cam.position), land, S.run && (S.view === 0 || S.view === 4) ? null : [center.x, center.y + 2.5, center.z]); grass.update(cam.position, dt); sky.u.t.value += dt;
    if (tiA) cars.update(center, { front: S.front, rear: S.rear, v: S.run ? S.v : 0, path: I.path, cx: loko.x, cz: loko.z, ext: ai.ext, veh: [[loko.x, loko.z, 16], ...(loco.par ? [[loco.par.body.position.x, loco.par.body.position.z, 16]] : []), ...[...vlak.voz, ...spr.vsetky.flatMap((o) => o.voz)].map((q) => [q.G.position.x, q.G.position.z, 19])] }, tA, sky.night, sky.hour ?? 12, peso.on && !peso.vo ? [...(cestujuci.naCeste || []), peso] : cestujuci.naCeste, cam.position, !!pocasie.a && (pocasie.a.dazd > 0.25 || pocasie.a.sneh > 0.3 || pocasie.a.vis < 1500)); ai.update(dt, graf, online && online.zabrate(), online && online.telesa()); navest.update(performance.now(), S.run && !S.havaria ? I.path : [], online ? online.kol.telesa(ai.O || []) : ai.O || [], !!(S.online && online && online.zakaz()) || !!(S.start && !S.start.povol), sky.night, cam.position); dozor(dt); { const W = sprv.T, von = !!(W && W.id === 'ja' && sprv.q); if (vlak.sprVonku && !von && W && W.dv && W.hotov) vlak.sprNastupil(W.dv.w, W.dv.z); vlak.sprVonku = von; } vlak.update(S.run && menu.hidden ? dt : 0, cam, sky.night, S.run && vlak.car && S.view === 0 ? { car: vlak.car, x: S.wx, z: S.wz } : null); if (tiA) { parkovanie.krok(center, Math.min(tA, 0.1), sky.hour ?? 12); okolie.update(center); }
    if (tiB) { const V = [[loko.x, loko.z, S.run ? Math.abs(S.v) : 0]]; for (const g of ai.V.values()) if (g.ok && !g.vrak) V.push([g.L.body.position.x, g.L.body.position.z, Math.abs(g.v || 0)]); if (peso.on && !peso.vo) V.push([peso.x, peso.z, 1, true]); zvierata.update(cam.position, S.run ? tB : 0, sky.hour ?? 12, V); }
    vlak.telo = loco.body; if (tiB) { const T = [{ id: 'ja', v: S.v, V: vlak }]; for (const [id, g] of ai.V) if (g.ok && !g.vrak) T.push({ id, v: g.v || 0, V: g.V }); if (online && online.duchovia) for (const [id, g] of online.duchovia) if (g.V && g.V.H && g.L.body.visible) T.push({ id: 'h' + id, V: g.V }); cestujuci.prsi = !!pocasie.a && pocasie.a.dazd > 0.12; priDomoch.update(center, tB); cestujuci.update(center, S.havaria ? T.slice(1) : T, tB, sky.hour ?? 12); zver.update(center, tB, T, peso && peso.on && !peso.vo ? peso : null);
      const VL = S.havaria ? [] : [{ id: 'ja', v: S.v, body: vedie(), flip: S.flip, povol: S.run && !udal.drzi && !nasl.drzi && !(S.online && online && online.zakaz()) }]; for (const [id, g] of ai.V) if (g.ok && !g.vrak) VL.push({ id, v: g.v || 0, body: g.L.body, flip: 1, povol: true }); sprv.update(center, VL, tB); vypravca.update(center, VL, tB); }
    const cd = S.view === 0 ? 0 : cam.position.distanceTo(loko); if (tiA) snd.update(S.run ? S.v * 3.6 : 0, S.tract, S.cyl / 5, S.view === 0 || !!peso.vo, { id: model.zaklad || model.id, komp: S.run && prist.komp, fuk: [0.15, 1, 1.25][prist.p('ventil')] * technika.fuk, smyk: S.run ? prist.smyk : 0, lok: (S.view === 0 && (vlak.car || S.rv) ? 0.12 : S.view === 0 && SPEC.osob && S.sit < 0 ? 0.6 : 1) * start.hluk, ot: SPEC.electric ? 0 : technika.ot(diesel.ot), otm: SPEC.electric ? 1 : SPEC.ot[1], room: !SPEC.osob && !vlak.car && S.sit < 0 && Math.abs(S.wz) < 5.2, far: cd ? Math.min(1, 26 / Math.max(26, cd)) : 1, okno: S.oknoO, ai: ruch.najblizsi(ai.zvuk), auta: S.run && !(S.front && tunnel()) ? cars.zvuk || 0 : 0, tun: S.run && S.front ? tunel() : 0, dazd: pocasie.a ? pocasie.a.dazd * (S.view === 0 || peso.vo ? 0.6 : 1) * (S.run && S.front && tunel() ? 0 : 1) : 0 });
    ruch.depo(dt, null); ruch.krok(dt); blizko.krok(dt); hlasyZv.krok(dt); hlasyL.krok(dt); technika.krok(dt); vozneZ.krok(dt); miesta.krok(dt); opravy.krok(dt); tocne.krok(dt); nasypky.krok(dt);
    if (S.ready && !S.run && (tPr += dt) > 0.35) { tPr = 0; pripravVozidla(); }
    pocasieKrok(dt); if (net.raw) { const k = teplo(net.raw.lat - center.z / net.raw.ky, center.y + POC.uAlt.value); POC.uKraj.value += (k - POC.uKraj.value) * Math.min(1, S.run ? dt * 0.05 : 1); } tI -= dt; if (tI <= 0) { tI = 0.12; rozlozLavy(); info(); vyhybky(); hud(); if (!menu.hidden) ideD(); cesta.update(smieVyh()); zlaKolaj(); vyPanel(); drawMap(); if (S.view === 0) dash(); else if (peso.vo && peso.vo.cab) peso.vo.cab.panel({ ...udaje, time: clock(), dir: 'VPRED', st: '', sd: '', nl: '', sw: '', gr: '', v: Math.abs(peso.rych()) * 3.6, over: false, ciel: -1, kv: 3, sed: peso.vo.flip > 0 ? 0 : 1, i1: 200, ia: 200, ib: 200, kn: 40, pipe: 5, cyl: Math.abs(peso.rych()) < 0.1 ? 2 : 0, power: 0, brake: 0, emerg: false }, Math.max(sky.night, tunel())); if (sky.night > 0.4) { const n = world.lamps.map((l) => [Math.hypot(l[0] - cam.position.x, l[1] - cam.position.z), l]).sort((a, b) => a[0] - b[0]); pools.forEach((p, i) => { if (!n[i]) { p.intensity = 0; return; } p.position.set(n[i][1][0], 4.9 + n[i][1][2], n[i][1][1]); p.intensity = n[i][0] < 260 ? 38 * sky.night : 0; }); } else pools.forEach((p) => { p.intensity = 0; }); }
  }
  function loop(t) {
    requestAnimationFrame(loop); const raw = (t - last) / 1000; last = t; if (depo.otv) { depo.krok(raw); depo.kresli(); ruch.depo(Math.min(raw, 0.1), depo); return; } fN++; if (t - fT >= 500) { if (fT) fps.textContent = Math.round(fN * 1000 / (t - fT)) + ' FPS'; fN = 0; fT = t; } let dt = Math.min(0.6, raw); dobieha = true; while (dt > 0.1 && !nac.on) { step(0.1); dt -= 0.1; } dobieha = false; step(Math.min(0.1, dt)); if (!nacitavam()) draw(); // pomalé snímky nespomalia vlak
    if (S.run && !nac.on && ostr === 'auto') { // slabší počítač: najprv ubrať to, čo stojí veľa a najmenej ho vidno, rozlíšenie až nakoniec; po zrýchlení sa všetko vráti
      slow += raw > 0.5 ? 0 : raw > 0.027 ? raw : -raw * 2; slow = Math.max(0, slow); rychle = raw < 0.0185 ? rychle + raw : Math.max(0, rychle - raw * 4);
      if (slow > 4 && usp < USP.length + 2) { if (t - zvysene < 40000) cakajO = Math.min(240, cakajO * 2); usporit(usp + 1); slow = rychle = 0; } else if (rychle > cakajO && usp > 0) { usporit(usp - 1); rychle = 0; zvysene = t; }
    }
  }
  // na pozadí prehliadač nekreslí a zastaví requestAnimationFrame: jazdu vtedy posúva časovač vo vlastnom vlákne
  const pozadie = () => { const t = performance.now(); if (!last || depo.otv || (!document.hidden && t - last < 400)) return; /* aj viditeľné, ale zakryté okno */ let d = Math.min(nac.on ? 0.1 : 5, (t - last) / 1000); last = t; while (d > 0.001) { const k = Math.min(0.1, d); dobieha = !nac.on && d > 0.15; step(k); d -= k; if (!document.hidden && performance.now() - t > 150) break; } dobieha = false; last = performance.now(); /* čas strávený dobiehaním sa nesmie dobiehať znova: pri načítaní tak hra stála aj 20 sekúnd */ };
  if (!CFG.test) { try { const w = new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),100)'], { type: 'text/javascript' }))); w.onmessage = pozadie; w.onerror = () => setInterval(pozadie, 250); } catch (e) { setInterval(pozadie, 250); } }
  cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); if (nac.on) nac.sprava('<b>Grafická karta prestala odpovedať</b>Zavri iné karty a prehliadače s 3D hrami a obnov stránku.' + (CFG.karta ? '<i>' + esc(CFG.karta) + '</i>' : ''), [['Obnoviť stránku', () => location.reload()]]); }); cv.addEventListener('webglcontextrestored', () => { land.reset(); land.fRe = true; grass.clear(); trees.last = null; });
  // uloženie jazdy: keby prehliadač kartu zahodil, dá sa pokračovať
  // nová verzia na webe: ponúknuť načítanie, jazda sa dá potom obnoviť
  let nova = false; const verzia = () => { if (nova || !CFG.verziaUrl) return; fetch(CFG.verziaUrl, { cache: 'no-store' }).then((q) => q.json()).then((q) => { if (!q.v || q.v === CFG.version || nova) return; nova = true; const b = el('button', 'mt-nova', 'Je nová verzia ' + esc(q.v) + ' – načítať'); b.onclick = () => { uloz(); location.reload(); }; app.append(b); }).catch(() => {}); };
  setInterval(verzia, 120000); document.addEventListener('visibilitychange', () => { if (!document.hidden) verzia(); });
  const uloz = () => { if (S.havaria || !S.run || !S.ready || !S.front || S.sleduj || !vlak.H) return; const os = I.sg * S.flip, z = (o, k) => Object.fromEntries(k.map((q) => [q, o[q]]));
    store.set('jazda', { t: Date.now(), ver: CFG.trackVer, x: +(net.raw.lon + loko.x / net.raw.kx).toFixed(5), y: +(net.raw.lat - loko.z / net.raw.ky).toFixed(5), e: vlak.H.e, s: +vlak.H.s.toFixed(2), d: vlak.H.d, cs: os < 0 ? -1 : 1, P: vlak.P.map((p) => [p.e, p.d]), c: (I.path || []).slice(1, 36).map((p) => [p.e, p.sign * os]), supr: sup.id, rus: model.id, voz: vlak.voz.map((v) => v.t.m.id), nl: vlak.nl, odst: spr.uloz(), toc: tocne.uloz(), posun: posunU.uloz(), car: vlak.car, S: z(S, ['turbo', 'cheat', 'v', 'power', 'tract', 'brake', 'cyl', 'emerg', 'rev', 'flip', 'light', 'view', 'dist', 'hour', 't', 'stopped', 'sit', 'wx', 'wz', 'ws', 'wheel', 'rv', 'napVsade']), ...(peso.on && { car: 0, pes: peso.uloz() }), look: z(look, ['yaw', 'pitch', 'dist', 'oy', 'op']), h: sel.hour, st: sel.st, east: sel.east, cp: S.online && online ? online.cp : null, plne: S.plne, zs: S.start ? 1 : 0, tr: S.online ? null : trasa }); };
  setInterval(uloz, 5000); addEventListener('pagehide', uloz); document.addEventListener('visibilitychange', uloz);
  // ---- online: rozhranie pre src/online.js
  /** rušeň cudzieho vlaku bez reflektorov (počet svetiel v scéne sa nesmie meniť) */
  /** id = typ rušňa cudzieho hráča; vlaky bez hráča dostanú náhodný typ */
  function lokoNova(f, id) { const m = najdiRusen(id) || (id === undefined ? RUS.filter((r) => !jeMuv(r.id) && !jeVozen(r.id))[Math.random() * RUS.filter((r) => !jeMuv(r.id) && !jeVozen(r.id)).length | 0] || RUSNE[0] : RUSNE[0]), L = m.exterier(); L.model = m; L.spec = m.spec; nafarbi(L, m, f && f[m.id]); for (const q of L.spots) L.head.remove(q, q.target); L.halo = halo(L, true); posad(L, m.id, Math.random() * 4 | 0); return L; }
  const polozLoko = (L, V, f, w) => { if (L.par) { const s = L.spec || SPEC; L.strana(1); polozDiel(net, L.par, V.at(posunDielu(s)), V.at(posunDielu(s) + 2 * s.bogie), s.bogie, w); if (L.mod) polozModul(net, L, s, (D) => V.at(D), w); } const BG = (L.spec || SPEC).bogie, a = V.at(0), b = V.at(2 * BG), p = {}, q = {}; net.at(a.e, a.s, p); net.at(b.e, b.s, q); p.y = net.y(a.e, a.s); q.y = net.y(b.e, b.s); const pitch = Math.atan2(p.y - q.y, 2 * BG), yaw = Math.atan2(-(p.x - q.x), -(p.z - q.z)); for (const o of [L.body, L.head]) { o.position.set((p.x + q.x) / 2, (p.y + q.y) / 2, (p.z + q.z) / 2); o.rotation.set(pitch, yaw, 0, 'YXZ'); } [[p, a], [q, b]].forEach(([c, l], i) => { const B = L.bogies[i]; B.position.set(c.x, c.y, c.z); B.rotation.set(pitch, Math.atan2(-c.tx * l.d, -c.tz * l.d), 0, 'YXZ'); B.userData.wheels.forEach((k) => { k.rotation.x = -w; }); }); L.lamps.forEach((l, i) => { l.white.visible = i === (f > 0 ? 0 : 1); l.red.visible = !l.white.visible; }); };
  function sledujKoniec(t) { if (S.sleduj === 'zaznam') { zazn.zavri(); app.classList.remove('mt-zazn'); setHour(sel.hour); } S.sleduj = 0; zamenRusen(M('rusen').value); naterLoko(); S.run = false; S.view = 1; online.panel.hidden = true; app.classList.remove('mt-walk', 'mt-sled'); vlak.ids = null; place(sel.st, sel.east); openMenu(); M('back').hidden = true; if (t) toast(t); }
  Object.assign(ai.h, { S, I, center, odstavene: () => spr.vsetky, tuknutie: (o, v) => { snd.hit(Math.min(1, 0.35 + v / 3), 70); toast((v > 2.2 ? '<b>Tvrdý náraz</b> do vlaku ' : 'Dotkol si sa vlaku ') + esc(o.cislo || '') + ', ' + Math.max(1, Math.round(v * 3.6)) + ' km/h. ' + (Math.abs(o.v || 0) < 0.3 ? 'Pripojíš ho klávesom <b>G</b>.' : 'Pri malej rýchlosti sa nič nestane.'), v > 2.2 ? 'bad' : ''); }, farby: () => mojeFarby, jeEl: (id) => { const q = RUS.find((z) => z.id === id); return !q || q.spec.electric; }, rusenVlaku: (T, druh) => vozidloVlaku(T.id, druh, net.nap ? net.nap.vlak(T, ai.trate) : [2], RUS), noc: () => sky.night }); ai.zrazka = (o, q) => havaria(o, q); ai.nehoda = (h, q) => nehodaAi(h, q); ai.zap = !!store.get('aivlaky', 1); if (CFG.trate) fetch(CFG.trate).then((r) => r.json()).then((d) => { ai.trate = d; }).catch(() => {});
  if (CFG.server && window.WebSocket) spojenie = new Spojenie(CFG.server, { graf: () => graf, hraci: (H) => { if (online) online.zivePolohy(H); }, obnov: () => { if (online) online.obnovHned(); }, kolajisko: (d) => { if (online) online.kol.sprava(d); }, udalost: () => { if (online && !online.map.hidden) { online.zoznam(); online.kresli(); } } });
  if (CFG.hrac) {
    const okno = el('div', 'mt-menu mt-on'), karta = el('div', 'mt-card'); okno.hidden = true; okno.append(karta); app.append(okno);
    online = new Online({ spol, zazn: () => zazn, hodnotenie: hodn, spojenie: () => spojenie, get rucne() { return rucne; }, dist, historia: () => (spojenie ? spojenie.hist : []), serverIde: () => !!(spojenie && spojenie.ok && graf && graf.srv), grafP, net, scene, world, loko, nap: net.nap && { st: (i) => net.nap.st[i], trasa: (p) => net.nap.trasa(p), vlak: (T) => net.nap.vlak(T, ai.trate), skut: () => !!napSkut, moze: (id, K) => { const m = najdiRusen(id); return !m || moze(systemy(m), K); }, slovo: (k) => NAP[k], rusen: (id) => { const m = najdiRusen(id), s = m && systemy(m); return s ? slovom(s) : ''; } }, elektro: () => (net.stations[sel.st].on || []).some((o) => net.edges[o.e] && net.edges[o.e].el), rusne: () => RUS.map((r) => ({ id: r.id, nazov: r.nazov, moj: r.moj })), supravy: () => SUPRAVY,
      nehoda: (id) => { odprac.ciel = id; }, posun: async () => { await new Promise((r) => setTimeout(r, 1600)); /* kým sa načítajú vozne iných hráčov */ return !!S.run && posunU.start(); }, volnyStart: async (voz, east) => { if (east !== undefined) { sel.east = east; mark(); } for (let i = 0; i < 300 && !S.ready; i++) await new Promise((r) => setTimeout(r, 100)); sup = { id: 'misia', nazov: 'Vlastný vlak', voz }; jazdi(true); menu.hidden = true; if (online) online.volny(); startuj(); }, S, sel, vlak, I, center, cam, app, snd, radio, store, esc, trasa: (T) => nastavTrasu(T), toast: (t, c) => toast(t, c), celo, locs, choose, openMenu, VAG: VAGONY, spec: () => SPEC, lokoNova: (f, id) => lokoNova(f, id), rusen: () => model.id, rusenAko: (id) => zamenRusen(id), obnovVzhlad, natri: (L, f) => { const m = L.model || model; nafarbi(L, m, f && f[m.id]); }, polozLoko, stoji: () => depo.otv || (!menu.hidden && !zive()), supVoz: () => sup.voz,
      huka: () => !!snd.h || performance.now() - (snd.tH || -9e9) < 320, pes: () => peso.poloha(), dvere: () => dvereO.posli(), stopy: { moje: () => posk.kod || 0, cudzie: (L, k) => posk.cudzi(L, L.spec.len, k) }, neh: () => neh.poloha(), stojace: () => stojace, nastup: (m) => { if (m.typ !== 'nastup') return peso.odpoved(m, m.typ === 'nastupAno'); const ne = () => online.posli({ typ: 'nastupNie', komu: m.od, text: '' }); if (!S.run || S.havaria || peso.on || Math.abs(S.v) > 0.05) return ne(); radio.prijmi(m.meno, 'Kolega, pustíš ma k sebe do rušňa?', () => online.posli({ typ: 'nastupAno', komu: m.od, text: '' }), ne, ['Pustiť do rušňa', 'Nepustiť', 'Nastúp, kolega.', 'Teraz nie, kolega.']); }, robi: () => (peso.on ? center.distanceTo(loko) < 300 : false) || (!peso.on && performance.now() - tVstup < 120000) || !!(odprac.akt || nasl.bezi || udal.drzi || S.start || (online.cp && online.praca.drzi(online.cp)) || online.zakaz()), rucnaVpredu, zanechane: (V, id) => spr.zanechane(V, id), odpojene: () => spr.odpojene, udalost: () => udal.bezi || neh.bezi, onlineStart: async (east, cp, voz) => { for (let i = 0; i < 300 && !S.ready; i++) await new Promise((q) => setTimeout(q, 100)); sel.east = east; mark(); sup = { id: 'misia', nazov: 'Misia', voz }; jazdi(true); menu.hidden = true; S.online = true; online.start(cp); if (cp.zav) setHour(9); else startuj(); },
      karta: () => { okno.hidden = false; odomkni(); return karta; }, koniecJazdy: () => { peso.zrus(); S.run = false; S.online = false; app.classList.add('mt-inmenu'); app.classList.remove('mt-walk'); }, profil: () => { M('prof').innerHTML = profilHtml(CFG.hrac.profil, CFG.hrac.meno, esc); },
      dostan: async (i) => { nac.otvor('Presúvam ťa do stanice ' + net.stations[i].name + '…'); sel.st = i; inp.value = net.stations[i].name; await goTo(i, sel.east); },
      havKarta: (z) => kartaHavarie(z), vina: (a, b, t) => { const v = vina(a, b, t); return { vina: v, text: verdiktText(a, b, v) }; }, koniecHavarie: () => { S.havaria = null; S.run = false; }, narazil: (id) => { const z = Math.random() < 0.5; S.havaria = { sila: 0.5, zad: z, strana: 1, miesto: center.clone(), od: Date.now() }; S.v = 0; S.power = 0; snd.naraz(0.6); S.view = 1; app.dataset.view = 1; void id; }, ai, sledujStart: async (id, st, q) => { peso.zrus(); uloz(); S.run = false; S.online = false; online.stop(); await goTo(st, true); await net.load(net.X(q.d.x * 1e7), net.Z(q.d.y * 1e7), 6000, addNet); zamenRusen(q.d.rus || '350'); vlak.loc = false; vlak.set(q.d.voz, SPEC); vlak.ids = null; vlak.place({ e: net.stations[st].on[0].e, s: net.stations[st].on[0].s, d: 1 }); S.flip = 1; locs(); S.sleduj = id; naterLoko(); S.run = true; S.sit = 0; S.view = 1; app.dataset.view = 1; app.classList.add('mt-sled'); look.oy = 2.6; look.op = 0.14; look.dist = 60; online.panel.hidden = false; closeMenu(); toast('Pozeráš jazdu hráča <b>' + esc(q.meno) + '</b>. C mení pohľad, K ťa posadí do jeho vlaku, Esc skončí.'); } }, CFG.hrac);
    radio.online = (t) => online.hlas(t); nasl.start();
    M('mapa').onclick = () => { menu.hidden = true; online.otvor(); }; naOnline = () => { menu.hidden = true; okno.hidden = false; karta.innerHTML = '<h2>Jazda online</h2><p>Hľadám vlaky podľa poriadku…</p>'; online.vstup(karta); };
    addEventListener('pagehide', () => online.koniec());
  }
  Vlak.spicka = () => spicka(sky.hour ?? 12);
  Vlak.rusen = (id) => lokoNova(null, id); let jazda = store.get('jazda', null); if (!jazda || !jazda.S || !jazda.P || Date.now() - jazda.t > 864e5 || jazda.ver !== CFG.trackVer) jazda = null; const obnovene = ((performance.getEntriesByType && performance.getEntriesByType('navigation')[0]) || {}).type === 'reload' && jazda && !jazda.bezV && Date.now() - jazda.t < 12e4;
  if (jazda && (jazda.cp || jazda.plne) && !obnovene) { // online vlak počká 5 minút v stanici, potom ho prevezme automatika (includes/navrat.php)
    const j = jazda, c = j.cp; jazda = null; if (!online || Date.now() - j.t > 3e5 || j.bezV || j.S.cheat || (c && (c.zav || c.hotovo || !c.misia))) { if (online && j.pes && !j.S.cheat) ponukni(j); else store.set('jazda', null); } else cakaVlak(j).catch(() => { if (j.pes) ponukni(j); });
  }
  async function cakaVlak(j) {
    const c = j.cp, r = c ? await online.api({ akcia: 'navrat', id: c.misia.id, len: 1 }) : { do: j.t + 3e5 - Date.now(), i: 0 }, kon = Date.now() + r.do; if (c && c.gvd) await online.grafP; const w = online.cakaV(j, r.i); if (S.run) return; if (!w) { if (j.pes) ponukni(j); return; }
    const b = el('button', 'ide', 'Pokračovať'), s = el('small', 'caka'); b.dataset.m = 'posl'; b.append(s); M('back').after(b); const pis = () => { const t = Math.max(0, Math.round((kon - Date.now()) / 1000)); s.textContent = `${c ? c.cislo : 'Tvoj vlak'} čaká v stanici ${net.stations[w.st].name}, ešte ${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; return t; }; pis();
    const tik = setInterval(() => { if (!b.isConnected || (S.run && !b.disabled)) { clearInterval(tik); b.remove(); } else if (!b.disabled && !pis()) { clearInterval(tik); b.remove(); if (j.pes) ponukni(j); toast('Tvoj vlak už prevzala automatika.' + (j.pes ? ' Pešo môžeš pokračovať tam, kde si skončil.' : '')); } }, 1000);
    b.onclick = async () => { b.disabled = true; s.textContent = 'Vraciam ťa do vlaku…'; try { await online.navrat(j); if (j.pes && S.run) await pesObnov(j.pes); } catch (x) { toast(esc(x.message), 'bad'); } b.remove(); };
  }
  /** hráč skončil ako chodec: vráti ho na to isté miesto; kto cestoval v cudzom vlaku, vystúpi v najbližšej stanici */
  async function pesObnov(p) {
    let X = p.x * 1e7, Y = p.y * 1e7; if (p.vn) { const s = net.stations.reduce((a, q) => { const d = Math.hypot((q.lon - X) * 0.66, q.lat - Y); return !a || d < a.d ? { q, d } : a; }, null).q; X = s.lon; Y = s.lat; }
    await net.load(net.X(X), net.Z(Y), 6000, addNet); peso.obnov(net.X(X), net.Z(Y), p.v - net.raw.h0, p.a); const kresli = () => { pose(); trees.last = null; for (let i = 0; i < 6; i++) world.update(center, 1); }; kresli(); if (p.vn) { const y = net.yNear(peso.x, peso.z, 60); if (y !== null) peso.y = y; peso.naPeron(); kresli(); } info(); hud();
  }
  /** v menu ponúkne pokračovanie: voľná jazda sa obnoví celá, online chodec stojí na svojom mieste a rušeň má v najbližšej stanici */
  function ponukni(j) {
    menu.querySelectorAll('[data-m=posl]').forEach((q) => q.remove()); const on = !!(j.plne || j.cp), b = el('button', 'ide', 'Pokračovať'), s = j.pes ? el('small', 'caka') : null; b.dataset.m = 'posl'; const P = j.pes || j, st = net.stations.reduce((a, q) => { const d = Math.hypot((q.lon - P.x * 1e7) * 0.66, q.lat - P.y * 1e7); return !a || d < a.d ? { q, d } : a; }, null).q; if (s) { s.textContent = `Pešo pri stanici ${st.name}${on ? ', online' : ''}`; b.append(s); } M('back').after(b);
    b.onclick = async () => { b.disabled = true; try { if (!on) await obnov(j); else { await online.navrat({ ...j, cp: null, x: j.pes.x, y: j.pes.y, voz: j.cp ? [] : j.voz }); if (S.run) { await pesObnov(j.pes); toast(`Si tam, kde si skončil. Pôvodný vlak už odišiel, rušeň máš v stanici <b>${esc(st.name)}</b>.`); } } } catch (x) { toast(esc(x.message), 'bad'); } b.remove(); };
    const zmiz = setInterval(() => { if (!b.isConnected) clearInterval(zmiz); else if (S.run && !b.disabled) b.remove(); }, 1000); return b;
  }
  /** vráti vlak presne tam a tak, ako bol pri poslednom uložení */
  async function obnov(j) {
    sup = SUPRAVY.find((q) => q.id === j.supr) || sup; M('supr').value = sup.id; const X = j.x * 1e7, Y = j.y * 1e7; let k = 0, m = 1e18; net.stations.forEach((q, i) => { const d = Math.hypot((q.lon - X) * 0.66, q.lat - Y); if (d < m) { m = d; k = i; } });
    sel.st = k; sel.east = j.east; inp.value = net.stations[k].name; await goTo(k, sel.east); await net.load(net.X(X), net.Z(Y), 6000, addNet); if (j.P.some((p) => !net.edges[p[0]])) { toast('Poslednú jazdu sa nepodarilo obnoviť.', 'bad'); return false; }
    sel.hour = j.h; mark(); if (j.S.cheat) store.set('cheat', 0); jazdi(); kartaR.s.jazdy = 0; if (j.rus && zamenRusen(j.rus)) place(k, sel.east); start.zrus(); if (j.voz.join() !== vlak.voz.map((v) => v.t.m.id).join()) { vlak.set(j.voz, SPEC); vlak.ids = sup.voz; } vlak.nl = j.nl; tocne.obnov(j.toc); prestav(net, retaz(j)); vlak.zPolohy(j); spr.obnov(j.odst); { const s0 = S.rv; Object.assign(S, j.S); S.rv = s0 || 0; if (j.S.rv && !S.rv) { if (mozeRv()) setRv(1); else { S.flip = 1; S.sit = 0; } } } if (S.view > 3) { S.view = 0; S.sit = S.flip > 0 ? 0 : 1; } S.ended = false; if (S.cheat) { store.set('cheat', 1); if (online) online.cheat(true); } locs(); setHour(j.S.hour); S.t = j.S.t; S.light = j.S.light ? 1 : 0; if (j.car > 0 && j.car <= vlak.osob) vlak.vstup(j.car); if (S.view !== 0) S.sit = Math.max(0, S.sit); if (cab.dvojity && S.sit < 0 && !vlak.car) S.sit = S.flip > 0 ? 0 : 1; Object.assign(look, j.look); app.dataset.view = S.view; app.classList.toggle('mt-walk', S.view === 0 && (vlak.car > 0 || S.sit < 0)); trasa = j.tr && Array.isArray(j.tr.st) ? j.tr : null; S.plne = j.plne || j.cp ? 1 : 0; if (j.cp && online) { S.online = true; online.start(j.cp, true); } else if (S.plne && online) online.volny(); posunU.obnov(j.posun); if (j.zs && !S.v) startuj(); if (j.pes) await pesObnov(j.pes);
    pose(); trees.last = null; for (let i = 0; i < 6; i++) world.update(center, 1); info(); hud(); help.hidden = true; toast('Pokračuješ tam, kde si skončil.'); return true;
  }
  if (jazda) { // po F5 sa pokračuje samo, inak z tlačidla
    const b = ponukni({ ...jazda, plne: obnovene ? 0 : jazda.plne, cp: obnovene ? null : jazda.cp }); if (obnovene) { const j = jazda; b.onclick = async () => { b.disabled = true; await obnov(j); b.remove(); }; }
    if (obnovene) { b.textContent = 'Obnovujem jazdu…'; b.click(); }
  }
  addEventListener('resize', size); app.dataset.view = 0; app.dataset.map = mapMode; app.classList.add('mt-inmenu');
  obdobieKrajiny(); setHour(sel.hour); quality(); mark(); markR(); if (loading === 0) goTo(teplá, true); look.oy = 0.62; look.op = 0.12; look.dist = 21;
  window.MYTN = { stierace: { rozmery, lista, skrina, T: THREE }, dvory, arealZ, zimaR, exped, krdel, vozPl, zapasT, cvicenie, dedina, stavba, oslava, dazdT, pocasie, spajTrat, nocT, trh, priVode, pochodz, zver, cataT, zivotD, reakcie, leto, idVlak, zaned, cata, posk, get stier() { return stier; }, vrtulnik, podV, lesP, zima, naPoli, strojePole, fotografi, vozickar, pesV, revizor, stojaci, Vlak, striedR, casnik, posLudia, zverT, hlasyL, priDomoch, tocne, nasypky, hlasyZv, opravy, usporit, vagon, zazn, spol, kartaR, nasl, neh, zivot, hodn, zrazkyV, jazda1, physics, spec: () => SPEC, get peso() { return peso; }, blizko, technika, vozneZ, miesta, ruch, S, rozhlas, radio, get spojenie() { return spojenie; }, usekyMiest, kolajePri, odprac, spr, posunU, udal, zasah, cesta, start, cestujuci, zver, vypravca, sprv, depo, get loco() { return loco; }, RUSNE, zrk, poruchy, prist, prv, cabCam, mapa, ai, navest, havaria, get graf() { return graf; }, pocasie, sky, POC, obdobieKrajiny, get online() { return online; }, scene, vlak, snd, cars, okolie, parkovanie, cam, goTo, choose, get cab() { return cab; }, S, net, act, step, draw, info, I, look, place, setHour, world, land, trees, renderer, sel, center, loko, stop: false };
  if (!CFG.test) requestAnimationFrame((t) => { last = t; loop(t); });
  else { window.MYTN.go = () => M('go').click(); }
}
