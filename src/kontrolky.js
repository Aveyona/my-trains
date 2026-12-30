// Kontrolky na pultoch: skutočný stav vlaku pre kresby pultov, mäkká žiara svietiacej kontrolky a čo znamená, keď na ňu hráč klikne.
// Stav plní src/pristroje.js, kontrolky kreslia modely rušňov (src/modely/rusne), klik rieši src/prvky.js.

/** ziv = zapnuté riadenie, dvere = všetky zatvorené, skus = beží skúška kontroliek, k = kľúč, podľa ktorého sa pult prekreslí */
export const STAV = { ziv: true, dvere: true, sype: false, smyk: false, kur: false, vlakkur: false, por: false, ohen: false, svetla: false, bdel: 0, vent: false, komp: false, skus: false, skusDo: 0, k: '' };
export const zapis = (o) => { Object.assign(STAV, o); STAV.k = ['ziv', 'dvere', 'sype', 'smyk', 'kur', 'vlakkur', 'por', 'ohen', 'svetla', 'bdel', 'vent', 'komp', 'skus'].map((q) => +STAV[q]).join(''); };

// kľúč: názov a kedy svieti
export const VYZNAM = {
  RB: ['Rýchlobrzda', 'Svieti, keď je zatiahnutá rýchlobrzda. Povolíš ju hríbikom rýchlobrzdy.'],
  BRZDA: ['Brzda', 'Svieti, keď je v brzdovom valci vzduch, teda vlak brzdí.'],
  MOTOR: ['Motor stojí', 'Svieti, keď je zapnuté riadenie, ale motor nebeží. Naštartuješ ho tlačidlom ŠTART.'],
  DOBIJ: ['Dobíjanie batérie', 'Svieti, keď motor stojí a batéria sa nenabíja.'],
  CHOD: ['Chod motora', 'Svieti, keď motor beží.'],
  OVER: ['Prekročená rýchlosť', 'Svieti, keď ideš rýchlejšie, ako je povolené. Spomaľ.'],
  HV: ['Hlavný vypínač zapnutý', 'Svieti, keď je zapnutý hlavný vypínač a rušeň má prúd.'],
  HVVYP: ['Hlavný vypínač vypnutý', 'Svieti, keď je hlavný vypínač vypnutý. Bez neho motory nemajú ťah.'],
  TROLEJ: ['Napätie v troleji', 'Svieti, keď je zberač hore a v troleji je napätie.'],
  POL2: ['Druhá polovica rušňa', 'Svieti, keď je napájaná aj druhá polovica rušňa.'],
  DVERE: ['Dvere', 'Svieti, keď sú všetky dvere zatvorené. Kým nesvieti, neodchádzaj.'],
  PORUCHA: ['Porucha', 'Svieti pri poruche, pri vypnutom hlavnom vypínači a pri rýchlobrzde.'],
  SMYK: ['Šmyk kolies', 'Svieti, keď sa kolesá šmýkajú. Uber ťah a zapni piesok.'],
  POZIAR: ['Požiar a prehriatie', 'Svieti, keď sú motory nebezpečne horúce. Uber ťah a zapni chladenie.'],
  KUR: ['Kúrenie stanovišťa', 'Svieti, keď je zapnuté kúrenie na stanovišti a má z čoho hriať.'],
  VKUR: ['Vykurovanie vlaku', 'Svieti, keď rušeň vykuruje vozne.'],
  KLIMA: ['Klimatizácia', 'Zelené svetielko ukazuje, ktorá časť klimatizácie beží.'],
  OLEJ: ['Tlak oleja', 'Svieti, keď má motor nízky tlak oleja.'],
  VODA: ['Teplota vody', 'Svieti, keď sa motor prehrieva. Uber výkon.'],
  VZDUCH: ['Málo vzduchu', 'Svieti, keď je v hlavnom vzduchojeme málo vzduchu. Zapni kompresor.'],
  SVETLA: ['Reflektory', 'Svieti, keď sú zapnuté reflektory.'],
  TAH: ['Ťah motorov', 'Svieti, keď motory ťahajú.'],
  PRUD: ['Veľký prúd motorov', 'Svieti, keď motormi tečie veľký prúd. Uber ťah.'],
  KOMP: ['Kompresor', 'Svieti, keď kompresor dopĺňa vzduch.'],
  VENT: ['Ventilátory motorov', 'Svieti, keď bežia ventilátory motorov.'],
  VENTST: ['Ventilátory stoja', 'Svieti, keď ventilátory motorov nebežia.'],
  OSV: ['Osvetlenie prístrojov', 'Svieti, keď je zapnuté osvetlenie prístrojov.'],
  VLAK: ['Napájanie vlaku', 'Svieti, keď rušeň napája vozne prúdom.'],
  STOJI: ['Vlak stojí', 'Svieti, keď vlak stojí.'],
  VYSTRAHA: ['Výstraha', 'Svieti pri prekročení rýchlosti a pri rýchlobrzde.'],
  MIREL: ['Zabezpečovač zapnutý', 'Svieti, keď je zabezpečovač zapnutý.'],
  VOLNO: ['Zabezpečovač: v poriadku', 'Svieti, keď ideš povolenou rýchlosťou a brzda nie je zatiahnutá.'],
  NAV1: ['Návestný opakovač: pomaly', 'Svieti, keď je povolená rýchlosť pod 40 km/h alebo treba stáť.'],
  NAV2: ['Návestný opakovač: zníž rýchlosť', 'Svieti, keď je povolená rýchlosť nižšia ako 60 km/h.'],
  NAV3: ['Návestný opakovač: voľno', 'Svieti, keď je povolených aspoň 60 km/h.'],
  KONCOVE: ['Koncové svetlá', 'Svieti, keď sú zapnuté svetlá rušňa.'],
  // popisy na pulte, ktoré nesvietia
  NAPRAVY: ['Počítadlo náprav', 'Ukazuje počet náprav rušňa. Nedá sa nastaviť.', 1],
  HLAS: ['Hlasitosť vysielačky', 'Vysielačku stíšiš alebo zapneš prepínačom jej reproduktora.', 1],
};

