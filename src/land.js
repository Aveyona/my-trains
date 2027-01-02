// Krajina podľa mapy, generovaná počas jazdy: terén po štvorcoch 200 m, lesy, domy, cestné mosty a vzdialené hory.
import { TIEN, TIEN_OBL } from './oblaky.js';
import { kamene3d, lavice3d } from './prud.js';
import { travertin, naTravertine } from './travertin.js';
import { vlastnyDom } from './modely/domy.js';
import { ZO, DRUH, budova, rozumna, mriezka, objekt, predpis, ploty, plotyV, stromyV, PLOT } from './okraj.js';
import { stenaPri } from './steny.js';
import { odBudovy, vnutri } from './world.js';
import { polia } from './parcely.js';
import * as THREE from 'three';
import { Tiles, pathOf } from './tiles.js';
import { paint, fields, setMiesto, uholPola, pasy, CROPS, ROADS, sirka, kamenVzor } from './paint.js';
import { lampy, lampyNoc, svieti } from './svetla.js';
import { HMLA } from './hmla.js';
import { POC, SNEH, MOKRO, mokro } from './rocne.js';
import { SVET } from './dym.js';
import { druhStromu } from './pred-stanicou.js';
import { kraj, jePole } from './kraj.js';
import { VR } from './upravy.js';
import { Mosty, krytieMosta } from './mosty.js';
import { vjazdy } from './brany.js';
import { domyBezRezov, tvarStrechy } from './strechy.js';
import { portaly, nadKlenbu, vyrezy, strop, vKlenbe, VYREZ, REZOV } from './tunel.js';
import { doStratena, useky, zarez, zarezPodjazdy, najazdyPriecesti, zarezPriecesti } from './zarez.js';
import { postupne } from './postupne.js';
import { obrys, dlazdice, dotravni, strom, cistePole, lesNaSivom, overeneLesy, ZP, ZD } from './polia.js';
import { drevina, ZL } from './les.js';
import { porast, nizsie, doDialky, ZK, KOSO, HOLO, RIEDKA } from './kosodrevina.js';
import { Vysielace } from './vysielace.js';
import { Kostoly } from './kostoly.js';
import { vHrade, oznacHrad, SVETLO_HRADU } from './hrady-noc.js';
import { vystrazne, svetlaKomina, VYSOKY } from './vystrazne.js';
import { Priemysel } from './priemysel.js';
import { ihriska, zaznam, naIhrisku, postavIhriska, stvorceIhrisk } from './ihriska.js';
import { Baliky } from './baliky.js';
import { JEM, jemny, JEMNE, JEMNA_ZEM, DOM_OKNA, DOM_RELIEF, DOM_SKLO, DOM_PREMENNE } from './jemne.js';
import { MEADOW, rng, hash2, GROUND_Y } from './nature.js';
import { ZA } from './arealy-povrch.js';
import { ZVONY } from './zvony.js';
import { Mriezka } from './mriezka.js';
import { vody, dno, siet, vodaPole, hladina, kvalitaVody, Odraz, odrazVyp } from './voda.js';

/** polomer stožiara alebo lampy s malou rezervou, o toľko musí byť koruna stromu ďalej */ const ODST = 0.3;
const C = 200, FLAT = 4.7, REACH = 30, Z = 14, OKR = 150; // OKR: okraj, z ktorého sa berú mosty a ich nájazdy
const SHARE = { uPod: { value: 0 }, /* podrobná diaľka zapnutá */ uFrS: { value: 6400 }, /* pokiaľ siahajú stromy do diaľky (Trees.u.uFr) */ uSun: { value: new THREE.Vector3(0, 1, 0) }, uSunC: { value: new THREE.Color() }, uZen: { value: new THREE.Color() }, uHor: { value: new THREE.Color() }, uT: { value: 0 }, uNight: { value: 0 }, uSvet: { value: 1 }, uSvit: { value: 0.4 }, uHole: { value: 0 }, uOsmK: { value: 1 }, uCam: { value: new THREE.Vector3() }, uDet: { value: null }, ...POC, ...TIEN_OBL, uFa: { value: null }, uFb: { value: null }, uFc: { value: new THREE.Vector2() } };
Object.assign(SVET, SHARE); // dym z komínov má rovnaký čas a svetlo
// tiene oblakov, idú s vetrom
const CLOUD = TIEN;

const WATER = `
vec3 waterCol(vec3 wp, vec3 vd){ vec2 q=wp.xz; float t=uT; vec2 n=vec2(mtN(q*0.9+t*0.7)-0.5,mtN(q*0.9+31.0-t*0.6)-0.5)*0.10+vec2(mtN(q*0.13+t*0.2)-0.5,mtN(q*0.13+9.0)-0.5)*0.08;
  vec3 N=normalize(vec3(n.x,1.0,n.y)), R=reflect(vd,N); float f=0.03+0.97*pow(1.0-max(dot(-vd,N),0.0),5.0);
  vec3 sk=mix(uHor,uZen,pow(clamp(R.y,0.0,1.0),0.6)); vec3 c=mix(vec3(0.018,0.045,0.045)*uSvet,sk,clamp(f,0.0,0.85));
  return c+uSunC*pow(max(dot(R,uSun),0.0),260.0)*6.0*(1.0-uNight); }`;
const UNI = 'uniform vec3 uSun,uSunC,uZen,uHor,uCam; uniform float uT,uNight,uSvet,uHole,uSvit; uniform sampler2D uDet;';

const NOT = new THREE.Vector4(1e7, 1e7, 1e7, 1e7);
function groundMat(map, mask, tun, osm, mier = 1, pole = false) { // pole = obrázky sú vrstvy jednej textúry, číslo vrstvy je pri vrcholoch; // mier = koľkú časť obrázka zaberá jeden štvorec na stranu
  const m = new THREE.MeshLambertMaterial(pole ? {} : { map }), ta = [], th = []; for (let i = 0; i < REZOV; i++) { const s = tun[i]; ta.push(s ? new THREE.Vector4(s[0], s[1], s[2], s[3]) : NOT); th.push(s ? new THREE.Vector4(s[4], s[5], s.tp & 1 ? 3 : 0.05, s.tp & 2 ? 3 : 0.05) : NOT); }
  m.userData.mask = { value: mask }; m.defines = { ...m.defines, MYTN_VON: '' };
  m.onBeforeCompile = (s) => {
    if (osm) s.uniforms.uOsm = { value: osm }; Object.assign(s.uniforms, SHARE, JEM, { uMask: m.userData.mask, uTa: { value: ta }, uTh: { value: th }, uMier: { value: mier } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; varying float vNy;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.0)).xyz; vNy=normal.y;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; varying float vNy; uniform sampler2D uMask; uniform vec4 uTa[' + REZOV + '], uTh[' + REZOV + ']; uniform float uMier;' + (osm ? ' uniform sampler2D uOsm; uniform float uOsmK;' : '') + UNI + MEADOW + SNEH + MOKRO + WATER + CLOUD + JEMNE + ' float gWater;').replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + JEMNA_ZEM)
      .replace('#include <map_fragment>', `${VYREZ}
        vec4 mk=texture2D(uMask,vMapUv); vec3 cc=texture2D(map,vMapUv).rgb; float gd=length(vViewPosition);
        float g1=texture2D(uDet,vW.xz/2.5).r, g2=texture2D(uDet,vW.zx/11.0).r, det=mix(g1*g2*2.1,1.0,smoothstep(40.0,500.0,gd)*0.75);
        float mr=smoothstep(0.6,0.9,mk.r), hard=(1.0-mr)*(1.0-mk.b); vec3 md=meadow(vW.xz); cc*=0.86+0.28*mtN(vW.xz*0.07);
        vec3 c0=texture2D(map,vMapUv).rgb; float ces=hard*(1.0-smoothstep(0.012,0.035,max(c0.r,max(c0.g,c0.b))-min(c0.r,min(c0.g,c0.b)))), pole=step(0.2,mk.r)*(1.0-step(0.56,mk.r));
        diffuseColor.rgb=mix(cc*mix(det,mix(0.9+0.2*g1,1.0,0.3),hard*0.75),mix(cc,md,0.82)*det,mr)*(1.0-0.28*uMok*hard);
        diffuseColor.rgb*=mix(vec3(1.0),vec3(0.52,0.70,0.69),mk.b*smoothstep(90.0,320.0,gd)); // lesná pôda z diaľky: tmavý podrast, inak na strmom svahu presvitá pod stromami svetlá zem
        if(gd<3000.0){ // hranica lesa: pôda prechádza do trávy postupne a nepravidelne
          float sm=(mtN(vW.xz*0.16)-0.5)*5.0, la=mk.b; for(int i=0;i<8;i++){ float u=float(i)*0.7854+0.3; la+=texture2D(uMask,vMapUv+vec2(cos(u),-sin(u))*(((i&1)==0?3.2:7.5)/200.0)*uMier+vec2(sm,-sm)*0.004*uMier).b; } la/=9.0;
          if(la>0.004&&la<0.996&&(mk.b>0.5||mr>0.5)){ float q=smoothstep(0.12,0.88,la+(mtN(vW.xz*0.45)-0.5)*0.35+(g2-0.5)*0.25); vec3 pod=mk.b>0.5?cc:vec3(0.080,0.117,0.024)*(0.8+0.4*mtN(vW.xz*0.3)); diffuseColor.rgb=mix(mk.b>0.5?md*det:diffuseColor.rgb,pod*det,q); } }
        float sk=sneh(vW,vNy)*mix(1.0,0.22+0.3*smoothstep(0.45,0.7,g2),ces); sk*=mix(1.0,mix(0.62,1.0,smoothstep(0.55,1.15,det)),smoothstep(120.0,20.0,gd)*(0.35+0.65*pole));
        diffuseColor.rgb=mix(diffuseColor.rgb,SNF*(0.93+0.09*g2),sk)*cshade(vW.xz); gWater=smoothstep(0.72,0.88,mk.g);` + (osm ? ' { vec4 os=texture2D(uOsm,vMapUv); float ok=uOsmK*os.a; diffuseColor.rgb=mix(diffuseColor.rgb,os.rgb,ok); gWater*=1.0-ok; }' : ''))
      .replace('#include <opaque_fragment>', mokro('vW', 'ces*(1.0-pole)*(1.0-sk)*smoothstep(0.75,0.95,vNy)') + 'outgoingLight=mix(outgoingLight,waterCol(vW,normalize(vW-cameraPosition)),gWater);\n#include <opaque_fragment>');
  };
  if (pole) {
    const f = m.onBeforeCompile; m.customProgramCacheKey = () => 'zem-pole'; m.onBeforeCompile = (s) => { f(s); Object.assign(s.uniforms, { uPoleM: { value: map }, uPoleK: { value: mask } }); delete s.uniforms.uMask;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float vr; varying vec3 vMu;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvMu=vec3(uv,vr);');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vMu; uniform highp sampler2DArray uPoleM,uPoleK;').replace('uniform sampler2D uMask;', '').replaceAll('texture2D(map,vMapUv)', 'texture(uPoleM,vMu)').replaceAll('texture2D(uMask,vMapUv)', 'texture(uPoleK,vMu)').replace('texture2D(uMask,vMapUv+vec2(cos(u),-sin(u))*(((i&1)==0?3.2:7.5)/200.0)*uMier+vec2(sm,-sm)*0.004*uMier)', 'texture(uPoleK,vec3(vMu.xy+vec2(cos(u),-sin(u))*(((i&1)==0?3.2:7.5)/200.0)*uMier+vec2(sm,-sm)*0.004*uMier,vMu.z))'); };
  }
  return jemny(m); // reliéf zeme v PC Ultra
}

function farMat() { // vzdialená krajina: dva obrázky povrchu (9 km a 36 km), lesy, skaly, voda, tiene oblakov
  const m = new THREE.MeshLambertMaterial();
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, SHARE);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; varying vec3 vN2;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.0)).xyz; vN2=normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; varying vec3 vN2; uniform sampler2D uFa,uFb; uniform vec2 uFc; uniform float uFrS,uPod;' + UNI + MEADOW + SNEH + WATER + CLOUD + ' float gW;')
      .replace('#include <color_fragment>', `float dc=distance(vW.xz,uCam.xz); if(dc<uHole) discard; vec2 q=vW.xz-uFc; float al=vW.y+uAlt;
        vec2 ua=q/18000.0+0.5, ub=q/72000.0+0.5; ua.y=1.0-ua.y; ub.y=1.0-ub.y; float e=max(abs(q.x),abs(q.y)); vec3 fc=mix(texture2D(uFa,ua).rgb,texture2D(uFb,ub).rgb,smoothstep(8200.0,8900.0,e));
        float ex=clamp(fc.b-max(fc.r,fc.g),0.0,0.9); gW=smoothstep(0.1,0.45,ex); fc.rg/=1.0-ex; fc.b=min(fc.b,max(fc.r,fc.g)*0.85); fc=mix(fc,vec3(0.03,0.06,0.06),gW);
        float n1=mtN(vW.xz*0.004),n2=mtN(vW.xz*0.017),n3=mtN(vW.xz*0.06),n4=mtN(vW.xz*0.19); float nn=n1*0.45+n2*0.3+n3*0.25, wd=1.0-smoothstep(0.035,0.07,fc.g); 
        fc*=mix(0.80+0.40*nn,0.55+0.95*mix(n4,n3,smoothstep(3000.0,9000.0,dc)),wd); fc*=mix(vec3(1.0),vec3(0.70,0.85,0.83),wd); /* maľovaný les má jas a odtieň korún stromov pred ním (zmerané na svahu v Ľubochni) */
        { float g=dot(fc,vec3(0.3,0.6,0.1)), li=wd*smoothstep(0.42,0.6,n2*0.6+n3*0.4); fc=mix(fc,vec3(1.06,0.94,0.66)*g,uRok.x*(1.0-gW)*mix(0.45,li*0.8,wd)); fc=mix(fc,vec3(2.3,1.15,0.3)*g,uRok.y*li*0.8); fc=mix(fc,vec3(0.7,1.25,0.36)*g,uRok.z*(1.0-wd)*(1.0-gW)*0.35); }
        fc=mix(fc,vec3(0.14,0.155,0.055)*(0.7+0.6*nn),smoothstep(1480.0,1640.0,al+nn*160.0)*(1.0-gW)); float st=smoothstep(0.80,0.62,vN2.y);
        float pk=0.0, sj=1.0; if(uPod>0.5){ /* podrobná diaľka: tráva, polia a skaly majú do 6 km drobnú kresbu ako blízka zem, ďalej sa stráca */ pk=1.0-smoothstep(2500.0,6000.0,dc); float j1=mtN(vW.xz*0.07), j2=mtN(vW.xz*0.31), j3=mtN(vW.xz*vec2(0.9,0.23)+vW.y*0.35); fc*=mix(1.0,(0.86+0.28*j1)*(0.93+0.14*j2),pk*(1.0-gW)); sj=mix(1.0,(0.72+0.56*j3)*(0.85+0.3*j2),pk); st=mix(st,st*smoothstep(0.25,0.6,j1*0.5+j3*0.5+st*0.45),pk); }
        fc=mix(fc,vec3(0.23,0.225,0.21)*(0.55+0.9*n3)*sj,max(st*smoothstep(900.0,1500.0,al),smoothstep(1850.0,2150.0,al+nn*200.0))); fc=mix(fc,vec3(0.72,0.75,0.8),smoothstep(0.62,0.8,n2*0.5+n3*0.5)*smoothstep(2050.0,2350.0,al)*0.8); fc=mix(fc,SNF*(0.9+0.16*n3),snehN(mtN(vW.xz*0.013)*0.4+mtN(vW.xz*0.09)*0.3+mix(mtN(vW.xz*0.8),0.5,smoothstep(700.0,2200.0,dc))*0.3,vW.y)*mix(1.0,0.42+0.2*n4,wd*smoothstep(0.78,1.0,dc/uFrS)) /* rovnaký sneh ako v blízkej krajine (sneh() v src/rocne.js), pod stromami do diaľky celý, slabší až v maľovanom lese bez stromov */*mix(1.0,0.7,st)*(1.0-gW)); diffuseColor.rgb=fc*cshade(vW.xz);`)
      .replace('#include <opaque_fragment>', 'outgoingLight=mix(outgoingLight,waterCol(vW,normalize(vW-cameraPosition)),gW);\n#include <opaque_fragment>');
  };
  return m;
}

/** jednoduchý dom pre dediny na obzore, kreslí sa hromadne */
const DALEKO = 3000; // m, od ktorých má zem polovičný obrázok; len pri predĺženej vzdialenosti (PC Ultra, iná hra)
function farHouses() {
  const p = [], n = [], c = [], q = (a, b, d, e, col) => { const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [e[0] - a[0], e[1] - a[1], e[2] - a[2]], w = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...w) || 1; for (const t of [a, b, d, a, d, e]) { p.push(...t); n.push(w[0] / l, w[1] / l, w[2] / l); c.push(col); } }, X = 5.5, Z = 4.2, H = 4.6, R = 7.6;
  q([-X, 0, Z], [X, 0, Z], [X, H, Z], [-X, H, Z], 0); q([X, 0, -Z], [-X, 0, -Z], [-X, H, -Z], [X, H, -Z], 0); q([X, 0, Z], [X, 0, -Z], [X, H, -Z], [X, H, Z], 0); q([-X, 0, -Z], [-X, 0, Z], [-X, H, Z], [-X, H, -Z], 0); q([-X, H, Z], [X, H, Z], [X, R, 0], [-X, R, 0], 1); q([X, H, -Z], [-X, H, -Z], [-X, R, 0], [X, R, 0], 1); q([X, H, Z], [X, H, -Z], [X, R, 0], [X, R, 0], 0); q([-X, H, -Z], [-X, H, Z], [-X, R, 0], [-X, R, 0], 0);
  const m = new THREE.MeshLambertMaterial(); m.onBeforeCompile = (s) => { Object.assign(s.uniforms, SHARE); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 ia; attribute vec4 ib; attribute float ro; uniform float uHole,uNight,uSvit; uniform vec3 uCam; varying vec3 vC; varying float vL;' + MEADOW + SNEH).replace('#include <beginnormal_vertex>', 'float cr=cos(ia.w),sr=sin(ia.w); vec3 objectNormal=vec3(normal.x*cr-normal.z*sr,normal.y,normal.x*sr+normal.z*cr);').replace('#include <begin_vertex>', 'vec3 w0=(modelMatrix*vec4(ia.xyz,1.0)).xyz; vec3 t=position*vec3(ib.w,1.0,ib.w); vec3 transformed=vec3(t.x*cr-t.z*sr,t.y,t.x*sr+t.z*cr)+ia.xyz; if(distance(w0.xz,uCam.xz)<uHole) transformed=ia.xyz; vC=ro>0.5?vec3(0.25,0.08,0.05)*(0.7+ib.x*0.6):vec3(0.62,0.57,0.47)*(0.75+ib.y*0.4); if(ro>0.5) vC=mix(vC,SNF,sneh(w0,1.0)*0.9); vL=ro<0.5?step(1.0-uSvit*1.2,fract(ib.x*17.3+ib.y*5.7+normal.x*0.37+normal.z*0.21))*step(0.4,uNight):0.0;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vC; varying float vL;').replace('#include <color_fragment>', 'diffuseColor.rgb=vC;').replace('#include <opaque_fragment>', 'outgoingLight+=vec3(1.0,0.62,0.28)*0.42*vL;\n#include <opaque_fragment>'); };
  return { p: new THREE.Float32BufferAttribute(p, 3), n: new THREE.Float32BufferAttribute(n, 3), c: new THREE.Float32BufferAttribute(c, 1), m };
}

