// Plavba výletnej lode po Liptovskej Mare: trasa okolo jazera a poloha lode zo spoločného času servera. Všetci hráči ju preto vidia na tom istom mieste a nič sa o nej neposiela.
// Okruh trvá hodinu ako skutočná vyhliadková plavba, z móla pri hrádzi loď odchádza každú celú hodinu, vo dne aj v noci, po celý rok.
// Trasu voči brehu a hrádzi kontroluje tools/skusky/lod-trasa.mjs, po každej zmene bodov ho treba spustiť.
export const REF = [19.4839, 49.0970], KX = 72950, KY = 111200; // vzťažný bod a metre na stupeň, rovnaké ako v src/modely/stavby/mara.js
export const HLADINA = 562; // m n. m., 3,3 m pod korunou hrádze
export const KOLO = 3600;
/** body trasy [východ, sever] v metroch; prvý je mólo pri hrádzi pod Havránkom, bod B mólo pri kempe Liptovský Trnovec */
const B = 24, BODY = [[184, 655], [134, 623], [118, 585], [150, 520], [330, 320], [450, 20], [640, -300], [1050, -400], [1700, -250], [2600, -220], [3500, -370], [4300, -690], [4800, -850], [5300, -960], [6200, -1000], [6680, -680], [6620, -180], [5900, 100], [5300, 520], [4850, 820], [4660, 1000], [4640, 1130], [4633, 1220], [4597, 1277], [4533, 1287], [4470, 1287], [4200, 1270], [3800, 1270], [3050, 1720], [2600, 2350], [2200, 3000], [1850, 2900], [1550, 2200], [1200, 1550], [780, 1010], [430, 790], [268, 709]];
const ZRY = 0.05, K = 40; // zrýchlenie lode m/s², dielikov na úsek
/** státie v sekundách */
const STOJI = [180, 120];

const cr = (u, j) => { const n = BODY.length, i = Math.floor(u) % n, f = u - Math.floor(u), [a, b, c, d] = [-1, 0, 1, 2].map((k) => BODY[(i + k + n) % n][j]); return b + 0.5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a))); };
const P = [], S = [0]; for (let i = 0; i <= BODY.length * K; i++) { P.push([cr(i / K, 0), cr(i / K, 1)]); if (i) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); }
export const DLZKA = S[S.length - 1], S_B = S[B * K];
/** miesto na trase v metroch od móla pri hrádzi: [východ, sever] */
export const bod = (s) => { s = ((s % DLZKA) + DLZKA) % DLZKA; let a = 0, b = S.length - 1; while (b - a > 1) { const c = (a + b) >> 1; if (S[c] <= s) a = c; else b = c; } const f = (s - S[a]) / (S[b] - S[a]); return [P[a][0] + (P[b][0] - P[a][0]) * f, P[a][1] + (P[b][1] - P[a][1]) * f]; };
/** natočenie v hre (0 = sever, kladné doľava) */
export const smer = (s) => { const a = bod(s - 5), b = bod(s + 5); return Math.atan2(-(b[0] - a[0]), b[1] - a[1]); };

const JAZDA = KOLO - STOJI[0] - STOJI[1];
/** cestovná rýchlosť m/s, vychádza z dĺžky trasy a hodiny na okruh */
export const V = ZRY * (JAZDA - Math.sqrt(JAZDA * JAZDA - 8 * DLZKA / ZRY)) / 4;
const cas1 = S_B / V + V / ZRY;
/** úsek d metrov: [prejdené, rýchlosť] po t sekundách */
const usek = (d, t) => { const r = V / ZRY, T = d / V + r; if (t < r) return [ZRY * t * t / 2, ZRY * t]; if (t > T - r) return [d - ZRY * (T - t) ** 2 / 2, ZRY * (T - t)]; return [V * (t - r / 2), V]; };
export const MOLA = [{ n: 'Hrádza a Havránok', s: 0 }, { n: 'Liptovský Trnovec', s: S_B }];
/** t = spoločný čas v sekundách; vráti { s, v, mol = mólo, pri ktorom stojí, alebo −1, zost = sekúnd do odchodu alebo do príchodu, dalej = najbližšie mólo } */
export function plavba(t) {
  const u = ((t % KOLO) + KOLO) % KOLO, c2 = cas1 + STOJI[1], k2 = KOLO - STOJI[0];
  if (u < cas1) { const [s, v] = usek(S_B, u); return { s, v, mol: -1, zost: cas1 - u, dalej: 1 }; } if (u < c2) return { s: S_B, v: 0, mol: 1, zost: c2 - u, dalej: 1 };
  if (u < k2) { const [s, v] = usek(DLZKA - S_B, u - c2); return { s: S_B + s, v, mol: -1, zost: k2 - u, dalej: 0 }; } return { s: 0, v: 0, mol: 0, zost: KOLO - u, dalej: 0 };
}
/** o koľko sekúnd bude loď stáť pri móle i (0 = už stojí) */
export const kedy = (t, i) => { const u = ((t % KOLO) + KOLO) % KOLO, od = i ? cas1 : KOLO - STOJI[0]; return u >= od && u < od + STOJI[i] ? 0 : (od - u + KOLO) % KOLO; };
/** bod lode v jej súradniciach [x vpravo, z dozadu] → svet, a = natočenie */
export const naSvet = (T, x, z) => { const s = Math.sin(T.a), k = Math.cos(T.a); return [T.x + x * k + z * s, T.z - x * s + z * k]; };
export const doLode = (T, X, Z) => { const s = Math.sin(T.a), k = Math.cos(T.a), dx = X - T.x, dz = Z - T.z; return [dx * k - dz * s, dx * s + dz * k]; };
