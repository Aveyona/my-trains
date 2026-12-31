// Zrozumiteľný návod pri spúšťaní rušňa, rovnaký pre všetky obtiažnosti: čo práve urobiť, kde to v kabíne je, prečo sa to robí a na čo sa čaká.
// Podrobnosti konkrétneho rušňa sú v model.start (popis), tu sú jednoduché vety podľa prvku a druhu kroku.
import * as THREE from 'three';
import { dotyk } from './telefon.js';

/** prvok → [na čo kliknúť, prečo] */
const PRVKY = {
  kluc: ['kľúč alebo prepínač riadenia', 'Zapne batériu. Bez nej nesvietia prístroje a nič iné sa nedá zapnúť.'],
  zberac: ['prepínač zberača', 'Zberač je rameno na streche, ktoré sa zdvihne k drôtu nad traťou a berie z neho elektrinu.'],
  hvzap: ['tlačidlo hlavného vypínača', 'Hlavný vypínač (skratka HV) pustí elektrinu z drôtu nad traťou do rušňa. Bez neho rušeň nemá ťah.'],
  motorzap: ['tlačidlo štartu motora', 'Bez bežiaceho motora rušeň nemá ťah ani vzduch do bŕzd.'],
  cerpadlo: ['prepínač paliva', 'Čerpadlo dopraví naftu k motoru, inak nenaštartuje.'],
  mazanie: ['prepínač mazania', 'Olej sa musí dostať do motora skôr, než sa roztočí, aby sa nezadrel.'],
  kompresor: ['prepínač kompresora', 'Kompresor plní zásobník stlačeným vzduchom. Vzduchom sa ovládajú brzdy celého vlaku.'],
  vzduch: ['prístroj, ktorý ukazuje tlak vzduchu', 'Vzduchom sa ovládajú brzdy, bez neho sa nedá bezpečne odísť.'],
  ventil: ['prepínač chladenia', 'Ventilátory chladia rušeň, aby sa pri ťahaní neprehrial.'],
  svetla: ['prepínač svetiel', 'Vlak musí byť vidno vo dne aj v noci.'],
  lzb: ['zabezpečovač', 'Zabezpečovač stráži rýchlosť a pozornosť rušňovodiča a v nebezpečenstve vlak zastaví. Pred jazdou sa musí vyskúšať.'],
  displej: ['označenú obrazovku', 'Počítač rušňa si pred jazdou overí, či je všetko v poriadku.'],
  palivo: ['označenú obrazovku', 'Počítač si pred jazdou overí motor a dvere.'],
  rychlo: ['obrazovku s rýchlosťou', 'Podľa údajov o vlaku počítač stráži, či stihneš včas zabrzdiť.'],
  klav: ['označenú klávesnicu', 'Rušeň zistí, aké napätie má drôt nad traťou, a prispôsobí sa mu.'],
  vlakkur: ['prepínač kúrenia vlaku', 'Vo vozňoch sa začne kúriť, aby cestujúcim nebola zima.'],
  rucka: ['ručnú brzdu', 'Ručná brzda drží odstavený rušeň na mieste. Zatiahnutá by ho nepustila.'],
  vysiel: ['rádiostanicu', 'Výpravca riadi vlaky v stanici. Bez jeho súhlasu nesmieš odísť.'],
  smer: ['páku smeru', 'Rušeň musí vedieť, či má ísť dopredu alebo dozadu.'],
};
const DRUHY = {
  brzda: 'Pred jazdou treba overiť, že brzda naozaj brzdí. Zabrzdený vlak zatiaľ neodíde.', navestidlo: 'Zelená znamená, že trať pred tebou je voľná.', odchod: 'Kým je brzda zatiahnutá, vlak sa nepohne.',
};
const kl = (z) => (dotyk ? '' : ` (kláves ${z})`), c1 = (x) => (Math.round(x * 10) / 10).toFixed(1).replace('.', ',');

/** kde prvok je z pohľadu rušňovodiča: „vpravo dole“; C = kabína, i = stanovište, p = poloha prvku */
const V = new THREE.Vector3();
export function kde(C, i, p) {
  const s = (C.seats || [])[i]; if (!s || !p) return ''; const m = i ? -1 : 1, d = V.copy(p).sub({ x: s.x, y: C.eyeSit || p.y, z: s.z }), u = Math.atan2(d.x * m, -d.z * m) * 180 / Math.PI, h = Math.atan2(d.y, Math.hypot(d.x, d.z)) * 180 / Math.PI, a = Math.abs(u);
  const str = u < 0 ? 'vľavo' : 'vpravo'; return a > 110 ? `za tebou ${str}` : (a < 12 ? 'priamo pred tebou' : a > 65 ? `celkom ${str}` : str) + (h < -38 ? ' dole' : h > 0 ? ' hore' : '');
}

