// Lístok, ktorý hráč pri kontrole vidí zblízka: papierový z pokladne alebo v mobile, k zľave aj preukaz s fotkou. Všetko sedí so skutočným vlakom, trasou a dňom v hre.
// Podvod hra neprezradí, hráč ho musí nájsť sám. Časť platných lístkov len vyzerá podozrivo (pokrčený papier, prasknutý displej, preukaz do dneška).
// Či je lístok na mieste chybný, počíta rovnako aj server (mytn_listky_chybny v includes/listky.php), preto sa jePodvod() bez neho nesmie zmeniť.
import { nahoda } from './modely/vagony/ludia.js';

export const PODIEL = 22; // koľko lístkov zo sto je chybných, rovnako v includes/listky.php
export const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };
export const jePodvod = (seed, kluc) => (hash(`${seed}:${kluc}`) >>> 7) % 100 < PODIEL;
const DEN = 864e5, dv = (n) => String(n).padStart(2, '0');
export const den = (t) => { const d = new Date(t); return `${dv(d.getDate())}. ${dv(d.getMonth() + 1)}. ${d.getFullYear()}`; }, hm = (t) => { const d = new Date(t); return `${d.getHours()}:${dv(d.getMinutes())}`; }, hms = (t) => `${hm(t)}:${dv(new Date(t).getSeconds())}`;

/** druhy podvodov: d = dôvod, ktorý hráč vyberá; n = hlásenie rušňovodičovi; v = čo povie prichytený cestujúci; rada = nápoveda v ľahkej obtiažnosti */
export const CHYBY = {
  den: { d: 'Platí na iný deň', n: 'Cestujúci má lístok na iný deň', v: ['Naozaj? Kupoval{|a} som ho cez telefón.', 'Ja som myslel{|a}, že platí celý týždeň.'] },
  vlak: { d: 'Je na iný vlak', n: 'Cestujúci má lístok na iný vlak', v: ['Ten môj mi ušiel, tak som sadol{|a} do tohto.', 'Vlak ako vlak, nie?'] },
  trasa: { d: 'Jeho cieľ sme už prešli', n: 'Cestujúci má lístok, ktorý na tomto úseku už neplatí', v: ['Ja som zaspal{|a}! To už sme za ňou?', 'Myslel{|a} som, že je to až ďalšia.'] },
  prepis: { d: 'Údaje sú prepísané', n: 'Cestujúci má prepísaný lístok', v: ['To sa len rozmazalo, mal{|a} som mokré ruky.', 'Takto mi ho dali v pokladni, prisahám!'] },
  preukaz: { d: 'Chýba preukaz na zľavu', n: 'Cestujúci má zľavu, ale nemá na ňu preukaz', v: ['Preukaz mám doma na stole.', 'Vyzerám staršie, ale fakt som {študent|študentka}.'] },
  cudzi: { d: 'Preukaz patrí niekomu inému', n: 'Cestujúci sa preukazuje cudzím preukazom', v: ['To je stará fotka, zmenil{|a} som účes.', 'Požičal mi ho známy, je to problém?'] },
  stary: { d: 'Preukaz už neplatí', n: 'Cestujúci má preukaz, ktorému skončila platnosť', v: ['Nový mi ešte len vybavujú.', 'Veď je to len pár dní!'] },
  vek: { d: 'Detský lístok má dospelý', n: 'Dospelý cestuje na detský lístok', v: ['Dušou som stále dieťa.', 'Automat mi ponúkol tento, bol najlacnejší.'] },
  dvakrat: { d: 'Ten istý lístok už mal niekto iný', n: 'Cestujúci má lístok, ktorý použil už niekto iný', v: ['Kamarát mi ho preposlal, vraj platí pre oboch.', 'To musí byť náhoda.'] },
  snimka: { d: 'Je to len snímka obrazovky', n: 'Cestujúci ukázal namiesto lístka snímku obrazovky', v: ['Aplikácia mi nejde, ale lístok som mal{|a}.', 'Poslala mi to sestra, aj ona ním cestovala.'] },
  trieda: { d: 'Platí len do 2. triedy', n: 'Cestujúci sedí v 1. triede s lístkom do 2. triedy', v: ['Tu boli mäkšie sedadlá.', 'Nevšimol{|a} som si to číslo na dverách.'] },
  bez: { d: 'Nemá lístok', n: 'Cestujúci nemá lístok', v: ['Automat mi vrátil mince.', 'Pokladňa bola zatvorená.', 'Vystupujem hneď na ďalšej, naozaj.'] },
};
/** rady pre ľahkú obtiažnosť, rovnaké pri dobrom aj zlom lístku, aby nič neprezradili */
export const RADY = ['Porovnaj dátum a číslo vlaku na lístku s riadkom Teraz.', 'Pozri si, či má lístok všetky písmená rovnaké.', 'Pri zľave porovnaj fotku na preukaze s cestujúcim a platnosť preukazu.', 'Hodiny na platnom lístku v mobile bežia.', 'Číslo lístka porovnaj s poslednými, ktoré si už videl.', 'Pozri si, či sme cieľ na lístku už neprešli.'];
const MUZ = ['Milan', 'Peter', 'Ján', 'Tomáš', 'Marek', 'Juraj', 'Róbert', 'Dušan', 'Filip', 'Matej', 'Karol', 'Igor'], ZENA = ['Jana', 'Mária', 'Zuzana', 'Eva', 'Katarína', 'Lucia', 'Monika', 'Tereza', 'Anna', 'Viera', 'Nina', 'Oľga'], PRI = ['Brezák', 'Smrečan', 'Lipták', 'Jarabina', 'Potôčik', 'Vlčko', 'Hrabovec', 'Skalka', 'Dubnička', 'Koreň', 'Jazvec', 'Javorek', 'Medveď', 'Osika'];
const ZLAVY = { student: ['Študent', 'Preukaz študenta'], senior: ['Senior', 'Preukaz seniora'], karta: ['Zľavová karta', 'Zľavová karta'], dieta: ['Dieťa do 15 rokov', ''] };
const zenske = (p) => p.replace(/[ao]$/, '').replace(/([^aeiouyáéíóúýô])ec$/, '$1c').replace(/ek$/, 'k') + 'ová', vyber = (r, L) => L[r() * L.length | 0];
export const meno = (r, zena) => `${vyber(r, zena ? ZENA : MUZ)} ${zena ? zenske(vyber(r, PRI)) : vyber(r, PRI)}`;

