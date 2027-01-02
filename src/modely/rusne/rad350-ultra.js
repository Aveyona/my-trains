// Kabína radu 350 pre PC a PC Ultra: nový podrobný model stanovišťa postavený nad doterajšou kabínou.
// Doterajší pult, panel prístrojov a sedadlo sa z kabíny vyberú a nahradia sa novými; steny, okná, páky a otočné gombíky ostávajú,
// rozmiestnenie ovládačov a obraz prístrojov (plátno panela) sa nemení, takže ovládanie funguje ako doteraz.
// Celé nové stanovište sú štyri kreslenia: pevné časti, časti s obrazom prístrojov, štítky a sklá.
// Povrch každej časti (lak, plast, kov, guma, látka, doska, podlaha) nesie vlastnosť aPov, kreslí ho shader zo src/povrchy.js.
// Zapína sa cez src/kabina-ultra.js (kabinaNova), na mobile a pri voľbe Zjednodušené modely ostáva pôvodná kabína.
import * as THREE from 'three';

import { POV, povrch } from '../../povrchy.js';
import { Sklad, oblyHranol, M } from '../diely.js';

/** nové stanovište; cab = výsledok interier() radu 350. Vráti funkciu, ktorá všetko vráti späť. */
export function kabina350Ultra(cab) {
  const parts = cab.scene.children[0].children[0], st = parts.children[0], st2 = parts.children[1], F = 1.66, DT = 2.42, TP = 2.45, TH = -0.6, S1 = Math.sin(TH), C1 = Math.cos(TH), PY = 2.6146, PZ = -7.6788, KX = 1.88 / 1536;
  const stary = st.children[1], sed = st.children[2], pn = st.children[3], pl = st.children[4], tex = pn.material.map, spat = [];
  // 1. zo starej siete preč pult, stolík a všetko na nich (steny, podlaha a rám okna ostávajú)
  { const g = stary.geometry, P = g.attributes.position.array, ost = []; const I = g.index ? g.index.array : null, n = I ? I.length : P.length / 3;
    for (let i = 0; i < n; i += 3) { const v = [0, 1, 2].map((k) => (I ? I[i + k] : i + k) * 3), cx = (P[v[0]] + P[v[1]] + P[v[2]]) / 3, cy = (P[v[0] + 1] + P[v[1] + 1] + P[v[2] + 1]) / 3, cz = (P[v[0] + 2] + P[v[1] + 2] + P[v[2] + 2]) / 3, mx = Math.max(Math.abs(P[v[0]]), Math.abs(P[v[1]]), Math.abs(P[v[2]]));
      if (!(Math.abs(cx) < 1.27 && mx < 1.32 && cy > 1.67 && cy < 2.82 && cz > -7.84 && cz < -6.84)) ost.push(v[0] / 3, v[1] / 3, v[2] / 3); }
    const ng = g.clone(); ng.setIndex(ost); spat.push(() => { for (const s of [st, st2]) s.children[1].geometry = g; ng.dispose(); }); for (const s of [st, st2]) s.children[1].geometry = ng; }
  for (const s of [st, st2]) for (const i of [2, 3, 4]) s.children[i].visible = false; spat.push(() => { for (const s of [st, st2]) for (const i of [2, 3, 4]) s.children[i].visible = true; });

  const q = new Sklad(), mp = new Sklad(), sk = new Sklad(), P = POV;
  const MOD = 0x44738a, MOD2 = 0x3b667c, CIERNA = 0x141516, PLECH = 0x1b1d1e, DOSKA = 0x74452f, SIVA = 0x9aa3a0, CHROM = 0xd9dcdc, HLINIK = 0xaeb3b3, GUMA = 0x101010;
  // --- panel: súradnice v bodoch plátna (1536 × 324), h = výška nad plechom
  const bod = (cx, cy, h = 0) => { const u = (cx / 1536 - 0.5) * 1.88, v = (0.5 - cy / 324) * 0.3966; return [0.36 + u, PY + v * C1 - h * S1, PZ + v * S1 + h * C1]; }, PM = (cx, cy, h = 0, rz = 0) => M(...bod(cx, cy, h), TH, 0, rz);
  const pbox = (cx, cy, w, hh, h0, h1, col, pov, r = 0) => (r ? q.geo(oblyHranol(w * KX, hh * KX, h1 - h0, r), col, pov, PM(cx, cy, (h0 + h1) / 2)) : q.geo(new THREE.BoxGeometry(w * KX, hh * KX, h1 - h0), col, pov, PM(cx, cy, (h0 + h1) / 2)));
  const pval = (cx, cy, r0, r1, h0, h1, col, pov, seg = 28) => { const g = new THREE.CylinderGeometry(r1, r0, h1 - h0, seg); g.rotateX(Math.PI / 2); g.translate(0, 0, (h0 + h1) / 2); return q.geo(g, col, pov, PM(cx, cy)); };
  const ptor = (cx, cy, R, r, h, col, pov) => q.geo(new THREE.TorusGeometry(R, r, 10, 40), col, pov, PM(cx, cy, h));
  const psus = (cx, cy, T, col, pov, seg = 28) => { const g = new THREE.LatheGeometry(T.map((t) => new THREE.Vector2(t[0], t[1])), seg); g.rotateX(Math.PI / 2); return q.geo(g, col, pov, PM(cx, cy)); };
  /** kus obrazu prístrojov vo výške h: obdĺžnik alebo kruh */
  const obr = (x0, y0, x1, y1, h) => { const g = new THREE.PlaneGeometry((x1 - x0) * KX, (y1 - y0) * KX), U = g.attributes.uv; for (let i = 0; i < U.count; i++) U.setXY(i, (x0 + (x1 - x0) * U.getX(i)) / 1536, 1 - (y1 - (y1 - y0) * U.getY(i)) / 324); mp.geo(g, 0xffffff, P.matny, PM((x0 + x1) / 2, (y0 + y1) / 2, h)); };
  const obrK = (cx, cy, r, h) => { const g = new THREE.CircleGeometry(r * KX, 40), U = g.attributes.uv; for (let i = 0; i < U.count; i++) U.setXY(i, (cx + (U.getX(i) - 0.5) * 2 * r) / 1536, 1 - (cy - (U.getY(i) - 0.5) * 2 * r) / 324); mp.geo(g, 0xffffff, P.matny, PM(cx, cy, h)); };
  const sklo = (cx, cy, w, hh, h) => sk.geo(new THREE.PlaneGeometry(w * KX, hh * KX), 0, P.chrom, PM(cx, cy, h)), skloK = (cx, cy, r, h) => sk.geo(new THREE.CircleGeometry(r * KX, 40), 0, P.chrom, PM(cx, cy, h));
  const skrutka = (cx, cy, h = 0) => { pval(cx, cy, 0.0042, 0.0036, h, h + 0.0022, 0xb9bcbc, P.kov, 12); pbox(cx, cy, 6.2, 1.1, h + 0.0022, h + 0.0026, 0x2a2c2d, P.kov); };
  const ram = (x0, y0, x1, y1, t, h0, h1, col, pov, r = 0.002) => { const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, w = x1 - x0, hh = y1 - y0; pbox(cx, y0 - t / 2, w + 2 * t, t, h0, h1, col, pov, r); pbox(cx, y1 + t / 2, w + 2 * t, t, h0, h1, col, pov, r); pbox(x0 - t / 2, cy, t, hh, h0, h1, col, pov, r); pbox(x1 + t / 2, cy, t, hh, h0, h1, col, pov, r); };

  // nosný plech panela: päť polí s medzerami, zaoblené rohy, skrinka za ním až k oknu, tienidlo nad prístrojmi
  obr(0, 0, 1536, 324, 0.0005);
  for (const [x0, x1] of [[0, 472], [477, 734], [739, 1112], [1117, 1398], [1403, 1536]]) { pbox((x0 + x1) / 2, 162, x1 - x0, 324, -0.02, 0, PLECH, P.matny, 0.003); for (const x of [x0 + 9, x1 - 9]) for (const y of [8, 316]) skrutka(x, y, 0.0006); }
  q.rb(...bod(768, 162, -0.075), 1.93, 0.41, 0.11, 0.012, 0x222526, P.matny, TH); // skrinka prístrojov
  q.rb(...bod(768, -9, 0.038), 1.96, 0.02, 0.13, 0.008, 0x19191a, P.koza, TH); q.rb(...bod(768, -3, 0.1), 1.96, 0.026, 0.012, 0.005, 0x101011, P.guma, TH); // tienidlo s gumovou hranou
  for (const x of [-11, 1547]) q.rb(...bod(x, 150, 0.03), 0.016, 0.42, 0.1, 0.006, 0x19191a, P.koza, TH);
  q.rb(...bod(768, 333, 0.006), 1.93, 0.018, 0.03, 0.006, HLINIK, P.kov, TH); // spodná hliníková lišta
  // terminál vysielačky: teleso, displej v rámiku, každé tlačidlo zvlášť, madlá
  pbox(237, 112, 424, 208, 0, 0.014, 0x2a2d2f, P.plast, 0.004); obr(30, 12, 444, 212, 0.0142); ram(46, 44, 242, 110, 5, 0.014, 0.019, 0x0d0e0f, P.plast); sklo(144, 77, 196, 66, 0.0175);
  for (let c = 0; c < 8; c++) for (const y of [138, 169]) { pbox(57.5 + c * 26, y + 13.5, 22, 26, 0.014, 0.0185, c < 4 ? (y > 150 && !c ? 0x8a2024 : 0xb96c26) : 0x2f7fbb, P.plast, 0.0012); obr(46 + c * 26, y, 69 + c * 26, y + 27, 0.0187); }
  for (let r = 0; r < 5; r++) { for (let c = 0; c < 3; c++) { pbox(280 + c * 28, 55.5 + r * 27, 23, 22, 0.014, 0.0185, 0x9b9a88, P.plast, 0.0012); obr(268 + c * 28, 44 + r * 27, 292 + c * 28, 67 + r * 27, 0.0187); } for (let c = 0; c < 2; c++) { pbox(380 + c * 28, 55.5 + r * 27, 23, 22, 0.014, 0.0185, r === 1 ? 0x27895f : 0x9b9a88, P.plast, 0.0012); obr(368 + c * 28, 44 + r * 27, 392 + c * 28, 67 + r * 27, 0.0187); } }
  for (const x of [18, 454]) { q.rura([bod(x, 30, 0.004), bod(x, 34, 0.03), bod(x, 116, 0.036), bod(x, 198, 0.03), bod(x, 202, 0.004)], 0.0065, 0x101112, P.plast); for (const y of [30, 202]) pval(x, y, 0.011, 0.009, 0, 0.005, 0x0c0d0e, P.plast, 14); }
  for (const [x, y] of [[36, 18], [438, 18], [36, 206], [438, 206]]) skrutka(x, y, 0.0142);
  // gombík osvetlenia prístrojov, dva malé prístroje v rámikoch
  psus(96, 262, [[0, 0.03], [0.014, 0.03], [0.017, 0.027], [0.018, 0.012], [0.022, 0.008], [0.024, 0.003], [0.024, 0]].reverse(), 0x151617, P.plast); pbox(96, 249, 2.4, 14, 0.03, 0.0308, 0xf0f0ea, P.plast);
  for (const x of [262, 332]) { ram(x, 232, x + 58, 302, 5, 0, 0.012, 0x77797a, P.kov, 0.0015); sklo(x + 29, 254, 58, 44, 0.009); skrutka(x + 4, 296, 0.002); skrutka(x + 54, 296, 0.002); }
  // štyri štvorcové prístroje: vystupujúce puzdro, ciferník zapustený, sklo
  for (const [x, y] of [[494, 36], [618, 36], [494, 190], [618, 190]]) { ram(x, y, x + 104, y + 104, 7, 0, 0.017, 0x0b0c0c, P.plast, 0.0025); sklo(x + 52, y + 52, 104, 104, 0.0125); for (const [a, b] of [[-3, -3], [107, -3], [-3, 107], [107, 107]]) skrutka(x + a, y + b, 0.017); pbox(x + 52, y - 16.5, 102, 15, 0, 0.0022, 0xd0ba34, P.plast); obr(x + 2, y - 24, x + 102, y - 9, 0.0024); }
  // obrazovka: monitor s hrubým rámom, zapustená plocha, tlačidlá po stranách
  { const x0 = 752, y0 = 46, x1 = 1016, y1 = 266; pbox(884, 156, 300, 256, 0, 0.026, 0x1d2022, P.plast, 0.005); obr(x0, y0, x1, y1, 0.0265); ram(x0, y0, x1, y1, 16, 0.026, 0.034, 0x242729, P.plast, 0.003); sklo(884, 156, 264, 220, 0.029);
    for (let i = 0; i < 8; i++) { pbox(762 + i * 35, 277, 18, 7, 0.034, 0.0362, 0x3a3e40, P.guma, 0.0008); pbox(762 + i * 35, 35, 18, 7, 0.034, 0.0362, 0x3a3e40, P.guma, 0.0008); } pval(1008, 277, 0.0028, 0.0028, 0.034, 0.0352, 0x33d17a, P.plast, 10); }
  // vlakový zabezpečovač: skrinka, displej, štyri kontrolky pod sklíčkami
  pbox(1067, 97, 78, 170, 0, 0.02, 0x0e0f10, P.plast, 0.003); obr(1030, 14, 1104, 180, 0.0202); ram(1038, 26, 1096, 66, 3, 0.02, 0.0235, 0x050505, P.plast, 0.001); sklo(1067, 46, 58, 40, 0.0225);
  for (const [x, y] of [[1050, 92], [1084, 92], [1050, 120], [1084, 120]]) { ptor(x, y, 7.4 * KX, 0.0016, 0.0212, CHROM, P.chrom); skloK(x, y, 7, 0.0226); } for (const [x, y] of [[1035, 19], [1099, 19], [1035, 175], [1099, 175]]) skrutka(x, y, 0.02);
  // mikrofón na husom krku
  pbox(1066, 214, 40, 18, 0, 0.014, 0x2a2d2f, P.plast, 0.003); q.rura([bod(1066, 214, 0.012), bod(1066, 220, 0.05), bod(1060, 236, 0.085), bod(1052, 252, 0.1)], 0.004, 0x3a3d3f, P.kov, 8); q.rb(...bod(1047, 262, 0.104), 0.03, 0.045, 0.022, 0.009, 0x101112, P.matny, TH + 0.5);
  // manometre: chrómový krúžok, zapustený ciferník, vypuklé sklo
  for (const [x, y] of [[1196, 88], [1328, 78]]) { pval(x, y, 0.0735, 0.0735, 0, 0.004, 0x131415, P.plast, 40); psus(x, y, [[0.064, 0.004], [0.066, 0.016], [0.071, 0.019], [0.0735, 0.016], [0.0735, 0.004]].reverse(), CHROM, P.chrom, 44); obrK(x, y, 52, 0.0052); skloK(x, y, 53, 0.0155); for (let k = 0; k < 3; k++) { const a = k * 2.094 + 0.5; skrutka(x + Math.cos(a) * 66, y + Math.sin(a) * 66, 0.004); } }
  for (const [x, y, w] of [[1196, 162, 98], [1328, 152, 84], [1332, 262, 44], [1067, 152, 74]]) { pbox(x, y, w + 4, 18, 0.0202 * (x === 1067), 0.0202 * (x === 1067) + 0.0016, 0x0d0e0e, P.plast); obr(x - w / 2 - 2, y - 9, x + w / 2 + 2, y + 9, 0.0202 * (x === 1067) + 0.0018); }
  // displej kilometrov, gombíky, tlačidlá hlavného vypínača
  pbox(1202, 242, 96, 108, 0, 0.016, 0x0f1011, P.plast, 0.003); obr(1156, 190, 1248, 294, 0.0162); ram(1166, 200, 1238, 284, 3, 0.016, 0.0195, 0x060606, P.plast, 0.001); sklo(1202, 242, 72, 84, 0.0185);
  const gomb = (x, y, r, col = 0x141516) => { psus(x, y, [[0, 0.026], [r * 0.72, 0.026], [r * 0.8, 0.023], [r * 0.84, 0.008], [r, 0.005], [r, 0]].reverse(), col, P.plast); pbox(x, y - r / KX * 0.5, 2, r / KX * 0.55, 0.026, 0.0267, 0xf0f0ea, P.plast); pval(x, y, r * 1.25, r * 1.25, 0, 0.0012, 0xc9cccc, P.kov, 28); };
  gomb(1332, 226, 0.019, 0x1c2030); gomb(1458, 46, 0.02); gomb(1478, 226, 0.02);
  for (const [x, y, c] of [[1440, 118, 0x2fc274], [1498, 112, 0xd8343c]]) { psus(x, y, [[0.0265, 0], [0.0265, 0.006], [0.024, 0.009], [0.02, 0.009]], CHROM, P.chrom); pval(x, y, 0.0185, 0.0175, 0.004, 0.013, c, P.plast, 28); obrK(x, y, 14.5, 0.0132); skloK(x, y, 15, 0.0136); }
  for (const [x, y, w] of [[1458, 82, 36], [1436, 152, 52], [1500, 146, 42]]) { pbox(x, y, w, 13, 0, 0.0016, 0xcfc62a, P.plast); obr(x - w / 2, y - 6.5, x + w / 2, y + 6.5, 0.0018); }
  for (const [x, y] of [[1430, 186], [1510, 184], [1428, 268], [1508, 262]]) { pval(x, y, 0.006, 0.006, 0, 0.003, HLINIK, P.kov, 6); pval(x, y, 0.0028, 0.0028, 0.003, 0.02, 0xd8dbdb, P.chrom, 10); psus(x, y, [[0, 0.03], [0.003, 0.0295], [0.0036, 0.02], [0.0028, 0.02]].reverse(), 0xd8dbdb, P.chrom, 10); } // páčkové vypínače
  for (const [x, y] of [[1506, 206], [1500, 244]]) { ptor(x, y, 6.4 * KX, 0.0015, 0.0015, CHROM, P.chrom); psus(x, y, [[0, 0.007], [0.004, 0.0055], [0.0058, 0.002], [0.0058, 0]].reverse(), 0xd9c22a, P.plast, 16); }

  // --- skriňa pultu: lakovaný plech so zaoblenými rohmi, dvierka, vetracie štrbiny, výrez na nohy, opierka nôh
  q.rb(0.36, 2.02, -7.5, 1.9, 0.72, 0.5, 0.02, MOD, P.lak).rb(-0.18, 2.02, -7.22, 0.78, 0.72, 0.36, 0.02, MOD, P.lak).rb(1.13, 2.02, -7.22, 0.36, 0.72, 0.36, 0.02, MOD, P.lak);
  q.box(0.58, 2.02, -7.262, 1.06, 0.7, 0.02, 0x16303c, P.matny); // tmavá stena výrezu
  for (const [x, w] of [[-0.37, 0.34], [0.0, 0.34]]) { q.rb(x, 2.02, -7.038, w, 0.6, 0.012, 0.005, MOD2, P.lak); q.rb(x + w / 2 - 0.04, 2.1, -7.028, 0.016, 0.1, 0.014, 0.005, CHROM, P.chrom); for (let k = 0; k < 7; k++) q.box(x - 0.03, 1.84 + k * 0.022, -7.031, 0.2, 0.008, 0.004, 0x10252e, P.matny); }
  q.rb(1.13, 2.05, -7.038, 0.3, 0.5, 0.012, 0.005, MOD2, P.lak).rb(1.13, 2.25, -7.028, 0.1, 0.016, 0.014, 0.005, CHROM, P.chrom);
  q.box(0.36, 1.695, -7.3, 1.92, 0.07, 0.6, 0x1c1e1f, P.guma); // sokel
  q.rb(0.62, 1.78, -7.18, 0.62, 0.025, 0.36, 0.008, 0x2a2c2d, P.podlaha, 0.42); for (let k = 0; k < 8; k++) q.rb(0.62, 1.795 + Math.sin(0.42) * (k * 0.04 - 0.14) * -1, -7.18 + Math.cos(0.42) * (k * 0.04 - 0.14), 0.58, 0.006, 0.012, 0.003, 0x3a3d3e, P.guma, 0.42); // opierka nôh s rebrami
  // doska pultu: laminát so zaoblenou prednou hranou a hliníkovou lištou, mäkká opierka rúk
  q.rb(0.36, DT, -7.325, 1.92, 0.06, 0.8, 0.014, DOSKA, P.doska); q.rb(0.36, DT - 0.002, -6.925, 1.9, 0.05, 0.05, 0.024, 0x1b1c1d, P.koza); q.box(0.36, DT + 0.024, -6.955, 1.9, 0.0135, 0.012, HLINIK, P.kov);
  for (const x of [-0.585, 1.305]) q.box(x, DT + 0.0005, -7.33, 0.012, 0.064, 0.78, HLINIK, P.kov);
  // oblúkové kryty pák s vrúbkovanou stupnicou a gumovou manžetou
  for (const [x, z] of [[0.207, -7.305], [0.682, -7.296]]) { const g = new THREE.CylinderGeometry(0.09, 0.09, 0.086, 40, 1, false, 0, Math.PI); q.geo(g, 0x1b1d1e, P.liatina, M(x, TP - 0.036, z, 0, 0, Math.PI / 2)); for (const k of [-0.045, 0.045]) { q.geo(new THREE.CylinderGeometry(0.0925, 0.0925, 0.005, 40, 1, false, 0, Math.PI), HLINIK, P.kov, M(x + k, TP - 0.036, z, 0, 0, Math.PI / 2)); q.geo(new THREE.CircleGeometry(0.0925, 40, 0, Math.PI), 0x1b1d1e, P.liatina, M(x + k * 1.06, TP - 0.036, z, 0, k > 0 ? Math.PI / 2 : -Math.PI / 2, 0)); }
    q.box(x, TP + 0.0545, z, 0.014, 0.003, 0.09, 0x050606, P.guma); q.rb(x, TP - 0.001, z, 0.13, 0.006, 0.21, 0.002, 0x202223, P.liatina); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) q.val(x + a * 0.056, z + b * 0.096, TP + 0.002, TP + 0.005, 0.0045, 0.004, 0xb9bcbc, P.kov, 6);
    for (let i = 0; i < 13; i++) { const t = -0.98 + i * 0.163; for (const s of [-1, 1]) q.box(x + s * 0.027, TP - 0.036 + Math.cos(t) * 0.0905, z + Math.sin(t) * 0.0905, i % 3 ? 0.008 : 0.016, 0.0015, 0.003, 0xe8e8e2, P.plast, t); } }
  // drevená tyč bdelosti s dvoma tlačidlami
  q.tyc([0.25, TP + 0.034, -7.082], [0.735, TP + 0.034, -7.09], 0.0145, 0xa97f3e, P.doska, 16); for (const [x, z] of [[0.238, -7.08], [0.745, -7.09]]) { q.rb(x, TP + 0.002, z, 0.085, 0.004, 0.075, 0.0015, HLINIK, P.kov).sus(x, TP, z, [[0.026, 0], [0.026, 0.016], [0.018, 0.022], [0.016, 0.046]], 0x2a2c2d, P.liatina).sus(x, TP, z, [[0.016, 0.046], [0.03, 0.047], [0.032, 0.055], [0.028, 0.062], [0, 0.064]], 0x0c0d0e, P.plast); }
  // hríbik rýchlobrzdy na žltom podklade, zámok riadenia s kľúčom a príveskom
  q.rb(0.05, TP + 0.0015, -7.37, 0.1, 0.003, 0.09, 0.001, 0xe0c020, P.plast).sus(0.05, TP, -7.37, [[0.03, 0.003], [0.03, 0.012], [0.021, 0.016], [0.02, 0.03]], 0x1a1b1c, P.plast).sus(0.05, TP, -7.37, [[0.02, 0.03], [0.04, 0.031], [0.043, 0.038], [0.04, 0.046], [0.028, 0.052], [0, 0.054]], 0xd42a2e, P.plast, 32);
  q.rb(-0.318, TP + 0.0012, -7.36, 0.09, 0.0024, 0.09, 0.001, 0x141516, P.plast).sus(-0.318, TP, -7.36, [[0.018, 0.002], [0.018, 0.008], [0.014, 0.012], [0, 0.012]], CHROM, P.chrom, 20).box(-0.318, TP + 0.02, -7.36, 0.0022, 0.018, 0.016, 0xc9cccc, P.chrom, 0, 0.5).rb(-0.318, TP + 0.034, -7.36, 0.006, 0.02, 0.026, 0.0025, 0x151617, P.plast, 0, 0.5).rb(-0.43, TP + 0.004, -7.41, 0.085, 0.006, 0.04, 0.002, 0xe3a23a, P.plast, 0, 0.3).rura([[-0.325, TP + 0.03, -7.365], [-0.345, TP + 0.012, -7.375], [-0.39, TP + 0.006, -7.395]], 0.0012, 0xc9cccc, P.chrom, 5);
  // tri štítky s dvojicami otočných vypínačov (gombíky ostávajú pôvodné), krúžky okolo veľkých gombíkov
  for (const x of [-0.395, -0.232, -0.068]) { q.rb(x, TP + 0.0012, -7.072, 0.13, 0.0024, 0.088, 0.001, 0x141617, P.plast); for (const k of [-0.032, 0.032]) q.sus(x + k, TP, -7.064, [[0.027, 0.002], [0.027, 0.008], [0.021, 0.011], [0.019, 0.022]], 0xb4b8b8, P.kov, 24); }
  for (const [x, z, k] of [[-0.308, -7.518, 0.82], [-0.219, -7.518, 0.82], [-0.128, -7.518, 0.82], [-0.038, -7.518, 0.82], [-0.414, -7.37, 0.86], [-0.134, -7.366, 0.86], [-0.318, -7.215, 0.86], [-0.226, -7.215, 0.86], [-0.134, -7.212, 0.86], [-0.042, -7.213, 0.86], [0.05, -7.217, 0.86], [0.051, -7.069, 0.86]]) { q.val(x, z, TP, TP + 0.002, 0.052 * k, 0.052 * k, 0x17191a, P.plast, 32).geo(new THREE.TorusGeometry(0.052 * k, 0.0012, 6, 36), 0xdedfdb, P.plast, M(x, TP + 0.002, z, Math.PI / 2)); for (let i = 0; i < 7; i++) { const t = -1.2 + i * 0.4; q.box(x + Math.sin(t) * 0.044 * k, TP + 0.0024, z - Math.cos(t) * 0.044 * k, 0.0016, 0.001, 0.006, 0xf0f0ea, P.plast, -t); } }
  for (const [x, z] of [[-0.555, -7.5], [0.09, -7.53], [-0.555, -6.99], [0.09, -6.99], [0.13, -7.55], [0.78, -7.55], [0.78, -6.99], [0.13, -6.99], [1.27, -7.0], [1.27, -7.55]]) { q.val(x, z, TP, TP + 0.003, 0.0075, 0.0065, 0xb9bcbc, P.kov, 12).box(x, TP + 0.0032, z, 0.011, 0.0006, 0.0016, 0x2a2c2d, P.kov, 0.6); }
  for (const x of [0.11, 0.8]) q.box(x, TP + 0.001, -7.27, 0.004, 0.003, 0.66, 0x8d9294, P.kov);
  // pravá časť: reproduktor s mriežkou, tlačidlá v chrómových objímkach, brzdič a priamočinná brzda z liatiny
  q.rb(0.915, TP + 0.0012, -7.125, 0.214, 0.0024, 0.35, 0.001, 0x191b1c, P.matny).rb(0.905, TP + 0.013, -7.24, 0.17, 0.024, 0.13, 0.006, 0x2b2e2f, P.plast); for (let i = 0; i < 12; i++) q.box(0.905, TP + 0.0255, -7.29 + i * 0.009, 0.145, 0.0012, 0.0035, 0x0b0b0b, P.matny);
  for (const [x, z, c] of [[0.851, -7.09, 0x3a62c4], [0.915, -7.09, 0x2fa67a], [0.979, -7.09, 0x2fa67a], [0.92, -6.99, 0x2fa67a], [0.985, -6.99, 0x2fa67a]]) q.sus(x, TP, z, [[0.025, 0.002], [0.025, 0.01], [0.022, 0.014], [0.018, 0.014]], CHROM, P.chrom, 24).sus(x, TP, z, [[0.017, 0.006], [0.017, 0.017], [0.014, 0.0195], [0, 0.02]], c, P.plast, 20);
  q.rb(0.915, TP + 0.0012, -7.09, 0.2, 0.0024, 0.066, 0.001, 0x141617, P.plast).rb(0.952, TP + 0.0012, -6.99, 0.135, 0.0024, 0.062, 0.001, 0x141617, P.plast);
  q.sus(1.05, TP, -7.42, [[0.118, 0], [0.118, 0.012], [0.1, 0.02], [0.092, 0.05], [0.07, 0.1], [0.055, 0.135], [0.05, 0.15], [0.03, 0.156], [0, 0.156]], 0x7d8484, P.liatina, 36); for (let k = 0; k < 6; k++) { const a = k * 1.047; q.sus(1.05 + Math.cos(a) * 0.105, TP, -7.42 + Math.sin(a) * 0.105, [[0.008, 0.012], [0.008, 0.018], [0, 0.018]], 0x3a3d3e, P.kov, 6); }
  q.tyc([1.05, TP + 0.06, -7.42], [1.27, TP + 0.03, -7.47], 0.02, 0x6d7272, P.liatina, 14).tyc([1.05, TP + 0.09, -7.36], [1.05, TP + 0.09, -7.3], 0.014, 0x8d9292, P.liatina, 12);
  q.val(1.17, -7.05, TP, TP + 0.004, 0.084, 0.084, 0xdedfdb, P.plast, 36).sus(1.17, TP, -7.05, [[0.08, 0.003], [0.08, 0.012], [0.05, 0.02], [0.038, 0.06], [0.036, 0.07], [0.024, 0.078], [0, 0.079]], 0x1d2021, P.liatina, 32).tyc([1.19, TP + 0.06, -7.05], [1.1, TP + 0.066, -7.03], 0.02, 0x8f9495, P.kov, 14).sus(1.085, TP + 0.067, -7.027, [[0, -0.03], [0.018, -0.026], [0.025, -0.012], [0.025, 0.012], [0.018, 0.026], [0, 0.03]], 0xb3402a, P.plast, 18, M(1.085, TP + 0.067, -7.027, 0, 0.22, Math.PI / 2 + 0.07));
  // držiak cestovného poriadku s pružinou a lampičkou na husom krku
  q.rb(0.445, TP + 0.012, -7.225, 0.31, 0.02, 0.196, 0.004, 0x3b3d3d, P.plast, 0.12).rb(0.445, TP + 0.014, -7.118, 0.32, 0.024, 0.012, 0.004, HLINIK, P.kov).rb(0.445, TP + 0.043, -7.3, 0.12, 0.006, 0.03, 0.002, CHROM, P.chrom, 0.12);
  q.rura([[0.29, TP, -7.42], [0.29, TP + 0.1, -7.42], [0.31, TP + 0.17, -7.39], [0.36, TP + 0.2, -7.33]], 0.005, 0x8d9292, P.chrom).sus(0.29, TP, -7.42, [[0.016, 0], [0.016, 0.006], [0.007, 0.012]], 0x1a1b1c, P.plast, 16).rb(0.385, TP + 0.198, -7.305, 0.04, 0.024, 0.07, 0.01, 0x18191a, P.plast, 0.5, -0.7);
  // --- ľavý stolík s telefónom vysielačky, odkladacia polica, hrnček, tabuľka so zošitom
  q.rb(-0.95, 2.0, -7.5, 0.7, 0.74, 0.62, 0.02, 0xa3a9a4, P.lak).rb(-0.95, 2.395, -7.5, 0.73, 0.03, 0.66, 0.01, DOSKA, P.doska).rb(-0.95, 2.02, -7.183, 0.56, 0.58, 0.012, 0.005, 0x959b96, P.lak).rb(-0.72, 2.1, -7.172, 0.016, 0.1, 0.014, 0.005, CHROM, P.chrom).box(-0.95, 1.695, -7.5, 0.72, 0.07, 0.64, 0x1c1e1f, P.guma);
  q.rb(-0.8, 2.432, -7.33, 0.19, 0.045, 0.33, 0.012, 0x121314, P.plast).rb(-0.8, 2.475, -7.33, 0.05, 0.032, 0.22, 0.014, 0x17181a, P.plast); for (const z of [-7.455, -7.205]) q.rb(-0.8, 2.47, z, 0.07, 0.05, 0.075, 0.018, 0x17181a, P.plast);
  { const B = []; for (let i = 0; i <= 90; i++) { const t = i / 90, a = t * 88; B.push([-0.74 + t * 0.13 + Math.cos(a) * 0.011, 2.437 - Math.sin(t * 3.14) * 0.018 + Math.sin(a) * 0.011 + 0.006, -7.17 + t * 0.19]); } q.geo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(B.map((b) => new THREE.Vector3(...b))), 360, 0.0028, 5), 0x0c0d0e, P.guma); }
  q.rb(-1.06, 2.414, -7.4, 0.23, 0.008, 0.31, 0.002, 0xefeadb, P.papier, 0, 0.12).rb(-1.06, 2.42, -7.4, 0.2, 0.006, 0.28, 0.002, 0x2b4d78, P.papier, 0, 0.05);
  q.sus(-1.12, 2.41, -7.1, [[0, 0.004], [0.034, 0.004], [0.038, 0.09], [0.036, 0.092], [0.033, 0.01], [0, 0.01]].reverse(), 0xe9e6dc, P.chrom, 24).geo(new THREE.TorusGeometry(0.024, 0.005, 6, 16, Math.PI), 0xe9e6dc, P.chrom, M(-1.082, 2.455, -7.1, 0, 0, -Math.PI / 2)).val(-1.12, -7.1, 2.42, 2.47, 0.033, 0.035, 0x2a1a10, P.chrom, 20);

  // --- sedadlo rušňovodiča: stĺpik s pružením, sedák a operadlo s bočnicami, opierka hlavy, lakťové opierky
  { const x = 0.62, z = -6.3, L1 = 0x2c4660, L2 = 0x223a52, a = 0.14;
    q.sus(x, F, z, [[0.19, 0], [0.19, 0.012], [0.07, 0.03], [0.055, 0.05], [0.05, 0.2]], 0x2a2c2d, P.liatina, 28).sus(x, F, z, [[0.062, 0.18], [0.062, 0.3], [0.04, 0.3]], 0x151617, P.guma, 20).rb(x, F + 0.33, z, 0.4, 0.05, 0.4, 0.012, 0x232526, P.plast).tyc([x + 0.22, F + 0.32, z - 0.1], [x + 0.27, F + 0.32, z - 0.18], 0.006, 0x151617, P.plast, 8);
    q.rb(x, F + 0.42, z - 0.01, 0.46, 0.11, 0.46, 0.045, L1, P.latka); for (const s of [-1, 1]) q.rb(x + s * 0.215, F + 0.44, z - 0.01, 0.07, 0.11, 0.42, 0.034, L2, P.latka);
    q.rb(x, F + 0.82, z + 0.275, 0.44, 0.64, 0.1, 0.045, L1, P.latka, a); for (const s of [-1, 1]) q.rb(x + s * 0.2, F + 0.8, z + 0.25, 0.07, 0.56, 0.11, 0.034, L2, P.latka, a); q.rb(x, F + 0.8, z + 0.325, 0.47, 0.66, 0.03, 0.014, 0x1c1e1f, P.plast, a);
    q.rb(x, F + 1.22, z + 0.335, 0.26, 0.15, 0.09, 0.04, L2, P.latka, a); for (const s of [-1, 1]) q.tyc([x + s * 0.07, F + 1.08, z + 0.315], [x + s * 0.07, F + 1.17, z + 0.33], 0.006, CHROM, P.chrom, 8);
    for (const s of [-1, 1]) q.rb(x + s * 0.285, F + 0.62, z + 0.03, 0.055, 0.045, 0.32, 0.02, 0x17181a, P.koza).rb(x + s * 0.285, F + 0.6, z + 0.2, 0.03, 0.05, 0.05, 0.01, 0x2a2c2d, P.plast); }

  // --- zvyšok kabíny: podlaha, sokle, tesnenia okien, ofukovanie skla, dvere, strop so svetlami (staré steny ostávajú pod tým)
  { const zf = (y) => 8.0 - (y - 2.62) / 1.28 * 0.92, slucka = (B, r, col, pov) => q.geo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(B.map((b) => new THREE.Vector3(...b)), true, 'catmullrom', 0.08), 80, r, 8, true), col, pov);
    q.box(0, F + 0.004, -6.28, 2.62, 0.008, 2.0, 0x4a4640, P.podlaha); for (const z of [-7.27, -5.3]) q.box(0, F + 0.01, z, 2.6, 0.006, 0.04, HLINIK, P.kov); q.rb(0.62, F + 0.012, -6.62, 0.7, 0.012, 0.5, 0.004, 0x222324, P.guma); for (let k = 0; k < 11; k++) q.box(0.62, F + 0.019, -6.84 + k * 0.044, 0.64, 0.004, 0.016, 0x2f3132, P.guma); // rohož pod nohami
    for (const s of [-1, 1]) {
      q.box(s * 1.355, F + 0.06, -6.28, 0.014, 0.12, 2.0, 0x2a2c2d, P.guma); // sokel
      // tesnenie čelného skla a bočného okna, lišta pod oknom
      const y0 = 2.7, y1 = 3.85, a = 0.07, b = 1.045, c = (x, y, o = 0.052) => [s * x, y, -zf(y) + o]; slucka([c(a, y0), c((a + b) / 2, y0), c(b, y0), c(b, (y0 + y1) / 2), c(b, y1), c((a + b) / 2, y1), c(a, y1), c(a, (y0 + y1) / 2)], 0.017, 0x0c0c0c, P.guma);
      slucka([[s * 1.338, 2.68, -6.91], [s * 1.338, 2.68, -6.62], [s * 1.338, 2.68, -6.33], [s * 1.338, 3.06, -6.33], [s * 1.338, 3.44, -6.33], [s * 1.338, 3.44, -6.62], [s * 1.338, 3.44, -6.91], [s * 1.338, 3.06, -6.91]], 0.016, 0x0c0c0c, P.guma);
      // dvere: lišty, kľučka s rozetou, okopový plech, vetracia mriežka
      q.rb(s * 1.33, 1.86, -6.62, 0.006, 0.3, 0.7, 0.002, HLINIK, P.kov); for (let i = 0; i < 6; i++) for (let j = 0; j < 14; j++) q.box(s * 1.326, 1.74 + i * 0.045, -6.93 + j * 0.048, 0.003, 0.012, 0.022, 0x8d9292, P.kov, 0, 0, ((i + j) % 2 ? 0.7 : -0.7));
      q.rb(s * 1.325, 2.28, -6.38, 0.012, 0.16, 0.05, 0.004, 0x2a2c2d, P.plast).rura([[s * 1.32, 2.3, -6.38], [s * 1.285, 2.3, -6.385], [s * 1.28, 2.3, -6.42], [s * 1.28, 2.3, -6.52]], 0.0085, CHROM, P.chrom).rb(s * 1.325, 2.2, -6.38, 0.008, 0.03, 0.018, 0.003, CHROM, P.chrom);
      q.rb(s * 1.3, 2.615, -6.62, 0.09, 0.045, 0.66, 0.02, 0x1b1c1d, P.koza); // lakťová opierka pod oknom
      // slnečná roleta v hliníkovej kazete
      q.rb(s * 0.56, 3.86, -6.99, 0.86, 0.05, 0.05, 0.012, HLINIK, P.kov).box(s * 0.56, 3.78, -7.06, 0.8, 0.13, 0.003, 0x26302c, P.latka, 0.72).rb(s * 0.56, 3.715, -7.115, 0.82, 0.012, 0.014, 0.004, HLINIK, P.kov);
    }
    // parapet pod čelným sklom: matný kryt s ofukovaním, stredový stĺpik s gumou
    q.rb(0, 2.69, -7.87, 2.28, 0.02, 0.16, 0.006, 0x1a1b1c, P.koza, -0.1); for (const s of [-1, 1]) for (let k = 0; k < 14; k++) q.box(s * (0.14 + k * 0.062), 2.702, -7.9, 0.045, 0.003, 0.012, 0x050505, P.matny, -0.1);
    // strop: panely so škárami, dve svietidlá s mliečnym krytom, mriežka vetrania, lišta s káblami
    for (const [x, w] of [[-0.66, 1.28], [0.66, 1.28]]) q.rb(x, 3.915, -6.1, w, 0.012, 1.62, 0.004, 0xd6d8d2, P.lak); for (const x of [-1.27, -0.02, 1.27]) for (const z of [-6.86, -6.1, -5.34]) q.val(x * 0.96, z, 3.905, 3.909, 0.006, 0.006, 0xb9bcbc, P.kov, 10);
    for (const x of [-0.55, 0.55]) { q.sus(x, 3.909, -6.25, [[0.105, 0], [0.105, -0.012], [0.095, -0.018], [0.09, -0.018]], CHROM, P.chrom, 36, M(x, 3.909, -6.25)).sus(x, 3.909, -6.25, [[0.09, -0.016], [0.07, -0.03], [0.035, -0.038], [0, -0.04]], 0xf4efdf, P.plast, 30, M(x, 3.909, -6.25)); }
    q.rb(0, 3.9, -5.6, 0.5, 0.012, 0.16, 0.004, 0x9a9f9c, P.lak); for (let k = 0; k < 9; k++) q.box(0, 3.892, -5.665 + k * 0.016, 0.44, 0.003, 0.007, 0x1a1b1c, P.matny);
    q.rb(0, 3.88, -6.95, 2.2, 0.05, 0.07, 0.015, 0xc2c5bf, P.lak);
  }

  // --- štítky s popismi ovládačov na doske pultu (jeden obrázok)
  const sc = document.createElement('canvas'); sc.width = 1024; sc.height = 512; const sg = sc.getContext('2d'); sg.fillStyle = '#141617'; sg.fillRect(0, 0, 1024, 512); sg.textAlign = 'center'; sg.textBaseline = 'middle'; const st3 = new Sklad(); let sn = 0;
  const stitok = (t, x, z, w = 0.075, d = 0.016, y = TP + 0.0028, col = '#141617', fg = '#eeeee6') => { const cx = (sn % 6) * 170 + 2, cy = Math.floor(sn / 6) * 40 + 2; sn++; sg.fillStyle = col; sg.fillRect(cx, cy, 166, 36); sg.strokeStyle = fg; sg.lineWidth = 2; sg.strokeRect(cx + 2, cy + 2, 162, 32); sg.fillStyle = fg; let f = 21; do { sg.font = `700 ${f}px Arial`; } while (sg.measureText(t).width > 150 && --f > 9); sg.fillText(t, cx + 83, cy + 19);
    const g = new THREE.PlaneGeometry(w, d), U = g.attributes.uv; for (let i = 0; i < U.count; i++) U.setXY(i, (cx + 166 * U.getX(i)) / 1024, 1 - (cy + 36 - 36 * U.getY(i)) / 512); st3.geo(g, 0xffffff, P.plast, M(x, y, z, -Math.PI / 2)); };
  [['SVETLÁ', -0.308], ['STIERAČE', -0.219], ['KABÍNA', -0.128], ['KÚRENIE', -0.038]].forEach(([t, x]) => stitok(t, x, -7.462, 0.07));
  [['ZBERAČ', -0.414, -7.37], ['KOMPRESOR', -0.134, -7.366], ['KÚRENIE VLAKU', -0.318, -7.215], ['VENTILÁTORY', -0.226, -7.215], ['SVETLO VLAKU', -0.134, -7.212], ['VETRANIE', -0.042, -7.213], ['OHREV SKLA', 0.05, -7.217], ['RADENIE', 0.051, -7.069]].forEach(([t, x, z]) => stitok(t, x, z + 0.058, 0.078));
  [['PIESOK', -0.427], ['OSTREK', -0.363], ['ZRKADLÁ', -0.264], ['NOHY', -0.2], ['REPRO', -0.1], ['BUDÍK', -0.036]].forEach(([t, x]) => stitok(t, x, -7.103, 0.056, 0.012));
  stitok('RIADENIE', -0.318, -7.306, 0.07); stitok('RÝCHLOBRZDA', 0.05, -7.318, 0.09, 0.016, TP + 0.0034, '#e0c020', '#141617'); stitok('HÚKAČKA', 0.851, -7.058, 0.058, 0.011); stitok('VYSIELAČKA', 0.915, -7.058, 0.058, 0.011); stitok('MAPA', 0.979, -7.058, 0.058, 0.011); stitok('POHĽAD', 0.92, -6.961, 0.058, 0.011); stitok('VSTAŤ', 0.985, -6.961, 0.058, 0.011);
  stitok('BDELOSŤ', 0.238, -7.032, 0.07, 0.013); stitok('BDELOSŤ', 0.745, -7.042, 0.07, 0.013); stitok('JAZDA – BRZDA', 0.207, -7.185, 0.1, 0.016); stitok('SMER', 0.682, -7.176, 0.07, 0.016); stitok('BRZDIČ DAKO', 1.05, -7.285, 0.09, 0.016); stitok('PRIAMOČINNÁ BRZDA', 1.165, -6.952, 0.15, 0.018);
  const stT = new THREE.CanvasTexture(sc); stT.colorSpace = THREE.SRGBColorSpace; stT.anisotropy = 8;

  // --- materiály a siete
  const mat = povrch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0, side: THREE.DoubleSide }));
  const matO = new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: 0.2, roughness: 0.55, metalness: 0 });
  const matS = new THREE.MeshStandardMaterial({ map: stT, roughness: 0.5, metalness: 0 });
  const matG = new THREE.MeshStandardMaterial({ color: 0x000000, roughness: 0.14, metalness: 0, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, envMapIntensity: 1.6 });
  const G = new THREE.Group(); G.name = 'ultra350'; const siet = (s, m, uv, tien = true) => { const o = new THREE.Mesh(s.build(uv), m); o.castShadow = tien; o.receiveShadow = true; G.add(o); return o; };
  siet(q, mat, false); siet(mp, matO, true, false); siet(st3, matS, true, false); const sm = siet(sk, matG, false, false); sm.renderOrder = 4; sm.receiveShadow = false;
  const G2 = G.clone(); st.add(G); st2.add(G2);
  cab.ultra = { G, G2, matO, mat, trojuholniky: (q.p.length + mp.p.length + st3.p.length + sk.p.length) / 9 };
  spat.push(() => { st.remove(G); st2.remove(G2); for (const o of G.children) o.geometry.dispose(); for (const m of [mat, matO, matS, matG]) m.dispose(); stT.dispose(); delete cab.ultra; });
  return () => { for (const f of spat.reverse()) f(); };
}