/** text kroku: { co = čo urobiť práve teraz, preco, cakaj = netreba robiť nič }; t = Start */
export function navod(t) {
  const { S } = t.h, k = t.k, d = k.druh, rucna = t.spec && t.spec().rucna, P = (k.co && [k.co, k.preco]) || PRVKY[k.prvok] || ['označený prvok', ''], von = S.view !== 0, stoji = S.sit < 0, preco = DRUHY[d] || P[1], bezN = t.bezPreskoc || dotyk ? '' : ' Alebo stlač N, krok sa urobí sám.';
  if (d === 'cakaj') return { co: 'Nič nerob, len chvíľu počkaj.', preco: /kotl/i.test(k.nazov) ? 'Bez dostatočného tlaku pary má rušeň malú silu.' : /olej/i.test(k.nazov) ? 'Motor sa smie zaťažiť, až keď je v ňom dosť oleja pod tlakom.' : 'Rušeň sa zapína podobne ako počítač.', cakaj: 1 };
  if (d === 'navestidlo') return { co: 'Nič nerob, čakaj na zelené svetlo na návestidle vpredu.', preco, cakaj: 1 };
  if (t.bezi) return { co: { kompresor: `Počkaj, vzduch pribúda: ${c1(S.vzd)} z ${c1(t.tl)} baru.`, zberac: 'Počkaj, zberač sa zdvíha k drôtu.', vysielacka: 'Počkaj, kým ti výpravca odpovie.', motor: t.spec && t.spec().para ? (t.spec().para.drevo ? 'Počkaj, prikladá sa drevo.' : 'Počkaj, kurič prikladá uhlie.') : 'Počkaj, motor sa rozbieha.' }[d] || 'Dobre. Chvíľu počkaj, kým sa krok dokončí.', preco, cakaj: 1 };
  if (stoji) return { co: rucna ? `Najprv sa postav k páke${kl('L')}.` : `Najprv si sadni na miesto rušňovodiča${kl('L')}.`, preco: rucna ? 'Pripravuje sa od páky.' : 'Rušeň sa spúšťa z jeho miesta.', zle: 1 };
  if (von) return { co: `Prepni pohľad do kabíny${kl('C')}.`, preco: 'Prvky, ktoré treba zapnúť, sú v kabíne.', zle: 1 };
  if (d === 'brzda') return S.brake < 5 ? { co: rucna ? (dotyk ? 'Drž tlačidlo Brzda vľavo dole.' : 'Drž S, stúpaš na brzdový pedál.') : dotyk ? 'Potiahni ľavú páku Brzda hore, aspoň na 5.' : 'Stláčaj S, kým páka Brzda vľavo dole neukáže aspoň 5. Môžeš aj potiahnuť označenú páku.', preco } : { co: rucna ? 'Počkaj, kláty dosadajú na kolesá.' : `Drž zabrzdené a počkaj, tlak v brzde stúpa: ${c1(S.cyl)} z 2 barov.`, preco, cakaj: 1 };
  if (d === 'odchod') {
    const o = t.h.online(); if (S.emerg) return { co: `Povoľ rýchlobrzdu${kl('X')}.`, preco: 'Rýchlobrzda drží celý vlak.', zle: 1 };
    if (o && o.zakaz()) return { co: 'Ešte stoj, odchod nie je povolený. Počkaj na zelenú.', preco: 'Keď príde čas odchodu, výpravca ti dá zelenú. ' + (rucna ? 'Potom začni pumpovať.' : 'Potom odbrzdi a pridaj ťah.'), cakaj: 1 };
    if (rucna && Math.abs(S.v) < 0.1) return { co: dotyk ? 'Ťukaj na tlačidlo Zaber vpravo dole.' : 'Stláčaj medzerník, zaberáš do páky.', preco: 'Brzda sa prvým záberom povolí sama. Zaberaj vždy, keď je tvoja rukoväť hore, ukazuje to značka v žltom poli.' };
    if (S.brake > 0) return { co: dotyk ? 'Stiahni ľavú páku Brzda celkom dolu na nulu.' : 'Drž W, kým páka Brzda vľavo dole neklesne na nulu.', preco };
    if (!S.power) return { co: dotyk ? 'Potiahni pravú páku Ťah hore, stačí na 2 alebo 3.' : 'Pridaj ťah: stlač W dva alebo trikrát.', preco: 'Ťah rozbehne vlak. Ťažký vlak sa rozbieha pomaly.' };
    return { co: rucna ? 'Výborne, drezina sa rozbieha.' : 'Výborne, vlak sa rozbieha. Ťah pridávaj postupne.', preco: '', cakaj: 1 };
  }
  const q = t.prist && t.nap.prv(), p = q && k.prvok ? q.miesto(k.prvok, new THREE.Vector3()) : null, m = p ? kde(t.h.cab(), S.sit, p) : '';
  return { co: `Klikni na ${P[0]}${m ? ', je ' + m : ''}.${t.r.classList.contains('mimo') && !t.r.hidden ? ` Otoč sa tam: ${dotyk ? 'potiahni prstom po obraze' : 'ťahaj myšou po obraze'}.` : ' Sleduj oranžový krúžok.'}${bezN}`, preco };
}
