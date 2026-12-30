// Pozemky pre vlastné depá (assets/pozemky.json): zvieratá, zaparkované autá ani ľudia tam nemajú stáť, hráč si tam postaví depo.
import { POZEMKY } from './depo-pravidla.js';

let kluc = null, P = [];
/** je miesto s polomerom r na pozemku (alebo tesne pri ňom)? */
export function naPozemku(net, x, z, r = 0) {
  if (kluc !== net.raw) { kluc = net.raw; P = POZEMKY.map((p) => [net.X(p.lo), net.Z(p.la), Math.hypot(p.w, p.h) / 2 + 2]); }
  for (const [X, Z, R] of P) if (Math.abs(x - X) < R + r && Math.abs(z - Z) < R + r && Math.hypot(x - X, z - Z) < R + r) return true;
  return false;
}
