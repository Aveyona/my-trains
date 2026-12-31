// Hrať online ako sprievodca: v ľavom menu nad položkou Cestujúci. Hráč s hotovým výcvikom sprievodcu si vyberie vlak s cestujúcimi, ktorý práve ide,
// a hneď je v ňom v službe (src/nastup-mapa.js, src/sprievodca-hra.js). Bez výcviku je položka zamknutá a vedie do výcviku.
// Výcvik aj to, či vlak vozí cestujúcich, stráži server (akcia sprstart v includes/sprievodca.php). Sumy v texte sú z MYTN_SPR, meniť naraz.
import { smieSpr, voziLudi } from './nastup-mapa.js';
import { misiaPlna } from './spolocne.js';
import { hm } from './cestovny.js';

const DOPREDU = 2 * 36e5, KONCI = 6e5; // ako dlho dopredu sa hľadajú príchody do stanice; vlak, ktorý o chvíľu skončí, sa neponúka

export const SPRIEVODCA_VYBER = {
  /** vlaky s cestujúcimi, ktoré práve idú: tu = prídu do stanice st alebo v nej stoja, inde = ostatné od najbližších, h = vedú ich hráči */
  vlakySpr(st, t = Date.now()) {
    const G = this.graf, s = this.st[st], o = { tu: [], inde: [], h: [] }, H = this.h, dial = (p) => Math.hypot((p.x - s.lon / 1e7) * 0.66, p.y - s.lat / 1e7); for (const x of this.hraci) if (x.id !== this.cfg.id && this.vek(x) < 25 && !misiaPlna(x, this.cfg.id) && voziLudi(H, x.d, x.d.gvd && G && G.vlak(x.d.gvd))) o.h.push({ k: 'h' + x.id, x, d: dial(x.d) });
    o.h.sort((a, b) => a.d - b.d); if (!G) return o; const Z = this.zabrate(), I = [], osob = (T) => voziLudi(H, H.ai.zlozenie(T), T);
    for (const T of G.dnes(t)) { if (Z.has(T.id)) continue; const p = G.poloha(T, t); if (!p || p.havaria) continue; const C = G.casySkut(T), kon = C[C.length - 1].pr; if (kon - t < KONCI || kon > 8e15) continue; const q = { k: 'v' + T.id, T, i: p.i, C, d: dial(p), stoji: p.stoji }; const j = C.findIndex((c, n) => n >= p.i && c.st === st); if (j >= 0 && C[j].pr - t < DOPREDU) o.tu.push({ ...q, j }); else I.push(q); }
    o.tu = o.tu.sort((a, b) => a.C[a.j].pr - b.C[b.j].pr).filter((q) => osob(q.T)).slice(0, 8); for (const q of I.sort((a, b) => a.d - b.d)) { if (o.inde.length >= 8) break; if (osob(q.T)) o.inde.push(q); } return o;
  },
  vySpr(T, g) {
    const e = this.h.esc, y = this.vy, r = (Q) => Q.map((q) => this.joRiadok(q)).join(''), odm = [['Odmena', '25 € za správne skontrolovaný lístok, 150 € za stanicu, najviac 6 000 € za hodinu'], ['Chyba', 'zle posúdený lístok, −20 €'], ['Skúsenosti', '3 XP za lístok, 15 XP za stanicu, s vyššou hodnosťou lepšia odmena']];
    if (!smieSpr(this.cfg)) { /* tlačidlo otvorí výcvik samo, stačí data-vycvik (src/vycvik.js) */
      const J = [{ v: 0, hl: 'Sprievodca', nazov: 'Najprv výcvik sprievodcu', pod: 'krátke lekcie a jeden test', ciel: -1, tl: 'Otvoriť výcvik', t: 'Vo vlaku ako sprievodca kontroluješ lístky, ohlasuješ stanice a dávaš pokyn na odchod. Naučíš sa to v krátkom výcviku a po teste dostaneš preukaz.', riadky: [['Priebeh', '1. prečítaj si lekcie, 2. urob test, 3. vráť sa sem a vyber si vlak'], ...odm] }];
      T.innerHTML = `<div class="cps"><div class="lab">Sprievodca je zatiaľ zamknutý</div>${r(J)}</div>`; this.joJazdy(T, g, J, 0); g.dataset.vycvik = 's'; return;
    }
    const L = this.vlakySpr(y.st), tu = this.meno(y.st), spol = { hl: 'Služba sprievodcu', tl: 'Nastúpiť do služby', t: 'Vlak vedie niekto iný. Ty si hneď v ňom, aj keď je práve na trati, a staráš sa o cestujúcich.' }, pr = ['Priebeh', '1. choď k cestujúcemu a skontroluj mu lístok, 2. ohlás stanicu, 3. v stanici daj pokyn na odchod, 4. vystúpiť môžeš v každej stanici'];
    const vlak = (q, v) => { const { T, C, i, j } = q, n = C.length - 1, zas = this.meno(C[i].st), kde = j === undefined ? (q.stoji ? 'stojí v stanici ' : 'ide do stanice ') + zas : j === i && q.stoji ? 'práve stojí v stanici ' + tu : `v stanici ${tu} o ${hm(C[j].pr)}`; return { ...spol, v, id: q.k, k: q.k, nazov: T.cislo + (T.nazov ? ' ' + T.nazov : ''), pod: `do stanice ${this.meno(C[n].st)}, ${kde}`, ciel: C[n].st, z: C[i].st, trasa: this.meno(C[0].st) + ' › ' + this.meno(C[n].st), p: C.slice(i).map((c) => c.st), tab: [['Teraz', (q.stoji ? 'stojí: ' : 'ide do: ') + zas], ['V cieli', hm(C[n].pr)], ['Zastávky', String(n - i + (q.stoji ? 0 : 1))]], riadky: [pr, ...odm, ['Rušňovodič', 'automatika podľa poriadku']] }; };
    const hrac = (q, v) => ({ ...spol, v, id: q.k, k: q.k, nazov: (q.x.d.vlak || 'Vlak') + ', vedie ' + q.x.meno, pod: Math.abs(q.x.d.v) < 0.1 ? 'stojí' : Math.round(Math.abs(q.x.d.v) * 3.6) + ' km/h', ciel: -1, tab: [], riadky: [pr, ...odm, ['Rušňovodič', e(q.x.meno) + ', môžeš mu nahlásiť problém']] });
    const A = L.tu.map((q, i) => vlak(q, i)), B = L.h.slice(0, 8).map((q, i) => hrac(q, 100 + i)), C = L.inde.map((q, i) => vlak(q, 200 + i)), J = [...A, ...B, ...C]; const sk = (n, Q) => (Q.length ? `<div class="lab">${n}</div>${r(Q)}` : '');
    T.innerHTML = `<div class="cps">${sk('Vlaky cez stanicu ' + e(tu), A)}${sk('Vlaky, ktoré vedú hráči', B)}${sk(A.length ? 'Ďalšie vlaky v okolí' : 'Najbližšie vlaky na trati', C)}${J.length ? '' : `<p>${this.graf ? 'Práve nejde žiadny vlak s cestujúcimi. Skús to o chvíľu.' : 'Cestovný poriadok sa nepodarilo načítať.'}</p>`}</div>`; let v = -1; this.joJazdy(T, g, J, J.length ? J[0].v : 0, (n) => { v = n; });
    g.onclick = async () => {
      const q = J.find((x) => x.v === v), card = this.vyKarta, S = this.h.S; if (!q || g.disabled) return; if (this.h.spol && this.h.spol.d) return this.h.toast('Najprv dokonči spoločnú misiu.', 'bad'); g.disabled = true; this.vyKarta = null; card.parentNode.hidden = true;
      try { await this.h.nastupZ(q.k, 'sprievodca'); } catch (x) { this.h.toast(e(x.message), 'bad'); } if (S.vezie && S.vezie.k === q.k) return; /* nevyšlo to, napríklad vlak medzitým došiel do cieľa: ponuka sa ukáže znova */ this.vyKarta = card; card.parentNode.hidden = false; this.vyKresli(card);
    };
  },
  /** po dokončení výcviku sa otvorená ponuka hneď odomkne */
  sprObnov() { if (this.vyKarta && this.vy && this.vy.typ === 'spr' && !this.vyKarta.parentNode.hidden) this.vyKresli(this.vyKarta); },
};
