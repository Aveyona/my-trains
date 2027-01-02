// Úroveň podrobnosti modelov vozidiel: podrobné diely (úroveň 2) sa stavajú len na počítači, telefón a tablet dostanú pôvodný model.
// Hra môže úroveň prepísať cez nastavPodrobnost() (napríklad podľa kvality grafiky); bez toho rozhoduje hlavné ovládanie prstom.
import * as THREE from 'three';
let VOLBA = null;
/** true = stavať podrobné diely navyše */
export const jePodrobne = () => (VOLBA !== null ? VOLBA : !(typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches));
/** prepíše rozhodnutie: true, false alebo null = podľa zariadenia */
export const nastavPodrobnost = (v) => { VOLBA = v === null || v === undefined ? null : !!v; };
/** Diely viditeľné len zblízka: sieť zabalená do THREE.LOD, od vzdialenosti dialka v metroch sa nekreslí vôbec. */
export function lenZblizka(mesh, dialka = 90) { const l = new THREE.LOD(); l.addLevel(mesh, 0); l.addLevel(new THREE.Object3D(), dialka); return l; }
/** hadica alebo kábel s prevesom medzi dvoma bodmi */
export function hadica(B, a, e, preves, r, col, n = 8) { let p = a; for (let i = 1; i <= n; i++) { const t = i / n, q = [a[0] + (e[0] - a[0]) * t, a[1] + (e[1] - a[1]) * t - Math.sin(t * Math.PI) * preves, a[2] + (e[2] - a[2]) * t]; B.rod(p, q, r, col, 5); p = q; } return B; }
/** vinutá pružina so zvislou osou: stred x, z, výška y0 až y1, polomer R, počet závitov, hrúbka drôtu r */
export function pruzina(B, x, z, y0, y1, R, zavity, r, col, n = 9) { let p = null; for (let i = 0; i <= zavity * n; i++) { const a = i / n * Math.PI * 2, q = [x + Math.cos(a) * R, y0 + (y1 - y0) * i / (zavity * n), z + Math.sin(a) * R]; if (p) B.rod(p, q, r, col, 5); p = q; } return B; }
/** veniec skrutiek v rovine kolmej na os x: stred [x, y, z], polomer R, n kusov, hlava vyčnieva o d v smere s */
export function veniec(B, [x, y, z], s, R, n, r, d, col) { for (let i = 0; i < n; i++) { const a = (i + 0.5) / n * Math.PI * 2; B.rod([x, y + Math.cos(a) * R, z + Math.sin(a) * R], [x + s * d, y + Math.cos(a) * R, z + Math.sin(a) * R], r, col, 6); } return B; }
