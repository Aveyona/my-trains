// Prvky v kabíne na klikanie: prejdením myšou sa ukáže názov a hodnota, klik prvok prepne, páky sa dajú ťahať.
// Polohy prvkov dáva model rušňa (cab.prvky, cab.gomb), tu je ich význam.
import * as THREE from 'three';
import { PRUD, zapniPrud } from './elektraren.js';
import { AGR, litre, pumpuj } from './agregat.js';
import { PARA, MAXT, tlakBar, priloz, napajaj, zasoby } from './kotol.js';
import { STAV, VYZNAM, najdiKontrolku } from './kontrolky.js';

const ZV = ['vypnuté', 'zapnuté'], AU = ['vypnuté', 'automaticky', 'trvalo zapnuté'], n1 = (v) => v.toFixed(1).replace('.', ',');
// prepínače: názov, polohy, východzia poloha; čo robia, je v src/pristroje.js
const POL = {
  kurenie: ['Kúrenie stanovišťa', ['vypnuté', 'slabo', 'naplno'], 1], kompresor: ['Kompresor', AU, 1], vlakkur: ['Vykurovanie vlaku', ZV, 1], ventil: ['Ventilátory motorov', AU, 1], vlaksv: ['Osvetlenie vlaku', ZV, 1], vetranie: ['Vetranie stanovišťa', ['vypnuté', '1', '2', '3'], 1], sklo: ['Vyhrievanie čelného skla', ZV, 1], radenie: ['Voľba motorov', ['všetky', 'podvozok 1', 'podvozok 2'], 0],
  cerpadlo: ['Palivové čerpadlo', ZV, 1], mazanie: ['Mazacie čerpadlo', ZV, 0],
  piesok: ['Pieskovanie', ['vypnuté', 'automaticky', 'sype stále'], 1], ostrek: ['Ostrekovač skla', ZV, 0], zrkadla: ['Vyhrievanie zrkadiel', ZV, 1], nohy: ['Kúrenie pri nohách', ZV, 1], repro: ['Reproduktor vysielačky', ZV, 1], budik: ['Osvetlenie poriadku', ZV, 0],
};

export const VYCH = (id) => (POL[id] ? POL[id][2] : 0);

/** prvky, ktoré menia jazdu; pri pozeraní cudzej jazdy nič nerobia */
const LEN_JAZDA = /^(tah|brzda|pbrzda|rucka|smer|hribik|hvzap|hvvyp|motorzap|motorvyp|ohen|injektor|pumpa|zberac|bdel[12]?|hukacka|pistala)$/;

/** kde sa páka drží: stred najvzdialenejšej časti od čapu, v miestnych súradniciach páky */
function uchop(G) {
  if (G.userData.uch) return G.userData.uch; const B = [], inv = new THREE.Matrix4(), m = new THREE.Matrix4(), q = new THREE.Vector3(); G.updateWorldMatrix(true, true); inv.copy(G.matrixWorld).invert(); let d = 0;
  G.traverse((o) => { const p = o.geometry && o.geometry.attributes.position; if (!p) return; m.multiplyMatrices(inv, o.matrixWorld); for (let i = 0; i < p.count; i++) { const c = q.fromBufferAttribute(p, i).applyMatrix4(m).clone(); B.push(c); d = Math.max(d, c.length()); } });
  const u = new THREE.Vector3(); let n = 0; for (const c of B) if (c.length() >= d * 0.75) { u.add(c); n++; } if (!n) return (G.userData.uch = u.set(0, G.userData.len || 0.18, 0)); u.divideScalar(n); if (u.length() < d * 0.55) new THREE.Box3().setFromPoints(B).getCenter(u); /* volant: stred */ return (G.userData.uch = u);
}
/** kontrolky na pulte: vyzerajú ako tlačidlá, ale len svietia. Text povie, čo znamenajú. */
const KONTROLKY = {
  zaver: ['Záver brzdy', 'Kontrolka svieti, keď je potrubie po zabrzdení uzavreté a brzda drží. Nestláča sa. Na šmyk zapni <b>piesok</b>.'],
  prietok: ['Prietok vzduchu', 'Kontrolka svieti, keď vzduch prúdi do brzdového potrubia, teda pri odbrzďovaní. Nestláča sa.'],
};
/** ovládače, ktoré sú len na pulte (src/dotyk.js): prst ich musí trafiť aj na malom displeji */
const DOLEZITE = /^(svetla|stierace|hribik|hukacka)$/;
const PAKY = { tah: 'power', brzda: 'brake', smer: 'rev' };