function wallMat() {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, SHARE, JEM);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 wuv; varying vec3 vU; varying vec4 vWs;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvU=wuv; vWs=vec4((modelMatrix*vec4(position,1.0)).xyz,normal.y);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vU; varying vec4 vWs;' + UNI + MEADOW + SNEH + SVETLO_HRADU + DOM_PREMENNE + ` float gLit; vec3 gCol=vec3(1.0,0.66,0.3);
        /* aká časť bodu obrazu padne do pásu |x|<h; w = šírka bodu. Ostrá hranica by pri pohybe blikala. Keď je bod väčší než celé okno, ostane priemer */
        float pas(float x,float h,float w){ return mix(clamp((min(x+w*0.5,h)-max(x-w*0.5,-h))/w,0.0,1.0),2.0*h,smoothstep(0.6,1.3,w)); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        gLit=0.0; float dom=floor(vU.z+0.5); /* číslo domu: karta ho medzi rohmi steny počíta s chybou, bez zaokrúhlenia by mal každý bod okna iné svetlo a okná by blikali */ vec2 pw=max(fwidth(vU.xy),1e-4); diffuseColor.rgb*=0.9+0.2*mtN(vU.xy*vec2(1.3,2.1)+dom);
        ${DOM_OKNA}
        if(dom>0.5){ vec2 c=vec2(vU.x/2.9,(vU.y-0.35)/2.95), f=fract(c)-0.5, id=floor(c), w=pw/vec2(2.9,2.95); float fw=length(vViewPosition), dk=smoothstep(0.5,1.2,max(w.x,w.y));
          if(id.y>=0.0){ float a=pas(f.x,0.21,w.x)*pas(f.y,0.24,w.y), b=pas(f.x,0.17,w.x)*pas(f.y,0.205,w.y); b*=1.0-pas(f.x,0.012,w.x)*smoothstep(70.0,45.0,fw);
            diffuseColor.rgb=mix(diffuseColor.rgb,fract(dom*0.37)>0.62?vec3(0.16,0.08,0.045):vec3(0.72),a); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.035,0.05,0.062),b); float hl=mtH(id+dom*7.3); gLit=b*mix(step(1.0-uSvit,hl),uSvit,dk)*step(0.4,uNight); float fr=fract(hl*57.0); gCol=fr<0.62?vec3(1.0,0.66,0.3):fr<0.88?vec3(1.0,0.83,0.58):vec3(0.45,0.62,1.0)*(0.8+0.2*mix(mtH(vec2(floor(uT),hl)),mtH(vec2(floor(uT)+1.0,hl)),smoothstep(0.0,1.0,fract(uT)))); gCol*=0.6+0.7*fract(hl*131.0); gCol*=1.0+0.5*f.y; gCol=mix(gCol,vec3(0.88,0.67,0.41),dk); }
          diffuseColor.rgb*=mix(0.62,1.0,smoothstep(0.0,0.35,vU.y)); }
        else diffuseColor.rgb*=0.9+0.2*pas(fract(vU.y*2.6-0.25)-0.5,0.25,pw.y*2.6);
        diffuseColor.rgb=mix(diffuseColor.rgb,SNF,sneh(vWs.xyz,vWs.w)*0.95);`)
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + DOM_RELIEF)
      .replace('#include <opaque_fragment>', DOM_SKLO + 'if(abs(vU.z)>99.5) outgoingLight+=diffuseColor.rgb*hradSv(vWs.xyz,uNight,length(vViewPosition)); outgoingLight=mix(outgoingLight,gCol*0.95,gLit);\n#include <opaque_fragment>');
  };
  return jemny(m); // reliéf okien a striech v PC Ultra
}

const stojU = THREE.Object3D.prototype.updateMatrixWorld;
/** štvorec krajiny sa nehýbe: polohy jeho častí sa prepočítajú len vtedy, keď doň niečo pribudne, nie v každej snímke (bývalo ich 5 000) */
function stoji(G) { let nove = true; G.updateMatrixWorld = function () { if (nove) { nove = false; stojU.call(this, true); } }; const pridaj = G.add; G.add = function (...a) { nove = true; G.nic = false; return pridaj.apply(this, a); }; return G; }
/** využitie územia, kde sú spevnené plochy, haly, žeriavy a sklady */ const AREAL = new Set(['industrial', 'commercial', 'retail', 'quarry', 'railway', 'bus_station', 'garages', 'military', 'construction', 'depot', 'landfill']);
/** je bod od budovy určite ďalej než d? */
const daleko = (b, x, z, d) => { const r = b.r + d, u = b.c[0] - x, v = b.c[1] - z; return u > r || u < -r || v > r || v < -r; };
const platno = (c, srgb) => { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
export class Land {
  constructor(scene, net, world, det) { world.land = this; HMLA.land = this; this.vys = new Vysielace(scene, world); this.kostoly = new Kostoly(scene, world); this.priemysel = new Priemysel(scene, world);
    this.scene = scene; this.net = net; this.world = world; this.ch = new Mriezka(); this.range = 1400; this.dens = 1; SHARE.uDet.value = det;
    this.wall = wallMat(); this.deckM = world.m.stat; this.seg = new Mriezka(); this.coarse = []; this.miss = 999; this.hlad = new Map();
    this.cc = document.createElement('canvas'); this.cm = document.createElement('canvas'); this.jobs = 0;
    this.farInit(); this.fh = farHouses(); this.extra = null; this.over = []; this.full = false; this.tienD = 560; /* m, do akej diaľky vrhajú budovy tieň */ this.mosty = new Mosty(this);
  }

  /** nový začiatok (iná stanica) */
  origin(raw) { this.reset(); this.hlad = new Map(); this.mosty.reset(); this.t = new Tiles(raw, this.net.base.replace(/siet\/$/, 'polia/')); this.vys.zaciatok(raw, this.net.base.replace(/siet\/$/, '')); this.kostoly.zaciatok(raw, this.net.base.replace(/siet\/$/, '')); this.priemysel.zaciatok(raw, this.net.base.replace(/siet\/$/, '')); setMiesto((x, z) => jePole(raw.lat - z / raw.ky, raw.lon + x / raw.kx)); this.seg = new Mriezka(); this.coarse = []; SHARE.uAlt.value = raw.h0; this.far.visible = false; for (const o of [this.farT, this.farH]) if (o) o.visible = false; this.fC = this.fJob = null; this.miss = 999; }
  add(res) { this.pribudli = 1; // koľaje po kúskoch do 25 m s výškou, pre násypy a zárezy
    for (const P of res) for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], s = [a[0], a[1], b[0], b[1], a[5], b[5], a[6] && a[6] === b[6] ? a[6] : 0], k = Math.floor((a[0] + b[0]) / 2 / 50) + ',' + Math.floor((a[1] + b[1]) / 2 / 50); if (!this.seg.has(k)) this.seg.set(k, []); this.seg.get(k).push(s); if (i % 12 === 1) this.coarse.push([a[0], a[1], a[5]]); }
  }
  /** vedie do 400 m od štvorca trať? */
  priTrati(ox, oz) { const a = Math.floor((ox - 400) / 50), b = Math.floor((oz - 400) / 50), n = (C + 800) / 50; for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) if (this.seg.has(a + i + ',' + (b + j))) return true; return false; }
  segs(x0, z0, x1, z1) { const o = [], a = (v) => Math.floor(v / 50); for (let i = a(x0) - 1; i <= a(x1) + 1; i++) for (let j = a(z0) - 1; j <= a(z1) + 1; j++) { const g = this.seg.na(i, j); if (g) o.push(...g); } return o; }

  /** stojí bod v dome alebo bližšie než r od jeho steny? bez(b) = staničná budova, ktorá sa nepočíta (prístrešok na stĺpoch) */
  vDome(x, z, r = 0.3, bez = null) {
    const a = Math.floor(x / C), b = Math.floor(z / C); for (let i = a - 1; i <= a + 1; i++) for (let j = b - 1; j <= b + 1; j++) { const c = this.ch.na(i, j); if (!c) continue; for (const h of c.hs) { if (x < h.x0 - r || x > h.x1 + r || z < h.z0 - r || z > h.z1 + r) continue; const g = h.g, n = h.n; let v = false; for (let k = 0; k < n; k++) { const x0 = g[2 * k], z0 = g[2 * k + 1], e = (k + 1) % n, x1 = g[2 * e], z1 = g[2 * e + 1]; if ((z0 > z) !== (z1 > z) && x < (x1 - x0) * (z - z0) / (z1 - z0) + x0) v = !v; const dx = x1 - x0, dz = z1 - z0, t = Math.max(0, Math.min(1, ((x - x0) * dx + (z - z0) * dz) / (dx * dx + dz * dz || 1e-9))); if (Math.hypot(x0 + dx * t - x, z0 + dz * t - z) < r) return true; } if (v) return true; } }
    const B = this.world.buildings; if (this.obB !== B || this.obN !== B.length) { this.obB = B; this.obN = B.length; this.obL = B.filter((q) => q.ob); this.obM = new Mriezka(); } let O = this.obL; if (r <= 25) { /* budovy s dosahom do štvorca sa vyberú raz */ O = this.obM.na(a, b); if (!O) this.obM.set(a + ',' + b, O = this.obL.filter((q) => { const d = q.r + 25; return q.c[0] > a * C - d && q.c[0] < a * C + C + d && q.c[1] > b * C - d && q.c[1] < b * C + C + d; })); } return O.some((q) => Math.abs(q.c[0] - x) < q.r + r && Math.abs(q.c[1] - z) < q.r + r && odBudovy(q, x, z) < r && !(bez && bez(q)));
  }

  /** násyp a zárez: terén sa prispôsobí výške trate */
  conform(x, z, h, segs, blds, plo) { const T = segs.T || (segs.T = portaly(segs)), y = this.zarovnaj(x, z, h, segs, blds, plo); return T.length ? nadKlenbu(T, segs, x, z, y, GROUND_Y, FLAT) : y; }
  zarovnaj(x, z, h, segs, blds, plo) {
    let lo = -1e9, hi = 1e9, bd = 1e9, by = 0;
    for (let i = 0; i < segs.length; i++) {
      const s = segs[i]; if (s[6] === 2) continue; const dx = s[2] - s[0], dz = s[3] - s[1]; let k = ((x - s[0]) * dx + (z - s[1]) * dz) / (dx * dx + dz * dz || 1e-9); k = k < 0 ? 0 : k > 1 ? 1 : k;
      const ex = s[0] + dx * k - x, ez = s[1] + dz * k - z, d2 = ex * ex + ez * ez; if (d2 > REACH * REACH) continue;
      const d = Math.sqrt(d2), y = s[4] + (s[5] - s[4]) * k + GROUND_Y, e = Math.max(0, d - FLAT) / 1.6;
      if (s[6]) { if (d < 5 && y - 1.3 < hi) hi = y - 1.3; continue; }
      if (y - e > lo) lo = y - e; if (y + e < hi) hi = y + e; if (d < bd) { bd = d; by = y; }
    }
    if (bd > 20 && bd < 1e8) { const w = doStratena(bd, 20, REACH), v = h < lo ? lo : h > hi ? hi : h; if (lo <= hi) { lo = Math.min(lo, v + (h - v) * w); hi = Math.max(hi, v + (h - v) * w); } } // na kraji dosahu trate sa svah plynule stratí
    if (blds) for (const b of blds) { if (b.ob) continue; if (Math.hypot(x - b.c[0], z - b.c[1]) > b.r + 14) continue; const d = Math.max(0, odBudovy(b, x, z) - 1.5), y = b.y + GROUND_Y; if (d < 12) { lo = Math.max(lo, y - d / 1.6); hi = Math.min(hi, y + d / 1.6); } }
    if (plo) for (const b of plo) if (b.kruh && Math.hypot(x - b.c[0], z - b.c[1]) < b.kruh) return b.y; // jama točne, koľaje končia na jej okraji
    if (plo && bd > FLAT - 0.4) for (const b of plo) { if (b.kruh) continue; const d = odBudovy(b, x, z); if (b.jama) { if (d < 0.6) return Math.min(h, b.y); continue; } if (d < 0.6) return b.y; if (d < 12) { lo = Math.max(lo, b.y - d / 1.6); hi = Math.max(lo, Math.min(hi, b.y + d / 1.6)); } }
    if (lo > hi) return bd < FLAT + 1.5 ? by : (lo + hi) / 2;
    return h < lo ? lo : h > hi ? hi : h;
  }

  /** mriežka výšok (n+1)² z dlaždíc; bez internetu výška najbližšej koľaje */
  demGrid(x0, z0, st, n) {
    const T = this.t, o = new Float32Array(n * n), N = 512, a0 = T.tx(x0, Z) * N - 0.5, a1 = T.tx(x0 + st * (n - 1), Z) * N - 0.5, b0 = T.ty(z0, Z) * N - 0.5, b1 = T.ty(z0 + st * (n - 1), Z) * N - 0.5; let lk = null, lt = null;
    const px = (i, j) => { const tx = Math.floor(i / N), ty = Math.floor(j / N), k = tx * 65536 + ty; if (k !== lk) { lk = k; const q = T.d.get(Z + '/' + tx + '/' + ty); lt = q && q.ok === 1 ? q.data : null; } if (!lt) return NaN; const a = i - tx * N, b = j - ty * N; return lt.up ? lt.at(a, b) : lt.h[b * N + a]; };
    for (let j = 0; j < n; j++) { const v = b0 + (b1 - b0) * j / (n - 1), J = Math.floor(v), fv = v - J; for (let i = 0; i < n; i++) {
      const u = a0 + (a1 - a0) * i / (n - 1), I = Math.floor(u), fu = u - I; let h = (px(I, J) * (1 - fu) + px(I + 1, J) * fu) * (1 - fv) + (px(I, J + 1) * (1 - fu) + px(I + 1, J + 1) * fu) * fv;
      if (h !== h) { const X = x0 + st * i, Y = z0 + st * j; let b = 1e18; h = 0; for (const c of this.coarse) { const d = (c[0] - X) ** 2 + (c[1] - Y) ** 2; if (d < b) { b = d; h = c[2] + GROUND_Y; } } }
      o[j * n + i] = h;
    } }
    return o;
  }

  need(cx, cz) { // dlaždice pre štvorec (s okrajom)
    const T = this.t, x0 = Math.floor(T.tx(cx * C - OKR, Z)), x1 = Math.floor(T.tx(cx * C + C + OKR, Z)), y0 = Math.floor(T.ty(cz * C - OKR, Z)), y1 = Math.floor(T.ty(cz * C + C + OKR, Z)), o = [];
    for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) o.push([T.vec(Z, x, y), T.dem(Z, x, y)]); return o;
  }

  /** postaví štvorec naraz */
  build(cx, cz, lod) { const it = this.stavaj(cx, cz, lod); for (;;) { const q = it.next(); if (q.done) return q.value; } }
  /** postaví štvorec po krokoch, aby sa dal rozložiť do viacerých snímok; do krajiny sa vloží až v poslednom */
  * stavaj(cx, cz, lod) {
    let t0 = performance.now(); const dost = () => performance.now() - t0 > 1.5;
    const need = this.need(cx, cz), ox = cx * C, oz = cz * C, pol = dlazdice(this.t, ZP, ox - 40, oz - 40, ox + C + 40, oz + C + 40), les = dlazdice(this.t, ZL, ox - 60, oz - 60, ox + C + 60, oz + C + 60, 'les').concat(dlazdice(this.t, ZK, ox - 60, oz - 60, ox + C + 60, oz + C + 60, 'koso')), okr = dlazdice(this.t, ZO, ox - 20, oz - 20, ox + C + 20, oz + C + 20, 'okr'), are = dlazdice(this.t, ZA, ox - 10, oz - 10, ox + C + 10, oz + C + 10, 'are'); const PAR = polia(this.t, ox - 10, oz - 10, ox + C + 10, oz + C + 10); if (PAR.caka || need.some(([a, b]) => !a.ok || !b.ok) || pol.some((t) => !t.ok) || les.some((t) => !t.ok) || okr.some((t) => !t.ok) || are.some((t) => !t.ok) || !(this.vys.ok && this.kostoly.ok) || stvorceIhrisk(this.t, ox - 250, oz - 250, ox + C + 250, oz + C + 250).some((t) => !t.ok)) return null;
    const ihv = ihriska(this.t, ox - 6, oz - 6, ox + C + 6, oz + C + 6), vlast = (this.up ? this.up.ihriska() : []).map(([u, q, X, Z]) => Object.assign(zaznam(q, X, Z), { vl: u })).filter((q) => q.x1 > ox - 6 && q.x0 < ox + C + 6 && q.z1 > oz - 6 && q.z0 < oz + C + 6), ih = (this.up ? ihv.filter((q) => !this.up.skr(q.k === 16 ? 'tribuna' : 'ihrisko', q.x, q.z)) : ihv).concat(vlast); ihv.push(...vlast);
    const rola = obrys(this.t, ox, oz, ox + C, oz + C), tiles = need.filter(([a]) => a.ok === 1).map(([a]) => a.data).concat(this.extra ? [this.extra] : [], this.world.povrchy && this.world.povrchy.landuse.length ? [this.world.povrchy] : []), segs = this.segs(ox - REACH, oz - REACH, ox + C + REACH, oz + C + REACH), key = cx + ',' + cz, tilesP = PAR.je ? tiles.map((t) => ({ ...t, landcover: (t.landcover || []).filter((f) => f.c !== 'farmland' || PAR.osm(f)) })).concat([{ landcover: PAR.F }]) : tiles.slice(); for (const t of are) if (t.ok === 1) tilesP.push(t.data); // skutočné polia namiesto ornej pôdy z mapy
    const blds = this.world.buildings.filter((b) => Math.abs(b.c[0] - ox - C / 2) < C / 2 + b.r + 15 && Math.abs(b.c[1] - oz - C / 2) < C / 2 + b.r + 15);
    const mts = this.bezCiest ? null : yield* this.mosty.dlazdice(need, ox, oz, ox + C, oz + C); if (!mts && !this.bezCiest) return null; if (performance.now() - t0 > 1.5) yield; t0 = performance.now(); if (mts) for (const M of this.mosty.vOkoli(mts, ox, oz, ox + C, oz + C)) { yield* this.mosty.priprav(M); this.mosty.profil(M); if (performance.now() - t0 > 1.5) { yield; t0 = performance.now(); } } /* výpočet mostov po jednom, aby obraz nestál */ const mos = this.bezCiest ? [] : this.mosty.okolo(mts, ox, oz, ox + C, oz + C).filter((M) => !this.world.bezMostov.some((p) => M.B.some((q) => vnutri(p, q[0], q[1]))));
    const mp = this.mosty.podpis(mos), byv = this.ch.get(key), old = byv && byv.mp === mp && !byv.dvoj ? byv : null; // most zmenil výšku alebo má ubudnúť zdvojený dom: štvorec sa nakreslí celý znova
    const G = new THREE.Group(); G.position.set(ox, 0, oz);
    const ces = lod < 2 && !this.bezCiest ? useky(this, tiles, ox, oz, C) : null, svah = ces && ces.sklon > 0.25; // cesta v svahu potrebuje jemnejší terén
    const st = (segs.length || mos.length || svah) && lod < 2 ? (lod ? 5 : 2.5) : lod >= 2 ? 20 : lod || !this.full ? 10 : 5, n = C / st + 1, m = n + 2; let g = this.demGrid(ox - st, oz - st, st, m);
    if (st < 6) { const b = g.slice(); for (let j = 1; j < m - 1; j++) for (let i = 1; i < m - 1; i++) { const k = j * m + i; b[k] = (g[k] * 4 + (g[k - 1] + g[k + 1] + g[k - m] + g[k + m]) * 2 + g[k - m - 1] + g[k - m + 1] + g[k + m - 1] + g[k + m + 1]) / 16; } g = b; }
    if (ces && ces.length && (svah || st < 6)) zarez(ces, g, m, ox - st, oz - st, st);
    yield; const vo = yield* vody(tiles, ox, oz, C, (x, z, k, q) => this.demGrid(x, z, k, q), (f) => this.hladinaJazera(f), lod < 2 && this.priTrati(ox, oz)), hl = vo ? yield* dno(vo, g, m, ox - st, oz - st, st) : null; yield; t0 = performance.now();
    if (mos.length) for (let j = 0; j < m; j++) { if (dost()) { yield; t0 = performance.now(); } for (let i = 0; i < m; i++) g[j * m + i] = this.mosty.teren(ox + (i - 1) * st, oz + (j - 1) * st, g[j * m + i], mos); }
    const plo = this.world.plochy.filter((b) => Math.abs(b.c[0] - ox - C / 2) < C / 2 + b.r + 15 && Math.abs(b.c[1] - oz - C / 2) < C / 2 + b.r + 15); if (segs.length || blds.length || plo.length) { yield; t0 = performance.now(); for (let j = 0; j < m; j++) { for (let i = 0; i < m; i++) g[j * m + i] = this.conform(ox + (i - 1) * st, oz + (j - 1) * st, g[j * m + i], segs, blds, plo); if (dost()) { yield; t0 = performance.now(); } } }
    if (this.up && this.up.let) this.up.let.rovnaj(g, m, ox - st, oz - st, st);
    const najazdy = function* () { const ts = this.segs(ox - 40, oz - 40, ox + C + 40, oz + C + 40); for (let j = 0; j < m; j++) { if (dost()) { yield; t0 = performance.now(); } for (let i = 0; i < m; i++) g[j * m + i] = this.mosty.najazd(ox + (i - 1) * st, oz + (j - 1) * st, g[j * m + i], mos, ts, st); } }.bind(this); if (mos.length) yield* najazdy();
    if (ces && ces.length && segs.length && st < 6) { zarezPodjazdy(ces, g, m, ox - st, oz - st, st, segs); if (mos.length) yield* najazdy(); } // zárez podjazdu nesmie podhrabať koniec cestného mosta
    if (segs.length && lod < 2 && !this.bezCiest) { yield; const pri = yield* najazdyPriecesti(this, tiles, ox, oz, C); if (pri.length) { yield* zarezPriecesti(pri, g, m, ox - st, oz - st, st, segs, (x, z) => blds.concat(plo).some((b) => Math.hypot(x - b.c[0], z - b.c[1]) < b.r + 3 && odBudovy(b, x, z) < 1.5)); if (mos.length) yield* najazdy(); } } // rovnomerný nájazd na priecestia
    yield; // sieť so sukňou proti škáram
    const P = [], Nn = [], U = [], I = []; let mn = 1e9, mx = -1e9;
    const V = (i, j, dy) => { const k = (j + 1) * m + i + 1, h = g[k], nx = g[k - 1] - g[k + 1], nz = g[k - m] - g[k + m], l = Math.hypot(nx, 2 * st, nz); P.push(i * st, h - dy, j * st); Nn.push(nx / l, 2 * st / l, nz / l); U.push(i * st / C, 1 - j * st / C); if (h < mn) mn = h; if (h > mx) mx = h; };
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) V(i, j, 0);
    for (let j = 0; j < n - 1; j++) for (let i = 0; i < n - 1; i++) { const a = j * n + i, b = a + 1, c = a + n, d = c + 1; if ((i + j) & 1) I.push(a, c, b, b, c, d); else I.push(a, c, d, a, d, b); }
    const sk = lod ? 9 : 4, TK = segs.T || (segs.T = portaly(segs)), edge = (f) => { const b = P.length / 3; for (let i = 0; i < n; i++) { const [x, y] = f(i); V(x, y, 0); V(x, y, TK.length ? Math.max(0.2, Math.min(sk, g[(y + 1) * m + x + 1] - strop(TK, ox + x * st, oz + y * st))) : sk); if (i) { const k = b + 2 * i; I.push(k - 2, k - 1, k, k, k - 1, k + 1, k - 2, k, k - 1, k, k + 1, k - 1); } } };
    edge((i) => [i, 0]); edge((i) => [i, n - 1]); edge((i) => [0, i]); edge((i) => [n - 1, i]);
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(Nn, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); geo.setIndex(I);
    yield; // povrch
    const sz = (this.full ? [1024, 512, 256, 128] : [512, 256, 128, 128])[lod], /* 2048 pre PC Ultra: podľa merania o 0,7 GB pamäte karty viac, preto nie je */ tex = (c) => { const q = document.createElement('canvas'); q.width = q.height = c; return q; }, a = tex(sz), b = tex(sz >> 1), hned = !this.fast && lod < 2, /* za jazdy: prehliadač by kreslenie odložil a dobehol ho naraz až pri posielaní obrázka do karty (pri lese aj desiatky ms), preto sa vykoná po častiach; malý obrázok do diaľky (256 bodov) je hotový do pár ms a po častiach by sa obzor dopĺňal pomaly */ ga = a.getContext('2d', { willReadFrequently: hned, alpha: false }), gb = b.getContext('2d', { willReadFrequently: true });
    const tr = segs.filter((s) => !s[6]).map((s) => [s]); gb.setTransform(1, 0, 0, 1, 0, 0);
    for (const _ of paint(ga, scaled(gb, 0.5), sz, ox, oz, C, this.bezCiest ? tilesP.map((t) => ({ ...t, transportation: [] })) : tilesP, tr, lod === 0, rola, ih, lesNaSivom(this.t, ox - 8, oz - 8, ox + C + 8, oz + C + 8))) { if (hned) ga.getImageData(0, 0, 1, 1); yield; } if (hned) ga.getImageData(0, 0, 1, 1); yield;
    if (this.up && this.up.let) { const q = sz / C; ga.setTransform(q, 0, 0, q, -ox * q, -oz * q); gb.setTransform(q / 2, 0, 0, q / 2, -ox * q / 2, -oz * q / 2); if (this.up.let.maluj(ga, gb, ox, oz, ox + C, oz + C, q) && hned) { ga.getImageData(0, 0, 1, 1); yield; } }
    const mk = gb.getImageData(0, 0, sz >> 1, sz >> 1).data, mt = platno;
    yield; let byt = this.ch.get(key); if (byt !== byv) { a.width = b.width = 0; return null; } // medzitým ho niekto prestaval
    const osm = this.osm ? this.osm(cx, cz, lod) : null, tn = vyrezy(segs.T || (segs.T = portaly(segs)), (x, z) => { const u = (x - ox) / st + 1, v = (z - oz) / st + 1; if (u < 0 || v < 0 || u > m - 1 || v > m - 1) return null; const i = Math.min(m - 2, Math.floor(u)), j = Math.min(m - 2, Math.floor(v)), a = u - i, b = v - j, k = j * m + i; return (g[k] * (1 - a) + g[k + 1] * a) * (1 - b) + (g[k + m] * (1 - a) + g[k + m + 1] * a) * b; }), mat = groundMat(mt(a, true), mt(b, false), tn, osm), mesh = new THREE.Mesh(geo, mat); geo.userData.hned = 1; mesh.receiveShadow = true; G.add(mesh); const vod = vo ? siet(vo, ox, oz, C, SHARE, mat.userData.mask.value) : null; if (vod) G.add(vod); const bal3 = vo && vo.prud ? kamene3d(vo.prud.B, ox, oz, vo.prud.r.y, (x, z) => { const i = Math.round((x - ox) / st) + 1, j = Math.round((z - oz) / st) + 1; return g[j * m + i]; }, vo.prud.d) : null; if (bal3) G.add(bal3); const lav3 = vo && vo.prud ? lavice3d(vo.prud.lv, ox, oz, vo.prud.r.y, kamenVzor()) : null; if (lav3) G.add(lav3);
    const ch = { G, mesh, tun: tn.length, rez: tn, hl, vod, bal3, lav3, osm, cx, cz, lod, g, m, st, mk, ms: sz >> 1, mat, geo, mn, mx, trees: null, hs: [], ih, ihv, rola, po: tilesP.flatMap((t) => (t.landcover || []).filter((f) => f.t === 3 && f.c === 'farmland' && (rola !== false || f.pl !== undefined) && f.x1 > ox && f.x0 < ox + C && f.z1 > oz && f.z0 < oz + C).map((f) => ({ x0: f.x0, x1: f.x1, z0: f.z0, z1: f.z1, r: f.r[0], an: uholPola(f), f }))) };
    ch.mp = mp; ch.mv = mos.map((M) => [M, M.ver]); ch.mz = mos.map((M) => Object.defineProperty({ ...M }, 'piliere', { get: () => M.piliere }));
    if (old) { ch.trees = old.trees; ch.imp = old.imp; ch.bld = old.bld; ch.hs = old.hs; ch.lp = old.lp; ch.bal = old.bal; ch.mo = old.mo; ch.ihG = old.ihG; if (old.ihG) G.add(old.ihG); if (old.bld) G.add(old.bld); this.drop(old, true); } else { // starý štvorec sa kreslí, kým nie je nový hotový
      this.stary = byv || null; this.robCh = { key, ch }; yield* this.objects(ch, tiles, segs, blds, mos); this.robCh = null; if (this.stary) this.drop(this.stary); this.stary = null; if (this.ch.get(key) !== ch) { this.drop(ch); return null; } }
    this.ch.set(key, ch); if (old && ch.trees) this.usad(ch, ox, oz); { const a = this.at(ox + C / 2, oz + C / 2); if (a && !this.vrstvy) G.kruh = new THREE.Sphere(new THREE.Vector3(ox + C / 2, a[0], oz + C / 2), 330); } /* mimo záberu sa štvorec preskočí naraz, okraj je pre mosty, stromy a svahy */ G.stala = true; this.scene.add(stoji(G)); if (this.spaj) this.spaj.pridajZem(ch); if (this.oko && Math.abs(ox + C / 2 - this.oko.x) < 250 && Math.abs(oz + C / 2 - this.oko.z) < 250) this.blizko = true; return ch; // skutočné stromy sa prerátajú, len keď pribudol štvorec pri kamere
  }

  /** kreslenie krajiny v balíkoch (v map editore ostávajú štvorce samostatné) */
  baliky(renderer) { this.spaj = new Baliky(this, renderer, (a, b) => groundMat(a, b, [], null, 1, true), (r, D, M, P) => vodaPole(r, SHARE, D, M, P)); }
  drop(c, keep) { this.scene.remove(c.G); if (this.spaj) this.spaj.uberZem(c); if (c.bal3) c.bal3.dispose(); if (c.lav3) c.lav3.geometry.dispose(); if (c.vod) c.vod.userData.uprac(); if (!keep && c.ihG) c.ihG.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); c.geo.dispose(); c.mat.map.dispose(); c.mat.userData.mask.value.dispose(); c.mat.dispose(); if (c.osm) c.osm.dispose(); if (!keep) { if (c.imp) c.imp.geometry.dispose(); if (c.bld) c.bld.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); } }

  /** výška povrchu a druh: [y, lúka 0–255, voda, les]; null = ešte nie je vygenerované */
  at(x, z) {
    const cx = Math.floor(x / C), cz = Math.floor(z / C), c = this.ch.na(cx, cz); if (!c) return null;
    const u = (x - cx * C) / c.st + 1, v = (z - cz * C) / c.st + 1, i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, g = c.g, m = c.m, k = j * m + i, h = (g[k] * (1 - a) + g[k + 1] * a) * (1 - b) + (g[k + m] * (1 - a) + g[k + m + 1] * a) * b;
    const s = c.ms, q = (Math.min(s - 1, Math.floor((z - cz * C) / C * s)) * s + Math.min(s - 1, Math.floor((x - cx * C) / C * s))) * 4; return [c.hl && c.mk[q + 1] > 90 && c.mk[q + 1] < 220 ? Math.max(h, c.hl[(b > 0.5 ? j + 1 : j) * m + (a > 0.5 ? i + 1 : i)]) : h, c.mk[q], c.mk[q + 1], c.mk[q + 2]]; // na vode výška hladiny, nie dna
  }
  /** výška samotnej zeme bez hladín vody */
  zem(x, z) { const cx = Math.floor(x / C), cz = Math.floor(z / C), c = this.ch.na(cx, cz); if (!c) return null; const u = (x - cx * C) / c.st + 1, v = (z - cz * C) / c.st + 1, i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, g = c.g, m = c.m, k = j * m + i; return (g[k] * (1 - a) + g[k + 1] * a) * (1 - b) + (g[k + m] * (1 - a) + g[k + m + 1] * a) * b; }
  /** kde má strom spodok kmeňa: najnižší bod zeme pod ním, z tých istých trojuholníkov, aké sa kreslia; na svahu inak visí na nižšej strane */
  pata(x, z, s) {
    const c = this.ch.get(Math.floor(x / C) + ',' + Math.floor(z / C)), g = c.g, m = c.m, r = 0.3 * s; let y = 1e9;
    for (let q = 0; q < 5; q++) { const u = (x + (q === 1 ? r : q === 2 ? -r : 0) - c.cx * C) / c.st, v = (z + (q === 3 ? r : q === 4 ? -r : 0) - c.cz * C) / c.st, i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, k = (j + 1) * m + i + 1, A = g[k], B = g[k + 1], D = g[k + m], E = g[k + m + 1]; y = Math.min(y, (i + j) & 1 ? (a + b <= 1 ? A + (B - A) * a + (D - A) * b : E + (D - E) * (1 - a) + (B - E) * (1 - b)) : a > b ? A + (B - A) * a + (E - B) * b : A + (D - A) * b + (E - D) * a); }
    return y - 0.1;
  }
  /** posadí stromy štvorca na jeho terén; volá sa aj vtedy, keď sa ten istý štvorec prekreslí podrobnejšie */
  usad(ch, ox, oz) {
    const T = ch.trees; for (const t of T) t[1] = this.pata(t[0], t[2], t[4]);
    if (ch.imp) { ch.G.remove(ch.imp); ch.imp.geometry.dispose(); ch.imp = null; } if (T.length) { ch.imp = this.trees.impostors(T, ox, oz); ch.G.add(ch.imp); if (this.vrstvy) ch.imp.layers.set(VR.stromy); }
  }
  /** smer riadkov na poli pri bode, null = nie je tu pole */
  riadky(x, z) {
    const c = this.ch.get(Math.floor(x / C) + ',' + Math.floor(z / C)); if (!c || !c.po) return null; let d = 1e9, a = null;
    for (const p of c.po) { if (x < p.x0 - 15 || x > p.x1 + 15 || z < p.z0 - 15 || z > p.z1 + 15) continue; const g = p.r; let vn = false; for (let i = 0; i < g.length - 2; i += 2) if ((g[i + 1] > z) !== (g[i + 3] > z) && x < (g[i + 2] - g[i]) * (z - g[i + 1]) / (g[i + 3] - g[i + 1]) + g[i]) vn = !vn; if (vn) return p.an; const q = Math.hypot((p.x0 + p.x1) / 2 - x, (p.z0 + p.z1) / 2 - z); if (q < d) { d = q; a = p.an; } } return a;
  }
  /** kraj Slovenska pre bod siete a výšku terénu */
  kraj(x, z, y) { const T = this.t; return kraj(T.lat0 - z / T.ky, T.lon0 + x / T.kx, y + T.h0, Math.sin(x * 0.0017 + 1.1) * 0.6 + Math.cos(z * 0.0021 + x * 0.0006) * 0.4); }
  /** druh lesného stromu podľa Atlasu krajiny SR, −1 = nepozná ho */
  drevina(x, z, y, naozaj) { return drevina(this.t, x, z, y + this.t.h0, naozaj); }
  /** Stromy nesmú zasahovať do budov: ráta sa šírka koruny. Strom tesne pri dome sa zmenší, v dome alebo príliš blízko sa vynechá. Ručne zasadené stromy (t[7]) ostávajú. */
  mimoDomov(T, domy) {
    if (!domy.length) return T;
    return T.filter((t) => {
      if (t[7]) return true; const R = this.trees.types[t[3]].W * t[4] * 0.5; let d = 1e9;
      for (const b of domy) { if (Math.abs(b.c[0] - t[0]) > b.r + R + 1 || Math.abs(b.c[1] - t[2]) > b.r + R + 1) continue; d = Math.min(d, odBudovy(b, t[0], t[2]) - 0.6); if (d < 0.7) return false; } // 0,6 m je presah strechy
      if (d >= R) return true; if (d < R * 0.55) return false; t[4] *= d / R; return true;
    });
  }
  /** stožiare trolejí, brány, lampy, návestidlá, značky a stožiare v modeloch staníc v štvorci a 14 m okolo neho: [x, z]. Vysielače majú vlastný odstup medzi domami (vys.okolo). */
  stoziare(ox, oz, ch) {
    const W = this.world, o = [], daj = (x, z) => { if (x > ox - 14 && x < ox + C + 14 && z > oz - 14 && z < oz + C + 14) o.push([x, z]); };
    for (const s of W.stlpy || []) daj(s.x, s.z); for (const L of W.ine.values()) for (const [x, z] of L) daj(x, z); for (const L of W.znG.values()) for (const q of L) daj(q[0], q[1]);
    for (const n of W.navPri(ox + C / 2, oz + C / 2, C * 0.71 + 14)) daj(n.x - n.fz * n.o, n.z + n.fx * n.o);
    const cx = Math.floor(ox / C + 0.5), cz = Math.floor(oz / C + 0.5); for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) { const c = i || j ? this.ch.get((cx + i) + ',' + (cz + j)) : ch; if (c) for (const l of c.lp || []) daj(l[0], l[2]); } return o;
  }
  /** Stožiar, návestidlo alebo susedná lampa niekedy pribudnú až po stromoch: v každom kroku sa pozrie jeden štvorec a strom, ktorý by nimi prechádzal, sa zmenší alebo zmizne. */
  opravStromy(cam) {
    const K = this.stK && this.stK.length ? this.stK : (this.stK = [...this.ch.keys()]), c = this.ch.get(K.pop()); if (!c || !c.trees || c.stoz === undefined) return; const ox = c.cx * C, oz = c.cz * C, S = this.stoziare(ox, oz, c); if (S.length === c.stoz) return; c.stoz = S.length;
    let zmena = false; const T = c.trees.filter((t) => { if (t[7]) return true; const R = this.trees.types[t[3]].W * t[4] * 0.5; let d = 1e9; for (const [x, z] of S) if (Math.abs(x - t[0]) < R + ODST && Math.abs(z - t[2]) < R + ODST) d = Math.min(d, Math.hypot(x - t[0], z - t[2]) - ODST); if (d >= R) return true; zmena = true; if (d < R * 0.48) return false; t[4] *= d / R; return true; });
    if (!zmena) return; c.trees = T; this.usad(c, ox, oz); if (Math.hypot(ox + C / 2 - cam.x, oz + C / 2 - cam.z) < 700) this.trees.last = null;
  }
  /** Stromy nesmú prerastať cez steny, ploty, lampy a trakciu. Strom sa najprv odsunie bokom, keď tam nie je miesto, zmenší sa, a vynechá sa až nakoniec. Stromy zasadené v map editore ostávajú, výsadba stanice (presne 2) sa kontroluje len voči koľaji a stožiarom.
   *  P = úseky plotov [druh, výška, x0, z0, x1, z1], stoz = stožiare, návestidlá a lampy [x, z] (stoziare), volne(x, z) = smie sem strom? */
  mimoPlotov(T, P, stoz, segs, volne) {
    // na asfalte a dlažbe strom nerastie: posunie sa na najbližšiu zeleň do 3 m, inak sa vynechá; presne = strom má miesto z mapy (1) alebo z vlastnej výsadby (2)
    T = T.filter((t) => { if (t[7] || t.presne) return true; const a = this.at(t[0], t[2]); if (a[1] >= 30 || a[3] >= 100) return true; for (const r of [1.5, 3]) for (let k = 0; k < 8; k++) { const x = t[0] + Math.cos(k * 0.785) * r, z = t[2] + Math.sin(k * 0.785) * r; if (volne(x, z) && this.at(x, z)[1] >= 60) { t[0] = x; t[2] = z; t[1] = this.at(x, z)[0] - 0.12; return true; } } return false; });
    const K = 8, M = new Map(), daj = (o, x0, z0, x1, z1) => { const f = (v) => Math.floor(v / K), D = o[0] === 4 ? 13 : 7; /* najširšia koruna má polomer do 12 m */ for (let i = f(Math.min(x0, x1) - D); i <= f(Math.max(x0, x1) + D); i++) for (let j = f(Math.min(z0, z1) - D); j <= f(Math.max(z0, z1) + D); j++) { const k = i + ',' + j, a = M.get(k); if (a) a.push(o); else M.set(k, [o]); } };
    for (const [t, h, x0, z0, x1, z1] of P) if (t !== PLOT.ZIVY) daj([t === PLOT.PLETIVO || t === PLOT.MURIK || h < 1.2 ? 0 : 1, h, x0, z0, x1, z1], x0, z0, x1, z1);
    for (const [x, z] of stoz) daj([4, 9, x, z, x, z], x, z, x, z); for (const s of segs) if (s[6] !== 2) daj([3, 7, s[0], s[1], s[2], s[3]], s[0], s[1], s[2], s[3]); if (!M.size) return T;
    // najhoršia prekážka stromu: [koľko chýba, vzdialenosť, potrebná vzdialenosť, smer od prekážky]
    const zle = (x, z, t) => { const lenK = t.presne === 2; // výsadba stanice má miesto pri plotoch zámerne, od koľaje a stožiara však musí odstúpiť tiež
      const y = this.trees.types[t[3]], R = y.W * t[4] * 0.5, H = y.H * t[4]; let n = null; for (const [d, h, x0, z0, x1, z1] of M.get(Math.floor(x / K) + ',' + Math.floor(z / K)) || []) { if (lenK && d < 3) continue;
        const dx = x1 - x0, dz = z1 - z0, k = Math.max(0, Math.min(1, ((x - x0) * dx + (z - z0) * dz) / (dx * dx + dz * dz || 1e-9))), ex = x - x0 - dx * k, ez = z - z0 - dz * k, l = Math.hypot(ex, ez);
        const c = d === 3 ? 3.3 + R * 0.8 : d === 4 ? R + ODST : d === 0 ? Math.min(R, 0.6) : H > h * 4 ? Math.max(0.9, R * 0.45) : R + 0.25; // vysoký strom má korunu nad stenou, stačí odstup kmeňa; pri koľaji 3,3 m = stĺpy a vedenie
        if (l < c && (!n || c - l > n[0])) { const L = Math.hypot(dx, dz) || 1; n = l > 0.05 ? [c - l, l, c, ex / l, ez / l] : [c, l, c, -dz / L, dx / L]; } } return n;
    };
    return T.filter((t) => {
      if (t[7]) return true; let n = zle(t[0], t[2], t); if (!n) return true;
      if (n[0] < 3) { const x = t[0] + n[3] * (n[0] + 0.05), z = t[2] + n[4] * (n[0] + 0.05); if (volne(x, z) && !zle(x, z, t)) { t[0] = x; t[2] = z; t[1] = this.at(x, z)[0] - 0.12; return true; } }
      const s = t[4]; for (const k of [0.8, 0.62, 0.48]) { t[4] = s * k; if (!(n = zle(t[0], t[2], t))) return true; if (n[0] < 1.5) { const x = t[0] + n[3] * (n[0] + 0.05), z = t[2] + n[4] * (n[0] + 0.05); if (volne(x, z) && !zle(x, z, t)) { t[0] = x; t[2] = z; t[1] = this.at(x, z)[0] - 0.12; return true; } } } return false;
    });
  }
  /** stromy zasadené v map editore */
  zasad(T, ox, oz) { for (const [u, x, z] of this.up ? this.up.sadene(ox, oz, C) : []) T.push([x, this.at(x, z)[0] - 0.12, z, u.q, u.s, u.a / 100, 0.78 + hash2(u.p[0], u.p[1]) % 40 / 100, u.k]); }
  /** odraz krajiny vo vode len pri najvyšších detailoch, volá sa pred kreslením obrazu; skry = drobnosti, ktoré vo vlnách nevidno */
  odraz(renderer, scene, cam, skry) {
    if (this.bezOdrazu) { odrazVyp(); return; } const T = this.trees, U = T.u.uNr, n = U.value, dal = () => { const o = []; for (const c of this.ch.values()) { if (Math.hypot((c.cx + 0.5) * C - cam.position.x, (c.cz + 0.5) * C - cam.position.z) > 1300) o.push(c.G); else if (c.bld) for (const q of c.bld.children) if (q.userData.plot) o.push(q); } return o; };
    (this.odr ||= new Odraz()).kresli(renderer, scene, cam, this.hladiny(), () => [...skry, ...this.hladinyBalik(), ...T.types.flatMap((t) => [t.leafM, t.trunkM, t.leafD, t.trunkD]), ...dal()], () => { U.value = 1; }, () => { U.value = n; });
  }
  /** po úprave stromov prekreslí len stromy v okolí, terén a domy ostanú */
  stromyNanovo(x, z, r) {
    for (let a = Math.floor((x - r) / C); a <= Math.floor((x + r) / C); a++) for (let b = Math.floor((z - r) / C); b <= Math.floor((z + r) / C); b++) {
      const c = this.ch.get(a + ',' + b); if (!c || !c.trees) continue; const T = c.trees.filter((t) => !t[7] && !this.up.skr('strom', t[0], t[2])); this.zasad(T, a * C, b * C);
      c.trees = T; this.usad(c, a * C, b * C);
    } this.trees.last = null;
  }
  /** hladina jazera je rovnaká vo všetkých dlaždiciach mapy, do ktorých zasahuje */
  hladinaJazera(f) { const k = f.id || f; let h = this.hlad.get(k); if (h === undefined) this.hlad.set(k, h = hladina(f, (x, z, s, n) => this.demGrid(x, z, s, n))); return h; }
  hladiny() { const o = []; for (const c of this.ch.values()) if (c.vod) o.push(c.vod); return o; }
  hladinyBalik() { return this.spaj ? this.spaj.W.map((w) => w.z.mesh) : []; }
  /** kvalita vody 0–3 */
  voda(vk) { POC.uLesk.value = vk; kvalitaVody(vk, [...this.hladiny(), ...this.hladinyBalik()]); }
  y(x, z, d = 0) { const a = this.at(x, z); return a ? a[0] : d; }

  * objects(ch, tiles, segs, blds, mos = []) {
    let t0 = performance.now(); const dost = () => performance.now() - t0 > 1.5;
    const { cx, cz } = ch, ox = cx * C, oz = cz * C, r = rng(hash2(cx, cz) + 5), key = cx + ',' + cz; this.ch.set(key, ch); // aby fungovalo at()
    const inC = (x, z) => x >= ox && x < ox + C && z >= oz && z < oz + C, T = [], nearT = (x, z, d) => { // najprv lacná kontrola obdĺžnikom, presná vzdialenosť len pri blízkych koľajach a budovách
      for (const s of segs) { if (s[6] === 2 || (s[0] < x ? s[2] < x - d && s[0] < x - d : s[0] > x + d && s[2] > x + d) || (s[1] < z ? s[3] < z - d && s[1] < z - d : s[1] > z + d && s[3] > z + d)) continue; const dx = s[2] - s[0], dz = s[3] - s[1]; let k = ((x - s[0]) * dx + (z - s[1]) * dz) / (dx * dx + dz * dz || 1e-9); k = k < 0 ? 0 : k > 1 ? 1 : k; const a = s[0] + dx * k - x, b = s[1] + dz * k - z; if (a * a + b * b < d * d) return true; }
      for (const b of blds) if (!daleko(b, x, z, 5) && odBudovy(b, x, z) < 5) return true; for (const b of this.world.plochy) if (!daleko(b, x, z, 2) && odBudovy(b, x, z) < 2) return true; return false; };
    // areály: laser z lietadla vidí ako strom aj žeriav, stoh panelov alebo dreva; strom tu smie byť, len ak porast potvrdí aj satelit
    const AR = tiles.flatMap((t) => (t.landuse || []).filter((f) => f.t === 3 && AREAL.has(f.c) && f.x1 > ox && f.x0 < ox + C && f.z1 > oz && f.z0 < oz + C)).map((f) => ({ x0: f.x0, x1: f.x1, z0: f.z0, z1: f.z1, R: f.r.map((g) => { const P = []; for (let i = 0; i + 1 < g.length; i += 2) P.push([g[i], g[i + 1]]); return P; }) }));
    const areal = (x, z) => AR.some((q) => x > q.x0 && x < q.x1 && z > q.z0 && z < q.z1 && q.R.filter((P) => vnutri(P, x, z)).length % 2 === 1) && this.at(x, z)[3] < 100 && !strom(this.t, x, z);
    // pás pri trati, kde poznáme skutočné stromy (assets/okraj): vymyslené sa tam mimo lesa nesadia
    let skut = false, PS = null, PK = null; const pas = (x, z) => { if (!PS) { PS = this.segs(ox - 76, oz - 76, ox + C + 76, oz + C + 76); PK = new Map(); } const k = Math.floor(x / 8) + ',' + Math.floor(z / 8); let v = PK.get(k); if (v === undefined) { v = PS.some((s) => { const dx = s[2] - s[0], dz = s[3] - s[1], t = Math.max(0, Math.min(1, ((x - s[0]) * dx + (z - s[1]) * dz) / (dx * dx + dz * dz || 1e-9))); return Math.hypot(s[0] + dx * t - x, s[1] + dz * t - z) < 72; }); PK.set(k, v); } return v; };
    // na skutočnom poli stromy nerastú: laser tam ako strom videl stĺp alebo stroj; strom ostane na medzi alebo tam, kde ho potvrdí satelit
    const PF = (ch.po || []).filter((p) => p.f.pl !== undefined), naPoli = (x, z) => PF.some(({ f }) => { if (x < f.x0 || x > f.x1 || z < f.z0 || z > f.z1) return false; let v = false, m = 1e9; for (const g of f.r) for (let i = 0; i < g.length - 2; i += 2) { const ax = g[i], az = g[i + 1], dx = g[i + 2] - ax, dz = g[i + 3] - az; if ((az > z) !== (az + dz > z) && x < dx * (z - az) / dz + ax) v = !v; const k = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1e-9))); m = Math.min(m, Math.hypot(ax + dx * k - x, az + dz * k - z)); } return v && m > 5; }) && !strom(this.t, x, z);
    const SA = (this.sadene || []).filter((P) => P.some((p) => p[0] > ox - 150 && p[0] < ox + C + 150 && p[1] > oz - 150 && p[1] < oz + C + 150)), sad = (x, z) => SA.some((P) => vnutri(P, x, z)); // plochy s presne zadanými stromami
    const put = (x, z, t, s, free) => { if (!inC(x, z) || sad(x, z) || naPoli(x, z) || (cistePole(this.t, x, z) && this.at(x, z)[3] < 100) || naTravertine(this.net, x, z)) return; const a = this.at(x, z); if (a[2] > 90 || (free && a[1] < 90) || (skut && t !== 4 && pas(x, z)) || nearT(x, z, t === 4 ? 7.5 : 10) || areal(x, z) || vOb(x, z) || ch.ih.some((q) => naIhrisku(q, x, z, t === 4 ? 1.5 : 4))) return; const o = r() * 6.28, to = 0.78 + r() * 0.4; if ((this.up && this.up.skr('strom', x, z)) || (mos.length && this.mosty.naMoste(mos, x, z))) return; const e = [x, a[0] - 0.12, z, t, s, o, to]; if (t === 13) { const u = Math.min(ox + C - 0.01, x + 2), v = Math.min(oz + C - 0.01, z + 2), k = Math.max(ox, u - 4), l = Math.max(oz, v - 4); e.sk = [(this.at(u, z)[0] - this.at(k, z)[0]) / (u - k), (this.at(x, v)[0] - this.at(x, l)[0]) / (v - l)]; } T.push(e); };
    for (let [x, z, t, sc, vz] of this.vysadba || []) if (inC(x, z) && this.at(x, z)[2] < 90 && !(this.up && this.up.skr('strom', x, z)) && !this.world.budPri(x, z).some((b) => odBudovy(b, x, z) < (vz && vz.plot ? 0.8 : 1.5))) { if (vz && vz.plot) { const a = this.at(x, z); if (a[1] < 60 || a[2] >= 90 || this.net.near(x, z, 6) < 4) continue; } else if (vz) [t, sc] = druhStromu(vz, x, z, this.kraj(x, z, this.at(x, z)[0]), (k) => this.trees.types[k].W); const h = hash2(Math.round(x * 3), Math.round(z * 3)); T.push(Object.assign([x, this.at(x, z)[0] - 0.12, z, t, sc, h % 628 / 100, 0.78 + h % 40 / 100], { presne: 2 })); }
    // areál s vlastným modelom má vlastnú výsadbu, laser tam ako stromy videl žeriavy a stavby
    const OB = this.world.oblasti.filter((q) => q.some((a) => a[0] > ox - 420 && a[0] < ox + C + 420 && a[1] > oz - 420 && a[1] < oz + C + 420)), vOb = (x, z) => OB.some((q) => vnutri(q, x, z) || q.some((a, i) => { const b = q[(i + 1) % q.length], dx = b[0] - a[0], dz = b[1] - a[1], k = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1e-9))); return Math.hypot(a[0] + dx * k - x, a[1] + dz * k - z) < 14; }));
    const okr = dlazdice(this.t, ZO, ox - 20, oz - 20, ox + C + 20, oz + C + 20, 'okr'); for (let [x, z, t, sc] of stromyV(okr, this.net, cx, cz)) if (inC(x, z) && !sad(x, z) && !nearT(x, z, t > 96 ? (sc < 0.45 ? 6.4 : 5.2) : 3.6) && !naTravertine(this.net, x, z) && !(this.up && this.up.skr('strom', x, z)) && !(mos.length && this.mosty.naMoste(mos, x, z))) { const h = hash2(Math.round(x * 3), Math.round(z * 3)), a = this.at(x, z), mer = t > 96; if (a[2] >= 90 || (t > 96 && sc < 0.32 && a[1] < 90)) continue; /* nízke veci na asfalte sú autá */ if (t > 96 && (areal(x, z) || vOb(x, z) || naPoli(x, z))) continue; if (t > 96) { const v = sc * 10, kr = this.kraj(x, z, a[0]), q = h % 1000 / 1000, L = t === 97 ? null : t === 98 ? kr.i : okr.some((o) => o.ok === 1 && o.data.v === 3) ? (v < 6 ? kr.o : kr.l) : v < 4.5 && h % 2 ? null : v < 6.5 ? kr.o : q < kr.p * 0.6 ? kr.i : kr.l; t = L ? L[(h >>> 10) % L.length] : 4; sc = Math.max(0.35, Math.min(1.7, v / this.trees.types[t].H)); } T.push(Object.assign([x, a[0] - 0.12, z, t, sc, h % 628 / 100, 0.78 + h % 40 / 100], { presne: mer ? 0 : 1 })); } // skutočné stromy z mapy a z mapy výšky porastov (99 = druh podľa kraja, mierka = výška)
    this.zasad(T, ox, oz); const uloz = T.length; /* ďalej už len vymyslené stromy, pri zobrazení len uložených objektov sa vynechajú */ const D = 7.4 / Math.sqrt(this.dens), bl = this.world.blocked(ox + C / 2, oz + C / 2, C * 0.75);
    const KRO = []; // nízke kríky na okraji lesa
    for (let j = 0; j < C / D; j++) for (let i = 0; i < C / D; i++) { // les
      if (!i && dost()) { yield; t0 = performance.now(); }
      const x = ox + (i + 0.1 + r() * 0.8) * D, z = oz + (j + 0.1 + r() * 0.8) * D; if (!inC(x, z)) { r(); continue; } const a = this.at(x, z), m = a[0] + this.t.h0, hs = m > 1200 ? hash2(Math.round(x * 7), Math.round(z * 7)) : 0, ko = hs ? porast(this.t, x, z, hs) : 0;
      if (ko === HOLO) continue; if (ko === KOSO || ko === RIEDKA) { const d = ko === RIEDKA ? this.drevina(x, z, a[0]) : 13; let s = d === 13 ? 1.05 + r() * 0.5 : (0.75 + r() * 0.5) * nizsie(m); const v = (q) => { for (const [i, j] of [[q, 0], [-q, 0], [0, q], [0, -q]]) { const e = this.at(Math.min(ox + C - 0.01, Math.max(ox, x + i)), Math.min(oz + C - 0.01, Math.max(oz, z + j))); if (Math.max(e[1], e[3]) < 190) return false; } return true; }; /* nad chodník konáre nesiahajú */ if (!v(3.8) && ((s *= 0.5), !v(1.9))) continue; put(x, z, d, s, a[3] < 150); continue; } // nad hranicou lesa: kosodrevina, v nej riedke smreky, vyššie nič
      if (a[3] < 150) continue; const nz = nizsie(m);
      const kr = this.kraj(x, z, a[0]), con = (Math.sin(x * 0.006 + 1.3) + Math.cos(z * 0.0075)) * 0.29 + 0.5 < kr.p, ex = (r() - 0.5) * 14, ez = (r() - 0.5) * 14, e = this.at(x + ex, z + ez), rim = e && e[3] < 100;
      if (rim && hash2(Math.round(x * 2), Math.round(z * 2)) % 10 < 6) KRO.push([x + ex * 0.5, z + ez * 0.5]);
      if (rim && r() < 0.5) put(x, z, 4, 0.7 + r() * 0.8); else { const dr = this.drevina(x, z, a[0]), w = r(); put(x, z, dr >= 0 ? dr : w < (con ? 0.6 + 0.4 * kr.p : 0.3 * kr.p) ? kr.i[r() * kr.i.length | 0] : kr.l[r() * kr.l.length | 0], (0.8 + r() * 0.6) * nz); }
    }
    skut = okr.some((t) => t.ok === 1 && t.data.k);
    // stromy, ktoré mapa nemá, ale satelit ich vidí: remízky, brehy, pásy pri trati, záhrady
    const volno = (x, z) => { const a = this.at(Math.min(ox + C - 0.01, Math.max(ox, x)), Math.min(oz + C - 0.01, Math.max(oz, z))); return a[1] > 150 && a[3] < 100; }, D2 = D * 1.12;
    for (let j = 0; j < C / D2; j++) for (let i = 0; i < C / D2; i++) {
      if (!i && dost()) { yield; t0 = performance.now(); }
      const x = ox + (i + 0.1 + r() * 0.8) * D2, z = oz + (j + 0.1 + r() * 0.8) * D2, q = r(), w = r(); if (!inC(x, z) || !strom(this.t, x, z) || !volno(x, z) || (skut && pas(x, z))) continue; { const m = this.at(x, z)[0] + this.t.h0, ko = m > 1200 ? porast(this.t, x, z) : 0; if (ko && ko !== 2) continue; }
      const maly = !volno(x + 4, z) || !volno(x - 4, z) || !volno(x, z + 4) || !volno(x, z - 4); if (this.world.vOblasti(x, z) || this.world.budPri(x, z).some((b) => !daleko(b, x, z, 30) && odBudovy(b, x, z) < 30)) continue;
      const kr = this.kraj(x, z, this.at(x, z)[0]); if (maly || q < 0.22) put(x, z, 4, 0.7 + w * 0.8); else put(x, z, q > 0.5 && this.drevina(x, z, 0, true) >= 0 ? this.drevina(x, z, this.at(x, z)[0], true) : q < 0.22 + 0.22 * kr.p ? kr.i[w * kr.i.length | 0] : kr.l[w * kr.l.length | 0], 0.7 + r() * 0.55);
    }
    if (r() < 0.45) { const gx = ox + r() * C, gz = oz + r() * C, k = 1 + Math.floor(r() * r() * 8), kr = this.kraj(gx, gz, this.y(Math.min(ox + C - 0.1, gx), Math.min(oz + C - 0.1, gz))), druh = kr.m[r() * kr.m.length | 0]; if (porast(this.t, gx, gz) !== HOLO) for (let i = 0; i < k * 2; i++) { const a = r() * 6.28, d = r() * (4 + k * 2.4); put(gx + Math.cos(a) * d, gz + Math.sin(a) * d, i < k ? (r() < 0.6 ? druh : kr.m[r() * kr.m.length | 0]) : kr.p === 1 ? 13 : 4, 0.6 + r() * 0.6, true); } }
    yield; // medze medzi poľami: kríky a sem-tam strom; na strnisku balíky slamy
    const bal = [], KR = this.kraj(ox + 100, oz + 100, this.y(ox + 100, oz + 100)), ALEJ = KR.m[hash2(cx >> 2, cz >> 2) % KR.m.length]; for (const p of ch.po) for (const q of pasy(p.f, ox, oz, C)) { const skutPole = p.f.pl !== undefined;
      const W2 = (u, v) => [u * q.ca - v * q.sa, u * q.sa + v * q.ca]; if (!skutPole) for (let u = q.x + 5; u < q.x + q.L; u += 9) { const h = hash2(Math.round(u), Math.round(q.z)); if (h % 100 < (q.h % 4 ? 9 : 34)) { const [x, z] = W2(u, q.z + 0.6); if (inC(x, z) && (!ch.rola || p.f.pl !== undefined || ch.rola.je(x, z)) && this.at(x, z)[1] > 60) put(x, z, h % 11 ? 4 : KR.m[h % KR.m.length], h % 11 ? 0.5 + (h % 70) / 100 : 0.6 + (h % 50) / 100); } }
      if (q.id >= 0 && CROPS[q.id][4] === 'balik') for (let u = q.x + 20; u < q.x + q.L - 15; u += 34) for (let v = q.z + 14; v < q.z + q.W - 10; v += 26) { const h = hash2(Math.round(u) + 3, Math.round(v)); if (h % 10 > 5) continue; const [x, z] = W2(u + h % 12, v + (h >> 4) % 9); if (inC(x, z) && Math.abs(this.at(x, z)[1] - 64 - q.id * 8) < 3 && !nearT(x, z, 9)) bal.push([x, this.at(x, z)[0], z, h % 314 / 100]); }
    }
    const seen = new Set(), domy = this.world.buildings.filter((b) => Math.abs(b.c[0] - ox - C / 2) < C / 2 + b.r + 14 && Math.abs(b.c[1] - oz - C / 2) < C / 2 + b.r + 14); for (const q of this.kostoly.okolo(ox - 14, oz - 14, ox + C + 14, oz + C + 14)) { const w = q.r + 1; domy.push({ c: [q.x, q.z], r: w * 1.4, pts: [[q.x - w, q.z - w], [q.x + w, q.z - w], [q.x + w, q.z + w], [q.x - w, q.z + w]] }); } for (const q of this.priemysel.okolo(ox - 50, oz - 50, ox + C + 50, oz + C + 50)) { const w = q.m; domy.push({ c: [q.x, q.z], r: w * 1.4, pts: [[q.x - w, q.z - w], [q.x + w, q.z - w], [q.x + w, q.z + w], [q.x - w, q.z + w]] }); } for (const q of this.vys.okolo(ox - 14, oz - 14, ox + C + 14, oz + C + 14)) { const w = q.k === 3 ? 14 : q.k ? 5 : 3; domy.push({ c: [q.x, q.z], r: w * 1.4, pts: [[q.x - w, q.z - w], [q.x + w, q.z - w], [q.x + w, q.z + w], [q.x - w, q.z + w]] }); }
    for (const t of tiles) for (const f of t.waterway || []) { // brehové porasty
      if (f.t !== 2 || f.b === 'tunnel' || f.c === 'drain' || f.x1 < ox || f.x0 > ox + C || f.z1 < oz || f.z0 > oz + C) continue;
      for (const g of f.r) for (let i = 2; i < g.length; i += 2) { const dx = g[i] - g[i - 2], dz = g[i + 1] - g[i - 1], L = Math.hypot(dx, dz); for (let s = 0; s < L; s += 7) for (const sd of [-1, 1]) { const q = hash2(Math.round(g[i - 2] + s), Math.round(g[i - 1]) * sd), x = g[i - 2] + dx * s / L - dz / L * sd * (3.5 + q % 5 + (f.c === 'river' ? 14 : 0)), z = g[i - 1] + dz * s / L + dx / L * sd * (3.5 + q % 5 + (f.c === 'river' ? 14 : 0)); if (q % 10 < 6) put(x, z, q % 3 ? 4 : KR.v[(q >>> 3) % KR.v.length], 0.6 + (q % 60) / 100); } }
    }
    // aleje pri cestách mimo obcí: topole na juhu, ovocné stromy a brezy inde
    for (const t of tiles) for (const f of t.transportation || []) { if (f.t !== 2 || f.b || !(ROADS[f.c] >= 5 && ROADS[f.c] <= 8) || f.x1 < ox || f.x0 > ox + C || f.z1 < oz || f.z0 > oz + C || hash2(Math.round(f.r[0][0] / 400), Math.round(f.r[0][1] / 400)) % 5 > 1) continue; const o = sirka(f) / 2 + 4.4; for (const g of f.r) { let zb = 4; for (let i = 2; i < g.length; i += 2) { const dx = g[i] - g[i - 2], dz = g[i + 1] - g[i - 1], L = Math.hypot(dx, dz) || 1; for (; zb < L; zb += ALEJ === 8 ? 9 : 14) for (const s of [-1, 1]) { const x = g[i - 2] + dx * zb / L - dz / L * o * s, z = g[i - 1] + dz * zb / L + dx / L * o * s, h = hash2(Math.round(x), Math.round(z)); if (h % 8 && inC(x, z) && this.at(x, z)[3] < 100) put(x, z, ALEJ, 0.7 + h % 35 / 100, true); } zb -= L; } } }
    for (const [x, z] of KRO) put(x, z, 4, 0.45 + hash2(Math.round(x * 3), Math.round(z * 3)) % 50 / 100);
    // domy
    const B = { p: [], n: [], c: [], u: [] }, poi = []; for (const t of tiles) for (const f of t.poi || []) poi.push([f.r[0][0], f.r[0][1]]);
    const SB = this.segs(ox - 90, oz - 90, ox + C + 90, oz + C + 90), blizky = (V, x, z) => { if (V) V.bl = SB.some((s) => { const dx = s[2] - s[0], dz = s[3] - s[1], k = Math.max(0, Math.min(1, ((x - s[0]) * dx + (z - s[1]) * dz) / (dx * dx + dz * dz || 1e-9))); return Math.hypot(s[0] + dx * k - x, s[1] + dz * k - z) < 90; }); return V; };
    const PR = tiles.flatMap((t) => (t.landuse || []).filter((f) => f.t === 3 && (f.c === 'industrial' || f.c === 'railway' || f.c === 'quarry') && f.x1 > ox && f.x0 < ox + C && f.z1 > oz && f.z0 < oz + C)).map((f) => { const P = []; for (let i = 0; i + 1 < f.r[0].length; i += 2) P.push([f.r[0][i], f.r[0][i + 1]]); return { P, pr: f.c !== 'railway', x0: f.x0, x1: f.x1, z0: f.z0, z1: f.z1 }; });
    const CP = []; for (const t of tiles) for (const f of t.transportation || []) { if (f.t !== 2 || f.b || !(ROADS[f.c] >= 5) || f.x1 < ox - 60 || f.x0 > ox + C + 60 || f.z1 < oz - 60 || f.z0 > oz + C + 60) continue; for (const q of f.r) for (let i = 2; i < q.length; i += 2) CP.push([q[i - 2], q[i - 1], q[i], q[i + 1], sirka(f) / 2]); } // cesty, ktoré môžu viesť popod dom
    for (let { f, g, rez } of domyBezRezov(this.need(cx, cz).filter(([a]) => a.ok === 1).map(([a]) => a), this.t, Z, this.extra)) {
      if (dost()) { yield; t0 = performance.now(); }
      if (f.x1 < ox - 14 || f.x0 > ox + C + 14 || f.z1 < oz - 14 || f.z0 > oz + C + 14) continue; const n = g.length / 2 - 1; if (n < 3) continue; // okraj 14 m: aj koruna stromu pri dome zo susedného štvorca
      let ax = 0, az = 0; for (let i = 0; i < n; i++) { ax += g[2 * i] / n; az += g[2 * i + 1] / n; } const dom = { c: [(f.x0 + f.x1) / 2, (f.z0 + f.z1) / 2], r: Math.hypot(f.x1 - f.x0, f.z1 - f.z0) / 2, pts: [] }; for (let i = 0; i < n; i++) dom.pts.push([g[2 * i], g[2 * i + 1]]); if (!(this.up && this.up.skr('dom', ax, az))) domy.push(dom); if (!inC(ax, az)) continue; const id = Math.round(ax) + ',' + Math.round(az); if (seen.has(id)) continue; seen.add(id);
      if (this.vys.naDome(ax, az) || this.priemysel.naDome(ax, az)) continue; const kl = this.kostoly.naDome(ax, az); if (kl && kl.S > 2.2 * Math.abs(g.slice(0, 2 * n).reduce((q, v, i) => q + (i & 1 ? 0 : v * g[i + 3] - g[i + 2] * g[i + 1]), 0)) / 2) continue; /* kostol má vlastný model, v zozname domov ostáva */ if (this.world.vOblasti(ax, az)) continue; if (ch.ihv.some((q) => (q.k === 16 || q.vl) && naIhrisku(q, ax, az, 1))) continue; // namiesto domu stojí tribúna
      if (this.world.budPri(ax, az).some((b) => odBudovy(b, ax, az) < 3) || (nearT(ax, az, 5) && !halaNadKolajou(budova(okr, this.net, (f.x0 + f.x1) / 2, (f.z0 + f.z1) / 2, 4), g, n, segs)) || (bl && bl(ax, az, 1))) continue; { const P = []; for (let i = 0; i < n; i++) P.push([g[2 * i], g[2 * i + 1]]); if (this.world.podBudovou(P, true) || this.world.budPri(ax, az).some((b) => b.ob && Math.abs(b.c[0] - ax) < 90 && Math.abs(b.c[1] - az) < 90 && vnutri(P, b.c[0], b.c[1])) || this.world.skryte.some((b) => Math.abs(b[0] - ax) < 150 && Math.abs(b[1] - az) < 150 && vnutri(P, b[0], b[1]))) continue; } // dom nesmie stáť na trati
      if (this.up && this.up.skr('dom', ax, az)) continue;
      const ov = this.over.find((q) => Math.hypot(q.x - ax, q.z - az) < 5); const vl = vlastnyDom(this.net, ax, az), kos = poi.some((q) => q[0] > f.x0 - 3 && q[0] < f.x1 + 3 && q[1] > f.z0 - 3 && q[1] < f.z1 + 3), sx = (f.x0 + f.x1) / 2, sz = (f.z0 + f.z1) / 2, b0 = ov || vl || kos || rez ? null : rozumna(budova(okr, this.net, sx, sz, Math.min(4, 0.9 + Math.hypot(f.x1 - f.x0, f.z1 - f.z0) * 0.12)), g, n), vP = (b0 ? b0.k === DRUH.PANELAK || b0.k === DRUH.DOM : !(this.len || ov || vl || kos || rez || kl || f.h >= 35)) && PR.some((q) => q.pr && ax > q.x0 && ax < q.x1 && az > q.z0 && az < q.z1 && vnutri(q.P, ax, az)), bu = vP && !b0 ? vAreali(g, n, f, sx, sz) : vP ? { ...b0, k: b0.k === DRUH.DOM ? (b0.h > 5.2 || b0.l > 1 ? DRUH.UZITOK : DRUH.SKLAD) : hlbka(g, n) > 15 ? DRUH.HALA : DRUH.UZITOK } : b0;
      if (this.len && !ov && !vl && !bu && !kl) continue; // len uložené objekty: dom, o ktorom nemáme žiadne údaje, sa nekreslí
      const kol = f.x0 < ox - 20 || f.x1 > ox + C + 20 || f.z0 < oz - 20 || f.z1 > oz + C + 20 ? this.segs(f.x0 - 5, f.z0 - 5, f.x1 + 5, f.z1 + 5) : segs; // dlhá hala presahuje štvorec, koľaje treba aj spoza neho
      if (!kl) { const u = odKolaje(g, n, f, kol); if (u) { g = g.map((q, i) => q + u[i & 1]); ax += u[0]; az += u[1]; f = { ...f, x0: f.x0 + u[0], x1: f.x1 + u[0], z0: f.z0 + u[1], z1: f.z1 + u[1] }; dom.c = [dom.c[0] + u[0], dom.c[1] + u[1]]; for (const q of dom.pts) { q[0] += u[0]; q[1] += u[1]; } } 
        const o = !u && !vl && skratDom(g, n, kol, bu && bu.h > 1.5 && bu.h < 2.9); if (o) { g = o; dom.pts.length = 0; for (let i = 0; i < n; i++) dom.pts.push([g[2 * i], g[2 * i + 1]]); const X = dom.pts.map((q) => q[0]), Z = dom.pts.map((q) => q[1]); f = { ...f, x0: Math.min(...X), x1: Math.max(...X), z0: Math.min(...Z), z1: Math.max(...Z) }; dom.c = [(f.x0 + f.x1) / 2, (f.z0 + f.z1) / 2]; ax = X.reduce((q, v) => q + v) / n; az = Z.reduce((q, v) => q + v) / n; } }
      const r0 = B.p.length; const tp = kl ? kl.yy + kl.hl : bu && bu.k > 1 && bu.k !== DRUH.KOSTOL ? objekt(B, g, n, bu, ox, oz, (x, z) => this.at(Math.min(ox + C - 0.01, Math.max(ox, x)), Math.min(oz + C - 0.01, Math.max(oz, z)))[0], f.h || 0) : house(B, g, n, ov && ov.h ? ov.h : f.h || 5, ax, az, ox, oz, (x, z) => { const a = this.at(Math.min(ox + C - 0.01, Math.max(ox, x)), Math.min(oz + C - 0.01, Math.max(oz, z))); return a[0]; }, KR, kos, ov && ov.farba, rez, ov && ov.valec ? 2 : vysoka(this.net, f.h, ax, az) || n >= 7 && PR.some((q) => ax > q.x0 && ax < q.x1 && az > q.z0 && az < q.z1 && vnutri(q.P, ax, az)), vl || blizky(predpis(bu, ax, az, KR.p < 0.1 || KR.m[0] === 11), ax, az), nadstavba(tiles, f, ax, az));
      const hr = tp && !kl && vHrade(this.net, ax, az); if (hr) oznacHrad(B, r0, hr);
      const vj = !tp || kl ? 0 : bu && bu.k === DRUH.PRISTRESOK ? 2 : vjazdy(B, g, n, r0, f, kol, CP, ox, oz, (x, z) => this.at(Math.min(ox + C - 0.01, Math.max(ox, x)), Math.min(oz + C - 0.01, Math.max(oz, z)))[0]);
      if (tp) ch.hs.push({ g, n, ax, az, top: tp, x0: f.x0, x1: f.x1, z0: f.z0, z1: f.z1, r0, r1: B.p.length, vy: tp - this.at(Math.min(ox + C - 0.01, Math.max(ox, ax)), Math.min(oz + C - 0.01, Math.max(oz, az)))[0], /* dom odsunutý od koľaje môže mať stred už v susednom štvorci */ kom: B.kom, druh: bu ? bu.k : 0, vj }); B.kom = undefined;
      const h = hash2(Math.round(ax), Math.round(az)); if (h % 3 === 0 && T.length < 4000) { const an = h % 628 / 100, q = h % 5 ? KR.o[(h >>> 3) % KR.o.length] : 4, m = 0.5 + (h % 40) / 100, R = this.trees.types[q].W * m * 0.5 + 0.7; let d = 11 + h % 7; while (d < 60 && odBudovy(dom, ax + Math.cos(an) * d, az + Math.sin(an) * d) < R) d += 2; put(ax + Math.cos(an) * d, az + Math.sin(an) * d, q, m); }
    }
    // mapa má niekedy tú istú budovu dvakrát, alebo jej časť, ktorá nie je vyššia ako celok: strechy by preblikávali alebo ju nevidno, menšia sa nekreslí
    { const pl = (h) => { let a = 0; for (let i = 0; i < h.n; i++) a += h.g[2 * i] * h.g[2 * i + 3] - h.g[2 * i + 2] * h.g[2 * i + 1]; return Math.abs(a) / 2; }, body = (h) => Array.from({ length: h.n }, (_, i) => [h.g[2 * i], h.g[2 * i + 1]]), rov = (a, b) => a.top < b.top + 0.5 || Math.abs(a.vy - b.vy) <= 0.5, podiel = (a, b) => { const A = body(a), P = body(b); let n = 0, v = 0; for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) { const x = a.x0 + (a.x1 - a.x0) * (i + 0.5) / 9, z = a.z0 + (a.z1 - a.z0) * (j + 0.5) / 9; if (vnutri(A, x, z)) { n++; if (vnutri(P, x, z)) v++; } } return n ? v / n : 0; }, /* aká časť a leží v b */ dvoj = (a, b) => { if (a === b || a.x1 < b.x0 || a.x0 > b.x1 || a.z1 < b.z0 || a.z0 > b.z1 || !rov(a, b)) return false; const A = pl(a), D = pl(b); return A <= D && podiel(a, b) >= (A > D * 0.8 ? 0.7 : 0.8); }, /* a je tá istá budova ako b alebo jej časť; dva obrysy tej istej budovy nebývajú úplne rovnaké */ H = ch.hs, SU = []; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) { const c = (i || j) && this.ch.get((cx + i) + ',' + (cz + j)); if (c) for (const h of c.hs || []) if (h.x1 > ox - 80 && h.x0 < ox + C + 80 && h.z1 > oz - 80 && h.z0 < oz + C + 80) SU.push([h, c]); } const V = H.concat(SU.map((q) => q[0])); for (let i = H.length; i--;) { const a = H[i]; for (let j = 0; j < V.length; j++) { const b = V[j]; if (!dvoj(a, b) || (i < j && pl(a) === pl(b))) continue; for (let k = a.r0; k < a.r1; k += 3) { B.p[k] = B.p[a.r0]; B.p[k + 1] = B.p[a.r0 + 1]; B.p[k + 2] = B.p[a.r0 + 2]; } H.splice(i, 1); V.splice(V.indexOf(a), 1); break; } }
      // vyššia časť na spoločnom obryse s nižšou budovou: steny v jednej rovine by preblikávali, vyššia sa o 8 cm rozšíri
      for (const a of H) if (V.some((b) => a !== b && a.top > b.top + 0.5 && !rov(a, b) && a.x0 < b.x1 && a.x1 > b.x0 && a.z0 < b.z1 && a.z1 > b.z0 && pl(a) < pl(b) * 1.05 && podiel(a, b) >= 0.6)) { const X = (a.x0 + a.x1) / 2 - ox, Z = (a.z0 + a.z1) / 2 - oz, u = 1 + 0.16 / Math.max(2, a.x1 - a.x0), w = 1 + 0.16 / Math.max(2, a.z1 - a.z0); for (let k = a.r0; k < a.r1; k += 3) { B.p[k] = X + (B.p[k] - X) * u; B.p[k + 2] = Z + (B.p[k + 2] - Z) * w; } }
      // rovnako vysoká časť v susednom štvorci, ktorý sa postavil skôr: postaví sa znova a už ju vynechá
      for (const [a, c] of SU) if (!c.zle && !a.nechaj && H.some((b) => pl(a) < pl(b) && dvoj(a, b))) { a.nechaj = 1; c.zle = c.dvoj = 1; } }
    if (ch.ih.length) { const o = postavIhriska(ch.ih, ox, oz, inC, (x, z) => this.at(Math.min(ox + C - 0.01, Math.max(ox, x)), Math.min(oz + C - 0.01, Math.max(oz, z)))[0], (x, z) => ch.hs.some((h) => { if (x < h.x0 || x > h.x1 || z < h.z0 || z > h.z1) return false; let v = false; for (let i = 0; i < h.n; i++) { const a = h.g[2 * i], b = h.g[2 * i + 1], c = h.g[2 * i + 2], d = h.g[2 * i + 3]; if ((b > z) !== (d > z) && x < (c - a) * (z - b) / (d - b) + a) v = !v; } return v; })); if (o.trib || o.drob) { ch.ihG = new THREE.Group(); if (o.trib) ch.ihG.add(o.trib); if (o.drob) { ch.ihG.add(o.drob); ch.ihG.userData.drob = o.drob; } if (this.vrstvy) ch.ihG.traverse((q) => q.layers.set(VR.stanice)); ch.G.add(ch.ihG); } }
    if (this.len) bal.length = 0; ch.bal = bal; for (const [x, y, z, a] of bal) { const c = Math.cos(a), s = Math.sin(a), R = 0.72, L = 0.62, N = 12, P = (k, e) => { const t = k / N * 6.2832, q = Math.cos(t) * R; return [x - ox + q * c - e * L * s, y + R - 0.05 + Math.sin(t) * R, z - oz + q * s + e * L * c]; }, tri = (A, D, E, n, col) => { for (const v of [A, D, E]) { B.p.push(...v); B.n.push(...n); B.c.push(...col); B.u.push(0, 0.1, 0); } }; for (let k = 0; k < N; k++) { const t = (k + 0.5) / N * 6.2832, n = [Math.cos(t) * c, Math.sin(t), Math.cos(t) * s], A = P(k, -1), D = P(k + 1, -1), E = P(k + 1, 1), F2 = P(k, 1); tri(A, E, D, n, [0.5, 0.39, 0.17]); tri(A, F2, E, n, [0.5, 0.39, 0.17]); for (const e of [-1, 1]) { const m = [x - ox - e * L * s, y + R - 0.05, z - oz + e * L * c], u = P(k, e), v = P(k + 1, e); if (e > 0) tri(m, u, v, [-s, 0, c], [0.42, 0.32, 0.14]); else tri(m, v, u, [s, 0, -c], [0.42, 0.32, 0.14]); } } }
    yield; // pouličné lampy pri cestách medzi domami
    // vozovky v štvorci: lampa ani strom z mapy nesmú stáť na nich, hlavne pri križovatkách, kde sa pás jednej cesty prekrýva s druhou
    const CE = []; for (const t of tiles) for (const f of t.transportation || []) { if (f.t !== 2 || f.b || !(ROADS[f.c] >= 4) || f.x1 < ox - 6 || f.x0 > ox + C + 6 || f.z1 < oz - 6 || f.z0 > oz + C + 6) continue; const w = sirka(f) / 2; for (const g of f.r) for (let i = 2; i < g.length; i += 2) if (Math.max(g[i], g[i - 2]) > ox - 6 && Math.min(g[i], g[i - 2]) < ox + C + 6 && Math.max(g[i + 1], g[i - 1]) > oz - 6 && Math.min(g[i + 1], g[i - 1]) < oz + C + 6) CE.push([g[i - 2], g[i - 1], g[i], g[i + 1], w]); }
    /** o koľko metrov je bod vo vozovke: [metre, smer von x, z], alebo null; okr = odstup od kraja */
    const vCeste = (x, z, okr) => { let n = null; for (const [a, b, c, d, w] of CE) { const dx = c - a, dz = d - b, k = Math.max(0, Math.min(1, ((x - a) * dx + (z - b) * dz) / (dx * dx + dz * dz || 1e-9))), ex = x - a - dx * k, ez = z - b - dz * k, l = Math.hypot(ex, ez), v = w + okr - l; if (v > 0 && (!n || v > n[0])) { const L = Math.hypot(dx, dz) || 1; n = l > 0.05 ? [v, ex / l, ez / l] : [v, -dz / L, dx / L]; } } return n; };
    for (let i = T.length; i--;) { const t = T[i]; if (t[7]) continue; if (ch.ih.some((q) => naIhrisku(q, t[0], t[2], 0.4))) { T.splice(i, 1); continue; } if (!t.presne) continue; const n = vCeste(t[0], t[2], 0.3); if (!n) continue; const x = t[0] + n[1] * (n[0] + 0.1), z = t[2] + n[2] * (n[0] + 0.1); if (n[0] < 3.6 && inC(x, z) && !vCeste(x, z, 0.3)) { t[0] = x; t[2] = z; t[1] = this.at(x, z)[0] - 0.12; } else T.splice(i, 1); }
    const TU = portaly(segs), LP = []; if (!this.len) for (const t of tiles) for (const f of t.transportation || []) { if (f.t !== 2 || f.b || !(ROADS[f.c] >= 4 && ROADS[f.c] <= 8) || f.x1 < ox || f.x0 > ox + C || f.z1 < oz || f.z0 > oz + C) continue; for (const g of f.r) { let zb = hash2(Math.round(g[0]), Math.round(g[1])) % 30; for (let i = 2; i < g.length; i += 2) { const dx = g[i] - g[i - 2], dz = g[i + 1] - g[i - 1], L = Math.hypot(dx, dz) || 1; for (; zb < L && LP.length < 36; zb += 38) { const o = sirka(f) / 2 + 1.3; let sd = 1, x, z; for (const e of [1, -1]) { x = g[i - 2] + dx * zb / L - dz / L * o * e; z = g[i - 1] + dz * zb / L + dx / L * o * e; sd = e; if (!vCeste(x, z, 0.4)) break; sd = 0; } if (!sd || !inC(x, z) || nearT(x, z, 6) || (TU.length && vKlenbe(TU, x, z, this.at(x, z)[0] - 1, 0)) || T.some((t) => (t.presne || t[7]) && Math.hypot(t[0] - x, t[2] - z) < 1.2) || LP.some((q) => Math.hypot(q[0] - x, q[2] - z) < 24) || !ch.hs.some((h) => x > h.x0 - 34 && x < h.x1 + 34 && z > h.z0 - 34 && z < h.z1 + 34) || ch.hs.some((h) => x > h.x0 - 0.6 && x < h.x1 + 0.6 && z > h.z0 - 0.6 && z < h.z1 + 0.6) || domy.some((h) => Math.abs(h.c[0] - x) < h.r + 1 && Math.abs(h.c[1] - z) < h.r + 1 && odBudovy(h, x, z) < 0.6)) continue; LP.push([x, this.at(x, z)[0], z, dz / L * sd, -dx / L * sd]); } zb -= L; } } }
    const hr = (x, z) => this.at(Math.min(ox + C - 0.01, Math.max(ox, x)), Math.min(oz + C - 0.01, Math.max(oz, z)))[0], LV = this.up ? LP.filter((q) => !this.up.skr('lampa', q[0], q[2])) : LP, QL = (ch.lp = LV).map(([x, y, z, nx, nz]) => { const st = (x0, y0, z0, x1, y1, z1, r) => { const k = Math.abs(y1 - y0) > 1; for (const [a, b] of k ? [[r, 0], [0, r], [-r, 0], [0, -r]] : [[0, 1], [0, -1]]) { const n = k ? [Math.sign(a), 0, Math.sign(b)] : [0, b, 0], T = k ? [[x0 + a - b, y0, z0 + b + a], [x0 + a + b, y0, z0 + b - a], [x1 + a + b, y1, z1 + b - a], [x1 + a - b, y1, z1 + b + a]] : [[x0 - nz * r, y0 + b * r, z0 + nx * r], [x0 + nz * r, y0 + b * r, z0 - nx * r], [x1 + nz * r, y1 + b * r, z1 - nx * r], [x1 - nz * r, y1 + b * r, z1 + nx * r]]; for (const w of [0, 1, 2, 0, 2, 3, 2, 1, 0, 3, 2, 0]) { const v = T[w]; B.p.push(v[0] - ox, v[1], v[2] - oz); B.n.push(...n); B.c.push(0.2, 0.21, 0.22); B.u.push(0, 0.1, 0); } } }; st(x, y - 0.3, z, x, y + 6, z, 0.055); st(x, y + 6, z, x + nx * 1.3, y + 6.15, z + nz * 1.3, 0.09); const X = x + nx * 1.3, Z = z + nz * 1.3, R = 9; return [X - ox, y + 6.02, Z - oz, [hr(X - R, Z - R), hr(X + R, Z - R), hr(X + R, Z + R), hr(X - R, Z + R)]]; });
    const naCeste = (x, z) => CE.some(([a, b, c, d, w]) => { if (Math.max(a, c) < x - w || Math.min(a, c) > x + w || Math.max(b, d) < z - w || Math.min(b, d) > z + w) return false; const dx = c - a, dz = d - b, k = Math.max(0, Math.min(1, ((x - a) * dx + (z - b) * dz) / (dx * dx + dz * dz || 1e-9))); return Math.hypot(a + dx * k - x, b + dz * k - z) < w; });
    /** bod plota priblízko koľaje sa odsunie na 3,1 m od nej; medzi dvoma koľajami plot nie je */
    const vedlaK = (p) => { let D = 3.1, X = 0, Z = 0; for (let kolo = 0; kolo < 2; kolo++) { D = 3.1 - kolo * 0.2; let n = 0; for (const s of segs) { if (s[6] === 2 || Math.max(s[0], s[2]) < p[0] - 4 || Math.min(s[0], s[2]) > p[0] + 4 || Math.max(s[1], s[3]) < p[1] - 4 || Math.min(s[1], s[3]) > p[1] + 4) continue; const dx = s[2] - s[0], dz = s[3] - s[1], k = Math.max(0, Math.min(1, ((p[0] - s[0]) * dx + (p[1] - s[1]) * dz) / (dx * dx + dz * dz || 1e-9))), x = p[0] - s[0] - dx * k, z = p[1] - s[1] - dz * k, d = Math.hypot(x, z); if (d < D) { D = d; X = x; Z = z; n = 1; } } if (!n) return p; if (kolo || D < 0.6) return null; const f = 3.1 / D - 1; p = [p[0] + X * f, p[1] + Z * f]; } return null; };
    yield; const plt = ploty(plotyV(okr, this.net, cx, cz), B, ox, oz, hr, ...[4.5, 0.3].map((od) => (x, z) => !nearT(x, z, 2.6) && !(TU.length && vKlenbe(TU, x, z, this.at(x, z)?.[0] ?? 1e9, 0)) && !naCeste(x, z) /* plot nejde cez cestu */ && !(mos.length && this.mosty.naMoste(mos, x, z, od)) && !ch.hs.some((h) => x > h.x0 && x < h.x1 && z > h.z0 && z < h.z1 && vnutri(Array.from({ length: h.n }, (_, i) => [h.g[2 * i], h.g[2 * i + 1]]), x, z))).flatMap((f, i) => (i ? [vedlaK, (p, ux, uz) => stenaPri(p[0], p[1], ux, uz, segs, mos, this.mosty, hr), f] : [f])));
    const grp = new THREE.Group(); if (QL.length) { const l = lampy(QL); grp.add(l); grp.userData.kaluze = l.children.find((o) => o.isMesh); } for (const m of plt) { m.userData.plot = 1; grp.add(m); } if (B.p.length) { const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(B.p, 3)); q.setAttribute('normal', new THREE.Float32BufferAttribute(B.n, 3)); q.setAttribute('color', new THREE.Float32BufferAttribute(B.c, 3)); q.setAttribute('wuv', new THREE.Float32BufferAttribute(B.u, 3)); const o = new THREE.Mesh(q, this.wall); o.castShadow = o.receiveShadow = true; grp.add(o); }
    if (B.vk) grp.add(vystrazne(B.vk)); // červené svetlá na komínoch z mapy
    travertin(grp, this.net, ox, oz, inC, (x, z) => this.zem(Math.min(ox + C - 0.01, Math.max(ox, x)), Math.min(oz + C - 0.01, Math.max(oz, z))), this.deckM);
    if (mos.length) { yield; yield* this.mosty.kresli(grp, mos, ox, oz, inC); yield; } ch.mo = mos.filter((M) => { const q = M.B[M.B.length >> 1]; return inC(q[0], q[1]); }); if (grp.children.length) { ch.bld = grp; ch.G.add(grp); }
    yield; const PL = []; for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) PL.push(...plotyV(okr, this.net, cx + a, cz + b)); for (const q of this.okolie ? this.okolie.ploty() : []) if (q[0] > ox - 30 && q[0] < ox + C + 30 && q[1] > oz - 30 && q[1] < oz + C + 30) PL.push([PLOT.PLETIVO, 2, ...q]);
    const stoz = this.stoziare(ox, oz, ch); ch.stoz = stoz.length; const TS = ch.trees = this.mimoDomov(this.mimoPlotov((this.len ? T.slice(0, uloz) : T).filter((t) => t.presne === 2 || (!naCeste(t[0], t[2]) && !this.priemysel.naCiare(t[0], t[2]))), PL, stoz, segs, (x, z) => { if (!inC(x, z)) return false; const a = this.at(x, z); return a[2] < 90 && a[1] >= 30 && !naCeste(x, z) && !(mos.length && this.mosty.naMoste(mos, x, z)); }), domy.concat(this.world.buildings.filter((b) => b.c[0] > ox - b.r - 14 && b.c[0] < ox + C + b.r + 14 && b.c[1] > oz - b.r - 14 && b.c[1] < oz + C + b.r + 14))); if (TU.length) ch.trees = TS.filter((t) => !vKlenbe(TU, t[0], t[2], this.at(t[0], t[2])[0], t[7] ? 0 : this.trees.types[t[3]].W * t[4] * 0.5)); this.usad(ch, ox, oz);
    if (this.vrstvy) { if (ch.imp) ch.imp.layers.set(VR.stromy); if (ch.bld) ch.bld.traverse((o) => o.layers.set(o.userData.most ? 0 : VR.domy)); }
  }

  /** zakrýva niečo úsečku a → b? (domy a staničné budovy s odstupom m) */
  hit(ax, ay, az, bx, by, bz, m = 1.3, bez = null) {
    const x0 = Math.min(ax, bx) - m, x1 = Math.max(ax, bx) + m, z0 = Math.min(az, bz) - m, z1 = Math.max(az, bz) + m, L = [];
    for (let i = Math.floor(x0 / C); i <= Math.floor(x1 / C); i++) for (let j = Math.floor(z0 / C); j <= Math.floor(z1 / C); j++) { const c = this.ch.get(i + ',' + j); if (c) for (const h of c.hs) if (h.x1 > x0 && h.x0 < x1 && h.z1 > z0 && h.z0 < z1) L.push(h); }
    for (const b of this.world.buildings) if (b.c[0] + b.r > x0 && b.c[0] - b.r < x1 && b.c[1] + b.r > z0 && b.c[1] - b.r < z1 && !(bez && bez(b))) L.push(b.box || (b.box = { g: b.pts.flat().concat(b.pts[0]), n: b.pts.length, top: b.y + Math.max(1, b.l) * 3.5 + 5.5 }));
    if (!L.length) return false; const D = Math.hypot(bx - ax, by - ay, bz - az), k = Math.ceil(D / 0.8);
    for (let s = 0; s <= k; s++) { const t = k ? s / k : 0 /* jeden bod */, x = ax + (bx - ax) * t, y = ay + (by - ay) * t, z = az + (bz - az) * t; for (const h of L) { if (y > h.top + 0.8) continue; let inside = false, near = false; const g = h.g; for (let i = 0; i < h.n; i++) { const p = g[2 * i], q = g[2 * i + 1], u = g[2 * i + 2], v = g[2 * i + 3]; if ((q > z) !== (v > z) && x < (u - p) * (z - q) / (v - q) + p) inside = !inside; const dx = u - p, dz = v - q, f = Math.max(0, Math.min(1, ((x - p) * dx + (z - q) * dz) / (dx * dx + dz * dz || 1e-9))); if (Math.hypot(p + dx * f - x, q + dz * f - z) < m) near = true; } if (inside || near) return true; } }
    return false;
  }

  // ------------------------------------------------------------ hory: jedna sieť do 36 km
  farInit() {
    const N = this.fN = 401, g = new THREE.BufferGeometry(), I = []; this.fU = new Float32Array(N); for (let i = 0; i < N; i++) { const u = (i / (N - 1)) * 2 - 1; this.fU[i] = Math.sign(u) * (7000 * Math.abs(u) + 29000 * u * u); }
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * N * 3), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(N * N * 3), 3));
    for (let j = 0; j < N - 1; j++) for (let i = 0; i < N - 1; i++) { const a = j * N + i; I.push(a, a + N, a + 1, a + 1, a + N, a + N + 1); } g.setIndex(I);
    this.far = new THREE.Mesh(g, farMat()); this.far.frustumCulled = false; this.far.visible = false; this.scene.add(this.far); this.fC = null; this.fJob = null;
  }
  farUpdate(x, z, uz = 0) { // uz = koľko ms už v tejto snímke zabrala stavba štvorcov
    if (this.fJob) { const t0 = performance.now(); while (performance.now() - t0 < (this.fast ? 40 : this.stoji ? this.podiel : Math.max(1, 4 - uz))) if (this.fJob.next().done) { this.fJob = null; break; } return; }
    const gx = Math.round(x / 1500) * 1500, gz = Math.round(z / 1500) * 1500; if (this.fC && this.fC[0] === gx && this.fC[1] === gz && !this.fRe) return;
    const T = this.t, D = [], Vv = []; let wait = false;
    for (const [zz, R, A, fn] of [[10, 36000, D, 'dem'], [12, 9000, D, 'dem'], [12, 9000, Vv, 'vec'], [9, 36000, Vv, 'vec']]) for (let a = Math.floor(T.tx(gx - R, zz)); a <= Math.floor(T.tx(gx + R, zz)); a++) for (let b = Math.floor(T.ty(gz - R, zz)); b <= Math.floor(T.ty(gz + R, zz)); b++) { const t = T[fn](zz, a, b); A.push(t); if (!t.ok) wait = true; }
    for (const [zz, R] of [[ZP, 9000], [ZD, 36000]]) for (const t of dlazdice(T, zz, gx - R, gz - R, gx + R, gz + R)) if (!t.ok) wait = true;
    for (const t of dlazdice(T, ZL, gx - 9000, gz - 9000, gx + 9000, gz + 9000, 'les').concat(dlazdice(T, ZK, gx - 36000, gz - 36000, gx + 36000, gz + 36000, 'koso'))) if (!t.ok) wait = true;
    if (wait || polia(T, gx - 9000, gz - 9000, gx + 9000, gz + 9000).caka) return; this.fC = [gx, gz]; this.fRe = false; this.fJob = this.farBuild(gx, gz, Vv);
  }
  * farBuild(gx, gz, vec) {
    let t0 = performance.now(); const dost = () => performance.now() - t0 > 1.5; // jedna dávka trvá najviac asi 1,5 ms
    const N = this.fN, U = this.fU, T = this.t, img = {}; let ulice = [];
    for (const [zz, R, S] of [[9, 36000, 1024], [12, 9000, 2048]]) { // povrch pre diaľku: rovnaká mapa, menšia mierka
      const c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d', { willReadFrequently: true }), k = S / (2 * R), nul = { fill() {}, save() {}, restore() {}, clip() {}, transform() {}, fillRect() {} }; g.fillStyle = '#5a7030'; g.fillRect(0, 0, S, S); g.setTransform(k, 0, 0, k, (R - gx) * k, (R - gz) * k); const hned = () => g.getImageData(0, 0, 1, 1); // prehliadač kreslenie odkladá a potom ho dobieha naraz, preto sa vykoná po častiach
      const F = (l) => vec.filter((t) => t.ok === 1 && t.z === zz).flatMap((t) => t.data[l] || []), f1 = (f, col) => { g.fillStyle = col; g.fill(pathOf(f), 'evenodd'); }; let q = 0;
      const PAR = zz === 12 ? polia(T, gx - R, gz - R, gx + R, gz + R) : null;
      for (const f of F('landcover')) if (f.t === 3 && f.c === 'farmland' && !(PAR && PAR.je && !PAR.osm(f))) { if (zz === 12) fields(g, nul, f, Math.max(gx - R, f.x0), Math.max(gz - R, f.z0), Math.min(2 * R, Math.max(f.x1 - f.x0, f.z1 - f.z0)), false); else f1(f, ['#8a8a42', '#96904c', '#6f7f36'][Math.abs(Math.round(f.x0)) % 3]); if (++q % 4 === 0) { hned(); if (dost()) { yield; t0 = performance.now(); } } } yield;
      for (const t of dlazdice(T, zz === 12 ? ZP : ZD, gx - R, gz - R, gx + R, gz + R)) if (t.ok === 1) { yield* dotravni(g, T, t, '#5a7030', '#2a3a1c'); hned(); yield; }
      if (PAR) for (const f of PAR.F) { f1(f, CROPS[f.pl][0]); if (dost()) { yield; t0 = performance.now(); } }
      for (const f of F('landuse')) if (f.t === 3) { if (f.c === 'residential') f1(f, '#67763c'); else if (f.c === 'industrial' || f.c === 'quarry' || f.c === 'commercial') f1(f, '#85837c'); if (dost()) { yield; t0 = performance.now(); } } yield;
      if (zz === 12) { const kde = overeneLesy(T, gx - R, gz - R, gx + R, gz + R); if (kde) { g.save(); g.clip(kde, 'nonzero'); for (const t of dlazdice(T, ZP, gx - R, gz - R, gx + R, gz + R)) if (t.ok === 1) { yield* dotravni(g, T, t, null, '#33451f'); hned(); yield; } g.restore(); } } // les v priemyselnej zóne ani zďaleka nie je sivý
      for (const f of F('landcover')) if (f.t === 3) { if (f.c === 'wood') f1(f, '#33451f'); if (dost()) { yield; t0 = performance.now(); } } yield;
      for (const t of dlazdice(T, ZK, gx - R, gz - R, gx + R, gz + R, 'koso')) if (t.data) { yield* doDialky(g, T, t); hned(); yield; t0 = performance.now(); }
      for (const f of F('landcover')) if (f.t === 3 && f.c === 'rock') { f1(f, '#8b877c'); if (dost()) { yield; t0 = performance.now(); } } yield;
      if (zz === 12) { ulice = F('transportation').filter((f) => f.t === 2 && ROADS[f.c] >= 5 && ROADS[f.c] < 8 && !f.b); g.lineCap = 'round'; for (const f of F('transportation')) if (f.t === 2 && ROADS[f.c] >= 5 && f.b !== 'tunnel') { g.strokeStyle = '#77756e'; g.lineWidth = Math.max(ROADS[f.c] < 6 ? 7 : 9, ROADS[f.c]); g.stroke(pathOf(f)); if (dost()) { yield; t0 = performance.now(); } } for (const f of F('waterway')) if (f.t === 2 && f.c === 'river') { g.strokeStyle = '#0000ff'; g.lineWidth = 12; g.stroke(pathOf(f)); } }
      for (const f of F('water')) if (f.t === 3) f1(f, '#0000ff'); if (this.up && this.up.let) this.up.let.maluj(g, null, gx - R, gz - R, gx + R, gz + R, k); yield; const bd = new Uint8ClampedArray(S * S * 4); for (let y = 0; y < S; y += 128) { bd.set(g.getImageData(0, y, S, 128).data, y * S * 4); yield; } img[zz] = { c, d: bd, R, S };
    }
    const pick = (q, x, z) => { const i = Math.min(q.S - 1, Math.max(0, Math.floor((x - gx + q.R) / (2 * q.R) * q.S))), j = Math.min(q.S - 1, Math.max(0, Math.floor((z - gz + q.R) / (2 * q.R) * q.S))); return (j * q.S + i) * 4; };
    const hh = new Float32Array(N * N), px = new Float64Array(N), p2 = new Float64Array(N); for (let i = 0; i < N; i++) { px[i] = T.tx(gx + U[i], 10) * 512 - 0.5; p2[i] = T.tx(gx + U[i], 12) * 512 - 0.5; }
    const smp = (zz, u, v) => { const a = Math.floor(u), J = Math.floor(v), fa = u - a, fv = v - J, get = (i, j) => { const t = T.d.get(zz + '/' + (i >> 9) + '/' + (j >> 9)); return t && t.ok === 1 ? t.data.h[(j & 511) * 512 + (i & 511)] : NaN; }; return (get(a, J) * (1 - fa) + get(a + 1, J) * fa) * (1 - fv) + (get(a, J + 1) * (1 - fa) + get(a + 1, J + 1) * fa) * fv; };
    for (let j = 0; j < N; j++) {
      const z = gz + U[j], v = T.ty(z, 10) * 512 - 0.5, v2 = T.ty(z, 12) * 512 - 0.5;
      for (let i = 0; i < N; i++) { const nr = Math.abs(U[i]) < 8800 && Math.abs(U[j]) < 8800; let h = nr ? smp(12, p2[i], v2) : smp(10, px[i], v); if (h !== h) h = smp(10, px[i], v); if (h !== h) h = 0; const q = nr ? img[12] : img[9], o = pick(q, gx + U[i], z); if (q.d[o] === 42 && q.d[o + 1] === 58) h += 9 + hash2(i + gx, j + gz) % 5; hh[j * N + i] = h; }
      if (dost()) { yield; t0 = performance.now(); }
    }
    for (let j = 1; j < N - 1; j++) for (let i = 1; i < N - 1; i++) { // poistka: osamotený bod vysoko nad všetkými susedmi nie je kopec, ale chybná výška (tatranské štíty vyčnievajú najviac 1,45 násobku rozostupu bodov); na Mobile by z neho bol ihlan široký pol kilometra
      const k = j * N + i, m = Math.max(hh[k - 1], hh[k + 1], hh[k - N], hh[k + N]), c = Math.min(U[i + 1] - U[i], U[j + 1] - U[j]); if (hh[k] - m > Math.max(120, c * 1.6)) hh[k] = (hh[k - 1] + hh[k + 1] + hh[k - N] + hh[k + N]) / 4;
    }
    const g = this.far.geometry, P = g.attributes.position.array.slice(), M = g.attributes.normal.array.slice();
    for (let j = 0; j < N; j++) { for (let i = 0; i < N; i++) {
      const k = j * N + i, i0 = Math.max(0, i - 1), i1 = Math.min(N - 1, i + 1), j0 = Math.max(0, j - 1), j1 = Math.min(N - 1, j + 1), nx = (hh[j * N + i0] - hh[j * N + i1]) / (U[i1] - U[i0]), nz = (hh[j0 * N + i] - hh[j1 * N + i]) / (U[j1] - U[j0]), l = Math.hypot(nx, 1, nz);
      const d = Math.hypot(U[i], U[j]); P[3 * k] = U[i]; P[3 * k + 1] = hh[k] - 2 - d * d / 12742000; P[3 * k + 2] = U[j]; M[3 * k] = nx / l; M[3 * k + 1] = 1 / l; M[3 * k + 2] = nz / l;
    } if (dost()) { yield; t0 = performance.now(); } }
    // lesy na vzdialených svahoch: s diaľkou redšie a väčšie stromy. Mriežka 18,75 m delí 1500 m, preto stromy po prestavbe okolia ostanú na svojich miestach
    const TT = [], HH = (x, z) => { const inv = (v) => { const a = Math.abs(v), u = (-7000 + Math.sqrt(7000 * 7000 + 4 * 29000 * a)) / 58000; return (Math.sign(v) * u + 1) / 2 * (N - 1); }, u = inv(x), v = inv(z), i = Math.min(N - 2, Math.floor(u)), j = Math.min(N - 2, Math.floor(v)), a = u - i, b = v - j, k = j * N + i; return (hh[k] * (1 - a) + hh[k + 1] * a) * (1 - b) + (hh[k + N] * (1 - a) + hh[k + N + 1] * a) * b; };
    const FR = this.stromyD ? (this.stromyD > this.range ? Math.min(7500, this.stromyD + 1100) : 1) : this.full ? Math.min(8700, Math.max(7500, this.range + 2500)) : 5500, SP = 18.75, HS = [], riedko = this.podD ? 55 : 21; /* Mobil: koľko percent stromov lesa stojí v diaľke; s podrobnou diaľkou viac, aby les nebol len tmavá plocha */
    // domy v diaľke stoja v radoch pri skutočných uliciach z mapy (PC a PC Ultra); obsad = obsadené políčka 14 m, aby sa neprekrývali
    const obsad = new Set(), volne = (x, z) => { const i = Math.round(x / 14), j = Math.round(z / 14); for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if (obsad.has((i + a) * 1e6 + j + b)) return false; return true; };
    if (this.dens > 0.6 && this.full) for (const f of ulice) { if (f.x1 < gx - FR || f.x0 > gx + FR || f.z1 < gz - FR || f.z0 > gz + FR) continue; if (dost()) { yield; t0 = performance.now(); }
      for (const L of f.r) for (let i = 2, zv = 9; i < L.length; i += 2) { const ax = L[i - 2], az = L[i - 1], ux = L[i] - ax, uz = L[i + 1] - az, l = Math.hypot(ux, uz); if (l < 0.5) continue; let d = zv; for (; d < l; d += 22) for (const s of [-1, 1]) {
        const x = ax + ux * d / l - uz / l * 14 * s, z = az + uz * d / l + ux / l * 14 * s, X = x - gx, Y = z - gz, dd = X * X + Y * Y, h = hash2(Math.round(x / 3), Math.round(z / 3)); if (dd > FR * FR || (h >>> 6) % 100 < 22) continue; const o = pick(img[12], x, z), I = img[12].d; if (Math.abs(I[o] - 103) > 14 || Math.abs(I[o + 1] - 118) > 2 || I[o + 2] > 104 || !volne(x, z)) continue;
        obsad.add(Math.round(x / 14) * 1e6 + Math.round(z / 14)); HS.push([X, HH(X, Y) - 2.6 - dd / 12742000, Y, Math.atan2(uz, ux), (h >>> 9) % 100 / 100, (h >>> 13) % 100 / 100, 0.8 + (h >>> 17) % 60 / 100]); } zv = d - l; } }
    if (this.dens > 0.6 || this.podD) for (let z = -Math.floor(FR / SP) * SP; z < FR; z += SP) { for (let x = -Math.floor(FR / SP) * SP; x < FR; x += SP) { if ((TT.length & 63) === 63 && dost()) { yield; t0 = performance.now(); } const h = hash2(Math.round((gx + x) / SP), Math.round((gz + z) / SP)), X = x + h % SP, Y = z + (h >>> 8) % SP, o = pick(img[12], gx + X, gz + Y), I = img[12].d, dd = X * X + Y * Y; if (dd > FR * FR) continue;
      const ves = I[o] === 103 && I[o + 1] === 118; if (ves) { // mesto a dedina: domy v radoch pri uliciach, medzi nimi stromy tam, kde ich vidí satelit (Mobil má len domy, ako doteraz)
        if ((h >>> 6) % 100 < (this.full ? 7 : 21)) { if (!this.full || volne(gx + X, gz + Y)) HS.push([X, HH(X, Y) - 2.6 - dd / 12742000, Y, (h >>> 3) % 628 / 100, (h >>> 9) % 100 / 100, (h >>> 13) % 100 / 100, 0.8 + (h >>> 17) % 60 / 100]); continue; }
        if (!this.full || (h >>> 20) % 100 > (strom(T, gx + X, gz + Y) ? 60 : 9) || !volne(gx + X, gz + Y)) continue; /* mimo satelitných stromov len občas strom v záhrade */
      } else if (I[o] !== 42 || I[o + 1] !== 58 || (h >>> 20) % 100 > (this.full ? 100 - 75 * Math.max(0, Math.min(1, (Math.sqrt(dd) - 3000) / 1800)) - (dd > 2.5e7 ? 12 : 0) : riedko)) continue; const y = HH(X, Y) - 13 + (ves ? 10.4 : 0) - (X * X + Y * Y) / 12742000; TT.push([gx + X, y, gz + Y, ((d) => d >= 0 ? d : ((kr) => (Math.sin((gx + X) * 0.006 + 1.3) + Math.cos((gz + Y) * 0.0075)) * 0.29 + 0.5 < kr.p ? kr.i[(h >>> 4) % kr.i.length] : kr.l[(h >>> 4) % kr.l.length])(this.kraj(gx + X, gz + Y, y + 13)))(this.drevina(gx + X, gz + Y, y + 13)), (((h >>> 20) % 100 < 26 ? 1.25 : 0.95) + (h >>> 12) % 60 / 100) * (ves ? 0.72 : 1), (h % 628) / 100, 0.7 + (h >>> 16) % 30 / 100]); } if (dost()) { yield; t0 = performance.now(); } }
    yield; if (this.farT) { this.scene.remove(this.farT); this.farT.geometry.dispose(); } this.farT = this.trees.impostors(TT, gx, gz, true); this.farT.position.set(gx, 0, gz); this.scene.add(this.farT); if (this.vrstvy) this.farT.layers.set(VR.stromy);
    yield; if (this.farH) { this.scene.remove(this.farH); this.farH.geometry.dispose(); } { const G = new THREE.InstancedBufferGeometry(), a = new Float32Array(HS.length * 4), b = new Float32Array(HS.length * 4); HS.forEach((h, i) => { a.set(h.slice(0, 4), i * 4); b.set([h[4], h[5], 0, h[6]], i * 4); }); G.setAttribute('position', this.fh.p); G.setAttribute('normal', this.fh.n); G.setAttribute('ro', this.fh.c); G.setAttribute('ia', new THREE.InstancedBufferAttribute(a, 4)); G.setAttribute('ib', new THREE.InstancedBufferAttribute(b, 4)); G.instanceCount = HS.length; this.farH = new THREE.Mesh(G, this.fh.m); this.farH.frustumCulled = false; this.farH.position.set(gx, 0, gz); this.scene.add(this.farH); }
    yield; const RR = this.spaj && this.spaj.renderer, fT = {}; if (RR) for (const z of [12, 9]) { fT[z] = yield* postupne(RR, img[z].d, img[z].S); yield; } const tx = (c) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }; for (const [u, z] of [[SHARE.uFa, 12], [SHARE.uFb, 9]]) { if (u.value) u.value.dispose(); u.value = fT[z] || tx(img[z].c); } SHARE.uFc.value.set(gx, gz);
    g.attributes.position.array.set(P); g.attributes.normal.array.set(M); for (const a of ['position', 'normal']) g.attributes[a].needsUpdate = true; this.far.position.set(gx, 0, gz); this.far.visible = true;
  }

  lodOf(d, old) { const q = this.full ? [340, 1000] : [250, 900], h = 60; /* Mobil: jemná sieť len pri vlaku, ďalej stačí 5 m */ if (old === 0 && d < q[0] + h) return 0; if (d < q[0]) return 0; if (old === 1 && d < q[1] + h) return 1; return d < q[1] ? 1 : !this.dialka || d < (old === 3 ? DALEKO - h : DALEKO + h) ? 2 : 3; } /* 3 = ako 2, len s polovičným obrázkom zeme: ďaleké štvorce zaberú štvrtinu pamäte karty */

  /** vzdialenosť s ohľadom na trať vpredu: pás pri koľaji sa pripraví skôr a hneď v plných detailoch */
  eff(X, Y, d) { let e = d; for (const w of this.way || []) { if (w[2] > (this.ah || 0)) break; const q = Math.hypot(X - w[0], Y - w[1]); if (q < 420) e = Math.min(e, q + Math.max(0, w[2] - (this.full ? 850 : 500))); } return e; }

  /** vzdialenosť celku 4 × 4 štvorce, do ktorého štvorec patrí */
  blok(x, z, o) { const S = C * 4, a = Math.floor(x / 4) * S, b = Math.floor(z / 4) * S; return Math.hypot(Math.max(0, a - o.x, o.x - a - S), Math.max(0, b - o.z, o.z - b - S)); }
  /** štvorec sa nestavia? Pri veľkej dohľadnosti sa stavajú a rušia celé bloky, aby sa dali v diaľke spojiť a kresliť naraz */
  mimo(x, z, d, o) { return this.celky ? this.blok(x, z, o) > this.range - 100 : d > this.range + 100; }

  /** koľko ms smie trvať dávka stavania: kým je okolie hotové až po okraj, stačí málo; keď jazda okraj dobieha, pridá sa. 0 = blízko, rozhodne volajúci */
  davka() { const k = this.pokial / this.range; return this.pokial <= 1200 ? 0 : k > 0.95 ? 1 : k > 0.88 ? 1.6 : k > 0.75 ? 2.2 : 2.8; }

  /** plno = false: medzi snímkami pri vysokom FPS sa len dostavia rozrobené štvorce, okolie sa prechádza až v ďalšej */
  update(cam, center, sky, dt, plno = true) {
    this.oko = cam;
    SHARE.uT.value += dt; SHARE.uSun.value.copy(sky.dir); SHARE.uSunC.value.copy(sky.u.sunC.value).multiplyScalar(Math.max(0, 1 - 1.06 * (sky.sivo || 0))); /* pod mrakmi sa slnko na vode neleskne */ SHARE.uZen.value.copy(sky.u.zen.value); SHARE.uHor.value.copy(sky.u.hor.value); SHARE.uNight.value = sky.night; { const l = (c) => 0.21 * c.r + 0.72 * c.g + 0.07 * c.b; SHARE.uSvet.value = Math.min(1, (l(sky.sun.color) * sky.sun.intensity * Math.max(0, sky.dir.y) + l(sky.hemi.color) * sky.hemi.intensity) / 1.2); } /* svetlo, ktoré dopadá na zem; podľa neho tmavne voda */ SHARE.uSvit.value = svieti(sky.hour ?? 12); lampyNoc(sky.night); SHARE.uCam.value.copy(cam);
    this.dtZ = (this.dtZ || 0) + dt; const zlava = plno && !this.fast && (this.stoji ? !!this.todo : this.pokial > 1200) && this.dtZ < 0.06; /* okolie je pripravené ďaleko dopredu alebo vlak stojí: stačí ho prejsť asi 15-krát za sekundu */ this.podiel = dt < 0.03 ? Math.max(2.5, dt * 220) : Math.min(30, dt * 300); /* vlak stojí a okolie sa ešte dostavuje: na rýchlom počítači asi pätina snímky, na pomalom najviac tretina */
    if ((!plno || zlava) && !this.fast) {
      if (this.spaj && !this.vrstvy && this.spaj.rad.size > 24) this.spaj.zRadu(1.2, 8); // po načítaní čakajú na spojenie stovky štvorcov a každý sa dovtedy kreslí zvlášť: spájajú sa v každej snímke, nie len 15-krát za sekundu
      if (this.pocka) return; if (this.stoji && this.todo) { this.dostavaj(this.podiel); return; } if (this.rozrob) { if (!(this.robCh && this.ch.get(this.robCh.key) !== this.robCh.ch)) { const t0 = performance.now(), lim = this.davka() || 2.5; let q; do q = this.rozrob.next(); while (!q.done && performance.now() - t0 < lim); if (q.done) this.rozrob = null; } } return;
    } dt = this.dtZ; this.dtZ = 0; this.vys.update(cam, this, dt); this.priemysel.update(cam, this, dt); this.kostoly.update(cam, this, dt);
    if ((this.tSiet = (this.tSiet || 0) - dt) <= 0) { this.tSiet = 2; for (const t of this.t.obnov()) if (t.z === 14) { const x0 = this.t.mx(t.x, 14) - OKR, x1 = this.t.mx(t.x + 1, 14) + OKR, z0 = this.t.mz(t.y, 14) - OKR, z1 = this.t.mz(t.y + 1, 14) + OKR; for (const c of this.ch.values()) if ((c.cx + 1) * C > x0 && c.cx * C < x1 && (c.cz + 1) * C > z0 && c.cz * C < z1) { c.zle = 1; c.mp = null; } } } // po výpadku pripojenia sa krajina bez mapy postaví znova
    this.celky = this.range >= 1800 && !this.vrstvy; const R = Math.ceil(this.range / C) + (this.celky ? 5 : 1), cx = Math.floor(center.x / C), cz = Math.floor(center.z / C), todo = []; let hole = this.range - 40, miss = 0;
    for (let a = -R; a <= R; a++) for (let b = -R; b <= R; b++) {
      const X = (cx + a + 0.5) * C, Y = (cz + b + 0.5) * C, d = Math.hypot(X - center.x, Y - center.z); if (this.mimo(cx + a, cz + b, d, center)) { if (d <= this.range + 100) hole = Math.min(hole, Math.max(0, d - 145)); continue; } const c = this.ch.get((cx + a) + ',' + (cz + b)), e = this.eff(X, Y, d), l = this.lodOf(e, c ? c.lod : -1);
      if (!c) { if (d <= this.range + 100) { miss++; hole = Math.min(hole, Math.max(0, d - 145)); } todo.push([e, cx + a, cz + b, l]); } else { c.G.visible = true; if (c.lod !== l) todo.push([e + (l > c.lod ? 12000 : e < 900 ? 700 : 2500), cx + a, cz + b, l]); }
    }
    // za dohľadom: územie pri trati, kam vlak príde (zatiaľ sa nekreslí)
    const pre = new Set(); for (const w of this.way || []) { if (w[2] > this.ah) { if (w[2] % 900 === 0) { this.t.vec(14, Math.floor(this.t.tx(w[0], 14)), Math.floor(this.t.ty(w[1], 14))); this.t.dem(14, Math.floor(this.t.tx(w[0], 14)), Math.floor(this.t.ty(w[1], 14))); } continue; } for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) { const x = Math.floor(w[0] / C) + a, z = Math.floor(w[1] / C) + b, k = x + ',' + z; if (pre.has(k)) continue; const d = Math.hypot((x + 0.5) * C - center.x, (z + 0.5) * C - center.z); if (!this.mimo(x, z, d, center)) continue; pre.add(k); const c = this.ch.get(k); if (c) c.G.visible = false; else todo.push([d + 1500, x, z, 2]); } }
    // koľaje pribudli až po postavení štvorca: ak sa tým zmenila výška mosta, štvorec sa postaví znova
    if (this.pribudli && !miss) { this.pribudli = 0; for (const c of this.ch.values()) for (const m of c.mv || []) if (this.mosty.profil(m[0]).ver !== m[1]) { c.zle = 1; break; } }
    if (!miss) { const S = [...this.ch.values()]; for (let i = 0; i < 3 && S.length; i++) { const c = S[(this.km = ((this.km || 0) + 1) % S.length)]; if (!c.zle && c.mv.some((m) => this.mosty.profil(m[0]).ver !== m[1])) c.zle = 1; } } // výšky sa mohli spresniť aj neskôr
    for (const c of this.ch.values()) if (c.zle && c.G.visible && !todo.some((q) => q[1] === c.cx && q[2] === c.cz)) todo.push([300, c.cx, c.cz, c.lod]);
    todo.sort((p, q) => p[0] - q[0]); const t0 = performance.now(), lim = this.lahky ? this.lahky : this.fast ? this.lim || 60 : this.pocka ? 0 : this.stoji ? this.podiel : dt < 0.09 && this.pokial > 700 ? this.davka() || 3 : 5; /* v snímke, kde sa stavala stanica, terén počká */ let made = this.made || 0; this.made = 0; this.todo = this.stoji ? todo : null; this.ti = 0;
    if (this.robCh && (!this.rozrob || this.fast || this.ch.get(this.robCh.key) !== this.robCh.ch)) this.nechaj();
    if (this.fast) this.rozrob = null; else if (this.rozrob && lim) { for (;;) { const q = this.rozrob.next(); if (q.done) { this.rozrob = null; if (q.value) made++; break; } if (performance.now() - t0 > lim) break; } }
    if (!this.rozrob && performance.now() - t0 < lim) for (const [, x, z, l] of todo) { if (this.fast) { if (this.build(x, z, l)) made++; if (performance.now() - t0 > lim) break; continue; } const c = this.ch.get(x + ',' + z); if (c && c.lod === l && !c.zle) continue; const it = this.stavaj(x, z, l); let q; do q = it.next(); while (!q.done && performance.now() - t0 < lim); if (!q.done) { this.rozrob = it; break; } if (q.value) made++; if (performance.now() - t0 > lim) break; }
    for (const c of this.ch.values()) if (c.bld && c.bld.userData.kaluze) c.bld.userData.kaluze.visible = Math.hypot((c.cx + 0.5) * C - cam.x, (c.cz + 0.5) * C - cam.z) < 1100; // svetlo lámp na zemi z diaľky splýva so samotnou lampou
    for (const c of this.ch.values()) if (c.ihG && c.ihG.userData.drob) c.ihG.userData.drob.visible = Math.hypot((c.cx + 0.5) * C - cam.x, (c.cz + 0.5) * C - cam.z) < (this.ihD || 700); // bránky, siete a ploty z diaľky nevidno
    if ((this.stT = (this.stT || 0) + dt) > 0.12) { this.stT = 0; this.opravStromy(cam); } this.miss = miss; this.pokial = hole; SHARE.uHole.value = Math.max(0, hole);
    { const u = this.trees.u; let d = hole - u.uKr.value; u.uKb.value = this.range * 0.15; SHARE.uPod.value = this.podD ? 1 : 0; const D = this.stromyD || 0; SHARE.uFrS.value = u.uFr.value = D || (this.full ? Math.min(7600, Math.max(6400, this.range + 1400)) : 4400); if (D && D < hole) d = D - u.uKr.value; u.uKr.value = this.fast || u.uKr.value > 1e6 ? u.uKr.value + d : u.uKr.value + Math.max(-600 * dt, Math.min(130 * dt, d)); } // hranica skutočných stromov sa posúva plynulo, stromy pri nej postupne vyrastajú
    for (const [k, c] of this.ch) if (!pre.has(k) && (this.celky ? this.blok(c.cx, c.cz, center) > this.range + 50 : Math.hypot((c.cx + 0.5) * C - center.x, (c.cz + 0.5) * C - center.z) > this.range + 350)) { this.drop(c); this.ch.delete(k); }
    if (this.spaj && !this.vrstvy) this.spaj.update(cam, dt); // v map editore ostávajú štvorce samostatné
    this.farUpdate(center.x, center.z, performance.now() - t0); if ((this.pr = (this.pr || 0) + dt) > 10) { this.pr = 0; this.t.prune(center.x, center.z, 4.6); }
    if (made && this.blizko) { this.trees.last = null; this.blizko = false; }
  }
  /** vlak stojí a okolie sa ešte dostavuje: medzi prechodmi okolia sa v každej snímke chvíľu stavajú ďalšie štvorce zo zoznamu */
  dostavaj(lim) {
    const t0 = performance.now(); for (;;) {
      if (!this.rozrob) { const q = this.todo[this.ti++]; if (!q) return; const c = this.ch.get(q[1] + ',' + q[2]); if (c && c.lod === q[3] && !c.zle) continue; this.rozrob = this.stavaj(q[1], q[2], q[3]); }
      else if (this.robCh && this.ch.get(this.robCh.key) !== this.robCh.ch) return; let q; do q = this.rozrob.next(); while (!q.done && performance.now() - t0 < lim); if (!q.done) return; this.rozrob = null; if (q.value) this.made = (this.made || 0) + 1; if (performance.now() - t0 > lim) return;
    }
  }
  /** krytie mapy OSM na teréne (editor) */
  osmKrytie(k) { SHARE.uOsmK.value = k; krytieMosta(k); }
  /** rozrobený štvorec sa nedokončí: medzitým zmizol z okolia, alebo ho treba hneď celý */
  nechaj() { const { key, ch } = this.robCh; this.robCh = this.rozrob = null; if (this.ch.get(key) === ch) ch.zle = true; else this.drop(ch); if (this.stary) this.drop(this.stary); this.stary = null; }
  reset() { this.rozrob = this.robCh = this.todo = null; if (this.spaj) this.spaj.reset(); if (this.stary) { this.drop(this.stary); this.stary = null; } for (const c of this.ch.values()) this.drop(c); this.ch.clear(); ZVONY.clear(); }
  ready(center) { return this.miss === 0 || (this.miss < 12); }
}

function scaled(g, f) { // maska má polovičné rozlíšenie, kreslí sa rovnakými príkazmi
  const st = g.setTransform.bind(g), fr = g.fillRect.bind(g); let raw = true;
  return new Proxy(g, { get(t, k) { if (k === 'setTransform') return (a, b, c, d, e, h) => { raw = a === 1 && e === 0; st(a * f, b * f, c * f, d * f, e * f, h * f); }; const v = t[k]; return typeof v === 'function' ? v.bind(t) : v; }, set(t, k, v) { t[k] = v; return true; } });
}

// strechy: juh pálená škridla, sever tmavý plech a šindeľ
const RJ = [[0.33, 0.10, 0.05], [0.30, 0.085, 0.045], [0.26, 0.09, 0.05], [0.36, 0.13, 0.07], [0.17, 0.10, 0.07]], RS = [[0.10, 0.095, 0.09], [0.13, 0.05, 0.035], [0.07, 0.085, 0.075], [0.16, 0.12, 0.09], [0.24, 0.075, 0.045], [0.09, 0.075, 0.065]], PJ = [[0.65,0.63,0.56],[0.46,0.42,0.35],[0.69,0.58,0.39],[0.66,0.46,0.31],[0.79,0.79,0.78],[0.7,0.51,0.21],[0.71,0.72,0.71],[0.52,0.14,0.07],[0.52,0.51,0.48],[0.54,0.36,0.2],[0.69,0.38,0.09],[0.46,0.42,0.35],[0.65,0.63,0.56],[0.69,0.58,0.39],[0.66,0.46,0.31],[0.79,0.79,0.78],[0.77,0.72,0.46],[0.23,0.25,0.26],[0.7,0.51,0.21],[0.71,0.72,0.71],[0.46,0.42,0.35],[0.65,0.63,0.56],[0.52,0.14,0.07],[0.69,0.58,0.39]];
const PL = [[0.82,0.81,0.77],[0.69,0.67,0.63],[0.42,0.41,0.36],[0.73,0.58,0.34],[0.77,0.67,0.51],[0.58,0.56,0.49],[0.58,0.43,0.31],[0.73,0.44,0.21],[0.82,0.81,0.77],[0.55,0.31,0.17],[0.69,0.67,0.63],[0.42,0.41,0.36],[0.44,0.20,0.13],[0.70,0.47,0.20],[0.82,0.81,0.77],[0.73,0.58,0.34],[0.77,0.67,0.51],[0.58,0.56,0.49],[0.69,0.67,0.63],[0.25,0.26,0.18],[0.42,0.41,0.36],[0.82,0.81,0.77],[0.58,0.43,0.31],[0.74,0.64,0.33],[0.73,0.44,0.21],[0.73,0.58,0.34],[0.69,0.67,0.63],[0.82,0.81,0.77],[0.77,0.67,0.51],[0.58,0.56,0.49],[0.42,0.41,0.36],[0.47,0.52,0.34]], RF = [[0.24, 0.075, 0.045], [0.19, 0.06, 0.04], [0.10, 0.095, 0.09], [0.16, 0.09, 0.06], [0.28, 0.10, 0.055]];

const fract01 = (v) => v - Math.floor(v);
/** dom pri trati zblízka: vchod so schodmi a strieškou, parapety, pri poschodovom dome niekedy balkón */
function prieceli(tri, g, n, cw, gy, id, hi, base, h, mo, wall, RAM, SKL) {
  const R = [0, 0, 0], E = []; for (let i = 0; i < n; i++) { let a = [g[2 * i], g[2 * i + 1]], b = [g[2 * i + 2], g[2 * i + 3]]; if (cw > 0) [a, b] = [b, a]; const l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 2.2) continue; const tx = (b[0] - a[0]) / l, tz = (b[1] - a[1]) / l; E.push({ a, l, tx, tz, nx: -tz, nz: tx, m: Math.max(1, Math.round(l / 2.9)), y: gy(a[0] + tx * l / 2 - tz * 0.6, a[1] + tz * l / 2 + tx * 0.6) }); }
  if (!E.length) return; const P = (e, u, y, o) => [e.a[0] + e.tx * u + e.nx * o, y, e.a[1] + e.tz * u + e.nz * o], st = (a, b, c, d, k) => { tri(a, b, c, k, R, R, R); tri(a, c, d, k, R, R, R); };
  /** kváder pri stene: od u0 po u1, od y0 po y1, vystúpi o0 až o1 */
  const kv = (e, u0, u1, y0, y1, o0, o1, k, dno) => { st(P(e, u0, y0, o1), P(e, u1, y0, o1), P(e, u1, y1, o1), P(e, u0, y1, o1), k); st(P(e, u1, y0, o1), P(e, u1, y0, o0), P(e, u1, y1, o0), P(e, u1, y1, o1), k); st(P(e, u0, y0, o0), P(e, u0, y0, o1), P(e, u0, y1, o1), P(e, u0, y1, o0), k); st(P(e, u0, y1, o1), P(e, u1, y1, o1), P(e, u1, y1, o0), P(e, u0, y1, o0), k); if (dno) st(P(e, u0, y0, o0), P(e, u1, y0, o0), P(e, u1, y0, o1), P(e, u0, y0, o1), k); };
  const D = E.slice().sort((p, q) => (q.y + Math.min(q.l, 9) * 0.06) - (p.y + Math.min(p.l, 9) * 0.06))[0], r = D.l / D.m, BE = [0.42, 0.41, 0.38];
  // vchod medzi oknami, prah vo výške podlahy, schody až po terén
  { const j = D.m > 1 ? 1 + (id >>> 5) % (D.m - 1) : 0, u = D.m > 1 ? r * j : D.l > 3.4 ? 0.75 : -1; if (u > 0 && r > 2.1) { const w = 0.48, y = hi + 0.12, k = [[0.16, 0.08, 0.045], [0.60, 0.60, 0.58], [0.09, 0.09, 0.10], [0.22, 0.12, 0.06], [0.10, 0.16, 0.11]][(id >>> 7) % 5]; kv(D, u - w - 0.08, u + w + 0.08, y, y + 2.16, 0, 0.07, RAM); kv(D, u - w, u + w, y, y + 2.06, 0, 0.09, k); kv(D, u - 0.2, u + 0.2, y + 1.2, y + 1.85, 0, 0.1, SKL);
      const t = gy(...((q) => [q[0], q[2]])(P(D, u, 0, 1.4))), N = Math.max(1, Math.min(9, Math.round((y - t) / 0.17))); for (let i = 0; i < N; i++) kv(D, u - 0.75, u + 0.75, base - 0.3, y - i * 0.17, 0, 0.95 + i * 0.28, BE); if (id % 3) kv(D, u - 0.85, u + 0.85, y + 2.32, y + 2.42, 0, 1.05, id % 2 ? [0.10, 0.095, 0.09] : [0.26, 0.09, 0.05], 1); } }
  // parapety pod oknami
  const S = 2.95 / mo, y0 = hi + 0.35 / mo; for (const e of E) { const s = e.l / e.m; for (let i = 0; i < e.m; i++) for (let f = 0; f * S + 0.35 / mo + S * 0.7 < h; f++) { const u = s * (i + 0.5), w = s * 0.235; kv(e, u - w, u + w, y0 + S * (f + 0.245), y0 + S * (f + 0.262), 0, 0.11, [0.46, 0.46, 0.45]); } }
  // balkón na poschodí
  if (h > 5.1 && (id >>> 9) % 5 < 2) { const e = E.filter((q) => q.m > 1 && q !== D).sort((p, q) => q.l - p.l)[0] || (D.m > 2 ? D : null); if (e) { const s = e.l / e.m, i = (id >>> 11) % (e.m - 1), a = s * i + 0.25, b = s * (i + 2) - 0.25, y = y0 + S - 0.12, k = [[0.17, 0.09, 0.05], [0.50, 0.50, 0.49], [0.10, 0.10, 0.10]][(id >>> 6) % 3]; kv(e, a, b, y, y + 0.14, 0, 1.15, BE, 1);
      const zab = (u0, u1, o0, o1) => kv(e, u0, u1, y + 0.98, y + 1.05, o0, o1, k, 1); zab(a, b, 1.08, 1.14); zab(a, a + 0.06, 0, 1.1); zab(b - 0.06, b, 0, 1.1); const m = Math.round((b - a) / 0.3); for (let q = 0; q <= m; q++) { const u = a + (b - a - 0.05) * q / m; kv(e, u, u + 0.05, y + 0.14, y + 0.98, 1.09, 1.13, k); } } }
}
/** budova v priemyselnom areáli, o ktorej nemáme podrobný záznam: hala, prevádzková budova, sklad alebo búda podľa rozmerov; okrúhle sú nádrže a tie sa kreslia inak */
const vAreali = (g, n, f, x, z) => { let a = 0, o = 0; for (let i = 0; i < n; i++) { a += g[2 * i] * g[2 * i + 3] - g[2 * i + 2] * g[2 * i + 1]; o += Math.hypot(g[2 * i + 2] - g[2 * i], g[2 * i + 3] - g[2 * i + 1]); } a = Math.abs(a) / 2; if (n >= 7 && 4 * Math.PI * a / (o * o) > 0.9) return null; return { x, z, k: a > 900 ? DRUH.HALA : a < 45 ? DRUH.BUDA : f.h > 7 ? DRUH.UZITOK : DRUH.SKLAD, l: 0, s: 0, f: 0, w: 0, a: 0, h: 0, r: 0 }; };
/** približná hĺbka budovy; „bytovka“ v priemyselnom areáli je v skutočnosti hala (hlboká) alebo administratívna budova (úzka) */
const hlbka = (g, n) => { let a = 0, o = 0; for (let i = 0; i < n; i++) { const x = g[2 * i], z = g[2 * i + 1], X = g[2 * i + 2], Z = g[2 * i + 3]; a += x * Z - X * z; o += Math.hypot(X - x, Z - z); } return Math.abs(a) / Math.max(1, o); };
/** depo alebo hala, do ktorej koľaj vchádza stredom, ostane a dostane bránu; ostatné domy so stredom na koľaji sú chybou mapy */
function halaNadKolajou(q, g, n, segs) {
  if (!q || !(q.k === DRUH.HALA || q.k === DRUH.SKLAD || q.k === DRUH.UZITOK) || q.h < 4.8 || q.h > 26) return false; let a = 0, w = null, m = 0; for (let i = 0; i < n; i++) { const X = g[2 * i + 2] - g[2 * i], Z = g[2 * i + 3] - g[2 * i + 1], l = Math.hypot(X, Z); a += g[2 * i] * g[2 * i + 3] - g[2 * i + 2] * g[2 * i + 1]; if (l > m) { m = l; w = [X / l, Z / l]; } } if (Math.abs(a) / 2 < 150 || !w) return false;
  let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9; for (let i = 0; i < n; i++) { const u = g[2 * i] * w[0] + g[2 * i + 1] * w[1], v = g[2 * i + 1] * w[0] - g[2 * i] * w[1]; u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); } if (Math.min(u1 - u0, v1 - v0) < 6.5) return false;
  // koľaj musí byť od pozdĺžnych stien ďalej, než je prejazdný profil, a v hale musí mať aspoň 12 m
  const P = []; for (let i = 0; i < n; i++) P.push([g[2 * i], g[2 * i + 1]]); let dnu = 0; for (const s of segs) { if (s[6]) continue; const l = Math.hypot(s[2] - s[0], s[3] - s[1]); if (l < 0.5) continue; const x = (s[0] + s[2]) / 2, z = (s[1] + s[3]) / 2; if (!vnutri(P, x, z)) continue; const e = P.reduce((mm, p, i) => { const q2 = P[(i + 1) % n], X = q2[0] - p[0], Z = q2[1] - p[1], L = Math.hypot(X, Z) || 1; if (Math.abs((X * (s[2] - s[0]) + Z * (s[3] - s[1])) / L / l) < 0.8) return mm; const k = Math.max(0, Math.min(1, ((x - p[0]) * X + (z - p[1]) * Z) / (L * L))); return Math.min(mm, Math.hypot(p[0] + X * k - x, p[1] + Z * k - z)); }, 1e9); if (e < 1.7) return false; dnu += l; }
  return dnu > 12;
}
const ODSTUP = 1.95;
/** pôdorys z mapy býva o meter až dva vedľa: dom, ktorý by zasahoval do prejazdného profilu koľaje, sa odsunie; hala s koľajou dnu ostane */
function odKolaje(g, n, f, segs) {
  const S = segs.filter((s) => !s[6] && Math.max(s[0], s[2]) > f.x0 - 2 && Math.min(s[0], s[2]) < f.x1 + 2 && Math.max(s[1], s[3]) > f.z0 - 2 && Math.min(s[1], s[3]) < f.z1 + 2); if (!S.length) return null;
  const bod = (px, pz, ax, az, bx, bz) => { const dx = bx - ax, dz = bz - az, k = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / (dx * dx + dz * dz || 1e-9))); return [ax + dx * k, az + dz * k]; };
  const naj = (u, w) => { let m = 1e9, v = null; const skus = (hx, hz, kx, kz) => { const d = Math.hypot(hx - kx, hz - kz); if (d < m) { m = d; v = [hx - kx, hz - kz]; } };
    for (const s of S) for (let i = 0; i < n; i++) { const ax = g[2 * i] + u, az = g[2 * i + 1] + w, bx = g[2 * i + 2] + u, bz = g[2 * i + 3] + w, D = (px, pz, qx, qz, rx, rz) => (qx - px) * (rz - pz) - (qz - pz) * (rx - px);
      if (D(ax, az, bx, bz, s[0], s[1]) * D(ax, az, bx, bz, s[2], s[3]) < 0 && D(s[0], s[1], s[2], s[3], ax, az) * D(s[0], s[1], s[2], s[3], bx, bz) < 0) return [0, null];
      skus(ax, az, ...bod(ax, az, s[0], s[1], s[2], s[3])); for (const [x, z] of [[s[0], s[1]], [s[2], s[3]]]) skus(...bod(x, z, ax, az, bx, bz), x, z); } return [m, v]; };
  let u = 0, w = 0; for (let i = 0; i < 3; i++) { const [m, v] = naj(u, w); if (m >= ODSTUP - 0.02) return i ? [u, w] : null; if (!v || m < 0.02) return null; u += v[0] / m * (ODSTUP - m); w += v[1] / m * (ODSTUP - m); }
  return naj(u, w)[0] >= ODSTUP - 0.1 ? [u, w] : null;
}
/** koľaj, ktorá odreže roh haly alebo sa skončí pár metrov v nízkej kôlni, kam by vozeň nevošiel (nizky): stena sa posunie dnu za koľaj, zvyšok domu ostane na mieste */
function skratDom(g, n, segs, nizky) {
  const P = []; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9, ar = 0; for (let i = 0; i < n; i++) { const x = g[2 * i], z = g[2 * i + 1]; P.push([x, z]); x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); ar += x * g[2 * i + 3] - g[2 * i + 2] * z; }
  const S = segs.filter((s) => !s[6] && Math.max(s[0], s[2]) > x0 && Math.min(s[0], s[2]) < x1 && Math.max(s[1], s[3]) > z0 && Math.min(s[1], s[3]) < z1), V = []; if (!S.length) return null;
  for (const s of S) { const k = Math.max(1, Math.ceil(Math.hypot(s[2] - s[0], s[3] - s[1]) / 0.5)); for (let i = 0; i <= k; i++) { const x = s[0] + (s[2] - s[0]) * i / k, z = s[1] + (s[3] - s[1]) * i / k; if (vnutri(P, x, z)) V.push([x, z]); } } if (!V.length) return null;
  const W = [], vedla = (x, z) => segs.some((q) => { const dx = q[2] - q[0], dz = q[3] - q[1], k = Math.max(0, Math.min(1, ((x - q[0]) * dx + (z - q[1]) * dz) / (dx * dx + dz * dz || 1e-9))), X = q[0] + dx * k, Z = q[1] + dz * k; return !q[6] && Math.hypot(X - x, Z - z) < 4.2 && !vnutri(P, X, Z) && W.push([x, z, X, Z]); }); // výhybka: vetva sa končí pri hlavnej koľaji, ktorá ide vedľa haly
  for (const s of S) for (const [x, z] of [[s[0], s[1]], [s[2], s[3]]]) if (vnutri(P, x, z) && segs.filter((q) => Math.hypot(q[0] - x, q[1] - z) < 0.3 || Math.hypot(q[2] - x, q[3] - z) < 0.3).length < 2 && !vedla(x, z) && !nizky) return null; // koľaj sa končí v hale, vchádza do nej bránou
  let naj = null; for (let i = 0; i < n; i++) { const a = P[i], b = P[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 3) continue; const nx = -(b[1] - a[1]) / l * Math.sign(ar), nz = (b[0] - a[0]) / l * Math.sign(ar), h = (x, z) => (x - a[0]) * nx + (z - a[1]) * nz, d = Math.max(...V.map((v) => h(v[0], v[1])));
    if (d > 3.8 || (naj && d >= naj.d) || ![...S, ...W].some((s) => { const p = h(s[0], s[1]), q = h(s[2], s[3]); if (p * q >= 0) return false; const k = p / (p - q), t = ((s[0] + (s[2] - s[0]) * k - a[0]) * (b[0] - a[0]) + (s[1] + (s[3] - s[1]) * k - a[1]) * (b[1] - a[1])) / (l * l); return t > 0 && t < 1; })) continue;
    const m = d + ODSTUP, c = P[(i + n - 1) % n], e = P[(i + 2) % n], hc = h(...c), he = h(...e); if (Math.min(hc, he) < m + 3) continue; naj = { d, i, m, A: [a[0] + (c[0] - a[0]) * m / hc, a[1] + (c[1] - a[1]) * m / hc], B: [b[0] + (e[0] - b[0]) * m / he, b[1] + (e[1] - b[1]) * m / he] }; }
  if (!naj) return null; P[naj.i] = naj.A; P[(naj.i + 1) % n] = naj.B; const o = P.flat(); o.push(o[0], o[1]); return o;
}
/** vysoké stavby, ktorých tvar z obrysu nevidno: komíny so štvorcovým obrysom (2) a okrúhle časti budov, ktoré komín nie sú (3); [dĺžka, šírka, druh] */
const VYSOKE = [[18.65151, 48.03725, 2], [19.59414, 49.06463, 2], [17.11687, 48.14343, 3], [21.25031, 48.71723, 3], [18.57799, 48.77997, 3], [18.57758, 48.77992, 3]];
const vysoka = (net, h, x, z) => { if (!(h >= 35)) return 0; const r = net.raw; for (const [lo, la, d] of VYSOKE) if (Math.hypot((lo - r.lon) * r.kx - x, (r.lat - la) * r.ky - z) < 9) return d; return 0; };
/** strojovňa výťahu alebo vyššia časť na streche: spodok v metroch nad zemou, ak pod ňou stojí nižšia budova, inak 0 */
function nadstavba(tiles, f, x, z) { if (!(f.h >= 20)) return 0; let m = 0; for (const t of tiles) for (const q of t.building || []) { if (q === f || !(q.h < f.h - 1) || q.h < f.h * 0.6 || q.h <= m || x < q.x0 || x > q.x1 || z < q.z0 || z > q.z1) continue; const g = q.r[0], P = []; for (let i = 0; i + 3 < g.length; i += 2) P.push([g[i], g[i + 1]]); if (vnutri(P, x, z)) m = q.h; } return m > 12 ? m - 5 : 0; }
function house(B, g, n, H, ax, az, ox, oz, gy, KR, church, farba, rez, priem, V, spod) {
  const bezK = priem === 3; if (bezK) priem = false;
  const id = hash2(Math.round(ax * 2), Math.round(az * 2)), sd = 1 + id % 97, wall = (V && V.stena) || farba || (KR.p > 0.7 && KR.m[0] !== 11 && id % 6 === 0 ? [0.24, 0.13, 0.07] : KR.m[0] === 11 || KR.p < 0.1 ? PJ[id % PJ.length] : PL[id % PL.length]), sev = KR.p > 0.7 && KR.m[0] !== 11, SR = sev ? RS : KR.p < 0.1 || KR.m[0] === 11 ? RJ : RF, roof = V ? V.strecha : SR[(id >>> 4) % SR.length]; let ar = 0, lo = 1e9, hi = -1e9, L = 0, ux = 1, uz = 0;
  for (let i = 0; i < n; i++) { const x = g[2 * i], z = g[2 * i + 1], x2 = g[2 * i + 2], z2 = g[2 * i + 3], l = Math.hypot(x2 - x, z2 - z), y = gy(x, z); ar += x * z2 - x2 * z; lo = Math.min(lo, y); hi = Math.max(hi, y); if (l > L) { L = l; ux = (x2 - x) / l; uz = (z2 - z) / l; } }
  const cw = ar > 0 ? 1 : -1; ar = Math.abs(ar) / 2; if (ar < 8) return 0;
  const small = V && V.zmer ? ar < 900 && n <= 18 : ar < 420 && H <= 9 && n <= 14, h = V ? V.h : ar < 28 ? 2.4 : H <= 5.01 ? (small ? 3.3 + (id % 3) * 1.3 : 4.5 + (id % 3)) : small ? H - 1.5 : H, base = spod ? lo + spod : lo - 0.6, top = Math.max(hi, lo + 0.3) + h;
  const tri = (a, b, c, col, ua, ub, uc) => { const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], w = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...w) || 1; for (const [q, t] of [[a, ua], [b, ub], [c, uc]]) { B.p.push(q[0] - ox, q[1], q[2] - oz); B.n.push(w[0] / l, w[1] / l, w[2] / l); B.c.push(...col); B.u.push(...t); } };
  let obv = 0; for (let i = 0; i < n; i++) obv += Math.hypot(g[2 * i + 2] - g[2 * i], g[2 * i + 3] - g[2 * i + 1]); const kruh = priem === 2 || (!church && !rez && n >= 7 && 4 * Math.PI * ar / obv ** 2 > 0.92), rk = Math.sqrt(ar / Math.PI);
  /** rotačné teleso: valec alebo zrezaný kužeľ okolo stredu domu */
  const valec = (r0, r1, y0, y1, col, k = 20) => { const O = [0, 0, 0], P = (i, r, y) => { const t = i / k * 6.28319; return [ax + Math.cos(t) * r, y, az + Math.sin(t) * r]; }; for (let i = 0; i < k; i++) { tri(P(i + 1, r0, y0), P(i, r0, y0), P(i, r1, y1), col, O, O, O); if (r1 > 0.01) tri(P(i + 1, r0, y0), P(i, r1, y1), P(i + 1, r1, y1), col, O, O, O); } };
  if (kruh && !bezK && H >= 35 && H / rk > 7) { // továrenský komín
    const R = (t) => rk * (1 - 0.4 * t), BE = [0.44, 0.43, 0.4], CV = [0.45, 0.03, 0.03], BL = [0.78, 0.77, 0.73]; valec(rk, R(0.6), base - 3, lo + H * 0.6, BE); for (let i = 0; i < 5; i++) valec(R(0.6 + i * 0.08), R(0.68 + i * 0.08), lo + H * (0.6 + i * 0.08), lo + H * (0.68 + i * 0.08), i % 2 ? BL : CV); valec(R(1), 0, lo + H, lo + H + 0.05, [0.03, 0.03, 0.03]); if (H >= VYSOKY) (B.vk || (B.vk = [])).push(...svetlaKomina(ax - ox, lo, az - oz, H, (y) => R(y / H))); return lo + H; }
  if (kruh && ar > 7 && priem) { // zásobník alebo silo: plechový plášť bez okien, nízka kužeľová strecha
    const hv = H > 5.01 ? H : Math.max(5, Math.min(16, rk * 1.5)), F = farba || [[0.6, 0.61, 0.6], [0.68, 0.67, 0.62], [0.5, 0.52, 0.53]][id % 3], y1 = lo + hv, k = rk > 8 ? 32 : 18; valec(rk, rk, base, y1, F, k); for (let y = lo + 3; y < y1 - 1; y += 4) valec(rk + 0.06, rk + 0.06, y, y + 0.18, F.map((v) => v * 0.72), k); valec(rk + 0.12, 0, y1, y1 + rk * 0.2, F.map((v) => v * 0.9), k); if (rk < 8) boxT(tri, ax, az, 0.35, y1 + rk * 0.1, y1 + rk * 0.2 + 1.1, [0.34, 0.36, 0.37]); return y1 + rk * 0.2; }
  const mo = small ? mriezka(h) : 1; // rad okien sa nesmie zarezať do strechy
  for (let i = 0; i < n; i++) { let a = [g[2 * i], g[2 * i + 1]], b = [g[2 * i + 2], g[2 * i + 3]]; if (cw > 0) [a, b] = [b, a]; const l = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.max(1, Math.round(l / 2.9)) * 2.9, v0 = base - hi, w = ar < 28 || l < 2.2 ? 0 : sd + 0.02 * Math.min(22, Math.max(1, Math.floor((h * mo - 0.35) / 2.95 + 0.5))) /* za desatinnou čiarkou je počet radov okien, čo sa zmestia pod strechu (src/jemne.js) */, P = [[a[0], base, a[1]], [b[0], base, b[1]], [b[0], top, b[1]], [a[0], top, a[1]]], U = [[0, v0 * mo, w], [k, v0 * mo, w], [k, h * mo, w], [0, h * mo, w]]; tri(P[0], P[1], P[2], wall, U[0], U[1], U[2]); tri(P[0], P[2], P[3], wall, U[0], U[2], U[3]); }
  const R = [0, 0, 0], DT = V && V.bl && small, RAM = fract01(sd * 0.37) > 0.62 ? [0.16, 0.08, 0.045] : [0.72, 0.72, 0.72], SKL = [0.035, 0.05, 0.062], ZLAB = [[0.24, 0.10, 0.06], [0.30, 0.31, 0.32], [0.12, 0.12, 0.12]][id % 3];
  if (DT) prieceli(tri, g, n, cw, gy, id, hi, base, h, mo, wall, RAM, SKL);
  const TV = V && V.t === 'p' ? { druh: 'plocha' } : small && !rez ? tvarStrechy(g, n) : { druh: 'plocha' };
  /** sedlo alebo valba nad obdĺžnikom [a0, a1] × [c0, c1] v smere vx, vz; z0, z1 = koniec zapustený do inej strechy */
  const nad = (vx, vz, a0, a1, c0, c1, valba, z0, z1, mr) => {
    const e = ar < 28 ? 0.25 : 0.5, rh = Math.min(mr, V && V.hreb ? (mr > 98 ? V.hreb : (c1 - c0) / 2 * V.r) : (c1 - c0) / 2 * (V ? V.r : (sev ? 0.86 : SR === RJ ? 0.55 : 0.62) + (id % 4) * 0.09)), cm = (c0 + c1) / 2, hw = (c1 - c0) / 2 + e, dn = e * rh / ((c1 - c0) / 2), Q = (a, c, y) => [a * vx - c * vz, y, a * vz + c * vx], e0 = z0 ? 0 : e, e1 = z1 ? 0 : e;
    const hip = valba ? Math.min(hw, (a1 - a0) / 2) : 0, r0 = Q(a0 - (hip ? -hip : e0), cm, top + rh), r1 = Q(a1 + (hip ? -hip : e1), cm, top + rh), A = Q(a0 - e0, cm - hw, top - dn), D = Q(a1 + e1, cm - hw, top - dn), F = Q(a0 - e0, cm + hw, top - dn), G = Q(a1 + e1, cm + hw, top - dn), s = [0, 0, 0], t = [0, hw, 0];
    tri(D, A, r0, roof, s, s, t); tri(D, r0, r1, roof, s, t, t); tri(F, G, r1, roof, s, s, t); tri(F, r1, r0, roof, s, t, t); const sf = [0.3, 0.27, 0.22]; tri(A, D, r1, sf, R, R, R); tri(A, r1, r0, sf, R, R, R); tri(G, F, r0, sf, R, R, R); tri(G, r0, r1, sf, R, R, R);
    if (hip) { tri(A, F, r0, roof, s, s, t); tri(G, D, r1, roof, s, s, t); } else { const g0 = Q(a0, cm - hw + e, top), g1 = Q(a0, cm + hw - e, top), g2 = Q(a0, cm, top + rh - 0.02), k0 = Q(a1, cm - hw + e, top), k1 = Q(a1, cm + hw - e, top), k2 = Q(a1, cm, top + rh - 0.02); if (!z0) tri(g0, g1, g2, wall, R, R, R); if (!z1) tri(k1, k0, k2, wall, R, R, R); if (DT && rh > 2.1 && c1 - c0 > 5) for (const [aa, sm, z] of [[a0, -1, z0], [a1, 1, z1]]) if (!z) for (const o of c1 - c0 > 9 && rh > 3 ? [-0.95, 0.95] : [0]) { // okno v štíte
        const y = top + rh * 0.2, vy = Math.min(1.25, rh * 0.42), okno = (w, y0, y1, od, col) => { const q = [Q(aa + sm * od, cm + o + sm * w, y0), Q(aa + sm * od, cm + o - sm * w, y0), Q(aa + sm * od, cm + o - sm * w, y1), Q(aa + sm * od, cm + o + sm * w, y1)]; tri(q[0], q[1], q[2], col, R, R, R); tri(q[0], q[2], q[3], col, R, R, R); }; okno(0.58, y - 0.08, y + vy + 0.08, 0.03, RAM); okno(0.48, y, y + vy, 0.05, SKL); okno(0.025, y, y + vy, 0.06, RAM); } }
    if (DT) for (const [p, q, sm] of [[A, D, -1], [G, F, 1]]) { const v = Q(0, sm * 0.13, 0), H = (o, z, y) => [o[0] + v[0] * z, o[1] + y, o[2] + v[2] * z]; for (const [y0, y1, zz] of [[-0.12, 0.05, 1]]) { const a = H(p, zz, y0), b = H(q, zz, y0), c = H(q, zz, y1), d = H(p, zz, y1); tri(b, a, d, ZLAB, R, R, R); tri(b, d, c, ZLAB, R, R, R); tri(a, b, c, ZLAB, R, R, R); tri(a, c, d, ZLAB, R, R, R); const e = H(p, 0, y0), f = H(q, 0, y0); tri(a, b, f, ZLAB, R, R, R); tri(a, f, e, ZLAB, R, R, R); tri(b, a, e, ZLAB, R, R, R); tri(b, e, f, ZLAB, R, R, R); } } // odkvapový žľab
    return [Q((a0 + a1) / 2 + 1.2, cm + hw * 0.35, 0), rh];
  };
  if (V) { // dom podľa fotografií: sokel a vikier v priečelí obrátenom k trati
    const pas = (y0, y1, col, od) => { for (let i = 0; i < n; i++) { let a = [g[2 * i], g[2 * i + 1]], b = [g[2 * i + 2], g[2 * i + 3]]; if (cw > 0) [a, b] = [b, a]; const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = -(b[1] - a[1]) / l * od, z = (b[0] - a[0]) / l * od, P = [[a[0] + x, y0, a[1] + z], [b[0] + x, y0, b[1] + z], [b[0] + x, y1, b[1] + z], [a[0] + x, y1, a[1] + z]]; tri(P[0], P[1], P[2], col, R, R, R); tri(P[0], P[2], P[3], col, R, R, R); tri(P[3], P[2], [b[0], y1, b[1]], col, R, R, R); tri(P[3], [b[0], y1, b[1]], [a[0], y1, a[1]], col, R, R, R); } };
    pas(base, hi + (V.o ? 0.75 : 0.35), V.o || wall.map((v) => v * 0.6), 0.05);
    if (V.k && TV.K || V.k && TV.druh === 'obdlznik') { const { ux: vx, uz: vz } = TV, [a0, a1, c0, c1] = TV.K ? TV.K[0] : [TV.a0, TV.a1, TV.c0, TV.c1], am = (a0 + a1) / 2, cm = (c0 + c1) / 2, S = [[vx, vz, a1 - am, c1 - c0], [-vx, -vz, a1 - am, c1 - c0], [-vz, vx, c1 - cm, a1 - a0], [vz, -vx, c1 - cm, a1 - a0]].sort((p, q) => q[1] * V.j - p[1] * V.j)[0], [nx, nz, od, sir] = S, X = am * vx - cm * vz, Z = am * vz + cm * vx, w = Math.min(4.4, sir * 0.48) / 2, y0 = top - 0.25, y1 = top + 2.25;
      const Q = (s, t, y) => [X + nx * (od + 0.04 - t) - nz * s, y, Z + nz * (od + 0.04 - t) + nx * s], hl = Math.min(4.5, od), e = 0.4, st = (A, B2, C2, D2, U) => { tri(A, B2, C2, wall, U[0], U[1], U[2]); tri(A, C2, D2, wall, U[0], U[2], U[3]); }, O4 = [R, R, R, R];
      st(Q(w, 0, y0), Q(-w, 0, y0), Q(-w, 0, y1), Q(w, 0, y1), [[0, 2.95, sd], [2.9, 2.95, sd], [2.9, 5.6, sd], [0, 5.6, sd]]); st(Q(-w, 0, y0), Q(-w, hl, y0), Q(-w, hl, y1), Q(-w, 0, y1), O4); st(Q(w, hl, y0), Q(w, 0, y0), Q(w, 0, y1), Q(w, hl, y1), O4);
      const A = Q(w + e, -e, y1 - 0.1), B2 = Q(-w - e, -e, y1 - 0.1), C2 = Q(-w - e, hl, y1 - 0.1), D2 = Q(w + e, hl, y1 - 0.1), r0 = Q(0, w, y1 + w * 0.62), r1 = Q(0, hl, y1 + w * 0.62); for (const [p, q, r] of [[A, B2, r0], [B2, C2, r1], [B2, r1, r0], [D2, A, r0], [D2, r0, r1]]) { tri(p, q, r, roof, R, R, [0, 2, 0]); tri(q, p, r, [0.3, 0.27, 0.22], R, R, R); } }
  }
  if (TV.druh !== 'plocha') { let km;
    if (TV.druh === 'okraj') { // skosený dom: strecha sleduje okraj pôdorysu, hrebeň v dlhšej osi
      let { ux: vx, uz: vz, a0, a1, c0, c1 } = TV; if (c1 - c0 > a1 - a0) { [vx, vz] = [-vz, vx]; [a0, a1, c0, c1] = [c0, c1, -a1, -a0]; } const w = (c1 - c0) / 2, rh = w * (sev ? 0.75 : 0.55), P = []; let ca = 0, cc = 0; for (let i = 0; i < n; i++) { const x = g[2 * i], z = g[2 * i + 1], p = [x * vx + z * vz, -x * vz + z * vx]; P.push(p); ca += p[0] / n; cc += p[1] / n; } if (cw > 0) P.reverse();
      const m = Math.max(0, (a1 - a0) / 2 - w), am = (a0 + a1) / 2, Q = (a, c, y) => [a * vx - c * vz, y, a * vz + c * vx], H = P.map(([a]) => Q(Math.max(am - m, Math.min(am + m, a)), cc, top + rh)), E = P.map(([a, c]) => { const l = Math.hypot(a - ca, c - cc) || 1; return Q(a + (a - ca) / l * 0.6, c + (c - cc) / l * 0.6, top - 0.6 * rh / w); }), s = [0, 0, 0], t = [0, w, 0];
      for (let i = 0; i < n; i++) { const k = (i + 1) % n; tri(E[i], E[k], H[k], roof, s, s, t); tri(E[k], E[i], H[i], [0.3, 0.27, 0.22], R, R, R); if (Math.hypot(H[i][0] - H[k][0], H[i][2] - H[k][2]) > 0.05) { tri(E[i], H[k], H[i], roof, s, t, t); } } km = [Q(am + 1.2, cc + w * 0.35, 0), rh]; void ca;
    } else { const { ux: vx, uz: vz } = TV, kr = TV.druh === 'kridla' ? TV.K : [[TV.a0, TV.a1, TV.c0, TV.c1]], hl = kr[0], mr = 99; let hr = 99;
      kr.forEach(([a0, a1, c0, c1], i) => { let po = !i && V && V.kolmo ? a1 - a0 < c1 - c0 : a1 - a0 >= c1 - c0, z0 = 0, z1 = 0; // po = hrebeň v smere osi a
        if (i) { const dt = (x, y) => Math.abs(x - y) < 0.8, pr = (p, q, r, s) => Math.min(q, s) - Math.max(p, r) > 0.8; let b = null; for (const q of kr.slice(0, i)) { const a = pr(c0, c1, q[2], q[3]) && (dt(a0, q[1]) ? -1 : dt(a1, q[0]) ? 1 : 0), c = !a && pr(a0, a1, q[0], q[1]) && (dt(c0, q[3]) ? -1 : dt(c1, q[2]) ? 1 : 0); if (a || c) { b = { q, a, c }; break; } }
          if (b) { const dl = b.a ? a1 - a0 : c1 - c0, si = b.a ? c1 - c0 : a1 - a0; if (dl * 1.5 > si) po = !!b.a; const v = (b.a ? b.q[1] - b.q[0] : b.q[3] - b.q[2]) / 2, k = b.a || b.c, o = Math.min(v, si * 0.75 + 0.5); if ((po && b.a) || (!po && b.c)) { if (b.a) { if (k > 0) { a1 += o; z1 = 1; } else { a0 -= o; z0 = 1; } } else if (k > 0) { c1 += o; z1 = 1; } else { c0 -= o; z0 = 1; } } } }
        const r = po ? nad(vx, vz, a0, a1, c0, c1, V ? !i && V.t === 'v' : kr.length < 2 && id % 5 === 0, z0, z1, i ? hr : mr) : nad(-vz, vx, c0, c1, -a1, -a0, V ? !i && V.t === 'v' : kr.length < 2 && id % 5 === 0, z0, z1, i ? hr : mr); if (!i) { km = r; hr = r[1]; } }); void hl; }
    if (ar > 60) { const [[x, , z], rh] = km, y = top + rh * 0.5; boxT(tri, x, z, 0.32, y, top + rh + 0.7, [0.3, 0.13, 0.09]); if (ar < 420 && !priem && !church) B.kom = [x, top + rh + 0.7, z]; }
  } else { const ct = []; for (let i = 0; i < n; i++) ct.push(new THREE.Vector2(g[2 * i], g[2 * i + 1])); const col = ar > 1500 ? [0.30, 0.31, 0.32] : [0.24, 0.235, 0.225]; for (const f of THREE.ShapeUtils.triangulateShape(ct, [])) { const q = f.map((i) => [ct[i].x, top - 0.02, ct[i].y]); const c = (q[1][0] - q[0][0]) * (q[2][2] - q[0][2]) - (q[1][2] - q[0][2]) * (q[2][0] - q[0][0]); if (c > 0) tri(q[0], q[2], q[1], col, R, R, R); else tri(q[0], q[1], q[2], col, R, R, R); } }
  if (church && ar > 60) { const [x, z] = [ax + ux * L * 0.42, az + uz * L * 0.42], y = top + 13; ZVONY.set(Math.round(x / 8) + ':' + Math.round(z / 8), [x, z]); boxT(tri, x, z, 2.4, base, y, [0.68, 0.65, 0.56]); const s = 2.8; for (const [a, b, c, d] of [[-s, -s, s, -s], [s, -s, s, s], [s, s, -s, s], [-s, s, -s, -s]]) tri([x + c, y, z + d], [x + a, y, z + b], [x, y + 11, z], [0.12, 0.17, 0.13], R, R, R); }
  return TV.druh !== 'plocha' ? top + 3.2 : top;
}
function boxT(tri, x, z, r, y0, y1, col) { const R = [0, 0, 0]; for (const [a, b, c, d] of [[-r, -r, r, -r], [r, -r, r, r], [r, r, -r, r], [-r, r, -r, -r]]) { const p = [x + c, y0, z + d], q = [x + a, y0, z + b], u = [x + a, y1, z + b], v = [x + c, y1, z + d]; tri(p, q, u, col, R, R, R); tri(p, u, v, col, R, R, R); } const q = (a, b) => [x + a * r, y1, z + b * r]; tri(q(-1, -1), q(-1, 1), q(1, 1), col, R, R, R); tri(q(-1, -1), q(1, 1), q(1, -1), col, R, R, R); }
// pre prehľad modelov v administrácii (katalog.js)
export { house, wallMat };
