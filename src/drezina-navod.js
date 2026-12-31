// Navádzanie v misiách s drezinou: karta s návodom, šípka so vzdialenosťou v paneli, značka v krajine a na mapách.
import * as THREE from 'three';

const F = '"Segoe UI", system-ui, sans-serif', ZLTA = '#ffc21f';

/** kade ísť pešo okolo staničnej budovy vo Vrútkach, miesta v súradniciach stanice (x popri koľaji na východ, z k mestu) */
const ZAPAD = [-27.5, 15], VYCHOD = [129, 18.5], KONIEC = [129.5, 3], SEVER = [-28, -4];
/** cesta z miesta p k cieľu c: zoznam miest, posledné je cieľ */
export function cesta(p, c) {
  const [x, z] = p, dnu = x > -26 && x < 127, kolaje = dnu && z < 3; // dnu = vedľa budovy, kolaje = na nástupišti
  if (c[0] < -20) return x < -26 ? [c] : kolaje ? [SEVER, c] : [ZAPAD, c]; // kľúč na prístavbe
  if (c[0] < 60) return x < -26 && z < 12 ? [ZAPAD, c] : kolaje ? [SEVER, ZAPAD, c] : [c]; // kľúč na hlavnej budove
  if (x > 126) return z > 4 && x < 134 ? [KONIEC, c] : [c]; if (kolaje) return [KONIEC, c]; return x < -26 && z < 14 ? [ZAPAD, VYCHOD, KONIEC, c] : [VYCHOD, KONIEC, c];
}
export const dlzka = (p, C) => { let d = 0, a = p; for (const b of C) { d += Math.hypot(b[0] - a[0], b[1] - a[1]); a = b; } return d; };
/** uhol od smeru pohľadu k miestu, kladný je vpravo */
export function uhol(x, z, yaw, X, Z) { const dx = X - x, dz = Z - z, s = Math.sin(yaw), c = Math.cos(yaw); return Math.atan2(dx * c - dz * s, -dx * s - dz * c); }
const SLOVA = ['rovno', 'šikmo vpravo', 'vpravo', 'za tebou vpravo', 'za tebou', 'za tebou vľavo', 'vľavo', 'šikmo vľavo'];
export const slovo = (u) => SLOVA[(Math.round(u / (Math.PI / 4)) + 8) % 8];
export const metre = (d) => (d < 20 ? Math.round(d) : Math.round(d / 5) * 5) + ' m';
/** miesto pre šípku v paneli; mení sa samo, aby sa panel s tlačidlami neprekresľoval */
export const SIPKA = '<span class="dr-s"><i aria-hidden="true">↑</i><b></b></span>';
export function natoc(el, u, text) { const s = el.querySelector('.dr-s'); if (!s) return; const t = s.lastElementChild; s.firstElementChild.style.transform = `rotate(${Math.round(u * 57.3)}deg)`; if (t.textContent !== text) t.textContent = text; }

