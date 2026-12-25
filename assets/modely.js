(()=>{var Nl="170";var gf=0,Ah=1,vf=2;var Bu=1,_f=2,ri=3,Ii=0,rn=1,Pe=2,Ci=0,Rs=1,Oo=2,Rh=3,Ch=4,yf=5,Ki=100,Mf=101,bf=102,Ef=103,Sf=104,wf=200,Tf=201,Af=202,Rf=203,gc=204,vc=205,Cf=206,Pf=207,If=208,Lf=209,Df=210,Uf=211,zf=212,Nf=213,Ff=214,_c=0,yc=1,Mc=2,Ls=3,bc=4,Ec=5,Sc=6,wc=7,Fl=0,kf=1,Of=2,Pi=0,Bf=1,Hf=2,Vf=3,kl=4,Gf=5,Wf=6,Xf=7;var Hu=300,Ds=301,Us=302,Tc=303,Ac=304,aa=306,_n=1e3,ts=1001,Rc=1002,pn=1003,qf=1004;var so=1005;var Zn=1006,ka=1007;var ai=1008;var hi=1009,Vu=1010,Gu=1011,wr=1012,Ol=1013,es=1014,$n=1015,os=1016,Bl=1017,Hl=1018,zs=1020,Wu=35902,Xu=1021,qu=1022,Pn=1023,Yu=1024,Zu=1025,Cs=1026,Ns=1027,Vl=1028,Gl=1029,$u=1030,Wl=1031;var Xl=1033,Uo=33776,zo=33777,No=33778,Fo=33779,Cc=35840,Pc=35841,Ic=35842,Lc=35843,Dc=36196,Uc=37492,zc=37496,Nc=37808,Fc=37809,kc=37810,Oc=37811,Bc=37812,Hc=37813,Vc=37814,Gc=37815,Wc=37816,Xc=37817,qc=37818,Yc=37819,Zc=37820,$c=37821,ko=36492,Jc=36494,Kc=36495,Ju=36283,jc=36284,Qc=36285,tl=36286;var Bo=2300,el=2301,Oa=2302,Ph=2400,Ih=2401,Lh=2402;var Yf=3200,Zf=3201;var ql=0,$f=1,Ri="",de="srgb",Gs="srgb-linear",ca="linear",_e="srgb";var us=7680;var Dh=519,Jf=512,Kf=513,jf=514,Ku=515,Qf=516,td=517,ed=518,nd=519,Uh=35044;var zh="300 es",ci=2e3,Ho=2001,Li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ba=Math.PI/180,Vo=180/Math.PI;function Fr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]).toLowerCase()}function sn(i,t,e){return Math.max(t,Math.min(e,i))}function id(i,t){return(i%t+t)%t}function Ha(i,t,e){return(1-e)*i+e*t}function dr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function nn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ie=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},te=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],d=n[8],g=s[0],x=s[3],m=s[6],v=s[1],_=s[4],y=s[7],U=s[2],R=s[5],P=s[8];return r[0]=o*g+a*v+l*U,r[3]=o*x+a*_+l*R,r[6]=o*m+a*y+l*P,r[1]=c*g+h*v+u*U,r[4]=c*x+h*_+u*R,r[7]=c*m+h*y+u*P,r[2]=f*g+p*v+d*U,r[5]=f*x+p*_+d*R,r[8]=f*m+p*y+d*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,d=e*u+n*f+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/d;return t[0]=u*g,t[1]=(s*c-h*n)*g,t[2]=(a*n-s*o)*g,t[3]=f*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=p*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Va.makeScale(t,e)),this}rotate(t){return this.premultiply(Va.makeRotation(-t)),this}translate(t,e){return this.premultiply(Va.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Va=new te;function ju(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Go(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sd(){let i=Go("canvas");return i.style.display="block",i}var Nh={};function br(i){i in Nh||(Nh[i]=!0,console.warn(i))}function rd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function od(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ad(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var me={enabled:!0,workingColorSpace:Gs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===_e&&(i.r=li(i.r),i.g=li(i.g),i.b=li(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===_e&&(i.r=Ps(i.r),i.g=Ps(i.g),i.b=Ps(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ri?ca:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fh=[.64,.33,.3,.6,.15,.06],kh=[.2126,.7152,.0722],Oh=[.3127,.329],Bh=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hh=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);me.define({[Gs]:{primaries:Fh,whitePoint:Oh,transfer:ca,toXYZ:Bh,fromXYZ:Hh,luminanceCoefficients:kh,workingColorSpaceConfig:{unpackColorSpace:de},outputColorSpaceConfig:{drawingBufferColorSpace:de}},[de]:{primaries:Fh,whitePoint:Oh,transfer:_e,toXYZ:Bh,fromXYZ:Hh,luminanceCoefficients:kh,outputColorSpaceConfig:{drawingBufferColorSpace:de}}});var fs,nl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{fs===void 0&&(fs=Go("canvas")),fs.width=t.width,fs.height=t.height;let n=fs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=fs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Go("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=li(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(li(e[n]/255)*255):e[n]=li(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cd=0,Wo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=Fr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ga(s[o].image)):r.push(Ga(s[o]))}else r=Ga(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ga(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?nl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ld=0,on=class i extends Li{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ts,s=ts,r=Zn,o=ai,a=Pn,l=hi,c=i.DEFAULT_ANISOTROPY,h=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Fr(),this.name="",this.source=new Wo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _n:t.x=t.x-Math.floor(t.x);break;case ts:t.x=t.x<0?0:1;break;case Rc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _n:t.y=t.y-Math.floor(t.y);break;case ts:t.y=t.y<0?0:1;break;case Rc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Hu;on.DEFAULT_ANISOTROPY=1;var ye=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],d=l[9],g=l[2],x=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(d-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(d+x)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,y=(p+1)/2,U=(m+1)/2,R=(h+f)/4,P=(u+g)/4,L=(d+x)/4;return _>y&&_>U?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=R/n,r=P/n):y>U?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=R/s,r=L/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=P/r,s=L/r),this.set(n,s,r,e),this}let v=Math.sqrt((x-d)*(x-d)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(x-d)/v,this.y=(u-g)/v,this.z=(f-h)/v,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},il=class extends Li{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new on(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Wo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends il{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xo=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sl=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ke=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],d=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=d,t[e+3]=g;return}if(u!==g||l!==f||c!==p||h!==d){let x=1-a,m=l*f+c*p+h*d+u*g,v=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let U=Math.sqrt(_),R=Math.atan2(U,m*v);x=Math.sin(x*R)/U,a=Math.sin(a*R)/U}let y=a*v;if(l=l*x+f*y,c=c*x+p*y,h=h*x+d*y,u=u*x+g*y,x===1-a){let U=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=U,c*=U,h*=U,u*=U}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],d=r[o+3];return t[e]=a*d+h*u+l*p-c*f,t[e+1]=l*d+h*f+c*u-a*p,t[e+2]=c*d+h*p+a*f-l*u,t[e+3]=h*d-a*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),p=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"YXZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"ZXY":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"ZYX":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"YZX":this._x=f*h*u+c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u-f*p*d;break;case"XZY":this._x=f*h*u-c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u+f*p*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(sn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wa.copy(this).projectOnVector(t),this.sub(Wa)}reflect(t){return this.sub(Wa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wa=new W,Vh=new ke,Ln=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(An.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(An.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=An.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,An):An.fromBufferAttribute(r,o),An.applyMatrix4(t.matrixWorld),this.expandByPoint(An);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ro.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ro.copy(n.boundingBox)),ro.applyMatrix4(t.matrixWorld),this.union(ro)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,An),An.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(pr),oo.subVectors(this.max,pr),ds.subVectors(t.a,pr),ps.subVectors(t.b,pr),ms.subVectors(t.c,pr),bi.subVectors(ps,ds),Ei.subVectors(ms,ps),Wi.subVectors(ds,ms);let e=[0,-bi.z,bi.y,0,-Ei.z,Ei.y,0,-Wi.z,Wi.y,bi.z,0,-bi.x,Ei.z,0,-Ei.x,Wi.z,0,-Wi.x,-bi.y,bi.x,0,-Ei.y,Ei.x,0,-Wi.y,Wi.x,0];return!Xa(e,ds,ps,ms,oo)||(e=[1,0,0,0,1,0,0,0,1],!Xa(e,ds,ps,ms,oo))?!1:(ao.crossVectors(bi,Ei),e=[ao.x,ao.y,ao.z],Xa(e,ds,ps,ms,oo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,An).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(An).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ti=[new W,new W,new W,new W,new W,new W,new W,new W],An=new W,ro=new Ln,ds=new W,ps=new W,ms=new W,bi=new W,Ei=new W,Wi=new W,pr=new W,oo=new W,ao=new W,Xi=new W;function Xa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Xi.fromArray(i,r);let a=s.x*Math.abs(Xi.x)+s.y*Math.abs(Xi.y)+s.z*Math.abs(Xi.z),l=t.dot(Xi),c=e.dot(Xi),h=n.dot(Xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var hd=new Ln,mr=new W,qa=new W,Dn=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):hd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;mr.subVectors(t,this.center);let e=mr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(mr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(mr.copy(t.center).add(qa)),this.expandByPoint(mr.copy(t.center).sub(qa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ei=new W,Ya=new W,co=new W,Si=new W,Za=new W,lo=new W,$a=new W,Tr=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ei.copy(this.origin).addScaledVector(this.direction,e),ei.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ya.copy(t).add(e).multiplyScalar(.5),co.copy(e).sub(t).normalize(),Si.copy(this.origin).sub(Ya);let r=t.distanceTo(e)*.5,o=-this.direction.dot(co),a=Si.dot(this.direction),l=-Si.dot(co),c=Si.lengthSq(),h=Math.abs(1-o*o),u,f,p,d;if(h>0)if(u=o*l-a,f=o*a-l,d=r*h,u>=0)if(f>=-d)if(f<=d){let g=1/h;u*=g,f*=g,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-d?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=d?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ya).addScaledVector(co,f),p}intersectSphere(t,e){ei.subVectors(t.center,this.origin);let n=ei.dot(this.direction),s=ei.dot(ei)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ei)!==null}intersectTriangle(t,e,n,s,r){Za.subVectors(e,t),lo.subVectors(n,t),$a.crossVectors(Za,lo);let o=this.direction.dot($a),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Si.subVectors(this.origin,t);let l=a*this.direction.dot(lo.crossVectors(Si,lo));if(l<0)return null;let c=a*this.direction.dot(Za.cross(Si));if(c<0||l+c>o)return null;let h=-a*Si.dot($a);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bt=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,f,p,d,g,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,p,d,g,x)}set(t,e,n,s,r,o,a,l,c,h,u,f,p,d,g,x){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=p,m[7]=d,m[11]=g,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/xs.setFromMatrixColumn(t,0).length(),r=1/xs.setFromMatrixColumn(t,1).length(),o=1/xs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,d=a*h,g=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+d*c,e[5]=f-g*c,e[9]=-a*l,e[2]=g-f*c,e[6]=d+p*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,d=c*h,g=c*u;e[0]=f+g*a,e[4]=d*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-d,e[6]=g+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,d=c*h,g=c*u;e[0]=f-g*a,e[4]=-o*u,e[8]=d+p*a,e[1]=p+d*a,e[5]=o*h,e[9]=g-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,p=o*u,d=a*h,g=a*u;e[0]=l*h,e[4]=d*c-p,e[8]=f*c+g,e[1]=l*u,e[5]=g*c+f,e[9]=p*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*c,d=a*l,g=a*c;e[0]=l*h,e[4]=g-f*u,e[8]=d*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+d,e[10]=f-g*u}else if(t.order==="XZY"){let f=o*l,p=o*c,d=a*l,g=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+g,e[5]=o*h,e[9]=p*u-d,e[2]=d*u-p,e[6]=a*h,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ud,t,fd)}lookAt(t,e,n){let s=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),wi.crossVectors(n,fn),wi.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),wi.crossVectors(n,fn)),wi.normalize(),ho.crossVectors(fn,wi),s[0]=wi.x,s[4]=ho.x,s[8]=fn.x,s[1]=wi.y,s[5]=ho.y,s[9]=fn.y,s[2]=wi.z,s[6]=ho.z,s[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],d=n[2],g=n[6],x=n[10],m=n[14],v=n[3],_=n[7],y=n[11],U=n[15],R=s[0],P=s[4],L=s[8],S=s[12],E=s[1],A=s[5],Z=s[9],b=s[13],T=s[2],D=s[6],z=s[10],B=s[14],H=s[3],J=s[7],$=s[11],X=s[15];return r[0]=o*R+a*E+l*T+c*H,r[4]=o*P+a*A+l*D+c*J,r[8]=o*L+a*Z+l*z+c*$,r[12]=o*S+a*b+l*B+c*X,r[1]=h*R+u*E+f*T+p*H,r[5]=h*P+u*A+f*D+p*J,r[9]=h*L+u*Z+f*z+p*$,r[13]=h*S+u*b+f*B+p*X,r[2]=d*R+g*E+x*T+m*H,r[6]=d*P+g*A+x*D+m*J,r[10]=d*L+g*Z+x*z+m*$,r[14]=d*S+g*b+x*B+m*X,r[3]=v*R+_*E+y*T+U*H,r[7]=v*P+_*A+y*D+U*J,r[11]=v*L+_*Z+y*z+U*$,r[15]=v*S+_*b+y*B+U*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],d=t[3],g=t[7],x=t[11],m=t[15];return d*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*p-n*l*p)+g*(+e*l*p-e*c*f+r*o*f-s*o*p+s*c*h-r*l*h)+x*(+e*c*u-e*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+m*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],d=t[12],g=t[13],x=t[14],m=t[15],v=u*x*c-g*f*c+g*l*p-a*x*p-u*l*m+a*f*m,_=d*f*c-h*x*c-d*l*p+o*x*p+h*l*m-o*f*m,y=h*g*c-d*u*c+d*a*p-o*g*p-h*a*m+o*u*m,U=d*u*l-h*g*l-d*a*f+o*g*f+h*a*x-o*u*x,R=e*v+n*_+s*y+r*U;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/R;return t[0]=v*P,t[1]=(g*f*r-u*x*r-g*s*p+n*x*p+u*s*m-n*f*m)*P,t[2]=(a*x*r-g*l*r+g*s*c-n*x*c-a*s*m+n*l*m)*P,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*p-n*l*p)*P,t[4]=_*P,t[5]=(h*x*r-d*f*r+d*s*p-e*x*p-h*s*m+e*f*m)*P,t[6]=(d*l*r-o*x*r-d*s*c+e*x*c+o*s*m-e*l*m)*P,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*p+e*l*p)*P,t[8]=y*P,t[9]=(d*u*r-h*g*r-d*n*p+e*g*p+h*n*m-e*u*m)*P,t[10]=(o*g*r-d*a*r+d*n*c-e*g*c-o*n*m+e*a*m)*P,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*p-e*a*p)*P,t[12]=U*P,t[13]=(h*g*s-d*u*s+d*n*f-e*g*f-h*n*x+e*u*x)*P,t[14]=(d*a*s-o*g*s-d*n*l+e*g*l+o*n*x-e*a*x)*P,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,d=r*u,g=o*h,x=o*u,m=a*u,v=l*c,_=l*h,y=l*u,U=n.x,R=n.y,P=n.z;return s[0]=(1-(g+m))*U,s[1]=(p+y)*U,s[2]=(d-_)*U,s[3]=0,s[4]=(p-y)*R,s[5]=(1-(f+m))*R,s[6]=(x+v)*R,s[7]=0,s[8]=(d+_)*P,s[9]=(x-v)*P,s[10]=(1-(f+g))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=xs.set(s[0],s[1],s[2]).length(),o=xs.set(s[4],s[5],s[6]).length(),a=xs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Rn.copy(this);let c=1/r,h=1/o,u=1/a;return Rn.elements[0]*=c,Rn.elements[1]*=c,Rn.elements[2]*=c,Rn.elements[4]*=h,Rn.elements[5]*=h,Rn.elements[6]*=h,Rn.elements[8]*=u,Rn.elements[9]*=u,Rn.elements[10]*=u,e.setFromRotationMatrix(Rn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ci){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,d;if(a===ci)p=-(o+r)/(o-r),d=-2*o*r/(o-r);else if(a===Ho)p=-o/(o-r),d=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=d,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ci){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*c,p=(n+s)*h,d,g;if(a===ci)d=(o+r)*u,g=-2*u;else if(a===Ho)d=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-d,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},xs=new W,Rn=new bt,ud=new W(0,0,0),fd=new W(1,1,1),wi=new W,ho=new W,fn=new W,Gh=new bt,Wh=new ke,Ve=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-sn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(sn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-sn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(sn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-sn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wh.setFromEuler(this),this.setFromQuaternion(Wh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ve.DEFAULT_ORDER="XYZ";var qo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dd=0,Xh=new W,gs=new ke,ni=new bt,uo=new W,xr=new W,pd=new W,md=new ke,qh=new W(1,0,0),Yh=new W(0,1,0),Zh=new W(0,0,1),$h={type:"added"},xd={type:"removed"},vs={type:"childadded",child:null},Ja={type:"childremoved",child:null},Ne=class i extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=Fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new Ve,n=new ke,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new te}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.multiply(gs),this}rotateOnWorldAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.premultiply(gs),this}rotateX(t){return this.rotateOnAxis(qh,t)}rotateY(t){return this.rotateOnAxis(Yh,t)}rotateZ(t){return this.rotateOnAxis(Zh,t)}translateOnAxis(t,e){return Xh.copy(t).applyQuaternion(this.quaternion),this.position.add(Xh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qh,t)}translateY(t){return this.translateOnAxis(Yh,t)}translateZ(t){return this.translateOnAxis(Zh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?uo.copy(t):uo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(xr,uo,this.up):ni.lookAt(uo,xr,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),gs.setFromRotationMatrix(ni),this.quaternion.premultiply(gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($h),vs.child=t,this.dispatchEvent(vs),vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xd),Ja.child=t,this.dispatchEvent(Ja),Ja.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($h),vs.child=t,this.dispatchEvent(vs),vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,t,pd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,md,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ne.DEFAULT_UP=new W(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Cn=new W,ii=new W,Ka=new W,si=new W,_s=new W,ys=new W,Jh=new W,ja=new W,Qa=new W,tc=new W,ec=new ye,nc=new ye,ic=new ye,ji=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Cn.subVectors(t,e),s.cross(Cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Cn.subVectors(s,e),ii.subVectors(n,e),Ka.subVectors(t,e);let o=Cn.dot(Cn),a=Cn.dot(ii),l=Cn.dot(Ka),c=ii.dot(ii),h=ii.dot(Ka),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,d=(o*h-a*l)*f;return r.set(1-p-d,d,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,si.x),l.addScaledVector(o,si.y),l.addScaledVector(a,si.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return ec.setScalar(0),nc.setScalar(0),ic.setScalar(0),ec.fromBufferAttribute(t,e),nc.fromBufferAttribute(t,n),ic.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ec,r.x),o.addScaledVector(nc,r.y),o.addScaledVector(ic,r.z),o}static isFrontFacing(t,e,n,s){return Cn.subVectors(n,e),ii.subVectors(t,e),Cn.cross(ii).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Cn.cross(ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;_s.subVectors(s,n),ys.subVectors(r,n),ja.subVectors(t,n);let l=_s.dot(ja),c=ys.dot(ja);if(l<=0&&c<=0)return e.copy(n);Qa.subVectors(t,s);let h=_s.dot(Qa),u=ys.dot(Qa);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(_s,o);tc.subVectors(t,r);let p=_s.dot(tc),d=ys.dot(tc);if(d>=0&&p<=d)return e.copy(r);let g=p*c-l*d;if(g<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(n).addScaledVector(ys,a);let x=h*d-p*u;if(x<=0&&u-h>=0&&p-d>=0)return Jh.subVectors(r,s),a=(u-h)/(u-h+(p-d)),e.copy(s).addScaledVector(Jh,a);let m=1/(x+g+f);return o=g*m,a=f*m,e.copy(n).addScaledVector(_s,o).addScaledVector(ys,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},fo={h:0,s:0,l:0};function sc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=de){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=id(t,1),e=sn(e,0,1),n=sn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=sc(o,r,t+1/3),this.g=sc(o,r,t),this.b=sc(o,r,t-1/3)}return me.toWorkingColorSpace(this,s),this}setStyle(t,e=de){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=de){let n=Qu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=li(t.r),this.g=li(t.g),this.b=li(t.b),this}copyLinearToSRGB(t){return this.r=Ps(t.r),this.g=Ps(t.g),this.b=Ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=de){return me.fromWorkingColorSpace(Je.copy(this),t),Math.round(sn(Je.r*255,0,255))*65536+Math.round(sn(Je.g*255,0,255))*256+Math.round(sn(Je.b*255,0,255))}getHexString(t=de){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.fromWorkingColorSpace(Je.copy(this),e);let n=Je.r,s=Je.g,r=Je.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.fromWorkingColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=de){me.fromWorkingColorSpace(Je.copy(this),t);let e=Je.r,n=Je.g,s=Je.b;return t!==de?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ti),this.setHSL(Ti.h+t,Ti.s+e,Ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ti),t.getHSL(fo);let n=Ha(Ti.h,fo.h,e),s=Ha(Ti.s,fo.s,e),r=Ha(Ti.l,fo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new Ut;Ut.NAMES=Qu;var gd=0,Un=class extends Li{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Fr(),this.name="",this.blending=Rs,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gc,this.blendDst=vc,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=us,this.stencilZFail=us,this.stencilZPass=us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Rs&&(n.blending=this.blending),this.side!==Ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==gc&&(n.blendSrc=this.blendSrc),this.blendDst!==vc&&(n.blendDst=this.blendDst),this.blendEquation!==Ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ls&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==us&&(n.stencilFail=this.stencilFail),this.stencilZFail!==us&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==us&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},be=class extends Un{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.combine=Fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Fe=new W,po=new ie,Ye=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Uh,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)po.fromBufferAttribute(this,e),po.applyMatrix3(t),this.setXY(e,po.x,po.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=dr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=nn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=dr(e,this.array)),e}setX(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=dr(e,this.array)),e}setY(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=dr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=dr(e,this.array)),e}setW(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),n=nn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),n=nn(n,this.array),s=nn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),n=nn(n,this.array),s=nn(s,this.array),r=nn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Uh&&(t.usage=this.usage),t}};var Yo=class extends Ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Zo=class extends Ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ht=class extends Ye{constructor(t,e,n){super(new Float32Array(t),e,n)}},vd=0,vn=new bt,rc=new Ne,Ms=new W,dn=new Ln,gr=new Ln,He=new W,ge=class i extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ju(t)?Zo:Yo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return rc.lookAt(t),rc.updateMatrix(),this.applyMatrix4(rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ht(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];gr.setFromBufferAttribute(a),this.morphTargetsRelative?(He.addVectors(dn.min,gr.min),dn.expandByPoint(He),He.addVectors(dn.max,gr.max),dn.expandByPoint(He)):(dn.expandByPoint(gr.min),dn.expandByPoint(gr.max))}dn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)He.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(He));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)He.fromBufferAttribute(a,c),l&&(Ms.fromBufferAttribute(t,c),He.add(Ms)),s=Math.max(s,n.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ye(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new W,l[L]=new W;let c=new W,h=new W,u=new W,f=new ie,p=new ie,d=new ie,g=new W,x=new W;function m(L,S,E){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,E),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,S),d.fromBufferAttribute(r,E),h.sub(c),u.sub(c),p.sub(f),d.sub(f);let A=1/(p.x*d.y-d.x*p.y);isFinite(A)&&(g.copy(h).multiplyScalar(d.y).addScaledVector(u,-p.y).multiplyScalar(A),x.copy(u).multiplyScalar(p.x).addScaledVector(h,-d.x).multiplyScalar(A),a[L].add(g),a[S].add(g),a[E].add(g),l[L].add(x),l[S].add(x),l[E].add(x))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let L=0,S=v.length;L<S;++L){let E=v[L],A=E.start,Z=E.count;for(let b=A,T=A+Z;b<T;b+=3)m(t.getX(b+0),t.getX(b+1),t.getX(b+2))}let _=new W,y=new W,U=new W,R=new W;function P(L){U.fromBufferAttribute(s,L),R.copy(U);let S=a[L];_.copy(S),_.sub(U.multiplyScalar(U.dot(S))).normalize(),y.crossVectors(R,S);let A=y.dot(l[L])<0?-1:1;o.setXYZW(L,_.x,_.y,_.z,A)}for(let L=0,S=v.length;L<S;++L){let E=v[L],A=E.start,Z=E.count;for(let b=A,T=A+Z;b<T;b+=3)P(t.getX(b+0)),P(t.getX(b+1)),P(t.getX(b+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new W,r=new W,o=new W,a=new W,l=new W,c=new W,h=new W,u=new W;if(t)for(let f=0,p=t.count;f<p;f+=3){let d=t.getX(f+0),g=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),a.add(h),l.add(h),c.add(h),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,d=0;for(let g=0,x=l.length;g<x;g++){a.isInterleavedBufferAttribute?p=l[g]*a.data.stride+a.offset:p=l[g]*h;for(let m=0;m<h;m++)f[d++]=c[p++]}return new Ye(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kh=new bt,qi=new Tr,mo=new Dn,jh=new W,xo=new W,go=new W,vo=new W,oc=new W,_o=new W,Qh=new W,yo=new W,mt=class extends Ne{constructor(t=new ge,e=new be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){_o.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(oc.fromBufferAttribute(u,t),o?_o.addScaledVector(oc,h):_o.addScaledVector(oc.sub(e),h))}e.add(_o)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(r),qi.copy(t.ray).recast(t.near),!(mo.containsPoint(qi.origin)===!1&&(qi.intersectSphere(mo,jh)===null||qi.origin.distanceToSquared(jh)>(t.far-t.near)**2))&&(Kh.copy(r).invert(),qi.copy(t.ray).applyMatrix4(Kh),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,qi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,g=f.length;d<g;d++){let x=f[d],m=o[x.materialIndex],v=Math.max(x.start,p.start),_=Math.min(a.count,Math.min(x.start+x.count,p.start+p.count));for(let y=v,U=_;y<U;y+=3){let R=a.getX(y),P=a.getX(y+1),L=a.getX(y+2);s=Mo(this,m,t,n,c,h,u,R,P,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let x=d,m=g;x<m;x+=3){let v=a.getX(x),_=a.getX(x+1),y=a.getX(x+2);s=Mo(this,o,t,n,c,h,u,v,_,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,g=f.length;d<g;d++){let x=f[d],m=o[x.materialIndex],v=Math.max(x.start,p.start),_=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let y=v,U=_;y<U;y+=3){let R=y,P=y+1,L=y+2;s=Mo(this,m,t,n,c,h,u,R,P,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let x=d,m=g;x<m;x+=3){let v=x,_=x+1,y=x+2;s=Mo(this,o,t,n,c,h,u,v,_,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function _d(i,t,e,n,s,r,o,a){let l;if(t.side===rn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ii,a),l===null)return null;yo.copy(a),yo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(yo);return c<e.near||c>e.far?null:{distance:c,point:yo.clone(),object:i}}function Mo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,xo),i.getVertexPosition(l,go),i.getVertexPosition(c,vo);let h=_d(i,t,e,n,xo,go,vo,Qh);if(h){let u=new W;ji.getBarycoord(Qh,xo,go,vo,u),s&&(h.uv=ji.getInterpolatedAttribute(s,a,l,c,u,new ie)),r&&(h.uv1=ji.getInterpolatedAttribute(r,a,l,c,u,new ie)),o&&(h.normal=ji.getInterpolatedAttribute(o,a,l,c,u,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new W,materialIndex:0};ji.getNormal(xo,go,vo,f.normal),h.face=f,h.barycoord=u}return h}var Te=class i extends ge{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(u,2));function d(g,x,m,v,_,y,U,R,P,L,S){let E=y/P,A=U/L,Z=y/2,b=U/2,T=R/2,D=P+1,z=L+1,B=0,H=0,J=new W;for(let $=0;$<z;$++){let X=$*A-b;for(let rt=0;rt<D;rt++){let vt=rt*E-Z;J[g]=vt*v,J[x]=X*_,J[m]=T,c.push(J.x,J.y,J.z),J[g]=0,J[x]=0,J[m]=R>0?1:-1,h.push(J.x,J.y,J.z),u.push(rt/P),u.push(1-$/L),B+=1}}for(let $=0;$<L;$++)for(let X=0;X<P;X++){let rt=f+X+D*$,vt=f+X+D*($+1),K=f+(X+1)+D*($+1),lt=f+(X+1)+D*$;l.push(rt,vt,lt),l.push(vt,K,lt),H+=6}a.addGroup(p,H,S),p+=H,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Fs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Qe(i){let t={};for(let e=0;e<i.length;e++){let n=Fs(i[e]);for(let s in n)t[s]=n[s]}return t}function yd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function t0(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var Md={clone:Fs,merge:Qe},bd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ed=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jn=class extends Un{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bd,this.fragmentShader=Ed,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=yd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},$o=class extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=ci}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ai=new W,tu=new ie,eu=new ie,qe=class extends $o{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ba*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vo*2*Math.atan(Math.tan(Ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z)}getViewSize(t,e){return this.getViewBounds(t,tu,eu),e.subVectors(eu,tu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ba*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},bs=-90,Es=1,rl=class extends Ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qe(bs,Es,t,e);s.layers=this.layers,this.add(s);let r=new qe(bs,Es,t,e);r.layers=this.layers,this.add(r);let o=new qe(bs,Es,t,e);o.layers=this.layers,this.add(o);let a=new qe(bs,Es,t,e);a.layers=this.layers,this.add(a);let l=new qe(bs,Es,t,e);l.layers=this.layers,this.add(l);let c=new qe(bs,Es,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ho)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Jo=class extends on{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ds,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ol=class extends In{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Jo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Zn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Te(5,5,5),r=new Jn({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Ci});r.uniforms.tEquirect.value=e;let o=new mt(s,r),a=e.minFilter;return e.minFilter===ai&&(e.minFilter=Zn),new rl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ac=new W,Sd=new W,wd=new te,oi=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ac.subVectors(n,e).cross(Sd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ac),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||wd.getNormalMatrix(t),s=this.coplanarPoint(ac).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Yi=new Dn,bo=new W,Ar=class{constructor(t=new oi,e=new oi,n=new oi,s=new oi,r=new oi,o=new oi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ci){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],d=s[9],g=s[10],x=s[11],m=s[12],v=s[13],_=s[14],y=s[15];if(n[0].setComponents(l-r,f-c,x-p,y-m).normalize(),n[1].setComponents(l+r,f+c,x+p,y+m).normalize(),n[2].setComponents(l+o,f+h,x+d,y+v).normalize(),n[3].setComponents(l-o,f-h,x-d,y-v).normalize(),n[4].setComponents(l-a,f-u,x-g,y-_).normalize(),e===ci)n[5].setComponents(l+a,f+u,x+g,y+_).normalize();else if(e===Ho)n[5].setComponents(a,u,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(t){return Yi.center.set(0,0,0),Yi.radius=.7071067811865476,Yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(bo.x=s.normal.x>0?t.max.x:t.min.x,bo.y=s.normal.y>0?t.max.y:t.min.y,bo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(bo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function e0(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Td(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,d)=>p.start-d.start);let f=0;for(let p=1;p<u.length;p++){let d=u[f],g=u[p];g.start<=d.start+d.count+1?d.count=Math.max(d.count,g.start+g.count-d.start):(++f,u[f]=g)}u.length=f+1;for(let p=0,d=u.length;p<d;p++){let g=u[p];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Me=class i extends ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,p=[],d=[],g=[],x=[];for(let m=0;m<h;m++){let v=m*f-o;for(let _=0;_<c;_++){let y=_*u-r;d.push(y,-v,0),g.push(0,0,1),x.push(_/a),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let _=v+c*m,y=v+c*(m+1),U=v+1+c*(m+1),R=v+1+c*m;p.push(_,y,R),p.push(y,U,R)}this.setIndex(p),this.setAttribute("position",new Ht(d,3)),this.setAttribute("normal",new Ht(g,3)),this.setAttribute("uv",new Ht(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ad=`#ifdef USE_ALPHAHASH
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
#endif`,Ud=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zd=`#ifdef USE_BATCHING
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
#endif`,Up=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
}`,Um=`#define DISTANCE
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
}`,zm=`#define DISTANCE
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
}`,jt={alphahash_fragment:Ad,alphahash_pars_fragment:Rd,alphamap_fragment:Cd,alphamap_pars_fragment:Pd,alphatest_fragment:Id,alphatest_pars_fragment:Ld,aomap_fragment:Dd,aomap_pars_fragment:Ud,batching_pars_vertex:zd,batching_vertex:Nd,begin_vertex:Fd,beginnormal_vertex:kd,bsdfs:Od,iridescence_fragment:Bd,bumpmap_pars_fragment:Hd,clipping_planes_fragment:Vd,clipping_planes_pars_fragment:Gd,clipping_planes_pars_vertex:Wd,clipping_planes_vertex:Xd,color_fragment:qd,color_pars_fragment:Yd,color_pars_vertex:Zd,color_vertex:$d,common:Jd,cube_uv_reflection_fragment:Kd,defaultnormal_vertex:jd,displacementmap_pars_vertex:Qd,displacementmap_vertex:tp,emissivemap_fragment:ep,emissivemap_pars_fragment:np,colorspace_fragment:ip,colorspace_pars_fragment:sp,envmap_fragment:rp,envmap_common_pars_fragment:op,envmap_pars_fragment:ap,envmap_pars_vertex:cp,envmap_physical_pars_fragment:_p,envmap_vertex:lp,fog_vertex:hp,fog_pars_vertex:up,fog_fragment:fp,fog_pars_fragment:dp,gradientmap_pars_fragment:pp,lightmap_pars_fragment:mp,lights_lambert_fragment:xp,lights_lambert_pars_fragment:gp,lights_pars_begin:vp,lights_toon_fragment:yp,lights_toon_pars_fragment:Mp,lights_phong_fragment:bp,lights_phong_pars_fragment:Ep,lights_physical_fragment:Sp,lights_physical_pars_fragment:wp,lights_fragment_begin:Tp,lights_fragment_maps:Ap,lights_fragment_end:Rp,logdepthbuf_fragment:Cp,logdepthbuf_pars_fragment:Pp,logdepthbuf_pars_vertex:Ip,logdepthbuf_vertex:Lp,map_fragment:Dp,map_pars_fragment:Up,map_particle_fragment:zp,map_particle_pars_fragment:Np,metalnessmap_fragment:Fp,metalnessmap_pars_fragment:kp,morphinstance_vertex:Op,morphcolor_vertex:Bp,morphnormal_vertex:Hp,morphtarget_pars_vertex:Vp,morphtarget_vertex:Gp,normal_fragment_begin:Wp,normal_fragment_maps:Xp,normal_pars_fragment:qp,normal_pars_vertex:Yp,normal_vertex:Zp,normalmap_pars_fragment:$p,clearcoat_normal_fragment_begin:Jp,clearcoat_normal_fragment_maps:Kp,clearcoat_pars_fragment:jp,iridescence_pars_fragment:Qp,opaque_fragment:tm,packing:em,premultiplied_alpha_fragment:nm,project_vertex:im,dithering_fragment:sm,dithering_pars_fragment:rm,roughnessmap_fragment:om,roughnessmap_pars_fragment:am,shadowmap_pars_fragment:cm,shadowmap_pars_vertex:lm,shadowmap_vertex:hm,shadowmask_pars_fragment:um,skinbase_vertex:fm,skinning_pars_vertex:dm,skinning_vertex:pm,skinnormal_vertex:mm,specularmap_fragment:xm,specularmap_pars_fragment:gm,tonemapping_fragment:vm,tonemapping_pars_fragment:_m,transmission_fragment:ym,transmission_pars_fragment:Mm,uv_pars_fragment:bm,uv_pars_vertex:Em,uv_vertex:Sm,worldpos_vertex:wm,background_vert:Tm,background_frag:Am,backgroundCube_vert:Rm,backgroundCube_frag:Cm,cube_vert:Pm,cube_frag:Im,depth_vert:Lm,depth_frag:Dm,distanceRGBA_vert:Um,distanceRGBA_frag:zm,equirect_vert:Nm,equirect_frag:Fm,linedashed_vert:km,linedashed_frag:Om,meshbasic_vert:Bm,meshbasic_frag:Hm,meshlambert_vert:Vm,meshlambert_frag:Gm,meshmatcap_vert:Wm,meshmatcap_frag:Xm,meshnormal_vert:qm,meshnormal_frag:Ym,meshphong_vert:Zm,meshphong_frag:$m,meshphysical_vert:Jm,meshphysical_frag:Km,meshtoon_vert:jm,meshtoon_frag:Qm,points_vert:t1,points_frag:e1,shadow_vert:n1,shadow_frag:i1,sprite_vert:s1,sprite_frag:r1},Rt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Yn={basic:{uniforms:Qe([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Qe([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Qe([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Qe([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Qe([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Qe([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Qe([Rt.points,Rt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Qe([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Qe([Rt.common,Rt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Qe([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Qe([Rt.sprite,Rt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:Qe([Rt.common,Rt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:Qe([Rt.lights,Rt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Yn.physical={uniforms:Qe([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Eo={r:0,b:0,g:0},Zi=new Ve,o1=new bt;function a1(i,t,e,n,s,r,o){let a=new Ut(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function d(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function g(v){let _=!1,y=d(v);y===null?m(a,l):y&&y.isColor&&(m(y,1),_=!0);let U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,o):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,_){let y=d(_);y&&(y.isCubeTexture||y.mapping===aa)?(h===void 0&&(h=new mt(new Te(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:Fs(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Zi.copy(_.backgroundRotation),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(o1.makeRotationFromEuler(Zi)),h.material.toneMapped=me.getTransfer(y.colorSpace)!==_e,(u!==y||f!==y.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,p=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new mt(new Me(2,2),new Jn({name:"BackgroundMaterial",uniforms:Fs(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=me.getTransfer(y.colorSpace)!==_e,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,p=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,_){v.getRGB(Eo,t0(i)),n.buffers.color.setClear(Eo.r,Eo.g,Eo.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,m(a,l)},render:g,addToRenderList:x}}function c1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(E,A,Z,b,T){let D=!1,z=u(b,Z,A);r!==z&&(r=z,c(r.object)),D=p(E,b,Z,T),D&&d(E,b,Z,T),T!==null&&t.update(T,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,y(E,A,Z,b),T!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(T).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function h(E){return i.deleteVertexArray(E)}function u(E,A,Z){let b=Z.wireframe===!0,T=n[E.id];T===void 0&&(T={},n[E.id]=T);let D=T[A.id];D===void 0&&(D={},T[A.id]=D);let z=D[b];return z===void 0&&(z=f(l()),D[b]=z),z}function f(E){let A=[],Z=[],b=[];for(let T=0;T<e;T++)A[T]=0,Z[T]=0,b[T]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:Z,attributeDivisors:b,object:E,attributes:{},index:null}}function p(E,A,Z,b){let T=r.attributes,D=A.attributes,z=0,B=Z.getAttributes();for(let H in B)if(B[H].location>=0){let $=T[H],X=D[H];if(X===void 0&&(H==="instanceMatrix"&&E.instanceMatrix&&(X=E.instanceMatrix),H==="instanceColor"&&E.instanceColor&&(X=E.instanceColor)),$===void 0||$.attribute!==X||X&&$.data!==X.data)return!0;z++}return r.attributesNum!==z||r.index!==b}function d(E,A,Z,b){let T={},D=A.attributes,z=0,B=Z.getAttributes();for(let H in B)if(B[H].location>=0){let $=D[H];$===void 0&&(H==="instanceMatrix"&&E.instanceMatrix&&($=E.instanceMatrix),H==="instanceColor"&&E.instanceColor&&($=E.instanceColor));let X={};X.attribute=$,$&&$.data&&(X.data=$.data),T[H]=X,z++}r.attributes=T,r.attributesNum=z,r.index=b}function g(){let E=r.newAttributes;for(let A=0,Z=E.length;A<Z;A++)E[A]=0}function x(E){m(E,0)}function m(E,A){let Z=r.newAttributes,b=r.enabledAttributes,T=r.attributeDivisors;Z[E]=1,b[E]===0&&(i.enableVertexAttribArray(E),b[E]=1),T[E]!==A&&(i.vertexAttribDivisor(E,A),T[E]=A)}function v(){let E=r.newAttributes,A=r.enabledAttributes;for(let Z=0,b=A.length;Z<b;Z++)A[Z]!==E[Z]&&(i.disableVertexAttribArray(Z),A[Z]=0)}function _(E,A,Z,b,T,D,z){z===!0?i.vertexAttribIPointer(E,A,Z,T,D):i.vertexAttribPointer(E,A,Z,b,T,D)}function y(E,A,Z,b){g();let T=b.attributes,D=Z.getAttributes(),z=A.defaultAttributeValues;for(let B in D){let H=D[B];if(H.location>=0){let J=T[B];if(J===void 0&&(B==="instanceMatrix"&&E.instanceMatrix&&(J=E.instanceMatrix),B==="instanceColor"&&E.instanceColor&&(J=E.instanceColor)),J!==void 0){let $=J.normalized,X=J.itemSize,rt=t.get(J);if(rt===void 0)continue;let vt=rt.buffer,K=rt.type,lt=rt.bytesPerElement,St=K===i.INT||K===i.UNSIGNED_INT||J.gpuType===Ol;if(J.isInterleavedBufferAttribute){let yt=J.data,kt=yt.stride,Vt=J.offset;if(yt.isInstancedInterleavedBuffer){for(let Pt=0;Pt<H.locationSize;Pt++)m(H.location+Pt,yt.meshPerAttribute);E.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Pt=0;Pt<H.locationSize;Pt++)x(H.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,vt);for(let Pt=0;Pt<H.locationSize;Pt++)_(H.location+Pt,X/H.locationSize,K,$,kt*lt,(Vt+X/H.locationSize*Pt)*lt,St)}else{if(J.isInstancedBufferAttribute){for(let yt=0;yt<H.locationSize;yt++)m(H.location+yt,J.meshPerAttribute);E.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let yt=0;yt<H.locationSize;yt++)x(H.location+yt);i.bindBuffer(i.ARRAY_BUFFER,vt);for(let yt=0;yt<H.locationSize;yt++)_(H.location+yt,X/H.locationSize,K,$,X*lt,X/H.locationSize*yt*lt,St)}}else if(z!==void 0){let $=z[B];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(H.location,$);break;case 3:i.vertexAttrib3fv(H.location,$);break;case 4:i.vertexAttrib4fv(H.location,$);break;default:i.vertexAttrib1fv(H.location,$)}}}}v()}function U(){L();for(let E in n){let A=n[E];for(let Z in A){let b=A[Z];for(let T in b)h(b[T].object),delete b[T];delete A[Z]}delete n[E]}}function R(E){if(n[E.id]===void 0)return;let A=n[E.id];for(let Z in A){let b=A[Z];for(let T in b)h(b[T].object),delete b[T];delete A[Z]}delete n[E.id]}function P(E){for(let A in n){let Z=n[A];if(Z[E.id]===void 0)continue;let b=Z[E.id];for(let T in b)h(b[T].object),delete b[T];delete Z[E.id]}}function L(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:S,dispose:U,releaseStatesOfGeometry:R,releaseStatesOfProgram:P,initAttributes:g,enableAttribute:x,disableUnusedAttributes:v}}function l1(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let d=0;d<u;d++)p+=h[d];e.update(p,n,1)}function l(c,h,u,f){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<c.length;d++)o(c[d],h[d],f[d]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g]*f[g];e.update(d,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function h1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==Pn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let L=P===os&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==hi&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==$n&&!L)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=d>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:d,maxTextureSize:g,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:U,maxSamples:R}}function u1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new oi,a=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let d=u.clippingPlanes,g=u.clipIntersection,x=u.clipShadows,m=i.get(u);if(!s||d===null||d.length===0||r&&!x)r?h(null):c();else{let v=r?0:n,_=v*4,y=m.clippingState||null;l.value=y,y=h(d,f,_,p);for(let U=0;U!==_;++U)y[U]=e[U];m.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,d){let g=u!==null?u.length:0,x=null;if(g!==0){if(x=l.value,d!==!0||x===null){let m=p+g*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(x===null||x.length<m)&&(x=new Float32Array(m));for(let _=0,y=p;_!==g;++_,y+=4)o.copy(u[_]).applyMatrix4(v,a),o.normal.toArray(x,y),x[y+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}function f1(i){let t=new WeakMap;function e(o,a){return a===Tc?o.mapping=Ds:a===Ac&&(o.mapping=Us),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Tc||a===Ac)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ol(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ks=class extends $o{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ts=4,nu=[.125,.215,.35,.446,.526,.582],Qi=20,cc=new ks,iu=new Ut,lc=null,hc=0,uc=0,fc=!1,Ji=(1+Math.sqrt(5))/2,Ss=1/Ji,su=[new W(-Ji,Ss,0),new W(Ji,Ss,0),new W(-Ss,0,Ji),new W(Ss,0,Ji),new W(0,Ji,-Ss),new W(0,Ji,Ss),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],Ko=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){lc=this._renderer.getRenderTarget(),hc=this._renderer.getActiveCubeFace(),uc=this._renderer.getActiveMipmapLevel(),fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=au(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ou(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(lc,hc,uc),this._renderer.xr.enabled=fc,t.scissorTest=!1,So(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ds||t.mapping===Us?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),lc=this._renderer.getRenderTarget(),hc=this._renderer.getActiveCubeFace(),uc=this._renderer.getActiveMipmapLevel(),fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Zn,minFilter:Zn,generateMipmaps:!1,type:os,format:Pn,colorSpace:Gs,depthBuffer:!1},s=ru(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ru(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=d1(r)),this._blurMaterial=p1(r,t,e)}return s}_compileMaterial(t){let e=new mt(this._lodPlanes[0],t);this._renderer.compile(e,cc)}_sceneToCubeUV(t,e,n,s){let a=new qe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(iu),h.toneMapping=Pi,h.autoClear=!1;let p=new be({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),d=new mt(new Te,p),g=!1,x=t.background;x?x.isColor&&(p.color.copy(x),t.background=null,g=!0):(p.color.copy(iu),g=!0);for(let m=0;m<6;m++){let v=m%3;v===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):v===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let _=this._cubeSize;So(s,v*_,m>2?_:0,_,_),h.setRenderTarget(s),g&&h.render(d,a),h.render(t,a)}d.geometry.dispose(),d.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ds||t.mapping===Us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=au()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ou());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new mt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;So(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,cc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=su[(s-r-1)%su.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new mt(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,d=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Qi-1),g=r/d,x=isFinite(r)?1+Math.floor(h*g):Qi;x>Qi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Qi}`);let m=[],v=0;for(let P=0;P<Qi;++P){let L=P/g,S=Math.exp(-L*L/2);m.push(S),P===0?v+=S:P<x&&(v+=2*S)}for(let P=0;P<m.length;P++)m[P]=m[P]/v;f.envMap.value=t.texture,f.samples.value=x,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=d,f.mipInt.value=_-n;let y=this._sizeLods[s],U=3*y*(s>_-Ts?s-_+Ts:0),R=4*(this._cubeSize-y);So(e,U,R,3*y,2*y),l.setRenderTarget(e),l.render(u,cc)}};function d1(i){let t=[],e=[],n=[],s=i,r=i-Ts+1+nu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ts?l=nu[o-i+Ts-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,d=6,g=3,x=2,m=1,v=new Float32Array(g*d*p),_=new Float32Array(x*d*p),y=new Float32Array(m*d*p);for(let R=0;R<p;R++){let P=R%3*2/3-1,L=R>2?0:-1,S=[P,L,0,P+2/3,L,0,P+2/3,L+1,0,P,L,0,P+2/3,L+1,0,P,L+1,0];v.set(S,g*d*R),_.set(f,x*d*R);let E=[R,R,R,R,R,R];y.set(E,m*d*R)}let U=new ge;U.setAttribute("position",new Ye(v,g)),U.setAttribute("uv",new Ye(_,x)),U.setAttribute("faceIndex",new Ye(y,m)),t.push(U),s>Ts&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ru(i,t,e){let n=new In(i,t,e);return n.texture.mapping=aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function So(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function p1(i,t,e){let n=new Float32Array(Qi),s=new W(0,1,0);return new Jn({name:"SphericalGaussianBlur",defines:{n:Qi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yl(),fragmentShader:`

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
	`}function m1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Tc||l===Ac,h=l===Ds||l===Us;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Ko(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Ko(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function x1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&br("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function g1(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let d in f.attributes)t.remove(f.attributes[d]);for(let d in f.morphAttributes){let g=f.morphAttributes[d];for(let x=0,m=g.length;x<m;x++)t.remove(g[x])}f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let d in p){let g=p[d];for(let x=0,m=g.length;x<m;x++)t.update(g[x],i.ARRAY_BUFFER)}}function c(u){let f=[],p=u.index,d=u.attributes.position,g=0;if(p!==null){let v=p.array;g=p.version;for(let _=0,y=v.length;_<y;_+=3){let U=v[_+0],R=v[_+1],P=v[_+2];f.push(U,R,R,P,P,U)}}else if(d!==void 0){let v=d.array;g=d.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let U=_+0,R=_+1,P=_+2;f.push(U,R,R,P,P,U)}}else return;let x=new(ju(f)?Zo:Yo)(f,1);x.version=g;let m=r.get(u);m&&t.remove(m),r.set(u,x)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function v1(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*o),e.update(p,n,1)}function c(f,p,d){d!==0&&(i.drawElementsInstanced(n,p,r,f*o,d),e.update(p,n,d))}function h(f,p,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,d);let x=0;for(let m=0;m<d;m++)x+=p[m];e.update(x,n,1)}function u(f,p,d,g){if(d===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let m=0;m<f.length;m++)c(f[m]/o,p[m],g[m]);else{x.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,g,0,d);let m=0;for(let v=0;v<d;v++)m+=p[v]*g[v];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function _1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function y1(i,t,e){let n=new WeakMap,s=new ye;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let S=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;p===!0&&(_=1),d===!0&&(_=2),g===!0&&(_=3);let y=a.attributes.position.count*_,U=1;y>t.maxTextureSize&&(U=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let R=new Float32Array(y*U*4*u),P=new Xo(R,y,U,u);P.type=$n,P.needsUpdate=!0;let L=_*4;for(let E=0;E<u;E++){let A=x[E],Z=m[E],b=v[E],T=y*U*4*E;for(let D=0;D<A.count;D++){let z=D*L;p===!0&&(s.fromBufferAttribute(A,D),R[T+z+0]=s.x,R[T+z+1]=s.y,R[T+z+2]=s.z,R[T+z+3]=0),d===!0&&(s.fromBufferAttribute(Z,D),R[T+z+4]=s.x,R[T+z+5]=s.y,R[T+z+6]=s.z,R[T+z+7]=0),g===!0&&(s.fromBufferAttribute(b,D),R[T+z+8]=s.x,R[T+z+9]=s.y,R[T+z+10]=s.z,R[T+z+11]=b.itemSize===4?s.w:1)}}f={count:u,texture:P,size:new ie(y,U)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];let d=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function M1(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var jo=class extends on{constructor(t,e,n,s,r,o,a,l,c,h=Cs){if(h!==Cs&&h!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Cs&&(n=es),n===void 0&&h===Ns&&(n=zs),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:pn,this.minFilter=l!==void 0?l:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},n0=new on,cu=new jo(1,1),i0=new Xo,s0=new sl,r0=new Jo,lu=[],hu=[],uu=new Float32Array(16),fu=new Float32Array(9),du=new Float32Array(4);function Ws(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=lu[s];if(r===void 0&&(r=new Float32Array(s),lu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function la(i,t){let e=hu[t];e===void 0&&(e=new Int32Array(t),hu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function b1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function E1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),Be(e,t)}}function S1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),Be(e,t)}}function w1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),Be(e,t)}}function T1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;du.set(n),i.uniformMatrix2fv(this.addr,!1,du),Be(e,n)}}function A1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;fu.set(n),i.uniformMatrix3fv(this.addr,!1,fu),Be(e,n)}}function R1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;uu.set(n),i.uniformMatrix4fv(this.addr,!1,uu),Be(e,n)}}function C1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function P1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),Be(e,t)}}function I1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),Be(e,t)}}function L1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),Be(e,t)}}function D1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function U1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),Be(e,t)}}function z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),Be(e,t)}}function N1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),Be(e,t)}}function F1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(cu.compareFunction=Ku,r=cu):r=n0,e.setTexture2D(t||r,s)}function k1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||s0,s)}function O1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||r0,s)}function B1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||i0,s)}function H1(i){switch(i){case 5126:return b1;case 35664:return E1;case 35665:return S1;case 35666:return w1;case 35674:return T1;case 35675:return A1;case 35676:return R1;case 5124:case 35670:return C1;case 35667:case 35671:return P1;case 35668:case 35672:return I1;case 35669:case 35673:return L1;case 5125:return D1;case 36294:return U1;case 36295:return z1;case 36296:return N1;case 35678:case 36198:case 36298:case 36306:case 35682:return F1;case 35679:case 36299:case 36307:return k1;case 35680:case 36300:case 36308:case 36293:return O1;case 36289:case 36303:case 36311:case 36292:return B1}}function V1(i,t){i.uniform1fv(this.addr,t)}function G1(i,t){let e=Ws(t,this.size,2);i.uniform2fv(this.addr,e)}function W1(i,t){let e=Ws(t,this.size,3);i.uniform3fv(this.addr,e)}function X1(i,t){let e=Ws(t,this.size,4);i.uniform4fv(this.addr,e)}function q1(i,t){let e=Ws(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Y1(i,t){let e=Ws(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Z1(i,t){let e=Ws(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function $1(i,t){i.uniform1iv(this.addr,t)}function J1(i,t){i.uniform2iv(this.addr,t)}function K1(i,t){i.uniform3iv(this.addr,t)}function j1(i,t){i.uniform4iv(this.addr,t)}function Q1(i,t){i.uniform1uiv(this.addr,t)}function tx(i,t){i.uniform2uiv(this.addr,t)}function ex(i,t){i.uniform3uiv(this.addr,t)}function nx(i,t){i.uniform4uiv(this.addr,t)}function ix(i,t,e){let n=this.cache,s=t.length,r=la(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||n0,r[o])}function sx(i,t,e){let n=this.cache,s=t.length,r=la(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||s0,r[o])}function rx(i,t,e){let n=this.cache,s=t.length,r=la(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||r0,r[o])}function ox(i,t,e){let n=this.cache,s=t.length,r=la(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||i0,r[o])}function ax(i){switch(i){case 5126:return V1;case 35664:return G1;case 35665:return W1;case 35666:return X1;case 35674:return q1;case 35675:return Y1;case 35676:return Z1;case 5124:case 35670:return $1;case 35667:case 35671:return J1;case 35668:case 35672:return K1;case 35669:case 35673:return j1;case 5125:return Q1;case 36294:return tx;case 36295:return ex;case 36296:return nx;case 35678:case 36198:case 36298:case 36306:case 35682:return ix;case 35679:case 36299:case 36307:return sx;case 35680:case 36300:case 36308:case 36293:return rx;case 36289:case 36303:case 36311:case 36292:return ox}}var al=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=H1(e.type)}},cl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ax(e.type)}},ll=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},dc=/(\w+)(\])?(\[|\.)?/g;function pu(i,t){i.seq.push(t),i.map[t.id]=t}function cx(i,t,e){let n=i.name,s=n.length;for(dc.lastIndex=0;;){let r=dc.exec(n),o=dc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){pu(e,c===void 0?new al(a,i,t):new cl(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new ll(a),pu(e,u)),e=u}}}var Is=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);cx(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function mu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var lx=37297,hx=0;function ux(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var xu=new te;function fx(i){me._getMatrix(xu,me.workingColorSpace,i);let t=`mat3( ${xu.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case ca:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function gu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ux(i.getShaderSource(t),o)}else return s}function dx(i,t){let e=fx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function px(i,t){let e;switch(t){case Bf:e="Linear";break;case Hf:e="Reinhard";break;case Vf:e="Cineon";break;case kl:e="ACESFilmic";break;case Wf:e="AgX";break;case Xf:e="Neutral";break;case Gf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wo=new W;function mx(){me.getLuminanceCoefficients(wo);let i=wo.x.toFixed(4),t=wo.y.toFixed(4),e=wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Er).join(`
`)}function gx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Er(i){return i!==""}function vu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function _u(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _x=/^[ \t]*#include +<([\w\d./]+)>/gm;function hl(i){return i.replace(_x,Mx)}var yx=new Map;function Mx(i,t){let e=jt[t];if(e===void 0){let n=yx.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return hl(e)}var bx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yu(i){return i.replace(bx,Ex)}function Ex(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Sx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Bu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===_f?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ri&&(t="SHADOWMAP_TYPE_VSM"),t}function wx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ds:case Us:t="ENVMAP_TYPE_CUBE";break;case aa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Tx(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Us:t="ENVMAP_MODE_REFRACTION";break}return t}function Ax(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Fl:t="ENVMAP_BLENDING_MULTIPLY";break;case kf:t="ENVMAP_BLENDING_MIX";break;case Of:t="ENVMAP_BLENDING_ADD";break}return t}function Rx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Cx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Sx(e),c=wx(e),h=Tx(e),u=Ax(e),f=Rx(e),p=xx(e),d=gx(r),g=s.createProgram(),x,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Er).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Er).join(`
`),m.length>0&&(m+=`
`)):(x=[Mu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Er).join(`
`),m=[Mu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pi?"#define TONE_MAPPING":"",e.toneMapping!==Pi?jt.tonemapping_pars_fragment:"",e.toneMapping!==Pi?px("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,dx("linearToOutputTexel",e.outputColorSpace),mx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Er).join(`
`)),o=hl(o),o=vu(o,e),o=_u(o,e),a=hl(a),a=vu(a,e),a=_u(a,e),o=yu(o),a=yu(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,x=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=v+x+o,y=v+m+a,U=mu(s,s.VERTEX_SHADER,_),R=mu(s,s.FRAGMENT_SHADER,y);s.attachShader(g,U),s.attachShader(g,R),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function P(A){if(i.debug.checkShaderErrors){let Z=s.getProgramInfoLog(g).trim(),b=s.getShaderInfoLog(U).trim(),T=s.getShaderInfoLog(R).trim(),D=!0,z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,U,R);else{let B=gu(s,U,"vertex"),H=gu(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+Z+`
`+B+`
`+H)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(b===""||T==="")&&(z=!1);z&&(A.diagnostics={runnable:D,programLog:Z,vertexShader:{log:b,prefix:x},fragmentShader:{log:T,prefix:m}})}s.deleteShader(U),s.deleteShader(R),L=new Is(s,g),S=vx(s,g)}let L;this.getUniforms=function(){return L===void 0&&P(this),L};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(g,lx)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=U,this.fragmentShader=R,this}var Px=0,ul=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new fl(t),e.set(t,n)),n}},fl=class{constructor(t){this.id=Px++,this.code=t,this.usedTimes=0}};function Ix(i,t,e,n,s,r,o){let a=new qo,l=new ul,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return c.add(S),S===0?"uv":`uv${S}`}function x(S,E,A,Z,b){let T=Z.fog,D=b.geometry,z=S.isMeshStandardMaterial?Z.environment:null,B=(S.isMeshStandardMaterial?e:t).get(S.envMap||z),H=B&&B.mapping===aa?B.image.height:null,J=d[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let $=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,X=$!==void 0?$.length:0,rt=0;D.morphAttributes.position!==void 0&&(rt=1),D.morphAttributes.normal!==void 0&&(rt=2),D.morphAttributes.color!==void 0&&(rt=3);let vt,K,lt,St;if(J){let pe=Yn[J];vt=pe.vertexShader,K=pe.fragmentShader}else vt=S.vertexShader,K=S.fragmentShader,l.update(S),lt=l.getVertexShaderID(S),St=l.getFragmentShaderID(S);let yt=i.getRenderTarget(),kt=i.state.buffers.depth.getReversed(),Vt=b.isInstancedMesh===!0,Pt=b.isBatchedMesh===!0,se=!!S.map,Ot=!!S.matcap,Kt=!!B,q=!!S.aoMap,ce=!!S.lightMap,$t=!!S.bumpMap,Wt=!!S.normalMap,It=!!S.displacementMap,xe=!!S.emissiveMap,Bt=!!S.metalnessMap,N=!!S.roughnessMap,w=S.anisotropy>0,j=S.clearcoat>0,ht=S.dispersion>0,ut=S.iridescence>0,at=S.sheen>0,Nt=S.transmission>0,Et=w&&!!S.anisotropyMap,wt=j&&!!S.clearcoatMap,le=j&&!!S.clearcoatNormalMap,xt=j&&!!S.clearcoatRoughnessMap,Ct=ut&&!!S.iridescenceMap,Xt=ut&&!!S.iridescenceThicknessMap,Yt=at&&!!S.sheenColorMap,Lt=at&&!!S.sheenRoughnessMap,re=!!S.specularMap,ot=!!S.specularColorMap,oe=!!S.specularIntensityMap,Y=Nt&&!!S.transmissionMap,Tt=Nt&&!!S.thicknessMap,tt=!!S.gradientMap,et=!!S.alphaMap,_t=S.alphaTest>0,pt=!!S.alphaHash,zt=!!S.extensions,Qt=Pi;S.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(Qt=i.toneMapping);let fe={shaderID:J,shaderType:S.type,shaderName:S.name,vertexShader:vt,fragmentShader:K,defines:S.defines,customVertexShaderID:lt,customFragmentShaderID:St,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Pt,batchingColor:Pt&&b._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&b.instanceColor!==null,instancingMorph:Vt&&b.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:yt===null?i.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:Gs,alphaToCoverage:!!S.alphaToCoverage,map:se,matcap:Ot,envMap:Kt,envMapMode:Kt&&B.mapping,envMapCubeUVHeight:H,aoMap:q,lightMap:ce,bumpMap:$t,normalMap:Wt,displacementMap:f&&It,emissiveMap:xe,normalMapObjectSpace:Wt&&S.normalMapType===$f,normalMapTangentSpace:Wt&&S.normalMapType===ql,metalnessMap:Bt,roughnessMap:N,anisotropy:w,anisotropyMap:Et,clearcoat:j,clearcoatMap:wt,clearcoatNormalMap:le,clearcoatRoughnessMap:xt,dispersion:ht,iridescence:ut,iridescenceMap:Ct,iridescenceThicknessMap:Xt,sheen:at,sheenColorMap:Yt,sheenRoughnessMap:Lt,specularMap:re,specularColorMap:ot,specularIntensityMap:oe,transmission:Nt,transmissionMap:Y,thicknessMap:Tt,gradientMap:tt,opaque:S.transparent===!1&&S.blending===Rs&&S.alphaToCoverage===!1,alphaMap:et,alphaTest:_t,alphaHash:pt,combine:S.combine,mapUv:se&&g(S.map.channel),aoMapUv:q&&g(S.aoMap.channel),lightMapUv:ce&&g(S.lightMap.channel),bumpMapUv:$t&&g(S.bumpMap.channel),normalMapUv:Wt&&g(S.normalMap.channel),displacementMapUv:It&&g(S.displacementMap.channel),emissiveMapUv:xe&&g(S.emissiveMap.channel),metalnessMapUv:Bt&&g(S.metalnessMap.channel),roughnessMapUv:N&&g(S.roughnessMap.channel),anisotropyMapUv:Et&&g(S.anisotropyMap.channel),clearcoatMapUv:wt&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:le&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:Xt&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:Yt&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&g(S.sheenRoughnessMap.channel),specularMapUv:re&&g(S.specularMap.channel),specularColorMapUv:ot&&g(S.specularColorMap.channel),specularIntensityMapUv:oe&&g(S.specularIntensityMap.channel),transmissionMapUv:Y&&g(S.transmissionMap.channel),thicknessMapUv:Tt&&g(S.thicknessMap.channel),alphaMapUv:et&&g(S.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Wt||w),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!D.attributes.uv&&(se||et),fog:!!T,useFog:S.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:kt,skinning:b.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:rt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qt,decodeVideoTexture:se&&S.map.isVideoTexture===!0&&me.getTransfer(S.map.colorSpace)===_e,decodeVideoTextureEmissive:xe&&S.emissiveMap.isVideoTexture===!0&&me.getTransfer(S.emissiveMap.colorSpace)===_e,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Pe,flipSided:S.side===rn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:zt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&S.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return fe.vertexUv1s=c.has(1),fe.vertexUv2s=c.has(2),fe.vertexUv3s=c.has(3),c.clear(),fe}function m(S){let E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(let A in S.defines)E.push(A),E.push(S.defines[A]);return S.isRawShaderMaterial===!1&&(v(E,S),_(E,S),E.push(i.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function v(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function _(S,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let E=d[S.type],A;if(E){let Z=Yn[E];A=Md.clone(Z.uniforms)}else A=S.uniforms;return A}function U(S,E){let A;for(let Z=0,b=h.length;Z<b;Z++){let T=h[Z];if(T.cacheKey===E){A=T,++A.usedTimes;break}}return A===void 0&&(A=new Cx(i,E,S,r),h.push(A)),A}function R(S){if(--S.usedTimes===0){let E=h.indexOf(S);h[E]=h[h.length-1],h.pop(),S.destroy()}}function P(S){l.remove(S)}function L(){l.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:y,acquireProgram:U,releaseProgram:R,releaseShaderCache:P,programs:h,dispose:L}}function Lx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Dx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function bu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Eu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,p,d,g,x){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:p,groupOrder:d,renderOrder:u.renderOrder,z:g,group:x},i[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=p,m.groupOrder=d,m.renderOrder=u.renderOrder,m.z=g,m.group=x),t++,m}function a(u,f,p,d,g,x){let m=o(u,f,p,d,g,x);p.transmission>0?n.push(m):p.transparent===!0?s.push(m):e.push(m)}function l(u,f,p,d,g,x){let m=o(u,f,p,d,g,x);p.transmission>0?n.unshift(m):p.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,f){e.length>1&&e.sort(u||Dx),n.length>1&&n.sort(f||bu),s.length>1&&s.sort(f||bu)}function h(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Ux(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Eu,i.set(n,[o])):s>=r.length?(o=new Eu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function zx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new Ut};break;case"SpotLight":e={position:new W,direction:new W,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function Nx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Fx=0;function kx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ox(i){let t=new zx,e=Nx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);let s=new W,r=new bt,o=new bt;function a(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,d=0,g=0,x=0,m=0,v=0,_=0,y=0,U=0,R=0,P=0;c.sort(kx);for(let S=0,E=c.length;S<E;S++){let A=c[S],Z=A.color,b=A.intensity,T=A.distance,D=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=Z.r*b,u+=Z.g*b,f+=Z.b*b;else if(A.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(A.sh.coefficients[z],b);P++}else if(A.isDirectionalLight){let z=t.get(A);if(z.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let B=A.shadow,H=e.get(A);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize=B.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=D,n.directionalShadowMatrix[p]=A.shadow.matrix,v++}n.directional[p]=z,p++}else if(A.isSpotLight){let z=t.get(A);z.position.setFromMatrixPosition(A.matrixWorld),z.color.copy(Z).multiplyScalar(b),z.distance=T,z.coneCos=Math.cos(A.angle),z.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),z.decay=A.decay,n.spot[g]=z;let B=A.shadow;if(A.map&&(n.spotLightMap[U]=A.map,U++,B.updateMatrices(A),A.castShadow&&R++),n.spotLightMatrix[g]=B.matrix,A.castShadow){let H=e.get(A);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize=B.mapSize,n.spotShadow[g]=H,n.spotShadowMap[g]=D,y++}g++}else if(A.isRectAreaLight){let z=t.get(A);z.color.copy(Z).multiplyScalar(b),z.halfWidth.set(A.width*.5,0,0),z.halfHeight.set(0,A.height*.5,0),n.rectArea[x]=z,x++}else if(A.isPointLight){let z=t.get(A);if(z.color.copy(A.color).multiplyScalar(A.intensity),z.distance=A.distance,z.decay=A.decay,A.castShadow){let B=A.shadow,H=e.get(A);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize=B.mapSize,H.shadowCameraNear=B.camera.near,H.shadowCameraFar=B.camera.far,n.pointShadow[d]=H,n.pointShadowMap[d]=D,n.pointShadowMatrix[d]=A.shadow.matrix,_++}n.point[d]=z,d++}else if(A.isHemisphereLight){let z=t.get(A);z.skyColor.copy(A.color).multiplyScalar(b),z.groundColor.copy(A.groundColor).multiplyScalar(b),n.hemi[m]=z,m++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let L=n.hash;(L.directionalLength!==p||L.pointLength!==d||L.spotLength!==g||L.rectAreaLength!==x||L.hemiLength!==m||L.numDirectionalShadows!==v||L.numPointShadows!==_||L.numSpotShadows!==y||L.numSpotMaps!==U||L.numLightProbes!==P)&&(n.directional.length=p,n.spot.length=g,n.rectArea.length=x,n.point.length=d,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+U-R,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=P,L.directionalLength=p,L.pointLength=d,L.spotLength=g,L.rectAreaLength=x,L.hemiLength=m,L.numDirectionalShadows=v,L.numPointShadows=_,L.numSpotShadows=y,L.numSpotMaps=U,L.numLightProbes=P,n.version=Fx++)}function l(c,h){let u=0,f=0,p=0,d=0,g=0,x=h.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){let _=c[m];if(_.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),u++}else if(_.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),p++}else if(_.isRectAreaLight){let y=n.rectArea[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(x),o.identity(),r.copy(_.matrixWorld),r.premultiply(x),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),d++}else if(_.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(x),f++}else if(_.isHemisphereLight){let y=n.hemi[g];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:n}}function Su(i){let t=new Ox(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Bx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Su(i),t.set(s,[a])):r>=o.length?(a=new Su(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var dl=class extends Un{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pl=class extends Un{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Hx=`void main() {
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
}`;function Gx(i,t,e){let n=new Ar,s=new ie,r=new ie,o=new ye,a=new dl({depthPacking:Zf}),l=new pl,c={},h=e.maxTextureSize,u={[Ii]:rn,[rn]:Ii,[Pe]:Pe},f=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:Hx,fragmentShader:Vx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new ge;d.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new mt(d,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bu;let m=this.type;this.render=function(R,P,L){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||R.length===0)return;let S=i.getRenderTarget(),E=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending(Ci),Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let b=m!==ri&&this.type===ri,T=m===ri&&this.type!==ri;for(let D=0,z=R.length;D<z;D++){let B=R[D],H=B.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let J=H.getFrameExtents();if(s.multiply(J),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,H.mapSize.y=r.y)),H.map===null||b===!0||T===!0){let X=this.type!==ri?{minFilter:pn,magFilter:pn}:{};H.map!==null&&H.map.dispose(),H.map=new In(s.x,s.y,X),H.map.texture.name=B.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let $=H.getViewportCount();for(let X=0;X<$;X++){let rt=H.getViewport(X);o.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),Z.viewport(o),H.updateMatrices(B,X),n=H.getFrustum(),y(P,L,H.camera,B,this.type)}H.isPointLightShadow!==!0&&this.type===ri&&v(H,L),H.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(S,E,A)};function v(R,P){let L=t.update(g);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new In(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(P,null,L,f,g,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(P,null,L,p,g,null)}function _(R,P,L,S){let E=null,A=L.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(A!==void 0)E=A;else if(E=L.isPointLight===!0?l:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let Z=E.uuid,b=P.uuid,T=c[Z];T===void 0&&(T={},c[Z]=T);let D=T[b];D===void 0&&(D=E.clone(),T[b]=D,P.addEventListener("dispose",U)),E=D}if(E.visible=P.visible,E.wireframe=P.wireframe,S===ri?E.side=P.shadowSide!==null?P.shadowSide:P.side:E.side=P.shadowSide!==null?P.shadowSide:u[P.side],E.alphaMap=P.alphaMap,E.alphaTest=P.alphaTest,E.map=P.map,E.clipShadows=P.clipShadows,E.clippingPlanes=P.clippingPlanes,E.clipIntersection=P.clipIntersection,E.displacementMap=P.displacementMap,E.displacementScale=P.displacementScale,E.displacementBias=P.displacementBias,E.wireframeLinewidth=P.wireframeLinewidth,E.linewidth=P.linewidth,L.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let Z=i.properties.get(E);Z.light=L}return E}function y(R,P,L,S,E){if(R.visible===!1)return;if(R.layers.test(P.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&E===ri)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,R.matrixWorld);let b=t.update(R),T=R.material;if(Array.isArray(T)){let D=b.groups;for(let z=0,B=D.length;z<B;z++){let H=D[z],J=T[H.materialIndex];if(J&&J.visible){let $=_(R,J,S,E);R.onBeforeShadow(i,R,P,L,b,$,H),i.renderBufferDirect(L,null,b,$,R,H),R.onAfterShadow(i,R,P,L,b,$,H)}}}else if(T.visible){let D=_(R,T,S,E);R.onBeforeShadow(i,R,P,L,b,D,null),i.renderBufferDirect(L,null,b,D,R,null),R.onAfterShadow(i,R,P,L,b,D,null)}}let Z=R.children;for(let b=0,T=Z.length;b<T;b++)y(Z[b],P,L,S,E)}function U(R){R.target.removeEventListener("dispose",U);for(let L in c){let S=c[L],E=R.target.uuid;E in S&&(S[E].dispose(),delete S[E])}}}var Wx={[_c]:yc,[Mc]:Sc,[bc]:wc,[Ls]:Ec,[yc]:_c,[Sc]:Mc,[wc]:bc,[Ec]:Ls};function Xx(i,t){function e(){let Y=!1,Tt=new ye,tt=null,et=new ye(0,0,0,0);return{setMask:function(_t){tt!==_t&&!Y&&(i.colorMask(_t,_t,_t,_t),tt=_t)},setLocked:function(_t){Y=_t},setClear:function(_t,pt,zt,Qt,fe){fe===!0&&(_t*=Qt,pt*=Qt,zt*=Qt),Tt.set(_t,pt,zt,Qt),et.equals(Tt)===!1&&(i.clearColor(_t,pt,zt,Qt),et.copy(Tt))},reset:function(){Y=!1,tt=null,et.set(-1,0,0,0)}}}function n(){let Y=!1,Tt=!1,tt=null,et=null,_t=null;return{setReversed:function(pt){if(Tt!==pt){let zt=t.get("EXT_clip_control");Tt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT);let Qt=_t;_t=null,this.setClear(Qt)}Tt=pt},getReversed:function(){return Tt},setTest:function(pt){pt?yt(i.DEPTH_TEST):kt(i.DEPTH_TEST)},setMask:function(pt){tt!==pt&&!Y&&(i.depthMask(pt),tt=pt)},setFunc:function(pt){if(Tt&&(pt=Wx[pt]),et!==pt){switch(pt){case _c:i.depthFunc(i.NEVER);break;case yc:i.depthFunc(i.ALWAYS);break;case Mc:i.depthFunc(i.LESS);break;case Ls:i.depthFunc(i.LEQUAL);break;case bc:i.depthFunc(i.EQUAL);break;case Ec:i.depthFunc(i.GEQUAL);break;case Sc:i.depthFunc(i.GREATER);break;case wc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=pt}},setLocked:function(pt){Y=pt},setClear:function(pt){_t!==pt&&(Tt&&(pt=1-pt),i.clearDepth(pt),_t=pt)},reset:function(){Y=!1,tt=null,et=null,_t=null,Tt=!1}}}function s(){let Y=!1,Tt=null,tt=null,et=null,_t=null,pt=null,zt=null,Qt=null,fe=null;return{setTest:function(pe){Y||(pe?yt(i.STENCIL_TEST):kt(i.STENCIL_TEST))},setMask:function(pe){Tt!==pe&&!Y&&(i.stencilMask(pe),Tt=pe)},setFunc:function(pe,en,Sn){(tt!==pe||et!==en||_t!==Sn)&&(i.stencilFunc(pe,en,Sn),tt=pe,et=en,_t=Sn)},setOp:function(pe,en,Sn){(pt!==pe||zt!==en||Qt!==Sn)&&(i.stencilOp(pe,en,Sn),pt=pe,zt=en,Qt=Sn)},setLocked:function(pe){Y=pe},setClear:function(pe){fe!==pe&&(i.clearStencil(pe),fe=pe)},reset:function(){Y=!1,Tt=null,tt=null,et=null,_t=null,pt=null,zt=null,Qt=null,fe=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],d=null,g=!1,x=null,m=null,v=null,_=null,y=null,U=null,R=null,P=new Ut(0,0,0),L=0,S=!1,E=null,A=null,Z=null,b=null,T=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,B=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=B>=1):H.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=B>=2);let J=null,$={},X=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),vt=new ye().fromArray(X),K=new ye().fromArray(rt);function lt(Y,Tt,tt,et){let _t=new Uint8Array(4),pt=i.createTexture();i.bindTexture(Y,pt),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<tt;zt++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(Tt,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(Tt+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return pt}let St={};St[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),St[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),St[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),yt(i.DEPTH_TEST),o.setFunc(Ls),$t(!1),Wt(Ah),yt(i.CULL_FACE),q(Ci);function yt(Y){h[Y]!==!0&&(i.enable(Y),h[Y]=!0)}function kt(Y){h[Y]!==!1&&(i.disable(Y),h[Y]=!1)}function Vt(Y,Tt){return u[Y]!==Tt?(i.bindFramebuffer(Y,Tt),u[Y]=Tt,Y===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Tt),Y===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Tt),!0):!1}function Pt(Y,Tt){let tt=p,et=!1;if(Y){tt=f.get(Tt),tt===void 0&&(tt=[],f.set(Tt,tt));let _t=Y.textures;if(tt.length!==_t.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,zt=_t.length;pt<zt;pt++)tt[pt]=i.COLOR_ATTACHMENT0+pt;tt.length=_t.length,et=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,et=!0);et&&i.drawBuffers(tt)}function se(Y){return d!==Y?(i.useProgram(Y),d=Y,!0):!1}let Ot={[Ki]:i.FUNC_ADD,[Mf]:i.FUNC_SUBTRACT,[bf]:i.FUNC_REVERSE_SUBTRACT};Ot[Ef]=i.MIN,Ot[Sf]=i.MAX;let Kt={[wf]:i.ZERO,[Tf]:i.ONE,[Af]:i.SRC_COLOR,[gc]:i.SRC_ALPHA,[Df]:i.SRC_ALPHA_SATURATE,[If]:i.DST_COLOR,[Cf]:i.DST_ALPHA,[Rf]:i.ONE_MINUS_SRC_COLOR,[vc]:i.ONE_MINUS_SRC_ALPHA,[Lf]:i.ONE_MINUS_DST_COLOR,[Pf]:i.ONE_MINUS_DST_ALPHA,[Uf]:i.CONSTANT_COLOR,[zf]:i.ONE_MINUS_CONSTANT_COLOR,[Nf]:i.CONSTANT_ALPHA,[Ff]:i.ONE_MINUS_CONSTANT_ALPHA};function q(Y,Tt,tt,et,_t,pt,zt,Qt,fe,pe){if(Y===Ci){g===!0&&(kt(i.BLEND),g=!1);return}if(g===!1&&(yt(i.BLEND),g=!0),Y!==yf){if(Y!==x||pe!==S){if((m!==Ki||y!==Ki)&&(i.blendEquation(i.FUNC_ADD),m=Ki,y=Ki),pe)switch(Y){case Rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oo:i.blendFunc(i.ONE,i.ONE);break;case Rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ch:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case Rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ch:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}v=null,_=null,U=null,R=null,P.set(0,0,0),L=0,x=Y,S=pe}return}_t=_t||Tt,pt=pt||tt,zt=zt||et,(Tt!==m||_t!==y)&&(i.blendEquationSeparate(Ot[Tt],Ot[_t]),m=Tt,y=_t),(tt!==v||et!==_||pt!==U||zt!==R)&&(i.blendFuncSeparate(Kt[tt],Kt[et],Kt[pt],Kt[zt]),v=tt,_=et,U=pt,R=zt),(Qt.equals(P)===!1||fe!==L)&&(i.blendColor(Qt.r,Qt.g,Qt.b,fe),P.copy(Qt),L=fe),x=Y,S=!1}function ce(Y,Tt){Y.side===Pe?kt(i.CULL_FACE):yt(i.CULL_FACE);let tt=Y.side===rn;Tt&&(tt=!tt),$t(tt),Y.blending===Rs&&Y.transparent===!1?q(Ci):q(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let et=Y.stencilWrite;a.setTest(et),et&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),xe(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?yt(i.SAMPLE_ALPHA_TO_COVERAGE):kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function $t(Y){E!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),E=Y)}function Wt(Y){Y!==gf?(yt(i.CULL_FACE),Y!==A&&(Y===Ah?i.cullFace(i.BACK):Y===vf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):kt(i.CULL_FACE),A=Y}function It(Y){Y!==Z&&(z&&i.lineWidth(Y),Z=Y)}function xe(Y,Tt,tt){Y?(yt(i.POLYGON_OFFSET_FILL),(b!==Tt||T!==tt)&&(i.polygonOffset(Tt,tt),b=Tt,T=tt)):kt(i.POLYGON_OFFSET_FILL)}function Bt(Y){Y?yt(i.SCISSOR_TEST):kt(i.SCISSOR_TEST)}function N(Y){Y===void 0&&(Y=i.TEXTURE0+D-1),J!==Y&&(i.activeTexture(Y),J=Y)}function w(Y,Tt,tt){tt===void 0&&(J===null?tt=i.TEXTURE0+D-1:tt=J);let et=$[tt];et===void 0&&(et={type:void 0,texture:void 0},$[tt]=et),(et.type!==Y||et.texture!==Tt)&&(J!==tt&&(i.activeTexture(tt),J=tt),i.bindTexture(Y,Tt||St[Y]),et.type=Y,et.texture=Tt)}function j(){let Y=$[J];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function ht(){try{i.compressedTexImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ut(){try{i.compressedTexImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function at(){try{i.texSubImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Nt(){try{i.texSubImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Et(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function wt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function le(){try{i.texStorage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function xt(){try{i.texStorage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ct(){try{i.texImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Xt(){try{i.texImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Yt(Y){vt.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),vt.copy(Y))}function Lt(Y){K.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),K.copy(Y))}function re(Y,Tt){let tt=c.get(Tt);tt===void 0&&(tt=new WeakMap,c.set(Tt,tt));let et=tt.get(Y);et===void 0&&(et=i.getUniformBlockIndex(Tt,Y.name),tt.set(Y,et))}function ot(Y,Tt){let et=c.get(Tt).get(Y);l.get(Tt)!==et&&(i.uniformBlockBinding(Tt,et,Y.__bindingPointIndex),l.set(Tt,et))}function oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},J=null,$={},u={},f=new WeakMap,p=[],d=null,g=!1,x=null,m=null,v=null,_=null,y=null,U=null,R=null,P=new Ut(0,0,0),L=0,S=!1,E=null,A=null,Z=null,b=null,T=null,vt.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:yt,disable:kt,bindFramebuffer:Vt,drawBuffers:Pt,useProgram:se,setBlending:q,setMaterial:ce,setFlipSided:$t,setCullFace:Wt,setLineWidth:It,setPolygonOffset:xe,setScissorTest:Bt,activeTexture:N,bindTexture:w,unbindTexture:j,compressedTexImage2D:ht,compressedTexImage3D:ut,texImage2D:Ct,texImage3D:Xt,updateUBOMapping:re,uniformBlockBinding:ot,texStorage2D:le,texStorage3D:xt,texSubImage2D:at,texSubImage3D:Nt,compressedTexSubImage2D:Et,compressedTexSubImage3D:wt,scissor:Yt,viewport:Lt,reset:oe}}function wu(i,t,e,n){let s=qx(n);switch(e){case Xu:return i*t;case Yu:return i*t;case Zu:return i*t*2;case Vl:return i*t/s.components*s.byteLength;case Gl:return i*t/s.components*s.byteLength;case $u:return i*t*2/s.components*s.byteLength;case Wl:return i*t*2/s.components*s.byteLength;case qu:return i*t*3/s.components*s.byteLength;case Pn:return i*t*4/s.components*s.byteLength;case Xl:return i*t*4/s.components*s.byteLength;case Uo:case zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case No:case Fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pc:case Lc:return Math.max(i,16)*Math.max(t,8)/4;case Cc:case Ic:return Math.max(i,8)*Math.max(t,8)/2;case Dc:case Uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case kc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Gc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case qc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Yc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Zc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case $c:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ko:case Jc:case Kc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ju:case jc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Qc:case tl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qx(i){switch(i){case hi:case Vu:return{byteLength:1,components:1};case wr:case Gu:case os:return{byteLength:2,components:1};case Bl:case Hl:return{byteLength:2,components:4};case es:case Ol:case $n:return{byteLength:4,components:1};case Wu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Yx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(N,w){return p?new OffscreenCanvas(N,w):Go("canvas")}function g(N,w,j){let ht=1,ut=Bt(N);if((ut.width>j||ut.height>j)&&(ht=j/Math.max(ut.width,ut.height)),ht<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let at=Math.floor(ht*ut.width),Nt=Math.floor(ht*ut.height);u===void 0&&(u=d(at,Nt));let Et=w?d(at,Nt):u;return Et.width=at,Et.height=Nt,Et.getContext("2d").drawImage(N,0,0,at,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+at+"x"+Nt+")."),Et}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),N;return N}function x(N){return N.generateMipmaps}function m(N){i.generateMipmap(N)}function v(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(N,w,j,ht,ut=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let at=w;if(w===i.RED&&(j===i.FLOAT&&(at=i.R32F),j===i.HALF_FLOAT&&(at=i.R16F),j===i.UNSIGNED_BYTE&&(at=i.R8)),w===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(at=i.R8UI),j===i.UNSIGNED_SHORT&&(at=i.R16UI),j===i.UNSIGNED_INT&&(at=i.R32UI),j===i.BYTE&&(at=i.R8I),j===i.SHORT&&(at=i.R16I),j===i.INT&&(at=i.R32I)),w===i.RG&&(j===i.FLOAT&&(at=i.RG32F),j===i.HALF_FLOAT&&(at=i.RG16F),j===i.UNSIGNED_BYTE&&(at=i.RG8)),w===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(at=i.RG8UI),j===i.UNSIGNED_SHORT&&(at=i.RG16UI),j===i.UNSIGNED_INT&&(at=i.RG32UI),j===i.BYTE&&(at=i.RG8I),j===i.SHORT&&(at=i.RG16I),j===i.INT&&(at=i.RG32I)),w===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(at=i.RGB8UI),j===i.UNSIGNED_SHORT&&(at=i.RGB16UI),j===i.UNSIGNED_INT&&(at=i.RGB32UI),j===i.BYTE&&(at=i.RGB8I),j===i.SHORT&&(at=i.RGB16I),j===i.INT&&(at=i.RGB32I)),w===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),j===i.UNSIGNED_INT&&(at=i.RGBA32UI),j===i.BYTE&&(at=i.RGBA8I),j===i.SHORT&&(at=i.RGBA16I),j===i.INT&&(at=i.RGBA32I)),w===i.RGB&&j===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),w===i.RGBA){let Nt=ut?ca:me.getTransfer(ht);j===i.FLOAT&&(at=i.RGBA32F),j===i.HALF_FLOAT&&(at=i.RGBA16F),j===i.UNSIGNED_BYTE&&(at=Nt===_e?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function y(N,w){let j;return N?w===null||w===es||w===zs?j=i.DEPTH24_STENCIL8:w===$n?j=i.DEPTH32F_STENCIL8:w===wr&&(j=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===es||w===zs?j=i.DEPTH_COMPONENT24:w===$n?j=i.DEPTH_COMPONENT32F:w===wr&&(j=i.DEPTH_COMPONENT16),j}function U(N,w){return x(N)===!0||N.isFramebufferTexture&&N.minFilter!==pn&&N.minFilter!==Zn?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function R(N){let w=N.target;w.removeEventListener("dispose",R),L(w),w.isVideoTexture&&h.delete(w)}function P(N){let w=N.target;w.removeEventListener("dispose",P),E(w)}function L(N){let w=n.get(N);if(w.__webglInit===void 0)return;let j=N.source,ht=f.get(j);if(ht){let ut=ht[w.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&S(N),Object.keys(ht).length===0&&f.delete(j)}n.remove(N)}function S(N){let w=n.get(N);i.deleteTexture(w.__webglTexture);let j=N.source,ht=f.get(j);delete ht[w.__cacheKey],o.memory.textures--}function E(N){let w=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(w.__webglFramebuffer[ht]))for(let ut=0;ut<w.__webglFramebuffer[ht].length;ut++)i.deleteFramebuffer(w.__webglFramebuffer[ht][ut]);else i.deleteFramebuffer(w.__webglFramebuffer[ht]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ht])}else{if(Array.isArray(w.__webglFramebuffer))for(let ht=0;ht<w.__webglFramebuffer.length;ht++)i.deleteFramebuffer(w.__webglFramebuffer[ht]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ht=0;ht<w.__webglColorRenderbuffer.length;ht++)w.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ht]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let j=N.textures;for(let ht=0,ut=j.length;ht<ut;ht++){let at=n.get(j[ht]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),o.memory.textures--),n.remove(j[ht])}n.remove(N)}let A=0;function Z(){A=0}function b(){let N=A;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),A+=1,N}function T(N){let w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function D(N,w){let j=n.get(N);if(N.isVideoTexture&&It(N),N.isRenderTargetTexture===!1&&N.version>0&&j.__version!==N.version){let ht=N.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(j,N,w);return}}e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+w)}function z(N,w){let j=n.get(N);if(N.version>0&&j.__version!==N.version){K(j,N,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+w)}function B(N,w){let j=n.get(N);if(N.version>0&&j.__version!==N.version){K(j,N,w);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+w)}function H(N,w){let j=n.get(N);if(N.version>0&&j.__version!==N.version){lt(j,N,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+w)}let J={[_n]:i.REPEAT,[ts]:i.CLAMP_TO_EDGE,[Rc]:i.MIRRORED_REPEAT},$={[pn]:i.NEAREST,[qf]:i.NEAREST_MIPMAP_NEAREST,[so]:i.NEAREST_MIPMAP_LINEAR,[Zn]:i.LINEAR,[ka]:i.LINEAR_MIPMAP_NEAREST,[ai]:i.LINEAR_MIPMAP_LINEAR},X={[Jf]:i.NEVER,[nd]:i.ALWAYS,[Kf]:i.LESS,[Ku]:i.LEQUAL,[jf]:i.EQUAL,[ed]:i.GEQUAL,[Qf]:i.GREATER,[td]:i.NOTEQUAL};function rt(N,w){if(w.type===$n&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Zn||w.magFilter===ka||w.magFilter===so||w.magFilter===ai||w.minFilter===Zn||w.minFilter===ka||w.minFilter===so||w.minFilter===ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,J[w.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,J[w.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,J[w.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,$[w.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,$[w.minFilter]),w.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,X[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===pn||w.minFilter!==so&&w.minFilter!==ai||w.type===$n&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function vt(N,w){let j=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",R));let ht=w.source,ut=f.get(ht);ut===void 0&&(ut={},f.set(ht,ut));let at=T(w);if(at!==N.__cacheKey){ut[at]===void 0&&(ut[at]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,j=!0),ut[at].usedTimes++;let Nt=ut[N.__cacheKey];Nt!==void 0&&(ut[N.__cacheKey].usedTimes--,Nt.usedTimes===0&&S(w)),N.__cacheKey=at,N.__webglTexture=ut[at].texture}return j}function K(N,w,j){let ht=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ht=i.TEXTURE_3D);let ut=vt(N,w),at=w.source;e.bindTexture(ht,N.__webglTexture,i.TEXTURE0+j);let Nt=n.get(at);if(at.version!==Nt.__version||ut===!0){e.activeTexture(i.TEXTURE0+j);let Et=me.getPrimaries(me.workingColorSpace),wt=w.colorSpace===Ri?null:me.getPrimaries(w.colorSpace),le=w.colorSpace===Ri||Et===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let xt=g(w.image,!1,s.maxTextureSize);xt=xe(w,xt);let Ct=r.convert(w.format,w.colorSpace),Xt=r.convert(w.type),Yt=_(w.internalFormat,Ct,Xt,w.colorSpace,w.isVideoTexture);rt(ht,w);let Lt,re=w.mipmaps,ot=w.isVideoTexture!==!0,oe=Nt.__version===void 0||ut===!0,Y=at.dataReady,Tt=U(w,xt);if(w.isDepthTexture)Yt=y(w.format===Ns,w.type),oe&&(ot?e.texStorage2D(i.TEXTURE_2D,1,Yt,xt.width,xt.height):e.texImage2D(i.TEXTURE_2D,0,Yt,xt.width,xt.height,0,Ct,Xt,null));else if(w.isDataTexture)if(re.length>0){ot&&oe&&e.texStorage2D(i.TEXTURE_2D,Tt,Yt,re[0].width,re[0].height);for(let tt=0,et=re.length;tt<et;tt++)Lt=re[tt],ot?Y&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,Lt.width,Lt.height,Ct,Xt,Lt.data):e.texImage2D(i.TEXTURE_2D,tt,Yt,Lt.width,Lt.height,0,Ct,Xt,Lt.data);w.generateMipmaps=!1}else ot?(oe&&e.texStorage2D(i.TEXTURE_2D,Tt,Yt,xt.width,xt.height),Y&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt.width,xt.height,Ct,Xt,xt.data)):e.texImage2D(i.TEXTURE_2D,0,Yt,xt.width,xt.height,0,Ct,Xt,xt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ot&&oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,Yt,re[0].width,re[0].height,xt.depth);for(let tt=0,et=re.length;tt<et;tt++)if(Lt=re[tt],w.format!==Pn)if(Ct!==null)if(ot){if(Y)if(w.layerUpdates.size>0){let _t=wu(Lt.width,Lt.height,w.format,w.type);for(let pt of w.layerUpdates){let zt=Lt.data.subarray(pt*_t/Lt.data.BYTES_PER_ELEMENT,(pt+1)*_t/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,pt,Lt.width,Lt.height,1,Ct,zt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,Lt.width,Lt.height,xt.depth,Ct,Lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,Yt,Lt.width,Lt.height,xt.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?Y&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,Lt.width,Lt.height,xt.depth,Ct,Xt,Lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,tt,Yt,Lt.width,Lt.height,xt.depth,0,Ct,Xt,Lt.data)}else{ot&&oe&&e.texStorage2D(i.TEXTURE_2D,Tt,Yt,re[0].width,re[0].height);for(let tt=0,et=re.length;tt<et;tt++)Lt=re[tt],w.format!==Pn?Ct!==null?ot?Y&&e.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,Lt.width,Lt.height,Ct,Lt.data):e.compressedTexImage2D(i.TEXTURE_2D,tt,Yt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?Y&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,Lt.width,Lt.height,Ct,Xt,Lt.data):e.texImage2D(i.TEXTURE_2D,tt,Yt,Lt.width,Lt.height,0,Ct,Xt,Lt.data)}else if(w.isDataArrayTexture)if(ot){if(oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,Yt,xt.width,xt.height,xt.depth),Y)if(w.layerUpdates.size>0){let tt=wu(xt.width,xt.height,w.format,w.type);for(let et of w.layerUpdates){let _t=xt.data.subarray(et*tt/xt.data.BYTES_PER_ELEMENT,(et+1)*tt/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,xt.width,xt.height,1,Ct,Xt,_t)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Ct,Xt,xt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Yt,xt.width,xt.height,xt.depth,0,Ct,Xt,xt.data);else if(w.isData3DTexture)ot?(oe&&e.texStorage3D(i.TEXTURE_3D,Tt,Yt,xt.width,xt.height,xt.depth),Y&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Ct,Xt,xt.data)):e.texImage3D(i.TEXTURE_3D,0,Yt,xt.width,xt.height,xt.depth,0,Ct,Xt,xt.data);else if(w.isFramebufferTexture){if(oe)if(ot)e.texStorage2D(i.TEXTURE_2D,Tt,Yt,xt.width,xt.height);else{let tt=xt.width,et=xt.height;for(let _t=0;_t<Tt;_t++)e.texImage2D(i.TEXTURE_2D,_t,Yt,tt,et,0,Ct,Xt,null),tt>>=1,et>>=1}}else if(re.length>0){if(ot&&oe){let tt=Bt(re[0]);e.texStorage2D(i.TEXTURE_2D,Tt,Yt,tt.width,tt.height)}for(let tt=0,et=re.length;tt<et;tt++)Lt=re[tt],ot?Y&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,Ct,Xt,Lt):e.texImage2D(i.TEXTURE_2D,tt,Yt,Ct,Xt,Lt);w.generateMipmaps=!1}else if(ot){if(oe){let tt=Bt(xt);e.texStorage2D(i.TEXTURE_2D,Tt,Yt,tt.width,tt.height)}Y&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,Xt,xt)}else e.texImage2D(i.TEXTURE_2D,0,Yt,Ct,Xt,xt);x(w)&&m(ht),Nt.__version=at.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function lt(N,w,j){if(w.image.length!==6)return;let ht=vt(N,w),ut=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+j);let at=n.get(ut);if(ut.version!==at.__version||ht===!0){e.activeTexture(i.TEXTURE0+j);let Nt=me.getPrimaries(me.workingColorSpace),Et=w.colorSpace===Ri?null:me.getPrimaries(w.colorSpace),wt=w.colorSpace===Ri||Nt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let le=w.isCompressedTexture||w.image[0].isCompressedTexture,xt=w.image[0]&&w.image[0].isDataTexture,Ct=[];for(let et=0;et<6;et++)!le&&!xt?Ct[et]=g(w.image[et],!0,s.maxCubemapSize):Ct[et]=xt?w.image[et].image:w.image[et],Ct[et]=xe(w,Ct[et]);let Xt=Ct[0],Yt=r.convert(w.format,w.colorSpace),Lt=r.convert(w.type),re=_(w.internalFormat,Yt,Lt,w.colorSpace),ot=w.isVideoTexture!==!0,oe=at.__version===void 0||ht===!0,Y=ut.dataReady,Tt=U(w,Xt);rt(i.TEXTURE_CUBE_MAP,w);let tt;if(le){ot&&oe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,re,Xt.width,Xt.height);for(let et=0;et<6;et++){tt=Ct[et].mipmaps;for(let _t=0;_t<tt.length;_t++){let pt=tt[_t];w.format!==Pn?Yt!==null?ot?Y&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,0,0,pt.width,pt.height,Yt,pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,re,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ot?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,0,0,pt.width,pt.height,Yt,Lt,pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,re,pt.width,pt.height,0,Yt,Lt,pt.data)}}}else{if(tt=w.mipmaps,ot&&oe){tt.length>0&&Tt++;let et=Bt(Ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,re,et.width,et.height)}for(let et=0;et<6;et++)if(xt){ot?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ct[et].width,Ct[et].height,Yt,Lt,Ct[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,re,Ct[et].width,Ct[et].height,0,Yt,Lt,Ct[et].data);for(let _t=0;_t<tt.length;_t++){let zt=tt[_t].image[et].image;ot?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,0,0,zt.width,zt.height,Yt,Lt,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,re,zt.width,zt.height,0,Yt,Lt,zt.data)}}else{ot?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Yt,Lt,Ct[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,re,Yt,Lt,Ct[et]);for(let _t=0;_t<tt.length;_t++){let pt=tt[_t];ot?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,0,0,Yt,Lt,pt.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,re,Yt,Lt,pt.image[et])}}}x(w)&&m(i.TEXTURE_CUBE_MAP),at.__version=ut.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function St(N,w,j,ht,ut,at){let Nt=r.convert(j.format,j.colorSpace),Et=r.convert(j.type),wt=_(j.internalFormat,Nt,Et,j.colorSpace),le=n.get(w),xt=n.get(j);if(xt.__renderTarget=w,!le.__hasExternalTextures){let Ct=Math.max(1,w.width>>at),Xt=Math.max(1,w.height>>at);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,at,wt,Ct,Xt,w.depth,0,Nt,Et,null):e.texImage2D(ut,at,wt,Ct,Xt,0,Nt,Et,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),Wt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,ut,xt.__webglTexture,0,$t(w)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,ut,xt.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function yt(N,w,j){if(i.bindRenderbuffer(i.RENDERBUFFER,N),w.depthBuffer){let ht=w.depthTexture,ut=ht&&ht.isDepthTexture?ht.type:null,at=y(w.stencilBuffer,ut),Nt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=$t(w);Wt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,at,w.width,w.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,at,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,at,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,N)}else{let ht=w.textures;for(let ut=0;ut<ht.length;ut++){let at=ht[ut],Nt=r.convert(at.format,at.colorSpace),Et=r.convert(at.type),wt=_(at.internalFormat,Nt,Et,at.colorSpace),le=$t(w);j&&Wt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,wt,w.width,w.height):Wt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,wt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,wt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function kt(N,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ht=n.get(w.depthTexture);ht.__renderTarget=w,(!ht.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),D(w.depthTexture,0);let ut=ht.__webglTexture,at=$t(w);if(w.depthTexture.format===Cs)Wt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0);else if(w.depthTexture.format===Ns)Wt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function Vt(N){let w=n.get(N),j=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){let ht=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ht){let ut=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ht.removeEventListener("dispose",ut)};ht.addEventListener("dispose",ut),w.__depthDisposeCallback=ut}w.__boundDepthTexture=ht}if(N.depthTexture&&!w.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");kt(w.__webglFramebuffer,N)}else if(j){w.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ht]),w.__webglDepthbuffer[ht]===void 0)w.__webglDepthbuffer[ht]=i.createRenderbuffer(),yt(w.__webglDepthbuffer[ht],N,!1);else{let ut=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=w.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,at)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),yt(w.__webglDepthbuffer,N,!1);else{let ht=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(N,w,j){let ht=n.get(N);w!==void 0&&St(ht.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&Vt(N)}function se(N){let w=N.texture,j=n.get(N),ht=n.get(w);N.addEventListener("dispose",P);let ut=N.textures,at=N.isWebGLCubeRenderTarget===!0,Nt=ut.length>1;if(Nt||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=w.version,o.memory.textures++),at){j.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(w.mipmaps&&w.mipmaps.length>0){j.__webglFramebuffer[Et]=[];for(let wt=0;wt<w.mipmaps.length;wt++)j.__webglFramebuffer[Et][wt]=i.createFramebuffer()}else j.__webglFramebuffer[Et]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){j.__webglFramebuffer=[];for(let Et=0;Et<w.mipmaps.length;Et++)j.__webglFramebuffer[Et]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Nt)for(let Et=0,wt=ut.length;Et<wt;Et++){let le=n.get(ut[Et]);le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&Wt(N)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Et=0;Et<ut.length;Et++){let wt=ut[Et];j.__webglColorRenderbuffer[Et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[Et]);let le=r.convert(wt.format,wt.colorSpace),xt=r.convert(wt.type),Ct=_(wt.internalFormat,le,xt,wt.colorSpace,N.isXRRenderTarget===!0),Xt=$t(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,Ct,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,j.__webglColorRenderbuffer[Et])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),yt(j.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),rt(i.TEXTURE_CUBE_MAP,w);for(let Et=0;Et<6;Et++)if(w.mipmaps&&w.mipmaps.length>0)for(let wt=0;wt<w.mipmaps.length;wt++)St(j.__webglFramebuffer[Et][wt],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,wt);else St(j.__webglFramebuffer[Et],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);x(w)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let Et=0,wt=ut.length;Et<wt;Et++){let le=ut[Et],xt=n.get(le);e.bindTexture(i.TEXTURE_2D,xt.__webglTexture),rt(i.TEXTURE_2D,le),St(j.__webglFramebuffer,N,le,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,0),x(le)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let Et=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Et=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Et,ht.__webglTexture),rt(Et,w),w.mipmaps&&w.mipmaps.length>0)for(let wt=0;wt<w.mipmaps.length;wt++)St(j.__webglFramebuffer[wt],N,w,i.COLOR_ATTACHMENT0,Et,wt);else St(j.__webglFramebuffer,N,w,i.COLOR_ATTACHMENT0,Et,0);x(w)&&m(Et),e.unbindTexture()}N.depthBuffer&&Vt(N)}function Ot(N){let w=N.textures;for(let j=0,ht=w.length;j<ht;j++){let ut=w[j];if(x(ut)){let at=v(N),Nt=n.get(ut).__webglTexture;e.bindTexture(at,Nt),m(at),e.unbindTexture()}}}let Kt=[],q=[];function ce(N){if(N.samples>0){if(Wt(N)===!1){let w=N.textures,j=N.width,ht=N.height,ut=i.COLOR_BUFFER_BIT,at=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=n.get(N),Et=w.length>1;if(Et)for(let wt=0;wt<w.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let wt=0;wt<w.length;wt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),Et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[wt]);let le=n.get(w[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,le,0)}i.blitFramebuffer(0,0,j,ht,0,0,j,ht,ut,i.NEAREST),l===!0&&(Kt.length=0,q.length=0,Kt.push(i.COLOR_ATTACHMENT0+wt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Kt.push(at),q.push(at),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Kt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Et)for(let wt=0;wt<w.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[wt]);let le=n.get(w[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,le,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){let w=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function $t(N){return Math.min(s.maxSamples,N.samples)}function Wt(N){let w=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function It(N){let w=o.render.frame;h.get(N)!==w&&(h.set(N,w),N.update())}function xe(N,w){let j=N.colorSpace,ht=N.format,ut=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||j!==Gs&&j!==Ri&&(me.getTransfer(j)===_e?(ht!==Pn||ut!==hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),w}function Bt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=b,this.resetTextureUnits=Z,this.setTexture2D=D,this.setTexture2DArray=z,this.setTexture3D=B,this.setTextureCube=H,this.rebindTextures=Pt,this.setupRenderTarget=se,this.updateRenderTargetMipmap=Ot,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=St,this.useMultisampledRTT=Wt}function Zx(i,t){function e(n,s=Ri){let r,o=me.getTransfer(s);if(n===hi)return i.UNSIGNED_BYTE;if(n===Bl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Hl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vu)return i.BYTE;if(n===Gu)return i.SHORT;if(n===wr)return i.UNSIGNED_SHORT;if(n===Ol)return i.INT;if(n===es)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===os)return i.HALF_FLOAT;if(n===Xu)return i.ALPHA;if(n===qu)return i.RGB;if(n===Pn)return i.RGBA;if(n===Yu)return i.LUMINANCE;if(n===Zu)return i.LUMINANCE_ALPHA;if(n===Cs)return i.DEPTH_COMPONENT;if(n===Ns)return i.DEPTH_STENCIL;if(n===Vl)return i.RED;if(n===Gl)return i.RED_INTEGER;if(n===$u)return i.RG;if(n===Wl)return i.RG_INTEGER;if(n===Xl)return i.RGBA_INTEGER;if(n===Uo||n===zo||n===No||n===Fo)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cc||n===Pc||n===Ic||n===Lc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dc||n===Uc||n===zc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dc||n===Uc)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Nc||n===Fc||n===kc||n===Oc||n===Bc||n===Hc||n===Vc||n===Gc||n===Wc||n===Xc||n===qc||n===Yc||n===Zc||n===$c)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Oc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$c)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ko||n===Jc||n===Kc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ko)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ju||n===jc||n===Qc||n===tl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ko)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ml=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ne=class extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}},$x={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let x=e.getJointPose(g,n),m=this._getHandJoint(c,g);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($x)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ne;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Jx=`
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

}`,xl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new on,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Jn({vertexShader:Jx,fragmentShader:Kx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new mt(new Me(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gl=class extends Li{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,d=null,g=new xl,x=e.getContextAttributes(),m=null,v=null,_=[],y=[],U=new ie,R=null,P=new qe;P.viewport=new ye;let L=new qe;L.viewport=new ye;let S=[P,L],E=new ml,A=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let lt=_[K];return lt===void 0&&(lt=new Sr,_[K]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(K){let lt=_[K];return lt===void 0&&(lt=new Sr,_[K]=lt),lt.getGripSpace()},this.getHand=function(K){let lt=_[K];return lt===void 0&&(lt=new Sr,_[K]=lt),lt.getHandSpace()};function b(K){let lt=y.indexOf(K.inputSource);if(lt===-1)return;let St=_[lt];St!==void 0&&(St.update(K.inputSource,K.frame,c||o),St.dispatchEvent({type:K.type,data:K.inputSource}))}function T(){s.removeEventListener("select",b),s.removeEventListener("selectstart",b),s.removeEventListener("selectend",b),s.removeEventListener("squeeze",b),s.removeEventListener("squeezestart",b),s.removeEventListener("squeezeend",b),s.removeEventListener("end",T),s.removeEventListener("inputsourceschange",D);for(let K=0;K<_.length;K++){let lt=y[K];lt!==null&&(y[K]=null,_[K].disconnect(lt))}A=null,Z=null,g.reset(),t.setRenderTarget(m),p=null,f=null,u=null,s=null,v=null,vt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",b),s.addEventListener("selectstart",b),s.addEventListener("selectend",b),s.addEventListener("squeeze",b),s.addEventListener("squeezestart",b),s.addEventListener("squeezeend",b),s.addEventListener("end",T),s.addEventListener("inputsourceschange",D),x.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(U),s.renderState.layers===void 0){let lt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new In(p.framebufferWidth,p.framebufferHeight,{format:Pn,type:hi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let lt=null,St=null,yt=null;x.depth&&(yt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=x.stencil?Ns:Cs,St=x.stencil?zs:es);let kt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(kt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new In(f.textureWidth,f.textureHeight,{format:Pn,type:hi,depthTexture:new jo(f.textureWidth,f.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),vt.setContext(s),vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function D(K){for(let lt=0;lt<K.removed.length;lt++){let St=K.removed[lt],yt=y.indexOf(St);yt>=0&&(y[yt]=null,_[yt].disconnect(St))}for(let lt=0;lt<K.added.length;lt++){let St=K.added[lt],yt=y.indexOf(St);if(yt===-1){for(let Vt=0;Vt<_.length;Vt++)if(Vt>=y.length){y.push(St),yt=Vt;break}else if(y[Vt]===null){y[Vt]=St,yt=Vt;break}if(yt===-1)break}let kt=_[yt];kt&&kt.connect(St)}}let z=new W,B=new W;function H(K,lt,St){z.setFromMatrixPosition(lt.matrixWorld),B.setFromMatrixPosition(St.matrixWorld);let yt=z.distanceTo(B),kt=lt.projectionMatrix.elements,Vt=St.projectionMatrix.elements,Pt=kt[14]/(kt[10]-1),se=kt[14]/(kt[10]+1),Ot=(kt[9]+1)/kt[5],Kt=(kt[9]-1)/kt[5],q=(kt[8]-1)/kt[0],ce=(Vt[8]+1)/Vt[0],$t=Pt*q,Wt=Pt*ce,It=yt/(-q+ce),xe=It*-q;if(lt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(xe),K.translateZ(It),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),kt[10]===-1)K.projectionMatrix.copy(lt.projectionMatrix),K.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{let Bt=Pt+It,N=se+It,w=$t-xe,j=Wt+(yt-xe),ht=Ot*se/N*Bt,ut=Kt*se/N*Bt;K.projectionMatrix.makePerspective(w,j,ht,ut,Bt,N),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function J(K,lt){lt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(lt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let lt=K.near,St=K.far;g.texture!==null&&(g.depthNear>0&&(lt=g.depthNear),g.depthFar>0&&(St=g.depthFar)),E.near=L.near=P.near=lt,E.far=L.far=P.far=St,(A!==E.near||Z!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),A=E.near,Z=E.far),P.layers.mask=K.layers.mask|2,L.layers.mask=K.layers.mask|4,E.layers.mask=P.layers.mask|L.layers.mask;let yt=K.parent,kt=E.cameras;J(E,yt);for(let Vt=0;Vt<kt.length;Vt++)J(kt[Vt],yt);kt.length===2?H(E,P,L):E.projectionMatrix.copy(P.projectionMatrix),$(K,E,yt)};function $(K,lt,St){St===null?K.matrix.copy(lt.matrixWorld):(K.matrix.copy(St.matrixWorld),K.matrix.invert(),K.matrix.multiply(lt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(lt.projectionMatrix),K.projectionMatrixInverse.copy(lt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Vo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(E)};let X=null;function rt(K,lt){if(h=lt.getViewerPose(c||o),d=lt,h!==null){let St=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let yt=!1;St.length!==E.cameras.length&&(E.cameras.length=0,yt=!0);for(let Vt=0;Vt<St.length;Vt++){let Pt=St[Vt],se=null;if(p!==null)se=p.getViewport(Pt);else{let Kt=u.getViewSubImage(f,Pt);se=Kt.viewport,Vt===0&&(t.setRenderTargetTextures(v,Kt.colorTexture,f.ignoreDepthValues?void 0:Kt.depthStencilTexture),t.setRenderTarget(v))}let Ot=S[Vt];Ot===void 0&&(Ot=new qe,Ot.layers.enable(Vt),Ot.viewport=new ye,S[Vt]=Ot),Ot.matrix.fromArray(Pt.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(Pt.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(se.x,se.y,se.width,se.height),Vt===0&&(E.matrix.copy(Ot.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),yt===!0&&E.cameras.push(Ot)}let kt=s.enabledFeatures;if(kt&&kt.includes("depth-sensing")){let Vt=u.getDepthInformation(St[0]);Vt&&Vt.isValid&&Vt.texture&&g.init(t,Vt,s.renderState)}}for(let St=0;St<_.length;St++){let yt=y[St],kt=_[St];yt!==null&&kt!==void 0&&kt.update(yt,lt,c||o)}X&&X(K,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),d=null}let vt=new e0;vt.setAnimationLoop(rt),this.setAnimationLoop=function(K){X=K},this.dispose=function(){}}},$i=new Ve,jx=new bt;function Qx(i,t){function e(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,t0(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,v,_,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(x,m):m.isMeshToonMaterial?(r(x,m),u(x,m)):m.isMeshPhongMaterial?(r(x,m),h(x,m)):m.isMeshStandardMaterial?(r(x,m),f(x,m),m.isMeshPhysicalMaterial&&p(x,m,y)):m.isMeshMatcapMaterial?(r(x,m),d(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),g(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(o(x,m),m.isLineDashedMaterial&&a(x,m)):m.isPointsMaterial?l(x,m,v,_):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,e(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===rn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,e(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===rn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,e(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,e(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let v=t.get(m),_=v.envMap,y=v.envMapRotation;_&&(x.envMap.value=_,$i.copy(y),$i.x*=-1,$i.y*=-1,$i.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),x.envMapRotation.value.setFromMatrix4(jx.makeRotationFromEuler($i)),x.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,x.aoMapTransform))}function o(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform))}function a(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,v,_){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*v,x.scale.value=_*.5,m.map&&(x.map.value=m.map,e(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function u(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function f(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function p(x,m,v){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===rn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,x.specularIntensityMapTransform))}function d(x,m){m.matcap&&(x.matcap.value=m.matcap)}function g(x,m){let v=t.get(m).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tg(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,_){let y=_.program;n.uniformBlockBinding(v,y)}function c(v,_){let y=s[v.id];y===void 0&&(d(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",x));let U=_.program;n.updateUBOMapping(v,U);let R=t.render.frame;r[v.id]!==R&&(f(v),r[v.id]=R)}function h(v){let _=u();v.__bindingPointIndex=_;let y=i.createBuffer(),U=v.__size,R=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,U,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let _=s[v.id],y=v.uniforms,U=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let R=0,P=y.length;R<P;R++){let L=Array.isArray(y[R])?y[R]:[y[R]];for(let S=0,E=L.length;S<E;S++){let A=L[S];if(p(A,R,S,U)===!0){let Z=A.__offset,b=Array.isArray(A.value)?A.value:[A.value],T=0;for(let D=0;D<b.length;D++){let z=b[D],B=g(z);typeof z=="number"||typeof z=="boolean"?(A.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,Z+T,A.__data)):z.isMatrix3?(A.__data[0]=z.elements[0],A.__data[1]=z.elements[1],A.__data[2]=z.elements[2],A.__data[3]=0,A.__data[4]=z.elements[3],A.__data[5]=z.elements[4],A.__data[6]=z.elements[5],A.__data[7]=0,A.__data[8]=z.elements[6],A.__data[9]=z.elements[7],A.__data[10]=z.elements[8],A.__data[11]=0):(z.toArray(A.__data,T),T+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Z,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(v,_,y,U){let R=v.value,P=_+"_"+y;if(U[P]===void 0)return typeof R=="number"||typeof R=="boolean"?U[P]=R:U[P]=R.clone(),!0;{let L=U[P];if(typeof R=="number"||typeof R=="boolean"){if(L!==R)return U[P]=R,!0}else if(L.equals(R)===!1)return L.copy(R),!0}return!1}function d(v){let _=v.uniforms,y=0,U=16;for(let P=0,L=_.length;P<L;P++){let S=Array.isArray(_[P])?_[P]:[_[P]];for(let E=0,A=S.length;E<A;E++){let Z=S[E],b=Array.isArray(Z.value)?Z.value:[Z.value];for(let T=0,D=b.length;T<D;T++){let z=b[T],B=g(z),H=y%U,J=H%B.boundary,$=H+J;y+=J,$!==0&&U-$<B.storage&&(y+=U-$),Z.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=y,y+=B.storage}}}let R=y%U;return R>0&&(y+=U-R),v.__size=y,v.__cache={},this}function g(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function x(v){let _=v.target;_.removeEventListener("dispose",x);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Qo=class{constructor(t={}){let{canvas:e=sd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let d=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,v=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=de,this.toneMapping=Pi,this.toneMappingExposure=1;let y=this,U=!1,R=0,P=0,L=null,S=-1,E=null,A=new ye,Z=new ye,b=null,T=new Ut(0),D=0,z=e.width,B=e.height,H=1,J=null,$=null,X=new ye(0,0,z,B),rt=new ye(0,0,z,B),vt=!1,K=new Ar,lt=!1,St=!1,yt=new bt,kt=new bt,Vt=new W,Pt=new ye,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ot=!1;function Kt(){return L===null?H:1}let q=n;function ce(M,I){return e.getContext(M,I)}try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Nl}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",pt,!1),q===null){let I="webgl2";if(q=ce(I,M),q===null)throw ce(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let $t,Wt,It,xe,Bt,N,w,j,ht,ut,at,Nt,Et,wt,le,xt,Ct,Xt,Yt,Lt,re,ot,oe,Y;function Tt(){$t=new x1(q),$t.init(),ot=new Zx(q,$t),Wt=new h1(q,$t,t,ot),It=new Xx(q,$t),Wt.reverseDepthBuffer&&f&&It.buffers.depth.setReversed(!0),xe=new _1(q),Bt=new Lx,N=new Yx(q,$t,It,Bt,Wt,ot,xe),w=new f1(y),j=new m1(y),ht=new Td(q),oe=new c1(q,ht),ut=new g1(q,ht,xe,oe),at=new M1(q,ut,ht,xe),Yt=new y1(q,Wt,N),xt=new u1(Bt),Nt=new Ix(y,w,j,$t,Wt,oe,xt),Et=new Qx(y,Bt),wt=new Ux,le=new Bx($t),Xt=new a1(y,w,j,It,at,p,l),Ct=new Gx(y,at,Wt),Y=new tg(q,xe,Wt,It),Lt=new l1(q,$t,xe),re=new v1(q,$t,xe),xe.programs=Nt.programs,y.capabilities=Wt,y.extensions=$t,y.properties=Bt,y.renderLists=wt,y.shadowMap=Ct,y.state=It,y.info=xe}Tt();let tt=new gl(y,q);this.xr=tt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let M=$t.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=$t.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(M){M!==void 0&&(H=M,this.setSize(z,B,!1))},this.getSize=function(M){return M.set(z,B)},this.setSize=function(M,I,k=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=M,B=I,e.width=Math.floor(M*H),e.height=Math.floor(I*H),k===!0&&(e.style.width=M+"px",e.style.height=I+"px"),this.setViewport(0,0,M,I)},this.getDrawingBufferSize=function(M){return M.set(z*H,B*H).floor()},this.setDrawingBufferSize=function(M,I,k){z=M,B=I,H=k,e.width=Math.floor(M*k),e.height=Math.floor(I*k),this.setViewport(0,0,M,I)},this.getCurrentViewport=function(M){return M.copy(A)},this.getViewport=function(M){return M.copy(X)},this.setViewport=function(M,I,k,V){M.isVector4?X.set(M.x,M.y,M.z,M.w):X.set(M,I,k,V),It.viewport(A.copy(X).multiplyScalar(H).round())},this.getScissor=function(M){return M.copy(rt)},this.setScissor=function(M,I,k,V){M.isVector4?rt.set(M.x,M.y,M.z,M.w):rt.set(M,I,k,V),It.scissor(Z.copy(rt).multiplyScalar(H).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(M){It.setScissorTest(vt=M)},this.setOpaqueSort=function(M){J=M},this.setTransparentSort=function(M){$=M},this.getClearColor=function(M){return M.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor.apply(Xt,arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha.apply(Xt,arguments)},this.clear=function(M=!0,I=!0,k=!0){let V=0;if(M){let F=!1;if(L!==null){let nt=L.texture.format;F=nt===Xl||nt===Wl||nt===Gl}if(F){let nt=L.texture.type,ct=nt===hi||nt===es||nt===wr||nt===zs||nt===Bl||nt===Hl,ft=Xt.getClearColor(),gt=Xt.getClearAlpha(),At=ft.r,Mt=ft.g,dt=ft.b;ct?(d[0]=At,d[1]=Mt,d[2]=dt,d[3]=gt,q.clearBufferuiv(q.COLOR,0,d)):(g[0]=At,g[1]=Mt,g[2]=dt,g[3]=gt,q.clearBufferiv(q.COLOR,0,g))}else V|=q.COLOR_BUFFER_BIT}I&&(V|=q.DEPTH_BUFFER_BIT),k&&(V|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),wt.dispose(),le.dispose(),Bt.dispose(),w.dispose(),j.dispose(),at.dispose(),oe.dispose(),Y.dispose(),Nt.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",ar),tt.removeEventListener("sessionend",cr),Xn.stop()};function et(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;let M=xe.autoReset,I=Ct.enabled,k=Ct.autoUpdate,V=Ct.needsUpdate,F=Ct.type;Tt(),xe.autoReset=M,Ct.enabled=I,Ct.autoUpdate=k,Ct.needsUpdate=V,Ct.type=F}function pt(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function zt(M){let I=M.target;I.removeEventListener("dispose",zt),Qt(I)}function Qt(M){fe(M),Bt.remove(M)}function fe(M){let I=Bt.get(M).programs;I!==void 0&&(I.forEach(function(k){Nt.releaseProgram(k)}),M.isShaderMaterial&&Nt.releaseShaderCache(M))}this.renderBufferDirect=function(M,I,k,V,F,nt){I===null&&(I=se);let ct=F.isMesh&&F.matrixWorld.determinant()<0,ft=G(M,I,k,V,F);It.setMaterial(V,ct);let gt=k.index,At=1;if(V.wireframe===!0){if(gt=ut.getWireframeAttribute(k),gt===void 0)return;At=2}let Mt=k.drawRange,dt=k.attributes.position,qt=Mt.start*At,Jt=(Mt.start+Mt.count)*At;nt!==null&&(qt=Math.max(qt,nt.start*At),Jt=Math.min(Jt,(nt.start+nt.count)*At)),gt!==null?(qt=Math.max(qt,0),Jt=Math.min(Jt,gt.count)):dt!=null&&(qt=Math.max(qt,0),Jt=Math.min(Jt,dt.count));let he=Jt-qt;if(he<0||he===1/0)return;oe.setup(F,V,ft,k,gt);let Gt,Zt=Lt;if(gt!==null&&(Gt=ht.get(gt),Zt=re,Zt.setIndex(Gt)),F.isMesh)V.wireframe===!0?(It.setLineWidth(V.wireframeLinewidth*Kt()),Zt.setMode(q.LINES)):Zt.setMode(q.TRIANGLES);else if(F.isLine){let Dt=V.linewidth;Dt===void 0&&(Dt=1),It.setLineWidth(Dt*Kt()),F.isLineSegments?Zt.setMode(q.LINES):F.isLineLoop?Zt.setMode(q.LINE_LOOP):Zt.setMode(q.LINE_STRIP)}else F.isPoints?Zt.setMode(q.POINTS):F.isSprite&&Zt.setMode(q.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Zt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if($t.get("WEBGL_multi_draw"))Zt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Dt=F._multiDrawStarts,wn=F._multiDrawCounts,ve=F._multiDrawCount,Tn=gt?ht.get(gt).bytesPerElement:1,hs=Bt.get(V).currentProgram.getUniforms();for(let un=0;un<ve;un++)hs.setValue(q,"_gl_DrawID",un),Zt.render(Dt[un]/Tn,wn[un])}else if(F.isInstancedMesh)Zt.renderInstances(qt,he,F.count);else if(k.isInstancedBufferGeometry){let Dt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,wn=Math.min(k.instanceCount,Dt);Zt.renderInstances(qt,he,wn)}else Zt.render(qt,he)};function pe(M,I,k){M.transparent===!0&&M.side===Pe&&M.forceSinglePass===!1?(M.side=rn,M.needsUpdate=!0,hr(M,I,k),M.side=Ii,M.needsUpdate=!0,hr(M,I,k),M.side=Pe):hr(M,I,k)}this.compile=function(M,I,k=null){k===null&&(k=M),m=le.get(k),m.init(I),_.push(m),k.traverseVisible(function(F){F.isLight&&F.layers.test(I.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),M!==k&&M.traverseVisible(function(F){F.isLight&&F.layers.test(I.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),m.setupLights();let V=new Set;return M.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let nt=F.material;if(nt)if(Array.isArray(nt))for(let ct=0;ct<nt.length;ct++){let ft=nt[ct];pe(ft,k,F),V.add(ft)}else pe(nt,k,F),V.add(nt)}),_.pop(),m=null,V},this.compileAsync=function(M,I,k=null){let V=this.compile(M,I,k);return new Promise(F=>{function nt(){if(V.forEach(function(ct){Bt.get(ct).currentProgram.isReady()&&V.delete(ct)}),V.size===0){F(M);return}setTimeout(nt,10)}$t.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let en=null;function Sn(M){en&&en(M)}function ar(){Xn.stop()}function cr(){Xn.start()}let Xn=new e0;Xn.setAnimationLoop(Sn),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(M){en=M,tt.setAnimationLoop(M),M===null?Xn.stop():Xn.start()},tt.addEventListener("sessionstart",ar),tt.addEventListener("sessionend",cr),this.render=function(M,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(I),I=tt.getCamera()),M.isScene===!0&&M.onBeforeRender(y,M,I,L),m=le.get(M,_.length),m.init(I),_.push(m),kt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),K.setFromProjectionMatrix(kt),St=this.localClippingEnabled,lt=xt.init(this.clippingPlanes,St),x=wt.get(M,v.length),x.init(),v.push(x),tt.enabled===!0&&tt.isPresenting===!0){let nt=y.xr.getDepthSensingMesh();nt!==null&&_i(nt,I,-1/0,y.sortObjects)}_i(M,I,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(J,$),Ot=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,Ot&&Xt.addToRenderList(x,M),this.info.render.frame++,lt===!0&&xt.beginShadows();let k=m.state.shadowsArray;Ct.render(k,M,I),lt===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=x.opaque,F=x.transmissive;if(m.setupLights(),I.isArrayCamera){let nt=I.cameras;if(F.length>0)for(let ct=0,ft=nt.length;ct<ft;ct++){let gt=nt[ct];io(V,F,M,gt)}Ot&&Xt.render(M);for(let ct=0,ft=nt.length;ct<ft;ct++){let gt=nt[ct];no(x,M,gt,gt.viewport)}}else F.length>0&&io(V,F,M,I),Ot&&Xt.render(M),no(x,M,I);L!==null&&(N.updateMultisampleRenderTarget(L),N.updateRenderTargetMipmap(L)),M.isScene===!0&&M.onAfterRender(y,M,I),oe.resetDefaultState(),S=-1,E=null,_.pop(),_.length>0?(m=_[_.length-1],lt===!0&&xt.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?x=v[v.length-1]:x=null};function _i(M,I,k,V){if(M.visible===!1)return;if(M.layers.test(I.layers)){if(M.isGroup)k=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(I);else if(M.isLight)m.pushLight(M),M.castShadow&&m.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||K.intersectsSprite(M)){V&&Pt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(kt);let ct=at.update(M),ft=M.material;ft.visible&&x.push(M,ct,ft,k,Pt.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||K.intersectsObject(M))){let ct=at.update(M),ft=M.material;if(V&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Pt.copy(M.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Pt.copy(ct.boundingSphere.center)),Pt.applyMatrix4(M.matrixWorld).applyMatrix4(kt)),Array.isArray(ft)){let gt=ct.groups;for(let At=0,Mt=gt.length;At<Mt;At++){let dt=gt[At],qt=ft[dt.materialIndex];qt&&qt.visible&&x.push(M,ct,qt,k,Pt.z,dt)}}else ft.visible&&x.push(M,ct,ft,k,Pt.z,null)}}let nt=M.children;for(let ct=0,ft=nt.length;ct<ft;ct++)_i(nt[ct],I,k,V)}function no(M,I,k,V){let F=M.opaque,nt=M.transmissive,ct=M.transparent;m.setupLightsView(k),lt===!0&&xt.setGlobalState(y.clippingPlanes,k),V&&It.viewport(A.copy(V)),F.length>0&&ls(F,I,k),nt.length>0&&ls(nt,I,k),ct.length>0&&ls(ct,I,k),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function io(M,I,k,V){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[V.id]===void 0&&(m.state.transmissionRenderTarget[V.id]=new In(1,1,{generateMipmaps:!0,type:$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float")?os:hi,minFilter:ai,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:me.workingColorSpace}));let nt=m.state.transmissionRenderTarget[V.id],ct=V.viewport||A;nt.setSize(ct.z,ct.w);let ft=y.getRenderTarget();y.setRenderTarget(nt),y.getClearColor(T),D=y.getClearAlpha(),D<1&&y.setClearColor(16777215,.5),y.clear(),Ot&&Xt.render(k);let gt=y.toneMapping;y.toneMapping=Pi;let At=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),m.setupLightsView(V),lt===!0&&xt.setGlobalState(y.clippingPlanes,V),ls(M,k,V),N.updateMultisampleRenderTarget(nt),N.updateRenderTargetMipmap(nt),$t.has("WEBGL_multisampled_render_to_texture")===!1){let Mt=!1;for(let dt=0,qt=I.length;dt<qt;dt++){let Jt=I[dt],he=Jt.object,Gt=Jt.geometry,Zt=Jt.material,Dt=Jt.group;if(Zt.side===Pe&&he.layers.test(V.layers)){let wn=Zt.side;Zt.side=rn,Zt.needsUpdate=!0,lr(he,k,V,Gt,Zt,Dt),Zt.side=wn,Zt.needsUpdate=!0,Mt=!0}}Mt===!0&&(N.updateMultisampleRenderTarget(nt),N.updateRenderTargetMipmap(nt))}y.setRenderTarget(ft),y.setClearColor(T,D),At!==void 0&&(V.viewport=At),y.toneMapping=gt}function ls(M,I,k){let V=I.isScene===!0?I.overrideMaterial:null;for(let F=0,nt=M.length;F<nt;F++){let ct=M[F],ft=ct.object,gt=ct.geometry,At=V===null?ct.material:V,Mt=ct.group;ft.layers.test(k.layers)&&lr(ft,I,k,gt,At,Mt)}}function lr(M,I,k,V,F,nt){M.onBeforeRender(y,I,k,V,F,nt),M.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),F.onBeforeRender(y,I,k,V,M,nt),F.transparent===!0&&F.side===Pe&&F.forceSinglePass===!1?(F.side=rn,F.needsUpdate=!0,y.renderBufferDirect(k,I,V,F,M,nt),F.side=Ii,F.needsUpdate=!0,y.renderBufferDirect(k,I,V,F,M,nt),F.side=Pe):y.renderBufferDirect(k,I,V,F,M,nt),M.onAfterRender(y,I,k,V,F,nt)}function hr(M,I,k){I.isScene!==!0&&(I=se);let V=Bt.get(M),F=m.state.lights,nt=m.state.shadowsArray,ct=F.state.version,ft=Nt.getParameters(M,F.state,nt,I,k),gt=Nt.getProgramCacheKey(ft),At=V.programs;V.environment=M.isMeshStandardMaterial?I.environment:null,V.fog=I.fog,V.envMap=(M.isMeshStandardMaterial?j:w).get(M.envMap||V.environment),V.envMapRotation=V.environment!==null&&M.envMap===null?I.environmentRotation:M.envMapRotation,At===void 0&&(M.addEventListener("dispose",zt),At=new Map,V.programs=At);let Mt=At.get(gt);if(Mt!==void 0){if(V.currentProgram===Mt&&V.lightsStateVersion===ct)return O(M,ft),Mt}else ft.uniforms=Nt.getUniforms(M),M.onBeforeCompile(ft,y),Mt=Nt.acquireProgram(ft,gt),At.set(gt,Mt),V.uniforms=ft.uniforms;let dt=V.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(dt.clippingPlanes=xt.uniform),O(M,ft),V.needsLights=Q(M),V.lightsStateVersion=ct,V.needsLights&&(dt.ambientLightColor.value=F.state.ambient,dt.lightProbe.value=F.state.probe,dt.directionalLights.value=F.state.directional,dt.directionalLightShadows.value=F.state.directionalShadow,dt.spotLights.value=F.state.spot,dt.spotLightShadows.value=F.state.spotShadow,dt.rectAreaLights.value=F.state.rectArea,dt.ltc_1.value=F.state.rectAreaLTC1,dt.ltc_2.value=F.state.rectAreaLTC2,dt.pointLights.value=F.state.point,dt.pointLightShadows.value=F.state.pointShadow,dt.hemisphereLights.value=F.state.hemi,dt.directionalShadowMap.value=F.state.directionalShadowMap,dt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,dt.spotShadowMap.value=F.state.spotShadowMap,dt.spotLightMatrix.value=F.state.spotLightMatrix,dt.spotLightMap.value=F.state.spotLightMap,dt.pointShadowMap.value=F.state.pointShadowMap,dt.pointShadowMatrix.value=F.state.pointShadowMatrix),V.currentProgram=Mt,V.uniformsList=null,Mt}function C(M){if(M.uniformsList===null){let I=M.currentProgram.getUniforms();M.uniformsList=Is.seqWithValue(I.seq,M.uniforms)}return M.uniformsList}function O(M,I){let k=Bt.get(M);k.outputColorSpace=I.outputColorSpace,k.batching=I.batching,k.batchingColor=I.batchingColor,k.instancing=I.instancing,k.instancingColor=I.instancingColor,k.instancingMorph=I.instancingMorph,k.skinning=I.skinning,k.morphTargets=I.morphTargets,k.morphNormals=I.morphNormals,k.morphColors=I.morphColors,k.morphTargetsCount=I.morphTargetsCount,k.numClippingPlanes=I.numClippingPlanes,k.numIntersection=I.numClipIntersection,k.vertexAlphas=I.vertexAlphas,k.vertexTangents=I.vertexTangents,k.toneMapping=I.toneMapping}function G(M,I,k,V,F){I.isScene!==!0&&(I=se),N.resetTextureUnits();let nt=I.fog,ct=V.isMeshStandardMaterial?I.environment:null,ft=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Gs,gt=(V.isMeshStandardMaterial?j:w).get(V.envMap||ct),At=V.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Mt=!!k.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),dt=!!k.morphAttributes.position,qt=!!k.morphAttributes.normal,Jt=!!k.morphAttributes.color,he=Pi;V.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(he=y.toneMapping);let Gt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Zt=Gt!==void 0?Gt.length:0,Dt=Bt.get(V),wn=m.state.lights;if(lt===!0&&(St===!0||M!==E)){let gn=M===E&&V.id===S;xt.setState(V,M,gn)}let ve=!1;V.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==wn.state.version||Dt.outputColorSpace!==ft||F.isBatchedMesh&&Dt.batching===!1||!F.isBatchedMesh&&Dt.batching===!0||F.isBatchedMesh&&Dt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Dt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Dt.instancing===!1||!F.isInstancedMesh&&Dt.instancing===!0||F.isSkinnedMesh&&Dt.skinning===!1||!F.isSkinnedMesh&&Dt.skinning===!0||F.isInstancedMesh&&Dt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Dt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Dt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Dt.instancingMorph===!1&&F.morphTexture!==null||Dt.envMap!==gt||V.fog===!0&&Dt.fog!==nt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==xt.numPlanes||Dt.numIntersection!==xt.numIntersection)||Dt.vertexAlphas!==At||Dt.vertexTangents!==Mt||Dt.morphTargets!==dt||Dt.morphNormals!==qt||Dt.morphColors!==Jt||Dt.toneMapping!==he||Dt.morphTargetsCount!==Zt)&&(ve=!0):(ve=!0,Dt.__version=V.version);let Tn=Dt.currentProgram;ve===!0&&(Tn=hr(V,I,F));let hs=!1,un=!1,ur=!1,we=Tn.getUniforms(),qn=Dt.uniforms;if(It.useProgram(Tn.program)&&(hs=!0,un=!0,ur=!0),V.id!==S&&(S=V.id,un=!0),hs||E!==M){It.buffers.depth.getReversed()?(yt.copy(M.projectionMatrix),od(yt),ad(yt),we.setValue(q,"projectionMatrix",yt)):we.setValue(q,"projectionMatrix",M.projectionMatrix),we.setValue(q,"viewMatrix",M.matrixWorldInverse);let yi=we.map.cameraPosition;yi!==void 0&&yi.setValue(q,Vt.setFromMatrixPosition(M.matrixWorld)),Wt.logarithmicDepthBuffer&&we.setValue(q,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&we.setValue(q,"isOrthographic",M.isOrthographicCamera===!0),E!==M&&(E=M,un=!0,ur=!0)}if(F.isSkinnedMesh){we.setOptional(q,F,"bindMatrix"),we.setOptional(q,F,"bindMatrixInverse");let gn=F.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),we.setValue(q,"boneTexture",gn.boneTexture,N))}F.isBatchedMesh&&(we.setOptional(q,F,"batchingTexture"),we.setValue(q,"batchingTexture",F._matricesTexture,N),we.setOptional(q,F,"batchingIdTexture"),we.setValue(q,"batchingIdTexture",F._indirectTexture,N),we.setOptional(q,F,"batchingColorTexture"),F._colorsTexture!==null&&we.setValue(q,"batchingColorTexture",F._colorsTexture,N));let fr=k.morphAttributes;if((fr.position!==void 0||fr.normal!==void 0||fr.color!==void 0)&&Yt.update(F,k,Tn),(un||Dt.receiveShadow!==F.receiveShadow)&&(Dt.receiveShadow=F.receiveShadow,we.setValue(q,"receiveShadow",F.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(qn.envMap.value=gt,qn.flipEnvMap.value=gt.isCubeTexture&&gt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&I.environment!==null&&(qn.envMapIntensity.value=I.environmentIntensity),un&&(we.setValue(q,"toneMappingExposure",y.toneMappingExposure),Dt.needsLights&&it(qn,ur),nt&&V.fog===!0&&Et.refreshFogUniforms(qn,nt),Et.refreshMaterialUniforms(qn,V,H,B,m.state.transmissionRenderTarget[M.id]),Is.upload(q,C(Dt),qn,N)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Is.upload(q,C(Dt),qn,N),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&we.setValue(q,"center",F.center),we.setValue(q,"modelViewMatrix",F.modelViewMatrix),we.setValue(q,"normalMatrix",F.normalMatrix),we.setValue(q,"modelMatrix",F.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let gn=V.uniformsGroups;for(let yi=0,Mi=gn.length;yi<Mi;yi++){let Th=gn[yi];Y.update(Th,Tn),Y.bind(Th,Tn)}}return Tn}function it(M,I){M.ambientLightColor.needsUpdate=I,M.lightProbe.needsUpdate=I,M.directionalLights.needsUpdate=I,M.directionalLightShadows.needsUpdate=I,M.pointLights.needsUpdate=I,M.pointLightShadows.needsUpdate=I,M.spotLights.needsUpdate=I,M.spotLightShadows.needsUpdate=I,M.rectAreaLights.needsUpdate=I,M.hemisphereLights.needsUpdate=I}function Q(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(M,I,k){Bt.get(M.texture).__webglTexture=I,Bt.get(M.depthTexture).__webglTexture=k;let V=Bt.get(M);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=k===void 0,V.__autoAllocateDepthBuffer||$t.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,I){let k=Bt.get(M);k.__webglFramebuffer=I,k.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(M,I=0,k=0){L=M,R=I,P=k;let V=!0,F=null,nt=!1,ct=!1;if(M){let gt=Bt.get(M);if(gt.__useDefaultFramebuffer!==void 0)It.bindFramebuffer(q.FRAMEBUFFER,null),V=!1;else if(gt.__webglFramebuffer===void 0)N.setupRenderTarget(M);else if(gt.__hasExternalTextures)N.rebindTextures(M,Bt.get(M.texture).__webglTexture,Bt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let dt=M.depthTexture;if(gt.__boundDepthTexture!==dt){if(dt!==null&&Bt.has(dt)&&(M.width!==dt.image.width||M.height!==dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(M)}}let At=M.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(ct=!0);let Mt=Bt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Mt[I])?F=Mt[I][k]:F=Mt[I],nt=!0):M.samples>0&&N.useMultisampledRTT(M)===!1?F=Bt.get(M).__webglMultisampledFramebuffer:Array.isArray(Mt)?F=Mt[k]:F=Mt,A.copy(M.viewport),Z.copy(M.scissor),b=M.scissorTest}else A.copy(X).multiplyScalar(H).floor(),Z.copy(rt).multiplyScalar(H).floor(),b=vt;if(It.bindFramebuffer(q.FRAMEBUFFER,F)&&V&&It.drawBuffers(M,F),It.viewport(A),It.scissor(Z),It.setScissorTest(b),nt){let gt=Bt.get(M.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+I,gt.__webglTexture,k)}else if(ct){let gt=Bt.get(M.texture),At=I||0;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,gt.__webglTexture,k||0,At)}S=-1},this.readRenderTargetPixels=function(M,I,k,V,F,nt,ct){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ft=Bt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ct!==void 0&&(ft=ft[ct]),ft){It.bindFramebuffer(q.FRAMEBUFFER,ft);try{let gt=M.texture,At=gt.format,Mt=gt.type;if(!Wt.textureFormatReadable(At)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Wt.textureTypeReadable(Mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=M.width-V&&k>=0&&k<=M.height-F&&q.readPixels(I,k,V,F,ot.convert(At),ot.convert(Mt),nt)}finally{let gt=L!==null?Bt.get(L).__webglFramebuffer:null;It.bindFramebuffer(q.FRAMEBUFFER,gt)}}},this.readRenderTargetPixelsAsync=async function(M,I,k,V,F,nt,ct){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ft=Bt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ct!==void 0&&(ft=ft[ct]),ft){let gt=M.texture,At=gt.format,Mt=gt.type;if(!Wt.textureFormatReadable(At))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Wt.textureTypeReadable(Mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=M.width-V&&k>=0&&k<=M.height-F){It.bindFramebuffer(q.FRAMEBUFFER,ft);let dt=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,dt),q.bufferData(q.PIXEL_PACK_BUFFER,nt.byteLength,q.STREAM_READ),q.readPixels(I,k,V,F,ot.convert(At),ot.convert(Mt),0);let qt=L!==null?Bt.get(L).__webglFramebuffer:null;It.bindFramebuffer(q.FRAMEBUFFER,qt);let Jt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await rd(q,Jt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,dt),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,nt),q.deleteBuffer(dt),q.deleteSync(Jt),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,I=null,k=0){M.isTexture!==!0&&(br("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,M=arguments[1]);let V=Math.pow(2,-k),F=Math.floor(M.image.width*V),nt=Math.floor(M.image.height*V),ct=I!==null?I.x:0,ft=I!==null?I.y:0;N.setTexture2D(M,0),q.copyTexSubImage2D(q.TEXTURE_2D,k,0,0,ct,ft,F,nt),It.unbindTexture()},this.copyTextureToTexture=function(M,I,k=null,V=null,F=0){M.isTexture!==!0&&(br("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,M=arguments[1],I=arguments[2],F=arguments[3]||0,k=null);let nt,ct,ft,gt,At,Mt,dt,qt,Jt,he=M.isCompressedTexture?M.mipmaps[F]:M.image;k!==null?(nt=k.max.x-k.min.x,ct=k.max.y-k.min.y,ft=k.isBox3?k.max.z-k.min.z:1,gt=k.min.x,At=k.min.y,Mt=k.isBox3?k.min.z:0):(nt=he.width,ct=he.height,ft=he.depth||1,gt=0,At=0,Mt=0),V!==null?(dt=V.x,qt=V.y,Jt=V.z):(dt=0,qt=0,Jt=0);let Gt=ot.convert(I.format),Zt=ot.convert(I.type),Dt;I.isData3DTexture?(N.setTexture3D(I,0),Dt=q.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(N.setTexture2DArray(I,0),Dt=q.TEXTURE_2D_ARRAY):(N.setTexture2D(I,0),Dt=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,I.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,I.unpackAlignment);let wn=q.getParameter(q.UNPACK_ROW_LENGTH),ve=q.getParameter(q.UNPACK_IMAGE_HEIGHT),Tn=q.getParameter(q.UNPACK_SKIP_PIXELS),hs=q.getParameter(q.UNPACK_SKIP_ROWS),un=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,he.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,he.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,gt),q.pixelStorei(q.UNPACK_SKIP_ROWS,At),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Mt);let ur=M.isDataArrayTexture||M.isData3DTexture,we=I.isDataArrayTexture||I.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){let qn=Bt.get(M),fr=Bt.get(I),gn=Bt.get(qn.__renderTarget),yi=Bt.get(fr.__renderTarget);It.bindFramebuffer(q.READ_FRAMEBUFFER,gn.__webglFramebuffer),It.bindFramebuffer(q.DRAW_FRAMEBUFFER,yi.__webglFramebuffer);for(let Mi=0;Mi<ft;Mi++)ur&&q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Bt.get(M).__webglTexture,F,Mt+Mi),M.isDepthTexture?(we&&q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Bt.get(I).__webglTexture,F,Jt+Mi),q.blitFramebuffer(gt,At,nt,ct,dt,qt,nt,ct,q.DEPTH_BUFFER_BIT,q.NEAREST)):we?q.copyTexSubImage3D(Dt,F,dt,qt,Jt+Mi,gt,At,nt,ct):q.copyTexSubImage2D(Dt,F,dt,qt,Jt+Mi,gt,At,nt,ct);It.bindFramebuffer(q.READ_FRAMEBUFFER,null),It.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else we?M.isDataTexture||M.isData3DTexture?q.texSubImage3D(Dt,F,dt,qt,Jt,nt,ct,ft,Gt,Zt,he.data):I.isCompressedArrayTexture?q.compressedTexSubImage3D(Dt,F,dt,qt,Jt,nt,ct,ft,Gt,he.data):q.texSubImage3D(Dt,F,dt,qt,Jt,nt,ct,ft,Gt,Zt,he):M.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,F,dt,qt,nt,ct,Gt,Zt,he.data):M.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,F,dt,qt,he.width,he.height,Gt,he.data):q.texSubImage2D(q.TEXTURE_2D,F,dt,qt,nt,ct,Gt,Zt,he);q.pixelStorei(q.UNPACK_ROW_LENGTH,wn),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,ve),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Tn),q.pixelStorei(q.UNPACK_SKIP_ROWS,hs),q.pixelStorei(q.UNPACK_SKIP_IMAGES,un),F===0&&I.generateMipmaps&&q.generateMipmap(Dt),It.unbindTexture()},this.copyTextureToTexture3D=function(M,I,k=null,V=null,F=0){return M.isTexture!==!0&&(br("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,V=arguments[1]||null,M=arguments[2],I=arguments[3],F=arguments[4]||0),br('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,I,k,V,F)},this.initRenderTarget=function(M){Bt.get(M).__webglFramebuffer===void 0&&N.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?N.setTextureCube(M,0):M.isData3DTexture?N.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?N.setTexture2DArray(M,0):N.setTexture2D(M,0),It.unbindTexture()},this.resetState=function(){R=0,P=0,L=null,It.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var an=class extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ve,this.environmentIntensity=1,this.environmentRotation=new Ve,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Rr=class extends Un{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}};var vl=class extends on{constructor(t=null,e=1,n=1,s,r,o,a,l,c=pn,h=pn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ns=class extends Ye{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ws=new bt,Tu=new bt,To=[],Au=new Ln,eg=new bt,vr=new mt,_r=new Dn,yn=class extends mt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ns(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,eg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ws),Au.copy(t.boundingBox).applyMatrix4(ws),this.boundingBox.union(Au)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ws),_r.copy(t.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(_r)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(vr.geometry=this.geometry,vr.material=this.material,vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_r.copy(this.boundingSphere),_r.applyMatrix4(n),t.ray.intersectsSphere(_r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ws),Tu.multiplyMatrices(n,ws),vr.matrixWorld=Tu,vr.raycast(t,To);for(let o=0,a=To.length;o<a;o++){let l=To[o];l.instanceId=r,l.object=this,e.push(l)}To.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ns(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new vl(new Float32Array(s*this.count),s,this.count,Vl,$n));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Cr=class extends Un{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ta=new W,ea=new W,Ru=new bt,yr=new Tr,Ao=new Dn,pc=new W,Cu=new W,_l=class extends Ne{constructor(t=new ge,e=new Cr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ta.fromBufferAttribute(e,s-1),ea.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ta.distanceTo(ea);t.setAttribute("lineDistance",new Ht(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(s),Ao.radius+=r,t.ray.intersectsSphere(Ao)===!1)return;Ru.copy(s).invert(),yr.copy(t.ray).applyMatrix4(Ru);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=p,x=d-1;g<x;g+=c){let m=h.getX(g),v=h.getX(g+1),_=Ro(this,t,yr,l,m,v);_&&e.push(_)}if(this.isLineLoop){let g=h.getX(d-1),x=h.getX(p),m=Ro(this,t,yr,l,g,x);m&&e.push(m)}}else{let p=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let g=p,x=d-1;g<x;g+=c){let m=Ro(this,t,yr,l,g,g+1);m&&e.push(m)}if(this.isLineLoop){let g=Ro(this,t,yr,l,d-1,p);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ro(i,t,e,n,s,r){let o=i.geometry.attributes.position;if(ta.fromBufferAttribute(o,s),ea.fromBufferAttribute(o,r),e.distanceSqToSegment(ta,ea,pc,Cu)>n)return;pc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(pc);if(!(l<t.near||l>t.far))return{distance:l,point:Cu.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Pu=new W,Iu=new W,na=class extends _l{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Pu.fromBufferAttribute(e,s),Iu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Pu.distanceTo(Iu);t.setAttribute("lineDistance",new Ht(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Os=class extends Un{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Lu=new bt,yl=new Tr,Co=new Dn,Po=new W,Pr=class extends Ne{constructor(t=new ge,e=new Os){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(s),Co.radius+=r,t.ray.intersectsSphere(Co)===!1)return;Lu.copy(s).invert(),yl.copy(t.ray).applyMatrix4(Lu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let d=f,g=p;d<g;d++){let x=c.getX(d);Po.fromBufferAttribute(u,x),Du(Po,x,l,s,t,e,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let d=f,g=p;d<g;d++)Po.fromBufferAttribute(u,d),Du(Po,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Du(i,t,e,n,s,r,o){let a=yl.distanceSqToPoint(i);if(a<e){let l=new W;yl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Se=class extends on{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ia=class i extends ge{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new W,h=new ie;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let p=n+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ht(o,3)),this.setAttribute("normal",new Ht(a,3)),this.setAttribute("uv",new Ht(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Le=class i extends ge{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],d=0,g=[],x=n/2,m=0;v(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ht(u,3)),this.setAttribute("normal",new Ht(f,3)),this.setAttribute("uv",new Ht(p,2));function v(){let y=new W,U=new W,R=0,P=(e-t)/n;for(let L=0;L<=r;L++){let S=[],E=L/r,A=E*(e-t)+t;for(let Z=0;Z<=s;Z++){let b=Z/s,T=b*l+a,D=Math.sin(T),z=Math.cos(T);U.x=A*D,U.y=-E*n+x,U.z=A*z,u.push(U.x,U.y,U.z),y.set(D,P,z).normalize(),f.push(y.x,y.y,y.z),p.push(b,1-E),S.push(d++)}g.push(S)}for(let L=0;L<s;L++)for(let S=0;S<r;S++){let E=g[S][L],A=g[S+1][L],Z=g[S+1][L+1],b=g[S][L+1];(t>0||S!==0)&&(h.push(E,A,b),R+=3),(e>0||S!==r-1)&&(h.push(A,Z,b),R+=3)}c.addGroup(m,R,0),m+=R}function _(y){let U=d,R=new ie,P=new W,L=0,S=y===!0?t:e,E=y===!0?1:-1;for(let Z=1;Z<=s;Z++)u.push(0,x*E,0),f.push(0,E,0),p.push(.5,.5),d++;let A=d;for(let Z=0;Z<=s;Z++){let T=Z/s*l+a,D=Math.cos(T),z=Math.sin(T);P.x=S*z,P.y=x*E,P.z=S*D,u.push(P.x,P.y,P.z),f.push(0,E,0),R.x=D*.5+.5,R.y=z*.5*E+.5,p.push(R.x,R.y),d++}for(let Z=0;Z<s;Z++){let b=U+Z,T=A+Z;y===!0?h.push(T,T+1,b):h.push(T+1,T,b),L+=3}c.addGroup(m,L,y===!0?1:2),m+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ng={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=o0(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,p;if(n&&(r=ag(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let d=e;d<s;d+=e)u=i[d],f=i[d+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return Ir(r,o,e,a,l,p,0),o}};function o0(i,t,e,n,s){let r,o;if(s===vg(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Uu(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Uu(r,i[r],i[r+1],o);return o&&ha(o,o.next)&&(Dr(o),o=o.next),o}function is(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ha(e,e.next)||Ie(e.prev,e,e.next)===0)){if(Dr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ir(i,t,e,n,s,r,o){if(!i)return;!o&&r&&fg(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?sg(i,n,s,r):ig(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Dr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=rg(is(i),t,e),Ir(i,t,e,n,s,r,2)):o===2&&og(i,t,e,n,s,r):Ir(is(i),t,e,n,s,r,1);break}}}function ig(i){let t=i.prev,e=i,n=i.next;if(Ie(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,p=a>l?a>c?a:c:l>c?l:c,d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=f&&d.y>=u&&d.y<=p&&As(s,a,r,l,o,c,d.x,d.y)&&Ie(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function sg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ie(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,p=a<l?a<c?a:c:l<c?l:c,d=h<u?h<f?h:f:u<f?u:f,g=a>l?a>c?a:c:l>c?l:c,x=h>u?h>f?h:f:u>f?u:f,m=Ml(p,d,t,e,n),v=Ml(g,x,t,e,n),_=i.prevZ,y=i.nextZ;for(;_&&_.z>=m&&y&&y.z<=v;){if(_.x>=p&&_.x<=g&&_.y>=d&&_.y<=x&&_!==s&&_!==o&&As(a,h,l,u,c,f,_.x,_.y)&&Ie(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=p&&y.x<=g&&y.y>=d&&y.y<=x&&y!==s&&y!==o&&As(a,h,l,u,c,f,y.x,y.y)&&Ie(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=m;){if(_.x>=p&&_.x<=g&&_.y>=d&&_.y<=x&&_!==s&&_!==o&&As(a,h,l,u,c,f,_.x,_.y)&&Ie(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=v;){if(y.x>=p&&y.x<=g&&y.y>=d&&y.y<=x&&y!==s&&y!==o&&As(a,h,l,u,c,f,y.x,y.y)&&Ie(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function rg(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!ha(s,r)&&a0(s,n,n.next,r)&&Lr(s,r)&&Lr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Dr(n),Dr(n.next),n=i=r),n=n.next}while(n!==i);return is(n)}function og(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&mg(o,a)){let l=c0(o,a);o=is(o,o.next),l=is(l,l.next),Ir(o,t,e,n,s,r,0),Ir(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function ag(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=o0(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(pg(c));for(s.sort(cg),r=0;r<s.length;r++)e=lg(s[r],e);return e}function cg(i,t){return i.x-t.x}function lg(i,t){let e=hg(i,t);if(!e)return t;let n=c0(e,i);return is(n,n.next),is(e,e.next)}function hg(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&As(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Lr(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&ug(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function ug(i,t){return Ie(i.prev,i,t.prev)<0&&Ie(t.next,i,i.next)<0}function fg(i,t,e,n){let s=i;do s.z===0&&(s.z=Ml(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,dg(s)}function dg(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function Ml(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function pg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function As(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function mg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!xg(i,t)&&(Lr(i,t)&&Lr(t,i)&&gg(i,t)&&(Ie(i.prev,i,t.prev)||Ie(i,t.prev,t))||ha(i,t)&&Ie(i.prev,i,i.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ha(i,t){return i.x===t.x&&i.y===t.y}function a0(i,t,e,n){let s=Lo(Ie(i,t,e)),r=Lo(Ie(i,t,n)),o=Lo(Ie(e,n,i)),a=Lo(Ie(e,n,t));return!!(s!==r&&o!==a||s===0&&Io(i,e,t)||r===0&&Io(i,n,t)||o===0&&Io(e,i,n)||a===0&&Io(e,t,n))}function Io(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Lo(i){return i>0?1:i<0?-1:0}function xg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&a0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Lr(i,t){return Ie(i.prev,i,i.next)<0?Ie(i,t,i.next)>=0&&Ie(i,i.prev,t)>=0:Ie(i,t,i.prev)<0||Ie(i,i.next,t)<0}function gg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function c0(i,t){let e=new bl(i.i,i.x,i.y),n=new bl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Uu(i,t,e,n){let s=new bl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Dr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function bl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function vg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ur=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];zu(t),Nu(n,t);let o=t.length;e.forEach(zu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Nu(n,e[l]);let a=ng.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function zu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Nu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var zn=class i extends ge{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new W,f=new W,p=[],d=[],g=[],x=[];for(let m=0;m<=n;m++){let v=[],_=m/n,y=0;m===0&&o===0?y=.5/e:m===n&&l===Math.PI&&(y=-.5/e);for(let U=0;U<=e;U++){let R=U/e;u.x=-t*Math.cos(s+R*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+R*r)*Math.sin(o+_*a),d.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),x.push(R+y,1-_),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let _=h[m][v+1],y=h[m][v],U=h[m+1][v],R=h[m+1][v+1];(m!==0||o>0)&&p.push(_,y,R),(m!==n-1||l<Math.PI)&&p.push(y,U,R)}this.setIndex(p),this.setAttribute("position",new Ht(d,3)),this.setAttribute("normal",new Ht(g,3)),this.setAttribute("uv",new Ht(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Bs=class i extends ge{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new W,u=new W,f=new W;for(let p=0;p<=n;p++)for(let d=0;d<=s;d++){let g=d/s*r,x=p/n*Math.PI*2;u.x=(t+e*Math.cos(x))*Math.cos(g),u.y=(t+e*Math.cos(x))*Math.sin(g),u.z=e*Math.sin(x),a.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(d/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let d=1;d<=s;d++){let g=(s+1)*p+d-1,x=(s+1)*(p-1)+d-1,m=(s+1)*(p-1)+d,v=(s+1)*p+d;o.push(g,x,v),o.push(x,m,v)}this.setIndex(o),this.setAttribute("position",new Ht(a,3)),this.setAttribute("normal",new Ht(l,3)),this.setAttribute("uv",new Ht(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ae=class extends Un{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ql,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ue=class extends Un{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ql,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.combine=Fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Do(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function _g(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Hs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},El=class extends Hs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ph,endingEnd:Ph}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ih:r=t,a=2*e-n;break;case Lh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ih:o=t,l=2*n-e;break;case Lh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(n-e)/(s-e),g=d*d,x=g*d,m=-f*x+2*f*g-f*d,v=(1+f)*x+(-1.5-2*f)*g+(-.5+f)*d+1,_=(-1-p)*x+(1.5+p)*g+.5*d,y=p*x-p*g;for(let U=0;U!==a;++U)r[U]=m*o[h+U]+v*o[c+U]+_*o[l+U]+y*o[u+U];return r}},Sl=class extends Hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},wl=class extends Hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Nn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Do(e,this.TimeBufferType),this.values=Do(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Do(t.times,Array),values:Do(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new El(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Bo:e=this.InterpolantFactoryMethodDiscrete;break;case el:e=this.InterpolantFactoryMethodLinear;break;case Oa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bo;case this.InterpolantFactoryMethodLinear:return el;case this.InterpolantFactoryMethodSmooth:return Oa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&_g(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Oa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,p=u+n;for(let d=0;d!==n;++d){let g=e[u+d];if(g!==e[f+d]||g!==e[p+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=el;var ss=class extends Nn{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Bo;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends Nn{};Tl.prototype.ValueTypeName="color";var Al=class extends Nn{};Al.prototype.ValueTypeName="number";var Rl=class extends Hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ke.slerpFlat(r,0,o,c-a,o,c,l);return r}},sa=class extends Nn{InterpolantFactoryMethodLinear(t){return new Rl(this.times,this.values,this.getValueSize(),t)}};sa.prototype.ValueTypeName="quaternion";sa.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Nn{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Bo;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends Nn{};Cl.prototype.ValueTypeName="vector";var Pl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],d=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null}}},yg=new Pl,Il=class{constructor(t){this.manager=t!==void 0?t:yg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Il.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vs=class extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Di=class extends Vs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},mc=new bt,Fu=new W,ku=new W,zr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ar,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Fu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fu),ku.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ku),e.updateMatrixWorld(),mc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(mc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ll=class extends zr{constructor(){super(new qe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Vo*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},ra=class extends Vs{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ll}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Ou=new bt,Mr=new W,xc=new W,Dl=class extends zr{constructor(){super(new qe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ie(4,2),this._viewportCount=6,this._viewports=[new ye(2,1,1,1),new ye(0,1,1,1),new ye(3,1,1,1),new ye(1,1,1,1),new ye(3,0,1,1),new ye(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Mr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Mr),xc.copy(n.position),xc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(xc),n.updateMatrixWorld(),s.makeTranslation(-Mr.x,-Mr.y,-Mr.z),Ou.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ou)}},Nr=class extends Vs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Dl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ul=class extends zr{constructor(){super(new ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ui=class extends Vs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new Ul}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var oa=class extends ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Zl="\\[\\]\\.:\\/",Mg=new RegExp("["+Zl+"]","g"),$l="[^"+Zl+"]",bg="[^"+Zl.replace("\\.","")+"]",Eg=/((?:WC+[\/:])*)/.source.replace("WC",$l),Sg=/(WCOD+)?/.source.replace("WCOD",bg),wg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$l),Tg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$l),Ag=new RegExp("^"+Eg+Sg+wg+Tg+"$"),Rg=["material","materials","bones","map"],zl=class{constructor(t,e,n){let s=n||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Mg,"")}static parseTrackName(t){let e=Ag.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Rg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=zl;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var O2=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Nl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Nl);var zi=new Ut,Ft=class{constructor(){this.p=[],this.n=[],this.c=[]}tri(t,e,n,s,r){if(!r){let o=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],a=[n[0]-t[0],n[1]-t[1],n[2]-t[2]];r=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];let l=Math.hypot(...r)||1;r=[r[0]/l,r[1]/l,r[2]/l]}zi.set(s);for(let o of[t,e,n])this.p.push(o[0],o[1],o[2]),this.n.push(r[0],r[1],r[2]),this.c.push(zi.r,zi.g,zi.b)}quad(t,e,n,s,r){this.tri(t,e,n,r),this.tri(t,n,s,r)}geo(t,e,n){let s=t.index?t.toNonIndexed():t;n&&(s=(s===t?t.clone():s).applyMatrix4(n));let r=s.attributes.position,o=s.attributes.normal;zi.set(e);for(let a=0;a<r.count;a++)this.p.push(r.getX(a),r.getY(a),r.getZ(a)),this.n.push(o.getX(a),o.getY(a),o.getZ(a)),this.c.push(zi.r,zi.g,zi.b);return this}box(t,e,n,s,r,o,a,l=0,c=0){return this.geo(new Te(s,r,o),a,new bt().makeRotationFromEuler(new Ve(c,l,0,"YXZ")).setPosition(t,e,n))}rod(t,e,n,s,r=6){let o=new W(...t),a=new W(...e),l=a.clone().sub(o),c=l.length();return this.geo(new Le(n,n,c,r),s,new bt().compose(o.add(a).multiplyScalar(.5),new ke().setFromUnitVectors(new W(0,1,0),l.normalize()),new W(1,1,1)))}get empty(){return!this.p.length}build(){let t=new ge;return t.setAttribute("position",new Ht(this.p,3)),t.setAttribute("normal",new Ht(this.n,3)),t.setAttribute("color",new Ht(this.c,3)),t}};var kr=12456729,ui=14869213,fa=8226701,Or=5857380,Xs=2040356,Kl=9147030,ua=3882818,qs=7612962,Cg=4936020,l0={mass:89600,power:4e6,force:21e4,vmax:160,brake:95e3,len:16.74,bogie:4.15,wheel:.625,floor:1.66,electric:!0},Pg=new ae({color:9416878,transparent:!0,opacity:.24,roughness:.04,metalness:.35,depthWrite:!1}),cn=i=>i<=1.51?7.75:i<=1.8?7.75+(i-1.51)/.29*.25:i<=2.62?8:i<=3.9?8-(i-2.62)/1.28*.92:7.08-(i-3.9)/.13*1.08,Jl=i=>i<=3.5?1.47:1.47-(i-3.5)/.5*.33;function Ig(){let i=new ne,t=new Ft,e=new Ft,n=new Ft,s=(b,T,D,z=[0,2.3,0])=>{let[B,H,J]=T,$=[H[0]-B[0],H[1]-B[1],H[2]-B[2]],X=[J[0]-B[0],J[1]-B[1],J[2]-B[2]],rt=[$[1]*X[2]-$[2]*X[1],$[2]*X[0]-$[0]*X[2],$[0]*X[1]-$[1]*X[0]];rt[0]*(B[0]-z[0])+rt[1]*(B[1]-z[1])+rt[2]*(B[2]-z[2]*0)<0&&(T=[...T].reverse()),T.length===3?b.tri(...T,D):b.quad(...T,D)},r=b=>5.98-Math.max(0,b-1.73)*.24,o=b=>b<1.21?Or:b<1.73?ui:b<3.5?kr:Kl,a=b=>b<1.21?Or:b<2.48?ui:b>=3.42&&b<3.5?kr:fa,l=b=>b<1.21?Or:b<1.73?kr:b<2.48?ui:fa,c=[.93,1.21,1.51,1.73,1.8,2.48,2.62,2.67,2.74,3.42,3.45,3.5,3.72,3.9,4.03],h=10134946,u=b=>Math.min(1.14,Jl(b)-.27-.045),f=[6.35,6.89],p=1513754,d=b=>{let T=[0,2.3,0],[D,z,B]=b,H=[0,1,2].map(X=>z[X]-D[X]),J=[0,1,2].map(X=>B[X]-D[X]),$=[H[1]*J[2]-H[2]*J[1],H[2]*J[0]-H[0]*J[2],H[0]*J[1]-H[1]*J[0]];t.quad(...$[0]*D[0]+$[1]*(D[1]-T[1])+$[2]*D[2]>0?[...b].reverse():b,h)},g=(b,T,D)=>{s(t,b,T),D&&d(b)};for(let b=1;b<c.length;b++)for(let T of[-1,1]){let D=c[b-1],z=c[b],B=Jl(D),H=Jl(Math.min(4,z)),J=r(D),$=r(z);s(t,[[T*B,D,-J],[T*B,D,J],[T*H,z,$],[T*H,z,-$]],o(D));for(let X of[-1,1]){s(t,[[T*B,D,X*J],[T*B,D,X*6],[T*H,z,X*6],[T*H,z,X*$]],a(D));let rt=cn(D),vt=cn(z),K=Ot=>Ot-.11,lt=B-.27,St=H-.27,yt=Math.max(6,rt-.2),kt=Math.max(6,vt-.2),Vt=D>=2.67&&z<=3.45,Pt=D>=1.73,se=(Ot,Kt,q,ce)=>[T*(Kt-.11*(ce-6)/Math.max(.01,q-6)),Ot,X*ce];for(let[Ot,Kt]of Vt?[[[6,6],[f[0],f[0]]],[[f[1],f[1]],[yt,kt]]]:[[[6,6],[yt,kt]]])g([se(D,B,yt,Ot[0]),se(D,B,yt,Kt[0]),se(z,H,kt,Kt[1]),se(z,H,kt,Ot[1])],D>=1.21&&D<1.73?ui:a(D),Pt);if(g([[T*K(B),D,X*yt],[T*lt,D,X*rt],[T*St,z,X*vt],[T*K(H),z,X*kt]],l(D),Pt),Pt&&d([[T*B,D,X*5.25],[T*B,D,X*6],[T*H,z,X*6],[T*H,z,X*5.25]]),D>=2.74&&z<=3.72){let Ot=u(D),Kt=u(z),q=(ce,$t,Wt,It,xe)=>{let Bt=[[T*ce[0],D+Wt*.58,X*(rt+Wt*.81)],[T*ce[1],D+Wt*.58,X*(rt+Wt*.81)],[T*$t[1],z+Wt*.58,X*(vt+Wt*.81)],[T*$t[0],z+Wt*.58,X*(vt+Wt*.81)]];return s(It,Bt,xe,[0,2,0]),Bt};d(q([Ot,lt],[Kt,St],0,t,l(D))),d(q([0,.05],[0,.05],0,t,p)),q([Ot-.045,Ot+.012],[Kt-.045,Kt+.012],.012,t,p),q([.04,.09],[.04,.09],.012,t,p),q([.08,Ot-.04],[.08,Kt-.04],.006,n,16777215)}else T>0&&g([[-lt,D,X*rt],[lt,D,X*rt],[St,z,X*vt],[-St,z,X*vt]],l(D),Pt)}}t.box(0,4.02,0,2.3,.03,12.1,Kl),t.quad([-1.47,.93,-7.6],[1.47,.93,-7.6],[1.47,.93,7.6],[-1.47,.93,7.6],Xs);for(let b of[-1,1]){let T=(D,z,B,H,J,$,X,rt=0)=>t.box(-b*D,z,b*B,H,J,$,X,0,rt*b);t.box(0,1.64,b*6.5,2.86,.05,2.6,5918790).box(0,3.96,b*6.1,2.6,.04,1.75,13224902).box(0,2.8,b*5.24,2.9,2.35,.05,10003361),T(.95,2.6,5.28,.72,1.9,.03,7172720),T(-.35,3,5.28,.5,.35,.02,15328466),T(.36,2.03,7.42,1.86,.7,.72,1935032),T(.36,2.43,7.32,1.9,.06,.78,8079927),T(.36,2.6,7.7,1.9,.38,.05,2500906,.6),T(-.95,2.02,7.5,.72,.74,.6,10857125);for(let D of[.207,.682])T(D,2.52,7.3,.03,.16,.03,2303527),T(D,2.62,7.3,.11,.045,.045,D>.5?14180378:2303527);T(1.05,2.54,7.42,.14,.18,.14,9278098),T(.45,2.47,7.22,.36,.015,.2,15657952);for(let[D,z]of[[.62,6.3],[-.75,6]])T(D,1.86,z,.1,.36,.1,5593434),T(D,2.08,z,.48,.12,.46,2902627),T(D,2.48,z-.27,.46,.66,.1,2902627,.14),T(D,2.86,z-.33,.28,.14,.08,2902627);for(let D of[-.56,.56])T(D,3.8,6.96,.78,.16,.015,2898484,-.75)}for(let b of[-1,1])s(t,[[b*1.46,.95,-2.5],[b*1.46,.95,2.5],[b*1.46,.62,1.35],[b*1.46,.62,-1.35]],Or),t.box(b*1.2,.62,0,.5,.04,2.7,Xs),t.box(b*1.473,1.21,0,.03,.03,13.2,3817282);for(let b of[-1,1])for(let T=1.79;T<3.46;T+=.093)t.box(b*1.473,T,0,.022,.026,2*r(T)-.08,kr);for(let b of[-1,1])t.box(b*1.475,3.5,0,.05,.045,13,7304568);let x=(b,T,D,z,B,H,J)=>{t.box(b*1.487,D+B/2,T,.035,H,z+H,J).box(b*1.487,D-B/2,T,.035,H,z+H,J).box(b*1.487,D,T-z/2,.035,B,H,J).box(b*1.487,D,T+z/2,.035,B,H,J)};for(let b of[-1,1]){e.box(-1.488,2.94,b*.97,.03,.42,.84,2898753),x(-1,b*.97,2.94,.86,.44,.035,2369578),t.box(-1.482,2.94,b*4.37,.025,.5,.9,5857638);for(let T=0;T<17;T++)t.box(-1.5,2.94,b*4.37-.42+T*.0525,.022,.47,.024,10990265);x(-1,b*4.37,2.94,.92,.52,.035,9410975);for(let T of[1.45,4])e.box(1.488,3,b*T,.03,.5,1.14,2898753),x(1,b*T,3,1.16,.52,.04,2369578);for(let T of[-1,1]){t.box(T*1.487,2.13,b*4.2,.02,.58,1.46,11014166),x(T,b*4.2,2.13,1.46,.58,.018,10293269);for(let D of[-.6,.6])t.rod([T*1.49,2.38,b*4.2+D],[T*1.505,2.38,b*4.2+D],.022,8129809,8);if(b<0)for(let D=0;D<7;D++)t.box(T*1.503,1.94+D*.055,-3.75,.015,.02,.24,8129809)}}for(let b of[-1,1]){t.box(b*1.49,1.245,.05,.035,.42,1.62,ui),x(b,.05,1.245,1.64,.44,.025,3817282);for(let T of[-.6,.7])t.box(b*1.512,1.11,T,.02,.05,.12,9410975)}{let D=[1.5,3.47],z=[1.27,4.42],B=J=>[D[0]+(z[0]-D[0])*J,D[1]+(z[1]-D[1])*J],H=10726318;for(let J of[-1,1]){let $=(X,rt,vt=0)=>{let K=B(X);return[J*(K[0]+vt),K[1],rt*(2.2+-.16000000000000014*X)/2.2]};s(t,[$(0,-2.2),$(0,2.2),$(1,2.2),$(1,-2.2)],1382426,[0,3.9,0]);for(let[X,rt]of[[0,.2],[.88,1]])s(t,[$(X,-2.2,.025),$(X,2.2,.025),$(rt,2.2,.025),$(rt,-2.2,.025)],H,[0,3.9,0]);for(let X=0;X<=4;X++){let rt=-2.2+X*2.2/2*.985+.02;s(t,[$(.18,rt-.05,.03),$(.18,rt+.05,.03),$(.9,rt+.05,.03),$(.9,rt-.05,.03)],H,[0,3.9,0])}for(let X=0;X<9;X++){let rt=B(.24+X*.075);t.box(J*(rt[0]-.005),rt[1],0,.05,.016,2*2.04,5988965,0,0)}}for(let J of[-1,1])s(t,[[-D[0],D[1],J*2.2],[D[0],D[1],J*2.2],[z[0],z[1],J*2.04],[-z[0],z[1],J*2.04]],H,[0,3.9,0]);t.box(0,z[1]+.015,0,2*z[0]+.1,.04,2*2.04+.1,H);for(let J=-3;J<=3;J++)t.box(0,z[1]+.045,J*.6,2.3,.03,.05,8291977)}for(let b of[-1,1])for(let T of[-1,1]){let D=T*6.62,z=b*1.442;t.box(z,2.17,D,.05,1,.7,ui).box(z,3.49,D,.05,.08,.7,ui);for(let B of[-.31,.31])t.box(z,3.06,D+B,.05,.78,.08,ui);x(b,D,2.6,.72,1.88,.02,5593434);for(let B of[2.68,3.44])t.box(z+b*.01,B,D,.05,.035,.57,p);for(let B of[-.268,.268])t.box(z+b*.01,3.06,D+B,.05,.79,.035,p);n.box(z,3.06,D,.008,.76,.53,16777215),t.box(z+b*.044,3.41,D,.01,.025,.54,10133667);for(let B of[-.44,.44]){t.rod([b*1.53,1.62,D+B],[b*1.53,3.12,D+B],.017,14672608);for(let H of[1.62,3.12])t.rod([b*1.53,H,D+B],[b*1.44,H,D+B],.013,14672608,5)}t.box(z+b*.045,1.98,D+.22,.03,.03,.12,10133667);for(let B of[1.3,1.55])t.box(b*1.462,B,D,.04,.13,.42,1316375).box(b*1.475,B-.055,D,.05,.025,.42,14266911);for(let[B,H]of[[1.04,0],[.78,.02],[.5,.04]])t.box(b*(1.4+H),B,D,.2,.03,.44,2435371).box(b*(1.5+H),B,D,.012,.045,.44,14266911);for(let B of[-.23,.23])t.box(b*1.44,.76,D+B,.03,.56,.03,2435371);t.rod([b*1.1,.62,T*7.14],[b*1.42,.62,T*7.14],.21,5988708,18).rod([b*1.42,.62,T*7.14],[b*1.45,.62,T*7.14],.15,8028548,16).rod([b*1.36,.45,T*7.14],[b*1.2,.2,T*6.95],.03,2435371,7)}for(let b of[-1,1]){let T=(z,B,H)=>{let J=2.62+1.28*B;return[z,J+H*.58,b*(cn(J)+H*.81)]},D=(z,B,H,J,$,X,rt)=>s(z,[T(B,J,X),T(H,J,X),T(H,$,X),T(B,$,X)],rt,[0,2,0]);for(let z of[-1,1]){D(t,z*.05,z*1.13,.085,.122,.012,p),D(t,z*.05,z*(u(3.72)+.01),.832,.868,.012,p);let B=T(z*.75,.05,.05),H=T(z*.35,.55,.05);t.rod(B,H,.012,Xs),t.rod(T(z*.2,.2,.045),T(z*.48,.78,.045),.012,Xs),t.rod([z*1.12,2.5,b*8.03],[z*.35,2.5,b*8.05],.015,14672608,7)}t.box(0,3.86,b*7.36,.52,.22,.44,10198943),t.box(0,3.99,b*7.2,.5,.05,.6,fa);for(let z of[-1,1]){t.box(z*.86,1.7,b*7.93,.52,.24,.12,13225162);for(let B of[-.12,.12])t.rod([z*.86+B,1.7,b*7.97],[z*.86+B,1.7,b*8.005],.1,4869712,16)}t.box(0,1.7,b*7.93,.92,.19,.08,8129809);for(let z of[-.45,.45])t.box(z,2.42,b*8.01,.06,.1,.05,Xs);t.box(0,1.08,b*7.72,2.76,.34,.14,4936021);for(let z of[-1,1])t.rod([z*.875,1.05,b*7.75],[z*.875,1.05,b*8.28],.11,ua,14),t.box(z*.875,1.05,b*8.33,.64,.36,.05,2829872),t.box(z*.875,1.05,b*8.362,.58,.3,.012,5593435);t.box(0,1.05,b*7.95,.09,.2,.42,ua),t.rod([0,1,b*8.14],[0,.58,b*8.08],.035,ua);for(let z of[-.42,.42,-.58,.58])t.rod([z,1,b*7.8],[z*1.05,.68,b*8],.03,Xs,6),t.box(z,.98,b*7.82,.07,.07,.1,Math.abs(z)>.5?14200862:12854813);for(let z of[-1,1])t.box(z*.72,.42,b*7.86,1.3,.44,.04,Cg,-z*b*.12,b*.22),t.box(z*.72,.215,b*7.92,1.32,.05,.05,2830129,-z*b*.12);for(let z of[-.5,-.3])t.rod([z,4.14,b*6.1],[z,4.17,b*6.5],.045,12830664,10)}let m=5909020,v=(b,T,D,z,B=.055)=>{t.rod([b,D,T],[b,z,T],B*.55,m,8);for(let H=D+.04;H<z-.02;H+=.06)t.rod([b,H,T],[b,H+.025,T],B,m,10);t.rod([b,z,T],[b,z+.03,T],B*.5,10133667,8)};for(let b of[-1,1]){for(let T of[2.5,2.85,3.2,5.35,5.75])v(.62,b*T,4.03,4.36);for(let T of[2.5,3.2])v(-.62,b*T,4.03,4.32);t.rod([.62,4.4,b*2.5],[.62,4.4,b*5.75],.018,12088115).rod([.62,4.4,b*2.5],[.62,4.6,b*2.1],.018,12088115).rod([-.62,4.36,b*2.5],[-.62,4.36,b*3.2],.018,12088115).rod([-.62,4.36,b*3.2],[.62,4.4,b*3.2],.018,12088115),t.box(0,4.09,b*6.25,1.5,.12,.34,10133667);for(let T=0;T<8;T++)t.box(-.65+T*.185,4.17,b*6.25,.05,.05,.36,7304568);t.box(.95,4.06,b*3.6,.3,.06,2.4,8291977);for(let T=0;T<9;T++)t.box(.95,4.1,b*(2.5+T*.27),.3,.02,.03,6251623)}for(let b of[-1.9,0,1.9])v(.62,b,4.44,4.58,.045);t.rod([.62,4.62,-2.1],[.62,4.62,2.1],.018,12088115),t.box(-.6,4.16,-3.1,.6,.22,.6,9146515).box(-.6,4.16,3.1,.6,.22,.6,9146515);let _=(b,T)=>{let D=b*4.4,z=b*5.86,B=b*4.1,H=T?4.98:4.52,J=T?5.5:4.62;for(let $ of[-.5,.5])for(let X of[3.75,5.3])t.rod([$,4.02,b*X],[$,4.3,b*X],.055,5909020,8);t.box(0,4.33,b*4.52,1.12,.05,1.7,qs),t.rod([0,4.38,D],[0,H,z],.05,qs,8),t.rod([-.3,4.38,D],[-.08,H,z],.02,qs).rod([-.14,H,z],[-.44,J-.08,B],.024,qs).rod([.14,H,z],[.44,J-.08,B],.024,qs);for(let $ of[-.25,.25])t.rod([$,4.42,b*4.7],[$,4.42,b*5.3],.05,4869712,8);for(let $ of[-.17,.17]){t.box(0,J-.03,B+$,1.3,.045,.05,3027251);for(let X of[-1,1])t.rod([X*.64,J-.03,B+$],[X*.9,J-.22,B+$],.02,3027251)}};_(-1,!1),_(1,!0),t.box(0,.5,0,1.5,.36,1.9,3093301);for(let b of[-1,1])t.box(b*.98,.72,0,.6,.4,2.8,ua);let y=new mt(t.build(),new ae({vertexColors:!0,roughness:.42,metalness:.08})),U=new mt(e.build(),new ae({vertexColors:!0,roughness:.06,metalness:.55}));y.castShadow=y.receiveShadow=!0,i.add(y,U);let R=new mt(n.build(),Pg);R.renderOrder=4,i.add(R);let P=[],L=(b,T,D,z,B,H,J,$)=>{let X=document.createElement("canvas");X.width=512,X.height=Math.round(512*D/T);let rt=X.getContext("2d");rt.fillStyle="#ffffff",rt.textAlign="center",rt.textBaseline="middle";let vt=X.height*.95;do rt.font=`700 ${vt}px Arial, sans-serif`,vt-=3;while(rt.measureText(b).width>500);rt.fillText(b,256,X.height*.54);let K=new Se(X);K.colorSpace=de,K.anisotropy=8;let lt=new mt(new Me(T,D),new ae({map:K,transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2}));lt.position.set(z,B,H),lt.rotation.y=J,i.add(lt),P.push([lt,$])};for(let b of[-1,1]){let T=document.createElement("canvas");T.width=4096,T.height=84;let D=T.getContext("2d"),z=X=>(b<0?X+6:6-X)/12*4096,B=(X,rt,vt,K,lt=600)=>{D.font=`${lt} ${K}px Arial, sans-serif`,D.fillText(X,z(rt),vt)};D.fillStyle="#ffffff",D.strokeStyle="#ffffff",D.lineWidth=3,D.textAlign="center",D.textBaseline="middle";let H=b<0?1:-1;B("SK-ZSSK 91 56 6 350 001-4",H*-2.55,42,58,700),B("89,6 t",H*-4.55,26,24),B("16,74 m",H*-4.55,58,24),D.strokeRect(z(H*-5.25)-76,14,152,56),B("350",H*-5.25,43,36,700),B("8,3 m",H*1.35,24,24),B("160 km/h",H*2.2,42,30,700),B("3 kV =   25 kV 50 Hz",H*3.5,42,26),B("Brzda D 104 t \xB7 P 84 t",H*5,42,24);for(let X of[-3.95,4.25])D.beginPath(),D.moveTo(z(X)-14,20),D.lineTo(z(X)+14,20),D.lineTo(z(X),44),D.fill();let J=new Se(T);J.colorSpace=de,J.anisotropy=8;let $=new mt(new Me(12,.246),new ae({map:J,transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2}));$.position.set(b*1.476,1.075,0),$.rotation.y=b*Math.PI/2,i.add($),P.push([$,"ram"]),L("1",.12,.17,b*1.476,1.62,-7.2+.05,b*Math.PI/2,"pas"),L("2",.12,.17,b*1.476,1.62,7.15,b*Math.PI/2,"pas")}for(let b of[-1,1])L("350 001-4",.84,.17,0,1.7,b*7.975,b>0?0:Math.PI,"hlavna");let S=[-1,1].map(b=>{let T=new Ft,D=new Ft;for(let J of[-1,1])T.rod([J*.74,1.7,b*8.004],[J*.74,1.7,b*8.016],.085,16774876,16).rod([J*.98,1.7,b*8.004],[J*.98,1.7,b*8.016],.085,16774876,16),D.rod([J*.98,1.7,b*8.004],[J*.98,1.7,b*8.016],.085,16722458,16);T.box(0,3.86,b*7.585,.42,.14,.01,16774876);let z=new be({vertexColors:!0}),B=new mt(T.build(),z),H=new mt(D.build(),z);return i.add(B,H),{white:B,red:H}}),E=[-1,1].map(()=>{let b=new ne,T=new Ft,D=4869970;for(let $ of[-1,1]){T.box($*1.05,.78,0,.16,.24,4.3,D).box($*1.05,.56,0,.2,.3,1.1,D);for(let X of[-1.6,1.6]){T.box($*1.08,.625,X,.26,.34,.44,3356474).rod([$*1.18,.625,X],[$*1.24,.625,X],.13,10396580,14);for(let rt of[-.4,.4])for(let vt=0;vt<4;vt++)T.rod([$*1.12,.66+vt*.075,X+rt],[$*1.12,.7+vt*.075,X+rt],.085,vt%2?8225670:5988451,10)}for(let X of[-.22,.22])for(let rt=0;rt<6;rt++)T.rod([$*1.16,.32+rt*.09,X],[$*1.16,.37+rt*.09,X],.13,rt%2?9080978:6712430,12);T.box($*1.12,.27,0,.32,.06,.8,D);for(let X of[-1,1]){T.rod([$*1.24,.98,X*.62],[$*1.24,.42,X*.5],.032,2830129,9).rod([$*1.24,.72,X*.565],[$*1.24,.4,X*.497],.045,8028548,10),T.rod([$*1.22,.93,X*1.15],[$*1.22,.93,X*.78],.09,3817282,12).rod([$*1.22,.93,X*1.15],[$*1.18,.72,X*1.28],.025,10396580,6),T.box($*1.1,.78,X*2.2,.2,.36,.22,3356731).rod([$*1.06,.62,X*2.22],[$*.86,.12,X*2.32],.022,2040356,6),T.box($*.86,.6,X*2.27,.1,.26,.08,5917244);let rt=null;for(let vt=0;vt<=7;vt++){let K=vt/7,lt=[$*1.27,.98-Math.sin(K*3.14)*.3,X*(.95+K*.95)];rt&&T.rod(rt,lt,.016,1382168,5),rt=lt}}T.box($*1.2,.8,0,.05,.1,.34,14211798)}T.box(0,.72,0,2,.3,.8,2830129).box(0,.62,-.95,1.1,.6,.7,3356730).box(0,.62,.95,1.1,.6,.7,3356730);let z=new mt(T.build(),new ae({vertexColors:!0,roughness:.75,metalness:.2}));z.castShadow=!0,b.add(z);let B=new Ft;for(let $ of[-1,1]){B.rod([$*.69,0,0],[$*.82,0,0],.625,9275779,36).rod([$*.675,0,0],[$*.69,0,0],.655,10132896,36).rod([$*.82,0,0],[$*.826,0,0],.61,13619661,36).rod([$*.826,0,0],[$*.83,0,0],.545,4933444,32).rod([$*.83,0,0],[$*.842,0,0],.4,6775389,28).rod([$*.842,0,0],[$*.846,0,0],.3,5591116,24).rod([$*.842,0,0],[$*.88,0,0],.16,8025455,16);for(let X=0;X<8;X++){let rt=X/8*6.283;B.rod([$*.842,Math.cos(rt)*.35,Math.sin(rt)*.35],[$*.856,Math.cos(rt)*.35,Math.sin(rt)*.35],.024,10130830,6)}}B.rod([-.7,0,0],[.7,0,0],.1,4867393,10);let H=B.build(),J=new ae({vertexColors:!0,roughness:.5,metalness:.45});return b.userData.wheels=[-1.6,1.6].map($=>{let X=new mt(H,J);return X.position.set(0,.625,$),X.castShadow=!0,b.add(X),X}),b}),A=new ne,Z=[-1,1].map(b=>{let T=new ra(16773328,0,420,.24,.6,1.1);return T.position.set(0,2.2,b*8.2),T.target.position.set(0,.2,b*60),A.add(T,T.target),T});return{body:i,head:A,bogies:E,lamps:S,spots:Z,napisy:P}}function Lg(){let i=new an,t=new ne;i.add(t);let e=10003361,n=8358793,s=10792362,r=10857125,o=1935032,a=2500906,l=8079927,c=1316118,h=5918790,u=l0.floor,f=new ae({vertexColors:!0,roughness:.78,metalness:.03}),p=[],d=new ne,g=(C,O,G,it,Q,M,I,k,V=.07)=>{let F=[G,it];I.forEach(nt=>F.push(nt[0],nt[1])),F.sort((nt,ct)=>nt-ct);for(let nt=1;nt<F.length;nt++){let ct=F[nt-1],ft=F[nt];if(ft-ct<.005)continue;let gt=(ct+ft)/2,At=I.find(Mt=>gt>Mt[0]&&gt<Mt[1]);At?(C.box(O,(Q+At[2])/2,gt,V,At[2]-Q,ft-ct,k),C.box(O,(At[3]+M)/2,gt,V,M-At[3],ft-ct,k)):C.box(O,(Q+M)/2,gt,V,M-Q,ft-ct,k)}},x=new ne,m=new Ft,v=-5.25,_=null,y=(C,O,G,it,Q)=>{let M=new W(...C),I=new W(...O),k=I.distanceTo(M),V=new bt().lookAt(M,I,new W(1,0,0)).setPosition(M.clone().add(I).multiplyScalar(.5));m.geo(new Te(it,G,k),Q,V)},U=C=>-cn(C)+.05;y([0,2.64,U(2.64)],[0,3.84,U(3.84)],.09,.07,r);let R=[],P=(C,O,G)=>{let it=[0,1,2].map(I=>O[1][I]-O[0][I]),Q=[0,1,2].map(I=>O[2][I]-O[0][I]),M=[it[1]*Q[2]-it[2]*Q[1],it[2]*Q[0]-it[0]*Q[2],it[0]*Q[1]-it[1]*Q[0]];C.quad(...M[0]*-O[0][0]+M[2]*(-6-O[0][2])<0?[...O].reverse():O,G)},L=-7.05,S=(C,O)=>{let G=-cn(O);return[[C*1.03,O,G+.02],[C*1.05,O,G+.075],[C*1.17,O,G+.085],[C*1.35,O,Math.min(L-.02,G+.27)],[C*1.362,O,L]]};for(let C of[-1,1]){let O=[2.5,2.62,3,3.3,3.54,3.9];for(let it=1;it<O.length;it++){let Q=S(C,O[it-1]),M=S(C,O[it]);for(let I=0;I<3;I++)P(m,[Q[I],Q[I+1],M[I+1],M[I]],I?I===1?r:10528675:c);R.push([C,Q[3],Q[4],M[4],M[3]])}let G=(it,Q,M)=>[C*M,it,-cn(it)+Q];for(let it of[1.075,1.155])y(G(2.7,.09,it),G(3.86,.09,it),.018,.022,9410193);for(let it=0;it<6;it++){let Q=2.85+it*.19;m.rod(G(Q,.08,1.115),G(Q,.096,1.115),.009,8225663,8)}y([C*.05,2.7,-cn(2.7)+.045],[C*1.06,2.7,-cn(2.7)+.045],.05,.05,c),y([C*.05,3.85,-cn(3.85)+.045],[C*1.06,3.85,-cn(3.85)+.045],.05,.05,c)}m.box(0,3.93,-6.98,2.5,.16,.3,r).box(0,2.52,-7.93,2.6,.24,.14,r).box(0,2.05,-7.9,2.6,.8,.1,r),m.box(0,3.95,-6.1,2.7,.06,1.8,13224902).box(0,u-.04,-6.55,2.85,.08,2.7,h);for(let C=0;C<9;C++)m.box(.62,u+.012,-7.35+C*.09,.9,.02,.05,7163700);for(let C of[-1,1]){let O=[-6.93,-6.31,2.66,3.46],G=C*1.352,it=[O];g(m,C*1.4,-7.3,v,u,2.6,[],n),g(m,C*1.4,L,v,2.6,3.95,[O],e),g(m,C*1.32,-7.9,-7.28,u,2.62,[],n),g(m,G,-7,-6.24,u+.05,3.72,it,s,.035);for(let Q of[-7.03,-6.21])m.box(C*1.35,2.74,Q,.05,2.14,.05,7172720);m.box(C*1.35,3.79,-6.62,.05,.05,.86,7172720);for(let Q of[O[0],O[1]])m.box(C*1.345,3.06,Q,.075,.835,.035,c);for(let Q of[O[2],O[3]])m.box(C*1.345,Q,-6.62,.075,.035,.655,c);m.box(C*1.352,3.425,-6.62,.02,.03,.59,12172731).box(C*1.33,3.425,-6.62,.035,.022,.14,14211280),m.box(G,2.62,-6.62,.09,.05,.7,5593434).box(C*1.32,2.27,-6.36,.03,.16,.06,5593434).rod([C*1.3,2.28,-6.36],[C*1.3,2.28,-6.52],.014,14211280,8),m.box(G-C*.02,1.95,-6.62,.012,.3,.56,7172720);for(let Q of[-7.12,-6.1])m.rod([C*1.3,2.1,Q],[C*1.3,3.3,Q],.016,14736587,8).rod([C*1.3,2.1,Q],[C*1.38,2.1,Q],.012,14736587,6).rod([C*1.3,3.3,Q],[C*1.38,3.3,Q],.012,14736587,6);m.geo(new Te(.8,.2,.015),2898484,new bt().makeRotationX(.75).setPosition(C*.56,3.79,-6.98)).rod([C*.2,3.87,-6.92],[C*.92,3.87,-6.92],.01,10462115,6)}m.box(0,3.905,-6.2,.7,.04,.2,15330276);let E=2.42,A=E+.03,Z=13225423,b=15001314;m.box(.36,2.03,-7.42,1.86,.7,.72,o).box(-.2,1.9,-7.2,.06,.5,.5,1735336).box(.36,1.86,-7.05,.9,.34,.02,1184532),m.box(.36,E,-7.32,1.9,.06,.78,l).rod([-.58,E-.005,-6.925],[1.3,E-.005,-6.925],.04,6568490,12).box(-.95,2,-7.5,.72,.74,.6,r).box(-.95,2.39,-7.5,.76,.03,.64,l);let T=-.95,D=2.6,z=-7.7;m.geo(new Te(1.9,.4,.05),a,new bt().makeRotationX(T+.35).setPosition(.36,D,z)),m.geo(new Te(1.9,.02,.17),c,new bt().makeRotationX(-.42).setPosition(.36,2.728,-7.885));let B=(C,O,G,it,Q,M,I=18)=>m.rod([C,A+G,O],[C,A+it,O],Q,M,I),H=(C,O)=>B(C,O,0,.004,.009,Z,10),J=(C,O,G)=>{B(C,O,0,.0018,G,b,26),B(C,O,0,.0026,G-.004,1513754,26)},$=(C,O,G,it=1,Q=!1)=>{J(C,O,.052*it),B(C,O,.002,.026,.032*it,921360),Q&&(B(C,O,.026,.034,.029*it,2106149),B(C,O,.034,.038,.024*it,11449268)),m.box(C,A+.036,O,.019*it,.034,.068*it,Q?14080472:723981,G).box(C+Math.sin(G)*-.022*it,A+.054,O-Math.cos(G)*.022*it,.004,.002,.02*it,15921902,G)},X=[],rt={},vt=(C,O,G,it,Q)=>X.push({id:C,p:[O,G,it],r:Q}),K=(C,O,G,it=.045)=>vt(C,O,A+.025,G,it),lt=(C,O,G,it,Q)=>{J(O,G,.052*it);for(let V=0;V<5;V++){let F=-1.1+V*.55;m.box(O+Math.sin(F)*.045*it,A+.003,G-Math.cos(F)*.045*it,.002,.002,.006,b,-F)}let M=new Ft,I=(V,F,nt,ct)=>M.rod([0,V,0],[0,F,0],nt*it,ct,20);Q?(I(.002,.03,.037,1052946),I(.03,.036,.034,2500907),M.box(0,.038,0,.017*it,.006,.062*it,14080472)):(I(.002,.012,.036,1513754),I(.012,.03,.03,723981),M.box(0,.034,0,.026*it,.03,.074*it,921360).box(0,.05,-.024*it,.004,.002,.022*it,15921902));let k=new mt(M.build(),f);return k.position.set(O,A,G),k.name=C,rt[C]=[k],K(C,O,G,.05*it),k},St=[];[["svetla",-.308],["stierace",-.219],["kabina",-.128],["kurenie",-.038]].forEach(([C,O])=>St.push(lt(C,O,-7.518,.82,!0))),[["zberac",-.414,-7.37],["kompresor",-.134,-7.366],["vlakkur",-.318,-7.215],["ventil",-.231,-7.215],["vlaksv",-.134,-7.212],["vetranie",-.042,-7.213],["sklo",.05,-7.217],["radenie",.051,-7.069]].forEach(([C,O,G])=>St.push(lt(C,O,G,.86,!1))),J(-.324,-7.356,.046),B(-.324,-7.356,0,.012,.014,Z,14),m.box(-.324,A+.013,-7.356,.003,.004,.018,1118481,.5).box(-.49,A+.004,-7.44,.085,.006,.045,14918202,.25).box(-.436,A+.004,-7.43,.03,.004,.006,Z,.3),K("kluc",-.324,-7.356,.04),m.box(.05,A+.001,-7.37,.095,.002,.085,1052946),B(.05,-7.37,0,.03,.02,11449268),B(.05,-7.37,.03,.045,.04,13904430,26),B(.05,-7.37,.045,.05,.034,14694458,26),K("hribik",.05,-7.37,.05),[["piesok","ostrek",-.395],["zrkadla","nohy",-.232],["repro","budik",-.068]].forEach(([C,O,G])=>{m.box(G,A+8e-4,-7.072,.13,.002,.088,b).box(G,A+.0014,-7.072,.125,.002,.083,1316375);for(let[Q,M]of[[C,-.032],[O,.032]]){m.box(G+M,A+.003,-7.072-.033,.04,.001,.007,12172472),B(G+M,-7.072+.008,.002,.01,.025,12172733,20),B(G+M,-7.072+.008,.01,.022,.019,10133408,20);let I=new Ft;I.rod([0,.02,0],[0,.03,0],.016,1052946,16).box(0,.036,0,.011,.018,.04,723981);let k=new mt(I.build(),f);k.position.set(G+M,A,-7.072+.008),k.name=Q,rt[Q]=[k],St.push(k),K(Q,G+M,-7.072,.03)}});for(let[C,O]of[[-.555,-7.5],[.09,-7.53],[-.555,-6.985],[.09,-6.985],[.13,-7.55],[.78,-7.55],[.78,-6.985],[.13,-6.985],[1.27,-7]])H(C,O);for(let C of[.11,.8])m.box(C,A+.001,-7.27,.004,.003,.66,9278100);for(let[C,O]of[[.207,-7.305],[.682,-7.296]]){m.geo(new Le(.088,.088,.078,30,1,!1,0,Math.PI),1711133,new bt().makeRotationZ(Math.PI/2).setPosition(C,A-.034,O));for(let G of[-.041,.041])m.geo(new Le(.0895,.0895,.004,30,1,!1,0,Math.PI),9212048,new bt().makeRotationZ(Math.PI/2).setPosition(C+G,A-.034,O));m.box(C,A+.0545,O,.012,.002,.06,329222);for(let G=0;G<9;G++){let it=-.95+G*.2375;for(let Q of[-1,1])m.box(C+Q*.024,A-.034+Math.cos(it)*.0885,O+Math.sin(it)*.0885,G%2?.01:.018,.002,.004,b,0,it)}}m.rod([.25,A+.034,-7.082],[.735,A+.034,-7.09],.0145,11897926,14);for(let[C,O,G]of[["bdel1",.238,-7.08],["bdel2",.745,-7.09]])m.box(O,A+.001,G,.085,.003,.075,10335430),B(O,G,0,.02,.024,11186354),B(O,G,.02,.048,.015,2237477),B(O,G,.045,.062,.031,789774,24),vt("bdel",O,A+.045,G,.045);for(let[C,O]of[[0,.27],[.6,.83]]){m.rod([C+.05,E+.01,-6.868],[O-.05,E+.01,-6.868],.019,7103586,14);for(let[G,it]of[[C,C+.055],[O,O-.055]])m.rod([G,E-.015,-6.92],[it,E+.01,-6.868],.02,9126696,12)}m.box(.9,A+6e-4,-7.2,.23,.0012,.5,1645340).box(.9,A+.012,-7.34,.17,.024,.13,10397084);for(let C=0;C<9;C++)m.box(.9,A+.0245,-7.385+C*.011,.14,.001,.004,3817274);{let C=document.createElement("canvas");C.width=1024,C.height=560;let O=C.getContext("2d");O.fillStyle="#eeebe0",O.fillRect(0,0,1024,560),O.fillStyle="#d3cfc2",O.fillRect(500,0,24,560),O.fillStyle="#26282a";let G=["\u017Dilina","Vr\xFAtky","Turany","Kra\u013Eovany","\u013Duboch\u0148a","Ru\u017Eomberok","Liptovsk\xE1 Tepl\xE1","Liptovsk\xFD Mikul\xE1\u0161","Kr\xE1\u013Eova Lehota","\u0160trba","\u0160tart","Poprad-Tatry"];for(let M of[24,548]){O.font="700 24px Arial",O.fillText(M<100?"\u017Dilina \u2013 Poprad-Tatry":"Poprad-Tatry \u2013 \u017Dilina",M,40),O.font="500 20px Arial";let I=G.filter(k=>k!=="\u0160tart");M>100&&I.reverse(),I.forEach((k,V)=>{let F=84+V*40;O.fillText(k,M,F),O.fillText(String(6+(V/6|0)).padStart(2,"0")+":"+String(8+V*9%50).padStart(2,"0"),M+290,F),O.fillText("140",M+385,F),O.fillStyle="#b5b1a4",O.fillRect(M,F+11,440,1.5),O.fillStyle="#26282a"})}let it=new Se(C);it.colorSpace=de,it.anisotropy=8;let Q=new mt(new Me(.35,.192),new ae({map:it,roughness:.9}));Q.rotation.x=-Math.PI/2+.12,Q.position.set(.445,A+.027,-7.225),x.add(Q),m.box(.445,A+.012,-7.225,.36,.02,.2,9144960,0,.12).box(.445,A+.012,-7.112,.38,.022,.012,11120558);for(let M=0;M<4;M++)m.rod([.445,A+.03,-7.29+M*.042],[.445,A+.042,-7.29+M*.042],.006,12173248,6)}m.box(.915,A+8e-4,-7.09,.2,.002,.066,b).box(.915,A+.0014,-7.09,.196,.002,.062,1316375).box(.952,A+8e-4,-6.99,.135,.002,.062,b).box(.952,A+.0014,-6.99,.131,.002,.058,1316375);for(let[C,O,G]of[["hukacka",.851,-7.09],["vysiel",.915,-7.09],["mapa",.979,-7.09],["pohlad",.92,-6.99],["vstat",.985,-6.99]])B(O,G,.002,.012,.024,11844026,22),B(O,G,.012,.016,.018,3817281,20),B(O,G,.016,.018,.013,C==="hukacka"?3826372:3122810,18),K(C,O,G,.03);m.geo(new Le(.05,.1,.15,20),9278098,new bt().makeTranslation(1.05,A+.075,-7.42)),B(1.05,-7.42,0,.02,.115,7764859,24),m.rod([1.05,A+.06,-7.42],[1.26,A+.03,-7.46],.022,7172722,10),B(1.17,-7.05,0,.004,.082,b,28),B(1.17,-7.05,0,.012,.079,1908769,28),B(1.17,-7.05,.01,.07,.036,1711133),B(1.17,-7.05,.07,.078,.022,3817024),m.rod([1.19,A+.06,-7.05],[1.1,A+.066,-7.03],.022,9409685,14).rod([1.1,A+.066,-7.03],[1.075,A+.068,-7.025],.024,11747370,14),vt("pbrzda",1.15,A+.05,-7.045,.085),m.box(-.8,2.425,-7.33,.2,.05,.34,1052946).box(-.8,2.475,-7.33,.06,.035,.3,1513498);for(let C of[-7.46,-7.2])m.box(-.8,2.462,C,.075,.05,.075,1513498);{let C=null;for(let O=0;O<=70;O++){let G=O/70,it=G*75,Q=[-.74+G*.12+Math.cos(it)*.012,2.44-Math.sin(G*3.14)*.05+Math.sin(it)*.012,-7.17+G*.2];C&&m.rod(C,Q,.0035,789774,4),C=Q}}m.box(-1.05,2.415,-7.38,.24,.01,.32,15723227),vt("telefon",-.8,2.47,-7.33,.13),m.geo(new Te(.34,.05,.3),c,new bt().makeRotationX(.35).setPosition(.62,u+.1,-7.3)),m.box(0,2.655,-7.9,2.3,.02,.03,11901530);let yt=m,kt=new Ft;kt.rod([.62,u,-6.3],[.62,u+.34,-6.3],.05,5593434,12).box(.62,u+.02,-6.3,.42,.04,.42,3817024).box(.62,u+.42,-6.3,.48,.12,.46,2902627).box(.62,u+.82,-6.3+.27,.46,.66,.1,2902627,0,.14).box(.62,u+1.2,-6.3+.33,.28,.14,.08,2902627);for(let C of[-1,1])m.rod([C*1,2.68,-7.94],[C*.42,2.78,-7.88],.006,c);x.add(new mt(yt.build(),f),new mt(kt.build(),f));let Vt=1.5,Pt=document.createElement("canvas");Pt.width=1536*Vt,Pt.height=324*Vt;let se=new Se(Pt);se.colorSpace=de,se.anisotropy=8;let Ot=new mt(new Me(1.88,.3966),new be({map:se,toneMapped:!1}));Ot.rotation.x=T+.35,Ot.position.set(.36,D+.0146,z+.0212),x.add(Ot);{let C=T+.35,O=Math.sin(C),G=Math.cos(C),it=new Ft,Q=(V,F,nt=0)=>{let ct=(V/1536-.5)*1.88,ft=(.5-F/324)*.3966;return[.36+ct,D+.0146+ft*G-nt*O,z+.0212+ft*O+nt*G]},M=(V,F,nt,ct,ft,gt,At=20)=>it.rod(Q(V,F,nt),Q(V,F,ct),ft,gt,At),I=(V,F,nt,ct,ft,gt)=>{let At=Q(V,F,ft/2);it.geo(new Te(nt/1536*1.88,ct/324*.3966,ft),gt,new bt().makeRotationX(C).setPosition(...At))};for(let V of[20,452]){it.rod(Q(V,26,.028),Q(V,206,.028),.008,1382426,10);for(let F of[26,206])M(V,F,0,.03,.009,789774,10)}M(96,262,0,.004,.03,3817024,26),M(96,262,.004,.026,.024,1382170,26),M(96,262,.026,.029,.018,2830129,22);for(let[V,F,nt,ct]of[[884,40,288,12],[884,272,288,12],[746,156,12,244],[1022,156,12,244]])I(V,F,nt,ct,.02,1777184);I(1066,236,40,62,.045,2106149),I(1066,214,34,12,.055,3817282);{let V=null;for(let F=0;F<=12;F++){let nt=F/12,ct=Q(1074+Math.sin(nt*3.1)*26,262+nt*46,.02+Math.sin(nt*3.14)*.03);V&&it.rod(V,ct,.0032,789774,5),V=ct}}M(1332,226,0,.003,.026,5074842,24),M(1332,226,.003,.024,.019,1842988,22),M(1458,46,0,.006,.024,11120045,24),M(1458,46,.006,.01,.019,1711133,22),M(1478,226,0,.022,.022,1118739,22);let k=(V,F,nt,ct)=>vt(V,...Q(F,nt,.01),ct*1.88/1536);k("vysiel",232,112,120),k("osvetl",96,262,34),k("bat",291,266,34),k("vzdm",361,266,34),k("trolej",546,88,58),k("prud1",670,88,58),k("trolej2",546,242,58),k("prud2",670,242,58),k("rychlo",884,156,118),k("mikro",1066,236,40),k("lzb",1066,96,42),k("valec",1196,88,58),k("vzduch",1328,78,58),k("km",1202,240,46),k("jas",1332,226,26),k("kontrola",1458,46,26),k("hvzap",1440,118,26),k("hvvyp",1498,112,26),k("voltm",1478,226,30),x.add(new mt(it.build(),f))}{let C=document.createElement("canvas");C.width=C.height=32;let O=C.getContext("2d");O.fillStyle="#fff",O.fillRect(0,0,32,32),O.fillStyle="#39403f",O.beginPath(),O.arc(16,16,5.5,0,7),O.fill();for(let Mt of[-1,1])for(let[dt,qt,Jt,he]of[[-6.05,-5.32,1.75,3.9]]){let Gt=new Se(C);Gt.wrapS=Gt.wrapT=_n,Gt.repeat.set((qt-dt)/.03,(he-Jt)/.03),Gt.colorSpace=de,Gt.anisotropy=8;let Zt=new mt(new Me(qt-dt,he-Jt),new ae({map:Gt,color:e,roughness:.7}));Zt.rotation.y=-Mt*Math.PI/2,Zt.position.set(Mt*1.362,(Jt+he)/2,(dt+qt)/2),x.add(Zt)}let G=[],it=[];for(let[Mt,...dt]of R){let qt=[dt[1][0]-dt[0][0],0,dt[1][2]-dt[0][2]],Jt=[dt[2][0]-dt[0][0],dt[2][1]-dt[0][1],0],Gt=(qt[1]*Jt[2]-qt[2]*Jt[1])*-Mt<0?[dt[0],dt[2],dt[1],dt[0],dt[3],dt[2]]:[dt[0],dt[1],dt[2],dt[0],dt[2],dt[3]];for(let Zt of Gt)G.push(...Zt),it.push(Zt[2]/.03,Zt[1]/.03)}let Q=new Se(C);Q.wrapS=Q.wrapT=_n,Q.colorSpace=de,Q.anisotropy=8;let M=new ge;M.setAttribute("position",new Ht(G,3)),M.setAttribute("uv",new Ht(it,2)),M.computeVertexNormals(),x.add(new mt(M,new ae({map:Q,color:e,roughness:.7})));let I=document.createElement("canvas");I.width=I.height=256;let k=I.getContext("2d");k.fillStyle="rgba(190,222,216,.1)",k.fillRect(0,0,256,256);for(let[Mt,dt,qt]of[[10,60,.26],[88,16,.2],[165,70,.15]]){let Jt=k.createLinearGradient(Mt,0,Mt+dt,dt*.35);Jt.addColorStop(0,"rgba(255,255,255,0)"),Jt.addColorStop(.5,`rgba(255,255,255,${qt})`),Jt.addColorStop(1,"rgba(255,255,255,0)"),k.fillStyle=Jt,k.beginPath(),k.moveTo(Mt+60,0),k.lineTo(Mt+dt+60,0),k.lineTo(Mt+dt,256),k.lineTo(Mt,256),k.fill()}let V=new Se(I);V.colorSpace=de,_=new be({map:V,transparent:!0,depthWrite:!1,side:Pe});let F=new ge,nt=[],ct=[],ft=[],gt=Mt=>{let dt=nt.length/3;Mt.forEach(qt=>nt.push(...qt)),ct.push(0,0,1,0,1,1,0,1),ft.push(dt,dt+1,dt+2,dt,dt+2,dt+3)};for(let Mt of[-1,1])gt([[Mt*.04,2.68,-cn(2.68)+.03],[Mt*1.06,2.68,-cn(2.68)+.03],[Mt*1.06,3.87,-cn(3.87)+.03],[Mt*.04,3.87,-cn(3.87)+.03]]),gt([[Mt*1.352,2.66,-6.93],[Mt*1.352,2.66,-6.31],[Mt*1.352,3.425,-6.31],[Mt*1.352,3.425,-6.93]]);F.setAttribute("position",new Ht(nt,3)),F.setAttribute("uv",new Ht(ct,2)),F.setIndex(ft);let At=new mt(F,_);At.renderOrder=5,x.add(At)}let Kt=(C,O,G,it,Q=2303527)=>{let M=new ne,I=new Ft;return it?I.rod([0,0,0],[0,G*.55,0],.011,2895664,12).rod([0,G*.5,0],[0,G,0],.0145,4145988,14).rod([-.05,G+.008,0],[.04,G+.014,0],.0235,Q,18).geo(new zn(.0235,14,10),Q,new bt().makeTranslation(-.05,G+.008,0)).geo(new zn(.0235,14,10),Q,new bt().makeTranslation(.04,G+.014,0)):I.rod([0,0,0],[0,G*.62,0],.024,8225411,14).rod([0,G*.6,0],[.1,G*.86,.03],.021,c,12).geo(new zn(.026,12,10),12858154,new bt().makeTranslation(0,G*.66,0)),M.add(new mt(I.build(),f)),M.position.set(C,E+.05,O),M.userData.len=G,M};x.add(...St),x.add(Kt(.207,-7.305,.185,!0),Kt(.682,-7.296,.185,!0,14180378),Kt(1.05,-7.42,.24,!1));let q=x.clone();q.rotation.y=Math.PI,d.add(x,q);for(let C of[x,q]){let O=C.children.length;p.push({rev:C.children[O-3],power:C.children[O-2],brake:C.children[O-1]})}for(let C in rt)rt[C].push(q.getObjectByName(C));[x,q].forEach((C,O)=>{let G=O?-1:1,it=new Ft,Q=(I,k,V,F,nt,ct,ft)=>it.box(I*G,k,V,F,nt,ct,ft),M=(I,k,V,F,nt,ct)=>it.rod([I*G,k,F],[I*G,V,F],nt,ct,12);Q(-.41,2.8,v,1.98,2.3,.07,e),Q(.96,3.76,v,.76,.4,.07,e),Q(1.36,2.8,v,.09,2.3,.07,e);for(let I of[.59,1.32])Q(I,2.6,v,.05,1.92,.12,7172720);Q(.955,3.57,v,.78,.05,.12,7172720),Q(-1,2.3,v+.1,.5,1.3,.14,11449256),Q(-.77,2.35,v+.18,.02,.14,.02,5593434);for(let I=0;I<6;I++)Q(-1,1.85+I*.05,v+.172,.34,.015,.01,7172720);M(.35,1.9,2.4,v+.13,.07,12854813),M(.35,2.4,2.47,v+.13,.025,2236962),Q(-.35,3,v+.05,.5,.35,.02,15328466),it.rod([-.1*G,3.45,v+.04],[-.1*G,3.45,v+.075],.15,3356730,24).rod([-.1*G,3.45,v+.07],[-.1*G,3.45,v+.08],.13,15921382,24),Q(-.1,3.495,v+.085,.012,.09,.006,c),Q(-.065,3.45,v+.085,.07,.012,.006,c),O||it.rod([-.75,u,-6],[-.75,u+.34,-6],.05,5593434,12).box(-.75,u+.02,-6,.42,.04,.42,3817024).box(-.75,u+.42,-6,.48,.12,.46,2902627).box(-.75,u+.82,-6+.27,.46,.66,.1,2902627,0,.14).box(-.75,u+1.2,-6+.33,.28,.14,.08,2902627),C.add(new mt(it.build(),f))});let ce=new Ft,$t=[];ce.box(.96,u-.04,0,.8,.08,10.6,5593434);for(let C=-5.1;C<5.1;C+=.2)ce.box(.96,u+.004,C,.74,.012,.03,7633274);g(ce,1.4,-5.3,5.3,u,3.5,[[-4.59,-3.41,2.73,3.27],[-2.04,-.86,2.73,3.27],[.86,2.04,2.73,3.27],[3.41,4.59,2.73,3.27]],12040882),ce.geo(new Te(.62,.05,10.6),10988196,new bt().makeRotationZ(-.95).setPosition(1.26,3.72,0)).box(-.42,u-.05,0,2,.08,10.6,4869968).box(1.38,u-.05,0,.12,.08,10.6,4869968).box(.75,3.93,0,.8,.05,10.6,10988196).box(-.4,3.95,0,1.9,.05,10.6,9277836).box(-1.4,2.8,0,.06,2.4,10.6,8027770);let Wt=9412748,It=.58;for(let C of[-1,1]){ce.rod([-.45,2.7,C*4],[.5,2.7,C*4],.72,Wt,28).rod([.5,2.7,C*4],[.56,2.7,C*4],.5,4870736,28).box(-.45,u+.18,C*4,1.9,.36,1.6,6055010).rod([It-.05,2.7,C*4],[It,2.7,C*4],.14,13222474,16);for(let O=0;O<6;O++){let G=O/6*6.283;ce.rod([.56,2.7+Math.cos(G)*.14,C*4+Math.sin(G)*.14],[.56,2.7+Math.cos(G)*.49,C*4+Math.sin(G)*.49],.03,7963006,6)}}ce.box(-.4,2.65,-2.72,1.9,1.95,.7,10725276).box(It-.02,2.7,-2.72,.03,1.6,.56,9343880).box(It+.005,2.7,-2.52,.03,.14,.03,2829871).box(It+.01,3.3,-2.72,.01,.12,.3,15911466);for(let C=0;C<4;C++)for(let O=0;O<9;O++){let G=u+.35+C*.42,it=-1.95+O*.42;ce.box(-.1,G,it,.5,.26,.22,5913124).box(.2,G+.02,it,.12,.18,.16,3093301).box(.24,G+.15,it,.05,.03,.3,12088115)}for(let C=0;C<4;C++)ce.rod([.34,u+.2+C*.42,-2.1],[.34,u+.2+C*.42,1.8],.018,12088115,6);{let C=new bt().makeRotationZ(.42).setPosition(-.3,3.72,-.1);ce.geo(new Te(1.7,.05,4.2),10133658,C)}ce.rod([-.3,2.35,2.35],[-.3,2.35,2.95],.3,4876876,18).rod([.15,u+.5,2.3],[.15,u+.5,3],.2,4876876,18).box(-.2,u+.12,2.65,1.3,.24,.8,4869712);for(let[C,O]of[[.3,2.9],[.42,3.05],[.36,3.2]])ce.rod([C,O,2.2],[C,O,5.1],.022,C>.4?12854813:10133664,8);for(let C of[3.42,3.5])ce.rod([1.33,C,-5.1],[1.33,C,5.1],.02,7370357,8);for(let C of[-4.9,-2.3,2.1,4.9])ce.box(It,2.8,C,.05,2.2,.05,6120289);let xe=new Ft;for(let C of[-3.6,0,3.6])xe.box(1,3.88,C,.12,.04,.7,16774360);d.add(new mt(ce.build(),f),new mt(xe.build(),new be({vertexColors:!0})));let Bt=document.createElement("canvas");Bt.width=Bt.height=64;let N=Bt.getContext("2d");N.strokeStyle="#6f7674",N.lineWidth=5,N.beginPath(),N.moveTo(0,0),N.lineTo(64,64),N.moveTo(64,0),N.lineTo(0,64),N.stroke();let w=new Se(Bt);w.wrapS=w.wrapT=_n,w.repeat.set(62,32),w.colorSpace=de;let j=new mt(new Me(4.4,2.2),new ae({map:w,alphaTest:.4,side:Pe,roughness:.6}));j.rotation.y=Math.PI/2,j.position.set(It,2.78,-.1),d.add(j);let ht=document.createElement("canvas");ht.width=256,ht.height=128;let ut=ht.getContext("2d");ut.fillStyle="#f2ca2a",ut.fillRect(0,0,256,128),ut.fillStyle="#151515",ut.font="700 30px Arial",ut.textAlign="center",ut.fillText("VYSOK\xC9 NAP\xC4TIE",128,54),ut.font="700 22px Arial",ut.fillText("3 000 V / 25 000 V",128,94);let at=new Se(ht);at.colorSpace=de;let Nt=new mt(new Me(.5,.25),new ae({map:at}));Nt.rotation.y=Math.PI/2,Nt.position.set(It+.012,3.05,.5),d.add(Nt);let Et=document.createElement("canvas");Et.width=512,Et.height=160;let wt=Et.getContext("2d");wt.fillStyle="#1f7a45",wt.fillRect(0,0,512,160),wt.strokeStyle="#ffffff",wt.lineWidth=8,wt.strokeRect(10,10,492,140),wt.fillStyle="#ffffff",wt.font="700 62px Arial",wt.textAlign="center",wt.textBaseline="middle",wt.fillText("DO VLAKU \u25B2",256,84);let le=new Se(Et);le.colorSpace=de;let xt=new mt(new Me(.72,.225),new be({map:le}));xt.rotation.y=Math.PI,xt.position.set(.35,3.62,6.75),d.add(xt);let Ct=xt.clone();Ct.position.set(.96,3.74,5.2),Ct.scale.setScalar(.8),d.add(Ct),t.add(d);let Xt=new Di(16777215,9406330,1.1),Yt=new Ui(16777215,1),Lt=[-6.3,-2.4,2.4,6.3].map(C=>{let O=new Nr(16769720,0,5.5,1.3);return O.position.set(Math.abs(C)>5?0:.95,3.75,C),i.add(O),O});i.add(Xt,Yt);let re=new Nr(16758888,0,1.1,1.2);i.add(re);let ot=Pt.getContext("2d"),oe=1,Y=0,Tt="",tt=(C,O,G=0)=>{let it=parseInt(C.slice(1),16),Q=it>>16,M=it>>8&255,I=it&255;return`rgb(${Math.min(255,Q*(O+G))|0},${Math.min(255,M*(O+G*.8))|0},${Math.min(255,I*(O+G*.5))|0})`},et=C=>tt(C,oe),_t=C=>tt(C,oe,Y*.62),pt=(C,O,G,it,Q,M="left",I=700)=>{ot.font=`${I} ${it}px Arial`,ot.fillStyle=Q,ot.textAlign=M,ot.fillText(C,O,G)},zt=(C,O,G,it,Q,M=6)=>{ot.fillStyle=Q,ot.beginPath(),ot.roundRect(C,O,G,it,M),ot.fill()},Qt=(C,O,G,it)=>{ot.fillStyle=it,ot.beginPath(),ot.arc(C,O,G,0,7),ot.fill()},fe=(C,O,G,it,Q,M)=>{ot.strokeStyle=M,ot.lineWidth=Q,ot.beginPath(),ot.moveTo(C,O),ot.lineTo(G,it),ot.stroke()},pe=(C,O,G)=>{if(Y<.02)return;let it=ot.createRadialGradient(C,O,G*.5,C,O,G*1.5);it.addColorStop(0,`rgba(255,190,110,${.26*Y})`),it.addColorStop(1,"rgba(255,170,90,0)"),ot.fillStyle=it,ot.fillRect(C-G*1.5,O-G*1.5,G*3,G*3)},en=(C,O,G)=>{if(Y<.02)return;let it=ot.createRadialGradient(C,O-G*.5,G*.2,C,O,G*1.35);it.addColorStop(0,"rgba(0,0,0,0)"),it.addColorStop(1,`rgba(20,8,0,${.5*Y})`),ot.fillStyle=it,ot.fillRect(C-G,O-G,G*2,G*2)},Sn=(C,O,G,it,Q,M,I)=>{pe(C+G/2,O+G/2,G*.7),zt(C-5,O-5,G+10,G+10,et("#0a0b0b"),3),zt(C,O,G,G,_t("#f1efe4"),2);let k=C+G*.46,V=O+G*.58,F=ft=>(-215+200*ft)*Math.PI/180,nt=_t("#23251f");ot.save(),ot.beginPath(),ot.rect(C,O,G,G),ot.clip(),ot.strokeStyle=_t("#4d8a55"),ot.lineWidth=2,ot.beginPath(),ot.arc(k,V,G*.46,F(.28),F(.75)),ot.stroke();for(let ft=0;ft<=20;ft++){let gt=F(ft/20),At=G*.44,Mt=ft%5?G*.39:G*.34;fe(k+Math.cos(gt)*At,V+Math.sin(gt)*At,k+Math.cos(gt)*Mt,V+Math.sin(gt)*Mt,ft%5?1.2:2.4,nt),ft%5||pt(String(Math.round(Q*ft/20*10)/10),k+Math.cos(gt)*G*.25,V+Math.sin(gt)*G*.25,10,nt,"center",600)}pt(M,k+G*.28,V+G*.28,15,nt,"center"),pt(I,C+G*.12,O+G*.92,7,nt,"left",500);let ct=F(Math.min(1.02,Math.max(0,it/Q)));fe(k-Math.cos(ct)*G*.1,V-Math.sin(ct)*G*.1,k+Math.cos(ct)*G*.42,V+Math.sin(ct)*G*.42,2.6,_t("#141514")),Qt(k,V,6.5,_t("#202220")),Qt(k,V,2.5,_t("#8a8c84")),ot.restore(),en(C+G/2,O+G/2,G/2)},ar=(C,O,G)=>{pe(C+29,O+30,34),zt(C-2,O-2,62,74,et("#8c9091"),3),zt(C,O,58,44,_t("#efede3"),2),zt(C,O+44,58,26,_t("#b9bcb9"),2);let it=V=>(-150+120*V)*Math.PI/180,Q=C+29,M=O+42,I=_t("#222222");ot.save(),ot.beginPath(),ot.rect(C,O,58,44),ot.clip();for(let V=0;V<=10;V++){let F=it(V/10);fe(Q+Math.cos(F)*31,M+Math.sin(F)*31,Q+Math.cos(F)*(V%5?26:22),M+Math.sin(F)*(V%5?26:22),V%5?1:2,I)}let k=it(G);fe(Q,M,Q+Math.cos(k)*28,M+Math.sin(k)*28,2,I),ot.restore(),Qt(Q,O+56,5,et("#111111"))},cr=(C,O,G,it,Q)=>{pe(C,O,G),Qt(C,O,G+6,et("#1b1d1e")),Qt(C,O,G+3,et("#8a8f90")),Qt(C,O,G,_t("#f0eee3"));let M=k=>(-225+270*Math.min(1,Math.max(0,k/Q)))*Math.PI/180,I=_t("#202020");for(let k=0;k<=Q*5;k++){let V=M(k/5),F=k%10?k%5?.88:.83:.76;fe(C+Math.cos(V)*G*.95,O+Math.sin(V)*G*.95,C+Math.cos(V)*G*F,O+Math.sin(V)*G*F,k%5?.9:2,I),k%10||pt(String(k/5),C+Math.cos(V)*G*.58,O+Math.sin(V)*G*.58,13,I,"center")}pt("bar",C,O+G*.62,11,I,"center"),it.forEach((k,V)=>{let F=M(k);fe(C-Math.cos(F)*G*.2,O-Math.sin(F)*G*.2,C+Math.cos(F)*G*.86,O+Math.sin(F)*G*.86,3,_t(V?"#b02818":"#111111"))}),Qt(C,O,5,I),en(C,O,G)},Xn=(C,O)=>{Qt(C,O,4.5,et("#a09a90")),fe(C-3,O-2,C+3,O+2,1.5,et("#2b2d2e"))},_i=(C,O,G,it)=>{zt(O-it/2,G-8,it,16,et("#101112"),2),ot.strokeStyle=et("#9ea3a3"),ot.lineWidth=1,ot.strokeRect(O-it/2,G-8,it,16),pt(C,O,G+1,9,_t("#e8e8e0"),"center",600)},no=(C,O,G,it,Q)=>{let M=.55+.45*oe,I=Gt=>tt(Gt,M),k=I("#dfe6ea"),V=I("#8fa3b0"),F=I("#e8c53a"),nt=I("#e8402c"),ct=Math.max(0,Q.lim||0);zt(C,O,G,it,I("#06203c"),2),ot.strokeStyle=I("#1d4468"),ot.lineWidth=1.5;for(let Gt of[44,196])fe(C+Gt,O,C+Gt,O+164,1.2,I("#1d4468"));fe(C,O+164,C+G,O+164,1.2,I("#1d4468")),fe(C,O+24,C+44,O+24,1.2,I("#1d4468"));let ft=C+120,gt=O+86,At=70,Mt=Gt=>(-234+288*Math.min(1,Math.max(0,Gt/180)))*Math.PI/180;ot.lineCap="butt",ot.lineWidth=6,ot.strokeStyle=I("#6f8391"),ot.beginPath(),ot.arc(ft,gt,At+5,Mt(0),Mt(ct)),ot.stroke(),Q.v>ct+1&&(ot.strokeStyle=Q.over?nt:I("#f08a24"),ot.lineWidth=9,ot.beginPath(),ot.arc(ft,gt,At+5,Mt(ct),Mt(Q.v)),ot.stroke());{let Gt=Mt(ct);fe(ft+Math.cos(Gt)*(At-8),gt+Math.sin(Gt)*(At-8),ft+Math.cos(Gt)*(At+9),gt+Math.sin(Gt)*(At+9),5,k)}for(let Gt=0;Gt<=180;Gt+=5){let Zt=Mt(Gt),Dt=Gt%20===0;fe(ft+Math.cos(Zt)*At,gt+Math.sin(Zt)*At,ft+Math.cos(Zt)*(At-(Dt?11:Gt%10?4:7)),gt+Math.sin(Zt)*(At-(Dt?11:Gt%10?4:7)),Dt?2.2:1,k),Dt&&pt(String(Gt),ft+Math.cos(Zt)*(At-21),gt+Math.sin(Zt)*(At-21),11,k,"center",600)}let dt=Q.over?nt:Q.v>ct+1?I("#f08a24"):k,qt=Mt(Q.v);fe(ft,gt,ft+Math.cos(qt)*36,gt+Math.sin(qt)*36,8,dt),fe(ft+Math.cos(qt)*34,gt+Math.sin(qt)*34,ft+Math.cos(qt)*(At-7),gt+Math.sin(qt)*(At-7),3,dt),Qt(ft,gt,19,dt),pt(String(Math.round(Q.v)),ft,gt+1,20,dt===k?"#06203c":"#ffffff","center");let Jt=Q.ciel>=0?Q.ciel:-1;pt(Jt>=0?Jt>=1e3?(Jt/1e3).toFixed(1).replace(".",",")+" km":Math.round(Jt/10)*10+" m":"",C+22,O+13,10,k,"center",600);for(let Gt=0;Gt<=10;Gt++)fe(C+8,O+34+Gt*12,C+(Gt%5?14:18),O+34+Gt*12,1,V);if(Jt>=0){let Gt=Math.min(1,Math.log10(1+Jt/100)/Math.log10(26));zt(C+22,O+34+120*(1-Gt),12,120*Gt,F,0)}let he=(Gt,Zt,Dt,wn)=>{zt(C+202,O+Zt,56,24,I(Dt),2),pt(Gt,C+230,O+Zt+13,11,I(wn),"center")};he("LS",8,"#153a5e","#dfe6ea"),he("MIREL",40,"#153a5e","#dfe6ea"),he(Q.dir==="VZAD"?"VZAD":"VPRED",72,"#153a5e","#8fe0ae"),he(Q.emerg?"BRZDA":Q.brake?"BRZD\xCD":"VO\u013DNO",104,Q.emerg?"#a5281d":"#153a5e","#dfe6ea"),he(Q.hv===!1?"HV VYP":"HV ZAP",136,"#153a5e",Q.hv===!1?"#f08a24":"#8fe0ae"),pt((Q.st||"").slice(0,22)+(Q.sd?"  "+Q.sd:""),C+8,O+178,12,k,"left",600),pt(Q.nl?"R\xFDchlos\u0165 "+Q.nl:Q.gr||"",C+8,O+195,11,V,"left",500),pt("350 001-4",C+8,O+211,10,V,"left",500),pt(Q.time,C+G-8,O+207,18,k,"right")};function io(C,O){let G=C.osv===void 0?2:C.osv;O=Math.round(O*20)/20,re.position.set(...C.sed===1?[-.42,2.8,7.42]:[.42,2.8,-7.42]),re.intensity=O*G*.12;let it=[C.time,C.st,Math.round(C.v*2),Math.round(C.kv*30),Math.round(C.i1/8),Math.round(C.pipe*25),Math.round(C.cyl*25),C.power>0,C.brake>0,C.emerg,C.over,C.hv,Math.floor((C.km||0)*10),C.lim,C.nl,C.sd,C.dir,C.gr,Math.round((C.ciel??-1)/10),O,G].join();if(it===Tt)return;Tt=it,oe=1-O*.86,Y=O*[0,.5,.85,1.2][G],ot.setTransform(Vt,0,0,Vt,0,0),ot.textBaseline="middle",ot.fillStyle=et("#191b1c"),ot.fillRect(0,0,1536,324);for(let M of[474,736,1114,1400])fe(M,4,M,320,4,et("#090a0a")),fe(M+3,4,M+3,320,1,et("#3a3e40"));zt(6,6,462,212,et("#0c0d0e"),6),zt(30,12,414,200,et("#2b2e30"),4),pt("KAPSCH",372,28,17,_t("#d2a63c")),zt(46,44,196,66,"#040706",3),ot.strokeStyle=et("#8d9294"),ot.lineWidth=1,ot.strokeRect(40,38,208,78),ot.save(),ot.beginPath(),ot.rect(48,46,192,62),ot.clip(),pt(C.time+"  350 001-4",56,64,19,"#37c79a","left",600),pt((C.st||"").slice(0,20),56,91,16,"#2fae88","left",600),ot.restore();let Q=(M,I,k,V,F,nt,ct)=>{zt(M,I,k,V,tt(F,oe,Y*.28),2),nt&&pt(nt,M+k/2,I+V/2+1,10,tt(ct,oe,Y*.4),"center")};ot.strokeStyle=et("#c8cccc"),ot.lineWidth=1,ot.strokeRect(42,134,212,66),ot.strokeRect(264,40,88,140),ot.strokeRect(364,40,62,140);for(let M=0;M<8;M++)Q(46+M*26,138,23,27,M<4?"#d9822f":"#3a97dc",M<4?["TM","\u25C1","ZN",""][M]:"\u263E","#f6efe0"),Q(46+M*26,169,23,27,M===0?"#a3262a":M<4?"#d9822f":"#3a97dc","","#fff");for(let M=0;M<5;M++){for(let I=0;I<3;I++)Q(268+I*28,44+M*27,24,23,"#b9b8a4",M<3?String(M*3+I+1):M===3?"*0#"[I]:"",M<3?"#0c8a5c":"#5d6054");for(let I=0;I<2;I++)Q(368+I*28,44+M*27,24,23,M===1?"#2fa572":"#b9b8a4",M===1?"EN":"","#0b3a28")}pt("OSVETLENIE PR\xCDSTROJOV",96,308,11,_t("#e8e8e0"),"center",600),ar(262,232,C.hv===!1?.42:.62),ar(332,232,.72);for(let[M,I,k,V,F,nt,ct]of[[494,36,C.kv,4,"TROLEJ. NAP\xC4TIE ~","kV","E\u017D"],[618,36,C.i1,1200,"TRAK. PR\xDAD I","A","E\u017D"],[494,190,C.kv*.98,4,"TROLEJ. NAP\xC4TIE =","kV","E\u017D"],[618,190,C.i1*.98,1200,"TRAK. PR\xDAD II","A","E\u017D"]])Sn(M,I,104,k,V,nt,ct),zt(M+2,I-24,100,15,_t("#dcc63a"),2),pt(F,M+52,I-16,9,"#17191a","center",700);no(752,46,264,220,C),zt(1030,14,74,166,et("#0a0b0c"),3),ot.strokeStyle=et("#303436"),ot.lineWidth=2,ot.strokeRect(1030,14,74,166),zt(1038,26,58,40,"#140404",2),pt(String(Math.round(C.lim||0)),1067,47,30,C.over?"#ff5a3a":"#e8331f","center"),Qt(1050,92,6,"#3f63ff"),Qt(1084,92,6,C.over?"#ffb02a":"#3a2c10"),Qt(1050,120,6,C.emerg?"#ff3a28":"#3a1210"),Qt(1084,120,6,C.hv===!1?"#3a1210":"#2fd07a"),_i("VLAKOV\xDD ZAB.",1067,152,66),pt("Rad 350",1067,300,10,et("#8d9294"),"center",500),cr(1196,88,52,[C.pipe,C.cyl],10),cr(1328,78,52,[8.6],12),_i("POTRUBIE / VALEC",1196,162,98),_i("VZDUCHOJEM",1328,152,84),zt(1156,190,92,104,et("#0d0e0f"),4),zt(1166,200,72,84,tt("#27331d",Math.max(oe,.25),Y*.5),2);{let M=tt("#a9c24a",Math.max(oe,.4),Y*.4);pt((C.km||0).toFixed(1).replace(".",","),1202,228,20,M,"center"),pt("km",1202,252,12,M,"center"),pt(C.hv===!1?"VYP":"HV",1202,272,11,M,"center")}_i("JAS",1332,262,44);for(let[M,I,k]of[[1458,82,34],[1436,152,50],[1500,146,40]])zt(M-k/2,I-6,k,12,et("#d8cf2c"),1);pt("HV ZAP",1436,153,8,et("#1a1a1a"),"center"),pt("HV VYP",1500,147,8,et("#1a1a1a"),"center");for(let[M,I]of[[1440,118],[1498,112]])Qt(M,I,20,et("#b0b4b4"));Qt(1440,118,15,C.hv===!1?et("#1f6a40"):tt("#2fc274",Math.max(oe,.45),Y*.3)),Qt(1498,112,15,C.hv===!1||C.emerg?tt("#f0444c",Math.max(oe,.8)):et("#a8303a"));for(let[M,I]of[[1430,186],[1510,184],[1428,268],[1508,262]])Qt(M,I,4,et("#c9cdcd"));for(let[M,I]of[[1506,206],[1500,244]])Qt(M,I,5,et("#d8cf2c"));for(let M of[484,728,746,1022,1106,1124,1392,1412,1526])for(let I of[8,316])Xn(M,I);for(let M of[14,460])Xn(M,228);se.needsUpdate=!0}let ls=[[-1.2,1.2,-6.72,-5.4],[.74,1.16,-5.6,-4.9],[.74,1.2,-5,5],[.74,1.16,4.9,5.6],[-1.2,1.2,5.4,6.72]],lr=[{x:.62,z:-6.42,yaw:0},{x:-.62,z:6.42,yaw:Math.PI}];return{scene:i,sklo:_,znaky:[xt,Ct],panel:io,levers:p,prvky:X,gomb:rt,hemi:Xt,sun:Yt,lamp:Lt,seats:lr,can:(C,O)=>ls.some(G=>C>=G[0]&&C<=G[1]&&O>=G[2]&&O<=G[3])&&!lr.some(G=>Math.hypot(C-G.x,O-(G.z+Math.sign(-G.z)*.12))<.36)&&!(Math.hypot(C+.75,O+6.05)<.4),eyeSit:3.08,eyeStand:u+1.68,standAt:[{x:.02,z:-6.3},{x:-.02,z:6.3}]}}var Dg=[{id:"hlavna",nazov:"Skri\u0148a",diely:[kr,11014166,10293269,8129809]},{id:"pas",nazov:"P\xE1s a dvere",diely:[ui]},{id:"kabina",nazov:"Kab\xEDny",diely:[fa]},{id:"ram",nazov:"R\xE1m",diely:[Or,4936021]},{id:"strecha",nazov:"Strecha",diely:[Kl,10726318]},{id:"podvozok",nazov:"Podvozky",diely:[4869970]},{id:"doplnky",nazov:"Zbera\u010De",diely:[qs]}],h0={id:"350",nazov:"Rad 350 \u201EGorila\u201C",popis:"Elektrick\xFD ru\u0161e\u0148, 4 000 kW, 160 km/h",spec:l0,farby:Dg,exterier:Ig,interier:Lg};var Br=[h0];var Mn={len:24.5,bogie:8.6,wheel:.46,mass:41e3,brake:43e3},st=1.25,We=1.41,Ze=1.34,Ae=11.95,ma=3.46,xa=1.86,Ug=2.06,zg=2.98,ze=i=>(i-4.5)*xa,kn=11736347,fi=15787724,Ng=8817550,Fn=2369578,pa=1316118,De=12172731,On=(i=0,t=9,e=1.36,n=Ug,s=zg)=>{let r=[];for(let o=i;o<=t;o++)r.push([ze(o)-e/2,ze(o)+e/2,n,s]);return r},f0=()=>[-1,1].map(i=>[i*11.2-.23,i*11.2+.23,2.12,2.95]);function d0(i,t,e,n,s,r,o){let a=[n,s];for(let l of o)a.push(l[0],l[1]);a.sort((l,c)=>l-c);for(let l=1;l<a.length;l++){let c=a[l-1],h=a[l];if(h-c<1e-4)continue;let u=o.find(f=>(c+h)/2>f[0]&&(c+h)/2<f[1]);for(let[f,p,d]of r)for(let[g,x]of u?[[f,Math.min(p,u[2])],[Math.max(f,u[3]),p]]:[[f,p]])if(x-g>1e-4){let m=[[t,g,h],[t,g,c],[t,x,c],[t,x,h]];i.quad(...e>0?m:m.reverse(),d)}}}var jl=(i,t,[e,n,s,r],o,a,l,c)=>{let h=(e+n)/2,u=(s+r)/2;i.box(t*o,s,h,l,a,n-e+a,c).box(t*o,r,h,l,a,n-e+a,c).box(t*o,u,e,l,r-s,a,c).box(t*o,u,n,l,r-s,a,c)};function Ys({L:i,P:t,pas:e,batoz:n}){let s=new Ft,r=new Ft,o=12,a=[],l=e||[[.96,1.92,kn],[1.92,3.12,fi],[3.12,3.34,kn]];for(let c=0;c<=o;c++){let h=c/o*Math.PI;a.push([Math.sign(Math.cos(h))*Math.abs(Math.cos(h))**.62*We,3.34+Math.sin(h)**.72*.7])}for(let c=0;c<o;c++){let[h,u]=a[c],[f,p]=a[c+1];s.quad([h,u,Ae],[h,u,-Ae],[f,p,-Ae],[f,p,Ae],c===0||c===o-1?7304568:Ng)}for(let[c,h]of[[-1,i],[1,t]]){let u=[...h,...f0()];d0(s,c*We,c,-Ae,Ae,l,u);for(let f of u){jl(s,c,f,We,.045,.04,De);let p=c*(We-.012),d=[[p,f[2],f[1]],[p,f[2],f[0]],[p,f[3],f[0]],[p,f[3],f[1]]];r.quad(...c>0?d:d.reverse(),1780272),f[1]-f[0]>1&&s.box(c*We,f[3]-.26,(f[0]+f[1])/2,.03,.025,f[1]-f[0],De)}for(let f of[-1,1]){let p=f*11.2;for(let d of[-.41,.41])s.box(c*We,2.18,p+d,.02,2,.018,Fn);s.box(c*We,3.17,p,.02,.018,.82,Fn);for(let d of[-.52,.52])s.rod([c*1.46,1.45,p+d],[c*1.46,2.75,p+d],.015,De);s.box(c*1.43,2.02,p-.28,.04,.03,.12,De);for(let[d,g]of[[.5,1.36],[.82,1.32]])s.box(c*g,d,p,.26,.035,.76,Fn);s.box(c*1.25,.72,p-.38,.1,.5,.02,Fn).box(c*1.25,.72,p+.38,.1,.5,.02,Fn),s.box(c*(We+.004),2.5,f*9.95,.01,.62,.5,13095122),jl(s,c,[f*9.95-.25,f*9.95+.25,2.19,2.81],We,.035,.03,De)}s.box(c*(We+.004),1.92,0,.012,.025,2*Ae,14201946).box(c*1.36,.93,0,.1,.1,2*Ae,Fn)}if(n)for(let c of[-1,1]){s.box(c*(We+.02),2.16,n,.05,2.1,1.9,14472122);for(let h=-4;h<=4;h++)s.box(c*(We+.05),2.16,n+h*.21,.015,2,.03,12169625);s.box(c*(We+.05),3.24,n-.6,.05,.05,3.4,Fn).box(c*(We+.05),2.1,n+.8,.05,.3,.04,De)}for(let c of[-1,1]){let h=[0,2.2,c*Ae],u=[[We,.96],[We,3.34],...a,[-We,3.34],[-We,.96]];for(let f=0;f<u.length;f++){let p=u[f],d=u[(f+1)%u.length],g=[h,[p[0],p[1],c*Ae],[d[0],d[1],c*Ae]];s.tri(...c>0?g:[g[0],g[2],g[1]],9310486)}s.box(0,2.32,c*(Ae+.005),.86,2.02,.03,4936020).box(0,2.6,c*(Ae+.025),.42,.8,.02,1185819);for(let f of[-1,1])s.rod([f*.56,1.3,c*(Ae+.17)],[f*.56,3.3,c*(Ae+.17)],.15,pa,12),s.rod([f*.875,1.05,c*(Ae-.1)],[f*.875,1.05,c*12.18],.09,Fn,12).rod([f*.875,1.05,c*12.18],[f*.875,1.05,c*12.24],.24,3883075,18),s.box(f*1.2,1.45,c*(Ae+.02),.16,.16,.05,7998476);s.rod([-.56,3.38,c*(Ae+.17)],[.56,3.38,c*(Ae+.17)],.15,pa,12).rod([0,1,c*Ae],[0,.95,c*12.34],.05,Fn,8).rod([0,1,c*12.3],[0,.6,c*12.26],.04,Fn,8);for(let f of[-.38,.38])s.rod([f,.98,c*12],[f*.9,.62,c*12.2],.028,pa,6)}s.quad([-1.36,.96,-Ae],[1.36,.96,-Ae],[1.36,.96,Ae],[-1.36,.96,Ae],Fn);for(let[c,h,u,f,p,d]of[[-.85,-3.2,.7,.5,2.2,3817282],[.85,-2.6,.7,.45,1.5,3356730],[.8,1.1,.75,.5,2,3817282],[-.85,1.6,.7,.4,1.6,3027765]])s.box(c,.93-f/2,h,u,f,p,d);s.rod([0,.62,3.2],[0,.62,5.2],.2,4870227,14).rod([-.4,.55,-5.2],[-.4,.55,-4.4],.17,4870227,14);for(let c of[-9.9,-5,0,5,9.9])s.box(0,4.06,c,.5,.1,.42,7304568);return{telo:s.build(),sklo:r.build()}}var da=null,u0=[.75,.5].map(i=>new ae({vertexColors:!0,roughness:i,metalness:.25}));function Hr(){if(!da){let e=new Ft,n=new Ft,s=3949125;for(let r of[-1,1]){e.box(r*1,.6,0,.13,.17,3.3,s).box(r*1,.45,0,.17,.2,.9,s);for(let o of[-1.3,1.3]){e.box(r*1.03,.46,o,.2,.25,.3,2961972).rod([r*1.12,.46,o],[r*1.16,.46,o],.1,9080721,12);for(let a of[-.27,.27])for(let l=0;l<4;l++)e.rod([r*1.03,.46+l*.05,o+a],[r*1.03,.49+l*.05,o+a],.07,l%2?7830912:5593950,8)}for(let o=0;o<6;o++)e.rod([r*1.03,.42+o*.075,0],[r*1.03,.465+o*.075,0],.13,o%2?8357256:5922915,12)}e.box(0,.62,0,2,.2,.5,s);for(let r of[-1.62,1.62])e.box(0,.6,r,2,.12,.1,s);for(let r of[-1,1])n.rod([r*.69,0,0],[r*.82,0,0],.46,8815228,28).rod([r*.675,0,0],[r*.69,0,0],.488,10132896,28).rod([r*.82,0,0],[r*.825,0,0],.38,3814963,24).rod([r*.825,0,0],[r*.86,0,0],.12,7170146,12);n.rod([-.7,0,0],[.7,0,0],.08,4867393,8);for(let r of[-.3,.3])n.rod([r-.05,0,0],[r+.05,0,0],.3,9409169,20);da=[e.build(),n.build()]}let i=new ne,t=new mt(da[0],u0[0]);return t.castShadow=!0,i.add(t),i.userData.wheels=[-1.3,1.3].map(e=>{let n=new mt(da[1],u0[1]);return n.position.set(0,.46,e),n.castShadow=!0,i.add(n),n}),i}function Zs({L:i,P:t,zad:e,steny:n=14867659,spodok:s=10259310,podlaha:r=5988194,koberec:o=7023150,zaves:a=10104618}){let l=new Ft,c=Ae-.04;l.quad([-Ze,st,c],[Ze,st,c],[Ze,st,-c],[-Ze,st,-c],r),o&&l.box(o[1]??0,st+.004,0,.56,.008,18.5,o[0]??o);let h=[[-Ze,3.2],[-1.12,3.4],[-.6,ma],[.6,ma],[1.12,3.4],[Ze,3.2]];for(let u=1;u<h.length;u++)l.quad([h[u-1][0],h[u-1][1],-c],[h[u][0],h[u][1],-c],[h[u][0],h[u][1],c],[h[u-1][0],h[u-1][1],c],15723746);for(let[u,f]of[[-1,i],[1,t]]){let p=[...f,...f0()];d0(l,u*Ze,-u,-c,c,[[st,1.9,s],[1.9,3.2,n]],p);for(let d of p)if(jl(l,u,d,1.372,.03,.075,pa),d[1]-d[0]>1){if(l.box(u*(Ze-.03),d[2]-.02,(d[0]+d[1])/2,.09,.03,d[1]-d[0]+.1,De),a)for(let g of[0,1])for(let x=0;x<4;x++)l.box(u*(Ze-.035-x%2*.012),(d[2]+d[3])/2+.03,d[g]+(g?-1:1)*(.02+x*.035),.012,d[3]-d[2]+.1,.036,x%2?a:new Ut(a).multiplyScalar(.8).getHex());l.rod([u*(Ze-.04),d[3]+.09,d[0]-.05],[u*(Ze-.04),d[3]+.09,d[1]+.05],.009,De)}l.box(u*(Ze-.02),st+.09,0,.05,.16,18.6,4869455)}return[-1,1].forEach((u,f)=>{let[p,d]=e[f],g=9.35,x=10.55,m=u*(g+x)/2;for(let v of[-1,1])l.box(v*.88,2.35,u*(c-.02),.94,2.24,.03,14275780).box(v*.43,2.27,u*(c-.03),.05,2.08,.06,9410197).box(v*.46,2.27,u*12.13,.05,2.1,.4,1908513).box(v*.445,2.27,u*12.02,.05,2.06,.03,3422266).box(v*.445,2.27,u*12.14,.05,2.06,.03,3422266).box(v*.445,2.27,u*12.26,.05,2.06,.03,3422266);l.box(0,3.38,u*(c-.02),.9,.18,.03,14275780).box(0,3.29,u*(c-.03),.9,.05,.06,9410197).box(0,3.33,u*12.13,.96,.06,.4,1908513).box(0,st-.02,u*12.1,.92,.05,.46,7172981);for(let v=0;v<5;v++)l.box(0,st+.008,u*(11.95+v*.075),.8,.006,.02,9278614);for(let[v,_]of[[-Ze,p],[d,Ze]]){if(_-v<.1)continue;l.box((v+_)/2,2.34,m,_-v,2.2,x-g,14275263);let y=v<-1?_+.008:v-.008,U=v<-1?1:-1;l.box(y,2.25,m,.014,1.95,.62,12166527).box(y+U*.02,2.2,m-.22,.03,.03,.1,De).box(y+U*.006,2.95,m,.012,.14,.2,2382246)}for(let v of[g,x]){l.box((Math.max(-Ze,p)+Math.min(Ze,d))/2,3.38,u*v,d-p,.12,.05,9410197);for(let _ of[p,d])Math.abs(_)<1.3&&l.box(_,2.3,u*v,.04,2.1,.07,9410197)}for(let v of[-1,1])l.box(v*(Ze-.02),2,u*11.2,.04,.03,.14,De).box(v*1.05,st+.006,u*11.2,.5,.012,.7,3882817);l.box(-.9,1.75,u*(c-.14),.4,.9,.2,8357766),l.rod([1.1,1.5,u*(c-.1)],[1.1,1.95,u*(c-.1)],.07,12854813,12)}),l}function p0(i){let t=new Ft,e=10199972,n=2.04,s=st+n/2;t.box(0,st+.42,0,i,.84,.028,e).box(0,st+.42,.016,i-.2,.6,.006,8818319).box(0,st+.42,-.016,i-.2,.6,.006,8818319).box(0,st+n-.09,0,i,.18,.028,e);for(let r of[-1,1])t.box(r*(i/2-.06),s,0,.12,n,.028,e).box(r*(i/2-.125),st+1.35,0,.014,1.02,.034,2500907);t.box(0,st+.85,0,i-.24,.014,.034,2500907).box(0,st+n-.19,0,i-.24,.014,.034,2500907);for(let r of[-1,1])t.box(i/2-.07,st+1,r*.03,.03,.26,.03,De);return t.build()}function $s(i,t=-9,e=9){let n=new Ft;for(let s of i)for(let r=t;r<=e+.01;r+=1.86)n.box(s,ma-.03,r,.14,.03,1.2,16774102);for(let s of[-1,1])n.box(0,ma-.03,s*11.2,.3,.03,.3,16774102);return n.build()}function ga(i,t,e,n,s,r=.47,o=!0){let a=new Ut(s).multiplyScalar(.78).getHex();if(i.box(t,st+.4,e+n*.02,r,.13,.47,s).box(t,st+.29,e,r-.04,.1,.42,3356730).box(t,st+.8,e-n*.25,r,.74,.1,s,0,-n*.13).box(t,st+1.2,e-n*.29,r*.72,.16,.09,a,0,-n*.13).box(t,st+1.22,e-n*.245,r*.66,.13,.01,15525850,0,-n*.13).box(t,st+.12,e-n*.05,.08,.24,.3,5593435),o)for(let l of[-1,1])i.box(t+l*(r/2+.005),st+.64,e+n*.02,.035,.04,.34,2500907)}function m0(i,t,e,n,s,r=.6,o=[8006180,2903920,3626298,3354670,9071162,5922662]){let a=t*1.1;for(let l of[-.16,-.05,.06,.17])i.rod([a+l,3.06,e],[a+l,3.06,n],.01,De,5);for(let l=e;l<=n+.01;l+=(n-e)/Math.max(1,Math.round((n-e)/1.86)))i.box(a,3.05,l,.46,.03,.025,8225669);for(let l=e+.35;l<n-.3;l+=.62)if(s()<r){let c=.17+s()*.08,h=o[s()*o.length|0];i.box(a,3.07+c/2,l,.32,c,.38+s()*.16,h,(s()-.5)*.2),i.box(a-t*.165,3.07+c*.6,l,.015,.02,.12,1381653)}}var x0=[15251606,14460547,15779494,13209450,14921868,11039053],g0=[2759700,4861984,7031340,11569744,1446415,10131088,8010268],v0=[3099243,9187119,4153157,13222836,4472892,12024372,6965874,2783878,14276303,8007498,5529706],_0=[2371658,2829102,4997688,3820131,7038038];var bn=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Fg=new zn(1,12,9),kg=new zn(1,7,5),Ee=(i,t,e,n,s,r,o,a,l,c)=>i.geo(c?kg:Fg,l,new bt().makeScale(r,o,a).setPosition(e,n,s).premultiply(t)),ln=(i,t,e,n,s,r,o,a=8)=>{let l=new W(...e),c=new W(...n),h=c.clone().sub(l),u=h.length();i.geo(new Le(r,s,u,a,1),o,new bt().compose(l.add(c).multiplyScalar(.5),new ke().setFromUnitVectors(new W(0,1,0),h.normalize()),new W(1,1,1)).premultiply(t))},Ke=(i,t,e,n,s,r,o,a,l,c=0)=>i.geo(new Te(r,o,a),l,new bt().makeRotationX(c).setPosition(e,n,s).premultiply(t));function va(i,t,e,n,s){ln(i,t,[0,e-.13,n+.01],[0,e-.02,n],.052,.048,s.plet),Ee(i,t,0,e+.075,n-.005,.078,.108,.094,s.plet),Ee(i,t,0,e+.065,n-.1,.013,.021,.017,s.plet,1);for(let r of[-1,1])Ee(i,t,r*.03,e+.09,n-.09,.012,.0085,.008,16052714,1),Ee(i,t,r*.03,e+.09,n-.0965,.0055,.0062,.004,2759956,1),Ke(i,t,r*.031,e+.108,n-.092,.027,.005,.008,s.vlasy),Ee(i,t,r*.078,e+.075,n+.005,.011,.026,.016,s.plet,1);if(Ke(i,t,0,e+.024,n-.089,.036,.007,.008,s.zena?11552063:10246730),s.ciapka&&(i.geo(new Le(.118,.092,.06,18),s.ciapka,new bt().makeRotationX(.06).setPosition(0,e+.165,n).premultiply(t)),ln(i,t,[0,e+.128,n],[0,e+.145,n],.094,.094,11017244,18),Ke(i,t,0,e+.125,n-.115,.13,.008,.07,1184274,.25),Ee(i,t,0,e+.165,n-.1,.016,.018,.008,14266954,1)),!s.plesaty&&(Ee(i,t,0,e+.115,n+.016,.086,s.ciapka?.06:.088,.094,s.vlasy),s.zena)){Ee(i,t,0,e+.02,n+.052,.082,.13,.055,s.vlasy);for(let r of[-1,1])Ee(i,t,r*.074,e+.03,n+.02,.022,.1,.045,s.vlasy,1)}if(s.okuliare)for(let r of[-1,1])i.geo(new Bs(.019,.0028,5,14),1447446,new bt().makeTranslation(r*.031,e+.09,n-.103).premultiply(t));if(s.sluch)for(let r of[-1,1])Ee(i,t,r*.088,e+.075,n+.005,.02,.036,.032,1776413,1)}var Ql=i=>{let t=i()<.5;return{zena:t,plet:x0[i()*x0.length|0],vlasy:g0[i()*g0.length|0],hore:v0[i()*v0.length|0],dole:_0[i()*_0.length|0],topanky:i()<.6?1841689:13815752,plesaty:!t&&i()<.14,okuliare:i()<.25,sluch:i()<.15,m:.93+i()*.13}},Js=class{constructor(t){this.b=new Ft,this.pa=[],this.r=bn(t),this.n=0}fix(t,e){for(;this.pa.length*3<this.b.p.length*4;)this.pa.push(t.x,t.y,t.z,e)}sedi(t,e,n,s,r){let{b:o,r:a}=this,l=Ql(a),c=l.m,h=new bt().makeRotationY(s+(a()-.5)*.12).scale(new W(c,c,c)).setPosition(t,e+.47*(1-c),n),u=.05+a()*.06;r=r||["nic","mobil","kniha","nic","mobil","notes","kava"][a()*7|0],this.n++,Ee(o,h,0,.56,.08,.175,.115,.16,l.dole),Ee(o,h,0,.77,.1+u*.4,.165,.27,.115,l.hore),Ee(o,h,0,.95,.1+u,.195,.1,.1,l.hore),!l.zena&&a()<.4&&Ke(o,h,0,.9,0+u,.07,.2,.02,15328990,.12);for(let d of[-1,1]){let g=.075+a()*.06;ln(o,h,[d*.085,.55,.03],[d*g*1.1,.55,-.4],.085,.062,l.dole,9),Ee(o,h,d*g*1.1,.55,-.4,.063,.063,.063,l.dole,1),ln(o,h,[d*g*1.1,.54,-.41],[d*g,.09,-.36],.058,.043,l.dole),Ee(o,h,d*g,.045,-.41,.045,.045,.125,l.topanky,1)}if({nic:[[-.07,.65,-.17],[.07,.66,-.19]],mobil:[[-.09,.66,-.16],[.06,.8,-.26]],kniha:[[-.09,.76,-.27],[.09,.76,-.27]],notes:[[-.09,.68,-.3],[.09,.68,-.3]],kava:[[-.09,.65,-.16],[.12,.83,-.26]],je:[[-.13,.79,-.34],[.13,.82,-.32]]}[r].forEach((d,g)=>{let x=g?1:-1,m=[x*.235,.74,.03];Ee(o,h,x*.185,.955,.1+u,.062,.062,.062,l.hore,1),ln(o,h,[x*.19,.95,.1+u],m,.054,.045,l.hore),Ee(o,h,...m,.046,.046,.046,l.hore,1),ln(o,h,m,d,.043,.032,l.hore),Ee(o,h,...d,.035,.028,.045,l.plet,1)}),r==="mobil"&&Ke(o,h,.045,.85,-.28,.07,.14,.009,1052948,-.35),r==="kniha")for(let d of[-1,1])Ke(o,h,d*.065,.8,-.3,.125,.19,.012,d>0?15789280:15131091,-.6);r==="notes"&&(Ke(o,h,0,.64,-.32,.31,.015,.21,10132897),Ke(o,h,0,.745,-.44,.31,.2,.01,2763824,-.25)),r==="kava"&&ln(o,h,[.11,.8,-.3],[.11,.9,-.3],.028,.036,15921128,10),r==="je"&&(Ke(o,h,.13,.82,-.4,.008,.008,.16,13225168),Ke(o,h,-.13,.79,-.42,.01,.008,.16,13225168));let p=new W(0,1,.09+u).applyMatrix4(h);this.fix(p,0),va(o,new bt().makeRotationX(r==="nic"?0:-.22).setPosition(0,1.11,.08+u).premultiply(h),0,0,l),this.fix(p,1+a()*60)}lezi(t,e,n){let{b:s,r}=this,o=Ql(r),a=new bt().setPosition(t,e,n),l=[9187124,3099256,6975314,8022666][r()*4|0];Ee(s,a,0,.05,0,.62,.12,.22,l),Ee(s,a,.45,.04,0,.42,.09,.17,l),Ee(s,a,.78,.07,.02,.09,.12,.13,l,1),ln(s,a,[-.62,.06,0],[-.42,.06,0],.07,.15,o.hore,10);let c=r()<.5?1:-1;this.fix(new W,0),va(s,new bt().makeRotationZ(Math.PI/2).multiply(new bt().makeRotationY(c>0?Math.PI/2:.9*Math.PI)).setPosition(-.66,.1,0).premultiply(a),0,0,{...o,okuliare:!1,sluch:!1}),this.fix(new W,0),this.n++}stoji(t,e,n,s,r={}){let o={...Ql(this.r),...r},a=new bt().makeRotationY(s).setPosition(t,e,n),l=this.b;y0(l,a,o);for(let h of[-1,1])M0(l,new bt().makeTranslation(h*.09,.88,0).premultiply(a),o),b0(l,new bt().makeRotationX(.75).setPosition(h*.21,1.41,0).premultiply(a),o,h);let c=new W(0,1.5,0).applyMatrix4(a);this.fix(c,0),va(l,a,1.57,0,o),this.fix(c,1+this.r()*60),this.n++}build(){let t=this.b.build();return t.setAttribute("pa",new Ht(this.pa,4)),t}};function y0(i,t,e){if(Ee(i,t,0,.93,0,.165,.13,.115,e.dole),ln(i,t,[0,.9,0],[0,1.4,0],.15,.165,e.hore,14),Ee(i,t,0,1.4,0,.2,.1,.105,e.hore),e.uniforma){Ke(i,t,0,1.3,-.145,.09,.22,.03,15789800,.05),Ke(i,t,0,1.28,-.163,.035,.2,.012,11017244,.05);for(let n of[1,1.08,1.16])Ee(i,t,.02,n,-.155,.011,.011,.008,14266954,1);Ke(i,t,.1,1.31,-.13,.06,.018,.02,15328990),Ke(i,t,-.24,.86,.02,.09,.2,.26,3810328),ln(i,t,[-.22,.95,.02],[.15,1.46,0],.012,.012,3810328,5)}e.zastera&&Ke(i,t,0,.9,-.15,.3,.55,.02,15921386)}function M0(i,t,e){ln(i,t,[0,.02,0],[0,-.42,0],.088,.062,e.dole,9),ln(i,t,[0,-.42,0],[0,-.82,.01],.062,.048,e.dole,9),Ee(i,t,0,-.835,-.045,.047,.045,.13,e.topanky,1)}function b0(i,t,e,n,s){Ee(i,t,0,0,0,.066,.066,.066,e.hore,1),ln(i,t,[0,0,0],[n*.03,-.27,.01],.056,.046,e.hore),ln(i,t,[n*.03,-.27,.01],[n*.02,-.5,s?-.12:-.05],.046,.034,e.hore),Ee(i,t,n*.02,-.55,s?-.14:-.06,.034,.05,.036,e.plet,1),s&&Ke(i,t,n*.01,-.58,-.2,.08,.02,.16,1908771)}function Vr(i,t){let e={plet:14724746,vlasy:5916214,hore:1911626,dole:1712696,topanky:1118481,ciapka:1911626,uniforma:1,...t},n=new ne,s=()=>new bt,r=(c,h,u)=>{let f=new Ft;c(f);let p=f.build();p.setAttribute("pa",new Ht(new Float32Array(f.p.length/3*4),4));let d=new mt(p,i);return d.position.set(h,u,0),n.add(d),d};r(c=>y0(c,s(),e),0,0);let o=r(c=>va(c,s(),0,0,e),0,1.57),a=[-1,1].map(c=>r(h=>M0(h,s(),e),c*.09,.88)),l=[-1,1].map(c=>r(h=>b0(h,s(),e,c,c>0&&!e.vypravka),c*.215,1.41));if(e.vypravka){let c=new ne,h=(f,p,d,g)=>{let x=new mt(new Le(f,f,p,24),new Ue({color:d,emissive:g,emissiveIntensity:.45}));return x.rotation.x=Math.PI/2,x.position.y=-.3,x},u=new mt(new Le(.014,.014,.26,8),new Ue({color:7031340}));u.position.y=-.09,c.add(u,h(.15,.012,16053486,5592399),h(.105,.02,1350204,821808)),c.position.set(.02,-.56,-.06),l[1].add(c)}return n.userData.hyb=(c,h,u,f=0)=>{let p=Math.sin(c)*.5*h;a[0].rotation.x=p,a[1].rotation.x=-p,l[0].rotation.x=-p*.8,l[1].rotation.x=.75+p*.25+(1-h)*.35,e.vypravka&&(l[1].rotation.x=-p*.8*(1-f)+.1+f*2.75),o.rotation.y=h>.5?0:Math.sin(u*.7)*.35,o.rotation.x=h>.5?0:-.15},n}var _a=On();function E0(i){let t=i?-.18:0,e=i?[-.92]:[-.54,-1.04],n=i?[.4,1]:[.54,1.04],s=i?.56:.47;return{zad:[[-.42,.42],[-.42,.42]],exterier:()=>Ys({L:_a,P:_a,pas:i&&[[.96,1.92,kn],[1.92,3.12,fi],[3.12,3.2,15252780],[3.2,3.34,kn]]}),svetla:()=>$s([-.35,.35]),interier(){let r=bn(i?11:7),o=Zs({L:_a,P:_a,zad:[[-.42,.42],[-.42,.42]],koberec:i?[5906480,t]:3819090,zaves:i?8004144:3103352,steny:i?15327437:14867659}),a=[];for(let l=0;l<10;l++)for(let c of[-1,1]){for(let h of[-1,1])for(let u of c<0?e:n){let f=ze(l)-h*.62;ga(o,u,f,h,i?9054776:3104646,s),a.push({x:u,z:f,ry:h>0?Math.PI:0})}o.box(c*1.05,st+.72,ze(l),.56,.03,.4,i?8014378:13218956).box(c*1.28,st+.5,ze(l),.05,.42,.06,8225669),i&&o.rod([c*1.22,st+.735,ze(l)],[c*1.22,st+.9,ze(l)],.01,13214282,8).rod([c*1.22,st+.88,ze(l)],[c*1.22,st+.98,ze(l)],.05,16768922,14),r()<.45&&o.rod([c*1,st+.735,ze(l)+.08],[c*1,st+.93,ze(l)+.08],.032,r()<.5?7320792:9189924,10),r()<.3&&o.box(c*.95,st+.74,ze(l)-.06,.21,.012,.28,15657696,r())}for(let l of[-1,1])m0(o,l,-9.25,9.25,r);for(let l of[-1,1])for(let c of[-1,1])o.box(c*.88,2.35,l*9.33,.92,2.2,.04,14275263);return{b:o,S:a}},os:[[-11.9,0],[-9.6,0],[-9,t],[9,t],[9.6,0],[11.9,0]],chodba:[[t-.2,t+.2,-9.5,9.5],[-.24,.2,-10.8,-9.2],[-.24,.2,9.2,10.8]]}}var S0={id:"B",nazov:"Ve\u013Ekopriestorov\xFD voze\u0148 2. triedy",napis:["2","B  2. trieda"],obsad:.6,...E0(!1)},w0={id:"AP",nazov:"Ve\u013Ekopriestorov\xFD voze\u0148 1. triedy",napis:["1","A  1. trieda"],obsad:.45,...E0(!0)};var Kn=.6,Og=[[.96,1.92,kn],[1.92,3.12,fi],[3.12,3.2,15252780],[3.2,3.34,kn]],T0=[[.96,1.7,2307676],[1.7,1.78,fi],[1.78,3.34,2307676]];function Gr({druh:i="sed",n:t=10,farba:e=9190190,drevo:n=11108687,pas:s,seed:r=21,prva:o,zaves:a=10711084,kob:l=8010286}){let c=On(0,t-1),h=t<10?[...On(0,t-1),...On(t,9,.7,2.75,2.98)]:On(),u=ze(t-1)+xa/2,f=[[.74,1.2,-10.8,10.8]];for(let p=0;p<t;p++)f.push([.35,.8,ze(p)-.2,ze(p)+.2],[-1,.45,ze(p)-.17,ze(p)+.17]);return t<10&&f.push([-.35,1.2,u+.3,9.1]),{zad:[[.5,1.34],[.5,1.34]],exterier:()=>Ys({L:c,P:h,pas:s,batoz:t<10?u+2.6:0}),svetla:()=>$s([-.4,.97]),interier(){let p=bn(r),d=Zs({L:c,P:h,zad:[[.5,1.34],[.5,1.34]],koberec:[l,.97],zaves:a,steny:15130572}),g=[],x=[];for(let m=0;m<=t;m++)d.box((-1.34+Kn)/2,2.34,(m-5)*xa,Kn+1.34,2.2,.05,n);for(let m=0;m<t;m++){let v=ze(m);if(i==="sed")for(let _ of[-1,1]){for(let y of[-1.06,-.5,.06]){let U=v-_*.6;ga(d,y,U,_,e,.53,!!o),g.push({x:y,z:U,ry:_>0?Math.PI:0})}d.box(-.5,st+1.55,v-_*.9,.42,.28,.02,4026255).box(-.5,st+1.55,v-_*.893,.38,.07,.02,5208642).box(-.4,3,v-_*.72,1.7,.03,.36,8225669);for(let y=0;y<3;y++)p()<.55&&d.box(-1.05+y*.55,3.12,v-_*.72,.42,.2,.3,[2903920,8006180,3354670,3626298][p()*4|0])}else for(let _ of i==="lez"?[-1,1]:[1]){for(let y of i==="lez"?[.42,1.08,1.72]:[.42,1.12,1.78]){let U=v-_*.6;d.box(-.37,st+y,U,1.86,.09,.6,i==="lez"?3104646:7031340).box(-.37,st+y+.075,U,1.82,.07,.56,15855592).box(-1.1,st+y+.15,U,.34,.09,.44,16777215),d.rod([-.9,st+y+.28,U+_*.3],[.1,st+y+.28,U+_*.3],.012,De,6),x.push([-.37,st+y+.11,U])}g.push({x:-.2,z:v-_*.55,ry:_>0?Math.PI:0});for(let y of[-.1,.1])d.rod([.45+y*.6,st,v-_*.26],[.45+y*.6,st+1.75,v-_*.26],.012,De,6);for(let y=1;y<6;y++)d.rod([.39,st+y*.28,v-_*.26],[.51,st+y*.28,v-_*.26],.01,De,6)}i==="loz"&&d.box(-1.02,st+.42,v+.72,.6,.84,.36,9069112).box(-1.02,st+.86,v+.7,.64,.04,.42,16053488).rod([-1.02,st+.88,v+.68],[-1.02,st+.885,v+.68],.13,13226708,20).rod([-1.02,st+.9,v+.84],[-1.02,st+1.02,v+.84],.014,De,8).box(-1.02,st+1.45,v+.885,.5,.7,.02,10466493).box(-.15,st+.95,v+.76,.7,1.9,.26,9069112).box(.05,st+1,v+.62,.02,.14,.02,De),i!=="loz"&&(d.box(-1.16,st+.72,v,.32,.03,.36,o?8014378:13215083),p()<.6&&d.rod([-1.15,st+.735,v],[-1.15,st+.92,v],.03,7320792,10));for(let _ of[-1,1]){let y=v+_*.62;if(i==="loz")d.box(Kn,2.34,y,.045,2.2,.58,n);else{d.box(Kn,1.72,y,.045,.94,.58,n).box(Kn,3.3,y,.045,.3,.58,n);for(let U of[-.28,.28])d.box(Kn,2.67,y+U,.045,.98,.035,7032364)}}d.box(Kn,3.32,v,.05,.28,.7,n).box(Kn+.03,3.33,v,.012,.13,.16,15921126),d.rod([Kn+.03,2.2,v+.33],[Kn+.03,2.5,v+.33],.012,De)}return t<10&&Bg(d,u,p),d.rod([1.27,2,-9.2],[1.27,2,u],.017,De,8),{b:d,S:g,lezia:x}},os:[[-11.9,0],[-10.9,.1],[-10.5,.96],[10.5,.96],[10.9,.1],[11.9,0]],chodba:f}}function Bg(i,t,e){let n=(s,r,o)=>i.geo(new Bs(.33,.018,6,24),1513498,new bt().makeRotationY(Math.PI/2).setPosition(s,r,o));for(let s=0;s<5;s++){let r=-1.12+s*.13,o=t+1+s*.1,a=[12854813,2382246,3115594,14725662,14606046][s];n(r,st+.36,o),n(r,st+.36,o+1.05);let l=[r,st+.36,o],c=[r,st+.36,o+1.05],h=[r,st+.85,o+.35],u=[r,st+.85,o+.85],f=[r,st+.36,o+.45];i.rod(l,f,.012,a,6).rod(l,h,.012,a,6).rod(f,h,.016,a,6).rod(h,u,.016,a,6).rod(f,u,.016,a,6).rod(u,c,.014,a,6).box(r,st+.93,o+.32,.08,.05,.22,1381653).rod([r-.05,st+.98,o+.83],[r+.05,st+.98,o+.83],.012,2236962,6).rod(u,[r,st+.98,o+.83],.012,a,6)}i.box(-.86,st+1.2,t+1.6,.9,.05,.05,De);for(let s=0;s<16;s++){let r=.24+e()*.3;i.box(-1+s%3*.42,st+.02+r/2+(s>8?.5:0),t+3.4+(s%9/3|0)*.62,.36,r,.5,[10715471,12096090,8006180,2903920,3354670,9071162][e()*6|0],(e()-.5)*.2)}i.box(-.98,st+.74,t+5.9,.66,.04,1.1,9069112).box(-.98,st+.37,t+5.42,.6,.72,.04,9069112).box(-.98,st+.37,t+6.38,.6,.72,.04,9069112).box(-1,st+.77,t+5.8,.3,.02,.22,15789280);for(let s=t+.6;s<t+6.4;s+=1.2)i.box(-1.3,st+1,s,.05,1.9,.06,9278356)}var A0={id:"BC",nazov:"Kup\xE9ov\xFD voze\u0148 2. triedy",napis:["2","B  kup\xE9"],obsad:.55,...Gr({})},R0={id:"A",nazov:"Kup\xE9ov\xFD voze\u0148 1. triedy",napis:["1","A  1. trieda, kup\xE9"],obsad:.4,...Gr({farba:8004152,drevo:8213555,pas:Og,seed:33,prva:!0,zaves:8004144,kob:5906480})},C0={id:"BDS",nazov:"Slu\u017Eobn\xFD voze\u0148 s bato\u017Einov\xFDm oddielom",napis:["2","BDs  bicykle a bato\u017Eina"],obsad:.5,...Gr({n:6,seed:45,farba:3107418,zaves:3107418})},P0={id:"LE",nazov:"Le\u017Eadlov\xFD voze\u0148",napis:["2","Bc  le\u017Eadlov\xFD voze\u0148"],obsad:0,lozka:.6,...Gr({druh:"lez",pas:T0,seed:57,zaves:3099256,kob:3359836})},I0={id:"WL",nazov:"L\xF4\u017Ekov\xFD voze\u0148",napis:["","WLAB  l\xF4\u017Ekov\xFD voze\u0148"],obsad:0,lozka:.55,...Gr({druh:"loz",drevo:10119998,pas:T0,seed:69,zaves:5913182,kob:3814224})};var L0=[...On(0,6),...On(7,9,.8,2.5,2.98)],D0=On(),ya=9067059,U0={id:"WR",nazov:"Re\u0161taura\u010Dn\xFD voze\u0148",napis:["","RE\u0160TAURA\u010CN\xDD VOZE\u0147"],obsad:.62,jedia:!0,zad:[[-.42,.66],[.5,1.34]],exterier:()=>Ys({L:L0,P:D0,pas:[[.96,1.5,kn],[1.5,1.58,fi],[1.58,3.2,kn],[3.2,3.34,fi]]}),svetla:()=>$s([-.1],-8.4,2.8),interier(){let i=Zs({L:L0,P:D0,zad:[[-.42,.66],[.5,1.34]],koberec:[7216935,.22],zaves:11570492,steny:15326400,spodok:ya}),t=[],e=(n,s,r)=>{i.box(n,st+.45,s,.42,.07,.42,9187124).box(n,st+.78,s-r*.21,.4,.44,.045,ya,0,-r*.1).box(n,st+.8,s-r*.185,.3,.32,.03,9187124,0,-r*.1);for(let o of[-1,1])for(let a of[-1,1])i.rod([n+o*.17,st,s+a*.17],[n+o*.17,st+.43,s+a*.17],.016,4861723,6);t.push({x:n,z:s,ry:r>0?Math.PI:0})};for(let n=0;n<6;n++){let s=ze(n);for(let[r,o,a]of[[-.83,.98,[-1.07,-.58]],[1.03,.56,[1.02]]]){i.box(r,st+.73,s,o,.035,.74,16184298).box(r,st+.62,s-.375,o,.22,.012,15460058).box(r,st+.62,s+.375,o,.22,.012,15460058).box(r<0?r+o/2:r-o/2,st+.62,s,.012,.22,.75,15130834).rod([r,st,s],[r,st+.7,s],.04,4861723,10);let l=r<0?-1.2:1.2;i.rod([l,st+.75,s],[l,st+.92,s],.012,13214282,8).rod([l,st+.9,s],[l,st+1.02,s],.06,16768922,14).rod([l*.92,st+.75,s+.13],[l*.92,st+.85,s+.13],.025,15789798,10),i.box(l*.92,st+.88,s+.13,.05,.05,.05,12857914);for(let c of a)for(let h of[-1,1])e(c,s-h*.62,h),i.rod([c,st+.75,s-h*.2],[c,st+.765,s-h*.2],.115,16777215,20).rod([c,st+.765,s-h*.2],[c,st+.785,s-h*.2],.075,[11563052,6983482,13214282,10238498][(n*3+c*10+h+40|0)%4],12).rod([c+h*.15,st+.75,s-h*.05],[c+h*.15,st+.88,s-h*.05],.03,n%2?14263610:11128800,10)}}i.box(-.42,st+.53,3.95,1.82,1.06,.5,ya).box(-.42,st+1.08,3.93,1.9,.05,.6,2827040).box(-.42,st+.25,3.68,1.8,.03,.03,13214282);for(let n=0;n<6;n++)i.box(-1.2+n*.3,st+.6,3.695,.24,.7,.012,10250813);i.rod([-.75,st+1.1,3.95],[-.75,st+1.42,3.95],.035,14201946,12).rod([-.87,st+1.42,3.95],[-.63,st+1.42,3.95],.035,14201946,12);for(let n of[-.84,-.75,-.66])i.rod([n,st+1.42,3.92],[n,st+1.55,3.92],.014,1907997,8);i.box(.1,st+1.24,4,.36,.28,.32,10331045).box(.1,st+1.2,3.83,.2,.1,.05,2500907);for(let n=0;n<5;n++)i.rod([-.45+n*.09,st+1.1,3.8],[-.45+n*.09,st+1.21,3.8],.032,15266034,10);i.box(-.37,2.34,5.35,1.94,2.2,.06,14272932);for(let n of[2.35,2.7,3.05]){i.box(-.6,n,5.2,1.3,.03,.24,ya);for(let s=0;s<13;s++)i.rod([-1.2+s*.1,n+.015,5.2],[-1.2+s*.1,n+.2,5.2],.03,[3107642,8010268,14271098,9184304,10470608][(s*7+(n*10|0))%5],8).rod([-1.2+s*.1,n+.2,5.2],[-1.2+s*.1,n+.27,5.2],.011,2763306,6)}i.box(.33,2.3,5.31,.6,2,.03,10331045).box(.33,2.8,5.29,.24,.3,.02,2765366),i.box(.6,2.34,7.35,.05,2.2,4,14272932),i.box(.57,2.3,7.3,.03,2,.7,10331045);for(let n of[6.2,8.4])i.box(.635,2.6,n,.02,.5,.8,4026255).box(.64,2.5,n,.02,.16,.74,5208642);i.box(-1.05,st+.45,7.3,.55,.9,3.6,11844283).box(-1.05,st+.92,7.3,.6,.04,3.6,9278356);for(let n of[6.2,6.7])i.rod([-1,st+.95,n],[-1,st+1.12,n],.13,7172724,16);return i.rod([1.27,2,3],[1.27,2,9.2],.017,De,8),{b:i,S:t,stoja:[[-.35,4.6,0,{hore:15921386,dole:2236966,zastera:1,zena:!0,vlasy:4861984}],[-.35,7,Math.PI/2,{hore:16184816,dole:5593436,zastera:1,zena:!1,vlasy:2759700}]]}},os:[[-11.9,0],[-10.6,0],[-9.3,.22],[2.4,.22],[3.2,.96],[10.5,.96],[10.9,.1],[11.9,0]],chodba:[[-.15,.48,-10.8,3.4],[0,1.2,2.2,3.45],[.74,1.2,2.4,10.8]]};var th=(i,t=64,e=64)=>{let n=document.createElement("canvas");n.width=t,n.height=e,i(n.getContext("2d"),t,e);let s=new Se(n);return s.colorSpace=de,s},Wr=th(i=>{let t=i.createRadialGradient(32,32,1,32,32,31);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,255,255,.55)"),t.addColorStop(.5,"rgba(255,255,255,.14)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,64,64)}),z0=th((i,t,e)=>{for(let n=0;n<e;n++){let s=1-n/e,r=(.16+.34*s)*t,o=i.createLinearGradient(t/2-r,0,t/2+r,0),a=Math.pow(1-s,1.4)*.8;o.addColorStop(0,"rgba(255,240,210,0)"),o.addColorStop(.5,`rgba(255,240,210,${a})`),o.addColorStop(1,"rgba(255,240,210,0)"),i.fillStyle=o,i.fillRect(0,n,t,1)}},64,128),Hg=th((i,t,e)=>{for(let n=0;n<9;n++){let s=(n+.5)*t/9;for(let r=0;r<e;r++){let o=r/e;i.fillStyle=`rgba(255,214,150,${.75*(1-o)**1.6})`,i.fillRect(s-t/26*(1+o*.7),r,t/13*(1+o*.7),1)}}},256,64),Ni=i=>({transparent:!0,depthWrite:!1,blending:Oo,fog:!1,...i}),sv=new Rr(Ni({map:Wr,color:16773327})),rv=new Rr(Ni({map:Wr,color:16722456})),ov=new be(Ni({map:z0,side:Pe})),Vg=new be(Ni({map:Hg,side:Pe,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),Gg=(()=>{let i=[],t=[],e=[];for(let s of[-1,1]){let r=i.length/3;i.push(s*1.5,-.12,-11,s*1.5,-.12,11,s*5.6,-.5,11,s*5.6,-.5,-11),t.push(0,1,1,1,1,0,0,0),e.push(r,r+1,r+2,r,r+2,r+3)}let n=new ge;return n.setAttribute("position",new Ht(i,3)),n.setAttribute("uv",new Ht(t,2)),n.setIndex(e),n})(),N0=()=>{let i=new mt(Gg,Vg);return i.renderOrder=2,i};var av=new W;function F0(i,t){let e=new Me(4.6,17).rotateX(-Math.PI/2).translate(0,.09,-8.8),n=new yn(e,new be(Ni({map:z0,opacity:.5,side:Pe,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),t);n.count=0,n.frustumCulled=!1,n.renderOrder=2;let s=new ge,r=new Float32Array(t*12),o=new Float32Array(t*12);s.setAttribute("position",new Ye(r,3)),s.setAttribute("color",new Ye(o,3)),s.setDrawRange(0,0);let a=new Os({map:Wr,size:1.7,vertexColors:!0,...Ni({})});a.onBeforeCompile=u=>{u.vertexShader=u.vertexShader.replace("#include <logdepthbuf_vertex>",`gl_PointSize=max(gl_PointSize,4.0);
#include <logdepthbuf_vertex>`)};let l=new Pr(s,a);l.frustumCulled=!1,i.add(n,l);let c=0,h=0;return{zac(u,f){c=h=0;for(let p of[n,l])p.position.set(u,0,f)},auto(u,f,p,d,g,x,m,v,_){if(c>=t)return;n.setMatrixAt(c++,u);let y=(v*g+_*x)/(Math.hypot(v,_)||1),U=y>0,R=U?1:-1,P=Math.min(1,Math.abs(y)*1.6);for(let L of[-.66,.66])r.set([f+g*m*R-x*L,p+(U?.66:.8),d+x*m*R+g*L],h*3),o.set(U?[P,P*.92,P*.74]:[P*.75,P*.08,P*.04],h*3),h++},hotovo(){n.count=c,n.instanceMatrix.needsUpdate=!0,s.setDrawRange(0,h),s.attributes.position.needsUpdate=s.attributes.color.needsUpdate=!0}}}var k0=new Os({map:Wr,color:16763267,size:6,...Ni({})});k0.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <logdepthbuf_vertex>",`gl_PointSize=max(gl_PointSize,7.0);
#include <logdepthbuf_vertex>`)};var Wg=new be(Ni({map:Wr,color:16758629,opacity:.42,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));function O0(i){let t=new ne,e=new Float32Array(i.length*3),n=[],s=[],r=[],o=9;i.forEach(([h,u,f,p],d)=>{e.set([h,u,f],d*3);let g=n.length/3;Array.isArray(p[0])?n.push(...p[0],...p[1],...p[2],...p[3]):n.push(h-o,p[0]+.14,f-o,h+o,p[1]+.14,f-o,h+o,p[2]+.14,f+o,h-o,p[3]+.14,f+o),s.push(0,0,1,0,1,1,0,1),r.push(g,g+2,g+1,g,g+3,g+2)});let a=new ge;a.setAttribute("position",new Ye(e,3));let l=new ge;l.setAttribute("position",new Ht(n,3)),l.setAttribute("uv",new Ht(s,2)),l.setIndex(r);let c=new mt(l,Wg);return c.renderOrder=1,t.add(new Pr(a,k0),c),t}var Xr=[{l:4.2},{l:4.7},{l:5.6},{l:8.5},{l:11.8}],ba=[15330028,12172738,2764081,6120555,10231583,2047866,3104575,13218426,8006172,4157338],as=16777215,En=1054235,Xg=855310,Bn=1776670;function Ea(i,t,e,n=.32){for(let s of[-1,1])for(let r of e)i.rod([s*(t-.2),n,r],[s*(t+.005),n,r],n,Xg,14),i.rod([s*(t+.005),n,r],[s*(t+.012),n,r],n*.6,9343636,10)}function eh(i,t,e,n,s=0){let r=t.length;for(let a=0;a<r;a++){let[l,c]=t[a],[h,u]=t[(a+1)%r],f=p=>e-s*Math.max(0,p-.9);i.quad([-f(c),c,l],[-f(u),u,h],[f(u),u,h],[f(c),c,l],n)}let o=[t.reduce((a,l)=>a+l[0],0)/r,t.reduce((a,l)=>a+l[1],0)/r];for(let a of[-1,1])for(let l=0;l<r;l++){let[c,h]=t[l],[u,f]=t[(l+1)%r],p=m=>a*(e-s*Math.max(0,m-.9)),d=[p(h),h,c],g=[p(f),f,u],x=[p(o[1]),o[1],o[0]];a>0?i.tri(x,d,g,n):i.tri(x,g,d,n)}}function Ma(i){let t=new Ft,e=i?2.35:2.1,n=.88,s=i?e-.12:e-.35;eh(t,[[-e,.32],[-e,.68],[-e+.12,.8],[-.98,.98],[e-.06,1],[e,.75],[e,.32]],n,as),eh(t,[[-1,.95],[-.32,1.42],[s-.55,1.46],[s,.98]],n-.03,as,.24);let r=(o,a,l)=>[l*(n-.02-.24*Math.max(0,a-.9)),a,o];for(let o of[-1,1]){let a=[r(-.86,1.01,o),r(s-.14,1.01,o),r(s-.6,1.38,o),r(-.32,1.38,o)];o>0?t.quad(a[1],a[0],a[3],a[2],En):t.quad(...a,En),t.box(o*(n-.05),1.18,.32,.06,.4,.06,as),t.box(o*(n+.06),1.03,-.72,.14,.1,.08,Bn)}t.quad([.74,1.01,-.95],[-.74,1.01,-.95],[-.68,1.385,-.4],[.68,1.385,-.4],En),t.quad([-.72,1.03,s+0],[.72,1.03,s+0],[.66,1.4,s-.52],[-.66,1.4,s-.52],En),t.box(0,.36,-e,1.7,.16,.08,Bn).box(0,.36,e,1.7,.16,.08,Bn).box(0,.56,-e-.005,.8,.12,.03,Bn).box(0,.5,e+.01,.5,.11,.02,as);for(let o of[-1,1])t.box(o*.66,.66,-e+0,.32,.13,.06,16053486).box(o*.7,.78,e-.02,.24,.16,.06,11541524);return Ea(t,n,[-1.32,1.3]),t.build()}function qg(){let i=new Ft,t=.98;eh(i,[[-2.8,.4],[-2.8,.95],[-2.2,1.25],[-1.55,2.2],[2.75,2.25],[2.8,.4]],t,as),i.quad([.86,1.32,-2.17],[-.86,1.32,-2.17],[-.84,2.08,-1.65],[.84,2.08,-1.65],En);for(let e of[-1,1])i.box(e*.985,1.68,-1.05,.02,.56,.8,En).box(e*1.08,1.45,-1.75,.16,.3,.1,Bn).box(e*.75,.86,-2.79,.3,.2,.06,16053486).box(e*.88,1.15,2.8,.14,.5,.04,11541524);return i.box(0,.45,-2.8,1.9,.25,.1,Bn).box(0,.45,2.8,1.9,.2,.1,Bn),Ea(i,t,[-1.85,1.75],.35),i.build()}function Yg(){let i=new Ft;i.box(0,2.15,.95,2.45,2.5,6.3,15263972).box(0,.85,.6,.9,.2,7,Bn).box(0,1.75,-3.35,2.3,2.1,1.7,as).box(0,2.15,-4.21,2.05,.85,.04,En).box(0,.75,-4.2,2.3,.35,.12,Bn);for(let t of[-1,1])i.box(t*1.16,2.1,-3.55,.02,.7,.8,En).box(t*1.3,2.1,-4.1,.2,.5,.12,Bn).box(t*.85,.98,-4.23,.35,.18,.05,16053486).box(t*1,.9,4.12,.3,.16,.05,11541524);return Ea(i,1.2,[-3.2,1.9,2.95],.48),i.build()}function Zg(){let i=new Ft,t=1.27;i.box(0,1.75,0,2.54,2.75,11.8,as).box(0,.45,0,2.5,.2,11.7,Bn).box(0,1.95,-5.905,2.3,1.5,.03,En).box(0,2.1,5.905,2.1,1.1,.03,En).box(0,2.92,-5.91,1.5,.24,.03,14191134);for(let e of[-1,1]){for(let n=0;n<7;n++)i.box(e*1.275,2.1,-4.6+n*1.55,.02,1.05,1.4,En);i.box(e*1,.85,-5.91,.35,.2,.04,16053486).box(e*1.1,1,5.91,.2,.4,.04,11541524)}for(let e of[-4.9,.6])i.box(1.28,1.6,e,.025,2.1,1.1,En);return Ea(i,t,[-3.3,2.7],.48),i.build()}var Ks=class{constructor(t,e,n=!0){this.scene=t,this.max=e,this.mat=new ae({vertexColors:!0,roughness:.35,metalness:.25}),this.m=[Ma(!1),Ma(!0),qg(),Yg(),Zg()].map(o=>{let a=new yn(o,this.mat,e);return a.count=0,a.frustumCulled=!1,a.castShadow=n,a.receiveShadow=!0,a.setColorAt(0,new Ut(1,1,1)),t.add(a),a});let s=new Ft;for(let o of[-1,1])s.box(o*.66,.66,0,.3,.14,.02,16774095);let r=new Ft;for(let o of[-1,1])r.box(o*.7,.8,0,.24,.14,.02,16720400);this.lm=[s,r].map(o=>{let a=new yn(o.build(),new be({vertexColors:!0,fog:!1}),e*2);return a.count=0,a.frustumCulled=!1,t.add(a),a}),this.sv=F0(t,e),this._m=new bt,this._q=new ke,this._e=new Ve(0,0,0,"YXZ"),this._p=new W,this._1=new W(1,1,1),this._c=new Ut}draw(t,e,n,s,r){this.sv.zac(e,n);let o=this.m.map(()=>0),a=new W,l=0;for(let c of t){if(o[c.k]>=this.max)continue;let h=o[c.k]++,u=this.m[c.k];if(this._q.setFromEuler(this._e.set(c.p||0,c.a,0)),this._m.compose(this._p.set(c.x-e,c.y,c.z-n),this._q,this._1),u.setMatrixAt(h,this._m),u.setColorAt(h,this._c.setHex(c.c)),s&&!c.off&&l<this.max*2){let f=Xr[c.k].l/2+.03,p=-Math.sin(c.a),d=-Math.cos(c.a),g=r?r.x-c.x:1,x=r?r.z-c.z:1;g*g+x*x<14e5&&(this._m.compose(a.set(c.x-e+p*f,c.y,c.z-n+d*f),this._q,this._1),this.sv.auto(this._m,c.x-e,c.y+(c.k>1?.2:0),c.z-n,p,d,f+.05,g,x));for(let[m,v]of[[0,1],[1,-1]])this._m.compose(a.set(c.x-e+p*f*v,c.y+(c.k>1?.2:0),c.z-n+d*f*v),this._q,this._1),this.lm[m].setMatrixAt(l,this._m);l++}}this.sv.hotovo(),this.m.forEach((c,h)=>{c.count=o[h],c.position.set(e,0,n),c.instanceMatrix.needsUpdate=!0,c.instanceColor.needsUpdate=!0}),this.lm.forEach(c=>{c.count=l,c.position.set(e,0,n),c.instanceMatrix.needsUpdate=!0})}clear(){this.sv.zac(0,0),this.sv.hotovo();for(let t of[...this.m,...this.lm])t.count=0}};var hn=2369578,nh=7224105,V0=4153162,$g=12172731,jn=9278356;function js(i,t,e=2.7){let n=new Ft,s=i/2-.62;n.box(0,1.05,0,.5,.34,2*s,hn).box(0,1.13,0,e,.1,2*s,hn);for(let r of[-1,1]){n.box(r*(e/2-.06),1.08,0,.12,.26,2*s,t);for(let o of[-1,1])n.rod([r*.875,1.05,o*s],[r*.875,1.05,o*(i/2-.07)],.09,hn,12).rod([r*.875,1.05,o*(i/2-.07)],[r*.875,1.05,o*(i/2-.01)],.23,3883075,16),n.box(r*(e/2-.12),.62,o*(s-.35),.3,.03,.36,hn).box(r*(e/2-.02),.8,o*(s-.35),.03,.4,.03,hn)}for(let r of[-1,1])n.box(0,1.05,r*s,e,.36,.1,t),n.rod([0,1,r*s],[0,.95,r*(i/2+.05)],.05,hn,8).rod([0,1,r*(i/2)],[0,.6,r*(i/2-.02)],.035,hn,8),n.rod([.4,.98,r*s],[.36,.6,r*(i/2-.1)],.028,hn,6);return n.box(.7,.75,.8,.5,.3,.7,3356730).rod([-.5,.72,-.9],[-.5,.72,.5],.17,4870227,12),n}function Jg(i,t,e,n,s,r,o){let l=Math.round(e/.55),c=[],h=new Ut(r);for(let u=0;u<=l;u++){c.push([]);for(let f=0;f<=9;f++){let p=Math.abs(f/9*2-1),d=Math.abs(u/l*2-1);c[u].push(n+s*(1-p*p)*(1-d**6)*(.72+.28*Math.sin(u*.9)**2)+(o()-.5)*.16)}}for(let u=0;u<l;u++)for(let f=0;f<9;f++){let p=y=>-t/2+t*y/9,d=y=>-e/2+e*y/l,g=[p(f),c[u][f],d(u)],x=[p(f+1),c[u][f+1],d(u)],m=[p(f+1),c[u+1][f+1],d(u+1)],v=[p(f),c[u+1][f],d(u+1)],_=y=>h.clone().multiplyScalar(y).getHex();i.tri(g,v,m,_(.75+o()*.5)),i.tri(g,m,x,_(.75+o()*.5))}}function B0(i,t,e,n,s){let r=bn(i*100|0),o=js(i,t),a=i-1.3,l=1.18,c=l+e;o.box(0,l,0,2.7,.06,a,3811874);for(let h of[-1,1]){o.box(h*1.4,(l+c)/2,0,.05,e,a,t).box(h*1.43,c,0,.12,.1,a+.06,t);for(let u=0;u<=9;u++)o.box(h*1.45,(l+c)/2,-a/2+a*u/9,.09,e,.09,t);for(let u of[-.22,.22])for(let f of[.25,.6])o.box(h*1.46,l+e*f,u*a,.05,.05,a*.21,2895664)}for(let h of[-1,1]){o.box(0,(l+c)/2,h*a/2,2.84,e,.05,t).box(0,c,h*a/2,2.9,.1,.1,t);for(let u of[-.9,-.3,.3,.9])o.box(u,(l+c)/2,h*(a/2+.05),.08,e,.07,t)}return Jg(o,2.74,a-.06,c-.3,s,n,r),o}function H0(i,t){let n=js(14.5,hn,2.5),s=11.6,r=2.72,o=1.42,a=(l,c)=>new bt().makeScale(o,o,.42).setPosition(0,r,l*c);n.geo(new Le(o,o,s,40,1,!0),i,new bt().makeRotationX(Math.PI/2).setPosition(0,r,0));for(let l of[-1,1])n.geo(new zn(1,32,16),i,a(s/2,l));n.geo(new Le(o+.012,o+.012,.5,40,1,!0),t,new bt().makeRotationX(Math.PI/2).setPosition(0,r,0));for(let l of[-4.4,-2.1,2.1,4.4])n.geo(new Le(o+.02,o+.02,.07,40,1,!0),jn,new bt().makeRotationX(Math.PI/2).setPosition(0,r,l));for(let l of[-4.4,4.4])for(let c of[-1,1])n.box(c*.85,1.42,l,.5,.5,.5,hn,0).box(c*.62,1.3,l,.9,.24,.4,hn);n.rod([0,r+o-.1,0],[0,r+o+.2,0],.34,i,22).rod([0,r+o+.2,0],[0,r+o+.25,0],.38,jn,22),n.box(0,r+o+.03,1.4,.7,.03,1.9,jn).box(0,r+o+.03,-1.4,.7,.03,1.9,jn);for(let l of[-1,1]){n.rod([l*.35,r+o+.5,-2.3],[l*.35,r+o+.5,2.3],.018,jn,6);for(let c of[-2.3,.9,-.9,2.3])n.rod([l*.35,r+o,c],[l*.35,r+o+.5,c],.016,jn,6)}for(let l of[-1,1]){for(let c of[-.2,.2])n.rod([l*1.52,1.2,l*.6+c],[l*.45,r+o+.1,l*.6+c],.018,jn,6);for(let c=0;c<9;c++){let h=c/9;n.rod([l*(1.52-1.07*h),1.2+(r+o-1.1)*h,l*.6-.2],[l*(1.52-1.07*h),1.2+(r+o-1.1)*h,l*.6+.2],.013,jn,6)}n.box(l*1.43,r,2.9,.02,.42,.42,15233820).box(l*1.443,r,2.9,.01,.03,.4,1118481)}return n.rod([0,.95,0],[0,1.3,0],.12,jn,12).rod([-1.2,.95,0],[1.2,.95,0],.07,jn,10),n}function Kg(){let t=nh,e=js(16.5,t),n=16.5-1.3,s=1.18,r=3.42;e.box(0,(s+r)/2,0,2.78,r-s,n,t);let o=10;for(let a=0;a<o;a++){let l=u=>{let f=u/o*Math.PI;return[Math.cos(f)*1.44,r+Math.sin(f)*.62]},c=l(a),h=l(a+1);e.quad([c[0],c[1],n/2+.05],[c[0],c[1],-n/2-.05],[h[0],h[1],-n/2-.05],[h[0],h[1],n/2+.05],11120043);for(let u of[-1,1]){let f=[[0,r,u*n/2],[c[0],c[1],u*(n/2+.03)],[h[0],h[1],u*(n/2+.03)]];e.tri(...u>0?f:[f[0],f[2],f[1]],t)}}for(let a of[-1,1]){for(let l=-n/2+.1;l<n/2;l+=.3)Math.abs(l)>1.85&&e.box(a*1.4,(s+r)/2,l,.05,r-s-.12,.13,t);for(let l of[-1,1]){e.box(a*1.44,2.3,l*.92,.07,2.1,1.8,$g);for(let c=-3;c<=3;c++)e.box(a*1.48,2.3,l*.92+c*.25,.02,2,.04,10330528);e.box(a*1.42,3.05,l*5.2,.05,.4,.9,3811874);for(let c=0;c<5;c++)e.box(a*1.45,2.9+c*.075,l*5.2,.03,.03,.86,8014392)}e.box(a*1.48,3.38,0,.06,.06,7.4,hn).box(a*1.48,1.22,0,.06,.06,7.4,hn).rod([a*1.52,1.9,0],[a*1.52,2.8,0],.025,hn,8)}for(let a of[-1,1])for(let l of[-.95,-.35,.35,.95])e.box(l,2.3,a*(n/2+.03),.09,2.2,.06,5910304);return e}function jg(){let t=js(19.74,V0,2.5),e=bn(77),n=[2056090,11743263,3111498,14256670,9080722,8006234],s=e()*6|0;for(let r of[-6.15,0,6.15]){let o=n[s=(s+1+(e()*4|0))%6],a=1.2+1.3,l=new Ut(o).multiplyScalar(.72).getHex();t.box(0,a,r,2.34,2.5,6,o);for(let c of[-1,1]){for(let h=0;h<20;h++)t.box(c*1.19,a,r-2.8+h*.295,.05,2.28,.15,o);for(let h of[-1.24,1.24])t.box(c*1.2,a+h,r,.09,.13,6.06,l);for(let h of[-1,1])t.box(c*1.18,a,r+h*3,.12,2.6,.12,l);t.box(c*1.222,a+.7,r+1.6,.012,.36,1.7,15921386);for(let h of[.3,.75])t.rod([c*h,a-1.15,r+3.04],[c*h,a+1.15,r+3.04],.02,13225423,6)}for(let c=0;c<8;c++)t.box(-1+c*.29,a,r-3.01,.15,2.3,.04,o);t.box(0,a,r+3.02,.03,2.4,.03,l)}return t}function Qg(){let t=js(19.9,nh),e=bn(31),n=[7031344,8017464,6045737,8675391];t.box(0,1.2,0,2.7,.06,19.9-1.3,4864556);for(let s of[-4.6,4.6]){for(let a of[-1,1])for(let l of[-3.4,-1.2,1.2,3.4])t.box(a*1.36,2.2,s+l,.09,2.1,.12,3883075);let r=1.42,o=7;for(let a=0;a<6;a++){for(let l=0;l<o;l++){let c=(l-(o-1)/2)*.37+(e()-.5)*.04,h=.165+e()*.035,u=4.05+e()*.25,f=n[e()*4|0],p=(e()-.5)*.2;t.rod([c,r,s-u+p],[c,r,s+u+p],h,f,9);for(let d of[-1,1])t.rod([c,r,s+d*u+p],[c,r,s+d*(u+.012)+p],h*.93,14268552,9)}r+=.325,o=a%2?7:6}}return t}function t2(){let t=js(20.4,10133666,2.7),e=bn(91),n=20.4-1.3,s=Ma(!1),r=s.attributes.position,o=s.attributes.normal,a=s.attributes.color,l=[[.75,.08,.06],[.1,.22,.5],[.82,.82,.8],[.06,.06,.07],[.35,.38,.4],[.1,.36,.2]];t.box(0,1.2,0,2.7,.05,n,5593435).box(0,2.98,0,2.7,.06,n,10133666);for(let c of[-1,1]){for(let h=0;h<=6;h++)t.box(c*1.36,2.2,-n/2+n*h/6,.09,2.1,.12,10133666);for(let h of[2.98,3.4])t.box(c*1.38,h,0,.05,.1,n,10133666)}for(let c of[1.225,3.01])for(let h=0;h<4;h++){let u=-n/2+n*(h+.5)/4,f=l[e()*6|0];for(let p=0;p<r.count;p++){t.p.push(r.getX(p),r.getY(p)+c,r.getZ(p)+u),t.n.push(o.getX(p),o.getY(p),o.getZ(p));let d=a.getX(p)>.5&&Math.abs(a.getX(p)-a.getZ(p))<.05;t.c.push(...d?f:[a.getX(p),a.getY(p),a.getZ(p)])}}return t}var Fi=(i,t,e,n,s,r,o)=>({id:i,nazov:t,napis:["",e],nakl:!0,obsad:0,roz:{len:n,bogie:s,wheel:.46,mass:r,brake:r*.85},exterier:()=>({telo:o().build()})}),ih={EAS:Fi("EAS","Vysokostenn\xFD voze\u0148 s uhl\xEDm","Eas",14.04,4.5,78e3,()=>B0(14.04,nh,1.95,1842206,.5)),FAL:Fi("FAL","V\xFDsypn\xFD voze\u0148 so \u0161trkom","Falls",12.54,3.8,8e4,()=>B0(12.54,V0,1.5,10130828,.75)),ZAS:Fi("ZAS","Cisterna","Zas",14.5,4.7,76e3,()=>H0(13225163,2382246)),ZAE:Fi("ZAE","Cisterna, \u010Dierna","Zaes",14.5,4.7,78e3,()=>H0(2500907,15233820)),GAG:Fi("GAG","Kryt\xFD voze\u0148","Gags",16.5,5.5,6e4,Kg),SGS:Fi("SGS","Plo\u0161inov\xFD voze\u0148 s kontajnermi","Sgnss",19.74,7.1,74e3,jg),RES:Fi("RES","Plo\u0161inov\xFD voze\u0148 s drevom","Roos",19.9,7.45,72e3,Qg),LAA:Fi("LAA","Voze\u0148 na aut\xE1","Laaers",20.4,7.3,38e3,t2)};var mn={B:S0,BC:A0,BDS:C0,WR:U0,AP:w0,A:R0,LE:P0,WL:I0,...ih},sh={B:"velkopriestorovy.js",AP:"velkopriestorovy.js",BC:"kupe.js",A:"kupe.js",BDS:"kupe.js",LE:"kupe.js",WL:"kupe.js",WR:"restauracny.js",...Object.fromEntries(Object.keys(ih).map(i=>[i,"nakladne.js"]))},G0=[{id:"osobny",nazov:"Osobn\xFD vlak, 8 voz\u0148ov",voz:["B","B","BC","BC","BDS","WR","AP","A"]},{id:"dlhy",nazov:"Dlh\xFD r\xFDchlik, 12 voz\u0148ov",voz:["B","B","B","B","BC","BC","BC","BDS","WR","AP","AP","A"]},{id:"ic",nazov:"IC \u0160ari\u0161, 8 voz\u0148ov",voz:["B","B","B","BC","BDS","WR","AP","A"]},{id:"nocny",nazov:"No\u010Dn\xFD r\xFDchlik, 8 voz\u0148ov",voz:["B","BC","BDS","LE","LE","WL","WL","LAA"]},{id:"nakladny",nazov:"N\xE1kladn\xFD vlak, 16 voz\u0148ov",voz:["EAS","EAS","EAS","FAL","FAL","ZAS","ZAE","ZAS","GAG","GAG","SGS","SGS","RES","RES","LAA","LAA"]},{id:"uhlie",nazov:"Uho\u013En\xFD vlak, 18 voz\u0148ov",voz:Array(18).fill("EAS")},{id:"kontajnery",nazov:"Kontajnerov\xFD vlak, 14 voz\u0148ov",voz:Array(14).fill("SGS")},{id:"cisterny",nazov:"Cisternov\xFD vlak, 14 voz\u0148ov",voz:["ZAE","ZAE","ZAS","ZAS","ZAE","ZAE","ZAS","ZAE","ZAE","ZAS","ZAS","ZAE","ZAE","ZAE"]},{id:"kratky",nazov:"Kr\xE1tky vlak, 2 vozne",voz:["B","BC"]},{id:"sam",nazov:"Len ru\u0161e\u0148",voz:[]}];var qr=new Ut,e2=i=>"#"+i.toString(16).padStart(6,"0"),rh=i=>typeof i=="string"&&/^#[0-9a-f]{6}$/i.test(i),W0=i=>parseInt(i.slice(1),16),Sa=i=>[i>>16,i>>8&255,i&255],n2=i=>{let[t,e,n]=Sa(W0(i));return(t*.299+e*.587+n*.114)/255},i2=(i,t,e)=>{let n=Math.max(...Sa(e))/Math.max(1,...Sa(t)),[s,r,o]=Sa(i).map(a=>Math.min(255,Math.round(a*n)));return s<<16|r<<8|o};function s2(i){if(i.userData.skup)return i.userData.skup;let t=i.attributes.color.array,e=new Map;for(let n=0;n<t.length;n+=3){let s=qr.setRGB(t[n],t[n+1],t[n+2]).getHex(),r=e.get(s);r||e.set(s,r=[]),r.push(n)}return i.userData.skup=e}function oh(i,t){let e=i.attributes.color,n=e.array,s=s2(i),r=i.userData.zmenene||new Set,o=new Set;for(let a of new Set([...r,...t.keys()])){let l=s.get(a);if(!l)continue;let c=t.has(a)?t.get(a):a;c!==a&&o.add(a),qr.setHex(c);for(let h of l)n[h]=qr.r,n[h+1]=qr.g,n[h+2]=qr.b}(r.size||o.size)&&(e.needsUpdate=!0),i.userData.zmenene=o}function r2(i,t){let e={};for(let n of i.farby||[])e[n.id]=[t,i.zakladFarby].map(s=>s&&s[n.id]).find(rh)||e2(n.diely[0]);return e}function X0(i,t,e){let n=r2(t,e),s=new Map;for(let r of t.farby||[])for(let o of r.diely){let a=W0(n[r.id]);s.set(o,a===r.diely[0]?o:i2(a,r.diely[0],o))}for(let r of[i.body,...i.bogies])r.traverse(o=>{o.isMesh&&o.geometry.attributes.color&&!o.material.isMeshBasicMaterial&&oh(o.geometry,s)});for(let[r,o]of i.napisy||[])r.material.color.set(n2(n[o])>.55?"#26221c":"#f0e6cc");return n}var Ta={uLit:{value:.2},uCas:{value:0}},tr=new Ue({vertexColors:!0});tr.onBeforeCompile=i=>{Object.assign(i.uniforms,Ta),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform float uLit;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vec3(1.0,0.93,0.8) * uLit;`)};tr.customProgramCacheKey=()=>"vagon";var Qs=new Ue({vertexColors:!0});Qs.onBeforeCompile=i=>{tr.onBeforeCompile(i),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 pa; uniform float uCas;
mat2 otoc(){float f=sin(uCas*0.23+pa.w*1.7)+sin(uCas*0.11+pa.w*3.1);float a=pa.w<0.5?0.0:0.42*smoothstep(0.35,1.1,abs(f))*sign(f);return mat2(cos(a),-sin(a),sin(a),cos(a));}`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
objectNormal.xz=otoc()*objectNormal.xz;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.xz=pa.xz+otoc()*(transformed.xz-pa.xz);`)};Qs.customProgramCacheKey=()=>"ludia";var q0=new ae({vertexColors:!0,roughness:.4,metalness:.08}),Y0=new ae({color:2110266,transparent:!0,opacity:.3,roughness:.05,metalness:.6,depthWrite:!1}),o2=new ae({vertexColors:!0,roughness:.08,metalness:.5}),Z0=new be({vertexColors:!0}),$0={},a2=i=>$0[i]||($0[i]=p0(i)),c2=new Ue({color:10467519,transparent:!0,opacity:.16,depthWrite:!1,side:Pe}),l2=new Me(1,1.02),wa={};function h2(i){if(wa[i])return wa[i];let t=mn[i],e=t.exterier();if(t.nove&&t.nove.size&&oh(e.telo,t.nove),t.nakl)return wa[i]={m:t,telo:e.telo,S:[],stoja:[],lezia:[],napis:J0(t)};let n=t.interier();return wa[i]={m:t,telo:e.telo,sklo:e.sklo,vn:n.b.build(),sv:t.svetla(),S:n.S,stoja:n.stoja||[],lezia:n.lezia||[],napis:J0(t)}}function J0(i){let t=[],e=(r,o,a)=>{let l=document.createElement("canvas");l.height=64;let c=l.getContext("2d");c.font="700 52px Arial",l.width=Math.ceil(c.measureText(r).width)+12,c=l.getContext("2d"),c.font="700 52px Arial",c.fillStyle=a,c.textBaseline="middle",c.fillText(r,6,34);let h=new Se(l);return h.colorSpace=de,h.anisotropy=8,[new Me(o*l.width/64,o),new ae({map:h,transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2})]},n=i.napis[0]?e(i.napis[0],.3,"#b3151b"):null,s=e(i.napis[1],i.jedia?.24:.16,"#f0e6cc");for(let r of[-1,1]){if(n)for(let o of[-1,1])t.push([n,r,2.55,o*10.5]);t.push([s,r,i.nakl?1.08:i.jedia?1.78:1.35,i.nakl?-i.roz.len*.24:0])}return t}var K0={},Aa=class{constructor(t,e){this.scene=t,this.net=e,this.voz=[],this.P=[],this.H=this.T=null,this.L=0,this.car=0,this.det=!0;let n=this.sc=new an;this.hemi=new Di(16777215,10129796,1),this.sun=new Ui(16777215,1),this.koren=new ne,n.add(this.hemi,this.sun,this.koren),this.spr=[Vr(Qs),Vr(Qs)],this.con={car:1,z:-6,x:0,dir:1,pauza:0,krok:0,w:1,ry:0}}set(t,e){for(let s of this.voz)this.scene.remove(s.G,...s.B),s.hum&&!this.spolu&&s.hum.dispose();this.loko=e;let n=e.len/2;this.voz=t.map((s,r)=>{let o=h2(s),a=o.m.roz||Mn;if(o.m.nakl){let R=new ne,P=new mt(o.telo,q0);P.castShadow=P.receiveShadow=!0,R.add(P);for(let[[E,A],Z,b,T]of o.napis){let D=new mt(E,A);D.position.set(Z*1.362,b,T),D.rotation.y=Z*Math.PI/2,R.add(D)}let L=[Hr(),Hr()],S={t:o,z:a,G:R,B:L,dv:[],seats:[],n:0,D:n+a.len/2,vnut:[]};return this.scene.add(R,...L),n+=a.len,S}let l=new ne,c=this.spolu&&K0[s],h,u,f;if(c)({L:h,seats:u,hum:f}=c);else{let R=bn(100+r*17);h=new Js(50+r*31),u=o.S.map(P=>({...P,plne:R()<o.m.obsad}));for(let P of u)P.plne&&h.sedi(P.x,st,P.z,P.ry,o.m.jedia?R()<.7?"je":"kava":null);for(let[P,L,S]of o.lezia)R()<o.m.lozka&&h.lezi(P,L,S);for(let[P,L,S,E]of o.stoja)h.stoji(P,st,L,S,E);f=h.build(),this.spolu&&(K0[s]={L:{n:h.n},seats:u,hum:f})}let p=new mt(o.telo,q0),d=new mt(o.sklo,Y0),g=new mt(o.vn,tr),x=new mt(f,Qs),m=new mt(o.sv,Z0);p.castShadow=p.receiveShadow=g.castShadow=g.receiveShadow=x.receiveShadow=!0,d.renderOrder=3,l.add(p,d,g,x,m,N0());for(let[[R,P],L,S,E]of o.napis){let A=new mt(R,P);A.position.set(L*1.418,S,E),A.rotation.y=L*Math.PI/2,l.add(A)}let v=[Hr(),Hr()];this.scene.add(l,...v);let _=new ne,y=[];_.add(new mt(o.vn,tr),new mt(f,Qs),new mt(o.sv,Z0));for(let R of[-1,1]){let[P,L]=o.m.zad[R<0?0:1];for(let[S,E,A,Z,b]of[[0,.84,R*11.935,.8,1],[(P+L)/2,+(L-P).toFixed(2),R*10.6,-Math.min(L-P-.05,.86),0]]){let T=new ne,D=new mt(l2,c2);D.scale.x=E-.24,D.position.y=st+1.35,D.renderOrder=4,T.add(new mt(a2(E),tr),D),T.position.set(S,0,A),_.add(T),y.push({k:T,x:S,z:A,posun:Z,prechod:b,o:0,chce:0})}}let U={t:o,z:a,G:l,B:v,I:_,dv:y,hum:f,seats:u,n:h.n,D:n+Mn.len/2,vnut:[g,x,m],sklo:d};return n+=Mn.len,U}),this.len=n+e.len/2,this.L=2*e.bogie,this.voz.length&&(this.L=e.bogie+this.voz[this.voz.length-1].D+this.voz[this.voz.length-1].z.bogie),this.mass=this.voz.reduce((s,r)=>s+r.z.mass,e.mass),this.brake=this.voz.reduce((s,r)=>s+r.z.brake,e.brake),this.spocitaj(),this.car=0,Object.assign(this.con,{car:1,z:-6,dir:1,pauza:0}),this.detail(this.det)}spocitaj(){let t=0;for(;this.voz[t]&&!this.voz[t].t.m.nakl;)t++;this.osob=t}detail(t){this.det=t;for(let e of this.voz)e.sklo&&(e.sklo.material=t?Y0:o2)}get ludi(){return this.voz.reduce((t,e)=>t+e.n,0)}place(t,e){this.H={...t},this.T={...t},this.P=[{e:t.e,d:t.d}];let n=this.L;e||(n-=this.vpred(n/2)),n-=this.vzad(n),n>.01&&this.vpred(n)}zPolohy(t){this.P=t.P.map(([n,s])=>({e:n,d:s})),this.H={e:t.e,s:Math.min(t.s,this.net.edges[t.e].len),d:t.d};let e=this.P.length-1;for(;e>=0&&(this.P[e].e!==t.e||this.P[e].d!==t.d);)e--;e<0?this.P=[{e:t.e,d:t.d}]:this.P.length=e+1,this.T=this.at(this.L)}blizko(t){let e=t.position;for(let n of this.voz){let s=this.det&&Math.hypot(n.G.position.x-e.x,n.G.position.y-e.y,n.G.position.z-e.z)<190;for(let r of n.vnut)r.visible=s}}vpred(t,e){return Math.abs(this.net.move(this.H,t,e,n=>this.P.push({e:n.e,d:n.d})))}vzad(t,e){return Math.abs(this.net.move(this.T,-t,e,n=>this.P.unshift({e:n.e,d:n.d})))}move(t,e){let n=t>0?this.vpred(t,e):this.vzad(-t,e),s=this.P;if(t>0)for(this.T=this.at(this.L);s.length>1&&s[0]!==this.T.p;)s.shift();else for(this.H=this.od(this.L);s.length>1&&s[s.length-1]!==this.H.p;)s.pop();return n}at(t){let e=this.P,n=e.length-1,s=this.H.s;for(;;){let r=e[n],o=this.net.edges[r.e],a=r.d>0?s:o.len-s;if(t<=a||!n)return{e:r.e,d:r.d,s:Math.max(0,Math.min(o.len,s-r.d*t)),p:r};t-=a,n--;let l=e[n],c=this.net.edges[l.e];s=l.d>0?c.len:0}}od(t){let e=this.P,n=0,s=this.T.s;for(;;){let r=e[n],o=this.net.edges[r.e],a=r.d>0?o.len-s:s;if(t<=a||n===e.length-1)return{e:r.e,d:r.d,s:Math.max(0,Math.min(o.len,s+r.d*t)),p:r};t-=a,n++;let l=e[n];s=l.d>0?0:this.net.edges[l.e].len}}obeh(){this.ids=null;let t=s=>({e:s.e,s:s.s,d:-s.d}),e=this.H;this.H=t(this.T),this.T=t(e),this.P=this.P.reverse().map(s=>({e:s.e,d:-s.d})),this.voz.reverse();{let s=this.loko.len/2;for(let r of this.voz)r.D=s+r.z.len/2,s+=r.z.len}this.spocitaj();let n=this.voz.length;this.car&&(this.car=this.voz.length+1-this.car),this.con.car=n+1-this.con.car,(this.con.car>this.osob||this.con.car<1)&&Object.assign(this.con,{car:1,z:-6})}celo(t){return t>0||!this.voz.length?{l:t>0?this.H:this.T,over:this.loko.len/2-this.loko.bogie}:{l:this.T,over:this.voz[this.voz.length-1].z.len/2-this.voz[this.voz.length-1].z.bogie}}pose(t,e,n){let s={},r={},o=Math.min(1,Math.abs(n)/30);this.sklon=0;for(let[a,l]of this.voz.entries()){let c=[this.at(this.loko.bogie+l.D-l.z.bogie),this.at(this.loko.bogie+l.D+l.z.bogie)];[s,r].forEach((f,p)=>{let d=c[p];this.net.at(d.e,d.s,f),f.y=this.net.y(d.e,d.s),l.B[p].position.set(f.x,f.y,f.z),l.B[p].rotation.order="YXZ"});let h=Math.atan2(s.y-r.y,2*l.z.bogie),u=l.G;l.lim=this.net.limit(c[1].e,c[1].s),this.sklon+=h,l.B.forEach((f,p)=>{let d=p?r:s,g=c[p].d;f.rotation.set(h,Math.atan2(-d.tx*g,-d.tz*g),0);for(let x of f.userData.wheels)x.rotation.x=-e*this.loko.wheel/Mn.wheel}),u.position.set((s.x+r.x)/2,(s.y+r.y)/2+Math.sin(t*.7+a)*.005*o,(s.z+r.z)/2),u.rotation.order="YXZ",u.rotation.set(h,Math.atan2(-(s.x-r.x),-(s.z-r.z)),Math.sin(t*.27+a*1.3)*.0035*o)}}priprav(t,e){this.osob&&(this.vstup(1),t.compile(this.sc,e),this.vstup(0))}update(t,e,n,s){if(Ta.uCas.value+=t,Ta.uLit.value=.26+n*.42,!this.osob){for(let p of this.spr)p.parent&&p.parent.remove(p);return}let r=this.con,o=(p,d)=>{let g=p.t.m.os,x=1;for(;x<g.length-1&&g[x][0]<d;)x++;let m=Math.max(0,Math.min(1,(d-g[x-1][0])/(g[x][0]-g[x-1][0])));return g[x-1][1]+(g[x][1]-g[x-1][1])*m},a=this.voz[r.car-1];if(s&&s.car===r.car&&Math.hypot(s.x-r.x,s.z-r.z)<1.15)r.w+=(0-r.w)*Math.min(1,t*8),r.cil=Math.atan2(-(s.x-r.x),-(s.z-r.z));else if(r.pauza>0)r.pauza-=t,r.w+=(0-r.w)*Math.min(1,t*6),r.cil=r.str;else{r.w+=(1-r.w)*Math.min(1,t*6),r.z+=r.dir*.75*t,r.krok+=t*5.4,r.cil=r.dir>0?Math.PI:0;let p=o(a,r.z);if(r.cil+=Math.atan2((p-r.x)*-1,.6)*r.dir*-.4,r.x+=(p-r.x)*Math.min(1,t*5),Math.abs(r.z)<9&&Math.random()<t*.16&&(r.pauza=3+Math.random()*5,r.str=Math.random()<.5&&r.x<.6?-Math.PI/2:Math.PI/2),Math.abs(r.z)>(r.dir<0&&r.car===1||r.dir>0&&r.car===this.osob?11.3:12.25)){let d=r.car+r.dir;d<1||d>this.osob?(r.dir*=-1,r.z=Math.sign(r.z)*11.25,r.pauza=4,r.str=r.dir>0?Math.PI:0):(r.car=d,r.z=-r.dir*12.24,a=this.voz[d-1],r.x=0)}}let c=r.cil-r.ry;for(;c>Math.PI;)c-=6.283185;for(;c<-Math.PI;)c+=6.283185;r.ry+=c*Math.min(1,t*7);let[h,u]=this.spr;for(let p of[h,u])p.position.set(r.x,st,r.z),p.rotation.y=r.ry,p.userData.hyb(r.krok,r.w,Ta.uCas.value);h.parent!==a.G&&a.G.add(h),this.car&&Math.abs(this.car-r.car)<2?u.parent!==a.I&&a.I.add(u):u.parent&&u.parent.remove(u),this.dvere(t,s);let[f]=[e.position];for(let p of this.voz){let d=this.det&&Math.hypot(p.G.position.x-f.x,p.G.position.y-f.y,p.G.position.z-f.z)<190;for(let g of p.vnut)g.visible=d}h.visible=a.vnut[0].visible}vstup(t){if(this.car=t,this.koren.clear(),t){for(let e of[t-1,t,t-2])if(this.voz[e]&&this.voz[e].I){let n=this.voz[e].I;n.position.set(0,0,0),n.quaternion.identity(),this.koren.add(n)}}}susedia(){let t=this.voz[this.car-1].G,e=t.quaternion.clone().invert();for(let n of[this.car-2,this.car]){let s=this.voz[n];!s||!s.I||(s.I.position.copy(s.G.position).sub(t.position).applyQuaternion(e),s.I.quaternion.copy(e).multiply(s.G.quaternion))}}dvere(t,e){let n=this.con;this.voz.slice(0,this.osob).forEach((s,r)=>{let o=r+1,a=e?e.z-(o-e.car)*Mn.len:1e9,l=n.z-(o-n.car)*Mn.len;if(!(e&&Math.abs(o-e.car)>1&&Math.abs(o-n.car)>1))for(let c of s.dv){let h=c.prechod&&(c.z<0&&o===1&&!e||c.z>0&&o===this.osob),u=Math.abs(a-c.z),f=Math.abs(l-c.z),p=!h&&(u<(c.chce?1.7:1.35)||f<(c.chce?1.3:1))?1:0;if(p!==c.chce&&(c.chce=p,e&&u<9&&this.zvuk&&this.zvuk(p,(c.prechod?1:.8)/(1+u*.35))),c.o!==p){c.o=Math.max(0,Math.min(1,c.o+(p?2.1:-1.5)*t));let d=c.o*c.o*(3-2*c.o);c.k.position.x=c.x+c.posun*d}}})}can(t,e){let n=this.voz[this.car-1],s=Math.abs(e);for(let r of n.dv)if(Math.abs(e-r.z)<.2&&r.o<.6)return!1;return s>=10.65&&s<=11.6&&Math.abs(t)<1.1||s>=11.4&&s<=12.6&&Math.abs(t)<.3||n.t.m.chodba.some(r=>t>=r[0]&&t<=r[1]&&e>=r[2]&&e<=r[3])}volne(t,e){let n=null;for(let s of this.voz[this.car-1].seats)if(!s.plne){let r=Math.hypot(s.x-t,s.z-e);r<1.05&&(!n||r<n.d)&&(n={...s,d:r})}return n}svetlo(t,e,n){this.susedia();let s=t.night;this.hemi.color.copy(t.hemi.color),this.hemi.intensity=(.25+t.hemi.intensity*.95)*(1-e*.75),this.sun.color.copy(t.sun.color),this.sun.intensity=t.sun.intensity*.2*(1-e)*(1-s),this.sun.position.copy(t.dir).applyAxisAngle(Ne.DEFAULT_UP,-n).multiplyScalar(5)}};var Yr=class i{constructor(t,e,n){this.idx=t,this.base=e,this.ver=n||"",this.cell=40,this.stations=t.st.map(s=>({name:s[0],lon:s[1],lat:s[2],halt:!!s[3],x:0,z:0,on:[]})),this.clear()}clear(){this.edges=[],this.list=[],this.links=new Map,this.state=new Map,this.onEdge=new Map,this.grid=new Map,this.cells=new Map;for(let t of this.stations)t.on=[]}setOrigin(t){this.clear();let e=t.lat/1e7,n=Math.PI/180;this.raw={lat:e,lon:t.lon/1e7,kx:111412.88*Math.cos(e*n)-93.5*Math.cos(3*e*n),ky:111132.95-559.85*Math.cos(2*e*n),h0:0};for(let s of this.stations)s.x=this.X(s.lon),s.z=this.Z(s.lat);this.gen=(this.gen||0)+1}X(t){return(t/1e7-this.raw.lon)*this.raw.kx}Z(t){return-(t/1e7-this.raw.lat)*this.raw.ky}pts(t){let e=[],n=0,s=0;for(let r=0;r<t.length;r+=2)n+=t[r],s+=t[r+1],e.push([this.X(n),this.Z(s)]);return e}load(t,e,n,s){let r=this.gen,o=[];for(let[a,l,c]of this.idx.c)if(!(Math.max(Math.abs(this.X(l)-t),Math.abs(this.Z(c)-e))>n+this.idx.cs/2)){if(!this.cells.has(a)){let u={ok:0};this.cells.set(a,u),u.p=fetch(this.base+a+".json"+this.ver).then(f=>{if(!f.ok)throw new Error("HTTP "+f.status);return f.json()}).then(f=>{r===this.gen&&(u.ok=1,s(this.add(f),f))}).catch(()=>{r===this.gen&&(u.ok=-1,setTimeout(()=>{r===this.gen&&this.cells.delete(a)},5e3))})}this.cells.get(a).ok||o.push(this.cells.get(a).p)}return Promise.all(o)}add(t){let e=[];return t.e.forEach((n,s)=>{let r=t.g+s,o=this.pts(n.p),a=o.length,l=new Float64Array(a),c=new Float64Array(a),h=new Float64Array(a);for(let v=0;v<a;v++)l[v]=o[v][0],c[v]=o[v][1],v&&(h[v]=h[v-1]+Math.hypot(l[v]-l[v-1],c[v]-c[v-1]));let u=new Float64Array(a),f=Math.PI/180;for(let v=1;v<a;v++){let _=this.raw.lat-(c[v]+c[v-1])/2/this.raw.ky;u[v]=u[v-1]+Math.hypot((l[v]-l[v-1])*(111412.88*Math.cos(_*f)-93.5*Math.cos(3*_*f))/this.raw.kx,c[v]-c[v-1])}let p=h[a-1],d=v=>v/1e5*p,g=0,x=Float32Array.from(n.h,v=>(g+=v)/100);this.raw.h0||(this.raw.h0=Math.round(x[0]));for(let v=0;v<x.length;v++)x[v]-=this.raw.h0;let m={i:r,x:l,z:c,s:h,c:u,n:a,h:x,len:p,br:(n.br||[]).map(v=>v.map(d)),tu:(n.tu||[]).map(v=>v.map(d)),v:n.v.map(([v,_])=>[d(v),_]),main:n.m||0,el:!!n.el};if(this.edges[r]=m,this.list.push(m),e.push(m),n.a&&this.links.set(r*2,n.a),n.b&&this.links.set(r*2+1,n.b),n.st){let v=[];for(let[_,y]of n.st)v.push({st:_,s:d(y)}),this.stations[_].on.push({e:r,s:d(y)});this.onEdge.set(r,v)}for(let v=1;v<a;v++){let _=Math.ceil((h[v]-h[v-1])/20),y=null;for(let U=0;U<=_;U++){let R=Math.floor((l[v-1]+(l[v]-l[v-1])*U/_)/this.cell)+","+Math.floor((c[v-1]+(c[v]-c[v-1])*U/_)/this.cell);R!==y&&(y=R,this.grid.has(R)||this.grid.set(R,[]),this.grid.get(R).push([r,v,l[v-1],c[v-1],l[v],c[v]]))}}}),e}around(t,e,n){let s=Math.ceil(n/this.cell),r=Math.floor(t/this.cell),o=Math.floor(e/this.cell),a=[];for(let l=r-s;l<=r+s;l++)for(let c=o-s;c<=o+s;c++){let h=this.grid.get(l+","+c);if(h)for(let u of h)a.push(u)}return a}static segDist(t,e,n){let s=t[4]-t[2],r=t[5]-t[3],o=s*s+r*r||1e-9,a=((e-t[2])*s+(n-t[3])*r)/o;return a=a<0?0:a>1?1:a,Math.hypot(t[2]+s*a-e,t[3]+r*a-n)}zc(t,e){let n=this.edges[t],s=n.c;if(e<=0)return 0;if(e>=s[n.n-1])return n.len;let r=1,o=n.n-1;for(;r<o;){let a=r+o>>1;s[a]<e?r=a+1:o=a}return n.s[r-1]+(n.s[r]-n.s[r-1])*(e-s[r-1])/(s[r]-s[r-1]||1)}near(t,e,n,s=-1){let r=n;for(let o of this.around(t,e,n))if(o[0]!==s){let a=i.segDist(o,t,e);a<r&&(r=a)}return r}at(t,e,n={}){let s=this.edges[t],r=1,o=s.n-1;for(;r<o;){let c=r+o>>1;s.s[c]<e?r=c+1:o=c}let a=s.s[r]-s.s[r-1]||1e-9,l=(e-s.s[r-1])/a;return n.tx=(s.x[r]-s.x[r-1])/a,n.tz=(s.z[r]-s.z[r-1])/a,n.x=s.x[r-1]+(s.x[r]-s.x[r-1])*l,n.z=s.z[r-1]+(s.z[r]-s.z[r-1])*l,n}y(t,e){let n=this.edges[t],s=n.h.length-1,r=Math.max(0,Math.min(s-1e-6,e/n.len*s)),o=Math.floor(r);return n.h[o]+(n.h[o+1]-n.h[o])*(r-o)}yNear(t,e,n=60){let s=n,r=null;for(let o of this.around(t,e,n)){let a=i.segDist(o,t,e);if(a<s){s=a;let l=this.edges[o[0]],c=o[4]-o[2],h=o[5]-o[3],u=c*c+h*h||1e-9,f=Math.max(0,Math.min(1,((t-o[2])*c+(e-o[3])*h)/u));r=this.y(o[0],l.s[o[1]-1]+Math.sqrt(u)*f)}}return r}limit(t,e){let n=this.edges[t].v,s=n[0][1];for(let r of n)r[0]<=e&&(s=r[1]);return s}next(t){let e=this.links.get(t);if(!e)return-1;let n=e[Math.min(this.state.get(t)||0,e.length-1)];return this.edges[n>>1]?n:-2}move(t,e,n,s){let r=Math.abs(e),o=Math.sign(e);for(;r>0;){let a=t.d*o,l=this.edges[t.e],c=a>0?l.len-t.s:t.s;if(r<=c){t.s+=a*r,r=0;break}r-=c;let h=t.e*2+(a>0?1:0),u=this.next(h);if(u<0){t.s=a>0?l.len:0;break}let f=this.links.get(u);if(f){let d=f.indexOf(h);d>=0&&this.state.set(u,d)}n&&n(f&&f.length>1||this.links.get(h).length>1),t.e=u>>1;let p=u&1;t.s=p?this.edges[t.e].len:0,t.d=(p?-1:1)*o,s&&s(t)}return o*(Math.abs(e)-r)}ahead(t,e,n){let s=[],r=t.e,o=t.s,a=t.d*e,l=0;for(;l<n&&s.length<200;){let c=this.edges[r],h=a>0?c.len-o:o,u=r*2+(a>0?1:0),f=this.links.get(u)||null;s.push({e:r,from:o,sign:a,d0:l,len:h,key:u,opts:f}),l+=h;let p=this.next(u);if(p<0){s.open=p===-2;break}r=p>>1,a=p&1?-1:1,o=p&1?this.edges[r].len:0}return s}leftRight(t){let e=this.links.get(t),n=t>>1,s=t&1,r=this.edges[n],o=this.at(n,s?r.len:0),a=s?1:-1,l=o.tx*a,c=o.tz*a;return e.filter(h=>this.edges[h>>1]).map(h=>{let u=e.indexOf(h),f=this.edges[h>>1],p=Math.min(30,f.len),d=this.at(h>>1,h&1?f.len-p:p);return{i:u,a:Math.atan2(l*(d.z-o.z)-c*(d.x-o.x),l*(d.x-o.x)+c*(d.z-o.z))}}).sort((h,u)=>h.a-u.a)}};var u2=["lavicka","lampast","tabula","pristresok","strecha"],f2=["zastavka","stlp","kontajner"],Pv=["dom","stanica","stoziar","znacka","lampa","strom",...u2,...f2],j0={kolaje:1,trakcia:2,navestidla:3,stanice:4,domy:5,stromy:6,upravy:7};function Hn(i,t){this.x=i,this.y=t}Hn.prototype={clone(){return new Hn(this.x,this.y)},add(i){return this.clone()._add(i)},sub(i){return this.clone()._sub(i)},multByPoint(i){return this.clone()._multByPoint(i)},divByPoint(i){return this.clone()._divByPoint(i)},mult(i){return this.clone()._mult(i)},div(i){return this.clone()._div(i)},rotate(i){return this.clone()._rotate(i)},rotateAround(i,t){return this.clone()._rotateAround(i,t)},matMult(i){return this.clone()._matMult(i)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(i){return this.x===i.x&&this.y===i.y},dist(i){return Math.sqrt(this.distSqr(i))},distSqr(i){let t=i.x-this.x,e=i.y-this.y;return t*t+e*e},angle(){return Math.atan2(this.y,this.x)},angleTo(i){return Math.atan2(this.y-i.y,this.x-i.x)},angleWith(i){return this.angleWithSep(i.x,i.y)},angleWithSep(i,t){return Math.atan2(this.x*t-this.y*i,this.x*i+this.y*t)},_matMult(i){let t=i[0]*this.x+i[1]*this.y,e=i[2]*this.x+i[3]*this.y;return this.x=t,this.y=e,this},_add(i){return this.x+=i.x,this.y+=i.y,this},_sub(i){return this.x-=i.x,this.y-=i.y,this},_mult(i){return this.x*=i,this.y*=i,this},_div(i){return this.x/=i,this.y/=i,this},_multByPoint(i){return this.x*=i.x,this.y*=i.y,this},_divByPoint(i){return this.x/=i.x,this.y/=i.y,this},_unit(){return this._div(this.mag()),this},_perp(){let i=this.y;return this.y=this.x,this.x=-i,this},_rotate(i){let t=Math.cos(i),e=Math.sin(i),n=t*this.x-e*this.y,s=e*this.x+t*this.y;return this.x=n,this.y=s,this},_rotateAround(i,t){let e=Math.cos(i),n=Math.sin(i),s=t.x+e*(this.x-t.x)-n*(this.y-t.y),r=t.y+n*(this.x-t.x)+e*(this.y-t.y);return this.x=s,this.y=r,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:Hn};Hn.convert=function(i){if(i instanceof Hn)return i;if(Array.isArray(i))return new Hn(+i[0],+i[1]);if(i.x!==void 0&&i.y!==void 0)return new Hn(+i.x,+i.y);throw new Error("Expected [x, y] or {x, y} point format")};var ah=class{constructor(t,e,n,s,r){for(this.properties=Object.create(null),this.extent=n,this.type=0,this.id=void 0,this._pbf=t,this._geometry=-1,this._keys=s,this._values=r;t.pos<e;){let o=t.readVarint();if(o===8)this.id=t.readVarint();else if(o===18){let a=t.readVarint()+t.pos;for(;t.pos<a;){let l=s[t.readVarint()],c=r[t.readVarint()];this.properties[l]=c}}else o===24?this.type=t.readVarint():(o===34&&(this._geometry=t.pos),t.skip(o))}}loadGeometry(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=[],s,r=1,o=0,a=0,l=0;for(;t.pos<e;){if(o<=0){let c=t.readVarint();if(r=c&7,o=c>>3,o===0)continue}if(o--,r===1)a+=t.readSVarint(),l+=t.readSVarint(),s&&n.push(s),s=[new Hn(a,l)];else if(r===2)a+=t.readSVarint(),l+=t.readSVarint(),s&&s.push(new Hn(a,l));else if(r===7)s&&s.push(s[0].clone());else throw new Error(`unknown command ${r}`)}return s&&n.push(s),n}bbox(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=1,s=0,r=0,o=0,a=1/0,l=-1/0,c=1/0,h=-1/0;for(;t.pos<e;){if(s<=0){let u=t.readVarint();if(n=u&7,s=u>>3,s===0)continue}if(s--,n===1||n===2)r+=t.readSVarint(),o+=t.readSVarint(),r<a&&(a=r),r>l&&(l=r),o<c&&(c=o),o>h&&(h=o);else if(n!==7)throw new Error(`unknown command ${n}`)}return[a,c,l,h]}toGeoJSON(t,e,n){let s=this.extent*Math.pow(2,n),r=this.extent*t,o=this.extent*e,a=this.loadGeometry();function l(f){return[(f.x+r)*360/s-180,360/Math.PI*Math.atan(Math.exp((1-(f.y+o)*2/s)*Math.PI))-90]}function c(f){return f.map(l)}let h;if(this.type===1){let f=[];for(let d of a)f.push(d[0]);let p=c(f);h=f.length===1?{type:"Point",coordinates:p[0]}:{type:"MultiPoint",coordinates:p}}else if(this.type===2){let f=a.map(c);h=f.length===1?{type:"LineString",coordinates:f[0]}:{type:"MultiLineString",coordinates:f}}else if(this.type===3){let f=d2(a),p=[];for(let d of f)p.push(d.map(c));h=p.length===1?{type:"Polygon",coordinates:p[0]}:{type:"MultiPolygon",coordinates:p}}else throw new Error("unknown feature type");let u={type:"Feature",geometry:h,properties:this.properties};return this.id!=null&&(u.id=this.id),u}};ah.types=["Unknown","Point","LineString","Polygon"];function d2(i){let t=i.length;if(t<=1)return[i];let e=[],n,s;for(let r=0;r<t;r++){let o=p2(i[r]);o!==0&&(s===void 0&&(s=o<0),s===o<0?(n&&e.push(n),n=[i[r]]):n&&n.push(i[r]))}return n&&e.push(n),e}function p2(i){let t=0;for(let e=0,n=i.length,s=n-1,r,o;e<n;s=e++)r=i[e],o=i[s],t+=(o.x-r.x)*(r.y+o.y);return t}var zv=typeof TextDecoder>"u"?null:new TextDecoder("utf-8");var m2={leto:[["#b39a50",1.9,"#bfa353"],["#c0a75c",2,"#c9ad5c"],["#4f6a2b",2.7,"#557a2a",.75],["#a8a057",1.6,"#b0a558"],["#5a7a30",1.1,"#5f8a2e"],["#b49c62",.42,"#bfa566",.25,"balik"],["#a8922c",1.6,"#d6ae1e",.75],["#54682f",.9,"#4f7a2c",.75],["#7a6146",0]],jar:[["#4f8430",.9,"#4f9a2c",.25],["#5c9038",.75,"#5fa534",.25],["#765d43",0],["#c6b01f",1.8,"#e0c61c",.5],["#806749",0],["#568a32",.9,"#58963a"],["#7a6245",.4,"#5fa03a",.75],["#649540",.7,"#68a83c",.25],["#6b5540",0]],jesen:[["#a58f5b",.42,"#b59a5c",.25,"balik"],["#654f39",0],["#5a4634",0],["#94793f",2.5,"#a5864a",.75],["#6a6b3a",.32,"#5f9036",.25],["#5f7a38",.4,"#5a9434",.25],["#64783a",.8,"#6d8238"],["#705840",0],["#ab9560",.4,"#b89e62",.25]],zima:[["#58452f",0],["#64503a",0],["#5a6a38",.34,"#4f7a30",.25],["#4f6434",.36,"#4a7430",.25],["#948055",.4,"#a88f58",.25],["#87734a",.36,"#9c8450",.25],["#6f6a42",.45,"#7c7444"],["#523f2d",0],["#7d6845",.4,"#8f7748",.75]]},x2=m2.leto;var ch={uSn:{value:new ie(9999,0)},uAlt:{value:0},uRok:{value:new W(0,0,0)},uMok:{value:0},uKraj:{value:0}},lh=`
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
}`;function g2(i,t,e,n=!0){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Se(s);return n&&(r.colorSpace=de),r.anisotropy=8,r}function er(i,t){let e=Qn(i==="needle"||i==="mak"?11:23);return g2(256,256,(n,s)=>{if(n.clearRect(0,0,s,s),i==="needle"||i==="mak"){let r=i==="needle"?[52,84,44]:t==="zima"?null:t==="jesen"?[186,138,38]:t==="jar"?[116,158,62]:[92,128,58],o=(a,l,c,h,u)=>{let f=a+Math.cos(c)*h,p=l+Math.sin(c)*h;if(n.strokeStyle=r?"#4a3a28":"#7a6650",n.lineWidth=(r?2.5:4.5)-u,n.beginPath(),n.moveTo(a,l),n.lineTo(f,p),n.stroke(),r)for(let d=0;d<h/1.6;d++){let g=d/(h/1.6),x=a+(f-a)*g,m=l+(p-l)*g,v=.7+e()*.5;n.strokeStyle=`rgb(${r[0]*v|0},${r[1]*v|0},${r[2]*v|0})`,n.lineWidth=1.8;for(let _ of[-1,1]){let y=c+_*(.7+e()*.4),U=9+e()*7;n.beginPath(),n.moveTo(x,m),n.lineTo(x+Math.cos(y)*U,m+Math.sin(y)*U),n.stroke()}}if(u<1)for(let d=1;d<9;d++)for(let g of[-1,1])o(a+(f-a)*d/9,l+(p-l)*d/9,c+g*.85,h*.42*(1.1-d/9),u+1)};o(6,s/2,0,s-24,0)}else if(i==="tuft")for(let r=0;r<34;r++){let o=e()*6.28,a=Math.sqrt(e())*s*.3,l=s/2+Math.cos(o)*a,c=s/2+Math.sin(o)*a,h=.62+e()*.55;for(let u=0;u<46;u++){let f=e()*6.28,p=s*(.09+e()*.09);n.strokeStyle=`rgb(${66*h*(.85+e()*.3)|0},${100*h|0},${52*h|0})`,n.lineWidth=2,n.beginPath(),n.moveTo(l,c),n.lineTo(l+Math.cos(f)*p,c+Math.sin(f)*p),n.stroke()}}else if(t==="zima"){let r=(o,a,l,c,h)=>{let u=o+Math.cos(l)*c,f=a+Math.sin(l)*c,p=.8+e()*.4;if(n.strokeStyle=`rgb(${122*p|0},${108*p|0},${94*p|0})`,n.lineWidth=h,n.beginPath(),n.moveTo(o,a),n.lineTo(u,f),n.stroke(),c>16)for(let d=0;d<3;d++){let g=.35+e()*.65;r(o+(u-o)*g,a+(f-a)*g,l+(e()-.5)*1.9,c*(.45+e()*.25),Math.max(1.8,h*.66))}};for(let o=0;o<5;o++)r(s/2,s/2,o/5*6.28+e()*.5,s*(.27+e()*.1),4)}else{let r=t==="jesen"?[[196,120,34],[176,86,28],[206,158,50],[140,110,42]]:t==="jar"?[[108,150,52],[122,164,62]]:[[88,122,46]];for(let o=0;o<(t==="jesen"?170:230);o++){let a=e()*6.28,l=Math.sqrt(e())*s*.43,c=s/2+Math.cos(a)*l,h=s/2+Math.sin(a)*l,u=.65+e()*.6,f=8+e()*8;n.save(),n.translate(c,h),n.rotate(e()*6.28);let p=r[e()*r.length|0];n.fillStyle=`rgb(${p[0]*u|0},${p[1]*u|0},${p[2]*u|0})`,n.beginPath(),n.ellipse(0,0,f,f*.55,0,0,6.3),n.fill(),n.strokeStyle="rgba(210,230,150,.25)",n.beginPath(),n.moveTo(-f,0),n.lineTo(f,0),n.stroke(),n.restore()}}})}var nr=class{constructor(){this.p=[],this.n=[],this.uv=[],this.c=[],this.i=[]}quad(t,e,n,s,r){let o=this.p.length/3;for(let[a,l]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let c=t.clone().addScaledVector(e,a).addScaledVector(n,l);this.p.push(c.x,c.y,c.z);let h=typeof s=="function"?s(c):s;this.n.push(h.x,h.y,h.z),this.uv.push(a/2+.5,l/2+.5),this.c.push(r[0],r[1],r[2])}this.i.push(o,o+1,o+2,o,o+2,o+3)}geo(){let t=new ge;return t.setAttribute("position",new Ht(this.p,3)),t.setAttribute("normal",new Ht(this.n,3)),t.setAttribute("uv",new Ht(this.uv,2)),t.setAttribute("color",new Ht(this.c,3)),t.setIndex(this.i),t}},ue=(i,t,e)=>new W(i,t,e);function $r(i,t={}){let e=Qn(i),n=t.H||15,s=new nr;for(let r=1.2;r<n-.2;r+=(.42+(n-r)*.018)*(t.st||1)){let o=1-r/n,a=.35+(t.w||3.3)*Math.pow(o,t.e||.85),l=Math.max(4,Math.round(5+o*5)),c=e()*6.28;for(let h=0;h<l;h++){let u=c+(h+e()*.5)/l*6.28,f=a*(.8+e()*.35),p=-.28-o*.22+e()*.12,d=ue(Math.cos(u)*Math.cos(p),Math.sin(p),Math.sin(u)*Math.cos(p)),g=ue(-Math.sin(u),(e()-.5)*.5,Math.cos(u)).normalize(),x=.75+e()*.3,m=ue(Math.cos(u)*.75,.75,Math.sin(u)*.75).normalize(),v=.8+.5*(1-o)*e();s.quad(d.clone().multiplyScalar(f/2).add(ue(0,r,0)),d.multiplyScalar(f/2),g.multiplyScalar(f*.36*x),m,[v,v,v])}}return s.quad(ue(0,n-.5,0),ue(0,.8,0),ue(.3,0,0),ue(0,1,0),[1,1,1]),s.quad(ue(0,n-.5,0),ue(0,.8,0),ue(0,0,.3),ue(0,1,0),[1,1,1]),{leaf:s.geo(),trunk:new Le(.03,.24,n,7).translate(0,n/2,0),tex:t.tex||"needle",H:n,W:8,bark:t.bark}}function pi(i,t,e,n={}){let s=Qn(i),r=new nr,o=[],a=(n.t||[1,1,1]).map(p=>p*1.3),[l,c]=n.y||[.42,.36];for(let p=0;p<(n.n||9);p++){let d=s()*6.28,g=p?e*.27*(.5+s()*.7):0;o.push([ue(Math.cos(d)*g,t*(l+s()*c),Math.sin(d)*g),e*(.2+s()*.1)*(n.b||1)])}let h=ue(0,t*.56,0),u=n;if(n.vis)for(let p=0;p<90;p++){let d=s()*6.28,g=e*(.28+s()*.2),x=ue(Math.cos(d)*g,t*(.2+s()*.4),Math.sin(d)*g),m=.7+s()*.35;r.quad(x,ue(-Math.sin(d)*.45,0,Math.cos(d)*.45),ue(Math.cos(d)*.12,1.25,Math.sin(d)*.12),ue(Math.cos(d),.5,Math.sin(d)).normalize(),[m*a[0],m*a[1],m*a[2]])}for(let[p,d]of o)for(let g=0;g<(u.f||44);g++){let x=ue(s()-.5,s()-.42,s()-.5).normalize(),m=p.clone().addScaledVector(x,d*(.72+s()*.35)),v=.62+s()*.5,_=ue(s()-.5,s()-.5,s()-.5).cross(x).normalize(),y=x.clone().cross(_).normalize().addScaledVector(x,(s()-.5)*.9).normalize(),U=.62+.55*Math.min(1,m.distanceTo(h)/(e*.46));r.quad(m,_.multiplyScalar(v),y.multiplyScalar(v),m.clone().sub(h).normalize().lerp(x,.4).add(ue(0,.25,0)).normalize(),[U*(.92+s()*.16)*a[0],U*a[1],U*.9*a[2]])}let f=u.k||1;return{leaf:r.geo(),trunk:new Le(.13*f,.3*f,t*.6,7).translate(0,t*.3,0),tex:"leaf",H:t*1.02,W:e*1.15,bark:u.bark}}function v2(i){let t=Qn(i),e=16,n=new nr,s=[],r=new Ft,o=a=>ue(Math.sin(a*.35)*.12,a,Math.cos(a*.29)*.1-.1);for(let a=0;a<9;a++){let l=o(e*a*.1),c=o(e*(a+1)*.1),h=c.clone().sub(l),u=h.length();r.geo(new Le(.25-(a+1)*.019,.25-a*.019,u,8,1,!0),16777215,new bt().compose(l.add(c).multiplyScalar(.5),new ke().setFromUnitVectors(ue(0,1,0),h.normalize()),ue(1,1,1)))}for(let a=0;a<11;a++){let l=a/10,c=a*2.4+t()*.7,h=e*(.55+l*.37),u=a===10?0:2.15*Math.sqrt(1-l*.72)*(.75+t()*.3),f=ue(Math.cos(c)*u,h+.5,Math.sin(c)*u),p=1.45-l*.35+t()*.2;s.push([f,p]);let d=o(h-.55);u&&r.rod([d.x,d.y,d.z],[f.x*.85,f.y-.2,f.z*.85],.05,16777215,5)}for(let[a,l]of s)for(let c=0;c<40;c++){let h=t()*6.28,u=t()*1.35-.35,f=Math.sqrt(Math.max(0,1-Math.min(1,u)**2)),p=ue(Math.cos(h)*f,Math.min(1,u),Math.sin(h)*f),d=a.clone().add(ue(p.x*l,p.y*l*.52,p.z*l).multiplyScalar(.62+t()*.4)),g=.4+t()*.2,x=ue(t()-.5,t()-.5,t()-.5).cross(p).normalize(),m=p.clone().cross(x).normalize().addScaledVector(p,(t()-.5)*1.1).normalize(),v=.6+.42*(p.y*.5+.5)+t()*.12;n.quad(d,x.multiplyScalar(g),m.multiplyScalar(g),p.clone().add(ue(0,.55,0)).normalize(),[v*.98,v,v*1.02])}return{leaf:n.geo(),trunk:r.build(),tex:"tuft",H:e*1.01,W:7.4,bark:9066040}}var _2=i=>{let t=pi(i,11.5,5.4);return t.trunk=new Le(.07,.17,8.4,7).translate(0,4.2,0),t.bark=13223611,t};function y2(i){let t=Qn(i),e=new nr;for(let n=0;n<150;n++){let s=t()*6.28,r=Math.sqrt(t())*2.4,o=.25+(1-(r/2.6)**2)*1.5*(.5+t()*.5),a=ue(Math.cos(s)*r*.4,1,Math.sin(s)*r*.4).normalize(),l=ue(t()-.5,t()-.5,t()-.5).cross(a).normalize(),c=a.clone().cross(l).addScaledVector(a,.6+t()*.5).normalize(),h=.55+o*.28+t()*.12;e.quad(ue(Math.cos(s)*r,o,Math.sin(s)*r),l.multiplyScalar(.5),c.multiplyScalar(.5),a,[h*.95,h,h*.9])}return{leaf:e.geo(),trunk:new Le(.05,.1,.8,5).translate(0,.4,0),tex:"tuft",H:2.3,W:5.6}}var Q0=[2,3,4,6,8,9,10,11,15].map(i=>"dr=="+i+".0").join("||"),ef="float prel(vec2 p){ return fract(52.9829189*fract(dot(floor(p),vec2(0.06711056,0.00583715)))); }",M2="smoothstep(uNr-46.0,uNr-8.0,distance(";function tf(i,t,e){let n=i.onBeforeCompile,s=i.customProgramCacheKey;return i.customProgramCacheKey=()=>"prel-"+e+(e==="kmen"?"":s.call(i)),i.onBeforeCompile=(r,o)=>{n&&n.call(i,r,o),Object.assign(r.uniforms,t),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
uniform float uNr; uniform vec3 uAt; varying float vFd;`).replace("#include <project_vertex>",`#include <project_vertex>
vFd=0.0;
#ifdef USE_INSTANCING
vFd=${M2}(modelMatrix*vec4(instanceMatrix[3].xyz,1.0)).xz,uAt.xz));
#endif`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying float vFd; `+ef).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(vFd>0.0&&prel(gl_FragCoord.xy)<vFd) discard;`)},i}var Ra=class{constructor(t,e){this.scene=e,this.nearR=110,this.CAP=1500,this.last=null,this.u={uNr:{value:110},uAt:{value:new W(1e9,0,0)},uHole:{value:0}};let n={needle:er("needle"),leaf:er("leaf"),tuft:er("tuft"),mak:er("mak")},s=r=>tf(new Ue({color:r||5062451}),this.u,"kmen");this.types=[$r(1),$r(2),pi(5,11,8.5),pi(8,8,7),pi(9,2.2,2.8),v2(3),_2(12),$r(21),pi(31,21,4.6,{n:15,y:[.12,.78],b:1.25,f:26,t:[.95,1.02,.95]}),pi(33,16,13,{n:13,b:.95,f:46,t:[.86,.92,.85],k:1.7}),pi(35,9.5,9,{n:8,y:[.5,.3],f:34,vis:1,t:[1.12,1.12,1.1],k:1.5}),pi(37,12.5,7.6,{n:8,y:[.5,.36],b:.85,f:30,t:[1.18,1.12,.85],bark:6181186}),$r(39,{H:16,st:1.5,w:2.9,e:.7,tex:"mak",bark:7033152}),y2(41),$r(43,{H:18,w:2.7,e:.55,bark:7828330}),pi(45,4.6,4.8,{n:6,y:[.5,.26],f:30,t:[1.05,1.08,.95],k:.6})].map(r=>{let o=new Ue({map:n[r.tex],alphaTest:.42,side:Pe,vertexColors:!0});o.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <normal_fragment_begin>",jt.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))},di(o,"list"+(r.tex==="leaf"?1:2),r.tex==="leaf"||r.tex==="mak"?.55:.8,mi),tf(o,this.u,"list");let a=(l,c)=>{let h=new yn(l,c,this.CAP);return h.count=0,h.frustumCulled=!1,h.castShadow=h.receiveShadow=!0,e.add(h),h};return{...r,map:n[r.tex],leafM:a(r.leaf,o),trunkM:a(r.trunk,s(r.bark))}}),this.renderer=t,this.atlas(t)}rok(t){if(this.obd===t)return;this.obd=t;let e={leaf:er("leaf",t),mak:er("mak",t)};for(let n of this.types)e[n.tex]&&(n.map=e[n.tex],n.leafM.material.map=n.map);this.kresliAtlas(),this.last=null}atlas(t){let s=this.types.length,r=new In(192*s,512,{type:os,generateMipmaps:!0,minFilter:ai,samples:4}),o=new Ut;this.kresliAtlas=()=>{let p=t.getClearAlpha();t.getClearColor(o),t.setRenderTarget(r),t.setClearColor(2898968,0),t.clear(),this.types.forEach((d,g)=>{let x=new an,m=new ks(-d.W/2,d.W/2,d.H,0,.1,60);m.position.set(0,0,30),x.add(new mt(d.leaf,new be({map:d.map,alphaTest:.35,side:Pe,vertexColors:!0})),new mt(d.trunk,new be({color:d.bark||5062451}))),r.viewport.set(g*192+6,0,180,512),r.scissor.set(g*192,0,192,512),r.scissorTest=!0,t.setRenderTarget(r),t.render(x,m)}),r.scissorTest=!1,t.setRenderTarget(null),t.setClearColor(o,p)},this.kresliAtlas();let a=[],l=[],c=[],h=[];for(let[p,d]of[[1,0],[0,1]]){let g=a.length/3;for(let[x,m]of[[-1,0],[1,0],[1,1],[-1,1]]){a.push(p*x/2,m,d*x/2);let v=ue(p*x*.6,.35+m*.6,d*x*.6).normalize();l.push(v.x,v.y,v.z),c.push(x/2+.5,m)}h.push(g,g+1,g+2,g,g+2,g+3)}this.quad={p:new Ht(a,3),n:new Ht(l,3),uv:new Ht(c,2),ix:h};let u=this.impM=new Ue({map:r.texture,alphaTest:.3,side:Pe}),f=this.types.map(p=>`vec2(${p.W.toFixed(2)},${p.H.toFixed(2)})`).join(",");u.onBeforeCompile=p=>{Object.assign(p.uniforms,this.u,ch),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
${mi}${lh}
attribute vec4 ia; attribute vec3 ib; uniform float uNr; uniform vec3 uAt; varying float vT; varying float vSk; varying float vFd; varying float vLi; const vec2 WH[${s}]=vec2[${s}](${f});`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=vec2((ib.x+0.03125+uv.x*0.9375)/${s}.0,uv.y); vT=ib.z;`).replace("#include <beginnormal_vertex>","float cr=cos(ib.y),sr=sin(ib.y); vec3 objectNormal=vec3(normal.x*cr-normal.z*sr,normal.y,normal.x*sr+normal.z*cr);").replace("#include <begin_vertex>","vec2 wh=WH[int(ib.x+0.5)]*ia.w; vec3 transformed=vec3(position.x*wh.x,position.y*wh.y,position.z*wh.x); transformed.xz=vec2(transformed.x*cr-transformed.z*sr,transformed.x*sr+transformed.z*cr); vec3 wb=(modelMatrix*vec4(ia.xyz,1.0)).xyz; float nd=distance(wb.xz,uAt.xz); if(nd<uNr-46.0) transformed*=0.0; vFd=uNr>50.0?smoothstep(uNr-46.0,uNr-8.0,nd):1.0; transformed+=ia.xyz; { float dr=floor(ib.x+0.5); vLi=("+Q0+")?1.0:0.0; vSk=sneh(wb,1.0)*(("+Q0+")?0.34:0.52)*(0.45+0.55*position.y); }"),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying float vT; varying float vSk; varying float vFd; varying float vLi; `+ef).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(vFd<1.0&&prel(gl_FragCoord.xy)>=vFd) discard;`).replace("#include <map_fragment>",`#include <map_fragment>
float lm=dot(diffuseColor.rgb,vec3(0.33)); diffuseColor.rgb*=vT*mix(0.92,0.6,vLi); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.76,0.81,0.88),vSk*(0.55+0.45*smoothstep(0.02,0.12,lm)));`).replace("#include <normal_fragment_begin>",jt.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))}}between(t,e,n){let s=new Set,r=200,o=n[0]-t.x,a=n[1]-t.y,l=n[2]-t.z,c=o*o+l*l||1e-9,h=7;for(let u=Math.floor((Math.min(t.x,n[0])-h)/r);u<=Math.floor((Math.max(t.x,n[0])+h)/r);u++)for(let f=Math.floor((Math.min(t.z,n[2])-h)/r);f<=Math.floor((Math.max(t.z,n[2])+h)/r);f++){let p=e.ch.get(u+","+f);if(!(!p||!p.trees))for(let d of p.trees){let g=this.types[d[3]],x=g.W*d[4]*.5+1,m=((d[0]-t.x)*o+(d[2]-t.z)*l)/c;m=m<0?0:m>1?1:m,Math.hypot(t.x+o*m-d[0],t.z+l*m-d[2])<x&&t.y+a*m<d[1]+g.H*d[4]+.5&&s.add(d)}}return s}impostors(t,e,n,s){let r=new Float32Array(t.length*4),o=new Float32Array(t.length*3),a=new Dn,l=1e9,c=-1e9;t.forEach((u,f)=>{r.set([u[0]-e,u[1],u[2]-n,u[4]],f*4),o.set([u[3],u[5],u[6]],f*3),l=Math.min(l,u[1]),c=Math.max(c,u[1]+20)});let h=new oa;return h.setAttribute("position",this.quad.p),h.setAttribute("normal",this.quad.n),h.setAttribute("uv",this.quad.uv),h.setIndex(this.quad.ix),h.setAttribute("ia",new ns(r,4)),h.setAttribute("ib",new ns(o,3)),h.instanceCount=t.length,a.center.set(100,(l+c)/2,100),a.radius=150+(c-l)/2,h.boundingSphere=a,s&&(a.radius=9e3,a.center.set(0,0,0),this.farM||(this.farM=this.impM.clone(),this.farM.onBeforeCompile=u=>{this.impM.onBeforeCompile(u),u.uniforms.uNr=this.u.uHole},this.farM.customProgramCacheKey=()=>"far")),new mt(h,s?this.farM:this.impM)}update(t,e,n){let s=n?this.between(t,e,n):null,r=s?s.size+":"+[...s].reduce((m,v)=>m+v[0]*7+v[2],0).toFixed(1):"";if(this.u.uAt.value.set(t.x,0,t.z),this.u.uNr.value=this.nearR,this.last&&this.last.key===r&&Math.hypot(t.x-this.last.x,t.z-this.last.z)<8)return;this.last={x:t.x,z:t.z,key:r};let o=this.nearR,a=200,l=new bt,c=new ke,h=ue(0,1,0),u=ue(0,0,0),f=ue(1,1,1),p=new Ut,d=this.types.map(()=>0),g=Math.floor(t.x/a)*a,x=Math.floor(t.z/a)*a;for(let m=Math.floor((t.x-o)/a);m<=Math.floor((t.x+o)/a);m++)for(let v=Math.floor((t.z-o)/a);v<=Math.floor((t.z+o)/a);v++){let _=e.ch.get(m+","+v);if(!(!_||!_.trees))for(let y of _.trees){if(s&&s.has(y)||Math.hypot(y[0]-t.x,y[2]-t.z)>=o||d[y[3]]>=this.CAP)continue;let U=this.types[y[3]],R=d[y[3]]++;c.setFromAxisAngle(h,y[5]),u.set(y[0]-g,y[1],y[2]-x),f.setScalar(y[4]),l.compose(u,c,f),p.setScalar(y[6]),U.leafM.setMatrixAt(R,l),U.leafM.setColorAt(R,p),U.trunkM.setMatrixAt(R,l)}}this.types.forEach((m,v)=>{for(let _ of[m.leafM,m.trunkM])_.count=d[v],_.visible=d[v]>0,_.position.set(g,0,x),_.instanceMatrix.needsUpdate=!0,_.instanceColor&&(_.instanceColor.needsUpdate=!0)}),this.u.uAt.value.set(t.x,0,t.z),this.u.uNr.value=o}};var fh="0123456789/-,.abcdefABCDEFGHIJKL",ki=8,hh=null;function nf(){if(hh)return hh;let i=document.createElement("canvas"),t=64,e=96;i.width=t*ki,i.height=e*4;let n=i.getContext("2d");n.fillStyle="#fff",n.textAlign="center",n.textBaseline="middle",n.font="700 88px Arial, sans-serif",[...fh].forEach((r,o)=>n.fillText(r,(o%ki+.5)*t,(Math.floor(o/ki)+.55)*e,t-6));let s=new Se(i);return s.anisotropy=8,hh=new Ue({alphaMap:s,alphaTest:.4,vertexColors:!0})}var Ca=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[]}text(t,e,n,s,r,o=9){t=[...String(t)].filter(u=>fh.includes(u));let a=s*.6;a*t.length>o&&(s*=o/(a*t.length),a=o/t.length);let l=-n[1],c=n[0],h=new Ut(r);t.forEach((u,f)=>{let p=fh.indexOf(u),d=(f-t.length/2)*a,g=d+a,x=p%ki/ki,m=1-Math.floor(p/ki)/4,v=[[d,-s/2,x,m-.25],[g,-s/2,x+1/ki,m-.25],[g,s/2,x+1/ki,m],[d,s/2,x,m]];for(let _ of[0,1,2,0,2,3]){let[y,U,R,P]=v[_];this.p.push(e[0]+n[0]*y,e[1]+U,e[2]+n[1]*y),this.n.push(l,0,c),this.c.push(h.r,h.g,h.b),this.u.push(R,P)}})}get empty(){return!this.p.length}build(){let t=new ge;for(let[e,n,s]of[["position",this.p,3],["normal",this.n,3],["color",this.c,3],["uv",this.u,2]])t.setAttribute(e,new Ht(n,s));return t}},ir=15856108,xi=1447962,uh=9278102,b2=12854813,E2=15909376;function S2(i,t,e,n,s,r=2.45){for(let o of[1,-1]){let a=t-s*r*o,l=e+n*r*o;if(i.net.near(a,l,5)<r-.2)continue;let c=i.blocked(a,l,4);if(!(c&&c(a,l,.2)))return[a,l]}return null}function sf(i,t,e,n,s,r){let o=e.t==="km",a=S2(n,e.x,e.z,e.fx,e.fz,e.t==="s"?2.75:2.45);if(!a||n.obj&&n.obj("znacka",a[0],a[1],e.y-.6,.6,3.2,{zt:e.t,v:e.v}))return;let l=a[0]-s,c=a[1]-r,h=e.y,u=[-e.fz,e.fx],f=Math.atan2(-e.fx,-e.fz),p=(m,v,_)=>[l+u[0]*m-e.fx*(_+.05),h+v,c+u[1]*m-e.fz*(_+.05)],d=(m,v=.035,_=uh)=>i.rod([l,h+Vn-.2,c],[l,h+m,c],v,_,6),g=(m,v,_,y)=>o?i.box(l,h+m,c,v,_,.075,y,f):i.box(...p(0,m,0),v,_,.03,y,f),x=(m,v,_,y,U)=>t.text(m,p(0,v,.025),u,_,y,U);if(o){let m=Math.floor(e.v/1e3),v=Math.round(e.v%1e3/100),_=v===0;d(_?1:.75);let y=_?1.15:.9,U=Math.max(.3,String(m).length*.15+.08);g(y,U,.52,ir);for(let R of[1,-1]){let P=.042*R,L=[u[0]*R,u[1]*R],S=[l-e.fx*P,0,c-e.fz*P];t.text(m,[S[0],h+y+.12,S[2]],L,.24,xi,U-.05),t.text(v,[S[0],h+y-.13,S[2]],L,.2,xi)}return}if(e.t==="v"){d(2.35),g(2.1,.5,.62,xi),i.box(...p(0,2.1,.006),.44,.56,.03,ir,f),x(e.v,2.1,.36,xi,.4);return}if(e.t==="w"){d(1.95);let m=(v,_,y)=>i.tri(p(-v,2.1+v*.62,_),p(0,2.1-v*1,_),p(v,2.1+v*.62,_),y);m(.52,.03,xi),m(.44,.036,E2),i.tri(p(.52,2.42,0),p(0,1.58,0),p(-.52,2.42,0),uh),t.text(e.v,p(0,2.17,.045),u,.26,xi,.46);return}if(e.t==="k"){for(let m=0;m<6;m++)i.rod([l,h+Vn+m*.42,c],[l,h+Vn+(m+1)*.42,c],.075,m%2?ir:b2,8);return}if(e.t==="z"){d(1.75),g(1.75,1.5,.46,xi),i.box(...p(0,1.75,.006),1.44,.4,.03,ir,f);for(let m of[-.42,0,.42]){let v=(_,y)=>p(m+_,1.75+y,.026);i.quad(v(-.17,-.2),v(-.03,-.2),v(.17,.2),v(.03,.2),xi)}return}if(e.t==="s"){d(1.5,.05,ir);let m=Math.max(-.5,Math.min(.5,e.v/24));for(let v of[1,-1]){let _=m*v,y=.62,U=Math.cos(_)*y,R=Math.sin(_)*y,P=.055*v,L=(S,E)=>[l+u[0]*S*v-e.fx*P,h+1.35+E,c+u[1]*S*v-e.fz*P];i.quad(L(0,-.13),L(U,R-.13),L(U,R+.13),L(0,.13),ir),i.quad(L(0,.13),L(U,R+.13),L(U,R-.13),L(0,-.13),uh),t.text(Math.abs(e.v),[l+u[0]*.3*v-e.fx*(P+.012*v),h+1.35+R*.48,c+u[1]*.3*v-e.fz*(P+.012*v)],[u[0]*v,u[1]*v],.19,xi)}}}function rf(i,t,e,n,s){let r=e.rows.length,{mx:o,mz:a,Y:l,W:c,a:h}=s,u=[-h[1],h[0]],f=Math.atan2(-h[1],h[0]),p=(d,g,x)=>[o+h[0]*d+u[0]*g,l+x,a+h[1]*d+u[1]*g];if(e.n&&n%6===2){let g=Math.max(.5,e.n.length*.26+.16);i.box(...p(0,0,3),g,.52,.07,1196175,f);for(let x of[1,-1])t.text(e.n,p(0,.045*x,3),[-h[0]*x,-h[1]*x],.36,16777215,g-.1)}if(e.k===1&&n===Math.floor(r/2)&&c>1.9&&s.je("pristresok",2.1,2.8)){let g=Math.min(1.5,c-1),x=s.vol*(c/2-g/2-.12);for(let m of[-1.9,1.9])for(let v of[-g/2,g/2])i.rod(p(x+v,m,0),p(x+v,m,2.35),.04,5991024);i.box(...p(x,0,2.42),g+.35,.08,4.2,4082256,f).box(...p(x+(s.vol||1)*g/2,0,1.25),.03,1.8,3.8,10466491,f).box(...p(x+(s.vol||1)*(g/2-.3),0,.45),.4,.05,3,9067052,f);for(let m of[-1.9,1.9])i.box(...p(x,m,1.25),g,1.8,.03,10466491,f)}if(e.k===2&&n>r*.25&&n<r*.75&&c>2&&s.je("strecha",s.L/2,4.2)){let d=c-.5;i.box(...p(0,0,3.75),d,.12,s.L+.05,7173240,f).box(...p(0,0,3.62),.24,.16,s.L+.05,5002072,f);for(let g of[-1,1])i.box(...p(g*d/2,0,3.7),.05,.3,s.L+.05,5002072,f);n%2&&i.rod(p(0,0,0),p(0,0,3.7),.1,5002072,8)}}var ph=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Se(n);return s.wrapS=s.wrapT=_n,s.colorSpace=de,s.anisotropy=8,s},w2=()=>ph(256,256,(i,t)=>{let e=Qn(17);i.fillStyle="#e6e2da",i.fillRect(0,0,t,t);for(let n=0;n<5200;n++){let s=176+e()*79|0;i.fillStyle=`rgba(${s},${s-6},${s-16},.75)`;let r=e()*t,o=e()*t,a=1.2+e()*2.6;i.fillRect(r,o,a,a),i.fillStyle="rgba(60,50,40,.22)",i.fillRect(r,o+a,a,1)}}),T2=()=>ph(256,256,(i,t)=>{let e=Qn(23);i.fillStyle="#9c8f83",i.fillRect(0,0,t,t);for(let n=0;n<8;n++)for(let s=-1;s<4;s++){let r=.8+e()*.35;i.fillStyle=`rgb(${172*r|0},${84*r|0},${56*r|0})`,i.fillRect(s*64+(n%2?32:0)+2,n*32+2,60,28)}}),sr=null,of=()=>{if(sr)return sr;let i=(t,e)=>new ae({map:t,vertexColors:!0,roughness:e});return sr={omietka:i(w2(),.95),tehla:i(T2(),.9)},di(sr.omietka,"st-omietka",.92,mi),di(sr.tehla,"st-tehla",.92,mi),sr},Jr=class extends Ft{constructor(t){super(),this.m=t,this.u=[]}kvader(t,e,n,s,r,o,a=16777215){let l=e-t,c=s-n,h=o-r,u=new Te(l,c,h),f=u.attributes.uv,p=[[h,c,r,n],[h,c,r,n],[l,h,t,r],[l,h,t,r],[l,c,t,n],[l,c,t,n]];for(let g=0;g<24;g++){let x=p[g>>2];f.setXY(g,(f.getX(g)*x[0]+x[2])/this.m,(f.getY(g)*x[1]+x[3])/this.m)}let d=u.toNonIndexed();return this.u.push(...d.attributes.uv.array),this.geo(d,a,new bt().setPosition((t+e)/2,(n+s)/2,(r+o)/2))}build(){let t=super.build();return t.setAttribute("uv",new Ht(this.u,2)),t}},dh=new Map;function af(i,t,e,n,s,r,o,a){dh.has(a)||dh.set(a,new ae({map:ph(e,Math.round(e*t/i),a),transparent:!0,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2}));let l=new mt(new Me(i,t),dh.get(a));return l.position.set(s,r,o),l.rotation.y=n,l.receiveShadow=!0,l}var ee=.34,je=ee+3.3,mh=14600364,Pa=13350813,Ia=10328204,rr=9383723,La=4869195,cf=11840408,lf=6249818;function A2(i,t,e){let n=(()=>{let s=7;return()=>(s=s*16807%2147483647)/2147483647})();i.lineJoin="round",i.textAlign="center",i.textBaseline="middle";for(let s=0;s<26;s++){i.fillStyle=["#6b2d78","#8fb53a","#6b2d78","#c04a97"][s%4];let r=t*(.08+.84*s/25),o=e*(.24+Math.sin(s*.9)*.05);i.beginPath(),i.arc(r,o,e*(.05+n()*.06),0,7),i.fill()}[..."VLAKY"].forEach((s,r)=>{i.save(),i.translate(t*(.14+r*.18),e*(.56+(r%2?.03:-.03))),i.rotate((n()-.5)*.22),i.font=`900 ${e*.62}px Arial Black, Arial, sans-serif`;for(let[a,l]of[["#5e2769",.17],["#17191c",.1]])i.strokeStyle=a,i.lineWidth=e*l,i.strokeText(s,0,0);let o=i.createLinearGradient(0,-e*.3,0,e*.3);o.addColorStop(0,"#a9dcf2"),o.addColorStop(1,"#3f86bd"),i.fillStyle=o,i.fillText(s,0,0),i.strokeStyle="rgba(255,255,255,.75)",i.lineWidth=e*.012,i.strokeText(s,-e*.012,-e*.012),i.restore()})}function R2(i,t){let e=new ne,n=new Ft,s=new Jr(1.1),r=new Jr(.62),o=[],a=.42,l=(d,g,x,m,v=je,_=mh)=>{r.kvader(d-.03,g+.03,-.7,ee+a,x-.03,m+.03),s.kvader(d,g,ee+a,v,x,m,_)};l(0,4.7,-.35,4.6),l(-17.6,0,-1.7,4.6),l(-22.6,-17.6,-3.4,4.6),l(-37.2,-22.6,-1.8,4.6),l(-40.2,-27.4,3.3,9.5,je-.45,Pa),n.box(-6.35,ee-.55,-3.05,22.5,1.1,2.72,5983559).box(2.4,ee-.55,-1.02,4.99,1.1,1.4,5983559),n.box(-14,ee-.62,-4.9,53,1.16,1,lf).box(-30,ee-.62,-3.1,14.8,1.16,2.7,lf);let c=(d,g,x=.52)=>{r.kvader(d-x/2-.05,d+x/2+.05,ee-.1,ee+.46,g-x/2-.05,g+x/2+.05),s.kvader(d-x/2,d+x/2,ee+.46,ee+2.66,g-x/2,g+x/2,mh)};for(let d of[4.42,-1.7,-7.8,-13.9])c(d,-4.1);c(4.42,-1.55),s.kvader(-17.6,4.7,ee+2.66,je,-4.36,-3.84,Pa),s.kvader(4.16,4.7,ee+2.66,je,-3.84,-.35,mh);for(let d of[-1.7,-7.8,-13.9])s.kvader(d-.2,d+.2,ee+2.8,je,-3.84,-1.7,Pa);r.kvader(-.42,.05,ee,ee+1.75,-1.76,-1.3),n.box(-6.5,je-.03,-2.2,22.2,.05,4.2,9078397);let h=(d,g,x,m,v=je)=>{let _=(d+g)/2,y=(x+m)/2,U=g-d,R=m-x;n.box(_,v+.08,y,U-.1,.16,R-.1,Ia).box(_,v+.2,y,U,.13,R,rr).box(_,v+.33,y,U+.1,.14,R+.1,10237490).box(_,v+.42,y,U-.1,.06,R-.1,La)};h(-18,5.45,-4.95,5.35),h(-23.4,-17,-4.952,5.352),h(-37.9,-22.8,-2.5,5.348),h(-40.9,-26.7,2.7,10.15,je-.45);let u=je+.62;for(let d=-37;d<5;d+=3)n.rod([d,je+.4,.4],[d,u,.4],.012,La,4),d<3&&n.rod([d,u,.4],[d+3,u,.4],.008,La,4);for(let[d,g]of[[-12,2.4],[-25,1.6]])s.kvader(d-.35,d+.35,je+.4,je+1.35,g-.3,g+.3,Pa),n.box(d,je+1.4,g,.86,.1,.76,Ia);n.box(4.71,ee+.45+1.03,.68,.05,2.06,1.12,cf).box(5,ee+2.72,.6,.86,.12,1.95,Ia).box(5.02,ee+2.81,.6,.92,.05,2.02,rr);{let d=ee+2.84,g=ee+3.06,x=[4.72,g,-.35],m=[4.72,g,1.5],v=[5.44,d,1.6],_=[5.44,d,-.4];n.quad(x,m,v,_,rr),n.tri(m,[4.72,d,1.6],v,rr),n.tri(x,_,[4.72,d,-.4],rr)}for(let d=0;d<3;d++)n.box(4.72+(1.05-d*.32)/2,ee+.075+d*.15,.68,1.05-d*.32,.15,1.42-d*.05,d%2?9143930:Ia);for(let d of[-.08,1.44]){let g=(x,m)=>[4.76+x*1,ee+.45*(1-x)+m,d];n.rod(g(0,1),g(1,.92),.02,10504255).rod(g(0,.12),g(1,.1),.015,10504255);for(let x=0;x<=8;x++)n.rod(g(x/8,0),g(x/8,1-x*.01),x%8?.009:.02,10504255,4)}e.add(af(2.75,1.45,1024,Math.PI/2,4.712,ee+1.15,3.02,A2));for(let[d,g]of[[4.62,-4.42],[-18.2,4.7],[-8.5,4.7]])n.rod([d,ee,g],[d,je,g],.045,4013888,8);let f=(d,g,x,m=1.2,v=1.15,_=ee+1.95,y=0)=>{n.box(d,_,g+x*.02,m+.14,v+.14,.07,14275782).box(d,_,g+x*.045,m,v,.05,y?cf:2239539).box(d,_-v/2-.1,g+x*.07,m+.24,.05,.16,rr),y||n.box(d,_,g+x*.07,.05,v,.03,14275782).box(d,_+v*.18,g+x*.07,m,.04,.03,14275782)},p=(d,g,x,m=7027244)=>n.box(d,ee+1.04,g+x*.02,1.12,2.12,.08,14275782).box(d,ee+1.02,g+x*.05,.96,2.02,.06,m).box(d+.36,ee+1.02,g+x*.1,.04,.16,.05,12172480);f(-3.4,-1.7,-1),p(-5.9,-1.7,-1),f(-8.6,-1.7,-1,1.2,1.15,ee+1.95,1),f(-11.2,-1.7,-1),p(-15.2,-1.7,-1,5595226),f(-20.1,-3.4,-1,2.6,1.3);for(let d of[-25,-28.4,-31.8,-35.2])f(d,-1.8,-1);for(let d of[-3,-7,-11,-15])f(d,4.6,1);p(-20.4,4.6,1),f(-24.6,4.6,1);for(let d of[-30.5,-34,-37.5])f(d,9.5,1,1,.9,ee+1.85);n.box(-27.37,ee+1.9,6.6,.05,.9,.45,12174536),r.kvader(-2.4,-.42,ee,ee+1.2,-1.77,-1.68);for(let d of[-10,-12.9]){n.box(d,ee+.46,-2.1,1.7,.05,.42,3092787).box(d,ee+.78,-1.86,1.7,.36,.05,3092787);for(let g of[-.7,.7])n.box(d+g,ee+.23,-2.08,.06,.46,.4,2303270)}n.box(2.9,ee+.46,-.78,1.7,.05,.42,3092787).box(2.9,ee+.78,-.5,1.7,.36,.05,3092787);for(let d of[-.7,.7])n.box(2.9+d,ee+.23,-.74,.06,.46,.4,2303270);{let d=new mt(new Me(3.4,.5),t(i,{h:150}));d.position.set(-4.75,je-.32,-4.375),d.rotation.y=Math.PI,e.add(d)}for(let d of[1.4,-4.7,-10.8])o.push([d,je-.09,-2.9,1.2,.18]);o.push([5,ee+2.63,.6,.25,.25]);{n.box(-29,.38+1.1,-18.2-.75,6,2.1,.06,3875874).box(-29,.38+2.24,-18.2,6.3,.08,1.8,5909030).box(-29,.38+.45,-18.2-.5,5.4,.06,.38,7162412);for(let v of[-3,3])n.box(-29+v,.38+1.1,-18.2,.06,2.1,1.5,3875874);for(let v of[-3,0,3])n.rod([-29+v,.38,-18.2+.72],[-29+v,.38+2.2,-18.2+.72],.035,La)}return{G:e,b:n,o:s,t:r,svetla:o}}var hf={nazov:"Liptovsk\xE9 Vlachy",p:[194747001,490877774],os:[17.3,-3.5],podlazia:1,zem:.28,casti:[[-17.6,4.7,-4.4,4.6],[-22.6,-17.6,-3.4,4.6],[-37.2,-22.6,-1.8,4.6],[-40.2,-27.4,3.3,9.5]],obrys:[[4.7,-4.4],[4.7,4.6],[-27.4,4.6],[-27.4,9.5],[-40.2,9.5],[-40.2,3.3],[-37.2,3.3],[-37.2,-1.8],[-22.6,-1.8],[-22.6,-3.4],[-17.6,-3.4],[-17.6,-4.4]],plocha:[-42,26,-4.9,11.5],postav:R2};var xh={"Liptovsk\xE9 Vlachy":hf};var Da=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>e!=i[r][1]>e&&t<(i[r][0]-i[s][0])*(e-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n},C2=(i,t,e)=>{if(!i.ob)return Math.hypot(i.c[0]-t,i.c[1]-e)-i.r;let[n,s,r,o,a,l,c,h]=i.ob,u=t-n,f=e-s,p=u*r+f*o,d=f*r-u*o;return Math.hypot(Math.max(a-p,0,p-l),Math.max(c-d,0,d-h))},tn=200,P2=new W(0,1,0);function gh(i,t,e){return i.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=(modelMatrix*vec4(position,1.0)).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vQ; float qH(vec3 p){ p=fract(p*0.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float qN(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mix(qH(i),qH(i+vec3(1,0,0)),f.x),mix(qH(i+vec3(0,1,0)),qH(i+vec3(1,1,0)),f.x),f.y),mix(mix(qH(i+vec3(0,0,1)),qH(i+vec3(1,0,1)),f.x),mix(qH(i+vec3(0,1,1)),qH(i+vec3(1,1,1)),f.x),f.y),f.z); }`).replace("#include <color_fragment>",`#include <color_fragment>
vec3 qp=mod(vQ,vec3(2000.0)); diffuseColor.rgb*=${(1-e).toFixed(2)}+${(2*e).toFixed(2)}*(qN(qp*${t.toFixed(1)})*0.55+qN(qp*${(t*5.3).toFixed(1)})*0.45);`)},i}function I2(){let i=Qn(5),t=512,e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d");n.fillStyle="#3d3935",n.fillRect(0,0,t,t);for(let r=0;r<5200;r++){let o=i()*t,a=i()*t,l=4+i()*6,c=5+(i()*3|0),h=i()*6.28,u=92+i()*88,f=i()*16,p=[];for(let d=0;d<c;d++){let g=h+d/c*6.28,x=l*(.7+i()*.45);p.push([Math.cos(g)*x,Math.sin(g)*x*.85])}for(let d of[0,-t,t])for(let g of[0,-t,t]){let x=o+d,m=a+g;if(x<-12||x>t+12||m<-12||m>t+12)continue;let v=(_,y,U)=>{n.beginPath(),p.forEach((R,P)=>P?n.lineTo(x+R[0]*U+_,m+R[1]*U+y):n.moveTo(x+R[0]*U+_,m+R[1]*U+y)),n.closePath(),n.fill()};n.fillStyle="rgba(18,16,14,.75)",v(1.6,2,1.08),n.fillStyle=`rgb(${u+f|0},${u+f*.45|0},${u-5|0})`,v(0,0,1),n.fillStyle="rgba(255,250,240,.16)",v(-.8,-1,.6)}}let s=new Se(e);return s.wrapS=s.wrapT=_n,s.anisotropy=12,s.colorSpace=de,s}function Ua(i,t={}){let e=t.w||1024,n=t.h||192,s=document.createElement("canvas");s.width=e,s.height=n;let r=s.getContext("2d");r.fillStyle=t.bg||"#12408f",r.fillRect(0,0,e,n),t.frame!==!1&&(r.strokeStyle=t.fg||"#fff",r.lineWidth=n*.035,r.strokeRect(n*.06,n*.06,e-n*.12,n-n*.12)),r.fillStyle=t.fg||"#fff",r.textAlign="center",r.textBaseline="middle";let o=n*.56;do r.font=`700 ${o}px Arial, sans-serif`,o-=3;while(r.measureText(i).width>e*.9);r.fillText(i,e/2,n*.53);let a=new Se(s);return a.colorSpace=de,a.anisotropy=8,new ae({map:a,roughness:.5})}var Kr=class{constructor(t,e){this.scene=t,this.net=e,this.loaded=new Map,this.range=1700,this.lamps=[],this.m={ballast:new Ue({map:I2()}),top:new ae({color:12172480,metalness:.95,roughness:.28}),side:gh(new ae({color:5978664,metalness:.2,roughness:.85}),1.5,.25),sleeper:gh(new Ue({color:16777215}),2.5,.28),stat:gh(new ae({vertexColors:!0,roughness:.82,metalness:.05}),.9,.13),glow:new be({vertexColors:!0,fog:!1}),wire:new Cr({color:2762790}),mast:new ae({vertexColors:!0,roughness:.6,metalness:.35})},di(this.m.ballast,"lozko",.62,mi),di(this.m.sleeper,"podval",.5,mi),di(this.m.stat,"stanica",.92,mi),this.sleeperG=new Te(2.5,.2,.27),this.sleeperG.translate(0,-.27,0),this.mastG=this.mast(),this.reset()}mast(){let t=new Ft,e=9212566,n=7024418;return t.box(.09,3.4,0,.03,8,.24,e).box(-.09,3.4,0,.03,8,.24,e).box(0,3.4,0,.18,8,.03,e).box(0,-.45,0,.7,.5,.7,10131344),t.rod([-.1,6.95,0],[-3.05,6.95,0],.028,e).rod([-.1,5.95,0],[-3.05,6.92,0],.024,e).rod([-1.55,6.42,0],[-2.7,5.78,0],.018,e).rod([-2.7,5.78,0],[-3.1,5.53,0],.014,e),t.rod([-.2,6.95,0],[-.55,6.95,0],.075,n,8).rod([-.2,5.98,0],[-.5,6.08,0],.075,n,8),t.build()}reset(){for(let t of this.loaded.values())this.dispose(t);this.loaded.clear(),this.pieces=new Map,this.platforms=[],this.buildings=[],this.crossings=[],this.lamps=[],this.wait=[],this.navest=new Map,this.predl=new Set,this.plochy=[]}obj(t,e,n,s,r,o,a){let l=this.up?this.up.naj(t,e,n):null;return this.ED&&!l&&this.ED.push({d:t,x:e,z:n,y:s,r,h:o,...a}),!!l}dispose(t){this.scene.remove(t),t.traverse(e=>{e.geometry&&e.geometry!==this.sleeperG&&e.geometry!==this.mastG&&e.geometry!==this.signG&&e.geometry.dispose(),e.isInstancedMesh&&e.dispose()})}put(t,e,n,s){let r=Math.floor(t/tn)+","+Math.floor(e/tn);this.pieces.has(r)||this.pieces.set(r,{runs:[],plats:[],blds:[],sigs:[],stops:[],decks:[],tubes:[],cross:[],zn:[]}),this.pieces.get(r)[n].push(s);let o=this.loaded.get(r);o&&(this.dispose(o),this.loaded.delete(r))}add(t,e){let n=this.net,s=(o,a,l,c)=>this.put(o,a,l,c),r=t.map(o=>{let a=[];for(let u=0;u<o.n;u++){if(u){let f=o.s[u]-o.s[u-1],p=Math.ceil(f/25),d=[];for(let g=1;g<p;g++)d.push(g/p);for(let g of[...o.br,...o.tu])for(let x of g){let m=(x-o.s[u-1])/f;m>.001&&m<.999&&d.push(m)}d.sort((g,x)=>g-x);for(let g of d)a.push([o.x[u-1]+(o.x[u]-o.x[u-1])*g,o.z[u-1]+(o.z[u]-o.z[u-1])*g,o.s[u-1]+f*g])}a.push([o.x[u],o.z[u],o.s[u]])}let l=(u,f)=>u.some(p=>f>=p[0]-.05&&f<=p[1]+.05);a.forEach((u,f)=>{let p=a[Math.max(0,f-1)],d=a[Math.min(a.length-1,f+1)],g=Math.hypot(d[0]-p[0],d[1]-p[1])||1;u.push((d[0]-p[0])/g,(d[1]-p[1])/g,n.y(o.i,u[2]),l(o.tu,u[2])?2:l(o.br,u[2])?1:0)});for(let[u,f]of[[o.br,"decks"],[o.tu,"tubes"]])for(let p of u)for(let d=p[0],g=Math.max(1,Math.ceil((p[1]-p[0])/180)),x=0;x<g;x++){let m=d+(p[1]-d)*x/g,v=d+(p[1]-d)*(x+1)/g,_=n.at(o.i,(m+v)/2);s(_.x,_.z,f,{e:o.i,a:m,b:v,p0:x===0,p1:x===g-1,L:p[1]-p[0]})}let c=null,h=null;for(let u=1;u<a.length;u++){let f=(a[u][0]+a[u-1][0])/2,p=(a[u][1]+a[u-1][1])/2,d=Math.floor(f/tn)+","+Math.floor(p/tn);d!==h&&(h=d,c={e:o.i,pts:[a[u-1]]},s(f,p,"runs",c)),c.pts.push(a[u])}for(let u of[0,1])if(!n.links.has(o.i*2+u)){let f=n.at(o.i,u?o.len:0),p=u?1:-1;s(f.x,f.z,"stops",{y:n.y(o.i,u?o.len:0),x:f.x,z:f.z,fx:f.tx*p,fz:f.tz*p})}return a});for(let o of e.sg){let a=n.edges[o[0]],l=o[1]/1e5*a.len,c=n.at(o[0],l);{let h=this.navest.get(o[0]);h||this.navest.set(o[0],h=[]),h.push({s:l,dir:o[2],kind:o[3],dwarf:o[4],ref:o[5],x:c.x,z:c.z,y:n.y(o[0],l),fx:c.tx*o[2],fz:c.tz*o[2]})}s(c.x,c.z,"sigs",{y:n.y(o[0],l),x:c.x,z:c.z,fx:c.tx*o[2],fz:c.tz*o[2],kind:o[3],dwarf:o[4],ref:o[5]})}for(let o of e.x){let a=n.edges[o[0]],l=o[1]/1e5*a.len,c=n.at(o[0],l),h={e:o[0],s:l,x:c.x,z:c.z,y:n.y(o[0],l),u:[o[2],o[3]],w:o[4],track:o[5],bar:o[6]};this.crossings.push(h),s(c.x,c.z,"cross",h)}for(let[o,a,l,c,h]of e.zn||[]){let u=n.zc(o,a/1e5*n.edges[o].c[n.edges[o].n-1]),f=n.at(o,u);s(f.x,f.z,"zn",{t:c,v:h,x:f.x,z:f.z,y:n.y(o,u),fx:f.tx*l,fz:f.tz*l})}for(let[o,a,l]of e.km||[]){let c=n.edges[o];for(let h=l>0?(100-a%100)%100:a%100;h<c.c[c.n-1];h+=100){let u=Math.round((a+l*h)/100)*100,f=n.zc(o,h),p=n.at(o,f);u>=0&&s(p.x,p.z,"zn",{t:"km",v:u,x:p.x,z:p.z,y:n.y(o,f),fx:p.tx,fz:p.tz})}}for(let o of e.pl)this.wait.push(["p",o]);for(let o of e.b)xh[n.stations[o.s].name]||this.wait.push(["b",o]);return this.predlohy(),this.wait=this.wait.filter(([o,a])=>{let l=n.pts(a.p),c=n.yNear(l[0][0],l[0][1],o==="p"?20:90);if(c===null)return!0;if(o==="p"){let h=[];for(let f=0;f<l.length;f+=2)h.push([...l[f],...l[f+1],n.yNear((l[f][0]+l[f+1][0])/2,(l[f][1]+l[f+1][1])/2,20)??c]);let u={st:a.s,rows:h,n:a.n,k:a.k};this.platforms.push(u);for(let f=1;f<h.length;f++){let p=h[f-1],d=h[f];f%6===2&&this.lamps.push([(p[0]+p[2])/2,(p[1]+p[3])/2,p[4]]),s((p[0]+d[2])/2,(p[1]+d[3])/2,"plats",{p:u,i:f})}}else{let h=l.reduce((f,p)=>[f[0]+p[0]/l.length,f[1]+p[1]/l.length],[0,0]),u={st:a.s,l:a.l,pts:l,c:h,r:Math.max(...l.map(f=>Math.hypot(f[0]-h[0],f[1]-h[1]))),y:n.yNear(h[0],h[1],90)??c};u.nad=this.podBudovou(l),this.buildings.push(u),s(h[0],h[1],"blds",u)}return!1}),r}predlohy(){let t=this.net;for(let e of Object.values(xh)){if(this.predl.has(e))continue;let n=t.stations.findIndex(g=>g.name===e.nazov);if(n<0||!t.stations[n].on.length)continue;let s=t.X(e.p[0]),r=t.Z(e.p[1]),o=t.yNear(s,r,40);if(o===null)continue;this.predl.add(e);let a=Math.hypot(...e.os),l=e.os[0]/a,c=e.os[1]/a,h=(g,x)=>[s+g*l-x*c,r+g*c+x*l],u=e.obrys.map(g=>h(...g)),f=([g,x,m,v])=>h((g+x)/2,(m+v)/2),p=g=>[s,r,l,c,...g];for(let g of e.casti){let[x,m,v,_]=g;this.buildings.push({st:n,l:e.podlazia,pts:[[x,v],[m,v],[m,_],[x,_]].map(y=>h(...y)),c:f(g),r:Math.hypot(m-x,_-v)/2,y:o,ob:p(g)})}this.plochy.push({c:f(e.plocha),r:Math.hypot(e.plocha[1]-e.plocha[0],e.plocha[3]-e.plocha[2])/2,y:o+e.zem,ob:p(e.plocha)});let d=f(e.casti[0]);this.put(d[0],d[1],"blds",{st:n,l:e.podlazia,pts:u,c:d,r:Math.max(...u.map(g=>Math.hypot(g[0]-d[0],g[1]-d[1]))),y:o,m:e,x:s,z:r,ux:l,uz:c})}}predloha(t,e,n,s,r){let o=of(),{G:a,b:l,o:c,t:h,svetla:u}=n.m.postav(this.net.stations[n.st].name,Ua);for(let[f,p]of[[l,this.m.stat],[c,o.omietka],[h,o.tehla]]){let d=new mt(f.build(),p);d.castShadow=d.receiveShadow=!0,a.add(d)}a.position.set(n.x-s,0,n.z-r),a.rotation.y=Math.atan2(-n.uz,n.ux),e.add(a);for(let[f,p,d,g,x]of u)t.box(n.x-s+f*n.ux-d*n.uz,p,n.z-r+f*n.uz+d*n.ux,g,.05,x,16772548,a.rotation.y)}podBudovou(t,e){let n=t.map(u=>u[0]),s=t.map(u=>u[1]),r=this.net,o=r.cell,a=Math.min(...n),l=Math.max(...n),c=Math.min(...s),h=Math.max(...s);for(let u=Math.floor(a/o);u<=Math.floor(l/o);u++)for(let f=Math.floor(c/o);f<=Math.floor(h/o);f++)for(let[p,,d,g,x,m]of r.grid.get(u+","+f)||[]){let v=Math.ceil(Math.hypot(x-d,m-g)/3)||1;for(let _=0;_<=v;_++)if(Da(t,d+(x-d)*_/v,g+(m-g)*_/v)){let y=r.edges[p];if(y.tu.length){let U=1e9,R=0;for(let P=0;P<y.n;P++){let L=Math.hypot(y.x[P]-d,y.z[P]-g);L<U&&(U=L,R=y.s[P])}if(y.tu.some(P=>R>=P[0]-5&&R<=P[1]+5))continue}if(!e||y.main||!Da(t,y.x[0],y.z[0])&&!Da(t,y.x[y.n-1],y.z[y.n-1]))return!0}}return!1}blocked(t,e,n){let s=this.platforms.filter(o=>o.rows.some(a=>Math.hypot(a[0]-t,a[1]-e)<n+12)),r=this.buildings.filter(o=>Math.hypot(o.c[0]-t,o.c[1]-e)<o.r+n+10);return!s.length&&!r.length?null:(o,a,l=.4)=>{for(let c of r)if(C2(c,o,a)<l)return!0;for(let c of s)for(let h=1;h<c.rows.length;h++){let u=c.rows[h-1],f=c.rows[h],p=(u[0]+u[2])/2,d=(u[1]+u[3])/2,g=(f[0]+f[2])/2,x=(f[1]+f[3])/2,m=g-p,v=x-d,_=m*m+v*v,y=Math.max(0,Math.min(1,((o-p)*m+(a-d)*v)/_));if(Math.hypot(p+m*y-o,d+v*y-a)<Math.hypot(u[0]-u[2],u[1]-u[3])/2+l)return!0}return!1}}sweep(t,e,n,s,r){let o=[],a=[],l=[],c=[];for(let u of t)for(let[f,p,d,g]of e){let x=Math.hypot(d-f,g-p),m=-(g-p)/x,v=(d-f)/x,_=o.length/3;u.pts.forEach((y,U)=>{let R=-y[4],P=y[3];for(let[L,S]of[[f,p],[d,g]])o.push(y[0]-n+R*L,S+y[5],y[1]-s+P*L),a.push(R*m,v,P*m),r&&l.push((y[0]-n+R*L)/2.5,(y[1]-s+P*L)/2.5);if(U){let L=_+U*2;c.push(L-2,L-1,L,L-1,L+1,L)}})}let h=new ge;return h.setAttribute("position",new Ht(o,3)),h.setAttribute("normal",new Ht(a,3)),r&&h.setAttribute("uv",new Ht(l,2)),h.setIndex(c),h}build(t){let e={},n=d=>{let g=this.vrstvy?d:"vse";return e[g]||(e[g]={b:new Ft,glow:new Ft,glowN:new Ft,T:new Ca,LA:[],v:d})},s=this.pieces.get(t),[r,o]=t.split(",").map(Number),a=r*tn,l=o*tn,c=new ne;c.position.set(a,0,l);let h=(d,g,x,m=!0)=>{let v=new mt(d,g);return v.castShadow=x,v.receiveShadow=m,c.add(v),v},u=(d,g)=>{let x=n(d),m=c.children.length;if(this.T=x.T,this.LA=x.LA,g(x.b,x.glow,x.glowN),this.vrstvy)for(let v=m;v<c.children.length;v++)c.children[v].traverse(_=>_.layers.set(j0[d]))};this.ED=this.vrstvy?c.userData.ed=[]:null,s.runs.length&&u("kolaje",()=>{h(this.sweep(s.runs,[[-3.1,Vn-.05,-1.95,-.2],[-1.95,-.2,1.95,-.2],[1.95,-.2,3.1,Vn-.05]],a,l,!0),this.m.ballast,!1);let d=.7535,g=[],x=[];for(let S of[-d,d])g.push([S-.036,0,S+.036,0]),x.push([S-.036,-.045,S-.036,0],[S-.012,-.15,S-.012,-.045],[S-.072,-.17,S-.012,-.145],[S+.036,0,S+.036,-.045],[S+.012,-.045,S+.012,-.15],[S+.012,-.145,S+.072,-.17]);h(this.sweep(s.runs,g,a,l),this.m.top,!1),h(this.sweep(s.runs,x,a,l),this.m.side,!1);let m=[],v=new ke,_=new bt,y=new W(1,1,1),U=new W;for(let S of s.runs){let E=this.net.edges[S.e];for(let A=1;A<S.pts.length;A++){let Z=S.pts[A-1],b=S.pts[A],T=b[2]-Z[2],D=Math.atan2(b[0]-Z[0],b[1]-Z[1]);for(let z=Math.ceil(Z[2]/.61)*.61;z<b[2];z+=.61){let B=(z-Z[2])/T;m.push([Z[0]+(b[0]-Z[0])*B-a,Z[5]+(b[5]-Z[5])*B-.002*(S.e%6),Z[1]+(b[1]-Z[1])*B-l,D,E.main,Math.atan2(Z[5]-b[5],T)])}}}let R=new yn(this.sleeperG,this.m.sleeper,m.length),P=new Ut(9276035),L=new Ve(0,0,0,"YXZ");m.forEach((S,E)=>{v.setFromEuler(L.set(S[5],S[3],0)),_.compose(U.set(S[0],S[1],S[2]),v,y),R.setMatrixAt(E,_),R.setColorAt(E,P)}),R.receiveShadow=!0,R.computeBoundingSphere(),c.add(R),c.userData.sleepers=R}),s.runs.length&&u("trakcia",()=>this.catenary(s.runs,c,a,l));let f=this.SL||[];this.SL=null,u("kolaje",d=>{for(let g of s.decks)this.deck(d,g,a,l);for(let g of s.tubes)this.tube(c,g,a,l);for(let g of s.cross)this.crossing(d,g,a,l)}),u("stanice",(d,g,x)=>{for(let m of s.plats)this.platform(d,x,c,m,a,l)});let p=(d,g,x)=>u(d,(m,v,_)=>{let y=[m,v,_].map(R=>R.p.length),U=c.children.length;x(m,v,_),[m,v,_].forEach((R,P)=>{for(let L=y[P]+1;L<R.p.length;L+=3)R.p[L]+=g});for(let R=U;R<c.children.length;R++)c.children[R].position.y+=g});for(let d of s.blds)this.obj("stanica",d.c[0],d.c[1],d.y+(d.nad?7.3:-1),d.r,d.l*3.5+2,{pts:d.pts,st:d.st})||p("stanice",d.y,(g,x,m)=>this.building(g,m,c,d,a,l));for(let d of s.sigs)this.obj("navestidlo",d.x-d.fz*2.36,d.z+d.fx*2.36,d.y,.7,d.dwarf?1:5.6,{kind:d.kind,ref:d.ref}),p("navestidla",d.y,(g,x)=>this.signal(g,x,d,a,l));for(let d of s.stops)this.obj("zarazadlo",d.x,d.z,d.y-.5,1.6,2);for(let[d,g]of[[s.decks,"most"],[s.tubes,"tunel"]])for(let x of d){let m=this.net.at(x.e,(x.a+x.b)/2);this.obj(g,m.x,m.z,this.net.y(x.e,(x.a+x.b)/2)-1.8,2.6,g==="most"?1.6:8,{dl:x.L})}for(let d of s.stops)p("kolaje",d.y,g=>this.buffer(g,d,a,l));u("trakcia",(d,g,x)=>{for(let[m,v,_,y,U,R,P]of f)d.rod([m,v+R-.35,_],[m+y*P,v+R,_+U*P],.035,7041654,5).box(m+y*P,v+R,_+U*P,.7,.1,.28,3817540,Math.atan2(-U,y)),x.box(m+y*P,v+R-.07,_+U*P,.55,.04,.2,16769710,Math.atan2(-U,y))}),u("navestidla",d=>{for(let g of s.zn)sf(d,this.T,g,this,a,l)}),c.userData.lamps=[];for(let d of Object.values(e))u(d.v,()=>{if(d.LA.length&&c.add(O0(d.LA.map(g=>[g[0],g[1],g[2],g[4]||[0,0,0,0].fill(g[3]-.14)]))),d.T.empty||h(d.T.build(),nf(),!1),d.b.empty||h(d.b.build(),this.m.stat,!0),d.glow.empty||h(d.glow.build(),this.m.glow,!1,!1),!d.glowN.empty){let g=h(d.glowN.build(),this.m.glow,!1,!1);g.visible=this.night>.4,c.userData.lamps.push(g)}});return this.ED=null,c}lampaStoziar(t,e,n,s,r,o,a){let l=Zr(Math.round(t),Math.round(e))%100,c=1e9,h=1;for(let x of this.net.stations){let m=Math.hypot(x.x-t,x.z-e);m<c&&(c=m,h=x.halt)}let u=this.crossings.some(x=>Math.hypot(x.x-t,x.z-e)<45);if(l>=(c<(h?130:700)?62:u?80:7))return;let f=7.4,p=1.5,d=t-o,g=e-a;(this.SL||(this.SL=[])).push([d,n,g,s,r,f,p]),this.LA.push([d+s*p,n+f-.12,g+r*p,n-.17])}catenary(t,e,n,s){let r=[],o=[],a=this.net,l=54;for(let c of t){let h=a.edges[c.e];if(!h.el)continue;let u=h.c[h.n-1],f=Math.max(1,Math.round(u/l)),p=u/f,d=h.len/f,g=_=>a.zc(c.e,_*p),x=c.pts[0][2],m=c.pts[c.pts.length-1][2],v=_=>{let y=a.at(c.e,g(_)),U=_===0||_===f?0:_%2?.2:-.2;return{x:y.x,z:y.z,rx:-y.tz,rz:y.tx,zz:U,y:a.y(c.e,g(_))}};for(let _=0;_<f;_++){let y=g(_+.5);if(y<x||y>=m)continue;let U=v(_),R=v(_+1),P=(A,Z)=>{let b=g(_+A),T=a.at(c.e,b),D=U.zz+(R.zz-U.zz)*A;return[T.x-T.tz*D-n,Z+a.y(c.e,b),T.z+T.tx*D-s]},L=8,S=P(0,5.52),E=P(0,6.95);for(let A=1;A<=L;A++){let Z=A/L,b=P(Z,5.52),T=6.95-1*4*Z*(1-Z),D=P(Z,d<25?6.95:T);o.push(...S,...b,...E,...D),A<L&&d>=25&&o.push(...b,...D),S=b,E=D}if(_>0||d>40)for(let A of c.e%2?[1,-1]:[-1,1]){let Z=U.x+U.rx*3.15*A,b=U.z+U.rz*3.15*A;if(h.tu.some(D=>g(_)>D[0]-1&&g(_)<D[1]+1)||a.near(Z,b,6)<2.45)continue;let T=this.blocked(Z,b,4);if(!(T&&T(Z,b,-.3))){if(this.obj("stoziar",Z,b,U.y-.6,.7,8.2))break;r.push([Z-n,b-s,Math.atan2(-U.rz*A,U.rx*A),U.y]),this.lampaStoziar(Z,b,U.y,-U.rx*A,-U.rz*A,n,s);break}}}}if(o.length){let c=new ge;c.setAttribute("position",new Ht(o,3));let h=new na(c,this.m.wire);e.add(h),e.userData.wire=h}if(r.length){let c=new yn(this.mastG,this.m.mast,r.length),h=new bt,u=new ke;r.forEach((f,p)=>{u.setFromAxisAngle(P2,f[2]),h.compose(new W(f[0],f[3],f[1]),u,new W(1,1,1)),c.setMatrixAt(p,h)}),c.castShadow=c.receiveShadow=!0,c.computeBoundingSphere(),e.add(c)}}tube(t,e,n,s){let r=this.net,o=e.b-e.a,a=Math.max(1,Math.ceil(o/12)),l=[],c=r.at(e.e,(e.a+e.b)/2),h=m=>r.near(c.x-c.tz*m*4.4,c.z+c.tx*m*4.4,3,e.e)<2.4,u=[[0,6.7],[1.4,6.5],[2.5,5.8],[3.1,4.4],[3.3,2.2],[3.3,-.62]],f=[[0,6.7],[2.5,6.7]],p=new Ft,d=[...h(-1)?f:u].reverse().map(([m,v])=>[-m,v]).concat((h(1)?f:u).slice(1));for(let m=0;m<=a;m++){let v=e.a+o*m/a,_=r.at(e.e,v);l.push({x:_.x-n,z:_.z-s,y:r.y(e.e,v),rx:-_.tz,rz:_.tx,tx:_.tx,tz:_.tz})}let g=(m,v,_,y=0)=>[m.x+m.rx*v+m.tx*y,m.y+_,m.z+m.rz*v+m.tz*y];for(let m=1;m<=a;m++){let v=l[m-1],_=l[m];for(let y=1;y<d.length;y++)p.quad(g(v,...d[y-1]),g(v,...d[y]),g(_,...d[y]),g(_,...d[y-1]),m%2?2828583:3157547);p.quad(g(v,-3.3,-.62),g(_,-3.3,-.62),g(_,3.3,-.62),g(v,3.3,-.62),2499359)}for(let[m,v,_]of[[l[0],e.p0,-.4],[l[a],e.p1,.4]])if(v)for(let y=1;y<d.length;y++){let U=E=>{let A=E[1]>5?1.9:1.2;return[E[0]*(1+1.3/Math.max(3.3,Math.abs(E[0])+.01)*(Math.abs(E[0])>1?1:.4)),E[1]>0?E[1]+(E[1]>4?A:0):E[1]-1]},R=d[y-1],P=d[y],L=U(R),S=U(P);p.quad(g(m,...R,_),g(m,...P,_),g(m,...S,_),g(m,...L,_),10130308),p.quad(g(m,...L,_),g(m,...S,_),g(m,...S,-_*3),g(m,...L,-_*3),9077880),p.quad(g(m,...R,_),g(m,...P,_),g(m,...P,0),g(m,...R,0),6972762)}let x=new mt(p.build(),this.m.tube||(this.m.tube=new Ue({vertexColors:!0,side:Pe})));x.castShadow=!0,t.add(x)}deck(t,e,n,s){let r=e.b-e.a,o=Math.max(1,Math.ceil(r/8)),a=this.net,l=2.5,c=[];for(let d=0;d<=o;d++){let g=e.a+r*d/o,x=a.at(e.e,g);c.push({x:x.x-n,z:x.z-s,y:a.y(e.e,g),rx:-x.tz,rz:x.tx})}let h=(d,g,x)=>[d.x+d.rx*g,d.y+x,d.z+d.rz*g],u=9407362,f=5925468,p=r>14?-1.75:-1.25;for(let d=1;d<=o;d++){let g=c[d-1],x=c[d];t.quad(h(g,-l,-.5),h(g,l,-.5),h(x,l,-.5),h(x,-l,-.5),u),t.quad(h(g,l,p),h(g,-l,p),h(x,-l,p),h(x,l,p),u),t.quad(h(g,-l,p),h(g,-l,-.1),h(x,-l,-.1),h(x,-l,p),u),t.quad(h(g,l,-.1),h(g,l,p),h(x,l,p),h(x,l,-.1),u);for(let m of[-l,l])if(!(a.near(g.x+n+g.rx*m*1.7,g.z+s+g.rz*m*1.7,4,e.e)<2.6)){t.rod(h(g,m,-.1),h(g,m,1),.03,f,5);for(let _ of[.5,1])t.rod(h(g,m,_),h(x,m,_),.024,f,5)}}for(let[d,g]of[[c[0],e.p0],[c[o],e.p1]])g&&t.box(d.x,d.y-3.4,d.z,5.4,5.6,1.2,10130826,Math.atan2(-d.rz,d.rx));if(r>34){let d=Math.round(r/24);for(let g=1;g<d;g++){let x=c[Math.round(o*g/d)];t.box(x.x,x.y-11,x.z,3.6,19,1.5,10130826,Math.atan2(-x.rz,x.rx))}}}crossing(t,e,n,s){let r=this.net.at(e.e,e.s),o=e.y,a=r.x-n,l=r.z-s,c=e.u,h=[-c[1],c[0]],u=e.w/2+.4,f=e.track?8023382:5921371,p=(v,_,y)=>[a+c[0]*v+h[0]*_,o+y,l+c[1]*v+h[1]*_],d=Math.max(.45,Math.abs(r.tx*h[0]+r.tz*h[1])),g=1.9/d,x=7.5/d,m=[[-x,-.62],[-g,-.012],[g,-.012],[x,-.62]];for(let v=1;v<4;v++){let[_,y]=m[v-1],[U,R]=m[v];t.quad(p(_,u,y),p(U,u,R),p(U,-u,R),p(_,-u,y),f);for(let P of[-1,1]){let L=[p(_,u*P,y),p(U,u*P,R),p(U,u*P,R-.6),p(_,u*P,y-.6)];P>0&&L.reverse(),t.quad(...L,7235934)}}if(!e.track){for(let v of[-1,1]){let[_,,y]=p(-v*(5.2/d),(u+.9)*v,0),U=Math.atan2(c[0]*v,c[1]*v);if(!(this.net.near(_+n,y+s,4)<2.6)){t.rod([_,o-.7,y],[_,o+2.4,y],.05,14211282);for(let R of[.6,-.6])t.geo(new Te(1.15,.14,.03),15921386,new bt().makeRotationFromEuler(new Ve(0,U,R,"YXZ")).setPosition(_,o+2.35,y));e.sk=d}}e.sk=d}}platform(t,e,n,{p:s,i:r},o,a){let l=T=>[T[2],T[3],T[0],T[1],T[4]],c=l(s.rows[r-1]),h=l(s.rows[r]),u=.38+c[4],f=.38+h[4],p=[c[0]-o,c[1]-a],d=[c[2]-o,c[3]-a],g=[h[0]-o,h[1]-a],x=[h[2]-o,h[3]-a],m=(T,D,z)=>[T[0]+(D[0]-T[0])*z,T[1]+(D[1]-T[1])*z],v=(T,D)=>[T[0],D,T[1]],_=Math.hypot(d[0]-p[0],d[1]-p[1]),y=[[0,.16,12104874],[.16,.3,15329247],[.3,_-.3,7828590],[_-.3,_-.16,15329247],[_-.16,_,12104874]];for(let[T,D,z]of y)D>T&&t.quad(v(m(p,d,T/_),u),v(m(g,x,T/_),f),v(m(g,x,D/_),f),v(m(p,d,D/_),u),z);let U=Vn-.1+Math.min(c[4],h[4]),R=10262413;t.quad(v(p,U),v(g,U),v(g,f),v(p,u),R),t.quad(v(d,u),v(x,f),v(x,U),v(d,U),R),r===1&&t.quad(v(p,u),v(d,u),v(d,U),v(p,U),R),r===s.rows.length-1&&t.quad(v(x,f),v(g,f),v(g,U),v(x,U),R);let P=(p[0]+d[0])/2,L=(p[1]+d[1])/2,S=(d[0]-p[0])/_,E=(d[1]-p[1])/_,A=Math.atan2(-E,S),Z=s.rows.length,b=(T,D,z,B)=>!this.obj(T,P+o,L+a,u-.1,D,z,{st:s.st,...B});if(rf(t,this.T,s,r,{je:b,net:this.net,mx:P,mz:L,Y:u,W:_,a:[S,E],L:Math.hypot(g[0]-p[0],g[1]-p[1]),vol:this.net.near(c[0],c[1],4)<2.2?this.net.near(c[2],c[3],4)<2.2?0:1:-1}),r%3===2&&b("lampast",.5,5)){let T=[P,L],D=(B,H,J)=>[T[0]+S*B-E*H,J,T[1]+E*B+S*H],z=_/2-.05;this.LA.push([P,5.1+c[4],L,0,[D(-z,-10,u+.03),D(z,-10,u+.03),D(z,10,u+.03),D(-z,10,u+.03)]],[P,5.1+c[4],L,c[4]-.17]),t.rod([P,u,L],[P,5.2+c[4],L],.055,5002072).box(P,5.22+c[4],L,Math.min(1.9,_),.07,.12,5002072,A);for(let B of[-1,1])e.box(P+S*B*.7,5.17+c[4],L+E*B*.7,.42,.04,.2,16773320,A)}if(r%6===4&&_>1.6&&b("lavicka",.95,.8)){t.box(P,u+.45,L,.42,.05,1.7,9067052,A);for(let T of[-.65,.65])t.box(P-E*T,u+.22,L+S*T,.36,.44,.06,3817283,A)}if((r===Math.max(1,Math.floor(Z*.2))||r===Math.floor(Z*.75))&&b("tabula",1.6,3)){let T=this.net.stations[s.st].name,D=(this.signM||(this.signM={}))[T]||(this.signM[T]=Ua(T)),z=3.1,B=-E,H=S;for(let J of[-1.3,1.3])t.rod([P+B*J,u,L+H*J],[P+B*J,2.95+c[4],L+H*J],.04,5002072);for(let J of[0,Math.PI]){let $=new mt(this.signG||(this.signG=new Me(3.1,.58)),D);$.position.set(P+(J?-S:S)*.045,2.6+c[4],L+(J?-E:E)*.045),$.rotation.y=Math.atan2(S,E)+J,n.add($)}t.box(P,2.6+c[4],L,.07,.62,z+.06,864108,A)}}nadTratou(t,e,n,s,r,o){let a=s.pts.map(L=>[L[0]-r,L[1]-o]);a.length>3&&Math.hypot(a[0][0]-a[a.length-1][0],a[0][1]-a[a.length-1][1])<.1&&a.pop();let l=0;a.forEach((L,S)=>{let E=a[(S+1)%a.length];l+=L[0]*E[1]-E[0]*L[1]}),l<0&&(a=a.reverse());let c=Math.max(1,s.l-1),h=7.35,u=h+1+c*3.6,f=13617336,p=5593434,d=9408394,g=a.map(L=>new ie(L[0],L[1])),x=0,m=null;for(let[L,S,E]of Ur.triangulateShape(g,[])){let A=(T,D)=>[a[T][0],D,a[T][1]],Z=(a[S][0]-a[L][0])*(a[E][1]-a[L][1])-(a[E][0]-a[L][0])*(a[S][1]-a[L][1]),b=Z>0?[L,S,E]:[L,E,S];t.tri(A(b[0],h),A(b[1],h),A(b[2],h),d),t.tri(A(b[0],u),A(b[2],u),A(b[1],u),8224898)}a.forEach((L,S)=>{let E=a[(S+1)%a.length],A=Math.hypot(E[0]-L[0],E[1]-L[1]);if(A<.2)return;let Z=(E[0]-L[0])/A,b=(E[1]-L[1])/A,T=b,D=-Z,z=Math.atan2(-b,Z),B=(H,J,$)=>[L[0]+Z*H+T*$,J,L[1]+b*H+D*$];t.quad(B(A,h,0),B(0,h,0),B(0,u+.6,0),B(A,u+.6,0),f),t.box(...B(A/2,h+.35,.1),A+.2,.9,.24,p,z).box(...B(A/2,u+.5,0),A+.3,.3,.4,14999764,z);for(let H=0;H<c;H++){let J=h+2.7+H*3.6,$=Math.max(1,Math.floor(A/2.4));if(A<1.6)break;t.box(...B(A/2,J,.02),A-.5,2.2,.1,15328988,z);for(let X=0;X<$;X++){let rt=(X+.5)*A/$;t.box(...B(rt,J,.06),A/$-.24,2,.06,2503742,z),Zr(X*5+H,S*11)%5<3&&e.box(...B(rt,J,.08),A/$-.28,1.95,.04,16769188,z)}}A>x&&(x=A,m=[B,A,z,Z,b])});let[,,,v,_]=m,y=[0,0];for(let L of a)y[0]+=L[0]/a.length,y[1]+=L[1]/a.length;let U=(L,S)=>this.net.near(L+r,S+o,8);for(let L=-14;L<=14;L++)for(let S=-14;S<=14;S++){let E=null;for(let A of[0,.8,-.8,1.6,-1.6,2.4,-2.4]){let Z=y[0]+v*L*9-_*(S*7+A),b=y[1]+_*L*9+v*(S*7+A);if(!Da(a,Z,b))continue;let T=U(Z,b);T>2.35&&(!E||T>E[2])&&(E=[Z,b,T])}E&&(t.box(E[0],h/2-.4,E[1],.55,h+.8,.55,10724252,Math.atan2(-_,v)),e.box(E[0]+v*4.5,h-.06,E[1]+_*4.5,1.3,.08,.22,16773327,Math.atan2(-_,v)))}let R=this.net.stations[s.st].name,P=Ua(R,{bg:"#0d2f6c",fg:"#ffffff",w:1024,h:100,frame:!1});for(let[L,S]of a.entries()){let E=a[(L+1)%a.length],A=Math.hypot(E[0]-S[0],E[1]-S[1]);if(A<14)continue;let Z=(E[1]-S[1])/A,b=-(E[0]-S[0])/A,T=Math.min(12,A*.6),D=new mt(new Me(T,T*.1),P);D.position.set((S[0]+E[0])/2+Z*.26,h+.4,(S[1]+E[1])/2+b*.26),D.scale.y=.75,D.rotation.y=Math.atan2(Z,b),n.add(D)}}building(t,e,n,s,r,o){if(s.m)return this.predloha(e,n,s,r,o);if(s.nad)return this.nadTratou(t,e,n,s,r,o);let a=s.pts.map(X=>[X[0]-r,X[1]-o]),l=0;a.forEach((X,rt)=>{let vt=a[(rt+1)%a.length];l+=X[0]*vt[1]-vt[0]*X[1]}),l<0&&(a=a.reverse());let c=Math.max(1,s.l),h=c*3.5+.5,u=Vn-.1,f=14204806,p=9275002,d=0,g=1,x=0;a.forEach((X,rt)=>{let vt=a[(rt+1)%a.length],K=Math.hypot(vt[0]-X[0],vt[1]-X[1]),lt=(vt[0]-X[0])/K,St=(vt[1]-X[1])/K,yt=St,kt=-lt,Vt=Math.atan2(-St,lt);K>d&&(d=K,g=lt,x=St);let Pt=(Ot,Kt,q)=>[X[0]+lt*Ot+yt*q,Kt,X[1]+St*Ot+kt*q];t.quad(Pt(K,.5,0),Pt(0,.5,0),Pt(0,h,0),Pt(K,h,0),f),t.quad(Pt(K,u,.08),Pt(0,u,.08),Pt(0,.5,.08),Pt(K,.5,.08),p),t.quad(Pt(K,.5,.08),Pt(0,.5,.08),Pt(0,.5,0),Pt(K,.5,0),p),t.box(...Pt(K/2,h-.12,.08),K+.16,.24,.16,15722191,Vt);let se=Math.floor(K/2.9);for(let Ot=0;Ot<c;Ot++)for(let Kt=0;Kt<se;Kt++){let q=(Kt+.5)*K/se,ce=2+Ot*3.5,$t=Ot===0&&se>2&&Kt===se>>1,Wt=$t?2.5:1.65,It=$t?1.15:ce;t.box(...Pt(q,It,.03),1.32,Wt+.22,.1,$t?5913122:15854816,Vt);let xe=!$t&&Zr(Kt*7+Ot,rt*13)%3===0;t.box(...Pt(q,It+($t?.35:0),.07),$t?.8:1.08,$t?Wt*.55:Wt,.06,2042419,Vt),$t||t.box(...Pt(q,It,.1),.06,Wt,.05,15854816,Vt),xe&&e.box(...Pt(q,It,.085),1.06,Wt-.03,.04,16766346,Vt)}});let m=1e9,v=-1e9,_=1e9,y=-1e9;for(let X of a){let rt=X[0]*g+X[1]*x,vt=-X[0]*x+X[1]*g;m=Math.min(m,rt),v=Math.max(v,rt),_=Math.min(_,vt),y=Math.max(y,vt)}let U=.6;m-=U,v+=U,_-=U,y+=U;let R=(y-_)/2,P=R*.62,L=Math.min((v-m)/2-.1,R),S=(X,rt,vt)=>[X*g-rt*x,vt,X*x+rt*g],E=(_+y)/2,A=h-.02,Z=8141608,b=S(m+L,E,A+P),T=S(v-L,E,A+P),D=S(m,_,A),z=S(v,_,A),B=S(v,y,A),H=S(m,y,A);if(R>11){for(let[X,rt,vt]of Ur.triangulateShape(a.map(K=>new ie(K[0],K[1])),[])){let K=(a[rt][0]-a[X][0])*(a[vt][1]-a[X][1])-(a[vt][0]-a[X][0])*(a[rt][1]-a[X][1]),lt=St=>[a[St][0],h,a[St][1]];t.tri(lt(X),K>0?lt(vt):lt(rt),K>0?lt(rt):lt(vt),8224898)}a.forEach((X,rt)=>{let vt=a[(rt+1)%a.length],K=Math.hypot(vt[0]-X[0],vt[1]-X[1]);K>.2&&t.box((X[0]+vt[0])/2,h+.3,(X[1]+vt[1])/2,K+.3,.7,.35,14998726,Math.atan2(X[1]-vt[1],vt[0]-X[0]))})}else t.quad(z,D,b,T,Z),t.quad(H,B,T,b,Z),t.tri(D,H,b,Z),t.tri(B,z,T,Z),t.quad(D,z,B,H,12168076);R<=11&&t.box(...S((m+v)/2+1.5,E+.8,A+P),.7,1.7,.7,9062968,Math.atan2(-x,g));let J=this.net.stations[s.st].name,$=Ua(J,{bg:"#f4efe2",fg:"#1b1b1b"});for(let[X,rt]of[[_+U,0],[y-U,Math.PI]]){let vt=new mt(new Me(Math.min(6,d*.6),Math.min(6,d*.6)*.1875),$),K=S((m+v)/2,X+(rt?.2:-.2),c>1?3.75:h-.65);vt.position.set(...K),vt.rotation.y=Math.atan2(-x,g)+(rt?0:Math.PI),n.add(vt)}}signal(t,e,n,s,r){let o=-n.fz,a=n.fx,l=Math.atan2(-n.fx,-n.fz),c=n.x-s+o*2.36,h=n.z-r+a*2.36,u=2764080,f=(g,x,m=0)=>[c-n.fx*x+o*m,g,h-n.fz*x+a*m];if(n.dwarf||n.kind==="s"){let g=n.dwarf?.1:3.2;t.box(c,g/2-.4,h,.14,g+.6,.14,10133668,l).box(c,g+.25,h,.3,.55,.2,1382170,l),e.box(...f(g+.12,.11),.13,.13,.02,3108095,l);return}t.rod([c,Vn,h],[c,4.3,h],.075,15263972,8).box(c,Vn+.15,h,.5,.5,.5,10131344);for(let g=0;g<3;g++)t.rod([c,.6+g*1.2,h],[c,1.2+g*1.2,h],.079,n.kind==="m"?12854813:3093559,8);let p=n.kind==="d"?2:4,d=.28*p+.2;t.box(c,4.3+d/2,h,.42,d,.22,1382170,l);for(let g=0;g<p;g++){let x=4.3+d-.24-g*.28;t.box(...f(x+.09,.19),.2,.02,.16,1382170,l),g===1?e.box(...f(x,.12),.15,.15,.02,4063098,l):t.box(...f(x,.115),.15,.15,.02,3159098,l)}}buffer(t,e,n,s){let r=e.x-n,o=e.z-s,a=Math.atan2(-e.fx,-e.fz),l=-e.fz,c=e.fx;for(let h of[-.75,.75])t.box(r+l*h,.45,o+c*h,.16,1.2,.2,3882819,a).rod([r+l*h,.95,o+c*h],[r+l*h+e.fx*1.4,-.1,o+c*h+e.fz*1.4],.06,3882819);t.box(r,1.05,o,2.4,.34,.22,12854813,a);for(let h of[-.6,.6])t.box(r+l*h-e.fx*.01,1.05,o+c*h-e.fz*.01,.4,.345,.225,15921902,a)}setNight(t){this.night=t;for(let e of this.loaded.values())for(let n of e.userData.lamps||[])n.visible=t>.4}update(t,e=1){let n=Math.ceil(this.range/tn),s=Math.floor(t.x/tn),r=Math.floor(t.z/tn),o=[];for(let l=-n;l<=n;l++)for(let c=-n;c<=n;c++){let h=s+l+","+(r+c),u=Math.hypot((s+l+.5)*tn-t.x,(r+c+.5)*tn-t.z);u<this.range&&this.pieces.has(h)&&!this.loaded.has(h)&&o.push([u,h])}let a=new Set;for(let l of this.way||[]){if(l[2]>(this.ah||0))break;let c=Math.floor(l[0]/tn)+","+Math.floor(l[1]/tn);a.has(c)||(a.add(c),this.pieces.has(c)&&!this.loaded.has(c)&&!o.some(h=>h[1]===c)&&o.push([l[2],c]))}o.sort((l,c)=>l[0]-c[0]);for(let[,l]of o.slice(0,e)){let c=this.build(l);this.loaded.set(l,c),this.scene.add(c)}for(let[l,c]of this.loaded){let h=Math.hypot(c.position.x+tn/2-t.x,c.position.z+tn/2-t.z);c.userData.sleepers&&(c.userData.sleepers.visible=h<900),c.userData.wire&&(c.userData.wire.visible=h<1500),h>this.range+250&&!a.has(l)&&(this.dispose(c),this.loaded.delete(l))}return o.length}};var vh={motorway:[31,2.6,2.6],trunk:[25,2.2,2],primary:[21,1.8,1.7],secondary:[19,1.7,1.2],tertiary:[15,1.6,.9],minor:[10.5,1.4,.32],service:[6,1,.1]},jr=1e3,L2=[0,900,1800],za=class{constructor(t,e,n,s,r){Object.assign(this,{scene:t,net:e,world:n,land:s,snd:r}),this.fl=new Ks(t,230),this.max=90,this.reset();let o=new Ft;for(let l=0;l<8;l++)o.box(-.3-l*.55-.27,0,0,.55,.11,.05,l%2?16052972:12854813);o.box(.35,0,0,.6,.22,.12,3027509),this.armG=o.build();let a=new Ft;a.box(0,.45,0,.36,1.5,.36,12172477).box(0,1.24,0,.44,.08,.44,5593435),this.postG=a.build(),this.lampG=new ia(.11,16),this.red=new be({color:16720914,fog:!1}),this.off=new be({color:2755850})}reset(){this.cars=[],this.lines=[],this.keys="";for(let t of this.groups||[])this.scene.remove(t.G);this.groups=[],this.gn=-1,this.t=0,this.fl&&this.fl.clear()}roads(t){this.C=this.spots(t);let e=this.land.t,n=[...e.v.values()].filter(l=>l.z===14&&l.ok===1),s=n.map(l=>l.x+"/"+l.y).sort().join()+"|"+this.world.crossings.length;if(s===this.keys&&Math.hypot(t.x-this.lx,t.z-this.lz)<250)return;this.keys=s,this.lx=t.x,this.lz=t.z;let r=new Map(this.lines.map(l=>[l.g,l])),o=[];for(let l of n)for(let c of l.data.transportation||[])if(!(c.t!==2||!vh[c.c]||c.b==="tunnel"||!this.C.some(h=>!(c.x1<h[0]-jr||c.x0>h[0]+jr||c.z1<h[1]-jr||c.z0>h[1]+jr))))for(let h of c.r){let u=r.get(h);if(!u){let f=h.length/2,p=[0];for(let d=1;d<f;d++)p.push(p[d-1]+Math.hypot(h[2*d]-h[2*d-2],h[2*d+1]-h[2*d-1]));if(p[f-1]<12)continue;u={g:h,n:f,s:p,len:p[f-1],c:c.c,k:vh[c.c],f:c,id:o.length}}u.x=[],o.push(u)}this.lines=o;for(let l of this.cars)o.includes(l.l)||(l.dead=!0);for(let l of this.groups)for(let c of o){let h=9,u=0;for(let f=1;f<c.n;f++){let p=c.g[2*f-2],d=c.g[2*f-1],g=c.g[2*f]-p,x=c.g[2*f+1]-d,m=Math.max(0,Math.min(1,((l.x-p)*g+(l.z-d)*x)/(g*g+x*x||1e-9))),v=Math.hypot(p+g*m-l.x,d+x*m-l.z);v<h&&(h=v,u=c.s[f-1]+(c.s[f]-c.s[f-1])*m)}h<7&&c.x.push({G:l,s:u})}this.W=[];let a=0;for(let l of o){let c=1e9;for(let h of this.way||[]){if(h[2]>2700)break;for(let u=0;u<l.n;u+=Math.max(1,l.n>>3))c=Math.min(c,Math.hypot(l.g[2*u]-h[0],l.g[2*u+1]-h[1]))}a+=l.len*l.k[2]*(c<350?2.6:1),this.W.push(a)}this.want=Math.min(this.max,Math.round(a/260))}spots(t){let e=[[t.x,t.z]];for(let n of L2)if(n){let s=(this.way||[]).find(r=>r[2]===n);s&&e.push(s)}return e}inside(t,e,n=1){return this.C.some(s=>Math.hypot(t-s[0],e-s[1])<jr*n)}pt(t,e,n={}){let s=1;for(;s<t.n-1&&t.s[s]<e;)s++;let r=t.s[s]-t.s[s-1]||1e-9,o=(e-t.s[s-1])/r,a=t.g[2*s-2],l=t.g[2*s-1];return n.tx=(t.g[2*s]-a)/r,n.tz=(t.g[2*s+1]-l)/r,n.x=a+n.tx*r*o,n.z=l+n.tz*r*o,n}spawn(t,e,n,s,r){e.f.o&&(s=e.f.o);let o=Math.random(),a=e.k[0]>14?o<.42?0:o<.78?1:o<.88?2:o<.97?3:4:o<.5?0:o<.9?1:2,l={l:e,s:n,d:s,k:a,v:r??e.k[0]*.8,f:.85+Math.random()*.3,c:a===3?ba[Math.random()*6|0]:a===4?[15330028,2056090,12728860][Math.random()*3|0]:ba[Math.random()*ba.length|0],a:null,lp:e.f.o&&vh[e.c][1]>2&&Math.random()<.3?-1:1};return this.cars.push(l),l}fill(t,e){for(let n=0;n<24&&this.cars.length<this.want;n++){let s=Math.random()*this.W[this.W.length-1],r=this.lines[this.W.findIndex(h=>h>=s)];if(!r)return;let o=Math.random()*r.len,a=r.f.o||(Math.random()<.5?1:-1),l=this.pt(r,o),c=Math.hypot(l.x-t.x,l.z-t.z);!this.inside(l.x,l.z)||!e&&c<750||this.cars.some(h=>h.l===r&&h.d===a&&Math.abs(h.s-o)<16)||r.x.some(h=>Math.abs(h.s-o)<18)||this.spawn(t,r,o,a)}}crossings(){if(this.gn===this.world.crossings.length)return;this.gn=this.world.crossings.length;for(let n of this.groups)this.scene.remove(n.G);this.groups=[];let t=this.world.crossings.filter(n=>!n.track),e=new Set;for(let n of t){if(e.has(n))continue;let s=[n];e.add(n);for(let h=0;h<s.length;h++)for(let u of t)!e.has(u)&&Math.hypot(u.x-s[h].x,u.z-s[h].z)<14&&(e.add(u),s.push(u));let r=n.u,o=s.reduce((h,u)=>h+u.x,0)/s.length,a=s.reduce((h,u)=>h+u.z,0)/s.length,l=s.reduce((h,u)=>h+u.y,0)/s.length,c=s.map(h=>(h.x-o)*r[0]+(h.z-a)*r[1]);this.groups.push({m:s,u:r,x:o,z:a,y:l,a:Math.min(...c),b:Math.max(...c),w:n.w,bar:s.some(h=>h.bar),k:0,closed:!1,sk:Math.max(.45,Math.min(...s.map(h=>{let u=this.net.at(h.e,h.s);return Math.abs(-u.tx*r[1]+u.tz*r[0])})))})}this.keys=""}gear(t){let e=t.G=new ne;e.position.set(t.x,t.y,t.z),t.arms=[],t.lamps=[];let n=[-t.u[1],t.u[0]],s=this.world.m.stat;for(let r of[-1,1]){let o=(r<0?t.a:t.b)+r*5.4/t.sk,a=t.w/2+.75,l=t.u[0]*o+n[0]*a*-r,c=t.u[1]*o+n[1]*a*-r,h=Math.atan2(t.u[0]*r,t.u[1]*r);if(this.net.near(t.x+l,t.z+c,4)<2.4)continue;if(t.bar){let f=new mt(this.postG,s);f.position.set(l,-.35,c),f.rotation.y=h,f.castShadow=!0;let p=new mt(this.armG,s),d=new ne;d.position.set(l+t.u[0]*r*.24,.78,c+t.u[1]*r*.24),d.rotation.y=h+Math.PI,p.castShadow=!0,d.add(p),d.scale.setScalar(1),p.scale.x=Math.min(1.35,(t.w/2+.5)/4.4+.25),t.arms.push([p,1]),e.add(f,d)}for(let f of[-.16,.16]){let p=new mt(this.lampG,this.off);p.position.set(l+t.u[0]*r*.26+n[0]*f+(t.bar?n[0]*-r*.7:0),2.05,c+t.u[1]*r*.26+n[1]*f+(t.bar?n[1]*-r*.7:0)),p.rotation.y=h,t.lamps.push(p),e.add(p)}let u=new Ft;u.rod([l+(t.bar?n[0]*-r*.7:0),-.7,c+(t.bar?n[1]*-r*.7:0)],[l+(t.bar?n[0]*-r*.7:0),2.4,c+(t.bar?n[1]*-r*.7:0)],.05,14211282).box(l+t.u[0]*r*.2+(t.bar?n[0]*-r*.7:0),2.05,c+t.u[1]*r*.2+(t.bar?n[1]*-r*.7:0),.68,.4,.08,1513755,h),e.add(new mt(u.build(),s))}this.scene.add(e)}guard(t,e,n){let s=new Map;for(let c of t.path){if(c.d0>1600)break;s.set(c.e,c)}let r=new Set([t.front.e,t.rear.e]),o=Math.abs(t.v),a=!1,l=t.ext&&t.ext.length?t.veh.concat(...t.ext.map(c=>c.veh)):t.veh;for(let c of this.groups){let h=Math.hypot(c.x-e.x,c.z-e.z);if(h>2200){c.G&&(this.scene.remove(c.G),c.G=null),c.closed=!1,c.k=0;continue}c.G||this.gear(c);let u=1e9,f=!1;for(let v of c.m){let _=s.get(v.e);if(_){let y=_.d0+(v.s-_.from)*_.sign;y>-2&&(u=Math.min(u,y))}}for(let v of t.ext||[])for(let _ of c.m){let y=v.path.get(_.e);if(y&&v.v>.6){let U=y.d0+(_.s-y.from)*y.sign;U>-2&&U<Math.max(120,v.v*34)&&(f=!0)}}let d=l.some(v=>Math.hypot(v[0]-c.x,v[1]-c.z)<v[2]+(c.b-c.a))||f||u<1e8&&(o>.6?u<Math.max(120,o*34):u<(c.closed?260:45));d&&!c.closed?(c.closed=!0,(c.bar||o>.6)&&this.queue(c,e)):!d&&c.closed&&(c.closed=!1),c.k+=Math.max(-n/5,Math.min(n/7,(c.closed?1:0)-c.k));let g=c.k*c.k*(3-2*c.k);for(let[v]of c.arms)v.rotation.z=-(1-g)*1.45;let x=c.closed||c.k>.05,m=Math.floor(this.t*1.9)%2;c.lamps.forEach((v,_)=>{v.material=x&&_%2===m?this.red:this.off}),x&&h<60&&(a=Math.max(a||0,(1-h/60)**1.5))}a&&(this.bt=(this.bt||0)+n)>.52&&(this.bt=0,this.snd.bell(a*.5))}queue(t,e){if(!(Math.hypot(t.x-e.x,t.z-e.z)<200)){for(let n of this.lines)for(let s of n.x)if(s.G===t)for(let r of n.f.o?[n.f.o]:[1,-1]){let o=n.k[2]>.5?1+(Math.random()*4|0):Math.random()<.5?1:0;for(let a=0;a<o&&this.cars.length<220;a++){let l=(r>0?-t.a:t.b)+7.4/t.sk+2.2+a*7.4,c=s.s-r*(Math.abs(l)+0);c>2&&c<n.len-2&&!this.cars.some(h=>h.l===n&&h.d===r&&Math.abs(h.s-c)<6.6)&&this.spawn(e,n,c,r,0)}}}}hop(t){let e=t.l,n=this.pt(e,t.d>0?e.len:0),s=n.tx*t.d,r=n.tz*t.d,o=null;for(let a of this.lines){if(a===e&&e.len<60)continue;let l=a.f;if(!(n.x<l.x0-6||n.x>l.x1+6||n.z<l.z0-6||n.z>l.z1+6))for(let c=1;c<a.n;c++){let h=a.g[2*c-2],u=a.g[2*c-1],f=a.g[2*c]-h,p=a.g[2*c+1]-u,d=Math.hypot(f,p)||1e-9,g=Math.max(0,Math.min(1,((n.x-h)*f+(n.z-u)*p)/(d*d))),x=Math.hypot(h+f*g-n.x,u+p*g-n.z);if(x>5)continue;let m=a.s[c-1]+d*g;for(let v of[1,-1]){if(a.f.o&&a.f.o!==v||a===e&&Math.abs(m-(t.d>0?e.len:0))<8||(v>0?m>a.len-6:m<6))continue;let _=(f/d*s+p/d*r)*v;if(_<-.5)continue;let y=_+Math.random()*.9+a.k[2]*.15-x*.1;(!o||y>o.sc)&&(o={sc:y,q:a,s:m,d:v})}}}return o?(t.l=o.q,t.s=o.s,t.d=o.d,t.turn=1,!0):!1}ground(t,e){let n=t.l.f,s;if(n.b==="bridge"&&(s=this.land.mosty.vyska(n,e.x,e.z)),s=s??this.land.y(e.x,e.z,null),s===null)return null;for(let r of t.l.x){let o=t.s-r.s;if(Math.abs(o)>26)continue;let a=-1e9;for(let l of r.G.m){let c=Math.abs((e.x-l.x)*r.G.u[0]+(e.z-l.z)*r.G.u[1]),h=l.sk||1,u=1.9/h,f=7.5/h;c<f&&(a=Math.max(a,l.y-(c<u?.012:.012+(c-u)/(f-u)*.6)))}a>s&&(s=a)}return s+.02}update(t,e,n,s){if(this.t+=n,this.crossings(),this.roads(t),this.guard(e,t,n),!this.lines.length){this.fl.clear();return}this.fill(t,!this.cars.length);let r=new Map;for(let c of this.cars){let h=c.l.id*2+(c.d>0?1:0);r.has(h)||r.set(h,[]),r.get(h).push(c)}let o={},a={};for(let c of r.values())c.sort((h,u)=>(u.s-h.s)*h.d);for(let c of r.values())for(let h=0;h<c.length;h++){let u=c[h],f=u.l,p=1e9,d=0;if(h){let v=c[h-1];p=(v.s-u.s)*u.d-(Xr[v.k].l+Xr[u.k].l)/2,d=v.v}for(let v of f.x)if(v.G.closed){let _=u.d*1>0?-v.G.a:v.G.b,y=(v.s-u.s)*u.d-Math.abs(_)-6.9/v.G.sk-Xr[u.k].l/2;y>-3&&y<p&&(p=Math.max(0,y),d=0)}let g=f.k[0]*u.f*(u.turn>0?.45:1),x=2+u.v*1.2+u.v*(u.v-d)/4.5,m=1.7*(1-(u.v/g)**4-(p<200?(Math.max(2,x)/Math.max(.3,p))**2:0));u.v=Math.max(0,u.v+Math.max(-7,m)*n),u.turn>0&&(u.turn-=n*.6),u.s+=u.v*u.d*n,(u.s>f.len||u.s<0)&&(this.hop(u)||(u.dead=!0))}let l=[];for(let c of this.cars){if(c.dead)continue;if(this.pt(c.l,Math.max(0,Math.min(c.l.len,c.s)),o),!this.inside(o.x,o.z,1.15)){c.dead=!0;continue}let h=c.l.f.o&&c.l.k[1]<2?0:c.l.k[1]*(c.l.f.o?c.lp:1),u=o.tx*c.d,f=o.tz*c.d,p=o.x-f*h,d=o.z+u*h,g=Math.atan2(-u,-f),x=this.ground(c,o);if(x===null)continue;c.a===null&&(c.a=g,c.x=p,c.z=d,c.y=x);let m=g-c.a;for(;m>Math.PI;)m-=6.283185;for(;m<-Math.PI;)m+=6.283185;let v=1-Math.exp(-n*(2+c.v*.5));c.a+=m*v;let _=Math.hypot(p-c.x,d-c.z)>14?1:1-Math.exp(-n*7);c.x+=(p-c.x)*_+u*c.v*n*(1-_),c.z+=(d-c.z)*_+f*c.v*n*(1-_);let y=x-c.y;c.p=(c.p||0)*.9+.1*(c.v>1&&n>0?Math.max(-.15,Math.min(.15,Math.atan2(y*_,c.v*n||1))):0),c.y+=y*_,l.push(c)}this.cars=this.cars.filter(c=>!c.dead),this.fl.draw(l,Math.round(t.x/200)*200,Math.round(t.z/200)*200,s>.4,t)}};var _h=new Map,D2=[["power","V\xFDkon","kW",1e3],["force","\u0164a\u017En\xE1 sila","kN",1e3],["mass","Hmotnos\u0165","t",1e3],["vmax","Najvy\u0161\u0161ia r\xFDchlos\u0165","km/h",1]],U2=i=>mn[i]||Br.find(t=>"R"+t.id===i);function z2(i,t={}){let e=U2(i);if(!e)return;_h.has(i)||_h.set(i,{nazov:e.nazov,popis:e.popis,spec:{...e.spec}});let n=_h.get(i);if(e.nazov=t.nazov||n.nazov,e.spec){e.popis=t.popis||n.popis;for(let[s]of D2)e.spec[s]=t.spec&&+t.spec[s]||n.spec[s];e.zakladFarby=t.farby||null}else e.nove=new Map(Object.entries(t.farby||{}).filter(([s,r])=>/^[0-9a-f]{6}$/.test(s)&&rh(r)).map(([s,r])=>[parseInt(s,16),parseInt(r.slice(1),16)]));e.udrzba=!!t.udrzba}function uf(i){for(let[t,e]of Object.entries(i||{}))z2(t,e)}var vi=document.getElementById("mytn-modely"),Xe=i=>vi.querySelector(`[data-k="${i}"]`),cs=window.MYTN_ADMIN||{},Gi=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Oi=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.innerHTML=e),n};uf(cs.modely);var or=[...Br.map(i=>({id:"R"+i.id,druh:"Ru\u0161ne",nazov:i.nazov,r:i})),...Object.values(mn).map(i=>({id:i.id,druh:i.nakl?"N\xE1kladn\xE9 vozne":"Osobn\xE9 vozne",nazov:i.nazov,v:i}))],df=new Ue({vertexColors:!0}),pf={stations:[{name:"Stanica"}],near:()=>9,at:()=>({x:0,z:0,tx:0,tz:1})},ff=null,Sh=()=>ff||(ff=new Kr(new an,pf)),Fa=i=>()=>{let t=Sh(),e=new Ft,n=new Ft,s=new ne;return i(t,e,n,s),e.empty||s.add(new mt(e.build(),t.m.stat)),n.empty||s.add(new mt(n.build(),t.m.glow)),s},Wn=(i,t,e,n,s,r)=>or.push({id:i,druh:t,nazov:e,subor:n,f:s,popis:r}),Qr="Liptovsk\xE1 Tepl\xE1",Vi=null;async function mf(i){Vi=Vi||await fetch(cs.track+"index.json"+cs.trackVer).then(h=>h.json());let t=bh(!0),e=new Yr(Vi,cs.track,cs.trackVer),n=new Kr(t,e),s=e.stations.find(h=>h.name===i);if(!s)return null;e.setOrigin(s),await e.load(0,0,900,(h,u)=>n.add(h,u)),n.range=420;for(let h=0;h<60&&n.update({x:0,y:0,z:0},4);h++);let r=e.around(0,0,200),o=new Set(r.map(h=>h[0])).size,a=0,l=Vi.st.findIndex(h=>h[0]===i);for(let h of n.buildings||[])h.st===l&&a++;let c=e.yNear(0,0,80)||0;return t.zem.position.y=c-.86,{s:t,vn:null,dl:70,cy:c+4,ud:[["N\xE1zov",i],["Druh",s.halt?"zast\xE1vka":"stanica"],["Poloha",(s.lat/1e7).toFixed(5)+", "+(s.lon/1e7).toFixed(5)],["\xDAseky ko\u013Eaj\xED do 200 m",o],["N\xE1stupi\u0161tia",new Set((n.platforms||[]).filter(h=>h.st===l)).size],["Trojuholn\xEDky",gi(t).toLocaleString("sk")],["S\xFAbor","assets/siet (sie\u0165) a src/world.js"]]}}Wn("ST","Stanice","Stanica Liptovsk\xE1 Tepl\xE1","",null,"ko\u013Eaje, n\xE1stupi\u0161tia, budova; d\xE1 sa vybra\u0165 ka\u017Ed\xE1 zo SR");Wn("BUD","Stanice","Stani\u010Dn\xE1 budova","src/world.js",Fa((i,t,e,n)=>i.building(t,e,n,{pts:[[-9,-5],[9,-5],[9,5],[-9,5]],l:2,st:0},0,0)));Wn("NAS","Stanice","N\xE1stupi\u0161te s lampou, lavi\u010Dkou a tabu\u013Eou","src/world.js",Fa((i,t,e,n)=>{let s=[];for(let r=0;r<9;r++)s.push([-1.6,r*6-24,1.6,r*6-24,0]);for(let r=1;r<9;r++)i.platform(t,e,n,{p:{rows:s,st:0},i:r},0,0)}));Wn("STO","Tra\u0165","Trak\u010Dn\xFD sto\u017Eiar","src/world.js",()=>{let i=Sh(),t=new ne,e=i.mastG||i.mast();return t.add(e.isObject3D?e.clone():new mt(e,i.m.stat)),t});for(let[i,t]of[["m","Hlavn\xE9 n\xE1vestidlo"],["d","Predzves\u0165"],["s","Zria\u010Fovacie n\xE1vestidlo"]])Wn("N"+i.toUpperCase(),"Tra\u0165",t,"src/world.js",Fa((e,n,s)=>e.signal(n,s,{x:-2.36,z:0,fx:0,fz:1,kind:i},0,0)));Wn("ZAR","Tra\u0165","Zar\xE1\u017Eadlo","src/world.js",Fa((i,t)=>i.buffer(t,{x:0,z:0,fx:0,fz:1},0,0)));Wn("ZAV","Tra\u0165","Priecestie so z\xE1vorami","src/premavka.js",()=>{let i=new ne,t=Sh(),e=new za(new an,pf,t,null,{bell(){}}),n={u:[1,0],x:0,z:0,y:0,a:0,b:0,w:6,bar:!0,sk:1,m:[]};e.gear(n),i.add(n.G),n.lamps.forEach((r,o)=>{r.material=o%2?e.red:e.off});let s=new Ft;return s.box(0,-.06,0,16,.08,6,5921371),i.add(new mt(s.build(),t.m.stat)),i});var yh=null;["Osobn\xE9 auto","Kombi","Dod\xE1vka","N\xE1kladn\xE9 auto","Autobus"].forEach((i,t)=>Wn("A"+t,"Cestn\xE9 vozidl\xE1",i,"src/auta.js",()=>(yh=yh||new Ks(new an,1),new mt(yh.m[t].geometry,new ae({vertexColors:!0,roughness:.35,metalness:.25,color:[12728874,3108277,15790318,3897930,14256670][t]})))));var Mh=null;["Smrek","Smrek, druh\xFD tvar","Listnat\xFD strom, vysok\xFD","Listnat\xFD strom","Ker","Borovica","Breza","Smrek, tret\xED tvar","Topo\u013E","Dub","V\u0155ba","Ag\xE1t","Smrekovec","Kosodrevina","Jed\u013Ea","Ovocn\xFD strom"].forEach((i,t)=>Wn("S"+t,"Stromy",i,"src/nature.js",()=>{Mh=Mh||new Ra(Gn,new an);let e=Mh.types[t],n=new ne;return n.add(new mt(e.leaf,e.leafM.material),new mt(e.trunk,e.trunkM.material)),n}));Wn("L1","\u013Dudia","Cestuj\xFAci","src/modely/vagony/ludia.js",()=>{let i=new Js(12);for(let t=0;t<6;t++)i.stoji((t-2.5)*.75,0,0,0);return new mt(i.build(),df)});Wn("L2","\u013Dudia","Sprievodca","src/modely/vagony/ludia.js",()=>{let i=Vr(df);return i.userData.hyb(0,0,0),i});function bh(i){let t=new an;t.background=new Ut(13622242);let e=new Di(16777215,9278863,2),n=new Ui(16777215,2.4);n.position.set(-14,20,-10),t.add(e,n);let s=new mt(new Me(200,200),new Ue({color:11450548}));if(s.rotation.x=-Math.PI/2,s.position.y=-.18,t.add(s),t.zem=s,!i)for(let r of[-.75,.75]){let o=new mt(new Te(.07,.16,60),new ae({color:8223350,metalness:.6,roughness:.4}));o.position.set(r,-.08,0),t.add(o)}return t}var gi=i=>{let t=0;return i.traverse(e=>{e.isMesh&&(t+=(e.geometry.index?e.geometry.index.count:e.geometry.attributes.position.count)/3)}),Math.round(t)};function wh(i){if(i.hotovo)return i.hotovo;if(i.f){let a=bh(!0),l=i.f(),c=new Ln().setFromObject(l),h=c.getSize(new W),u=c.getCenter(new W);return l.position.x-=u.x,l.position.z-=u.z,l.position.y-=c.min.y+.18,a.add(l),i.hotovo={s:a,vn:null,dl:Math.max(1.2,h.y*1.3,Math.max(h.x,h.z)*.85),cy:h.y/2,ud:[["Rozmery (\u0161 \xD7 v \xD7 d)",[h.x,h.y,h.z].map(f=>f.toFixed(1).replace(".",",")).join(" \xD7 ")+" m"],["Trojuholn\xEDky",gi(l).toLocaleString("sk")],["S\xFAbor",i.subor]]}}let t=bh(),e,n,s,r,o;if(i.r){let a=i.r.exterier(),l=i.r.spec,c=i.r.interier();X0(a,i.r),a.bogies.forEach((h,u)=>{h.position.set(0,0,(u?1:-1)*l.bogie),t.add(h)}),t.add(a.body),a.lamps.forEach((h,u)=>{h.white.visible=!u,h.red.visible=!!u}),s=l.len,e=c.scene,c.hemi.intensity=2,c.sun.position.set(-3,5,-4),c.lamp.forEach(h=>{h.intensity=1.2}),c.panel({time:"12:00",dir:"VPRED",st:"Liptovsk\xE1 Tepl\xE1",kv:3,i1:0,v:0,kn:0,pipe:5,cyl:0,power:0,brake:0,lim:120},0),o=h=>[Math.abs(h)<5.4?.95:0,3.32,h],n=[-6.2,6.2],r=[["D\u013A\u017Eka",l.len.toFixed(2).replace(".",",")+" m"],["Hmotnos\u0165",(l.mass/1e3).toFixed(1).replace(".",",")+" t"],["V\xFDkon",(l.power/1e3).toLocaleString("sk")+" kW"],["\u0164a\u017En\xE1 sila",l.force/1e3+" kN"],["Najvy\u0161\u0161ia r\xFDchlos\u0165",l.vmax+" km/h"],["Trojuholn\xEDky",(gi(a.body)+gi(a.bogies[0])*2+gi(e)).toLocaleString("sk")],["S\xFAbor","src/modely/rusne/rad"+i.r.id+".js"]]}else{let a=new Aa(t,null);a.set([i.v.id],{len:0,bogie:0,mass:0,brake:0});let l=a.voz[0],c=l.z;if(l.B.forEach((u,f)=>u.position.set(0,0,(f?1:-1)*c.bogie)),i.v.nakl)return i.hotovo={s:t,vn:null,dl:c.len,ud:[["Ozna\u010Denie",i.v.id+" ("+i.v.napis[1]+")"],["D\u013A\u017Eka",c.len.toFixed(2).replace(".",",")+" m"],["Hmotnos\u0165 s n\xE1kladom",c.mass/1e3+" t"],["Trojuholn\xEDky",(gi(l.G)+gi(l.B[0])*2).toLocaleString("sk")],["S\xFAbor","src/modely/vagony/"+sh[i.v.id]]]};a.vstup(1),a.hemi.intensity=1.7,a.sun.position.set(-3,6,-3),e=a.sc,s=Mn.len;let h=i.v.os;o=u=>{let f=1;for(;f<h.length-1&&h[f][0]<u;)f++;let p=Math.max(0,Math.min(1,(u-h[f-1][0])/(h[f][0]-h[f-1][0])));return[h[f-1][1]+(h[f][1]-h[f-1][1])*p,2.9,u]},n=[-11.3,11.3],r=[["Ozna\u010Denie",i.v.id],["D\u013A\u017Eka","24,50 m"],["Hmotnos\u0165",Mn.mass/1e3+" t"],[l.t.lezia.length?"L\xF4\u017Eka":"Miesta na sedenie",l.t.lezia.length||l.seats.length],["\u013Dudia vo vozni",l.n],["Trojuholn\xEDky",(gi(l.G)+gi(l.B[0])*2).toLocaleString("sk")],["S\xFAbor","src/modely/vagony/"+sh[i.v.id]]]}return i.hotovo={s:t,vn:e,os:o,miesta:n,dl:s,ud:r}}var Gn,Bi=Xe("platno"),xn=new qe(32,2,.05,300),Re={m:null,rez:"vonku",a:.75,b:.16,d:1,ya:0,yb:0};function N2(){let i=Bi.clientWidth,t=Math.round(i/2);Gn.setPixelRatio(Math.min(2,devicePixelRatio)),Gn.setSize(i,t,!1),xn.aspect=i/t}function xf(i,t,e,n){let s=i.dl*1.62*n;xn.fov=32;let r=i.cy??2;xn.position.set(-Math.sin(t)*Math.cos(e)*s,r+.4+Math.max(-.3,Math.sin(e)*s),-Math.cos(t)*Math.cos(e)*s),xn.lookAt(0,r,0),xn.updateProjectionMatrix()}function Hi(){if(!Re.m)return;let i=wh(Re.m);if(N2(),vi.querySelector('[data-r="vnutri"]').disabled=Xe("miesto").disabled=!i.vn,Re.rez==="vonku"||!i.vn)xf(i,Re.a,Re.b,Re.d),Gn.render(i.s,xn);else{let t=+Xe("miesto").value/100,e=i.os(i.miesta[0]+(i.miesta[1]-i.miesta[0])*t);xn.fov=66,xn.position.set(e[0],e[1],e[2]),xn.rotation.set(Re.yb,Math.PI+Re.ya,0,"YXZ"),xn.updateProjectionMatrix(),i.vn.background=new Ut(12178402),Gn.render(i.vn,xn)}}async function Eh(i){let t=Xe("stanica");if(t.hidden=i.id!=="ST",i.id==="ST"&&!i.hotovo){if(Xe("nazov").textContent="Na\u010D\xEDtavam stanicu "+Qr+"\u2026",i.hotovo=await mf(Qr),!i.hotovo)return;i.nazov="Stanica "+Qr,F2()}Re.m=i,(i.f||i.id==="ST")&&(Re.rez="vonku",vi.querySelectorAll("[data-r]").forEach(e=>e.classList.toggle("button-primary",e.dataset.r==="vonku"))),Re.ya=Re.m.r?Math.PI:0,Re.yb=0,Xe("miesto").value=i.r?0:14,Xe("nazov").textContent=i.nazov,Xe("udaje").innerHTML=wh(i).ud.map(([e,n])=>`<tr><th scope="row">${Gi(e)}</th><td>${Gi(n)}</td></tr>`).join(""),vi.querySelectorAll(".mm-karta").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.id===i.id))),Hi()}function F2(){let i=Xe("stlist");if(!(i.children.length||!Vi))for(let t of Vi.st){let e=document.createElement("option");e.value=t[0],i.append(e)}}Xe("stvyber").onchange=async i=>{let t=or.find(e=>e.id==="ST");!Vi||!Vi.st.some(e=>e[0]===i.target.value)||(Qr=i.target.value,t.hotovo=null,await Eh(t))};var to={};async function k2(){let i=Xe("zoznam");i.innerHTML="";let t="";for(let e of or){e.druh!==t&&(t=e.druh,i.append(Oi("h2","",`${t} (${or.filter(s=>s.druh===t).length})`)));let n=Oi("button","mm-karta",`<img alt=""><span><strong>${Gi(e.nazov)}</strong><small>${Gi(e.r?e.r.popis:e.v?"ozna\u010Denie "+e.id:e.popis||e.subor)}</small></span>`);n.type="button",n.dataset.id=e.id,n.setAttribute("aria-pressed","false"),n.onclick=()=>Eh(e),i.append(n)}for(let e of or){if(e.id==="ST"&&(e.hotovo=await mf(Qr).catch(()=>null)),e.id==="ST"&&!e.hotovo)continue;let n=wh(e);Gn.setPixelRatio(1),Gn.setSize(396,174,!1),xn.aspect=396/174,xf(n,e.r?.75:.95,e.id==="ST"?.35:.12,e.v?.84:.95),Gn.render(n.s,xn),to[e.id]=Bi.toDataURL("image/jpeg",.86),i.querySelector(`[data-id="${e.id}"] img`).src=to[e.id],vi.querySelectorAll(`.mm-voz img[data-v="${e.id}"]`).forEach(s=>{s.src=to[e.id]}),e===or[0]?Eh(e):Hi(),await new Promise(s=>setTimeout(s,15))}}var Na=JSON.parse(JSON.stringify(cs.supravy||G0));function eo(){let i=Xe("editor");i.innerHTML="",Na.forEach((t,e)=>{let n=Oi("div","mm-sup"),s=Oi("div","mm-hlava",`<label>N\xE1zov <input type="text" maxlength="60" value="${Gi(t.nazov)}"></label><label>Prida\u0165 voze\u0148 <select>${Object.values(mn).map(a=>`<option value="${a.id}">${Gi(a.nazov)}</option>`).join("")}</select></label><button type="button" class="button" data-p>Prida\u0165</button><span data-i></span><button type="button" class="button-link-delete" data-z>Odstr\xE1ni\u0165 s\xFApravu</button>`),r=Oi("div","mm-vlak");s.querySelector("input").oninput=a=>{t.nazov=a.target.value},s.querySelector("[data-p]").onclick=()=>{t.voz.length<(cs.max||15)&&(t.voz.push(s.querySelector("select").value),eo())},s.querySelector("[data-z]").onclick=()=>{Na.splice(e,1),eo()},s.querySelector("[data-i]").textContent=t.voz.length?`${t.voz.length} voz\u0148ov, ${Math.round(t.voz.reduce((a,l)=>a+(mn[l]&&mn[l].roz||Mn).len,16.74))} m, ${Math.round(t.voz.reduce((a,l)=>a+(mn[l]&&mn[l].roz||Mn).mass/1e3,89.6))} t`:"len ru\u0161e\u0148";let o=(a,l,c)=>{let h=Oi("div","mm-voz",`<img alt="" data-v="${a}"${to[a]?` src="${to[a]}"`:""}><b>${Gi(l)}</b>`);if(c!==void 0){let u=Oi("div");for(let[f,p,d]of[["\u25C4","Posun\xFA\u0165 dopredu",()=>{c&&([t.voz[c-1],t.voz[c]]=[t.voz[c],t.voz[c-1]])}],["\u2715","Odobra\u0165",()=>t.voz.splice(c,1)],["\u25BA","Posun\xFA\u0165 dozadu",()=>{c<t.voz.length-1&&([t.voz[c+1],t.voz[c]]=[t.voz[c],t.voz[c+1]])}]]){let g=Oi("button","",f);g.type="button",g.title=p,g.setAttribute("aria-label",p),g.onclick=()=>{d(),eo()},u.append(g)}h.append(u)}return h};r.append(o("R"+Br[0].id,"Ru\u0161e\u0148 350")),t.voz.forEach((a,l)=>r.append(o(a,mn[a]?mn[a].nazov:a,l))),n.append(s,r),i.append(n)})}Xe("nova").onclick=()=>{Na.push({id:"",nazov:"Nov\xE1 s\xFAprava",voz:["B"]}),eo(),Xe("editor").lastChild.scrollIntoView({behavior:"smooth",block:"center"})};Xe("form").addEventListener("submit",()=>{Xe("supravy").value=JSON.stringify(Na)});eo();try{Gn=new Qo({canvas:Bi,antialias:!0,preserveDrawingBuffer:!0}),Gn.toneMapping=kl,Gn.toneMappingExposure=1;let i=null;Bi.addEventListener("pointerdown",t=>{Bi.setPointerCapture(t.pointerId),i=[t.clientX,t.clientY]}),Bi.addEventListener("pointerup",()=>{i=null}),Bi.addEventListener("pointermove",t=>{if(!i)return;let e=t.clientX-i[0],n=t.clientY-i[1];i=[t.clientX,t.clientY],Re.rez==="vonku"?(Re.a+=e*.008,Re.b=Math.max(-.02,Math.min(1.3,Re.b+n*.006))):(Re.ya+=e*.005,Re.yb=Math.max(-1.1,Math.min(1.1,Re.yb+n*.004))),Hi()}),Bi.addEventListener("wheel",t=>{Re.rez==="vonku"&&(t.preventDefault(),Re.d=Math.max(.25,Math.min(1.8,Re.d*(t.deltaY>0?1.1:.91))),Hi())},{passive:!1}),vi.querySelectorAll("[data-r]").forEach(t=>{t.onclick=()=>{Re.rez=t.dataset.r,vi.querySelectorAll("[data-r]").forEach(e=>e.classList.toggle("button-primary",e===t)),Hi()}}),vi.querySelector('[data-r="vonku"]').classList.add("button-primary"),Xe("miesto").oninput=()=>{Re.rez!=="vnutri"?vi.querySelector('[data-r="vnutri"]').click():Hi()},addEventListener("resize",Hi),k2().then(()=>Hi())}catch(i){Xe("zoznam").innerHTML="<p>Prehliada\u010D nem\xE1 zapnut\xFA 3D grafiku, n\xE1h\u013Eady modelov sa nedaj\xFA uk\xE1za\u0165. "+Gi(i.message)+"</p>"}})();