/**
 * Kontrolka na plátne pultu. Zhasnutú nakreslí pult, toto dokreslí svietiacu: plné sklo, svetlý stred a mäkkú žiaru okolo.
 * g = plátno, n = kľúč z VYZNAM, x, y = stred, w = polovica šírky (polomer), h = polovica výšky (0 = okrúhla), t = popis na kontrolke
 */
export function kontrolka(g, n, x, y, w, c, on, h = 0, t = '', f = 9) {
  const C = g.canvas, m = g.getTransform(), L = C.lampy || (C.lampy = new Map()); on = (!!on || (STAV.skus && !(VYZNAM[n] || [])[2])) && STAV.ziv;
  L.set(n + '|' + Math.round(x) + '|' + Math.round(y), { n, x: m.a * x + m.c * y + m.e, y: m.b * x + m.d * y + m.f, w: w * m.a, h: (h || w) * m.d, on, k: STAV.k }); if (!on) return;
  g.save(); const R = Math.max(w, h || w) * 2.3, tvar = (k) => { g.beginPath(); if (h) g.roundRect(x - w * k, y - h * k, w * 2 * k, h * 2 * k, Math.min(3, h / 2)); else g.arc(x, y, w * k, 0, 7); };
  g.fillStyle = c; tvar(1); g.fill(); { const q = g.createRadialGradient(x, y, 0, x, y, Math.max(w, h)); q.addColorStop(0, 'rgba(255,255,255,.6)'); q.addColorStop(0.55, 'rgba(255,255,255,.12)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; tvar(1); g.fill(); }
  g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.5; const q = g.createRadialGradient(x, y, Math.min(w, h || w) * 0.6, x, y, R); q.addColorStop(0, c); q.addColorStop(0.35, c + '66'); q.addColorStop(1, c + '00'); g.fillStyle = q; g.fillRect(x - R, y - R, R * 2, R * 2); g.restore();
  if (t) { g.save(); g.font = `700 ${f}px Arial`; g.fillStyle = '#17130a'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x, y + 0.5); g.restore(); }
}

/** kontrolka pod lúčom: prejde plátna pultov v kabíne; vráti { n, on } alebo null */
export function najdiKontrolku(scene, ray) {
  let M = scene.userData.pulty; if (!M || !M.length) { M = []; scene.traverse((o) => { const i = o.isMesh && o.material.map && o.material.map.image; if (i && i.lampy) M.push(o); }); scene.userData.pulty = M; }
  const q = M.length && ray.intersectObjects(M, false)[0]; if (!q || q.distance > 2.6 || !q.uv) return null; const i = q.object.material.map.image, x = q.uv.x * i.width, y = (1 - q.uv.y) * i.height; let b = null, bd = 1;
  for (const l of i.lampy.values()) { const d = Math.max(Math.abs(x - l.x) / (l.w * 1.35 + 3), Math.abs(y - l.y) / (l.h * 1.35 + 3)); if (d < bd) { bd = d; b = l; } } return b;
}
