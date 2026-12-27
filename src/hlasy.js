// Hlas každého radu: čísla pre syntézu v src/sound.js, žiadne nahrávky. Naftové motory podľa počtu valcov, elektrické podľa spôsobu regulácie.
// trak: jazdné motory s ozubením (odporová regulácia, dc), pulz (tyristorové meniče, stály bzukot), menic (striedavé motory, tón stúpa po stupňoch)
// m = tóny ozubenia [Hz pri státí, Hz na km/h, sila], hum = transformátor alebo pomocný menič [Hz, Hz, sila], vent = ventilátory [Hz, sila, Hz lopatiek], stup = počet počuteľných stupňov kontroléra, huk = tóny húkačky, komp = otáčky kompresora
// valce = zážihov na otáčku, dol = dunenie [Hz, prírastok], klop = drsnosť, turbo = [sila, Hz od, Hz prírastok]
const ZAKLAD = { trak: 'dc', m: [70, 7.2, 1], hum: [100, 300, 1], vent: [620, 1, 196], stup: 0, huk: [370, 372.5, 440], komp: 47, valce: 6, dol: [170, 330], klop: 1, turbo: [1, 1100, 2100] };
const PULZ = { trak: 'pulz', m: [60, 6.4, 0.7], hum: [100, 300, 1.2], vent: [760, 0.9, 232], huk: [370, 374, 466], komp: 52 };
const JEDN = { trak: 'menic', m: [80, 9.5, 0.55], vent: [980, 0.45, 288], komp: 71, huk: [370, 660] };
const HLAS = {
  350: {},
  363: PULZ, 362: { ...PULZ, m: [60, 5.7, 0.7] }, 163: { ...PULZ, hum: [33.3, 100, 1.1], vent: [690, 1, 214] }, 162: { ...PULZ, m: [60, 5.7, 0.7], hum: [33.3, 100, 1.1], vent: [690, 1, 214] }, 263: { ...PULZ, hum: [100, 200, 1.7], vent: [820, 0.85, 247] }, 361: { ...PULZ, hum: [100, 400, 0.8], vent: [880, 0.7, 262], huk: [370, 660] },
  110: { m: [52, 9.6, 1.4], hum: [90, 180, 0.4], vent: [520, 1.2, 168], stup: 26, huk: [370, 440], komp: 40 }, 210: { ...PULZ, m: [54, 9.4, 1], hum: [100, 200, 1.6], vent: [600, 1.15, 188], huk: [370, 466], komp: 44 },
  130: { m: [48, 8.6, 1.5], hum: [92, 184, 0.5], vent: [470, 1.35, 158], stup: 34, huk: [311, 370, 372], komp: 38 }, 131: { m: [48, 8.6, 1.5], hum: [92, 184, 0.5], vent: [470, 1.35, 158], stup: 34, huk: [311, 370, 372], komp: 38 },
  181: { m: [42, 10.2, 1.8], hum: [84, 168, 0.4], vent: [420, 1.25, 142], stup: 30, huk: [415, 418, 622], komp: 34 }, 183: { m: [42, 10.2, 1.8], hum: [84, 168, 0.4], vent: [420, 1.25, 142], stup: 30, huk: [415, 418, 622], komp: 34 },
  230: { m: [55, 8.5, 1.3], hum: [100, 200, 2], vent: [540, 1.1, 176], stup: 32, huk: [370, 440], komp: 43 },
  240: { m: [55, 7.8, 1.2], hum: [100, 200, 1.9], vent: [560, 1.1, 181], stup: 32, huk: [370, 466], komp: 43 },
  460: { m: [55, 8.8, 1.5], hum: [92, 184, 0.35], vent: [520, 1.1, 176], stup: 20, huk: [370, 440], komp: 41 },
  381: { trak: 'menic', m: [90, 6.1, 0.45], hum: [100, 500, 0.65], vent: [980, 0.62, 290], huk: [370, 660], komp: 76 },
  383: { trak: 'menic', m: [90, 6.1, 0.4], hum: [100, 600, 0.6], vent: [1050, 0.6, 310], huk: [370, 660], komp: 78 },
  671: { ...JEDN, m: [80, 9.5, 0.65] }, 660: JEDN, 561: { ...JEDN, vent: [1120, 0.4, 330], huk: [370, 370.8, 660] },
  754: { valce: 6, dol: [150, 300], klop: 1.05, turbo: [1.3, 1200, 2500], huk: [370, 440] }, 750: { valce: 6, dol: [150, 300], klop: 1.05, turbo: [1.3, 1200, 2500], huk: [330, 332, 440] }, 757: { valce: 6, dol: [120, 260], klop: 0.7, turbo: [2.1, 1900, 3300], huk: [370, 660], komp: 58 }, 756: { valce: 6, dol: [115, 250], klop: 0.7, turbo: [2.1, 1900, 3300], huk: [370, 660], komp: 58 }, 735: { valce: 6, dol: [105, 230], klop: 0.7, turbo: [2.1, 1900, 3300], huk: [370, 660], komp: 58 }, 736: { valce: 6, dol: [130, 280], klop: 0.7, turbo: [2.1, 1900, 3300], huk: [370, 660], komp: 58 },
  749: { valce: 3, dol: [95, 210], klop: 1.7, turbo: [0.8, 900, 1700], huk: [349, 440], komp: 36 }, 751: { valce: 3, dol: [95, 210], klop: 1.7, turbo: [0.8, 900, 1700], huk: [349, 440], komp: 36 }, 752: { valce: 3, dol: [95, 210], klop: 1.7, turbo: [0.8, 900, 1700], huk: [349, 440], komp: 36 }, 721: { valce: 3, dol: [100, 190], klop: 1.9, turbo: [0.35, 800, 1300], huk: [392, 395], komp: 33 }, 771: { valce: 3, dol: [62, 140], klop: 2.2, turbo: [0.5, 700, 1250], huk: [330, 415], komp: 30 }, 720: { valce: 3, dol: [98, 188], klop: 1.9, turbo: [0.35, 800, 1300], huk: [392, 395], komp: 33 }, 770: { valce: 3, dol: [62, 140], klop: 2.2, turbo: [0.5, 700, 1250], huk: [330, 415], komp: 30 }, 781: { valce: 12, dol: [80, 175], klop: 2.0, turbo: [1.0, 1000, 2100], huk: [311, 370], komp: 32 }, 742: { valce: 3, dol: [130, 290], klop: 1.35, turbo: [1.1, 1300, 2300], huk: [370, 440], komp: 41 },
  810: { valce: 6, dol: [180, 360], klop: 1.35, turbo: [0.25, 1500, 2300], m: [66, 13, 0.8], huk: [440, 554], komp: 54 }, 811: { valce: 6, dol: [210, 400], klop: 1.0, turbo: [0.7, 1800, 2700], m: [64, 13, 0.75], huk: [440, 554], komp: 58 }, 813: { valce: 6, dol: [240, 470], klop: 0.85, turbo: [1.0, 2000, 2900], m: [70, 14, 0.45], huk: [370, 466], komp: 66 }, 812: { valce: 3, dol: [260, 520], klop: 0.9, turbo: [0.9, 2100, 3000], m: [70, 14, 0.5], huk: [440, 554], komp: 66 }, 840: { valce: 6, dol: [230, 380], klop: 0.6, turbo: [1.2, 2400, 2600], huk: [370, 660], komp: 72 },
  861: { valce: 6, dol: [190, 350], klop: 0.75, turbo: [1.0, 1900, 2700], huk: [370, 466, 660], komp: 70 },
  '69muv': { valce: 4, dol: [300, 560], klop: 1.5, turbo: [0, 0, 0], m: [70, 18, 0.6], huk: [494, 498], komp: 60 }, '69muvr': { valce: 4, dol: [300, 560], klop: 1.5, turbo: [0, 0, 0], m: [70, 18, 0.6], huk: [494, 498], komp: 60 },
};
export const hlas = (id) => ({ ...ZAKLAD, ...HLAS[id] });
/** tón meniča pri rýchlosti v km/h: pri rozbehu niekoľkokrát vystúpi a preradí nadol */
export function menicTon(v) { const S = [[0, 6, 380, 620], [6, 14, 440, 860], [14, 28, 520, 1010], [28, 55, 590, 1080], [55, 300, 640, 1900]]; const [a, b, f, g] = S.find((q) => v < q[1]) || S[4]; return f + (g - f) * (v - a) / (b - a); }
/** tyristorový menič: pri rozbehu 33 Hz, potom 100 a 300 Hz */
export const pulzTon = (v) => (v < 4 ? 33.3 : v < 14 ? 100 : 300);
