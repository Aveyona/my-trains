// Pracovné oblečenie a pomôcky ľudí na železnici, v depe, na stavbe a v sklade. Samotný odev kreslí src/modely/vagony/ludia.js podľa nastavenia prac, ciapka a prilba, tu je len to, čo sa k postave pridáva.
import * as THREE from 'three';

/** pracovná bunda s reflexnými pásmi a prilba farby c (bez farby bez prilby); navyse(b) = ďalšia výbava na tele */
export const odev = (c, navyse, viac) => Object.assign((b) => navyse && navyse(b), { o: { prac: 1, ...viac, ...(c ? { ciapka: c, prilba: 1 } : {}) } });
/** montérky do depa: bez reflexných pásov, s prilbou farby c; vesta = farba reflexnej vesty */
export const monterky = (c, navyse, vesta) => odev(c, navyse, { prac: 2, vesta });
/** spojí viac kusov výbavy aj s ich oblečením */
export const spolu = (...f) => { const L = f.filter(Boolean); return Object.assign((b) => L.forEach((q) => q(b)), { o: Object.assign({}, ...L.map((q) => q.o)) }); };
/** zváračská kukla: oblý štít pred tvárou s tmavým sklom */
export const kukla = (b) => { b.geo(new THREE.CylinderGeometry(0.118, 0.092, 0.27, 12, 1, true, Math.PI - 1.25, 2.5), 0x24272a, new THREE.Matrix4().setPosition(0, 1.62, -0.012)).box(0, 1.668, -0.128, 0.1, 0.05, 0.012, 0x0f2a1c); for (const s of [-1, 1]) b.rod([s * 0.1, 1.7, -0.02], [s * 0.118, 1.7, -0.02], 0.022, 0x3a3d40, 10); };
/** pero v pravej ruke, dosky s papierom na ľavej */
export const papier = Object.assign((b) => b.rod([-0.012, -0.5, -0.1], [-0.012, -0.63, -0.075], 0.006, 0x1f3f8a, 6), { lava: (b) => { const A = 0.95, c = Math.cos(A), s = Math.sin(A), P = (u, n) => [0.03, -0.585 - u * c - n * -s, -0.075 - u * s - n * c], d = (u, n, w, l, h, f) => b.box(...P(u, n), w, l, h, f, 0, A); d(0.02, 0.012, 0.215, 0.3, 0.008, 0x6b4a2c); d(0.03, 0.018, 0.19, 0.26, 0.005, 0xf4f4ee); d(-0.115, 0.024, 0.075, 0.022, 0.014, 0xaeb4b8); for (let i = 0; i < 5; i++) d(-0.05 + i * 0.036, 0.0215, 0.14, 0.004, 0.002, 0x6d7478); } });
/** metla opretá o pravú dlaň, nejde cez predlaktie */
export const metla = (b) => { b.rod([0, -0.14, -0.19], [0, -1.36, 0.15], 0.014, 0xb58a55, 7).box(0, -1.38, 0.155, 0.42, 0.06, 0.07, 0x7a3a1c).box(0, -1.43, 0.17, 0.4, 0.07, 0.055, 0x2a2a2c); };
/** ručná vysielačka s anténou a svietiacim displejom, drží sa ako metla (riadiaci letiska, mechanik, posunovač) */
export const vysielacka = (b) => { b.box(0, -0.6, -0.1, 0.05, 0.12, 0.03, 0x1c1e22).box(0, -0.585, -0.117, 0.03, 0.03, 0.004, 0x8fd46a).rod([0.015, -0.54, -0.1], [0.015, -0.42, -0.1], 0.005, 0x111214, 5); };
/** pilotná kombinéza: jeden kus jednej farby so zipsom, menovkou a nášivkou, bez prilby a reflexných pásov */
export const kombineza = (farba = 0x56684a, navyse) => Object.assign((b) => navyse && navyse(b), { o: { prac: 2, komb: 1, hore: farba, dole: farba } });