/** Lístok cestujúceho, stály pre jeho miesto.
 *  c = { trasa: [{ nazov, pr }], presli: [názvy], z, cislo = číslo vlaku, km(z, do), vStanici = práve stojíme v poslednej z presli, papier = historický vlak bez lístkov v mobile }, o = { ciel, prva = vozeň 1. triedy, dnes = čas, chybny, vz = podoba (zena, vlasy, plet, plesaty), videne = lístky, ktoré hráč už videl } */
export function listok(kluc, c, o) {
  const r = nahoda(hash(kluc)), t = o.dnes, presli = c.presli || [], tr = (c.trasa || []).map((q) => q.nazov), vz = o.vz || {}, stary = vz.vlasy === 0x9a9690, L = { chyba: '', typ: r() < 0.5 && !c.papier ? 'mobil' : 'papier', meno: meno(r, vz.zena), cislo: String(1e7 + (r() * 9e7 | 0)), z: presli.length ? vyber(r, presli) : c.z || 'východzia stanica', do: o.ciel || tr[tr.length - 1] || 'konečná', den: t, vydany: t - (150 + r() * 300) * 6e4, vlak: c.cislo || '', trieda: o.prva ? 1 : 2, zlava: '', nic: '', vz };
  if (L.z === L.do) { const iny = presli.find((q) => q !== L.do), dalej = tr.find((q) => q !== L.z); if (iny) L.z = iny; else if (dalej) L.do = dalej; else if (c.z && c.z !== L.do) L.z = c.z; else L.z = 'východzia stanica'; }
  const za = c.vStanici ? presli.slice(0, -1) : presli; /* v stanici, kde práve stojíme, ešte len vystupuje */ if (new Date(L.vydany).getDate() !== new Date(t).getDate()) L.vydany = new Date(t).setHours(0, 5 + (r() * 20 | 0), 0, 0); const zl = r(), pr = () => { L.pre = { meno: L.meno, do: t + (20 + r() * 300) * DEN, cislo: String(1e5 + (r() * 9e5 | 0)), vz }; };
  if (zl < 0.45) L.zlava = stary ? 'senior' : zl < 0.25 ? 'student' : 'karta'; if (L.zlava) pr();
  if (o.chybny) {
    const M = ['den', 'den', 'prepis', 'prepis', 'preukaz', 'cudzi', 'cudzi', 'stary', 'vek', 'bez', 'bez']; if (!c.papier) M.push('snimka', 'snimka'); if (c.cislo) M.push('vlak', 'vlak'); if (za.length > 1) M.push('trasa', 'trasa'); if (o.prva) M.push('trieda', 'trieda', 'trieda', 'trieda'); const vid = (o.videne || []).filter((q) => !q.chyba && !q.pre); if (vid.length) M.push('dvakrat', 'dvakrat');
    const ch = (L.chyba = vyber(r, M)), zlava = () => { if (!L.zlava || L.zlava === 'dieta') L.zlava = stary ? 'senior' : 'student'; pr(); };
    if (ch === 'den') { L.den = t + (r() < 0.6 ? -DEN * (1 + (r() * 3 | 0)) : DEN * (1 + (r() * 6 | 0))); if (L.den < t) L.vydany -= t - L.den; }
    if (ch === 'vlak') L.vlak = c.cislo.replace(/\d+/, (n) => String(Math.max(1, +n + (r() < 0.5 ? -2 : 2) * (1 + (r() * 4 | 0)))).padStart(n.length, '0'));
    if (ch === 'trasa') { const i = 1 + (r() * (za.length - 1) | 0); L.z = za[i - 1]; L.do = za[i]; }
    if (ch === 'prepis') { L.typ = 'papier'; L.pis = r() < 0.6 ? 'den' : 'do'; }
    if (ch === 'preukaz') { zlava(); L.pre = null; }
    if (ch === 'cudzi') { zlava(); const ina = !vz.zena; L.pre.meno = meno(r, ina); L.pre.vz = { zena: ina, plet: vz.plet, vlasy: vz.vlasy === 0x2a1c12 ? 0xc9a45c : 0x2a1c12 }; }
    if (ch === 'stary') { zlava(); L.pre.do = t - (3 + r() * 90) * DEN; }
    if (ch === 'vek') { L.zlava = 'dieta'; L.pre = null; }
    if (ch === 'snimka') { L.typ = 'mobil'; L.cas = t - (25 + r() * 90) * 6e4; }
    if (ch === 'trieda') L.trieda = 2;
    if (ch === 'dvakrat') { const q = vid[vid.length - 1 - (r() * Math.min(3, vid.length) | 0)]; Object.assign(L, { typ: q.typ, meno: q.meno, cislo: q.cislo, z: q.z, do: q.do, vydany: q.vydany, zlava: q.zlava, pre: null, nic: q.nic }); }
  } else { // platný, ale niekedy len vyzerá podozrivo
    const u = r(); if (u < 0.13) L.nic = L.typ === 'mobil' ? 'prask' : 'krk'; else if (u < 0.22) { L.typ = 'papier'; L.nic = 'kava'; } else if (u < 0.3) L.vydany -= DEN; else if (u < 0.37 && L.pre) L.pre.do = t; else if (u < 0.44) L.trieda = 1; else if (u < 0.52 && tr.length && tr[tr.length - 1] !== L.z) L.do = tr[tr.length - 1];
  }
  const km = c.km ? c.km(L.z, L.do) : 0; L.cena = km ? Math.max(1, (0.8 + km * 0.055) * (L.trieda === 1 ? 1.5 : 1) * (L.zlava ? 0.5 : 1)) : 0; return L;
}
/** štyri dôvody na výber: správny a tri iné, ktoré sa k tomu lístku hodia */
export function dovody(L, r = Math.random) {
  const M = Object.keys(CHYBY).filter((k) => k !== 'bez' && k !== L.chyba && !(k === 'snimka' && L.typ === 'papier') && !(k === 'prepis' && L.typ === 'mobil') && !((k === 'cudzi' || k === 'stary') && !L.pre)), V = L.chyba ? [L.chyba] : []; while (V.length < 4 && M.length) V.push(M.splice(r() * M.length | 0, 1)[0]); for (let i = V.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0; [V[i], V[j]] = [V[j], V[i]]; } return V;
}

