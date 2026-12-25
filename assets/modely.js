(()=>{var Nl="170";var gf=0,Ah=1,vf=2;var Bu=1,_f=2,ri=3,Ii=0,rn=1,Pe=2,Ci=0,Rs=1,Oo=2,Rh=3,Ch=4,yf=5,Ki=100,Mf=101,bf=102,Ef=103,Sf=104,wf=200,Tf=201,Af=202,Rf=203,gc=204,vc=205,Cf=206,Pf=207,If=208,Lf=209,Df=210,zf=211,Uf=212,Nf=213,Ff=214,_c=0,yc=1,Mc=2,Ls=3,bc=4,Ec=5,Sc=6,wc=7,Fl=0,kf=1,Of=2,Pi=0,Bf=1,Hf=2,Vf=3,kl=4,Gf=5,Wf=6,Xf=7;var Hu=300,Ds=301,zs=302,Tc=303,Ac=304,aa=306,_n=1e3,ts=1001,Rc=1002,pn=1003,qf=1004;var so=1005;var Zn=1006,ka=1007;var ai=1008;var hi=1009,Vu=1010,Gu=1011,wr=1012,Ol=1013,es=1014,$n=1015,os=1016,Bl=1017,Hl=1018,Us=1020,Wu=35902,Xu=1021,qu=1022,Pn=1023,Yu=1024,Zu=1025,Cs=1026,Ns=1027,Vl=1028,Gl=1029,$u=1030,Wl=1031;var Xl=1033,zo=33776,Uo=33777,No=33778,Fo=33779,Cc=35840,Pc=35841,Ic=35842,Lc=35843,Dc=36196,zc=37492,Uc=37496,Nc=37808,Fc=37809,kc=37810,Oc=37811,Bc=37812,Hc=37813,Vc=37814,Gc=37815,Wc=37816,Xc=37817,qc=37818,Yc=37819,Zc=37820,$c=37821,ko=36492,Jc=36494,Kc=36495,Ju=36283,jc=36284,Qc=36285,tl=36286;var Bo=2300,el=2301,Oa=2302,Ph=2400,Ih=2401,Lh=2402;var Yf=3200,Zf=3201;var ql=0,$f=1,Ri="",de="srgb",Gs="srgb-linear",ca="linear",_e="srgb";var us=7680;var Dh=519,Jf=512,Kf=513,jf=514,Ku=515,Qf=516,td=517,ed=518,nd=519,zh=35044;var Uh="300 es",ci=2e3,Ho=2001,Li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ba=Math.PI/180,Vo=180/Math.PI;function Fr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]).toLowerCase()}function sn(i,t,e){return Math.max(t,Math.min(e,i))}function id(i,t){return(i%t+t)%t}function Ha(i,t,e){return(1-e)*i+e*t}function dr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function nn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var se=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},te=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],d=n[8],g=s[0],x=s[3],m=s[6],v=s[1],_=s[4],y=s[7],D=s[2],A=s[5],C=s[8];return r[0]=o*g+a*v+l*D,r[3]=o*x+a*_+l*A,r[6]=o*m+a*y+l*C,r[1]=c*g+h*v+u*D,r[4]=c*x+h*_+u*A,r[7]=c*m+h*y+u*C,r[2]=f*g+p*v+d*D,r[5]=f*x+p*_+d*A,r[8]=f*m+p*y+d*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,d=e*u+n*f+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/d;return t[0]=u*g,t[1]=(s*c-h*n)*g,t[2]=(a*n-s*o)*g,t[3]=f*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=p*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Va.makeScale(t,e)),this}rotate(t){return this.premultiply(Va.makeRotation(-t)),this}translate(t,e){return this.premultiply(Va.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Va=new te;function ju(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Go(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sd(){let i=Go("canvas");return i.style.display="block",i}var Nh={};function br(i){i in Nh||(Nh[i]=!0,console.warn(i))}function rd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function od(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ad(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var xe={enabled:!0,workingColorSpace:Gs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===_e&&(i.r=li(i.r),i.g=li(i.g),i.b=li(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===_e&&(i.r=Ps(i.r),i.g=Ps(i.g),i.b=Ps(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ri?ca:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fh=[.64,.33,.3,.6,.15,.06],kh=[.2126,.7152,.0722],Oh=[.3127,.329],Bh=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hh=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);xe.define({[Gs]:{primaries:Fh,whitePoint:Oh,transfer:ca,toXYZ:Bh,fromXYZ:Hh,luminanceCoefficients:kh,workingColorSpaceConfig:{unpackColorSpace:de},outputColorSpaceConfig:{drawingBufferColorSpace:de}},[de]:{primaries:Fh,whitePoint:Oh,transfer:_e,toXYZ:Bh,fromXYZ:Hh,luminanceCoefficients:kh,outputColorSpaceConfig:{drawingBufferColorSpace:de}}});var fs,nl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{fs===void 0&&(fs=Go("canvas")),fs.width=t.width,fs.height=t.height;let n=fs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=fs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Go("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=li(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(li(e[n]/255)*255):e[n]=li(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cd=0,Wo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=Fr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ga(s[o].image)):r.push(Ga(s[o]))}else r=Ga(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ga(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?nl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ld=0,on=class i extends Li{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ts,s=ts,r=Zn,o=ai,a=Pn,l=hi,c=i.DEFAULT_ANISOTROPY,h=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Fr(),this.name="",this.source=new Wo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _n:t.x=t.x-Math.floor(t.x);break;case ts:t.x=t.x<0?0:1;break;case Rc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _n:t.y=t.y-Math.floor(t.y);break;case ts:t.y=t.y<0?0:1;break;case Rc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Hu;on.DEFAULT_ANISOTROPY=1;var ye=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],d=l[9],g=l[2],x=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(d-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(d+x)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,y=(p+1)/2,D=(m+1)/2,A=(h+f)/4,C=(u+g)/4,L=(d+x)/4;return _>y&&_>D?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=A/n,r=C/n):y>D?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=A/s,r=L/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=C/r,s=L/r),this.set(n,s,r,e),this}let v=Math.sqrt((x-d)*(x-d)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(x-d)/v,this.y=(u-g)/v,this.z=(f-h)/v,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},il=class extends Li{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new on(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Wo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends il{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xo=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sl=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ke=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],d=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=d,t[e+3]=g;return}if(u!==g||l!==f||c!==p||h!==d){let x=1-a,m=l*f+c*p+h*d+u*g,v=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let D=Math.sqrt(_),A=Math.atan2(D,m*v);x=Math.sin(x*A)/D,a=Math.sin(a*A)/D}let y=a*v;if(l=l*x+f*y,c=c*x+p*y,h=h*x+d*y,u=u*x+g*y,x===1-a){let D=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=D,c*=D,h*=D,u*=D}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],d=r[o+3];return t[e]=a*d+h*u+l*p-c*f,t[e+1]=l*d+h*f+c*u-a*p,t[e+2]=c*d+h*p+a*f-l*u,t[e+3]=h*d-a*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),p=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"YXZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"ZXY":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"ZYX":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"YZX":this._x=f*h*u+c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u-f*p*d;break;case"XZY":this._x=f*h*u-c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u+f*p*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(sn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wa.copy(this).projectOnVector(t),this.sub(Wa)}reflect(t){return this.sub(Wa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wa=new G,Vh=new ke,Ln=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(An.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(An.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=An.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,An):An.fromBufferAttribute(r,o),An.applyMatrix4(t.matrixWorld),this.expandByPoint(An);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ro.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ro.copy(n.boundingBox)),ro.applyMatrix4(t.matrixWorld),this.union(ro)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,An),An.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(pr),oo.subVectors(this.max,pr),ds.subVectors(t.a,pr),ps.subVectors(t.b,pr),ms.subVectors(t.c,pr),bi.subVectors(ps,ds),Ei.subVectors(ms,ps),Wi.subVectors(ds,ms);let e=[0,-bi.z,bi.y,0,-Ei.z,Ei.y,0,-Wi.z,Wi.y,bi.z,0,-bi.x,Ei.z,0,-Ei.x,Wi.z,0,-Wi.x,-bi.y,bi.x,0,-Ei.y,Ei.x,0,-Wi.y,Wi.x,0];return!Xa(e,ds,ps,ms,oo)||(e=[1,0,0,0,1,0,0,0,1],!Xa(e,ds,ps,ms,oo))?!1:(ao.crossVectors(bi,Ei),e=[ao.x,ao.y,ao.z],Xa(e,ds,ps,ms,oo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,An).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(An).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ti=[new G,new G,new G,new G,new G,new G,new G,new G],An=new G,ro=new Ln,ds=new G,ps=new G,ms=new G,bi=new G,Ei=new G,Wi=new G,pr=new G,oo=new G,ao=new G,Xi=new G;function Xa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Xi.fromArray(i,r);let a=s.x*Math.abs(Xi.x)+s.y*Math.abs(Xi.y)+s.z*Math.abs(Xi.z),l=t.dot(Xi),c=e.dot(Xi),h=n.dot(Xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var hd=new Ln,mr=new G,qa=new G,Dn=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):hd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;mr.subVectors(t,this.center);let e=mr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(mr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(mr.copy(t.center).add(qa)),this.expandByPoint(mr.copy(t.center).sub(qa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ei=new G,Ya=new G,co=new G,Si=new G,Za=new G,lo=new G,$a=new G,Tr=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ei.copy(this.origin).addScaledVector(this.direction,e),ei.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ya.copy(t).add(e).multiplyScalar(.5),co.copy(e).sub(t).normalize(),Si.copy(this.origin).sub(Ya);let r=t.distanceTo(e)*.5,o=-this.direction.dot(co),a=Si.dot(this.direction),l=-Si.dot(co),c=Si.lengthSq(),h=Math.abs(1-o*o),u,f,p,d;if(h>0)if(u=o*l-a,f=o*a-l,d=r*h,u>=0)if(f>=-d)if(f<=d){let g=1/h;u*=g,f*=g,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-d?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=d?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ya).addScaledVector(co,f),p}intersectSphere(t,e){ei.subVectors(t.center,this.origin);let n=ei.dot(this.direction),s=ei.dot(ei)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ei)!==null}intersectTriangle(t,e,n,s,r){Za.subVectors(e,t),lo.subVectors(n,t),$a.crossVectors(Za,lo);let o=this.direction.dot($a),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Si.subVectors(this.origin,t);let l=a*this.direction.dot(lo.crossVectors(Si,lo));if(l<0)return null;let c=a*this.direction.dot(Za.cross(Si));if(c<0||l+c>o)return null;let h=-a*Si.dot($a);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Et=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,f,p,d,g,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,p,d,g,x)}set(t,e,n,s,r,o,a,l,c,h,u,f,p,d,g,x){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=p,m[7]=d,m[11]=g,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/xs.setFromMatrixColumn(t,0).length(),r=1/xs.setFromMatrixColumn(t,1).length(),o=1/xs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,d=a*h,g=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+d*c,e[5]=f-g*c,e[9]=-a*l,e[2]=g-f*c,e[6]=d+p*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,d=c*h,g=c*u;e[0]=f+g*a,e[4]=d*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-d,e[6]=g+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,d=c*h,g=c*u;e[0]=f-g*a,e[4]=-o*u,e[8]=d+p*a,e[1]=p+d*a,e[5]=o*h,e[9]=g-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,p=o*u,d=a*h,g=a*u;e[0]=l*h,e[4]=d*c-p,e[8]=f*c+g,e[1]=l*u,e[5]=g*c+f,e[9]=p*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*c,d=a*l,g=a*c;e[0]=l*h,e[4]=g-f*u,e[8]=d*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+d,e[10]=f-g*u}else if(t.order==="XZY"){let f=o*l,p=o*c,d=a*l,g=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+g,e[5]=o*h,e[9]=p*u-d,e[2]=d*u-p,e[6]=a*h,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ud,t,fd)}lookAt(t,e,n){let s=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),wi.crossVectors(n,fn),wi.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),wi.crossVectors(n,fn)),wi.normalize(),ho.crossVectors(fn,wi),s[0]=wi.x,s[4]=ho.x,s[8]=fn.x,s[1]=wi.y,s[5]=ho.y,s[9]=fn.y,s[2]=wi.z,s[6]=ho.z,s[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],d=n[2],g=n[6],x=n[10],m=n[14],v=n[3],_=n[7],y=n[11],D=n[15],A=s[0],C=s[4],L=s[8],E=s[12],b=s[1],T=s[5],Z=s[9],W=s[13],X=s[2],j=s[6],S=s[10],P=s[14],z=s[3],H=s[7],J=s[11],$=s[15];return r[0]=o*A+a*b+l*X+c*z,r[4]=o*C+a*T+l*j+c*H,r[8]=o*L+a*Z+l*S+c*J,r[12]=o*E+a*W+l*P+c*$,r[1]=h*A+u*b+f*X+p*z,r[5]=h*C+u*T+f*j+p*H,r[9]=h*L+u*Z+f*S+p*J,r[13]=h*E+u*W+f*P+p*$,r[2]=d*A+g*b+x*X+m*z,r[6]=d*C+g*T+x*j+m*H,r[10]=d*L+g*Z+x*S+m*J,r[14]=d*E+g*W+x*P+m*$,r[3]=v*A+_*b+y*X+D*z,r[7]=v*C+_*T+y*j+D*H,r[11]=v*L+_*Z+y*S+D*J,r[15]=v*E+_*W+y*P+D*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],d=t[3],g=t[7],x=t[11],m=t[15];return d*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*p-n*l*p)+g*(+e*l*p-e*c*f+r*o*f-s*o*p+s*c*h-r*l*h)+x*(+e*c*u-e*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+m*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],d=t[12],g=t[13],x=t[14],m=t[15],v=u*x*c-g*f*c+g*l*p-a*x*p-u*l*m+a*f*m,_=d*f*c-h*x*c-d*l*p+o*x*p+h*l*m-o*f*m,y=h*g*c-d*u*c+d*a*p-o*g*p-h*a*m+o*u*m,D=d*u*l-h*g*l-d*a*f+o*g*f+h*a*x-o*u*x,A=e*v+n*_+s*y+r*D;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return t[0]=v*C,t[1]=(g*f*r-u*x*r-g*s*p+n*x*p+u*s*m-n*f*m)*C,t[2]=(a*x*r-g*l*r+g*s*c-n*x*c-a*s*m+n*l*m)*C,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*p-n*l*p)*C,t[4]=_*C,t[5]=(h*x*r-d*f*r+d*s*p-e*x*p-h*s*m+e*f*m)*C,t[6]=(d*l*r-o*x*r-d*s*c+e*x*c+o*s*m-e*l*m)*C,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*p+e*l*p)*C,t[8]=y*C,t[9]=(d*u*r-h*g*r-d*n*p+e*g*p+h*n*m-e*u*m)*C,t[10]=(o*g*r-d*a*r+d*n*c-e*g*c-o*n*m+e*a*m)*C,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*p-e*a*p)*C,t[12]=D*C,t[13]=(h*g*s-d*u*s+d*n*f-e*g*f-h*n*x+e*u*x)*C,t[14]=(d*a*s-o*g*s-d*n*l+e*g*l+o*n*x-e*a*x)*C,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,d=r*u,g=o*h,x=o*u,m=a*u,v=l*c,_=l*h,y=l*u,D=n.x,A=n.y,C=n.z;return s[0]=(1-(g+m))*D,s[1]=(p+y)*D,s[2]=(d-_)*D,s[3]=0,s[4]=(p-y)*A,s[5]=(1-(f+m))*A,s[6]=(x+v)*A,s[7]=0,s[8]=(d+_)*C,s[9]=(x-v)*C,s[10]=(1-(f+g))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=xs.set(s[0],s[1],s[2]).length(),o=xs.set(s[4],s[5],s[6]).length(),a=xs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Rn.copy(this);let c=1/r,h=1/o,u=1/a;return Rn.elements[0]*=c,Rn.elements[1]*=c,Rn.elements[2]*=c,Rn.elements[4]*=h,Rn.elements[5]*=h,Rn.elements[6]*=h,Rn.elements[8]*=u,Rn.elements[9]*=u,Rn.elements[10]*=u,e.setFromRotationMatrix(Rn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ci){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,d;if(a===ci)p=-(o+r)/(o-r),d=-2*o*r/(o-r);else if(a===Ho)p=-o/(o-r),d=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=d,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ci){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*c,p=(n+s)*h,d,g;if(a===ci)d=(o+r)*u,g=-2*u;else if(a===Ho)d=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-d,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},xs=new G,Rn=new Et,ud=new G(0,0,0),fd=new G(1,1,1),wi=new G,ho=new G,fn=new G,Gh=new Et,Wh=new ke,Ve=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-sn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(sn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-sn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(sn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-sn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wh.setFromEuler(this),this.setFromQuaternion(Wh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ve.DEFAULT_ORDER="XYZ";var qo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dd=0,Xh=new G,gs=new ke,ni=new Et,uo=new G,xr=new G,pd=new G,md=new ke,qh=new G(1,0,0),Yh=new G(0,1,0),Zh=new G(0,0,1),$h={type:"added"},xd={type:"removed"},vs={type:"childadded",child:null},Ja={type:"childremoved",child:null},Ne=class i extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=Fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new Ve,n=new ke,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new te}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.multiply(gs),this}rotateOnWorldAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.premultiply(gs),this}rotateX(t){return this.rotateOnAxis(qh,t)}rotateY(t){return this.rotateOnAxis(Yh,t)}rotateZ(t){return this.rotateOnAxis(Zh,t)}translateOnAxis(t,e){return Xh.copy(t).applyQuaternion(this.quaternion),this.position.add(Xh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qh,t)}translateY(t){return this.translateOnAxis(Yh,t)}translateZ(t){return this.translateOnAxis(Zh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?uo.copy(t):uo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(xr,uo,this.up):ni.lookAt(uo,xr,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),gs.setFromRotationMatrix(ni),this.quaternion.premultiply(gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($h),vs.child=t,this.dispatchEvent(vs),vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xd),Ja.child=t,this.dispatchEvent(Ja),Ja.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($h),vs.child=t,this.dispatchEvent(vs),vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,t,pd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,md,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ne.DEFAULT_UP=new G(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Cn=new G,ii=new G,Ka=new G,si=new G,_s=new G,ys=new G,Jh=new G,ja=new G,Qa=new G,tc=new G,ec=new ye,nc=new ye,ic=new ye,ji=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Cn.subVectors(t,e),s.cross(Cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Cn.subVectors(s,e),ii.subVectors(n,e),Ka.subVectors(t,e);let o=Cn.dot(Cn),a=Cn.dot(ii),l=Cn.dot(Ka),c=ii.dot(ii),h=ii.dot(Ka),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,d=(o*h-a*l)*f;return r.set(1-p-d,d,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,si.x),l.addScaledVector(o,si.y),l.addScaledVector(a,si.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return ec.setScalar(0),nc.setScalar(0),ic.setScalar(0),ec.fromBufferAttribute(t,e),nc.fromBufferAttribute(t,n),ic.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ec,r.x),o.addScaledVector(nc,r.y),o.addScaledVector(ic,r.z),o}static isFrontFacing(t,e,n,s){return Cn.subVectors(n,e),ii.subVectors(t,e),Cn.cross(ii).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Cn.cross(ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;_s.subVectors(s,n),ys.subVectors(r,n),ja.subVectors(t,n);let l=_s.dot(ja),c=ys.dot(ja);if(l<=0&&c<=0)return e.copy(n);Qa.subVectors(t,s);let h=_s.dot(Qa),u=ys.dot(Qa);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(_s,o);tc.subVectors(t,r);let p=_s.dot(tc),d=ys.dot(tc);if(d>=0&&p<=d)return e.copy(r);let g=p*c-l*d;if(g<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(n).addScaledVector(ys,a);let x=h*d-p*u;if(x<=0&&u-h>=0&&p-d>=0)return Jh.subVectors(r,s),a=(u-h)/(u-h+(p-d)),e.copy(s).addScaledVector(Jh,a);let m=1/(x+g+f);return o=g*m,a=f*m,e.copy(n).addScaledVector(_s,o).addScaledVector(ys,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},fo={h:0,s:0,l:0};function sc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=de){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=id(t,1),e=sn(e,0,1),n=sn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=sc(o,r,t+1/3),this.g=sc(o,r,t),this.b=sc(o,r,t-1/3)}return xe.toWorkingColorSpace(this,s),this}setStyle(t,e=de){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=de){let n=Qu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=li(t.r),this.g=li(t.g),this.b=li(t.b),this}copyLinearToSRGB(t){return this.r=Ps(t.r),this.g=Ps(t.g),this.b=Ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=de){return xe.fromWorkingColorSpace(Je.copy(this),t),Math.round(sn(Je.r*255,0,255))*65536+Math.round(sn(Je.g*255,0,255))*256+Math.round(sn(Je.b*255,0,255))}getHexString(t=de){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.fromWorkingColorSpace(Je.copy(this),e);let n=Je.r,s=Je.g,r=Je.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.fromWorkingColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=de){xe.fromWorkingColorSpace(Je.copy(this),t);let e=Je.r,n=Je.g,s=Je.b;return t!==de?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ti),this.setHSL(Ti.h+t,Ti.s+e,Ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ti),t.getHSL(fo);let n=Ha(Ti.h,fo.h,e),s=Ha(Ti.s,fo.s,e),r=Ha(Ti.l,fo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new Ft;Ft.NAMES=Qu;var gd=0,zn=class extends Li{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Fr(),this.name="",this.blending=Rs,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gc,this.blendDst=vc,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=us,this.stencilZFail=us,this.stencilZPass=us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Rs&&(n.blending=this.blending),this.side!==Ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==gc&&(n.blendSrc=this.blendSrc),this.blendDst!==vc&&(n.blendDst=this.blendDst),this.blendEquation!==Ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ls&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==us&&(n.stencilFail=this.stencilFail),this.stencilZFail!==us&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==us&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},be=class extends zn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.combine=Fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Fe=new G,po=new se,Ye=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zh,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)po.fromBufferAttribute(this,e),po.applyMatrix3(t),this.setXY(e,po.x,po.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=dr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=nn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=dr(e,this.array)),e}setX(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=dr(e,this.array)),e}setY(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=dr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=dr(e,this.array)),e}setW(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),n=nn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),n=nn(n,this.array),s=nn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),n=nn(n,this.array),s=nn(s,this.array),r=nn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==zh&&(t.usage=this.usage),t}};var Yo=class extends Ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Zo=class extends Ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ht=class extends Ye{constructor(t,e,n){super(new Float32Array(t),e,n)}},vd=0,vn=new Et,rc=new Ne,Ms=new G,dn=new Ln,gr=new Ln,He=new G,ge=class i extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ju(t)?Zo:Yo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return rc.lookAt(t),rc.updateMatrix(),this.applyMatrix4(rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ht(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];gr.setFromBufferAttribute(a),this.morphTargetsRelative?(He.addVectors(dn.min,gr.min),dn.expandByPoint(He),He.addVectors(dn.max,gr.max),dn.expandByPoint(He)):(dn.expandByPoint(gr.min),dn.expandByPoint(gr.max))}dn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)He.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(He));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)He.fromBufferAttribute(a,c),l&&(Ms.fromBufferAttribute(t,c),He.add(Ms)),s=Math.max(s,n.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ye(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new G,l[L]=new G;let c=new G,h=new G,u=new G,f=new se,p=new se,d=new se,g=new G,x=new G;function m(L,E,b){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,E),d.fromBufferAttribute(r,b),h.sub(c),u.sub(c),p.sub(f),d.sub(f);let T=1/(p.x*d.y-d.x*p.y);isFinite(T)&&(g.copy(h).multiplyScalar(d.y).addScaledVector(u,-p.y).multiplyScalar(T),x.copy(u).multiplyScalar(p.x).addScaledVector(h,-d.x).multiplyScalar(T),a[L].add(g),a[E].add(g),a[b].add(g),l[L].add(x),l[E].add(x),l[b].add(x))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let L=0,E=v.length;L<E;++L){let b=v[L],T=b.start,Z=b.count;for(let W=T,X=T+Z;W<X;W+=3)m(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let _=new G,y=new G,D=new G,A=new G;function C(L){D.fromBufferAttribute(s,L),A.copy(D);let E=a[L];_.copy(E),_.sub(D.multiplyScalar(D.dot(E))).normalize(),y.crossVectors(A,E);let T=y.dot(l[L])<0?-1:1;o.setXYZW(L,_.x,_.y,_.z,T)}for(let L=0,E=v.length;L<E;++L){let b=v[L],T=b.start,Z=b.count;for(let W=T,X=T+Z;W<X;W+=3)C(t.getX(W+0)),C(t.getX(W+1)),C(t.getX(W+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new G,r=new G,o=new G,a=new G,l=new G,c=new G,h=new G,u=new G;if(t)for(let f=0,p=t.count;f<p;f+=3){let d=t.getX(f+0),g=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),a.add(h),l.add(h),c.add(h),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,d=0;for(let g=0,x=l.length;g<x;g++){a.isInterleavedBufferAttribute?p=l[g]*a.data.stride+a.offset:p=l[g]*h;for(let m=0;m<h;m++)f[d++]=c[p++]}return new Ye(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kh=new Et,qi=new Tr,mo=new Dn,jh=new G,xo=new G,go=new G,vo=new G,oc=new G,_o=new G,Qh=new G,yo=new G,gt=class extends Ne{constructor(t=new ge,e=new be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){_o.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(oc.fromBufferAttribute(u,t),o?_o.addScaledVector(oc,h):_o.addScaledVector(oc.sub(e),h))}e.add(_o)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(r),qi.copy(t.ray).recast(t.near),!(mo.containsPoint(qi.origin)===!1&&(qi.intersectSphere(mo,jh)===null||qi.origin.distanceToSquared(jh)>(t.far-t.near)**2))&&(Kh.copy(r).invert(),qi.copy(t.ray).applyMatrix4(Kh),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,qi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,g=f.length;d<g;d++){let x=f[d],m=o[x.materialIndex],v=Math.max(x.start,p.start),_=Math.min(a.count,Math.min(x.start+x.count,p.start+p.count));for(let y=v,D=_;y<D;y+=3){let A=a.getX(y),C=a.getX(y+1),L=a.getX(y+2);s=Mo(this,m,t,n,c,h,u,A,C,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let x=d,m=g;x<m;x+=3){let v=a.getX(x),_=a.getX(x+1),y=a.getX(x+2);s=Mo(this,o,t,n,c,h,u,v,_,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,g=f.length;d<g;d++){let x=f[d],m=o[x.materialIndex],v=Math.max(x.start,p.start),_=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let y=v,D=_;y<D;y+=3){let A=y,C=y+1,L=y+2;s=Mo(this,m,t,n,c,h,u,A,C,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let x=d,m=g;x<m;x+=3){let v=x,_=x+1,y=x+2;s=Mo(this,o,t,n,c,h,u,v,_,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function _d(i,t,e,n,s,r,o,a){let l;if(t.side===rn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ii,a),l===null)return null;yo.copy(a),yo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(yo);return c<e.near||c>e.far?null:{distance:c,point:yo.clone(),object:i}}function Mo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,xo),i.getVertexPosition(l,go),i.getVertexPosition(c,vo);let h=_d(i,t,e,n,xo,go,vo,Qh);if(h){let u=new G;ji.getBarycoord(Qh,xo,go,vo,u),s&&(h.uv=ji.getInterpolatedAttribute(s,a,l,c,u,new se)),r&&(h.uv1=ji.getInterpolatedAttribute(r,a,l,c,u,new se)),o&&(h.normal=ji.getInterpolatedAttribute(o,a,l,c,u,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new G,materialIndex:0};ji.getNormal(xo,go,vo,f.normal),h.face=f,h.barycoord=u}return h}var Te=class i extends ge{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(u,2));function d(g,x,m,v,_,y,D,A,C,L,E){let b=y/C,T=D/L,Z=y/2,W=D/2,X=A/2,j=C+1,S=L+1,P=0,z=0,H=new G;for(let J=0;J<S;J++){let $=J*T-W;for(let rt=0;rt<j;rt++){let tt=rt*b-Z;H[g]=tt*v,H[x]=$*_,H[m]=X,c.push(H.x,H.y,H.z),H[g]=0,H[x]=0,H[m]=A>0?1:-1,h.push(H.x,H.y,H.z),u.push(rt/C),u.push(1-J/L),P+=1}}for(let J=0;J<L;J++)for(let $=0;$<C;$++){let rt=f+$+j*J,tt=f+$+j*(J+1),N=f+($+1)+j*(J+1),K=f+($+1)+j*J;l.push(rt,tt,K),l.push(tt,N,K),z+=6}a.addGroup(p,z,E),p+=z,f+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Fs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Qe(i){let t={};for(let e=0;e<i.length;e++){let n=Fs(i[e]);for(let s in n)t[s]=n[s]}return t}function yd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function t0(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var Md={clone:Fs,merge:Qe},bd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ed=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jn=class extends zn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bd,this.fragmentShader=Ed,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=yd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},$o=class extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=ci}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ai=new G,tu=new se,eu=new se,qe=class extends $o{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ba*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vo*2*Math.atan(Math.tan(Ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z)}getViewSize(t,e){return this.getViewBounds(t,tu,eu),e.subVectors(eu,tu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ba*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},bs=-90,Es=1,rl=class extends Ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qe(bs,Es,t,e);s.layers=this.layers,this.add(s);let r=new qe(bs,Es,t,e);r.layers=this.layers,this.add(r);let o=new qe(bs,Es,t,e);o.layers=this.layers,this.add(o);let a=new qe(bs,Es,t,e);a.layers=this.layers,this.add(a);let l=new qe(bs,Es,t,e);l.layers=this.layers,this.add(l);let c=new qe(bs,Es,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ho)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Jo=class extends on{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ds,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ol=class extends In{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Jo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Zn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Te(5,5,5),r=new Jn({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Ci});r.uniforms.tEquirect.value=e;let o=new gt(s,r),a=e.minFilter;return e.minFilter===ai&&(e.minFilter=Zn),new rl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ac=new G,Sd=new G,wd=new te,oi=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ac.subVectors(n,e).cross(Sd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ac),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||wd.getNormalMatrix(t),s=this.coplanarPoint(ac).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Yi=new Dn,bo=new G,Ar=class{constructor(t=new oi,e=new oi,n=new oi,s=new oi,r=new oi,o=new oi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ci){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],d=s[9],g=s[10],x=s[11],m=s[12],v=s[13],_=s[14],y=s[15];if(n[0].setComponents(l-r,f-c,x-p,y-m).normalize(),n[1].setComponents(l+r,f+c,x+p,y+m).normalize(),n[2].setComponents(l+o,f+h,x+d,y+v).normalize(),n[3].setComponents(l-o,f-h,x-d,y-v).normalize(),n[4].setComponents(l-a,f-u,x-g,y-_).normalize(),e===ci)n[5].setComponents(l+a,f+u,x+g,y+_).normalize();else if(e===Ho)n[5].setComponents(a,u,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(t){return Yi.center.set(0,0,0),Yi.radius=.7071067811865476,Yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(bo.x=s.normal.x>0?t.max.x:t.min.x,bo.y=s.normal.y>0?t.max.y:t.min.y,bo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(bo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function e0(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Td(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,d)=>p.start-d.start);let f=0;for(let p=1;p<u.length;p++){let d=u[f],g=u[p];g.start<=d.start+d.count+1?d.count=Math.max(d.count,g.start+g.count-d.start):(++f,u[f]=g)}u.length=f+1;for(let p=0,d=u.length;p<d;p++){let g=u[p];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Me=class i extends ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,p=[],d=[],g=[],x=[];for(let m=0;m<h;m++){let v=m*f-o;for(let _=0;_<c;_++){let y=_*u-r;d.push(y,-v,0),g.push(0,0,1),x.push(_/a),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let _=v+c*m,y=v+c*(m+1),D=v+1+c*(m+1),A=v+1+c*m;p.push(_,y,A),p.push(y,D,A)}this.setIndex(p),this.setAttribute("position",new Ht(d,3)),this.setAttribute("normal",new Ht(g,3)),this.setAttribute("uv",new Ht(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ad=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Cd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Id=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ld=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,zd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ud=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Nd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Od=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Bd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Hd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$d=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Jd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Kd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,jd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Qd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ep=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,np=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ip="gl_FragColor = linearToOutputTexel( gl_FragColor );",sp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,op=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ap=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,cp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,hp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,up=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,mp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,_p=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,yp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ep=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,wp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Tp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ap=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Rp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ip=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Up=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Np=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Op=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Gp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Xp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$p=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Jp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,em=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,nm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,im=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,om=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,am=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,lm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,hm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,um=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,fm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,pm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,xm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_m=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ym=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Mm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,wm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Am=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Im=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Dm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,zm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Um=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,km=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Om=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Bm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Hm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Xm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ym=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Zm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$m=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Km=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,t1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,e1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,n1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,i1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,s1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,r1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Kt={alphahash_fragment:Ad,alphahash_pars_fragment:Rd,alphamap_fragment:Cd,alphamap_pars_fragment:Pd,alphatest_fragment:Id,alphatest_pars_fragment:Ld,aomap_fragment:Dd,aomap_pars_fragment:zd,batching_pars_vertex:Ud,batching_vertex:Nd,begin_vertex:Fd,beginnormal_vertex:kd,bsdfs:Od,iridescence_fragment:Bd,bumpmap_pars_fragment:Hd,clipping_planes_fragment:Vd,clipping_planes_pars_fragment:Gd,clipping_planes_pars_vertex:Wd,clipping_planes_vertex:Xd,color_fragment:qd,color_pars_fragment:Yd,color_pars_vertex:Zd,color_vertex:$d,common:Jd,cube_uv_reflection_fragment:Kd,defaultnormal_vertex:jd,displacementmap_pars_vertex:Qd,displacementmap_vertex:tp,emissivemap_fragment:ep,emissivemap_pars_fragment:np,colorspace_fragment:ip,colorspace_pars_fragment:sp,envmap_fragment:rp,envmap_common_pars_fragment:op,envmap_pars_fragment:ap,envmap_pars_vertex:cp,envmap_physical_pars_fragment:_p,envmap_vertex:lp,fog_vertex:hp,fog_pars_vertex:up,fog_fragment:fp,fog_pars_fragment:dp,gradientmap_pars_fragment:pp,lightmap_pars_fragment:mp,lights_lambert_fragment:xp,lights_lambert_pars_fragment:gp,lights_pars_begin:vp,lights_toon_fragment:yp,lights_toon_pars_fragment:Mp,lights_phong_fragment:bp,lights_phong_pars_fragment:Ep,lights_physical_fragment:Sp,lights_physical_pars_fragment:wp,lights_fragment_begin:Tp,lights_fragment_maps:Ap,lights_fragment_end:Rp,logdepthbuf_fragment:Cp,logdepthbuf_pars_fragment:Pp,logdepthbuf_pars_vertex:Ip,logdepthbuf_vertex:Lp,map_fragment:Dp,map_pars_fragment:zp,map_particle_fragment:Up,map_particle_pars_fragment:Np,metalnessmap_fragment:Fp,metalnessmap_pars_fragment:kp,morphinstance_vertex:Op,morphcolor_vertex:Bp,morphnormal_vertex:Hp,morphtarget_pars_vertex:Vp,morphtarget_vertex:Gp,normal_fragment_begin:Wp,normal_fragment_maps:Xp,normal_pars_fragment:qp,normal_pars_vertex:Yp,normal_vertex:Zp,normalmap_pars_fragment:$p,clearcoat_normal_fragment_begin:Jp,clearcoat_normal_fragment_maps:Kp,clearcoat_pars_fragment:jp,iridescence_pars_fragment:Qp,opaque_fragment:tm,packing:em,premultiplied_alpha_fragment:nm,project_vertex:im,dithering_fragment:sm,dithering_pars_fragment:rm,roughnessmap_fragment:om,roughnessmap_pars_fragment:am,shadowmap_pars_fragment:cm,shadowmap_pars_vertex:lm,shadowmap_vertex:hm,shadowmask_pars_fragment:um,skinbase_vertex:fm,skinning_pars_vertex:dm,skinning_vertex:pm,skinnormal_vertex:mm,specularmap_fragment:xm,specularmap_pars_fragment:gm,tonemapping_fragment:vm,tonemapping_pars_fragment:_m,transmission_fragment:ym,transmission_pars_fragment:Mm,uv_pars_fragment:bm,uv_pars_vertex:Em,uv_vertex:Sm,worldpos_vertex:wm,background_vert:Tm,background_frag:Am,backgroundCube_vert:Rm,backgroundCube_frag:Cm,cube_vert:Pm,cube_frag:Im,depth_vert:Lm,depth_frag:Dm,distanceRGBA_vert:zm,distanceRGBA_frag:Um,equirect_vert:Nm,equirect_frag:Fm,linedashed_vert:km,linedashed_frag:Om,meshbasic_vert:Bm,meshbasic_frag:Hm,meshlambert_vert:Vm,meshlambert_frag:Gm,meshmatcap_vert:Wm,meshmatcap_frag:Xm,meshnormal_vert:qm,meshnormal_frag:Ym,meshphong_vert:Zm,meshphong_frag:$m,meshphysical_vert:Jm,meshphysical_frag:Km,meshtoon_vert:jm,meshtoon_frag:Qm,points_vert:t1,points_frag:e1,shadow_vert:n1,shadow_frag:i1,sprite_vert:s1,sprite_frag:r1},Rt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Yn={basic:{uniforms:Qe([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:Qe([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:Qe([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:Qe([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:Qe([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:Qe([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:Qe([Rt.points,Rt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:Qe([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:Qe([Rt.common,Rt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:Qe([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:Qe([Rt.sprite,Rt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:Qe([Rt.common,Rt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:Qe([Rt.lights,Rt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};Yn.physical={uniforms:Qe([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var Eo={r:0,b:0,g:0},Zi=new Ve,o1=new Et;function a1(i,t,e,n,s,r,o){let a=new Ft(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function d(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function g(v){let _=!1,y=d(v);y===null?m(a,l):y&&y.isColor&&(m(y,1),_=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,_){let y=d(_);y&&(y.isCubeTexture||y.mapping===aa)?(h===void 0&&(h=new gt(new Te(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:Fs(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Zi.copy(_.backgroundRotation),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(o1.makeRotationFromEuler(Zi)),h.material.toneMapped=xe.getTransfer(y.colorSpace)!==_e,(u!==y||f!==y.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,p=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new gt(new Me(2,2),new Jn({name:"BackgroundMaterial",uniforms:Fs(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=xe.getTransfer(y.colorSpace)!==_e,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,p=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,_){v.getRGB(Eo,t0(i)),n.buffers.color.setClear(Eo.r,Eo.g,Eo.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,m(a,l)},render:g,addToRenderList:x}}function c1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(b,T,Z,W,X){let j=!1,S=u(W,Z,T);r!==S&&(r=S,c(r.object)),j=p(b,W,Z,X),j&&d(b,W,Z,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,y(b,T,Z,W),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,T,Z){let W=Z.wireframe===!0,X=n[b.id];X===void 0&&(X={},n[b.id]=X);let j=X[T.id];j===void 0&&(j={},X[T.id]=j);let S=j[W];return S===void 0&&(S=f(l()),j[W]=S),S}function f(b){let T=[],Z=[],W=[];for(let X=0;X<e;X++)T[X]=0,Z[X]=0,W[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:Z,attributeDivisors:W,object:b,attributes:{},index:null}}function p(b,T,Z,W){let X=r.attributes,j=T.attributes,S=0,P=Z.getAttributes();for(let z in P)if(P[z].location>=0){let J=X[z],$=j[z];if($===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&($=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&($=b.instanceColor)),J===void 0||J.attribute!==$||$&&J.data!==$.data)return!0;S++}return r.attributesNum!==S||r.index!==W}function d(b,T,Z,W){let X={},j=T.attributes,S=0,P=Z.getAttributes();for(let z in P)if(P[z].location>=0){let J=j[z];J===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(J=b.instanceColor));let $={};$.attribute=J,J&&J.data&&($.data=J.data),X[z]=$,S++}r.attributes=X,r.attributesNum=S,r.index=W}function g(){let b=r.newAttributes;for(let T=0,Z=b.length;T<Z;T++)b[T]=0}function x(b){m(b,0)}function m(b,T){let Z=r.newAttributes,W=r.enabledAttributes,X=r.attributeDivisors;Z[b]=1,W[b]===0&&(i.enableVertexAttribArray(b),W[b]=1),X[b]!==T&&(i.vertexAttribDivisor(b,T),X[b]=T)}function v(){let b=r.newAttributes,T=r.enabledAttributes;for(let Z=0,W=T.length;Z<W;Z++)T[Z]!==b[Z]&&(i.disableVertexAttribArray(Z),T[Z]=0)}function _(b,T,Z,W,X,j,S){S===!0?i.vertexAttribIPointer(b,T,Z,X,j):i.vertexAttribPointer(b,T,Z,W,X,j)}function y(b,T,Z,W){g();let X=W.attributes,j=Z.getAttributes(),S=T.defaultAttributeValues;for(let P in j){let z=j[P];if(z.location>=0){let H=X[P];if(H===void 0&&(P==="instanceMatrix"&&b.instanceMatrix&&(H=b.instanceMatrix),P==="instanceColor"&&b.instanceColor&&(H=b.instanceColor)),H!==void 0){let J=H.normalized,$=H.itemSize,rt=t.get(H);if(rt===void 0)continue;let tt=rt.buffer,N=rt.type,K=rt.bytesPerElement,mt=N===i.INT||N===i.UNSIGNED_INT||H.gpuType===Ol;if(H.isInterleavedBufferAttribute){let yt=H.data,It=yt.stride,Bt=H.offset;if(yt.isInstancedInterleavedBuffer){for(let Lt=0;Lt<z.locationSize;Lt++)m(z.location+Lt,yt.meshPerAttribute);b.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Lt=0;Lt<z.locationSize;Lt++)x(z.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Lt=0;Lt<z.locationSize;Lt++)_(z.location+Lt,$/z.locationSize,N,J,It*K,(Bt+$/z.locationSize*Lt)*K,mt)}else{if(H.isInstancedBufferAttribute){for(let yt=0;yt<z.locationSize;yt++)m(z.location+yt,H.meshPerAttribute);b.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let yt=0;yt<z.locationSize;yt++)x(z.location+yt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let yt=0;yt<z.locationSize;yt++)_(z.location+yt,$/z.locationSize,N,J,$*K,$/z.locationSize*yt*K,mt)}}else if(S!==void 0){let J=S[P];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(z.location,J);break;case 3:i.vertexAttrib3fv(z.location,J);break;case 4:i.vertexAttrib4fv(z.location,J);break;default:i.vertexAttrib1fv(z.location,J)}}}}v()}function D(){L();for(let b in n){let T=n[b];for(let Z in T){let W=T[Z];for(let X in W)h(W[X].object),delete W[X];delete T[Z]}delete n[b]}}function A(b){if(n[b.id]===void 0)return;let T=n[b.id];for(let Z in T){let W=T[Z];for(let X in W)h(W[X].object),delete W[X];delete T[Z]}delete n[b.id]}function C(b){for(let T in n){let Z=n[T];if(Z[b.id]===void 0)continue;let W=Z[b.id];for(let X in W)h(W[X].object),delete W[X];delete Z[b.id]}}function L(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:E,dispose:D,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:g,enableAttribute:x,disableUnusedAttributes:v}}function l1(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let d=0;d<u;d++)p+=h[d];e.update(p,n,1)}function l(c,h,u,f){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<c.length;d++)o(c[d],h[d],f[d]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g]*f[g];e.update(d,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function h1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==Pn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let L=C===os&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==hi&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==$n&&!L)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=d>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:d,maxTextureSize:g,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:D,maxSamples:A}}function u1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new oi,a=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let d=u.clippingPlanes,g=u.clipIntersection,x=u.clipShadows,m=i.get(u);if(!s||d===null||d.length===0||r&&!x)r?h(null):c();else{let v=r?0:n,_=v*4,y=m.clippingState||null;l.value=y,y=h(d,f,_,p);for(let D=0;D!==_;++D)y[D]=e[D];m.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,d){let g=u!==null?u.length:0,x=null;if(g!==0){if(x=l.value,d!==!0||x===null){let m=p+g*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(x===null||x.length<m)&&(x=new Float32Array(m));for(let _=0,y=p;_!==g;++_,y+=4)o.copy(u[_]).applyMatrix4(v,a),o.normal.toArray(x,y),x[y+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}function f1(i){let t=new WeakMap;function e(o,a){return a===Tc?o.mapping=Ds:a===Ac&&(o.mapping=zs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Tc||a===Ac)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ol(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ks=class extends $o{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ts=4,nu=[.125,.215,.35,.446,.526,.582],Qi=20,cc=new ks,iu=new Ft,lc=null,hc=0,uc=0,fc=!1,Ji=(1+Math.sqrt(5))/2,Ss=1/Ji,su=[new G(-Ji,Ss,0),new G(Ji,Ss,0),new G(-Ss,0,Ji),new G(Ss,0,Ji),new G(0,Ji,-Ss),new G(0,Ji,Ss),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],Ko=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){lc=this._renderer.getRenderTarget(),hc=this._renderer.getActiveCubeFace(),uc=this._renderer.getActiveMipmapLevel(),fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=au(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ou(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(lc,hc,uc),this._renderer.xr.enabled=fc,t.scissorTest=!1,So(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ds||t.mapping===zs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),lc=this._renderer.getRenderTarget(),hc=this._renderer.getActiveCubeFace(),uc=this._renderer.getActiveMipmapLevel(),fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Zn,minFilter:Zn,generateMipmaps:!1,type:os,format:Pn,colorSpace:Gs,depthBuffer:!1},s=ru(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ru(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=d1(r)),this._blurMaterial=p1(r,t,e)}return s}_compileMaterial(t){let e=new gt(this._lodPlanes[0],t);this._renderer.compile(e,cc)}_sceneToCubeUV(t,e,n,s){let a=new qe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(iu),h.toneMapping=Pi,h.autoClear=!1;let p=new be({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),d=new gt(new Te,p),g=!1,x=t.background;x?x.isColor&&(p.color.copy(x),t.background=null,g=!0):(p.color.copy(iu),g=!0);for(let m=0;m<6;m++){let v=m%3;v===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):v===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let _=this._cubeSize;So(s,v*_,m>2?_:0,_,_),h.setRenderTarget(s),g&&h.render(d,a),h.render(t,a)}d.geometry.dispose(),d.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ds||t.mapping===zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=au()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ou());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new gt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;So(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,cc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=su[(s-r-1)%su.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new gt(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,d=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Qi-1),g=r/d,x=isFinite(r)?1+Math.floor(h*g):Qi;x>Qi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Qi}`);let m=[],v=0;for(let C=0;C<Qi;++C){let L=C/g,E=Math.exp(-L*L/2);m.push(E),C===0?v+=E:C<x&&(v+=2*E)}for(let C=0;C<m.length;C++)m[C]=m[C]/v;f.envMap.value=t.texture,f.samples.value=x,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=d,f.mipInt.value=_-n;let y=this._sizeLods[s],D=3*y*(s>_-Ts?s-_+Ts:0),A=4*(this._cubeSize-y);So(e,D,A,3*y,2*y),l.setRenderTarget(e),l.render(u,cc)}};function d1(i){let t=[],e=[],n=[],s=i,r=i-Ts+1+nu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ts?l=nu[o-i+Ts-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,d=6,g=3,x=2,m=1,v=new Float32Array(g*d*p),_=new Float32Array(x*d*p),y=new Float32Array(m*d*p);for(let A=0;A<p;A++){let C=A%3*2/3-1,L=A>2?0:-1,E=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];v.set(E,g*d*A),_.set(f,x*d*A);let b=[A,A,A,A,A,A];y.set(b,m*d*A)}let D=new ge;D.setAttribute("position",new Ye(v,g)),D.setAttribute("uv",new Ye(_,x)),D.setAttribute("faceIndex",new Ye(y,m)),t.push(D),s>Ts&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ru(i,t,e){let n=new In(i,t,e);return n.texture.mapping=aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function So(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function p1(i,t,e){let n=new Float32Array(Qi),s=new G(0,1,0);return new Jn({name:"SphericalGaussianBlur",defines:{n:Qi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function ou(){return new Jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function au(){return new Jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Yl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function m1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Tc||l===Ac,h=l===Ds||l===zs;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Ko(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Ko(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function x1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&br("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function g1(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let d in f.attributes)t.remove(f.attributes[d]);for(let d in f.morphAttributes){let g=f.morphAttributes[d];for(let x=0,m=g.length;x<m;x++)t.remove(g[x])}f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let d in p){let g=p[d];for(let x=0,m=g.length;x<m;x++)t.update(g[x],i.ARRAY_BUFFER)}}function c(u){let f=[],p=u.index,d=u.attributes.position,g=0;if(p!==null){let v=p.array;g=p.version;for(let _=0,y=v.length;_<y;_+=3){let D=v[_+0],A=v[_+1],C=v[_+2];f.push(D,A,A,C,C,D)}}else if(d!==void 0){let v=d.array;g=d.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let D=_+0,A=_+1,C=_+2;f.push(D,A,A,C,C,D)}}else return;let x=new(ju(f)?Zo:Yo)(f,1);x.version=g;let m=r.get(u);m&&t.remove(m),r.set(u,x)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function v1(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*o),e.update(p,n,1)}function c(f,p,d){d!==0&&(i.drawElementsInstanced(n,p,r,f*o,d),e.update(p,n,d))}function h(f,p,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,d);let x=0;for(let m=0;m<d;m++)x+=p[m];e.update(x,n,1)}function u(f,p,d,g){if(d===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let m=0;m<f.length;m++)c(f[m]/o,p[m],g[m]);else{x.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,g,0,d);let m=0;for(let v=0;v<d;v++)m+=p[v]*g[v];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function _1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function y1(i,t,e){let n=new WeakMap,s=new ye;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let E=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;p===!0&&(_=1),d===!0&&(_=2),g===!0&&(_=3);let y=a.attributes.position.count*_,D=1;y>t.maxTextureSize&&(D=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let A=new Float32Array(y*D*4*u),C=new Xo(A,y,D,u);C.type=$n,C.needsUpdate=!0;let L=_*4;for(let b=0;b<u;b++){let T=x[b],Z=m[b],W=v[b],X=y*D*4*b;for(let j=0;j<T.count;j++){let S=j*L;p===!0&&(s.fromBufferAttribute(T,j),A[X+S+0]=s.x,A[X+S+1]=s.y,A[X+S+2]=s.z,A[X+S+3]=0),d===!0&&(s.fromBufferAttribute(Z,j),A[X+S+4]=s.x,A[X+S+5]=s.y,A[X+S+6]=s.z,A[X+S+7]=0),g===!0&&(s.fromBufferAttribute(W,j),A[X+S+8]=s.x,A[X+S+9]=s.y,A[X+S+10]=s.z,A[X+S+11]=W.itemSize===4?s.w:1)}}f={count:u,texture:C,size:new se(y,D)},n.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];let d=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function M1(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var jo=class extends on{constructor(t,e,n,s,r,o,a,l,c,h=Cs){if(h!==Cs&&h!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Cs&&(n=es),n===void 0&&h===Ns&&(n=Us),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:pn,this.minFilter=l!==void 0?l:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},n0=new on,cu=new jo(1,1),i0=new Xo,s0=new sl,r0=new Jo,lu=[],hu=[],uu=new Float32Array(16),fu=new Float32Array(9),du=new Float32Array(4);function Ws(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=lu[s];if(r===void 0&&(r=new Float32Array(s),lu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function la(i,t){let e=hu[t];e===void 0&&(e=new Int32Array(t),hu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function b1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function E1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),Be(e,t)}}function S1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),Be(e,t)}}function w1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),Be(e,t)}}function T1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;du.set(n),i.uniformMatrix2fv(this.addr,!1,du),Be(e,n)}}function A1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;fu.set(n),i.uniformMatrix3fv(this.addr,!1,fu),Be(e,n)}}function R1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;uu.set(n),i.uniformMatrix4fv(this.addr,!1,uu),Be(e,n)}}function C1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function P1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),Be(e,t)}}function I1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),Be(e,t)}}function L1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),Be(e,t)}}function D1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),Be(e,t)}}function U1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),Be(e,t)}}function N1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),Be(e,t)}}function F1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(cu.compareFunction=Ku,r=cu):r=n0,e.setTexture2D(t||r,s)}function k1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||s0,s)}function O1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||r0,s)}function B1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||i0,s)}function H1(i){switch(i){case 5126:return b1;case 35664:return E1;case 35665:return S1;case 35666:return w1;case 35674:return T1;case 35675:return A1;case 35676:return R1;case 5124:case 35670:return C1;case 35667:case 35671:return P1;case 35668:case 35672:return I1;case 35669:case 35673:return L1;case 5125:return D1;case 36294:return z1;case 36295:return U1;case 36296:return N1;case 35678:case 36198:case 36298:case 36306:case 35682:return F1;case 35679:case 36299:case 36307:return k1;case 35680:case 36300:case 36308:case 36293:return O1;case 36289:case 36303:case 36311:case 36292:return B1}}function V1(i,t){i.uniform1fv(this.addr,t)}function G1(i,t){let e=Ws(t,this.size,2);i.uniform2fv(this.addr,e)}function W1(i,t){let e=Ws(t,this.size,3);i.uniform3fv(this.addr,e)}function X1(i,t){let e=Ws(t,this.size,4);i.uniform4fv(this.addr,e)}function q1(i,t){let e=Ws(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Y1(i,t){let e=Ws(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Z1(i,t){let e=Ws(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function $1(i,t){i.uniform1iv(this.addr,t)}function J1(i,t){i.uniform2iv(this.addr,t)}function K1(i,t){i.uniform3iv(this.addr,t)}function j1(i,t){i.uniform4iv(this.addr,t)}function Q1(i,t){i.uniform1uiv(this.addr,t)}function tx(i,t){i.uniform2uiv(this.addr,t)}function ex(i,t){i.uniform3uiv(this.addr,t)}function nx(i,t){i.uniform4uiv(this.addr,t)}function ix(i,t,e){let n=this.cache,s=t.length,r=la(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||n0,r[o])}function sx(i,t,e){let n=this.cache,s=t.length,r=la(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||s0,r[o])}function rx(i,t,e){let n=this.cache,s=t.length,r=la(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||r0,r[o])}function ox(i,t,e){let n=this.cache,s=t.length,r=la(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||i0,r[o])}function ax(i){switch(i){case 5126:return V1;case 35664:return G1;case 35665:return W1;case 35666:return X1;case 35674:return q1;case 35675:return Y1;case 35676:return Z1;case 5124:case 35670:return $1;case 35667:case 35671:return J1;case 35668:case 35672:return K1;case 35669:case 35673:return j1;case 5125:return Q1;case 36294:return tx;case 36295:return ex;case 36296:return nx;case 35678:case 36198:case 36298:case 36306:case 35682:return ix;case 35679:case 36299:case 36307:return sx;case 35680:case 36300:case 36308:case 36293:return rx;case 36289:case 36303:case 36311:case 36292:return ox}}var al=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=H1(e.type)}},cl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ax(e.type)}},ll=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},dc=/(\w+)(\])?(\[|\.)?/g;function pu(i,t){i.seq.push(t),i.map[t.id]=t}function cx(i,t,e){let n=i.name,s=n.length;for(dc.lastIndex=0;;){let r=dc.exec(n),o=dc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){pu(e,c===void 0?new al(a,i,t):new cl(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new ll(a),pu(e,u)),e=u}}}var Is=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);cx(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function mu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var lx=37297,hx=0;function ux(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var xu=new te;function fx(i){xe._getMatrix(xu,xe.workingColorSpace,i);let t=`mat3( ${xu.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case ca:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function gu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ux(i.getShaderSource(t),o)}else return s}function dx(i,t){let e=fx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function px(i,t){let e;switch(t){case Bf:e="Linear";break;case Hf:e="Reinhard";break;case Vf:e="Cineon";break;case kl:e="ACESFilmic";break;case Wf:e="AgX";break;case Xf:e="Neutral";break;case Gf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wo=new G;function mx(){xe.getLuminanceCoefficients(wo);let i=wo.x.toFixed(4),t=wo.y.toFixed(4),e=wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Er).join(`
`)}function gx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Er(i){return i!==""}function vu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function _u(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _x=/^[ \t]*#include +<([\w\d./]+)>/gm;function hl(i){return i.replace(_x,Mx)}var yx=new Map;function Mx(i,t){let e=Kt[t];if(e===void 0){let n=yx.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return hl(e)}var bx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yu(i){return i.replace(bx,Ex)}function Ex(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Sx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Bu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===_f?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ri&&(t="SHADOWMAP_TYPE_VSM"),t}function wx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ds:case zs:t="ENVMAP_TYPE_CUBE";break;case aa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Tx(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case zs:t="ENVMAP_MODE_REFRACTION";break}return t}function Ax(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Fl:t="ENVMAP_BLENDING_MULTIPLY";break;case kf:t="ENVMAP_BLENDING_MIX";break;case Of:t="ENVMAP_BLENDING_ADD";break}return t}function Rx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Cx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Sx(e),c=wx(e),h=Tx(e),u=Ax(e),f=Rx(e),p=xx(e),d=gx(r),g=s.createProgram(),x,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Er).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Er).join(`
`),m.length>0&&(m+=`
`)):(x=[Mu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Er).join(`
`),m=[Mu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pi?"#define TONE_MAPPING":"",e.toneMapping!==Pi?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Pi?px("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,dx("linearToOutputTexel",e.outputColorSpace),mx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Er).join(`
`)),o=hl(o),o=vu(o,e),o=_u(o,e),a=hl(a),a=vu(a,e),a=_u(a,e),o=yu(o),a=yu(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,x=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=v+x+o,y=v+m+a,D=mu(s,s.VERTEX_SHADER,_),A=mu(s,s.FRAGMENT_SHADER,y);s.attachShader(g,D),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function C(T){if(i.debug.checkShaderErrors){let Z=s.getProgramInfoLog(g).trim(),W=s.getShaderInfoLog(D).trim(),X=s.getShaderInfoLog(A).trim(),j=!0,S=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,D,A);else{let P=gu(s,D,"vertex"),z=gu(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+Z+`
`+P+`
`+z)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(W===""||X==="")&&(S=!1);S&&(T.diagnostics={runnable:j,programLog:Z,vertexShader:{log:W,prefix:x},fragmentShader:{log:X,prefix:m}})}s.deleteShader(D),s.deleteShader(A),L=new Is(s,g),E=vx(s,g)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(g,lx)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=D,this.fragmentShader=A,this}var Px=0,ul=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new fl(t),e.set(t,n)),n}},fl=class{constructor(t){this.id=Px++,this.code=t,this.usedTimes=0}};function Ix(i,t,e,n,s,r,o){let a=new qo,l=new ul,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(E){return c.add(E),E===0?"uv":`uv${E}`}function x(E,b,T,Z,W){let X=Z.fog,j=W.geometry,S=E.isMeshStandardMaterial?Z.environment:null,P=(E.isMeshStandardMaterial?e:t).get(E.envMap||S),z=P&&P.mapping===aa?P.image.height:null,H=d[E.type];E.precision!==null&&(p=s.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));let J=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,$=J!==void 0?J.length:0,rt=0;j.morphAttributes.position!==void 0&&(rt=1),j.morphAttributes.normal!==void 0&&(rt=2),j.morphAttributes.color!==void 0&&(rt=3);let tt,N,K,mt;if(H){let me=Yn[H];tt=me.vertexShader,N=me.fragmentShader}else tt=E.vertexShader,N=E.fragmentShader,l.update(E),K=l.getVertexShaderID(E),mt=l.getFragmentShaderID(E);let yt=i.getRenderTarget(),It=i.state.buffers.depth.getReversed(),Bt=W.isInstancedMesh===!0,Lt=W.isBatchedMesh===!0,ne=!!E.map,Yt=!!E.matcap,re=!!P,Y=!!E.aoMap,jt=!!E.lightMap,Vt=!!E.bumpMap,Xt=!!E.normalMap,Ct=!!E.displacementMap,pe=!!E.emissiveMap,Ut=!!E.metalnessMap,U=!!E.roughnessMap,w=E.anisotropy>0,Q=E.clearcoat>0,ut=E.dispersion>0,ft=E.iridescence>0,lt=E.sheen>0,Ot=E.transmission>0,St=w&&!!E.anisotropyMap,wt=Q&&!!E.clearcoatMap,le=Q&&!!E.clearcoatNormalMap,vt=Q&&!!E.clearcoatRoughnessMap,Pt=ft&&!!E.iridescenceMap,Wt=ft&&!!E.iridescenceThicknessMap,Zt=lt&&!!E.sheenColorMap,Dt=lt&&!!E.sheenRoughnessMap,oe=!!E.specularMap,ct=!!E.specularColorMap,ce=!!E.specularIntensityMap,q=Ot&&!!E.transmissionMap,Tt=Ot&&!!E.thicknessMap,it=!!E.gradientMap,nt=!!E.alphaMap,Mt=E.alphaTest>0,xt=!!E.alphaHash,zt=!!E.extensions,Qt=Pi;E.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(Qt=i.toneMapping);let fe={shaderID:H,shaderType:E.type,shaderName:E.name,vertexShader:tt,fragmentShader:N,defines:E.defines,customVertexShaderID:K,customFragmentShaderID:mt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:Lt,batchingColor:Lt&&W._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&W.instanceColor!==null,instancingMorph:Bt&&W.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:yt===null?i.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:Gs,alphaToCoverage:!!E.alphaToCoverage,map:ne,matcap:Yt,envMap:re,envMapMode:re&&P.mapping,envMapCubeUVHeight:z,aoMap:Y,lightMap:jt,bumpMap:Vt,normalMap:Xt,displacementMap:f&&Ct,emissiveMap:pe,normalMapObjectSpace:Xt&&E.normalMapType===$f,normalMapTangentSpace:Xt&&E.normalMapType===ql,metalnessMap:Ut,roughnessMap:U,anisotropy:w,anisotropyMap:St,clearcoat:Q,clearcoatMap:wt,clearcoatNormalMap:le,clearcoatRoughnessMap:vt,dispersion:ut,iridescence:ft,iridescenceMap:Pt,iridescenceThicknessMap:Wt,sheen:lt,sheenColorMap:Zt,sheenRoughnessMap:Dt,specularMap:oe,specularColorMap:ct,specularIntensityMap:ce,transmission:Ot,transmissionMap:q,thicknessMap:Tt,gradientMap:it,opaque:E.transparent===!1&&E.blending===Rs&&E.alphaToCoverage===!1,alphaMap:nt,alphaTest:Mt,alphaHash:xt,combine:E.combine,mapUv:ne&&g(E.map.channel),aoMapUv:Y&&g(E.aoMap.channel),lightMapUv:jt&&g(E.lightMap.channel),bumpMapUv:Vt&&g(E.bumpMap.channel),normalMapUv:Xt&&g(E.normalMap.channel),displacementMapUv:Ct&&g(E.displacementMap.channel),emissiveMapUv:pe&&g(E.emissiveMap.channel),metalnessMapUv:Ut&&g(E.metalnessMap.channel),roughnessMapUv:U&&g(E.roughnessMap.channel),anisotropyMapUv:St&&g(E.anisotropyMap.channel),clearcoatMapUv:wt&&g(E.clearcoatMap.channel),clearcoatNormalMapUv:le&&g(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&g(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&g(E.iridescenceMap.channel),iridescenceThicknessMapUv:Wt&&g(E.iridescenceThicknessMap.channel),sheenColorMapUv:Zt&&g(E.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&g(E.sheenRoughnessMap.channel),specularMapUv:oe&&g(E.specularMap.channel),specularColorMapUv:ct&&g(E.specularColorMap.channel),specularIntensityMapUv:ce&&g(E.specularIntensityMap.channel),transmissionMapUv:q&&g(E.transmissionMap.channel),thicknessMapUv:Tt&&g(E.thicknessMap.channel),alphaMapUv:nt&&g(E.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Xt||w),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!j.attributes.uv&&(ne||nt),fog:!!X,useFog:E.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:It,skinning:W.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:rt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qt,decodeVideoTexture:ne&&E.map.isVideoTexture===!0&&xe.getTransfer(E.map.colorSpace)===_e,decodeVideoTextureEmissive:pe&&E.emissiveMap.isVideoTexture===!0&&xe.getTransfer(E.emissiveMap.colorSpace)===_e,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Pe,flipSided:E.side===rn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:zt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&E.extensions.multiDraw===!0||Lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return fe.vertexUv1s=c.has(1),fe.vertexUv2s=c.has(2),fe.vertexUv3s=c.has(3),c.clear(),fe}function m(E){let b=[];if(E.shaderID?b.push(E.shaderID):(b.push(E.customVertexShaderID),b.push(E.customFragmentShaderID)),E.defines!==void 0)for(let T in E.defines)b.push(T),b.push(E.defines[T]);return E.isRawShaderMaterial===!1&&(v(b,E),_(b,E),b.push(i.outputColorSpace)),b.push(E.customProgramCacheKey),b.join()}function v(E,b){E.push(b.precision),E.push(b.outputColorSpace),E.push(b.envMapMode),E.push(b.envMapCubeUVHeight),E.push(b.mapUv),E.push(b.alphaMapUv),E.push(b.lightMapUv),E.push(b.aoMapUv),E.push(b.bumpMapUv),E.push(b.normalMapUv),E.push(b.displacementMapUv),E.push(b.emissiveMapUv),E.push(b.metalnessMapUv),E.push(b.roughnessMapUv),E.push(b.anisotropyMapUv),E.push(b.clearcoatMapUv),E.push(b.clearcoatNormalMapUv),E.push(b.clearcoatRoughnessMapUv),E.push(b.iridescenceMapUv),E.push(b.iridescenceThicknessMapUv),E.push(b.sheenColorMapUv),E.push(b.sheenRoughnessMapUv),E.push(b.specularMapUv),E.push(b.specularColorMapUv),E.push(b.specularIntensityMapUv),E.push(b.transmissionMapUv),E.push(b.thicknessMapUv),E.push(b.combine),E.push(b.fogExp2),E.push(b.sizeAttenuation),E.push(b.morphTargetsCount),E.push(b.morphAttributeCount),E.push(b.numDirLights),E.push(b.numPointLights),E.push(b.numSpotLights),E.push(b.numSpotLightMaps),E.push(b.numHemiLights),E.push(b.numRectAreaLights),E.push(b.numDirLightShadows),E.push(b.numPointLightShadows),E.push(b.numSpotLightShadows),E.push(b.numSpotLightShadowsWithMaps),E.push(b.numLightProbes),E.push(b.shadowMapType),E.push(b.toneMapping),E.push(b.numClippingPlanes),E.push(b.numClipIntersection),E.push(b.depthPacking)}function _(E,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),E.push(a.mask)}function y(E){let b=d[E.type],T;if(b){let Z=Yn[b];T=Md.clone(Z.uniforms)}else T=E.uniforms;return T}function D(E,b){let T;for(let Z=0,W=h.length;Z<W;Z++){let X=h[Z];if(X.cacheKey===b){T=X,++T.usedTimes;break}}return T===void 0&&(T=new Cx(i,b,E,r),h.push(T)),T}function A(E){if(--E.usedTimes===0){let b=h.indexOf(E);h[b]=h[h.length-1],h.pop(),E.destroy()}}function C(E){l.remove(E)}function L(){l.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:y,acquireProgram:D,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:L}}function Lx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Dx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function bu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Eu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,p,d,g,x){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:p,groupOrder:d,renderOrder:u.renderOrder,z:g,group:x},i[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=p,m.groupOrder=d,m.renderOrder=u.renderOrder,m.z=g,m.group=x),t++,m}function a(u,f,p,d,g,x){let m=o(u,f,p,d,g,x);p.transmission>0?n.push(m):p.transparent===!0?s.push(m):e.push(m)}function l(u,f,p,d,g,x){let m=o(u,f,p,d,g,x);p.transmission>0?n.unshift(m):p.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,f){e.length>1&&e.sort(u||Dx),n.length>1&&n.sort(f||bu),s.length>1&&s.sort(f||bu)}function h(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function zx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Eu,i.set(n,[o])):s>=r.length?(o=new Eu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ux(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new Ft};break;case"SpotLight":e={position:new G,direction:new G,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function Nx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Fx=0;function kx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ox(i){let t=new Ux,e=Nx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);let s=new G,r=new Et,o=new Et;function a(c){let h=0,u=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let p=0,d=0,g=0,x=0,m=0,v=0,_=0,y=0,D=0,A=0,C=0;c.sort(kx);for(let E=0,b=c.length;E<b;E++){let T=c[E],Z=T.color,W=T.intensity,X=T.distance,j=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=Z.r*W,u+=Z.g*W,f+=Z.b*W;else if(T.isLightProbe){for(let S=0;S<9;S++)n.probe[S].addScaledVector(T.sh.coefficients[S],W);C++}else if(T.isDirectionalLight){let S=t.get(T);if(S.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let P=T.shadow,z=e.get(T);z.shadowIntensity=P.intensity,z.shadowBias=P.bias,z.shadowNormalBias=P.normalBias,z.shadowRadius=P.radius,z.shadowMapSize=P.mapSize,n.directionalShadow[p]=z,n.directionalShadowMap[p]=j,n.directionalShadowMatrix[p]=T.shadow.matrix,v++}n.directional[p]=S,p++}else if(T.isSpotLight){let S=t.get(T);S.position.setFromMatrixPosition(T.matrixWorld),S.color.copy(Z).multiplyScalar(W),S.distance=X,S.coneCos=Math.cos(T.angle),S.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),S.decay=T.decay,n.spot[g]=S;let P=T.shadow;if(T.map&&(n.spotLightMap[D]=T.map,D++,P.updateMatrices(T),T.castShadow&&A++),n.spotLightMatrix[g]=P.matrix,T.castShadow){let z=e.get(T);z.shadowIntensity=P.intensity,z.shadowBias=P.bias,z.shadowNormalBias=P.normalBias,z.shadowRadius=P.radius,z.shadowMapSize=P.mapSize,n.spotShadow[g]=z,n.spotShadowMap[g]=j,y++}g++}else if(T.isRectAreaLight){let S=t.get(T);S.color.copy(Z).multiplyScalar(W),S.halfWidth.set(T.width*.5,0,0),S.halfHeight.set(0,T.height*.5,0),n.rectArea[x]=S,x++}else if(T.isPointLight){let S=t.get(T);if(S.color.copy(T.color).multiplyScalar(T.intensity),S.distance=T.distance,S.decay=T.decay,T.castShadow){let P=T.shadow,z=e.get(T);z.shadowIntensity=P.intensity,z.shadowBias=P.bias,z.shadowNormalBias=P.normalBias,z.shadowRadius=P.radius,z.shadowMapSize=P.mapSize,z.shadowCameraNear=P.camera.near,z.shadowCameraFar=P.camera.far,n.pointShadow[d]=z,n.pointShadowMap[d]=j,n.pointShadowMatrix[d]=T.shadow.matrix,_++}n.point[d]=S,d++}else if(T.isHemisphereLight){let S=t.get(T);S.skyColor.copy(T.color).multiplyScalar(W),S.groundColor.copy(T.groundColor).multiplyScalar(W),n.hemi[m]=S,m++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let L=n.hash;(L.directionalLength!==p||L.pointLength!==d||L.spotLength!==g||L.rectAreaLength!==x||L.hemiLength!==m||L.numDirectionalShadows!==v||L.numPointShadows!==_||L.numSpotShadows!==y||L.numSpotMaps!==D||L.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=g,n.rectArea.length=x,n.point.length=d,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+D-A,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,L.directionalLength=p,L.pointLength=d,L.spotLength=g,L.rectAreaLength=x,L.hemiLength=m,L.numDirectionalShadows=v,L.numPointShadows=_,L.numSpotShadows=y,L.numSpotMaps=D,L.numLightProbes=C,n.version=Fx++)}function l(c,h){let u=0,f=0,p=0,d=0,g=0,x=h.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){let _=c[m];if(_.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),u++}else if(_.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),p++}else if(_.isRectAreaLight){let y=n.rectArea[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(x),o.identity(),r.copy(_.matrixWorld),r.premultiply(x),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),d++}else if(_.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(x),f++}else if(_.isHemisphereLight){let y=n.hemi[g];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:n}}function Su(i){let t=new Ox(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Bx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Su(i),t.set(s,[a])):r>=o.length?(a=new Su(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var dl=class extends zn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pl=class extends zn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Hx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Gx(i,t,e){let n=new Ar,s=new se,r=new se,o=new ye,a=new dl({depthPacking:Zf}),l=new pl,c={},h=e.maxTextureSize,u={[Ii]:rn,[rn]:Ii,[Pe]:Pe},f=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:Hx,fragmentShader:Vx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new ge;d.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new gt(d,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bu;let m=this.type;this.render=function(A,C,L){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||A.length===0)return;let E=i.getRenderTarget(),b=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending(Ci),Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let W=m!==ri&&this.type===ri,X=m===ri&&this.type!==ri;for(let j=0,S=A.length;j<S;j++){let P=A[j],z=P.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",P,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let H=z.getFrameExtents();if(s.multiply(H),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,z.mapSize.y=r.y)),z.map===null||W===!0||X===!0){let $=this.type!==ri?{minFilter:pn,magFilter:pn}:{};z.map!==null&&z.map.dispose(),z.map=new In(s.x,s.y,$),z.map.texture.name=P.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let J=z.getViewportCount();for(let $=0;$<J;$++){let rt=z.getViewport($);o.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),Z.viewport(o),z.updateMatrices(P,$),n=z.getFrustum(),y(C,L,z.camera,P,this.type)}z.isPointLightShadow!==!0&&this.type===ri&&v(z,L),z.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(E,b,T)};function v(A,C){let L=t.update(g);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new In(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(C,null,L,f,g,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(C,null,L,p,g,null)}function _(A,C,L,E){let b=null,T=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(T!==void 0)b=T;else if(b=L.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let Z=b.uuid,W=C.uuid,X=c[Z];X===void 0&&(X={},c[Z]=X);let j=X[W];j===void 0&&(j=b.clone(),X[W]=j,C.addEventListener("dispose",D)),b=j}if(b.visible=C.visible,b.wireframe=C.wireframe,E===ri?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:u[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,L.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let Z=i.properties.get(b);Z.light=L}return b}function y(A,C,L,E,b){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===ri)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);let W=t.update(A),X=A.material;if(Array.isArray(X)){let j=W.groups;for(let S=0,P=j.length;S<P;S++){let z=j[S],H=X[z.materialIndex];if(H&&H.visible){let J=_(A,H,E,b);A.onBeforeShadow(i,A,C,L,W,J,z),i.renderBufferDirect(L,null,W,J,A,z),A.onAfterShadow(i,A,C,L,W,J,z)}}}else if(X.visible){let j=_(A,X,E,b);A.onBeforeShadow(i,A,C,L,W,j,null),i.renderBufferDirect(L,null,W,j,A,null),A.onAfterShadow(i,A,C,L,W,j,null)}}let Z=A.children;for(let W=0,X=Z.length;W<X;W++)y(Z[W],C,L,E,b)}function D(A){A.target.removeEventListener("dispose",D);for(let L in c){let E=c[L],b=A.target.uuid;b in E&&(E[b].dispose(),delete E[b])}}}var Wx={[_c]:yc,[Mc]:Sc,[bc]:wc,[Ls]:Ec,[yc]:_c,[Sc]:Mc,[wc]:bc,[Ec]:Ls};function Xx(i,t){function e(){let q=!1,Tt=new ye,it=null,nt=new ye(0,0,0,0);return{setMask:function(Mt){it!==Mt&&!q&&(i.colorMask(Mt,Mt,Mt,Mt),it=Mt)},setLocked:function(Mt){q=Mt},setClear:function(Mt,xt,zt,Qt,fe){fe===!0&&(Mt*=Qt,xt*=Qt,zt*=Qt),Tt.set(Mt,xt,zt,Qt),nt.equals(Tt)===!1&&(i.clearColor(Mt,xt,zt,Qt),nt.copy(Tt))},reset:function(){q=!1,it=null,nt.set(-1,0,0,0)}}}function n(){let q=!1,Tt=!1,it=null,nt=null,Mt=null;return{setReversed:function(xt){if(Tt!==xt){let zt=t.get("EXT_clip_control");Tt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT);let Qt=Mt;Mt=null,this.setClear(Qt)}Tt=xt},getReversed:function(){return Tt},setTest:function(xt){xt?yt(i.DEPTH_TEST):It(i.DEPTH_TEST)},setMask:function(xt){it!==xt&&!q&&(i.depthMask(xt),it=xt)},setFunc:function(xt){if(Tt&&(xt=Wx[xt]),nt!==xt){switch(xt){case _c:i.depthFunc(i.NEVER);break;case yc:i.depthFunc(i.ALWAYS);break;case Mc:i.depthFunc(i.LESS);break;case Ls:i.depthFunc(i.LEQUAL);break;case bc:i.depthFunc(i.EQUAL);break;case Ec:i.depthFunc(i.GEQUAL);break;case Sc:i.depthFunc(i.GREATER);break;case wc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=xt}},setLocked:function(xt){q=xt},setClear:function(xt){Mt!==xt&&(Tt&&(xt=1-xt),i.clearDepth(xt),Mt=xt)},reset:function(){q=!1,it=null,nt=null,Mt=null,Tt=!1}}}function s(){let q=!1,Tt=null,it=null,nt=null,Mt=null,xt=null,zt=null,Qt=null,fe=null;return{setTest:function(me){q||(me?yt(i.STENCIL_TEST):It(i.STENCIL_TEST))},setMask:function(me){Tt!==me&&!q&&(i.stencilMask(me),Tt=me)},setFunc:function(me,en,Sn){(it!==me||nt!==en||Mt!==Sn)&&(i.stencilFunc(me,en,Sn),it=me,nt=en,Mt=Sn)},setOp:function(me,en,Sn){(xt!==me||zt!==en||Qt!==Sn)&&(i.stencilOp(me,en,Sn),xt=me,zt=en,Qt=Sn)},setLocked:function(me){q=me},setClear:function(me){fe!==me&&(i.clearStencil(me),fe=me)},reset:function(){q=!1,Tt=null,it=null,nt=null,Mt=null,xt=null,zt=null,Qt=null,fe=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],d=null,g=!1,x=null,m=null,v=null,_=null,y=null,D=null,A=null,C=new Ft(0,0,0),L=0,E=!1,b=null,T=null,Z=null,W=null,X=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),S=!1,P=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(P=parseFloat(/^WebGL (\d)/.exec(z)[1]),S=P>=1):z.indexOf("OpenGL ES")!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),S=P>=2);let H=null,J={},$=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),tt=new ye().fromArray($),N=new ye().fromArray(rt);function K(q,Tt,it,nt){let Mt=new Uint8Array(4),xt=i.createTexture();i.bindTexture(q,xt),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<it;zt++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(Tt,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(Tt+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return xt}let mt={};mt[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),mt[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),mt[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),yt(i.DEPTH_TEST),o.setFunc(Ls),Vt(!1),Xt(Ah),yt(i.CULL_FACE),Y(Ci);function yt(q){h[q]!==!0&&(i.enable(q),h[q]=!0)}function It(q){h[q]!==!1&&(i.disable(q),h[q]=!1)}function Bt(q,Tt){return u[q]!==Tt?(i.bindFramebuffer(q,Tt),u[q]=Tt,q===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Tt),q===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Tt),!0):!1}function Lt(q,Tt){let it=p,nt=!1;if(q){it=f.get(Tt),it===void 0&&(it=[],f.set(Tt,it));let Mt=q.textures;if(it.length!==Mt.length||it[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,zt=Mt.length;xt<zt;xt++)it[xt]=i.COLOR_ATTACHMENT0+xt;it.length=Mt.length,nt=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,nt=!0);nt&&i.drawBuffers(it)}function ne(q){return d!==q?(i.useProgram(q),d=q,!0):!1}let Yt={[Ki]:i.FUNC_ADD,[Mf]:i.FUNC_SUBTRACT,[bf]:i.FUNC_REVERSE_SUBTRACT};Yt[Ef]=i.MIN,Yt[Sf]=i.MAX;let re={[wf]:i.ZERO,[Tf]:i.ONE,[Af]:i.SRC_COLOR,[gc]:i.SRC_ALPHA,[Df]:i.SRC_ALPHA_SATURATE,[If]:i.DST_COLOR,[Cf]:i.DST_ALPHA,[Rf]:i.ONE_MINUS_SRC_COLOR,[vc]:i.ONE_MINUS_SRC_ALPHA,[Lf]:i.ONE_MINUS_DST_COLOR,[Pf]:i.ONE_MINUS_DST_ALPHA,[zf]:i.CONSTANT_COLOR,[Uf]:i.ONE_MINUS_CONSTANT_COLOR,[Nf]:i.CONSTANT_ALPHA,[Ff]:i.ONE_MINUS_CONSTANT_ALPHA};function Y(q,Tt,it,nt,Mt,xt,zt,Qt,fe,me){if(q===Ci){g===!0&&(It(i.BLEND),g=!1);return}if(g===!1&&(yt(i.BLEND),g=!0),q!==yf){if(q!==x||me!==E){if((m!==Ki||y!==Ki)&&(i.blendEquation(i.FUNC_ADD),m=Ki,y=Ki),me)switch(q){case Rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oo:i.blendFunc(i.ONE,i.ONE);break;case Rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ch:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case Rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ch:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}v=null,_=null,D=null,A=null,C.set(0,0,0),L=0,x=q,E=me}return}Mt=Mt||Tt,xt=xt||it,zt=zt||nt,(Tt!==m||Mt!==y)&&(i.blendEquationSeparate(Yt[Tt],Yt[Mt]),m=Tt,y=Mt),(it!==v||nt!==_||xt!==D||zt!==A)&&(i.blendFuncSeparate(re[it],re[nt],re[xt],re[zt]),v=it,_=nt,D=xt,A=zt),(Qt.equals(C)===!1||fe!==L)&&(i.blendColor(Qt.r,Qt.g,Qt.b,fe),C.copy(Qt),L=fe),x=q,E=!1}function jt(q,Tt){q.side===Pe?It(i.CULL_FACE):yt(i.CULL_FACE);let it=q.side===rn;Tt&&(it=!it),Vt(it),q.blending===Rs&&q.transparent===!1?Y(Ci):Y(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);let nt=q.stencilWrite;a.setTest(nt),nt&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),pe(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?yt(i.SAMPLE_ALPHA_TO_COVERAGE):It(i.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(q){b!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),b=q)}function Xt(q){q!==gf?(yt(i.CULL_FACE),q!==T&&(q===Ah?i.cullFace(i.BACK):q===vf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):It(i.CULL_FACE),T=q}function Ct(q){q!==Z&&(S&&i.lineWidth(q),Z=q)}function pe(q,Tt,it){q?(yt(i.POLYGON_OFFSET_FILL),(W!==Tt||X!==it)&&(i.polygonOffset(Tt,it),W=Tt,X=it)):It(i.POLYGON_OFFSET_FILL)}function Ut(q){q?yt(i.SCISSOR_TEST):It(i.SCISSOR_TEST)}function U(q){q===void 0&&(q=i.TEXTURE0+j-1),H!==q&&(i.activeTexture(q),H=q)}function w(q,Tt,it){it===void 0&&(H===null?it=i.TEXTURE0+j-1:it=H);let nt=J[it];nt===void 0&&(nt={type:void 0,texture:void 0},J[it]=nt),(nt.type!==q||nt.texture!==Tt)&&(H!==it&&(i.activeTexture(it),H=it),i.bindTexture(q,Tt||mt[q]),nt.type=q,nt.texture=Tt)}function Q(){let q=J[H];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function ut(){try{i.compressedTexImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ft(){try{i.compressedTexImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function lt(){try{i.texSubImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ot(){try{i.texSubImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function St(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function wt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function le(){try{i.texStorage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function vt(){try{i.texStorage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Pt(){try{i.texImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Wt(){try{i.texImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Zt(q){tt.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),tt.copy(q))}function Dt(q){N.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),N.copy(q))}function oe(q,Tt){let it=c.get(Tt);it===void 0&&(it=new WeakMap,c.set(Tt,it));let nt=it.get(q);nt===void 0&&(nt=i.getUniformBlockIndex(Tt,q.name),it.set(q,nt))}function ct(q,Tt){let nt=c.get(Tt).get(q);l.get(Tt)!==nt&&(i.uniformBlockBinding(Tt,nt,q.__bindingPointIndex),l.set(Tt,nt))}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},H=null,J={},u={},f=new WeakMap,p=[],d=null,g=!1,x=null,m=null,v=null,_=null,y=null,D=null,A=null,C=new Ft(0,0,0),L=0,E=!1,b=null,T=null,Z=null,W=null,X=null,tt.set(0,0,i.canvas.width,i.canvas.height),N.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:yt,disable:It,bindFramebuffer:Bt,drawBuffers:Lt,useProgram:ne,setBlending:Y,setMaterial:jt,setFlipSided:Vt,setCullFace:Xt,setLineWidth:Ct,setPolygonOffset:pe,setScissorTest:Ut,activeTexture:U,bindTexture:w,unbindTexture:Q,compressedTexImage2D:ut,compressedTexImage3D:ft,texImage2D:Pt,texImage3D:Wt,updateUBOMapping:oe,uniformBlockBinding:ct,texStorage2D:le,texStorage3D:vt,texSubImage2D:lt,texSubImage3D:Ot,compressedTexSubImage2D:St,compressedTexSubImage3D:wt,scissor:Zt,viewport:Dt,reset:ce}}function wu(i,t,e,n){let s=qx(n);switch(e){case Xu:return i*t;case Yu:return i*t;case Zu:return i*t*2;case Vl:return i*t/s.components*s.byteLength;case Gl:return i*t/s.components*s.byteLength;case $u:return i*t*2/s.components*s.byteLength;case Wl:return i*t*2/s.components*s.byteLength;case qu:return i*t*3/s.components*s.byteLength;case Pn:return i*t*4/s.components*s.byteLength;case Xl:return i*t*4/s.components*s.byteLength;case zo:case Uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case No:case Fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pc:case Lc:return Math.max(i,16)*Math.max(t,8)/4;case Cc:case Ic:return Math.max(i,8)*Math.max(t,8)/2;case Dc:case zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case kc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Gc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case qc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Yc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Zc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case $c:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ko:case Jc:case Kc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ju:case jc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Qc:case tl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qx(i){switch(i){case hi:case Vu:return{byteLength:1,components:1};case wr:case Gu:case os:return{byteLength:2,components:1};case Bl:case Hl:return{byteLength:2,components:4};case es:case Ol:case $n:return{byteLength:4,components:1};case Wu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Yx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(U,w){return p?new OffscreenCanvas(U,w):Go("canvas")}function g(U,w,Q){let ut=1,ft=Ut(U);if((ft.width>Q||ft.height>Q)&&(ut=Q/Math.max(ft.width,ft.height)),ut<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let lt=Math.floor(ut*ft.width),Ot=Math.floor(ut*ft.height);u===void 0&&(u=d(lt,Ot));let St=w?d(lt,Ot):u;return St.width=lt,St.height=Ot,St.getContext("2d").drawImage(U,0,0,lt,Ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+lt+"x"+Ot+")."),St}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),U;return U}function x(U){return U.generateMipmaps}function m(U){i.generateMipmap(U)}function v(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(U,w,Q,ut,ft=!1){if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let lt=w;if(w===i.RED&&(Q===i.FLOAT&&(lt=i.R32F),Q===i.HALF_FLOAT&&(lt=i.R16F),Q===i.UNSIGNED_BYTE&&(lt=i.R8)),w===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(lt=i.R8UI),Q===i.UNSIGNED_SHORT&&(lt=i.R16UI),Q===i.UNSIGNED_INT&&(lt=i.R32UI),Q===i.BYTE&&(lt=i.R8I),Q===i.SHORT&&(lt=i.R16I),Q===i.INT&&(lt=i.R32I)),w===i.RG&&(Q===i.FLOAT&&(lt=i.RG32F),Q===i.HALF_FLOAT&&(lt=i.RG16F),Q===i.UNSIGNED_BYTE&&(lt=i.RG8)),w===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(lt=i.RG8UI),Q===i.UNSIGNED_SHORT&&(lt=i.RG16UI),Q===i.UNSIGNED_INT&&(lt=i.RG32UI),Q===i.BYTE&&(lt=i.RG8I),Q===i.SHORT&&(lt=i.RG16I),Q===i.INT&&(lt=i.RG32I)),w===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),Q===i.UNSIGNED_INT&&(lt=i.RGB32UI),Q===i.BYTE&&(lt=i.RGB8I),Q===i.SHORT&&(lt=i.RGB16I),Q===i.INT&&(lt=i.RGB32I)),w===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),Q===i.UNSIGNED_INT&&(lt=i.RGBA32UI),Q===i.BYTE&&(lt=i.RGBA8I),Q===i.SHORT&&(lt=i.RGBA16I),Q===i.INT&&(lt=i.RGBA32I)),w===i.RGB&&Q===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),w===i.RGBA){let Ot=ft?ca:xe.getTransfer(ut);Q===i.FLOAT&&(lt=i.RGBA32F),Q===i.HALF_FLOAT&&(lt=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(lt=Ot===_e?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function y(U,w){let Q;return U?w===null||w===es||w===Us?Q=i.DEPTH24_STENCIL8:w===$n?Q=i.DEPTH32F_STENCIL8:w===wr&&(Q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===es||w===Us?Q=i.DEPTH_COMPONENT24:w===$n?Q=i.DEPTH_COMPONENT32F:w===wr&&(Q=i.DEPTH_COMPONENT16),Q}function D(U,w){return x(U)===!0||U.isFramebufferTexture&&U.minFilter!==pn&&U.minFilter!==Zn?Math.log2(Math.max(w.width,w.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?w.mipmaps.length:1}function A(U){let w=U.target;w.removeEventListener("dispose",A),L(w),w.isVideoTexture&&h.delete(w)}function C(U){let w=U.target;w.removeEventListener("dispose",C),b(w)}function L(U){let w=n.get(U);if(w.__webglInit===void 0)return;let Q=U.source,ut=f.get(Q);if(ut){let ft=ut[w.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&E(U),Object.keys(ut).length===0&&f.delete(Q)}n.remove(U)}function E(U){let w=n.get(U);i.deleteTexture(w.__webglTexture);let Q=U.source,ut=f.get(Q);delete ut[w.__cacheKey],o.memory.textures--}function b(U){let w=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(w.__webglFramebuffer[ut]))for(let ft=0;ft<w.__webglFramebuffer[ut].length;ft++)i.deleteFramebuffer(w.__webglFramebuffer[ut][ft]);else i.deleteFramebuffer(w.__webglFramebuffer[ut]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ut])}else{if(Array.isArray(w.__webglFramebuffer))for(let ut=0;ut<w.__webglFramebuffer.length;ut++)i.deleteFramebuffer(w.__webglFramebuffer[ut]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ut=0;ut<w.__webglColorRenderbuffer.length;ut++)w.__webglColorRenderbuffer[ut]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ut]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Q=U.textures;for(let ut=0,ft=Q.length;ut<ft;ut++){let lt=n.get(Q[ut]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),o.memory.textures--),n.remove(Q[ut])}n.remove(U)}let T=0;function Z(){T=0}function W(){let U=T;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),T+=1,U}function X(U){let w=[];return w.push(U.wrapS),w.push(U.wrapT),w.push(U.wrapR||0),w.push(U.magFilter),w.push(U.minFilter),w.push(U.anisotropy),w.push(U.internalFormat),w.push(U.format),w.push(U.type),w.push(U.generateMipmaps),w.push(U.premultiplyAlpha),w.push(U.flipY),w.push(U.unpackAlignment),w.push(U.colorSpace),w.join()}function j(U,w){let Q=n.get(U);if(U.isVideoTexture&&Ct(U),U.isRenderTargetTexture===!1&&U.version>0&&Q.__version!==U.version){let ut=U.image;if(ut===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(Q,U,w);return}}e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+w)}function S(U,w){let Q=n.get(U);if(U.version>0&&Q.__version!==U.version){N(Q,U,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+w)}function P(U,w){let Q=n.get(U);if(U.version>0&&Q.__version!==U.version){N(Q,U,w);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+w)}function z(U,w){let Q=n.get(U);if(U.version>0&&Q.__version!==U.version){K(Q,U,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+w)}let H={[_n]:i.REPEAT,[ts]:i.CLAMP_TO_EDGE,[Rc]:i.MIRRORED_REPEAT},J={[pn]:i.NEAREST,[qf]:i.NEAREST_MIPMAP_NEAREST,[so]:i.NEAREST_MIPMAP_LINEAR,[Zn]:i.LINEAR,[ka]:i.LINEAR_MIPMAP_NEAREST,[ai]:i.LINEAR_MIPMAP_LINEAR},$={[Jf]:i.NEVER,[nd]:i.ALWAYS,[Kf]:i.LESS,[Ku]:i.LEQUAL,[jf]:i.EQUAL,[ed]:i.GEQUAL,[Qf]:i.GREATER,[td]:i.NOTEQUAL};function rt(U,w){if(w.type===$n&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Zn||w.magFilter===ka||w.magFilter===so||w.magFilter===ai||w.minFilter===Zn||w.minFilter===ka||w.minFilter===so||w.minFilter===ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,H[w.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,H[w.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,H[w.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,J[w.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,J[w.minFilter]),w.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,$[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===pn||w.minFilter!==so&&w.minFilter!==ai||w.type===$n&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(U,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function tt(U,w){let Q=!1;U.__webglInit===void 0&&(U.__webglInit=!0,w.addEventListener("dispose",A));let ut=w.source,ft=f.get(ut);ft===void 0&&(ft={},f.set(ut,ft));let lt=X(w);if(lt!==U.__cacheKey){ft[lt]===void 0&&(ft[lt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),ft[lt].usedTimes++;let Ot=ft[U.__cacheKey];Ot!==void 0&&(ft[U.__cacheKey].usedTimes--,Ot.usedTimes===0&&E(w)),U.__cacheKey=lt,U.__webglTexture=ft[lt].texture}return Q}function N(U,w,Q){let ut=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ut=i.TEXTURE_3D);let ft=tt(U,w),lt=w.source;e.bindTexture(ut,U.__webglTexture,i.TEXTURE0+Q);let Ot=n.get(lt);if(lt.version!==Ot.__version||ft===!0){e.activeTexture(i.TEXTURE0+Q);let St=xe.getPrimaries(xe.workingColorSpace),wt=w.colorSpace===Ri?null:xe.getPrimaries(w.colorSpace),le=w.colorSpace===Ri||St===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let vt=g(w.image,!1,s.maxTextureSize);vt=pe(w,vt);let Pt=r.convert(w.format,w.colorSpace),Wt=r.convert(w.type),Zt=_(w.internalFormat,Pt,Wt,w.colorSpace,w.isVideoTexture);rt(ut,w);let Dt,oe=w.mipmaps,ct=w.isVideoTexture!==!0,ce=Ot.__version===void 0||ft===!0,q=lt.dataReady,Tt=D(w,vt);if(w.isDepthTexture)Zt=y(w.format===Ns,w.type),ce&&(ct?e.texStorage2D(i.TEXTURE_2D,1,Zt,vt.width,vt.height):e.texImage2D(i.TEXTURE_2D,0,Zt,vt.width,vt.height,0,Pt,Wt,null));else if(w.isDataTexture)if(oe.length>0){ct&&ce&&e.texStorage2D(i.TEXTURE_2D,Tt,Zt,oe[0].width,oe[0].height);for(let it=0,nt=oe.length;it<nt;it++)Dt=oe[it],ct?q&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Dt.width,Dt.height,Pt,Wt,Dt.data):e.texImage2D(i.TEXTURE_2D,it,Zt,Dt.width,Dt.height,0,Pt,Wt,Dt.data);w.generateMipmaps=!1}else ct?(ce&&e.texStorage2D(i.TEXTURE_2D,Tt,Zt,vt.width,vt.height),q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt.width,vt.height,Pt,Wt,vt.data)):e.texImage2D(i.TEXTURE_2D,0,Zt,vt.width,vt.height,0,Pt,Wt,vt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ct&&ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,Zt,oe[0].width,oe[0].height,vt.depth);for(let it=0,nt=oe.length;it<nt;it++)if(Dt=oe[it],w.format!==Pn)if(Pt!==null)if(ct){if(q)if(w.layerUpdates.size>0){let Mt=wu(Dt.width,Dt.height,w.format,w.type);for(let xt of w.layerUpdates){let zt=Dt.data.subarray(xt*Mt/Dt.data.BYTES_PER_ELEMENT,(xt+1)*Mt/Dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,xt,Dt.width,Dt.height,1,Pt,zt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Dt.width,Dt.height,vt.depth,Pt,Dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,Zt,Dt.width,Dt.height,vt.depth,0,Dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?q&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Dt.width,Dt.height,vt.depth,Pt,Wt,Dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,Zt,Dt.width,Dt.height,vt.depth,0,Pt,Wt,Dt.data)}else{ct&&ce&&e.texStorage2D(i.TEXTURE_2D,Tt,Zt,oe[0].width,oe[0].height);for(let it=0,nt=oe.length;it<nt;it++)Dt=oe[it],w.format!==Pn?Pt!==null?ct?q&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,Dt.width,Dt.height,Pt,Dt.data):e.compressedTexImage2D(i.TEXTURE_2D,it,Zt,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?q&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Dt.width,Dt.height,Pt,Wt,Dt.data):e.texImage2D(i.TEXTURE_2D,it,Zt,Dt.width,Dt.height,0,Pt,Wt,Dt.data)}else if(w.isDataArrayTexture)if(ct){if(ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,Zt,vt.width,vt.height,vt.depth),q)if(w.layerUpdates.size>0){let it=wu(vt.width,vt.height,w.format,w.type);for(let nt of w.layerUpdates){let Mt=vt.data.subarray(nt*it/vt.data.BYTES_PER_ELEMENT,(nt+1)*it/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,vt.width,vt.height,1,Pt,Wt,Mt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,Pt,Wt,vt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Zt,vt.width,vt.height,vt.depth,0,Pt,Wt,vt.data);else if(w.isData3DTexture)ct?(ce&&e.texStorage3D(i.TEXTURE_3D,Tt,Zt,vt.width,vt.height,vt.depth),q&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,Pt,Wt,vt.data)):e.texImage3D(i.TEXTURE_3D,0,Zt,vt.width,vt.height,vt.depth,0,Pt,Wt,vt.data);else if(w.isFramebufferTexture){if(ce)if(ct)e.texStorage2D(i.TEXTURE_2D,Tt,Zt,vt.width,vt.height);else{let it=vt.width,nt=vt.height;for(let Mt=0;Mt<Tt;Mt++)e.texImage2D(i.TEXTURE_2D,Mt,Zt,it,nt,0,Pt,Wt,null),it>>=1,nt>>=1}}else if(oe.length>0){if(ct&&ce){let it=Ut(oe[0]);e.texStorage2D(i.TEXTURE_2D,Tt,Zt,it.width,it.height)}for(let it=0,nt=oe.length;it<nt;it++)Dt=oe[it],ct?q&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Pt,Wt,Dt):e.texImage2D(i.TEXTURE_2D,it,Zt,Pt,Wt,Dt);w.generateMipmaps=!1}else if(ct){if(ce){let it=Ut(vt);e.texStorage2D(i.TEXTURE_2D,Tt,Zt,it.width,it.height)}q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,Wt,vt)}else e.texImage2D(i.TEXTURE_2D,0,Zt,Pt,Wt,vt);x(w)&&m(ut),Ot.__version=lt.version,w.onUpdate&&w.onUpdate(w)}U.__version=w.version}function K(U,w,Q){if(w.image.length!==6)return;let ut=tt(U,w),ft=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+Q);let lt=n.get(ft);if(ft.version!==lt.__version||ut===!0){e.activeTexture(i.TEXTURE0+Q);let Ot=xe.getPrimaries(xe.workingColorSpace),St=w.colorSpace===Ri?null:xe.getPrimaries(w.colorSpace),wt=w.colorSpace===Ri||Ot===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let le=w.isCompressedTexture||w.image[0].isCompressedTexture,vt=w.image[0]&&w.image[0].isDataTexture,Pt=[];for(let nt=0;nt<6;nt++)!le&&!vt?Pt[nt]=g(w.image[nt],!0,s.maxCubemapSize):Pt[nt]=vt?w.image[nt].image:w.image[nt],Pt[nt]=pe(w,Pt[nt]);let Wt=Pt[0],Zt=r.convert(w.format,w.colorSpace),Dt=r.convert(w.type),oe=_(w.internalFormat,Zt,Dt,w.colorSpace),ct=w.isVideoTexture!==!0,ce=lt.__version===void 0||ut===!0,q=ft.dataReady,Tt=D(w,Wt);rt(i.TEXTURE_CUBE_MAP,w);let it;if(le){ct&&ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,oe,Wt.width,Wt.height);for(let nt=0;nt<6;nt++){it=Pt[nt].mipmaps;for(let Mt=0;Mt<it.length;Mt++){let xt=it[Mt];w.format!==Pn?Zt!==null?ct?q&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt,0,0,xt.width,xt.height,Zt,xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt,oe,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ct?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt,0,0,xt.width,xt.height,Zt,Dt,xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt,oe,xt.width,xt.height,0,Zt,Dt,xt.data)}}}else{if(it=w.mipmaps,ct&&ce){it.length>0&&Tt++;let nt=Ut(Pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,oe,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(vt){ct?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Pt[nt].width,Pt[nt].height,Zt,Dt,Pt[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,oe,Pt[nt].width,Pt[nt].height,0,Zt,Dt,Pt[nt].data);for(let Mt=0;Mt<it.length;Mt++){let zt=it[Mt].image[nt].image;ct?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt+1,0,0,zt.width,zt.height,Zt,Dt,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt+1,oe,zt.width,zt.height,0,Zt,Dt,zt.data)}}else{ct?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Zt,Dt,Pt[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,oe,Zt,Dt,Pt[nt]);for(let Mt=0;Mt<it.length;Mt++){let xt=it[Mt];ct?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt+1,0,0,Zt,Dt,xt.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt+1,oe,Zt,Dt,xt.image[nt])}}}x(w)&&m(i.TEXTURE_CUBE_MAP),lt.__version=ft.version,w.onUpdate&&w.onUpdate(w)}U.__version=w.version}function mt(U,w,Q,ut,ft,lt){let Ot=r.convert(Q.format,Q.colorSpace),St=r.convert(Q.type),wt=_(Q.internalFormat,Ot,St,Q.colorSpace),le=n.get(w),vt=n.get(Q);if(vt.__renderTarget=w,!le.__hasExternalTextures){let Pt=Math.max(1,w.width>>lt),Wt=Math.max(1,w.height>>lt);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,lt,wt,Pt,Wt,w.depth,0,Ot,St,null):e.texImage2D(ft,lt,wt,Pt,Wt,0,Ot,St,null)}e.bindFramebuffer(i.FRAMEBUFFER,U),Xt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,ft,vt.__webglTexture,0,Vt(w)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,ft,vt.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function yt(U,w,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,U),w.depthBuffer){let ut=w.depthTexture,ft=ut&&ut.isDepthTexture?ut.type:null,lt=y(w.stencilBuffer,ft),Ot=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=Vt(w);Xt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St,lt,w.width,w.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,St,lt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,lt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ot,i.RENDERBUFFER,U)}else{let ut=w.textures;for(let ft=0;ft<ut.length;ft++){let lt=ut[ft],Ot=r.convert(lt.format,lt.colorSpace),St=r.convert(lt.type),wt=_(lt.internalFormat,Ot,St,lt.colorSpace),le=Vt(w);Q&&Xt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,wt,w.width,w.height):Xt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,wt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,wt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(U,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,U),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ut=n.get(w.depthTexture);ut.__renderTarget=w,(!ut.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),j(w.depthTexture,0);let ft=ut.__webglTexture,lt=Vt(w);if(w.depthTexture.format===Cs)Xt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0);else if(w.depthTexture.format===Ns)Xt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function Bt(U){let w=n.get(U),Q=U.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==U.depthTexture){let ut=U.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ut){let ft=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ut.removeEventListener("dispose",ft)};ut.addEventListener("dispose",ft),w.__depthDisposeCallback=ft}w.__boundDepthTexture=ut}if(U.depthTexture&&!w.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");It(w.__webglFramebuffer,U)}else if(Q){w.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ut]),w.__webglDepthbuffer[ut]===void 0)w.__webglDepthbuffer[ut]=i.createRenderbuffer(),yt(w.__webglDepthbuffer[ut],U,!1);else{let ft=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=w.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,lt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),yt(w.__webglDepthbuffer,U,!1);else{let ut=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(U,w,Q){let ut=n.get(U);w!==void 0&&mt(ut.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&Bt(U)}function ne(U){let w=U.texture,Q=n.get(U),ut=n.get(w);U.addEventListener("dispose",C);let ft=U.textures,lt=U.isWebGLCubeRenderTarget===!0,Ot=ft.length>1;if(Ot||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=w.version,o.memory.textures++),lt){Q.__webglFramebuffer=[];for(let St=0;St<6;St++)if(w.mipmaps&&w.mipmaps.length>0){Q.__webglFramebuffer[St]=[];for(let wt=0;wt<w.mipmaps.length;wt++)Q.__webglFramebuffer[St][wt]=i.createFramebuffer()}else Q.__webglFramebuffer[St]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Q.__webglFramebuffer=[];for(let St=0;St<w.mipmaps.length;St++)Q.__webglFramebuffer[St]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(Ot)for(let St=0,wt=ft.length;St<wt;St++){let le=n.get(ft[St]);le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&Xt(U)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let St=0;St<ft.length;St++){let wt=ft[St];Q.__webglColorRenderbuffer[St]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[St]);let le=r.convert(wt.format,wt.colorSpace),vt=r.convert(wt.type),Pt=_(wt.internalFormat,le,vt,wt.colorSpace,U.isXRRenderTarget===!0),Wt=Vt(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt,Pt,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,Q.__webglColorRenderbuffer[St])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),yt(Q.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),rt(i.TEXTURE_CUBE_MAP,w);for(let St=0;St<6;St++)if(w.mipmaps&&w.mipmaps.length>0)for(let wt=0;wt<w.mipmaps.length;wt++)mt(Q.__webglFramebuffer[St][wt],U,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,wt);else mt(Q.__webglFramebuffer[St],U,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);x(w)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ot){for(let St=0,wt=ft.length;St<wt;St++){let le=ft[St],vt=n.get(le);e.bindTexture(i.TEXTURE_2D,vt.__webglTexture),rt(i.TEXTURE_2D,le),mt(Q.__webglFramebuffer,U,le,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,0),x(le)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let St=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(St=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,ut.__webglTexture),rt(St,w),w.mipmaps&&w.mipmaps.length>0)for(let wt=0;wt<w.mipmaps.length;wt++)mt(Q.__webglFramebuffer[wt],U,w,i.COLOR_ATTACHMENT0,St,wt);else mt(Q.__webglFramebuffer,U,w,i.COLOR_ATTACHMENT0,St,0);x(w)&&m(St),e.unbindTexture()}U.depthBuffer&&Bt(U)}function Yt(U){let w=U.textures;for(let Q=0,ut=w.length;Q<ut;Q++){let ft=w[Q];if(x(ft)){let lt=v(U),Ot=n.get(ft).__webglTexture;e.bindTexture(lt,Ot),m(lt),e.unbindTexture()}}}let re=[],Y=[];function jt(U){if(U.samples>0){if(Xt(U)===!1){let w=U.textures,Q=U.width,ut=U.height,ft=i.COLOR_BUFFER_BIT,lt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=n.get(U),St=w.length>1;if(St)for(let wt=0;wt<w.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let wt=0;wt<w.length;wt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),St){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[wt]);let le=n.get(w[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,le,0)}i.blitFramebuffer(0,0,Q,ut,0,0,Q,ut,ft,i.NEAREST),l===!0&&(re.length=0,Y.length=0,re.push(i.COLOR_ATTACHMENT0+wt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(re.push(lt),Y.push(lt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Y)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),St)for(let wt=0;wt<w.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[wt]);let le=n.get(w[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,le,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){let w=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Vt(U){return Math.min(s.maxSamples,U.samples)}function Xt(U){let w=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ct(U){let w=o.render.frame;h.get(U)!==w&&(h.set(U,w),U.update())}function pe(U,w){let Q=U.colorSpace,ut=U.format,ft=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Q!==Gs&&Q!==Ri&&(xe.getTransfer(Q)===_e?(ut!==Pn||ft!==hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),w}function Ut(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=Z,this.setTexture2D=j,this.setTexture2DArray=S,this.setTexture3D=P,this.setTextureCube=z,this.rebindTextures=Lt,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Xt}function Zx(i,t){function e(n,s=Ri){let r,o=xe.getTransfer(s);if(n===hi)return i.UNSIGNED_BYTE;if(n===Bl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Hl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vu)return i.BYTE;if(n===Gu)return i.SHORT;if(n===wr)return i.UNSIGNED_SHORT;if(n===Ol)return i.INT;if(n===es)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===os)return i.HALF_FLOAT;if(n===Xu)return i.ALPHA;if(n===qu)return i.RGB;if(n===Pn)return i.RGBA;if(n===Yu)return i.LUMINANCE;if(n===Zu)return i.LUMINANCE_ALPHA;if(n===Cs)return i.DEPTH_COMPONENT;if(n===Ns)return i.DEPTH_STENCIL;if(n===Vl)return i.RED;if(n===Gl)return i.RED_INTEGER;if(n===$u)return i.RG;if(n===Wl)return i.RG_INTEGER;if(n===Xl)return i.RGBA_INTEGER;if(n===zo||n===Uo||n===No||n===Fo)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cc||n===Pc||n===Ic||n===Lc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dc||n===zc||n===Uc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dc||n===zc)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Uc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Nc||n===Fc||n===kc||n===Oc||n===Bc||n===Hc||n===Vc||n===Gc||n===Wc||n===Xc||n===qc||n===Yc||n===Zc||n===$c)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Oc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$c)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ko||n===Jc||n===Kc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ko)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ju||n===jc||n===Qc||n===tl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ko)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ml=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ie=class extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}},$x={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let x=e.getJointPose(g,n),m=this._getHandJoint(c,g);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($x)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Jx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,xl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new on,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Jn({vertexShader:Jx,fragmentShader:Kx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new gt(new Me(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gl=class extends Li{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,d=null,g=new xl,x=e.getContextAttributes(),m=null,v=null,_=[],y=[],D=new se,A=null,C=new qe;C.viewport=new ye;let L=new qe;L.viewport=new ye;let E=[C,L],b=new ml,T=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let K=_[N];return K===void 0&&(K=new Sr,_[N]=K),K.getTargetRaySpace()},this.getControllerGrip=function(N){let K=_[N];return K===void 0&&(K=new Sr,_[N]=K),K.getGripSpace()},this.getHand=function(N){let K=_[N];return K===void 0&&(K=new Sr,_[N]=K),K.getHandSpace()};function W(N){let K=y.indexOf(N.inputSource);if(K===-1)return;let mt=_[K];mt!==void 0&&(mt.update(N.inputSource,N.frame,c||o),mt.dispatchEvent({type:N.type,data:N.inputSource}))}function X(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",j);for(let N=0;N<_.length;N++){let K=y[N];K!==null&&(y[N]=null,_[N].disconnect(K))}T=null,Z=null,g.reset(),t.setRenderTarget(m),p=null,f=null,u=null,s=null,v=null,tt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){a=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",X),s.addEventListener("inputsourceschange",j),x.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(D),s.renderState.layers===void 0){let K={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,K),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new In(p.framebufferWidth,p.framebufferHeight,{format:Pn,type:hi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let K=null,mt=null,yt=null;x.depth&&(yt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=x.stencil?Ns:Cs,mt=x.stencil?Us:es);let It={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(It),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new In(f.textureWidth,f.textureHeight,{format:Pn,type:hi,depthTexture:new jo(f.textureWidth,f.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),tt.setContext(s),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(N){for(let K=0;K<N.removed.length;K++){let mt=N.removed[K],yt=y.indexOf(mt);yt>=0&&(y[yt]=null,_[yt].disconnect(mt))}for(let K=0;K<N.added.length;K++){let mt=N.added[K],yt=y.indexOf(mt);if(yt===-1){for(let Bt=0;Bt<_.length;Bt++)if(Bt>=y.length){y.push(mt),yt=Bt;break}else if(y[Bt]===null){y[Bt]=mt,yt=Bt;break}if(yt===-1)break}let It=_[yt];It&&It.connect(mt)}}let S=new G,P=new G;function z(N,K,mt){S.setFromMatrixPosition(K.matrixWorld),P.setFromMatrixPosition(mt.matrixWorld);let yt=S.distanceTo(P),It=K.projectionMatrix.elements,Bt=mt.projectionMatrix.elements,Lt=It[14]/(It[10]-1),ne=It[14]/(It[10]+1),Yt=(It[9]+1)/It[5],re=(It[9]-1)/It[5],Y=(It[8]-1)/It[0],jt=(Bt[8]+1)/Bt[0],Vt=Lt*Y,Xt=Lt*jt,Ct=yt/(-Y+jt),pe=Ct*-Y;if(K.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(pe),N.translateZ(Ct),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),It[10]===-1)N.projectionMatrix.copy(K.projectionMatrix),N.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Ut=Lt+Ct,U=ne+Ct,w=Vt-pe,Q=Xt+(yt-pe),ut=Yt*ne/U*Ut,ft=re*ne/U*Ut;N.projectionMatrix.makePerspective(w,Q,ut,ft,Ut,U),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function H(N,K){K===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(K.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let K=N.near,mt=N.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(mt=g.depthFar)),b.near=L.near=C.near=K,b.far=L.far=C.far=mt,(T!==b.near||Z!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),T=b.near,Z=b.far),C.layers.mask=N.layers.mask|2,L.layers.mask=N.layers.mask|4,b.layers.mask=C.layers.mask|L.layers.mask;let yt=N.parent,It=b.cameras;H(b,yt);for(let Bt=0;Bt<It.length;Bt++)H(It[Bt],yt);It.length===2?z(b,C,L):b.projectionMatrix.copy(C.projectionMatrix),J(N,b,yt)};function J(N,K,mt){mt===null?N.matrix.copy(K.matrixWorld):(N.matrix.copy(mt.matrixWorld),N.matrix.invert(),N.matrix.multiply(K.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(K.projectionMatrix),N.projectionMatrixInverse.copy(K.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Vo*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(N){l=N,f!==null&&(f.fixedFoveation=N),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=N)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(b)};let $=null;function rt(N,K){if(h=K.getViewerPose(c||o),d=K,h!==null){let mt=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let yt=!1;mt.length!==b.cameras.length&&(b.cameras.length=0,yt=!0);for(let Bt=0;Bt<mt.length;Bt++){let Lt=mt[Bt],ne=null;if(p!==null)ne=p.getViewport(Lt);else{let re=u.getViewSubImage(f,Lt);ne=re.viewport,Bt===0&&(t.setRenderTargetTextures(v,re.colorTexture,f.ignoreDepthValues?void 0:re.depthStencilTexture),t.setRenderTarget(v))}let Yt=E[Bt];Yt===void 0&&(Yt=new qe,Yt.layers.enable(Bt),Yt.viewport=new ye,E[Bt]=Yt),Yt.matrix.fromArray(Lt.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(Lt.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(ne.x,ne.y,ne.width,ne.height),Bt===0&&(b.matrix.copy(Yt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),yt===!0&&b.cameras.push(Yt)}let It=s.enabledFeatures;if(It&&It.includes("depth-sensing")){let Bt=u.getDepthInformation(mt[0]);Bt&&Bt.isValid&&Bt.texture&&g.init(t,Bt,s.renderState)}}for(let mt=0;mt<_.length;mt++){let yt=y[mt],It=_[mt];yt!==null&&It!==void 0&&It.update(yt,K,c||o)}$&&$(N,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),d=null}let tt=new e0;tt.setAnimationLoop(rt),this.setAnimationLoop=function(N){$=N},this.dispose=function(){}}},$i=new Ve,jx=new Et;function Qx(i,t){function e(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,t0(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,v,_,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(x,m):m.isMeshToonMaterial?(r(x,m),u(x,m)):m.isMeshPhongMaterial?(r(x,m),h(x,m)):m.isMeshStandardMaterial?(r(x,m),f(x,m),m.isMeshPhysicalMaterial&&p(x,m,y)):m.isMeshMatcapMaterial?(r(x,m),d(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),g(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(o(x,m),m.isLineDashedMaterial&&a(x,m)):m.isPointsMaterial?l(x,m,v,_):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,e(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===rn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,e(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===rn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,e(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,e(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let v=t.get(m),_=v.envMap,y=v.envMapRotation;_&&(x.envMap.value=_,$i.copy(y),$i.x*=-1,$i.y*=-1,$i.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),x.envMapRotation.value.setFromMatrix4(jx.makeRotationFromEuler($i)),x.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,x.aoMapTransform))}function o(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform))}function a(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,v,_){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*v,x.scale.value=_*.5,m.map&&(x.map.value=m.map,e(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function u(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function f(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function p(x,m,v){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===rn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,x.specularIntensityMapTransform))}function d(x,m){m.matcap&&(x.matcap.value=m.matcap)}function g(x,m){let v=t.get(m).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tg(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,_){let y=_.program;n.uniformBlockBinding(v,y)}function c(v,_){let y=s[v.id];y===void 0&&(d(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",x));let D=_.program;n.updateUBOMapping(v,D);let A=t.render.frame;r[v.id]!==A&&(f(v),r[v.id]=A)}function h(v){let _=u();v.__bindingPointIndex=_;let y=i.createBuffer(),D=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,D,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let _=s[v.id],y=v.uniforms,D=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let A=0,C=y.length;A<C;A++){let L=Array.isArray(y[A])?y[A]:[y[A]];for(let E=0,b=L.length;E<b;E++){let T=L[E];if(p(T,A,E,D)===!0){let Z=T.__offset,W=Array.isArray(T.value)?T.value:[T.value],X=0;for(let j=0;j<W.length;j++){let S=W[j],P=g(S);typeof S=="number"||typeof S=="boolean"?(T.__data[0]=S,i.bufferSubData(i.UNIFORM_BUFFER,Z+X,T.__data)):S.isMatrix3?(T.__data[0]=S.elements[0],T.__data[1]=S.elements[1],T.__data[2]=S.elements[2],T.__data[3]=0,T.__data[4]=S.elements[3],T.__data[5]=S.elements[4],T.__data[6]=S.elements[5],T.__data[7]=0,T.__data[8]=S.elements[6],T.__data[9]=S.elements[7],T.__data[10]=S.elements[8],T.__data[11]=0):(S.toArray(T.__data,X),X+=P.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Z,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(v,_,y,D){let A=v.value,C=_+"_"+y;if(D[C]===void 0)return typeof A=="number"||typeof A=="boolean"?D[C]=A:D[C]=A.clone(),!0;{let L=D[C];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return D[C]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function d(v){let _=v.uniforms,y=0,D=16;for(let C=0,L=_.length;C<L;C++){let E=Array.isArray(_[C])?_[C]:[_[C]];for(let b=0,T=E.length;b<T;b++){let Z=E[b],W=Array.isArray(Z.value)?Z.value:[Z.value];for(let X=0,j=W.length;X<j;X++){let S=W[X],P=g(S),z=y%D,H=z%P.boundary,J=z+H;y+=H,J!==0&&D-J<P.storage&&(y+=D-J),Z.__data=new Float32Array(P.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=y,y+=P.storage}}}let A=y%D;return A>0&&(y+=D-A),v.__size=y,v.__cache={},this}function g(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function x(v){let _=v.target;_.removeEventListener("dispose",x);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Qo=class{constructor(t={}){let{canvas:e=sd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let d=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,v=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=de,this.toneMapping=Pi,this.toneMappingExposure=1;let y=this,D=!1,A=0,C=0,L=null,E=-1,b=null,T=new ye,Z=new ye,W=null,X=new Ft(0),j=0,S=e.width,P=e.height,z=1,H=null,J=null,$=new ye(0,0,S,P),rt=new ye(0,0,S,P),tt=!1,N=new Ar,K=!1,mt=!1,yt=new Et,It=new Et,Bt=new G,Lt=new ye,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function re(){return L===null?z:1}let Y=n;function jt(M,I){return e.getContext(M,I)}try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Nl}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),Y===null){let I="webgl2";if(Y=jt(I,M),Y===null)throw jt(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Vt,Xt,Ct,pe,Ut,U,w,Q,ut,ft,lt,Ot,St,wt,le,vt,Pt,Wt,Zt,Dt,oe,ct,ce,q;function Tt(){Vt=new x1(Y),Vt.init(),ct=new Zx(Y,Vt),Xt=new h1(Y,Vt,t,ct),Ct=new Xx(Y,Vt),Xt.reverseDepthBuffer&&f&&Ct.buffers.depth.setReversed(!0),pe=new _1(Y),Ut=new Lx,U=new Yx(Y,Vt,Ct,Ut,Xt,ct,pe),w=new f1(y),Q=new m1(y),ut=new Td(Y),ce=new c1(Y,ut),ft=new g1(Y,ut,pe,ce),lt=new M1(Y,ft,ut,pe),Zt=new y1(Y,Xt,U),vt=new u1(Ut),Ot=new Ix(y,w,Q,Vt,Xt,ce,vt),St=new Qx(y,Ut),wt=new zx,le=new Bx(Vt),Wt=new a1(y,w,Q,Ct,lt,p,l),Pt=new Gx(y,lt,Xt),q=new tg(Y,pe,Xt,Ct),Dt=new l1(Y,Vt,pe),oe=new v1(Y,Vt,pe),pe.programs=Ot.programs,y.capabilities=Xt,y.extensions=Vt,y.properties=Ut,y.renderLists=wt,y.shadowMap=Pt,y.state=Ct,y.info=pe}Tt();let it=new gl(y,Y);this.xr=it,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let M=Vt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Vt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(M){M!==void 0&&(z=M,this.setSize(S,P,!1))},this.getSize=function(M){return M.set(S,P)},this.setSize=function(M,I,F=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}S=M,P=I,e.width=Math.floor(M*z),e.height=Math.floor(I*z),F===!0&&(e.style.width=M+"px",e.style.height=I+"px"),this.setViewport(0,0,M,I)},this.getDrawingBufferSize=function(M){return M.set(S*z,P*z).floor()},this.setDrawingBufferSize=function(M,I,F){S=M,P=I,z=F,e.width=Math.floor(M*F),e.height=Math.floor(I*F),this.setViewport(0,0,M,I)},this.getCurrentViewport=function(M){return M.copy(T)},this.getViewport=function(M){return M.copy($)},this.setViewport=function(M,I,F,B){M.isVector4?$.set(M.x,M.y,M.z,M.w):$.set(M,I,F,B),Ct.viewport(T.copy($).multiplyScalar(z).round())},this.getScissor=function(M){return M.copy(rt)},this.setScissor=function(M,I,F,B){M.isVector4?rt.set(M.x,M.y,M.z,M.w):rt.set(M,I,F,B),Ct.scissor(Z.copy(rt).multiplyScalar(z).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(M){Ct.setScissorTest(tt=M)},this.setOpaqueSort=function(M){H=M},this.setTransparentSort=function(M){J=M},this.getClearColor=function(M){return M.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor.apply(Wt,arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha.apply(Wt,arguments)},this.clear=function(M=!0,I=!0,F=!0){let B=0;if(M){let k=!1;if(L!==null){let st=L.texture.format;k=st===Xl||st===Wl||st===Gl}if(k){let st=L.texture.type,ht=st===hi||st===es||st===wr||st===Us||st===Bl||st===Hl,dt=Wt.getClearColor(),_t=Wt.getClearAlpha(),At=dt.r,bt=dt.g,pt=dt.b;ht?(d[0]=At,d[1]=bt,d[2]=pt,d[3]=_t,Y.clearBufferuiv(Y.COLOR,0,d)):(g[0]=At,g[1]=bt,g[2]=pt,g[3]=_t,Y.clearBufferiv(Y.COLOR,0,g))}else B|=Y.COLOR_BUFFER_BIT}I&&(B|=Y.DEPTH_BUFFER_BIT),F&&(B|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),wt.dispose(),le.dispose(),Ut.dispose(),w.dispose(),Q.dispose(),lt.dispose(),ce.dispose(),q.dispose(),Ot.dispose(),it.dispose(),it.removeEventListener("sessionstart",ar),it.removeEventListener("sessionend",cr),Xn.stop()};function nt(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let M=pe.autoReset,I=Pt.enabled,F=Pt.autoUpdate,B=Pt.needsUpdate,k=Pt.type;Tt(),pe.autoReset=M,Pt.enabled=I,Pt.autoUpdate=F,Pt.needsUpdate=B,Pt.type=k}function xt(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function zt(M){let I=M.target;I.removeEventListener("dispose",zt),Qt(I)}function Qt(M){fe(M),Ut.remove(M)}function fe(M){let I=Ut.get(M).programs;I!==void 0&&(I.forEach(function(F){Ot.releaseProgram(F)}),M.isShaderMaterial&&Ot.releaseShaderCache(M))}this.renderBufferDirect=function(M,I,F,B,k,st){I===null&&(I=ne);let ht=k.isMesh&&k.matrixWorld.determinant()<0,dt=V(M,I,F,B,k);Ct.setMaterial(B,ht);let _t=F.index,At=1;if(B.wireframe===!0){if(_t=ft.getWireframeAttribute(F),_t===void 0)return;At=2}let bt=F.drawRange,pt=F.attributes.position,qt=bt.start*At,Jt=(bt.start+bt.count)*At;st!==null&&(qt=Math.max(qt,st.start*At),Jt=Math.min(Jt,(st.start+st.count)*At)),_t!==null?(qt=Math.max(qt,0),Jt=Math.min(Jt,_t.count)):pt!=null&&(qt=Math.max(qt,0),Jt=Math.min(Jt,pt.count));let he=Jt-qt;if(he<0||he===1/0)return;ce.setup(k,B,dt,F,_t);let Gt,$t=Dt;if(_t!==null&&(Gt=ut.get(_t),$t=oe,$t.setIndex(Gt)),k.isMesh)B.wireframe===!0?(Ct.setLineWidth(B.wireframeLinewidth*re()),$t.setMode(Y.LINES)):$t.setMode(Y.TRIANGLES);else if(k.isLine){let Nt=B.linewidth;Nt===void 0&&(Nt=1),Ct.setLineWidth(Nt*re()),k.isLineSegments?$t.setMode(Y.LINES):k.isLineLoop?$t.setMode(Y.LINE_LOOP):$t.setMode(Y.LINE_STRIP)}else k.isPoints?$t.setMode(Y.POINTS):k.isSprite&&$t.setMode(Y.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)$t.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Vt.get("WEBGL_multi_draw"))$t.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Nt=k._multiDrawStarts,wn=k._multiDrawCounts,ve=k._multiDrawCount,Tn=_t?ut.get(_t).bytesPerElement:1,hs=Ut.get(B).currentProgram.getUniforms();for(let un=0;un<ve;un++)hs.setValue(Y,"_gl_DrawID",un),$t.render(Nt[un]/Tn,wn[un])}else if(k.isInstancedMesh)$t.renderInstances(qt,he,k.count);else if(F.isInstancedBufferGeometry){let Nt=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,wn=Math.min(F.instanceCount,Nt);$t.renderInstances(qt,he,wn)}else $t.render(qt,he)};function me(M,I,F){M.transparent===!0&&M.side===Pe&&M.forceSinglePass===!1?(M.side=rn,M.needsUpdate=!0,hr(M,I,F),M.side=Ii,M.needsUpdate=!0,hr(M,I,F),M.side=Pe):hr(M,I,F)}this.compile=function(M,I,F=null){F===null&&(F=M),m=le.get(F),m.init(I),_.push(m),F.traverseVisible(function(k){k.isLight&&k.layers.test(I.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),M!==F&&M.traverseVisible(function(k){k.isLight&&k.layers.test(I.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),m.setupLights();let B=new Set;return M.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let st=k.material;if(st)if(Array.isArray(st))for(let ht=0;ht<st.length;ht++){let dt=st[ht];me(dt,F,k),B.add(dt)}else me(st,F,k),B.add(st)}),_.pop(),m=null,B},this.compileAsync=function(M,I,F=null){let B=this.compile(M,I,F);return new Promise(k=>{function st(){if(B.forEach(function(ht){Ut.get(ht).currentProgram.isReady()&&B.delete(ht)}),B.size===0){k(M);return}setTimeout(st,10)}Vt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let en=null;function Sn(M){en&&en(M)}function ar(){Xn.stop()}function cr(){Xn.start()}let Xn=new e0;Xn.setAnimationLoop(Sn),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(M){en=M,it.setAnimationLoop(M),M===null?Xn.stop():Xn.start()},it.addEventListener("sessionstart",ar),it.addEventListener("sessionend",cr),this.render=function(M,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(I),I=it.getCamera()),M.isScene===!0&&M.onBeforeRender(y,M,I,L),m=le.get(M,_.length),m.init(I),_.push(m),It.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),N.setFromProjectionMatrix(It),mt=this.localClippingEnabled,K=vt.init(this.clippingPlanes,mt),x=wt.get(M,v.length),x.init(),v.push(x),it.enabled===!0&&it.isPresenting===!0){let st=y.xr.getDepthSensingMesh();st!==null&&_i(st,I,-1/0,y.sortObjects)}_i(M,I,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(H,J),Yt=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Yt&&Wt.addToRenderList(x,M),this.info.render.frame++,K===!0&&vt.beginShadows();let F=m.state.shadowsArray;Pt.render(F,M,I),K===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();let B=x.opaque,k=x.transmissive;if(m.setupLights(),I.isArrayCamera){let st=I.cameras;if(k.length>0)for(let ht=0,dt=st.length;ht<dt;ht++){let _t=st[ht];io(B,k,M,_t)}Yt&&Wt.render(M);for(let ht=0,dt=st.length;ht<dt;ht++){let _t=st[ht];no(x,M,_t,_t.viewport)}}else k.length>0&&io(B,k,M,I),Yt&&Wt.render(M),no(x,M,I);L!==null&&(U.updateMultisampleRenderTarget(L),U.updateRenderTargetMipmap(L)),M.isScene===!0&&M.onAfterRender(y,M,I),ce.resetDefaultState(),E=-1,b=null,_.pop(),_.length>0?(m=_[_.length-1],K===!0&&vt.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?x=v[v.length-1]:x=null};function _i(M,I,F,B){if(M.visible===!1)return;if(M.layers.test(I.layers)){if(M.isGroup)F=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(I);else if(M.isLight)m.pushLight(M),M.castShadow&&m.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||N.intersectsSprite(M)){B&&Lt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(It);let ht=lt.update(M),dt=M.material;dt.visible&&x.push(M,ht,dt,F,Lt.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||N.intersectsObject(M))){let ht=lt.update(M),dt=M.material;if(B&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Lt.copy(M.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Lt.copy(ht.boundingSphere.center)),Lt.applyMatrix4(M.matrixWorld).applyMatrix4(It)),Array.isArray(dt)){let _t=ht.groups;for(let At=0,bt=_t.length;At<bt;At++){let pt=_t[At],qt=dt[pt.materialIndex];qt&&qt.visible&&x.push(M,ht,qt,F,Lt.z,pt)}}else dt.visible&&x.push(M,ht,dt,F,Lt.z,null)}}let st=M.children;for(let ht=0,dt=st.length;ht<dt;ht++)_i(st[ht],I,F,B)}function no(M,I,F,B){let k=M.opaque,st=M.transmissive,ht=M.transparent;m.setupLightsView(F),K===!0&&vt.setGlobalState(y.clippingPlanes,F),B&&Ct.viewport(T.copy(B)),k.length>0&&ls(k,I,F),st.length>0&&ls(st,I,F),ht.length>0&&ls(ht,I,F),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function io(M,I,F,B){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[B.id]===void 0&&(m.state.transmissionRenderTarget[B.id]=new In(1,1,{generateMipmaps:!0,type:Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float")?os:hi,minFilter:ai,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));let st=m.state.transmissionRenderTarget[B.id],ht=B.viewport||T;st.setSize(ht.z,ht.w);let dt=y.getRenderTarget();y.setRenderTarget(st),y.getClearColor(X),j=y.getClearAlpha(),j<1&&y.setClearColor(16777215,.5),y.clear(),Yt&&Wt.render(F);let _t=y.toneMapping;y.toneMapping=Pi;let At=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),m.setupLightsView(B),K===!0&&vt.setGlobalState(y.clippingPlanes,B),ls(M,F,B),U.updateMultisampleRenderTarget(st),U.updateRenderTargetMipmap(st),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let pt=0,qt=I.length;pt<qt;pt++){let Jt=I[pt],he=Jt.object,Gt=Jt.geometry,$t=Jt.material,Nt=Jt.group;if($t.side===Pe&&he.layers.test(B.layers)){let wn=$t.side;$t.side=rn,$t.needsUpdate=!0,lr(he,F,B,Gt,$t,Nt),$t.side=wn,$t.needsUpdate=!0,bt=!0}}bt===!0&&(U.updateMultisampleRenderTarget(st),U.updateRenderTargetMipmap(st))}y.setRenderTarget(dt),y.setClearColor(X,j),At!==void 0&&(B.viewport=At),y.toneMapping=_t}function ls(M,I,F){let B=I.isScene===!0?I.overrideMaterial:null;for(let k=0,st=M.length;k<st;k++){let ht=M[k],dt=ht.object,_t=ht.geometry,At=B===null?ht.material:B,bt=ht.group;dt.layers.test(F.layers)&&lr(dt,I,F,_t,At,bt)}}function lr(M,I,F,B,k,st){M.onBeforeRender(y,I,F,B,k,st),M.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),k.onBeforeRender(y,I,F,B,M,st),k.transparent===!0&&k.side===Pe&&k.forceSinglePass===!1?(k.side=rn,k.needsUpdate=!0,y.renderBufferDirect(F,I,B,k,M,st),k.side=Ii,k.needsUpdate=!0,y.renderBufferDirect(F,I,B,k,M,st),k.side=Pe):y.renderBufferDirect(F,I,B,k,M,st),M.onAfterRender(y,I,F,B,k,st)}function hr(M,I,F){I.isScene!==!0&&(I=ne);let B=Ut.get(M),k=m.state.lights,st=m.state.shadowsArray,ht=k.state.version,dt=Ot.getParameters(M,k.state,st,I,F),_t=Ot.getProgramCacheKey(dt),At=B.programs;B.environment=M.isMeshStandardMaterial?I.environment:null,B.fog=I.fog,B.envMap=(M.isMeshStandardMaterial?Q:w).get(M.envMap||B.environment),B.envMapRotation=B.environment!==null&&M.envMap===null?I.environmentRotation:M.envMapRotation,At===void 0&&(M.addEventListener("dispose",zt),At=new Map,B.programs=At);let bt=At.get(_t);if(bt!==void 0){if(B.currentProgram===bt&&B.lightsStateVersion===ht)return O(M,dt),bt}else dt.uniforms=Ot.getUniforms(M),M.onBeforeCompile(dt,y),bt=Ot.acquireProgram(dt,_t),At.set(_t,bt),B.uniforms=dt.uniforms;let pt=B.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(pt.clippingPlanes=vt.uniform),O(M,dt),B.needsLights=et(M),B.lightsStateVersion=ht,B.needsLights&&(pt.ambientLightColor.value=k.state.ambient,pt.lightProbe.value=k.state.probe,pt.directionalLights.value=k.state.directional,pt.directionalLightShadows.value=k.state.directionalShadow,pt.spotLights.value=k.state.spot,pt.spotLightShadows.value=k.state.spotShadow,pt.rectAreaLights.value=k.state.rectArea,pt.ltc_1.value=k.state.rectAreaLTC1,pt.ltc_2.value=k.state.rectAreaLTC2,pt.pointLights.value=k.state.point,pt.pointLightShadows.value=k.state.pointShadow,pt.hemisphereLights.value=k.state.hemi,pt.directionalShadowMap.value=k.state.directionalShadowMap,pt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,pt.spotShadowMap.value=k.state.spotShadowMap,pt.spotLightMatrix.value=k.state.spotLightMatrix,pt.spotLightMap.value=k.state.spotLightMap,pt.pointShadowMap.value=k.state.pointShadowMap,pt.pointShadowMatrix.value=k.state.pointShadowMatrix),B.currentProgram=bt,B.uniformsList=null,bt}function R(M){if(M.uniformsList===null){let I=M.currentProgram.getUniforms();M.uniformsList=Is.seqWithValue(I.seq,M.uniforms)}return M.uniformsList}function O(M,I){let F=Ut.get(M);F.outputColorSpace=I.outputColorSpace,F.batching=I.batching,F.batchingColor=I.batchingColor,F.instancing=I.instancing,F.instancingColor=I.instancingColor,F.instancingMorph=I.instancingMorph,F.skinning=I.skinning,F.morphTargets=I.morphTargets,F.morphNormals=I.morphNormals,F.morphColors=I.morphColors,F.morphTargetsCount=I.morphTargetsCount,F.numClippingPlanes=I.numClippingPlanes,F.numIntersection=I.numClipIntersection,F.vertexAlphas=I.vertexAlphas,F.vertexTangents=I.vertexTangents,F.toneMapping=I.toneMapping}function V(M,I,F,B,k){I.isScene!==!0&&(I=ne),U.resetTextureUnits();let st=I.fog,ht=B.isMeshStandardMaterial?I.environment:null,dt=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Gs,_t=(B.isMeshStandardMaterial?Q:w).get(B.envMap||ht),At=B.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,bt=!!F.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),pt=!!F.morphAttributes.position,qt=!!F.morphAttributes.normal,Jt=!!F.morphAttributes.color,he=Pi;B.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(he=y.toneMapping);let Gt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,$t=Gt!==void 0?Gt.length:0,Nt=Ut.get(B),wn=m.state.lights;if(K===!0&&(mt===!0||M!==b)){let gn=M===b&&B.id===E;vt.setState(B,M,gn)}let ve=!1;B.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==wn.state.version||Nt.outputColorSpace!==dt||k.isBatchedMesh&&Nt.batching===!1||!k.isBatchedMesh&&Nt.batching===!0||k.isBatchedMesh&&Nt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Nt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Nt.instancing===!1||!k.isInstancedMesh&&Nt.instancing===!0||k.isSkinnedMesh&&Nt.skinning===!1||!k.isSkinnedMesh&&Nt.skinning===!0||k.isInstancedMesh&&Nt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Nt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Nt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Nt.instancingMorph===!1&&k.morphTexture!==null||Nt.envMap!==_t||B.fog===!0&&Nt.fog!==st||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==vt.numPlanes||Nt.numIntersection!==vt.numIntersection)||Nt.vertexAlphas!==At||Nt.vertexTangents!==bt||Nt.morphTargets!==pt||Nt.morphNormals!==qt||Nt.morphColors!==Jt||Nt.toneMapping!==he||Nt.morphTargetsCount!==$t)&&(ve=!0):(ve=!0,Nt.__version=B.version);let Tn=Nt.currentProgram;ve===!0&&(Tn=hr(B,I,k));let hs=!1,un=!1,ur=!1,we=Tn.getUniforms(),qn=Nt.uniforms;if(Ct.useProgram(Tn.program)&&(hs=!0,un=!0,ur=!0),B.id!==E&&(E=B.id,un=!0),hs||b!==M){Ct.buffers.depth.getReversed()?(yt.copy(M.projectionMatrix),od(yt),ad(yt),we.setValue(Y,"projectionMatrix",yt)):we.setValue(Y,"projectionMatrix",M.projectionMatrix),we.setValue(Y,"viewMatrix",M.matrixWorldInverse);let yi=we.map.cameraPosition;yi!==void 0&&yi.setValue(Y,Bt.setFromMatrixPosition(M.matrixWorld)),Xt.logarithmicDepthBuffer&&we.setValue(Y,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&we.setValue(Y,"isOrthographic",M.isOrthographicCamera===!0),b!==M&&(b=M,un=!0,ur=!0)}if(k.isSkinnedMesh){we.setOptional(Y,k,"bindMatrix"),we.setOptional(Y,k,"bindMatrixInverse");let gn=k.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),we.setValue(Y,"boneTexture",gn.boneTexture,U))}k.isBatchedMesh&&(we.setOptional(Y,k,"batchingTexture"),we.setValue(Y,"batchingTexture",k._matricesTexture,U),we.setOptional(Y,k,"batchingIdTexture"),we.setValue(Y,"batchingIdTexture",k._indirectTexture,U),we.setOptional(Y,k,"batchingColorTexture"),k._colorsTexture!==null&&we.setValue(Y,"batchingColorTexture",k._colorsTexture,U));let fr=F.morphAttributes;if((fr.position!==void 0||fr.normal!==void 0||fr.color!==void 0)&&Zt.update(k,F,Tn),(un||Nt.receiveShadow!==k.receiveShadow)&&(Nt.receiveShadow=k.receiveShadow,we.setValue(Y,"receiveShadow",k.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(qn.envMap.value=_t,qn.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&I.environment!==null&&(qn.envMapIntensity.value=I.environmentIntensity),un&&(we.setValue(Y,"toneMappingExposure",y.toneMappingExposure),Nt.needsLights&&ot(qn,ur),st&&B.fog===!0&&St.refreshFogUniforms(qn,st),St.refreshMaterialUniforms(qn,B,z,P,m.state.transmissionRenderTarget[M.id]),Is.upload(Y,R(Nt),qn,U)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Is.upload(Y,R(Nt),qn,U),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&we.setValue(Y,"center",k.center),we.setValue(Y,"modelViewMatrix",k.modelViewMatrix),we.setValue(Y,"normalMatrix",k.normalMatrix),we.setValue(Y,"modelMatrix",k.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){let gn=B.uniformsGroups;for(let yi=0,Mi=gn.length;yi<Mi;yi++){let Th=gn[yi];q.update(Th,Tn),q.bind(Th,Tn)}}return Tn}function ot(M,I){M.ambientLightColor.needsUpdate=I,M.lightProbe.needsUpdate=I,M.directionalLights.needsUpdate=I,M.directionalLightShadows.needsUpdate=I,M.pointLights.needsUpdate=I,M.pointLightShadows.needsUpdate=I,M.spotLights.needsUpdate=I,M.spotLightShadows.needsUpdate=I,M.rectAreaLights.needsUpdate=I,M.hemisphereLights.needsUpdate=I}function et(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(M,I,F){Ut.get(M.texture).__webglTexture=I,Ut.get(M.depthTexture).__webglTexture=F;let B=Ut.get(M);B.__hasExternalTextures=!0,B.__autoAllocateDepthBuffer=F===void 0,B.__autoAllocateDepthBuffer||Vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,I){let F=Ut.get(M);F.__webglFramebuffer=I,F.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(M,I=0,F=0){L=M,A=I,C=F;let B=!0,k=null,st=!1,ht=!1;if(M){let _t=Ut.get(M);if(_t.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(Y.FRAMEBUFFER,null),B=!1;else if(_t.__webglFramebuffer===void 0)U.setupRenderTarget(M);else if(_t.__hasExternalTextures)U.rebindTextures(M,Ut.get(M.texture).__webglTexture,Ut.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let pt=M.depthTexture;if(_t.__boundDepthTexture!==pt){if(pt!==null&&Ut.has(pt)&&(M.width!==pt.image.width||M.height!==pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(M)}}let At=M.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(ht=!0);let bt=Ut.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(bt[I])?k=bt[I][F]:k=bt[I],st=!0):M.samples>0&&U.useMultisampledRTT(M)===!1?k=Ut.get(M).__webglMultisampledFramebuffer:Array.isArray(bt)?k=bt[F]:k=bt,T.copy(M.viewport),Z.copy(M.scissor),W=M.scissorTest}else T.copy($).multiplyScalar(z).floor(),Z.copy(rt).multiplyScalar(z).floor(),W=tt;if(Ct.bindFramebuffer(Y.FRAMEBUFFER,k)&&B&&Ct.drawBuffers(M,k),Ct.viewport(T),Ct.scissor(Z),Ct.setScissorTest(W),st){let _t=Ut.get(M.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+I,_t.__webglTexture,F)}else if(ht){let _t=Ut.get(M.texture),At=I||0;Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,_t.__webglTexture,F||0,At)}E=-1},this.readRenderTargetPixels=function(M,I,F,B,k,st,ht){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=Ut.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ht!==void 0&&(dt=dt[ht]),dt){Ct.bindFramebuffer(Y.FRAMEBUFFER,dt);try{let _t=M.texture,At=_t.format,bt=_t.type;if(!Xt.textureFormatReadable(At)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xt.textureTypeReadable(bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=M.width-B&&F>=0&&F<=M.height-k&&Y.readPixels(I,F,B,k,ct.convert(At),ct.convert(bt),st)}finally{let _t=L!==null?Ut.get(L).__webglFramebuffer:null;Ct.bindFramebuffer(Y.FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(M,I,F,B,k,st,ht){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=Ut.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ht!==void 0&&(dt=dt[ht]),dt){let _t=M.texture,At=_t.format,bt=_t.type;if(!Xt.textureFormatReadable(At))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xt.textureTypeReadable(bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=M.width-B&&F>=0&&F<=M.height-k){Ct.bindFramebuffer(Y.FRAMEBUFFER,dt);let pt=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,pt),Y.bufferData(Y.PIXEL_PACK_BUFFER,st.byteLength,Y.STREAM_READ),Y.readPixels(I,F,B,k,ct.convert(At),ct.convert(bt),0);let qt=L!==null?Ut.get(L).__webglFramebuffer:null;Ct.bindFramebuffer(Y.FRAMEBUFFER,qt);let Jt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await rd(Y,Jt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,pt),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,st),Y.deleteBuffer(pt),Y.deleteSync(Jt),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,I=null,F=0){M.isTexture!==!0&&(br("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,M=arguments[1]);let B=Math.pow(2,-F),k=Math.floor(M.image.width*B),st=Math.floor(M.image.height*B),ht=I!==null?I.x:0,dt=I!==null?I.y:0;U.setTexture2D(M,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,F,0,0,ht,dt,k,st),Ct.unbindTexture()},this.copyTextureToTexture=function(M,I,F=null,B=null,k=0){M.isTexture!==!0&&(br("WebGLRenderer: copyTextureToTexture function signature has changed."),B=arguments[0]||null,M=arguments[1],I=arguments[2],k=arguments[3]||0,F=null);let st,ht,dt,_t,At,bt,pt,qt,Jt,he=M.isCompressedTexture?M.mipmaps[k]:M.image;F!==null?(st=F.max.x-F.min.x,ht=F.max.y-F.min.y,dt=F.isBox3?F.max.z-F.min.z:1,_t=F.min.x,At=F.min.y,bt=F.isBox3?F.min.z:0):(st=he.width,ht=he.height,dt=he.depth||1,_t=0,At=0,bt=0),B!==null?(pt=B.x,qt=B.y,Jt=B.z):(pt=0,qt=0,Jt=0);let Gt=ct.convert(I.format),$t=ct.convert(I.type),Nt;I.isData3DTexture?(U.setTexture3D(I,0),Nt=Y.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(U.setTexture2DArray(I,0),Nt=Y.TEXTURE_2D_ARRAY):(U.setTexture2D(I,0),Nt=Y.TEXTURE_2D),Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,I.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,I.unpackAlignment);let wn=Y.getParameter(Y.UNPACK_ROW_LENGTH),ve=Y.getParameter(Y.UNPACK_IMAGE_HEIGHT),Tn=Y.getParameter(Y.UNPACK_SKIP_PIXELS),hs=Y.getParameter(Y.UNPACK_SKIP_ROWS),un=Y.getParameter(Y.UNPACK_SKIP_IMAGES);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,he.width),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,he.height),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,_t),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,At),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,bt);let ur=M.isDataArrayTexture||M.isData3DTexture,we=I.isDataArrayTexture||I.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){let qn=Ut.get(M),fr=Ut.get(I),gn=Ut.get(qn.__renderTarget),yi=Ut.get(fr.__renderTarget);Ct.bindFramebuffer(Y.READ_FRAMEBUFFER,gn.__webglFramebuffer),Ct.bindFramebuffer(Y.DRAW_FRAMEBUFFER,yi.__webglFramebuffer);for(let Mi=0;Mi<dt;Mi++)ur&&Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ut.get(M).__webglTexture,k,bt+Mi),M.isDepthTexture?(we&&Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ut.get(I).__webglTexture,k,Jt+Mi),Y.blitFramebuffer(_t,At,st,ht,pt,qt,st,ht,Y.DEPTH_BUFFER_BIT,Y.NEAREST)):we?Y.copyTexSubImage3D(Nt,k,pt,qt,Jt+Mi,_t,At,st,ht):Y.copyTexSubImage2D(Nt,k,pt,qt,Jt+Mi,_t,At,st,ht);Ct.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else we?M.isDataTexture||M.isData3DTexture?Y.texSubImage3D(Nt,k,pt,qt,Jt,st,ht,dt,Gt,$t,he.data):I.isCompressedArrayTexture?Y.compressedTexSubImage3D(Nt,k,pt,qt,Jt,st,ht,dt,Gt,he.data):Y.texSubImage3D(Nt,k,pt,qt,Jt,st,ht,dt,Gt,$t,he):M.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,k,pt,qt,st,ht,Gt,$t,he.data):M.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,k,pt,qt,he.width,he.height,Gt,he.data):Y.texSubImage2D(Y.TEXTURE_2D,k,pt,qt,st,ht,Gt,$t,he);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,wn),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,ve),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,Tn),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,hs),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,un),k===0&&I.generateMipmaps&&Y.generateMipmap(Nt),Ct.unbindTexture()},this.copyTextureToTexture3D=function(M,I,F=null,B=null,k=0){return M.isTexture!==!0&&(br("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,B=arguments[1]||null,M=arguments[2],I=arguments[3],k=arguments[4]||0),br('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,I,F,B,k)},this.initRenderTarget=function(M){Ut.get(M).__webglFramebuffer===void 0&&U.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?U.setTextureCube(M,0):M.isData3DTexture?U.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?U.setTexture2DArray(M,0):U.setTexture2D(M,0),Ct.unbindTexture()},this.resetState=function(){A=0,C=0,L=null,Ct.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var an=class extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ve,this.environmentIntensity=1,this.environmentRotation=new Ve,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Rr=class extends zn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}};var vl=class extends on{constructor(t=null,e=1,n=1,s,r,o,a,l,c=pn,h=pn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ns=class extends Ye{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ws=new Et,Tu=new Et,To=[],Au=new Ln,eg=new Et,vr=new gt,_r=new Dn,yn=class extends gt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ns(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,eg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ws),Au.copy(t.boundingBox).applyMatrix4(ws),this.boundingBox.union(Au)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ws),_r.copy(t.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(_r)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(vr.geometry=this.geometry,vr.material=this.material,vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_r.copy(this.boundingSphere),_r.applyMatrix4(n),t.ray.intersectsSphere(_r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ws),Tu.multiplyMatrices(n,ws),vr.matrixWorld=Tu,vr.raycast(t,To);for(let o=0,a=To.length;o<a;o++){let l=To[o];l.instanceId=r,l.object=this,e.push(l)}To.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ns(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new vl(new Float32Array(s*this.count),s,this.count,Vl,$n));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Cr=class extends zn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ta=new G,ea=new G,Ru=new Et,yr=new Tr,Ao=new Dn,pc=new G,Cu=new G,_l=class extends Ne{constructor(t=new ge,e=new Cr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ta.fromBufferAttribute(e,s-1),ea.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ta.distanceTo(ea);t.setAttribute("lineDistance",new Ht(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(s),Ao.radius+=r,t.ray.intersectsSphere(Ao)===!1)return;Ru.copy(s).invert(),yr.copy(t.ray).applyMatrix4(Ru);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=p,x=d-1;g<x;g+=c){let m=h.getX(g),v=h.getX(g+1),_=Ro(this,t,yr,l,m,v);_&&e.push(_)}if(this.isLineLoop){let g=h.getX(d-1),x=h.getX(p),m=Ro(this,t,yr,l,g,x);m&&e.push(m)}}else{let p=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let g=p,x=d-1;g<x;g+=c){let m=Ro(this,t,yr,l,g,g+1);m&&e.push(m)}if(this.isLineLoop){let g=Ro(this,t,yr,l,d-1,p);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ro(i,t,e,n,s,r){let o=i.geometry.attributes.position;if(ta.fromBufferAttribute(o,s),ea.fromBufferAttribute(o,r),e.distanceSqToSegment(ta,ea,pc,Cu)>n)return;pc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(pc);if(!(l<t.near||l>t.far))return{distance:l,point:Cu.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Pu=new G,Iu=new G,na=class extends _l{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Pu.fromBufferAttribute(e,s),Iu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Pu.distanceTo(Iu);t.setAttribute("lineDistance",new Ht(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Os=class extends zn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Lu=new Et,yl=new Tr,Co=new Dn,Po=new G,Pr=class extends Ne{constructor(t=new ge,e=new Os){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(s),Co.radius+=r,t.ray.intersectsSphere(Co)===!1)return;Lu.copy(s).invert(),yl.copy(t.ray).applyMatrix4(Lu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let d=f,g=p;d<g;d++){let x=c.getX(d);Po.fromBufferAttribute(u,x),Du(Po,x,l,s,t,e,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let d=f,g=p;d<g;d++)Po.fromBufferAttribute(u,d),Du(Po,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Du(i,t,e,n,s,r,o){let a=yl.distanceSqToPoint(i);if(a<e){let l=new G;yl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Se=class extends on{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ia=class i extends ge{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new G,h=new se;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let p=n+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ht(o,3)),this.setAttribute("normal",new Ht(a,3)),this.setAttribute("uv",new Ht(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Le=class i extends ge{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],d=0,g=[],x=n/2,m=0;v(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ht(u,3)),this.setAttribute("normal",new Ht(f,3)),this.setAttribute("uv",new Ht(p,2));function v(){let y=new G,D=new G,A=0,C=(e-t)/n;for(let L=0;L<=r;L++){let E=[],b=L/r,T=b*(e-t)+t;for(let Z=0;Z<=s;Z++){let W=Z/s,X=W*l+a,j=Math.sin(X),S=Math.cos(X);D.x=T*j,D.y=-b*n+x,D.z=T*S,u.push(D.x,D.y,D.z),y.set(j,C,S).normalize(),f.push(y.x,y.y,y.z),p.push(W,1-b),E.push(d++)}g.push(E)}for(let L=0;L<s;L++)for(let E=0;E<r;E++){let b=g[E][L],T=g[E+1][L],Z=g[E+1][L+1],W=g[E][L+1];(t>0||E!==0)&&(h.push(b,T,W),A+=3),(e>0||E!==r-1)&&(h.push(T,Z,W),A+=3)}c.addGroup(m,A,0),m+=A}function _(y){let D=d,A=new se,C=new G,L=0,E=y===!0?t:e,b=y===!0?1:-1;for(let Z=1;Z<=s;Z++)u.push(0,x*b,0),f.push(0,b,0),p.push(.5,.5),d++;let T=d;for(let Z=0;Z<=s;Z++){let X=Z/s*l+a,j=Math.cos(X),S=Math.sin(X);C.x=E*S,C.y=x*b,C.z=E*j,u.push(C.x,C.y,C.z),f.push(0,b,0),A.x=j*.5+.5,A.y=S*.5*b+.5,p.push(A.x,A.y),d++}for(let Z=0;Z<s;Z++){let W=D+Z,X=T+Z;y===!0?h.push(X,X+1,W):h.push(X+1,X,W),L+=3}c.addGroup(m,L,y===!0?1:2),m+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ng={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=o0(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,p;if(n&&(r=ag(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let d=e;d<s;d+=e)u=i[d],f=i[d+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return Ir(r,o,e,a,l,p,0),o}};function o0(i,t,e,n,s){let r,o;if(s===vg(i,t,e,n)>0)for(r=t;r<e;r+=n)o=zu(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=zu(r,i[r],i[r+1],o);return o&&ha(o,o.next)&&(Dr(o),o=o.next),o}function is(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ha(e,e.next)||Ie(e.prev,e,e.next)===0)){if(Dr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ir(i,t,e,n,s,r,o){if(!i)return;!o&&r&&fg(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?sg(i,n,s,r):ig(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Dr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=rg(is(i),t,e),Ir(i,t,e,n,s,r,2)):o===2&&og(i,t,e,n,s,r):Ir(is(i),t,e,n,s,r,1);break}}}function ig(i){let t=i.prev,e=i,n=i.next;if(Ie(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,p=a>l?a>c?a:c:l>c?l:c,d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=f&&d.y>=u&&d.y<=p&&As(s,a,r,l,o,c,d.x,d.y)&&Ie(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function sg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ie(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,p=a<l?a<c?a:c:l<c?l:c,d=h<u?h<f?h:f:u<f?u:f,g=a>l?a>c?a:c:l>c?l:c,x=h>u?h>f?h:f:u>f?u:f,m=Ml(p,d,t,e,n),v=Ml(g,x,t,e,n),_=i.prevZ,y=i.nextZ;for(;_&&_.z>=m&&y&&y.z<=v;){if(_.x>=p&&_.x<=g&&_.y>=d&&_.y<=x&&_!==s&&_!==o&&As(a,h,l,u,c,f,_.x,_.y)&&Ie(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=p&&y.x<=g&&y.y>=d&&y.y<=x&&y!==s&&y!==o&&As(a,h,l,u,c,f,y.x,y.y)&&Ie(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=m;){if(_.x>=p&&_.x<=g&&_.y>=d&&_.y<=x&&_!==s&&_!==o&&As(a,h,l,u,c,f,_.x,_.y)&&Ie(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=v;){if(y.x>=p&&y.x<=g&&y.y>=d&&y.y<=x&&y!==s&&y!==o&&As(a,h,l,u,c,f,y.x,y.y)&&Ie(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function rg(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!ha(s,r)&&a0(s,n,n.next,r)&&Lr(s,r)&&Lr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Dr(n),Dr(n.next),n=i=r),n=n.next}while(n!==i);return is(n)}function og(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&mg(o,a)){let l=c0(o,a);o=is(o,o.next),l=is(l,l.next),Ir(o,t,e,n,s,r,0),Ir(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function ag(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=o0(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(pg(c));for(s.sort(cg),r=0;r<s.length;r++)e=lg(s[r],e);return e}function cg(i,t){return i.x-t.x}function lg(i,t){let e=hg(i,t);if(!e)return t;let n=c0(e,i);return is(n,n.next),is(e,e.next)}function hg(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&As(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Lr(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&ug(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function ug(i,t){return Ie(i.prev,i,t.prev)<0&&Ie(t.next,i,i.next)<0}function fg(i,t,e,n){let s=i;do s.z===0&&(s.z=Ml(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,dg(s)}function dg(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function Ml(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function pg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function As(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function mg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!xg(i,t)&&(Lr(i,t)&&Lr(t,i)&&gg(i,t)&&(Ie(i.prev,i,t.prev)||Ie(i,t.prev,t))||ha(i,t)&&Ie(i.prev,i,i.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ha(i,t){return i.x===t.x&&i.y===t.y}function a0(i,t,e,n){let s=Lo(Ie(i,t,e)),r=Lo(Ie(i,t,n)),o=Lo(Ie(e,n,i)),a=Lo(Ie(e,n,t));return!!(s!==r&&o!==a||s===0&&Io(i,e,t)||r===0&&Io(i,n,t)||o===0&&Io(e,i,n)||a===0&&Io(e,t,n))}function Io(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Lo(i){return i>0?1:i<0?-1:0}function xg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&a0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Lr(i,t){return Ie(i.prev,i,i.next)<0?Ie(i,t,i.next)>=0&&Ie(i,i.prev,t)>=0:Ie(i,t,i.prev)<0||Ie(i,i.next,t)<0}function gg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function c0(i,t){let e=new bl(i.i,i.x,i.y),n=new bl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function zu(i,t,e,n){let s=new bl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Dr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function bl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function vg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var zr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Uu(t),Nu(n,t);let o=t.length;e.forEach(Uu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Nu(n,e[l]);let a=ng.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Uu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Nu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Un=class i extends ge{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new G,f=new G,p=[],d=[],g=[],x=[];for(let m=0;m<=n;m++){let v=[],_=m/n,y=0;m===0&&o===0?y=.5/e:m===n&&l===Math.PI&&(y=-.5/e);for(let D=0;D<=e;D++){let A=D/e;u.x=-t*Math.cos(s+A*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+A*r)*Math.sin(o+_*a),d.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),x.push(A+y,1-_),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let _=h[m][v+1],y=h[m][v],D=h[m+1][v],A=h[m+1][v+1];(m!==0||o>0)&&p.push(_,y,A),(m!==n-1||l<Math.PI)&&p.push(y,D,A)}this.setIndex(p),this.setAttribute("position",new Ht(d,3)),this.setAttribute("normal",new Ht(g,3)),this.setAttribute("uv",new Ht(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Bs=class i extends ge{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new G,u=new G,f=new G;for(let p=0;p<=n;p++)for(let d=0;d<=s;d++){let g=d/s*r,x=p/n*Math.PI*2;u.x=(t+e*Math.cos(x))*Math.cos(g),u.y=(t+e*Math.cos(x))*Math.sin(g),u.z=e*Math.sin(x),a.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(d/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let d=1;d<=s;d++){let g=(s+1)*p+d-1,x=(s+1)*(p-1)+d-1,m=(s+1)*(p-1)+d,v=(s+1)*p+d;o.push(g,x,v),o.push(x,m,v)}this.setIndex(o),this.setAttribute("position",new Ht(a,3)),this.setAttribute("normal",new Ht(l,3)),this.setAttribute("uv",new Ht(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ae=class extends zn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ql,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ze=class extends zn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ql,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.combine=Fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Do(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function _g(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Hs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},El=class extends Hs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ph,endingEnd:Ph}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ih:r=t,a=2*e-n;break;case Lh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ih:o=t,l=2*n-e;break;case Lh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(n-e)/(s-e),g=d*d,x=g*d,m=-f*x+2*f*g-f*d,v=(1+f)*x+(-1.5-2*f)*g+(-.5+f)*d+1,_=(-1-p)*x+(1.5+p)*g+.5*d,y=p*x-p*g;for(let D=0;D!==a;++D)r[D]=m*o[h+D]+v*o[c+D]+_*o[l+D]+y*o[u+D];return r}},Sl=class extends Hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},wl=class extends Hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Nn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Do(e,this.TimeBufferType),this.values=Do(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Do(t.times,Array),values:Do(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new El(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Bo:e=this.InterpolantFactoryMethodDiscrete;break;case el:e=this.InterpolantFactoryMethodLinear;break;case Oa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bo;case this.InterpolantFactoryMethodLinear:return el;case this.InterpolantFactoryMethodSmooth:return Oa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&_g(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Oa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,p=u+n;for(let d=0;d!==n;++d){let g=e[u+d];if(g!==e[f+d]||g!==e[p+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=el;var ss=class extends Nn{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Bo;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends Nn{};Tl.prototype.ValueTypeName="color";var Al=class extends Nn{};Al.prototype.ValueTypeName="number";var Rl=class extends Hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ke.slerpFlat(r,0,o,c-a,o,c,l);return r}},sa=class extends Nn{InterpolantFactoryMethodLinear(t){return new Rl(this.times,this.values,this.getValueSize(),t)}};sa.prototype.ValueTypeName="quaternion";sa.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Nn{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Bo;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends Nn{};Cl.prototype.ValueTypeName="vector";var Pl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],d=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null}}},yg=new Pl,Il=class{constructor(t){this.manager=t!==void 0?t:yg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Il.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vs=class extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Di=class extends Vs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},mc=new Et,Fu=new G,ku=new G,Ur=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ar,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Fu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fu),ku.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ku),e.updateMatrixWorld(),mc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(mc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ll=class extends Ur{constructor(){super(new qe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Vo*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},ra=class extends Vs{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ll}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Ou=new Et,Mr=new G,xc=new G,Dl=class extends Ur{constructor(){super(new qe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new se(4,2),this._viewportCount=6,this._viewports=[new ye(2,1,1,1),new ye(0,1,1,1),new ye(3,1,1,1),new ye(1,1,1,1),new ye(3,0,1,1),new ye(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Mr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Mr),xc.copy(n.position),xc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(xc),n.updateMatrixWorld(),s.makeTranslation(-Mr.x,-Mr.y,-Mr.z),Ou.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ou)}},Nr=class extends Vs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Dl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},zl=class extends Ur{constructor(){super(new ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zi=class extends Vs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new zl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var oa=class extends ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Zl="\\[\\]\\.:\\/",Mg=new RegExp("["+Zl+"]","g"),$l="[^"+Zl+"]",bg="[^"+Zl.replace("\\.","")+"]",Eg=/((?:WC+[\/:])*)/.source.replace("WC",$l),Sg=/(WCOD+)?/.source.replace("WCOD",bg),wg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$l),Tg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$l),Ag=new RegExp("^"+Eg+Sg+wg+Tg+"$"),Rg=["material","materials","bones","map"],Ul=class{constructor(t,e,n){let s=n||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Mg,"")}static parseTrackName(t){let e=Ag.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Rg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=Ul;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var B2=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Nl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Nl);var Ui=new Ft,kt=class{constructor(){this.p=[],this.n=[],this.c=[]}tri(t,e,n,s,r){if(!r){let o=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],a=[n[0]-t[0],n[1]-t[1],n[2]-t[2]];r=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];let l=Math.hypot(...r)||1;r=[r[0]/l,r[1]/l,r[2]/l]}Ui.set(s);for(let o of[t,e,n])this.p.push(o[0],o[1],o[2]),this.n.push(r[0],r[1],r[2]),this.c.push(Ui.r,Ui.g,Ui.b)}quad(t,e,n,s,r){this.tri(t,e,n,r),this.tri(t,n,s,r)}geo(t,e,n){let s=t.index?t.toNonIndexed():t;n&&(s=(s===t?t.clone():s).applyMatrix4(n));let r=s.attributes.position,o=s.attributes.normal;Ui.set(e);for(let a=0;a<r.count;a++)this.p.push(r.getX(a),r.getY(a),r.getZ(a)),this.n.push(o.getX(a),o.getY(a),o.getZ(a)),this.c.push(Ui.r,Ui.g,Ui.b);return this}box(t,e,n,s,r,o,a,l=0,c=0){return this.geo(new Te(s,r,o),a,new Et().makeRotationFromEuler(new Ve(c,l,0,"YXZ")).setPosition(t,e,n))}rod(t,e,n,s,r=6){let o=new G(...t),a=new G(...e),l=a.clone().sub(o),c=l.length();return this.geo(new Le(n,n,c,r),s,new Et().compose(o.add(a).multiplyScalar(.5),new ke().setFromUnitVectors(new G(0,1,0),l.normalize()),new G(1,1,1)))}get empty(){return!this.p.length}build(){let t=new ge;return t.setAttribute("position",new Ht(this.p,3)),t.setAttribute("normal",new Ht(this.n,3)),t.setAttribute("color",new Ht(this.c,3)),t}};var kr=12456729,ui=14869213,fa=8226701,Or=5857380,Xs=2040356,Kl=9147030,ua=3882818,qs=7612962,Cg=4936020,l0={mass:89600,power:4e6,force:21e4,vmax:160,brake:95e3,len:16.74,bogie:4.15,wheel:.625,floor:1.66,electric:!0},Pg=new ae({color:9416878,transparent:!0,opacity:.24,roughness:.04,metalness:.35,depthWrite:!1}),cn=i=>i<=1.51?7.75:i<=1.8?7.75+(i-1.51)/.29*.25:i<=2.62?8:i<=3.9?8-(i-2.62)/1.28*.92:7.08-(i-3.9)/.13*1.08,Jl=i=>i<=3.5?1.47:1.47-(i-3.5)/.5*.33;function Ig(){let i=new ie,t=new kt,e=new kt,n=new kt,s=(S,P,z,H=[0,2.3,0])=>{let[J,$,rt]=P,tt=[$[0]-J[0],$[1]-J[1],$[2]-J[2]],N=[rt[0]-J[0],rt[1]-J[1],rt[2]-J[2]],K=[tt[1]*N[2]-tt[2]*N[1],tt[2]*N[0]-tt[0]*N[2],tt[0]*N[1]-tt[1]*N[0]];K[0]*(J[0]-H[0])+K[1]*(J[1]-H[1])+K[2]*(J[2]-H[2]*0)<0&&(P=[...P].reverse()),P.length===3?S.tri(...P,z):S.quad(...P,z)},r=S=>5.98-Math.max(0,S-1.73)*.24,o=S=>S<1.21?Or:S<1.73?ui:S<3.5?kr:Kl,a=S=>S<1.21?Or:S<2.48?ui:S>=3.42&&S<3.5?kr:fa,l=S=>S<1.21?Or:S<1.73?kr:S<2.48?ui:fa,c=[.93,1.21,1.51,1.73,1.8,2.48,2.62,2.67,2.74,3.42,3.45,3.5,3.72,3.9,4.03],h=10134946,u=S=>Math.min(1.14,Jl(S)-.27-.045),f=[6.35,6.89],p=1513754,d=S=>{let P=[0,2.3,0],[z,H,J]=S,$=[0,1,2].map(N=>H[N]-z[N]),rt=[0,1,2].map(N=>J[N]-z[N]),tt=[$[1]*rt[2]-$[2]*rt[1],$[2]*rt[0]-$[0]*rt[2],$[0]*rt[1]-$[1]*rt[0]];t.quad(...tt[0]*z[0]+tt[1]*(z[1]-P[1])+tt[2]*z[2]>0?[...S].reverse():S,h)},g=(S,P,z)=>{s(t,S,P),z&&d(S)};for(let S=1;S<c.length;S++)for(let P of[-1,1]){let z=c[S-1],H=c[S],J=Jl(z),$=Jl(Math.min(4,H)),rt=r(z),tt=r(H);s(t,[[P*J,z,-rt],[P*J,z,rt],[P*$,H,tt],[P*$,H,-tt]],o(z));for(let N of[-1,1]){s(t,[[P*J,z,N*rt],[P*J,z,N*6],[P*$,H,N*6],[P*$,H,N*tt]],a(z));let K=cn(z),mt=cn(H),yt=jt=>jt-.11,It=J-.27,Bt=$-.27,Lt=Math.max(6,K-.2),ne=Math.max(6,mt-.2),Yt=z>=2.67&&H<=3.45,re=z>=1.73,Y=(jt,Vt,Xt,Ct)=>[P*(Vt-.11*(Ct-6)/Math.max(.01,Xt-6)),jt,N*Ct];for(let[jt,Vt]of Yt?[[[6,6],[f[0],f[0]]],[[f[1],f[1]],[Lt,ne]]]:[[[6,6],[Lt,ne]]])g([Y(z,J,Lt,jt[0]),Y(z,J,Lt,Vt[0]),Y(H,$,ne,Vt[1]),Y(H,$,ne,jt[1])],z>=1.21&&z<1.73?ui:a(z),re);if(g([[P*yt(J),z,N*Lt],[P*It,z,N*K],[P*Bt,H,N*mt],[P*yt($),H,N*ne]],l(z),re),re&&d([[P*J,z,N*5.25],[P*J,z,N*6],[P*$,H,N*6],[P*$,H,N*5.25]]),z>=2.74&&H<=3.72){let jt=u(z),Vt=u(H),Xt=(Ct,pe,Ut,U,w)=>{let Q=[[P*Ct[0],z+Ut*.58,N*(K+Ut*.81)],[P*Ct[1],z+Ut*.58,N*(K+Ut*.81)],[P*pe[1],H+Ut*.58,N*(mt+Ut*.81)],[P*pe[0],H+Ut*.58,N*(mt+Ut*.81)]];return s(U,Q,w,[0,2,0]),Q};d(Xt([jt,It],[Vt,Bt],0,t,l(z))),d(Xt([0,.05],[0,.05],0,t,p)),Xt([jt-.045,jt+.012],[Vt-.045,Vt+.012],.012,t,p),Xt([.04,.09],[.04,.09],.012,t,p),Xt([.08,jt-.04],[.08,Vt-.04],.006,n,16777215)}else P>0&&g([[-It,z,N*K],[It,z,N*K],[Bt,H,N*mt],[-Bt,H,N*mt]],l(z),re)}}t.box(0,4.02,0,2.3,.03,12.1,Kl),t.quad([-1.47,.93,-7.6],[1.47,.93,-7.6],[1.47,.93,7.6],[-1.47,.93,7.6],Xs);for(let S of[-1,1]){let P=(z,H,J,$,rt,tt,N,K=0)=>t.box(-S*z,H,S*J,$,rt,tt,N,0,K*S);t.box(0,1.64,S*6.5,2.86,.05,2.6,5918790).box(0,3.96,S*6.1,2.6,.04,1.75,13224902).box(0,2.8,S*5.24,2.9,2.35,.05,10003361),P(.95,2.6,5.28,.72,1.9,.03,7172720),P(-.35,3,5.28,.5,.35,.02,15328466),P(.36,2.03,7.42,1.86,.7,.72,1935032),P(.36,2.43,7.32,1.9,.06,.78,8079927),P(.36,2.6,7.7,1.9,.38,.05,2500906,.6),P(-.95,2.02,7.5,.72,.74,.6,10857125);for(let z of[.207,.682])P(z,2.52,7.3,.03,.16,.03,2303527),P(z,2.62,7.3,.11,.045,.045,z>.5?14180378:2303527);P(1.05,2.54,7.42,.14,.18,.14,9278098),P(.45,2.47,7.22,.36,.015,.2,15657952);for(let[z,H]of[[.62,6.3],[-.75,6]])P(z,1.86,H,.1,.36,.1,5593434),P(z,2.08,H,.48,.12,.46,2902627),P(z,2.48,H-.27,.46,.66,.1,2902627,.14),P(z,2.86,H-.33,.28,.14,.08,2902627);for(let z of[-.56,.56])P(z,3.8,6.96,.78,.16,.015,2898484,-.75)}for(let S of[-1,1])s(t,[[S*1.46,.95,-2.5],[S*1.46,.95,2.5],[S*1.46,.62,1.35],[S*1.46,.62,-1.35]],Or),t.box(S*1.2,.62,0,.5,.04,2.7,Xs),t.box(S*1.473,1.21,0,.03,.03,13.2,3817282);for(let S of[-1,1])for(let P=1.79;P<3.46;P+=.093)t.box(S*1.473,P,0,.022,.026,2*r(P)-.08,kr);for(let S of[-1,1])t.box(S*1.475,3.5,0,.05,.045,13,7304568);let x=(S,P,z,H,J,$,rt)=>{t.box(S*1.487,z+J/2,P,.035,$,H+$,rt).box(S*1.487,z-J/2,P,.035,$,H+$,rt).box(S*1.487,z,P-H/2,.035,J,$,rt).box(S*1.487,z,P+H/2,.035,J,$,rt)};for(let S of[-1,1]){e.box(-1.488,2.94,S*.97,.03,.42,.84,2898753),x(-1,S*.97,2.94,.86,.44,.035,2369578),t.box(-1.482,2.94,S*4.37,.025,.5,.9,5857638);for(let P=0;P<17;P++)t.box(-1.5,2.94,S*4.37-.42+P*.0525,.022,.47,.024,10990265);x(-1,S*4.37,2.94,.92,.52,.035,9410975);for(let P of[1.45,4])e.box(1.488,3,S*P,.03,.5,1.14,2898753),x(1,S*P,3,1.16,.52,.04,2369578);for(let P of[-1,1]){t.box(P*1.487,2.13,S*4.2,.02,.58,1.46,11014166),x(P,S*4.2,2.13,1.46,.58,.018,10293269);for(let z of[-.6,.6])t.rod([P*1.49,2.38,S*4.2+z],[P*1.505,2.38,S*4.2+z],.022,8129809,8);if(S<0)for(let z=0;z<7;z++)t.box(P*1.503,1.94+z*.055,-3.75,.015,.02,.24,8129809)}}for(let S of[-1,1]){t.box(S*1.49,1.245,.05,.035,.42,1.62,ui),x(S,.05,1.245,1.64,.44,.025,3817282);for(let P of[-.6,.7])t.box(S*1.512,1.11,P,.02,.05,.12,9410975)}{let z=[1.5,3.47],H=[1.27,4.42],J=rt=>[z[0]+(H[0]-z[0])*rt,z[1]+(H[1]-z[1])*rt],$=10726318;for(let rt of[-1,1]){let tt=(N,K,mt=0)=>{let yt=J(N);return[rt*(yt[0]+mt),yt[1],K*(2.2+-.16000000000000014*N)/2.2]};s(t,[tt(0,-2.2),tt(0,2.2),tt(1,2.2),tt(1,-2.2)],1382426,[0,3.9,0]);for(let[N,K]of[[0,.2],[.88,1]])s(t,[tt(N,-2.2,.025),tt(N,2.2,.025),tt(K,2.2,.025),tt(K,-2.2,.025)],$,[0,3.9,0]);for(let N=0;N<=4;N++){let K=-2.2+N*2.2/2*.985+.02;s(t,[tt(.18,K-.05,.03),tt(.18,K+.05,.03),tt(.9,K+.05,.03),tt(.9,K-.05,.03)],$,[0,3.9,0])}for(let N=0;N<9;N++){let K=J(.24+N*.075);t.box(rt*(K[0]-.005),K[1],0,.05,.016,2*2.04,5988965,0,0)}}for(let rt of[-1,1])s(t,[[-z[0],z[1],rt*2.2],[z[0],z[1],rt*2.2],[H[0],H[1],rt*2.04],[-H[0],H[1],rt*2.04]],$,[0,3.9,0]);t.box(0,H[1]+.015,0,2*H[0]+.1,.04,2*2.04+.1,$);for(let rt=-3;rt<=3;rt++)t.box(0,H[1]+.045,rt*.6,2.3,.03,.05,8291977)}for(let S of[-1,1])for(let P of[-1,1]){let z=P*6.62,H=S*1.442;t.box(H,2.17,z,.05,1,.7,ui).box(H,3.49,z,.05,.08,.7,ui);for(let J of[-.31,.31])t.box(H,3.06,z+J,.05,.78,.08,ui);x(S,z,2.6,.72,1.88,.02,5593434);for(let J of[2.68,3.44])t.box(H+S*.01,J,z,.05,.035,.57,p);for(let J of[-.268,.268])t.box(H+S*.01,3.06,z+J,.05,.79,.035,p);n.box(H,3.06,z,.008,.76,.53,16777215),t.box(H+S*.044,3.41,z,.01,.025,.54,10133667);for(let J of[-.44,.44]){t.rod([S*1.53,1.62,z+J],[S*1.53,3.12,z+J],.017,14672608);for(let $ of[1.62,3.12])t.rod([S*1.53,$,z+J],[S*1.44,$,z+J],.013,14672608,5)}t.box(H+S*.045,1.98,z+.22,.03,.03,.12,10133667);for(let J of[1.3,1.55])t.box(S*1.462,J,z,.04,.13,.42,1316375).box(S*1.475,J-.055,z,.05,.025,.42,14266911);for(let[J,$]of[[1.04,0],[.78,.02],[.5,.04]])t.box(S*(1.4+$),J,z,.2,.03,.44,2435371).box(S*(1.5+$),J,z,.012,.045,.44,14266911);for(let J of[-.23,.23])t.box(S*1.44,.76,z+J,.03,.56,.03,2435371);t.rod([S*1.1,.62,P*7.14],[S*1.42,.62,P*7.14],.21,5988708,18).rod([S*1.42,.62,P*7.14],[S*1.45,.62,P*7.14],.15,8028548,16).rod([S*1.36,.45,P*7.14],[S*1.2,.2,P*6.95],.03,2435371,7)}for(let S of[-1,1]){let P=(H,J,$)=>{let rt=2.62+1.28*J;return[H,rt+$*.58,S*(cn(rt)+$*.81)]},z=(H,J,$,rt,tt,N,K)=>s(H,[P(J,rt,N),P($,rt,N),P($,tt,N),P(J,tt,N)],K,[0,2,0]);for(let H of[-1,1]){z(t,H*.05,H*1.13,.085,.122,.012,p),z(t,H*.05,H*(u(3.72)+.01),.832,.868,.012,p);let J=P(H*.75,.05,.05),$=P(H*.35,.55,.05);t.rod(J,$,.012,Xs),t.rod(P(H*.2,.2,.045),P(H*.48,.78,.045),.012,Xs),t.rod([H*1.12,2.5,S*8.03],[H*.35,2.5,S*8.05],.015,14672608,7)}t.box(0,3.86,S*7.36,.52,.22,.44,10198943),t.box(0,3.99,S*7.2,.5,.05,.6,fa);for(let H of[-1,1]){t.box(H*.86,1.7,S*7.93,.52,.24,.12,13225162);for(let J of[-.12,.12])t.rod([H*.86+J,1.7,S*7.97],[H*.86+J,1.7,S*8.005],.1,4869712,16)}t.box(0,1.7,S*7.93,.92,.19,.08,8129809);for(let H of[-.45,.45])t.box(H,2.42,S*8.01,.06,.1,.05,Xs);t.box(0,1.08,S*7.72,2.76,.34,.14,4936021);for(let H of[-1,1])t.rod([H*.875,1.05,S*7.75],[H*.875,1.05,S*8.28],.11,ua,14),t.box(H*.875,1.05,S*8.33,.64,.36,.05,2829872),t.box(H*.875,1.05,S*8.362,.58,.3,.012,5593435);t.box(0,1.05,S*7.95,.09,.2,.42,ua),t.rod([0,1,S*8.14],[0,.58,S*8.08],.035,ua);for(let H of[-.42,.42,-.58,.58])t.rod([H,1,S*7.8],[H*1.05,.68,S*8],.03,Xs,6),t.box(H,.98,S*7.82,.07,.07,.1,Math.abs(H)>.5?14200862:12854813);for(let H of[-1,1])t.box(H*.72,.42,S*7.86,1.3,.44,.04,Cg,-H*S*.12,S*.22),t.box(H*.72,.215,S*7.92,1.32,.05,.05,2830129,-H*S*.12);for(let H of[-.5,-.3])t.rod([H,4.14,S*6.1],[H,4.17,S*6.5],.045,12830664,10)}let m=5909020,v=(S,P,z,H,J=.055)=>{t.rod([S,z,P],[S,H,P],J*.55,m,8);for(let $=z+.04;$<H-.02;$+=.06)t.rod([S,$,P],[S,$+.025,P],J,m,10);t.rod([S,H,P],[S,H+.03,P],J*.5,10133667,8)};for(let S of[-1,1]){for(let P of[2.5,2.85,3.2,5.35,5.75])v(.62,S*P,4.03,4.36);for(let P of[2.5,3.2])v(-.62,S*P,4.03,4.32);t.rod([.62,4.4,S*2.5],[.62,4.4,S*5.75],.018,12088115).rod([.62,4.4,S*2.5],[.62,4.6,S*2.1],.018,12088115).rod([-.62,4.36,S*2.5],[-.62,4.36,S*3.2],.018,12088115).rod([-.62,4.36,S*3.2],[.62,4.4,S*3.2],.018,12088115),t.box(0,4.09,S*6.25,1.5,.12,.34,10133667);for(let P=0;P<8;P++)t.box(-.65+P*.185,4.17,S*6.25,.05,.05,.36,7304568);t.box(.95,4.06,S*3.6,.3,.06,2.4,8291977);for(let P=0;P<9;P++)t.box(.95,4.1,S*(2.5+P*.27),.3,.02,.03,6251623)}for(let S of[-1.9,0,1.9])v(.62,S,4.44,4.58,.045);t.rod([.62,4.62,-2.1],[.62,4.62,2.1],.018,12088115),t.box(-.6,4.16,-3.1,.6,.22,.6,9146515).box(-.6,4.16,3.1,.6,.22,.6,9146515);let _=(S,P,z)=>{let H=P*4.4,J=(K,mt)=>K+(mt-K)*z,$=P*5.86,rt=P*4.1,tt=J(4.52,4.98),N=J(4.62,5.5);S.rod([0,4.38,H],[0,tt,$],.05,qs,8),S.rod([-.3,4.38,H],[-.08,tt,$],.02,qs).rod([-.14,tt,$],[-.44,N-.08,rt],.024,qs).rod([.14,tt,$],[.44,N-.08,rt],.024,qs);for(let K of[-.17,.17]){S.box(0,N-.03,rt+K,1.3,.045,.05,3027251);for(let mt of[-1,1])S.rod([mt*.64,N-.03,rt+K],[mt*.9,N-.22,rt+K],.02,3027251)}return S};for(let S of[-1,1]){for(let P of[-.5,.5])for(let z of[3.75,5.3])t.rod([P,4.02,S*z],[P,4.3,S*z],.055,5909020,8);t.box(0,4.33,S*4.52,1.12,.05,1.7,qs);for(let P of[-.25,.25])t.rod([P,4.42,S*4.7],[P,4.42,S*5.3],.05,4869712,8)}_(t,-1,0);let y=_(new kt,1,0).build();y.morphAttributes.position=[_(new kt,1,1).build().attributes.position];let D=new gt(y,new ae({vertexColors:!0,roughness:.5,metalness:.15}));D.castShadow=!0,D.frustumCulled=!1,i.add(D);let A=S=>{let P=S*S*(3-2*S);D.morphTargetInfluences[0]!==P&&(D.morphTargetInfluences[0]=P)};A(1),t.box(0,.5,0,1.5,.36,1.9,3093301);for(let S of[-1,1])t.box(S*.98,.72,0,.6,.4,2.8,ua);let C=new gt(t.build(),new ae({vertexColors:!0,roughness:.42,metalness:.08})),L=new gt(e.build(),new ae({vertexColors:!0,roughness:.06,metalness:.55}));C.castShadow=C.receiveShadow=!0,i.add(C,L);let E=new gt(n.build(),Pg);E.renderOrder=4,i.add(E);let b=[],T=(S,P,z,H,J,$,rt,tt)=>{let N=document.createElement("canvas");N.width=512,N.height=Math.round(512*z/P);let K=N.getContext("2d");K.fillStyle="#ffffff",K.textAlign="center",K.textBaseline="middle";let mt=N.height*.95;do K.font=`700 ${mt}px Arial, sans-serif`,mt-=3;while(K.measureText(S).width>500);K.fillText(S,256,N.height*.54);let yt=new Se(N);yt.colorSpace=de,yt.anisotropy=8;let It=new gt(new Me(P,z),new ae({map:yt,transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2}));It.position.set(H,J,$),It.rotation.y=rt,i.add(It),b.push([It,tt])};for(let S of[-1,1]){let P=document.createElement("canvas");P.width=4096,P.height=84;let z=P.getContext("2d"),H=N=>(S<0?N+6:6-N)/12*4096,J=(N,K,mt,yt,It=600)=>{z.font=`${It} ${yt}px Arial, sans-serif`,z.fillText(N,H(K),mt)};z.fillStyle="#ffffff",z.strokeStyle="#ffffff",z.lineWidth=3,z.textAlign="center",z.textBaseline="middle";let $=S<0?1:-1;J("SK-ZSSK 91 56 6 350 001-4",$*-2.55,42,58,700),J("89,6 t",$*-4.55,26,24),J("16,74 m",$*-4.55,58,24),z.strokeRect(H($*-5.25)-76,14,152,56),J("350",$*-5.25,43,36,700),J("8,3 m",$*1.35,24,24),J("160 km/h",$*2.2,42,30,700),J("3 kV =   25 kV 50 Hz",$*3.5,42,26),J("Brzda D 104 t \xB7 P 84 t",$*5,42,24);for(let N of[-3.95,4.25])z.beginPath(),z.moveTo(H(N)-14,20),z.lineTo(H(N)+14,20),z.lineTo(H(N),44),z.fill();let rt=new Se(P);rt.colorSpace=de,rt.anisotropy=8;let tt=new gt(new Me(12,.246),new ae({map:rt,transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2}));tt.position.set(S*1.476,1.075,0),tt.rotation.y=S*Math.PI/2,i.add(tt),b.push([tt,"ram"]),T("1",.12,.17,S*1.476,1.62,-7.2+.05,S*Math.PI/2,"pas"),T("2",.12,.17,S*1.476,1.62,7.15,S*Math.PI/2,"pas")}for(let S of[-1,1])T("350 001-4",.84,.17,0,1.7,S*7.975,S>0?0:Math.PI,"hlavna");let Z=[-1,1].map(S=>{let P=new kt,z=new kt;for(let rt of[-1,1])P.rod([rt*.74,1.7,S*8.004],[rt*.74,1.7,S*8.016],.085,16774876,16).rod([rt*.98,1.7,S*8.004],[rt*.98,1.7,S*8.016],.085,16774876,16),z.rod([rt*.98,1.7,S*8.004],[rt*.98,1.7,S*8.016],.085,16722458,16);P.box(0,3.86,S*7.585,.42,.14,.01,16774876);let H=new be({vertexColors:!0}),J=new gt(P.build(),H),$=new gt(z.build(),H);return i.add(J,$),{white:J,red:$}}),W=[-1,1].map(()=>{let S=new ie,P=new kt,z=4869970;for(let tt of[-1,1]){P.box(tt*1.05,.78,0,.16,.24,4.3,z).box(tt*1.05,.56,0,.2,.3,1.1,z);for(let N of[-1.6,1.6]){P.box(tt*1.08,.625,N,.26,.34,.44,3356474).rod([tt*1.18,.625,N],[tt*1.24,.625,N],.13,10396580,14);for(let K of[-.4,.4])for(let mt=0;mt<4;mt++)P.rod([tt*1.12,.66+mt*.075,N+K],[tt*1.12,.7+mt*.075,N+K],.085,mt%2?8225670:5988451,10)}for(let N of[-.22,.22])for(let K=0;K<6;K++)P.rod([tt*1.16,.32+K*.09,N],[tt*1.16,.37+K*.09,N],.13,K%2?9080978:6712430,12);P.box(tt*1.12,.27,0,.32,.06,.8,z);for(let N of[-1,1]){P.rod([tt*1.24,.98,N*.62],[tt*1.24,.42,N*.5],.032,2830129,9).rod([tt*1.24,.72,N*.565],[tt*1.24,.4,N*.497],.045,8028548,10),P.rod([tt*1.22,.93,N*1.15],[tt*1.22,.93,N*.78],.09,3817282,12).rod([tt*1.22,.93,N*1.15],[tt*1.18,.72,N*1.28],.025,10396580,6),P.box(tt*1.1,.78,N*2.2,.2,.36,.22,3356731).rod([tt*1.06,.62,N*2.22],[tt*.86,.12,N*2.32],.022,2040356,6),P.box(tt*.86,.6,N*2.27,.1,.26,.08,5917244);let K=null;for(let mt=0;mt<=7;mt++){let yt=mt/7,It=[tt*1.27,.98-Math.sin(yt*3.14)*.3,N*(.95+yt*.95)];K&&P.rod(K,It,.016,1382168,5),K=It}}P.box(tt*1.2,.8,0,.05,.1,.34,14211798)}P.box(0,.72,0,2,.3,.8,2830129).box(0,.62,-.95,1.1,.6,.7,3356730).box(0,.62,.95,1.1,.6,.7,3356730);let H=new gt(P.build(),new ae({vertexColors:!0,roughness:.75,metalness:.2}));H.castShadow=!0,S.add(H);let J=new kt;for(let tt of[-1,1]){J.rod([tt*.69,0,0],[tt*.82,0,0],.625,9275779,36).rod([tt*.675,0,0],[tt*.69,0,0],.655,10132896,36).rod([tt*.82,0,0],[tt*.826,0,0],.61,13619661,36).rod([tt*.826,0,0],[tt*.83,0,0],.545,4933444,32).rod([tt*.83,0,0],[tt*.842,0,0],.4,6775389,28).rod([tt*.842,0,0],[tt*.846,0,0],.3,5591116,24).rod([tt*.842,0,0],[tt*.88,0,0],.16,8025455,16);for(let N=0;N<8;N++){let K=N/8*6.283;J.rod([tt*.842,Math.cos(K)*.35,Math.sin(K)*.35],[tt*.856,Math.cos(K)*.35,Math.sin(K)*.35],.024,10130830,6)}}J.rod([-.7,0,0],[.7,0,0],.1,4867393,10);let $=J.build(),rt=new ae({vertexColors:!0,roughness:.5,metalness:.45});return S.userData.wheels=[-1.6,1.6].map(tt=>{let N=new gt($,rt);return N.position.set(0,.625,tt),N.castShadow=!0,S.add(N),N}),S}),X=new ie,j=[-1,1].map(S=>{let P=new ra(16773328,0,420,.24,.6,1.1);return P.position.set(0,2.2,S*8.2),P.target.position.set(0,.2,S*60),X.add(P,P.target),P});return{body:i,head:X,bogies:W,lamps:Z,spots:j,napisy:b,zberac:A}}function Lg(){let i=new an,t=new ie;i.add(t);let e=10003361,n=8358793,s=10792362,r=10857125,o=1935032,a=2500906,l=8079927,c=1316118,h=5918790,u=l0.floor,f=new ae({vertexColors:!0,roughness:.78,metalness:.03}),p=[],d=new ie,g=(R,O,V,ot,et,M,I,F,B=.07)=>{let k=[V,ot];I.forEach(st=>k.push(st[0],st[1])),k.sort((st,ht)=>st-ht);for(let st=1;st<k.length;st++){let ht=k[st-1],dt=k[st];if(dt-ht<.005)continue;let _t=(ht+dt)/2,At=I.find(bt=>_t>bt[0]&&_t<bt[1]);At?(R.box(O,(et+At[2])/2,_t,B,At[2]-et,dt-ht,F),R.box(O,(At[3]+M)/2,_t,B,M-At[3],dt-ht,F)):R.box(O,(et+M)/2,_t,B,M-et,dt-ht,F)}},x=new ie,m=new kt,v=-5.25,_=null,y=(R,O,V,ot,et)=>{let M=new G(...R),I=new G(...O),F=I.distanceTo(M),B=new Et().lookAt(M,I,new G(1,0,0)).setPosition(M.clone().add(I).multiplyScalar(.5));m.geo(new Te(ot,V,F),et,B)},D=R=>-cn(R)+.05;y([0,2.64,D(2.64)],[0,3.84,D(3.84)],.09,.07,r);let A=[],C=(R,O,V)=>{let ot=[0,1,2].map(I=>O[1][I]-O[0][I]),et=[0,1,2].map(I=>O[2][I]-O[0][I]),M=[ot[1]*et[2]-ot[2]*et[1],ot[2]*et[0]-ot[0]*et[2],ot[0]*et[1]-ot[1]*et[0]];R.quad(...M[0]*-O[0][0]+M[2]*(-6-O[0][2])<0?[...O].reverse():O,V)},L=-7.05,E=(R,O)=>{let V=-cn(O);return[[R*1.03,O,V+.02],[R*1.05,O,V+.075],[R*1.17,O,V+.085],[R*1.35,O,Math.min(L-.02,V+.27)],[R*1.362,O,L]]};for(let R of[-1,1]){let O=[2.5,2.62,3,3.3,3.54,3.9];for(let ot=1;ot<O.length;ot++){let et=E(R,O[ot-1]),M=E(R,O[ot]);for(let I=0;I<3;I++)C(m,[et[I],et[I+1],M[I+1],M[I]],I?I===1?r:10528675:c);A.push([R,et[3],et[4],M[4],M[3]])}let V=(ot,et,M)=>[R*M,ot,-cn(ot)+et];for(let ot of[1.075,1.155])y(V(2.7,.09,ot),V(3.86,.09,ot),.018,.022,9410193);for(let ot=0;ot<6;ot++){let et=2.85+ot*.19;m.rod(V(et,.08,1.115),V(et,.096,1.115),.009,8225663,8)}y([R*.05,2.7,-cn(2.7)+.045],[R*1.06,2.7,-cn(2.7)+.045],.05,.05,c),y([R*.05,3.85,-cn(3.85)+.045],[R*1.06,3.85,-cn(3.85)+.045],.05,.05,c)}m.box(0,3.93,-6.98,2.5,.16,.3,r).box(0,2.52,-7.93,2.6,.24,.14,r).box(0,2.05,-7.9,2.6,.8,.1,r),m.box(0,3.95,-6.1,2.7,.06,1.8,13224902).box(0,u-.04,-6.55,2.85,.08,2.7,h);for(let R=0;R<9;R++)m.box(.62,u+.012,-7.35+R*.09,.9,.02,.05,7163700);for(let R of[-1,1]){let O=[-6.93,-6.31,2.66,3.46],V=R*1.352,ot=[O];g(m,R*1.4,-7.3,v,u,2.6,[],n),g(m,R*1.4,L,v,2.6,3.95,[O],e),g(m,R*1.32,-7.9,-7.28,u,2.62,[],n),g(m,V,-7,-6.24,u+.05,3.72,ot,s,.035);for(let et of[-7.03,-6.21])m.box(R*1.35,2.74,et,.05,2.14,.05,7172720);m.box(R*1.35,3.79,-6.62,.05,.05,.86,7172720);for(let et of[O[0],O[1]])m.box(R*1.345,3.06,et,.075,.835,.035,c);for(let et of[O[2],O[3]])m.box(R*1.345,et,-6.62,.075,.035,.655,c);m.box(R*1.352,3.425,-6.62,.02,.03,.59,12172731).box(R*1.33,3.425,-6.62,.035,.022,.14,14211280),m.box(V,2.62,-6.62,.09,.05,.7,5593434).box(R*1.32,2.27,-6.36,.03,.16,.06,5593434).rod([R*1.3,2.28,-6.36],[R*1.3,2.28,-6.52],.014,14211280,8),m.box(V-R*.02,1.95,-6.62,.012,.3,.56,7172720);for(let et of[-7.12,-6.1])m.rod([R*1.3,2.1,et],[R*1.3,3.3,et],.016,14736587,8).rod([R*1.3,2.1,et],[R*1.38,2.1,et],.012,14736587,6).rod([R*1.3,3.3,et],[R*1.38,3.3,et],.012,14736587,6);m.geo(new Te(.8,.2,.015),2898484,new Et().makeRotationX(.75).setPosition(R*.56,3.79,-6.98)).rod([R*.2,3.87,-6.92],[R*.92,3.87,-6.92],.01,10462115,6)}m.box(0,3.905,-6.2,.7,.04,.2,15330276);let b=2.42,T=b+.03,Z=13225423,W=15001314;m.box(.36,2.03,-7.42,1.86,.7,.72,o).box(-.2,1.9,-7.2,.06,.5,.5,1735336).box(.36,1.86,-7.05,.9,.34,.02,1184532),m.box(.36,b,-7.32,1.9,.06,.78,l).rod([-.58,b-.005,-6.925],[1.3,b-.005,-6.925],.04,6568490,12).box(-.95,2,-7.5,.72,.74,.6,r).box(-.95,2.39,-7.5,.76,.03,.64,l);let X=-.95,j=2.6,S=-7.7;m.geo(new Te(1.9,.4,.05),a,new Et().makeRotationX(X+.35).setPosition(.36,j,S)),m.geo(new Te(1.9,.02,.17),c,new Et().makeRotationX(-.42).setPosition(.36,2.728,-7.885));let P=(R,O,V,ot,et,M,I=18)=>m.rod([R,T+V,O],[R,T+ot,O],et,M,I),z=(R,O)=>P(R,O,0,.004,.009,Z,10),H=(R,O,V)=>{P(R,O,0,.0018,V,W,26),P(R,O,0,.0026,V-.004,1513754,26)},J=(R,O,V,ot=1,et=!1)=>{H(R,O,.052*ot),P(R,O,.002,.026,.032*ot,921360),et&&(P(R,O,.026,.034,.029*ot,2106149),P(R,O,.034,.038,.024*ot,11449268)),m.box(R,T+.036,O,.019*ot,.034,.068*ot,et?14080472:723981,V).box(R+Math.sin(V)*-.022*ot,T+.054,O-Math.cos(V)*.022*ot,.004,.002,.02*ot,15921902,V)},$=[],rt={},tt=(R,O,V,ot,et)=>$.push({id:R,p:[O,V,ot],r:et}),N=(R,O,V,ot=.045)=>tt(R,O,T+.025,V,ot),K=(R,O,V,ot,et)=>{H(O,V,.052*ot);for(let B=0;B<5;B++){let k=-1.1+B*.55;m.box(O+Math.sin(k)*.045*ot,T+.003,V-Math.cos(k)*.045*ot,.002,.002,.006,W,-k)}let M=new kt,I=(B,k,st,ht)=>M.rod([0,B,0],[0,k,0],st*ot,ht,20);et?(I(.002,.03,.037,1052946),I(.03,.036,.034,2500907),M.box(0,.038,0,.017*ot,.006,.062*ot,14080472)):(I(.002,.012,.036,1513754),I(.012,.03,.03,723981),M.box(0,.034,0,.026*ot,.03,.074*ot,921360).box(0,.05,-.024*ot,.004,.002,.022*ot,15921902));let F=new gt(M.build(),f);return F.position.set(O,T,V),F.name=R,rt[R]=[F],N(R,O,V,.05*ot),F},mt=[];[["svetla",-.308],["stierace",-.219],["kabina",-.128],["kurenie",-.038]].forEach(([R,O])=>mt.push(K(R,O,-7.518,.82,!0))),[["zberac",-.414,-7.37],["kompresor",-.134,-7.366],["vlakkur",-.318,-7.215],["ventil",-.231,-7.215],["vlaksv",-.134,-7.212],["vetranie",-.042,-7.213],["sklo",.05,-7.217],["radenie",.051,-7.069]].forEach(([R,O,V])=>mt.push(K(R,O,V,.86,!1))),H(-.324,-7.356,.046),P(-.324,-7.356,0,.012,.014,Z,14),m.box(-.324,T+.013,-7.356,.003,.004,.018,1118481,.5).box(-.49,T+.004,-7.44,.085,.006,.045,14918202,.25).box(-.436,T+.004,-7.43,.03,.004,.006,Z,.3),N("kluc",-.324,-7.356,.04),m.box(.05,T+.001,-7.37,.095,.002,.085,1052946),P(.05,-7.37,0,.03,.02,11449268),P(.05,-7.37,.03,.045,.04,13904430,26),P(.05,-7.37,.045,.05,.034,14694458,26),N("hribik",.05,-7.37,.05),[["piesok","ostrek",-.395],["zrkadla","nohy",-.232],["repro","budik",-.068]].forEach(([R,O,V])=>{m.box(V,T+8e-4,-7.072,.13,.002,.088,W).box(V,T+.0014,-7.072,.125,.002,.083,1316375);for(let[et,M]of[[R,-.032],[O,.032]]){m.box(V+M,T+.003,-7.072-.033,.04,.001,.007,12172472),P(V+M,-7.072+.008,.002,.01,.025,12172733,20),P(V+M,-7.072+.008,.01,.022,.019,10133408,20);let I=new kt;I.rod([0,.02,0],[0,.03,0],.016,1052946,16).box(0,.036,0,.011,.018,.04,723981);let F=new gt(I.build(),f);F.position.set(V+M,T,-7.072+.008),F.name=et,rt[et]=[F],mt.push(F),N(et,V+M,-7.072,.03)}});for(let[R,O]of[[-.555,-7.5],[.09,-7.53],[-.555,-6.985],[.09,-6.985],[.13,-7.55],[.78,-7.55],[.78,-6.985],[.13,-6.985],[1.27,-7]])z(R,O);for(let R of[.11,.8])m.box(R,T+.001,-7.27,.004,.003,.66,9278100);for(let[R,O]of[[.207,-7.305],[.682,-7.296]]){m.geo(new Le(.088,.088,.078,30,1,!1,0,Math.PI),1711133,new Et().makeRotationZ(Math.PI/2).setPosition(R,T-.034,O));for(let V of[-.041,.041])m.geo(new Le(.0895,.0895,.004,30,1,!1,0,Math.PI),9212048,new Et().makeRotationZ(Math.PI/2).setPosition(R+V,T-.034,O));m.box(R,T+.0545,O,.012,.002,.06,329222);for(let V=0;V<9;V++){let ot=-.95+V*.2375;for(let et of[-1,1])m.box(R+et*.024,T-.034+Math.cos(ot)*.0885,O+Math.sin(ot)*.0885,V%2?.01:.018,.002,.004,W,0,ot)}}m.rod([.25,T+.034,-7.082],[.735,T+.034,-7.09],.0145,11897926,14);for(let[R,O,V]of[["bdel1",.238,-7.08],["bdel2",.745,-7.09]])m.box(O,T+.001,V,.085,.003,.075,10335430),P(O,V,0,.02,.024,11186354),P(O,V,.02,.048,.015,2237477),P(O,V,.045,.062,.031,789774,24),tt("bdel",O,T+.045,V,.045);for(let[R,O]of[[0,.27],[.6,.83]]){m.rod([R+.05,b+.01,-6.868],[O-.05,b+.01,-6.868],.019,7103586,14);for(let[V,ot]of[[R,R+.055],[O,O-.055]])m.rod([V,b-.015,-6.92],[ot,b+.01,-6.868],.02,9126696,12)}m.box(.9,T+6e-4,-7.2,.23,.0012,.5,1645340).box(.9,T+.012,-7.34,.17,.024,.13,10397084);for(let R=0;R<9;R++)m.box(.9,T+.0245,-7.385+R*.011,.14,.001,.004,3817274);{let R=document.createElement("canvas");R.width=1024,R.height=560;let O=R.getContext("2d");O.fillStyle="#eeebe0",O.fillRect(0,0,1024,560),O.fillStyle="#d3cfc2",O.fillRect(500,0,24,560),O.fillStyle="#26282a";let V=["\u017Dilina","Vr\xFAtky","Turany","Kra\u013Eovany","\u013Duboch\u0148a","Ru\u017Eomberok","Liptovsk\xE1 Tepl\xE1","Liptovsk\xFD Mikul\xE1\u0161","Kr\xE1\u013Eova Lehota","\u0160trba","\u0160tart","Poprad-Tatry"];for(let M of[24,548]){O.font="700 24px Arial",O.fillText(M<100?"\u017Dilina \u2013 Poprad-Tatry":"Poprad-Tatry \u2013 \u017Dilina",M,40),O.font="500 20px Arial";let I=V.filter(F=>F!=="\u0160tart");M>100&&I.reverse(),I.forEach((F,B)=>{let k=84+B*40;O.fillText(F,M,k),O.fillText(String(6+(B/6|0)).padStart(2,"0")+":"+String(8+B*9%50).padStart(2,"0"),M+290,k),O.fillText("140",M+385,k),O.fillStyle="#b5b1a4",O.fillRect(M,k+11,440,1.5),O.fillStyle="#26282a"})}let ot=new Se(R);ot.colorSpace=de,ot.anisotropy=8;let et=new gt(new Me(.35,.192),new ae({map:ot,roughness:.9}));et.rotation.x=-Math.PI/2+.12,et.position.set(.445,T+.027,-7.225),x.add(et),m.box(.445,T+.012,-7.225,.36,.02,.2,9144960,0,.12).box(.445,T+.012,-7.112,.38,.022,.012,11120558);for(let M=0;M<4;M++)m.rod([.445,T+.03,-7.29+M*.042],[.445,T+.042,-7.29+M*.042],.006,12173248,6)}m.box(.915,T+8e-4,-7.09,.2,.002,.066,W).box(.915,T+.0014,-7.09,.196,.002,.062,1316375).box(.952,T+8e-4,-6.99,.135,.002,.062,W).box(.952,T+.0014,-6.99,.131,.002,.058,1316375);for(let[R,O,V]of[["hukacka",.851,-7.09],["vysiel",.915,-7.09],["mapa",.979,-7.09],["pohlad",.92,-6.99],["vstat",.985,-6.99]])P(O,V,.002,.012,.024,11844026,22),P(O,V,.012,.016,.018,3817281,20),P(O,V,.016,.018,.013,R==="hukacka"?3826372:3122810,18),N(R,O,V,.03);m.geo(new Le(.05,.1,.15,20),9278098,new Et().makeTranslation(1.05,T+.075,-7.42)),P(1.05,-7.42,0,.02,.115,7764859,24),m.rod([1.05,T+.06,-7.42],[1.26,T+.03,-7.46],.022,7172722,10),P(1.17,-7.05,0,.004,.082,W,28),P(1.17,-7.05,0,.012,.079,1908769,28),P(1.17,-7.05,.01,.07,.036,1711133),P(1.17,-7.05,.07,.078,.022,3817024),m.rod([1.19,T+.06,-7.05],[1.1,T+.066,-7.03],.022,9409685,14).rod([1.1,T+.066,-7.03],[1.075,T+.068,-7.025],.024,11747370,14),tt("pbrzda",1.15,T+.05,-7.045,.085),m.box(-.8,2.425,-7.33,.2,.05,.34,1052946).box(-.8,2.475,-7.33,.06,.035,.3,1513498);for(let R of[-7.46,-7.2])m.box(-.8,2.462,R,.075,.05,.075,1513498);{let R=null;for(let O=0;O<=70;O++){let V=O/70,ot=V*75,et=[-.74+V*.12+Math.cos(ot)*.012,2.44-Math.sin(V*3.14)*.05+Math.sin(ot)*.012,-7.17+V*.2];R&&m.rod(R,et,.0035,789774,4),R=et}}m.box(-1.05,2.415,-7.38,.24,.01,.32,15723227),tt("telefon",-.8,2.47,-7.33,.13),m.geo(new Te(.34,.05,.3),c,new Et().makeRotationX(.35).setPosition(.62,u+.1,-7.3)),m.box(0,2.655,-7.9,2.3,.02,.03,11901530);let yt=m,It=new kt;It.rod([.62,u,-6.3],[.62,u+.34,-6.3],.05,5593434,12).box(.62,u+.02,-6.3,.42,.04,.42,3817024).box(.62,u+.42,-6.3,.48,.12,.46,2902627).box(.62,u+.82,-6.3+.27,.46,.66,.1,2902627,0,.14).box(.62,u+1.2,-6.3+.33,.28,.14,.08,2902627);for(let R of[-1,1])m.rod([R*1,2.68,-7.94],[R*.42,2.78,-7.88],.006,c);x.add(new gt(yt.build(),f),new gt(It.build(),f));let Bt=1.5,Lt=document.createElement("canvas");Lt.width=1536*Bt,Lt.height=324*Bt;let ne=new Se(Lt);ne.colorSpace=de,ne.anisotropy=8;let Yt=new gt(new Me(1.88,.3966),new be({map:ne,toneMapped:!1}));Yt.rotation.x=X+.35,Yt.position.set(.36,j+.0146,S+.0212),x.add(Yt);{let R=X+.35,O=Math.sin(R),V=Math.cos(R),ot=new kt,et=(B,k,st=0)=>{let ht=(B/1536-.5)*1.88,dt=(.5-k/324)*.3966;return[.36+ht,j+.0146+dt*V-st*O,S+.0212+dt*O+st*V]},M=(B,k,st,ht,dt,_t,At=20)=>ot.rod(et(B,k,st),et(B,k,ht),dt,_t,At),I=(B,k,st,ht,dt,_t)=>{let At=et(B,k,dt/2);ot.geo(new Te(st/1536*1.88,ht/324*.3966,dt),_t,new Et().makeRotationX(R).setPosition(...At))};for(let B of[20,452]){ot.rod(et(B,26,.028),et(B,206,.028),.008,1382426,10);for(let k of[26,206])M(B,k,0,.03,.009,789774,10)}M(96,262,0,.004,.03,3817024,26),M(96,262,.004,.026,.024,1382170,26),M(96,262,.026,.029,.018,2830129,22);for(let[B,k,st,ht]of[[884,40,288,12],[884,272,288,12],[746,156,12,244],[1022,156,12,244]])I(B,k,st,ht,.02,1777184);I(1066,236,40,62,.045,2106149),I(1066,214,34,12,.055,3817282);{let B=null;for(let k=0;k<=12;k++){let st=k/12,ht=et(1074+Math.sin(st*3.1)*26,262+st*46,.02+Math.sin(st*3.14)*.03);B&&ot.rod(B,ht,.0032,789774,5),B=ht}}M(1332,226,0,.003,.026,5074842,24),M(1332,226,.003,.024,.019,1842988,22),M(1458,46,0,.006,.024,11120045,24),M(1458,46,.006,.01,.019,1711133,22),M(1478,226,0,.022,.022,1118739,22);let F=(B,k,st,ht)=>tt(B,...et(k,st,.01),ht*1.88/1536);F("vysiel",232,112,120),F("osvetl",96,262,34),F("bat",291,266,34),F("vzdm",361,266,34),F("trolej",546,88,58),F("prud1",670,88,58),F("trolej2",546,242,58),F("prud2",670,242,58),F("rychlo",884,156,118),F("mikro",1066,236,40),F("lzb",1066,96,42),F("valec",1196,88,58),F("vzduch",1328,78,58),F("km",1202,240,46),F("jas",1332,226,26),F("kontrola",1458,46,26),F("hvzap",1440,118,26),F("hvvyp",1498,112,26),F("voltm",1478,226,30),x.add(new gt(ot.build(),f))}{let R=document.createElement("canvas");R.width=R.height=32;let O=R.getContext("2d");O.fillStyle="#fff",O.fillRect(0,0,32,32),O.fillStyle="#39403f",O.beginPath(),O.arc(16,16,5.5,0,7),O.fill();for(let bt of[-1,1])for(let[pt,qt,Jt,he]of[[-6.05,-5.32,1.75,3.9]]){let Gt=new Se(R);Gt.wrapS=Gt.wrapT=_n,Gt.repeat.set((qt-pt)/.03,(he-Jt)/.03),Gt.colorSpace=de,Gt.anisotropy=8;let $t=new gt(new Me(qt-pt,he-Jt),new ae({map:Gt,color:e,roughness:.7}));$t.rotation.y=-bt*Math.PI/2,$t.position.set(bt*1.362,(Jt+he)/2,(pt+qt)/2),x.add($t)}let V=[],ot=[];for(let[bt,...pt]of A){let qt=[pt[1][0]-pt[0][0],0,pt[1][2]-pt[0][2]],Jt=[pt[2][0]-pt[0][0],pt[2][1]-pt[0][1],0],Gt=(qt[1]*Jt[2]-qt[2]*Jt[1])*-bt<0?[pt[0],pt[2],pt[1],pt[0],pt[3],pt[2]]:[pt[0],pt[1],pt[2],pt[0],pt[2],pt[3]];for(let $t of Gt)V.push(...$t),ot.push($t[2]/.03,$t[1]/.03)}let et=new Se(R);et.wrapS=et.wrapT=_n,et.colorSpace=de,et.anisotropy=8;let M=new ge;M.setAttribute("position",new Ht(V,3)),M.setAttribute("uv",new Ht(ot,2)),M.computeVertexNormals(),x.add(new gt(M,new ae({map:et,color:e,roughness:.7})));let I=document.createElement("canvas");I.width=I.height=256;let F=I.getContext("2d");F.fillStyle="rgba(190,222,216,.1)",F.fillRect(0,0,256,256);for(let[bt,pt,qt]of[[10,60,.26],[88,16,.2],[165,70,.15]]){let Jt=F.createLinearGradient(bt,0,bt+pt,pt*.35);Jt.addColorStop(0,"rgba(255,255,255,0)"),Jt.addColorStop(.5,`rgba(255,255,255,${qt})`),Jt.addColorStop(1,"rgba(255,255,255,0)"),F.fillStyle=Jt,F.beginPath(),F.moveTo(bt+60,0),F.lineTo(bt+pt+60,0),F.lineTo(bt+pt,256),F.lineTo(bt,256),F.fill()}let B=new Se(I);B.colorSpace=de,_=new be({map:B,transparent:!0,depthWrite:!1,side:Pe});let k=new ge,st=[],ht=[],dt=[],_t=bt=>{let pt=st.length/3;bt.forEach(qt=>st.push(...qt)),ht.push(0,0,1,0,1,1,0,1),dt.push(pt,pt+1,pt+2,pt,pt+2,pt+3)};for(let bt of[-1,1])_t([[bt*.04,2.68,-cn(2.68)+.03],[bt*1.06,2.68,-cn(2.68)+.03],[bt*1.06,3.87,-cn(3.87)+.03],[bt*.04,3.87,-cn(3.87)+.03]]),_t([[bt*1.352,2.66,-6.93],[bt*1.352,2.66,-6.31],[bt*1.352,3.425,-6.31],[bt*1.352,3.425,-6.93]]);k.setAttribute("position",new Ht(st,3)),k.setAttribute("uv",new Ht(ht,2)),k.setIndex(dt);let At=new gt(k,_);At.renderOrder=5,x.add(At)}let re=(R,O,V,ot,et=2303527)=>{let M=new ie,I=new kt;return ot?I.rod([0,0,0],[0,V*.55,0],.011,2895664,12).rod([0,V*.5,0],[0,V,0],.0145,4145988,14).rod([-.05,V+.008,0],[.04,V+.014,0],.0235,et,18).geo(new Un(.0235,14,10),et,new Et().makeTranslation(-.05,V+.008,0)).geo(new Un(.0235,14,10),et,new Et().makeTranslation(.04,V+.014,0)):I.rod([0,0,0],[0,V*.62,0],.024,8225411,14).rod([0,V*.6,0],[.1,V*.86,.03],.021,c,12).geo(new Un(.026,12,10),12858154,new Et().makeTranslation(0,V*.66,0)),M.add(new gt(I.build(),f)),M.position.set(R,b+.05,O),M.userData.len=V,M};x.add(...mt),x.add(re(.207,-7.305,.185,!0),re(.682,-7.296,.185,!0,14180378),re(1.05,-7.42,.24,!1));let Y=x.clone();Y.rotation.y=Math.PI,d.add(x,Y);for(let R of[x,Y]){let O=R.children.length;p.push({rev:R.children[O-3],power:R.children[O-2],brake:R.children[O-1]})}for(let R in rt)rt[R].push(Y.getObjectByName(R));[x,Y].forEach((R,O)=>{let V=O?-1:1,ot=new kt,et=(I,F,B,k,st,ht,dt)=>ot.box(I*V,F,B,k,st,ht,dt),M=(I,F,B,k,st,ht)=>ot.rod([I*V,F,k],[I*V,B,k],st,ht,12);et(-.41,2.8,v,1.98,2.3,.07,e),et(.96,3.76,v,.76,.4,.07,e),et(1.36,2.8,v,.09,2.3,.07,e);for(let I of[.59,1.32])et(I,2.6,v,.05,1.92,.12,7172720);et(.955,3.57,v,.78,.05,.12,7172720),et(-1,2.3,v+.1,.5,1.3,.14,11449256),et(-.77,2.35,v+.18,.02,.14,.02,5593434);for(let I=0;I<6;I++)et(-1,1.85+I*.05,v+.172,.34,.015,.01,7172720);M(.35,1.9,2.4,v+.13,.07,12854813),M(.35,2.4,2.47,v+.13,.025,2236962),et(-.35,3,v+.05,.5,.35,.02,15328466),ot.rod([-.1*V,3.45,v+.04],[-.1*V,3.45,v+.075],.15,3356730,24).rod([-.1*V,3.45,v+.07],[-.1*V,3.45,v+.08],.13,15921382,24),et(-.1,3.495,v+.085,.012,.09,.006,c),et(-.065,3.45,v+.085,.07,.012,.006,c),O||ot.rod([-.75,u,-6],[-.75,u+.34,-6],.05,5593434,12).box(-.75,u+.02,-6,.42,.04,.42,3817024).box(-.75,u+.42,-6,.48,.12,.46,2902627).box(-.75,u+.82,-6+.27,.46,.66,.1,2902627,0,.14).box(-.75,u+1.2,-6+.33,.28,.14,.08,2902627),R.add(new gt(ot.build(),f))});let jt=new kt,Vt=[];jt.box(.96,u-.04,0,.8,.08,10.6,5593434);for(let R=-5.1;R<5.1;R+=.2)jt.box(.96,u+.004,R,.74,.012,.03,7633274);g(jt,1.4,-5.3,5.3,u,3.5,[[-4.59,-3.41,2.73,3.27],[-2.04,-.86,2.73,3.27],[.86,2.04,2.73,3.27],[3.41,4.59,2.73,3.27]],12040882),jt.geo(new Te(.62,.05,10.6),10988196,new Et().makeRotationZ(-.95).setPosition(1.26,3.72,0)).box(-.42,u-.05,0,2,.08,10.6,4869968).box(1.38,u-.05,0,.12,.08,10.6,4869968).box(.75,3.93,0,.8,.05,10.6,10988196).box(-.4,3.95,0,1.9,.05,10.6,9277836).box(-1.4,2.8,0,.06,2.4,10.6,8027770);let Xt=9412748,Ct=.58;for(let R of[-1,1]){jt.rod([-.45,2.7,R*4],[.5,2.7,R*4],.72,Xt,28).rod([.5,2.7,R*4],[.56,2.7,R*4],.5,4870736,28).box(-.45,u+.18,R*4,1.9,.36,1.6,6055010).rod([Ct-.05,2.7,R*4],[Ct,2.7,R*4],.14,13222474,16);for(let O=0;O<6;O++){let V=O/6*6.283;jt.rod([.56,2.7+Math.cos(V)*.14,R*4+Math.sin(V)*.14],[.56,2.7+Math.cos(V)*.49,R*4+Math.sin(V)*.49],.03,7963006,6)}}jt.box(-.4,2.65,-2.72,1.9,1.95,.7,10725276).box(Ct-.02,2.7,-2.72,.03,1.6,.56,9343880).box(Ct+.005,2.7,-2.52,.03,.14,.03,2829871).box(Ct+.01,3.3,-2.72,.01,.12,.3,15911466);for(let R=0;R<4;R++)for(let O=0;O<9;O++){let V=u+.35+R*.42,ot=-1.95+O*.42;jt.box(-.1,V,ot,.5,.26,.22,5913124).box(.2,V+.02,ot,.12,.18,.16,3093301).box(.24,V+.15,ot,.05,.03,.3,12088115)}for(let R=0;R<4;R++)jt.rod([.34,u+.2+R*.42,-2.1],[.34,u+.2+R*.42,1.8],.018,12088115,6);{let R=new Et().makeRotationZ(.42).setPosition(-.3,3.72,-.1);jt.geo(new Te(1.7,.05,4.2),10133658,R)}jt.rod([-.3,2.35,2.35],[-.3,2.35,2.95],.3,4876876,18).rod([.15,u+.5,2.3],[.15,u+.5,3],.2,4876876,18).box(-.2,u+.12,2.65,1.3,.24,.8,4869712);for(let[R,O]of[[.3,2.9],[.42,3.05],[.36,3.2]])jt.rod([R,O,2.2],[R,O,5.1],.022,R>.4?12854813:10133664,8);for(let R of[3.42,3.5])jt.rod([1.33,R,-5.1],[1.33,R,5.1],.02,7370357,8);for(let R of[-4.9,-2.3,2.1,4.9])jt.box(Ct,2.8,R,.05,2.2,.05,6120289);let pe=new kt;for(let R of[-3.6,0,3.6])pe.box(1,3.88,R,.12,.04,.7,16774360);d.add(new gt(jt.build(),f),new gt(pe.build(),new be({vertexColors:!0})));let Ut=document.createElement("canvas");Ut.width=Ut.height=64;let U=Ut.getContext("2d");U.strokeStyle="#6f7674",U.lineWidth=5,U.beginPath(),U.moveTo(0,0),U.lineTo(64,64),U.moveTo(64,0),U.lineTo(0,64),U.stroke();let w=new Se(Ut);w.wrapS=w.wrapT=_n,w.repeat.set(62,32),w.colorSpace=de;let Q=new gt(new Me(4.4,2.2),new ae({map:w,alphaTest:.4,side:Pe,roughness:.6}));Q.rotation.y=Math.PI/2,Q.position.set(Ct,2.78,-.1),d.add(Q);let ut=document.createElement("canvas");ut.width=256,ut.height=128;let ft=ut.getContext("2d");ft.fillStyle="#f2ca2a",ft.fillRect(0,0,256,128),ft.fillStyle="#151515",ft.font="700 30px Arial",ft.textAlign="center",ft.fillText("VYSOK\xC9 NAP\xC4TIE",128,54),ft.font="700 22px Arial",ft.fillText("3 000 V / 25 000 V",128,94);let lt=new Se(ut);lt.colorSpace=de;let Ot=new gt(new Me(.5,.25),new ae({map:lt}));Ot.rotation.y=Math.PI/2,Ot.position.set(Ct+.012,3.05,.5),d.add(Ot);let St=document.createElement("canvas");St.width=512,St.height=160;let wt=St.getContext("2d");wt.fillStyle="#1f7a45",wt.fillRect(0,0,512,160),wt.strokeStyle="#ffffff",wt.lineWidth=8,wt.strokeRect(10,10,492,140),wt.fillStyle="#ffffff",wt.font="700 62px Arial",wt.textAlign="center",wt.textBaseline="middle",wt.fillText("DO VLAKU \u25B2",256,84);let le=new Se(St);le.colorSpace=de;let vt=new gt(new Me(.72,.225),new be({map:le}));vt.rotation.y=Math.PI,vt.position.set(.35,3.62,6.75),d.add(vt);let Pt=vt.clone();Pt.position.set(.96,3.74,5.2),Pt.scale.setScalar(.8),d.add(Pt),t.add(d);let Wt=new Di(16777215,9406330,1.1),Zt=new zi(16777215,1),Dt=[-6.3,-2.4,2.4,6.3].map(R=>{let O=new Nr(16769720,0,5.5,1.3);return O.position.set(Math.abs(R)>5?0:.95,3.75,R),i.add(O),O});i.add(Wt,Zt);let oe=new Nr(16758888,0,1.1,1.2);i.add(oe);let ct=Lt.getContext("2d"),ce=1,q=0,Tt="",it=(R,O,V=0)=>{let ot=parseInt(R.slice(1),16),et=ot>>16,M=ot>>8&255,I=ot&255;return`rgb(${Math.min(255,et*(O+V))|0},${Math.min(255,M*(O+V*.8))|0},${Math.min(255,I*(O+V*.5))|0})`},nt=R=>it(R,ce),Mt=R=>it(R,ce,q*.62),xt=(R,O,V,ot,et,M="left",I=700)=>{ct.font=`${I} ${ot}px Arial`,ct.fillStyle=et,ct.textAlign=M,ct.fillText(R,O,V)},zt=(R,O,V,ot,et,M=6)=>{ct.fillStyle=et,ct.beginPath(),ct.roundRect(R,O,V,ot,M),ct.fill()},Qt=(R,O,V,ot)=>{ct.fillStyle=ot,ct.beginPath(),ct.arc(R,O,V,0,7),ct.fill()},fe=(R,O,V,ot,et,M)=>{ct.strokeStyle=M,ct.lineWidth=et,ct.beginPath(),ct.moveTo(R,O),ct.lineTo(V,ot),ct.stroke()},me=(R,O,V)=>{if(q<.02)return;let ot=ct.createRadialGradient(R,O,V*.5,R,O,V*1.5);ot.addColorStop(0,`rgba(255,190,110,${.26*q})`),ot.addColorStop(1,"rgba(255,170,90,0)"),ct.fillStyle=ot,ct.fillRect(R-V*1.5,O-V*1.5,V*3,V*3)},en=(R,O,V)=>{if(q<.02)return;let ot=ct.createRadialGradient(R,O-V*.5,V*.2,R,O,V*1.35);ot.addColorStop(0,"rgba(0,0,0,0)"),ot.addColorStop(1,`rgba(20,8,0,${.5*q})`),ct.fillStyle=ot,ct.fillRect(R-V,O-V,V*2,V*2)},Sn=(R,O,V,ot,et,M,I)=>{me(R+V/2,O+V/2,V*.7),zt(R-5,O-5,V+10,V+10,nt("#0a0b0b"),3),zt(R,O,V,V,Mt("#f1efe4"),2);let F=R+V*.46,B=O+V*.58,k=dt=>(-215+200*dt)*Math.PI/180,st=Mt("#23251f");ct.save(),ct.beginPath(),ct.rect(R,O,V,V),ct.clip(),ct.strokeStyle=Mt("#4d8a55"),ct.lineWidth=2,ct.beginPath(),ct.arc(F,B,V*.46,k(.28),k(.75)),ct.stroke();for(let dt=0;dt<=20;dt++){let _t=k(dt/20),At=V*.44,bt=dt%5?V*.39:V*.34;fe(F+Math.cos(_t)*At,B+Math.sin(_t)*At,F+Math.cos(_t)*bt,B+Math.sin(_t)*bt,dt%5?1.2:2.4,st),dt%5||xt(String(Math.round(et*dt/20*10)/10),F+Math.cos(_t)*V*.25,B+Math.sin(_t)*V*.25,10,st,"center",600)}xt(M,F+V*.28,B+V*.28,15,st,"center"),xt(I,R+V*.12,O+V*.92,7,st,"left",500);let ht=k(Math.min(1.02,Math.max(0,ot/et)));fe(F-Math.cos(ht)*V*.1,B-Math.sin(ht)*V*.1,F+Math.cos(ht)*V*.42,B+Math.sin(ht)*V*.42,2.6,Mt("#141514")),Qt(F,B,6.5,Mt("#202220")),Qt(F,B,2.5,Mt("#8a8c84")),ct.restore(),en(R+V/2,O+V/2,V/2)},ar=(R,O,V)=>{me(R+29,O+30,34),zt(R-2,O-2,62,74,nt("#8c9091"),3),zt(R,O,58,44,Mt("#efede3"),2),zt(R,O+44,58,26,Mt("#b9bcb9"),2);let ot=B=>(-150+120*B)*Math.PI/180,et=R+29,M=O+42,I=Mt("#222222");ct.save(),ct.beginPath(),ct.rect(R,O,58,44),ct.clip();for(let B=0;B<=10;B++){let k=ot(B/10);fe(et+Math.cos(k)*31,M+Math.sin(k)*31,et+Math.cos(k)*(B%5?26:22),M+Math.sin(k)*(B%5?26:22),B%5?1:2,I)}let F=ot(V);fe(et,M,et+Math.cos(F)*28,M+Math.sin(F)*28,2,I),ct.restore(),Qt(et,O+56,5,nt("#111111"))},cr=(R,O,V,ot,et)=>{me(R,O,V),Qt(R,O,V+6,nt("#1b1d1e")),Qt(R,O,V+3,nt("#8a8f90")),Qt(R,O,V,Mt("#f0eee3"));let M=F=>(-225+270*Math.min(1,Math.max(0,F/et)))*Math.PI/180,I=Mt("#202020");for(let F=0;F<=et*5;F++){let B=M(F/5),k=F%10?F%5?.88:.83:.76;fe(R+Math.cos(B)*V*.95,O+Math.sin(B)*V*.95,R+Math.cos(B)*V*k,O+Math.sin(B)*V*k,F%5?.9:2,I),F%10||xt(String(F/5),R+Math.cos(B)*V*.58,O+Math.sin(B)*V*.58,13,I,"center")}xt("bar",R,O+V*.62,11,I,"center"),ot.forEach((F,B)=>{let k=M(F);fe(R-Math.cos(k)*V*.2,O-Math.sin(k)*V*.2,R+Math.cos(k)*V*.86,O+Math.sin(k)*V*.86,3,Mt(B?"#b02818":"#111111"))}),Qt(R,O,5,I),en(R,O,V)},Xn=(R,O)=>{Qt(R,O,4.5,nt("#a09a90")),fe(R-3,O-2,R+3,O+2,1.5,nt("#2b2d2e"))},_i=(R,O,V,ot)=>{zt(O-ot/2,V-8,ot,16,nt("#101112"),2),ct.strokeStyle=nt("#9ea3a3"),ct.lineWidth=1,ct.strokeRect(O-ot/2,V-8,ot,16),xt(R,O,V+1,9,Mt("#e8e8e0"),"center",600)},no=(R,O,V,ot,et)=>{let M=.55+.45*ce,I=Gt=>it(Gt,M),F=I("#dfe6ea"),B=I("#8fa3b0"),k=I("#e8c53a"),st=I("#e8402c"),ht=Math.max(0,et.lim||0);zt(R,O,V,ot,I("#06203c"),2),ct.strokeStyle=I("#1d4468"),ct.lineWidth=1.5;for(let Gt of[44,196])fe(R+Gt,O,R+Gt,O+164,1.2,I("#1d4468"));fe(R,O+164,R+V,O+164,1.2,I("#1d4468")),fe(R,O+24,R+44,O+24,1.2,I("#1d4468"));let dt=R+120,_t=O+86,At=70,bt=Gt=>(-234+288*Math.min(1,Math.max(0,Gt/180)))*Math.PI/180;ct.lineCap="butt",ct.lineWidth=6,ct.strokeStyle=I("#6f8391"),ct.beginPath(),ct.arc(dt,_t,At+5,bt(0),bt(ht)),ct.stroke(),et.v>ht+1&&(ct.strokeStyle=et.over?st:I("#f08a24"),ct.lineWidth=9,ct.beginPath(),ct.arc(dt,_t,At+5,bt(ht),bt(et.v)),ct.stroke());{let Gt=bt(ht);fe(dt+Math.cos(Gt)*(At-8),_t+Math.sin(Gt)*(At-8),dt+Math.cos(Gt)*(At+9),_t+Math.sin(Gt)*(At+9),5,F)}for(let Gt=0;Gt<=180;Gt+=5){let $t=bt(Gt),Nt=Gt%20===0;fe(dt+Math.cos($t)*At,_t+Math.sin($t)*At,dt+Math.cos($t)*(At-(Nt?11:Gt%10?4:7)),_t+Math.sin($t)*(At-(Nt?11:Gt%10?4:7)),Nt?2.2:1,F),Nt&&xt(String(Gt),dt+Math.cos($t)*(At-21),_t+Math.sin($t)*(At-21),11,F,"center",600)}let pt=et.over?st:et.v>ht+1?I("#f08a24"):F,qt=bt(et.v);fe(dt,_t,dt+Math.cos(qt)*36,_t+Math.sin(qt)*36,8,pt),fe(dt+Math.cos(qt)*34,_t+Math.sin(qt)*34,dt+Math.cos(qt)*(At-7),_t+Math.sin(qt)*(At-7),3,pt),Qt(dt,_t,19,pt),xt(String(Math.round(et.v)),dt,_t+1,20,pt===F?"#06203c":"#ffffff","center");let Jt=et.ciel>=0?et.ciel:-1;xt(Jt>=0?Jt>=1e3?(Jt/1e3).toFixed(1).replace(".",",")+" km":Math.round(Jt/10)*10+" m":"",R+22,O+13,10,F,"center",600);for(let Gt=0;Gt<=10;Gt++)fe(R+8,O+34+Gt*12,R+(Gt%5?14:18),O+34+Gt*12,1,B);if(Jt>=0){let Gt=Math.min(1,Math.log10(1+Jt/100)/Math.log10(26));zt(R+22,O+34+120*(1-Gt),12,120*Gt,k,0)}let he=(Gt,$t,Nt,wn)=>{zt(R+202,O+$t,56,24,I(Nt),2),xt(Gt,R+230,O+$t+13,11,I(wn),"center")};he("LS",8,"#153a5e","#dfe6ea"),he("MIREL",40,"#153a5e","#dfe6ea"),he(et.dir||"VPRED",72,"#153a5e","#8fe0ae"),he(et.emerg?"BRZDA":et.brake?"BRZD\xCD":"VO\u013DNO",104,et.emerg?"#a5281d":"#153a5e","#dfe6ea"),he(et.hv===!1?"HV VYP":"HV ZAP",136,"#153a5e",et.hv===!1?"#f08a24":"#8fe0ae"),xt((et.st||"").slice(0,22)+(et.sd?"  "+et.sd:""),R+8,O+178,12,F,"left",600),xt(et.nl?"R\xFDchlos\u0165 "+et.nl:et.gr||"",R+8,O+195,11,B,"left",500),xt("350 001-4",R+8,O+211,10,B,"left",500),xt(et.time,R+V-8,O+207,18,F,"right")};function io(R,O){let V=R.osv===void 0?2:R.osv;O=Math.round(O*20)/20,oe.position.set(...R.sed===1?[-.42,2.8,7.42]:[.42,2.8,-7.42]),oe.intensity=O*V*.12;let ot=[R.time,R.st,Math.round(R.v*2),Math.round(R.kv*30),Math.round(R.i1/8),Math.round(R.pipe*25),Math.round(R.cyl*25),R.power>0,R.brake>0,R.emerg,R.over,R.hv,R.zap,Math.round((R.vzd??8.6)*10),Math.floor((R.km||0)*10),R.lim,R.nl,R.sd,R.dir,R.gr,Math.round((R.ciel??-1)/10),O,V].join();if(ot===Tt)return;Tt=ot,ce=1-O*.86,q=O*[0,.5,.85,1.2][V],ct.setTransform(Bt,0,0,Bt,0,0),ct.textBaseline="middle",ct.fillStyle=nt("#191b1c"),ct.fillRect(0,0,1536,324);for(let M of[474,736,1114,1400])fe(M,4,M,320,4,nt("#090a0a")),fe(M+3,4,M+3,320,1,nt("#3a3e40"));zt(6,6,462,212,nt("#0c0d0e"),6),zt(30,12,414,200,nt("#2b2e30"),4),xt("KAPSCH",372,28,17,Mt("#d2a63c")),zt(46,44,196,66,"#040706",3),ct.strokeStyle=nt("#8d9294"),ct.lineWidth=1,ct.strokeRect(40,38,208,78),ct.save(),ct.beginPath(),ct.rect(48,46,192,62),ct.clip(),xt(R.time+"  350 001-4",56,64,19,"#37c79a","left",600),xt((R.st||"").slice(0,20),56,91,16,"#2fae88","left",600),ct.restore();let et=(M,I,F,B,k,st,ht)=>{zt(M,I,F,B,it(k,ce,q*.28),2),st&&xt(st,M+F/2,I+B/2+1,10,it(ht,ce,q*.4),"center")};ct.strokeStyle=nt("#c8cccc"),ct.lineWidth=1,ct.strokeRect(42,134,212,66),ct.strokeRect(264,40,88,140),ct.strokeRect(364,40,62,140);for(let M=0;M<8;M++)et(46+M*26,138,23,27,M<4?"#d9822f":"#3a97dc",M<4?["TM","\u25C1","ZN",""][M]:"\u263E","#f6efe0"),et(46+M*26,169,23,27,M===0?"#a3262a":M<4?"#d9822f":"#3a97dc","","#fff");for(let M=0;M<5;M++){for(let I=0;I<3;I++)et(268+I*28,44+M*27,24,23,"#b9b8a4",M<3?String(M*3+I+1):M===3?"*0#"[I]:"",M<3?"#0c8a5c":"#5d6054");for(let I=0;I<2;I++)et(368+I*28,44+M*27,24,23,M===1?"#2fa572":"#b9b8a4",M===1?"EN":"","#0b3a28")}xt("OSVETLENIE PR\xCDSTROJOV",96,308,11,Mt("#e8e8e0"),"center",600),ar(262,232,R.hv===!1?.42:.62),ar(332,232,.72);for(let[M,I,F,B,k,st,ht]of[[494,36,R.kv,4,"TROLEJ. NAP\xC4TIE ~","kV","E\u017D"],[618,36,R.i1,1200,"TRAK. PR\xDAD I","A","E\u017D"],[494,190,R.kv*.98,4,"TROLEJ. NAP\xC4TIE =","kV","E\u017D"],[618,190,R.i1*.98,1200,"TRAK. PR\xDAD II","A","E\u017D"]])Sn(M,I,104,F,B,st,ht),zt(M+2,I-24,100,15,Mt("#dcc63a"),2),xt(k,M+52,I-16,9,"#17191a","center",700);no(752,46,264,220,R),zt(1030,14,74,166,nt("#0a0b0c"),3),ct.strokeStyle=nt("#303436"),ct.lineWidth=2,ct.strokeRect(1030,14,74,166),zt(1038,26,58,40,"#140404",2),xt(String(Math.round(R.lim||0)),1067,47,30,R.over?"#ff5a3a":"#e8331f","center"),Qt(1050,92,6,"#3f63ff"),Qt(1084,92,6,R.over?"#ffb02a":"#3a2c10"),Qt(1050,120,6,R.emerg?"#ff3a28":"#3a1210"),Qt(1084,120,6,R.hv===!1?"#3a1210":"#2fd07a"),_i("VLAKOV\xDD ZAB.",1067,152,66),xt("Rad 350",1067,300,10,nt("#8d9294"),"center",500),cr(1196,88,52,[R.pipe,R.cyl],10),cr(1328,78,52,[R.vzd??8.6],12),_i("POTRUBIE / VALEC",1196,162,98),_i("VZDUCHOJEM",1328,152,84),zt(1156,190,92,104,nt("#0d0e0f"),4),zt(1166,200,72,84,it("#27331d",Math.max(ce,.25),q*.5),2);{let M=it("#a9c24a",Math.max(ce,.4),q*.4);xt((R.km||0).toFixed(1).replace(".",","),1202,228,20,M,"center"),xt("km",1202,252,12,M,"center"),xt(R.hv===!1?"VYP":"HV",1202,272,11,M,"center")}_i("JAS",1332,262,44);for(let[M,I,F]of[[1458,82,34],[1436,152,50],[1500,146,40]])zt(M-F/2,I-6,F,12,nt("#d8cf2c"),1);xt("HV ZAP",1436,153,8,nt("#1a1a1a"),"center"),xt("HV VYP",1500,147,8,nt("#1a1a1a"),"center");for(let[M,I]of[[1440,118],[1498,112]])Qt(M,I,20,nt("#b0b4b4"));Qt(1440,118,15,R.hv===!1?nt("#1f6a40"):it("#2fc274",Math.max(ce,.45),q*.3)),Qt(1498,112,15,R.hv===!1||R.emerg?it("#f0444c",Math.max(ce,.8)):nt("#a8303a"));for(let[M,I]of[[1430,186],[1510,184],[1428,268],[1508,262]])Qt(M,I,4,nt("#c9cdcd"));for(let[M,I]of[[1506,206],[1500,244]])Qt(M,I,5,nt("#d8cf2c"));for(let M of[484,728,746,1022,1106,1124,1392,1412,1526])for(let I of[8,316])Xn(M,I);for(let M of[14,460])Xn(M,228);if(R.zap===!1){let M=nt("#07090b");zt(752,46,264,220,M,2),zt(48,46,192,62,M,2),zt(1038,26,58,40,M,2),zt(1166,200,72,84,M,2);for(let[I,F]of[[1050,92],[1084,92],[1050,120],[1084,120]])Qt(I,F,6,nt("#1c2022"))}ne.needsUpdate=!0}let ls=[[-1.2,1.2,-6.72,-5.4],[.74,1.16,-5.6,-4.9],[.74,1.2,-5,5],[.74,1.16,4.9,5.6],[-1.2,1.2,5.4,6.72]],lr=[{x:.62,z:-6.42,yaw:0},{x:-.62,z:6.42,yaw:Math.PI}];return{scene:i,sklo:_,znaky:[vt,Pt],panel:io,levers:p,prvky:$,gomb:rt,hemi:Wt,sun:Zt,lamp:Dt,seats:lr,can:(R,O)=>ls.some(V=>R>=V[0]&&R<=V[1]&&O>=V[2]&&O<=V[3])&&!lr.some(V=>Math.hypot(R-V.x,O-(V.z+Math.sign(-V.z)*.12))<.36)&&!(Math.hypot(R+.75,O+6.05)<.4),eyeSit:3.08,eyeStand:u+1.68,standAt:[{x:.02,z:-6.3},{x:-.02,z:6.3}]}}var Dg=[{id:"hlavna",nazov:"Skri\u0148a",diely:[kr,11014166,10293269,8129809]},{id:"pas",nazov:"P\xE1s a dvere",diely:[ui]},{id:"kabina",nazov:"Kab\xEDny",diely:[fa]},{id:"ram",nazov:"R\xE1m",diely:[Or,4936021]},{id:"strecha",nazov:"Strecha",diely:[Kl,10726318]},{id:"podvozok",nazov:"Podvozky",diely:[4869970]},{id:"doplnky",nazov:"Zbera\u010De",diely:[qs]}],zg=[{druh:"riadenie",prvok:"kluc",nazov:"Odomkni riadenie",popis:"Oto\u010D k\u013E\xFA\u010Dom v z\xE1mku riadenia v\u013Eavo na pulte. Zapne sa bat\xE9ria, termin\xE1l a obrazovka ETCS.",cas:2.2},{druh:"zberac",prvok:"zberac",nazov:"Zdvihni zbera\u010D",popis:"Prep\xEDna\u010Dom zbera\u010Da v\u013Eavo na pulte ho zdvihni na trolej. Voltmeter uk\xE1\u017Ee 3 kV."},{druh:"vysielacka",prvok:"vysiel",nazov:"Ohl\xE1s sa v\xFDpravcovi",popis:"Tla\u010Didlom vysiela\u010Dky (alebo T) sa ohl\xE1s a po\u017Eiadaj o povolenie na jazdu."},{druh:"navestidlo",nazov:"Po\u010Dkaj na n\xE1vestidlo",popis:"V\xFDpravca stavia vlakov\xFA cestu, na n\xE1vestidle sa rozsvieti zelen\xE1.",cas:3},{druh:"hv",prvok:"hvzap",nazov:"Zapni hlavn\xFD vyp\xEDna\u010D",popis:"Zelen\xE9 tla\u010Didlo HV ZAP vpravo na paneli pripoj\xED ru\u0161e\u0148 na nap\xE4tie z troleje.",cas:1.5},{druh:"kompresor",prvok:"kompresor",nazov:"Zapni kompresor",popis:"Po\u010Dkaj, k\xFDm hlavn\xFD vzduchojem dosiahne 8,5 baru. Sleduj prav\xFD manometer.",cas:9},{druh:"ventil",prvok:"ventil",nazov:"Zapni ventil\xE1tory motorov",popis:"Chladia trak\u010Dn\xE9 motory a odporn\xEDky, bez nich sa nesmie jazdi\u0165.",cas:2.5},{druh:"svetla",prvok:"svetla",nazov:"Zapni reflektory",popis:"Prep\xEDna\u010D svetiel v\u013Eavo na pulte alebo kl\xE1ves A.",cas:.6},{druh:"brzda",prvok:"brzda",nazov:"Sk\xFA\u0161ka brzdy",popis:"Zabrzdi aspo\u0148 na 5 (Q alebo brzdi\u010D vpravo) a po\u010Dkaj na 2 bary v brzdovom valci."},{druh:"smer",prvok:"smer",nazov:"Smer vpred",popis:"\u013Dav\xFA p\xE1ku smeru prestav do polohy vpred (alebo R).",cas:.6},{druh:"odchod",prvok:"tah",nazov:"Odbrzdi a rozbehni sa",popis:"Skontroluj zelen\xFA, odbrzdi (E) a oran\u017Eovou p\xE1kou pridaj \u0165ah (W)."}],h0={start:zg,tlak:8.5,id:"350",nazov:"Rad 350 \u201EGorila\u201C",popis:"Elektrick\xFD ru\u0161e\u0148, 4 000 kW, 160 km/h",spec:l0,farby:Dg,exterier:Ig,interier:Lg};var Br=[h0];var Mn={len:24.5,bogie:8.6,wheel:.46,mass:41e3,brake:43e3},at=1.25,We=1.41,Ze=1.34,Ae=11.95,ma=3.46,xa=1.86,Ug=2.06,Ng=2.98,Ue=i=>(i-4.5)*xa,kn=11736347,fi=15787724,Fg=8817550,Fn=2369578,pa=1316118,De=12172731,On=(i=0,t=9,e=1.36,n=Ug,s=Ng)=>{let r=[];for(let o=i;o<=t;o++)r.push([Ue(o)-e/2,Ue(o)+e/2,n,s]);return r},f0=()=>[-1,1].map(i=>[i*11.2-.23,i*11.2+.23,2.12,2.95]);function d0(i,t,e,n,s,r,o){let a=[n,s];for(let l of o)a.push(l[0],l[1]);a.sort((l,c)=>l-c);for(let l=1;l<a.length;l++){let c=a[l-1],h=a[l];if(h-c<1e-4)continue;let u=o.find(f=>(c+h)/2>f[0]&&(c+h)/2<f[1]);for(let[f,p,d]of r)for(let[g,x]of u?[[f,Math.min(p,u[2])],[Math.max(f,u[3]),p]]:[[f,p]])if(x-g>1e-4){let m=[[t,g,h],[t,g,c],[t,x,c],[t,x,h]];i.quad(...e>0?m:m.reverse(),d)}}}var jl=(i,t,[e,n,s,r],o,a,l,c)=>{let h=(e+n)/2,u=(s+r)/2;i.box(t*o,s,h,l,a,n-e+a,c).box(t*o,r,h,l,a,n-e+a,c).box(t*o,u,e,l,r-s,a,c).box(t*o,u,n,l,r-s,a,c)};function Ys({L:i,P:t,pas:e,batoz:n}){let s=new kt,r=new kt,o=12,a=[],l=e||[[.96,1.92,kn],[1.92,3.12,fi],[3.12,3.34,kn]];for(let c=0;c<=o;c++){let h=c/o*Math.PI;a.push([Math.sign(Math.cos(h))*Math.abs(Math.cos(h))**.62*We,3.34+Math.sin(h)**.72*.7])}for(let c=0;c<o;c++){let[h,u]=a[c],[f,p]=a[c+1];s.quad([h,u,Ae],[h,u,-Ae],[f,p,-Ae],[f,p,Ae],c===0||c===o-1?7304568:Fg)}for(let[c,h]of[[-1,i],[1,t]]){let u=[...h,...f0()];d0(s,c*We,c,-Ae,Ae,l,u);for(let f of u){jl(s,c,f,We,.045,.04,De);let p=c*(We-.012),d=[[p,f[2],f[1]],[p,f[2],f[0]],[p,f[3],f[0]],[p,f[3],f[1]]];r.quad(...c>0?d:d.reverse(),1780272),f[1]-f[0]>1&&s.box(c*We,f[3]-.26,(f[0]+f[1])/2,.03,.025,f[1]-f[0],De)}for(let f of[-1,1]){let p=f*11.2;for(let d of[-.41,.41])s.box(c*We,2.18,p+d,.02,2,.018,Fn);s.box(c*We,3.17,p,.02,.018,.82,Fn);for(let d of[-.52,.52])s.rod([c*1.46,1.45,p+d],[c*1.46,2.75,p+d],.015,De);s.box(c*1.43,2.02,p-.28,.04,.03,.12,De);for(let[d,g]of[[.5,1.36],[.82,1.32]])s.box(c*g,d,p,.26,.035,.76,Fn);s.box(c*1.25,.72,p-.38,.1,.5,.02,Fn).box(c*1.25,.72,p+.38,.1,.5,.02,Fn),s.box(c*(We+.004),2.5,f*9.95,.01,.62,.5,13095122),jl(s,c,[f*9.95-.25,f*9.95+.25,2.19,2.81],We,.035,.03,De)}s.box(c*(We+.004),1.92,0,.012,.025,2*Ae,14201946).box(c*1.36,.93,0,.1,.1,2*Ae,Fn)}if(n)for(let c of[-1,1]){s.box(c*(We+.02),2.16,n,.05,2.1,1.9,14472122);for(let h=-4;h<=4;h++)s.box(c*(We+.05),2.16,n+h*.21,.015,2,.03,12169625);s.box(c*(We+.05),3.24,n-.6,.05,.05,3.4,Fn).box(c*(We+.05),2.1,n+.8,.05,.3,.04,De)}for(let c of[-1,1]){let h=[0,2.2,c*Ae],u=[[We,.96],[We,3.34],...a,[-We,3.34],[-We,.96]];for(let f=0;f<u.length;f++){let p=u[f],d=u[(f+1)%u.length],g=[h,[p[0],p[1],c*Ae],[d[0],d[1],c*Ae]];s.tri(...c>0?g:[g[0],g[2],g[1]],9310486)}s.box(0,2.32,c*(Ae+.005),.86,2.02,.03,4936020).box(0,2.6,c*(Ae+.025),.42,.8,.02,1185819);for(let f of[-1,1])s.rod([f*.56,1.3,c*(Ae+.17)],[f*.56,3.3,c*(Ae+.17)],.15,pa,12),s.rod([f*.875,1.05,c*(Ae-.1)],[f*.875,1.05,c*12.18],.09,Fn,12).rod([f*.875,1.05,c*12.18],[f*.875,1.05,c*12.24],.24,3883075,18),s.box(f*1.2,1.45,c*(Ae+.02),.16,.16,.05,7998476);s.rod([-.56,3.38,c*(Ae+.17)],[.56,3.38,c*(Ae+.17)],.15,pa,12).rod([0,1,c*Ae],[0,.95,c*12.34],.05,Fn,8).rod([0,1,c*12.3],[0,.6,c*12.26],.04,Fn,8);for(let f of[-.38,.38])s.rod([f,.98,c*12],[f*.9,.62,c*12.2],.028,pa,6)}s.quad([-1.36,.96,-Ae],[1.36,.96,-Ae],[1.36,.96,Ae],[-1.36,.96,Ae],Fn);for(let[c,h,u,f,p,d]of[[-.85,-3.2,.7,.5,2.2,3817282],[.85,-2.6,.7,.45,1.5,3356730],[.8,1.1,.75,.5,2,3817282],[-.85,1.6,.7,.4,1.6,3027765]])s.box(c,.93-f/2,h,u,f,p,d);s.rod([0,.62,3.2],[0,.62,5.2],.2,4870227,14).rod([-.4,.55,-5.2],[-.4,.55,-4.4],.17,4870227,14);for(let c of[-9.9,-5,0,5,9.9])s.box(0,4.06,c,.5,.1,.42,7304568);return{telo:s.build(),sklo:r.build()}}var da=null,u0=[.75,.5].map(i=>new ae({vertexColors:!0,roughness:i,metalness:.25}));function Hr(){if(!da){let e=new kt,n=new kt,s=3949125;for(let r of[-1,1]){e.box(r*1,.6,0,.13,.17,3.3,s).box(r*1,.45,0,.17,.2,.9,s);for(let o of[-1.3,1.3]){e.box(r*1.03,.46,o,.2,.25,.3,2961972).rod([r*1.12,.46,o],[r*1.16,.46,o],.1,9080721,12);for(let a of[-.27,.27])for(let l=0;l<4;l++)e.rod([r*1.03,.46+l*.05,o+a],[r*1.03,.49+l*.05,o+a],.07,l%2?7830912:5593950,8)}for(let o=0;o<6;o++)e.rod([r*1.03,.42+o*.075,0],[r*1.03,.465+o*.075,0],.13,o%2?8357256:5922915,12)}e.box(0,.62,0,2,.2,.5,s);for(let r of[-1.62,1.62])e.box(0,.6,r,2,.12,.1,s);for(let r of[-1,1])n.rod([r*.69,0,0],[r*.82,0,0],.46,8815228,28).rod([r*.675,0,0],[r*.69,0,0],.488,10132896,28).rod([r*.82,0,0],[r*.825,0,0],.38,3814963,24).rod([r*.825,0,0],[r*.86,0,0],.12,7170146,12);n.rod([-.7,0,0],[.7,0,0],.08,4867393,8);for(let r of[-.3,.3])n.rod([r-.05,0,0],[r+.05,0,0],.3,9409169,20);da=[e.build(),n.build()]}let i=new ie,t=new gt(da[0],u0[0]);return t.castShadow=!0,i.add(t),i.userData.wheels=[-1.3,1.3].map(e=>{let n=new gt(da[1],u0[1]);return n.position.set(0,.46,e),n.castShadow=!0,i.add(n),n}),i}function Zs({L:i,P:t,zad:e,steny:n=14867659,spodok:s=10259310,podlaha:r=5988194,koberec:o=7023150,zaves:a=10104618}){let l=new kt,c=Ae-.04;l.quad([-Ze,at,c],[Ze,at,c],[Ze,at,-c],[-Ze,at,-c],r),o&&l.box(o[1]??0,at+.004,0,.56,.008,18.5,o[0]??o);let h=[[-Ze,3.2],[-1.12,3.4],[-.6,ma],[.6,ma],[1.12,3.4],[Ze,3.2]];for(let u=1;u<h.length;u++)l.quad([h[u-1][0],h[u-1][1],-c],[h[u][0],h[u][1],-c],[h[u][0],h[u][1],c],[h[u-1][0],h[u-1][1],c],15723746);for(let[u,f]of[[-1,i],[1,t]]){let p=[...f,...f0()];d0(l,u*Ze,-u,-c,c,[[at,1.9,s],[1.9,3.2,n]],p);for(let d of p)if(jl(l,u,d,1.372,.03,.075,pa),d[1]-d[0]>1){if(l.box(u*(Ze-.03),d[2]-.02,(d[0]+d[1])/2,.09,.03,d[1]-d[0]+.1,De),a)for(let g of[0,1])for(let x=0;x<4;x++)l.box(u*(Ze-.035-x%2*.012),(d[2]+d[3])/2+.03,d[g]+(g?-1:1)*(.02+x*.035),.012,d[3]-d[2]+.1,.036,x%2?a:new Ft(a).multiplyScalar(.8).getHex());l.rod([u*(Ze-.04),d[3]+.09,d[0]-.05],[u*(Ze-.04),d[3]+.09,d[1]+.05],.009,De)}l.box(u*(Ze-.02),at+.09,0,.05,.16,18.6,4869455)}return[-1,1].forEach((u,f)=>{let[p,d]=e[f],g=9.35,x=10.55,m=u*(g+x)/2;for(let v of[-1,1])l.box(v*.88,2.35,u*(c-.02),.94,2.24,.03,14275780).box(v*.43,2.27,u*(c-.03),.05,2.08,.06,9410197).box(v*.46,2.27,u*12.13,.05,2.1,.4,1908513).box(v*.445,2.27,u*12.02,.05,2.06,.03,3422266).box(v*.445,2.27,u*12.14,.05,2.06,.03,3422266).box(v*.445,2.27,u*12.26,.05,2.06,.03,3422266);l.box(0,3.38,u*(c-.02),.9,.18,.03,14275780).box(0,3.29,u*(c-.03),.9,.05,.06,9410197).box(0,3.33,u*12.13,.96,.06,.4,1908513).box(0,at-.02,u*12.1,.92,.05,.46,7172981);for(let v=0;v<5;v++)l.box(0,at+.008,u*(11.95+v*.075),.8,.006,.02,9278614);for(let[v,_]of[[-Ze,p],[d,Ze]]){if(_-v<.1)continue;l.box((v+_)/2,2.34,m,_-v,2.2,x-g,14275263);let y=v<-1?_+.008:v-.008,D=v<-1?1:-1;l.box(y,2.25,m,.014,1.95,.62,12166527).box(y+D*.02,2.2,m-.22,.03,.03,.1,De).box(y+D*.006,2.95,m,.012,.14,.2,2382246)}for(let v of[g,x]){l.box((Math.max(-Ze,p)+Math.min(Ze,d))/2,3.38,u*v,d-p,.12,.05,9410197);for(let _ of[p,d])Math.abs(_)<1.3&&l.box(_,2.3,u*v,.04,2.1,.07,9410197)}for(let v of[-1,1])l.box(v*(Ze-.02),2,u*11.2,.04,.03,.14,De).box(v*1.05,at+.006,u*11.2,.5,.012,.7,3882817);l.box(-.9,1.75,u*(c-.14),.4,.9,.2,8357766),l.rod([1.1,1.5,u*(c-.1)],[1.1,1.95,u*(c-.1)],.07,12854813,12)}),l}function p0(i){let t=new kt,e=10199972,n=2.04,s=at+n/2;t.box(0,at+.42,0,i,.84,.028,e).box(0,at+.42,.016,i-.2,.6,.006,8818319).box(0,at+.42,-.016,i-.2,.6,.006,8818319).box(0,at+n-.09,0,i,.18,.028,e);for(let r of[-1,1])t.box(r*(i/2-.06),s,0,.12,n,.028,e).box(r*(i/2-.125),at+1.35,0,.014,1.02,.034,2500907);t.box(0,at+.85,0,i-.24,.014,.034,2500907).box(0,at+n-.19,0,i-.24,.014,.034,2500907);for(let r of[-1,1])t.box(i/2-.07,at+1,r*.03,.03,.26,.03,De);return t.build()}function $s(i,t=-9,e=9){let n=new kt;for(let s of i)for(let r=t;r<=e+.01;r+=1.86)n.box(s,ma-.03,r,.14,.03,1.2,16774102);for(let s of[-1,1])n.box(0,ma-.03,s*11.2,.3,.03,.3,16774102);return n.build()}function ga(i,t,e,n,s,r=.47,o=!0){let a=new Ft(s).multiplyScalar(.78).getHex();if(i.box(t,at+.4,e+n*.02,r,.13,.47,s).box(t,at+.29,e,r-.04,.1,.42,3356730).box(t,at+.8,e-n*.25,r,.74,.1,s,0,-n*.13).box(t,at+1.2,e-n*.29,r*.72,.16,.09,a,0,-n*.13).box(t,at+1.22,e-n*.245,r*.66,.13,.01,15525850,0,-n*.13).box(t,at+.12,e-n*.05,.08,.24,.3,5593435),o)for(let l of[-1,1])i.box(t+l*(r/2+.005),at+.64,e+n*.02,.035,.04,.34,2500907)}function m0(i,t,e,n,s,r=.6,o=[8006180,2903920,3626298,3354670,9071162,5922662]){let a=t*1.1;for(let l of[-.16,-.05,.06,.17])i.rod([a+l,3.06,e],[a+l,3.06,n],.01,De,5);for(let l=e;l<=n+.01;l+=(n-e)/Math.max(1,Math.round((n-e)/1.86)))i.box(a,3.05,l,.46,.03,.025,8225669);for(let l=e+.35;l<n-.3;l+=.62)if(s()<r){let c=.17+s()*.08,h=o[s()*o.length|0];i.box(a,3.07+c/2,l,.32,c,.38+s()*.16,h,(s()-.5)*.2),i.box(a-t*.165,3.07+c*.6,l,.015,.02,.12,1381653)}}var x0=[15251606,14460547,15779494,13209450,14921868,11039053],g0=[2759700,4861984,7031340,11569744,1446415,10131088,8010268],v0=[3099243,9187119,4153157,13222836,4472892,12024372,6965874,2783878,14276303,8007498,5529706],_0=[2371658,2829102,4997688,3820131,7038038];var bn=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},kg=new Un(1,12,9),Og=new Un(1,7,5),Ee=(i,t,e,n,s,r,o,a,l,c)=>i.geo(c?Og:kg,l,new Et().makeScale(r,o,a).setPosition(e,n,s).premultiply(t)),ln=(i,t,e,n,s,r,o,a=8)=>{let l=new G(...e),c=new G(...n),h=c.clone().sub(l),u=h.length();i.geo(new Le(r,s,u,a,1),o,new Et().compose(l.add(c).multiplyScalar(.5),new ke().setFromUnitVectors(new G(0,1,0),h.normalize()),new G(1,1,1)).premultiply(t))},Ke=(i,t,e,n,s,r,o,a,l,c=0)=>i.geo(new Te(r,o,a),l,new Et().makeRotationX(c).setPosition(e,n,s).premultiply(t));function va(i,t,e,n,s){ln(i,t,[0,e-.13,n+.01],[0,e-.02,n],.052,.048,s.plet),Ee(i,t,0,e+.075,n-.005,.078,.108,.094,s.plet),Ee(i,t,0,e+.065,n-.1,.013,.021,.017,s.plet,1);for(let r of[-1,1])Ee(i,t,r*.03,e+.09,n-.09,.012,.0085,.008,16052714,1),Ee(i,t,r*.03,e+.09,n-.0965,.0055,.0062,.004,2759956,1),Ke(i,t,r*.031,e+.108,n-.092,.027,.005,.008,s.vlasy),Ee(i,t,r*.078,e+.075,n+.005,.011,.026,.016,s.plet,1);if(Ke(i,t,0,e+.024,n-.089,.036,.007,.008,s.zena?11552063:10246730),s.ciapka&&(i.geo(new Le(.118,.092,.06,18),s.ciapka,new Et().makeRotationX(.06).setPosition(0,e+.165,n).premultiply(t)),ln(i,t,[0,e+.128,n],[0,e+.145,n],.094,.094,11017244,18),Ke(i,t,0,e+.125,n-.115,.13,.008,.07,1184274,.25),Ee(i,t,0,e+.165,n-.1,.016,.018,.008,14266954,1)),!s.plesaty&&(Ee(i,t,0,e+.115,n+.016,.086,s.ciapka?.06:.088,.094,s.vlasy),s.zena)){Ee(i,t,0,e+.02,n+.052,.082,.13,.055,s.vlasy);for(let r of[-1,1])Ee(i,t,r*.074,e+.03,n+.02,.022,.1,.045,s.vlasy,1)}if(s.okuliare)for(let r of[-1,1])i.geo(new Bs(.019,.0028,5,14),1447446,new Et().makeTranslation(r*.031,e+.09,n-.103).premultiply(t));if(s.sluch)for(let r of[-1,1])Ee(i,t,r*.088,e+.075,n+.005,.02,.036,.032,1776413,1)}var Ql=i=>{let t=i()<.5;return{zena:t,plet:x0[i()*x0.length|0],vlasy:g0[i()*g0.length|0],hore:v0[i()*v0.length|0],dole:_0[i()*_0.length|0],topanky:i()<.6?1841689:13815752,plesaty:!t&&i()<.14,okuliare:i()<.25,sluch:i()<.15,m:.93+i()*.13}},Js=class{constructor(t){this.b=new kt,this.pa=[],this.r=bn(t),this.n=0}fix(t,e){for(;this.pa.length*3<this.b.p.length*4;)this.pa.push(t.x,t.y,t.z,e)}sedi(t,e,n,s,r){let{b:o,r:a}=this,l=Ql(a),c=l.m,h=new Et().makeRotationY(s+(a()-.5)*.12).scale(new G(c,c,c)).setPosition(t,e+.47*(1-c),n),u=.05+a()*.06;r=r||["nic","mobil","kniha","nic","mobil","notes","kava"][a()*7|0],this.n++,Ee(o,h,0,.56,.08,.175,.115,.16,l.dole),Ee(o,h,0,.77,.1+u*.4,.165,.27,.115,l.hore),Ee(o,h,0,.95,.1+u,.195,.1,.1,l.hore),!l.zena&&a()<.4&&Ke(o,h,0,.9,0+u,.07,.2,.02,15328990,.12);for(let d of[-1,1]){let g=.075+a()*.06;ln(o,h,[d*.085,.55,.03],[d*g*1.1,.55,-.4],.085,.062,l.dole,9),Ee(o,h,d*g*1.1,.55,-.4,.063,.063,.063,l.dole,1),ln(o,h,[d*g*1.1,.54,-.41],[d*g,.09,-.36],.058,.043,l.dole),Ee(o,h,d*g,.045,-.41,.045,.045,.125,l.topanky,1)}if({nic:[[-.07,.65,-.17],[.07,.66,-.19]],mobil:[[-.09,.66,-.16],[.06,.8,-.26]],kniha:[[-.09,.76,-.27],[.09,.76,-.27]],notes:[[-.09,.68,-.3],[.09,.68,-.3]],kava:[[-.09,.65,-.16],[.12,.83,-.26]],je:[[-.13,.79,-.34],[.13,.82,-.32]]}[r].forEach((d,g)=>{let x=g?1:-1,m=[x*.235,.74,.03];Ee(o,h,x*.185,.955,.1+u,.062,.062,.062,l.hore,1),ln(o,h,[x*.19,.95,.1+u],m,.054,.045,l.hore),Ee(o,h,...m,.046,.046,.046,l.hore,1),ln(o,h,m,d,.043,.032,l.hore),Ee(o,h,...d,.035,.028,.045,l.plet,1)}),r==="mobil"&&Ke(o,h,.045,.85,-.28,.07,.14,.009,1052948,-.35),r==="kniha")for(let d of[-1,1])Ke(o,h,d*.065,.8,-.3,.125,.19,.012,d>0?15789280:15131091,-.6);r==="notes"&&(Ke(o,h,0,.64,-.32,.31,.015,.21,10132897),Ke(o,h,0,.745,-.44,.31,.2,.01,2763824,-.25)),r==="kava"&&ln(o,h,[.11,.8,-.3],[.11,.9,-.3],.028,.036,15921128,10),r==="je"&&(Ke(o,h,.13,.82,-.4,.008,.008,.16,13225168),Ke(o,h,-.13,.79,-.42,.01,.008,.16,13225168));let p=new G(0,1,.09+u).applyMatrix4(h);this.fix(p,0),va(o,new Et().makeRotationX(r==="nic"?0:-.22).setPosition(0,1.11,.08+u).premultiply(h),0,0,l),this.fix(p,1+a()*60)}lezi(t,e,n){let{b:s,r}=this,o=Ql(r),a=new Et().setPosition(t,e,n),l=[9187124,3099256,6975314,8022666][r()*4|0];Ee(s,a,0,.05,0,.62,.12,.22,l),Ee(s,a,.45,.04,0,.42,.09,.17,l),Ee(s,a,.78,.07,.02,.09,.12,.13,l,1),ln(s,a,[-.62,.06,0],[-.42,.06,0],.07,.15,o.hore,10);let c=r()<.5?1:-1;this.fix(new G,0),va(s,new Et().makeRotationZ(Math.PI/2).multiply(new Et().makeRotationY(c>0?Math.PI/2:.9*Math.PI)).setPosition(-.66,.1,0).premultiply(a),0,0,{...o,okuliare:!1,sluch:!1}),this.fix(new G,0),this.n++}stoji(t,e,n,s,r={}){let o={...Ql(this.r),...r},a=new Et().makeRotationY(s).setPosition(t,e,n),l=this.b;y0(l,a,o);for(let h of[-1,1])M0(l,new Et().makeTranslation(h*.09,.88,0).premultiply(a),o),b0(l,new Et().makeRotationX(.75).setPosition(h*.21,1.41,0).premultiply(a),o,h);let c=new G(0,1.5,0).applyMatrix4(a);this.fix(c,0),va(l,a,1.57,0,o),this.fix(c,1+this.r()*60),this.n++}build(){let t=this.b.build();return t.setAttribute("pa",new Ht(this.pa,4)),t}};function y0(i,t,e){if(Ee(i,t,0,.93,0,.165,.13,.115,e.dole),ln(i,t,[0,.9,0],[0,1.4,0],.15,.165,e.hore,14),Ee(i,t,0,1.4,0,.2,.1,.105,e.hore),e.uniforma){Ke(i,t,0,1.3,-.145,.09,.22,.03,15789800,.05),Ke(i,t,0,1.28,-.163,.035,.2,.012,11017244,.05);for(let n of[1,1.08,1.16])Ee(i,t,.02,n,-.155,.011,.011,.008,14266954,1);Ke(i,t,.1,1.31,-.13,.06,.018,.02,15328990),Ke(i,t,-.24,.86,.02,.09,.2,.26,3810328),ln(i,t,[-.22,.95,.02],[.15,1.46,0],.012,.012,3810328,5)}e.zastera&&Ke(i,t,0,.9,-.15,.3,.55,.02,15921386)}function M0(i,t,e){ln(i,t,[0,.02,0],[0,-.42,0],.088,.062,e.dole,9),ln(i,t,[0,-.42,0],[0,-.82,.01],.062,.048,e.dole,9),Ee(i,t,0,-.835,-.045,.047,.045,.13,e.topanky,1)}function b0(i,t,e,n,s){Ee(i,t,0,0,0,.066,.066,.066,e.hore,1),ln(i,t,[0,0,0],[n*.03,-.27,.01],.056,.046,e.hore),ln(i,t,[n*.03,-.27,.01],[n*.02,-.5,s?-.12:-.05],.046,.034,e.hore),Ee(i,t,n*.02,-.55,s?-.14:-.06,.034,.05,.036,e.plet,1),s&&Ke(i,t,n*.01,-.58,-.2,.08,.02,.16,1908771)}function Vr(i,t){let e={plet:14724746,vlasy:5916214,hore:1911626,dole:1712696,topanky:1118481,ciapka:1911626,uniforma:1,...t},n=new ie,s=()=>new Et,r=(c,h,u)=>{let f=new kt;c(f);let p=f.build();p.setAttribute("pa",new Ht(new Float32Array(f.p.length/3*4),4));let d=new gt(p,i);return d.position.set(h,u,0),n.add(d),d};r(c=>y0(c,s(),e),0,0);let o=r(c=>va(c,s(),0,0,e),0,1.57),a=[-1,1].map(c=>r(h=>M0(h,s(),e),c*.09,.88)),l=[-1,1].map(c=>r(h=>b0(h,s(),e,c,c>0&&!e.vypravka),c*.215,1.41));if(e.vypravka){let c=new ie,h=(f,p,d,g)=>{let x=new gt(new Le(f,f,p,24),new ze({color:d,emissive:g,emissiveIntensity:.45}));return x.rotation.x=Math.PI/2,x.position.y=-.3,x},u=new gt(new Le(.014,.014,.26,8),new ze({color:7031340}));u.position.y=-.09,c.add(u,h(.15,.012,16053486,5592399),h(.105,.02,1350204,821808)),c.position.set(.02,-.56,-.06),l[1].add(c)}return n.userData.hyb=(c,h,u,f=0)=>{let p=Math.sin(c)*.5*h;a[0].rotation.x=p,a[1].rotation.x=-p,l[0].rotation.x=-p*.8,l[1].rotation.x=.75+p*.25+(1-h)*.35,e.vypravka&&(l[1].rotation.x=-p*.8*(1-f)+.1+f*2.75),o.rotation.y=h>.5?0:Math.sin(u*.7)*.35,o.rotation.x=h>.5?0:-.15},n}var _a=On();function E0(i){let t=i?-.18:0,e=i?[-.92]:[-.54,-1.04],n=i?[.4,1]:[.54,1.04],s=i?.56:.47;return{zad:[[-.42,.42],[-.42,.42]],exterier:()=>Ys({L:_a,P:_a,pas:i&&[[.96,1.92,kn],[1.92,3.12,fi],[3.12,3.2,15252780],[3.2,3.34,kn]]}),svetla:()=>$s([-.35,.35]),interier(){let r=bn(i?11:7),o=Zs({L:_a,P:_a,zad:[[-.42,.42],[-.42,.42]],koberec:i?[5906480,t]:3819090,zaves:i?8004144:3103352,steny:i?15327437:14867659}),a=[];for(let l=0;l<10;l++)for(let c of[-1,1]){for(let h of[-1,1])for(let u of c<0?e:n){let f=Ue(l)-h*.62;ga(o,u,f,h,i?9054776:3104646,s),a.push({x:u,z:f,ry:h>0?Math.PI:0})}o.box(c*1.05,at+.72,Ue(l),.56,.03,.4,i?8014378:13218956).box(c*1.28,at+.5,Ue(l),.05,.42,.06,8225669),i&&o.rod([c*1.22,at+.735,Ue(l)],[c*1.22,at+.9,Ue(l)],.01,13214282,8).rod([c*1.22,at+.88,Ue(l)],[c*1.22,at+.98,Ue(l)],.05,16768922,14),r()<.45&&o.rod([c*1,at+.735,Ue(l)+.08],[c*1,at+.93,Ue(l)+.08],.032,r()<.5?7320792:9189924,10),r()<.3&&o.box(c*.95,at+.74,Ue(l)-.06,.21,.012,.28,15657696,r())}for(let l of[-1,1])m0(o,l,-9.25,9.25,r);for(let l of[-1,1])for(let c of[-1,1])o.box(c*.88,2.35,l*9.33,.92,2.2,.04,14275263);return{b:o,S:a}},os:[[-11.9,0],[-9.6,0],[-9,t],[9,t],[9.6,0],[11.9,0]],chodba:[[t-.2,t+.2,-9.5,9.5],[-.24,.2,-10.8,-9.2],[-.24,.2,9.2,10.8]]}}var S0={id:"B",nazov:"Ve\u013Ekopriestorov\xFD voze\u0148 2. triedy",napis:["2","B  2. trieda"],obsad:.6,...E0(!1)},w0={id:"AP",nazov:"Ve\u013Ekopriestorov\xFD voze\u0148 1. triedy",napis:["1","A  1. trieda"],obsad:.45,...E0(!0)};var Kn=.6,Bg=[[.96,1.92,kn],[1.92,3.12,fi],[3.12,3.2,15252780],[3.2,3.34,kn]],T0=[[.96,1.7,2307676],[1.7,1.78,fi],[1.78,3.34,2307676]];function Gr({druh:i="sed",n:t=10,farba:e=9190190,drevo:n=11108687,pas:s,seed:r=21,prva:o,zaves:a=10711084,kob:l=8010286}){let c=On(0,t-1),h=t<10?[...On(0,t-1),...On(t,9,.7,2.75,2.98)]:On(),u=Ue(t-1)+xa/2,f=[[.74,1.2,-10.8,10.8]];for(let p=0;p<t;p++)f.push([.35,.8,Ue(p)-.2,Ue(p)+.2],[-1,.45,Ue(p)-.17,Ue(p)+.17]);return t<10&&f.push([-.35,1.2,u+.3,9.1]),{zad:[[.5,1.34],[.5,1.34]],exterier:()=>Ys({L:c,P:h,pas:s,batoz:t<10?u+2.6:0}),svetla:()=>$s([-.4,.97]),interier(){let p=bn(r),d=Zs({L:c,P:h,zad:[[.5,1.34],[.5,1.34]],koberec:[l,.97],zaves:a,steny:15130572}),g=[],x=[];for(let m=0;m<=t;m++)d.box((-1.34+Kn)/2,2.34,(m-5)*xa,Kn+1.34,2.2,.05,n);for(let m=0;m<t;m++){let v=Ue(m);if(i==="sed")for(let _ of[-1,1]){for(let y of[-1.06,-.5,.06]){let D=v-_*.6;ga(d,y,D,_,e,.53,!!o),g.push({x:y,z:D,ry:_>0?Math.PI:0})}d.box(-.5,at+1.55,v-_*.9,.42,.28,.02,4026255).box(-.5,at+1.55,v-_*.893,.38,.07,.02,5208642).box(-.4,3,v-_*.72,1.7,.03,.36,8225669);for(let y=0;y<3;y++)p()<.55&&d.box(-1.05+y*.55,3.12,v-_*.72,.42,.2,.3,[2903920,8006180,3354670,3626298][p()*4|0])}else for(let _ of i==="lez"?[-1,1]:[1]){for(let y of i==="lez"?[.42,1.08,1.72]:[.42,1.12,1.78]){let D=v-_*.6;d.box(-.37,at+y,D,1.86,.09,.6,i==="lez"?3104646:7031340).box(-.37,at+y+.075,D,1.82,.07,.56,15855592).box(-1.1,at+y+.15,D,.34,.09,.44,16777215),d.rod([-.9,at+y+.28,D+_*.3],[.1,at+y+.28,D+_*.3],.012,De,6),x.push([-.37,at+y+.11,D])}g.push({x:-.2,z:v-_*.55,ry:_>0?Math.PI:0});for(let y of[-.1,.1])d.rod([.45+y*.6,at,v-_*.26],[.45+y*.6,at+1.75,v-_*.26],.012,De,6);for(let y=1;y<6;y++)d.rod([.39,at+y*.28,v-_*.26],[.51,at+y*.28,v-_*.26],.01,De,6)}i==="loz"&&d.box(-1.02,at+.42,v+.72,.6,.84,.36,9069112).box(-1.02,at+.86,v+.7,.64,.04,.42,16053488).rod([-1.02,at+.88,v+.68],[-1.02,at+.885,v+.68],.13,13226708,20).rod([-1.02,at+.9,v+.84],[-1.02,at+1.02,v+.84],.014,De,8).box(-1.02,at+1.45,v+.885,.5,.7,.02,10466493).box(-.15,at+.95,v+.76,.7,1.9,.26,9069112).box(.05,at+1,v+.62,.02,.14,.02,De),i!=="loz"&&(d.box(-1.16,at+.72,v,.32,.03,.36,o?8014378:13215083),p()<.6&&d.rod([-1.15,at+.735,v],[-1.15,at+.92,v],.03,7320792,10));for(let _ of[-1,1]){let y=v+_*.62;if(i==="loz")d.box(Kn,2.34,y,.045,2.2,.58,n);else{d.box(Kn,1.72,y,.045,.94,.58,n).box(Kn,3.3,y,.045,.3,.58,n);for(let D of[-.28,.28])d.box(Kn,2.67,y+D,.045,.98,.035,7032364)}}d.box(Kn,3.32,v,.05,.28,.7,n).box(Kn+.03,3.33,v,.012,.13,.16,15921126),d.rod([Kn+.03,2.2,v+.33],[Kn+.03,2.5,v+.33],.012,De)}return t<10&&Hg(d,u,p),d.rod([1.27,2,-9.2],[1.27,2,u],.017,De,8),{b:d,S:g,lezia:x}},os:[[-11.9,0],[-10.9,.1],[-10.5,.96],[10.5,.96],[10.9,.1],[11.9,0]],chodba:f}}function Hg(i,t,e){let n=(s,r,o)=>i.geo(new Bs(.33,.018,6,24),1513498,new Et().makeRotationY(Math.PI/2).setPosition(s,r,o));for(let s=0;s<5;s++){let r=-1.12+s*.13,o=t+1+s*.1,a=[12854813,2382246,3115594,14725662,14606046][s];n(r,at+.36,o),n(r,at+.36,o+1.05);let l=[r,at+.36,o],c=[r,at+.36,o+1.05],h=[r,at+.85,o+.35],u=[r,at+.85,o+.85],f=[r,at+.36,o+.45];i.rod(l,f,.012,a,6).rod(l,h,.012,a,6).rod(f,h,.016,a,6).rod(h,u,.016,a,6).rod(f,u,.016,a,6).rod(u,c,.014,a,6).box(r,at+.93,o+.32,.08,.05,.22,1381653).rod([r-.05,at+.98,o+.83],[r+.05,at+.98,o+.83],.012,2236962,6).rod(u,[r,at+.98,o+.83],.012,a,6)}i.box(-.86,at+1.2,t+1.6,.9,.05,.05,De);for(let s=0;s<16;s++){let r=.24+e()*.3;i.box(-1+s%3*.42,at+.02+r/2+(s>8?.5:0),t+3.4+(s%9/3|0)*.62,.36,r,.5,[10715471,12096090,8006180,2903920,3354670,9071162][e()*6|0],(e()-.5)*.2)}i.box(-.98,at+.74,t+5.9,.66,.04,1.1,9069112).box(-.98,at+.37,t+5.42,.6,.72,.04,9069112).box(-.98,at+.37,t+6.38,.6,.72,.04,9069112).box(-1,at+.77,t+5.8,.3,.02,.22,15789280);for(let s=t+.6;s<t+6.4;s+=1.2)i.box(-1.3,at+1,s,.05,1.9,.06,9278356)}var A0={id:"BC",nazov:"Kup\xE9ov\xFD voze\u0148 2. triedy",napis:["2","B  kup\xE9"],obsad:.55,...Gr({})},R0={id:"A",nazov:"Kup\xE9ov\xFD voze\u0148 1. triedy",napis:["1","A  1. trieda, kup\xE9"],obsad:.4,...Gr({farba:8004152,drevo:8213555,pas:Bg,seed:33,prva:!0,zaves:8004144,kob:5906480})},C0={id:"BDS",nazov:"Slu\u017Eobn\xFD voze\u0148 s bato\u017Einov\xFDm oddielom",napis:["2","BDs  bicykle a bato\u017Eina"],obsad:.5,...Gr({n:6,seed:45,farba:3107418,zaves:3107418})},P0={id:"LE",nazov:"Le\u017Eadlov\xFD voze\u0148",napis:["2","Bc  le\u017Eadlov\xFD voze\u0148"],obsad:0,lozka:.6,...Gr({druh:"lez",pas:T0,seed:57,zaves:3099256,kob:3359836})},I0={id:"WL",nazov:"L\xF4\u017Ekov\xFD voze\u0148",napis:["","WLAB  l\xF4\u017Ekov\xFD voze\u0148"],obsad:0,lozka:.55,...Gr({druh:"loz",drevo:10119998,pas:T0,seed:69,zaves:5913182,kob:3814224})};var L0=[...On(0,6),...On(7,9,.8,2.5,2.98)],D0=On(),ya=9067059,z0={id:"WR",nazov:"Re\u0161taura\u010Dn\xFD voze\u0148",napis:["","RE\u0160TAURA\u010CN\xDD VOZE\u0147"],obsad:.62,jedia:!0,zad:[[-.42,.66],[.5,1.34]],exterier:()=>Ys({L:L0,P:D0,pas:[[.96,1.5,kn],[1.5,1.58,fi],[1.58,3.2,kn],[3.2,3.34,fi]]}),svetla:()=>$s([-.1],-8.4,2.8),interier(){let i=Zs({L:L0,P:D0,zad:[[-.42,.66],[.5,1.34]],koberec:[7216935,.22],zaves:11570492,steny:15326400,spodok:ya}),t=[],e=(n,s,r)=>{i.box(n,at+.45,s,.42,.07,.42,9187124).box(n,at+.78,s-r*.21,.4,.44,.045,ya,0,-r*.1).box(n,at+.8,s-r*.185,.3,.32,.03,9187124,0,-r*.1);for(let o of[-1,1])for(let a of[-1,1])i.rod([n+o*.17,at,s+a*.17],[n+o*.17,at+.43,s+a*.17],.016,4861723,6);t.push({x:n,z:s,ry:r>0?Math.PI:0})};for(let n=0;n<6;n++){let s=Ue(n);for(let[r,o,a]of[[-.83,.98,[-1.07,-.58]],[1.03,.56,[1.02]]]){i.box(r,at+.73,s,o,.035,.74,16184298).box(r,at+.62,s-.375,o,.22,.012,15460058).box(r,at+.62,s+.375,o,.22,.012,15460058).box(r<0?r+o/2:r-o/2,at+.62,s,.012,.22,.75,15130834).rod([r,at,s],[r,at+.7,s],.04,4861723,10);let l=r<0?-1.2:1.2;i.rod([l,at+.75,s],[l,at+.92,s],.012,13214282,8).rod([l,at+.9,s],[l,at+1.02,s],.06,16768922,14).rod([l*.92,at+.75,s+.13],[l*.92,at+.85,s+.13],.025,15789798,10),i.box(l*.92,at+.88,s+.13,.05,.05,.05,12857914);for(let c of a)for(let h of[-1,1])e(c,s-h*.62,h),i.rod([c,at+.75,s-h*.2],[c,at+.765,s-h*.2],.115,16777215,20).rod([c,at+.765,s-h*.2],[c,at+.785,s-h*.2],.075,[11563052,6983482,13214282,10238498][(n*3+c*10+h+40|0)%4],12).rod([c+h*.15,at+.75,s-h*.05],[c+h*.15,at+.88,s-h*.05],.03,n%2?14263610:11128800,10)}}i.box(-.42,at+.53,3.95,1.82,1.06,.5,ya).box(-.42,at+1.08,3.93,1.9,.05,.6,2827040).box(-.42,at+.25,3.68,1.8,.03,.03,13214282);for(let n=0;n<6;n++)i.box(-1.2+n*.3,at+.6,3.695,.24,.7,.012,10250813);i.rod([-.75,at+1.1,3.95],[-.75,at+1.42,3.95],.035,14201946,12).rod([-.87,at+1.42,3.95],[-.63,at+1.42,3.95],.035,14201946,12);for(let n of[-.84,-.75,-.66])i.rod([n,at+1.42,3.92],[n,at+1.55,3.92],.014,1907997,8);i.box(.1,at+1.24,4,.36,.28,.32,10331045).box(.1,at+1.2,3.83,.2,.1,.05,2500907);for(let n=0;n<5;n++)i.rod([-.45+n*.09,at+1.1,3.8],[-.45+n*.09,at+1.21,3.8],.032,15266034,10);i.box(-.37,2.34,5.35,1.94,2.2,.06,14272932);for(let n of[2.35,2.7,3.05]){i.box(-.6,n,5.2,1.3,.03,.24,ya);for(let s=0;s<13;s++)i.rod([-1.2+s*.1,n+.015,5.2],[-1.2+s*.1,n+.2,5.2],.03,[3107642,8010268,14271098,9184304,10470608][(s*7+(n*10|0))%5],8).rod([-1.2+s*.1,n+.2,5.2],[-1.2+s*.1,n+.27,5.2],.011,2763306,6)}i.box(.33,2.3,5.31,.6,2,.03,10331045).box(.33,2.8,5.29,.24,.3,.02,2765366),i.box(.6,2.34,7.35,.05,2.2,4,14272932),i.box(.57,2.3,7.3,.03,2,.7,10331045);for(let n of[6.2,8.4])i.box(.635,2.6,n,.02,.5,.8,4026255).box(.64,2.5,n,.02,.16,.74,5208642);i.box(-1.05,at+.45,7.3,.55,.9,3.6,11844283).box(-1.05,at+.92,7.3,.6,.04,3.6,9278356);for(let n of[6.2,6.7])i.rod([-1,at+.95,n],[-1,at+1.12,n],.13,7172724,16);return i.rod([1.27,2,3],[1.27,2,9.2],.017,De,8),{b:i,S:t,stoja:[[-.35,4.6,0,{hore:15921386,dole:2236966,zastera:1,zena:!0,vlasy:4861984}],[-.35,7,Math.PI/2,{hore:16184816,dole:5593436,zastera:1,zena:!1,vlasy:2759700}]]}},os:[[-11.9,0],[-10.6,0],[-9.3,.22],[2.4,.22],[3.2,.96],[10.5,.96],[10.9,.1],[11.9,0]],chodba:[[-.15,.48,-10.8,3.4],[0,1.2,2.2,3.45],[.74,1.2,2.4,10.8]]};var th=(i,t=64,e=64)=>{let n=document.createElement("canvas");n.width=t,n.height=e,i(n.getContext("2d"),t,e);let s=new Se(n);return s.colorSpace=de,s},Wr=th(i=>{let t=i.createRadialGradient(32,32,1,32,32,31);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,255,255,.55)"),t.addColorStop(.5,"rgba(255,255,255,.14)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,64,64)}),U0=th((i,t,e)=>{for(let n=0;n<e;n++){let s=1-n/e,r=(.16+.34*s)*t,o=i.createLinearGradient(t/2-r,0,t/2+r,0),a=Math.pow(1-s,1.4)*.8;o.addColorStop(0,"rgba(255,240,210,0)"),o.addColorStop(.5,`rgba(255,240,210,${a})`),o.addColorStop(1,"rgba(255,240,210,0)"),i.fillStyle=o,i.fillRect(0,n,t,1)}},64,128),Vg=th((i,t,e)=>{for(let n=0;n<9;n++){let s=(n+.5)*t/9;for(let r=0;r<e;r++){let o=r/e;i.fillStyle=`rgba(255,214,150,${.75*(1-o)**1.6})`,i.fillRect(s-t/26*(1+o*.7),r,t/13*(1+o*.7),1)}}},256,64),Ni=i=>({transparent:!0,depthWrite:!1,blending:Oo,fog:!1,...i}),rv=new Rr(Ni({map:Wr,color:16773327})),ov=new Rr(Ni({map:Wr,color:16722456})),av=new be(Ni({map:U0,side:Pe})),Gg=new be(Ni({map:Vg,side:Pe,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),Wg=(()=>{let i=[],t=[],e=[];for(let s of[-1,1]){let r=i.length/3;i.push(s*1.5,-.12,-11,s*1.5,-.12,11,s*5.6,-.5,11,s*5.6,-.5,-11),t.push(0,1,1,1,1,0,0,0),e.push(r,r+1,r+2,r,r+2,r+3)}let n=new ge;return n.setAttribute("position",new Ht(i,3)),n.setAttribute("uv",new Ht(t,2)),n.setIndex(e),n})(),N0=()=>{let i=new gt(Wg,Gg);return i.renderOrder=2,i};var cv=new G;function F0(i,t){let e=new Me(4.6,17).rotateX(-Math.PI/2).translate(0,.09,-8.8),n=new yn(e,new be(Ni({map:U0,opacity:.5,side:Pe,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),t);n.count=0,n.frustumCulled=!1,n.renderOrder=2;let s=new ge,r=new Float32Array(t*12),o=new Float32Array(t*12);s.setAttribute("position",new Ye(r,3)),s.setAttribute("color",new Ye(o,3)),s.setDrawRange(0,0);let a=new Os({map:Wr,size:1.7,vertexColors:!0,...Ni({})});a.onBeforeCompile=u=>{u.vertexShader=u.vertexShader.replace("#include <logdepthbuf_vertex>",`gl_PointSize=max(gl_PointSize,4.0);
#include <logdepthbuf_vertex>`)};let l=new Pr(s,a);l.frustumCulled=!1,i.add(n,l);let c=0,h=0;return{zac(u,f){c=h=0;for(let p of[n,l])p.position.set(u,0,f)},auto(u,f,p,d,g,x,m,v,_){if(c>=t)return;n.setMatrixAt(c++,u);let y=(v*g+_*x)/(Math.hypot(v,_)||1),D=y>0,A=D?1:-1,C=Math.min(1,Math.abs(y)*1.6);for(let L of[-.66,.66])r.set([f+g*m*A-x*L,p+(D?.66:.8),d+x*m*A+g*L],h*3),o.set(D?[C,C*.92,C*.74]:[C*.75,C*.08,C*.04],h*3),h++},hotovo(){n.count=c,n.instanceMatrix.needsUpdate=!0,s.setDrawRange(0,h),s.attributes.position.needsUpdate=s.attributes.color.needsUpdate=!0}}}var k0=new Os({map:Wr,color:16763267,size:6,...Ni({})});k0.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <logdepthbuf_vertex>",`gl_PointSize=max(gl_PointSize,7.0);
#include <logdepthbuf_vertex>`)};var Xg=new be(Ni({map:Wr,color:16758629,opacity:.42,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));function O0(i){let t=new ie,e=new Float32Array(i.length*3),n=[],s=[],r=[],o=9;i.forEach(([h,u,f,p],d)=>{e.set([h,u,f],d*3);let g=n.length/3;Array.isArray(p[0])?n.push(...p[0],...p[1],...p[2],...p[3]):n.push(h-o,p[0]+.14,f-o,h+o,p[1]+.14,f-o,h+o,p[2]+.14,f+o,h-o,p[3]+.14,f+o),s.push(0,0,1,0,1,1,0,1),r.push(g,g+2,g+1,g,g+3,g+2)});let a=new ge;a.setAttribute("position",new Ye(e,3));let l=new ge;l.setAttribute("position",new Ht(n,3)),l.setAttribute("uv",new Ht(s,2)),l.setIndex(r);let c=new gt(l,Xg);return c.renderOrder=1,t.add(new Pr(a,k0),c),t}var Xr=[{l:4.2},{l:4.7},{l:5.6},{l:8.5},{l:11.8}],ba=[15330028,12172738,2764081,6120555,10231583,2047866,3104575,13218426,8006172,4157338],as=16777215,En=1054235,qg=855310,Bn=1776670;function Ea(i,t,e,n=.32){for(let s of[-1,1])for(let r of e)i.rod([s*(t-.2),n,r],[s*(t+.005),n,r],n,qg,14),i.rod([s*(t+.005),n,r],[s*(t+.012),n,r],n*.6,9343636,10)}function eh(i,t,e,n,s=0){let r=t.length;for(let a=0;a<r;a++){let[l,c]=t[a],[h,u]=t[(a+1)%r],f=p=>e-s*Math.max(0,p-.9);i.quad([-f(c),c,l],[-f(u),u,h],[f(u),u,h],[f(c),c,l],n)}let o=[t.reduce((a,l)=>a+l[0],0)/r,t.reduce((a,l)=>a+l[1],0)/r];for(let a of[-1,1])for(let l=0;l<r;l++){let[c,h]=t[l],[u,f]=t[(l+1)%r],p=m=>a*(e-s*Math.max(0,m-.9)),d=[p(h),h,c],g=[p(f),f,u],x=[p(o[1]),o[1],o[0]];a>0?i.tri(x,d,g,n):i.tri(x,g,d,n)}}function Ma(i){let t=new kt,e=i?2.35:2.1,n=.88,s=i?e-.12:e-.35;eh(t,[[-e,.32],[-e,.68],[-e+.12,.8],[-.98,.98],[e-.06,1],[e,.75],[e,.32]],n,as),eh(t,[[-1,.95],[-.32,1.42],[s-.55,1.46],[s,.98]],n-.03,as,.24);let r=(o,a,l)=>[l*(n-.02-.24*Math.max(0,a-.9)),a,o];for(let o of[-1,1]){let a=[r(-.86,1.01,o),r(s-.14,1.01,o),r(s-.6,1.38,o),r(-.32,1.38,o)];o>0?t.quad(a[1],a[0],a[3],a[2],En):t.quad(...a,En),t.box(o*(n-.05),1.18,.32,.06,.4,.06,as),t.box(o*(n+.06),1.03,-.72,.14,.1,.08,Bn)}t.quad([.74,1.01,-.95],[-.74,1.01,-.95],[-.68,1.385,-.4],[.68,1.385,-.4],En),t.quad([-.72,1.03,s+0],[.72,1.03,s+0],[.66,1.4,s-.52],[-.66,1.4,s-.52],En),t.box(0,.36,-e,1.7,.16,.08,Bn).box(0,.36,e,1.7,.16,.08,Bn).box(0,.56,-e-.005,.8,.12,.03,Bn).box(0,.5,e+.01,.5,.11,.02,as);for(let o of[-1,1])t.box(o*.66,.66,-e+0,.32,.13,.06,16053486).box(o*.7,.78,e-.02,.24,.16,.06,11541524);return Ea(t,n,[-1.32,1.3]),t.build()}function Yg(){let i=new kt,t=.98;eh(i,[[-2.8,.4],[-2.8,.95],[-2.2,1.25],[-1.55,2.2],[2.75,2.25],[2.8,.4]],t,as),i.quad([.86,1.32,-2.17],[-.86,1.32,-2.17],[-.84,2.08,-1.65],[.84,2.08,-1.65],En);for(let e of[-1,1])i.box(e*.985,1.68,-1.05,.02,.56,.8,En).box(e*1.08,1.45,-1.75,.16,.3,.1,Bn).box(e*.75,.86,-2.79,.3,.2,.06,16053486).box(e*.88,1.15,2.8,.14,.5,.04,11541524);return i.box(0,.45,-2.8,1.9,.25,.1,Bn).box(0,.45,2.8,1.9,.2,.1,Bn),Ea(i,t,[-1.85,1.75],.35),i.build()}function Zg(){let i=new kt;i.box(0,2.15,.95,2.45,2.5,6.3,15263972).box(0,.85,.6,.9,.2,7,Bn).box(0,1.75,-3.35,2.3,2.1,1.7,as).box(0,2.15,-4.21,2.05,.85,.04,En).box(0,.75,-4.2,2.3,.35,.12,Bn);for(let t of[-1,1])i.box(t*1.16,2.1,-3.55,.02,.7,.8,En).box(t*1.3,2.1,-4.1,.2,.5,.12,Bn).box(t*.85,.98,-4.23,.35,.18,.05,16053486).box(t*1,.9,4.12,.3,.16,.05,11541524);return Ea(i,1.2,[-3.2,1.9,2.95],.48),i.build()}function $g(){let i=new kt,t=1.27;i.box(0,1.75,0,2.54,2.75,11.8,as).box(0,.45,0,2.5,.2,11.7,Bn).box(0,1.95,-5.905,2.3,1.5,.03,En).box(0,2.1,5.905,2.1,1.1,.03,En).box(0,2.92,-5.91,1.5,.24,.03,14191134);for(let e of[-1,1]){for(let n=0;n<7;n++)i.box(e*1.275,2.1,-4.6+n*1.55,.02,1.05,1.4,En);i.box(e*1,.85,-5.91,.35,.2,.04,16053486).box(e*1.1,1,5.91,.2,.4,.04,11541524)}for(let e of[-4.9,.6])i.box(1.28,1.6,e,.025,2.1,1.1,En);return Ea(i,t,[-3.3,2.7],.48),i.build()}var Ks=class{constructor(t,e,n=!0){this.scene=t,this.max=e,this.mat=new ae({vertexColors:!0,roughness:.35,metalness:.25}),this.m=[Ma(!1),Ma(!0),Yg(),Zg(),$g()].map(o=>{let a=new yn(o,this.mat,e);return a.count=0,a.frustumCulled=!1,a.castShadow=n,a.receiveShadow=!0,a.setColorAt(0,new Ft(1,1,1)),t.add(a),a});let s=new kt;for(let o of[-1,1])s.box(o*.66,.66,0,.3,.14,.02,16774095);let r=new kt;for(let o of[-1,1])r.box(o*.7,.8,0,.24,.14,.02,16720400);this.lm=[s,r].map(o=>{let a=new yn(o.build(),new be({vertexColors:!0,fog:!1}),e*2);return a.count=0,a.frustumCulled=!1,t.add(a),a}),this.sv=F0(t,e),this._m=new Et,this._q=new ke,this._e=new Ve(0,0,0,"YXZ"),this._p=new G,this._1=new G(1,1,1),this._c=new Ft}draw(t,e,n,s,r){this.sv.zac(e,n);let o=this.m.map(()=>0),a=new G,l=0;for(let c of t){if(o[c.k]>=this.max)continue;let h=o[c.k]++,u=this.m[c.k];if(this._q.setFromEuler(this._e.set(c.p||0,c.a,0)),this._m.compose(this._p.set(c.x-e,c.y,c.z-n),this._q,this._1),u.setMatrixAt(h,this._m),u.setColorAt(h,this._c.setHex(c.c)),s&&!c.off&&l<this.max*2){let f=Xr[c.k].l/2+.03,p=-Math.sin(c.a),d=-Math.cos(c.a),g=r?r.x-c.x:1,x=r?r.z-c.z:1;g*g+x*x<14e5&&(this._m.compose(a.set(c.x-e+p*f,c.y,c.z-n+d*f),this._q,this._1),this.sv.auto(this._m,c.x-e,c.y+(c.k>1?.2:0),c.z-n,p,d,f+.05,g,x));for(let[m,v]of[[0,1],[1,-1]])this._m.compose(a.set(c.x-e+p*f*v,c.y+(c.k>1?.2:0),c.z-n+d*f*v),this._q,this._1),this.lm[m].setMatrixAt(l,this._m);l++}}this.sv.hotovo(),this.m.forEach((c,h)=>{c.count=o[h],c.position.set(e,0,n),c.instanceMatrix.needsUpdate=!0,c.instanceColor.needsUpdate=!0}),this.lm.forEach(c=>{c.count=l,c.position.set(e,0,n),c.instanceMatrix.needsUpdate=!0})}clear(){this.sv.zac(0,0),this.sv.hotovo();for(let t of[...this.m,...this.lm])t.count=0}};var hn=2369578,nh=7224105,V0=4153162,Jg=12172731,jn=9278356;function js(i,t,e=2.7){let n=new kt,s=i/2-.62;n.box(0,1.05,0,.5,.34,2*s,hn).box(0,1.13,0,e,.1,2*s,hn);for(let r of[-1,1]){n.box(r*(e/2-.06),1.08,0,.12,.26,2*s,t);for(let o of[-1,1])n.rod([r*.875,1.05,o*s],[r*.875,1.05,o*(i/2-.07)],.09,hn,12).rod([r*.875,1.05,o*(i/2-.07)],[r*.875,1.05,o*(i/2-.01)],.23,3883075,16),n.box(r*(e/2-.12),.62,o*(s-.35),.3,.03,.36,hn).box(r*(e/2-.02),.8,o*(s-.35),.03,.4,.03,hn)}for(let r of[-1,1])n.box(0,1.05,r*s,e,.36,.1,t),n.rod([0,1,r*s],[0,.95,r*(i/2+.05)],.05,hn,8).rod([0,1,r*(i/2)],[0,.6,r*(i/2-.02)],.035,hn,8),n.rod([.4,.98,r*s],[.36,.6,r*(i/2-.1)],.028,hn,6);return n.box(.7,.75,.8,.5,.3,.7,3356730).rod([-.5,.72,-.9],[-.5,.72,.5],.17,4870227,12),n}function Kg(i,t,e,n,s,r,o){let l=Math.round(e/.55),c=[],h=new Ft(r);for(let u=0;u<=l;u++){c.push([]);for(let f=0;f<=9;f++){let p=Math.abs(f/9*2-1),d=Math.abs(u/l*2-1);c[u].push(n+s*(1-p*p)*(1-d**6)*(.72+.28*Math.sin(u*.9)**2)+(o()-.5)*.16)}}for(let u=0;u<l;u++)for(let f=0;f<9;f++){let p=y=>-t/2+t*y/9,d=y=>-e/2+e*y/l,g=[p(f),c[u][f],d(u)],x=[p(f+1),c[u][f+1],d(u)],m=[p(f+1),c[u+1][f+1],d(u+1)],v=[p(f),c[u+1][f],d(u+1)],_=y=>h.clone().multiplyScalar(y).getHex();i.tri(g,v,m,_(.75+o()*.5)),i.tri(g,m,x,_(.75+o()*.5))}}function B0(i,t,e,n,s){let r=bn(i*100|0),o=js(i,t),a=i-1.3,l=1.18,c=l+e;o.box(0,l,0,2.7,.06,a,3811874);for(let h of[-1,1]){o.box(h*1.4,(l+c)/2,0,.05,e,a,t).box(h*1.43,c,0,.12,.1,a+.06,t);for(let u=0;u<=9;u++)o.box(h*1.45,(l+c)/2,-a/2+a*u/9,.09,e,.09,t);for(let u of[-.22,.22])for(let f of[.25,.6])o.box(h*1.46,l+e*f,u*a,.05,.05,a*.21,2895664)}for(let h of[-1,1]){o.box(0,(l+c)/2,h*a/2,2.84,e,.05,t).box(0,c,h*a/2,2.9,.1,.1,t);for(let u of[-.9,-.3,.3,.9])o.box(u,(l+c)/2,h*(a/2+.05),.08,e,.07,t)}return Kg(o,2.74,a-.06,c-.3,s,n,r),o}function H0(i,t){let n=js(14.5,hn,2.5),s=11.6,r=2.72,o=1.42,a=(l,c)=>new Et().makeScale(o,o,.42).setPosition(0,r,l*c);n.geo(new Le(o,o,s,40,1,!0),i,new Et().makeRotationX(Math.PI/2).setPosition(0,r,0));for(let l of[-1,1])n.geo(new Un(1,32,16),i,a(s/2,l));n.geo(new Le(o+.012,o+.012,.5,40,1,!0),t,new Et().makeRotationX(Math.PI/2).setPosition(0,r,0));for(let l of[-4.4,-2.1,2.1,4.4])n.geo(new Le(o+.02,o+.02,.07,40,1,!0),jn,new Et().makeRotationX(Math.PI/2).setPosition(0,r,l));for(let l of[-4.4,4.4])for(let c of[-1,1])n.box(c*.85,1.42,l,.5,.5,.5,hn,0).box(c*.62,1.3,l,.9,.24,.4,hn);n.rod([0,r+o-.1,0],[0,r+o+.2,0],.34,i,22).rod([0,r+o+.2,0],[0,r+o+.25,0],.38,jn,22),n.box(0,r+o+.03,1.4,.7,.03,1.9,jn).box(0,r+o+.03,-1.4,.7,.03,1.9,jn);for(let l of[-1,1]){n.rod([l*.35,r+o+.5,-2.3],[l*.35,r+o+.5,2.3],.018,jn,6);for(let c of[-2.3,.9,-.9,2.3])n.rod([l*.35,r+o,c],[l*.35,r+o+.5,c],.016,jn,6)}for(let l of[-1,1]){for(let c of[-.2,.2])n.rod([l*1.52,1.2,l*.6+c],[l*.45,r+o+.1,l*.6+c],.018,jn,6);for(let c=0;c<9;c++){let h=c/9;n.rod([l*(1.52-1.07*h),1.2+(r+o-1.1)*h,l*.6-.2],[l*(1.52-1.07*h),1.2+(r+o-1.1)*h,l*.6+.2],.013,jn,6)}n.box(l*1.43,r,2.9,.02,.42,.42,15233820).box(l*1.443,r,2.9,.01,.03,.4,1118481)}return n.rod([0,.95,0],[0,1.3,0],.12,jn,12).rod([-1.2,.95,0],[1.2,.95,0],.07,jn,10),n}function jg(){let t=nh,e=js(16.5,t),n=16.5-1.3,s=1.18,r=3.42;e.box(0,(s+r)/2,0,2.78,r-s,n,t);let o=10;for(let a=0;a<o;a++){let l=u=>{let f=u/o*Math.PI;return[Math.cos(f)*1.44,r+Math.sin(f)*.62]},c=l(a),h=l(a+1);e.quad([c[0],c[1],n/2+.05],[c[0],c[1],-n/2-.05],[h[0],h[1],-n/2-.05],[h[0],h[1],n/2+.05],11120043);for(let u of[-1,1]){let f=[[0,r,u*n/2],[c[0],c[1],u*(n/2+.03)],[h[0],h[1],u*(n/2+.03)]];e.tri(...u>0?f:[f[0],f[2],f[1]],t)}}for(let a of[-1,1]){for(let l=-n/2+.1;l<n/2;l+=.3)Math.abs(l)>1.85&&e.box(a*1.4,(s+r)/2,l,.05,r-s-.12,.13,t);for(let l of[-1,1]){e.box(a*1.44,2.3,l*.92,.07,2.1,1.8,Jg);for(let c=-3;c<=3;c++)e.box(a*1.48,2.3,l*.92+c*.25,.02,2,.04,10330528);e.box(a*1.42,3.05,l*5.2,.05,.4,.9,3811874);for(let c=0;c<5;c++)e.box(a*1.45,2.9+c*.075,l*5.2,.03,.03,.86,8014392)}e.box(a*1.48,3.38,0,.06,.06,7.4,hn).box(a*1.48,1.22,0,.06,.06,7.4,hn).rod([a*1.52,1.9,0],[a*1.52,2.8,0],.025,hn,8)}for(let a of[-1,1])for(let l of[-.95,-.35,.35,.95])e.box(l,2.3,a*(n/2+.03),.09,2.2,.06,5910304);return e}function Qg(){let t=js(19.74,V0,2.5),e=bn(77),n=[2056090,11743263,3111498,14256670,9080722,8006234],s=e()*6|0;for(let r of[-6.15,0,6.15]){let o=n[s=(s+1+(e()*4|0))%6],a=1.2+1.3,l=new Ft(o).multiplyScalar(.72).getHex();t.box(0,a,r,2.34,2.5,6,o);for(let c of[-1,1]){for(let h=0;h<20;h++)t.box(c*1.19,a,r-2.8+h*.295,.05,2.28,.15,o);for(let h of[-1.24,1.24])t.box(c*1.2,a+h,r,.09,.13,6.06,l);for(let h of[-1,1])t.box(c*1.18,a,r+h*3,.12,2.6,.12,l);t.box(c*1.222,a+.7,r+1.6,.012,.36,1.7,15921386);for(let h of[.3,.75])t.rod([c*h,a-1.15,r+3.04],[c*h,a+1.15,r+3.04],.02,13225423,6)}for(let c=0;c<8;c++)t.box(-1+c*.29,a,r-3.01,.15,2.3,.04,o);t.box(0,a,r+3.02,.03,2.4,.03,l)}return t}function t2(){let t=js(19.9,nh),e=bn(31),n=[7031344,8017464,6045737,8675391];t.box(0,1.2,0,2.7,.06,19.9-1.3,4864556);for(let s of[-4.6,4.6]){for(let a of[-1,1])for(let l of[-3.4,-1.2,1.2,3.4])t.box(a*1.36,2.2,s+l,.09,2.1,.12,3883075);let r=1.42,o=7;for(let a=0;a<6;a++){for(let l=0;l<o;l++){let c=(l-(o-1)/2)*.37+(e()-.5)*.04,h=.165+e()*.035,u=4.05+e()*.25,f=n[e()*4|0],p=(e()-.5)*.2;t.rod([c,r,s-u+p],[c,r,s+u+p],h,f,9);for(let d of[-1,1])t.rod([c,r,s+d*u+p],[c,r,s+d*(u+.012)+p],h*.93,14268552,9)}r+=.325,o=a%2?7:6}}return t}function e2(){let t=js(20.4,10133666,2.7),e=bn(91),n=20.4-1.3,s=Ma(!1),r=s.attributes.position,o=s.attributes.normal,a=s.attributes.color,l=[[.75,.08,.06],[.1,.22,.5],[.82,.82,.8],[.06,.06,.07],[.35,.38,.4],[.1,.36,.2]];t.box(0,1.2,0,2.7,.05,n,5593435).box(0,2.98,0,2.7,.06,n,10133666);for(let c of[-1,1]){for(let h=0;h<=6;h++)t.box(c*1.36,2.2,-n/2+n*h/6,.09,2.1,.12,10133666);for(let h of[2.98,3.4])t.box(c*1.38,h,0,.05,.1,n,10133666)}for(let c of[1.225,3.01])for(let h=0;h<4;h++){let u=-n/2+n*(h+.5)/4,f=l[e()*6|0];for(let p=0;p<r.count;p++){t.p.push(r.getX(p),r.getY(p)+c,r.getZ(p)+u),t.n.push(o.getX(p),o.getY(p),o.getZ(p));let d=a.getX(p)>.5&&Math.abs(a.getX(p)-a.getZ(p))<.05;t.c.push(...d?f:[a.getX(p),a.getY(p),a.getZ(p)])}}return t}var Fi=(i,t,e,n,s,r,o)=>({id:i,nazov:t,napis:["",e],nakl:!0,obsad:0,roz:{len:n,bogie:s,wheel:.46,mass:r,brake:r*.85},exterier:()=>({telo:o().build()})}),ih={EAS:Fi("EAS","Vysokostenn\xFD voze\u0148 s uhl\xEDm","Eas",14.04,4.5,78e3,()=>B0(14.04,nh,1.95,1842206,.5)),FAL:Fi("FAL","V\xFDsypn\xFD voze\u0148 so \u0161trkom","Falls",12.54,3.8,8e4,()=>B0(12.54,V0,1.5,10130828,.75)),ZAS:Fi("ZAS","Cisterna","Zas",14.5,4.7,76e3,()=>H0(13225163,2382246)),ZAE:Fi("ZAE","Cisterna, \u010Dierna","Zaes",14.5,4.7,78e3,()=>H0(2500907,15233820)),GAG:Fi("GAG","Kryt\xFD voze\u0148","Gags",16.5,5.5,6e4,jg),SGS:Fi("SGS","Plo\u0161inov\xFD voze\u0148 s kontajnermi","Sgnss",19.74,7.1,74e3,Qg),RES:Fi("RES","Plo\u0161inov\xFD voze\u0148 s drevom","Roos",19.9,7.45,72e3,t2),LAA:Fi("LAA","Voze\u0148 na aut\xE1","Laaers",20.4,7.3,38e3,e2)};var mn={B:S0,BC:A0,BDS:C0,WR:z0,AP:w0,A:R0,LE:P0,WL:I0,...ih},sh={B:"velkopriestorovy.js",AP:"velkopriestorovy.js",BC:"kupe.js",A:"kupe.js",BDS:"kupe.js",LE:"kupe.js",WL:"kupe.js",WR:"restauracny.js",...Object.fromEntries(Object.keys(ih).map(i=>[i,"nakladne.js"]))},G0=[{id:"osobny",nazov:"Osobn\xFD vlak, 8 voz\u0148ov",voz:["B","B","BC","BC","BDS","WR","AP","A"]},{id:"dlhy",nazov:"Dlh\xFD r\xFDchlik, 12 voz\u0148ov",voz:["B","B","B","B","BC","BC","BC","BDS","WR","AP","AP","A"]},{id:"ic",nazov:"IC \u0160ari\u0161, 8 voz\u0148ov",voz:["B","B","B","BC","BDS","WR","AP","A"]},{id:"nocny",nazov:"No\u010Dn\xFD r\xFDchlik, 8 voz\u0148ov",voz:["B","BC","BDS","LE","LE","WL","WL","LAA"]},{id:"nakladny",nazov:"N\xE1kladn\xFD vlak, 16 voz\u0148ov",voz:["EAS","EAS","EAS","FAL","FAL","ZAS","ZAE","ZAS","GAG","GAG","SGS","SGS","RES","RES","LAA","LAA"]},{id:"uhlie",nazov:"Uho\u013En\xFD vlak, 18 voz\u0148ov",voz:Array(18).fill("EAS")},{id:"kontajnery",nazov:"Kontajnerov\xFD vlak, 14 voz\u0148ov",voz:Array(14).fill("SGS")},{id:"cisterny",nazov:"Cisternov\xFD vlak, 14 voz\u0148ov",voz:["ZAE","ZAE","ZAS","ZAS","ZAE","ZAE","ZAS","ZAE","ZAE","ZAS","ZAS","ZAE","ZAE","ZAE"]},{id:"kratky",nazov:"Kr\xE1tky vlak, 2 vozne",voz:["B","BC"]},{id:"sam",nazov:"Len ru\u0161e\u0148",voz:[]}];var qr=new Ft,n2=i=>"#"+i.toString(16).padStart(6,"0"),rh=i=>typeof i=="string"&&/^#[0-9a-f]{6}$/i.test(i),W0=i=>parseInt(i.slice(1),16),Sa=i=>[i>>16,i>>8&255,i&255],i2=i=>{let[t,e,n]=Sa(W0(i));return(t*.299+e*.587+n*.114)/255},s2=(i,t,e)=>{let n=Math.max(...Sa(e))/Math.max(1,...Sa(t)),[s,r,o]=Sa(i).map(a=>Math.min(255,Math.round(a*n)));return s<<16|r<<8|o};function r2(i){if(i.userData.skup)return i.userData.skup;let t=i.attributes.color.array,e=new Map;for(let n=0;n<t.length;n+=3){let s=qr.setRGB(t[n],t[n+1],t[n+2]).getHex(),r=e.get(s);r||e.set(s,r=[]),r.push(n)}return i.userData.skup=e}function oh(i,t){let e=i.attributes.color,n=e.array,s=r2(i),r=i.userData.zmenene||new Set,o=new Set;for(let a of new Set([...r,...t.keys()])){let l=s.get(a);if(!l)continue;let c=t.has(a)?t.get(a):a;c!==a&&o.add(a),qr.setHex(c);for(let h of l)n[h]=qr.r,n[h+1]=qr.g,n[h+2]=qr.b}(r.size||o.size)&&(e.needsUpdate=!0),i.userData.zmenene=o}function o2(i,t){let e={};for(let n of i.farby||[])e[n.id]=[t,i.zakladFarby].map(s=>s&&s[n.id]).find(rh)||n2(n.diely[0]);return e}function X0(i,t,e){let n=o2(t,e),s=new Map;for(let r of t.farby||[])for(let o of r.diely){let a=W0(n[r.id]);s.set(o,a===r.diely[0]?o:s2(a,r.diely[0],o))}for(let r of[i.body,...i.bogies])r.traverse(o=>{o.isMesh&&o.geometry.attributes.color&&!o.material.isMeshBasicMaterial&&oh(o.geometry,s)});for(let[r,o]of i.napisy||[])r.material.color.set(i2(n[o])>.55?"#26221c":"#f0e6cc");return n}var Ta={uLit:{value:.2},uCas:{value:0}},tr=new ze({vertexColors:!0});tr.onBeforeCompile=i=>{Object.assign(i.uniforms,Ta),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform float uLit;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vec3(1.0,0.93,0.8) * uLit;`)};tr.customProgramCacheKey=()=>"vagon";var Qs=new ze({vertexColors:!0});Qs.onBeforeCompile=i=>{tr.onBeforeCompile(i),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 pa; uniform float uCas;
mat2 otoc(){float f=sin(uCas*0.23+pa.w*1.7)+sin(uCas*0.11+pa.w*3.1);float a=pa.w<0.5?0.0:0.42*smoothstep(0.35,1.1,abs(f))*sign(f);return mat2(cos(a),-sin(a),sin(a),cos(a));}`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
objectNormal.xz=otoc()*objectNormal.xz;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.xz=pa.xz+otoc()*(transformed.xz-pa.xz);`)};Qs.customProgramCacheKey=()=>"ludia";var q0=new ae({vertexColors:!0,roughness:.4,metalness:.08}),Y0=new ae({color:2110266,transparent:!0,opacity:.3,roughness:.05,metalness:.6,depthWrite:!1}),a2=new ae({vertexColors:!0,roughness:.08,metalness:.5}),Z0=new be({vertexColors:!0}),$0={},c2=i=>$0[i]||($0[i]=p0(i)),l2=new ze({color:10467519,transparent:!0,opacity:.16,depthWrite:!1,side:Pe}),h2=new Me(1,1.02),wa={};function u2(i){if(wa[i])return wa[i];let t=mn[i],e=t.exterier();if(t.nove&&t.nove.size&&oh(e.telo,t.nove),t.nakl)return wa[i]={m:t,telo:e.telo,S:[],stoja:[],lezia:[],napis:J0(t)};let n=t.interier();return wa[i]={m:t,telo:e.telo,sklo:e.sklo,vn:n.b.build(),sv:t.svetla(),S:n.S,stoja:n.stoja||[],lezia:n.lezia||[],napis:J0(t)}}function J0(i){let t=[],e=(r,o,a)=>{let l=document.createElement("canvas");l.height=64;let c=l.getContext("2d");c.font="700 52px Arial",l.width=Math.ceil(c.measureText(r).width)+12,c=l.getContext("2d"),c.font="700 52px Arial",c.fillStyle=a,c.textBaseline="middle",c.fillText(r,6,34);let h=new Se(l);return h.colorSpace=de,h.anisotropy=8,[new Me(o*l.width/64,o),new ae({map:h,transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2})]},n=i.napis[0]?e(i.napis[0],.3,"#b3151b"):null,s=e(i.napis[1],i.jedia?.24:.16,"#f0e6cc");for(let r of[-1,1]){if(n)for(let o of[-1,1])t.push([n,r,2.55,o*10.5]);t.push([s,r,i.nakl?1.08:i.jedia?1.78:1.35,i.nakl?-i.roz.len*.24:0])}return t}var K0={},Aa=class{constructor(t,e){this.scene=t,this.net=e,this.voz=[],this.P=[],this.H=this.T=null,this.L=0,this.car=0,this.det=!0;let n=this.sc=new an;this.hemi=new Di(16777215,10129796,1),this.sun=new zi(16777215,1),this.koren=new ie,n.add(this.hemi,this.sun,this.koren),this.spr=[Vr(Qs),Vr(Qs)],this.con={car:1,z:-6,x:0,dir:1,pauza:0,krok:0,w:1,ry:0}}set(t,e){for(let s of this.voz)this.scene.remove(s.G,...s.B),s.hum&&!this.spolu&&s.hum.dispose();this.loko=e;let n=e.len/2;this.voz=t.map((s,r)=>{let o=u2(s),a=o.m.roz||Mn;if(o.m.nakl){let A=new ie,C=new gt(o.telo,q0);C.castShadow=C.receiveShadow=!0,A.add(C);for(let[[b,T],Z,W,X]of o.napis){let j=new gt(b,T);j.position.set(Z*1.362,W,X),j.rotation.y=Z*Math.PI/2,A.add(j)}let L=[Hr(),Hr()],E={t:o,z:a,G:A,B:L,dv:[],seats:[],n:0,D:n+a.len/2,vnut:[]};return this.scene.add(A,...L),n+=a.len,E}let l=new ie,c=this.spolu&&K0[s],h,u,f;if(c)({L:h,seats:u,hum:f}=c);else{let A=bn(100+r*17);h=new Js(50+r*31),u=o.S.map(C=>({...C,plne:A()<o.m.obsad}));for(let C of u)C.plne&&h.sedi(C.x,at,C.z,C.ry,o.m.jedia?A()<.7?"je":"kava":null);for(let[C,L,E]of o.lezia)A()<o.m.lozka&&h.lezi(C,L,E);for(let[C,L,E,b]of o.stoja)h.stoji(C,at,L,E,b);f=h.build(),this.spolu&&(K0[s]={L:{n:h.n},seats:u,hum:f})}let p=new gt(o.telo,q0),d=new gt(o.sklo,Y0),g=new gt(o.vn,tr),x=new gt(f,Qs),m=new gt(o.sv,Z0);p.castShadow=p.receiveShadow=g.castShadow=g.receiveShadow=x.receiveShadow=!0,d.renderOrder=3,l.add(p,d,g,x,m,N0());for(let[[A,C],L,E,b]of o.napis){let T=new gt(A,C);T.position.set(L*1.418,E,b),T.rotation.y=L*Math.PI/2,l.add(T)}let v=[Hr(),Hr()];this.scene.add(l,...v);let _=new ie,y=[];_.add(new gt(o.vn,tr),new gt(f,Qs),new gt(o.sv,Z0));for(let A of[-1,1]){let[C,L]=o.m.zad[A<0?0:1];for(let[E,b,T,Z,W]of[[0,.84,A*11.935,.8,1],[(C+L)/2,+(L-C).toFixed(2),A*10.6,-Math.min(L-C-.05,.86),0]]){let X=new ie,j=new gt(h2,l2);j.scale.x=b-.24,j.position.y=at+1.35,j.renderOrder=4,X.add(new gt(c2(b),tr),j),X.position.set(E,0,T),_.add(X),y.push({k:X,x:E,z:T,posun:Z,prechod:W,o:0,chce:0})}}let D={t:o,z:a,G:l,B:v,I:_,dv:y,hum:f,seats:u,n:h.n,D:n+Mn.len/2,vnut:[g,x,m],sklo:d};return n+=Mn.len,D}),this.len=n+e.len/2,this.L=2*e.bogie,this.voz.length&&(this.L=e.bogie+this.voz[this.voz.length-1].D+this.voz[this.voz.length-1].z.bogie),this.mass=this.voz.reduce((s,r)=>s+r.z.mass,e.mass),this.brake=this.voz.reduce((s,r)=>s+r.z.brake,e.brake),this.spocitaj(),this.car=0,Object.assign(this.con,{car:1,z:-6,dir:1,pauza:0}),this.detail(this.det)}spocitaj(){let t=0;for(;this.voz[t]&&!this.voz[t].t.m.nakl;)t++;this.osob=t}detail(t){this.det=t;for(let e of this.voz)e.sklo&&(e.sklo.material=t?Y0:a2)}get ludi(){return this.voz.reduce((t,e)=>t+e.n,0)}place(t,e){this.H={...t},this.T={...t},this.P=[{e:t.e,d:t.d}];let n=this.L;e||(n-=this.vpred(n/2)),n-=this.vzad(n),n>.01&&this.vpred(n)}zPolohy(t){this.P=t.P.map(([n,s])=>({e:n,d:s})),this.H={e:t.e,s:Math.min(t.s,this.net.edges[t.e].len),d:t.d};let e=this.P.length-1;for(;e>=0&&(this.P[e].e!==t.e||this.P[e].d!==t.d);)e--;e<0?this.P=[{e:t.e,d:t.d}]:this.P.length=e+1,this.T=this.at(this.L)}blizko(t){let e=t.position;for(let n of this.voz){let s=this.det&&Math.hypot(n.G.position.x-e.x,n.G.position.y-e.y,n.G.position.z-e.z)<190;for(let r of n.vnut)r.visible=s}}vpred(t,e){return Math.abs(this.net.move(this.H,t,e,n=>this.P.push({e:n.e,d:n.d})))}vzad(t,e){return Math.abs(this.net.move(this.T,-t,e,n=>this.P.unshift({e:n.e,d:n.d})))}move(t,e){let n=t>0?this.vpred(t,e):this.vzad(-t,e),s=this.P;if(t>0)for(this.T=this.at(this.L);s.length>1&&s[0]!==this.T.p;)s.shift();else for(this.H=this.od(this.L);s.length>1&&s[s.length-1]!==this.H.p;)s.pop();return n}at(t){let e=this.P,n=e.length-1,s=this.H.s;for(;;){let r=e[n],o=this.net.edges[r.e],a=r.d>0?s:o.len-s;if(t<=a||!n)return{e:r.e,d:r.d,s:Math.max(0,Math.min(o.len,s-r.d*t)),p:r};t-=a,n--;let l=e[n],c=this.net.edges[l.e];s=l.d>0?c.len:0}}od(t){let e=this.P,n=0,s=this.T.s;for(;;){let r=e[n],o=this.net.edges[r.e],a=r.d>0?o.len-s:s;if(t<=a||n===e.length-1)return{e:r.e,d:r.d,s:Math.max(0,Math.min(o.len,s+r.d*t)),p:r};t-=a,n++;let l=e[n];s=l.d>0?0:this.net.edges[l.e].len}}obeh(){this.ids=null;let t=s=>({e:s.e,s:s.s,d:-s.d}),e=this.H;this.H=t(this.T),this.T=t(e),this.P=this.P.reverse().map(s=>({e:s.e,d:-s.d})),this.voz.reverse();{let s=this.loko.len/2;for(let r of this.voz)r.D=s+r.z.len/2,s+=r.z.len}this.spocitaj();let n=this.voz.length;this.car&&(this.car=this.voz.length+1-this.car),this.con.car=n+1-this.con.car,(this.con.car>this.osob||this.con.car<1)&&Object.assign(this.con,{car:1,z:-6})}celo(t){return t>0||!this.voz.length?{l:t>0?this.H:this.T,over:this.loko.len/2-this.loko.bogie}:{l:this.T,over:this.voz[this.voz.length-1].z.len/2-this.voz[this.voz.length-1].z.bogie}}pose(t,e,n){let s={},r={},o=Math.min(1,Math.abs(n)/30);this.sklon=0;for(let[a,l]of this.voz.entries()){let c=[this.at(this.loko.bogie+l.D-l.z.bogie),this.at(this.loko.bogie+l.D+l.z.bogie)];[s,r].forEach((f,p)=>{let d=c[p];this.net.at(d.e,d.s,f),f.y=this.net.y(d.e,d.s),l.B[p].position.set(f.x,f.y,f.z),l.B[p].rotation.order="YXZ"});let h=Math.atan2(s.y-r.y,2*l.z.bogie),u=l.G;l.lim=this.net.limit(c[1].e,c[1].s),this.sklon+=h,l.B.forEach((f,p)=>{let d=p?r:s,g=c[p].d;f.rotation.set(h,Math.atan2(-d.tx*g,-d.tz*g),0);for(let x of f.userData.wheels)x.rotation.x=-e*this.loko.wheel/Mn.wheel}),u.position.set((s.x+r.x)/2,(s.y+r.y)/2+Math.sin(t*.7+a)*.005*o,(s.z+r.z)/2),u.rotation.order="YXZ",u.rotation.set(h,Math.atan2(-(s.x-r.x),-(s.z-r.z)),Math.sin(t*.27+a*1.3)*.0035*o)}}priprav(t,e){this.osob&&(this.vstup(1),t.compile(this.sc,e),this.vstup(0))}update(t,e,n,s){if(Ta.uCas.value+=t,Ta.uLit.value=.26+n*.42,!this.osob){for(let p of this.spr)p.parent&&p.parent.remove(p);return}let r=this.con,o=(p,d)=>{let g=p.t.m.os,x=1;for(;x<g.length-1&&g[x][0]<d;)x++;let m=Math.max(0,Math.min(1,(d-g[x-1][0])/(g[x][0]-g[x-1][0])));return g[x-1][1]+(g[x][1]-g[x-1][1])*m},a=this.voz[r.car-1];if(s&&s.car===r.car&&Math.hypot(s.x-r.x,s.z-r.z)<1.15)r.w+=(0-r.w)*Math.min(1,t*8),r.cil=Math.atan2(-(s.x-r.x),-(s.z-r.z));else if(r.pauza>0)r.pauza-=t,r.w+=(0-r.w)*Math.min(1,t*6),r.cil=r.str;else{r.w+=(1-r.w)*Math.min(1,t*6),r.z+=r.dir*.75*t,r.krok+=t*5.4,r.cil=r.dir>0?Math.PI:0;let p=o(a,r.z);if(r.cil+=Math.atan2((p-r.x)*-1,.6)*r.dir*-.4,r.x+=(p-r.x)*Math.min(1,t*5),Math.abs(r.z)<9&&Math.random()<t*.16&&(r.pauza=3+Math.random()*5,r.str=Math.random()<.5&&r.x<.6?-Math.PI/2:Math.PI/2),Math.abs(r.z)>(r.dir<0&&r.car===1||r.dir>0&&r.car===this.osob?11.3:12.25)){let d=r.car+r.dir;d<1||d>this.osob?(r.dir*=-1,r.z=Math.sign(r.z)*11.25,r.pauza=4,r.str=r.dir>0?Math.PI:0):(r.car=d,r.z=-r.dir*12.24,a=this.voz[d-1],r.x=0)}}let c=r.cil-r.ry;for(;c>Math.PI;)c-=6.283185;for(;c<-Math.PI;)c+=6.283185;r.ry+=c*Math.min(1,t*7);let[h,u]=this.spr;for(let p of[h,u])p.position.set(r.x,at,r.z),p.rotation.y=r.ry,p.userData.hyb(r.krok,r.w,Ta.uCas.value);h.parent!==a.G&&a.G.add(h),this.car&&Math.abs(this.car-r.car)<2?u.parent!==a.I&&a.I.add(u):u.parent&&u.parent.remove(u),this.dvere(t,s);let[f]=[e.position];for(let p of this.voz){let d=this.det&&Math.hypot(p.G.position.x-f.x,p.G.position.y-f.y,p.G.position.z-f.z)<190;for(let g of p.vnut)g.visible=d}h.visible=a.vnut[0].visible}vstup(t){if(this.car=t,this.koren.clear(),t){for(let e of[t-1,t,t-2])if(this.voz[e]&&this.voz[e].I){let n=this.voz[e].I;n.position.set(0,0,0),n.quaternion.identity(),this.koren.add(n)}}}susedia(){let t=this.voz[this.car-1].G,e=t.quaternion.clone().invert();for(let n of[this.car-2,this.car]){let s=this.voz[n];!s||!s.I||(s.I.position.copy(s.G.position).sub(t.position).applyQuaternion(e),s.I.quaternion.copy(e).multiply(s.G.quaternion))}}dvere(t,e){let n=this.con;this.voz.slice(0,this.osob).forEach((s,r)=>{let o=r+1,a=e?e.z-(o-e.car)*Mn.len:1e9,l=n.z-(o-n.car)*Mn.len;if(!(e&&Math.abs(o-e.car)>1&&Math.abs(o-n.car)>1))for(let c of s.dv){let h=c.prechod&&(c.z<0&&o===1&&!e||c.z>0&&o===this.osob),u=Math.abs(a-c.z),f=Math.abs(l-c.z),p=!h&&(u<(c.chce?1.7:1.35)||f<(c.chce?1.3:1))?1:0;if(p!==c.chce&&(c.chce=p,e&&u<9&&this.zvuk&&this.zvuk(p,(c.prechod?1:.8)/(1+u*.35))),c.o!==p){c.o=Math.max(0,Math.min(1,c.o+(p?2.1:-1.5)*t));let d=c.o*c.o*(3-2*c.o);c.k.position.x=c.x+c.posun*d}}})}can(t,e){let n=this.voz[this.car-1],s=Math.abs(e);for(let r of n.dv)if(Math.abs(e-r.z)<.2&&r.o<.6)return!1;return s>=10.65&&s<=11.6&&Math.abs(t)<1.1||s>=11.4&&s<=12.6&&Math.abs(t)<.3||n.t.m.chodba.some(r=>t>=r[0]&&t<=r[1]&&e>=r[2]&&e<=r[3])}volne(t,e){let n=null;for(let s of this.voz[this.car-1].seats)if(!s.plne){let r=Math.hypot(s.x-t,s.z-e);r<1.05&&(!n||r<n.d)&&(n={...s,d:r})}return n}svetlo(t,e,n){this.susedia();let s=t.night;this.hemi.color.copy(t.hemi.color),this.hemi.intensity=(.25+t.hemi.intensity*.95)*(1-e*.75),this.sun.color.copy(t.sun.color),this.sun.intensity=t.sun.intensity*.2*(1-e)*(1-s),this.sun.position.copy(t.dir).applyAxisAngle(Ne.DEFAULT_UP,-n).multiplyScalar(5)}};var Yr=class i{constructor(t,e,n){this.idx=t,this.base=e,this.ver=n||"",this.cell=40,this.stations=t.st.map(s=>({name:s[0],lon:s[1],lat:s[2],halt:!!s[3],x:0,z:0,on:[]})),this.clear()}clear(){this.edges=[],this.list=[],this.links=new Map,this.state=new Map,this.onEdge=new Map,this.grid=new Map,this.cells=new Map;for(let t of this.stations)t.on=[]}setOrigin(t){this.clear();let e=t.lat/1e7,n=Math.PI/180;this.raw={lat:e,lon:t.lon/1e7,kx:111412.88*Math.cos(e*n)-93.5*Math.cos(3*e*n),ky:111132.95-559.85*Math.cos(2*e*n),h0:0};for(let s of this.stations)s.x=this.X(s.lon),s.z=this.Z(s.lat);this.gen=(this.gen||0)+1}X(t){return(t/1e7-this.raw.lon)*this.raw.kx}Z(t){return-(t/1e7-this.raw.lat)*this.raw.ky}pts(t){let e=[],n=0,s=0;for(let r=0;r<t.length;r+=2)n+=t[r],s+=t[r+1],e.push([this.X(n),this.Z(s)]);return e}load(t,e,n,s){let r=this.gen,o=[];for(let[a,l,c]of this.idx.c)if(!(Math.max(Math.abs(this.X(l)-t),Math.abs(this.Z(c)-e))>n+this.idx.cs/2)){if(!this.cells.has(a)){let u={ok:0};this.cells.set(a,u),u.p=fetch(this.base+a+".json"+this.ver).then(f=>{if(!f.ok)throw new Error("HTTP "+f.status);return f.json()}).then(f=>{r===this.gen&&(u.ok=1,s(this.add(f),f))}).catch(()=>{r===this.gen&&(u.ok=-1,setTimeout(()=>{r===this.gen&&this.cells.delete(a)},5e3))})}this.cells.get(a).ok||o.push(this.cells.get(a).p)}return Promise.all(o)}add(t){let e=[];return t.e.forEach((n,s)=>{let r=t.g+s,o=this.pts(n.p),a=o.length,l=new Float64Array(a),c=new Float64Array(a),h=new Float64Array(a);for(let v=0;v<a;v++)l[v]=o[v][0],c[v]=o[v][1],v&&(h[v]=h[v-1]+Math.hypot(l[v]-l[v-1],c[v]-c[v-1]));let u=new Float64Array(a),f=Math.PI/180;for(let v=1;v<a;v++){let _=this.raw.lat-(c[v]+c[v-1])/2/this.raw.ky;u[v]=u[v-1]+Math.hypot((l[v]-l[v-1])*(111412.88*Math.cos(_*f)-93.5*Math.cos(3*_*f))/this.raw.kx,c[v]-c[v-1])}let p=h[a-1],d=v=>v/1e5*p,g=0,x=Float32Array.from(n.h,v=>(g+=v)/100);this.raw.h0||(this.raw.h0=Math.round(x[0]));for(let v=0;v<x.length;v++)x[v]-=this.raw.h0;let m={i:r,x:l,z:c,s:h,c:u,n:a,h:x,len:p,br:(n.br||[]).map(v=>v.map(d)),tu:(n.tu||[]).map(v=>v.map(d)),v:n.v.map(([v,_])=>[d(v),_]),main:n.m||0,el:!!n.el};if(this.edges[r]=m,this.list.push(m),e.push(m),n.a&&this.links.set(r*2,n.a),n.b&&this.links.set(r*2+1,n.b),n.st){let v=[];for(let[_,y]of n.st)v.push({st:_,s:d(y)}),this.stations[_].on.push({e:r,s:d(y)});this.onEdge.set(r,v)}for(let v=1;v<a;v++){let _=Math.ceil((h[v]-h[v-1])/20),y=null;for(let D=0;D<=_;D++){let A=Math.floor((l[v-1]+(l[v]-l[v-1])*D/_)/this.cell)+","+Math.floor((c[v-1]+(c[v]-c[v-1])*D/_)/this.cell);A!==y&&(y=A,this.grid.has(A)||this.grid.set(A,[]),this.grid.get(A).push([r,v,l[v-1],c[v-1],l[v],c[v]]))}}}),e}around(t,e,n){let s=Math.ceil(n/this.cell),r=Math.floor(t/this.cell),o=Math.floor(e/this.cell),a=[];for(let l=r-s;l<=r+s;l++)for(let c=o-s;c<=o+s;c++){let h=this.grid.get(l+","+c);if(h)for(let u of h)a.push(u)}return a}static segDist(t,e,n){let s=t[4]-t[2],r=t[5]-t[3],o=s*s+r*r||1e-9,a=((e-t[2])*s+(n-t[3])*r)/o;return a=a<0?0:a>1?1:a,Math.hypot(t[2]+s*a-e,t[3]+r*a-n)}zc(t,e){let n=this.edges[t],s=n.c;if(e<=0)return 0;if(e>=s[n.n-1])return n.len;let r=1,o=n.n-1;for(;r<o;){let a=r+o>>1;s[a]<e?r=a+1:o=a}return n.s[r-1]+(n.s[r]-n.s[r-1])*(e-s[r-1])/(s[r]-s[r-1]||1)}near(t,e,n,s=-1){let r=n;for(let o of this.around(t,e,n))if(o[0]!==s){let a=i.segDist(o,t,e);a<r&&(r=a)}return r}at(t,e,n={}){let s=this.edges[t],r=1,o=s.n-1;for(;r<o;){let c=r+o>>1;s.s[c]<e?r=c+1:o=c}let a=s.s[r]-s.s[r-1]||1e-9,l=(e-s.s[r-1])/a;return n.tx=(s.x[r]-s.x[r-1])/a,n.tz=(s.z[r]-s.z[r-1])/a,n.x=s.x[r-1]+(s.x[r]-s.x[r-1])*l,n.z=s.z[r-1]+(s.z[r]-s.z[r-1])*l,n}y(t,e){let n=this.edges[t],s=n.h.length-1,r=Math.max(0,Math.min(s-1e-6,e/n.len*s)),o=Math.floor(r);return n.h[o]+(n.h[o+1]-n.h[o])*(r-o)}yNear(t,e,n=60){let s=n,r=null;for(let o of this.around(t,e,n)){let a=i.segDist(o,t,e);if(a<s){s=a;let l=this.edges[o[0]],c=o[4]-o[2],h=o[5]-o[3],u=c*c+h*h||1e-9,f=Math.max(0,Math.min(1,((t-o[2])*c+(e-o[3])*h)/u));r=this.y(o[0],l.s[o[1]-1]+Math.sqrt(u)*f)}}return r}limit(t,e){let n=this.edges[t].v,s=n[0][1];for(let r of n)r[0]<=e&&(s=r[1]);return s}next(t){let e=this.links.get(t);if(!e)return-1;let n=e[Math.min(this.state.get(t)||0,e.length-1)];return this.edges[n>>1]?n:-2}move(t,e,n,s){let r=Math.abs(e),o=Math.sign(e);for(;r>0;){let a=t.d*o,l=this.edges[t.e],c=a>0?l.len-t.s:t.s;if(r<=c){t.s+=a*r,r=0;break}r-=c;let h=t.e*2+(a>0?1:0),u=this.next(h);if(u<0){t.s=a>0?l.len:0;break}let f=this.links.get(u);if(f){let d=f.indexOf(h);d>=0&&this.state.set(u,d)}n&&n(f&&f.length>1||this.links.get(h).length>1),t.e=u>>1;let p=u&1;t.s=p?this.edges[t.e].len:0,t.d=(p?-1:1)*o,s&&s(t)}return o*(Math.abs(e)-r)}ahead(t,e,n){let s=[],r=t.e,o=t.s,a=t.d*e,l=0;for(;l<n&&s.length<200;){let c=this.edges[r],h=a>0?c.len-o:o,u=r*2+(a>0?1:0),f=this.links.get(u)||null;s.push({e:r,from:o,sign:a,d0:l,len:h,key:u,opts:f}),l+=h;let p=this.next(u);if(p<0){s.open=p===-2;break}r=p>>1,a=p&1?-1:1,o=p&1?this.edges[r].len:0}return s}leftRight(t){let e=this.links.get(t),n=t>>1,s=t&1,r=this.edges[n],o=this.at(n,s?r.len:0),a=s?1:-1,l=o.tx*a,c=o.tz*a;return e.filter(h=>this.edges[h>>1]).map(h=>{let u=e.indexOf(h),f=this.edges[h>>1],p=Math.min(30,f.len),d=this.at(h>>1,h&1?f.len-p:p);return{i:u,a:Math.atan2(l*(d.z-o.z)-c*(d.x-o.x),l*(d.x-o.x)+c*(d.z-o.z))}}).sort((h,u)=>h.a-u.a)}};var f2=["lavicka","lampast","tabula","pristresok","strecha"],d2=["zastavka","stlp","kontajner"],Iv=["dom","stanica","stoziar","znacka","lampa","strom",...f2,...d2],j0={kolaje:1,trakcia:2,navestidla:3,stanice:4,domy:5,stromy:6,upravy:7};function Hn(i,t){this.x=i,this.y=t}Hn.prototype={clone(){return new Hn(this.x,this.y)},add(i){return this.clone()._add(i)},sub(i){return this.clone()._sub(i)},multByPoint(i){return this.clone()._multByPoint(i)},divByPoint(i){return this.clone()._divByPoint(i)},mult(i){return this.clone()._mult(i)},div(i){return this.clone()._div(i)},rotate(i){return this.clone()._rotate(i)},rotateAround(i,t){return this.clone()._rotateAround(i,t)},matMult(i){return this.clone()._matMult(i)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(i){return this.x===i.x&&this.y===i.y},dist(i){return Math.sqrt(this.distSqr(i))},distSqr(i){let t=i.x-this.x,e=i.y-this.y;return t*t+e*e},angle(){return Math.atan2(this.y,this.x)},angleTo(i){return Math.atan2(this.y-i.y,this.x-i.x)},angleWith(i){return this.angleWithSep(i.x,i.y)},angleWithSep(i,t){return Math.atan2(this.x*t-this.y*i,this.x*i+this.y*t)},_matMult(i){let t=i[0]*this.x+i[1]*this.y,e=i[2]*this.x+i[3]*this.y;return this.x=t,this.y=e,this},_add(i){return this.x+=i.x,this.y+=i.y,this},_sub(i){return this.x-=i.x,this.y-=i.y,this},_mult(i){return this.x*=i,this.y*=i,this},_div(i){return this.x/=i,this.y/=i,this},_multByPoint(i){return this.x*=i.x,this.y*=i.y,this},_divByPoint(i){return this.x/=i.x,this.y/=i.y,this},_unit(){return this._div(this.mag()),this},_perp(){let i=this.y;return this.y=this.x,this.x=-i,this},_rotate(i){let t=Math.cos(i),e=Math.sin(i),n=t*this.x-e*this.y,s=e*this.x+t*this.y;return this.x=n,this.y=s,this},_rotateAround(i,t){let e=Math.cos(i),n=Math.sin(i),s=t.x+e*(this.x-t.x)-n*(this.y-t.y),r=t.y+n*(this.x-t.x)+e*(this.y-t.y);return this.x=s,this.y=r,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:Hn};Hn.convert=function(i){if(i instanceof Hn)return i;if(Array.isArray(i))return new Hn(+i[0],+i[1]);if(i.x!==void 0&&i.y!==void 0)return new Hn(+i.x,+i.y);throw new Error("Expected [x, y] or {x, y} point format")};var ah=class{constructor(t,e,n,s,r){for(this.properties=Object.create(null),this.extent=n,this.type=0,this.id=void 0,this._pbf=t,this._geometry=-1,this._keys=s,this._values=r;t.pos<e;){let o=t.readVarint();if(o===8)this.id=t.readVarint();else if(o===18){let a=t.readVarint()+t.pos;for(;t.pos<a;){let l=s[t.readVarint()],c=r[t.readVarint()];this.properties[l]=c}}else o===24?this.type=t.readVarint():(o===34&&(this._geometry=t.pos),t.skip(o))}}loadGeometry(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=[],s,r=1,o=0,a=0,l=0;for(;t.pos<e;){if(o<=0){let c=t.readVarint();if(r=c&7,o=c>>3,o===0)continue}if(o--,r===1)a+=t.readSVarint(),l+=t.readSVarint(),s&&n.push(s),s=[new Hn(a,l)];else if(r===2)a+=t.readSVarint(),l+=t.readSVarint(),s&&s.push(new Hn(a,l));else if(r===7)s&&s.push(s[0].clone());else throw new Error(`unknown command ${r}`)}return s&&n.push(s),n}bbox(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=1,s=0,r=0,o=0,a=1/0,l=-1/0,c=1/0,h=-1/0;for(;t.pos<e;){if(s<=0){let u=t.readVarint();if(n=u&7,s=u>>3,s===0)continue}if(s--,n===1||n===2)r+=t.readSVarint(),o+=t.readSVarint(),r<a&&(a=r),r>l&&(l=r),o<c&&(c=o),o>h&&(h=o);else if(n!==7)throw new Error(`unknown command ${n}`)}return[a,c,l,h]}toGeoJSON(t,e,n){let s=this.extent*Math.pow(2,n),r=this.extent*t,o=this.extent*e,a=this.loadGeometry();function l(f){return[(f.x+r)*360/s-180,360/Math.PI*Math.atan(Math.exp((1-(f.y+o)*2/s)*Math.PI))-90]}function c(f){return f.map(l)}let h;if(this.type===1){let f=[];for(let d of a)f.push(d[0]);let p=c(f);h=f.length===1?{type:"Point",coordinates:p[0]}:{type:"MultiPoint",coordinates:p}}else if(this.type===2){let f=a.map(c);h=f.length===1?{type:"LineString",coordinates:f[0]}:{type:"MultiLineString",coordinates:f}}else if(this.type===3){let f=p2(a),p=[];for(let d of f)p.push(d.map(c));h=p.length===1?{type:"Polygon",coordinates:p[0]}:{type:"MultiPolygon",coordinates:p}}else throw new Error("unknown feature type");let u={type:"Feature",geometry:h,properties:this.properties};return this.id!=null&&(u.id=this.id),u}};ah.types=["Unknown","Point","LineString","Polygon"];function p2(i){let t=i.length;if(t<=1)return[i];let e=[],n,s;for(let r=0;r<t;r++){let o=m2(i[r]);o!==0&&(s===void 0&&(s=o<0),s===o<0?(n&&e.push(n),n=[i[r]]):n&&n.push(i[r]))}return n&&e.push(n),e}function m2(i){let t=0;for(let e=0,n=i.length,s=n-1,r,o;e<n;s=e++)r=i[e],o=i[s],t+=(o.x-r.x)*(r.y+o.y);return t}var Nv=typeof TextDecoder>"u"?null:new TextDecoder("utf-8");var x2={leto:[["#b39a50",1.9,"#bfa353"],["#c0a75c",2,"#c9ad5c"],["#4f6a2b",2.7,"#557a2a",.75],["#a8a057",1.6,"#b0a558"],["#5a7a30",1.1,"#5f8a2e"],["#b49c62",.42,"#bfa566",.25,"balik"],["#a8922c",1.6,"#d6ae1e",.75],["#54682f",.9,"#4f7a2c",.75],["#7a6146",0]],jar:[["#4f8430",.9,"#4f9a2c",.25],["#5c9038",.75,"#5fa534",.25],["#765d43",0],["#c6b01f",1.8,"#e0c61c",.5],["#806749",0],["#568a32",.9,"#58963a"],["#7a6245",.4,"#5fa03a",.75],["#649540",.7,"#68a83c",.25],["#6b5540",0]],jesen:[["#a58f5b",.42,"#b59a5c",.25,"balik"],["#654f39",0],["#5a4634",0],["#94793f",2.5,"#a5864a",.75],["#6a6b3a",.32,"#5f9036",.25],["#5f7a38",.4,"#5a9434",.25],["#64783a",.8,"#6d8238"],["#705840",0],["#ab9560",.4,"#b89e62",.25]],zima:[["#58452f",0],["#64503a",0],["#5a6a38",.34,"#4f7a30",.25],["#4f6434",.36,"#4a7430",.25],["#948055",.4,"#a88f58",.25],["#87734a",.36,"#9c8450",.25],["#6f6a42",.45,"#7c7444"],["#523f2d",0],["#7d6845",.4,"#8f7748",.75]]},g2=x2.leto;var ch={uSn:{value:new se(9999,0)},uAlt:{value:0},uRok:{value:new G(0,0,0)},uMok:{value:0},uKraj:{value:0}},lh=`
uniform vec2 uSn; uniform float uAlt,uMok;
float snehN(float n,float y){ float c=uSn.y*smoothstep(uSn.x-110.0,uSn.x+140.0,y+uAlt+(n-0.5)*170.0), t=mix(0.86,-0.12,c); return smoothstep(t,t+0.2,n)*step(0.01,c); }
float sneh(vec3 w,float ny){ return snehN(mtN(w.xz*0.013)*0.4+mtN(w.xz*0.09)*0.3+mtN(w.xz*0.8)*0.3,w.y)*smoothstep(0.3,0.7,ny); }
const vec3 SNF=vec3(0.76,0.81,0.88);`;function di(i,t,e,n){let s=i.onBeforeCompile;return i.customProgramCacheKey=()=>"sneh-"+t,i.onBeforeCompile=(r,o)=>{s&&s.call(i,r,o),Object.assign(r.uniforms,ch),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSw; varying float vSy;`).replace("#include <project_vertex>",`#include <project_vertex>
{ vec4 sw=vec4(transformed,1.0);
#ifdef USE_INSTANCING
sw=instanceMatrix*sw;
#endif
vSw=(modelMatrix*sw).xyz; vSy=inverseTransformDirection(transformedNormal,viewMatrix).y; }`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSw; varying float vSy;`+n+lh).replace("#include <alphatest_fragment>",`diffuseColor.rgb=mix(diffuseColor.rgb,SNF,sneh(vSw,vSy)*${e.toFixed(2)});
#include <alphatest_fragment>`)},i}var Vn=-.6;function Qn(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Zr=(i,t)=>(Math.imul(i,73856093)^Math.imul(t,19349663))>>>0,mi=`
uniform vec3 uRok; uniform float uKraj;
float mtH(vec2 p){ p=fract(p*vec2(0.1031,0.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
float mtN(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mtH(i),mtH(i+vec2(1,0)),f.x),mix(mtH(i+vec2(0,1)),mtH(i+vec2(1,1)),f.x),f.y); }
vec3 meadow(vec2 p){
  float a=mtN(p*0.011)*0.6+mtN(p*0.037+17.0)*0.4, b=mtN(p*0.16+5.0)*0.6+mtN(p*0.55)*0.4;
  vec3 c=mix(vec3(0.075,0.135,0.022),vec3(0.155,0.205,0.045),smoothstep(0.25,0.75,a));
  c=mix(c,vec3(0.21,0.205,0.07),smoothstep(0.62,0.9,a*0.55+b*0.5)*0.55);
  float g=dot(c,vec3(0.3,0.6,0.1)); c=mix(c,vec3(1.10,0.93,0.50)*g,uRok.x*0.8); c=mix(c,vec3(1.30,1.02,0.38)*g,uRok.y*0.5); c=mix(c,vec3(0.62,1.28,0.30)*g*1.1,uRok.z*0.55);
  c=mix(c,vec3(1.24,1.02,0.55)*dot(c,vec3(0.3,0.6,0.1)),uKraj*0.42*(1.0-uRok.x)*(1.0-uRok.z*0.7)*(0.6+0.8*a));
  return c*(0.78+0.44*b);
}`;function v2(i,t,e,n=!0){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Se(s);return n&&(r.colorSpace=de),r.anisotropy=8,r}function er(i,t){let e=Qn(i==="needle"||i==="mak"?11:23);return v2(256,256,(n,s)=>{if(n.clearRect(0,0,s,s),i==="needle"||i==="mak"){let r=i==="needle"?[52,84,44]:t==="zima"?null:t==="jesen"?[186,138,38]:t==="jar"?[116,158,62]:[92,128,58],o=(a,l,c,h,u)=>{let f=a+Math.cos(c)*h,p=l+Math.sin(c)*h;if(n.strokeStyle=r?"#4a3a28":"#7a6650",n.lineWidth=(r?2.5:4.5)-u,n.beginPath(),n.moveTo(a,l),n.lineTo(f,p),n.stroke(),r)for(let d=0;d<h/1.6;d++){let g=d/(h/1.6),x=a+(f-a)*g,m=l+(p-l)*g,v=.7+e()*.5;n.strokeStyle=`rgb(${r[0]*v|0},${r[1]*v|0},${r[2]*v|0})`,n.lineWidth=1.8;for(let _ of[-1,1]){let y=c+_*(.7+e()*.4),D=9+e()*7;n.beginPath(),n.moveTo(x,m),n.lineTo(x+Math.cos(y)*D,m+Math.sin(y)*D),n.stroke()}}if(u<1)for(let d=1;d<9;d++)for(let g of[-1,1])o(a+(f-a)*d/9,l+(p-l)*d/9,c+g*.85,h*.42*(1.1-d/9),u+1)};o(6,s/2,0,s-24,0)}else if(i==="tuft")for(let r=0;r<34;r++){let o=e()*6.28,a=Math.sqrt(e())*s*.3,l=s/2+Math.cos(o)*a,c=s/2+Math.sin(o)*a,h=.62+e()*.55;for(let u=0;u<46;u++){let f=e()*6.28,p=s*(.09+e()*.09);n.strokeStyle=`rgb(${66*h*(.85+e()*.3)|0},${100*h|0},${52*h|0})`,n.lineWidth=2,n.beginPath(),n.moveTo(l,c),n.lineTo(l+Math.cos(f)*p,c+Math.sin(f)*p),n.stroke()}}else if(t==="zima"){let r=(o,a,l,c,h)=>{let u=o+Math.cos(l)*c,f=a+Math.sin(l)*c,p=.8+e()*.4;if(n.strokeStyle=`rgb(${122*p|0},${108*p|0},${94*p|0})`,n.lineWidth=h,n.beginPath(),n.moveTo(o,a),n.lineTo(u,f),n.stroke(),c>16)for(let d=0;d<3;d++){let g=.35+e()*.65;r(o+(u-o)*g,a+(f-a)*g,l+(e()-.5)*1.9,c*(.45+e()*.25),Math.max(1.8,h*.66))}};for(let o=0;o<5;o++)r(s/2,s/2,o/5*6.28+e()*.5,s*(.27+e()*.1),4)}else{let r=t==="jesen"?[[196,120,34],[176,86,28],[206,158,50],[140,110,42]]:t==="jar"?[[108,150,52],[122,164,62]]:[[88,122,46]];for(let o=0;o<(t==="jesen"?170:230);o++){let a=e()*6.28,l=Math.sqrt(e())*s*.43,c=s/2+Math.cos(a)*l,h=s/2+Math.sin(a)*l,u=.65+e()*.6,f=8+e()*8;n.save(),n.translate(c,h),n.rotate(e()*6.28);let p=r[e()*r.length|0];n.fillStyle=`rgb(${p[0]*u|0},${p[1]*u|0},${p[2]*u|0})`,n.beginPath(),n.ellipse(0,0,f,f*.55,0,0,6.3),n.fill(),n.strokeStyle="rgba(210,230,150,.25)",n.beginPath(),n.moveTo(-f,0),n.lineTo(f,0),n.stroke(),n.restore()}}})}var nr=class{constructor(){this.p=[],this.n=[],this.uv=[],this.c=[],this.i=[]}quad(t,e,n,s,r){let o=this.p.length/3;for(let[a,l]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let c=t.clone().addScaledVector(e,a).addScaledVector(n,l);this.p.push(c.x,c.y,c.z);let h=typeof s=="function"?s(c):s;this.n.push(h.x,h.y,h.z),this.uv.push(a/2+.5,l/2+.5),this.c.push(r[0],r[1],r[2])}this.i.push(o,o+1,o+2,o,o+2,o+3)}geo(){let t=new ge;return t.setAttribute("position",new Ht(this.p,3)),t.setAttribute("normal",new Ht(this.n,3)),t.setAttribute("uv",new Ht(this.uv,2)),t.setAttribute("color",new Ht(this.c,3)),t.setIndex(this.i),t}},ue=(i,t,e)=>new G(i,t,e);function $r(i,t={}){let e=Qn(i),n=t.H||15,s=new nr;for(let r=1.2;r<n-.2;r+=(.42+(n-r)*.018)*(t.st||1)){let o=1-r/n,a=.35+(t.w||3.3)*Math.pow(o,t.e||.85),l=Math.max(4,Math.round(5+o*5)),c=e()*6.28;for(let h=0;h<l;h++){let u=c+(h+e()*.5)/l*6.28,f=a*(.8+e()*.35),p=-.28-o*.22+e()*.12,d=ue(Math.cos(u)*Math.cos(p),Math.sin(p),Math.sin(u)*Math.cos(p)),g=ue(-Math.sin(u),(e()-.5)*.5,Math.cos(u)).normalize(),x=.75+e()*.3,m=ue(Math.cos(u)*.75,.75,Math.sin(u)*.75).normalize(),v=.8+.5*(1-o)*e();s.quad(d.clone().multiplyScalar(f/2).add(ue(0,r,0)),d.multiplyScalar(f/2),g.multiplyScalar(f*.36*x),m,[v,v,v])}}return s.quad(ue(0,n-.5,0),ue(0,.8,0),ue(.3,0,0),ue(0,1,0),[1,1,1]),s.quad(ue(0,n-.5,0),ue(0,.8,0),ue(0,0,.3),ue(0,1,0),[1,1,1]),{leaf:s.geo(),trunk:new Le(.03,.24,n,7).translate(0,n/2,0),tex:t.tex||"needle",H:n,W:8,bark:t.bark}}function pi(i,t,e,n={}){let s=Qn(i),r=new nr,o=[],a=(n.t||[1,1,1]).map(p=>p*1.3),[l,c]=n.y||[.42,.36];for(let p=0;p<(n.n||9);p++){let d=s()*6.28,g=p?e*.27*(.5+s()*.7):0;o.push([ue(Math.cos(d)*g,t*(l+s()*c),Math.sin(d)*g),e*(.2+s()*.1)*(n.b||1)])}let h=ue(0,t*.56,0),u=n;if(n.vis)for(let p=0;p<90;p++){let d=s()*6.28,g=e*(.28+s()*.2),x=ue(Math.cos(d)*g,t*(.2+s()*.4),Math.sin(d)*g),m=.7+s()*.35;r.quad(x,ue(-Math.sin(d)*.45,0,Math.cos(d)*.45),ue(Math.cos(d)*.12,1.25,Math.sin(d)*.12),ue(Math.cos(d),.5,Math.sin(d)).normalize(),[m*a[0],m*a[1],m*a[2]])}for(let[p,d]of o)for(let g=0;g<(u.f||44);g++){let x=ue(s()-.5,s()-.42,s()-.5).normalize(),m=p.clone().addScaledVector(x,d*(.72+s()*.35)),v=.62+s()*.5,_=ue(s()-.5,s()-.5,s()-.5).cross(x).normalize(),y=x.clone().cross(_).normalize().addScaledVector(x,(s()-.5)*.9).normalize(),D=.62+.55*Math.min(1,m.distanceTo(h)/(e*.46));r.quad(m,_.multiplyScalar(v),y.multiplyScalar(v),m.clone().sub(h).normalize().lerp(x,.4).add(ue(0,.25,0)).normalize(),[D*(.92+s()*.16)*a[0],D*a[1],D*.9*a[2]])}let f=u.k||1;return{leaf:r.geo(),trunk:new Le(.13*f,.3*f,t*.6,7).translate(0,t*.3,0),tex:"leaf",H:t*1.02,W:e*1.15,bark:u.bark}}function _2(i){let t=Qn(i),e=16,n=new nr,s=[],r=new kt,o=a=>ue(Math.sin(a*.35)*.12,a,Math.cos(a*.29)*.1-.1);for(let a=0;a<9;a++){let l=o(e*a*.1),c=o(e*(a+1)*.1),h=c.clone().sub(l),u=h.length();r.geo(new Le(.25-(a+1)*.019,.25-a*.019,u,8,1,!0),16777215,new Et().compose(l.add(c).multiplyScalar(.5),new ke().setFromUnitVectors(ue(0,1,0),h.normalize()),ue(1,1,1)))}for(let a=0;a<11;a++){let l=a/10,c=a*2.4+t()*.7,h=e*(.55+l*.37),u=a===10?0:2.15*Math.sqrt(1-l*.72)*(.75+t()*.3),f=ue(Math.cos(c)*u,h+.5,Math.sin(c)*u),p=1.45-l*.35+t()*.2;s.push([f,p]);let d=o(h-.55);u&&r.rod([d.x,d.y,d.z],[f.x*.85,f.y-.2,f.z*.85],.05,16777215,5)}for(let[a,l]of s)for(let c=0;c<40;c++){let h=t()*6.28,u=t()*1.35-.35,f=Math.sqrt(Math.max(0,1-Math.min(1,u)**2)),p=ue(Math.cos(h)*f,Math.min(1,u),Math.sin(h)*f),d=a.clone().add(ue(p.x*l,p.y*l*.52,p.z*l).multiplyScalar(.62+t()*.4)),g=.4+t()*.2,x=ue(t()-.5,t()-.5,t()-.5).cross(p).normalize(),m=p.clone().cross(x).normalize().addScaledVector(p,(t()-.5)*1.1).normalize(),v=.6+.42*(p.y*.5+.5)+t()*.12;n.quad(d,x.multiplyScalar(g),m.multiplyScalar(g),p.clone().add(ue(0,.55,0)).normalize(),[v*.98,v,v*1.02])}return{leaf:n.geo(),trunk:r.build(),tex:"tuft",H:e*1.01,W:7.4,bark:9066040}}var y2=i=>{let t=pi(i,11.5,5.4);return t.trunk=new Le(.07,.17,8.4,7).translate(0,4.2,0),t.bark=13223611,t};function M2(i){let t=Qn(i),e=new nr;for(let n=0;n<150;n++){let s=t()*6.28,r=Math.sqrt(t())*2.4,o=.25+(1-(r/2.6)**2)*1.5*(.5+t()*.5),a=ue(Math.cos(s)*r*.4,1,Math.sin(s)*r*.4).normalize(),l=ue(t()-.5,t()-.5,t()-.5).cross(a).normalize(),c=a.clone().cross(l).addScaledVector(a,.6+t()*.5).normalize(),h=.55+o*.28+t()*.12;e.quad(ue(Math.cos(s)*r,o,Math.sin(s)*r),l.multiplyScalar(.5),c.multiplyScalar(.5),a,[h*.95,h,h*.9])}return{leaf:e.geo(),trunk:new Le(.05,.1,.8,5).translate(0,.4,0),tex:"tuft",H:2.3,W:5.6}}var Q0=[2,3,4,6,8,9,10,11,15].map(i=>"dr=="+i+".0").join("||"),ef="float prel(vec2 p){ return fract(52.9829189*fract(dot(floor(p),vec2(0.06711056,0.00583715)))); }",b2="smoothstep(uNr-46.0,uNr-8.0,distance(";function tf(i,t,e){let n=i.onBeforeCompile,s=i.customProgramCacheKey;return i.customProgramCacheKey=()=>"prel-"+e+(e==="kmen"?"":s.call(i)),i.onBeforeCompile=(r,o)=>{n&&n.call(i,r,o),Object.assign(r.uniforms,t),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
uniform float uNr; uniform vec3 uAt; varying float vFd;`).replace("#include <project_vertex>",`#include <project_vertex>
vFd=0.0;
#ifdef USE_INSTANCING
vFd=${b2}(modelMatrix*vec4(instanceMatrix[3].xyz,1.0)).xz,uAt.xz));
#endif`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying float vFd; `+ef).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(vFd>0.0&&prel(gl_FragCoord.xy)<vFd) discard;`)},i}var Ra=class{constructor(t,e){this.scene=e,this.nearR=110,this.CAP=1500,this.last=null,this.u={uNr:{value:110},uAt:{value:new G(1e9,0,0)},uHole:{value:0}};let n={needle:er("needle"),leaf:er("leaf"),tuft:er("tuft"),mak:er("mak")},s=r=>tf(new ze({color:r||5062451}),this.u,"kmen");this.types=[$r(1),$r(2),pi(5,11,8.5),pi(8,8,7),pi(9,2.2,2.8),_2(3),y2(12),$r(21),pi(31,21,4.6,{n:15,y:[.12,.78],b:1.25,f:26,t:[.95,1.02,.95]}),pi(33,16,13,{n:13,b:.95,f:46,t:[.86,.92,.85],k:1.7}),pi(35,9.5,9,{n:8,y:[.5,.3],f:34,vis:1,t:[1.12,1.12,1.1],k:1.5}),pi(37,12.5,7.6,{n:8,y:[.5,.36],b:.85,f:30,t:[1.18,1.12,.85],bark:6181186}),$r(39,{H:16,st:1.5,w:2.9,e:.7,tex:"mak",bark:7033152}),M2(41),$r(43,{H:18,w:2.7,e:.55,bark:7828330}),pi(45,4.6,4.8,{n:6,y:[.5,.26],f:30,t:[1.05,1.08,.95],k:.6})].map(r=>{let o=new ze({map:n[r.tex],alphaTest:.42,side:Pe,vertexColors:!0});o.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <normal_fragment_begin>",Kt.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))},di(o,"list"+(r.tex==="leaf"?1:2),r.tex==="leaf"||r.tex==="mak"?.55:.8,mi),tf(o,this.u,"list");let a=(l,c)=>{let h=new yn(l,c,this.CAP);return h.count=0,h.frustumCulled=!1,h.castShadow=h.receiveShadow=!0,e.add(h),h};return{...r,map:n[r.tex],leafM:a(r.leaf,o),trunkM:a(r.trunk,s(r.bark))}}),this.renderer=t,this.atlas(t)}rok(t){if(this.obd===t)return;this.obd=t;let e={leaf:er("leaf",t),mak:er("mak",t)};for(let n of this.types)e[n.tex]&&(n.map=e[n.tex],n.leafM.material.map=n.map);this.kresliAtlas(),this.last=null}atlas(t){let s=this.types.length,r=new In(192*s,512,{type:os,generateMipmaps:!0,minFilter:ai,samples:4}),o=new Ft;this.kresliAtlas=()=>{let p=t.getClearAlpha();t.getClearColor(o),t.setRenderTarget(r),t.setClearColor(2898968,0),t.clear(),this.types.forEach((d,g)=>{let x=new an,m=new ks(-d.W/2,d.W/2,d.H,0,.1,60);m.position.set(0,0,30),x.add(new gt(d.leaf,new be({map:d.map,alphaTest:.35,side:Pe,vertexColors:!0})),new gt(d.trunk,new be({color:d.bark||5062451}))),r.viewport.set(g*192+6,0,180,512),r.scissor.set(g*192,0,192,512),r.scissorTest=!0,t.setRenderTarget(r),t.render(x,m)}),r.scissorTest=!1,t.setRenderTarget(null),t.setClearColor(o,p)},this.kresliAtlas();let a=[],l=[],c=[],h=[];for(let[p,d]of[[1,0],[0,1]]){let g=a.length/3;for(let[x,m]of[[-1,0],[1,0],[1,1],[-1,1]]){a.push(p*x/2,m,d*x/2);let v=ue(p*x*.6,.35+m*.6,d*x*.6).normalize();l.push(v.x,v.y,v.z),c.push(x/2+.5,m)}h.push(g,g+1,g+2,g,g+2,g+3)}this.quad={p:new Ht(a,3),n:new Ht(l,3),uv:new Ht(c,2),ix:h};let u=this.impM=new ze({map:r.texture,alphaTest:.3,side:Pe}),f=this.types.map(p=>`vec2(${p.W.toFixed(2)},${p.H.toFixed(2)})`).join(",");u.onBeforeCompile=p=>{Object.assign(p.uniforms,this.u,ch),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
${mi}${lh}
attribute vec4 ia; attribute vec3 ib; uniform float uNr; uniform vec3 uAt; varying float vT; varying float vSk; varying float vFd; varying float vLi; const vec2 WH[${s}]=vec2[${s}](${f});`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=vec2((ib.x+0.03125+uv.x*0.9375)/${s}.0,uv.y); vT=ib.z;`).replace("#include <beginnormal_vertex>","float cr=cos(ib.y),sr=sin(ib.y); vec3 objectNormal=vec3(normal.x*cr-normal.z*sr,normal.y,normal.x*sr+normal.z*cr);").replace("#include <begin_vertex>","vec2 wh=WH[int(ib.x+0.5)]*ia.w; vec3 transformed=vec3(position.x*wh.x,position.y*wh.y,position.z*wh.x); transformed.xz=vec2(transformed.x*cr-transformed.z*sr,transformed.x*sr+transformed.z*cr); vec3 wb=(modelMatrix*vec4(ia.xyz,1.0)).xyz; float nd=distance(wb.xz,uAt.xz); if(nd<uNr-46.0) transformed*=0.0; vFd=uNr>50.0?smoothstep(uNr-46.0,uNr-8.0,nd):1.0; transformed+=ia.xyz; { float dr=floor(ib.x+0.5); vLi=("+Q0+")?1.0:0.0; vSk=sneh(wb,1.0)*(("+Q0+")?0.34:0.52)*(0.45+0.55*position.y); }"),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying float vT; varying float vSk; varying float vFd; varying float vLi; `+ef).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(vFd<1.0&&prel(gl_FragCoord.xy)>=vFd) discard;`).replace("#include <map_fragment>",`#include <map_fragment>
float lm=dot(diffuseColor.rgb,vec3(0.33)); diffuseColor.rgb*=vT*mix(0.92,0.6,vLi); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.76,0.81,0.88),vSk*(0.55+0.45*smoothstep(0.02,0.12,lm)));`).replace("#include <normal_fragment_begin>",Kt.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))}}between(t,e,n){let s=new Set,r=200,o=n[0]-t.x,a=n[1]-t.y,l=n[2]-t.z,c=o*o+l*l||1e-9,h=7;for(let u=Math.floor((Math.min(t.x,n[0])-h)/r);u<=Math.floor((Math.max(t.x,n[0])+h)/r);u++)for(let f=Math.floor((Math.min(t.z,n[2])-h)/r);f<=Math.floor((Math.max(t.z,n[2])+h)/r);f++){let p=e.ch.get(u+","+f);if(!(!p||!p.trees))for(let d of p.trees){let g=this.types[d[3]],x=g.W*d[4]*.5+1,m=((d[0]-t.x)*o+(d[2]-t.z)*l)/c;m=m<0?0:m>1?1:m,Math.hypot(t.x+o*m-d[0],t.z+l*m-d[2])<x&&t.y+a*m<d[1]+g.H*d[4]+.5&&s.add(d)}}return s}impostors(t,e,n,s){let r=new Float32Array(t.length*4),o=new Float32Array(t.length*3),a=new Dn,l=1e9,c=-1e9;t.forEach((u,f)=>{r.set([u[0]-e,u[1],u[2]-n,u[4]],f*4),o.set([u[3],u[5],u[6]],f*3),l=Math.min(l,u[1]),c=Math.max(c,u[1]+20)});let h=new oa;return h.setAttribute("position",this.quad.p),h.setAttribute("normal",this.quad.n),h.setAttribute("uv",this.quad.uv),h.setIndex(this.quad.ix),h.setAttribute("ia",new ns(r,4)),h.setAttribute("ib",new ns(o,3)),h.instanceCount=t.length,a.center.set(100,(l+c)/2,100),a.radius=150+(c-l)/2,h.boundingSphere=a,s&&(a.radius=9e3,a.center.set(0,0,0),this.farM||(this.farM=this.impM.clone(),this.farM.onBeforeCompile=u=>{this.impM.onBeforeCompile(u),u.uniforms.uNr=this.u.uHole},this.farM.customProgramCacheKey=()=>"far")),new gt(h,s?this.farM:this.impM)}update(t,e,n){let s=n?this.between(t,e,n):null,r=s?s.size+":"+[...s].reduce((m,v)=>m+v[0]*7+v[2],0).toFixed(1):"";if(this.u.uAt.value.set(t.x,0,t.z),this.u.uNr.value=this.nearR,this.last&&this.last.key===r&&Math.hypot(t.x-this.last.x,t.z-this.last.z)<8)return;this.last={x:t.x,z:t.z,key:r};let o=this.nearR,a=200,l=new Et,c=new ke,h=ue(0,1,0),u=ue(0,0,0),f=ue(1,1,1),p=new Ft,d=this.types.map(()=>0),g=Math.floor(t.x/a)*a,x=Math.floor(t.z/a)*a;for(let m=Math.floor((t.x-o)/a);m<=Math.floor((t.x+o)/a);m++)for(let v=Math.floor((t.z-o)/a);v<=Math.floor((t.z+o)/a);v++){let _=e.ch.get(m+","+v);if(!(!_||!_.trees))for(let y of _.trees){if(s&&s.has(y)||Math.hypot(y[0]-t.x,y[2]-t.z)>=o||d[y[3]]>=this.CAP)continue;let D=this.types[y[3]],A=d[y[3]]++;c.setFromAxisAngle(h,y[5]),u.set(y[0]-g,y[1],y[2]-x),f.setScalar(y[4]),l.compose(u,c,f),p.setScalar(y[6]),D.leafM.setMatrixAt(A,l),D.leafM.setColorAt(A,p),D.trunkM.setMatrixAt(A,l)}}this.types.forEach((m,v)=>{for(let _ of[m.leafM,m.trunkM])_.count=d[v],_.visible=d[v]>0,_.position.set(g,0,x),_.instanceMatrix.needsUpdate=!0,_.instanceColor&&(_.instanceColor.needsUpdate=!0)}),this.u.uAt.value.set(t.x,0,t.z),this.u.uNr.value=o}};var fh="0123456789/-,.abcdefABCDEFGHIJKL",ki=8,hh=null;function nf(){if(hh)return hh;let i=document.createElement("canvas"),t=64,e=96;i.width=t*ki,i.height=e*4;let n=i.getContext("2d");n.fillStyle="#fff",n.textAlign="center",n.textBaseline="middle",n.font="700 88px Arial, sans-serif",[...fh].forEach((r,o)=>n.fillText(r,(o%ki+.5)*t,(Math.floor(o/ki)+.55)*e,t-6));let s=new Se(i);return s.anisotropy=8,hh=new ze({alphaMap:s,alphaTest:.4,vertexColors:!0})}var Ca=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[]}text(t,e,n,s,r,o=9){t=[...String(t)].filter(u=>fh.includes(u));let a=s*.6;a*t.length>o&&(s*=o/(a*t.length),a=o/t.length);let l=-n[1],c=n[0],h=new Ft(r);t.forEach((u,f)=>{let p=fh.indexOf(u),d=(f-t.length/2)*a,g=d+a,x=p%ki/ki,m=1-Math.floor(p/ki)/4,v=[[d,-s/2,x,m-.25],[g,-s/2,x+1/ki,m-.25],[g,s/2,x+1/ki,m],[d,s/2,x,m]];for(let _ of[0,1,2,0,2,3]){let[y,D,A,C]=v[_];this.p.push(e[0]+n[0]*y,e[1]+D,e[2]+n[1]*y),this.n.push(l,0,c),this.c.push(h.r,h.g,h.b),this.u.push(A,C)}})}get empty(){return!this.p.length}build(){let t=new ge;for(let[e,n,s]of[["position",this.p,3],["normal",this.n,3],["color",this.c,3],["uv",this.u,2]])t.setAttribute(e,new Ht(n,s));return t}},ir=15856108,xi=1447962,uh=9278102,E2=12854813,S2=15909376;function w2(i,t,e,n,s,r=2.45){for(let o of[1,-1]){let a=t-s*r*o,l=e+n*r*o;if(i.net.near(a,l,5)<r-.2)continue;let c=i.blocked(a,l,4);if(!(c&&c(a,l,.2)))return[a,l]}return null}function sf(i,t,e,n,s,r){let o=e.t==="km",a=w2(n,e.x,e.z,e.fx,e.fz,e.t==="s"?2.75:2.45);if(!a||n.obj&&n.obj("znacka",a[0],a[1],e.y-.6,.6,3.2,{zt:e.t,v:e.v}))return;let l=a[0]-s,c=a[1]-r,h=e.y,u=[-e.fz,e.fx],f=Math.atan2(-e.fx,-e.fz),p=(m,v,_)=>[l+u[0]*m-e.fx*(_+.05),h+v,c+u[1]*m-e.fz*(_+.05)],d=(m,v=.035,_=uh)=>i.rod([l,h+Vn-.2,c],[l,h+m,c],v,_,6),g=(m,v,_,y)=>o?i.box(l,h+m,c,v,_,.075,y,f):i.box(...p(0,m,0),v,_,.03,y,f),x=(m,v,_,y,D)=>t.text(m,p(0,v,.025),u,_,y,D);if(o){let m=Math.floor(e.v/1e3),v=Math.round(e.v%1e3/100),_=v===0;d(_?1:.75);let y=_?1.15:.9,D=Math.max(.3,String(m).length*.15+.08);g(y,D,.52,ir);for(let A of[1,-1]){let C=.042*A,L=[u[0]*A,u[1]*A],E=[l-e.fx*C,0,c-e.fz*C];t.text(m,[E[0],h+y+.12,E[2]],L,.24,xi,D-.05),t.text(v,[E[0],h+y-.13,E[2]],L,.2,xi)}return}if(e.t==="v"){d(2.35),g(2.1,.5,.62,xi),i.box(...p(0,2.1,.006),.44,.56,.03,ir,f),x(e.v,2.1,.36,xi,.4);return}if(e.t==="w"){d(1.95);let m=(v,_,y)=>i.tri(p(-v,2.1+v*.62,_),p(0,2.1-v*1,_),p(v,2.1+v*.62,_),y);m(.52,.03,xi),m(.44,.036,S2),i.tri(p(.52,2.42,0),p(0,1.58,0),p(-.52,2.42,0),uh),t.text(e.v,p(0,2.17,.045),u,.26,xi,.46);return}if(e.t==="k"){for(let m=0;m<6;m++)i.rod([l,h+Vn+m*.42,c],[l,h+Vn+(m+1)*.42,c],.075,m%2?ir:E2,8);return}if(e.t==="z"){d(1.75),g(1.75,1.5,.46,xi),i.box(...p(0,1.75,.006),1.44,.4,.03,ir,f);for(let m of[-.42,0,.42]){let v=(_,y)=>p(m+_,1.75+y,.026);i.quad(v(-.17,-.2),v(-.03,-.2),v(.17,.2),v(.03,.2),xi)}return}if(e.t==="s"){d(1.5,.05,ir);let m=Math.max(-.5,Math.min(.5,e.v/24));for(let v of[1,-1]){let _=m*v,y=.62,D=Math.cos(_)*y,A=Math.sin(_)*y,C=.055*v,L=(E,b)=>[l+u[0]*E*v-e.fx*C,h+1.35+b,c+u[1]*E*v-e.fz*C];i.quad(L(0,-.13),L(D,A-.13),L(D,A+.13),L(0,.13),ir),i.quad(L(0,.13),L(D,A+.13),L(D,A-.13),L(0,-.13),uh),t.text(Math.abs(e.v),[l+u[0]*.3*v-e.fx*(C+.012*v),h+1.35+A*.48,c+u[1]*.3*v-e.fz*(C+.012*v)],[u[0]*v,u[1]*v],.19,xi)}}}function rf(i,t,e,n,s){let r=e.rows.length,{mx:o,mz:a,Y:l,W:c,a:h}=s,u=[-h[1],h[0]],f=Math.atan2(-h[1],h[0]),p=(d,g,x)=>[o+h[0]*d+u[0]*g,l+x,a+h[1]*d+u[1]*g];if(e.n&&n%6===2){let g=Math.max(.5,e.n.length*.26+.16);i.box(...p(0,0,3),g,.52,.07,1196175,f);for(let x of[1,-1])t.text(e.n,p(0,.045*x,3),[-h[0]*x,-h[1]*x],.36,16777215,g-.1)}if(e.k===1&&n===Math.floor(r/2)&&c>1.9&&s.je("pristresok",2.1,2.8)){let g=Math.min(1.5,c-1),x=s.vol*(c/2-g/2-.12);for(let m of[-1.9,1.9])for(let v of[-g/2,g/2])i.rod(p(x+v,m,0),p(x+v,m,2.35),.04,5991024);i.box(...p(x,0,2.42),g+.35,.08,4.2,4082256,f).box(...p(x+(s.vol||1)*g/2,0,1.25),.03,1.8,3.8,10466491,f).box(...p(x+(s.vol||1)*(g/2-.3),0,.45),.4,.05,3,9067052,f);for(let m of[-1.9,1.9])i.box(...p(x,m,1.25),g,1.8,.03,10466491,f)}if(e.k===2&&n>r*.25&&n<r*.75&&c>2&&s.je("strecha",s.L/2,4.2)){let d=c-.5;i.box(...p(0,0,3.75),d,.12,s.L+.05,7173240,f).box(...p(0,0,3.62),.24,.16,s.L+.05,5002072,f);for(let g of[-1,1])i.box(...p(g*d/2,0,3.7),.05,.3,s.L+.05,5002072,f);n%2&&i.rod(p(0,0,0),p(0,0,3.7),.1,5002072,8)}}var ph=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Se(n);return s.wrapS=s.wrapT=_n,s.colorSpace=de,s.anisotropy=8,s},T2=()=>ph(256,256,(i,t)=>{let e=Qn(17);i.fillStyle="#e6e2da",i.fillRect(0,0,t,t);for(let n=0;n<5200;n++){let s=176+e()*79|0;i.fillStyle=`rgba(${s},${s-6},${s-16},.75)`;let r=e()*t,o=e()*t,a=1.2+e()*2.6;i.fillRect(r,o,a,a),i.fillStyle="rgba(60,50,40,.22)",i.fillRect(r,o+a,a,1)}}),A2=()=>ph(256,256,(i,t)=>{let e=Qn(23);i.fillStyle="#9c8f83",i.fillRect(0,0,t,t);for(let n=0;n<8;n++)for(let s=-1;s<4;s++){let r=.8+e()*.35;i.fillStyle=`rgb(${172*r|0},${84*r|0},${56*r|0})`,i.fillRect(s*64+(n%2?32:0)+2,n*32+2,60,28)}}),sr=null,of=()=>{if(sr)return sr;let i=(t,e)=>new ae({map:t,vertexColors:!0,roughness:e});return sr={omietka:i(T2(),.95),tehla:i(A2(),.9)},di(sr.omietka,"st-omietka",.92,mi),di(sr.tehla,"st-tehla",.92,mi),sr},Jr=class extends kt{constructor(t){super(),this.m=t,this.u=[]}kvader(t,e,n,s,r,o,a=16777215){let l=e-t,c=s-n,h=o-r,u=new Te(l,c,h),f=u.attributes.uv,p=[[h,c,r,n],[h,c,r,n],[l,h,t,r],[l,h,t,r],[l,c,t,n],[l,c,t,n]];for(let g=0;g<24;g++){let x=p[g>>2];f.setXY(g,(f.getX(g)*x[0]+x[2])/this.m,(f.getY(g)*x[1]+x[3])/this.m)}let d=u.toNonIndexed();return this.u.push(...d.attributes.uv.array),this.geo(d,a,new Et().setPosition((t+e)/2,(n+s)/2,(r+o)/2))}build(){let t=super.build();return t.setAttribute("uv",new Ht(this.u,2)),t}},dh=new Map;function af(i,t,e,n,s,r,o,a){dh.has(a)||dh.set(a,new ae({map:ph(e,Math.round(e*t/i),a),transparent:!0,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2}));let l=new gt(new Me(i,t),dh.get(a));return l.position.set(s,r,o),l.rotation.y=n,l.receiveShadow=!0,l}var ee=.34,je=ee+3.3,mh=14600364,Pa=13350813,Ia=10328204,rr=9383723,La=4869195,cf=11840408,lf=6249818;function R2(i,t,e){let n=(()=>{let s=7;return()=>(s=s*16807%2147483647)/2147483647})();i.lineJoin="round",i.textAlign="center",i.textBaseline="middle";for(let s=0;s<26;s++){i.fillStyle=["#6b2d78","#8fb53a","#6b2d78","#c04a97"][s%4];let r=t*(.08+.84*s/25),o=e*(.24+Math.sin(s*.9)*.05);i.beginPath(),i.arc(r,o,e*(.05+n()*.06),0,7),i.fill()}[..."VLAKY"].forEach((s,r)=>{i.save(),i.translate(t*(.14+r*.18),e*(.56+(r%2?.03:-.03))),i.rotate((n()-.5)*.22),i.font=`900 ${e*.62}px Arial Black, Arial, sans-serif`;for(let[a,l]of[["#5e2769",.17],["#17191c",.1]])i.strokeStyle=a,i.lineWidth=e*l,i.strokeText(s,0,0);let o=i.createLinearGradient(0,-e*.3,0,e*.3);o.addColorStop(0,"#a9dcf2"),o.addColorStop(1,"#3f86bd"),i.fillStyle=o,i.fillText(s,0,0),i.strokeStyle="rgba(255,255,255,.75)",i.lineWidth=e*.012,i.strokeText(s,-e*.012,-e*.012),i.restore()})}function C2(i,t){let e=new ie,n=new kt,s=new Jr(1.1),r=new Jr(.62),o=[],a=.42,l=(d,g,x,m,v=je,_=mh)=>{r.kvader(d-.03,g+.03,-.7,ee+a,x-.03,m+.03),s.kvader(d,g,ee+a,v,x,m,_)};l(0,4.7,-.35,4.6),l(-17.6,0,-1.7,4.6),l(-22.6,-17.6,-3.4,4.6),l(-37.2,-22.6,-1.8,4.6),l(-40.2,-27.4,3.3,9.5,je-.45,Pa),n.box(-6.35,ee-.55,-3.05,22.5,1.1,2.72,5983559).box(2.4,ee-.55,-1.02,4.99,1.1,1.4,5983559),n.box(-14,ee-.62,-4.9,53,1.16,1,lf).box(-30,ee-.62,-3.1,14.8,1.16,2.7,lf);let c=(d,g,x=.52)=>{r.kvader(d-x/2-.05,d+x/2+.05,ee-.1,ee+.46,g-x/2-.05,g+x/2+.05),s.kvader(d-x/2,d+x/2,ee+.46,ee+2.66,g-x/2,g+x/2,mh)};for(let d of[4.42,-1.7,-7.8,-13.9])c(d,-4.1);c(4.42,-1.55),s.kvader(-17.6,4.7,ee+2.66,je,-4.36,-3.84,Pa),s.kvader(4.16,4.7,ee+2.66,je,-3.84,-.35,mh);for(let d of[-1.7,-7.8,-13.9])s.kvader(d-.2,d+.2,ee+2.8,je,-3.84,-1.7,Pa);r.kvader(-.42,.05,ee,ee+1.75,-1.76,-1.3),n.box(-6.5,je-.03,-2.2,22.2,.05,4.2,9078397);let h=(d,g,x,m,v=je)=>{let _=(d+g)/2,y=(x+m)/2,D=g-d,A=m-x;n.box(_,v+.08,y,D-.1,.16,A-.1,Ia).box(_,v+.2,y,D,.13,A,rr).box(_,v+.33,y,D+.1,.14,A+.1,10237490).box(_,v+.42,y,D-.1,.06,A-.1,La)};h(-18,5.45,-4.95,5.35),h(-23.4,-17,-4.952,5.352),h(-37.9,-22.8,-2.5,5.348),h(-40.9,-26.7,2.7,10.15,je-.45);let u=je+.62;for(let d=-37;d<5;d+=3)n.rod([d,je+.4,.4],[d,u,.4],.012,La,4),d<3&&n.rod([d,u,.4],[d+3,u,.4],.008,La,4);for(let[d,g]of[[-12,2.4],[-25,1.6]])s.kvader(d-.35,d+.35,je+.4,je+1.35,g-.3,g+.3,Pa),n.box(d,je+1.4,g,.86,.1,.76,Ia);n.box(4.71,ee+.45+1.03,.68,.05,2.06,1.12,cf).box(5,ee+2.72,.6,.86,.12,1.95,Ia).box(5.02,ee+2.81,.6,.92,.05,2.02,rr);{let d=ee+2.84,g=ee+3.06,x=[4.72,g,-.35],m=[4.72,g,1.5],v=[5.44,d,1.6],_=[5.44,d,-.4];n.quad(x,m,v,_,rr),n.tri(m,[4.72,d,1.6],v,rr),n.tri(x,_,[4.72,d,-.4],rr)}for(let d=0;d<3;d++)n.box(4.72+(1.05-d*.32)/2,ee+.075+d*.15,.68,1.05-d*.32,.15,1.42-d*.05,d%2?9143930:Ia);for(let d of[-.08,1.44]){let g=(x,m)=>[4.76+x*1,ee+.45*(1-x)+m,d];n.rod(g(0,1),g(1,.92),.02,10504255).rod(g(0,.12),g(1,.1),.015,10504255);for(let x=0;x<=8;x++)n.rod(g(x/8,0),g(x/8,1-x*.01),x%8?.009:.02,10504255,4)}e.add(af(2.75,1.45,1024,Math.PI/2,4.712,ee+1.15,3.02,R2));for(let[d,g]of[[4.62,-4.42],[-18.2,4.7],[-8.5,4.7]])n.rod([d,ee,g],[d,je,g],.045,4013888,8);let f=(d,g,x,m=1.2,v=1.15,_=ee+1.95,y=0)=>{n.box(d,_,g+x*.02,m+.14,v+.14,.07,14275782).box(d,_,g+x*.045,m,v,.05,y?cf:2239539).box(d,_-v/2-.1,g+x*.07,m+.24,.05,.16,rr),y||n.box(d,_,g+x*.07,.05,v,.03,14275782).box(d,_+v*.18,g+x*.07,m,.04,.03,14275782)},p=(d,g,x,m=7027244)=>n.box(d,ee+1.04,g+x*.02,1.12,2.12,.08,14275782).box(d,ee+1.02,g+x*.05,.96,2.02,.06,m).box(d+.36,ee+1.02,g+x*.1,.04,.16,.05,12172480);f(-3.4,-1.7,-1),p(-5.9,-1.7,-1),f(-8.6,-1.7,-1,1.2,1.15,ee+1.95,1),f(-11.2,-1.7,-1),p(-15.2,-1.7,-1,5595226),f(-20.1,-3.4,-1,2.6,1.3);for(let d of[-25,-28.4,-31.8,-35.2])f(d,-1.8,-1);for(let d of[-3,-7,-11,-15])f(d,4.6,1);p(-20.4,4.6,1),f(-24.6,4.6,1);for(let d of[-30.5,-34,-37.5])f(d,9.5,1,1,.9,ee+1.85);n.box(-27.37,ee+1.9,6.6,.05,.9,.45,12174536),r.kvader(-2.4,-.42,ee,ee+1.2,-1.77,-1.68);for(let d of[-10,-12.9]){n.box(d,ee+.46,-2.1,1.7,.05,.42,3092787).box(d,ee+.78,-1.86,1.7,.36,.05,3092787);for(let g of[-.7,.7])n.box(d+g,ee+.23,-2.08,.06,.46,.4,2303270)}n.box(2.9,ee+.46,-.78,1.7,.05,.42,3092787).box(2.9,ee+.78,-.5,1.7,.36,.05,3092787);for(let d of[-.7,.7])n.box(2.9+d,ee+.23,-.74,.06,.46,.4,2303270);{let d=new gt(new Me(3.4,.5),t(i,{h:150}));d.position.set(-4.75,je-.32,-4.375),d.rotation.y=Math.PI,e.add(d)}for(let d of[1.4,-4.7,-10.8])o.push([d,je-.09,-2.9,1.2,.18]);o.push([5,ee+2.63,.6,.25,.25]);{n.box(-29,.38+1.1,-18.2-.75,6,2.1,.06,3875874).box(-29,.38+2.24,-18.2,6.3,.08,1.8,5909030).box(-29,.38+.45,-18.2-.5,5.4,.06,.38,7162412);for(let v of[-3,3])n.box(-29+v,.38+1.1,-18.2,.06,2.1,1.5,3875874);for(let v of[-3,0,3])n.rod([-29+v,.38,-18.2+.72],[-29+v,.38+2.2,-18.2+.72],.035,La)}return{G:e,b:n,o:s,t:r,svetla:o}}var hf={nazov:"Liptovsk\xE9 Vlachy",p:[194747001,490877774],os:[17.3,-3.5],podlazia:1,zem:.28,casti:[[-17.6,4.7,-4.4,4.6],[-22.6,-17.6,-3.4,4.6],[-37.2,-22.6,-1.8,4.6],[-40.2,-27.4,3.3,9.5]],obrys:[[4.7,-4.4],[4.7,4.6],[-27.4,4.6],[-27.4,9.5],[-40.2,9.5],[-40.2,3.3],[-37.2,3.3],[-37.2,-1.8],[-22.6,-1.8],[-22.6,-3.4],[-17.6,-3.4],[-17.6,-4.4]],plocha:[-42,26,-4.9,11.5],postav:C2};var xh={"Liptovsk\xE9 Vlachy":hf};var Da=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>e!=i[r][1]>e&&t<(i[r][0]-i[s][0])*(e-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n},P2=(i,t,e)=>{if(!i.ob)return Math.hypot(i.c[0]-t,i.c[1]-e)-i.r;let[n,s,r,o,a,l,c,h]=i.ob,u=t-n,f=e-s,p=u*r+f*o,d=f*r-u*o;return Math.hypot(Math.max(a-p,0,p-l),Math.max(c-d,0,d-h))},tn=200,I2=new G(0,1,0);function gh(i,t,e){return i.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=(modelMatrix*vec4(position,1.0)).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vQ; float qH(vec3 p){ p=fract(p*0.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float qN(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mix(qH(i),qH(i+vec3(1,0,0)),f.x),mix(qH(i+vec3(0,1,0)),qH(i+vec3(1,1,0)),f.x),f.y),mix(mix(qH(i+vec3(0,0,1)),qH(i+vec3(1,0,1)),f.x),mix(qH(i+vec3(0,1,1)),qH(i+vec3(1,1,1)),f.x),f.y),f.z); }`).replace("#include <color_fragment>",`#include <color_fragment>
vec3 qp=mod(vQ,vec3(2000.0)); diffuseColor.rgb*=${(1-e).toFixed(2)}+${(2*e).toFixed(2)}*(qN(qp*${t.toFixed(1)})*0.55+qN(qp*${(t*5.3).toFixed(1)})*0.45);`)},i}function L2(){let i=Qn(5),t=512,e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d");n.fillStyle="#3d3935",n.fillRect(0,0,t,t);for(let r=0;r<5200;r++){let o=i()*t,a=i()*t,l=4+i()*6,c=5+(i()*3|0),h=i()*6.28,u=92+i()*88,f=i()*16,p=[];for(let d=0;d<c;d++){let g=h+d/c*6.28,x=l*(.7+i()*.45);p.push([Math.cos(g)*x,Math.sin(g)*x*.85])}for(let d of[0,-t,t])for(let g of[0,-t,t]){let x=o+d,m=a+g;if(x<-12||x>t+12||m<-12||m>t+12)continue;let v=(_,y,D)=>{n.beginPath(),p.forEach((A,C)=>C?n.lineTo(x+A[0]*D+_,m+A[1]*D+y):n.moveTo(x+A[0]*D+_,m+A[1]*D+y)),n.closePath(),n.fill()};n.fillStyle="rgba(18,16,14,.75)",v(1.6,2,1.08),n.fillStyle=`rgb(${u+f|0},${u+f*.45|0},${u-5|0})`,v(0,0,1),n.fillStyle="rgba(255,250,240,.16)",v(-.8,-1,.6)}}let s=new Se(e);return s.wrapS=s.wrapT=_n,s.anisotropy=12,s.colorSpace=de,s}function za(i,t={}){let e=t.w||1024,n=t.h||192,s=document.createElement("canvas");s.width=e,s.height=n;let r=s.getContext("2d");r.fillStyle=t.bg||"#12408f",r.fillRect(0,0,e,n),t.frame!==!1&&(r.strokeStyle=t.fg||"#fff",r.lineWidth=n*.035,r.strokeRect(n*.06,n*.06,e-n*.12,n-n*.12)),r.fillStyle=t.fg||"#fff",r.textAlign="center",r.textBaseline="middle";let o=n*.56;do r.font=`700 ${o}px Arial, sans-serif`,o-=3;while(r.measureText(i).width>e*.9);r.fillText(i,e/2,n*.53);let a=new Se(s);return a.colorSpace=de,a.anisotropy=8,new ae({map:a,roughness:.5})}var Kr=class{constructor(t,e){this.scene=t,this.net=e,this.loaded=new Map,this.range=1700,this.lamps=[],this.m={ballast:new ze({map:L2()}),top:new ae({color:12172480,metalness:.95,roughness:.28}),side:gh(new ae({color:5978664,metalness:.2,roughness:.85}),1.5,.25),sleeper:gh(new ze({color:16777215}),2.5,.28),stat:gh(new ae({vertexColors:!0,roughness:.82,metalness:.05}),.9,.13),glow:new be({vertexColors:!0,fog:!1}),wire:new Cr({color:2762790}),mast:new ae({vertexColors:!0,roughness:.6,metalness:.35})},di(this.m.ballast,"lozko",.62,mi),di(this.m.sleeper,"podval",.5,mi),di(this.m.stat,"stanica",.92,mi),this.sleeperG=new Te(2.5,.2,.27),this.sleeperG.translate(0,-.27,0),this.mastG=this.mast(),this.reset()}mast(){let t=new kt,e=9212566,n=7024418;return t.box(.09,3.4,0,.03,8,.24,e).box(-.09,3.4,0,.03,8,.24,e).box(0,3.4,0,.18,8,.03,e).box(0,-.45,0,.7,.5,.7,10131344),t.rod([-.1,6.95,0],[-3.05,6.95,0],.028,e).rod([-.1,5.95,0],[-3.05,6.92,0],.024,e).rod([-1.55,6.42,0],[-2.7,5.78,0],.018,e).rod([-2.7,5.78,0],[-3.1,5.53,0],.014,e),t.rod([-.2,6.95,0],[-.55,6.95,0],.075,n,8).rod([-.2,5.98,0],[-.5,6.08,0],.075,n,8),t.build()}reset(){for(let t of this.loaded.values())this.dispose(t);this.loaded.clear(),this.pieces=new Map,this.platforms=[],this.buildings=[],this.crossings=[],this.lamps=[],this.wait=[],this.navest=new Map,this.predl=new Set,this.plochy=[]}obj(t,e,n,s,r,o,a){let l=this.up?this.up.naj(t,e,n):null;return this.ED&&!l&&this.ED.push({d:t,x:e,z:n,y:s,r,h:o,...a}),!!l}dispose(t){this.scene.remove(t),t.traverse(e=>{e.geometry&&e.geometry!==this.sleeperG&&e.geometry!==this.mastG&&e.geometry!==this.signG&&e.geometry.dispose(),e.isInstancedMesh&&e.dispose()})}put(t,e,n,s){let r=Math.floor(t/tn)+","+Math.floor(e/tn);this.pieces.has(r)||this.pieces.set(r,{runs:[],plats:[],blds:[],sigs:[],stops:[],decks:[],tubes:[],cross:[],zn:[]}),this.pieces.get(r)[n].push(s);let o=this.loaded.get(r);o&&(this.dispose(o),this.loaded.delete(r))}add(t,e){let n=this.net,s=(o,a,l,c)=>this.put(o,a,l,c),r=t.map(o=>{let a=[];for(let u=0;u<o.n;u++){if(u){let f=o.s[u]-o.s[u-1],p=Math.ceil(f/25),d=[];for(let g=1;g<p;g++)d.push(g/p);for(let g of[...o.br,...o.tu])for(let x of g){let m=(x-o.s[u-1])/f;m>.001&&m<.999&&d.push(m)}d.sort((g,x)=>g-x);for(let g of d)a.push([o.x[u-1]+(o.x[u]-o.x[u-1])*g,o.z[u-1]+(o.z[u]-o.z[u-1])*g,o.s[u-1]+f*g])}a.push([o.x[u],o.z[u],o.s[u]])}let l=(u,f)=>u.some(p=>f>=p[0]-.05&&f<=p[1]+.05);a.forEach((u,f)=>{let p=a[Math.max(0,f-1)],d=a[Math.min(a.length-1,f+1)],g=Math.hypot(d[0]-p[0],d[1]-p[1])||1;u.push((d[0]-p[0])/g,(d[1]-p[1])/g,n.y(o.i,u[2]),l(o.tu,u[2])?2:l(o.br,u[2])?1:0)});for(let[u,f]of[[o.br,"decks"],[o.tu,"tubes"]])for(let p of u)for(let d=p[0],g=Math.max(1,Math.ceil((p[1]-p[0])/180)),x=0;x<g;x++){let m=d+(p[1]-d)*x/g,v=d+(p[1]-d)*(x+1)/g,_=n.at(o.i,(m+v)/2);s(_.x,_.z,f,{e:o.i,a:m,b:v,p0:x===0,p1:x===g-1,L:p[1]-p[0]})}let c=null,h=null;for(let u=1;u<a.length;u++){let f=(a[u][0]+a[u-1][0])/2,p=(a[u][1]+a[u-1][1])/2,d=Math.floor(f/tn)+","+Math.floor(p/tn);d!==h&&(h=d,c={e:o.i,pts:[a[u-1]]},s(f,p,"runs",c)),c.pts.push(a[u])}for(let u of[0,1])if(!n.links.has(o.i*2+u)){let f=n.at(o.i,u?o.len:0),p=u?1:-1;s(f.x,f.z,"stops",{y:n.y(o.i,u?o.len:0),x:f.x,z:f.z,fx:f.tx*p,fz:f.tz*p})}return a});for(let o of e.sg){let a=n.edges[o[0]],l=o[1]/1e5*a.len,c=n.at(o[0],l);{let h=this.navest.get(o[0]);h||this.navest.set(o[0],h=[]),h.push({s:l,dir:o[2],kind:o[3],dwarf:o[4],ref:o[5],x:c.x,z:c.z,y:n.y(o[0],l),fx:c.tx*o[2],fz:c.tz*o[2]})}s(c.x,c.z,"sigs",{y:n.y(o[0],l),x:c.x,z:c.z,fx:c.tx*o[2],fz:c.tz*o[2],kind:o[3],dwarf:o[4],ref:o[5]})}for(let o of e.x){let a=n.edges[o[0]],l=o[1]/1e5*a.len,c=n.at(o[0],l),h={e:o[0],s:l,x:c.x,z:c.z,y:n.y(o[0],l),u:[o[2],o[3]],w:o[4],track:o[5],bar:o[6]};this.crossings.push(h),s(c.x,c.z,"cross",h)}for(let[o,a,l,c,h]of e.zn||[]){let u=n.zc(o,a/1e5*n.edges[o].c[n.edges[o].n-1]),f=n.at(o,u);s(f.x,f.z,"zn",{t:c,v:h,x:f.x,z:f.z,y:n.y(o,u),fx:f.tx*l,fz:f.tz*l})}for(let[o,a,l]of e.km||[]){let c=n.edges[o];for(let h=l>0?(100-a%100)%100:a%100;h<c.c[c.n-1];h+=100){let u=Math.round((a+l*h)/100)*100,f=n.zc(o,h),p=n.at(o,f);u>=0&&s(p.x,p.z,"zn",{t:"km",v:u,x:p.x,z:p.z,y:n.y(o,f),fx:p.tx,fz:p.tz})}}for(let o of e.pl)this.wait.push(["p",o]);for(let o of e.b)xh[n.stations[o.s].name]||this.wait.push(["b",o]);return this.predlohy(),this.wait=this.wait.filter(([o,a])=>{let l=n.pts(a.p),c=n.yNear(l[0][0],l[0][1],o==="p"?20:90);if(c===null)return!0;if(o==="p"){let h=[];for(let f=0;f<l.length;f+=2)h.push([...l[f],...l[f+1],n.yNear((l[f][0]+l[f+1][0])/2,(l[f][1]+l[f+1][1])/2,20)??c]);let u={st:a.s,rows:h,n:a.n,k:a.k};this.platforms.push(u);for(let f=1;f<h.length;f++){let p=h[f-1],d=h[f];f%6===2&&this.lamps.push([(p[0]+p[2])/2,(p[1]+p[3])/2,p[4]]),s((p[0]+d[2])/2,(p[1]+d[3])/2,"plats",{p:u,i:f})}}else{let h=l.reduce((f,p)=>[f[0]+p[0]/l.length,f[1]+p[1]/l.length],[0,0]),u={st:a.s,l:a.l,pts:l,c:h,r:Math.max(...l.map(f=>Math.hypot(f[0]-h[0],f[1]-h[1]))),y:n.yNear(h[0],h[1],90)??c};u.nad=this.podBudovou(l),this.buildings.push(u),s(h[0],h[1],"blds",u)}return!1}),r}predlohy(){let t=this.net;for(let e of Object.values(xh)){if(this.predl.has(e))continue;let n=t.stations.findIndex(g=>g.name===e.nazov);if(n<0||!t.stations[n].on.length)continue;let s=t.X(e.p[0]),r=t.Z(e.p[1]),o=t.yNear(s,r,40);if(o===null)continue;this.predl.add(e);let a=Math.hypot(...e.os),l=e.os[0]/a,c=e.os[1]/a,h=(g,x)=>[s+g*l-x*c,r+g*c+x*l],u=e.obrys.map(g=>h(...g)),f=([g,x,m,v])=>h((g+x)/2,(m+v)/2),p=g=>[s,r,l,c,...g];for(let g of e.casti){let[x,m,v,_]=g;this.buildings.push({st:n,l:e.podlazia,pts:[[x,v],[m,v],[m,_],[x,_]].map(y=>h(...y)),c:f(g),r:Math.hypot(m-x,_-v)/2,y:o,ob:p(g)})}this.plochy.push({c:f(e.plocha),r:Math.hypot(e.plocha[1]-e.plocha[0],e.plocha[3]-e.plocha[2])/2,y:o+e.zem,ob:p(e.plocha)});let d=f(e.casti[0]);this.put(d[0],d[1],"blds",{st:n,l:e.podlazia,pts:u,c:d,r:Math.max(...u.map(g=>Math.hypot(g[0]-d[0],g[1]-d[1]))),y:o,m:e,x:s,z:r,ux:l,uz:c})}}predloha(t,e,n,s,r){let o=of(),{G:a,b:l,o:c,t:h,svetla:u}=n.m.postav(this.net.stations[n.st].name,za);for(let[f,p]of[[l,this.m.stat],[c,o.omietka],[h,o.tehla]]){let d=new gt(f.build(),p);d.castShadow=d.receiveShadow=!0,a.add(d)}a.position.set(n.x-s,0,n.z-r),a.rotation.y=Math.atan2(-n.uz,n.ux),e.add(a);for(let[f,p,d,g,x]of u)t.box(n.x-s+f*n.ux-d*n.uz,p,n.z-r+f*n.uz+d*n.ux,g,.05,x,16772548,a.rotation.y)}podBudovou(t,e){let n=t.map(u=>u[0]),s=t.map(u=>u[1]),r=this.net,o=r.cell,a=Math.min(...n),l=Math.max(...n),c=Math.min(...s),h=Math.max(...s);for(let u=Math.floor(a/o);u<=Math.floor(l/o);u++)for(let f=Math.floor(c/o);f<=Math.floor(h/o);f++)for(let[p,,d,g,x,m]of r.grid.get(u+","+f)||[]){let v=Math.ceil(Math.hypot(x-d,m-g)/3)||1;for(let _=0;_<=v;_++)if(Da(t,d+(x-d)*_/v,g+(m-g)*_/v)){let y=r.edges[p];if(y.tu.length){let D=1e9,A=0;for(let C=0;C<y.n;C++){let L=Math.hypot(y.x[C]-d,y.z[C]-g);L<D&&(D=L,A=y.s[C])}if(y.tu.some(C=>A>=C[0]-5&&A<=C[1]+5))continue}if(!e||y.main||!Da(t,y.x[0],y.z[0])&&!Da(t,y.x[y.n-1],y.z[y.n-1]))return!0}}return!1}blocked(t,e,n){let s=this.platforms.filter(o=>o.rows.some(a=>Math.hypot(a[0]-t,a[1]-e)<n+12)),r=this.buildings.filter(o=>Math.hypot(o.c[0]-t,o.c[1]-e)<o.r+n+10);return!s.length&&!r.length?null:(o,a,l=.4)=>{for(let c of r)if(P2(c,o,a)<l)return!0;for(let c of s)for(let h=1;h<c.rows.length;h++){let u=c.rows[h-1],f=c.rows[h],p=(u[0]+u[2])/2,d=(u[1]+u[3])/2,g=(f[0]+f[2])/2,x=(f[1]+f[3])/2,m=g-p,v=x-d,_=m*m+v*v,y=Math.max(0,Math.min(1,((o-p)*m+(a-d)*v)/_));if(Math.hypot(p+m*y-o,d+v*y-a)<Math.hypot(u[0]-u[2],u[1]-u[3])/2+l)return!0}return!1}}sweep(t,e,n,s,r){let o=[],a=[],l=[],c=[];for(let u of t)for(let[f,p,d,g]of e){let x=Math.hypot(d-f,g-p),m=-(g-p)/x,v=(d-f)/x,_=o.length/3;u.pts.forEach((y,D)=>{let A=-y[4],C=y[3];for(let[L,E]of[[f,p],[d,g]])o.push(y[0]-n+A*L,E+y[5],y[1]-s+C*L),a.push(A*m,v,C*m),r&&l.push((y[0]-n+A*L)/2.5,(y[1]-s+C*L)/2.5);if(D){let L=_+D*2;c.push(L-2,L-1,L,L-1,L+1,L)}})}let h=new ge;return h.setAttribute("position",new Ht(o,3)),h.setAttribute("normal",new Ht(a,3)),r&&h.setAttribute("uv",new Ht(l,2)),h.setIndex(c),h}build(t){let e={},n=d=>{let g=this.vrstvy?d:"vse";return e[g]||(e[g]={b:new kt,glow:new kt,glowN:new kt,T:new Ca,LA:[],v:d})},s=this.pieces.get(t),[r,o]=t.split(",").map(Number),a=r*tn,l=o*tn,c=new ie;c.position.set(a,0,l);let h=(d,g,x,m=!0)=>{let v=new gt(d,g);return v.castShadow=x,v.receiveShadow=m,c.add(v),v},u=(d,g)=>{let x=n(d),m=c.children.length;if(this.T=x.T,this.LA=x.LA,g(x.b,x.glow,x.glowN),this.vrstvy)for(let v=m;v<c.children.length;v++)c.children[v].traverse(_=>_.layers.set(j0[d]))};this.ED=this.vrstvy?c.userData.ed=[]:null,s.runs.length&&u("kolaje",()=>{h(this.sweep(s.runs,[[-3.1,Vn-.05,-1.95,-.2],[-1.95,-.2,1.95,-.2],[1.95,-.2,3.1,Vn-.05]],a,l,!0),this.m.ballast,!1);let d=.7535,g=[],x=[];for(let E of[-d,d])g.push([E-.036,0,E+.036,0]),x.push([E-.036,-.045,E-.036,0],[E-.012,-.15,E-.012,-.045],[E-.072,-.17,E-.012,-.145],[E+.036,0,E+.036,-.045],[E+.012,-.045,E+.012,-.15],[E+.012,-.145,E+.072,-.17]);h(this.sweep(s.runs,g,a,l),this.m.top,!1),h(this.sweep(s.runs,x,a,l),this.m.side,!1);let m=[],v=new ke,_=new Et,y=new G(1,1,1),D=new G;for(let E of s.runs){let b=this.net.edges[E.e];for(let T=1;T<E.pts.length;T++){let Z=E.pts[T-1],W=E.pts[T],X=W[2]-Z[2],j=Math.atan2(W[0]-Z[0],W[1]-Z[1]);for(let S=Math.ceil(Z[2]/.61)*.61;S<W[2];S+=.61){let P=(S-Z[2])/X;m.push([Z[0]+(W[0]-Z[0])*P-a,Z[5]+(W[5]-Z[5])*P-.002*(E.e%6),Z[1]+(W[1]-Z[1])*P-l,j,b.main,Math.atan2(Z[5]-W[5],X)])}}}let A=new yn(this.sleeperG,this.m.sleeper,m.length),C=new Ft(9276035),L=new Ve(0,0,0,"YXZ");m.forEach((E,b)=>{v.setFromEuler(L.set(E[5],E[3],0)),_.compose(D.set(E[0],E[1],E[2]),v,y),A.setMatrixAt(b,_),A.setColorAt(b,C)}),A.receiveShadow=!0,A.computeBoundingSphere(),c.add(A),c.userData.sleepers=A}),s.runs.length&&u("trakcia",()=>this.catenary(s.runs,c,a,l));let f=this.SL||[];this.SL=null,u("kolaje",d=>{for(let g of s.decks)this.deck(d,g,a,l);for(let g of s.tubes)this.tube(c,g,a,l);for(let g of s.cross)this.crossing(d,g,a,l)}),u("stanice",(d,g,x)=>{for(let m of s.plats)this.platform(d,x,c,m,a,l)});let p=(d,g,x)=>u(d,(m,v,_)=>{let y=[m,v,_].map(A=>A.p.length),D=c.children.length;x(m,v,_),[m,v,_].forEach((A,C)=>{for(let L=y[C]+1;L<A.p.length;L+=3)A.p[L]+=g});for(let A=D;A<c.children.length;A++)c.children[A].position.y+=g});for(let d of s.blds)this.obj("stanica",d.c[0],d.c[1],d.y+(d.nad?7.3:-1),d.r,d.l*3.5+2,{pts:d.pts,st:d.st})||p("stanice",d.y,(g,x,m)=>this.building(g,m,c,d,a,l));for(let d of s.sigs)this.obj("navestidlo",d.x-d.fz*2.36,d.z+d.fx*2.36,d.y,.7,d.dwarf?1:5.6,{kind:d.kind,ref:d.ref}),p("navestidla",d.y,(g,x)=>this.signal(g,x,d,a,l));for(let d of s.stops)this.obj("zarazadlo",d.x,d.z,d.y-.5,1.6,2);for(let[d,g]of[[s.decks,"most"],[s.tubes,"tunel"]])for(let x of d){let m=this.net.at(x.e,(x.a+x.b)/2);this.obj(g,m.x,m.z,this.net.y(x.e,(x.a+x.b)/2)-1.8,2.6,g==="most"?1.6:8,{dl:x.L})}for(let d of s.stops)p("kolaje",d.y,g=>this.buffer(g,d,a,l));u("trakcia",(d,g,x)=>{for(let[m,v,_,y,D,A,C]of f)d.rod([m,v+A-.35,_],[m+y*C,v+A,_+D*C],.035,7041654,5).box(m+y*C,v+A,_+D*C,.7,.1,.28,3817540,Math.atan2(-D,y)),x.box(m+y*C,v+A-.07,_+D*C,.55,.04,.2,16769710,Math.atan2(-D,y))}),u("navestidla",d=>{for(let g of s.zn)sf(d,this.T,g,this,a,l)}),c.userData.lamps=[];for(let d of Object.values(e))u(d.v,()=>{if(d.LA.length&&c.add(O0(d.LA.map(g=>[g[0],g[1],g[2],g[4]||[0,0,0,0].fill(g[3]-.14)]))),d.T.empty||h(d.T.build(),nf(),!1),d.b.empty||h(d.b.build(),this.m.stat,!0),d.glow.empty||h(d.glow.build(),this.m.glow,!1,!1),!d.glowN.empty){let g=h(d.glowN.build(),this.m.glow,!1,!1);g.visible=this.night>.4,c.userData.lamps.push(g)}});return this.ED=null,c}lampaStoziar(t,e,n,s,r,o,a){let l=Zr(Math.round(t),Math.round(e))%100,c=1e9,h=1;for(let x of this.net.stations){let m=Math.hypot(x.x-t,x.z-e);m<c&&(c=m,h=x.halt)}let u=this.crossings.some(x=>Math.hypot(x.x-t,x.z-e)<45);if(l>=(c<(h?130:700)?62:u?80:7))return;let f=7.4,p=1.5,d=t-o,g=e-a;(this.SL||(this.SL=[])).push([d,n,g,s,r,f,p]),this.LA.push([d+s*p,n+f-.12,g+r*p,n-.17])}catenary(t,e,n,s){let r=[],o=[],a=this.net,l=54;for(let c of t){let h=a.edges[c.e];if(!h.el)continue;let u=h.c[h.n-1],f=Math.max(1,Math.round(u/l)),p=u/f,d=h.len/f,g=_=>a.zc(c.e,_*p),x=c.pts[0][2],m=c.pts[c.pts.length-1][2],v=_=>{let y=a.at(c.e,g(_)),D=_===0||_===f?0:_%2?.2:-.2;return{x:y.x,z:y.z,rx:-y.tz,rz:y.tx,zz:D,y:a.y(c.e,g(_))}};for(let _=0;_<f;_++){let y=g(_+.5);if(y<x||y>=m)continue;let D=v(_),A=v(_+1),C=(T,Z)=>{let W=g(_+T),X=a.at(c.e,W),j=D.zz+(A.zz-D.zz)*T;return[X.x-X.tz*j-n,Z+a.y(c.e,W),X.z+X.tx*j-s]},L=8,E=C(0,5.52),b=C(0,6.95);for(let T=1;T<=L;T++){let Z=T/L,W=C(Z,5.52),X=6.95-1*4*Z*(1-Z),j=C(Z,d<25?6.95:X);o.push(...E,...W,...b,...j),T<L&&d>=25&&o.push(...W,...j),E=W,b=j}if(_>0||d>40)for(let T of c.e%2?[1,-1]:[-1,1]){let Z=D.x+D.rx*3.15*T,W=D.z+D.rz*3.15*T;if(h.tu.some(j=>g(_)>j[0]-1&&g(_)<j[1]+1)||a.near(Z,W,6)<2.45)continue;let X=this.blocked(Z,W,4);if(!(X&&X(Z,W,-.3))){if(this.obj("stoziar",Z,W,D.y-.6,.7,8.2))break;r.push([Z-n,W-s,Math.atan2(-D.rz*T,D.rx*T),D.y]),this.lampaStoziar(Z,W,D.y,-D.rx*T,-D.rz*T,n,s);break}}}}if(o.length){let c=new ge;c.setAttribute("position",new Ht(o,3));let h=new na(c,this.m.wire);e.add(h),e.userData.wire=h}if(r.length){let c=new yn(this.mastG,this.m.mast,r.length),h=new Et,u=new ke;r.forEach((f,p)=>{u.setFromAxisAngle(I2,f[2]),h.compose(new G(f[0],f[3],f[1]),u,new G(1,1,1)),c.setMatrixAt(p,h)}),c.castShadow=c.receiveShadow=!0,c.computeBoundingSphere(),e.add(c)}}tube(t,e,n,s){let r=this.net,o=e.b-e.a,a=Math.max(1,Math.ceil(o/12)),l=[],c=r.at(e.e,(e.a+e.b)/2),h=m=>r.near(c.x-c.tz*m*4.4,c.z+c.tx*m*4.4,3,e.e)<2.4,u=[[0,6.7],[1.4,6.5],[2.5,5.8],[3.1,4.4],[3.3,2.2],[3.3,-.62]],f=[[0,6.7],[2.5,6.7]],p=new kt,d=[...h(-1)?f:u].reverse().map(([m,v])=>[-m,v]).concat((h(1)?f:u).slice(1));for(let m=0;m<=a;m++){let v=e.a+o*m/a,_=r.at(e.e,v);l.push({x:_.x-n,z:_.z-s,y:r.y(e.e,v),rx:-_.tz,rz:_.tx,tx:_.tx,tz:_.tz})}let g=(m,v,_,y=0)=>[m.x+m.rx*v+m.tx*y,m.y+_,m.z+m.rz*v+m.tz*y];for(let m=1;m<=a;m++){let v=l[m-1],_=l[m];for(let y=1;y<d.length;y++)p.quad(g(v,...d[y-1]),g(v,...d[y]),g(_,...d[y]),g(_,...d[y-1]),m%2?2828583:3157547);p.quad(g(v,-3.3,-.62),g(_,-3.3,-.62),g(_,3.3,-.62),g(v,3.3,-.62),2499359)}for(let[m,v,_]of[[l[0],e.p0,-.4],[l[a],e.p1,.4]])if(v)for(let y=1;y<d.length;y++){let D=b=>{let T=b[1]>5?1.9:1.2;return[b[0]*(1+1.3/Math.max(3.3,Math.abs(b[0])+.01)*(Math.abs(b[0])>1?1:.4)),b[1]>0?b[1]+(b[1]>4?T:0):b[1]-1]},A=d[y-1],C=d[y],L=D(A),E=D(C);p.quad(g(m,...A,_),g(m,...C,_),g(m,...E,_),g(m,...L,_),10130308),p.quad(g(m,...L,_),g(m,...E,_),g(m,...E,-_*3),g(m,...L,-_*3),9077880),p.quad(g(m,...A,_),g(m,...C,_),g(m,...C,0),g(m,...A,0),6972762)}let x=new gt(p.build(),this.m.tube||(this.m.tube=new ze({vertexColors:!0,side:Pe})));x.castShadow=!0,t.add(x)}deck(t,e,n,s){let r=e.b-e.a,o=Math.max(1,Math.ceil(r/8)),a=this.net,l=2.5,c=[];for(let d=0;d<=o;d++){let g=e.a+r*d/o,x=a.at(e.e,g);c.push({x:x.x-n,z:x.z-s,y:a.y(e.e,g),rx:-x.tz,rz:x.tx})}let h=(d,g,x)=>[d.x+d.rx*g,d.y+x,d.z+d.rz*g],u=9407362,f=5925468,p=r>14?-1.75:-1.25;for(let d=1;d<=o;d++){let g=c[d-1],x=c[d];t.quad(h(g,-l,-.5),h(g,l,-.5),h(x,l,-.5),h(x,-l,-.5),u),t.quad(h(g,l,p),h(g,-l,p),h(x,-l,p),h(x,l,p),u),t.quad(h(g,-l,p),h(g,-l,-.1),h(x,-l,-.1),h(x,-l,p),u),t.quad(h(g,l,-.1),h(g,l,p),h(x,l,p),h(x,l,-.1),u);for(let m of[-l,l])if(!(a.near(g.x+n+g.rx*m*1.7,g.z+s+g.rz*m*1.7,4,e.e)<2.6)){t.rod(h(g,m,-.1),h(g,m,1),.03,f,5);for(let _ of[.5,1])t.rod(h(g,m,_),h(x,m,_),.024,f,5)}}for(let[d,g]of[[c[0],e.p0],[c[o],e.p1]])g&&t.box(d.x,d.y-3.4,d.z,5.4,5.6,1.2,10130826,Math.atan2(-d.rz,d.rx));if(r>34){let d=Math.round(r/24);for(let g=1;g<d;g++){let x=c[Math.round(o*g/d)];t.box(x.x,x.y-11,x.z,3.6,19,1.5,10130826,Math.atan2(-x.rz,x.rx))}}}crossing(t,e,n,s){let r=this.net.at(e.e,e.s),o=e.y,a=r.x-n,l=r.z-s,c=e.u,h=[-c[1],c[0]],u=e.w/2+.4,f=e.track?8023382:5921371,p=(v,_,y)=>[a+c[0]*v+h[0]*_,o+y,l+c[1]*v+h[1]*_],d=Math.max(.45,Math.abs(r.tx*h[0]+r.tz*h[1])),g=1.9/d,x=7.5/d,m=[[-x,-.62],[-g,-.012],[g,-.012],[x,-.62]];for(let v=1;v<4;v++){let[_,y]=m[v-1],[D,A]=m[v];t.quad(p(_,u,y),p(D,u,A),p(D,-u,A),p(_,-u,y),f);for(let C of[-1,1]){let L=[p(_,u*C,y),p(D,u*C,A),p(D,u*C,A-.6),p(_,u*C,y-.6)];C>0&&L.reverse(),t.quad(...L,7235934)}}if(!e.track){for(let v of[-1,1]){let[_,,y]=p(-v*(5.2/d),(u+.9)*v,0),D=Math.atan2(c[0]*v,c[1]*v);if(!(this.net.near(_+n,y+s,4)<2.6)){t.rod([_,o-.7,y],[_,o+2.4,y],.05,14211282);for(let A of[.6,-.6])t.geo(new Te(1.15,.14,.03),15921386,new Et().makeRotationFromEuler(new Ve(0,D,A,"YXZ")).setPosition(_,o+2.35,y));e.sk=d}}e.sk=d}}platform(t,e,n,{p:s,i:r},o,a){let l=X=>[X[2],X[3],X[0],X[1],X[4]],c=l(s.rows[r-1]),h=l(s.rows[r]),u=.38+c[4],f=.38+h[4],p=[c[0]-o,c[1]-a],d=[c[2]-o,c[3]-a],g=[h[0]-o,h[1]-a],x=[h[2]-o,h[3]-a],m=(X,j,S)=>[X[0]+(j[0]-X[0])*S,X[1]+(j[1]-X[1])*S],v=(X,j)=>[X[0],j,X[1]],_=Math.hypot(d[0]-p[0],d[1]-p[1]),y=[[0,.16,12104874],[.16,.3,15329247],[.3,_-.3,7828590],[_-.3,_-.16,15329247],[_-.16,_,12104874]];for(let[X,j,S]of y)j>X&&t.quad(v(m(p,d,X/_),u),v(m(g,x,X/_),f),v(m(g,x,j/_),f),v(m(p,d,j/_),u),S);let D=Vn-.1+Math.min(c[4],h[4]),A=10262413;t.quad(v(p,D),v(g,D),v(g,f),v(p,u),A),t.quad(v(d,u),v(x,f),v(x,D),v(d,D),A),r===1&&t.quad(v(p,u),v(d,u),v(d,D),v(p,D),A),r===s.rows.length-1&&t.quad(v(x,f),v(g,f),v(g,D),v(x,D),A);let C=(p[0]+d[0])/2,L=(p[1]+d[1])/2,E=(d[0]-p[0])/_,b=(d[1]-p[1])/_,T=Math.atan2(-b,E),Z=s.rows.length,W=(X,j,S,P)=>!this.obj(X,C+o,L+a,u-.1,j,S,{st:s.st,...P});if(rf(t,this.T,s,r,{je:W,net:this.net,mx:C,mz:L,Y:u,W:_,a:[E,b],L:Math.hypot(g[0]-p[0],g[1]-p[1]),vol:this.net.near(c[0],c[1],4)<2.2?this.net.near(c[2],c[3],4)<2.2?0:1:-1}),r%3===2&&W("lampast",.5,5)){let X=[C,L],j=(P,z,H)=>[X[0]+E*P-b*z,H,X[1]+b*P+E*z],S=_/2-.05;this.LA.push([C,5.1+c[4],L,0,[j(-S,-10,u+.03),j(S,-10,u+.03),j(S,10,u+.03),j(-S,10,u+.03)]],[C,5.1+c[4],L,c[4]-.17]),t.rod([C,u,L],[C,5.2+c[4],L],.055,5002072).box(C,5.22+c[4],L,Math.min(1.9,_),.07,.12,5002072,T);for(let P of[-1,1])e.box(C+E*P*.7,5.17+c[4],L+b*P*.7,.42,.04,.2,16773320,T)}if(r%6===4&&_>1.6&&W("lavicka",.95,.8)){t.box(C,u+.45,L,.42,.05,1.7,9067052,T);for(let X of[-.65,.65])t.box(C-b*X,u+.22,L+E*X,.36,.44,.06,3817283,T)}if((r===Math.max(1,Math.floor(Z*.2))||r===Math.floor(Z*.75))&&W("tabula",1.6,3)){let X=this.net.stations[s.st].name,j=(this.signM||(this.signM={}))[X]||(this.signM[X]=za(X)),S=3.1,P=-b,z=E;for(let H of[-1.3,1.3])t.rod([C+P*H,u,L+z*H],[C+P*H,2.95+c[4],L+z*H],.04,5002072);for(let H of[0,Math.PI]){let J=new gt(this.signG||(this.signG=new Me(3.1,.58)),j);J.position.set(C+(H?-E:E)*.045,2.6+c[4],L+(H?-b:b)*.045),J.rotation.y=Math.atan2(E,b)+H,n.add(J)}t.box(C,2.6+c[4],L,.07,.62,S+.06,864108,T)}}nadTratou(t,e,n,s,r,o){let a=s.pts.map(L=>[L[0]-r,L[1]-o]);a.length>3&&Math.hypot(a[0][0]-a[a.length-1][0],a[0][1]-a[a.length-1][1])<.1&&a.pop();let l=0;a.forEach((L,E)=>{let b=a[(E+1)%a.length];l+=L[0]*b[1]-b[0]*L[1]}),l<0&&(a=a.reverse());let c=Math.max(1,s.l-1),h=7.35,u=h+1+c*3.6,f=13617336,p=5593434,d=9408394,g=a.map(L=>new se(L[0],L[1])),x=0,m=null;for(let[L,E,b]of zr.triangulateShape(g,[])){let T=(X,j)=>[a[X][0],j,a[X][1]],Z=(a[E][0]-a[L][0])*(a[b][1]-a[L][1])-(a[b][0]-a[L][0])*(a[E][1]-a[L][1]),W=Z>0?[L,E,b]:[L,b,E];t.tri(T(W[0],h),T(W[1],h),T(W[2],h),d),t.tri(T(W[0],u),T(W[2],u),T(W[1],u),8224898)}a.forEach((L,E)=>{let b=a[(E+1)%a.length],T=Math.hypot(b[0]-L[0],b[1]-L[1]);if(T<.2)return;let Z=(b[0]-L[0])/T,W=(b[1]-L[1])/T,X=W,j=-Z,S=Math.atan2(-W,Z),P=(z,H,J)=>[L[0]+Z*z+X*J,H,L[1]+W*z+j*J];t.quad(P(T,h,0),P(0,h,0),P(0,u+.6,0),P(T,u+.6,0),f),t.box(...P(T/2,h+.35,.1),T+.2,.9,.24,p,S).box(...P(T/2,u+.5,0),T+.3,.3,.4,14999764,S);for(let z=0;z<c;z++){let H=h+2.7+z*3.6,J=Math.max(1,Math.floor(T/2.4));if(T<1.6)break;t.box(...P(T/2,H,.02),T-.5,2.2,.1,15328988,S);for(let $=0;$<J;$++){let rt=($+.5)*T/J;t.box(...P(rt,H,.06),T/J-.24,2,.06,2503742,S),Zr($*5+z,E*11)%5<3&&e.box(...P(rt,H,.08),T/J-.28,1.95,.04,16769188,S)}}T>x&&(x=T,m=[P,T,S,Z,W])});let[,,,v,_]=m,y=[0,0];for(let L of a)y[0]+=L[0]/a.length,y[1]+=L[1]/a.length;let D=(L,E)=>this.net.near(L+r,E+o,8);for(let L=-14;L<=14;L++)for(let E=-14;E<=14;E++){let b=null;for(let T of[0,.8,-.8,1.6,-1.6,2.4,-2.4]){let Z=y[0]+v*L*9-_*(E*7+T),W=y[1]+_*L*9+v*(E*7+T);if(!Da(a,Z,W))continue;let X=D(Z,W);X>2.35&&(!b||X>b[2])&&(b=[Z,W,X])}b&&(t.box(b[0],h/2-.4,b[1],.55,h+.8,.55,10724252,Math.atan2(-_,v)),e.box(b[0]+v*4.5,h-.06,b[1]+_*4.5,1.3,.08,.22,16773327,Math.atan2(-_,v)))}let A=this.net.stations[s.st].name,C=za(A,{bg:"#0d2f6c",fg:"#ffffff",w:1024,h:100,frame:!1});for(let[L,E]of a.entries()){let b=a[(L+1)%a.length],T=Math.hypot(b[0]-E[0],b[1]-E[1]);if(T<14)continue;let Z=(b[1]-E[1])/T,W=-(b[0]-E[0])/T,X=Math.min(12,T*.6),j=new gt(new Me(X,X*.1),C);j.position.set((E[0]+b[0])/2+Z*.26,h+.4,(E[1]+b[1])/2+W*.26),j.scale.y=.75,j.rotation.y=Math.atan2(Z,W),n.add(j)}}building(t,e,n,s,r,o){if(s.m)return this.predloha(e,n,s,r,o);if(s.nad)return this.nadTratou(t,e,n,s,r,o);let a=s.pts.map($=>[$[0]-r,$[1]-o]),l=0;a.forEach(($,rt)=>{let tt=a[(rt+1)%a.length];l+=$[0]*tt[1]-tt[0]*$[1]}),l<0&&(a=a.reverse());let c=Math.max(1,s.l),h=c*3.5+.5,u=Vn-.1,f=14204806,p=9275002,d=0,g=1,x=0;a.forEach(($,rt)=>{let tt=a[(rt+1)%a.length],N=Math.hypot(tt[0]-$[0],tt[1]-$[1]),K=(tt[0]-$[0])/N,mt=(tt[1]-$[1])/N,yt=mt,It=-K,Bt=Math.atan2(-mt,K);N>d&&(d=N,g=K,x=mt);let Lt=(Yt,re,Y)=>[$[0]+K*Yt+yt*Y,re,$[1]+mt*Yt+It*Y];t.quad(Lt(N,.5,0),Lt(0,.5,0),Lt(0,h,0),Lt(N,h,0),f),t.quad(Lt(N,u,.08),Lt(0,u,.08),Lt(0,.5,.08),Lt(N,.5,.08),p),t.quad(Lt(N,.5,.08),Lt(0,.5,.08),Lt(0,.5,0),Lt(N,.5,0),p),t.box(...Lt(N/2,h-.12,.08),N+.16,.24,.16,15722191,Bt);let ne=Math.floor(N/2.9);for(let Yt=0;Yt<c;Yt++)for(let re=0;re<ne;re++){let Y=(re+.5)*N/ne,jt=2+Yt*3.5,Vt=Yt===0&&ne>2&&re===ne>>1,Xt=Vt?2.5:1.65,Ct=Vt?1.15:jt;t.box(...Lt(Y,Ct,.03),1.32,Xt+.22,.1,Vt?5913122:15854816,Bt);let pe=!Vt&&Zr(re*7+Yt,rt*13)%3===0;t.box(...Lt(Y,Ct+(Vt?.35:0),.07),Vt?.8:1.08,Vt?Xt*.55:Xt,.06,2042419,Bt),Vt||t.box(...Lt(Y,Ct,.1),.06,Xt,.05,15854816,Bt),pe&&e.box(...Lt(Y,Ct,.085),1.06,Xt-.03,.04,16766346,Bt)}});let m=1e9,v=-1e9,_=1e9,y=-1e9;for(let $ of a){let rt=$[0]*g+$[1]*x,tt=-$[0]*x+$[1]*g;m=Math.min(m,rt),v=Math.max(v,rt),_=Math.min(_,tt),y=Math.max(y,tt)}let D=.6;m-=D,v+=D,_-=D,y+=D;let A=(y-_)/2,C=A*.62,L=Math.min((v-m)/2-.1,A),E=($,rt,tt)=>[$*g-rt*x,tt,$*x+rt*g],b=(_+y)/2,T=h-.02,Z=8141608,W=E(m+L,b,T+C),X=E(v-L,b,T+C),j=E(m,_,T),S=E(v,_,T),P=E(v,y,T),z=E(m,y,T);if(A>11){for(let[$,rt,tt]of zr.triangulateShape(a.map(N=>new se(N[0],N[1])),[])){let N=(a[rt][0]-a[$][0])*(a[tt][1]-a[$][1])-(a[tt][0]-a[$][0])*(a[rt][1]-a[$][1]),K=mt=>[a[mt][0],h,a[mt][1]];t.tri(K($),N>0?K(tt):K(rt),N>0?K(rt):K(tt),8224898)}a.forEach(($,rt)=>{let tt=a[(rt+1)%a.length],N=Math.hypot(tt[0]-$[0],tt[1]-$[1]);N>.2&&t.box(($[0]+tt[0])/2,h+.3,($[1]+tt[1])/2,N+.3,.7,.35,14998726,Math.atan2($[1]-tt[1],tt[0]-$[0]))})}else t.quad(S,j,W,X,Z),t.quad(z,P,X,W,Z),t.tri(j,z,W,Z),t.tri(P,S,X,Z),t.quad(j,S,P,z,12168076);A<=11&&t.box(...E((m+v)/2+1.5,b+.8,T+C),.7,1.7,.7,9062968,Math.atan2(-x,g));let H=this.net.stations[s.st].name,J=za(H,{bg:"#f4efe2",fg:"#1b1b1b"});for(let[$,rt]of[[_+D,0],[y-D,Math.PI]]){let tt=new gt(new Me(Math.min(6,d*.6),Math.min(6,d*.6)*.1875),J),N=E((m+v)/2,$+(rt?.2:-.2),c>1?3.75:h-.65);tt.position.set(...N),tt.rotation.y=Math.atan2(-x,g)+(rt?0:Math.PI),n.add(tt)}}signal(t,e,n,s,r){let o=-n.fz,a=n.fx,l=Math.atan2(-n.fx,-n.fz),c=n.x-s+o*2.36,h=n.z-r+a*2.36,u=2764080,f=(g,x,m=0)=>[c-n.fx*x+o*m,g,h-n.fz*x+a*m];if(n.dwarf||n.kind==="s"){let g=n.dwarf?.1:3.2;t.box(c,g/2-.4,h,.14,g+.6,.14,10133668,l).box(c,g+.25,h,.3,.55,.2,1382170,l),e.box(...f(g+.12,.11),.13,.13,.02,3108095,l);return}t.rod([c,Vn,h],[c,4.3,h],.075,15263972,8).box(c,Vn+.15,h,.5,.5,.5,10131344);for(let g=0;g<3;g++)t.rod([c,.6+g*1.2,h],[c,1.2+g*1.2,h],.079,n.kind==="m"?12854813:3093559,8);let p=n.kind==="d"?2:4,d=.28*p+.2;t.box(c,4.3+d/2,h,.42,d,.22,1382170,l);for(let g=0;g<p;g++){let x=4.3+d-.24-g*.28;t.box(...f(x+.09,.19),.2,.02,.16,1382170,l),g===1?e.box(...f(x,.12),.15,.15,.02,4063098,l):t.box(...f(x,.115),.15,.15,.02,3159098,l)}}buffer(t,e,n,s){let r=e.x-n,o=e.z-s,a=Math.atan2(-e.fx,-e.fz),l=-e.fz,c=e.fx;for(let h of[-.75,.75])t.box(r+l*h,.45,o+c*h,.16,1.2,.2,3882819,a).rod([r+l*h,.95,o+c*h],[r+l*h+e.fx*1.4,-.1,o+c*h+e.fz*1.4],.06,3882819);t.box(r,1.05,o,2.4,.34,.22,12854813,a);for(let h of[-.6,.6])t.box(r+l*h-e.fx*.01,1.05,o+c*h-e.fz*.01,.4,.345,.225,15921902,a)}setNight(t){this.night=t;for(let e of this.loaded.values())for(let n of e.userData.lamps||[])n.visible=t>.4}update(t,e=1){let n=Math.ceil(this.range/tn),s=Math.floor(t.x/tn),r=Math.floor(t.z/tn),o=[];for(let l=-n;l<=n;l++)for(let c=-n;c<=n;c++){let h=s+l+","+(r+c),u=Math.hypot((s+l+.5)*tn-t.x,(r+c+.5)*tn-t.z);u<this.range&&this.pieces.has(h)&&!this.loaded.has(h)&&o.push([u,h])}let a=new Set;for(let l of this.way||[]){if(l[2]>(this.ah||0))break;let c=Math.floor(l[0]/tn)+","+Math.floor(l[1]/tn);a.has(c)||(a.add(c),this.pieces.has(c)&&!this.loaded.has(c)&&!o.some(h=>h[1]===c)&&o.push([l[2],c]))}o.sort((l,c)=>l[0]-c[0]);for(let[,l]of o.slice(0,e)){let c=this.build(l);this.loaded.set(l,c),this.scene.add(c)}for(let[l,c]of this.loaded){let h=Math.hypot(c.position.x+tn/2-t.x,c.position.z+tn/2-t.z);c.userData.sleepers&&(c.userData.sleepers.visible=h<900),c.userData.wire&&(c.userData.wire.visible=h<1500),h>this.range+250&&!a.has(l)&&(this.dispose(c),this.loaded.delete(l))}return o.length}};var vh={motorway:[31,2.6,2.6],trunk:[25,2.2,2],primary:[21,1.8,1.7],secondary:[19,1.7,1.2],tertiary:[15,1.6,.9],minor:[10.5,1.4,.32],service:[6,1,.1]},jr=1e3,D2=[0,900,1800],Ua=class{constructor(t,e,n,s,r){Object.assign(this,{scene:t,net:e,world:n,land:s,snd:r}),this.fl=new Ks(t,230),this.max=90,this.reset();let o=new kt;for(let l=0;l<8;l++)o.box(-.3-l*.55-.27,0,0,.55,.11,.05,l%2?16052972:12854813);o.box(.35,0,0,.6,.22,.12,3027509),this.armG=o.build();let a=new kt;a.box(0,.45,0,.36,1.5,.36,12172477).box(0,1.24,0,.44,.08,.44,5593435),this.postG=a.build(),this.lampG=new ia(.11,16),this.red=new be({color:16720914,fog:!1}),this.off=new be({color:2755850})}reset(){this.cars=[],this.lines=[],this.keys="";for(let t of this.groups||[])this.scene.remove(t.G);this.groups=[],this.gn=-1,this.t=0,this.fl&&this.fl.clear()}roads(t){this.C=this.spots(t);let e=this.land.t,n=[...e.v.values()].filter(l=>l.z===14&&l.ok===1),s=n.map(l=>l.x+"/"+l.y).sort().join()+"|"+this.world.crossings.length;if(s===this.keys&&Math.hypot(t.x-this.lx,t.z-this.lz)<250)return;this.keys=s,this.lx=t.x,this.lz=t.z;let r=new Map(this.lines.map(l=>[l.g,l])),o=[];for(let l of n)for(let c of l.data.transportation||[])if(!(c.t!==2||!vh[c.c]||c.b==="tunnel"||!this.C.some(h=>!(c.x1<h[0]-jr||c.x0>h[0]+jr||c.z1<h[1]-jr||c.z0>h[1]+jr))))for(let h of c.r){let u=r.get(h);if(!u){let f=h.length/2,p=[0];for(let d=1;d<f;d++)p.push(p[d-1]+Math.hypot(h[2*d]-h[2*d-2],h[2*d+1]-h[2*d-1]));if(p[f-1]<12)continue;u={g:h,n:f,s:p,len:p[f-1],c:c.c,k:vh[c.c],f:c,id:o.length}}u.x=[],o.push(u)}this.lines=o;for(let l of this.cars)o.includes(l.l)||(l.dead=!0);for(let l of this.groups)for(let c of o){let h=9,u=0;for(let f=1;f<c.n;f++){let p=c.g[2*f-2],d=c.g[2*f-1],g=c.g[2*f]-p,x=c.g[2*f+1]-d,m=Math.max(0,Math.min(1,((l.x-p)*g+(l.z-d)*x)/(g*g+x*x||1e-9))),v=Math.hypot(p+g*m-l.x,d+x*m-l.z);v<h&&(h=v,u=c.s[f-1]+(c.s[f]-c.s[f-1])*m)}h<7&&c.x.push({G:l,s:u})}this.W=[];let a=0;for(let l of o){let c=1e9;for(let h of this.way||[]){if(h[2]>2700)break;for(let u=0;u<l.n;u+=Math.max(1,l.n>>3))c=Math.min(c,Math.hypot(l.g[2*u]-h[0],l.g[2*u+1]-h[1]))}a+=l.len*l.k[2]*(c<350?2.6:1),this.W.push(a)}this.want=Math.min(this.max,Math.round(a/260))}spots(t){let e=[[t.x,t.z]];for(let n of D2)if(n){let s=(this.way||[]).find(r=>r[2]===n);s&&e.push(s)}return e}inside(t,e,n=1){return this.C.some(s=>Math.hypot(t-s[0],e-s[1])<jr*n)}pt(t,e,n={}){let s=1;for(;s<t.n-1&&t.s[s]<e;)s++;let r=t.s[s]-t.s[s-1]||1e-9,o=(e-t.s[s-1])/r,a=t.g[2*s-2],l=t.g[2*s-1];return n.tx=(t.g[2*s]-a)/r,n.tz=(t.g[2*s+1]-l)/r,n.x=a+n.tx*r*o,n.z=l+n.tz*r*o,n}spawn(t,e,n,s,r){e.f.o&&(s=e.f.o);let o=Math.random(),a=e.k[0]>14?o<.42?0:o<.78?1:o<.88?2:o<.97?3:4:o<.5?0:o<.9?1:2,l={l:e,s:n,d:s,k:a,v:r??e.k[0]*.8,f:.85+Math.random()*.3,c:a===3?ba[Math.random()*6|0]:a===4?[15330028,2056090,12728860][Math.random()*3|0]:ba[Math.random()*ba.length|0],a:null,lp:e.f.o&&vh[e.c][1]>2&&Math.random()<.3?-1:1};return this.cars.push(l),l}fill(t,e){for(let n=0;n<24&&this.cars.length<this.want;n++){let s=Math.random()*this.W[this.W.length-1],r=this.lines[this.W.findIndex(h=>h>=s)];if(!r)return;let o=Math.random()*r.len,a=r.f.o||(Math.random()<.5?1:-1),l=this.pt(r,o),c=Math.hypot(l.x-t.x,l.z-t.z);!this.inside(l.x,l.z)||!e&&c<750||this.cars.some(h=>h.l===r&&h.d===a&&Math.abs(h.s-o)<16)||r.x.some(h=>Math.abs(h.s-o)<18)||this.spawn(t,r,o,a)}}crossings(){if(this.gn===this.world.crossings.length)return;this.gn=this.world.crossings.length;for(let n of this.groups)this.scene.remove(n.G);this.groups=[];let t=this.world.crossings.filter(n=>!n.track),e=new Set;for(let n of t){if(e.has(n))continue;let s=[n];e.add(n);for(let h=0;h<s.length;h++)for(let u of t)!e.has(u)&&Math.hypot(u.x-s[h].x,u.z-s[h].z)<14&&(e.add(u),s.push(u));let r=n.u,o=s.reduce((h,u)=>h+u.x,0)/s.length,a=s.reduce((h,u)=>h+u.z,0)/s.length,l=s.reduce((h,u)=>h+u.y,0)/s.length,c=s.map(h=>(h.x-o)*r[0]+(h.z-a)*r[1]);this.groups.push({m:s,u:r,x:o,z:a,y:l,a:Math.min(...c),b:Math.max(...c),w:n.w,bar:s.some(h=>h.bar),k:0,closed:!1,sk:Math.max(.45,Math.min(...s.map(h=>{let u=this.net.at(h.e,h.s);return Math.abs(-u.tx*r[1]+u.tz*r[0])})))})}this.keys=""}gear(t){let e=t.G=new ie;e.position.set(t.x,t.y,t.z),t.arms=[],t.lamps=[];let n=[-t.u[1],t.u[0]],s=this.world.m.stat;for(let r of[-1,1]){let o=(r<0?t.a:t.b)+r*5.4/t.sk,a=t.w/2+.75,l=t.u[0]*o+n[0]*a*-r,c=t.u[1]*o+n[1]*a*-r,h=Math.atan2(t.u[0]*r,t.u[1]*r);if(this.net.near(t.x+l,t.z+c,4)<2.4)continue;if(t.bar){let f=new gt(this.postG,s);f.position.set(l,-.35,c),f.rotation.y=h,f.castShadow=!0;let p=new gt(this.armG,s),d=new ie;d.position.set(l+t.u[0]*r*.24,.78,c+t.u[1]*r*.24),d.rotation.y=h+Math.PI,p.castShadow=!0,d.add(p),d.scale.setScalar(1),p.scale.x=Math.min(1.35,(t.w/2+.5)/4.4+.25),t.arms.push([p,1]),e.add(f,d)}for(let f of[-.16,.16]){let p=new gt(this.lampG,this.off);p.position.set(l+t.u[0]*r*.26+n[0]*f+(t.bar?n[0]*-r*.7:0),2.05,c+t.u[1]*r*.26+n[1]*f+(t.bar?n[1]*-r*.7:0)),p.rotation.y=h,t.lamps.push(p),e.add(p)}let u=new kt;u.rod([l+(t.bar?n[0]*-r*.7:0),-.7,c+(t.bar?n[1]*-r*.7:0)],[l+(t.bar?n[0]*-r*.7:0),2.4,c+(t.bar?n[1]*-r*.7:0)],.05,14211282).box(l+t.u[0]*r*.2+(t.bar?n[0]*-r*.7:0),2.05,c+t.u[1]*r*.2+(t.bar?n[1]*-r*.7:0),.68,.4,.08,1513755,h),e.add(new gt(u.build(),s))}this.scene.add(e)}guard(t,e,n){let s=new Map;for(let c of t.path){if(c.d0>1600)break;s.set(c.e,c)}let r=new Set([t.front.e,t.rear.e]),o=Math.abs(t.v),a=!1,l=t.ext&&t.ext.length?t.veh.concat(...t.ext.map(c=>c.veh)):t.veh;for(let c of this.groups){let h=Math.hypot(c.x-e.x,c.z-e.z);if(h>2200){c.G&&(this.scene.remove(c.G),c.G=null),c.closed=!1,c.k=0;continue}c.G||this.gear(c);let u=1e9,f=!1;for(let v of c.m){let _=s.get(v.e);if(_){let y=_.d0+(v.s-_.from)*_.sign;y>-2&&(u=Math.min(u,y))}}for(let v of t.ext||[])for(let _ of c.m){let y=v.path.get(_.e);if(y&&v.v>.6){let D=y.d0+(_.s-y.from)*y.sign;D>-2&&D<Math.max(120,v.v*34)&&(f=!0)}}let d=l.some(v=>Math.hypot(v[0]-c.x,v[1]-c.z)<v[2]+(c.b-c.a))||f||u<1e8&&(o>.6?u<Math.max(120,o*34):u<(c.closed?260:45));d&&!c.closed?(c.closed=!0,(c.bar||o>.6)&&this.queue(c,e)):!d&&c.closed&&(c.closed=!1),c.k+=Math.max(-n/5,Math.min(n/7,(c.closed?1:0)-c.k));let g=c.k*c.k*(3-2*c.k);for(let[v]of c.arms)v.rotation.z=-(1-g)*1.45;let x=c.closed||c.k>.05,m=Math.floor(this.t*1.9)%2;c.lamps.forEach((v,_)=>{v.material=x&&_%2===m?this.red:this.off}),x&&h<60&&(a=Math.max(a||0,(1-h/60)**1.5))}a&&(this.bt=(this.bt||0)+n)>.52&&(this.bt=0,this.snd.bell(a*.5))}queue(t,e){if(!(Math.hypot(t.x-e.x,t.z-e.z)<200)){for(let n of this.lines)for(let s of n.x)if(s.G===t)for(let r of n.f.o?[n.f.o]:[1,-1]){let o=n.k[2]>.5?1+(Math.random()*4|0):Math.random()<.5?1:0;for(let a=0;a<o&&this.cars.length<220;a++){let l=(r>0?-t.a:t.b)+7.4/t.sk+2.2+a*7.4,c=s.s-r*(Math.abs(l)+0);c>2&&c<n.len-2&&!this.cars.some(h=>h.l===n&&h.d===r&&Math.abs(h.s-c)<6.6)&&this.spawn(e,n,c,r,0)}}}}hop(t){let e=t.l,n=this.pt(e,t.d>0?e.len:0),s=n.tx*t.d,r=n.tz*t.d,o=null;for(let a of this.lines){if(a===e&&e.len<60)continue;let l=a.f;if(!(n.x<l.x0-6||n.x>l.x1+6||n.z<l.z0-6||n.z>l.z1+6))for(let c=1;c<a.n;c++){let h=a.g[2*c-2],u=a.g[2*c-1],f=a.g[2*c]-h,p=a.g[2*c+1]-u,d=Math.hypot(f,p)||1e-9,g=Math.max(0,Math.min(1,((n.x-h)*f+(n.z-u)*p)/(d*d))),x=Math.hypot(h+f*g-n.x,u+p*g-n.z);if(x>5)continue;let m=a.s[c-1]+d*g;for(let v of[1,-1]){if(a.f.o&&a.f.o!==v||a===e&&Math.abs(m-(t.d>0?e.len:0))<8||(v>0?m>a.len-6:m<6))continue;let _=(f/d*s+p/d*r)*v;if(_<-.5)continue;let y=_+Math.random()*.9+a.k[2]*.15-x*.1;(!o||y>o.sc)&&(o={sc:y,q:a,s:m,d:v})}}}return o?(t.l=o.q,t.s=o.s,t.d=o.d,t.turn=1,!0):!1}ground(t,e){let n=t.l.f,s;if(n.b==="bridge"&&(s=this.land.mosty.vyska(n,e.x,e.z)),s=s??this.land.y(e.x,e.z,null),s===null)return null;for(let r of t.l.x){let o=t.s-r.s;if(Math.abs(o)>26)continue;let a=-1e9;for(let l of r.G.m){let c=Math.abs((e.x-l.x)*r.G.u[0]+(e.z-l.z)*r.G.u[1]),h=l.sk||1,u=1.9/h,f=7.5/h;c<f&&(a=Math.max(a,l.y-(c<u?.012:.012+(c-u)/(f-u)*.6)))}a>s&&(s=a)}return s+.02}update(t,e,n,s){if(this.t+=n,this.crossings(),this.roads(t),this.guard(e,t,n),!this.lines.length){this.fl.clear();return}this.fill(t,!this.cars.length);let r=new Map;for(let c of this.cars){let h=c.l.id*2+(c.d>0?1:0);r.has(h)||r.set(h,[]),r.get(h).push(c)}let o={},a={};for(let c of r.values())c.sort((h,u)=>(u.s-h.s)*h.d);for(let c of r.values())for(let h=0;h<c.length;h++){let u=c[h],f=u.l,p=1e9,d=0;if(h){let v=c[h-1];p=(v.s-u.s)*u.d-(Xr[v.k].l+Xr[u.k].l)/2,d=v.v}for(let v of f.x)if(v.G.closed){let _=u.d*1>0?-v.G.a:v.G.b,y=(v.s-u.s)*u.d-Math.abs(_)-6.9/v.G.sk-Xr[u.k].l/2;y>-3&&y<p&&(p=Math.max(0,y),d=0)}let g=f.k[0]*u.f*(u.turn>0?.45:1),x=2+u.v*1.2+u.v*(u.v-d)/4.5,m=1.7*(1-(u.v/g)**4-(p<200?(Math.max(2,x)/Math.max(.3,p))**2:0));u.v=Math.max(0,u.v+Math.max(-7,m)*n),u.turn>0&&(u.turn-=n*.6),u.s+=u.v*u.d*n,(u.s>f.len||u.s<0)&&(this.hop(u)||(u.dead=!0))}let l=[];for(let c of this.cars){if(c.dead)continue;if(this.pt(c.l,Math.max(0,Math.min(c.l.len,c.s)),o),!this.inside(o.x,o.z,1.15)){c.dead=!0;continue}let h=c.l.f.o&&c.l.k[1]<2?0:c.l.k[1]*(c.l.f.o?c.lp:1),u=o.tx*c.d,f=o.tz*c.d,p=o.x-f*h,d=o.z+u*h,g=Math.atan2(-u,-f),x=this.ground(c,o);if(x===null)continue;c.a===null&&(c.a=g,c.x=p,c.z=d,c.y=x);let m=g-c.a;for(;m>Math.PI;)m-=6.283185;for(;m<-Math.PI;)m+=6.283185;let v=1-Math.exp(-n*(2+c.v*.5));c.a+=m*v;let _=Math.hypot(p-c.x,d-c.z)>14?1:1-Math.exp(-n*7);c.x+=(p-c.x)*_+u*c.v*n*(1-_),c.z+=(d-c.z)*_+f*c.v*n*(1-_);let y=x-c.y;c.p=(c.p||0)*.9+.1*(c.v>1&&n>0?Math.max(-.15,Math.min(.15,Math.atan2(y*_,c.v*n||1))):0),c.y+=y*_,l.push(c)}this.cars=this.cars.filter(c=>!c.dead),this.fl.draw(l,Math.round(t.x/200)*200,Math.round(t.z/200)*200,s>.4,t)}};var _h=new Map,z2=[["power","V\xFDkon","kW",1e3],["force","\u0164a\u017En\xE1 sila","kN",1e3],["mass","Hmotnos\u0165","t",1e3],["vmax","Najvy\u0161\u0161ia r\xFDchlos\u0165","km/h",1]],U2=i=>mn[i]||Br.find(t=>"R"+t.id===i);function N2(i,t={}){let e=U2(i);if(!e)return;_h.has(i)||_h.set(i,{nazov:e.nazov,popis:e.popis,spec:{...e.spec}});let n=_h.get(i);if(e.nazov=t.nazov||n.nazov,e.spec){e.popis=t.popis||n.popis;for(let[s]of z2)e.spec[s]=t.spec&&+t.spec[s]||n.spec[s];e.zakladFarby=t.farby||null}else e.nove=new Map(Object.entries(t.farby||{}).filter(([s,r])=>/^[0-9a-f]{6}$/.test(s)&&rh(r)).map(([s,r])=>[parseInt(s,16),parseInt(r.slice(1),16)]));e.udrzba=!!t.udrzba}function uf(i){for(let[t,e]of Object.entries(i||{}))N2(t,e)}var vi=document.getElementById("mytn-modely"),Xe=i=>vi.querySelector(`[data-k="${i}"]`),cs=window.MYTN_ADMIN||{},Gi=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Oi=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.innerHTML=e),n};uf(cs.modely);var or=[...Br.map(i=>({id:"R"+i.id,druh:"Ru\u0161ne",nazov:i.nazov,r:i})),...Object.values(mn).map(i=>({id:i.id,druh:i.nakl?"N\xE1kladn\xE9 vozne":"Osobn\xE9 vozne",nazov:i.nazov,v:i}))],df=new ze({vertexColors:!0}),pf={stations:[{name:"Stanica"}],near:()=>9,at:()=>({x:0,z:0,tx:0,tz:1})},ff=null,Sh=()=>ff||(ff=new Kr(new an,pf)),Fa=i=>()=>{let t=Sh(),e=new kt,n=new kt,s=new ie;return i(t,e,n,s),e.empty||s.add(new gt(e.build(),t.m.stat)),n.empty||s.add(new gt(n.build(),t.m.glow)),s},Wn=(i,t,e,n,s,r)=>or.push({id:i,druh:t,nazov:e,subor:n,f:s,popis:r}),Qr="Liptovsk\xE1 Tepl\xE1",Vi=null;async function mf(i){Vi=Vi||await fetch(cs.track+"index.json"+cs.trackVer).then(h=>h.json());let t=bh(!0),e=new Yr(Vi,cs.track,cs.trackVer),n=new Kr(t,e),s=e.stations.find(h=>h.name===i);if(!s)return null;e.setOrigin(s),await e.load(0,0,900,(h,u)=>n.add(h,u)),n.range=420;for(let h=0;h<60&&n.update({x:0,y:0,z:0},4);h++);let r=e.around(0,0,200),o=new Set(r.map(h=>h[0])).size,a=0,l=Vi.st.findIndex(h=>h[0]===i);for(let h of n.buildings||[])h.st===l&&a++;let c=e.yNear(0,0,80)||0;return t.zem.position.y=c-.86,{s:t,vn:null,dl:70,cy:c+4,ud:[["N\xE1zov",i],["Druh",s.halt?"zast\xE1vka":"stanica"],["Poloha",(s.lat/1e7).toFixed(5)+", "+(s.lon/1e7).toFixed(5)],["\xDAseky ko\u013Eaj\xED do 200 m",o],["N\xE1stupi\u0161tia",new Set((n.platforms||[]).filter(h=>h.st===l)).size],["Trojuholn\xEDky",gi(t).toLocaleString("sk")],["S\xFAbor","assets/siet (sie\u0165) a src/world.js"]]}}Wn("ST","Stanice","Stanica Liptovsk\xE1 Tepl\xE1","",null,"ko\u013Eaje, n\xE1stupi\u0161tia, budova; d\xE1 sa vybra\u0165 ka\u017Ed\xE1 zo SR");Wn("BUD","Stanice","Stani\u010Dn\xE1 budova","src/world.js",Fa((i,t,e,n)=>i.building(t,e,n,{pts:[[-9,-5],[9,-5],[9,5],[-9,5]],l:2,st:0},0,0)));Wn("NAS","Stanice","N\xE1stupi\u0161te s lampou, lavi\u010Dkou a tabu\u013Eou","src/world.js",Fa((i,t,e,n)=>{let s=[];for(let r=0;r<9;r++)s.push([-1.6,r*6-24,1.6,r*6-24,0]);for(let r=1;r<9;r++)i.platform(t,e,n,{p:{rows:s,st:0},i:r},0,0)}));Wn("STO","Tra\u0165","Trak\u010Dn\xFD sto\u017Eiar","src/world.js",()=>{let i=Sh(),t=new ie,e=i.mastG||i.mast();return t.add(e.isObject3D?e.clone():new gt(e,i.m.stat)),t});for(let[i,t]of[["m","Hlavn\xE9 n\xE1vestidlo"],["d","Predzves\u0165"],["s","Zria\u010Fovacie n\xE1vestidlo"]])Wn("N"+i.toUpperCase(),"Tra\u0165",t,"src/world.js",Fa((e,n,s)=>e.signal(n,s,{x:-2.36,z:0,fx:0,fz:1,kind:i},0,0)));Wn("ZAR","Tra\u0165","Zar\xE1\u017Eadlo","src/world.js",Fa((i,t)=>i.buffer(t,{x:0,z:0,fx:0,fz:1},0,0)));Wn("ZAV","Tra\u0165","Priecestie so z\xE1vorami","src/premavka.js",()=>{let i=new ie,t=Sh(),e=new Ua(new an,pf,t,null,{bell(){}}),n={u:[1,0],x:0,z:0,y:0,a:0,b:0,w:6,bar:!0,sk:1,m:[]};e.gear(n),i.add(n.G),n.lamps.forEach((r,o)=>{r.material=o%2?e.red:e.off});let s=new kt;return s.box(0,-.06,0,16,.08,6,5921371),i.add(new gt(s.build(),t.m.stat)),i});var yh=null;["Osobn\xE9 auto","Kombi","Dod\xE1vka","N\xE1kladn\xE9 auto","Autobus"].forEach((i,t)=>Wn("A"+t,"Cestn\xE9 vozidl\xE1",i,"src/auta.js",()=>(yh=yh||new Ks(new an,1),new gt(yh.m[t].geometry,new ae({vertexColors:!0,roughness:.35,metalness:.25,color:[12728874,3108277,15790318,3897930,14256670][t]})))));var Mh=null;["Smrek","Smrek, druh\xFD tvar","Listnat\xFD strom, vysok\xFD","Listnat\xFD strom","Ker","Borovica","Breza","Smrek, tret\xED tvar","Topo\u013E","Dub","V\u0155ba","Ag\xE1t","Smrekovec","Kosodrevina","Jed\u013Ea","Ovocn\xFD strom"].forEach((i,t)=>Wn("S"+t,"Stromy",i,"src/nature.js",()=>{Mh=Mh||new Ra(Gn,new an);let e=Mh.types[t],n=new ie;return n.add(new gt(e.leaf,e.leafM.material),new gt(e.trunk,e.trunkM.material)),n}));Wn("L1","\u013Dudia","Cestuj\xFAci","src/modely/vagony/ludia.js",()=>{let i=new Js(12);for(let t=0;t<6;t++)i.stoji((t-2.5)*.75,0,0,0);return new gt(i.build(),df)});Wn("L2","\u013Dudia","Sprievodca","src/modely/vagony/ludia.js",()=>{let i=Vr(df);return i.userData.hyb(0,0,0),i});function bh(i){let t=new an;t.background=new Ft(13622242);let e=new Di(16777215,9278863,2),n=new zi(16777215,2.4);n.position.set(-14,20,-10),t.add(e,n);let s=new gt(new Me(200,200),new ze({color:11450548}));if(s.rotation.x=-Math.PI/2,s.position.y=-.18,t.add(s),t.zem=s,!i)for(let r of[-.75,.75]){let o=new gt(new Te(.07,.16,60),new ae({color:8223350,metalness:.6,roughness:.4}));o.position.set(r,-.08,0),t.add(o)}return t}var gi=i=>{let t=0;return i.traverse(e=>{e.isMesh&&(t+=(e.geometry.index?e.geometry.index.count:e.geometry.attributes.position.count)/3)}),Math.round(t)};function wh(i){if(i.hotovo)return i.hotovo;if(i.f){let a=bh(!0),l=i.f(),c=new Ln().setFromObject(l),h=c.getSize(new G),u=c.getCenter(new G);return l.position.x-=u.x,l.position.z-=u.z,l.position.y-=c.min.y+.18,a.add(l),i.hotovo={s:a,vn:null,dl:Math.max(1.2,h.y*1.3,Math.max(h.x,h.z)*.85),cy:h.y/2,ud:[["Rozmery (\u0161 \xD7 v \xD7 d)",[h.x,h.y,h.z].map(f=>f.toFixed(1).replace(".",",")).join(" \xD7 ")+" m"],["Trojuholn\xEDky",gi(l).toLocaleString("sk")],["S\xFAbor",i.subor]]}}let t=bh(),e,n,s,r,o;if(i.r){let a=i.r.exterier(),l=i.r.spec,c=i.r.interier();X0(a,i.r),a.bogies.forEach((h,u)=>{h.position.set(0,0,(u?1:-1)*l.bogie),t.add(h)}),t.add(a.body),a.lamps.forEach((h,u)=>{h.white.visible=!u,h.red.visible=!!u}),s=l.len,e=c.scene,c.hemi.intensity=2,c.sun.position.set(-3,5,-4),c.lamp.forEach(h=>{h.intensity=1.2}),c.panel({time:"12:00",dir:"VPRED",st:"Liptovsk\xE1 Tepl\xE1",kv:3,i1:0,v:0,kn:0,pipe:5,cyl:0,power:0,brake:0,lim:120},0),o=h=>[Math.abs(h)<5.4?.95:0,3.32,h],n=[-6.2,6.2],r=[["D\u013A\u017Eka",l.len.toFixed(2).replace(".",",")+" m"],["Hmotnos\u0165",(l.mass/1e3).toFixed(1).replace(".",",")+" t"],["V\xFDkon",(l.power/1e3).toLocaleString("sk")+" kW"],["\u0164a\u017En\xE1 sila",l.force/1e3+" kN"],["Najvy\u0161\u0161ia r\xFDchlos\u0165",l.vmax+" km/h"],["Trojuholn\xEDky",(gi(a.body)+gi(a.bogies[0])*2+gi(e)).toLocaleString("sk")],["S\xFAbor","src/modely/rusne/rad"+i.r.id+".js"]]}else{let a=new Aa(t,null);a.set([i.v.id],{len:0,bogie:0,mass:0,brake:0});let l=a.voz[0],c=l.z;if(l.B.forEach((u,f)=>u.position.set(0,0,(f?1:-1)*c.bogie)),i.v.nakl)return i.hotovo={s:t,vn:null,dl:c.len,ud:[["Ozna\u010Denie",i.v.id+" ("+i.v.napis[1]+")"],["D\u013A\u017Eka",c.len.toFixed(2).replace(".",",")+" m"],["Hmotnos\u0165 s n\xE1kladom",c.mass/1e3+" t"],["Trojuholn\xEDky",(gi(l.G)+gi(l.B[0])*2).toLocaleString("sk")],["S\xFAbor","src/modely/vagony/"+sh[i.v.id]]]};a.vstup(1),a.hemi.intensity=1.7,a.sun.position.set(-3,6,-3),e=a.sc,s=Mn.len;let h=i.v.os;o=u=>{let f=1;for(;f<h.length-1&&h[f][0]<u;)f++;let p=Math.max(0,Math.min(1,(u-h[f-1][0])/(h[f][0]-h[f-1][0])));return[h[f-1][1]+(h[f][1]-h[f-1][1])*p,2.9,u]},n=[-11.3,11.3],r=[["Ozna\u010Denie",i.v.id],["D\u013A\u017Eka","24,50 m"],["Hmotnos\u0165",Mn.mass/1e3+" t"],[l.t.lezia.length?"L\xF4\u017Eka":"Miesta na sedenie",l.t.lezia.length||l.seats.length],["\u013Dudia vo vozni",l.n],["Trojuholn\xEDky",(gi(l.G)+gi(l.B[0])*2).toLocaleString("sk")],["S\xFAbor","src/modely/vagony/"+sh[i.v.id]]]}return i.hotovo={s:t,vn:e,os:o,miesta:n,dl:s,ud:r}}var Gn,Bi=Xe("platno"),xn=new qe(32,2,.05,300),Re={m:null,rez:"vonku",a:.75,b:.16,d:1,ya:0,yb:0};function F2(){let i=Bi.clientWidth,t=Math.round(i/2);Gn.setPixelRatio(Math.min(2,devicePixelRatio)),Gn.setSize(i,t,!1),xn.aspect=i/t}function xf(i,t,e,n){let s=i.dl*1.62*n;xn.fov=32;let r=i.cy??2;xn.position.set(-Math.sin(t)*Math.cos(e)*s,r+.4+Math.max(-.3,Math.sin(e)*s),-Math.cos(t)*Math.cos(e)*s),xn.lookAt(0,r,0),xn.updateProjectionMatrix()}function Hi(){if(!Re.m)return;let i=wh(Re.m);if(F2(),vi.querySelector('[data-r="vnutri"]').disabled=Xe("miesto").disabled=!i.vn,Re.rez==="vonku"||!i.vn)xf(i,Re.a,Re.b,Re.d),Gn.render(i.s,xn);else{let t=+Xe("miesto").value/100,e=i.os(i.miesta[0]+(i.miesta[1]-i.miesta[0])*t);xn.fov=66,xn.position.set(e[0],e[1],e[2]),xn.rotation.set(Re.yb,Math.PI+Re.ya,0,"YXZ"),xn.updateProjectionMatrix(),i.vn.background=new Ft(12178402),Gn.render(i.vn,xn)}}async function Eh(i){let t=Xe("stanica");if(t.hidden=i.id!=="ST",i.id==="ST"&&!i.hotovo){if(Xe("nazov").textContent="Na\u010D\xEDtavam stanicu "+Qr+"\u2026",i.hotovo=await mf(Qr),!i.hotovo)return;i.nazov="Stanica "+Qr,k2()}Re.m=i,(i.f||i.id==="ST")&&(Re.rez="vonku",vi.querySelectorAll("[data-r]").forEach(e=>e.classList.toggle("button-primary",e.dataset.r==="vonku"))),Re.ya=Re.m.r?Math.PI:0,Re.yb=0,Xe("miesto").value=i.r?0:14,Xe("nazov").textContent=i.nazov,Xe("udaje").innerHTML=wh(i).ud.map(([e,n])=>`<tr><th scope="row">${Gi(e)}</th><td>${Gi(n)}</td></tr>`).join(""),vi.querySelectorAll(".mm-karta").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.id===i.id))),Hi()}function k2(){let i=Xe("stlist");if(!(i.children.length||!Vi))for(let t of Vi.st){let e=document.createElement("option");e.value=t[0],i.append(e)}}Xe("stvyber").onchange=async i=>{let t=or.find(e=>e.id==="ST");!Vi||!Vi.st.some(e=>e[0]===i.target.value)||(Qr=i.target.value,t.hotovo=null,await Eh(t))};var to={};async function O2(){let i=Xe("zoznam");i.innerHTML="";let t="";for(let e of or){e.druh!==t&&(t=e.druh,i.append(Oi("h2","",`${t} (${or.filter(s=>s.druh===t).length})`)));let n=Oi("button","mm-karta",`<img alt=""><span><strong>${Gi(e.nazov)}</strong><small>${Gi(e.r?e.r.popis:e.v?"ozna\u010Denie "+e.id:e.popis||e.subor)}</small></span>`);n.type="button",n.dataset.id=e.id,n.setAttribute("aria-pressed","false"),n.onclick=()=>Eh(e),i.append(n)}for(let e of or){if(e.id==="ST"&&(e.hotovo=await mf(Qr).catch(()=>null)),e.id==="ST"&&!e.hotovo)continue;let n=wh(e);Gn.setPixelRatio(1),Gn.setSize(396,174,!1),xn.aspect=396/174,xf(n,e.r?.75:.95,e.id==="ST"?.35:.12,e.v?.84:.95),Gn.render(n.s,xn),to[e.id]=Bi.toDataURL("image/jpeg",.86),i.querySelector(`[data-id="${e.id}"] img`).src=to[e.id],vi.querySelectorAll(`.mm-voz img[data-v="${e.id}"]`).forEach(s=>{s.src=to[e.id]}),e===or[0]?Eh(e):Hi(),await new Promise(s=>setTimeout(s,15))}}var Na=JSON.parse(JSON.stringify(cs.supravy||G0));function eo(){let i=Xe("editor");i.innerHTML="",Na.forEach((t,e)=>{let n=Oi("div","mm-sup"),s=Oi("div","mm-hlava",`<label>N\xE1zov <input type="text" maxlength="60" value="${Gi(t.nazov)}"></label><label>Prida\u0165 voze\u0148 <select>${Object.values(mn).map(a=>`<option value="${a.id}">${Gi(a.nazov)}</option>`).join("")}</select></label><button type="button" class="button" data-p>Prida\u0165</button><span data-i></span><button type="button" class="button-link-delete" data-z>Odstr\xE1ni\u0165 s\xFApravu</button>`),r=Oi("div","mm-vlak");s.querySelector("input").oninput=a=>{t.nazov=a.target.value},s.querySelector("[data-p]").onclick=()=>{t.voz.length<(cs.max||15)&&(t.voz.push(s.querySelector("select").value),eo())},s.querySelector("[data-z]").onclick=()=>{Na.splice(e,1),eo()},s.querySelector("[data-i]").textContent=t.voz.length?`${t.voz.length} voz\u0148ov, ${Math.round(t.voz.reduce((a,l)=>a+(mn[l]&&mn[l].roz||Mn).len,16.74))} m, ${Math.round(t.voz.reduce((a,l)=>a+(mn[l]&&mn[l].roz||Mn).mass/1e3,89.6))} t`:"len ru\u0161e\u0148";let o=(a,l,c)=>{let h=Oi("div","mm-voz",`<img alt="" data-v="${a}"${to[a]?` src="${to[a]}"`:""}><b>${Gi(l)}</b>`);if(c!==void 0){let u=Oi("div");for(let[f,p,d]of[["\u25C4","Posun\xFA\u0165 dopredu",()=>{c&&([t.voz[c-1],t.voz[c]]=[t.voz[c],t.voz[c-1]])}],["\u2715","Odobra\u0165",()=>t.voz.splice(c,1)],["\u25BA","Posun\xFA\u0165 dozadu",()=>{c<t.voz.length-1&&([t.voz[c+1],t.voz[c]]=[t.voz[c],t.voz[c+1]])}]]){let g=Oi("button","",f);g.type="button",g.title=p,g.setAttribute("aria-label",p),g.onclick=()=>{d(),eo()},u.append(g)}h.append(u)}return h};r.append(o("R"+Br[0].id,"Ru\u0161e\u0148 350")),t.voz.forEach((a,l)=>r.append(o(a,mn[a]?mn[a].nazov:a,l))),n.append(s,r),i.append(n)})}Xe("nova").onclick=()=>{Na.push({id:"",nazov:"Nov\xE1 s\xFAprava",voz:["B"]}),eo(),Xe("editor").lastChild.scrollIntoView({behavior:"smooth",block:"center"})};Xe("form").addEventListener("submit",()=>{Xe("supravy").value=JSON.stringify(Na)});eo();try{Gn=new Qo({canvas:Bi,antialias:!0,preserveDrawingBuffer:!0}),Gn.toneMapping=kl,Gn.toneMappingExposure=1;let i=null;Bi.addEventListener("pointerdown",t=>{Bi.setPointerCapture(t.pointerId),i=[t.clientX,t.clientY]}),Bi.addEventListener("pointerup",()=>{i=null}),Bi.addEventListener("pointermove",t=>{if(!i)return;let e=t.clientX-i[0],n=t.clientY-i[1];i=[t.clientX,t.clientY],Re.rez==="vonku"?(Re.a+=e*.008,Re.b=Math.max(-.02,Math.min(1.3,Re.b+n*.006))):(Re.ya+=e*.005,Re.yb=Math.max(-1.1,Math.min(1.1,Re.yb+n*.004))),Hi()}),Bi.addEventListener("wheel",t=>{Re.rez==="vonku"&&(t.preventDefault(),Re.d=Math.max(.25,Math.min(1.8,Re.d*(t.deltaY>0?1.1:.91))),Hi())},{passive:!1}),vi.querySelectorAll("[data-r]").forEach(t=>{t.onclick=()=>{Re.rez=t.dataset.r,vi.querySelectorAll("[data-r]").forEach(e=>e.classList.toggle("button-primary",e===t)),Hi()}}),vi.querySelector('[data-r="vonku"]').classList.add("button-primary"),Xe("miesto").oninput=()=>{Re.rez!=="vnutri"?vi.querySelector('[data-r="vnutri"]').click():Hi()},addEventListener("resize",Hi),O2().then(()=>Hi())}catch(i){Xe("zoznam").innerHTML="<p>Prehliada\u010D nem\xE1 zapnut\xFA 3D grafiku, n\xE1h\u013Eady modelov sa nedaj\xFA uk\xE1za\u0165. "+Gi(i.message)+"</p>"}})();
