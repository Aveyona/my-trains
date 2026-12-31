// Život okolo chodca: komu sa dá prihovoriť, čo odpovie, a netrpezliví vodiči, ktorým stojí v ceste.
const DOSAH = 2.4, HOVOR = 5;
const vyber = (o, k, L) => { const n = ((o[k] ?? (Math.random() * L.length | 0)) + 1) % L.length; o[k] = n; return L[n]; };
const min = (m) => (m < 1 ? 'za chvíľu' : m < 1.7 ? 'o minútu' : m < 4.5 ? `o ${Math.round(m)} minúty` : `o ${Math.round(m)} minút`);

export class Zivot {
  /** h = { peso, ces, cars, net, neh, zasah, vypravca, sprievodca, nasl(), odchod(i) = { m = minúty, cislo, ciel } alebo null, trub(auto, dĺžka), toast, esc, hod() } */
  constructor(h) { this.h = h; this.t = 0; this.tH = 0; this.kto = null; this.tr = new WeakMap(); h.peso.zivot = this; h.peso.pesi = 1; if (h.vypravca) h.vypravca.hrac = () => (this.vonku ? h.peso : null); }
  get vonku() { const p = this.h.peso; return p.on && !p.vo && !p.auto; }

  /** najbližší človek na dosah: { d, q, typ, meno } */
  najdi() {
    const { peso: p, ces, neh, zasah, vypravca, sprievodca } = this.h; let n = null; const skus = (q, typ, meno) => { if (!q || q.koniec || q.skry || q.hotovy || q.voz || q.x === undefined) return; const d = Math.hypot(q.x - p.x, q.z - p.z); if (d < DOSAH && Math.abs(q.y - p.y) < 1.7 && (!n || d < n.d)) n = { d, q, typ, meno }; };
    for (const q of ces.L) if (q.stav !== 'dnu' && q.stav !== 'vystup') skus(q, 'cestujuci', 'Cestujúci'); for (const q of ces.chodci.L) skus(q, q.zas ? 'zastavka' : 'chodec', q.zas ? 'Na zastávke' : 'Okoloidúci'); skus(vypravca.q, 'vypravca', 'Výpravca'); skus(sprievodca.vidno, 'sprievodca', 'Sprievodca');
    const M = { policia: 'Policajt', zachranka: 'Záchranár', hasici: 'Hasič', colnici: 'Colník', odtah: 'Odťahová služba' }; for (const z of [zasah, ...neh.vsetky()]) if (z.G) for (const c of z.L) if (M[z.tim]) skus(c, z.tim, M[z.tim]); return n;
  }
  /** kláves L pri človeku */
  oslov() {
    const n = this.najdi(); if (!n) return false; const { toast, esc } = this.h, p = this.h.peso, q = n.q; if (n.typ === 'cestujuci' || n.typ === 'chodec' || n.typ === 'zastavka' || n.typ === 'vypravca') { q.hov = HOVOR; q.hx = p; }
    toast(`<b>${n.meno}:</b> ${esc(this.povie(n))}`); return true;
  }
  povie({ q, typ }) {
    const { net, hod, neh, nasl } = this.h, st = (i) => net.stations[i], pozdrav = hod() < 9 ? 'Dobré ráno' : hod() > 18 ? 'Dobrý večer' : 'Dobrý deň', N = nasl();
    if (typ === 'cestujuci') { const o = this.h.odchod(q.p.st); if (q.bezi) return vyber(q, 'rn', ['Prepáčte, utekám na vlak!', 'Nemám čas, ujde mi vlak!']); if (q.nesti) return vyber(q, 'rn', ['Ušiel mi pred nosom. Musím počkať na ďalší.', 'O pár sekúnd som to nestihol.']); if (q.stav === 'vitanie') return 'Konečne sme sa dočkali, dlho sme sa nevideli.'; const von = q.stav === 'prec' || q.stav === 'odchadza'; if (von) return vyber(q, 'rn', ['Práve som prišiel, ponáhľam sa domov.', 'Cesta bola príjemná, ďakujem.', 'Prepáčte, čakajú ma pred stanicou.']); if (q.pm) return vyber(q, 'rn', [o && o.m > -1 && o.m < 30 ? `${pozdrav}. Vlak ${o.cislo} má ísť ${min(o.m)}, na perón pôjdem, až keď príde.` : `${pozdrav}. Vlak zatiaľ nejde, čakám tu pri stanici.`, 'Radšej počkám tu, na peróne fúka.']); if (o && o.m > -1 && o.m < 30) return vyber(q, 'rn', [`${pozdrav}. Čakám na vlak ${o.cislo}${o.ciel ? ' do stanice ' + o.ciel : ''}, má ísť ${min(o.m)}.`, `Cestujem${o.ciel ? ' smerom na ' + o.ciel : ' vlakom'}. Snáď príde načas.`, 'Vy ste rušňovodič? Tak to vám držím palce.', 'Dúfam, že si ešte nájdem miesto pri okne.']); return vyber(q, 'rn', [`${pozdrav}. Čakám na vlak.`, 'Vy ste rušňovodič? To musí byť pekná práca.']); }
    if (typ === 'chodec') return vyber(q, 'rn', [`${pozdrav}. Idem sa len prejsť.`, 'Od trate sa držím ďalej, vlaky sú rýchle.', 'Stanicu nájdete, keď pôjdete popri koľajach.', 'Ponáhľam sa, prepáčte.', 'Tie vlaky počujem každý deň, už mi to ani nepríde.']);
    if (typ === 'zastavka') return vyber(q, 'rn', [`${pozdrav}. Čakám na autobus.`, 'Autobus mešká, vlakom by som tam už bol.']);
    if (typ === 'vypravca') { const i = this.h.vypravca.st, o = i >= 0 ? this.h.odchod(i) : null; return o && o.m > -1 && o.m < 30 ? `${pozdrav}, kolega. Najbližší osobný vlak ${o.cislo}${o.ciel ? ' do stanice ' + o.ciel : ''} ide ${min(o.m)}. Do koľajiska choďte len po priechode.` : `${pozdrav}, kolega. V najbližšej polhodine tu osobný vlak nemáme${i >= 0 && st(i) ? ', stanica ' + st(i).name + ' je pokojná' : ''}.`; }
    if (typ === 'sprievodca') return vyber(q, 'rn', ['Dobrý deň, kolega. O chvíľu dávam odchod.', 'Nastupujte, prosím, dvere sa čoskoro zatvoria.']);
    if (typ === 'policia') { if (N.bezi && N.u) return N.u.g ? `Zapisujeme okolnosti, hotovo máme na ${Math.min(99, Math.round(N.u.g / N.u.treba * 100))} %. Zdržte sa tu, kým neskončíme.` : 'Práve začíname vyšetrovať. Neodchádzajte z miesta.'; return neh.vsetky().length ? 'Vyšetrujeme nehodu. Držte sa, prosím, mimo koľají.' : 'Pracujeme, nechajte nám, prosím, priestor.'; }
    if (typ === 'zachranka') return vyber(q, 'rn', ['O zraneného sa staráme, je v dobrých rukách.', 'Ustúpte, prosím, o krok, potrebujeme miesto.']);
    if (typ === 'hasici') return vyber(q, 'rn', ['Auto sme zabezpečili, nič z neho netečie.', 'Priecestie otvoríme, keď bude čisté.']);
    if (typ === 'odtah') return 'Naložím vrak a cesta bude voľná.'; return 'Prepáčte, pracujem.';
  }

  krok(dt) {
    this.t += dt; const { peso: p, ces, cars } = this.h, von = this.vonku; ces.pesi = von ? p : null; if (!von) { this.kto = null; p.A = null; return; }
    if ((this.tH -= dt) <= 0) { this.tH = 0.25; this.kto = this.najdi(); p.A = cars.cars.filter((c) => c.x !== undefined && !c.dead && Math.hypot(c.x - p.x, c.z - p.z) < 18); }
    for (const c of p.A || []) { if (!c.pe || c.zr || c.stuck) { this.tr.delete(c); continue; } let q = this.tr.get(c); if (!q) this.tr.set(c, (q = { t: c.v > 5 ? 0.15 : 1.6 + Math.random() * 1.4, n: 0 })); if ((q.t -= dt) > 0) continue; q.n++; q.t = 3.5 + Math.random() * 4; this.h.trub(c, q.n > 2 ? 0.9 : 0.3); if (q.n === 2 && this.t - (this.tT ?? -99) > 30) { this.tT = this.t; this.h.toast('<b>Vodič:</b> Uhnite, prosím, z cesty!'); } }
  }
}