/** značka v krajine: šípka s nápisom, z každej diaľky rovnako veľká a vidno ju aj cez budovu */
export class Znacka {
  constructor(scene) { this.scene = scene; this.t = null; }
  ukaz(text, x, y, z, T) {
    if (this.t !== text) { this.zmaz(); this.t = text; const c = document.createElement('canvas'); c.width = 384; c.height = 192; const g = c.getContext('2d'); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 60px ${F}`; const w = Math.min(376, g.measureText(text).width + 44); g.fillStyle = 'rgba(16,21,15,.88)'; g.beginPath(); g.roundRect(192 - w / 2, 8, w, 88, 20); g.fill(); g.fillStyle = ZLTA; g.fillText(text, 192, 54, 340); g.strokeStyle = '#10150f'; g.lineWidth = 8; g.lineJoin = 'round'; g.beginPath(); g.moveTo(150, 112); g.lineTo(234, 112); g.lineTo(192, 182); g.closePath(); g.stroke(); g.fill();
      const m = new THREE.CanvasTexture(c); m.colorSpace = THREE.SRGBColorSpace; this.s = new THREE.Sprite(new THREE.SpriteMaterial({ map: m, transparent: true, depthTest: false, depthWrite: false, fog: false, toneMapped: false, sizeAttenuation: false })); this.s.center.set(0.5, 0); this.s.scale.set(0.2, 0.1, 1); this.s.renderOrder = 50; this.scene.add(this.s); }
    this.s.visible = true; this.s.position.set(x, y + Math.sin(T * 3) * 0.12, z);
  }
  skry() { if (this.s) this.s.visible = false; }
  zmaz() { if (!this.s) return; this.scene.remove(this.s); this.s.material.map.dispose(); this.s.material.dispose(); this.s = null; this.t = null; }
}

/** cesta a cieľ na mape; T = svet → obrazovka, o = { cesta: [[x, z]], n = nápis, x, z }, kruh = [stred x, stred y, polomer] pri kruhovej mapke, mimo nej ostane značka na okraji */
export function naMape(g, T, p, o, od, kruh) {
  if (!o) return; g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; if (o.cesta) for (const [c, w] of [['#10150f', 6], [ZLTA, 3]]) { g.strokeStyle = c; g.lineWidth = w * p; g.setLineDash([1 * p, 8 * p]); g.beginPath(); g.moveTo(...T(od.x, od.z)); for (const q of o.cesta) g.lineTo(...T(...q)); g.stroke(); } g.setLineDash([]);
  let [x, y] = T(o.x, o.z), dnu = true; if (kruh) { const [cx, cy, R] = kruh, d = Math.hypot(x - cx, y - cy), m = R - 17 * p; if (d > m) { x = cx + (x - cx) / d * m; y = cy + (y - cy) / d * m; dnu = false; } }
  g.fillStyle = ZLTA; g.strokeStyle = '#10150f'; g.lineWidth = 2.5 * p; g.beginPath(); g.arc(x, y, 8 * p, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#10150f'; g.beginPath(); g.arc(x, y, 2.8 * p, 0, 7); g.fill();
  if (dnu) { g.font = `700 ${12 * p}px ${F}`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(o.n).width / 2 + 6 * p, Y = y - 21 * p; g.fillStyle = 'rgba(16,21,15,.9)'; g.beginPath(); g.roundRect(x - w, Y - 9 * p, 2 * w, 18 * p, 5 * p); g.fill(); g.fillStyle = ZLTA; g.fillText(o.n, x, Y + 0.5 * p); } g.restore();
}

/** návod nočnej misie; kde = kde visí kľúč, touch = dotyková obrazovka */
export const nocny = (kde, touch, pokuta) => [
  ['Ovládanie.', touch ? 'Chodíš kruhom vľavo dole. Potiahnutie až za jeho okraj je beh. Pohľad otáčaš druhým prstom. Tlačidlá misie sú v paneli vľavo hore.' : 'W dopredu, S dozadu, A a D nabok, myšou sa otáčaš. Shift je beh. Tlačidlá v paneli vľavo hore stláčaš číslom, napríklad 1.'],
  ['Kam ísť.', 'V paneli je žltá šípka so vzdialenosťou. Otoč sa tak, aby ukazovala hore, a choď. Žltá značka v krajine je nad cieľom, vidíš ju aj cez steny.'],
  ['Vezmi kľúč.', `Začínaš pešo pred stanicou Vrútky, ku kľúču je to 80 až 130 metrov popri koľajach. Visí ${kde}. Podíď až k nemu a stlač ${touch ? '' : '1, '}Vziať kľúč.`],
  ['Prejdi k drezine.', 'Je asi 170 metrov ďalej, za opačným koncom stanice. Choď popri budove po strane od mesta, na jej konci zaboč ku koľajam. Drezina stojí na slepej koľaji hneď pri nástupišti. Na mape ju nenájdeš, drž sa šípky.'],
  ['Odíď na nej.', `Pri drezine postupne stlač Nastúpiť na drezinu, Odomknúť páku a Odložiť klin${touch ? '' : ' (zakaždým 1)'}. Potom pumpuj (${touch ? 'tlačidlo Zaber' : 'W'}) a prejdi 330 metrov preč zo stanice. Tam misia končí.`],
  ['Vyhni sa hliadke.', 'Policajt vidí len tam, kam svieti jeho baterka. Počkaj, kým sa otočí, a prejdi mu za chrbtom. Choď krokom, beh počuje. Schovaj sa za debny, vozne alebo za roh. Pásik v paneli ukazuje, ako veľmi ťa tuší. Keď je plný, utekaj mu z dohľadu, po chvíli to vzdá.'],
  ['Keď ťa chytí.', `Zaplatíš ${pokuta} € a začneš znova pred stanicou. Misia sa tým nekončí a kľúč, ktorý už máš, ti ostane.`],
];
/** prehľad postupu v ponuke pred začiatkom misie: riadky [čo, ako] */
export const prehlad = (pokuta) => [
  ['1. Kľúč', 'pešo ku stanici, 80 až 130 m, kľúč visí na stene budovy'],
  ['2. Presun', 'okolo budovy po strane od mesta, asi 170 m k slepej koľaji'],
  ['3. Drezina', 'nastúpiť, odomknúť páku, odložiť klin'],
  ['4. Útek', '330 m preč zo stanice'],
  ['Hliadka', 'choď krokom, mimo svetla bateriek, schovaj sa za debny a vozne'],
  ['Keď ťa chytí', `pokuta ${Math.round(pokuta).toLocaleString('sk')} € a začneš znova, kľúč ti ostane`],
  ['Navádzanie', 'žltá šípka ukazuje smer a metre, celý návod je aj v misii'],
];
const DRZ = (touch) => ['Drž sa ďalej od kraja.', `Páku pustíš a znova chytíš ${touch ? 'tlačidlom v paneli' : 'klávesom L'}, potom môžeš chodiť po plošine. Na kraji sa dá za jazdy vypadnúť, hlavne v zákrute. Nič sa ti nestane, drezina zabrzdí a dobehneš ju.`];
/** jazda na drezine bez parťáka */
export const jazda = (touch) => [
  ['Pumpuj.', `${touch ? 'Ťukaj na Zaber' : 'Stláčaj W'} vždy, keď je značka v žltom poli, vtedy je tvoja rukoväť hore. Kto kláves len drží, ide pomaly.`],
  ['Rýchlosť.', 'Drezina nemá motor ani rýchlomer. Sám v dobrom rytme dosiahneš asi 40 km/h, dvaja až 100 km/h.'],
  ['Brzdi.', `Drž ${touch ? 'tlačidlo Brzda' : 'S'}, stúpiš na pedál. Keď ho pustíš, drezina ide ďalej. V stoji drží brzda sama.`],
  DRZ(touch),
];
/** návod jazdy pre dvoch */
export const spolocny = (vediem, touch) => [
  ['Rozbehnite sa.', vediem ? `Ty vedieš: ${touch ? 'ťukaj na Zaber' : 'stláčaj W'}, kým sa drezina nepohne. Brzda sa povolí sama. Parťák stojí pri páke oproti tebe.` : 'Drezinu vedie tvoj parťák. Ty stojíš pri páke oproti nemu.'],
  ['Pumpujte v rytme.', `Keď je značka v žltom poli, ${touch ? 'ťukni na Zaber' : 'stlač W'}. Sám dosiahneš asi 40 km/h, dvaja v presnom rytme až 100 km/h.`],
  DRZ(touch),
  ['Trikrát zastavte.', vediem ? `Vysielačka povie prečo. Zastav (${touch ? 'drž Brzda' : 'drž S'}), prípadne pred prekážkou na koľaji, a stoj, kým parťák nedokončí prácu.` : 'Keď drezina zastaví, objaví sa ti panel Parťák. Stláčaj jeho tlačidlo, kým úloha nie je hotová. Na celú odmenu treba aspoň dve úlohy z troch.'],
  ['Dôjdite do cieľa.', vediem ? 'Cieľ je na mape modrou značkou stanice. Spomaľ včas a zastav pri nástupišti.' : 'Vodič zastaví v cieľovej stanici a odmenu dostanete obaja.'],
];
/** karta s návodom; zavrie sa tlačidlom */
export function ukazNavod(K, nadpis, L, zavri) {
  K.innerHTML = `<h2>${nadpis}</h2><ol class="dr-n">${L.map(([a, b]) => `<li><b>${a}</b> ${b}</li>`).join('')}</ol><div class="row"><button class="main" data-d="ok">Rozumiem</button></div>`; const b = K.querySelector('[data-d]'); b.onclick = () => { K.parentNode.hidden = true; if (zavri) zavri(); }; b.focus({ preventScroll: true }); K.scrollTop = K.parentNode.scrollTop = 0; // na telefóne sa číta od začiatku
}