// ------------------------------------------------ kreslenie
const hex = (n, z) => '#' + (typeof n === 'number' ? n : z).toString(16).padStart(6, '0');
/** tvár podľa podoby cestujúceho, rovnaká na preukaze aj pri cestujúcom */
export function tvar(vz = {}) {
  const p = hex(vz.plet, 0xe3b48f), v = hex(vz.vlasy, 0x4a3323), z = vz.zena; return `<svg viewBox="0 0 60 72" aria-hidden="true"><rect width="60" height="72" fill="#cfdbe2"/>${z ? `<path d="M13 30C12 9 48 9 47 30L50 54H10Z" fill="${v}"/>` : ''}<path d="M6 72C7 57 19 54 30 54S53 57 54 72Z" fill="${hex(vz.hore, z ? 0x8c4a5e : 0x3d5670)}"/><rect x="24" y="44" width="12" height="13" rx="5" fill="${p}"/><ellipse cx="30" cy="33" rx="14" ry="17" fill="${p}"/>${vz.plesaty ? '' : z ? `<path d="M15 32C15 12 45 12 45 32C40 27 36 21 33 20C28 25 20 27 15 32Z" fill="${v}"/>` : `<path d="M15 29C12 10 48 10 45 29C43 23 39 21 30 21S17 23 15 29Z" fill="${v}"/>`}<g fill="#2b2622"><circle cx="24.500" cy="34" r="1.700"/><circle cx="35.500" cy="34" r="1.700"/></g><path d="M25 42Q30 45 35 42" fill="none" stroke="#8b4a3c" stroke-width="1.500" stroke-linecap="round"/></svg>`;
}
/** pásy namiesto kódu: len ozdoba, nič sa z nich prečítať nedá */
const pasy = (s) => { const r = nahoda(hash(s)); let x = 0, d = ''; while (x < 116) { const w = 1 + r() * 3; d += `M${x.toFixed(1)} 0h${w.toFixed(1)}v20h-${w.toFixed(1)}z`; x += w + 1 + r() * 2.5; } return `<svg class="lp" viewBox="0 0 120 20" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/></svg>`; };
/** prepísaný údaj: jeden znak je dopísaný perom cez zotretý pôvodný */
const perom = (t, i, e) => `${e(t.slice(0, i))}<i class="per" data-p="${t[i] === '0' ? 1 : 0}">${e(t[i])}</i>${e(t.slice(i + 1))}`;
/** telo okna kontroly; e = ošetrenie textu, o = { teraz, vozen, prva, dalsia, cislo, videne, rada, stoji = vlak stojí v stanici dalsia } */
export function kresli(L, e, o) {
  const dat = den(L.den), pol = (n, h, c = '') => `<div class="${c}"><span>${n}</span><b>${h}</b></div>`, zl = L.zlava ? ZLAVY[L.zlava][0] : 'Obyčajné', kam = L.pis === 'do' ? `<i class="per slo">${e(L.do)}</i>` : e(L.do), kedy = L.pis === 'den' ? perom(dat, 1, e) : dat, cena = L.cena ? L.cena.toFixed(2).replace('.', ',') + ' €' : '';
  const T = L.typ === 'papier'
    ? `<div class="lpap ${L.nic}"><div class="lh"><b>CESTOVNÝ LÍSTOK</b><span>jednosmerný</span></div><div class="lt">${pol('Zo stanice', e(L.z))}${pol('Do stanice', kam)}</div><div class="lg">${pol('Platí dňa', kedy)}${pol('Vlak', e(L.vlak || 'ľubovoľný'))}${pol('Trieda', L.trieda + '.')}${pol('Cestovné', zl)}${cena ? pol('Cena', cena) : ''}${pol('Vydané', `${den(L.vydany).slice(0, 7)} ${hm(L.vydany)}`)}</div><div class="ld">${pasy(L.cislo)}<span>Č. ${L.cislo}</span></div></div>`
    : `<div class="lmob ${L.nic}"><div class="ls"><span${L.cas ? '' : ' data-hm'}>${hm(L.cas || o.teraz)}</span><span>${L.cas ? 34 : 71} %</span></div><div class="lh"><b>Lístok v mobile</b><span>${e(L.meno)}</span></div><div class="lt">${pol('Z', e(L.z))}${pol('Do', e(L.do))}</div><div class="lg">${pol('Dátum', dat)}${pol('Vlak', e(L.vlak || 'ľubovoľný'))}${pol('Trieda', L.trieda + '.')}${pol('Cestovné', zl)}${cena ? pol('Cena', cena) : ''}</div><div class="lz${L.cas ? '' : ' ide'}"><span>Čas kontroly</span><b${L.cas ? '' : ' data-hms'}>${hms(L.cas || o.teraz)}</b></div><div class="ld">${pasy(L.cislo)}<span>Č. ${L.cislo}</span></div></div>`;
  const P = L.zlava && L.zlava !== 'dieta' ? (L.pre ? `<div class="lpre"><div class="lh"><b>${ZLAVY[L.zlava][1]}</b></div><div class="lf">${tvar(L.pre.vz)}<div>${pol('Meno', e(L.pre.meno))}${pol('Platí do', den(L.pre.do))}${pol('Číslo', L.pre.cislo)}</div></div></div>` : '<div class="lpre nie">Preukaz na zľavu cestujúci neukázal.</div>') : '';
  return `<div class="lis2"><div class="lv">${T}<div class="lb"><div class="lkto">${tvar(L.vz)}<span>${L.vz.zena ? 'Cestujúca' : 'Cestujúci'}</span></div>${P}</div></div><div class="lin"><b>Teraz:</b> ${den(o.teraz)}, <span data-hms>${hms(o.teraz)}</span>${o.cislo ? `, vlak ${e(o.cislo)}` : ''}, vozeň ${o.prva ? 1 : 2}. triedy, ${o.stoji ? 'stojíme v stanici' : 'ďalšia stanica'} ${e(o.dalsia || 'konečná')}.${o.videne && o.videne.length ? `<br><b>Posledné lístky:</b> ${o.videne.slice(-4).map((q) => q.cislo).join(', ')}` : ''}${o.rada ? `<br><b>Rada:</b> ${o.rada}` : ''}</div></div>`;
}