export class Prvky {
  constructor(app, h) {
    this.h = h; this.P = {}; for (const k in POL) this.P[k] = POL[k][2]; this.ray = new THREE.Raycaster(); this.v = new THREE.Vector3(); this.q = new THREE.Vector3(); this.id = null;
    const E = this.el = document.createElement('div'); if (h.act) h.act.piesok = () => this.piesok(); /* kláves pre piesok */ E.className = 'mt-pop'; E.hidden = true; E.innerHTML = '<b></b><span></span><i></i>'; this.app = app;
    const T = this.tlP = document.createElement('button'); T.type = 'button'; T.className = 'mt-piesok'; T.hidden = true; T.innerHTML = '<b>Piesok</b><span></span>'; T.addEventListener('click', () => { this.piesok(); T.blur(); });
  }
  /** veľké tlačidlo na obrazovke pri šmyku a kým sa sype; popis = null ho schová */
  tlacidloPiesok(popis, zap) { const T = this.tlP; if (popis && !T.isConnected) this.app.append(T); if (T.hidden !== !popis) T.hidden = !popis; if (!popis) return; const s = T.lastChild; if (s.textContent !== popis) s.textContent = popis; const a = String(!!zap); if (T.getAttribute('aria-pressed') !== a) T.setAttribute('aria-pressed', a); }
  strana() { const { S } = this.h; const c = this.h.cab(); return S.sit >= 0 ? S.sit : c.dvojity ? c.sek : S.wz < (c.os || 0) ? 0 : 1; }
  /** skutočná poloha prvku v kabíne na stanovišti, kde rušňovodič sedí; null, keď ho kabína nemá. Podľa nej sa kreslí aj krúžok. */
  miesto(id, v = new THREE.Vector3()) {
    const C = this.h.cab(), st = this.strana(), m = st ? -1 : 1, L = C.levers && C.levers[st], G = L && L[PAKY[id]]; if (G) return G.localToWorld(v.copy(uchop(G)));
    const q = (C.prvky || []).find((k) => k.id === id); return !q ? null : q.pevny ? v.set(...q.p) : v.set(q.p[0] * m, q.p[1], q.p[2] * m + (st ? 2 * (C.os || 0) : 0));
  }
  /** dá sa prvok na pulte stlačiť? Na dotykovom displeji musia byť svetlá a stierače aspoň 16 bodov od seba, inak ostanú v ponuke. */
  da(id) {
    const { cab, cam } = this.h, C = cab(); if (!C || !C.prvky || !this.miesto(id)) return false; if (this.h.dotyk && id === 'ostrek') return false; /* gombík ostrekovača je na prst primalý */ if (!this.h.dotyk || !/^(svetla|stierace)$/.test(id)) return true; const a = this.miesto('svetla'), b = this.miesto('stierace'); if (!a || !b) return true;
    const p = cam.position, H = this.app.clientHeight || 400, k = H + '/' + this.strana(); if (C.odstup && C.odstup[0] === k) return C.odstup[1]; /* raz na kabínu a okno, aby sa ponuka za jazdy nemenila */ const ok = a.sub(p).angleTo(b.sub(p)) * H / (2 * Math.tan(31 * Math.PI / 180)) >= 16; if (this.h.S.view === 0 && this.h.S.sit >= 0) C.odstup = [k, ok]; return ok;
  }
  /** prvok pod bodom obrazovky (−1 až 1), alebo null */
  najdi(x, y) {
    const { S, cab, cam } = this.h, C = cab(); if (!C.prvky || !S.run || S.view !== 0 || S.ws || this.h.vozen()) return null; const st = this.strana(), m = st ? -1 : 1, L = C.levers[st]; if (!L) return null; let b = null, bs = 1;
    this.ray.setFromCamera({ x, y }, cam); /* prst nie je presný ako myš: malý vypínač chytí aj ťuknutie do 22 bodov od neho, presný zásah má prednosť */ const prst = this.h.dotyk ? 22 * 2 * Math.tan(cam.fov * Math.PI / 360) / (this.app.clientHeight || 400) : 0; if (prst) bs = 2; const R = this.ray.ray, skus = (id, p, r) => { this.q.copy(p).sub(R.origin); const t = this.q.dot(R.direction); if (t < 0.1 || t > 2.6) return; const o = Math.sqrt(Math.max(0, this.q.lengthSq() - t * t)); let k = o / r; if (k < 1 && DOLEZITE.test(id)) k *= 0.5; if (prst) { const f = o / (prst * t); if (k >= 1) k = 1 + f; if (f < 0.5 && DOLEZITE.test(id)) k = Math.min(k, f * 0.2); /* svetlá, stierače, húkačka a rýchlobrzda vyhrajú nad susedmi, nie sú už v ponuke */ } if (k < bs) { bs = k; b = id; } };
    for (const [id, G] of [['smer', L.rev], ['tah', L.power]]) { const l = G.userData.len || 0.18; skus(id, G.localToWorld(this.v.set(0, l, 0)), 0.055); skus(id, G.localToWorld(this.v.set(0, l * 0.55, 0)), 0.035); skus(id, this.miesto(id, this.v), 0.05); } skus('brzda', this.miesto('brzda', this.v), 0.06); skus('brzda', L.brake.localToWorld(this.v.set(0.02, 0.13, 0)), 0.09); // páka nezakryje tlačidlo, na ktoré hráč mieri presne
    for (const q of C.prvky) skus(q.id, q.pevny ? this.v.set(...q.p) : this.v.set(q.p[0] * m, q.p[1], q.p[2] * m + (st ? 2 * (C.os || 0) : 0)), q.r); if (bs > 0.55 || /^(lzb|kontrola|displej|rychlo|klav)$/.test(b)) { /* kontrolka má prednosť pred obrazovkou okolo nej */ this.ray.near = 0.1; const k = najdiKontrolku(C.scene, this.ray); if (k && VYZNAM[k.n]) return 'kontrolka:' + k.n; } return b;
  }
  /** názov, hodnota a čo robí klik */
  popis(id) { const t = this.popis_(id), n = this.h.cab().nazvy; if (t && n && n[id]) t[0] = n[id]; if (t && this.h.S.sleduj && LEN_JAZDA.test(id)) t[2] = this.pozeras(); return t; }
  /** pri pozeraní cudzej jazdy sa vlak ovládať nedá, hráč má vedieť prečo */
  pozeras() { const s = this.h.S.sleduj; return s === 'zaznam' ? 'Pozeráš záznam jazdy' : s === 'gvd' ? 'Tento vlak len pozeráš, ide sám podľa poriadku' : 'Tento vlak len pozeráš, vedie ho iný hráč'; }
  popis_(id) {
    if (id.startsWith('kontrolka:')) { const k = VYZNAM[id.slice(10)]; return [k[0], (k[2] ? 'len údaj' : 'kontrolka') + ', klik povie, čo znamená', '']; }
    const { S, udaje } = this.h, d = udaje(), zap = (v) => ZV[v ? 1 : 0], q = POL[id]; if (id === 'ostrek') return [q[0], 'pripravený', 'klik ostriekne sklo a pustí stierače']; if (q) { const x = this.h.hodnota ? this.h.hodnota(id) : ''; return [q[0], q[1][this.P[id]] + (x ? ', ' + x : ''), 'klik prepne']; }
    if (KONTROLKY[id]) return [KONTROLKY[id][0], (this.h.hodnota && this.h.hodnota(id)) + ', je to kontrolka', ''];
    const A = this.h.cab().agregat; if (A) { const lt = (k) => litre()[k] + ' l'; if (id === 'pumpa') return ['Ručná pumpa', AGR.pump > 0 ? 'benzín sa čerpá' : 'v nádržke ' + lt('nadrz'), 'klik prečerpá benzín zo suda']; if (id === 'palivo') return ['Benzín v nádržke', lt('nadrz') + ' zo 40', 'dopĺňa sa ručnou pumpou zo suda']; if (id === 'sud') return ['Benzín v sude', lt('sud') + ' z 200', '']; if (id === 'voda') return ['Teplota motora', Math.round(AGR.teplota) + ' °C', '']; }
    const paka = 'klik pridá, pravý klik uberie, ťahaním nastavíš'; if (S.dr) { if (id === 'tah') return ['Páka na pumpovanie', S.sit < 0 ? 'nikto ju z tvojej strany nedrží' : '', S.sit < 0 ? 'klik sa jej chytí' : 'klik zaberie']; if (id === 'brzda') return ['Brzdový pedál', S.brake ? 'stlačený' : 'povolený', 'klik pribrzdí, dlhšie brzdíš klávesom']; if (id === 'svetla') return ['Lampáš', zap(S.light), 'klik prepne']; if (id === 'hukacka') return ['Trúbka', '', 'drž stlačené']; } switch (id) {
      case 'tah': return ['Plynová páka', S.power ? 'ťah ' + S.power + ' z 10' : 'nula', paka]; case 'brzda': return ['Brzdič', S.emerg ? 'rýchlobrzda' : S.brake ? 'brzda ' + S.brake + ' z 10' : 'odbrzdené', paka]; case 'pbrzda': return ['Priamočinná brzda', (S.pb ? 'brzda ' + S.pb + ' z 10, ' : 'odbrzdená, ') + n1(Math.max(S.cyl, (S.pb || 0) * 0.4)) + ' bar vo valci', 'brzdí len rušeň; ' + paka];
      case 'smer': return ['Páka smeru', S.rev > 0 ? 'vpred' : S.rev < 0 ? 'vzad' : 'nula', 'klik prepne, len keď stojíš']; case 'hribik': return ['Rýchlobrzda', S.emerg ? 'zatiahnutá' : 'pripravená', S.emerg ? 'klik povolí' : 'klik núdzovo zabrzdí'];
      case 'kotol': return ['Tlak pary v kotle', n1(tlakBar()) + ' bar', PARA.tlak >= MAXT - 0.3 ? 'poistné ventily púšťajú paru' : '']; case 'nadrz': return ['Voda v nádrži', (zasoby().voda < 1 ? Math.round(PARA.nadrz * zasoby().voda * 1000) + ' l' : n1(PARA.nadrz * zasoby().voda) + ' m³'), 'doplní sa pri státí v stanici'];
      case 'ohen': return ['Dvierka ohniska', 'oheň ' + Math.round(PARA.ohen * 100) + ' %, ' + zasoby().co + ' ' + (zasoby().palivo < 1 ? Math.round(PARA.uhlie * zasoby().palivo * 1000) + ' kg' : n1(PARA.uhlie * zasoby().palivo) + ' t'), PARA.sam ? 'stará sa oň kurič, klik priloží' : 'klik priloží ' + zasoby().co]; case 'injektor': return ['Napájanie kotla', 'voda v kotle ' + Math.round(PARA.voda * 100) + ' %' + (PARA.nap > 0 ? ', napája' : ''), PARA.sam ? 'stará sa oň kurič, klik prepne' : 'klik pustí vodu do kotla'];
      case 'dynamo': return ['Výroba prúdu', PRUD.zap ? 'beží' : 'stojí', 'klik prepne']; case 'svetla': return ['Reflektory', zap(S.light), 'klik prepne']; case 'stierace': return ['Stierače', ['vypnuté', 'pomaly', 'rýchlo'][S.stier || 0], 'klik prepne']; case 'kabina': return ['Svetlo na stanovišti', zap(S.lampa), 'klik prepne'];
      case 'osvetl': case 'jas': return ['Osvetlenie prístrojov', ['vypnuté', 'slabé', 'stredné', 'silné'][S.osv === undefined ? 2 : S.osv], 'klik zmení, vidno ho po zotmení']; case 'hvzap': return ['Hlavný vypínač', S.hv === false ? 'vypnutý' : 'zapnutý', 'klik zapne']; case 'hvvyp': return ['Hlavný vypínač', S.hv === false ? 'vypnutý' : 'zapnutý', 'klik vypne, motory stratia ťah'];
      case 'zberac': return ['Zberač', S.zb ? (d.kv ? 'zdvihnutý' : S.zbv < 1 ? 'zdvíha sa' : 'zdvihnutý, bez napätia') : 'zložený', S.zb ? 'klik zloží' : 'klik zdvihne']; case 'rucka': return ['Ručná brzda', S.rucka ? 'zatiahnutá' : 'povolená', 'klik prepne, len keď stojíš']; case 'kluc': return ['Zámok riadenia', S.riad === 0 ? 'zamknuté' : 'odomknuté', '']; case 'bdel': case 'bdel1': case 'bdel2': return ['Tlačidlo bdelosti', S.bdel ? 'čaká na potvrdenie' : 'v poriadku', 'klik potvrdí']; case 'hukacka': return ['Húkačka', 'drž stlačené', 'ťahaním hore alebo dvoma rýchlymi stlačeniami vysoký tón, dole píšťala']; case 'pistala': return ['Píšťala', '', 'drž stlačené'];
      case 'noviny': return ['Noviny', 'aktuálne správy', 'klik otvorí']; case 'autoradio': return ['Rádio', this.h.autoradio ? this.h.autoradio() : '', 'klik otvorí']; case 'zapisnik': return ['Zápisník s trasou', this.h.zapisnik ? this.h.zapisnik() : '', 'klik otvorí']; case 'vysiel': case 'telefon': case 'mikro': return [id === 'vysiel' ? 'Vysielačka' : id === 'mikro' ? 'Mikrofón vysielačky' : 'Slúchadlo vysielačky', '', 'klik otvorí']; case 'sila': return ['Ťažná sila', Math.round(d.kn || 0) + ' kN', '']; case 'displej': return ['Displej', d.lim ? d.lim + ' km/h' : '', '']; case 'tah1': return ['Prúd pomocných strojov', S.hv === false ? '0 A' : '42 A', '']; case 'motorzap': case 'motorvyp': return [this.h.cab().agregat ? 'Benzínový motor' : 'Naftový motor', S.hv === false ? 'stojí' : Math.round(d.ot || 0) + ' ot/min', id === 'motorzap' ? 'klik naštartuje' : 'klik zastaví']; case 'otacky': return ['Otáčky motora', Math.round(d.ot || 0) + ' ot/min', '']; case 'olejb': return ['Tlak oleja', n1(d.olej || 0) + ' bar', '']; case 'olejt': return ['Teplota oleja', Math.round(d.olejt || 0) + ' °C', '']; case 'voda': return ['Teplota chladiacej vody', Math.round(d.voda || 0) + ' °C', '']; case 'palivo': return ['Palivo v nádrži', Math.round((d.palivo || 0) * 100) + ' %', '']; case 'nabij': return ['Nabíjanie batérie', S.hv === false ? 'nenabíja' : '34 A', '']; case 'mapa': return ['Mapa', '', 'klik prepne']; case 'pohlad': return ['Pohľad zvonku', '', 'klik prepne']; case 'vstat': return [S.sit < 0 ? 'Sadnúť si' : 'Vstať zo sedačky', '', '']; case 'klav': return ['Klávesnica terminálu', '', ''];
      case 'lzb': return ['Vlakový zabezpečovač', 'povolené ' + (d.lim || 0) + ' km/h', '']; case 'rychlo': return ['Obrazovka ETCS', Math.round(d.v) + ' km/h' + (d.lim ? ', povolené ' + d.lim : ''), '']; case 'trolej': return ['Napätie v troleji', n1(d.kv * (this.h.cab().kvk || 1)) + ' kV', '']; case 'trolej2': return ['Napätie za vypínačom', n1(d.kv * 0.98 * (this.h.cab().kvk || 1)) + ' kV', '']; case 'prud1': return ['Prúd motorov 1–2', Math.round(d.ia ?? d.i1) + ' A', '']; case 'prud2': return ['Prúd motorov 3–4', Math.round(d.ib ?? d.i1 * 0.98) + ' A', '']; case 'bat': return ['Napätie batérie', (S.hv === false ? 96 : 118) + ' V', '']; case 'vzdm': return ['Nabíjací prúd', S.hv === false ? '0 A' : '14 A', ''];
      case 'valec': return ['Potrubie a brzdový valec', n1(d.pipe) + ' / ' + n1(d.cyl) + ' bar', '']; case 'vzduch': return ['Hlavný vzduchojem', n1(d.vzd ?? 8.6) + ' bar', '']; case 'km': return ['Prejdené', n1(d.km) + ' km', '']; case 'kontrola': return ['Skúška kontroliek', '', 'klik']; case 'voltm': return ['Prepínač voltmetra', 'trolej', '']; default: return null;
    }
  }
  /** klik (sm = 1) alebo pravý klik (sm = −1) */
  klik(id, sm = 1) {
    if (id.startsWith('kontrolka:')) { const k = VYZNAM[id.slice(10)]; this.h.snd.click(0.2, 'tlac'); this.h.toast(`<b>${k[0]}</b>: ${k[1]}`); return; }
    if (LEN_JAZDA.test(id) && this.h.S.sleduj) { this.h.snd.click(0.3, 'prep'); this.h.toast(this.pozeras() + ', preto sa odtiaľto neovláda. Pozeranie skončíš tlačidlom v paneli vľavo hore.'); return; }
    if (this.h.start && this.h.start(id)) return this.otoc(); // pri spúšťaní rušňa rozhoduje postup
    const { S, act, snd, dot, toast } = this.h, q = POL[id]; if (q) { if (id === 'ostrek') { this.h.ostrek(); return; } const n = q[1].length; this.P[id] = (this.P[id] + sm + n) % n; snd.click(0.3, 'prep'); this.otoc(); this.povedz(id); return; }
    if (KONTROLKY[id]) { snd.click(0.2, 'tlac'); toast(`${KONTROLKY[id][0]}: ${KONTROLKY[id][1]}`); return; }
    const c = () => snd.click(0.3, ['kontrola', 'klav', 'bdel', 'bdel1', 'bdel2'].includes(id) ? 'tlac' : 'prep'); switch (id) {
      case S.dr && /^(tah|brzda)$/.test(id) ? id : '-': if (id === 'brzda') act.down(); else if (S.sit < 0) act.walk(); else act.up(); break;
      case 'tah': dot.tah(S.power + sm); break; case 'brzda': dot.brzda(S.brake + sm); break; case 'pbrzda': this.pbrzda((S.pb || 0) + sm); break; case 'rucka': if (!S.rucka && Math.abs(S.v) > 0.3) { c(); toast('Ručnú brzdu zatiahni, až keď stojíš.'); break; } S.rucka = S.rucka ? 0 : 1; snd.hit(0.14, 130); toast(S.rucka ? 'Ručná brzda zatiahnutá.' : 'Ručná brzda povolená.'); break; case 'smer': act.rev(); break; case 'hribik': act.emerg(); break; case 'svetla': act.light(); break; case 'stierace': act.wiper(); break; case 'kabina': S.lampa = S.lampa ? 0 : 1; c(); break; case 'osvetl': case 'jas': S.osv = ((S.osv === undefined ? 2 : S.osv) + sm + 4) % 4; c(); break;
      case 'pumpa': { const t = pumpuj(); snd.hit(0.12, 210); toast(t || 'Čerpáš benzín zo suda do nádržky.'); break; }
      case 'ohen': { const t = priloz(); snd.hit(0.12, 180); toast(t || `Prikladáš ${zasoby().co} do ohniska.`); break; } case 'injektor': { const t = napajaj(); snd.puff(0.12, 1.2); toast(t || (zasoby().drevo ? 'Voda zo suda tečie do kotla.' : 'Voda z nádrže tečie do kotla.')); break; }
      case 'dynamo': if (!PRUD.zap && S.hv === false) { c(); toast('Najprv naštartuj motor, dynamo poháňa on.'); break; } zapniPrud(!PRUD.zap); snd.hit(0.2, 90); toast(PRUD.zap ? 'Dynamo sa roztáča, elektráreň vyrába prúd.' : 'Výroba prúdu je vypnutá.'); break;
      case 'hvzap': case 'hvvyp': { const z = id === 'hvzap'; if ((S.hv !== false) === z) return c(); if (z && S.zbv < 0.98) { c(); toast('Najprv zdvihni zberač.'); break; } S.hv = z; snd.hit(0.2, 90); if (!z) S.power = 0; toast(z ? 'Hlavný vypínač zapnutý.' : 'Hlavný vypínač vypnutý, motory nemajú ťah.', z ? '' : 'bad'); break; }
      case 'motorzap': case 'motorvyp': { const z = id === 'motorzap'; c(); if ((S.hv !== false) === z) break; if (!z && Math.abs(S.v) > 0.05) { toast('Motor zastav, až keď stojíš.'); break; } S.hv = z; if (z) { snd.beep(620, 0.1, 0.07); snd.hit(0.28, 60); } else S.power = 0; toast(z ? 'Motor štartuje.' : 'Motor zastavený, rušeň nemá ťah.', z ? '' : 'bad'); break; }
      case 'zapisnik': act.trasa(); break; case 'noviny': act.noviny(); break; case 'autoradio': act.hudba(); break; case 'vysiel': case 'telefon': case 'mikro': act.radio(); break; case 'mapa': act.map(); break; case 'pohlad': act.view(); break; case 'vstat': act.walk(); break; case 'bdel': case 'bdel1': case 'bdel2': c(); if (act.bdelost) act.bdelost(); break; case 'kontrola': c(); if (this.h.cab().kontPor || /^Kontrolka/.test((this.h.cab().nazvy || {}).kontrola || '')) { const k = VYZNAM[/vypínač/.test((this.h.cab().nazvy || {}).kontrola || '') ? 'HV' : 'PORUCHA']; toast(`<b>${k[0]}</b>: ${k[1]}`); break; } STAV.skusDo = performance.now() + 2500; toast(S.riad === 0 ? 'Kontrolky nemajú prúd, najprv zapni <b>riadenie</b>.' : 'Skúška kontroliek: na chvíľu sa rozsvietia všetky.'); break;
      case 'klav': c(); toast('<b>Klávesnica terminálu</b>: údaje o vlaku sú už zadané, nemusíš nič písať.'); break; case 'voltm': c(); toast('<b>Prepínač voltmetra</b>: voltmeter ukazuje napätie v troleji, inú polohu netreba.'); break; case 'kluc': c(); toast(S.riad === 0 ? '<b>Zámok riadenia</b> je zamknutý. Odomkneš ho pri spúšťaní rušňa.' : '<b>Zámok riadenia</b> je odomknutý. Počas jazdy ho nechaj tak.'); break; case 'zberac': if (S.zb && Math.abs(S.v) > 0.05) { toast('Zberač sa skladá, až keď stojíš.'); break; } S.zb = S.zb ? 0 : 1; snd.puff(0.18, 1.4); break; default: { const t = this.popis(id); if (!t) return; snd.click(0.12, 'tlac'); toast(`<b>${t[0]}</b>${t[1] ? ': ' + t[1] : ''}. Je to len ukazovateľ, neprepína sa.`); return; }
    } this.otoc();
  }
  /** po prepnutí povie názov a novú polohu, pri piesku aj prečo práve nesype */
  povedz(id) { const q = POL[id], x = this.h.hodnota ? this.h.hodnota(id) : '', d = id === 'piesok' && this.h.hodnota ? this.h.hodnota('dovod') : ''; this.h.toast(`${q[0]}: <b>${q[1][this.P[id]]}</b>${x ? ', ' + x : ''}.${d ? ' ' + d : ''}`, d ? 'bad' : ''); }
  /** kláves: sypať stále, druhým stlačením späť na automatiku */
  piesok() { if (this.h.start && this.h.start('piesok')) return this.otoc(); this.P.piesok = this.P.piesok === 2 ? 1 : 2; this.h.snd.click(0.3, 'prep'); this.otoc(); this.povedz('piesok'); }
  /** priamočinná brzda: 0–10, brzdí len rušeň */
  pbrzda(v) { const { S, snd } = this.h; v = Math.max(0, Math.min(10, Math.round(v))); if (v === (S.pb || 0)) return; snd.stupen('brzda', v < S.pb); S.pb = v; }
  /** otočí gombíky podľa ich polohy */
  otoc() { const { S, cab } = this.h, G = cab().gomb; if (!G) return; const set = (id, k, n) => { for (const m of G[id] || []) m.rotation.y = n > 1 ? 0.75 - 1.5 * k / (n - 1) : 0; }; for (const id in POL) set(id, this.P[id], POL[id][1].length); set('svetla', S.light ? 1 : 0, 2); set('stierace', S.stier || 0, 3); set('kabina', S.lampa ? 1 : 0, 2); set('zberac', S.zb === 0 ? 0 : 1, 2); set('kompresor', S.start && S.vzd < 6 ? 0 : this.P.kompresor, 3); set('ventil', S.vent === 0 ? 0 : this.P.ventil, 3); set('kluc', S.riad === 0 ? 0 : 1, 2); }
  /** bublina pri kurzore */
  ukaz(id, x, y) {
    this.id = id; if (!this.el.parentNode) this.app.append(this.el); const t = id && this.popis(id); if (!t) { if (!this.el.hidden) this.el.hidden = true; return; } const [a, b, c] = this.el.children; for (const [e, s] of [[a, t[0]], [b, t[1]], [c, t[2]]]) if (e.textContent !== s) e.textContent = s; this.el.hidden = false; this.x = x; this.y = y;
    const w = this.el.offsetWidth, h = this.el.offsetHeight, W = this.el.parentNode.clientWidth; this.el.style.transform = `translate(${Math.max(8, Math.min(W - w - 8, x - w / 2)) | 0}px,${(y - h - 18 < 8 ? y + 24 : y - h - 18) | 0}px)`;
  }
  obnov() { if (this.id) this.ukaz(this.id, this.x, this.y); }
}
