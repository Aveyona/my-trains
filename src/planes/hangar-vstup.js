// Hangár ako samostatný súbor assets/planes-hangar.js: načíta sa až pri otvorení hangára alebo pri lete s vlastným rogalom (src/planes/vstup.js). Three.js berie od enginu.
import { Hangar } from './hangar.js';
import { RogaloLet } from './rogalo3d.js';
window.MYPL_HANGAR = { Hangar, RogaloLet };
