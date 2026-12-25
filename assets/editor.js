(()=>{var oh="170";var Gd=0,nu=1,Wd=2;var yf=1,ah=2,gi=3,Gi=0,hn=1,Ne=2,Hi=0,Os=1,qo=2,iu=3,su=4,Xd=5,cs=100,qd=101,Yd=102,Zd=103,$d=104,jd=200,Jd=201,Kd=202,Qd=203,Uc=204,kc=205,t0=206,e0=207,n0=208,i0=209,s0=210,r0=211,o0=212,a0=213,c0=214,Nc=0,Fc=1,Oc=2,Gs=3,Bc=4,Hc=5,Vc=6,Gc=7,ch=0,l0=1,h0=2,Vi=0,u0=1,f0=2,d0=3,lh=4,p0=5,m0=6,g0=7;var _f=300,Ws=301,Xs=302,Wc=303,Xc=304,va=306,$n=1e3,xi=1001,qc=1002,In=1003,x0=1004;var ho=1005;var si=1006,tc=1007;var vi=1008;var Mi=1009,Mf=1010,bf=1011,Nr=1012,hh=1013,us=1014,ri=1015,ms=1016,uh=1017,fh=1018,qs=1020,Sf=35902,Ef=1021,wf=1022,Zn=1023,Tf=1024,Af=1025,Bs=1026,Ys=1027,dh=1028,ph=1029,Rf=1030,mh=1031;var gh=1033,Ho=33776,Vo=33777,Go=33778,Wo=33779,Yc=35840,Zc=35841,$c=35842,jc=35843,Jc=36196,Kc=37492,Qc=37496,tl=37808,el=37809,nl=37810,il=37811,sl=37812,rl=37813,ol=37814,al=37815,cl=37816,ll=37817,hl=37818,ul=37819,fl=37820,dl=37821,Xo=36492,pl=36494,ml=36495,Cf=36283,gl=36284,xl=36285,vl=36286;var Yo=2300,yl=2301,ec=2302,ru=2400,ou=2401,au=2402;var v0=3200,xh=3201;var vh=0,y0=1,Bi="",Me="srgb",nr="srgb-linear",ya="linear",_e="srgb";var bs=7680;var cu=519,_0=512,M0=513,b0=514,Pf=515,S0=516,E0=517,w0=518,T0=519,lu=35044,If=35048;var hu="300 es",yi=2e3,Zo=2001,Wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nc=Math.PI/180,_l=180/Math.PI;function ir(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[s&255]+an[s>>8&255]+an[s>>16&255]+an[s>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function ln(s,t,e){return Math.max(t,Math.min(e,s))}function A0(s,t){return(s%t+t)%t}function ic(s,t,e){return(1-e)*s+e*t}function Er(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function En(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Rt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ln(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},se=class s{constructor(t,e,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],g=n[5],p=n[8],x=i[0],m=i[3],f=i[6],v=i[1],y=i[4],_=i[7],T=i[2],M=i[5],E=i[8];return r[0]=o*x+a*v+l*T,r[3]=o*m+a*y+l*M,r[6]=o*f+a*_+l*E,r[1]=c*x+h*v+u*T,r[4]=c*m+h*y+u*M,r[7]=c*f+h*_+u*E,r[2]=d*x+g*v+p*T,r[5]=d*m+g*y+p*M,r[8]=d*f+g*_+p*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,g=c*r-o*l,p=e*u+n*d+i*g;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=d*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-a*e)*x,t[6]=g*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(sc.makeScale(t,e)),this}rotate(t){return this.premultiply(sc.makeRotation(-t)),this}translate(t,e){return this.premultiply(sc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},sc=new se;function Lf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function $o(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function R0(){let s=$o("canvas");return s.style.display="block",s}var uu={};function Lr(s){s in uu||(uu[s]=!0,console.warn(s))}function C0(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function P0(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function I0(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var me={enabled:!0,workingColorSpace:nr,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===_e&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===_e&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?ya:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function _i(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Hs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var fu=[.64,.33,.3,.6,.15,.06],du=[.2126,.7152,.0722],pu=[.3127,.329],mu=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gu=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);me.define({[nr]:{primaries:fu,whitePoint:pu,transfer:ya,toXYZ:mu,fromXYZ:gu,luminanceCoefficients:du,workingColorSpaceConfig:{unpackColorSpace:Me},outputColorSpaceConfig:{drawingBufferColorSpace:Me}},[Me]:{primaries:fu,whitePoint:pu,transfer:_e,toXYZ:mu,fromXYZ:gu,luminanceCoefficients:du,outputColorSpaceConfig:{drawingBufferColorSpace:Me}}});var Ss,Ml=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ss===void 0&&(Ss=$o("canvas")),Ss.width=t.width,Ss.height=t.height;let n=Ss.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ss}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$o("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=_i(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_i(e[n]/255)*255):e[n]=_i(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},L0=0,jo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=ir(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(rc(i[o].image)):r.push(rc(i[o]))}else r=rc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function rc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ml.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var D0=0,wn=class s extends Wi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=xi,i=xi,r=si,o=vi,a=Zn,l=Mi,c=s.DEFAULT_ANISOTROPY,h=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=ir(),this.name="",this.source=new jo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_f)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $n:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case qc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $n:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case qc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=_f;wn.DEFAULT_ANISOTROPY=1;var we=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],g=l[5],p=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+g+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(g+1)/2,T=(f+1)/2,M=(h+d)/4,E=(u+x)/4,w=(p+m)/4;return y>_&&y>T?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=M/n,r=E/n):_>T?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=M/i,r=w/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=E/r,i=w/r),this.set(n,i,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+g+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bl=class extends Wi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new wn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new jo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends bl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Jo=class extends wn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=In,this.minFilter=In,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sl=class extends wn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=In,this.minFilter=In,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oe=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],g=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=g,t[e+2]=p,t[e+3]=x;return}if(u!==x||l!==d||c!==g||h!==p){let m=1-a,f=l*d+c*g+h*p+u*x,v=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let T=Math.sqrt(y),M=Math.atan2(T,f*v);m=Math.sin(m*M)/T,a=Math.sin(a*M)/T}let _=a*v;if(l=l*m+d*_,c=c*m+g*_,h=h*m+p*_,u=u*m+x*_,m===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],g=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*g-c*d,t[e+1]=l*p+h*d+c*u-a*g,t[e+2]=c*p+h*g+a*d-l*u,t[e+3]=h*p-a*u-l*d-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),g=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*g*p,this._y=c*g*u-d*h*p,this._z=c*h*p+d*g*u,this._w=c*h*u-d*g*p;break;case"YXZ":this._x=d*h*u+c*g*p,this._y=c*g*u-d*h*p,this._z=c*h*p-d*g*u,this._w=c*h*u+d*g*p;break;case"ZXY":this._x=d*h*u-c*g*p,this._y=c*g*u+d*h*p,this._z=c*h*p+d*g*u,this._w=c*h*u-d*g*p;break;case"ZYX":this._x=d*h*u-c*g*p,this._y=c*g*u+d*h*p,this._z=c*h*p-d*g*u,this._w=c*h*u+d*g*p;break;case"YZX":this._x=d*h*u+c*g*p,this._y=c*g*u+d*h*p,this._z=c*h*p-d*g*u,this._w=c*h*u-d*g*p;break;case"XZY":this._x=d*h*u-c*g*p,this._y=c*g*u-d*h*p,this._z=c*h*p+d*g*u,this._w=c*h*u+d*g*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(o-i)*g}else if(n>a&&n>u){let g=2*Math.sqrt(1+n-a-u);this._w=(h-l)/g,this._x=.25*g,this._y=(i+o)/g,this._z=(r+c)/g}else if(a>u){let g=2*Math.sqrt(1+a-n-u);this._w=(r-c)/g,this._x=(i+o)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+u-n-a);this._w=(o-i)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ln(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let g=1-e;return this._w=g*o+e*this._w,this._x=g*n+e*this._x,this._y=g*i+e*this._y,this._z=g*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return oc.copy(this).projectOnVector(t),this.sub(oc)}reflect(t){return this.sub(oc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ln(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oc=new V,xu=new Oe,bi=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Wn):Wn.fromBufferAttribute(r,o),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),uo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),uo.copy(n.boundingBox)),uo.applyMatrix4(t.matrixWorld),this.union(uo)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(wr),fo.subVectors(this.max,wr),Es.subVectors(t.a,wr),ws.subVectors(t.b,wr),Ts.subVectors(t.c,wr),zi.subVectors(ws,Es),Ui.subVectors(Ts,ws),es.subVectors(Es,Ts);let e=[0,-zi.z,zi.y,0,-Ui.z,Ui.y,0,-es.z,es.y,zi.z,0,-zi.x,Ui.z,0,-Ui.x,es.z,0,-es.x,-zi.y,zi.x,0,-Ui.y,Ui.x,0,-es.y,es.x,0];return!ac(e,Es,ws,Ts,fo)||(e=[1,0,0,0,1,0,0,0,1],!ac(e,Es,ws,Ts,fo))?!1:(po.crossVectors(zi,Ui),e=[po.x,po.y,po.z],ac(e,Es,ws,Ts,fo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ui=[new V,new V,new V,new V,new V,new V,new V,new V],Wn=new V,uo=new bi,Es=new V,ws=new V,Ts=new V,zi=new V,Ui=new V,es=new V,wr=new V,fo=new V,po=new V,ns=new V;function ac(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ns.fromArray(s,r);let a=i.x*Math.abs(ns.x)+i.y*Math.abs(ns.y)+i.z*Math.abs(ns.z),l=t.dot(ns),c=e.dot(ns),h=n.dot(ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var z0=new bi,Tr=new V,cc=new V,kn=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):z0.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Tr.subVectors(t,this.center);let e=Tr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Tr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(cc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Tr.copy(t.center).add(cc)),this.expandByPoint(Tr.copy(t.center).sub(cc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},fi=new V,lc=new V,mo=new V,ki=new V,hc=new V,go=new V,uc=new V,Zs=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fi.copy(this.origin).addScaledVector(this.direction,e),fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){lc.copy(t).add(e).multiplyScalar(.5),mo.copy(e).sub(t).normalize(),ki.copy(this.origin).sub(lc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(mo),a=ki.dot(this.direction),l=-ki.dot(mo),c=ki.lengthSq(),h=Math.abs(1-o*o),u,d,g,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,g=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),g=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),g=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),g=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),g=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),g=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),g=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(lc).addScaledVector(mo,d),g}intersectSphere(t,e){fi.subVectors(t.center,this.origin);let n=fi.dot(this.direction),i=fi.dot(fi)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,fi)!==null}intersectTriangle(t,e,n,i,r){hc.subVectors(e,t),go.subVectors(n,t),uc.crossVectors(hc,go);let o=this.direction.dot(uc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ki.subVectors(this.origin,t);let l=a*this.direction.dot(go.crossVectors(ki,go));if(l<0)return null;let c=a*this.direction.dot(hc.cross(ki));if(c<0||l+c>o)return null;let h=-a*ki.dot(uc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},te=class s{constructor(t,e,n,i,r,o,a,l,c,h,u,d,g,p,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,d,g,p,x,m)}set(t,e,n,i,r,o,a,l,c,h,u,d,g,p,x,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=g,f[7]=p,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/As.setFromMatrixColumn(t,0).length(),r=1/As.setFromMatrixColumn(t,1).length(),o=1/As.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,g=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=g+p*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=p+g*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,g=l*u,p=c*h,x=c*u;e[0]=d+x*a,e[4]=p*a-g,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=g*a-p,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,g=l*u,p=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=p+g*a,e[1]=g+p*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,g=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=p*c-g,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=g*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,g=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=p*u+g,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=g*u+p,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,g=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=g*u-p,e[2]=p*u-g,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(U0,t,k0)}lookAt(t,e,n){let i=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Ni.crossVectors(n,Cn),Ni.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Ni.crossVectors(n,Cn)),Ni.normalize(),xo.crossVectors(Cn,Ni),i[0]=Ni.x,i[4]=xo.x,i[8]=Cn.x,i[1]=Ni.y,i[5]=xo.y,i[9]=Cn.y,i[2]=Ni.z,i[6]=xo.z,i[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],g=n[13],p=n[2],x=n[6],m=n[10],f=n[14],v=n[3],y=n[7],_=n[11],T=n[15],M=i[0],E=i[4],w=i[8],S=i[12],b=i[1],C=i[5],U=i[9],P=i[13],R=i[2],k=i[6],I=i[10],L=i[14],A=i[3],F=i[7],W=i[11],X=i[15];return r[0]=o*M+a*b+l*R+c*A,r[4]=o*E+a*C+l*k+c*F,r[8]=o*w+a*U+l*I+c*W,r[12]=o*S+a*P+l*L+c*X,r[1]=h*M+u*b+d*R+g*A,r[5]=h*E+u*C+d*k+g*F,r[9]=h*w+u*U+d*I+g*W,r[13]=h*S+u*P+d*L+g*X,r[2]=p*M+x*b+m*R+f*A,r[6]=p*E+x*C+m*k+f*F,r[10]=p*w+x*U+m*I+f*W,r[14]=p*S+x*P+m*L+f*X,r[3]=v*M+y*b+_*R+T*A,r[7]=v*E+y*C+_*k+T*F,r[11]=v*w+y*U+_*I+T*W,r[15]=v*S+y*P+_*L+T*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],g=t[14],p=t[3],x=t[7],m=t[11],f=t[15];return p*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*g-n*l*g)+x*(+e*l*g-e*c*d+r*o*d-i*o*g+i*c*h-r*l*h)+m*(+e*c*u-e*a*g-r*o*u+n*o*g+r*a*h-n*c*h)+f*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],g=t[11],p=t[12],x=t[13],m=t[14],f=t[15],v=u*m*c-x*d*c+x*l*g-a*m*g-u*l*f+a*d*f,y=p*d*c-h*m*c-p*l*g+o*m*g+h*l*f-o*d*f,_=h*x*c-p*u*c+p*a*g-o*x*g-h*a*f+o*u*f,T=p*u*l-h*x*l-p*a*d+o*x*d+h*a*m-o*u*m,M=e*v+n*y+i*_+r*T;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/M;return t[0]=v*E,t[1]=(x*d*r-u*m*r-x*i*g+n*m*g+u*i*f-n*d*f)*E,t[2]=(a*m*r-x*l*r+x*i*c-n*m*c-a*i*f+n*l*f)*E,t[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*g-n*l*g)*E,t[4]=y*E,t[5]=(h*m*r-p*d*r+p*i*g-e*m*g-h*i*f+e*d*f)*E,t[6]=(p*l*r-o*m*r-p*i*c+e*m*c+o*i*f-e*l*f)*E,t[7]=(o*d*r-h*l*r+h*i*c-e*d*c-o*i*g+e*l*g)*E,t[8]=_*E,t[9]=(p*u*r-h*x*r-p*n*g+e*x*g+h*n*f-e*u*f)*E,t[10]=(o*x*r-p*a*r+p*n*c-e*x*c-o*n*f+e*a*f)*E,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*g-e*a*g)*E,t[12]=T*E,t[13]=(h*x*i-p*u*i+p*n*d-e*x*d-h*n*m+e*u*m)*E,t[14]=(p*a*i-o*x*i-p*n*l+e*x*l+o*n*m-e*a*m)*E,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*E,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,g=r*h,p=r*u,x=o*h,m=o*u,f=a*u,v=l*c,y=l*h,_=l*u,T=n.x,M=n.y,E=n.z;return i[0]=(1-(x+f))*T,i[1]=(g+_)*T,i[2]=(p-y)*T,i[3]=0,i[4]=(g-_)*M,i[5]=(1-(d+f))*M,i[6]=(m+v)*M,i[7]=0,i[8]=(p+y)*E,i[9]=(m-v)*E,i[10]=(1-(d+x))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=As.set(i[0],i[1],i[2]).length(),o=As.set(i[4],i[5],i[6]).length(),a=As.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Xn.copy(this);let c=1/r,h=1/o,u=1/a;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=u,Xn.elements[9]*=u,Xn.elements[10]*=u,e.setFromRotationMatrix(Xn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=yi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),g,p;if(a===yi)g=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Zo)g=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=yi){let l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-r),d=(e+t)*c,g=(n+i)*h,p,x;if(a===yi)p=(o+r)*u,x=-2*u;else if(a===Zo)p=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-g,l[2]=0,l[6]=0,l[10]=x,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},As=new V,Xn=new te,U0=new V(0,0,0),k0=new V(1,1,1),Ni=new V,xo=new V,Cn=new V,vu=new te,yu=new Oe,$e=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],g=i[10];switch(e){case"XYZ":this._y=Math.asin(ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ln(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ln(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,g),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ln(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ln(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yu.setFromEuler(this),this.setFromQuaternion(yu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$e.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},N0=0,_u=new V,Rs=new Oe,di=new te,vo=new V,Ar=new V,F0=new V,O0=new Oe,Mu=new V(1,0,0),bu=new V(0,1,0),Su=new V(0,0,1),Eu={type:"added"},B0={type:"removed"},Cs={type:"childadded",child:null},fc={type:"childremoved",child:null},Je=class s extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new V,e=new $e,n=new Oe,i=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new te},normalMatrix:{value:new se}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.premultiply(Rs),this}rotateX(t){return this.rotateOnAxis(Mu,t)}rotateY(t){return this.rotateOnAxis(bu,t)}rotateZ(t){return this.rotateOnAxis(Su,t)}translateOnAxis(t,e){return _u.copy(t).applyQuaternion(this.quaternion),this.position.add(_u.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Mu,t)}translateY(t){return this.translateOnAxis(bu,t)}translateZ(t){return this.translateOnAxis(Su,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?vo.copy(t):vo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Ar,vo,this.up):di.lookAt(vo,Ar,this.up),this.quaternion.setFromRotationMatrix(di),i&&(di.extractRotation(i.matrixWorld),Rs.setFromRotationMatrix(di),this.quaternion.premultiply(Rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Eu),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(B0),fc.child=t,this.dispatchEvent(fc),fc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Eu),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,t,F0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,O0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),g=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),g.length>0&&(n.animations=g),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Je.DEFAULT_UP=new V(0,1,0);Je.DEFAULT_MATRIX_AUTO_UPDATE=!0;Je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qn=new V,pi=new V,dc=new V,mi=new V,Ps=new V,Is=new V,wu=new V,pc=new V,mc=new V,gc=new V,xc=new we,vc=new we,yc=new we,ls=class s{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),qn.subVectors(t,e),i.cross(qn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){qn.subVectors(i,e),pi.subVectors(n,e),dc.subVectors(t,e);let o=qn.dot(qn),a=qn.dot(pi),l=qn.dot(dc),c=pi.dot(pi),h=pi.dot(dc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,g=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-g-p,p,g)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(o,mi.y),l.addScaledVector(a,mi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return xc.setScalar(0),vc.setScalar(0),yc.setScalar(0),xc.fromBufferAttribute(t,e),vc.fromBufferAttribute(t,n),yc.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(xc,r.x),o.addScaledVector(vc,r.y),o.addScaledVector(yc,r.z),o}static isFrontFacing(t,e,n,i){return qn.subVectors(n,e),pi.subVectors(t,e),qn.cross(pi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),qn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Ps.subVectors(i,n),Is.subVectors(r,n),pc.subVectors(t,n);let l=Ps.dot(pc),c=Is.dot(pc);if(l<=0&&c<=0)return e.copy(n);mc.subVectors(t,i);let h=Ps.dot(mc),u=Is.dot(mc);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ps,o);gc.subVectors(t,r);let g=Ps.dot(gc),p=Is.dot(gc);if(p>=0&&g<=p)return e.copy(r);let x=g*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Is,a);let m=h*p-g*u;if(m<=0&&u-h>=0&&g-p>=0)return wu.subVectors(r,i),a=(u-h)/(u-h+(g-p)),e.copy(i).addScaledVector(wu,a);let f=1/(m+x+d);return o=x*f,a=d*f,e.copy(n).addScaledVector(Ps,o).addScaledVector(Is,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},yo={h:0,s:0,l:0};function _c(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=me.workingColorSpace){if(t=A0(t,1),e=ln(e,0,1),n=ln(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=_c(o,r,t+1/3),this.g=_c(o,r,t),this.b=_c(o,r,t-1/3)}return me.toWorkingColorSpace(this,i),this}setStyle(t,e=Me){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Me){let n=Df[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=Hs(t.r),this.g=Hs(t.g),this.b=Hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Me){return me.fromWorkingColorSpace(cn.copy(this),t),Math.round(ln(cn.r*255,0,255))*65536+Math.round(ln(cn.g*255,0,255))*256+Math.round(ln(cn.b*255,0,255))}getHexString(t=Me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.fromWorkingColorSpace(cn.copy(this),e);let n=cn.r,i=cn.g,r=cn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.fromWorkingColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=Me){me.fromWorkingColorSpace(cn.copy(this),t);let e=cn.r,n=cn.g,i=cn.b;return t!==Me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Fi),this.setHSL(Fi.h+t,Fi.s+e,Fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fi),t.getHSL(yo);let n=ic(Fi.h,yo.h,e),i=ic(Fi.s,yo.s,e),r=ic(Fi.l,yo.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new kt;kt.NAMES=Df;var H0=0,Jn=class extends Wi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=ir(),this.name="",this.blending=Os,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uc,this.blendDst=kc,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bs,this.stencilZFail=bs,this.stencilZPass=bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Os&&(n.blending=this.blending),this.side!==Gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Uc&&(n.blendSrc=this.blendSrc),this.blendDst!==kc&&(n.blendDst=this.blendDst),this.blendEquation!==cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Gs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==bs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==bs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},De=class extends Jn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $e,this.combine=ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ke=new V,_o=new Rt,Fe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=lu,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_o.fromBufferAttribute(this,e),_o.applyMatrix3(t),this.setXY(e,_o.x,_o.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Er(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=En(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Er(e,this.array)),e}setX(t,e){return this.normalized&&(e=En(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Er(e,this.array)),e}setY(t,e){return this.normalized&&(e=En(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Er(e,this.array)),e}setZ(t,e){return this.normalized&&(e=En(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Er(e,this.array)),e}setW(t,e){return this.normalized&&(e=En(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=En(e,this.array),n=En(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=En(e,this.array),n=En(n,this.array),i=En(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=En(e,this.array),n=En(n,this.array),i=En(i,this.array),r=En(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==lu&&(t.usage=this.usage),t}};var Ko=class extends Fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Qo=class extends Fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var St=class extends Fe{constructor(t,e,n){super(new Float32Array(t),e,n)}},V0=0,Un=new te,Mc=new Je,Ls=new V,Pn=new bi,Rr=new bi,Ze=new V,re=class s extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lf(t)?Qo:Ko)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Un.makeRotationFromQuaternion(t),this.applyMatrix4(Un),this}rotateX(t){return Un.makeRotationX(t),this.applyMatrix4(Un),this}rotateY(t){return Un.makeRotationY(t),this.applyMatrix4(Un),this}rotateZ(t){return Un.makeRotationZ(t),this.applyMatrix4(Un),this}translate(t,e,n){return Un.makeTranslation(t,e,n),this.applyMatrix4(Un),this}scale(t,e,n){return Un.makeScale(t,e,n),this.applyMatrix4(Un),this}lookAt(t){return Mc.lookAt(t),Mc.updateMatrix(),this.applyMatrix4(Mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new St(n,3))}else{for(let n=0,i=e.count;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Rr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ze.addVectors(Pn.min,Rr.min),Pn.expandByPoint(Ze),Ze.addVectors(Pn.max,Rr.max),Pn.expandByPoint(Ze)):(Pn.expandByPoint(Rr.min),Pn.expandByPoint(Rr.max))}Pn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ze.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ze));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ze.fromBufferAttribute(a,c),l&&(Ls.fromBufferAttribute(t,c),Ze.add(Ls)),i=Math.max(i,n.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let w=0;w<n.count;w++)a[w]=new V,l[w]=new V;let c=new V,h=new V,u=new V,d=new Rt,g=new Rt,p=new Rt,x=new V,m=new V;function f(w,S,b){c.fromBufferAttribute(n,w),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,S),p.fromBufferAttribute(r,b),h.sub(c),u.sub(c),g.sub(d),p.sub(d);let C=1/(g.x*p.y-p.x*g.y);isFinite(C)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-g.y).multiplyScalar(C),m.copy(u).multiplyScalar(g.x).addScaledVector(h,-p.x).multiplyScalar(C),a[w].add(x),a[S].add(x),a[b].add(x),l[w].add(m),l[S].add(m),l[b].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let w=0,S=v.length;w<S;++w){let b=v[w],C=b.start,U=b.count;for(let P=C,R=C+U;P<R;P+=3)f(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let y=new V,_=new V,T=new V,M=new V;function E(w){T.fromBufferAttribute(i,w),M.copy(T);let S=a[w];y.copy(S),y.sub(T.multiplyScalar(T.dot(S))).normalize(),_.crossVectors(M,S);let C=_.dot(l[w])<0?-1:1;o.setXYZW(w,y.x,y.y,y.z,C)}for(let w=0,S=v.length;w<S;++w){let b=v[w],C=b.start,U=b.count;for(let P=C,R=C+U;P<R;P+=3)E(t.getX(P+0)),E(t.getX(P+1)),E(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,g=n.count;d<g;d++)n.setXYZ(d,0,0,0);let i=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,u=new V;if(t)for(let d=0,g=t.count;d<g;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,g=e.count;d<g;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),g=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?g=l[x]*a.data.stride+a.offset:g=l[x]*h;for(let f=0;f<h;f++)d[p++]=c[g++]}return new Fe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],g=t(d,n);l.push(g)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let g=c[u];h.push(g.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,g=u.length;d<g;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tu=new te,is=new Zs,Mo=new kn,Au=new V,bo=new V,So=new V,Eo=new V,bc=new V,wo=new V,Ru=new V,To=new V,Xt=class extends Je{constructor(t=new re,e=new De){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){wo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(bc.fromBufferAttribute(u,t),o?wo.addScaledVector(bc,h):wo.addScaledVector(bc.sub(e),h))}e.add(wo)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(r),is.copy(t.ray).recast(t.near),!(Mo.containsPoint(is.origin)===!1&&(is.intersectSphere(Mo,Au)===null||is.origin.distanceToSquared(Au)>(t.far-t.near)**2))&&(Tu.copy(r).invert(),is.copy(t.ray).applyMatrix4(Tu),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,is)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],f=o[m.materialIndex],v=Math.max(m.start,g.start),y=Math.min(a.count,Math.min(m.start+m.count,g.start+g.count));for(let _=v,T=y;_<T;_+=3){let M=a.getX(_),E=a.getX(_+1),w=a.getX(_+2);i=Ao(this,f,t,n,c,h,u,M,E,w),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,g.start),x=Math.min(a.count,g.start+g.count);for(let m=p,f=x;m<f;m+=3){let v=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);i=Ao(this,o,t,n,c,h,u,v,y,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],f=o[m.materialIndex],v=Math.max(m.start,g.start),y=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let _=v,T=y;_<T;_+=3){let M=_,E=_+1,w=_+2;i=Ao(this,f,t,n,c,h,u,M,E,w),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,g.start),x=Math.min(l.count,g.start+g.count);for(let m=p,f=x;m<f;m+=3){let v=m,y=m+1,_=m+2;i=Ao(this,o,t,n,c,h,u,v,y,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function G0(s,t,e,n,i,r,o,a){let l;if(t.side===hn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Gi,a),l===null)return null;To.copy(a),To.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(To);return c<e.near||c>e.far?null:{distance:c,point:To.clone(),object:s}}function Ao(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,bo),s.getVertexPosition(l,So),s.getVertexPosition(c,Eo);let h=G0(s,t,e,n,bo,So,Eo,Ru);if(h){let u=new V;ls.getBarycoord(Ru,bo,So,Eo,u),i&&(h.uv=ls.getInterpolatedAttribute(i,a,l,c,u,new Rt)),r&&(h.uv1=ls.getInterpolatedAttribute(r,a,l,c,u,new Rt)),o&&(h.normal=ls.getInterpolatedAttribute(o,a,l,c,u,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new V,materialIndex:0};ls.getNormal(bo,So,Eo,d.normal),h.face=d,h.barycoord=u}return h}var xn=class s extends re{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,g=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(u,2));function p(x,m,f,v,y,_,T,M,E,w,S){let b=_/E,C=T/w,U=_/2,P=T/2,R=M/2,k=E+1,I=w+1,L=0,A=0,F=new V;for(let W=0;W<I;W++){let X=W*C-P;for(let K=0;K<k;K++){let tt=K*b-U;F[x]=tt*v,F[m]=X*y,F[f]=R,c.push(F.x,F.y,F.z),F[x]=0,F[m]=0,F[f]=M>0?1:-1,h.push(F.x,F.y,F.z),u.push(K/E),u.push(1-W/w),L+=1}}for(let W=0;W<w;W++)for(let X=0;X<E;X++){let K=d+X+k*W,tt=d+X+k*(W+1),B=d+(X+1)+k*(W+1),Q=d+(X+1)+k*W;l.push(K,tt,Q),l.push(tt,B,Q),A+=6}a.addGroup(g,A,S),g+=A,d+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function $s(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function mn(s){let t={};for(let e=0;e<s.length;e++){let n=$s(s[e]);for(let i in n)t[i]=n[i]}return t}function W0(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function zf(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var X0={clone:$s,merge:mn},q0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Y0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends Jn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=q0,this.fragmentShader=Y0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$s(t.uniforms),this.uniformsGroups=W0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ta=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=yi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Oi=new V,Cu=new Rt,Pu=new Rt,gn=class extends ta{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_l*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(nc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _l*2*Math.atan(Math.tan(nc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z)}getViewSize(t,e){return this.getViewBounds(t,Cu,Pu),e.subVectors(Pu,Cu)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(nc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ds=-90,zs=1,El=class extends Je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new gn(Ds,zs,t,e);i.layers=this.layers,this.add(i);let r=new gn(Ds,zs,t,e);r.layers=this.layers,this.add(r);let o=new gn(Ds,zs,t,e);o.layers=this.layers,this.add(o);let a=new gn(Ds,zs,t,e);a.layers=this.layers,this.add(a);let l=new gn(Ds,zs,t,e);l.layers=this.layers,this.add(l);let c=new gn(Ds,zs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===yi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,g),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ea=class extends wn{constructor(t,e,n,i,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ws,super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wl=class extends jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ea(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:si}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new xn(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:$s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:Hi});r.uniforms.tEquirect.value=e;let o=new Xt(i,r),a=e.minFilter;return e.minFilter===vi&&(e.minFilter=si),new El(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Sc=new V,Z0=new V,$0=new se,Yn=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Sc.subVectors(n,e).cross(Z0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Sc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||$0.getNormalMatrix(t),i=this.coplanarPoint(Sc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ss=new kn,Ro=new V,Or=class{constructor(t=new Yn,e=new Yn,n=new Yn,i=new Yn,r=new Yn,o=new Yn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=yi){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],g=i[8],p=i[9],x=i[10],m=i[11],f=i[12],v=i[13],y=i[14],_=i[15];if(n[0].setComponents(l-r,d-c,m-g,_-f).normalize(),n[1].setComponents(l+r,d+c,m+g,_+f).normalize(),n[2].setComponents(l+o,d+h,m+p,_+v).normalize(),n[3].setComponents(l-o,d-h,m-p,_-v).normalize(),n[4].setComponents(l-a,d-u,m-x,_-y).normalize(),e===yi)n[5].setComponents(l+a,d+u,m+x,_+y).normalize();else if(e===Zo)n[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(t){return ss.center.set(0,0,0),ss.radius=.7071067811865476,ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Ro.x=i.normal.x>0?t.max.x:t.min.x,Ro.y=i.normal.y>0?t.max.y:t.min.y,Ro.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ro)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Uf(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function j0(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let g;if(c instanceof Float32Array)g=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?g=s.HALF_FLOAT:g=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=s.SHORT;else if(c instanceof Uint32Array)g=s.UNSIGNED_INT;else if(c instanceof Int32Array)g=s.INT;else if(c instanceof Int8Array)g=s.BYTE;else if(c instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((g,p)=>g.start-p.start);let d=0;for(let g=1;g<u.length;g++){let p=u[d],x=u[g];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let g=0,p=u.length;g<p;g++){let x=u[g];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var un=class s extends re{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,g=[],p=[],x=[],m=[];for(let f=0;f<h;f++){let v=f*d-o;for(let y=0;y<c;y++){let _=y*u-r;p.push(_,-v,0),x.push(0,0,1),m.push(y/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<a;v++){let y=v+c*f,_=v+c*(f+1),T=v+1+c*(f+1),M=v+1+c*f;g.push(y,_,M),g.push(_,T,M)}this.setIndex(g),this.setAttribute("position",new St(p,3)),this.setAttribute("normal",new St(x,3)),this.setAttribute("uv",new St(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},J0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,K0=`#ifdef USE_ALPHAHASH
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
#endif`,Q0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ep=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,np=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ip=`#ifdef USE_AOMAP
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
#endif`,sp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rp=`#ifdef USE_BATCHING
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
#endif`,op=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ap=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hp=`#ifdef USE_IRIDESCENCE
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
#endif`,up=`#ifdef USE_BUMPMAP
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
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_p=`#define PI 3.141592653589793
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
} // validated`,Mp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bp=`vec3 transformedNormal = objectNormal;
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
#endif`,Sp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ep=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ap="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Pp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dp=`#ifdef USE_ENVMAP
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
#endif`,zp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Up=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Np=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fp=`#ifdef USE_GRADIENTMAP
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
}`,Op=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vp=`uniform bool receiveShadow;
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
#endif`,Gp=`#ifdef USE_ENVMAP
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
#endif`,Wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zp=`PhysicalMaterial material;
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
#endif`,$p=`struct PhysicalMaterial {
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
}`,jp=`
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
#endif`,Jp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,em=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,im=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,om=`#if defined( USE_POINTS_UV )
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
#endif`,am=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,um=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fm=`#ifdef USE_MORPHTARGETS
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
#endif`,dm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ym=`#ifdef USE_NORMALMAP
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
#endif`,_m=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Em=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Am=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Um=`float getShadowMask() {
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
}`,km=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nm=`#ifdef USE_SKINNING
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
#endif`,Fm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Om=`#ifdef USE_SKINNING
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
#endif`,Bm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wm=`#ifdef USE_TRANSMISSION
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
#endif`,Xm=`#ifdef USE_TRANSMISSION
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
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$m=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jm=`uniform sampler2D t2D;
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
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ng=`#include <common>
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
}`,ig=`#if DEPTH_PACKING == 3200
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
}`,sg=`#define DISTANCE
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
}`,rg=`#define DISTANCE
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
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ag=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cg=`uniform float scale;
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
}`,lg=`uniform vec3 diffuse;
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
}`,hg=`#include <common>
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
}`,ug=`uniform vec3 diffuse;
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
}`,fg=`#define LAMBERT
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
}`,dg=`#define LAMBERT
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
}`,pg=`#define MATCAP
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
}`,mg=`#define MATCAP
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
}`,gg=`#define NORMAL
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
}`,xg=`#define NORMAL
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
}`,vg=`#define PHONG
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
}`,yg=`#define PHONG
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
}`,_g=`#define STANDARD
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
}`,Mg=`#define STANDARD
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
}`,bg=`#define TOON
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
}`,Sg=`#define TOON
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
}`,Eg=`uniform float size;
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
}`,wg=`uniform vec3 diffuse;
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
}`,Tg=`#include <common>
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
}`,Ag=`uniform vec3 color;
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
}`,Rg=`uniform float rotation;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:J0,alphahash_pars_fragment:K0,alphamap_fragment:Q0,alphamap_pars_fragment:tp,alphatest_fragment:ep,alphatest_pars_fragment:np,aomap_fragment:ip,aomap_pars_fragment:sp,batching_pars_vertex:rp,batching_vertex:op,begin_vertex:ap,beginnormal_vertex:cp,bsdfs:lp,iridescence_fragment:hp,bumpmap_pars_fragment:up,clipping_planes_fragment:fp,clipping_planes_pars_fragment:dp,clipping_planes_pars_vertex:pp,clipping_planes_vertex:mp,color_fragment:gp,color_pars_fragment:xp,color_pars_vertex:vp,color_vertex:yp,common:_p,cube_uv_reflection_fragment:Mp,defaultnormal_vertex:bp,displacementmap_pars_vertex:Sp,displacementmap_vertex:Ep,emissivemap_fragment:wp,emissivemap_pars_fragment:Tp,colorspace_fragment:Ap,colorspace_pars_fragment:Rp,envmap_fragment:Cp,envmap_common_pars_fragment:Pp,envmap_pars_fragment:Ip,envmap_pars_vertex:Lp,envmap_physical_pars_fragment:Gp,envmap_vertex:Dp,fog_vertex:zp,fog_pars_vertex:Up,fog_fragment:kp,fog_pars_fragment:Np,gradientmap_pars_fragment:Fp,lightmap_pars_fragment:Op,lights_lambert_fragment:Bp,lights_lambert_pars_fragment:Hp,lights_pars_begin:Vp,lights_toon_fragment:Wp,lights_toon_pars_fragment:Xp,lights_phong_fragment:qp,lights_phong_pars_fragment:Yp,lights_physical_fragment:Zp,lights_physical_pars_fragment:$p,lights_fragment_begin:jp,lights_fragment_maps:Jp,lights_fragment_end:Kp,logdepthbuf_fragment:Qp,logdepthbuf_pars_fragment:tm,logdepthbuf_pars_vertex:em,logdepthbuf_vertex:nm,map_fragment:im,map_pars_fragment:sm,map_particle_fragment:rm,map_particle_pars_fragment:om,metalnessmap_fragment:am,metalnessmap_pars_fragment:cm,morphinstance_vertex:lm,morphcolor_vertex:hm,morphnormal_vertex:um,morphtarget_pars_vertex:fm,morphtarget_vertex:dm,normal_fragment_begin:pm,normal_fragment_maps:mm,normal_pars_fragment:gm,normal_pars_vertex:xm,normal_vertex:vm,normalmap_pars_fragment:ym,clearcoat_normal_fragment_begin:_m,clearcoat_normal_fragment_maps:Mm,clearcoat_pars_fragment:bm,iridescence_pars_fragment:Sm,opaque_fragment:Em,packing:wm,premultiplied_alpha_fragment:Tm,project_vertex:Am,dithering_fragment:Rm,dithering_pars_fragment:Cm,roughnessmap_fragment:Pm,roughnessmap_pars_fragment:Im,shadowmap_pars_fragment:Lm,shadowmap_pars_vertex:Dm,shadowmap_vertex:zm,shadowmask_pars_fragment:Um,skinbase_vertex:km,skinning_pars_vertex:Nm,skinning_vertex:Fm,skinnormal_vertex:Om,specularmap_fragment:Bm,specularmap_pars_fragment:Hm,tonemapping_fragment:Vm,tonemapping_pars_fragment:Gm,transmission_fragment:Wm,transmission_pars_fragment:Xm,uv_pars_fragment:qm,uv_pars_vertex:Ym,uv_vertex:Zm,worldpos_vertex:$m,background_vert:jm,background_frag:Jm,backgroundCube_vert:Km,backgroundCube_frag:Qm,cube_vert:tg,cube_frag:eg,depth_vert:ng,depth_frag:ig,distanceRGBA_vert:sg,distanceRGBA_frag:rg,equirect_vert:og,equirect_frag:ag,linedashed_vert:cg,linedashed_frag:lg,meshbasic_vert:hg,meshbasic_frag:ug,meshlambert_vert:fg,meshlambert_frag:dg,meshmatcap_vert:pg,meshmatcap_frag:mg,meshnormal_vert:gg,meshnormal_frag:xg,meshphong_vert:vg,meshphong_frag:yg,meshphysical_vert:_g,meshphysical_frag:Mg,meshtoon_vert:bg,meshtoon_frag:Sg,points_vert:Eg,points_frag:wg,shadow_vert:Tg,shadow_frag:Ag,sprite_vert:Rg,sprite_frag:Cg},Tt={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},ii={basic:{uniforms:mn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:mn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new kt(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:mn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:mn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:mn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new kt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:mn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:mn([Tt.points,Tt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:mn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:mn([Tt.common,Tt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:mn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:mn([Tt.sprite,Tt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:mn([Tt.common,Tt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:mn([Tt.lights,Tt.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};ii.physical={uniforms:mn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var Co={r:0,b:0,g:0},rs=new $e,Pg=new te;function Ig(s,t,e,n,i,r,o){let a=new kt(0),l=r===!0?0:1,c,h,u=null,d=0,g=null;function p(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function x(v){let y=!1,_=p(v);_===null?f(a,l):_&&_.isColor&&(f(_,1),y=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(v,y){let _=p(y);_&&(_.isCubeTexture||_.mapping===va)?(h===void 0&&(h=new Xt(new xn(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:$s(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,M,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),rs.copy(y.backgroundRotation),rs.x*=-1,rs.y*=-1,rs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Pg.makeRotationFromEuler(rs)),h.material.toneMapped=me.getTransfer(_.colorSpace)!==_e,(u!==_||d!==_.version||g!==s.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,g=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Xt(new un(2,2),new Nn({name:"BackgroundMaterial",uniforms:$s(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=me.getTransfer(_.colorSpace)!==_e,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||g!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,g=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function f(v,y){v.getRGB(Co,zf(s)),n.buffers.color.setClear(Co.r,Co.g,Co.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,f(a,l)},render:x,addToRenderList:m}}function Lg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(b,C,U,P,R){let k=!1,I=u(P,U,C);r!==I&&(r=I,c(r.object)),k=g(b,P,U,R),k&&p(b,P,U,R),R!==null&&t.update(R,s.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,_(b,C,U,P),R!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function u(b,C,U){let P=U.wireframe===!0,R=n[b.id];R===void 0&&(R={},n[b.id]=R);let k=R[C.id];k===void 0&&(k={},R[C.id]=k);let I=k[P];return I===void 0&&(I=d(l()),k[P]=I),I}function d(b){let C=[],U=[],P=[];for(let R=0;R<e;R++)C[R]=0,U[R]=0,P[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:P,object:b,attributes:{},index:null}}function g(b,C,U,P){let R=r.attributes,k=C.attributes,I=0,L=U.getAttributes();for(let A in L)if(L[A].location>=0){let W=R[A],X=k[A];if(X===void 0&&(A==="instanceMatrix"&&b.instanceMatrix&&(X=b.instanceMatrix),A==="instanceColor"&&b.instanceColor&&(X=b.instanceColor)),W===void 0||W.attribute!==X||X&&W.data!==X.data)return!0;I++}return r.attributesNum!==I||r.index!==P}function p(b,C,U,P){let R={},k=C.attributes,I=0,L=U.getAttributes();for(let A in L)if(L[A].location>=0){let W=k[A];W===void 0&&(A==="instanceMatrix"&&b.instanceMatrix&&(W=b.instanceMatrix),A==="instanceColor"&&b.instanceColor&&(W=b.instanceColor));let X={};X.attribute=W,W&&W.data&&(X.data=W.data),R[A]=X,I++}r.attributes=R,r.attributesNum=I,r.index=P}function x(){let b=r.newAttributes;for(let C=0,U=b.length;C<U;C++)b[C]=0}function m(b){f(b,0)}function f(b,C){let U=r.newAttributes,P=r.enabledAttributes,R=r.attributeDivisors;U[b]=1,P[b]===0&&(s.enableVertexAttribArray(b),P[b]=1),R[b]!==C&&(s.vertexAttribDivisor(b,C),R[b]=C)}function v(){let b=r.newAttributes,C=r.enabledAttributes;for(let U=0,P=C.length;U<P;U++)C[U]!==b[U]&&(s.disableVertexAttribArray(U),C[U]=0)}function y(b,C,U,P,R,k,I){I===!0?s.vertexAttribIPointer(b,C,U,R,k):s.vertexAttribPointer(b,C,U,P,R,k)}function _(b,C,U,P){x();let R=P.attributes,k=U.getAttributes(),I=C.defaultAttributeValues;for(let L in k){let A=k[L];if(A.location>=0){let F=R[L];if(F===void 0&&(L==="instanceMatrix"&&b.instanceMatrix&&(F=b.instanceMatrix),L==="instanceColor"&&b.instanceColor&&(F=b.instanceColor)),F!==void 0){let W=F.normalized,X=F.itemSize,K=t.get(F);if(K===void 0)continue;let tt=K.buffer,B=K.type,Q=K.bytesPerElement,Y=B===s.INT||B===s.UNSIGNED_INT||F.gpuType===hh;if(F.isInterleavedBufferAttribute){let j=F.data,lt=j.stride,dt=F.offset;if(j.isInstancedInterleavedBuffer){for(let pt=0;pt<A.locationSize;pt++)f(A.location+pt,j.meshPerAttribute);b.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let pt=0;pt<A.locationSize;pt++)m(A.location+pt);s.bindBuffer(s.ARRAY_BUFFER,tt);for(let pt=0;pt<A.locationSize;pt++)y(A.location+pt,X/A.locationSize,B,W,lt*Q,(dt+X/A.locationSize*pt)*Q,Y)}else{if(F.isInstancedBufferAttribute){for(let j=0;j<A.locationSize;j++)f(A.location+j,F.meshPerAttribute);b.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let j=0;j<A.locationSize;j++)m(A.location+j);s.bindBuffer(s.ARRAY_BUFFER,tt);for(let j=0;j<A.locationSize;j++)y(A.location+j,X/A.locationSize,B,W,X*Q,X/A.locationSize*j*Q,Y)}}else if(I!==void 0){let W=I[L];if(W!==void 0)switch(W.length){case 2:s.vertexAttrib2fv(A.location,W);break;case 3:s.vertexAttrib3fv(A.location,W);break;case 4:s.vertexAttrib4fv(A.location,W);break;default:s.vertexAttrib1fv(A.location,W)}}}}v()}function T(){w();for(let b in n){let C=n[b];for(let U in C){let P=C[U];for(let R in P)h(P[R].object),delete P[R];delete C[U]}delete n[b]}}function M(b){if(n[b.id]===void 0)return;let C=n[b.id];for(let U in C){let P=C[U];for(let R in P)h(P[R].object),delete P[R];delete C[U]}delete n[b.id]}function E(b){for(let C in n){let U=n[C];if(U[b.id]===void 0)continue;let P=U[b.id];for(let R in P)h(P[R].object),delete P[R];delete U[b.id]}}function w(){S(),o=!0,r!==i&&(r=i,c(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:w,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Dg(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let g=0;for(let p=0;p<u;p++)g+=h[p];e.update(g,n,1)}function l(c,h,u,d){if(u===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<c.length;p++)o(c[p],h[p],d[p]);else{g.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*d[x];e.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function zg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==Zn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let w=E===ms&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Mi&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ri&&!w)}function l(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),g=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,M=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:g,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:T,maxSamples:M}}function Ug(s){let t=this,e=null,n=0,i=!1,r=!1,o=new Yn,a=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let g=u.length!==0||d||n!==0||i;return i=d,n=u.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,g){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=s.get(u);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,y=v*4,_=f.clippingState||null;l.value=_,_=h(p,d,y,g);for(let T=0;T!==y;++T)_[T]=e[T];f.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,g,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let f=g+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<f)&&(m=new Float32Array(f));for(let y=0,_=g;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function kg(s){let t=new WeakMap;function e(o,a){return a===Wc?o.mapping=Ws:a===Xc&&(o.mapping=Xs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Wc||a===Xc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new wl(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var js=class extends ta{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ns=4,Iu=[.125,.215,.35,.446,.526,.582],hs=20,Ec=new js,Lu=new kt,wc=null,Tc=0,Ac=0,Rc=!1,as=(1+Math.sqrt(5))/2,Us=1/as,Du=[new V(-as,Us,0),new V(as,Us,0),new V(-Us,0,as),new V(Us,0,as),new V(0,as,-Us),new V(0,as,Us),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],Js=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){wc=this._renderer.getRenderTarget(),Tc=this._renderer.getActiveCubeFace(),Ac=this._renderer.getActiveMipmapLevel(),Rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ku(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(wc,Tc,Ac),this._renderer.xr.enabled=Rc,t.scissorTest=!1,Po(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ws||t.mapping===Xs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),wc=this._renderer.getRenderTarget(),Tc=this._renderer.getActiveCubeFace(),Ac=this._renderer.getActiveMipmapLevel(),Rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:si,minFilter:si,generateMipmaps:!1,type:ms,format:Zn,colorSpace:nr,depthBuffer:!1},i=zu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ng(r)),this._blurMaterial=Fg(r,t,e)}return i}_compileMaterial(t){let e=new Xt(this._lodPlanes[0],t);this._renderer.compile(e,Ec)}_sceneToCubeUV(t,e,n,i){let a=new gn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Lu),h.toneMapping=Vi,h.autoClear=!1;let g=new De({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),p=new Xt(new xn,g),x=!1,m=t.background;m?m.isColor&&(g.color.copy(m),t.background=null,x=!0):(g.color.copy(Lu),x=!0);for(let f=0;f<6;f++){let v=f%3;v===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):v===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));let y=this._cubeSize;Po(i,v*y,f>2?y:0,y,y),h.setRenderTarget(i),x&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Ws||t.mapping===Xs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ku()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uu());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Xt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Po(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ec)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Du[(i-r-1)%Du.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Xt(this._lodPlanes[i],c),d=c.uniforms,g=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*hs-1),x=r/p,m=isFinite(r)?1+Math.floor(h*x):hs;m>hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${hs}`);let f=[],v=0;for(let E=0;E<hs;++E){let w=E/x,S=Math.exp(-w*w/2);f.push(S),E===0?v+=S:E<m&&(v+=2*S)}for(let E=0;E<f.length;E++)f[E]=f[E]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=p,d.mipInt.value=y-n;let _=this._sizeLods[i],T=3*_*(i>y-Ns?i-y+Ns:0),M=4*(this._cubeSize-_);Po(e,T,M,3*_,2*_),l.setRenderTarget(e),l.render(u,Ec)}};function Ng(s){let t=[],e=[],n=[],i=s,r=s-Ns+1+Iu.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>s-Ns?l=Iu[o-s+Ns-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],g=6,p=6,x=3,m=2,f=1,v=new Float32Array(x*p*g),y=new Float32Array(m*p*g),_=new Float32Array(f*p*g);for(let M=0;M<g;M++){let E=M%3*2/3-1,w=M>2?0:-1,S=[E,w,0,E+2/3,w,0,E+2/3,w+1,0,E,w,0,E+2/3,w+1,0,E,w+1,0];v.set(S,x*p*M),y.set(d,m*p*M);let b=[M,M,M,M,M,M];_.set(b,f*p*M)}let T=new re;T.setAttribute("position",new Fe(v,x)),T.setAttribute("uv",new Fe(y,m)),T.setAttribute("faceIndex",new Fe(_,f)),t.push(T),i>Ns&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function zu(s,t,e){let n=new jn(s,t,e);return n.texture.mapping=va,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Po(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Fg(s,t,e){let n=new Float32Array(hs),i=new V(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:yh(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Uu(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yh(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function ku(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function yh(){return`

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
	`}function Og(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Wc||l===Xc,h=l===Ws||l===Xs;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Js(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let g=a.image;return c&&g&&g.height>0||h&&g&&i(g)?(e===null&&(e=new Js(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Bg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Lr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Hg(s,t,e,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);for(let p in d.morphAttributes){let x=d.morphAttributes[p];for(let m=0,f=x.length;m<f;m++)t.remove(x[m])}d.removeEventListener("dispose",o),delete i[d.id];let g=r.get(d);g&&(t.remove(g),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)t.update(d[p],s.ARRAY_BUFFER);let g=u.morphAttributes;for(let p in g){let x=g[p];for(let m=0,f=x.length;m<f;m++)t.update(x[m],s.ARRAY_BUFFER)}}function c(u){let d=[],g=u.index,p=u.attributes.position,x=0;if(g!==null){let v=g.array;x=g.version;for(let y=0,_=v.length;y<_;y+=3){let T=v[y+0],M=v[y+1],E=v[y+2];d.push(T,M,M,E,E,T)}}else if(p!==void 0){let v=p.array;x=p.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let T=y+0,M=y+1,E=y+2;d.push(T,M,M,E,E,T)}}else return;let m=new(Lf(d)?Qo:Ko)(d,1);m.version=x;let f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let g=u.index;g!==null&&d.version<g.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Vg(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,g){s.drawElements(n,g,r,d*o),e.update(g,n,1)}function c(d,g,p){p!==0&&(s.drawElementsInstanced(n,g,r,d*o,p),e.update(g,n,p))}function h(d,g,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,r,d,0,p);let m=0;for(let f=0;f<p;f++)m+=g[f];e.update(m,n,1)}function u(d,g,p,x){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/o,g[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,g,0,r,d,0,x,0,p);let f=0;for(let v=0;v<p;v++)f+=g[v]*x[v];e.update(f,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Gg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Wg(s,t,e){let n=new WeakMap,i=new we;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let S=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let g=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;g===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let M=new Float32Array(_*T*4*u),E=new Jo(M,_,T,u);E.type=ri,E.needsUpdate=!0;let w=y*4;for(let b=0;b<u;b++){let C=m[b],U=f[b],P=v[b],R=_*T*4*b;for(let k=0;k<C.count;k++){let I=k*w;g===!0&&(i.fromBufferAttribute(C,k),M[R+I+0]=i.x,M[R+I+1]=i.y,M[R+I+2]=i.z,M[R+I+3]=0),p===!0&&(i.fromBufferAttribute(U,k),M[R+I+4]=i.x,M[R+I+5]=i.y,M[R+I+6]=i.z,M[R+I+7]=0),x===!0&&(i.fromBufferAttribute(P,k),M[R+I+8]=i.x,M[R+I+9]=i.y,M[R+I+10]=i.z,M[R+I+11]=P.itemSize===4?i.w:1)}}d={count:u,texture:E,size:new Rt(_,T)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let g=0;for(let x=0;x<c.length;x++)g+=c[x];let p=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Xg(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var na=class extends wn{constructor(t,e,n,i,r,o,a,l,c,h=Bs){if(h!==Bs&&h!==Ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Bs&&(n=us),n===void 0&&h===Ys&&(n=qs),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:In,this.minFilter=l!==void 0?l:In,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},kf=new wn,Nu=new na(1,1),Nf=new Jo,Ff=new Sl,Of=new ea,Fu=[],Ou=[],Bu=new Float32Array(16),Hu=new Float32Array(9),Vu=new Float32Array(4);function sr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Fu[i];if(r===void 0&&(r=new Float32Array(i),Fu[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ge(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function We(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function _a(s,t){let e=Ou[t];e===void 0&&(e=new Int32Array(t),Ou[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function qg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Yg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;s.uniform2fv(this.addr,t),We(e,t)}}function Zg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;s.uniform3fv(this.addr,t),We(e,t)}}function $g(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;s.uniform4fv(this.addr,t),We(e,t)}}function jg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;Vu.set(n),s.uniformMatrix2fv(this.addr,!1,Vu),We(e,n)}}function Jg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;Hu.set(n),s.uniformMatrix3fv(this.addr,!1,Hu),We(e,n)}}function Kg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;Bu.set(n),s.uniformMatrix4fv(this.addr,!1,Bu),We(e,n)}}function Qg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function t1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;s.uniform2iv(this.addr,t),We(e,t)}}function e1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;s.uniform3iv(this.addr,t),We(e,t)}}function n1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;s.uniform4iv(this.addr,t),We(e,t)}}function i1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function s1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;s.uniform2uiv(this.addr,t),We(e,t)}}function r1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;s.uniform3uiv(this.addr,t),We(e,t)}}function o1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;s.uniform4uiv(this.addr,t),We(e,t)}}function a1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Nu.compareFunction=Pf,r=Nu):r=kf,e.setTexture2D(t||r,i)}function c1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Ff,i)}function l1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Of,i)}function h1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Nf,i)}function u1(s){switch(s){case 5126:return qg;case 35664:return Yg;case 35665:return Zg;case 35666:return $g;case 35674:return jg;case 35675:return Jg;case 35676:return Kg;case 5124:case 35670:return Qg;case 35667:case 35671:return t1;case 35668:case 35672:return e1;case 35669:case 35673:return n1;case 5125:return i1;case 36294:return s1;case 36295:return r1;case 36296:return o1;case 35678:case 36198:case 36298:case 36306:case 35682:return a1;case 35679:case 36299:case 36307:return c1;case 35680:case 36300:case 36308:case 36293:return l1;case 36289:case 36303:case 36311:case 36292:return h1}}function f1(s,t){s.uniform1fv(this.addr,t)}function d1(s,t){let e=sr(t,this.size,2);s.uniform2fv(this.addr,e)}function p1(s,t){let e=sr(t,this.size,3);s.uniform3fv(this.addr,e)}function m1(s,t){let e=sr(t,this.size,4);s.uniform4fv(this.addr,e)}function g1(s,t){let e=sr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function x1(s,t){let e=sr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function v1(s,t){let e=sr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function y1(s,t){s.uniform1iv(this.addr,t)}function _1(s,t){s.uniform2iv(this.addr,t)}function M1(s,t){s.uniform3iv(this.addr,t)}function b1(s,t){s.uniform4iv(this.addr,t)}function S1(s,t){s.uniform1uiv(this.addr,t)}function E1(s,t){s.uniform2uiv(this.addr,t)}function w1(s,t){s.uniform3uiv(this.addr,t)}function T1(s,t){s.uniform4uiv(this.addr,t)}function A1(s,t,e){let n=this.cache,i=t.length,r=_a(e,i);Ge(n,r)||(s.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||kf,r[o])}function R1(s,t,e){let n=this.cache,i=t.length,r=_a(e,i);Ge(n,r)||(s.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Ff,r[o])}function C1(s,t,e){let n=this.cache,i=t.length,r=_a(e,i);Ge(n,r)||(s.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Of,r[o])}function P1(s,t,e){let n=this.cache,i=t.length,r=_a(e,i);Ge(n,r)||(s.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Nf,r[o])}function I1(s){switch(s){case 5126:return f1;case 35664:return d1;case 35665:return p1;case 35666:return m1;case 35674:return g1;case 35675:return x1;case 35676:return v1;case 5124:case 35670:return y1;case 35667:case 35671:return _1;case 35668:case 35672:return M1;case 35669:case 35673:return b1;case 5125:return S1;case 36294:return E1;case 36295:return w1;case 36296:return T1;case 35678:case 36198:case 36298:case 36306:case 35682:return A1;case 35679:case 36299:case 36307:return R1;case 35680:case 36300:case 36308:case 36293:return C1;case 36289:case 36303:case 36311:case 36292:return P1}}var Tl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=u1(e.type)}},Al=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=I1(e.type)}},Rl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Cc=/(\w+)(\])?(\[|\.)?/g;function Gu(s,t){s.seq.push(t),s.map[t.id]=t}function L1(s,t,e){let n=s.name,i=n.length;for(Cc.lastIndex=0;;){let r=Cc.exec(n),o=Cc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Gu(e,c===void 0?new Tl(a,s,t):new Al(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Rl(a),Gu(e,u)),e=u}}}var Vs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);L1(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Wu(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var D1=37297,z1=0;function U1(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Xu=new se;function k1(s){me._getMatrix(Xu,me.workingColorSpace,s);let t=`mat3( ${Xu.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(s)){case ya:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function qu(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+U1(s.getShaderSource(t),o)}else return i}function N1(s,t){let e=k1(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function F1(s,t){let e;switch(t){case u0:e="Linear";break;case f0:e="Reinhard";break;case d0:e="Cineon";break;case lh:e="ACESFilmic";break;case m0:e="AgX";break;case g0:e="Neutral";break;case p0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Io=new V;function O1(){me.getLuminanceCoefficients(Io);let s=Io.x.toFixed(4),t=Io.y.toFixed(4),e=Io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dr).join(`
`)}function H1(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function V1(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Dr(s){return s!==""}function Yu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Zu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var G1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cl(s){return s.replace(G1,X1)}var W1=new Map;function X1(s,t){let e=ie[t];if(e===void 0){let n=W1.get(t);if(n!==void 0)e=ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Cl(e)}var q1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $u(s){return s.replace(q1,Y1)}function Y1(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ju(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Z1(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===yf?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===ah?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===gi&&(t="SHADOWMAP_TYPE_VSM"),t}function $1(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ws:case Xs:t="ENVMAP_TYPE_CUBE";break;case va:t="ENVMAP_TYPE_CUBE_UV";break}return t}function j1(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Xs:t="ENVMAP_MODE_REFRACTION";break}return t}function J1(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ch:t="ENVMAP_BLENDING_MULTIPLY";break;case l0:t="ENVMAP_BLENDING_MIX";break;case h0:t="ENVMAP_BLENDING_ADD";break}return t}function K1(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Q1(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Z1(e),c=$1(e),h=j1(e),u=J1(e),d=K1(e),g=B1(e),p=H1(r),x=i.createProgram(),m,f,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Dr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Dr).join(`
`),f.length>0&&(f+=`
`)):(m=[ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dr).join(`
`),f=[ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vi?"#define TONE_MAPPING":"",e.toneMapping!==Vi?ie.tonemapping_pars_fragment:"",e.toneMapping!==Vi?F1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,N1("linearToOutputTexel",e.outputColorSpace),O1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Dr).join(`
`)),o=Cl(o),o=Yu(o,e),o=Zu(o,e),a=Cl(a),a=Yu(a,e),a=Zu(a,e),o=$u(o),a=$u(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===hu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=v+m+o,_=v+f+a,T=Wu(i,i.VERTEX_SHADER,y),M=Wu(i,i.FRAGMENT_SHADER,_);i.attachShader(x,T),i.attachShader(x,M),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function E(C){if(s.debug.checkShaderErrors){let U=i.getProgramInfoLog(x).trim(),P=i.getShaderInfoLog(T).trim(),R=i.getShaderInfoLog(M).trim(),k=!0,I=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,T,M);else{let L=qu(i,T,"vertex"),A=qu(i,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+L+`
`+A)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(P===""||R==="")&&(I=!1);I&&(C.diagnostics={runnable:k,programLog:U,vertexShader:{log:P,prefix:m},fragmentShader:{log:R,prefix:f}})}i.deleteShader(T),i.deleteShader(M),w=new Vs(i,x),S=V1(i,x)}let w;this.getUniforms=function(){return w===void 0&&E(this),w};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(x,D1)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=z1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=M,this}var tx=0,Pl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Il(t),e.set(t,n)),n}},Il=class{constructor(t){this.id=tx++,this.code=t,this.usedTimes=0}};function ex(s,t,e,n,i,r,o){let a=new Fr,l=new Pl,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,g=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,b,C,U,P){let R=U.fog,k=P.geometry,I=S.isMeshStandardMaterial?U.environment:null,L=(S.isMeshStandardMaterial?e:t).get(S.envMap||I),A=L&&L.mapping===va?L.image.height:null,F=p[S.type];S.precision!==null&&(g=i.getMaxPrecision(S.precision),g!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",g,"instead."));let W=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,X=W!==void 0?W.length:0,K=0;k.morphAttributes.position!==void 0&&(K=1),k.morphAttributes.normal!==void 0&&(K=2),k.morphAttributes.color!==void 0&&(K=3);let tt,B,Q,Y;if(F){let pe=ii[F];tt=pe.vertexShader,B=pe.fragmentShader}else tt=S.vertexShader,B=S.fragmentShader,l.update(S),Q=l.getVertexShaderID(S),Y=l.getFragmentShaderID(S);let j=s.getRenderTarget(),lt=s.state.buffers.depth.getReversed(),dt=P.isInstancedMesh===!0,pt=P.isBatchedMesh===!0,_t=!!S.map,Lt=!!S.matcap,Zt=!!L,q=!!S.aoMap,he=!!S.lightMap,Ht=!!S.bumpMap,qt=!!S.normalMap,Bt=!!S.displacementMap,de=!!S.emissiveMap,Gt=!!S.metalnessMap,O=!!S.roughnessMap,D=S.anisotropy>0,nt=S.clearcoat>0,ht=S.dispersion>0,ft=S.iridescence>0,ct=S.sheen>0,Ft=S.transmission>0,wt=D&&!!S.anisotropyMap,Ct=nt&&!!S.clearcoatMap,ue=nt&&!!S.clearcoatNormalMap,vt=nt&&!!S.clearcoatRoughnessMap,It=ft&&!!S.iridescenceMap,Yt=ft&&!!S.iridescenceThicknessMap,jt=ct&&!!S.sheenColorMap,Dt=ct&&!!S.sheenRoughnessMap,ce=!!S.specularMap,Kt=!!S.specularColorMap,Wt=!!S.specularIntensityMap,Z=Ft&&!!S.transmissionMap,xt=Ft&&!!S.thicknessMap,at=!!S.gradientMap,ut=!!S.alphaMap,Pt=S.alphaTest>0,Mt=!!S.alphaHash,ee=!!S.extensions,Te=Vi;S.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Te=s.toneMapping);let Pe={shaderID:F,shaderType:S.type,shaderName:S.name,vertexShader:tt,fragmentShader:B,defines:S.defines,customVertexShaderID:Q,customFragmentShaderID:Y,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:g,batching:pt,batchingColor:pt&&P._colorsTexture!==null,instancing:dt,instancingColor:dt&&P.instanceColor!==null,instancingMorph:dt&&P.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?s.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:nr,alphaToCoverage:!!S.alphaToCoverage,map:_t,matcap:Lt,envMap:Zt,envMapMode:Zt&&L.mapping,envMapCubeUVHeight:A,aoMap:q,lightMap:he,bumpMap:Ht,normalMap:qt,displacementMap:d&&Bt,emissiveMap:de,normalMapObjectSpace:qt&&S.normalMapType===y0,normalMapTangentSpace:qt&&S.normalMapType===vh,metalnessMap:Gt,roughnessMap:O,anisotropy:D,anisotropyMap:wt,clearcoat:nt,clearcoatMap:Ct,clearcoatNormalMap:ue,clearcoatRoughnessMap:vt,dispersion:ht,iridescence:ft,iridescenceMap:It,iridescenceThicknessMap:Yt,sheen:ct,sheenColorMap:jt,sheenRoughnessMap:Dt,specularMap:ce,specularColorMap:Kt,specularIntensityMap:Wt,transmission:Ft,transmissionMap:Z,thicknessMap:xt,gradientMap:at,opaque:S.transparent===!1&&S.blending===Os&&S.alphaToCoverage===!1,alphaMap:ut,alphaTest:Pt,alphaHash:Mt,combine:S.combine,mapUv:_t&&x(S.map.channel),aoMapUv:q&&x(S.aoMap.channel),lightMapUv:he&&x(S.lightMap.channel),bumpMapUv:Ht&&x(S.bumpMap.channel),normalMapUv:qt&&x(S.normalMap.channel),displacementMapUv:Bt&&x(S.displacementMap.channel),emissiveMapUv:de&&x(S.emissiveMap.channel),metalnessMapUv:Gt&&x(S.metalnessMap.channel),roughnessMapUv:O&&x(S.roughnessMap.channel),anisotropyMapUv:wt&&x(S.anisotropyMap.channel),clearcoatMapUv:Ct&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ue&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:jt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&x(S.sheenRoughnessMap.channel),specularMapUv:ce&&x(S.specularMap.channel),specularColorMapUv:Kt&&x(S.specularColorMap.channel),specularIntensityMapUv:Wt&&x(S.specularIntensityMap.channel),transmissionMapUv:Z&&x(S.transmissionMap.channel),thicknessMapUv:xt&&x(S.thicknessMap.channel),alphaMapUv:ut&&x(S.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(qt||D),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!k.attributes.uv&&(_t||ut),fog:!!R,useFog:S.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:lt,skinning:P.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:K,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:Te,decodeVideoTexture:_t&&S.map.isVideoTexture===!0&&me.getTransfer(S.map.colorSpace)===_e,decodeVideoTextureEmissive:de&&S.emissiveMap.isVideoTexture===!0&&me.getTransfer(S.emissiveMap.colorSpace)===_e,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ne,flipSided:S.side===hn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ee&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&S.extensions.multiDraw===!0||pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function f(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)b.push(C),b.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(v(b,S),y(b,S),b.push(s.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function v(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function y(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let b=p[S.type],C;if(b){let U=ii[b];C=X0.clone(U.uniforms)}else C=S.uniforms;return C}function T(S,b){let C;for(let U=0,P=h.length;U<P;U++){let R=h[U];if(R.cacheKey===b){C=R,++C.usedTimes;break}}return C===void 0&&(C=new Q1(s,b,S,r),h.push(C)),C}function M(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function E(S){l.remove(S)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:T,releaseProgram:M,releaseShaderCache:E,programs:h,dispose:w}}function nx(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function ix(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Ju(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Ku(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,g,p,x,m){let f=s[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:g,groupOrder:p,renderOrder:u.renderOrder,z:x,group:m},s[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=g,f.groupOrder=p,f.renderOrder=u.renderOrder,f.z=x,f.group=m),t++,f}function a(u,d,g,p,x,m){let f=o(u,d,g,p,x,m);g.transmission>0?n.push(f):g.transparent===!0?i.push(f):e.push(f)}function l(u,d,g,p,x,m){let f=o(u,d,g,p,x,m);g.transmission>0?n.unshift(f):g.transparent===!0?i.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||ix),n.length>1&&n.sort(d||Ju),i.length>1&&i.sort(d||Ju)}function h(){for(let u=t,d=s.length;u<d;u++){let g=s[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function sx(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Ku,s.set(n,[o])):i>=r.length?(o=new Ku,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function rx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new kt};break;case"SpotLight":e={position:new V,direction:new V,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new V,halfWidth:new V,halfHeight:new V};break}return s[t.id]=e,e}}}function ox(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var ax=0;function cx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function lx(s){let t=new rx,e=ox(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let i=new V,r=new te,o=new te;function a(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let g=0,p=0,x=0,m=0,f=0,v=0,y=0,_=0,T=0,M=0,E=0;c.sort(cx);for(let S=0,b=c.length;S<b;S++){let C=c[S],U=C.color,P=C.intensity,R=C.distance,k=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=U.r*P,u+=U.g*P,d+=U.b*P;else if(C.isLightProbe){for(let I=0;I<9;I++)n.probe[I].addScaledVector(C.sh.coefficients[I],P);E++}else if(C.isDirectionalLight){let I=t.get(C);if(I.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let L=C.shadow,A=e.get(C);A.shadowIntensity=L.intensity,A.shadowBias=L.bias,A.shadowNormalBias=L.normalBias,A.shadowRadius=L.radius,A.shadowMapSize=L.mapSize,n.directionalShadow[g]=A,n.directionalShadowMap[g]=k,n.directionalShadowMatrix[g]=C.shadow.matrix,v++}n.directional[g]=I,g++}else if(C.isSpotLight){let I=t.get(C);I.position.setFromMatrixPosition(C.matrixWorld),I.color.copy(U).multiplyScalar(P),I.distance=R,I.coneCos=Math.cos(C.angle),I.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),I.decay=C.decay,n.spot[x]=I;let L=C.shadow;if(C.map&&(n.spotLightMap[T]=C.map,T++,L.updateMatrices(C),C.castShadow&&M++),n.spotLightMatrix[x]=L.matrix,C.castShadow){let A=e.get(C);A.shadowIntensity=L.intensity,A.shadowBias=L.bias,A.shadowNormalBias=L.normalBias,A.shadowRadius=L.radius,A.shadowMapSize=L.mapSize,n.spotShadow[x]=A,n.spotShadowMap[x]=k,_++}x++}else if(C.isRectAreaLight){let I=t.get(C);I.color.copy(U).multiplyScalar(P),I.halfWidth.set(C.width*.5,0,0),I.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=I,m++}else if(C.isPointLight){let I=t.get(C);if(I.color.copy(C.color).multiplyScalar(C.intensity),I.distance=C.distance,I.decay=C.decay,C.castShadow){let L=C.shadow,A=e.get(C);A.shadowIntensity=L.intensity,A.shadowBias=L.bias,A.shadowNormalBias=L.normalBias,A.shadowRadius=L.radius,A.shadowMapSize=L.mapSize,A.shadowCameraNear=L.camera.near,A.shadowCameraFar=L.camera.far,n.pointShadow[p]=A,n.pointShadowMap[p]=k,n.pointShadowMatrix[p]=C.shadow.matrix,y++}n.point[p]=I,p++}else if(C.isHemisphereLight){let I=t.get(C);I.skyColor.copy(C.color).multiplyScalar(P),I.groundColor.copy(C.groundColor).multiplyScalar(P),n.hemi[f]=I,f++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let w=n.hash;(w.directionalLength!==g||w.pointLength!==p||w.spotLength!==x||w.rectAreaLength!==m||w.hemiLength!==f||w.numDirectionalShadows!==v||w.numPointShadows!==y||w.numSpotShadows!==_||w.numSpotMaps!==T||w.numLightProbes!==E)&&(n.directional.length=g,n.spot.length=x,n.rectArea.length=m,n.point.length=p,n.hemi.length=f,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+T-M,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=E,w.directionalLength=g,w.pointLength=p,w.spotLength=x,w.rectAreaLength=m,w.hemiLength=f,w.numDirectionalShadows=v,w.numPointShadows=y,w.numSpotShadows=_,w.numSpotMaps=T,w.numLightProbes=E,n.version=ax++)}function l(c,h){let u=0,d=0,g=0,p=0,x=0,m=h.matrixWorldInverse;for(let f=0,v=c.length;f<v;f++){let y=c[f];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(y.isSpotLight){let _=n.spot[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let _=n.rectArea[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Qu(s){let t=new lx(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function hx(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new Qu(s),t.set(i,[a])):r>=o.length?(a=new Qu(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Br=class extends Jn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=v0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ll=class extends Jn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},ux=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fx=`uniform sampler2D shadow_pass;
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
}`;function dx(s,t,e){let n=new Or,i=new Rt,r=new Rt,o=new we,a=new Br({depthPacking:xh}),l=new Ll,c={},h=e.maxTextureSize,u={[Gi]:hn,[hn]:Gi,[Ne]:Ne},d=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:ux,fragmentShader:fx}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let p=new re;p.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xt(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yf;let f=this.type;this.render=function(M,E,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let S=s.getRenderTarget(),b=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),U=s.state;U.setBlending(Hi),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let P=f!==gi&&this.type===gi,R=f===gi&&this.type!==gi;for(let k=0,I=M.length;k<I;k++){let L=M[k],A=L.shadow;if(A===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;i.copy(A.mapSize);let F=A.getFrameExtents();if(i.multiply(F),r.copy(A.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/F.x),i.x=r.x*F.x,A.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/F.y),i.y=r.y*F.y,A.mapSize.y=r.y)),A.map===null||P===!0||R===!0){let X=this.type!==gi?{minFilter:In,magFilter:In}:{};A.map!==null&&A.map.dispose(),A.map=new jn(i.x,i.y,X),A.map.texture.name=L.name+".shadowMap",A.camera.updateProjectionMatrix()}s.setRenderTarget(A.map),s.clear();let W=A.getViewportCount();for(let X=0;X<W;X++){let K=A.getViewport(X);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),U.viewport(o),A.updateMatrices(L,X),n=A.getFrustum(),_(E,w,A.camera,L,this.type)}A.isPointLightShadow!==!0&&this.type===gi&&v(A,w),A.needsUpdate=!1}f=this.type,m.needsUpdate=!1,s.setRenderTarget(S,b,C)};function v(M,E){let w=t.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,g.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new jn(i.x,i.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(E,null,w,d,x,null),g.uniforms.shadow_pass.value=M.mapPass.texture,g.uniforms.resolution.value=M.mapSize,g.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(E,null,w,g,x,null)}function y(M,E,w,S){let b=null,C=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)b=C;else if(b=w.isPointLight===!0?l:a,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let U=b.uuid,P=E.uuid,R=c[U];R===void 0&&(R={},c[U]=R);let k=R[P];k===void 0&&(k=b.clone(),R[P]=k,E.addEventListener("dispose",T)),b=k}if(b.visible=E.visible,b.wireframe=E.wireframe,S===gi?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:u[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,w.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let U=s.properties.get(b);U.light=w}return b}function _(M,E,w,S,b){if(M.visible===!1)return;if(M.layers.test(E.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===gi)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let P=t.update(M),R=M.material;if(Array.isArray(R)){let k=P.groups;for(let I=0,L=k.length;I<L;I++){let A=k[I],F=R[A.materialIndex];if(F&&F.visible){let W=y(M,F,S,b);M.onBeforeShadow(s,M,E,w,P,W,A),s.renderBufferDirect(w,null,P,W,M,A),M.onAfterShadow(s,M,E,w,P,W,A)}}}else if(R.visible){let k=y(M,R,S,b);M.onBeforeShadow(s,M,E,w,P,k,null),s.renderBufferDirect(w,null,P,k,M,null),M.onAfterShadow(s,M,E,w,P,k,null)}}let U=M.children;for(let P=0,R=U.length;P<R;P++)_(U[P],E,w,S,b)}function T(M){M.target.removeEventListener("dispose",T);for(let w in c){let S=c[w],b=M.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var px={[Nc]:Fc,[Oc]:Vc,[Bc]:Gc,[Gs]:Hc,[Fc]:Nc,[Vc]:Oc,[Gc]:Bc,[Hc]:Gs};function mx(s,t){function e(){let Z=!1,xt=new we,at=null,ut=new we(0,0,0,0);return{setMask:function(Pt){at!==Pt&&!Z&&(s.colorMask(Pt,Pt,Pt,Pt),at=Pt)},setLocked:function(Pt){Z=Pt},setClear:function(Pt,Mt,ee,Te,Pe){Pe===!0&&(Pt*=Te,Mt*=Te,ee*=Te),xt.set(Pt,Mt,ee,Te),ut.equals(xt)===!1&&(s.clearColor(Pt,Mt,ee,Te),ut.copy(xt))},reset:function(){Z=!1,at=null,ut.set(-1,0,0,0)}}}function n(){let Z=!1,xt=!1,at=null,ut=null,Pt=null;return{setReversed:function(Mt){if(xt!==Mt){let ee=t.get("EXT_clip_control");xt?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT);let Te=Pt;Pt=null,this.setClear(Te)}xt=Mt},getReversed:function(){return xt},setTest:function(Mt){Mt?j(s.DEPTH_TEST):lt(s.DEPTH_TEST)},setMask:function(Mt){at!==Mt&&!Z&&(s.depthMask(Mt),at=Mt)},setFunc:function(Mt){if(xt&&(Mt=px[Mt]),ut!==Mt){switch(Mt){case Nc:s.depthFunc(s.NEVER);break;case Fc:s.depthFunc(s.ALWAYS);break;case Oc:s.depthFunc(s.LESS);break;case Gs:s.depthFunc(s.LEQUAL);break;case Bc:s.depthFunc(s.EQUAL);break;case Hc:s.depthFunc(s.GEQUAL);break;case Vc:s.depthFunc(s.GREATER);break;case Gc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ut=Mt}},setLocked:function(Mt){Z=Mt},setClear:function(Mt){Pt!==Mt&&(xt&&(Mt=1-Mt),s.clearDepth(Mt),Pt=Mt)},reset:function(){Z=!1,at=null,ut=null,Pt=null,xt=!1}}}function i(){let Z=!1,xt=null,at=null,ut=null,Pt=null,Mt=null,ee=null,Te=null,Pe=null;return{setTest:function(pe){Z||(pe?j(s.STENCIL_TEST):lt(s.STENCIL_TEST))},setMask:function(pe){xt!==pe&&!Z&&(s.stencilMask(pe),xt=pe)},setFunc:function(pe,dn,pn){(at!==pe||ut!==dn||Pt!==pn)&&(s.stencilFunc(pe,dn,pn),at=pe,ut=dn,Pt=pn)},setOp:function(pe,dn,pn){(Mt!==pe||ee!==dn||Te!==pn)&&(s.stencilOp(pe,dn,pn),Mt=pe,ee=dn,Te=pn)},setLocked:function(pe){Z=pe},setClear:function(pe){Pe!==pe&&(s.clearStencil(pe),Pe=pe)},reset:function(){Z=!1,xt=null,at=null,ut=null,Pt=null,Mt=null,ee=null,Te=null,Pe=null}}}let r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,g=[],p=null,x=!1,m=null,f=null,v=null,y=null,_=null,T=null,M=null,E=new kt(0,0,0),w=0,S=!1,b=null,C=null,U=null,P=null,R=null,k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,L=0,A=s.getParameter(s.VERSION);A.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(A)[1]),I=L>=1):A.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),I=L>=2);let F=null,W={},X=s.getParameter(s.SCISSOR_BOX),K=s.getParameter(s.VIEWPORT),tt=new we().fromArray(X),B=new we().fromArray(K);function Q(Z,xt,at,ut){let Pt=new Uint8Array(4),Mt=s.createTexture();s.bindTexture(Z,Mt),s.texParameteri(Z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(Z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ee=0;ee<at;ee++)Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?s.texImage3D(xt,0,s.RGBA,1,1,ut,0,s.RGBA,s.UNSIGNED_BYTE,Pt):s.texImage2D(xt+ee,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Pt);return Mt}let Y={};Y[s.TEXTURE_2D]=Q(s.TEXTURE_2D,s.TEXTURE_2D,1),Y[s.TEXTURE_CUBE_MAP]=Q(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[s.TEXTURE_2D_ARRAY]=Q(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Y[s.TEXTURE_3D]=Q(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(s.DEPTH_TEST),o.setFunc(Gs),Ht(!1),qt(nu),j(s.CULL_FACE),q(Hi);function j(Z){h[Z]!==!0&&(s.enable(Z),h[Z]=!0)}function lt(Z){h[Z]!==!1&&(s.disable(Z),h[Z]=!1)}function dt(Z,xt){return u[Z]!==xt?(s.bindFramebuffer(Z,xt),u[Z]=xt,Z===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=xt),Z===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=xt),!0):!1}function pt(Z,xt){let at=g,ut=!1;if(Z){at=d.get(xt),at===void 0&&(at=[],d.set(xt,at));let Pt=Z.textures;if(at.length!==Pt.length||at[0]!==s.COLOR_ATTACHMENT0){for(let Mt=0,ee=Pt.length;Mt<ee;Mt++)at[Mt]=s.COLOR_ATTACHMENT0+Mt;at.length=Pt.length,ut=!0}}else at[0]!==s.BACK&&(at[0]=s.BACK,ut=!0);ut&&s.drawBuffers(at)}function _t(Z){return p!==Z?(s.useProgram(Z),p=Z,!0):!1}let Lt={[cs]:s.FUNC_ADD,[qd]:s.FUNC_SUBTRACT,[Yd]:s.FUNC_REVERSE_SUBTRACT};Lt[Zd]=s.MIN,Lt[$d]=s.MAX;let Zt={[jd]:s.ZERO,[Jd]:s.ONE,[Kd]:s.SRC_COLOR,[Uc]:s.SRC_ALPHA,[s0]:s.SRC_ALPHA_SATURATE,[n0]:s.DST_COLOR,[t0]:s.DST_ALPHA,[Qd]:s.ONE_MINUS_SRC_COLOR,[kc]:s.ONE_MINUS_SRC_ALPHA,[i0]:s.ONE_MINUS_DST_COLOR,[e0]:s.ONE_MINUS_DST_ALPHA,[r0]:s.CONSTANT_COLOR,[o0]:s.ONE_MINUS_CONSTANT_COLOR,[a0]:s.CONSTANT_ALPHA,[c0]:s.ONE_MINUS_CONSTANT_ALPHA};function q(Z,xt,at,ut,Pt,Mt,ee,Te,Pe,pe){if(Z===Hi){x===!0&&(lt(s.BLEND),x=!1);return}if(x===!1&&(j(s.BLEND),x=!0),Z!==Xd){if(Z!==m||pe!==S){if((f!==cs||_!==cs)&&(s.blendEquation(s.FUNC_ADD),f=cs,_=cs),pe)switch(Z){case Os:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case qo:s.blendFunc(s.ONE,s.ONE);break;case iu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case su:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case Os:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case qo:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case iu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case su:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}v=null,y=null,T=null,M=null,E.set(0,0,0),w=0,m=Z,S=pe}return}Pt=Pt||xt,Mt=Mt||at,ee=ee||ut,(xt!==f||Pt!==_)&&(s.blendEquationSeparate(Lt[xt],Lt[Pt]),f=xt,_=Pt),(at!==v||ut!==y||Mt!==T||ee!==M)&&(s.blendFuncSeparate(Zt[at],Zt[ut],Zt[Mt],Zt[ee]),v=at,y=ut,T=Mt,M=ee),(Te.equals(E)===!1||Pe!==w)&&(s.blendColor(Te.r,Te.g,Te.b,Pe),E.copy(Te),w=Pe),m=Z,S=!1}function he(Z,xt){Z.side===Ne?lt(s.CULL_FACE):j(s.CULL_FACE);let at=Z.side===hn;xt&&(at=!at),Ht(at),Z.blending===Os&&Z.transparent===!1?q(Hi):q(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),r.setMask(Z.colorWrite);let ut=Z.stencilWrite;a.setTest(ut),ut&&(a.setMask(Z.stencilWriteMask),a.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),a.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),de(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?j(s.SAMPLE_ALPHA_TO_COVERAGE):lt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(Z){b!==Z&&(Z?s.frontFace(s.CW):s.frontFace(s.CCW),b=Z)}function qt(Z){Z!==Gd?(j(s.CULL_FACE),Z!==C&&(Z===nu?s.cullFace(s.BACK):Z===Wd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):lt(s.CULL_FACE),C=Z}function Bt(Z){Z!==U&&(I&&s.lineWidth(Z),U=Z)}function de(Z,xt,at){Z?(j(s.POLYGON_OFFSET_FILL),(P!==xt||R!==at)&&(s.polygonOffset(xt,at),P=xt,R=at)):lt(s.POLYGON_OFFSET_FILL)}function Gt(Z){Z?j(s.SCISSOR_TEST):lt(s.SCISSOR_TEST)}function O(Z){Z===void 0&&(Z=s.TEXTURE0+k-1),F!==Z&&(s.activeTexture(Z),F=Z)}function D(Z,xt,at){at===void 0&&(F===null?at=s.TEXTURE0+k-1:at=F);let ut=W[at];ut===void 0&&(ut={type:void 0,texture:void 0},W[at]=ut),(ut.type!==Z||ut.texture!==xt)&&(F!==at&&(s.activeTexture(at),F=at),s.bindTexture(Z,xt||Y[Z]),ut.type=Z,ut.texture=xt)}function nt(){let Z=W[F];Z!==void 0&&Z.type!==void 0&&(s.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function ht(){try{s.compressedTexImage2D.apply(s,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ft(){try{s.compressedTexImage3D.apply(s,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ct(){try{s.texSubImage2D.apply(s,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ft(){try{s.texSubImage3D.apply(s,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function wt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ct(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ue(){try{s.texStorage2D.apply(s,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function vt(){try{s.texStorage3D.apply(s,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function It(){try{s.texImage2D.apply(s,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Yt(){try{s.texImage3D.apply(s,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function jt(Z){tt.equals(Z)===!1&&(s.scissor(Z.x,Z.y,Z.z,Z.w),tt.copy(Z))}function Dt(Z){B.equals(Z)===!1&&(s.viewport(Z.x,Z.y,Z.z,Z.w),B.copy(Z))}function ce(Z,xt){let at=c.get(xt);at===void 0&&(at=new WeakMap,c.set(xt,at));let ut=at.get(Z);ut===void 0&&(ut=s.getUniformBlockIndex(xt,Z.name),at.set(Z,ut))}function Kt(Z,xt){let ut=c.get(xt).get(Z);l.get(xt)!==ut&&(s.uniformBlockBinding(xt,ut,Z.__bindingPointIndex),l.set(xt,ut))}function Wt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},F=null,W={},u={},d=new WeakMap,g=[],p=null,x=!1,m=null,f=null,v=null,y=null,_=null,T=null,M=null,E=new kt(0,0,0),w=0,S=!1,b=null,C=null,U=null,P=null,R=null,tt.set(0,0,s.canvas.width,s.canvas.height),B.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:lt,bindFramebuffer:dt,drawBuffers:pt,useProgram:_t,setBlending:q,setMaterial:he,setFlipSided:Ht,setCullFace:qt,setLineWidth:Bt,setPolygonOffset:de,setScissorTest:Gt,activeTexture:O,bindTexture:D,unbindTexture:nt,compressedTexImage2D:ht,compressedTexImage3D:ft,texImage2D:It,texImage3D:Yt,updateUBOMapping:ce,uniformBlockBinding:Kt,texStorage2D:ue,texStorage3D:vt,texSubImage2D:ct,texSubImage3D:Ft,compressedTexSubImage2D:wt,compressedTexSubImage3D:Ct,scissor:jt,viewport:Dt,reset:Wt}}function tf(s,t,e,n){let i=gx(n);switch(e){case Ef:return s*t;case Tf:return s*t;case Af:return s*t*2;case dh:return s*t/i.components*i.byteLength;case ph:return s*t/i.components*i.byteLength;case Rf:return s*t*2/i.components*i.byteLength;case mh:return s*t*2/i.components*i.byteLength;case wf:return s*t*3/i.components*i.byteLength;case Zn:return s*t*4/i.components*i.byteLength;case gh:return s*t*4/i.components*i.byteLength;case Ho:case Vo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Go:case Wo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Zc:case jc:return Math.max(s,16)*Math.max(t,8)/4;case Yc:case $c:return Math.max(s,8)*Math.max(t,8)/2;case Jc:case Kc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Qc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case tl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case el:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case nl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case il:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case sl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case rl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ol:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case al:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case cl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ll:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case hl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ul:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case fl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case dl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Xo:case pl:case ml:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Cf:case gl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case xl:case vl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gx(s){switch(s){case Mi:case Mf:return{byteLength:1,components:1};case Nr:case bf:case ms:return{byteLength:2,components:1};case uh:case fh:return{byteLength:2,components:4};case us:case hh:case ri:return{byteLength:4,components:1};case Sf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function xx(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Rt,h=new WeakMap,u,d=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(O,D){return g?new OffscreenCanvas(O,D):$o("canvas")}function x(O,D,nt){let ht=1,ft=Gt(O);if((ft.width>nt||ft.height>nt)&&(ht=nt/Math.max(ft.width,ft.height)),ht<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let ct=Math.floor(ht*ft.width),Ft=Math.floor(ht*ft.height);u===void 0&&(u=p(ct,Ft));let wt=D?p(ct,Ft):u;return wt.width=ct,wt.height=Ft,wt.getContext("2d").drawImage(O,0,0,ct,Ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+ct+"x"+Ft+")."),wt}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),O;return O}function m(O){return O.generateMipmaps}function f(O){s.generateMipmap(O)}function v(O){return O.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?s.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(O,D,nt,ht,ft=!1){if(O!==null){if(s[O]!==void 0)return s[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let ct=D;if(D===s.RED&&(nt===s.FLOAT&&(ct=s.R32F),nt===s.HALF_FLOAT&&(ct=s.R16F),nt===s.UNSIGNED_BYTE&&(ct=s.R8)),D===s.RED_INTEGER&&(nt===s.UNSIGNED_BYTE&&(ct=s.R8UI),nt===s.UNSIGNED_SHORT&&(ct=s.R16UI),nt===s.UNSIGNED_INT&&(ct=s.R32UI),nt===s.BYTE&&(ct=s.R8I),nt===s.SHORT&&(ct=s.R16I),nt===s.INT&&(ct=s.R32I)),D===s.RG&&(nt===s.FLOAT&&(ct=s.RG32F),nt===s.HALF_FLOAT&&(ct=s.RG16F),nt===s.UNSIGNED_BYTE&&(ct=s.RG8)),D===s.RG_INTEGER&&(nt===s.UNSIGNED_BYTE&&(ct=s.RG8UI),nt===s.UNSIGNED_SHORT&&(ct=s.RG16UI),nt===s.UNSIGNED_INT&&(ct=s.RG32UI),nt===s.BYTE&&(ct=s.RG8I),nt===s.SHORT&&(ct=s.RG16I),nt===s.INT&&(ct=s.RG32I)),D===s.RGB_INTEGER&&(nt===s.UNSIGNED_BYTE&&(ct=s.RGB8UI),nt===s.UNSIGNED_SHORT&&(ct=s.RGB16UI),nt===s.UNSIGNED_INT&&(ct=s.RGB32UI),nt===s.BYTE&&(ct=s.RGB8I),nt===s.SHORT&&(ct=s.RGB16I),nt===s.INT&&(ct=s.RGB32I)),D===s.RGBA_INTEGER&&(nt===s.UNSIGNED_BYTE&&(ct=s.RGBA8UI),nt===s.UNSIGNED_SHORT&&(ct=s.RGBA16UI),nt===s.UNSIGNED_INT&&(ct=s.RGBA32UI),nt===s.BYTE&&(ct=s.RGBA8I),nt===s.SHORT&&(ct=s.RGBA16I),nt===s.INT&&(ct=s.RGBA32I)),D===s.RGB&&nt===s.UNSIGNED_INT_5_9_9_9_REV&&(ct=s.RGB9_E5),D===s.RGBA){let Ft=ft?ya:me.getTransfer(ht);nt===s.FLOAT&&(ct=s.RGBA32F),nt===s.HALF_FLOAT&&(ct=s.RGBA16F),nt===s.UNSIGNED_BYTE&&(ct=Ft===_e?s.SRGB8_ALPHA8:s.RGBA8),nt===s.UNSIGNED_SHORT_4_4_4_4&&(ct=s.RGBA4),nt===s.UNSIGNED_SHORT_5_5_5_1&&(ct=s.RGB5_A1)}return(ct===s.R16F||ct===s.R32F||ct===s.RG16F||ct===s.RG32F||ct===s.RGBA16F||ct===s.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function _(O,D){let nt;return O?D===null||D===us||D===qs?nt=s.DEPTH24_STENCIL8:D===ri?nt=s.DEPTH32F_STENCIL8:D===Nr&&(nt=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===us||D===qs?nt=s.DEPTH_COMPONENT24:D===ri?nt=s.DEPTH_COMPONENT32F:D===Nr&&(nt=s.DEPTH_COMPONENT16),nt}function T(O,D){return m(O)===!0||O.isFramebufferTexture&&O.minFilter!==In&&O.minFilter!==si?Math.log2(Math.max(D.width,D.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?D.mipmaps.length:1}function M(O){let D=O.target;D.removeEventListener("dispose",M),w(D),D.isVideoTexture&&h.delete(D)}function E(O){let D=O.target;D.removeEventListener("dispose",E),b(D)}function w(O){let D=n.get(O);if(D.__webglInit===void 0)return;let nt=O.source,ht=d.get(nt);if(ht){let ft=ht[D.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&S(O),Object.keys(ht).length===0&&d.delete(nt)}n.remove(O)}function S(O){let D=n.get(O);s.deleteTexture(D.__webglTexture);let nt=O.source,ht=d.get(nt);delete ht[D.__cacheKey],o.memory.textures--}function b(O){let D=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(D.__webglFramebuffer[ht]))for(let ft=0;ft<D.__webglFramebuffer[ht].length;ft++)s.deleteFramebuffer(D.__webglFramebuffer[ht][ft]);else s.deleteFramebuffer(D.__webglFramebuffer[ht]);D.__webglDepthbuffer&&s.deleteRenderbuffer(D.__webglDepthbuffer[ht])}else{if(Array.isArray(D.__webglFramebuffer))for(let ht=0;ht<D.__webglFramebuffer.length;ht++)s.deleteFramebuffer(D.__webglFramebuffer[ht]);else s.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&s.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&s.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let ht=0;ht<D.__webglColorRenderbuffer.length;ht++)D.__webglColorRenderbuffer[ht]&&s.deleteRenderbuffer(D.__webglColorRenderbuffer[ht]);D.__webglDepthRenderbuffer&&s.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let nt=O.textures;for(let ht=0,ft=nt.length;ht<ft;ht++){let ct=n.get(nt[ht]);ct.__webglTexture&&(s.deleteTexture(ct.__webglTexture),o.memory.textures--),n.remove(nt[ht])}n.remove(O)}let C=0;function U(){C=0}function P(){let O=C;return O>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+i.maxTextures),C+=1,O}function R(O){let D=[];return D.push(O.wrapS),D.push(O.wrapT),D.push(O.wrapR||0),D.push(O.magFilter),D.push(O.minFilter),D.push(O.anisotropy),D.push(O.internalFormat),D.push(O.format),D.push(O.type),D.push(O.generateMipmaps),D.push(O.premultiplyAlpha),D.push(O.flipY),D.push(O.unpackAlignment),D.push(O.colorSpace),D.join()}function k(O,D){let nt=n.get(O);if(O.isVideoTexture&&Bt(O),O.isRenderTargetTexture===!1&&O.version>0&&nt.__version!==O.version){let ht=O.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(nt,O,D);return}}e.bindTexture(s.TEXTURE_2D,nt.__webglTexture,s.TEXTURE0+D)}function I(O,D){let nt=n.get(O);if(O.version>0&&nt.__version!==O.version){B(nt,O,D);return}e.bindTexture(s.TEXTURE_2D_ARRAY,nt.__webglTexture,s.TEXTURE0+D)}function L(O,D){let nt=n.get(O);if(O.version>0&&nt.__version!==O.version){B(nt,O,D);return}e.bindTexture(s.TEXTURE_3D,nt.__webglTexture,s.TEXTURE0+D)}function A(O,D){let nt=n.get(O);if(O.version>0&&nt.__version!==O.version){Q(nt,O,D);return}e.bindTexture(s.TEXTURE_CUBE_MAP,nt.__webglTexture,s.TEXTURE0+D)}let F={[$n]:s.REPEAT,[xi]:s.CLAMP_TO_EDGE,[qc]:s.MIRRORED_REPEAT},W={[In]:s.NEAREST,[x0]:s.NEAREST_MIPMAP_NEAREST,[ho]:s.NEAREST_MIPMAP_LINEAR,[si]:s.LINEAR,[tc]:s.LINEAR_MIPMAP_NEAREST,[vi]:s.LINEAR_MIPMAP_LINEAR},X={[_0]:s.NEVER,[T0]:s.ALWAYS,[M0]:s.LESS,[Pf]:s.LEQUAL,[b0]:s.EQUAL,[w0]:s.GEQUAL,[S0]:s.GREATER,[E0]:s.NOTEQUAL};function K(O,D){if(D.type===ri&&t.has("OES_texture_float_linear")===!1&&(D.magFilter===si||D.magFilter===tc||D.magFilter===ho||D.magFilter===vi||D.minFilter===si||D.minFilter===tc||D.minFilter===ho||D.minFilter===vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(O,s.TEXTURE_WRAP_S,F[D.wrapS]),s.texParameteri(O,s.TEXTURE_WRAP_T,F[D.wrapT]),(O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY)&&s.texParameteri(O,s.TEXTURE_WRAP_R,F[D.wrapR]),s.texParameteri(O,s.TEXTURE_MAG_FILTER,W[D.magFilter]),s.texParameteri(O,s.TEXTURE_MIN_FILTER,W[D.minFilter]),D.compareFunction&&(s.texParameteri(O,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(O,s.TEXTURE_COMPARE_FUNC,X[D.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===In||D.minFilter!==ho&&D.minFilter!==vi||D.type===ri&&t.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||n.get(D).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(O,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,i.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy}}}function tt(O,D){let nt=!1;O.__webglInit===void 0&&(O.__webglInit=!0,D.addEventListener("dispose",M));let ht=D.source,ft=d.get(ht);ft===void 0&&(ft={},d.set(ht,ft));let ct=R(D);if(ct!==O.__cacheKey){ft[ct]===void 0&&(ft[ct]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,nt=!0),ft[ct].usedTimes++;let Ft=ft[O.__cacheKey];Ft!==void 0&&(ft[O.__cacheKey].usedTimes--,Ft.usedTimes===0&&S(D)),O.__cacheKey=ct,O.__webglTexture=ft[ct].texture}return nt}function B(O,D,nt){let ht=s.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(ht=s.TEXTURE_2D_ARRAY),D.isData3DTexture&&(ht=s.TEXTURE_3D);let ft=tt(O,D),ct=D.source;e.bindTexture(ht,O.__webglTexture,s.TEXTURE0+nt);let Ft=n.get(ct);if(ct.version!==Ft.__version||ft===!0){e.activeTexture(s.TEXTURE0+nt);let wt=me.getPrimaries(me.workingColorSpace),Ct=D.colorSpace===Bi?null:me.getPrimaries(D.colorSpace),ue=D.colorSpace===Bi||wt===Ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,D.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,D.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let vt=x(D.image,!1,i.maxTextureSize);vt=de(D,vt);let It=r.convert(D.format,D.colorSpace),Yt=r.convert(D.type),jt=y(D.internalFormat,It,Yt,D.colorSpace,D.isVideoTexture);K(ht,D);let Dt,ce=D.mipmaps,Kt=D.isVideoTexture!==!0,Wt=Ft.__version===void 0||ft===!0,Z=ct.dataReady,xt=T(D,vt);if(D.isDepthTexture)jt=_(D.format===Ys,D.type),Wt&&(Kt?e.texStorage2D(s.TEXTURE_2D,1,jt,vt.width,vt.height):e.texImage2D(s.TEXTURE_2D,0,jt,vt.width,vt.height,0,It,Yt,null));else if(D.isDataTexture)if(ce.length>0){Kt&&Wt&&e.texStorage2D(s.TEXTURE_2D,xt,jt,ce[0].width,ce[0].height);for(let at=0,ut=ce.length;at<ut;at++)Dt=ce[at],Kt?Z&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,Dt.width,Dt.height,It,Yt,Dt.data):e.texImage2D(s.TEXTURE_2D,at,jt,Dt.width,Dt.height,0,It,Yt,Dt.data);D.generateMipmaps=!1}else Kt?(Wt&&e.texStorage2D(s.TEXTURE_2D,xt,jt,vt.width,vt.height),Z&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,vt.width,vt.height,It,Yt,vt.data)):e.texImage2D(s.TEXTURE_2D,0,jt,vt.width,vt.height,0,It,Yt,vt.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){Kt&&Wt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,xt,jt,ce[0].width,ce[0].height,vt.depth);for(let at=0,ut=ce.length;at<ut;at++)if(Dt=ce[at],D.format!==Zn)if(It!==null)if(Kt){if(Z)if(D.layerUpdates.size>0){let Pt=tf(Dt.width,Dt.height,D.format,D.type);for(let Mt of D.layerUpdates){let ee=Dt.data.subarray(Mt*Pt/Dt.data.BYTES_PER_ELEMENT,(Mt+1)*Pt/Dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,Mt,Dt.width,Dt.height,1,It,ee)}D.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,Dt.width,Dt.height,vt.depth,It,Dt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,at,jt,Dt.width,Dt.height,vt.depth,0,Dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Kt?Z&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,Dt.width,Dt.height,vt.depth,It,Yt,Dt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,at,jt,Dt.width,Dt.height,vt.depth,0,It,Yt,Dt.data)}else{Kt&&Wt&&e.texStorage2D(s.TEXTURE_2D,xt,jt,ce[0].width,ce[0].height);for(let at=0,ut=ce.length;at<ut;at++)Dt=ce[at],D.format!==Zn?It!==null?Kt?Z&&e.compressedTexSubImage2D(s.TEXTURE_2D,at,0,0,Dt.width,Dt.height,It,Dt.data):e.compressedTexImage2D(s.TEXTURE_2D,at,jt,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?Z&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,Dt.width,Dt.height,It,Yt,Dt.data):e.texImage2D(s.TEXTURE_2D,at,jt,Dt.width,Dt.height,0,It,Yt,Dt.data)}else if(D.isDataArrayTexture)if(Kt){if(Wt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,xt,jt,vt.width,vt.height,vt.depth),Z)if(D.layerUpdates.size>0){let at=tf(vt.width,vt.height,D.format,D.type);for(let ut of D.layerUpdates){let Pt=vt.data.subarray(ut*at/vt.data.BYTES_PER_ELEMENT,(ut+1)*at/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ut,vt.width,vt.height,1,It,Yt,Pt)}D.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,It,Yt,vt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,jt,vt.width,vt.height,vt.depth,0,It,Yt,vt.data);else if(D.isData3DTexture)Kt?(Wt&&e.texStorage3D(s.TEXTURE_3D,xt,jt,vt.width,vt.height,vt.depth),Z&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,It,Yt,vt.data)):e.texImage3D(s.TEXTURE_3D,0,jt,vt.width,vt.height,vt.depth,0,It,Yt,vt.data);else if(D.isFramebufferTexture){if(Wt)if(Kt)e.texStorage2D(s.TEXTURE_2D,xt,jt,vt.width,vt.height);else{let at=vt.width,ut=vt.height;for(let Pt=0;Pt<xt;Pt++)e.texImage2D(s.TEXTURE_2D,Pt,jt,at,ut,0,It,Yt,null),at>>=1,ut>>=1}}else if(ce.length>0){if(Kt&&Wt){let at=Gt(ce[0]);e.texStorage2D(s.TEXTURE_2D,xt,jt,at.width,at.height)}for(let at=0,ut=ce.length;at<ut;at++)Dt=ce[at],Kt?Z&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,It,Yt,Dt):e.texImage2D(s.TEXTURE_2D,at,jt,It,Yt,Dt);D.generateMipmaps=!1}else if(Kt){if(Wt){let at=Gt(vt);e.texStorage2D(s.TEXTURE_2D,xt,jt,at.width,at.height)}Z&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,It,Yt,vt)}else e.texImage2D(s.TEXTURE_2D,0,jt,It,Yt,vt);m(D)&&f(ht),Ft.__version=ct.version,D.onUpdate&&D.onUpdate(D)}O.__version=D.version}function Q(O,D,nt){if(D.image.length!==6)return;let ht=tt(O,D),ft=D.source;e.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+nt);let ct=n.get(ft);if(ft.version!==ct.__version||ht===!0){e.activeTexture(s.TEXTURE0+nt);let Ft=me.getPrimaries(me.workingColorSpace),wt=D.colorSpace===Bi?null:me.getPrimaries(D.colorSpace),Ct=D.colorSpace===Bi||Ft===wt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,D.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,D.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let ue=D.isCompressedTexture||D.image[0].isCompressedTexture,vt=D.image[0]&&D.image[0].isDataTexture,It=[];for(let ut=0;ut<6;ut++)!ue&&!vt?It[ut]=x(D.image[ut],!0,i.maxCubemapSize):It[ut]=vt?D.image[ut].image:D.image[ut],It[ut]=de(D,It[ut]);let Yt=It[0],jt=r.convert(D.format,D.colorSpace),Dt=r.convert(D.type),ce=y(D.internalFormat,jt,Dt,D.colorSpace),Kt=D.isVideoTexture!==!0,Wt=ct.__version===void 0||ht===!0,Z=ft.dataReady,xt=T(D,Yt);K(s.TEXTURE_CUBE_MAP,D);let at;if(ue){Kt&&Wt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,xt,ce,Yt.width,Yt.height);for(let ut=0;ut<6;ut++){at=It[ut].mipmaps;for(let Pt=0;Pt<at.length;Pt++){let Mt=at[Pt];D.format!==Zn?jt!==null?Kt?Z&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Pt,0,0,Mt.width,Mt.height,jt,Mt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Pt,ce,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?Z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Pt,0,0,Mt.width,Mt.height,jt,Dt,Mt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Pt,ce,Mt.width,Mt.height,0,jt,Dt,Mt.data)}}}else{if(at=D.mipmaps,Kt&&Wt){at.length>0&&xt++;let ut=Gt(It[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,xt,ce,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(vt){Kt?Z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,It[ut].width,It[ut].height,jt,Dt,It[ut].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ce,It[ut].width,It[ut].height,0,jt,Dt,It[ut].data);for(let Pt=0;Pt<at.length;Pt++){let ee=at[Pt].image[ut].image;Kt?Z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Pt+1,0,0,ee.width,ee.height,jt,Dt,ee.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Pt+1,ce,ee.width,ee.height,0,jt,Dt,ee.data)}}else{Kt?Z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,jt,Dt,It[ut]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ce,jt,Dt,It[ut]);for(let Pt=0;Pt<at.length;Pt++){let Mt=at[Pt];Kt?Z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Pt+1,0,0,jt,Dt,Mt.image[ut]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Pt+1,ce,jt,Dt,Mt.image[ut])}}}m(D)&&f(s.TEXTURE_CUBE_MAP),ct.__version=ft.version,D.onUpdate&&D.onUpdate(D)}O.__version=D.version}function Y(O,D,nt,ht,ft,ct){let Ft=r.convert(nt.format,nt.colorSpace),wt=r.convert(nt.type),Ct=y(nt.internalFormat,Ft,wt,nt.colorSpace),ue=n.get(D),vt=n.get(nt);if(vt.__renderTarget=D,!ue.__hasExternalTextures){let It=Math.max(1,D.width>>ct),Yt=Math.max(1,D.height>>ct);ft===s.TEXTURE_3D||ft===s.TEXTURE_2D_ARRAY?e.texImage3D(ft,ct,Ct,It,Yt,D.depth,0,Ft,wt,null):e.texImage2D(ft,ct,Ct,It,Yt,0,Ft,wt,null)}e.bindFramebuffer(s.FRAMEBUFFER,O),qt(D)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,ft,vt.__webglTexture,0,Ht(D)):(ft===s.TEXTURE_2D||ft>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ht,ft,vt.__webglTexture,ct),e.bindFramebuffer(s.FRAMEBUFFER,null)}function j(O,D,nt){if(s.bindRenderbuffer(s.RENDERBUFFER,O),D.depthBuffer){let ht=D.depthTexture,ft=ht&&ht.isDepthTexture?ht.type:null,ct=_(D.stencilBuffer,ft),Ft=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=Ht(D);qt(D)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,wt,ct,D.width,D.height):nt?s.renderbufferStorageMultisample(s.RENDERBUFFER,wt,ct,D.width,D.height):s.renderbufferStorage(s.RENDERBUFFER,ct,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ft,s.RENDERBUFFER,O)}else{let ht=D.textures;for(let ft=0;ft<ht.length;ft++){let ct=ht[ft],Ft=r.convert(ct.format,ct.colorSpace),wt=r.convert(ct.type),Ct=y(ct.internalFormat,Ft,wt,ct.colorSpace),ue=Ht(D);nt&&qt(D)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ue,Ct,D.width,D.height):qt(D)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ue,Ct,D.width,D.height):s.renderbufferStorage(s.RENDERBUFFER,Ct,D.width,D.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function lt(O,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,O),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ht=n.get(D.depthTexture);ht.__renderTarget=D,(!ht.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),k(D.depthTexture,0);let ft=ht.__webglTexture,ct=Ht(D);if(D.depthTexture.format===Bs)qt(D)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ft,0,ct):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ft,0);else if(D.depthTexture.format===Ys)qt(D)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ft,0,ct):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function dt(O){let D=n.get(O),nt=O.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==O.depthTexture){let ht=O.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),ht){let ft=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,ht.removeEventListener("dispose",ft)};ht.addEventListener("dispose",ft),D.__depthDisposeCallback=ft}D.__boundDepthTexture=ht}if(O.depthTexture&&!D.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");lt(D.__webglFramebuffer,O)}else if(nt){D.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(s.FRAMEBUFFER,D.__webglFramebuffer[ht]),D.__webglDepthbuffer[ht]===void 0)D.__webglDepthbuffer[ht]=s.createRenderbuffer(),j(D.__webglDepthbuffer[ht],O,!1);else{let ft=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=D.__webglDepthbuffer[ht];s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,ft,s.RENDERBUFFER,ct)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=s.createRenderbuffer(),j(D.__webglDepthbuffer,O,!1);else{let ht=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=D.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ft),s.framebufferRenderbuffer(s.FRAMEBUFFER,ht,s.RENDERBUFFER,ft)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function pt(O,D,nt){let ht=n.get(O);D!==void 0&&Y(ht.__webglFramebuffer,O,O.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),nt!==void 0&&dt(O)}function _t(O){let D=O.texture,nt=n.get(O),ht=n.get(D);O.addEventListener("dispose",E);let ft=O.textures,ct=O.isWebGLCubeRenderTarget===!0,Ft=ft.length>1;if(Ft||(ht.__webglTexture===void 0&&(ht.__webglTexture=s.createTexture()),ht.__version=D.version,o.memory.textures++),ct){nt.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(D.mipmaps&&D.mipmaps.length>0){nt.__webglFramebuffer[wt]=[];for(let Ct=0;Ct<D.mipmaps.length;Ct++)nt.__webglFramebuffer[wt][Ct]=s.createFramebuffer()}else nt.__webglFramebuffer[wt]=s.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){nt.__webglFramebuffer=[];for(let wt=0;wt<D.mipmaps.length;wt++)nt.__webglFramebuffer[wt]=s.createFramebuffer()}else nt.__webglFramebuffer=s.createFramebuffer();if(Ft)for(let wt=0,Ct=ft.length;wt<Ct;wt++){let ue=n.get(ft[wt]);ue.__webglTexture===void 0&&(ue.__webglTexture=s.createTexture(),o.memory.textures++)}if(O.samples>0&&qt(O)===!1){nt.__webglMultisampledFramebuffer=s.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let wt=0;wt<ft.length;wt++){let Ct=ft[wt];nt.__webglColorRenderbuffer[wt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,nt.__webglColorRenderbuffer[wt]);let ue=r.convert(Ct.format,Ct.colorSpace),vt=r.convert(Ct.type),It=y(Ct.internalFormat,ue,vt,Ct.colorSpace,O.isXRRenderTarget===!0),Yt=Ht(O);s.renderbufferStorageMultisample(s.RENDERBUFFER,Yt,It,O.width,O.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,nt.__webglColorRenderbuffer[wt])}s.bindRenderbuffer(s.RENDERBUFFER,null),O.depthBuffer&&(nt.__webglDepthRenderbuffer=s.createRenderbuffer(),j(nt.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ct){e.bindTexture(s.TEXTURE_CUBE_MAP,ht.__webglTexture),K(s.TEXTURE_CUBE_MAP,D);for(let wt=0;wt<6;wt++)if(D.mipmaps&&D.mipmaps.length>0)for(let Ct=0;Ct<D.mipmaps.length;Ct++)Y(nt.__webglFramebuffer[wt][Ct],O,D,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ct);else Y(nt.__webglFramebuffer[wt],O,D,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);m(D)&&f(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ft){for(let wt=0,Ct=ft.length;wt<Ct;wt++){let ue=ft[wt],vt=n.get(ue);e.bindTexture(s.TEXTURE_2D,vt.__webglTexture),K(s.TEXTURE_2D,ue),Y(nt.__webglFramebuffer,O,ue,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,0),m(ue)&&f(s.TEXTURE_2D)}e.unbindTexture()}else{let wt=s.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(wt=O.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(wt,ht.__webglTexture),K(wt,D),D.mipmaps&&D.mipmaps.length>0)for(let Ct=0;Ct<D.mipmaps.length;Ct++)Y(nt.__webglFramebuffer[Ct],O,D,s.COLOR_ATTACHMENT0,wt,Ct);else Y(nt.__webglFramebuffer,O,D,s.COLOR_ATTACHMENT0,wt,0);m(D)&&f(wt),e.unbindTexture()}O.depthBuffer&&dt(O)}function Lt(O){let D=O.textures;for(let nt=0,ht=D.length;nt<ht;nt++){let ft=D[nt];if(m(ft)){let ct=v(O),Ft=n.get(ft).__webglTexture;e.bindTexture(ct,Ft),f(ct),e.unbindTexture()}}}let Zt=[],q=[];function he(O){if(O.samples>0){if(qt(O)===!1){let D=O.textures,nt=O.width,ht=O.height,ft=s.COLOR_BUFFER_BIT,ct=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ft=n.get(O),wt=D.length>1;if(wt)for(let Ct=0;Ct<D.length;Ct++)e.bindFramebuffer(s.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Ft.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Ct=0;Ct<D.length;Ct++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(ft|=s.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(ft|=s.STENCIL_BUFFER_BIT)),wt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ft.__webglColorRenderbuffer[Ct]);let ue=n.get(D[Ct]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ue,0)}s.blitFramebuffer(0,0,nt,ht,0,0,nt,ht,ft,s.NEAREST),l===!0&&(Zt.length=0,q.length=0,Zt.push(s.COLOR_ATTACHMENT0+Ct),O.depthBuffer&&O.resolveDepthBuffer===!1&&(Zt.push(ct),q.push(ct),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,q)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Zt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),wt)for(let Ct=0;Ct<D.length;Ct++){e.bindFramebuffer(s.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.RENDERBUFFER,Ft.__webglColorRenderbuffer[Ct]);let ue=n.get(D[Ct]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Ft.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.TEXTURE_2D,ue,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&l){let D=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[D])}}}function Ht(O){return Math.min(i.maxSamples,O.samples)}function qt(O){let D=n.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function Bt(O){let D=o.render.frame;h.get(O)!==D&&(h.set(O,D),O.update())}function de(O,D){let nt=O.colorSpace,ht=O.format,ft=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||nt!==nr&&nt!==Bi&&(me.getTransfer(nt)===_e?(ht!==Zn||ft!==Mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),D}function Gt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=U,this.setTexture2D=k,this.setTexture2DArray=I,this.setTexture3D=L,this.setTextureCube=A,this.rebindTextures=pt,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=Lt,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=qt}function vx(s,t){function e(n,i=Bi){let r,o=me.getTransfer(i);if(n===Mi)return s.UNSIGNED_BYTE;if(n===uh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===fh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Sf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Mf)return s.BYTE;if(n===bf)return s.SHORT;if(n===Nr)return s.UNSIGNED_SHORT;if(n===hh)return s.INT;if(n===us)return s.UNSIGNED_INT;if(n===ri)return s.FLOAT;if(n===ms)return s.HALF_FLOAT;if(n===Ef)return s.ALPHA;if(n===wf)return s.RGB;if(n===Zn)return s.RGBA;if(n===Tf)return s.LUMINANCE;if(n===Af)return s.LUMINANCE_ALPHA;if(n===Bs)return s.DEPTH_COMPONENT;if(n===Ys)return s.DEPTH_STENCIL;if(n===dh)return s.RED;if(n===ph)return s.RED_INTEGER;if(n===Rf)return s.RG;if(n===mh)return s.RG_INTEGER;if(n===gh)return s.RGBA_INTEGER;if(n===Ho||n===Vo||n===Go||n===Wo)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yc||n===Zc||n===$c||n===jc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$c)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jc||n===Kc||n===Qc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Jc||n===Kc)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Qc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===cl||n===ll||n===hl||n===ul||n===fl||n===dl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===tl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===el)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===il)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ol)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===al)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ll)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ul)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xo||n===pl||n===ml)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Xo)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cf||n===gl||n===xl||n===vl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Dl=class extends gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Le=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}},yx={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),g=.02,p=.005;c.inputState.pinching&&d>g+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=g-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(yx)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},_x=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mx=`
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

}`,zl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new wn,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Nn({vertexShader:_x,fragmentShader:Mx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ul=class extends Wi{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,g=null,p=null,x=new zl,m=e.getContextAttributes(),f=null,v=null,y=[],_=[],T=new Rt,M=null,E=new gn;E.viewport=new we;let w=new gn;w.viewport=new we;let S=[E,w],b=new Dl,C=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let Q=y[B];return Q===void 0&&(Q=new zr,y[B]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(B){let Q=y[B];return Q===void 0&&(Q=new zr,y[B]=Q),Q.getGripSpace()},this.getHand=function(B){let Q=y[B];return Q===void 0&&(Q=new zr,y[B]=Q),Q.getHandSpace()};function P(B){let Q=_.indexOf(B.inputSource);if(Q===-1)return;let Y=y[Q];Y!==void 0&&(Y.update(B.inputSource,B.frame,c||o),Y.dispatchEvent({type:B.type,data:B.inputSource}))}function R(){i.removeEventListener("select",P),i.removeEventListener("selectstart",P),i.removeEventListener("selectend",P),i.removeEventListener("squeeze",P),i.removeEventListener("squeezestart",P),i.removeEventListener("squeezeend",P),i.removeEventListener("end",R),i.removeEventListener("inputsourceschange",k);for(let B=0;B<y.length;B++){let Q=_[B];Q!==null&&(_[B]=null,y[B].disconnect(Q))}C=null,U=null,x.reset(),t.setRenderTarget(f),g=null,d=null,u=null,i=null,v=null,tt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(B){if(i=B,i!==null){if(f=t.getRenderTarget(),i.addEventListener("select",P),i.addEventListener("selectstart",P),i.addEventListener("selectend",P),i.addEventListener("squeeze",P),i.addEventListener("squeezestart",P),i.addEventListener("squeezeend",P),i.addEventListener("end",R),i.addEventListener("inputsourceschange",k),m.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(T),i.renderState.layers===void 0){let Q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(i,e,Q),i.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),v=new jn(g.framebufferWidth,g.framebufferHeight,{format:Zn,type:Mi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let Q=null,Y=null,j=null;m.depth&&(j=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=m.stencil?Ys:Bs,Y=m.stencil?qs:us);let lt={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(lt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new jn(d.textureWidth,d.textureHeight,{format:Zn,type:Mi,depthTexture:new na(d.textureWidth,d.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),tt.setContext(i),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function k(B){for(let Q=0;Q<B.removed.length;Q++){let Y=B.removed[Q],j=_.indexOf(Y);j>=0&&(_[j]=null,y[j].disconnect(Y))}for(let Q=0;Q<B.added.length;Q++){let Y=B.added[Q],j=_.indexOf(Y);if(j===-1){for(let dt=0;dt<y.length;dt++)if(dt>=_.length){_.push(Y),j=dt;break}else if(_[dt]===null){_[dt]=Y,j=dt;break}if(j===-1)break}let lt=y[j];lt&&lt.connect(Y)}}let I=new V,L=new V;function A(B,Q,Y){I.setFromMatrixPosition(Q.matrixWorld),L.setFromMatrixPosition(Y.matrixWorld);let j=I.distanceTo(L),lt=Q.projectionMatrix.elements,dt=Y.projectionMatrix.elements,pt=lt[14]/(lt[10]-1),_t=lt[14]/(lt[10]+1),Lt=(lt[9]+1)/lt[5],Zt=(lt[9]-1)/lt[5],q=(lt[8]-1)/lt[0],he=(dt[8]+1)/dt[0],Ht=pt*q,qt=pt*he,Bt=j/(-q+he),de=Bt*-q;if(Q.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(de),B.translateZ(Bt),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),lt[10]===-1)B.projectionMatrix.copy(Q.projectionMatrix),B.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Gt=pt+Bt,O=_t+Bt,D=Ht-de,nt=qt+(j-de),ht=Lt*_t/O*Gt,ft=Zt*_t/O*Gt;B.projectionMatrix.makePerspective(D,nt,ht,ft,Gt,O),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function F(B,Q){Q===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(Q.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(i===null)return;let Q=B.near,Y=B.far;x.texture!==null&&(x.depthNear>0&&(Q=x.depthNear),x.depthFar>0&&(Y=x.depthFar)),b.near=w.near=E.near=Q,b.far=w.far=E.far=Y,(C!==b.near||U!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),C=b.near,U=b.far),E.layers.mask=B.layers.mask|2,w.layers.mask=B.layers.mask|4,b.layers.mask=E.layers.mask|w.layers.mask;let j=B.parent,lt=b.cameras;F(b,j);for(let dt=0;dt<lt.length;dt++)F(lt[dt],j);lt.length===2?A(b,E,w):b.projectionMatrix.copy(E.projectionMatrix),W(B,b,j)};function W(B,Q,Y){Y===null?B.matrix.copy(Q.matrixWorld):(B.matrix.copy(Y.matrixWorld),B.matrix.invert(),B.matrix.multiply(Q.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(Q.projectionMatrix),B.projectionMatrixInverse.copy(Q.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=_l*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&g===null))return l},this.setFoveation=function(B){l=B,d!==null&&(d.fixedFoveation=B),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=B)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let X=null;function K(B,Q){if(h=Q.getViewerPose(c||o),p=Q,h!==null){let Y=h.views;g!==null&&(t.setRenderTargetFramebuffer(v,g.framebuffer),t.setRenderTarget(v));let j=!1;Y.length!==b.cameras.length&&(b.cameras.length=0,j=!0);for(let dt=0;dt<Y.length;dt++){let pt=Y[dt],_t=null;if(g!==null)_t=g.getViewport(pt);else{let Zt=u.getViewSubImage(d,pt);_t=Zt.viewport,dt===0&&(t.setRenderTargetTextures(v,Zt.colorTexture,d.ignoreDepthValues?void 0:Zt.depthStencilTexture),t.setRenderTarget(v))}let Lt=S[dt];Lt===void 0&&(Lt=new gn,Lt.layers.enable(dt),Lt.viewport=new we,S[dt]=Lt),Lt.matrix.fromArray(pt.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(pt.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(_t.x,_t.y,_t.width,_t.height),dt===0&&(b.matrix.copy(Lt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),j===!0&&b.cameras.push(Lt)}let lt=i.enabledFeatures;if(lt&&lt.includes("depth-sensing")){let dt=u.getDepthInformation(Y[0]);dt&&dt.isValid&&dt.texture&&x.init(t,dt,i.renderState)}}for(let Y=0;Y<y.length;Y++){let j=_[Y],lt=y[Y];j!==null&&lt!==void 0&&lt.update(j,Q,c||o)}X&&X(B,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),p=null}let tt=new Uf;tt.setAnimationLoop(K),this.setAnimationLoop=function(B){X=B},this.dispose=function(){}}},os=new $e,bx=new te;function Sx(s,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,zf(s)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,v,y,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&g(m,f,_)):f.isMeshMatcapMaterial?(r(m,f),p(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,v,y):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===hn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===hn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let v=t.get(f),y=v.envMap,_=v.envMapRotation;y&&(m.envMap.value=y,os.copy(_),os.x*=-1,os.y*=-1,os.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),m.envMapRotation.value.setFromMatrix4(bx.makeRotationFromEuler(os)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,v,y){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*v,m.scale.value=y*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function g(m,f,v){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===hn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let v=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Ex(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function c(v,y){let _=i[v.id];_===void 0&&(p(v),_=h(v),i[v.id]=_,v.addEventListener("dispose",m));let T=y.program;n.updateUBOMapping(v,T);let M=t.render.frame;r[v.id]!==M&&(d(v),r[v.id]=M)}function h(v){let y=u();v.__bindingPointIndex=y;let _=s.createBuffer(),T=v.__size,M=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,T,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let y=i[v.id],_=v.uniforms,T=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let M=0,E=_.length;M<E;M++){let w=Array.isArray(_[M])?_[M]:[_[M]];for(let S=0,b=w.length;S<b;S++){let C=w[S];if(g(C,M,S,T)===!0){let U=C.__offset,P=Array.isArray(C.value)?C.value:[C.value],R=0;for(let k=0;k<P.length;k++){let I=P[k],L=x(I);typeof I=="number"||typeof I=="boolean"?(C.__data[0]=I,s.bufferSubData(s.UNIFORM_BUFFER,U+R,C.__data)):I.isMatrix3?(C.__data[0]=I.elements[0],C.__data[1]=I.elements[1],C.__data[2]=I.elements[2],C.__data[3]=0,C.__data[4]=I.elements[3],C.__data[5]=I.elements[4],C.__data[6]=I.elements[5],C.__data[7]=0,C.__data[8]=I.elements[6],C.__data[9]=I.elements[7],C.__data[10]=I.elements[8],C.__data[11]=0):(I.toArray(C.__data,R),R+=L.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function g(v,y,_,T){let M=v.value,E=y+"_"+_;if(T[E]===void 0)return typeof M=="number"||typeof M=="boolean"?T[E]=M:T[E]=M.clone(),!0;{let w=T[E];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return T[E]=M,!0}else if(w.equals(M)===!1)return w.copy(M),!0}return!1}function p(v){let y=v.uniforms,_=0,T=16;for(let E=0,w=y.length;E<w;E++){let S=Array.isArray(y[E])?y[E]:[y[E]];for(let b=0,C=S.length;b<C;b++){let U=S[b],P=Array.isArray(U.value)?U.value:[U.value];for(let R=0,k=P.length;R<k;R++){let I=P[R],L=x(I),A=_%T,F=A%L.boundary,W=A+F;_+=F,W!==0&&T-W<L.storage&&(_+=T-W),U.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=L.storage}}}let M=_%T;return M>0&&(_+=T-M),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function f(){for(let v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:l,update:c,dispose:f}}var ia=class{constructor(t={}){let{canvas:e=R0(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let p=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Me,this.toneMapping=Vi,this.toneMappingExposure=1;let _=this,T=!1,M=0,E=0,w=null,S=-1,b=null,C=new we,U=new we,P=null,R=new kt(0),k=0,I=e.width,L=e.height,A=1,F=null,W=null,X=new we(0,0,I,L),K=new we(0,0,I,L),tt=!1,B=new Or,Q=!1,Y=!1,j=new te,lt=new te,dt=new V,pt=new we,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Lt=!1;function Zt(){return w===null?A:1}let q=n;function he(N,$){return e.getContext(N,$)}try{let N={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${oh}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),q===null){let $="webgl2";if(q=he($,N),q===null)throw he($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let Ht,qt,Bt,de,Gt,O,D,nt,ht,ft,ct,Ft,wt,Ct,ue,vt,It,Yt,jt,Dt,ce,Kt,Wt,Z;function xt(){Ht=new Bg(q),Ht.init(),Kt=new vx(q,Ht),qt=new zg(q,Ht,t,Kt),Bt=new mx(q,Ht),qt.reverseDepthBuffer&&d&&Bt.buffers.depth.setReversed(!0),de=new Gg(q),Gt=new nx,O=new xx(q,Ht,Bt,Gt,qt,Kt,de),D=new kg(_),nt=new Og(_),ht=new j0(q),Wt=new Lg(q,ht),ft=new Hg(q,ht,de,Wt),ct=new Xg(q,ft,ht,de),jt=new Wg(q,qt,O),vt=new Ug(Gt),Ft=new ex(_,D,nt,Ht,qt,Wt,vt),wt=new Sx(_,Gt),Ct=new sx,ue=new hx(Ht),Yt=new Ig(_,D,nt,Bt,ct,g,l),It=new dx(_,ct,qt),Z=new Ex(q,de,qt,Bt),Dt=new Dg(q,Ht,de),ce=new Vg(q,Ht,de),de.programs=Ft.programs,_.capabilities=qt,_.extensions=Ht,_.properties=Gt,_.renderLists=Ct,_.shadowMap=It,_.state=Bt,_.info=de}xt();let at=new Ul(_,q);this.xr=at,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let N=Ht.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=Ht.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return A},this.setPixelRatio=function(N){N!==void 0&&(A=N,this.setSize(I,L,!1))},this.getSize=function(N){return N.set(I,L)},this.setSize=function(N,$,ot=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=N,L=$,e.width=Math.floor(N*A),e.height=Math.floor($*A),ot===!0&&(e.style.width=N+"px",e.style.height=$+"px"),this.setViewport(0,0,N,$)},this.getDrawingBufferSize=function(N){return N.set(I*A,L*A).floor()},this.setDrawingBufferSize=function(N,$,ot){I=N,L=$,A=ot,e.width=Math.floor(N*ot),e.height=Math.floor($*ot),this.setViewport(0,0,N,$)},this.getCurrentViewport=function(N){return N.copy(C)},this.getViewport=function(N){return N.copy(X)},this.setViewport=function(N,$,ot,st){N.isVector4?X.set(N.x,N.y,N.z,N.w):X.set(N,$,ot,st),Bt.viewport(C.copy(X).multiplyScalar(A).round())},this.getScissor=function(N){return N.copy(K)},this.setScissor=function(N,$,ot,st){N.isVector4?K.set(N.x,N.y,N.z,N.w):K.set(N,$,ot,st),Bt.scissor(U.copy(K).multiplyScalar(A).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(N){Bt.setScissorTest(tt=N)},this.setOpaqueSort=function(N){F=N},this.setTransparentSort=function(N){W=N},this.getClearColor=function(N){return N.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor.apply(Yt,arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha.apply(Yt,arguments)},this.clear=function(N=!0,$=!0,ot=!0){let st=0;if(N){let J=!1;if(w!==null){let yt=w.texture.format;J=yt===gh||yt===mh||yt===ph}if(J){let yt=w.texture.type,At=yt===Mi||yt===us||yt===Nr||yt===qs||yt===uh||yt===fh,zt=Yt.getClearColor(),Nt=Yt.getClearAlpha(),Jt=zt.r,ne=zt.g,Ot=zt.b;At?(p[0]=Jt,p[1]=ne,p[2]=Ot,p[3]=Nt,q.clearBufferuiv(q.COLOR,0,p)):(x[0]=Jt,x[1]=ne,x[2]=Ot,x[3]=Nt,q.clearBufferiv(q.COLOR,0,x))}else st|=q.COLOR_BUFFER_BIT}$&&(st|=q.DEPTH_BUFFER_BIT),ot&&(st|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Ct.dispose(),ue.dispose(),Gt.dispose(),D.dispose(),nt.dispose(),ct.dispose(),Wt.dispose(),Z.dispose(),Ft.dispose(),at.dispose(),at.removeEventListener("sessionstart",ci),at.removeEventListener("sessionend",vr),Mn.stop()};function ut(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let N=de.autoReset,$=It.enabled,ot=It.autoUpdate,st=It.needsUpdate,J=It.type;xt(),de.autoReset=N,It.enabled=$,It.autoUpdate=ot,It.needsUpdate=st,It.type=J}function Mt(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function ee(N){let $=N.target;$.removeEventListener("dispose",ee),Te($)}function Te(N){Pe(N),Gt.remove(N)}function Pe(N){let $=Gt.get(N).programs;$!==void 0&&($.forEach(function(ot){Ft.releaseProgram(ot)}),N.isShaderMaterial&&Ft.releaseShaderCache(N))}this.renderBufferDirect=function(N,$,ot,st,J,yt){$===null&&($=_t);let At=J.isMesh&&J.matrixWorld.determinant()<0,zt=co(N,$,ot,st,J);Bt.setMaterial(st,At);let Nt=ot.index,Jt=1;if(st.wireframe===!0){if(Nt=ft.getWireframeAttribute(ot),Nt===void 0)return;Jt=2}let ne=ot.drawRange,Ot=ot.attributes.position,le=ne.start*Jt,xe=(ne.start+ne.count)*Jt;yt!==null&&(le=Math.max(le,yt.start*Jt),xe=Math.min(xe,(yt.start+yt.count)*Jt)),Nt!==null?(le=Math.max(le,0),xe=Math.min(xe,Nt.count)):Ot!=null&&(le=Math.max(le,0),xe=Math.min(xe,Ot.count));let ve=xe-le;if(ve<0||ve===1/0)return;Wt.setup(J,st,zt,ot,Nt);let je,Qt=Dt;if(Nt!==null&&(je=ht.get(Nt),Qt=ce,Qt.setIndex(je)),J.isMesh)st.wireframe===!0?(Bt.setLineWidth(st.wireframeLinewidth*Zt()),Qt.setMode(q.LINES)):Qt.setMode(q.TRIANGLES);else if(J.isLine){let Vt=st.linewidth;Vt===void 0&&(Vt=1),Bt.setLineWidth(Vt*Zt()),J.isLineSegments?Qt.setMode(q.LINES):J.isLineLoop?Qt.setMode(q.LINE_LOOP):Qt.setMode(q.LINE_STRIP)}else J.isPoints?Qt.setMode(q.POINTS):J.isSprite&&Qt.setMode(q.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Qt.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))Qt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Vt=J._multiDrawStarts,rn=J._multiDrawCounts,ae=J._multiDrawCount,Rn=Nt?ht.get(Nt).bytesPerElement:1,zn=Gt.get(st).currentProgram.getUniforms();for(let qe=0;qe<ae;qe++)zn.setValue(q,"_gl_DrawID",qe),Qt.render(Vt[qe]/Rn,rn[qe])}else if(J.isInstancedMesh)Qt.renderInstances(le,ve,J.count);else if(ot.isInstancedBufferGeometry){let Vt=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,rn=Math.min(ot.instanceCount,Vt);Qt.renderInstances(le,ve,rn)}else Qt.render(le,ve)};function pe(N,$,ot){N.transparent===!0&&N.side===Ne&&N.forceSinglePass===!1?(N.side=hn,N.needsUpdate=!0,ts(N,$,ot),N.side=Gi,N.needsUpdate=!0,ts(N,$,ot),N.side=Ne):ts(N,$,ot)}this.compile=function(N,$,ot=null){ot===null&&(ot=N),f=ue.get(ot),f.init($),y.push(f),ot.traverseVisible(function(J){J.isLight&&J.layers.test($.layers)&&(f.pushLight(J),J.castShadow&&f.pushShadow(J))}),N!==ot&&N.traverseVisible(function(J){J.isLight&&J.layers.test($.layers)&&(f.pushLight(J),J.castShadow&&f.pushShadow(J))}),f.setupLights();let st=new Set;return N.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let yt=J.material;if(yt)if(Array.isArray(yt))for(let At=0;At<yt.length;At++){let zt=yt[At];pe(zt,ot,J),st.add(zt)}else pe(yt,ot,J),st.add(yt)}),y.pop(),f=null,st},this.compileAsync=function(N,$,ot=null){let st=this.compile(N,$,ot);return new Promise(J=>{function yt(){if(st.forEach(function(At){Gt.get(At).currentProgram.isReady()&&st.delete(At)}),st.size===0){J(N);return}setTimeout(yt,10)}Ht.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let dn=null;function pn(N){dn&&dn(N)}function ci(){Mn.stop()}function vr(){Mn.start()}let Mn=new Uf;Mn.setAnimationLoop(pn),typeof self<"u"&&Mn.setContext(self),this.setAnimationLoop=function(N){dn=N,at.setAnimationLoop(N),N===null?Mn.stop():Mn.start()},at.addEventListener("sessionstart",ci),at.addEventListener("sessionend",vr),this.render=function(N,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera($),$=at.getCamera()),N.isScene===!0&&N.onBeforeRender(_,N,$,w),f=ue.get(N,y.length),f.init($),y.push(f),lt.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),B.setFromProjectionMatrix(lt),Y=this.localClippingEnabled,Q=vt.init(this.clippingPlanes,Y),m=Ct.get(N,v.length),m.init(),v.push(m),at.enabled===!0&&at.isPresenting===!0){let yt=_.xr.getDepthSensingMesh();yt!==null&&Li(yt,$,-1/0,_.sortObjects)}Li(N,$,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(F,W),Lt=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Lt&&Yt.addToRenderList(m,N),this.info.render.frame++,Q===!0&&vt.beginShadows();let ot=f.state.shadowsArray;It.render(ot,N,$),Q===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();let st=m.opaque,J=m.transmissive;if(f.setupLights(),$.isArrayCamera){let yt=$.cameras;if(J.length>0)for(let At=0,zt=yt.length;At<zt;At++){let Nt=yt[At];_r(st,J,N,Nt)}Lt&&Yt.render(N);for(let At=0,zt=yt.length;At<zt;At++){let Nt=yt[At];yr(m,N,Nt,Nt.viewport)}}else J.length>0&&_r(st,J,N,$),Lt&&Yt.render(N),yr(m,N,$);w!==null&&(O.updateMultisampleRenderTarget(w),O.updateRenderTargetMipmap(w)),N.isScene===!0&&N.onAfterRender(_,N,$),Wt.resetDefaultState(),S=-1,b=null,y.pop(),y.length>0?(f=y[y.length-1],Q===!0&&vt.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Li(N,$,ot,st){if(N.visible===!1)return;if(N.layers.test($.layers)){if(N.isGroup)ot=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update($);else if(N.isLight)f.pushLight(N),N.castShadow&&f.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||B.intersectsSprite(N)){st&&pt.setFromMatrixPosition(N.matrixWorld).applyMatrix4(lt);let At=ct.update(N),zt=N.material;zt.visible&&m.push(N,At,zt,ot,pt.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||B.intersectsObject(N))){let At=ct.update(N),zt=N.material;if(st&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),pt.copy(N.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),pt.copy(At.boundingSphere.center)),pt.applyMatrix4(N.matrixWorld).applyMatrix4(lt)),Array.isArray(zt)){let Nt=At.groups;for(let Jt=0,ne=Nt.length;Jt<ne;Jt++){let Ot=Nt[Jt],le=zt[Ot.materialIndex];le&&le.visible&&m.push(N,At,le,ot,pt.z,Ot)}}else zt.visible&&m.push(N,At,zt,ot,pt.z,null)}}let yt=N.children;for(let At=0,zt=yt.length;At<zt;At++)Li(yt[At],$,ot,st)}function yr(N,$,ot,st){let J=N.opaque,yt=N.transmissive,At=N.transparent;f.setupLightsView(ot),Q===!0&&vt.setGlobalState(_.clippingPlanes,ot),st&&Bt.viewport(C.copy(st)),J.length>0&&_s(J,$,ot),yt.length>0&&_s(yt,$,ot),At.length>0&&_s(At,$,ot),Bt.buffers.depth.setTest(!0),Bt.buffers.depth.setMask(!0),Bt.buffers.color.setMask(!0),Bt.setPolygonOffset(!1)}function _r(N,$,ot,st){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[st.id]===void 0&&(f.state.transmissionRenderTarget[st.id]=new jn(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?ms:Mi,minFilter:vi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:me.workingColorSpace}));let yt=f.state.transmissionRenderTarget[st.id],At=st.viewport||C;yt.setSize(At.z,At.w);let zt=_.getRenderTarget();_.setRenderTarget(yt),_.getClearColor(R),k=_.getClearAlpha(),k<1&&_.setClearColor(16777215,.5),_.clear(),Lt&&Yt.render(ot);let Nt=_.toneMapping;_.toneMapping=Vi;let Jt=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),f.setupLightsView(st),Q===!0&&vt.setGlobalState(_.clippingPlanes,st),_s(N,ot,st),O.updateMultisampleRenderTarget(yt),O.updateRenderTargetMipmap(yt),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let Ot=0,le=$.length;Ot<le;Ot++){let xe=$[Ot],ve=xe.object,je=xe.geometry,Qt=xe.material,Vt=xe.group;if(Qt.side===Ne&&ve.layers.test(st.layers)){let rn=Qt.side;Qt.side=hn,Qt.needsUpdate=!0,Mr(ve,ot,st,je,Qt,Vt),Qt.side=rn,Qt.needsUpdate=!0,ne=!0}}ne===!0&&(O.updateMultisampleRenderTarget(yt),O.updateRenderTargetMipmap(yt))}_.setRenderTarget(zt),_.setClearColor(R,k),Jt!==void 0&&(st.viewport=Jt),_.toneMapping=Nt}function _s(N,$,ot){let st=$.isScene===!0?$.overrideMaterial:null;for(let J=0,yt=N.length;J<yt;J++){let At=N[J],zt=At.object,Nt=At.geometry,Jt=st===null?At.material:st,ne=At.group;zt.layers.test(ot.layers)&&Mr(zt,$,ot,Nt,Jt,ne)}}function Mr(N,$,ot,st,J,yt){N.onBeforeRender(_,$,ot,st,J,yt),N.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),J.onBeforeRender(_,$,ot,st,N,yt),J.transparent===!0&&J.side===Ne&&J.forceSinglePass===!1?(J.side=hn,J.needsUpdate=!0,_.renderBufferDirect(ot,$,st,J,N,yt),J.side=Gi,J.needsUpdate=!0,_.renderBufferDirect(ot,$,st,J,N,yt),J.side=Ne):_.renderBufferDirect(ot,$,st,J,N,yt),N.onAfterRender(_,$,ot,st,J,yt)}function ts(N,$,ot){$.isScene!==!0&&($=_t);let st=Gt.get(N),J=f.state.lights,yt=f.state.shadowsArray,At=J.state.version,zt=Ft.getParameters(N,J.state,yt,$,ot),Nt=Ft.getProgramCacheKey(zt),Jt=st.programs;st.environment=N.isMeshStandardMaterial?$.environment:null,st.fog=$.fog,st.envMap=(N.isMeshStandardMaterial?nt:D).get(N.envMap||st.environment),st.envMapRotation=st.environment!==null&&N.envMap===null?$.environmentRotation:N.envMapRotation,Jt===void 0&&(N.addEventListener("dispose",ee),Jt=new Map,st.programs=Jt);let ne=Jt.get(Nt);if(ne!==void 0){if(st.currentProgram===ne&&st.lightsStateVersion===At)return br(N,zt),ne}else zt.uniforms=Ft.getUniforms(N),N.onBeforeCompile(zt,_),ne=Ft.acquireProgram(zt,Nt),Jt.set(Nt,ne),st.uniforms=zt.uniforms;let Ot=st.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Ot.clippingPlanes=vt.uniform),br(N,zt),st.needsLights=lo(N),st.lightsStateVersion=At,st.needsLights&&(Ot.ambientLightColor.value=J.state.ambient,Ot.lightProbe.value=J.state.probe,Ot.directionalLights.value=J.state.directional,Ot.directionalLightShadows.value=J.state.directionalShadow,Ot.spotLights.value=J.state.spot,Ot.spotLightShadows.value=J.state.spotShadow,Ot.rectAreaLights.value=J.state.rectArea,Ot.ltc_1.value=J.state.rectAreaLTC1,Ot.ltc_2.value=J.state.rectAreaLTC2,Ot.pointLights.value=J.state.point,Ot.pointLightShadows.value=J.state.pointShadow,Ot.hemisphereLights.value=J.state.hemi,Ot.directionalShadowMap.value=J.state.directionalShadowMap,Ot.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ot.spotShadowMap.value=J.state.spotShadowMap,Ot.spotLightMatrix.value=J.state.spotLightMatrix,Ot.spotLightMap.value=J.state.spotLightMap,Ot.pointShadowMap.value=J.state.pointShadowMap,Ot.pointShadowMatrix.value=J.state.pointShadowMatrix),st.currentProgram=ne,st.uniformsList=null,ne}function ao(N){if(N.uniformsList===null){let $=N.currentProgram.getUniforms();N.uniformsList=Vs.seqWithValue($.seq,N.uniforms)}return N.uniformsList}function br(N,$){let ot=Gt.get(N);ot.outputColorSpace=$.outputColorSpace,ot.batching=$.batching,ot.batchingColor=$.batchingColor,ot.instancing=$.instancing,ot.instancingColor=$.instancingColor,ot.instancingMorph=$.instancingMorph,ot.skinning=$.skinning,ot.morphTargets=$.morphTargets,ot.morphNormals=$.morphNormals,ot.morphColors=$.morphColors,ot.morphTargetsCount=$.morphTargetsCount,ot.numClippingPlanes=$.numClippingPlanes,ot.numIntersection=$.numClipIntersection,ot.vertexAlphas=$.vertexAlphas,ot.vertexTangents=$.vertexTangents,ot.toneMapping=$.toneMapping}function co(N,$,ot,st,J){$.isScene!==!0&&($=_t),O.resetTextureUnits();let yt=$.fog,At=st.isMeshStandardMaterial?$.environment:null,zt=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:nr,Nt=(st.isMeshStandardMaterial?nt:D).get(st.envMap||At),Jt=st.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,ne=!!ot.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Ot=!!ot.morphAttributes.position,le=!!ot.morphAttributes.normal,xe=!!ot.morphAttributes.color,ve=Vi;st.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(ve=_.toneMapping);let je=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Qt=je!==void 0?je.length:0,Vt=Gt.get(st),rn=f.state.lights;if(Q===!0&&(Y===!0||N!==b)){let Sn=N===b&&st.id===S;vt.setState(st,N,Sn)}let ae=!1;st.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==rn.state.version||Vt.outputColorSpace!==zt||J.isBatchedMesh&&Vt.batching===!1||!J.isBatchedMesh&&Vt.batching===!0||J.isBatchedMesh&&Vt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Vt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Vt.instancing===!1||!J.isInstancedMesh&&Vt.instancing===!0||J.isSkinnedMesh&&Vt.skinning===!1||!J.isSkinnedMesh&&Vt.skinning===!0||J.isInstancedMesh&&Vt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Vt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Vt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Vt.instancingMorph===!1&&J.morphTexture!==null||Vt.envMap!==Nt||st.fog===!0&&Vt.fog!==yt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==vt.numPlanes||Vt.numIntersection!==vt.numIntersection)||Vt.vertexAlphas!==Jt||Vt.vertexTangents!==ne||Vt.morphTargets!==Ot||Vt.morphNormals!==le||Vt.morphColors!==xe||Vt.toneMapping!==ve||Vt.morphTargetsCount!==Qt)&&(ae=!0):(ae=!0,Vt.__version=st.version);let Rn=Vt.currentProgram;ae===!0&&(Rn=ts(st,$,J));let zn=!1,qe=!1,Di=!1,ye=Rn.getUniforms(),bn=Vt.uniforms;if(Bt.useProgram(Rn.program)&&(zn=!0,qe=!0,Di=!0),st.id!==S&&(S=st.id,qe=!0),zn||b!==N){Bt.buffers.depth.getReversed()?(j.copy(N.projectionMatrix),P0(j),I0(j),ye.setValue(q,"projectionMatrix",j)):ye.setValue(q,"projectionMatrix",N.projectionMatrix),ye.setValue(q,"viewMatrix",N.matrixWorldInverse);let Hn=ye.map.cameraPosition;Hn!==void 0&&Hn.setValue(q,dt.setFromMatrixPosition(N.matrixWorld)),qt.logarithmicDepthBuffer&&ye.setValue(q,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&ye.setValue(q,"isOrthographic",N.isOrthographicCamera===!0),b!==N&&(b=N,qe=!0,Di=!0)}if(J.isSkinnedMesh){ye.setOptional(q,J,"bindMatrix"),ye.setOptional(q,J,"bindMatrixInverse");let Sn=J.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),ye.setValue(q,"boneTexture",Sn.boneTexture,O))}J.isBatchedMesh&&(ye.setOptional(q,J,"batchingTexture"),ye.setValue(q,"batchingTexture",J._matricesTexture,O),ye.setOptional(q,J,"batchingIdTexture"),ye.setValue(q,"batchingIdTexture",J._indirectTexture,O),ye.setOptional(q,J,"batchingColorTexture"),J._colorsTexture!==null&&ye.setValue(q,"batchingColorTexture",J._colorsTexture,O));let li=ot.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&jt.update(J,ot,Rn),(qe||Vt.receiveShadow!==J.receiveShadow)&&(Vt.receiveShadow=J.receiveShadow,ye.setValue(q,"receiveShadow",J.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(bn.envMap.value=Nt,bn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&$.environment!==null&&(bn.envMapIntensity.value=$.environmentIntensity),qe&&(ye.setValue(q,"toneMappingExposure",_.toneMappingExposure),Vt.needsLights&&Ms(bn,Di),yt&&st.fog===!0&&wt.refreshFogUniforms(bn,yt),wt.refreshMaterialUniforms(bn,st,A,L,f.state.transmissionRenderTarget[N.id]),Vs.upload(q,ao(Vt),bn,O)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Vs.upload(q,ao(Vt),bn,O),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&ye.setValue(q,"center",J.center),ye.setValue(q,"modelViewMatrix",J.modelViewMatrix),ye.setValue(q,"normalMatrix",J.normalMatrix),ye.setValue(q,"modelMatrix",J.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){let Sn=st.uniformsGroups;for(let Hn=0,Vn=Sn.length;Hn<Vn;Hn++){let Sr=Sn[Hn];Z.update(Sr,Rn),Z.bind(Sr,Rn)}}return Rn}function Ms(N,$){N.ambientLightColor.needsUpdate=$,N.lightProbe.needsUpdate=$,N.directionalLights.needsUpdate=$,N.directionalLightShadows.needsUpdate=$,N.pointLights.needsUpdate=$,N.pointLightShadows.needsUpdate=$,N.spotLights.needsUpdate=$,N.spotLightShadows.needsUpdate=$,N.rectAreaLights.needsUpdate=$,N.hemisphereLights.needsUpdate=$}function lo(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(N,$,ot){Gt.get(N.texture).__webglTexture=$,Gt.get(N.depthTexture).__webglTexture=ot;let st=Gt.get(N);st.__hasExternalTextures=!0,st.__autoAllocateDepthBuffer=ot===void 0,st.__autoAllocateDepthBuffer||Ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),st.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(N,$){let ot=Gt.get(N);ot.__webglFramebuffer=$,ot.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(N,$=0,ot=0){w=N,M=$,E=ot;let st=!0,J=null,yt=!1,At=!1;if(N){let Nt=Gt.get(N);if(Nt.__useDefaultFramebuffer!==void 0)Bt.bindFramebuffer(q.FRAMEBUFFER,null),st=!1;else if(Nt.__webglFramebuffer===void 0)O.setupRenderTarget(N);else if(Nt.__hasExternalTextures)O.rebindTextures(N,Gt.get(N.texture).__webglTexture,Gt.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let Ot=N.depthTexture;if(Nt.__boundDepthTexture!==Ot){if(Ot!==null&&Gt.has(Ot)&&(N.width!==Ot.image.width||N.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(N)}}let Jt=N.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(At=!0);let ne=Gt.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(ne[$])?J=ne[$][ot]:J=ne[$],yt=!0):N.samples>0&&O.useMultisampledRTT(N)===!1?J=Gt.get(N).__webglMultisampledFramebuffer:Array.isArray(ne)?J=ne[ot]:J=ne,C.copy(N.viewport),U.copy(N.scissor),P=N.scissorTest}else C.copy(X).multiplyScalar(A).floor(),U.copy(K).multiplyScalar(A).floor(),P=tt;if(Bt.bindFramebuffer(q.FRAMEBUFFER,J)&&st&&Bt.drawBuffers(N,J),Bt.viewport(C),Bt.scissor(U),Bt.setScissorTest(P),yt){let Nt=Gt.get(N.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+$,Nt.__webglTexture,ot)}else if(At){let Nt=Gt.get(N.texture),Jt=$||0;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,Nt.__webglTexture,ot||0,Jt)}S=-1},this.readRenderTargetPixels=function(N,$,ot,st,J,yt,At){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=Gt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&At!==void 0&&(zt=zt[At]),zt){Bt.bindFramebuffer(q.FRAMEBUFFER,zt);try{let Nt=N.texture,Jt=Nt.format,ne=Nt.type;if(!qt.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qt.textureTypeReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=N.width-st&&ot>=0&&ot<=N.height-J&&q.readPixels($,ot,st,J,Kt.convert(Jt),Kt.convert(ne),yt)}finally{let Nt=w!==null?Gt.get(w).__webglFramebuffer:null;Bt.bindFramebuffer(q.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(N,$,ot,st,J,yt,At){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=Gt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&At!==void 0&&(zt=zt[At]),zt){let Nt=N.texture,Jt=Nt.format,ne=Nt.type;if(!qt.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qt.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=N.width-st&&ot>=0&&ot<=N.height-J){Bt.bindFramebuffer(q.FRAMEBUFFER,zt);let Ot=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Ot),q.bufferData(q.PIXEL_PACK_BUFFER,yt.byteLength,q.STREAM_READ),q.readPixels($,ot,st,J,Kt.convert(Jt),Kt.convert(ne),0);let le=w!==null?Gt.get(w).__webglFramebuffer:null;Bt.bindFramebuffer(q.FRAMEBUFFER,le);let xe=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await C0(q,xe,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Ot),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,yt),q.deleteBuffer(Ot),q.deleteSync(xe),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(N,$=null,ot=0){N.isTexture!==!0&&(Lr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,N=arguments[1]);let st=Math.pow(2,-ot),J=Math.floor(N.image.width*st),yt=Math.floor(N.image.height*st),At=$!==null?$.x:0,zt=$!==null?$.y:0;O.setTexture2D(N,0),q.copyTexSubImage2D(q.TEXTURE_2D,ot,0,0,At,zt,J,yt),Bt.unbindTexture()},this.copyTextureToTexture=function(N,$,ot=null,st=null,J=0){N.isTexture!==!0&&(Lr("WebGLRenderer: copyTextureToTexture function signature has changed."),st=arguments[0]||null,N=arguments[1],$=arguments[2],J=arguments[3]||0,ot=null);let yt,At,zt,Nt,Jt,ne,Ot,le,xe,ve=N.isCompressedTexture?N.mipmaps[J]:N.image;ot!==null?(yt=ot.max.x-ot.min.x,At=ot.max.y-ot.min.y,zt=ot.isBox3?ot.max.z-ot.min.z:1,Nt=ot.min.x,Jt=ot.min.y,ne=ot.isBox3?ot.min.z:0):(yt=ve.width,At=ve.height,zt=ve.depth||1,Nt=0,Jt=0,ne=0),st!==null?(Ot=st.x,le=st.y,xe=st.z):(Ot=0,le=0,xe=0);let je=Kt.convert($.format),Qt=Kt.convert($.type),Vt;$.isData3DTexture?(O.setTexture3D($,0),Vt=q.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(O.setTexture2DArray($,0),Vt=q.TEXTURE_2D_ARRAY):(O.setTexture2D($,0),Vt=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,$.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,$.unpackAlignment);let rn=q.getParameter(q.UNPACK_ROW_LENGTH),ae=q.getParameter(q.UNPACK_IMAGE_HEIGHT),Rn=q.getParameter(q.UNPACK_SKIP_PIXELS),zn=q.getParameter(q.UNPACK_SKIP_ROWS),qe=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,ve.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,ve.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Nt),q.pixelStorei(q.UNPACK_SKIP_ROWS,Jt),q.pixelStorei(q.UNPACK_SKIP_IMAGES,ne);let Di=N.isDataArrayTexture||N.isData3DTexture,ye=$.isDataArrayTexture||$.isData3DTexture;if(N.isRenderTargetTexture||N.isDepthTexture){let bn=Gt.get(N),li=Gt.get($),Sn=Gt.get(bn.__renderTarget),Hn=Gt.get(li.__renderTarget);Bt.bindFramebuffer(q.READ_FRAMEBUFFER,Sn.__webglFramebuffer),Bt.bindFramebuffer(q.DRAW_FRAMEBUFFER,Hn.__webglFramebuffer);for(let Vn=0;Vn<zt;Vn++)Di&&q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Gt.get(N).__webglTexture,J,ne+Vn),N.isDepthTexture?(ye&&q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Gt.get($).__webglTexture,J,xe+Vn),q.blitFramebuffer(Nt,Jt,yt,At,Ot,le,yt,At,q.DEPTH_BUFFER_BIT,q.NEAREST)):ye?q.copyTexSubImage3D(Vt,J,Ot,le,xe+Vn,Nt,Jt,yt,At):q.copyTexSubImage2D(Vt,J,Ot,le,xe+Vn,Nt,Jt,yt,At);Bt.bindFramebuffer(q.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else ye?N.isDataTexture||N.isData3DTexture?q.texSubImage3D(Vt,J,Ot,le,xe,yt,At,zt,je,Qt,ve.data):$.isCompressedArrayTexture?q.compressedTexSubImage3D(Vt,J,Ot,le,xe,yt,At,zt,je,ve.data):q.texSubImage3D(Vt,J,Ot,le,xe,yt,At,zt,je,Qt,ve):N.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,J,Ot,le,yt,At,je,Qt,ve.data):N.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,J,Ot,le,ve.width,ve.height,je,ve.data):q.texSubImage2D(q.TEXTURE_2D,J,Ot,le,yt,At,je,Qt,ve);q.pixelStorei(q.UNPACK_ROW_LENGTH,rn),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,ae),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Rn),q.pixelStorei(q.UNPACK_SKIP_ROWS,zn),q.pixelStorei(q.UNPACK_SKIP_IMAGES,qe),J===0&&$.generateMipmaps&&q.generateMipmap(Vt),Bt.unbindTexture()},this.copyTextureToTexture3D=function(N,$,ot=null,st=null,J=0){return N.isTexture!==!0&&(Lr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ot=arguments[0]||null,st=arguments[1]||null,N=arguments[2],$=arguments[3],J=arguments[4]||0),Lr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(N,$,ot,st,J)},this.initRenderTarget=function(N){Gt.get(N).__webglFramebuffer===void 0&&O.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?O.setTextureCube(N,0):N.isData3DTexture?O.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?O.setTexture2DArray(N,0):O.setTexture2D(N,0),Bt.unbindTexture()},this.resetState=function(){M=0,E=0,w=null,Bt.reset(),Wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}},sa=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new kt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Xi=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $e,this.environmentIntensity=1,this.environmentRotation=new $e,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Hr=class extends Jn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}};var kl=class extends wn{constructor(t=null,e=1,n=1,i,r,o,a,l,c=In,h=In,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vn=class extends Fe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ks=new te,ef=new te,Lo=[],nf=new bi,wx=new te,Cr=new Xt,Pr=new kn,Tn=class extends Xt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,wx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ks),nf.copy(t.boundingBox).applyMatrix4(ks),this.boundingBox.union(nf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ks),Pr.copy(t.boundingSphere).applyMatrix4(ks),this.boundingSphere.union(Pr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Cr.geometry=this.geometry,Cr.material=this.material,Cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pr.copy(this.boundingSphere),Pr.applyMatrix4(n),t.ray.intersectsSphere(Pr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ks),ef.multiplyMatrices(n,ks),Cr.matrixWorld=ef,Cr.raycast(t,Lo);for(let o=0,a=Lo.length;o<a;o++){let l=Lo[o];l.instanceId=r,l.object=this,e.push(l)}Lo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new vn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new kl(new Float32Array(i*this.count),i,this.count,dh,ri));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Si=class extends Jn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ra=new V,oa=new V,sf=new te,Ir=new Zs,Do=new kn,Pc=new V,rf=new V,Nl=class extends Je{constructor(t=new re,e=new Si){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)ra.fromBufferAttribute(e,i-1),oa.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=ra.distanceTo(oa);t.setAttribute("lineDistance",new St(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(i),Do.radius+=r,t.ray.intersectsSphere(Do)===!1)return;sf.copy(i).invert(),Ir.copy(t.ray).applyMatrix4(sf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let g=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=g,m=p-1;x<m;x+=c){let f=h.getX(x),v=h.getX(x+1),y=zo(this,t,Ir,l,f,v);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(g),f=zo(this,t,Ir,l,x,m);f&&e.push(f)}}else{let g=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=g,m=p-1;x<m;x+=c){let f=zo(this,t,Ir,l,x,x+1);f&&e.push(f)}if(this.isLineLoop){let x=zo(this,t,Ir,l,p-1,g);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function zo(s,t,e,n,i,r){let o=s.geometry.attributes.position;if(ra.fromBufferAttribute(o,i),oa.fromBufferAttribute(o,r),e.distanceSqToSegment(ra,oa,Pc,rf)>n)return;Pc.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Pc);if(!(l<t.near||l>t.far))return{distance:l,point:rf.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var of=new V,af=new V,qi=class extends Nl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)of.fromBufferAttribute(e,i),af.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+of.distanceTo(af);t.setAttribute("lineDistance",new St(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ks=class extends Jn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},cf=new te,Fl=new Zs,Uo=new kn,ko=new V,Vr=class extends Je{constructor(t=new re,e=new Ks){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(i),Uo.radius+=r,t.ray.intersectsSphere(Uo)===!1)return;cf.copy(i).invert(),Fl.copy(t.ray).applyMatrix4(cf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),g=Math.min(c.count,o.start+o.count);for(let p=d,x=g;p<x;p++){let m=c.getX(p);ko.fromBufferAttribute(u,m),lf(ko,m,l,i,t,e,this)}}else{let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let p=d,x=g;p<x;p++)ko.fromBufferAttribute(u,p),lf(ko,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function lf(s,t,e,n,i,r,o){let a=Fl.distanceSqToPoint(s);if(a<e){let l=new V;Fl.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Be=class extends wn{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,g=(o-h)/d;return(i+g)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new Rt:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new V,i=[],r=[],o=[],a=new V,l=new te;for(let g=0;g<=t;g++){let p=g/t;i[g]=this.getTangentAt(p,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let g=1;g<=t;g++){if(r[g]=r[g-1].clone(),o[g]=o[g-1].clone(),a.crossVectors(i[g-1],i[g]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ln(i[g-1].dot(i[g]),-1,1));r[g].applyMatrix4(l.makeRotationAxis(a,p))}o[g].crossVectors(i[g],r[g])}if(e===!0){let g=Math.acos(ln(r[0].dot(r[t]),-1,1));g/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(g=-g);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],g*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Gr=class extends Fn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Rt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,g=c-this.aY;l=d*h-g*u+this.aX,c=d*u+g*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ol=class extends Gr{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function _h(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,g=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,g*=h,i(o,a,d,g)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var No=new V,Ic=new _h,Lc=new _h,Dc=new _h,Bl=class extends Fn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new V){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(No.subVectors(i[0],i[1]).add(i[0]),c=No);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(No.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=No),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),g),x=Math.pow(u.distanceToSquared(d),g),m=Math.pow(d.distanceToSquared(h),g);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Ic.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,m),Lc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,m),Dc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Ic.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Lc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Dc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Ic.calc(l),Lc.calc(l),Dc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new V().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function hf(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function Tx(s,t){let e=1-s;return e*e*t}function Ax(s,t){return 2*(1-s)*s*t}function Rx(s,t){return s*s*t}function Ur(s,t,e,n){return Tx(s,t)+Ax(s,e)+Rx(s,n)}function Cx(s,t){let e=1-s;return e*e*e*t}function Px(s,t){let e=1-s;return 3*e*e*s*t}function Ix(s,t){return 3*(1-s)*s*s*t}function Lx(s,t){return s*s*s*t}function kr(s,t,e,n,i){return Cx(s,t)+Px(s,e)+Ix(s,n)+Lx(s,i)}var aa=class extends Fn{constructor(t=new Rt,e=new Rt,n=new Rt,i=new Rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Rt){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(kr(t,i.x,r.x,o.x,a.x),kr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Hl=class extends Fn{constructor(t=new V,e=new V,n=new V,i=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new V){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(kr(t,i.x,r.x,o.x,a.x),kr(t,i.y,r.y,o.y,a.y),kr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ca=class extends Fn{constructor(t=new Rt,e=new Rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vl=class extends Fn{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},la=class extends Fn{constructor(t=new Rt,e=new Rt,n=new Rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Rt){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Ur(t,i.x,r.x,o.x),Ur(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gl=class extends Fn{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Ur(t,i.x,r.x,o.x),Ur(t,i.y,r.y,o.y),Ur(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ha=class extends Fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Rt){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(hf(a,l.x,c.x,h.x,u.x),hf(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Rt().fromArray(i))}return this}},uf=Object.freeze({__proto__:null,ArcCurve:Ol,CatmullRomCurve3:Bl,CubicBezierCurve:aa,CubicBezierCurve3:Hl,EllipseCurve:Gr,LineCurve:ca,LineCurve3:Vl,QuadraticBezierCurve:la,QuadraticBezierCurve3:Gl,SplineCurve:ha}),Wl=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uf[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new uf[i.type]().fromJSON(i))}return this}},ua=class extends Wl{constructor(t){super(),this.type="Path",this.currentPoint=new Rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ca(this.currentPoint.clone(),new Rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new la(this.currentPoint.clone(),new Rt(t,e),new Rt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new aa(this.currentPoint.clone(),new Rt(t,e),new Rt(n,i),new Rt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ha(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new Gr(t,e,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Qs=class s extends re{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new V,h=new Rt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let g=n+u/e*i;c.x=t*Math.cos(g),c.y=t*Math.sin(g),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new St(o,3)),this.setAttribute("normal",new St(a,3)),this.setAttribute("uv",new St(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},On=class s extends re{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],g=[],p=0,x=[],m=n/2,f=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(d,3)),this.setAttribute("uv",new St(g,2));function v(){let _=new V,T=new V,M=0,E=(e-t)/n;for(let w=0;w<=r;w++){let S=[],b=w/r,C=b*(e-t)+t;for(let U=0;U<=i;U++){let P=U/i,R=P*l+a,k=Math.sin(R),I=Math.cos(R);T.x=C*k,T.y=-b*n+m,T.z=C*I,u.push(T.x,T.y,T.z),_.set(k,E,I).normalize(),d.push(_.x,_.y,_.z),g.push(P,1-b),S.push(p++)}x.push(S)}for(let w=0;w<i;w++)for(let S=0;S<r;S++){let b=x[S][w],C=x[S+1][w],U=x[S+1][w+1],P=x[S][w+1];(t>0||S!==0)&&(h.push(b,C,P),M+=3),(e>0||S!==r-1)&&(h.push(C,U,P),M+=3)}c.addGroup(f,M,0),f+=M}function y(_){let T=p,M=new Rt,E=new V,w=0,S=_===!0?t:e,b=_===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,m*b,0),d.push(0,b,0),g.push(.5,.5),p++;let C=p;for(let U=0;U<=i;U++){let R=U/i*l+a,k=Math.cos(R),I=Math.sin(R);E.x=S*I,E.y=m*b,E.z=S*k,u.push(E.x,E.y,E.z),d.push(0,b,0),M.x=k*.5+.5,M.y=I*.5*b+.5,g.push(M.x,M.y),p++}for(let U=0;U<i;U++){let P=T+U,R=C+U;_===!0?h.push(R,R+1,P):h.push(R+1,R,P),w+=3}c.addGroup(f,w,_===!0?1:2),f+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Wr=class extends ua{constructor(t){super(t),this.uuid=ir(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new ua().fromJSON(i))}return this}},Dx={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Bf(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,g;if(n&&(r=Fx(s,t,r,e)),s.length>80*e){a=c=s[0],l=h=s[1];for(let p=e;p<i;p+=e)u=s[p],d=s[p+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);g=Math.max(c-a,h-l),g=g!==0?32767/g:0}return Xr(r,o,e,a,l,g,0),o}};function Bf(s,t,e,n,i){let r,o;if(i===$x(s,t,e,n)>0)for(r=t;r<e;r+=n)o=ff(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=ff(r,s[r],s[r+1],o);return o&&Ma(o,o.next)&&(Yr(o),o=o.next),o}function fs(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Ma(e,e.next)||Re(e.prev,e,e.next)===0)){if(Yr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Xr(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Gx(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?Ux(s,n,i,r):zx(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),Yr(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=kx(fs(s),t,e),Xr(s,t,e,n,i,r,2)):o===2&&Nx(s,t,e,n,i,r):Xr(fs(s),t,e,n,i,r,1);break}}}function zx(s){let t=s.prev,e=s,n=s.next;if(Re(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=i>r?i>o?i:o:r>o?r:o,g=a>l?a>c?a:c:l>c?l:c,p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=g&&Fs(i,a,r,l,o,c,p.x,p.y)&&Re(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Ux(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Re(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,g=a<l?a<c?a:c:l<c?l:c,p=h<u?h<d?h:d:u<d?u:d,x=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,f=Xl(g,p,t,e,n),v=Xl(x,m,t,e,n),y=s.prevZ,_=s.nextZ;for(;y&&y.z>=f&&_&&_.z<=v;){if(y.x>=g&&y.x<=x&&y.y>=p&&y.y<=m&&y!==i&&y!==o&&Fs(a,h,l,u,c,d,y.x,y.y)&&Re(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=g&&_.x<=x&&_.y>=p&&_.y<=m&&_!==i&&_!==o&&Fs(a,h,l,u,c,d,_.x,_.y)&&Re(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=f;){if(y.x>=g&&y.x<=x&&y.y>=p&&y.y<=m&&y!==i&&y!==o&&Fs(a,h,l,u,c,d,y.x,y.y)&&Re(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=g&&_.x<=x&&_.y>=p&&_.y<=m&&_!==i&&_!==o&&Fs(a,h,l,u,c,d,_.x,_.y)&&Re(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function kx(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!Ma(i,r)&&Hf(i,n,n.next,r)&&qr(i,r)&&qr(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Yr(n),Yr(n.next),n=s=r),n=n.next}while(n!==s);return fs(n)}function Nx(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&qx(o,a)){let l=Vf(o,a);o=fs(o,o.next),l=fs(l,l.next),Xr(o,t,e,n,i,r,0),Xr(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Fx(s,t,e,n){let i=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=Bf(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(Xx(c));for(i.sort(Ox),r=0;r<i.length;r++)e=Bx(i[r],e);return e}function Ox(s,t){return s.x-t.x}function Bx(s,t){let e=Hx(s,t);if(!e)return t;let n=Vf(e,s);return fs(n,n.next),fs(e,e.next)}function Hx(s,t){let e=t,n=-1/0,i,r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===r))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,l=i.x,c=i.y,h=1/0,u;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&Fs(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),qr(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&Vx(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function Vx(s,t){return Re(s.prev,s,t.prev)<0&&Re(t.next,s,s.next)<0}function Gx(s,t,e,n){let i=s;do i.z===0&&(i.z=Xl(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Wx(i)}function Wx(s){let t,e,n,i,r,o,a,l,c=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(o>1);return s}function Xl(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Xx(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Fs(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function qx(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Yx(s,t)&&(qr(s,t)&&qr(t,s)&&Zx(s,t)&&(Re(s.prev,s,t.prev)||Re(s,t.prev,t))||Ma(s,t)&&Re(s.prev,s,s.next)>0&&Re(t.prev,t,t.next)>0)}function Re(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ma(s,t){return s.x===t.x&&s.y===t.y}function Hf(s,t,e,n){let i=Oo(Re(s,t,e)),r=Oo(Re(s,t,n)),o=Oo(Re(e,n,s)),a=Oo(Re(e,n,t));return!!(i!==r&&o!==a||i===0&&Fo(s,e,t)||r===0&&Fo(s,n,t)||o===0&&Fo(e,s,n)||a===0&&Fo(e,t,n))}function Fo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Oo(s){return s>0?1:s<0?-1:0}function Yx(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Hf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function qr(s,t){return Re(s.prev,s,s.next)<0?Re(s,t,s.next)>=0&&Re(s,s.prev,t)>=0:Re(s,t,s.prev)<0||Re(s,s.next,t)<0}function Zx(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Vf(s,t){let e=new ql(s.i,s.x,s.y),n=new ql(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ff(s,t,e,n){let i=new ql(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Yr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ql(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function $x(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var oi=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];df(t),pf(n,t);let o=t.length;e.forEach(df);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,pf(n,e[l]);let a=Dx.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function df(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function pf(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var fa=class s extends re{constructor(t=new Wr([new Rt(0,.5),new Rt(-.5,-.5),new Rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new St(i,3)),this.setAttribute("normal",new St(r,3)),this.setAttribute("uv",new St(o,2));function c(h){let u=i.length/3,d=h.extractPoints(e),g=d.shape,p=d.holes;oi.isClockWise(g)===!1&&(g=g.reverse());for(let m=0,f=p.length;m<f;m++){let v=p[m];oi.isClockWise(v)===!0&&(p[m]=v.reverse())}let x=oi.triangulateShape(g,p);for(let m=0,f=p.length;m<f;m++){let v=p[m];g=g.concat(v)}for(let m=0,f=g.length;m<f;m++){let v=g[m];i.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,f=x.length;m<f;m++){let v=x[m],y=v[0]+u,_=v[1]+u,T=v[2]+u;n.push(y,_,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return jx(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let o=e[t.shapes[i]];n.push(o)}return new s(n,t.curveSegments)}};function jx(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var tr=class s extends re{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new V,d=new V,g=[],p=[],x=[],m=[];for(let f=0;f<=n;f++){let v=[],y=f/n,_=0;f===0&&o===0?_=.5/e:f===n&&l===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){let M=T/e;u.x=-t*Math.cos(i+M*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(i+M*r)*Math.sin(o+y*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(M+_,1-y),v.push(c++)}h.push(v)}for(let f=0;f<n;f++)for(let v=0;v<e;v++){let y=h[f][v+1],_=h[f][v],T=h[f+1][v],M=h[f+1][v+1];(f!==0||o>0)&&g.push(y,_,M),(f!==n-1||l<Math.PI)&&g.push(_,T,M)}this.setIndex(g),this.setAttribute("position",new St(p,3)),this.setAttribute("normal",new St(x,3)),this.setAttribute("uv",new St(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ke=class extends Jn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vh,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $e,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ce=class extends Jn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vh,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $e,this.combine=ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Bo(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Jx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var er=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yl=class extends er{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ru,endingEnd:ru}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ou:r=t,a=2*e-n;break;case au:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ou:o=t,l=2*n-e;break;case au:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,g=this._weightNext,p=(n-e)/(i-e),x=p*p,m=x*p,f=-d*m+2*d*x-d*p,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,y=(-1-g)*m+(1.5+g)*x+.5*p,_=g*m-g*x;for(let T=0;T!==a;++T)r[T]=f*o[h+T]+v*o[c+T]+y*o[l+T]+_*o[u+T];return r}},Zl=class extends er{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},$l=class extends er{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Kn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Bo(e,this.TimeBufferType),this.values=Bo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Bo(t.times,Array),values:Bo(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Yo:e=this.InterpolantFactoryMethodDiscrete;break;case yl:e=this.InterpolantFactoryMethodLinear;break;case ec:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yo;case this.InterpolantFactoryMethodLinear:return yl;case this.InterpolantFactoryMethodSmooth:return ec}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Jx(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ec,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,d=u-n,g=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[d+p]||x!==e[g+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let g=0;g!==n;++g)e[d+g]=e[u+g]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=yl;var ds=class extends Kn{constructor(t,e,n){super(t,e,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Yo;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends Kn{};jl.prototype.ValueTypeName="color";var Jl=class extends Kn{};Jl.prototype.ValueTypeName="number";var Kl=class extends er{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)Oe.slerpFlat(r,0,o,c-a,o,c,l);return r}},da=class extends Kn{InterpolantFactoryMethodLinear(t){return new Kl(this.times,this.values,this.getValueSize(),t)}};da.prototype.ValueTypeName="quaternion";da.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Kn{constructor(t,e,n){super(t,e,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Yo;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Ql=class extends Kn{};Ql.prototype.ValueTypeName="vector";var th=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let g=c[u],p=c[u+1];if(g.global&&(g.lastIndex=0),g.test(h))return p}return null}}},Kx=new th,eh=class{constructor(t){this.manager=t!==void 0?t:Kx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};eh.DEFAULT_MATERIAL_NAME="__DEFAULT";var pa=class extends Je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ma=class extends pa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},zc=new te,mf=new V,gf=new V,nh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Or,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;mf.setFromMatrixPosition(t.matrixWorld),e.position.copy(mf),gf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gf),e.updateMatrixWorld(),zc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ih=class extends nh{constructor(){super(new js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ga=class extends pa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new ih}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ei=class extends re{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Mh="\\[\\]\\.:\\/",Qx=new RegExp("["+Mh+"]","g"),bh="[^"+Mh+"]",tv="[^"+Mh.replace("\\.","")+"]",ev=/((?:WC+[\/:])*)/.source.replace("WC",bh),nv=/(WCOD+)?/.source.replace("WCOD",tv),iv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bh),sv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bh),rv=new RegExp("^"+ev+nv+iv+sv+"$"),ov=["material","materials","bones","map"],sh=class{constructor(t,e,n){let i=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Qx,"")}static parseTrackName(t){let e=rv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);ov.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=sh;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cy=new Float32Array(1);var xf=new te,xa=class{constructor(t,e,n=0,i=1/0){this.ray=new Zs(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return xf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xf),this}intersectObject(t,e=!0,n=[]){return rh(t,this,n,e),n.sort(vf),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)rh(t[i],this,n,e);return n.sort(vf),n}};function vf(s,t){return s.distance-t.distance}function rh(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)rh(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:oh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=oh);var Yi=class s{constructor(t,e,n){this.idx=t,this.base=e,this.ver=n||"",this.cell=40,this.stations=t.st.map(i=>({name:i[0],lon:i[1],lat:i[2],halt:!!i[3],x:0,z:0,on:[]})),this.clear()}clear(){this.edges=[],this.list=[],this.links=new Map,this.state=new Map,this.onEdge=new Map,this.grid=new Map,this.cells=new Map;for(let t of this.stations)t.on=[]}setOrigin(t){this.clear();let e=t.lat/1e7,n=Math.PI/180;this.raw={lat:e,lon:t.lon/1e7,kx:111412.88*Math.cos(e*n)-93.5*Math.cos(3*e*n),ky:111132.95-559.85*Math.cos(2*e*n),h0:0};for(let i of this.stations)i.x=this.X(i.lon),i.z=this.Z(i.lat);this.gen=(this.gen||0)+1}X(t){return(t/1e7-this.raw.lon)*this.raw.kx}Z(t){return-(t/1e7-this.raw.lat)*this.raw.ky}pts(t){let e=[],n=0,i=0;for(let r=0;r<t.length;r+=2)n+=t[r],i+=t[r+1],e.push([this.X(n),this.Z(i)]);return e}load(t,e,n,i){let r=this.gen,o=[];for(let[a,l,c]of this.idx.c)if(!(Math.max(Math.abs(this.X(l)-t),Math.abs(this.Z(c)-e))>n+this.idx.cs/2)){if(!this.cells.has(a)){let u={ok:0};this.cells.set(a,u),u.p=fetch(this.base+a+".json"+this.ver).then(d=>{if(!d.ok)throw new Error("HTTP "+d.status);return d.json()}).then(d=>{r===this.gen&&(u.ok=1,i(this.add(d),d))}).catch(()=>{r===this.gen&&(u.ok=-1,setTimeout(()=>{r===this.gen&&this.cells.delete(a)},5e3))})}this.cells.get(a).ok||o.push(this.cells.get(a).p)}return Promise.all(o)}add(t){let e=[];return t.e.forEach((n,i)=>{let r=t.g+i,o=this.pts(n.p),a=o.length,l=new Float64Array(a),c=new Float64Array(a),h=new Float64Array(a);for(let v=0;v<a;v++)l[v]=o[v][0],c[v]=o[v][1],v&&(h[v]=h[v-1]+Math.hypot(l[v]-l[v-1],c[v]-c[v-1]));let u=new Float64Array(a),d=Math.PI/180;for(let v=1;v<a;v++){let y=this.raw.lat-(c[v]+c[v-1])/2/this.raw.ky;u[v]=u[v-1]+Math.hypot((l[v]-l[v-1])*(111412.88*Math.cos(y*d)-93.5*Math.cos(3*y*d))/this.raw.kx,c[v]-c[v-1])}let g=h[a-1],p=v=>v/1e5*g,x=0,m=Float32Array.from(n.h,v=>(x+=v)/100);this.raw.h0||(this.raw.h0=Math.round(m[0]));for(let v=0;v<m.length;v++)m[v]-=this.raw.h0;let f={i:r,x:l,z:c,s:h,c:u,n:a,h:m,len:g,br:(n.br||[]).map(v=>v.map(p)),tu:(n.tu||[]).map(v=>v.map(p)),v:n.v.map(([v,y])=>[p(v),y]),main:n.m||0,el:!!n.el};if(this.edges[r]=f,this.list.push(f),e.push(f),n.a&&this.links.set(r*2,n.a),n.b&&this.links.set(r*2+1,n.b),n.st){let v=[];for(let[y,_]of n.st)v.push({st:y,s:p(_)}),this.stations[y].on.push({e:r,s:p(_)});this.onEdge.set(r,v)}for(let v=1;v<a;v++){let y=Math.ceil((h[v]-h[v-1])/20),_=null;for(let T=0;T<=y;T++){let M=Math.floor((l[v-1]+(l[v]-l[v-1])*T/y)/this.cell)+","+Math.floor((c[v-1]+(c[v]-c[v-1])*T/y)/this.cell);M!==_&&(_=M,this.grid.has(M)||this.grid.set(M,[]),this.grid.get(M).push([r,v,l[v-1],c[v-1],l[v],c[v]]))}}}),e}around(t,e,n){let i=Math.ceil(n/this.cell),r=Math.floor(t/this.cell),o=Math.floor(e/this.cell),a=[];for(let l=r-i;l<=r+i;l++)for(let c=o-i;c<=o+i;c++){let h=this.grid.get(l+","+c);if(h)for(let u of h)a.push(u)}return a}static segDist(t,e,n){let i=t[4]-t[2],r=t[5]-t[3],o=i*i+r*r||1e-9,a=((e-t[2])*i+(n-t[3])*r)/o;return a=a<0?0:a>1?1:a,Math.hypot(t[2]+i*a-e,t[3]+r*a-n)}zc(t,e){let n=this.edges[t],i=n.c;if(e<=0)return 0;if(e>=i[n.n-1])return n.len;let r=1,o=n.n-1;for(;r<o;){let a=r+o>>1;i[a]<e?r=a+1:o=a}return n.s[r-1]+(n.s[r]-n.s[r-1])*(e-i[r-1])/(i[r]-i[r-1]||1)}near(t,e,n,i=-1){let r=n;for(let o of this.around(t,e,n))if(o[0]!==i){let a=s.segDist(o,t,e);a<r&&(r=a)}return r}at(t,e,n={}){let i=this.edges[t],r=1,o=i.n-1;for(;r<o;){let c=r+o>>1;i.s[c]<e?r=c+1:o=c}let a=i.s[r]-i.s[r-1]||1e-9,l=(e-i.s[r-1])/a;return n.tx=(i.x[r]-i.x[r-1])/a,n.tz=(i.z[r]-i.z[r-1])/a,n.x=i.x[r-1]+(i.x[r]-i.x[r-1])*l,n.z=i.z[r-1]+(i.z[r]-i.z[r-1])*l,n}y(t,e){let n=this.edges[t],i=n.h.length-1,r=Math.max(0,Math.min(i-1e-6,e/n.len*i)),o=Math.floor(r);return n.h[o]+(n.h[o+1]-n.h[o])*(r-o)}yNear(t,e,n=60){let i=n,r=null;for(let o of this.around(t,e,n)){let a=s.segDist(o,t,e);if(a<i){i=a;let l=this.edges[o[0]],c=o[4]-o[2],h=o[5]-o[3],u=c*c+h*h||1e-9,d=Math.max(0,Math.min(1,((t-o[2])*c+(e-o[3])*h)/u));r=this.y(o[0],l.s[o[1]-1]+Math.sqrt(u)*d)}}return r}limit(t,e){let n=this.edges[t].v,i=n[0][1];for(let r of n)r[0]<=e&&(i=r[1]);return i}next(t){let e=this.links.get(t);if(!e)return-1;let n=e[Math.min(this.state.get(t)||0,e.length-1)];return this.edges[n>>1]?n:-2}move(t,e,n,i){let r=Math.abs(e),o=Math.sign(e);for(;r>0;){let a=t.d*o,l=this.edges[t.e],c=a>0?l.len-t.s:t.s;if(r<=c){t.s+=a*r,r=0;break}r-=c;let h=t.e*2+(a>0?1:0),u=this.next(h);if(u<0){t.s=a>0?l.len:0;break}let d=this.links.get(u);if(d){let p=d.indexOf(h);p>=0&&this.state.set(u,p)}n&&n(d&&d.length>1||this.links.get(h).length>1),t.e=u>>1;let g=u&1;t.s=g?this.edges[t.e].len:0,t.d=(g?-1:1)*o,i&&i(t)}return o*(Math.abs(e)-r)}ahead(t,e,n){let i=[],r=t.e,o=t.s,a=t.d*e,l=0;for(;l<n&&i.length<200;){let c=this.edges[r],h=a>0?c.len-o:o,u=r*2+(a>0?1:0),d=this.links.get(u)||null;i.push({e:r,from:o,sign:a,d0:l,len:h,key:u,opts:d}),l+=h;let g=this.next(u);if(g<0){i.open=g===-2;break}r=g>>1,a=g&1?-1:1,o=g&1?this.edges[r].len:0}return i}leftRight(t){let e=this.links.get(t),n=t>>1,i=t&1,r=this.edges[n],o=this.at(n,i?r.len:0),a=i?1:-1,l=o.tx*a,c=o.tz*a;return e.filter(h=>this.edges[h>>1]).map(h=>{let u=e.indexOf(h),d=this.edges[h>>1],g=Math.min(30,d.len),p=this.at(h>>1,h&1?d.len-g:g);return{i:u,a:Math.atan2(l*(p.z-o.z)-c*(p.x-o.x),l*(p.x-o.x)+c*(p.z-o.z))}}).sort((h,u)=>h.a-u.a)}};var ze=s=>new kt(s),ba=[[-14,ze("#04070f"),ze("#0b1220"),ze("#5b6fa8"),.42,.3],[-5,ze("#122146"),ze("#4a4a66"),ze("#6f7fb5"),.45,.42],[1,ze("#2c4f8c"),ze("#e79a62"),ze("#ff9a55"),1.7,.8],[10,ze("#2f6bb5"),ze("#dcc9a8"),ze("#ffd09a"),2.8,1],[28,ze("#2767b8"),ze("#bcd3e6"),ze("#fff0d8"),3.4,1.05],[65,ze("#1f5fb4"),ze("#b5d0e8"),ze("#fffaf0"),3.8,1.15]],Sa=class{constructor(t,e){this.scene=e,this.renderer=t,this.u={zen:{value:ze("#2767b8")},hor:{value:ze("#bcd3e6")},sunC:{value:ze("#fff")},sun:{value:new V(0,1,0)},t:{value:0},night:{value:0},cloud:{value:.5},sivo:{value:0}},this.den=172,this.obl=.5,this.sivo=0,this.vis=4e4,this.biela=0;let n=new Nn({uniforms:this.u,side:hn,depthWrite:!1,depthTest:!1,fog:!1,vertexShader:"varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position,1.0); gl_Position = p.xyww; }",fragmentShader:`varying vec3 d; uniform vec3 zen,hor,sunC,sun; uniform float t,night,cloud,sivo;
      float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
      float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      float fbm(vec2 p){ float a=0.5,s=0.0; for(int i=0;i<6;i++){ s+=a*n(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=0.5; } return s; }
      void main(){
        vec3 v=normalize(d); float y=max(v.y,0.0);
        vec3 c=mix(hor,zen,pow(smoothstep(0.0,0.75,y),0.55));
        float s=max(dot(v,sun),0.0);
        c+=sunC*(pow(s,8.0)*0.10+pow(s,64.0)*0.22)*(1.0-night*0.8);
        c+=sunC*smoothstep(0.99975,0.99990,s)*mix(14.0,2.0,night);
        if(v.y>0.015){
          vec2 q=v.xz/(v.y+0.12)*1.5+vec2(t*0.004,t*0.0015);
          float f=fbm(q+fbm(q*0.7)*0.6), k=smoothstep(1.0-cloud-0.06,1.0-cloud+0.26,f);
          float f2=fbm(q+sun.xz*0.12+fbm(q*0.7)*0.6);
          float lit=clamp(0.62+(f-f2)*mix(2.6,0.9,sivo),0.25,1.15);
          vec3 cc=mix(hor*0.62,mix(sunC,vec3(1.0),0.55)*1.12,lit)*mix(1.0,0.08,night);
          c=mix(c,cc,min(1.0,k+sivo)*smoothstep(0.015,mix(0.16,0.06,sivo),v.y)*mix(0.92,1.0,sivo));
        }
        if(night>0.3){ vec2 g=v.xz/(v.y+0.4)*220.0; float st=step(0.9975,h(floor(g)))*smoothstep(0.5,0.0,length(fract(g)-0.5)); c+=vec3(st)*night*(1.0-sivo)*smoothstep(0.05,0.3,v.y)*0.8; }
        gl_FragColor=vec4(c,1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});this.dome=new Xt(new tr(1,48,24),n),this.dome.frustumCulled=!1,this.dome.renderOrder=-1e3,e.add(this.dome),e.fog=new sa(12375014,5e-5),this.sun=new ga(16777215,3),this.sun.castShadow=!0,this.hemi=new ma(16777215,5925429,1),e.add(this.sun,this.sun.target,this.hemi);let i=this.sun.shadow;i.camera.near=1,i.camera.far=700,i.bias=-4e-4,i.normalBias=.05,this.pmrem=new Js(t),this.envScene=new Xi,this.envDome=new Xt(this.dome.geometry,n),this.envDome.frustumCulled=!1,this.envScene.add(this.envDome);let r=new Xt(new Qs(50,24).rotateX(-Math.PI/2),new De({color:4872746}));r.position.y=-2,this.envGround=r,this.envScene.add(r),this.dir=new V}shadow(t,e){let n=this.sun.shadow,i=n.camera;this.half=e,n.mapSize.set(t,t),i.left=i.bottom=-e,i.right=i.top=e,i.updateProjectionMatrix(),n.map&&(n.map.dispose(),n.map=null),this.tiene=t>0,this.sun.castShadow=this.tiene&&this.sivo<.8}setHour(t){this.hour=t;let e=49.1*Math.PI/180,n=-23.44*Math.cos((this.den+10)/365*6.2832)*Math.PI/180,i=(t-(this.den>88&&this.den<299?12.72:11.72))*15*Math.PI/180,r=Math.sin(e)*Math.sin(n)+Math.cos(e)*Math.cos(n)*Math.cos(i),o=Math.asin(r),a=Math.atan2(Math.sin(i),Math.cos(i)*Math.sin(e)-Math.tan(n)*Math.cos(e)),l=o*180/Math.PI,c=1;for(;c<ba.length-1&&ba[c][0]<l;)c++;let h=ba[c-1],u=ba[c],d=Math.min(1,Math.max(0,(l-h[0])/(u[0]-h[0])));this.u.zen.value.lerpColors(h[1],u[1],d),this.u.hor.value.lerpColors(h[2],u[2],d),this.u.sunC.value.lerpColors(h[3],u[3],d);let g=this.sivo,p=(f,v)=>{let y=(f.r*.3+f.g*.59+f.b*.11)*v;f.r+=(y*.95-f.r)*g,f.g+=(y*.99-f.g)*g,f.b+=(y*1.06-f.b)*g};p(this.u.hor.value,.78),p(this.u.zen.value,1.55),this.u.sivo.value=g,this.u.cloud.value=this.obl;let x=Math.max(0,1-this.vis/5e3);this.u.zen.value.lerp(this.u.hor.value,x),this.scene.fog.density=Math.max(5e-5,1.73/this.vis);let m=l<-4?.7:Math.max(o,.035);this.dir.set(-Math.sin(a)*Math.cos(m),Math.sin(m),Math.cos(a)*Math.cos(m)).normalize(),this.u.sun.value.copy(this.dir),this.night=this.u.night.value=Math.min(1,Math.max(0,(2-l)/8)),this.sun.color.copy(this.u.sunC.value),this.sun.intensity=(h[4]+(u[4]-h[4])*d)*(1-.92*g),this.sun.castShadow=this.tiene&&g<.8,this.hemi.color.lerpColors(this.u.zen.value,this.u.hor.value,.6).lerp(this._n||(this._n=new kt(4279142)),this.night*.55),this.hemi.intensity=(h[5]+(u[5]-h[5])*d)*1.25*(1+.8*g+Math.max(0,1-Math.abs(l-13)/20)*.75+this.night*(1.5+this.biela*1.4)),this.hemi.groundColor.setHex(5925429).lerp(this._w||(this._w=new kt(11187396)),this.biela),this.scene.fog.color.copy(this.u.hor.value).lerp(this.u.zen.value,.22),this.envGround.material.color.setHex(4872746).lerp(this._w,this.biela*.8).multiplyScalar(.12+.88*(1-this.night)),this.env&&this.env.dispose(),this.env=this.pmrem.fromScene(this.envScene,0,.1,100),this.scene.environment=this.env.texture,this.scene.environmentIntensity=.45}update(t,e){this.u.t.value+=e;let n=this.half*2/this.sun.shadow.mapSize.x*8,i=t.getWorldDirection(this._f||(this._f=new V)).setY(0).normalize(),r=Math.round((t.position.x+i.x*this.half*.7)/n)*n,o=Math.round((t.position.z+i.z*this.half*.7)/n)*n;this.sun.target.position.set(r,Math.round(t.position.y-2),o),this.sun.position.copy(this.dir).multiplyScalar(350).add(this.sun.target.position)}};var ai={dom:"Dom",stanica:"Stani\u010Dn\xE1 budova",stoziar:"Trak\u010Dn\xFD sto\u017Eiar",znacka:"Zna\u010Dka pri trati",lampa:"Pouli\u010Dn\xE1 lampa",strom:"Strom",lavicka:"Lavi\u010Dka",lampast:"Lampa na n\xE1stupi\u0161ti",tabula:"Tabu\u013Ea s n\xE1zvom stanice",pristresok:"Pr\xEDstre\u0161ok",strecha:"Strecha n\xE1stupi\u0161\u0165a",zastavka:"Autobusov\xE1 zast\xE1vka",stlp:"Elektrick\xFD st\u013Ap",kontajner:"Kontajnery",most:"\u017Delezni\u010Dn\xFD most",cmost:"Cestn\xFD most",tunel:"Tunel",zarazadlo:"Zar\xE1\u017Eadlo",auto:"Zaparkovan\xE9 auto",balik:"Bal\xEDk slamy",nastupiste:"N\xE1stupi\u0161te",navestidlo:"N\xE1vestidlo",priecestie:"Priecestie",kolaj:"Ko\u013Eaj"},Gf=["lavicka","lampast","tabula","pristresok","strecha"],Wf=["zastavka","stlp","kontajner"],Sh=["dom","stanica","stoziar","znacka","lampa","strom",...Gf,...Wf],An={kolaje:1,trakcia:2,navestidla:3,stanice:4,domy:5,stromy:6,upravy:7},rr=5e3,Ea=20,Eh=s=>Math.floor(s[0]/1e7*Ea)+"_"+Math.floor(s[1]/1e7*Ea),Zr=class{constructor(t,e,n){this.net=t,this.zoz=e||{},this.url=n||"",this.stv=new Map,this.nastav([])}nastav(t){this.U=new Map,this.g=new Map;for(let e of t)this.pridaj(e)}bunky(t){let e=Math.max(2,t.r||0),n=e/72e3*1e7,i=e/111e3*1e7,r=[];for(let o=Math.floor((t.p[0]-n)/rr);o<=Math.floor((t.p[0]+n)/rr);o++)for(let a=Math.floor((t.p[1]-i)/rr);a<=Math.floor((t.p[1]+i)/rr);a++)r.push(o+","+a);return r}pridaj(t){this.odober(t.k),this.U.set(t.k,t);for(let e of this.bunky(t))this.g.has(e)||this.g.set(e,[]),this.g.get(e).push(t)}odober(t){let e=this.U.get(t);if(!e)return null;this.U.delete(t);for(let n of this.bunky(e)){let i=(this.g.get(n)||[]).filter(r=>r.k!==t);i.length?this.g.set(n,i):this.g.delete(n)}return e}gps(t,e){let n=this.net.raw;return[Math.round((n.lon+t/n.kx)*1e7),Math.round((n.lat-e/n.ky)*1e7)]}naj(t,e,n){if(!this.g.size)return null;let[i,r]=this.gps(e,n),o=this.g.get(Math.floor(i/rr)+","+Math.floor(r/rr));if(!o)return null;let a=this.net.raw;for(let l of o)if(l.t==="skry"&&l.d===t&&Math.hypot((l.p[0]-i)/1e7*a.kx,(l.p[1]-r)/1e7*a.ky)<=(l.r||1.6))return l;return null}skr(t,e,n){return!!this.naj(t,e,n)}load(t,e,n,i){let r=[];for(let o in this.zoz){if(this.stv.has(o))continue;let[a,l]=o.split("_").map(Number),c=this.net.X((a+.5)/Ea*1e7),h=this.net.Z((l+.5)/Ea*1e7);Math.max(Math.abs(c-t),Math.abs(h-e))>n+3e3||(this.stv.set(o,1),r.push(fetch(this.url+o+"?v="+this.zoz[o]).then(u=>{if(!u.ok)throw new Error(u.status);return u.json()}).then(u=>{for(let d of u)this.pridaj(d);i&&i(u)}).catch(()=>{setTimeout(()=>this.stv.delete(o),8e3)})))}return Promise.all(r)}};function wh(s,t,e,n=1e9,i=0,r=0){for(let o of e){let a=s.net.X(o.p[0]),l=s.net.Z(o.p[1]);Math.hypot(a-i,l-r)<n&&av(s,t,a,l,(o.r||1)+(Gf.includes(o.d)?30:6))}t.okolie&&e.some(o=>Wf.includes(o.d))&&t.okolie.obnov()}function av(s,t,e,n,i=2){for(let o=Math.floor((e-i)/200);o<=Math.floor((e+i)/200);o++)for(let a=Math.floor((n-i)/200);a<=Math.floor((n+i)/200);a++){let l=o+","+a,c=s.loaded.get(l);c&&(s.dispose(c),s.loaded.delete(l));let h=t.ch.get(l);h&&(t.drop(h),t.ch.delete(l))}t.trees.last=null}var Zi=new kt,ge=class{constructor(){this.p=[],this.n=[],this.c=[]}tri(t,e,n,i,r){if(!r){let o=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],a=[n[0]-t[0],n[1]-t[1],n[2]-t[2]];r=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];let l=Math.hypot(...r)||1;r=[r[0]/l,r[1]/l,r[2]/l]}Zi.set(i);for(let o of[t,e,n])this.p.push(o[0],o[1],o[2]),this.n.push(r[0],r[1],r[2]),this.c.push(Zi.r,Zi.g,Zi.b)}quad(t,e,n,i,r){this.tri(t,e,n,r),this.tri(t,n,i,r)}geo(t,e,n){let i=t.index?t.toNonIndexed():t;n&&(i=(i===t?t.clone():i).applyMatrix4(n));let r=i.attributes.position,o=i.attributes.normal;Zi.set(e);for(let a=0;a<r.count;a++)this.p.push(r.getX(a),r.getY(a),r.getZ(a)),this.n.push(o.getX(a),o.getY(a),o.getZ(a)),this.c.push(Zi.r,Zi.g,Zi.b);return this}box(t,e,n,i,r,o,a,l=0,c=0){return this.geo(new xn(i,r,o),a,new te().makeRotationFromEuler(new $e(c,l,0,"YXZ")).setPosition(t,e,n))}rod(t,e,n,i,r=6){let o=new V(...t),a=new V(...e),l=a.clone().sub(o),c=l.length();return this.geo(new On(n,n,c,r),i,new te().compose(o.add(a).multiplyScalar(.5),new Oe().setFromUnitVectors(new V(0,1,0),l.normalize()),new V(1,1,1)))}get empty(){return!this.p.length}build(){let t=new re;return t.setAttribute("position",new St(this.p,3)),t.setAttribute("normal",new St(this.n,3)),t.setAttribute("color",new St(this.c,3)),t}};var Ah=(s,t=64,e=64)=>{let n=document.createElement("canvas");n.width=t,n.height=e,s(n.getContext("2d"),t,e);let i=new Be(n);return i.colorSpace=Me,i},$r=Ah(s=>{let t=s.createRadialGradient(32,32,1,32,32,31);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,255,255,.55)"),t.addColorStop(.5,"rgba(255,255,255,.14)"),t.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=t,s.fillRect(0,0,64,64)}),Xf=Ah((s,t,e)=>{for(let n=0;n<e;n++){let i=1-n/e,r=(.16+.34*i)*t,o=s.createLinearGradient(t/2-r,0,t/2+r,0),a=Math.pow(1-i,1.4)*.8;o.addColorStop(0,"rgba(255,240,210,0)"),o.addColorStop(.5,`rgba(255,240,210,${a})`),o.addColorStop(1,"rgba(255,240,210,0)"),s.fillStyle=o,s.fillRect(0,n,t,1)}},64,128),cv=Ah((s,t,e)=>{for(let n=0;n<9;n++){let i=(n+.5)*t/9;for(let r=0;r<e;r++){let o=r/e;s.fillStyle=`rgba(255,214,150,${.75*(1-o)**1.6})`,s.fillRect(i-t/26*(1+o*.7),r,t/13*(1+o*.7),1)}}},256,64),$i=s=>({transparent:!0,depthWrite:!1,blending:qo,fog:!1,...s}),Uy=new Hr($i({map:$r,color:16773327})),ky=new Hr($i({map:$r,color:16722456})),Ny=new De($i({map:Xf,side:Ne})),Fy=new De($i({map:cv,side:Ne,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),Oy=(()=>{let s=[],t=[],e=[];for(let i of[-1,1]){let r=s.length/3;s.push(i*1.5,-.12,-11,i*1.5,-.12,11,i*5.6,-.5,11,i*5.6,-.5,-11),t.push(0,1,1,1,1,0,0,0),e.push(r,r+1,r+2,r,r+2,r+3)}let n=new re;return n.setAttribute("position",new St(s,3)),n.setAttribute("uv",new St(t,2)),n.setIndex(e),n})();var By=new V;function qf(s,t){let e=new un(4.6,17).rotateX(-Math.PI/2).translate(0,.09,-8.8),n=new Tn(e,new De($i({map:Xf,opacity:.5,side:Ne,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),t);n.count=0,n.frustumCulled=!1,n.renderOrder=2;let i=new re,r=new Float32Array(t*12),o=new Float32Array(t*12);i.setAttribute("position",new Fe(r,3)),i.setAttribute("color",new Fe(o,3)),i.setDrawRange(0,0);let a=new Ks({map:$r,size:1.7,vertexColors:!0,...$i({})});a.onBeforeCompile=u=>{u.vertexShader=u.vertexShader.replace("#include <logdepthbuf_vertex>",`gl_PointSize=max(gl_PointSize,4.0);
#include <logdepthbuf_vertex>`)};let l=new Vr(i,a);l.frustumCulled=!1,s.add(n,l);let c=0,h=0;return{zac(u,d){c=h=0;for(let g of[n,l])g.position.set(u,0,d)},auto(u,d,g,p,x,m,f,v,y){if(c>=t)return;n.setMatrixAt(c++,u);let _=(v*x+y*m)/(Math.hypot(v,y)||1),T=_>0,M=T?1:-1,E=Math.min(1,Math.abs(_)*1.6);for(let w of[-.66,.66])r.set([d+x*f*M-m*w,g+(T?.66:.8),p+m*f*M+x*w],h*3),o.set(T?[E,E*.92,E*.74]:[E*.75,E*.08,E*.04],h*3),h++},hotovo(){n.count=c,n.instanceMatrix.needsUpdate=!0,i.setDrawRange(0,h),i.attributes.position.needsUpdate=i.attributes.color.needsUpdate=!0}}}var wa=new Ks({map:$r,color:16763267,size:6,...$i({})});wa.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <logdepthbuf_vertex>",`gl_PointSize=max(gl_PointSize,7.0);
#include <logdepthbuf_vertex>`)};var Th=new De($i({map:$r,color:16758629,opacity:.42,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));function Ta(s){let t=new Le,e=new Float32Array(s.length*3),n=[],i=[],r=[],o=9;s.forEach(([h,u,d,g],p)=>{e.set([h,u,d],p*3);let x=n.length/3;Array.isArray(g[0])?n.push(...g[0],...g[1],...g[2],...g[3]):n.push(h-o,g[0]+.14,d-o,h+o,g[1]+.14,d-o,h+o,g[2]+.14,d+o,h-o,g[3]+.14,d+o),i.push(0,0,1,0,1,1,0,1),r.push(x,x+2,x+1,x,x+3,x+2)});let a=new re;a.setAttribute("position",new Fe(e,3));let l=new re;l.setAttribute("position",new St(n,3)),l.setAttribute("uv",new St(i,2)),l.setIndex(r);let c=new Xt(l,Th);return c.renderOrder=1,t.add(new Vr(a,wa),c),t}function Yf(s){let t=s>.35;wa.visible=Th.visible=t,wa.opacity=Math.min(1,s*1.1),Th.opacity=s*.95}var Zf=s=>s<4.5?.05:s<7.5?.05+(s-4.5)/3*.35:s<15?.16:s<18?.16+(s-15)/3*.44:s<21.5?.6:.6-(s-21.5)/2.5*.52;function Qn(s,t){this.x=s,this.y=t}Qn.prototype={clone(){return new Qn(this.x,this.y)},add(s){return this.clone()._add(s)},sub(s){return this.clone()._sub(s)},multByPoint(s){return this.clone()._multByPoint(s)},divByPoint(s){return this.clone()._divByPoint(s)},mult(s){return this.clone()._mult(s)},div(s){return this.clone()._div(s)},rotate(s){return this.clone()._rotate(s)},rotateAround(s,t){return this.clone()._rotateAround(s,t)},matMult(s){return this.clone()._matMult(s)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(s){return this.x===s.x&&this.y===s.y},dist(s){return Math.sqrt(this.distSqr(s))},distSqr(s){let t=s.x-this.x,e=s.y-this.y;return t*t+e*e},angle(){return Math.atan2(this.y,this.x)},angleTo(s){return Math.atan2(this.y-s.y,this.x-s.x)},angleWith(s){return this.angleWithSep(s.x,s.y)},angleWithSep(s,t){return Math.atan2(this.x*t-this.y*s,this.x*s+this.y*t)},_matMult(s){let t=s[0]*this.x+s[1]*this.y,e=s[2]*this.x+s[3]*this.y;return this.x=t,this.y=e,this},_add(s){return this.x+=s.x,this.y+=s.y,this},_sub(s){return this.x-=s.x,this.y-=s.y,this},_mult(s){return this.x*=s,this.y*=s,this},_div(s){return this.x/=s,this.y/=s,this},_multByPoint(s){return this.x*=s.x,this.y*=s.y,this},_divByPoint(s){return this.x/=s.x,this.y/=s.y,this},_unit(){return this._div(this.mag()),this},_perp(){let s=this.y;return this.y=this.x,this.x=-s,this},_rotate(s){let t=Math.cos(s),e=Math.sin(s),n=t*this.x-e*this.y,i=e*this.x+t*this.y;return this.x=n,this.y=i,this},_rotateAround(s,t){let e=Math.cos(s),n=Math.sin(s),i=t.x+e*(this.x-t.x)-n*(this.y-t.y),r=t.y+n*(this.x-t.x)+e*(this.y-t.y);return this.x=i,this.y=r,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:Qn};Qn.convert=function(s){if(s instanceof Qn)return s;if(Array.isArray(s))return new Qn(+s[0],+s[1]);if(s.x!==void 0&&s.y!==void 0)return new Qn(+s.x,+s.y);throw new Error("Expected [x, y] or {x, y} point format")};var Aa=class{constructor(t,e,n,i,r){for(this.properties=Object.create(null),this.extent=n,this.type=0,this.id=void 0,this._pbf=t,this._geometry=-1,this._keys=i,this._values=r;t.pos<e;){let o=t.readVarint();if(o===8)this.id=t.readVarint();else if(o===18){let a=t.readVarint()+t.pos;for(;t.pos<a;){let l=i[t.readVarint()],c=r[t.readVarint()];this.properties[l]=c}}else o===24?this.type=t.readVarint():(o===34&&(this._geometry=t.pos),t.skip(o))}}loadGeometry(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=[],i,r=1,o=0,a=0,l=0;for(;t.pos<e;){if(o<=0){let c=t.readVarint();if(r=c&7,o=c>>3,o===0)continue}if(o--,r===1)a+=t.readSVarint(),l+=t.readSVarint(),i&&n.push(i),i=[new Qn(a,l)];else if(r===2)a+=t.readSVarint(),l+=t.readSVarint(),i&&i.push(new Qn(a,l));else if(r===7)i&&i.push(i[0].clone());else throw new Error(`unknown command ${r}`)}return i&&n.push(i),n}bbox(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=1,i=0,r=0,o=0,a=1/0,l=-1/0,c=1/0,h=-1/0;for(;t.pos<e;){if(i<=0){let u=t.readVarint();if(n=u&7,i=u>>3,i===0)continue}if(i--,n===1||n===2)r+=t.readSVarint(),o+=t.readSVarint(),r<a&&(a=r),r>l&&(l=r),o<c&&(c=o),o>h&&(h=o);else if(n!==7)throw new Error(`unknown command ${n}`)}return[a,c,l,h]}toGeoJSON(t,e,n){let i=this.extent*Math.pow(2,n),r=this.extent*t,o=this.extent*e,a=this.loadGeometry();function l(d){return[(d.x+r)*360/i-180,360/Math.PI*Math.atan(Math.exp((1-(d.y+o)*2/i)*Math.PI))-90]}function c(d){return d.map(l)}let h;if(this.type===1){let d=[];for(let p of a)d.push(p[0]);let g=c(d);h=d.length===1?{type:"Point",coordinates:g[0]}:{type:"MultiPoint",coordinates:g}}else if(this.type===2){let d=a.map(c);h=d.length===1?{type:"LineString",coordinates:d[0]}:{type:"MultiLineString",coordinates:d}}else if(this.type===3){let d=lv(a),g=[];for(let p of d)g.push(p.map(c));h=g.length===1?{type:"Polygon",coordinates:g[0]}:{type:"MultiPolygon",coordinates:g}}else throw new Error("unknown feature type");let u={type:"Feature",geometry:h,properties:this.properties};return this.id!=null&&(u.id=this.id),u}};Aa.types=["Unknown","Point","LineString","Polygon"];function lv(s){let t=s.length;if(t<=1)return[s];let e=[],n,i;for(let r=0;r<t;r++){let o=hv(s[r]);o!==0&&(i===void 0&&(i=o<0),i===o<0?(n&&e.push(n),n=[s[r]]):n&&n.push(s[r]))}return n&&e.push(n),e}function hv(s){let t=0;for(let e=0,n=s.length,i=n-1,r,o;e<n;i=e++)r=s[e],o=s[i],t+=(o.x-r.x)*(r.y+o.y);return t}var Rh=class{constructor(t,e){for(this.version=1,this.name="",this.extent=4096,this.length=0,this._pbf=t,this._keys=[],this._values=[],this._features=[],e===void 0&&(e=t.length);t.pos<e;){let n=t.readVarint();n===10?this.name=t.readString():n===18?(this._features.push(t.pos),t.skip(n)):n===26?this._keys.push(t.readString()):n===34?this._values.push(uv(t)):n===40?this.extent=t.readVarint():n===120?this.version=t.readVarint():t.skip(n)}this.length=this._features.length}feature(t){if(t<0||t>=this._features.length)throw new Error("feature index out of bounds");this._pbf.pos=this._features[t];let e=this._pbf.readVarint()+this._pbf.pos;return new Aa(this._pbf,e,this.extent,this._keys,this._values)}};function uv(s){let t=null,e=s.readVarint()+s.pos;for(;s.pos<e;){let n=s.readVarint();t=n===10?s.readString():n===21?s.readFloat():n===25?s.readDouble():n===32?s.readVarint64():n===40?s.readVarint():n===48?s.readSVarint():n===56?s.readBoolean():(s.skip(n),null)}if(t==null)throw new Error("unknown feature value");return t}var Ra=class{constructor(t,e=t.length){let n=Object.create(null);for(;t.pos<e;){let i=t.readVarint();if(i===26){let r=new Rh(t,t.readVarint()+t.pos);r.length&&(n[r.name]=r)}else t.skip(i)}this.layers=n}};var $f=23283064365386963e-26,fv=12,jf=typeof TextDecoder>"u"?null:new TextDecoder("utf-8"),Ch=0,Ca=1,jr=2,Pa=5,Jr=class{constructor(t=new Uint8Array(16)){this.buf=ArrayBuffer.isView(t)?t:new Uint8Array(t),this.dataView=new DataView(this.buf.buffer),this.pos=0,this.type=0,this.length=this.buf.length}readFields(t,e,n=this.length){for(;this.pos<n;){let i=this.readVarint(),r=i>>3,o=this.pos;this.type=i&7,t(r,e,this),this.pos===o&&this.skip(i)}return e}readMessage(t,e){return this.readFields(t,e,this.readVarint()+this.pos)}readFixed32(){let t=this.dataView.getUint32(this.pos,!0);return this.pos+=4,t}readSFixed32(){let t=this.dataView.getInt32(this.pos,!0);return this.pos+=4,t}readFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getUint32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readSFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getInt32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readFloat(){let t=this.dataView.getFloat32(this.pos,!0);return this.pos+=4,t}readDouble(){let t=this.dataView.getFloat64(this.pos,!0);return this.pos+=8,t}readVarint(t){let e=this.buf,n,i;return i=e[this.pos++],n=i&127,i<128||(i=e[this.pos++],n|=(i&127)<<7,i<128)||(i=e[this.pos++],n|=(i&127)<<14,i<128)||(i=e[this.pos++],n|=(i&127)<<21,i<128)?n:(i=e[this.pos],n|=(i&15)<<28,dv(n,t,this))}readVarint64(){return this.readVarint(!0)}readSVarint(){let t=this.readVarint();return t%2===1?(t+1)/-2:t/2}readBoolean(){return!!this.readVarint()}readString(){let t=this.readVarint()+this.pos,e=this.pos;return this.pos=t,t-e>=fv&&jf?jf.decode(this.buf.subarray(e,t)):Tv(this.buf,e,t)}readBytes(){let t=this.readVarint()+this.pos,e=this.buf.subarray(this.pos,t);return this.pos=t,e}readPackedVarint(t=[],e){let n=this.readPackedEnd();for(;this.pos<n;)t.push(this.readVarint(e));return t}readPackedSVarint(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSVarint());return t}readPackedBoolean(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readBoolean());return t}readPackedFloat(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFloat());return t}readPackedDouble(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readDouble());return t}readPackedFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed32());return t}readPackedSFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed32());return t}readPackedFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed64());return t}readPackedSFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed64());return t}readPackedEnd(){return this.type===jr?this.readVarint()+this.pos:this.pos+1}skip(t){let e=t&7;if(e===Ch)for(;this.buf[this.pos++]>127;);else if(e===jr)this.pos=this.readVarint()+this.pos;else if(e===Pa)this.pos+=4;else if(e===Ca)this.pos+=8;else throw new Error(`Unimplemented type: ${e}`)}writeTag(t,e){this.writeVarint(t<<3|e)}realloc(t){let e=this.length||16;for(;e<this.pos+t;)e*=2;if(e!==this.length){let n=new Uint8Array(e);n.set(this.buf),this.buf=n,this.dataView=new DataView(n.buffer),this.length=e}}finish(){return this.length=this.pos,this.pos=0,this.buf.subarray(0,this.length)}writeFixed32(t){this.realloc(4),this.dataView.setInt32(this.pos,t,!0),this.pos+=4}writeSFixed32(t){this.realloc(4),this.dataView.setInt32(this.pos,t,!0),this.pos+=4}writeFixed64(t){this.realloc(8),this.dataView.setInt32(this.pos,t&-1,!0),this.dataView.setInt32(this.pos+4,Math.floor(t*$f),!0),this.pos+=8}writeSFixed64(t){this.realloc(8),this.dataView.setInt32(this.pos,t&-1,!0),this.dataView.setInt32(this.pos+4,Math.floor(t*$f),!0),this.pos+=8}writeVarint(t){if(t=+t||0,t>268435455||t<0){pv(t,this);return}this.realloc(4),this.buf[this.pos++]=t&127|(t>127?128:0),!(t<=127)&&(this.buf[this.pos++]=(t>>>=7)&127|(t>127?128:0),!(t<=127)&&(this.buf[this.pos++]=(t>>>=7)&127|(t>127?128:0),!(t<=127)&&(this.buf[this.pos++]=t>>>7&127)))}writeSVarint(t){this.writeVarint(t<0?-t*2-1:t*2)}writeBoolean(t){this.writeVarint(+t)}writeString(t){t=String(t),this.realloc(t.length*4),this.pos++;let e=this.pos;this.pos=Av(this.buf,t,this.pos);let n=this.pos-e;n>=128&&Jf(e,n,this),this.pos=e-1,this.writeVarint(n),this.pos+=n}writeFloat(t){this.realloc(4),this.dataView.setFloat32(this.pos,t,!0),this.pos+=4}writeDouble(t){this.realloc(8),this.dataView.setFloat64(this.pos,t,!0),this.pos+=8}writeBytes(t){let e=t.length;this.writeVarint(e),this.realloc(e);for(let n=0;n<e;n++)this.buf[this.pos++]=t[n]}writeRawMessage(t,e){this.pos++;let n=this.pos;t(e,this);let i=this.pos-n;i>=128&&Jf(n,i,this),this.pos=n-1,this.writeVarint(i),this.pos+=i}writeMessage(t,e,n){this.writeTag(t,jr),this.writeRawMessage(e,n)}writePackedVarint(t,e){e.length&&this.writeMessage(t,xv,e)}writePackedSVarint(t,e){e.length&&this.writeMessage(t,vv,e)}writePackedBoolean(t,e){e.length&&this.writeMessage(t,Mv,e)}writePackedFloat(t,e){e.length&&this.writeMessage(t,yv,e)}writePackedDouble(t,e){e.length&&this.writeMessage(t,_v,e)}writePackedFixed32(t,e){e.length&&this.writeMessage(t,bv,e)}writePackedSFixed32(t,e){e.length&&this.writeMessage(t,Sv,e)}writePackedFixed64(t,e){e.length&&this.writeMessage(t,Ev,e)}writePackedSFixed64(t,e){e.length&&this.writeMessage(t,wv,e)}writeBytesField(t,e){this.writeTag(t,jr),this.writeBytes(e)}writeFixed32Field(t,e){this.writeTag(t,Pa),this.writeFixed32(e)}writeSFixed32Field(t,e){this.writeTag(t,Pa),this.writeSFixed32(e)}writeFixed64Field(t,e){this.writeTag(t,Ca),this.writeFixed64(e)}writeSFixed64Field(t,e){this.writeTag(t,Ca),this.writeSFixed64(e)}writeVarintField(t,e){this.writeTag(t,Ch),this.writeVarint(e)}writeSVarintField(t,e){this.writeTag(t,Ch),this.writeSVarint(e)}writeStringField(t,e){this.writeTag(t,jr),this.writeString(e)}writeFloatField(t,e){this.writeTag(t,Pa),this.writeFloat(e)}writeDoubleField(t,e){this.writeTag(t,Ca),this.writeDouble(e)}writeBooleanField(t,e){this.writeVarintField(t,+e)}};function dv(s,t,e){let n=e.buf,i,r;if(r=n[e.pos++],i=(r&112)>>4,r<128||(r=n[e.pos++],i|=(r&127)<<3,r<128)||(r=n[e.pos++],i|=(r&127)<<10,r<128)||(r=n[e.pos++],i|=(r&127)<<17,r<128)||(r=n[e.pos++],i|=(r&127)<<24,r<128)||(r=n[e.pos++],i|=(r&1)<<31,r<128))return or(s,i,t);throw new Error("Expected varint not more than 10 bytes")}function or(s,t,e){return e?t*4294967296+(s>>>0):(t>>>0)*4294967296+(s>>>0)}function pv(s,t){let e,n;if(s>=0?(e=s%4294967296|0,n=s/4294967296|0):(e=~(-s%4294967296),n=~(-s/4294967296),e^4294967295?e=e+1|0:(e=0,n=n+1|0)),s>=18446744073709552e3||s<-18446744073709552e3)throw new Error("Given varint doesn't fit into 10 bytes");t.realloc(10),mv(e,n,t),gv(n,t)}function mv(s,t,e){e.buf[e.pos++]=s&127|128,s>>>=7,e.buf[e.pos++]=s&127|128,s>>>=7,e.buf[e.pos++]=s&127|128,s>>>=7,e.buf[e.pos++]=s&127|128,s>>>=7,e.buf[e.pos]=s&127}function gv(s,t){let e=(s&7)<<4;t.buf[t.pos++]|=e|((s>>>=3)?128:0),s&&(t.buf[t.pos++]=s&127|((s>>>=7)?128:0),s&&(t.buf[t.pos++]=s&127|((s>>>=7)?128:0),s&&(t.buf[t.pos++]=s&127|((s>>>=7)?128:0),s&&(t.buf[t.pos++]=s&127|((s>>>=7)?128:0),s&&(t.buf[t.pos++]=s&127)))))}function Jf(s,t,e){let n=t<=16383?1:t<=2097151?2:t<=268435455?3:Math.floor(Math.log(t)/(Math.LN2*7));e.realloc(n);for(let i=e.pos-1;i>=s;i--)e.buf[i+n]=e.buf[i]}function xv(s,t){for(let e=0;e<s.length;e++)t.writeVarint(s[e])}function vv(s,t){for(let e=0;e<s.length;e++)t.writeSVarint(s[e])}function yv(s,t){for(let e=0;e<s.length;e++)t.writeFloat(s[e])}function _v(s,t){for(let e=0;e<s.length;e++)t.writeDouble(s[e])}function Mv(s,t){for(let e=0;e<s.length;e++)t.writeBoolean(s[e])}function bv(s,t){for(let e=0;e<s.length;e++)t.writeFixed32(s[e])}function Sv(s,t){for(let e=0;e<s.length;e++)t.writeSFixed32(s[e])}function Ev(s,t){for(let e=0;e<s.length;e++)t.writeFixed64(s[e])}function wv(s,t){for(let e=0;e<s.length;e++)t.writeSFixed64(s[e])}function Tv(s,t,e){let n="",i=t;for(;i<e;){let r=s[i],o=null,a=r>239?4:r>223?3:r>191?2:1;if(i+a>e)break;let l,c,h;a===1?r<128&&(o=r):a===2?(l=s[i+1],(l&192)===128&&(o=(r&31)<<6|l&63,o<=127&&(o=null))):a===3?(l=s[i+1],c=s[i+2],(l&192)===128&&(c&192)===128&&(o=(r&15)<<12|(l&63)<<6|c&63,(o<=2047||o>=55296&&o<=57343)&&(o=null))):a===4&&(l=s[i+1],c=s[i+2],h=s[i+3],(l&192)===128&&(c&192)===128&&(h&192)===128&&(o=(r&15)<<18|(l&63)<<12|(c&63)<<6|h&63,(o<=65535||o>=1114112)&&(o=null))),o===null?(o=65533,a=1):o>65535&&(o-=65536,n+=String.fromCharCode(o>>>10&1023|55296),o=56320|o&1023),n+=String.fromCharCode(o),i+=a}return n}function Av(s,t,e){for(let n=0,i,r;n<t.length;n++){if(i=t.charCodeAt(n),i>55295&&i<57344)if(r)if(i<56320){s[e++]=239,s[e++]=191,s[e++]=189,r=i;continue}else i=r-55296<<10|i-56320|65536,r=null;else{i>56319||n+1===t.length?(s[e++]=239,s[e++]=191,s[e++]=189):r=i;continue}else r&&(s[e++]=239,s[e++]=191,s[e++]=189,r=null);i<128?s[e++]=i:(i<2048?s[e++]=i>>6|192:(i<65536?s[e++]=i>>12|224:(s[e++]=i>>18|240,s[e++]=i>>12&63|128),s[e++]=i>>6&63|128),s[e++]=i&63|128)}return e}var Rv="https://tiles.openfreemap.org/planet",Cv="https://tiles.mapterhorn.com",Pv={landcover:1,landuse:1,water:1,waterway:1,transportation:1,building:1,poi:1},Ia=class{constructor(t){this.lat0=t.lat,this.lon0=t.lon,this.kx=t.kx,this.ky=t.ky,this.h0=t.h0,this.v=new Map,this.d=new Map,this.bytes=0,this.fail=0,this.tpl=fetch(Rv).then(e=>e.json()).then(e=>e.tiles[0]).catch(()=>null)}tx(t,e){return(this.lon0+t/this.kx+180)/360*2**e}ty(t,e){let n=(this.lat0-t/this.ky)*Math.PI/180;return(1-Math.asinh(Math.tan(n))/Math.PI)/2*2**e}mx(t,e){return(t/2**e*360-180-this.lon0)*this.kx}mz(t,e){return-(Math.atan(Math.sinh(Math.PI*(1-2*t/2**e)))*180/Math.PI-this.lat0)*this.ky}get(t,e,n,i,r){let o=n+"/"+i+"/"+r,a=t.get(o);if(!a){a={ok:0,x:i,y:r,z:n,at:performance.now()},t.set(o,a);let l=c=>this[e](n,i,r).then(h=>{a.data=h,a.ok=1}).catch(h=>{if(c<2&&!/404/.test(h.message))return new Promise(u=>setTimeout(u,1500*(c+1))).then(()=>l(c+1));a.ok=-1,this.fail++});a.p=l(0)}return a}vec(t,e,n){return this.get(this.v,"loadVec",t,e,n)}dem(t,e,n){return this.get(this.d,"loadDem",t,e,n)}async loadDem(t,e,n){let i=await fetch(`${Cv}/${t}/${e}/${n}.webp`);if(!i.ok&&t===14){let d=this.dem(12,e>>2,n>>2);if(await d.p,d.ok!==1)throw new Error("404");let g=d.data.h,p=(e&3)*128,x=(n&3)*128;return{up:1,at:(m,f)=>{let v=Math.min(510.99,p+m/4),y=Math.min(510.99,x+f/4),_=Math.floor(v),T=Math.floor(y),M=v-_,E=y-T,w=T*512+_;return(g[w]*(1-M)+g[w+1]*M)*(1-E)+(g[w+512]*(1-M)+g[w+513]*M)*E}}}if(!i.ok)throw new Error("HTTP "+i.status);let r=await i.blob();this.bytes+=r.size;let o=await createImageBitmap(r,{colorSpaceConversion:"none",premultiplyAlpha:"none"}),a=o.width,l=document.createElement("canvas");l.width=l.height=a;let c=l.getContext("2d",{willReadFrequently:!0});c.drawImage(o,0,0),o.close();let h=c.getImageData(0,0,a,a).data,u=new Float32Array(a*a);for(let d=0;d<u.length;d++)u[d]=h[d*4]*256+h[d*4+1]+h[d*4+2]/256-32768-this.h0;if(t===14)for(let d=0;d<2;d++){let g=new Float32Array(a),p=d?a:1,x=d?1:a;for(let m=0;m<a;m++){for(let f=0;f<a;f++)g[f]=u[m*x+f*p];for(let f=0;f<a;f++){let v=y=>g[y<0?0:y>=a?a-1:y];u[m*x+f*p]=(v(f-3)+v(f-2)*2+v(f-1)*3+g[f]*4+v(f+1)*3+v(f+2)*2+v(f+3))/16}}}return{n:a,h:u}}async loadVec(t,e,n){let i=await this.tpl;if(!i)throw new Error("404 mapa");let r=await fetch(i.replace("{z}",t).replace("{x}",e).replace("{y}",n));if(!r.ok)throw new Error("HTTP "+r.status);let o=await r.arrayBuffer();this.bytes+=o.byteLength;let a=new Ra(new Jr(o)),l={};for(let c of Object.keys(a.layers)){if(!Pv[c])continue;let h=a.layers[c],u=l[c]=[],d=h.extent;for(let g=0;g<h.length;g++){let p=h.feature(g),x=p.properties;if(!(c==="poi"&&x.class!=="place_of_worship"))for(let m of Dv(p.loadGeometry(),p.type)){let f=1e9,v=-1e9,y=1e9,_=-1e9,T=m.map(M=>{let E=new Float32Array(M.length*2);return M.forEach((w,S)=>{let b=this.mx(e+w.x/d,t),C=this.mz(n+w.y/d,t);E[2*S]=b,E[2*S+1]=C,b<f&&(f=b),b>v&&(v=b),C<y&&(y=C),C>_&&(_=C)}),E});u.push({t:p.type,c:x.class||"",s:x.subclass||"",b:x.brunnel||"",h:x.render_height||0,o:Math.sign(x.oneway||0),r:T,x0:f,x1:v,z0:y,z1:_})}}c==="transportation"&&t===14&&Lv(u),await new Promise(g=>setTimeout(g))}return l}prune(t,e,n){for(let i of[this.v,this.d])for(let[r,o]of i)o.z===14&&o.ok&&Math.max(Math.abs(o.x+.5-this.tx(t,14)),Math.abs(o.y+.5-this.ty(e,14)))>n&&i.delete(r)}},Iv={motorway:1,trunk:1,primary:1,secondary:1,tertiary:1,minor:1,service:1};function Lv(s){let t=new Map,e=(i,r)=>i+","+r,n=s.filter(i=>i.t===2);for(let i of n)for(let r of i.r){let o=r.length/2;for(let a=0;a<o;a++){let l=e(r[2*a],r[2*a+1]),c=a===0||a===o-1,h=t.get(l);h||t.set(l,h={n:0,kon:0,dva:0}),c&&(h.kon=1),Iv[i.c]&&(h.n+=c?1:2,i.o||(h.dva=1))}}for(let i of n)for(let r=0;r<i.r.length;r++){let o=i.r[r],a=o.length/2,l=t.get(e(o[0],o[1])),c=t.get(e(o[2*a-2],o[2*a-1]));if(i.uz=[l.n>2,c.n>2],i.zuz=[!!i.o&&!!l.dva,!!i.o&&!!c.dva],a<3)continue;let h=[o[0],o[1]];for(let u=1;u<a-1;u++){let d=o[2*u],g=o[2*u+1],p=o[2*u-2]-d,x=o[2*u-1]-g,m=o[2*u+2]-d,f=o[2*u+3]-g,v=Math.hypot(p,x),y=Math.hypot(m,f),_=(p*m+x*f)/(v*y||1);if(t.get(e(d,g)).kon||_<-.9995||v<1||y<1){h.push(d,g);continue}let T=Math.min(v*.48,y*.48,16),M=[d+p/v*T,g+x/v*T],E=[d+m/y*T,g+f/y*T],w=_<-.985?3:6;for(let S=0;S<=w;S++){let b=S/w,C=1-b;h.push(C*C*M[0]+2*C*b*d+b*b*E[0],C*C*M[1]+2*C*b*g+b*b*E[1])}}h.push(o[2*a-2],o[2*a-1]),i.r[r]=Float32Array.from(h)}}function Kr(s,t,e){let n=s.length/2,i=[0];for(let a=1;a<n;a++)i.push(i[a-1]+Math.hypot(s[2*a]-s[2*a-2],s[2*a+1]-s[2*a-1]));let r=i[n-1]-e,o=[];if(r-t<.05)return o;for(let a=1;a<n;a++){let l=i[a]-i[a-1]||1e-9,c=Math.max(t,i[a-1]),h=Math.min(r,i[a]);if(h<=c)continue;let u=d=>{let g=(d-i[a-1])/l;o.push(s[2*a-2]+(s[2*a]-s[2*a-2])*g,s[2*a-1]+(s[2*a+1]-s[2*a-1])*g)};o.length||u(c),u(h)}return o.L=i[n-1],o}function Dv(s,t){if(t!==3)return s.map(n=>[n]);let e=[];for(let n of s){let i=0;for(let r=0;r<n.length-1;r++)i+=n[r].x*n[r+1].y-n[r+1].x*n[r].y;i>0||!e.length?e.push([n]):e[e.length-1].push(n)}return e}function wi(s){if(s.path)return s.path;let t=s.path=new Path2D;for(let e of s.r){t.moveTo(e[0],e[1]);for(let n=2;n<e.length;n+=2)t.lineTo(e[n],e[n+1]);s.t===3&&t.closePath()}return t}var Ih={leto:[["#b39a50",1.9,"#bfa353"],["#c0a75c",2,"#c9ad5c"],["#4f6a2b",2.7,"#557a2a",.75],["#a8a057",1.6,"#b0a558"],["#5a7a30",1.1,"#5f8a2e"],["#b49c62",.42,"#bfa566",.25,"balik"],["#a8922c",1.6,"#d6ae1e",.75],["#54682f",.9,"#4f7a2c",.75],["#7a6146",0]],jar:[["#4f8430",.9,"#4f9a2c",.25],["#5c9038",.75,"#5fa534",.25],["#765d43",0],["#c6b01f",1.8,"#e0c61c",.5],["#806749",0],["#568a32",.9,"#58963a"],["#7a6245",.4,"#5fa03a",.75],["#649540",.7,"#68a83c",.25],["#6b5540",0]],jesen:[["#a58f5b",.42,"#b59a5c",.25,"balik"],["#654f39",0],["#5a4634",0],["#94793f",2.5,"#a5864a",.75],["#6a6b3a",.32,"#5f9036",.25],["#5f7a38",.4,"#5a9434",.25],["#64783a",.8,"#6d8238"],["#705840",0],["#ab9560",.4,"#b89e62",.25]],zima:[["#58452f",0],["#64503a",0],["#5a6a38",.34,"#4f7a30",.25],["#4f6434",.36,"#4a7430",.25],["#948055",.4,"#a88f58",.25],["#87734a",.36,"#9c8450",.25],["#6f6a42",.45,"#7c7444"],["#523f2d",0],["#7d6845",.4,"#8f7748",.75]]},ji=Ih.leto,Qf=()=>"juh",td=s=>{Qf=s},zv=[0,1,4,-1,4,5,-1,7,-1,8,-1,0,5,-1],Uv=[0,1,2,3,2,5,6,7,8,2,6,0],ed=s=>{ji=Ih[s]||Ih.leto},Ph={residential:"#6d7b40",industrial:"#85827a",commercial:"#8a877e",retail:"#8a877e",quarry:"#a39a88",cemetery:"#62774a",school:"#788347",hospital:"#788347",kindergarten:"#788347",pitch:"#4c8a37",stadium:"#4c8a37",playground:"#8a8a55",railway:"#7d7566",bus_station:"#6a6a6a",dam:"#8e8c84",track:"#a5613f",military:"#6b7a45",parking:"#5a5b5d",parking_strk:"#918a7c"},Ee={motorway:11,trunk:9,primary:8,secondary:7,tertiary:6.5,minor:5.4,service:4,track:2.8,path:1.6,chodnik:1.9},Ti=s=>s.o&&Ee[s.c]>=5.4&&Ee[s.c]<=8?Ee[s.c]*.5+1.5:Ee[s.c];function kv(s){if(s.kl)return s.kl;let t=s.kl=[],e=Ee[s.c]-Ti(s);if(e<=0||!s.zuz)return t;let n=14;for(let i of s.r)for(let r of[0,1]){if(!s.zuz[r])continue;let o=Kr(i,0,0).L||0,a=Math.min(21,o*.45),l=a/n;for(let c=0;c<n;c++){let h=c*l,u=o-h-l*1.3,d=r?Kr(i,u,h):Kr(i,h,u),g=1-(c+.5)/n;if(d.length<4)continue;let p=new Path2D;p.moveTo(d[0],d[1]);for(let x=2;x<d.length;x+=2)p.lineTo(d[x],d[x+1]);t.push([p,e*g*g*(3-2*g)])}}return t}function Nv(s){if(s.sc)return s.sc;let t=s.sc=new Path2D;for(let e of s.r){let n=Kr(e,s.uz&&s.uz[0]?7:0,s.uz&&s.uz[1]?7:0);for(let i=0;i<n.length;i+=2)i?t.lineTo(n[i],n[i+1]):t.moveTo(n[0],n[1])}return t}var Kf={motorway:"#5a5b5e",trunk:"#5c5d60",primary:"#5e5f61",secondary:"#626263",tertiary:"#666665",minor:"#6d6c69",service:"#787570",track:"#84745a",path:"#93876e",chodnik:"#8d8b86"};function nd(s,t,e,n,i,r,o,a,l){let c=e/r,h=f=>{f.setTransform(1,0,0,1,0,0),f.globalAlpha=1};h(s),h(t),s.fillStyle="#5d7a2f",s.fillRect(0,0,e,e),t.fillStyle="#ff0000",t.fillRect(0,0,e,e),s.setTransform(c,0,0,c,-n*c,-i*c),t.setTransform(c,0,0,c,-n*c,-i*c),s.lineCap=t.lineCap="round",s.lineJoin=t.lineJoin="round";let u=(f,v)=>{for(let y of o)for(let _ of y[f]||[])_.x1>n-8&&_.x0<n+r+8&&_.z1>i-8&&_.z0<i+r+8&&v(_)},d=(f,v,y)=>{let _=wi(f);s.fillStyle=v,s.fill(_,"evenodd"),y&&(t.fillStyle=y,t.fill(_,"evenodd"))};u("landuse",f=>{f.t===3&&Ph[f.c]&&d(f,Ph[f.c],f.c==="residential"||f.c==="cemetery"||f.c==="school"?"#d00000":"#000000")});let g=f=>u("landcover",v=>{v.t!==3||(v.c==="wood"?2:v.c==="farmland"?0:1)!==f||(v.c==="wood"?d(v,"#3b4423","#0000ff"):v.c==="farmland"?zh(s,t,v,n,i,r,l):v.c==="rock"||v.c==="sand"?d(v,"#94907f","#000000"):v.c==="wetland"?d(v,"#5b6b35","#c80000"):d(v,"#5d7a2f","#ff0000"))});g(0),g(1),g(2),u("landuse",f=>{f.t===3&&(f.c==="pitch"||f.c==="quarry"||f.c==="parking"||f.c==="parking_strk")&&d(f,Ph[f.c],"#000000")});let p=(f,v,y,_,T)=>{let M=wi(f);T&&s.setLineDash(T),s.strokeStyle=y,s.lineWidth=v,s.stroke(M),s.setLineDash([]),_&&(t.strokeStyle=_,t.lineWidth=v,t.stroke(M))};u("waterway",f=>{if(f.t!==2||f.b==="tunnel")return;let v=f.c==="river"?9:f.c==="canal"?5:f.c==="stream"?2.4:1.4;p(f,v+3,"#56682f","#000000"),p(f,v,"#2f4a4a","#00ff00")}),u("water",f=>{f.t===3&&f.b!=="tunnel"&&d(f,"#2f4a4a","#00ff00")});for(let[f]of a){s.strokeStyle="#7c745f",t.strokeStyle="#000000",s.lineWidth=t.lineWidth=9;for(let v of[s,t])v.beginPath(),v.moveTo(f[0],f[1]),v.lineTo(f[2],f[3]),v.stroke()}let x=[];u("transportation",f=>{f.t===2&&Ee[f.c]&&!f.b&&x.push(f)}),x.sort((f,v)=>Ee[f.c]-Ee[v.c]);let m=(f,v,y,_)=>{p(f,v,y,_);let T=kv(f);if(T.length){s.lineCap=t.lineCap="butt";for(let[M,E]of T)s.lineWidth=v+E,s.stroke(M),_&&(t.lineWidth=v+E,t.stroke(M));s.lineCap=t.lineCap="round"}};for(let f of x){let v=Ti(f);v<2&&!l||m(f,v+(v>3?2:1),v>3?"#80795f":"#6f7440","#000000")}for(let f of x)m(f,Ti(f),Kf[f.c],"#000000");if(l){s.lineCap="butt";for(let f of x)Ee[f.c]>=6.5&&(m(f,Ti(f)-.5,"#c9c8c0"),s.lineCap="butt");s.lineCap="round"}for(let f of x){let v=Ee[f.c]>=6.5;m(f,Ti(f)-(v?.9:.5),Kf[f.c]),l&&f.c==="track"&&p(f,.7,"#6d7a3a")}if(l){s.lineCap="butt",s.strokeStyle="#d8d7cf",s.lineWidth=.16;for(let f of x){let v=Ti(f);v<6.5||(s.setLineDash(v>9?[6,12]:[3,6]),s.stroke(Nv(f)))}s.setLineDash([]),s.lineCap="round"}u("building",f=>{if(f.t===3){let v=wi(f);s.strokeStyle="#7f7a68",s.lineWidth=1.6,s.stroke(v),s.fillStyle="#6b675c",s.fill(v),t.fillStyle=t.strokeStyle="#000000",t.lineWidth=2.4,t.stroke(v),t.fill(v)}})}function Lh(s){if(s.an!==void 0)return s.an;let t=s.r[0],e=0,n=0;for(let i=2;i<t.length;i+=2){let r=t[i]-t[i-2],o=t[i+1]-t[i-1],a=r*r+o*o;a>e&&(e=a,n=Math.atan2(o,r))}return s.an=Math.round(n/.2618)*.2618}function Dh(s,t,e,n){let i=(s.mi=s.mi||Qf(s.r[0][0],s.r[0][1]))==="juh"?Uv:zv,r=Lh(s),o=Math.cos(r),a=Math.sin(r),l=430,c=88,h=[],u=1e9,d=-1e9,g=1e9,p=-1e9;for(let[x,m]of[[t,e],[t+n,e],[t,e+n],[t+n,e+n]]){let f=x*o+m*a,v=-x*a+m*o;u=Math.min(u,f),d=Math.max(d,f),g=Math.min(g,v),p=Math.max(p,v)}for(let x=Math.floor(g/c);x*c<p;x++){let m=be(x,7)%300;for(let f=Math.floor((u-m)/l);f*l+m<d;f++){let v=be(f,x);h.push({x:f*l+m,z:x*c,h:v,id:i[v%i.length],L:l,W:c,ca:o,sa:a,u0:u,u1:d,v0:g,v1:p})}}return h}function zh(s,t,e,n,i,r,o){let a=Dh(e,n,i,r),l=wi(e);if(!a.length)return;let{ca:c,sa:h}=a[0];t.fillStyle="#000000",t.fill(l,"evenodd"),s.save(),s.clip(l,"evenodd"),t.save(),t.clip(l,"evenodd"),s.transform(c,h,-h,c,0,0),t.transform(c,h,-h,c,0,0);for(let{x:u,z:d,h:g,id:p,L:x,W:m,u0:f,u1:v,v0:y,v1:_}of a){if(p<0){s.fillStyle="#5d7a2f",s.fillRect(u,d,x+.3,m+.3),t.fillStyle="#ff0000",t.fillRect(u,d,x+.3,m+.3);continue}let T=ji[p],M=Math.max(u,f),E=Math.min(u+x,v),w=Math.max(d,y-2),S=Math.min(d+m,_+2);s.fillStyle=T[0],s.fillRect(u,d,x+.3,m+.3),T[1]&&(t.fillStyle=`rgb(${64+p*8},0,0)`,t.fillRect(u+1,d+1.6,x-2,m-1.6));let b=()=>{s.fillStyle="#5d7a2f",s.fillRect(M,d,E-M,1.6),s.fillRect(u,w,1,S-w),t.fillStyle="#ff0000",t.fillRect(M,d,E-M,1.6),t.fillRect(u,w,1,S-w)};if(E<=M)continue;if(!o){b();continue}for(let L=0;L<16;L++){let A=be(g%9973+L*31,L*17+5),F=u+A%x,W=d+(A>>>9)%m,X=9+(A>>>16)%26;if(!(F+X*2<M||F-X*2>E)){s.fillStyle=A&1?"rgba(30,22,8,.075)":"rgba(255,240,190,.07)";for(let K of[1,.72,.45])s.beginPath(),s.ellipse(F,W,X*2*K,X*.8*K,0,0,6.3),s.fill()}}let C=T[1]===0||T[3]===.75,U=C?.9:.6,P=u+9,R=u+x-9,k=Math.max(M,P),I=Math.min(E,R);s.fillStyle=T[1]===0?"rgba(24,16,8,.34)":C?"rgba(48,36,16,.36)":"rgba(40,34,14,.15)";for(let L=d+1.6;L<d+m;L+=U)L>w&&L<S&&s.fillRect(k,L,Math.max(0,I-k),U*.45);if(T[1]===0){s.fillStyle="rgba(190,160,120,.13)";for(let L=d+2.05;L<d+m;L+=U)L>w&&L<S&&s.fillRect(k,L,Math.max(0,I-k),U*.3);s.fillStyle="rgba(20,14,8,.18)";for(let L=d+1.6;L<d+m;L+=9)L>w-1&&L<S&&s.fillRect(k,L,Math.max(0,I-k),.7)}s.fillStyle="rgba(36,28,12,.22)";for(let[L,A]of[[u,P],[R,u+x]])for(let F=Math.max(L,M-1);F<Math.min(A,E);F+=U)s.fillRect(F,w,U*.45,S-w);if(T[1]){s.fillStyle="rgba(70,54,28,.5)";for(let L=d+13;L<d+m;L+=24)for(let A of[0,1.9])s.fillRect(k,L+A,Math.max(0,I-k),.5)}b()}s.restore(),t.restore()}var ar={uSn:{value:new Rt(9999,0)},uAlt:{value:0},uRok:{value:new V(0,0,0)},uMok:{value:0},uKraj:{value:0}},Ai=`
uniform vec2 uSn; uniform float uAlt,uMok;
float snehN(float n,float y){ float c=uSn.y*smoothstep(uSn.x-110.0,uSn.x+140.0,y+uAlt+(n-0.5)*170.0), t=mix(0.86,-0.12,c); return smoothstep(t,t+0.2,n)*step(0.01,c); }
float sneh(vec3 w,float ny){ return snehN(mtN(w.xz*0.013)*0.4+mtN(w.xz*0.09)*0.3+mtN(w.xz*0.8)*0.3,w.y)*smoothstep(0.3,0.7,ny); }
const vec3 SNF=vec3(0.76,0.81,0.88);`;function Ln(s,t,e,n){let i=s.onBeforeCompile;return s.customProgramCacheKey=()=>"sneh-"+t,s.onBeforeCompile=(r,o)=>{i&&i.call(s,r,o),Object.assign(r.uniforms,ar),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSw; varying float vSy;`).replace("#include <project_vertex>",`#include <project_vertex>
{ vec4 sw=vec4(transformed,1.0);
#ifdef USE_INSTANCING
sw=instanceMatrix*sw;
#endif
vSw=(modelMatrix*sw).xyz; vSy=inverseTransformDirection(transformedNormal,viewMatrix).y; }`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSw; varying float vSy;`+n+Ai).replace("#include <alphatest_fragment>",`diffuseColor.rgb=mix(diffuseColor.rgb,SNF,sneh(vSw,vSy)*${e.toFixed(2)});
#include <alphatest_fragment>`)},s}var yn=-.6;function tn(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var be=(s,t)=>(Math.imul(s,73856093)^Math.imul(t,19349663))>>>0,Xe=`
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
}`;function rd(s,t,e,n=!0){let i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);let r=new Be(i);return n&&(r.colorSpace=Me),r.anisotropy=8,r}function od(){let s=tn(7),t=rd(512,512,(e,n)=>{e.fillStyle="#b4b4b4",e.fillRect(0,0,n,n);for(let i=0;i<16e3;i++){let r=s()*n,o=s()*n,a=4+s()*12,l=s()*6.28,c=90+s()*165|0;e.strokeStyle=`rgba(${c},${c},${c*.9|0},.55)`,e.lineWidth=.8+s();for(let h of[0,-n,n])for(let u of[0,-n,n])r+h<-14||r+h>n+14||o+u<-14||o+u>n+14||(e.beginPath(),e.moveTo(r+h,o+u),e.lineTo(r+h+Math.cos(l)*a,o+u+Math.sin(l)*a),e.stroke())}},!1);return t.wrapS=t.wrapT=$n,t}var La=class{constructor(t,e,n,i){this.scene=t,this.net=e,this.blocked=n,this.land=i,this.T=24,this.tiles=new Map,this.pool=[],this.density=4,this.R=3;let r=[],o=[],a=tn(3);for(let l=0;l<7;l++){let c=a()*6.28,h=a()*.2,u=Math.cos(c)*h,d=Math.sin(c)*h,g=a()*6.28,p=.012+a()*.012,x=.55+a()*.45,m=.1+a()*.16,f=Math.cos(g)*p,v=Math.sin(g)*p,y=-Math.sin(g)*m,_=Math.cos(g)*m,T=[[u-f,0,d-v],[u+f,0,d+v],[u-f*.8+y*.3,.55*x,d-v*.8+_*.3],[u+f*.8+y*.3,.55*x,d+v*.8+_*.3],[u+y,x,d+_]];for(let M of[0,1,2,2,1,3,2,3,4])r.push(...T[M]),o.push(T[M][1])}this.base={pos:new St(r,3),nor:new St(r.map((l,c)=>c%3===1?1:0),3)},this.u={uT:{value:0},uR:{value:60}},this.rok(),Object.assign(this.u,ar),this.mat=new Ce({side:Ne}),this.mat.onBeforeCompile=l=>{Object.assign(l.uniforms,this.u),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 inst; attribute float ih; attribute vec3 ic; uniform float uT,uR; varying vec3 vG;`+Xe+Ai).replace("#include <begin_vertex>",`float ca=cos(inst.z),sa=sin(inst.z); vec3 transformed=vec3(position.x*ca-position.z*sa,position.y,position.x*sa+position.z*ca);
          vec2 wb=(modelMatrix*vec4(inst.x,0.0,inst.y,1.0)).xz; float dd=distance(wb,cameraPosition.xz);
          float sk=sneh(vec3(wb.x,ih,wb.y),1.0), sc=inst.w*(1.0-smoothstep(uR*0.62,uR,dd))*(1.0-0.5*sk)*(ic.x<0.0?1.0-0.35*uRok.x:1.0); transformed*=vec3(1.0,0.34,1.0)*sc;
          float wi=sin(uT*1.7+wb.x*0.35+wb.y*0.21)*0.5+sin(uT*3.9+wb.x*1.3)*0.2; transformed.xz+=vec2(wi,wi*0.6)*position.y*position.y*0.12*sc;
          transformed.xz+=inst.xy; transformed.y+=ih; float fl=mtH(floor(wb*7.0)); vG=ic.x<0.0?meadow(wb)*(0.55+1.15*position.y):ic*(0.5+0.75*position.y); if(uRok.x+uRok.y<0.5&&ic.x<0.0&&position.y>0.72&&fl>0.955&&mtN(wb*0.05)>0.48) vG=fl>0.985?vec3(0.75,0.74,0.7):fl>0.968?vec3(0.72,0.55,0.05):vec3(0.42,0.2,0.5); vG=mix(vG,SNF,sk*0.45);`).replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.0,1.0,0.0);"),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vG;`).replace("#include <color_fragment>","diffuseColor.rgb=vG;").replace("#include <normal_fragment_begin>",ie.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))}}rok(){let t=new kt;this.crops=ji.map(([e,n,i])=>n?[...t.set(i||e).toArray().map(r=>r*1.12),n]:null)}clear(){for(let t of this.tiles.values())this.scene.remove(t),t.geometry.dispose();this.tiles.clear()}set(t,e){this.clear(),this.density=t,this.R=e,this.u.uR.value=e*this.T}build(t,e){let n=this.T,i=tn(be(t,e)),r=Math.round(n*n*this.density),o=new Float32Array(r*4),a=new Float32Array(r),l=new Float32Array(r*3),c=0,h=0,u=t*n,d=e*n,g=this.net.around(u+n/2,d+n/2,n).filter(_=>Yi.segDist(_,u+n/2,d+n/2)<n*.75+4),p=this.blocked(u+n/2,d+n/2,n),x=this.land.riadky(u+n/2,d+n/2),m=Math.cos(x||0),f=Math.sin(x||0);for(let _=0;_<r;_++){let T=i()*n,M=i()*n,E=i()*6.28,w=.6+i()*.8,S=!0;if(x!==null){let U=this.land.at(u+T,d+M),P=U&&U[1]>=60&&U[1]<140?Math.round((U[1]-64)/8):-1,R=P>=0&&ji[P]&&ji[P][3];if(R){let k=u+T,I=d+M,L=k*m+I*f,A=Math.round((-k*f+I*m)/R)*R+(i()-.5)*R*.22;T=L*m-A*f-u,M=L*f+A*m-d}}for(let U of g)if(Yi.segDist(U,u+T,d+M)<3){S=!1;break}S&&p&&(S=!p(u+T,d+M));let b=S?this.land.at(u+T,d+M):null,C=b&&b[1]>=60&&b[1]<140?this.crops[Math.round((b[1]-64)/8)]:null;if(b&&(b[1]>150||C)){let U=c/4;a[U]=b[0],h=b[0],C?(l[3*U]=C[0],l[3*U+1]=C[1],l[3*U+2]=C[2]):l[3*U]=-1,o[c++]=T,o[c++]=M,o[c++]=E,o[c++]=C?w*C[3]:w}}let v=new Ei;v.setAttribute("position",this.base.pos),v.setAttribute("normal",this.base.nor),v.setAttribute("inst",new vn(o.subarray(0,c),4)),v.setAttribute("ic",new vn(l.subarray(0,c/4*3),3)),v.setAttribute("ih",new vn(a.subarray(0,c/4),1)),v.instanceCount=c/4,v.boundingSphere=new kn(new V(n/2,h,n/2),n*1.1);let y=new Xt(v,this.mat);return y.position.set(u,-.03,d),y.receiveShadow=!0,y.visible=c>0,y}update(t,e){if(this.u.uT.value+=e,!this.density)return;let n=Math.floor(t.x/this.T),i=Math.floor(t.z/this.T),r=0;if(t.y-this.land.y(t.x,t.z,t.y)>40){for(let o of this.tiles.values())o.visible=!1;return}for(let o=0;o<=this.R&&r<2;o++)for(let a=-o;a<=o&&r<2;a++)for(let l=-o;l<=o&&r<2;l++){if(Math.max(Math.abs(a),Math.abs(l))!==o)continue;let c=n+a+","+(i+l);if(!this.tiles.has(c)&&this.land.at((n+a+.5)*this.T,(i+l+.5)*this.T)){let h=this.build(n+a,i+l);this.tiles.set(c,h),this.scene.add(h),r++}}for(let[o,a]of this.tiles){let[l,c]=o.split(",").map(Number);Math.max(Math.abs(l-n),Math.abs(c-i))>this.R+1&&(this.scene.remove(a),a.geometry.dispose(),this.tiles.delete(o))}}};function cr(s,t){let e=tn(s==="needle"||s==="mak"?11:23);return rd(256,256,(n,i)=>{if(n.clearRect(0,0,i,i),s==="needle"||s==="mak"){let r=s==="needle"?[52,84,44]:t==="zima"?null:t==="jesen"?[186,138,38]:t==="jar"?[116,158,62]:[92,128,58],o=(a,l,c,h,u)=>{let d=a+Math.cos(c)*h,g=l+Math.sin(c)*h;if(n.strokeStyle=r?"#4a3a28":"#7a6650",n.lineWidth=(r?2.5:4.5)-u,n.beginPath(),n.moveTo(a,l),n.lineTo(d,g),n.stroke(),r)for(let p=0;p<h/1.6;p++){let x=p/(h/1.6),m=a+(d-a)*x,f=l+(g-l)*x,v=.7+e()*.5;n.strokeStyle=`rgb(${r[0]*v|0},${r[1]*v|0},${r[2]*v|0})`,n.lineWidth=1.8;for(let y of[-1,1]){let _=c+y*(.7+e()*.4),T=9+e()*7;n.beginPath(),n.moveTo(m,f),n.lineTo(m+Math.cos(_)*T,f+Math.sin(_)*T),n.stroke()}}if(u<1)for(let p=1;p<9;p++)for(let x of[-1,1])o(a+(d-a)*p/9,l+(g-l)*p/9,c+x*.85,h*.42*(1.1-p/9),u+1)};o(6,i/2,0,i-24,0)}else if(s==="tuft")for(let r=0;r<34;r++){let o=e()*6.28,a=Math.sqrt(e())*i*.3,l=i/2+Math.cos(o)*a,c=i/2+Math.sin(o)*a,h=.62+e()*.55;for(let u=0;u<46;u++){let d=e()*6.28,g=i*(.09+e()*.09);n.strokeStyle=`rgb(${66*h*(.85+e()*.3)|0},${100*h|0},${52*h|0})`,n.lineWidth=2,n.beginPath(),n.moveTo(l,c),n.lineTo(l+Math.cos(d)*g,c+Math.sin(d)*g),n.stroke()}}else if(t==="zima"){let r=(o,a,l,c,h)=>{let u=o+Math.cos(l)*c,d=a+Math.sin(l)*c,g=.8+e()*.4;if(n.strokeStyle=`rgb(${122*g|0},${108*g|0},${94*g|0})`,n.lineWidth=h,n.beginPath(),n.moveTo(o,a),n.lineTo(u,d),n.stroke(),c>16)for(let p=0;p<3;p++){let x=.35+e()*.65;r(o+(u-o)*x,a+(d-a)*x,l+(e()-.5)*1.9,c*(.45+e()*.25),Math.max(1.8,h*.66))}};for(let o=0;o<5;o++)r(i/2,i/2,o/5*6.28+e()*.5,i*(.27+e()*.1),4)}else{let r=t==="jesen"?[[196,120,34],[176,86,28],[206,158,50],[140,110,42]]:t==="jar"?[[108,150,52],[122,164,62]]:[[88,122,46]];for(let o=0;o<(t==="jesen"?170:230);o++){let a=e()*6.28,l=Math.sqrt(e())*i*.43,c=i/2+Math.cos(a)*l,h=i/2+Math.sin(a)*l,u=.65+e()*.6,d=8+e()*8;n.save(),n.translate(c,h),n.rotate(e()*6.28);let g=r[e()*r.length|0];n.fillStyle=`rgb(${g[0]*u|0},${g[1]*u|0},${g[2]*u|0})`,n.beginPath(),n.ellipse(0,0,d,d*.55,0,0,6.3),n.fill(),n.strokeStyle="rgba(210,230,150,.25)",n.beginPath(),n.moveTo(-d,0),n.lineTo(d,0),n.stroke(),n.restore()}}})}var lr=class{constructor(){this.p=[],this.n=[],this.uv=[],this.c=[],this.i=[]}quad(t,e,n,i,r){let o=this.p.length/3;for(let[a,l]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let c=t.clone().addScaledVector(e,a).addScaledVector(n,l);this.p.push(c.x,c.y,c.z);let h=typeof i=="function"?i(c):i;this.n.push(h.x,h.y,h.z),this.uv.push(a/2+.5,l/2+.5),this.c.push(r[0],r[1],r[2])}this.i.push(o,o+1,o+2,o,o+2,o+3)}geo(){let t=new re;return t.setAttribute("position",new St(this.p,3)),t.setAttribute("normal",new St(this.n,3)),t.setAttribute("uv",new St(this.uv,2)),t.setAttribute("color",new St(this.c,3)),t.setIndex(this.i),t}},fe=(s,t,e)=>new V(s,t,e);function Qr(s,t={}){let e=tn(s),n=t.H||15,i=new lr;for(let r=1.2;r<n-.2;r+=(.42+(n-r)*.018)*(t.st||1)){let o=1-r/n,a=.35+(t.w||3.3)*Math.pow(o,t.e||.85),l=Math.max(4,Math.round(5+o*5)),c=e()*6.28;for(let h=0;h<l;h++){let u=c+(h+e()*.5)/l*6.28,d=a*(.8+e()*.35),g=-.28-o*.22+e()*.12,p=fe(Math.cos(u)*Math.cos(g),Math.sin(g),Math.sin(u)*Math.cos(g)),x=fe(-Math.sin(u),(e()-.5)*.5,Math.cos(u)).normalize(),m=.75+e()*.3,f=fe(Math.cos(u)*.75,.75,Math.sin(u)*.75).normalize(),v=.8+.5*(1-o)*e();i.quad(p.clone().multiplyScalar(d/2).add(fe(0,r,0)),p.multiplyScalar(d/2),x.multiplyScalar(d*.36*m),f,[v,v,v])}}return i.quad(fe(0,n-.5,0),fe(0,.8,0),fe(.3,0,0),fe(0,1,0),[1,1,1]),i.quad(fe(0,n-.5,0),fe(0,.8,0),fe(0,0,.3),fe(0,1,0),[1,1,1]),{leaf:i.geo(),trunk:new On(.03,.24,n,7).translate(0,n/2,0),tex:t.tex||"needle",H:n,W:8,bark:t.bark}}function Ri(s,t,e,n={}){let i=tn(s),r=new lr,o=[],a=(n.t||[1,1,1]).map(g=>g*1.3),[l,c]=n.y||[.42,.36];for(let g=0;g<(n.n||9);g++){let p=i()*6.28,x=g?e*.27*(.5+i()*.7):0;o.push([fe(Math.cos(p)*x,t*(l+i()*c),Math.sin(p)*x),e*(.2+i()*.1)*(n.b||1)])}let h=fe(0,t*.56,0),u=n;if(n.vis)for(let g=0;g<90;g++){let p=i()*6.28,x=e*(.28+i()*.2),m=fe(Math.cos(p)*x,t*(.2+i()*.4),Math.sin(p)*x),f=.7+i()*.35;r.quad(m,fe(-Math.sin(p)*.45,0,Math.cos(p)*.45),fe(Math.cos(p)*.12,1.25,Math.sin(p)*.12),fe(Math.cos(p),.5,Math.sin(p)).normalize(),[f*a[0],f*a[1],f*a[2]])}for(let[g,p]of o)for(let x=0;x<(u.f||44);x++){let m=fe(i()-.5,i()-.42,i()-.5).normalize(),f=g.clone().addScaledVector(m,p*(.72+i()*.35)),v=.62+i()*.5,y=fe(i()-.5,i()-.5,i()-.5).cross(m).normalize(),_=m.clone().cross(y).normalize().addScaledVector(m,(i()-.5)*.9).normalize(),T=.62+.55*Math.min(1,f.distanceTo(h)/(e*.46));r.quad(f,y.multiplyScalar(v),_.multiplyScalar(v),f.clone().sub(h).normalize().lerp(m,.4).add(fe(0,.25,0)).normalize(),[T*(.92+i()*.16)*a[0],T*a[1],T*.9*a[2]])}let d=u.k||1;return{leaf:r.geo(),trunk:new On(.13*d,.3*d,t*.6,7).translate(0,t*.3,0),tex:"leaf",H:t*1.02,W:e*1.15,bark:u.bark}}function Fv(s){let t=tn(s),e=16,n=new lr,i=[],r=new ge,o=a=>fe(Math.sin(a*.35)*.12,a,Math.cos(a*.29)*.1-.1);for(let a=0;a<9;a++){let l=o(e*a*.1),c=o(e*(a+1)*.1),h=c.clone().sub(l),u=h.length();r.geo(new On(.25-(a+1)*.019,.25-a*.019,u,8,1,!0),16777215,new te().compose(l.add(c).multiplyScalar(.5),new Oe().setFromUnitVectors(fe(0,1,0),h.normalize()),fe(1,1,1)))}for(let a=0;a<11;a++){let l=a/10,c=a*2.4+t()*.7,h=e*(.55+l*.37),u=a===10?0:2.15*Math.sqrt(1-l*.72)*(.75+t()*.3),d=fe(Math.cos(c)*u,h+.5,Math.sin(c)*u),g=1.45-l*.35+t()*.2;i.push([d,g]);let p=o(h-.55);u&&r.rod([p.x,p.y,p.z],[d.x*.85,d.y-.2,d.z*.85],.05,16777215,5)}for(let[a,l]of i)for(let c=0;c<40;c++){let h=t()*6.28,u=t()*1.35-.35,d=Math.sqrt(Math.max(0,1-Math.min(1,u)**2)),g=fe(Math.cos(h)*d,Math.min(1,u),Math.sin(h)*d),p=a.clone().add(fe(g.x*l,g.y*l*.52,g.z*l).multiplyScalar(.62+t()*.4)),x=.4+t()*.2,m=fe(t()-.5,t()-.5,t()-.5).cross(g).normalize(),f=g.clone().cross(m).normalize().addScaledVector(g,(t()-.5)*1.1).normalize(),v=.6+.42*(g.y*.5+.5)+t()*.12;n.quad(p,m.multiplyScalar(x),f.multiplyScalar(x),g.clone().add(fe(0,.55,0)).normalize(),[v*.98,v,v*1.02])}return{leaf:n.geo(),trunk:r.build(),tex:"tuft",H:e*1.01,W:7.4,bark:9066040}}var Ov=s=>{let t=Ri(s,11.5,5.4);return t.trunk=new On(.07,.17,8.4,7).translate(0,4.2,0),t.bark=13223611,t};function Bv(s){let t=tn(s),e=new lr;for(let n=0;n<150;n++){let i=t()*6.28,r=Math.sqrt(t())*2.4,o=.25+(1-(r/2.6)**2)*1.5*(.5+t()*.5),a=fe(Math.cos(i)*r*.4,1,Math.sin(i)*r*.4).normalize(),l=fe(t()-.5,t()-.5,t()-.5).cross(a).normalize(),c=a.clone().cross(l).addScaledVector(a,.6+t()*.5).normalize(),h=.55+o*.28+t()*.12;e.quad(fe(Math.cos(i)*r,o,Math.sin(i)*r),l.multiplyScalar(.5),c.multiplyScalar(.5),a,[h*.95,h,h*.9])}return{leaf:e.geo(),trunk:new On(.05,.1,.8,5).translate(0,.4,0),tex:"tuft",H:2.3,W:5.6}}var id=[2,3,4,6,8,9,10,11,15].map(s=>"dr=="+s+".0").join("||"),ad="float prel(vec2 p){ return fract(52.9829189*fract(dot(floor(p),vec2(0.06711056,0.00583715)))); }",Hv="smoothstep(uNr-46.0,uNr-8.0,distance(";function sd(s,t,e){let n=s.onBeforeCompile,i=s.customProgramCacheKey;return s.customProgramCacheKey=()=>"prel-"+e+(e==="kmen"?"":i.call(s)),s.onBeforeCompile=(r,o)=>{n&&n.call(s,r,o),Object.assign(r.uniforms,t),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
uniform float uNr; uniform vec3 uAt; varying float vFd;`).replace("#include <project_vertex>",`#include <project_vertex>
vFd=0.0;
#ifdef USE_INSTANCING
vFd=${Hv}(modelMatrix*vec4(instanceMatrix[3].xyz,1.0)).xz,uAt.xz));
#endif`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying float vFd; `+ad).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(vFd>0.0&&prel(gl_FragCoord.xy)<vFd) discard;`)},s}var Da=class{constructor(t,e){this.scene=e,this.nearR=110,this.CAP=1500,this.last=null,this.u={uNr:{value:110},uAt:{value:new V(1e9,0,0)},uHole:{value:0}};let n={needle:cr("needle"),leaf:cr("leaf"),tuft:cr("tuft"),mak:cr("mak")},i=r=>sd(new Ce({color:r||5062451}),this.u,"kmen");this.types=[Qr(1),Qr(2),Ri(5,11,8.5),Ri(8,8,7),Ri(9,2.2,2.8),Fv(3),Ov(12),Qr(21),Ri(31,21,4.6,{n:15,y:[.12,.78],b:1.25,f:26,t:[.95,1.02,.95]}),Ri(33,16,13,{n:13,b:.95,f:46,t:[.86,.92,.85],k:1.7}),Ri(35,9.5,9,{n:8,y:[.5,.3],f:34,vis:1,t:[1.12,1.12,1.1],k:1.5}),Ri(37,12.5,7.6,{n:8,y:[.5,.36],b:.85,f:30,t:[1.18,1.12,.85],bark:6181186}),Qr(39,{H:16,st:1.5,w:2.9,e:.7,tex:"mak",bark:7033152}),Bv(41),Qr(43,{H:18,w:2.7,e:.55,bark:7828330}),Ri(45,4.6,4.8,{n:6,y:[.5,.26],f:30,t:[1.05,1.08,.95],k:.6})].map(r=>{let o=new Ce({map:n[r.tex],alphaTest:.42,side:Ne,vertexColors:!0});o.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <normal_fragment_begin>",ie.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))},Ln(o,"list"+(r.tex==="leaf"?1:2),r.tex==="leaf"||r.tex==="mak"?.55:.8,Xe),sd(o,this.u,"list");let a=(l,c)=>{let h=new Tn(l,c,this.CAP);return h.count=0,h.frustumCulled=!1,h.castShadow=h.receiveShadow=!0,e.add(h),h};return{...r,map:n[r.tex],leafM:a(r.leaf,o),trunkM:a(r.trunk,i(r.bark))}}),this.renderer=t,this.atlas(t)}rok(t){if(this.obd===t)return;this.obd=t;let e={leaf:cr("leaf",t),mak:cr("mak",t)};for(let n of this.types)e[n.tex]&&(n.map=e[n.tex],n.leafM.material.map=n.map);this.kresliAtlas(),this.last=null}atlas(t){let i=this.types.length,r=new jn(192*i,512,{type:ms,generateMipmaps:!0,minFilter:vi,samples:4}),o=new kt;this.kresliAtlas=()=>{let g=t.getClearAlpha();t.getClearColor(o),t.setRenderTarget(r),t.setClearColor(2898968,0),t.clear(),this.types.forEach((p,x)=>{let m=new Xi,f=new js(-p.W/2,p.W/2,p.H,0,.1,60);f.position.set(0,0,30),m.add(new Xt(p.leaf,new De({map:p.map,alphaTest:.35,side:Ne,vertexColors:!0})),new Xt(p.trunk,new De({color:p.bark||5062451}))),r.viewport.set(x*192+6,0,180,512),r.scissor.set(x*192,0,192,512),r.scissorTest=!0,t.setRenderTarget(r),t.render(m,f)}),r.scissorTest=!1,t.setRenderTarget(null),t.setClearColor(o,g)},this.kresliAtlas();let a=[],l=[],c=[],h=[];for(let[g,p]of[[1,0],[0,1]]){let x=a.length/3;for(let[m,f]of[[-1,0],[1,0],[1,1],[-1,1]]){a.push(g*m/2,f,p*m/2);let v=fe(g*m*.6,.35+f*.6,p*m*.6).normalize();l.push(v.x,v.y,v.z),c.push(m/2+.5,f)}h.push(x,x+1,x+2,x,x+2,x+3)}this.quad={p:new St(a,3),n:new St(l,3),uv:new St(c,2),ix:h};let u=this.impM=new Ce({map:r.texture,alphaTest:.3,side:Ne}),d=this.types.map(g=>`vec2(${g.W.toFixed(2)},${g.H.toFixed(2)})`).join(",");u.onBeforeCompile=g=>{Object.assign(g.uniforms,this.u,ar),g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
${Xe}${Ai}
attribute vec4 ia; attribute vec3 ib; uniform float uNr; uniform vec3 uAt; varying float vT; varying float vSk; varying float vFd; varying float vLi; const vec2 WH[${i}]=vec2[${i}](${d});`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=vec2((ib.x+0.03125+uv.x*0.9375)/${i}.0,uv.y); vT=ib.z;`).replace("#include <beginnormal_vertex>","float cr=cos(ib.y),sr=sin(ib.y); vec3 objectNormal=vec3(normal.x*cr-normal.z*sr,normal.y,normal.x*sr+normal.z*cr);").replace("#include <begin_vertex>","vec2 wh=WH[int(ib.x+0.5)]*ia.w; vec3 transformed=vec3(position.x*wh.x,position.y*wh.y,position.z*wh.x); transformed.xz=vec2(transformed.x*cr-transformed.z*sr,transformed.x*sr+transformed.z*cr); vec3 wb=(modelMatrix*vec4(ia.xyz,1.0)).xyz; float nd=distance(wb.xz,uAt.xz); if(nd<uNr-46.0) transformed*=0.0; vFd=uNr>50.0?smoothstep(uNr-46.0,uNr-8.0,nd):1.0; transformed+=ia.xyz; { float dr=floor(ib.x+0.5); vLi=("+id+")?1.0:0.0; vSk=sneh(wb,1.0)*(("+id+")?0.34:0.52)*(0.45+0.55*position.y); }"),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying float vT; varying float vSk; varying float vFd; varying float vLi; `+ad).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(vFd<1.0&&prel(gl_FragCoord.xy)>=vFd) discard;`).replace("#include <map_fragment>",`#include <map_fragment>
float lm=dot(diffuseColor.rgb,vec3(0.33)); diffuseColor.rgb*=vT*mix(0.92,0.6,vLi); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.76,0.81,0.88),vSk*(0.55+0.45*smoothstep(0.02,0.12,lm)));`).replace("#include <normal_fragment_begin>",ie.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))}}between(t,e,n){let i=new Set,r=200,o=n[0]-t.x,a=n[1]-t.y,l=n[2]-t.z,c=o*o+l*l||1e-9,h=7;for(let u=Math.floor((Math.min(t.x,n[0])-h)/r);u<=Math.floor((Math.max(t.x,n[0])+h)/r);u++)for(let d=Math.floor((Math.min(t.z,n[2])-h)/r);d<=Math.floor((Math.max(t.z,n[2])+h)/r);d++){let g=e.ch.get(u+","+d);if(!(!g||!g.trees))for(let p of g.trees){let x=this.types[p[3]],m=x.W*p[4]*.5+1,f=((p[0]-t.x)*o+(p[2]-t.z)*l)/c;f=f<0?0:f>1?1:f,Math.hypot(t.x+o*f-p[0],t.z+l*f-p[2])<m&&t.y+a*f<p[1]+x.H*p[4]+.5&&i.add(p)}}return i}impostors(t,e,n,i){let r=new Float32Array(t.length*4),o=new Float32Array(t.length*3),a=new kn,l=1e9,c=-1e9;t.forEach((u,d)=>{r.set([u[0]-e,u[1],u[2]-n,u[4]],d*4),o.set([u[3],u[5],u[6]],d*3),l=Math.min(l,u[1]),c=Math.max(c,u[1]+20)});let h=new Ei;return h.setAttribute("position",this.quad.p),h.setAttribute("normal",this.quad.n),h.setAttribute("uv",this.quad.uv),h.setIndex(this.quad.ix),h.setAttribute("ia",new vn(r,4)),h.setAttribute("ib",new vn(o,3)),h.instanceCount=t.length,a.center.set(100,(l+c)/2,100),a.radius=150+(c-l)/2,h.boundingSphere=a,i&&(a.radius=9e3,a.center.set(0,0,0),this.farM||(this.farM=this.impM.clone(),this.farM.onBeforeCompile=u=>{this.impM.onBeforeCompile(u),u.uniforms.uNr=this.u.uHole},this.farM.customProgramCacheKey=()=>"far")),new Xt(h,i?this.farM:this.impM)}update(t,e,n){let i=n?this.between(t,e,n):null,r=i?i.size+":"+[...i].reduce((f,v)=>f+v[0]*7+v[2],0).toFixed(1):"";if(this.u.uAt.value.set(t.x,0,t.z),this.u.uNr.value=this.nearR,this.last&&this.last.key===r&&Math.hypot(t.x-this.last.x,t.z-this.last.z)<8)return;this.last={x:t.x,z:t.z,key:r};let o=this.nearR,a=200,l=new te,c=new Oe,h=fe(0,1,0),u=fe(0,0,0),d=fe(1,1,1),g=new kt,p=this.types.map(()=>0),x=Math.floor(t.x/a)*a,m=Math.floor(t.z/a)*a;for(let f=Math.floor((t.x-o)/a);f<=Math.floor((t.x+o)/a);f++)for(let v=Math.floor((t.z-o)/a);v<=Math.floor((t.z+o)/a);v++){let y=e.ch.get(f+","+v);if(!(!y||!y.trees))for(let _ of y.trees){if(i&&i.has(_)||Math.hypot(_[0]-t.x,_[2]-t.z)>=o||p[_[3]]>=this.CAP)continue;let T=this.types[_[3]],M=p[_[3]]++;c.setFromAxisAngle(h,_[5]),u.set(_[0]-x,_[1],_[2]-m),d.setScalar(_[4]),l.compose(u,c,d),g.setScalar(_[6]),T.leafM.setMatrixAt(M,l),T.leafM.setColorAt(M,g),T.trunkM.setMatrixAt(M,l)}}this.types.forEach((f,v)=>{for(let y of[f.leafM,f.trunkM])y.count=p[v],y.visible=p[v]>0,y.position.set(x,0,m),y.instanceMatrix.needsUpdate=!0,y.instanceColor&&(y.instanceColor.needsUpdate=!0)}),this.u.uAt.value.set(t.x,0,t.z),this.u.uNr.value=o}};var Nh="0123456789/-,.abcdefABCDEFGHIJKL",Ji=8,Uh=null;function cd(){if(Uh)return Uh;let s=document.createElement("canvas"),t=64,e=96;s.width=t*Ji,s.height=e*4;let n=s.getContext("2d");n.fillStyle="#fff",n.textAlign="center",n.textBaseline="middle",n.font="700 88px Arial, sans-serif",[...Nh].forEach((r,o)=>n.fillText(r,(o%Ji+.5)*t,(Math.floor(o/Ji)+.55)*e,t-6));let i=new Be(s);return i.anisotropy=8,Uh=new Ce({alphaMap:i,alphaTest:.4,vertexColors:!0})}var za=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[]}text(t,e,n,i,r,o=9){t=[...String(t)].filter(u=>Nh.includes(u));let a=i*.6;a*t.length>o&&(i*=o/(a*t.length),a=o/t.length);let l=-n[1],c=n[0],h=new kt(r);t.forEach((u,d)=>{let g=Nh.indexOf(u),p=(d-t.length/2)*a,x=p+a,m=g%Ji/Ji,f=1-Math.floor(g/Ji)/4,v=[[p,-i/2,m,f-.25],[x,-i/2,m+1/Ji,f-.25],[x,i/2,m+1/Ji,f],[p,i/2,m,f]];for(let y of[0,1,2,0,2,3]){let[_,T,M,E]=v[y];this.p.push(e[0]+n[0]*_,e[1]+T,e[2]+n[1]*_),this.n.push(l,0,c),this.c.push(h.r,h.g,h.b),this.u.push(M,E)}})}get empty(){return!this.p.length}build(){let t=new re;for(let[e,n,i]of[["position",this.p,3],["normal",this.n,3],["color",this.c,3],["uv",this.u,2]])t.setAttribute(e,new St(n,i));return t}},hr=15856108,Ci=1447962,kh=9278102,Vv=12854813,Gv=15909376;function Wv(s,t,e,n,i,r=2.45){for(let o of[1,-1]){let a=t-i*r*o,l=e+n*r*o;if(s.net.near(a,l,5)<r-.2)continue;let c=s.blocked(a,l,4);if(!(c&&c(a,l,.2)))return[a,l]}return null}function ld(s,t,e,n,i,r){let o=e.t==="km",a=Wv(n,e.x,e.z,e.fx,e.fz,e.t==="s"?2.75:2.45);if(!a||n.obj&&n.obj("znacka",a[0],a[1],e.y-.6,.6,3.2,{zt:e.t,v:e.v}))return;let l=a[0]-i,c=a[1]-r,h=e.y,u=[-e.fz,e.fx],d=Math.atan2(-e.fx,-e.fz),g=(f,v,y)=>[l+u[0]*f-e.fx*(y+.05),h+v,c+u[1]*f-e.fz*(y+.05)],p=(f,v=.035,y=kh)=>s.rod([l,h+yn-.2,c],[l,h+f,c],v,y,6),x=(f,v,y,_)=>o?s.box(l,h+f,c,v,y,.075,_,d):s.box(...g(0,f,0),v,y,.03,_,d),m=(f,v,y,_,T)=>t.text(f,g(0,v,.025),u,y,_,T);if(o){let f=Math.floor(e.v/1e3),v=Math.round(e.v%1e3/100),y=v===0;p(y?1:.75);let _=y?1.15:.9,T=Math.max(.3,String(f).length*.15+.08);x(_,T,.52,hr);for(let M of[1,-1]){let E=.042*M,w=[u[0]*M,u[1]*M],S=[l-e.fx*E,0,c-e.fz*E];t.text(f,[S[0],h+_+.12,S[2]],w,.24,Ci,T-.05),t.text(v,[S[0],h+_-.13,S[2]],w,.2,Ci)}return}if(e.t==="v"){p(2.35),x(2.1,.5,.62,Ci),s.box(...g(0,2.1,.006),.44,.56,.03,hr,d),m(e.v,2.1,.36,Ci,.4);return}if(e.t==="w"){p(1.95);let f=(v,y,_)=>s.tri(g(-v,2.1+v*.62,y),g(0,2.1-v*1,y),g(v,2.1+v*.62,y),_);f(.52,.03,Ci),f(.44,.036,Gv),s.tri(g(.52,2.42,0),g(0,1.58,0),g(-.52,2.42,0),kh),t.text(e.v,g(0,2.17,.045),u,.26,Ci,.46);return}if(e.t==="k"){for(let f=0;f<6;f++)s.rod([l,h+yn+f*.42,c],[l,h+yn+(f+1)*.42,c],.075,f%2?hr:Vv,8);return}if(e.t==="z"){p(1.75),x(1.75,1.5,.46,Ci),s.box(...g(0,1.75,.006),1.44,.4,.03,hr,d);for(let f of[-.42,0,.42]){let v=(y,_)=>g(f+y,1.75+_,.026);s.quad(v(-.17,-.2),v(-.03,-.2),v(.17,.2),v(.03,.2),Ci)}return}if(e.t==="s"){p(1.5,.05,hr);let f=Math.max(-.5,Math.min(.5,e.v/24));for(let v of[1,-1]){let y=f*v,_=.62,T=Math.cos(y)*_,M=Math.sin(y)*_,E=.055*v,w=(S,b)=>[l+u[0]*S*v-e.fx*E,h+1.35+b,c+u[1]*S*v-e.fz*E];s.quad(w(0,-.13),w(T,M-.13),w(T,M+.13),w(0,.13),hr),s.quad(w(0,.13),w(T,M+.13),w(T,M-.13),w(0,-.13),kh),t.text(Math.abs(e.v),[l+u[0]*.3*v-e.fx*(E+.012*v),h+1.35+M*.48,c+u[1]*.3*v-e.fz*(E+.012*v)],[u[0]*v,u[1]*v],.19,Ci)}}}function hd(s,t,e,n,i){let r=e.rows.length,{mx:o,mz:a,Y:l,W:c,a:h}=i,u=[-h[1],h[0]],d=Math.atan2(-h[1],h[0]),g=(p,x,m)=>[o+h[0]*p+u[0]*x,l+m,a+h[1]*p+u[1]*x];if(e.n&&n%6===2){let x=Math.max(.5,e.n.length*.26+.16);s.box(...g(0,0,3),x,.52,.07,1196175,d);for(let m of[1,-1])t.text(e.n,g(0,.045*m,3),[-h[0]*m,-h[1]*m],.36,16777215,x-.1)}if(e.k===1&&n===Math.floor(r/2)&&c>1.9&&i.je("pristresok",2.1,2.8)){let x=Math.min(1.5,c-1),m=i.vol*(c/2-x/2-.12);for(let f of[-1.9,1.9])for(let v of[-x/2,x/2])s.rod(g(m+v,f,0),g(m+v,f,2.35),.04,5991024);s.box(...g(m,0,2.42),x+.35,.08,4.2,4082256,d).box(...g(m+(i.vol||1)*x/2,0,1.25),.03,1.8,3.8,10466491,d).box(...g(m+(i.vol||1)*(x/2-.3),0,.45),.4,.05,3,9067052,d);for(let f of[-1.9,1.9])s.box(...g(m,f,1.25),x,1.8,.03,10466491,d)}if(e.k===2&&n>r*.25&&n<r*.75&&c>2&&i.je("strecha",i.L/2,4.2)){let p=c-.5;s.box(...g(0,0,3.75),p,.12,i.L+.05,7173240,d).box(...g(0,0,3.62),.24,.16,i.L+.05,5002072,d);for(let x of[-1,1])s.box(...g(x*p/2,0,3.7),.05,.3,i.L+.05,5002072,d);n%2&&s.rod(g(0,0,0),g(0,0,3.7),.1,5002072,8)}}var eo=(s,t,e)=>{let n=document.createElement("canvas");n.width=s,n.height=t,e(n.getContext("2d"),s,t);let i=new Be(n);return i.wrapS=i.wrapT=$n,i.colorSpace=Me,i.anisotropy=8,i},Xv=()=>eo(256,256,(s,t)=>{let e=tn(17);s.fillStyle="#e6e2da",s.fillRect(0,0,t,t);for(let n=0;n<5200;n++){let i=176+e()*79|0;s.fillStyle=`rgba(${i},${i-6},${i-16},.75)`;let r=e()*t,o=e()*t,a=1.2+e()*2.6;s.fillRect(r,o,a,a),s.fillStyle="rgba(60,50,40,.22)",s.fillRect(r,o+a,a,1)}}),qv=()=>eo(256,256,(s,t)=>{let e=tn(23);s.fillStyle="#9c8f83",s.fillRect(0,0,t,t);for(let n=0;n<8;n++)for(let i=-1;i<4;i++){let r=.8+e()*.35;s.fillStyle=`rgb(${172*r|0},${84*r|0},${56*r|0})`,s.fillRect(i*64+(n%2?32:0)+2,n*32+2,60,28)}}),ur=null,ud=()=>{if(ur)return ur;let s=(t,e)=>new Ke({map:t,vertexColors:!0,roughness:e});return ur={omietka:s(Xv(),.95),tehla:s(qv(),.9)},Ln(ur.omietka,"st-omietka",.92,Xe),Ln(ur.tehla,"st-tehla",.92,Xe),ur},to=class extends ge{constructor(t){super(),this.m=t,this.u=[]}kvader(t,e,n,i,r,o,a=16777215){let l=e-t,c=i-n,h=o-r,u=new xn(l,c,h),d=u.attributes.uv,g=[[h,c,r,n],[h,c,r,n],[l,h,t,r],[l,h,t,r],[l,c,t,n],[l,c,t,n]];for(let x=0;x<24;x++){let m=g[x>>2];d.setXY(x,(d.getX(x)*m[0]+m[2])/this.m,(d.getY(x)*m[1]+m[3])/this.m)}let p=u.toNonIndexed();return this.u.push(...p.attributes.uv.array),this.geo(p,a,new te().setPosition((t+e)/2,(n+i)/2,(r+o)/2))}build(){let t=super.build();return t.setAttribute("uv",new St(this.u,2)),t}},Fh=new Map;function fd(s,t,e,n,i,r,o,a){Fh.has(a)||Fh.set(a,new Ke({map:eo(e,Math.round(e*t/s),a),transparent:!0,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2}));let l=new Xt(new un(s,t),Fh.get(a));return l.position.set(i,r,o),l.rotation.y=n,l.receiveShadow=!0,l}var Yv={modra:["#a9dcf2","#3f86bd","#17191c","#5e2769"],ohen:["#ffe07a","#d8452a","#1c1412","#f3f0e6"],zelena:["#d4f07a","#3c8f3a","#10180f","#e9c93a"],chrom:["#f4f6f7","#8f989e","#14171a","#b3262a"],ruzova:["#ffc4e4","#c2368c","#1c0f1a","#54c0c4"]},dd=s=>()=>(s=s*16807%2147483647)/2147483647,Ki=(s,t="modra",e=7)=>(n,i,r)=>{let o=dd(e*7919+1),[a,l,c,h]=Yv[t],u=[...s],d=u.length;n.lineJoin="round",n.textAlign="center",n.textBaseline="middle";for(let m=0;m<30;m++)n.fillStyle=[h,l,c,h][m%4],n.globalAlpha=.8,n.beginPath(),n.arc(i*(.06+.88*m/29),r*(.5+(m%2?.2:-.24)+(o()-.5)*.1),r*(.05+o()*.09),0,7),n.fill();n.globalAlpha=1;let g=Math.min(r*.68,i*1.18/d),p=u.map((m,f)=>[m,i*(.5+(f-(d-1)/2)*.86/d),r*(.53+(f%2?.035:-.035)),(o()-.5)*.24,.94+o()*.16]),x=m=>{for(let[f,v,y,_,T]of p)n.save(),n.translate(v,y),n.rotate(_),n.scale(T,T*1.12),n.font=`900 ${g}px "Arial Black", Arial, sans-serif`,m(f),n.restore()};x(m=>{n.strokeStyle=h,n.lineWidth=g*.3,n.strokeText(m,0,0)}),x(m=>{n.strokeStyle=n.fillStyle=c,n.lineWidth=g*.17;for(let f=0;f<5;f++)n.strokeText(m,g*.016*f,g*.016*f)}),x(m=>{let f=n.createLinearGradient(0,-g*.42,0,g*.42);f.addColorStop(0,a),f.addColorStop(.55,l),f.addColorStop(1,a),n.fillStyle=f,n.fillText(m,0,0),n.strokeStyle="rgba(255,255,255,.8)",n.lineWidth=g*.018,n.strokeText(m,-g*.018,-g*.018)});for(let m=0;m<7;m++){let f=i*(.1+o()*.8),v=r*.8;n.strokeStyle=c,n.lineWidth=g*.014,n.beginPath(),n.moveTo(f,v),n.lineTo(f,v+r*(.06+o()*.1)),n.stroke()}},fr=(s,t=3)=>(e,n,i)=>{let r=dd(s*104729+3),o=["Edo","VLK 87","\u0160ina","RUDO","\u0164uk","max","Ko\u013Eaj","ZETA","oko","BUM"];r(),e.lineCap=e.lineJoin="round",e.textAlign="center",e.textBaseline="middle";for(let a=0;a<t;a++){let l=o[r()*o.length|0],c=n/t,h=c*(a+.5),u=i*(.38+r()*.24),d=Math.min(i*.5,c*1.5/l.length);e.save(),e.translate(h,u),e.rotate(-.06-r()*.14),e.transform(1,0,-.22,1,0,0),e.font=`italic 700 ${d}px "Segoe Script", "Brush Script MT", "Comic Sans MS", cursive`,e.strokeStyle=e.fillStyle=["#16181a","#2447a0","#a3262c","#1c1d20","#1f6b3a"][r()*5|0],e.lineWidth=d*.07,e.fillText(l,0,0),e.strokeText(l,0,0);let g=c*.36;e.beginPath(),e.moveTo(-g,d*.52),e.quadraticCurveTo(0,d*.72,g,d*.44),e.lineTo(g*.5,d*.74),e.stroke(),e.lineWidth=d*.03;for(let p=0;p<3;p++){let x=(r()-.5)*g*1.6;e.beginPath(),e.moveTo(x,d*.3),e.lineTo(x,d*(.6+r()*.5)),e.stroke()}e.restore()}},pd=(s,t,e)=>{s.fillStyle="#5a86cf";for(let[o,a,l]of[[.14,.22,.09],[.3,.12,.07],[.72,.1,.08],[.88,.25,.1],[.09,.5,.07]])for(let c=0;c<5;c++)s.beginPath(),s.arc(t*o+Math.cos(c*1.257)*e*l*.7,e*a+Math.sin(c*1.257)*e*l*.7,e*l*.6,0,7),s.fill();let n=t*.24,i=t*.52,r=t*.12;s.lineWidth=e*.035,s.strokeStyle="#e9d23e",s.fillStyle="#2f7d44",s.beginPath(),s.moveTo(n,e),s.lineTo(n,e*.4+r),s.quadraticCurveTo(n,e*.4,n+r,e*.4),s.lineTo(n+i-r,e*.4),s.quadraticCurveTo(n+i,e*.4,n+i,e*.4+r),s.lineTo(n+i,e),s.fill(),s.stroke();for(let o of[-1,1])s.fillStyle="#eef0ea",s.beginPath(),s.arc(t*.5+o*t*.11,e*.6,e*.085,0,7),s.fill(),s.fillStyle="#16181a",s.beginPath(),s.arc(t*.5+o*t*.1,e*.61,e*.04,0,7),s.fill();s.strokeStyle="#16181a",s.lineWidth=e*.025,s.beginPath(),s.arc(t*.5,e*.72,e*.13,.4,2.74),s.stroke()};var gt=.34,en=gt+3.3,Ua=14600364,Oh=13350813,Pi=10328204,gs=9383723,xs=4869195,md=11840408,gd=7039591,Dn=[-28,-6.2,62,19];function Zv(s,t,e){let n=t/Dn[2],i=(()=>{let o=91;return()=>(o=o*16807%2147483647)/2147483647})();s.fillStyle="#5f5e5c",s.fillRect(0,0,t,e);for(let o=0;o<6e4;o++){let a=62+i()*72|0;s.fillStyle=`rgba(${a},${a},${a-5},.4)`;let l=.8+i()*.9;s.fillRect(i()*t,i()*e,l,l)}s.scale(n,n),s.translate(-Dn[0],-Dn[1]);for(let o=0;o<95;o++){let a=Dn[0]+i()*Dn[2],l=Dn[1]+i()*Dn[3],c=.8+i()*3.4,h=s.createRadialGradient(a,l,0,a,l,c),u=i()<.6?"150,144,130":"50,50,50";h.addColorStop(0,`rgba(${u},.34)`),h.addColorStop(1,`rgba(${u},0)`),s.fillStyle=h,s.fillRect(a-c,l-c,2*c,2*c)}s.lineCap=s.lineJoin="round",s.strokeStyle="rgba(70,70,71,.75)",s.lineWidth=.65,s.beginPath(),s.moveTo(15.2,12),s.lineTo(14.6,3),s.lineTo(15.6,-6),s.stroke();let r=o=>{for(let[a,l]of[["rgba(48,46,42,.8)",.1],["rgba(104,116,52,.85)",.07]])s.strokeStyle=a,s.lineWidth=l,l<.1&&s.setLineDash([.9,.5,.3,.8]),s.beginPath(),o.forEach(([c,h],u)=>{if(!u)s.moveTo(c,h);else{let[d,g]=o[u-1];s.quadraticCurveTo((d+c)/2+(i()-.5)*.6,(g+h)/2+(i()-.5)*.6,c,h)}}),s.stroke(),s.setLineDash([])};r([[5,1.8],[10,1.4],[17,.6],[24,1.2],[33,.4]]),r([[8,-5.2],[14,-4.6],[23,-4.9],[33,-4.4]]),r([[20,.8],[21.5,5],[20.6,11]]),r([[27,1],[28.4,6],[31,9]]),r([[-26,8.1],[-15,7.8],[-4,8.3],[7,7.6]]),r([[9,11],[10,6.5],[9.4,1.5]]);for(let[o,a,l]of[[6.6,-1.4,2.1],[8,-.8,1.9],[7.1,.2,1.6]]){let c=s.createRadialGradient(o,a,l*.3,o,a,l);c.addColorStop(0,"rgba(150,145,133,.42)"),c.addColorStop(1,"rgba(150,145,133,0)"),s.fillStyle=c,s.fillRect(o-l,a-l,2*l,2*l)}for(let[o,a]of[[18.6,1.9],[12.4,.2]]){s.fillStyle="#55504a",s.beginPath(),s.arc(o,a,.42,0,7),s.fill(),s.fillStyle="#6d5a4b",s.beginPath(),s.arc(o,a,.34,0,7),s.fill(),s.strokeStyle="#453d36",s.lineWidth=.03;for(let l=-2;l<3;l++)s.beginPath(),s.moveTo(o-.26,a+l*.11),s.lineTo(o+.26,a+l*.11),s.stroke()}s.strokeStyle="rgba(214,212,204,.7)",s.lineWidth=.14,s.beginPath(),s.moveTo(11.2,1.2),s.lineTo(13,2.6),s.moveTo(11.3,2.7),s.lineTo(12.9,1.1),s.stroke()}var ka=null,$v=()=>(ka||(ka=new Ke({map:eo(2048,Math.round(2048*Dn[3]/Dn[2]),Zv),roughness:.95,polygonOffset:!0,polygonOffsetFactor:-1}),Ln(ka,"st-asfalt",.92,Xe)),ka);function Na(s,t,e,n,i,r=.55,o=.28,a=!1){let l=Math.round(i/(a?1.6:1.1)),c=a?12173251:4931384,h=(u,d,g)=>{let p=r+(o-r)*u/l;return[t+d*p,n+i*u/l,e+g*p]};for(let[u,d]of[[-1,-1],[1,-1],[1,1],[-1,1]]){s.rod(h(0,u,d),h(l,u,d),.045,c,4);for(let g=0;g<6&&!a;g++)s.rod(h(g*.35,u*1.02,d*1.02),h((g+1)*.35,u*1.02,d*1.02),.055,g%2?15252764:1776669,4)}for(let u=0;u<l;u++)for(let[d,g,p,x]of[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]])u%2?s.rod(h(u,d,g),h(u+1,p,x),.02,c,3):s.rod(h(u,p,x),h(u+1,d,g),.02,c,3);if(a){for(let u of[.4,-2.6])for(let d=0;d<3;d++){let g=d*2.094+.5,p=t+Math.cos(g)*.75,x=e+Math.sin(g)*.75;s.box(p,n+i+u,x,.16,2.1,.32,15001318,-g)}for(let u of[-.7,-3.7])s.box(t,n+i+u,e,1.7,.06,1.7,10133925);s.rod([t,n+i,e],[t,n+i+3,e],.03,10133925,4);return}for(let u of[0,-1.6]){s.box(t,n+i+u,e,3.4,.14,.14,c);for(let d of[-1.5,0,1.5])s.rod([t+d,n+i+u,e],[t+d,n+i+u+.42,e],.06,7024418,6)}}var Se={vlaky:Ki("VLAKY","modra",3),liptov:Ki("LIPTOV","zelena",5),gorila:Ki("GORILA","chrom",9),r350:Ki("350","ohen",4),trat:Ki("TRA\u0164","ruzova",6),rusen:Ki("RU\u0160E\u0147","ohen",8),vlachy:Ki("VLACHY","modra",12),p1:fr(3,1),p2:fr(8,3),p3:fr(15,2),p4:fr(21,3),p5:fr(33,1)};function xd(s,t,e,n,i,r=2.6){let l=(n-i)/3,c=5915704,h=r/2,u=t,d=n;for(let g=0;g<3;g++){let p=Math.round(l/.165),x=5.5/p,m=l/p;for(let w=0;w<p;w++)s.box(u+(w+.5)*x,d-(w+1)*m-.35+m/2,e,x,m+.7,r,w%2?10854550:9999242);let f=u+5.5,v=d-l;s.box(f+2/2,v-.45,e,2,.9,r,10328204);for(let w of[-1,1]){let S=e+w*(h+.09),b=(P,R)=>[u+5.5*P,d-l*P+R,S],C=[b(0,-1.1),b(1,-1.1),b(1,.28),b(0,.28)],U=C.map(([P,R,k])=>[P,R,k+w*.16]);w>0?(s.quad(...U,10196619),s.quad(...[...C].reverse(),10196619)):(s.quad(...[...U].reverse(),10196619),s.quad(...C,10196619)),s.quad(...w>0?[C[3],U[3],U[2],C[2]].reverse():[C[3],U[3],U[2],C[2]],11315100);for(let P of[.65,1.05])s.rod(b(0,P),b(1,P),.028,c,5).rod(b(1,P),[f+2,v+P,S],.028,c,5);for(let P of[0,.5,1])s.rod(b(P,-.2),b(P,2.55),.05,c,6);s.rod(b(-.12,2.55+l*0),b(1.12,2.55),.05,c,6)}for(let w of[0,.5,1])s.rod([u+5.5*w,d-l*w+2.5,e-h-.1],[u+5.5*w,d-l*w+2.5,e+h+.1],.045,c,5);let y=30,_=0,T=1,M=w=>d+2.72-(l-.42)*w,E=(w,S)=>[u-.35+(5.5+2+.55)*w,M(w)+(S%2?.055:0),e-h-.4+(r+.8)*S/y];for(let w=0;w<y;w++){let S=w%2?10261891:11577749;s.quad(E(_,w),E(_,w+1),E(T,w+1),E(T,w),S),s.quad(E(T,w),E(T,w+1),E(_,w+1),E(_,w),7301726)}for(let w=0;w<4;w++){let S=.08+w*.27,b=u-.35+(5.5+2+.55)*S;s.rod([b,M(S)+.1,e-h-.4],[b,M(S)+.1,e+h+.4],.035,6117196,4)}u=f+2,d=v}}function jv(s,t){let e=new Le,n=new ge,i=new to(1.1),r=new to(.62),o=[],a=.42,l=(m,f,v,y,_=en,T=Ua)=>{r.kvader(m-.03,f+.03,-.7,gt+a,v-.03,y+.03),i.kvader(m,f,gt+a,_,v,y,T)};l(0,4.7,-.35,4.6),l(-17.6,0,-1.7,4.6),l(-22.6,-17.6,-3.4,4.6),l(-37.2,-22.6,-1.8,4.6),l(-40.2,-27.4,3.3,9.5,en+1,Ua),n.box(-6.35,gt-.55,-3.05,22.5,1.1,2.72,5983559).box(2.4,gt-.55,-1.02,4.99,1.1,1.4,5983559),n.box(6,.3-.6,-5.05,92,1.2,2.3,gd).box(-30,gt-.62,-3.1,14.8,1.16,2.7,gd);let c=(m,f,v=.52)=>{r.kvader(m-v/2-.05,m+v/2+.05,gt-.1,gt+.46,f-v/2-.05,f+v/2+.05),i.kvader(m-v/2,m+v/2,gt+.46,gt+2.66,f-v/2,f+v/2,Ua)};for(let m of[4.42,-1.7,-7.8,-13.9])c(m,-4.1);c(4.42,-1.55),i.kvader(-17.6,4.7,gt+2.66,en,-4.36,-3.84,Oh),i.kvader(4.16,4.7,gt+2.66,en,-3.84,-.35,Ua);for(let m of[-1.7,-7.8,-13.9])i.kvader(m-.2,m+.2,gt+2.8,en,-3.84,-1.7,Oh);r.kvader(-.42,.05,gt,gt+1.75,-1.76,-1.3),n.box(-6.5,en-.03,-2.2,22.2,.05,4.2,9078397);let h=(m,f,v,y,_=en)=>{let T=(m+f)/2,M=(v+y)/2,E=f-m,w=y-v;n.box(T,_+.08,M,E-.1,.16,w-.1,Pi).box(T,_+.2,M,E,.13,w,gs).box(T,_+.33,M,E+.1,.14,w+.1,10237490).box(T,_+.42,M,E-.1,.06,w-.1,xs)};h(-18,5.45,-4.95,5.35),h(-23.4,-17,-4.952,5.352),h(-37.9,-22.8,-2.5,5.348),h(-40.9,-26.7,2.7,10.15,en+1);let u=en+.62;for(let m=-37;m<5;m+=3)n.rod([m,en+.4,.4],[m,u,.4],.012,xs,4),m<3&&n.rod([m,u,.4],[m+3,u,.4],.008,xs,4);for(let[m,f]of[[-12,2.4],[-25,1.6]])i.kvader(m-.35,m+.35,en+.4,en+1.35,f-.3,f+.3,Oh),n.box(m,en+1.4,f,.86,.1,.76,Pi);n.box(4.71,gt+.45+1.03,.68,.05,2.06,1.12,md).box(5,gt+2.72,.6,.86,.12,1.95,Pi).box(5.02,gt+2.81,.6,.92,.05,2.02,gs);{let m=gt+2.84,f=gt+3.06,v=[4.72,f,-.35],y=[4.72,f,1.5],_=[5.44,m,1.6],T=[5.44,m,-.4];n.quad(v,y,_,T,gs),n.tri(y,[4.72,m,1.6],_,gs),n.tri(v,T,[4.72,m,-.4],gs)}for(let m=0;m<3;m++)n.box(4.72+(1.05-m*.32)/2,gt+.075+m*.15,.68,1.05-m*.32,.15,1.42-m*.05,m%2?9143930:Pi);for(let m of[-.08,1.44]){let f=(v,y)=>[4.76+v*1,gt+.45*(1-v)+y,m];n.rod(f(0,1),f(1,.92),.02,10504255).rod(f(0,.12),f(1,.1),.015,10504255);for(let v=0;v<=8;v++)n.rod(f(v/8,0),f(v/8,1-v*.01),v%8?.009:.02,10504255,4)}for(let[m,f]of[[4.62,-4.42],[-18.2,4.7],[-8.5,4.7]])n.rod([m,gt,f],[m,en,f],.045,4013888,8);let d=(m,f,v,y=1.2,_=1.15,T=gt+1.95,M=0)=>{n.box(m,T,f+v*.02,y+.14,_+.14,.07,14275782).box(m,T,f+v*.045,y,_,.05,M?md:2239539).box(m,T-_/2-.1,f+v*.07,y+.24,.05,.16,gs),M||n.box(m,T,f+v*.07,.05,_,.03,14275782).box(m,T+_*.18,f+v*.07,y,.04,.03,14275782)},g=(m,f,v,y=7027244)=>n.box(m,gt+1.04,f+v*.02,1.12,2.12,.08,14275782).box(m,gt+1.02,f+v*.05,.96,2.02,.06,y).box(m+.36,gt+1.02,f+v*.1,.04,.16,.05,12172480);d(-3.4,-1.7,-1),g(-5.9,-1.7,-1),d(-8.6,-1.7,-1,1.2,1.15,gt+1.95,1),d(-11.2,-1.7,-1),g(-15.2,-1.7,-1,5595226),d(-20.1,-3.4,-1,2.6,1.3);for(let m of[-25,-28.4,-31.8,-35.2])d(m,-1.8,-1);for(let m of[-3,-7,-11,-15])d(m,4.6,1);g(-20.4,4.6,1),d(-24.6,4.6,1);for(let m of[-30.5,-34,-37.5])d(m,9.5,1,1,.9,gt+1.85);n.box(-27.37,gt+3.1,7.6,.06,1.35,2.3,12174536);for(let m=0;m<4;m++)n.box(.8+m*1.05,gt+2.45,4.62,.26,.75,.06,2762790);n.rod([-27.3,gt,4.75],[-27.3,en+1,4.75],.05,gs,6),r.kvader(-2.4,-.42,gt,gt+1.2,-1.77,-1.68);for(let m of[-10,-12.9]){n.box(m,gt+.46,-2.1,1.7,.05,.42,3092787).box(m,gt+.78,-1.86,1.7,.36,.05,3092787);for(let f of[-.7,.7])n.box(m+f,gt+.23,-2.08,.06,.46,.4,2303270)}n.box(2.9,gt+.46,-.78,1.7,.05,.42,3092787).box(2.9,gt+.78,-.5,1.7,.36,.05,3092787);for(let m of[-.7,.7])n.box(2.9+m,gt+.23,-.74,.06,.46,.4,2303270);{let m=new Xt(new un(3.4,.5),t(s,{h:150}));m.position.set(-4.75,en-.32,-4.375),m.rotation.y=Math.PI,e.add(m)}for(let m of[1.4,-4.7,-10.8])o.push([m,en-.09,-2.9,1.2,.18]);o.push([5,gt+2.63,.6,.25,.25]);{n.box(-29,.38+1.1,-18.2-.75,6,2.1,.06,3875874).box(-29,.38+2.24,-18.2,6.3,.08,1.8,5909030).box(-29,.38+.45,-18.2-.5,5.4,.06,.38,7162412);for(let _ of[-3,3])n.box(-29+_,.38+1.1,-18.2,.06,2.1,1.5,3875874);for(let _ of[-3,0,3])n.rod([-29+_,.38,-18.2+.72],[-29+_,.38+2.2,-18.2+.72],.035,xs)}{let m=[[4.75,-6.2],[33.2,-6.2],[33.2,-2],[32.6,5.5],[33.8,9.6],[31.5,12.2],[24,12],[15,12.4],[9,11.6],[4.6,10.1],[-8,9.7],[-18,9.9],[-27.3,9.5],[-27.3,6.5],[-14,6.3],[-2,6.6],[4,6.1],[5.1,4.8]],f=new fa(new Wr(m.map(([T,M])=>new Rt(T,-M)))).rotateX(-Math.PI/2),v=f.attributes.position,y=f.attributes.uv;for(let T=0;T<v.count;T++)y.setXY(T,(v.getX(T)-Dn[0])/Dn[2],1-(v.getZ(T)-Dn[1])/Dn[3]);let _=new Xt(f,$v());_.position.y=.32,_.receiveShadow=!0,e.add(_)}{let _=gt+6;i.kvader(33.4,43,-.7,_-.5,-1.7,4.1,13087901),i.kvader(33.4-.03,43+.03,-.7,gt+.6,-1.7-.05,4.1+.05,10326146),i.kvader(33.4-.12,33.4+.28,gt+.6,_+.75,-1.7-.12,4.1+.12,12758937),n.box(33.4+.08,_+.8,(-1.7+4.1)/2,.5,.1,4.1- -1.7+.34,Pi),n.box((33.4+43)/2+.3,_-.4,(-1.7+4.1)/2,43-33.4+.5,.22,4.1- -1.7+1.5,Pi).box((33.4+43)/2+.3,_-.26,(-1.7+4.1)/2,43-33.4+.4,.08,4.1- -1.7+1.4,xs),i.kvader(43,50,-.7,gt+4.6,-1.7+.15,4.1-.1,13483173),n.box(46.6,gt+4.7,1.25,7.4,.2,6.3,Pi).box(46.6,gt+4.83,1.25,7.3,.07,6.2,xs);let T=(E,w,S,b)=>n.box(E,gt+3.5,w,S+(b?0:.16),.86,b?S+.16:.05,13815231).box(E+(b?.02:0),gt+3.5,w-(b?0:.02),b?.05:S,.7,b?S:.05,3423554).box(E+(b?.04:0),gt+3.5,w-(b?0:.04),b?.05:.06,.7,b?.06:.05,13815231);T(44.8,-1.7+.13,1.7),T(47.9,-1.7+.13,1.7),T(50.02,0,1.7,1),T(50.02,2.6,1.7,1),n.box(41.6,gt+1.5,-1.7-.02,1.7,3,.07,6252395).box(41.6,gt+1.5,-1.7-.06,.03,2.9,.03,4015175);let M=33.4-.13;n.box(M,gt+1.72,2.05,.06,3.44,2.7,9344927);for(let E of[-1,1]){n.box(M-.04,gt+1.7,2.05+E*.65,.05,3.3,1.24,11844806);for(let w of[.05,1.1,2.15,3.33])n.box(M-.075,gt+w,2.05+E*.65,.03,.09,1.24,10660790)}n.box(M-.08,gt+1.75,1.5,.02,.36,.26,13914154).box(M-.09,gt+1.82,1.44,.02,.18,.12,15921124).box(M-.1,gt+1.12,1.95,.05,.05,.16,3882818);for(let E=0;E<4;E++){let w=35.4+E*2.15;n.box(w,gt+2.3,4.1+.01,1.05,2.3,.05,7170656).box(w,gt+2.2,4.1+.03,.95,2.1,.04,10462604).box(w,gt+3.05,4.1+.05,.55,.5,.04,14869212).box(w,gt+3.05,4.1+.07,.42,.37,.03,3752522).box(w,gt+1.1,4.1+.09,1.2,.06,.18,Pi);for(let S=1;S<8;S++)n.box(w,gt+1.15+S*.26,4.1+.052,.95,.015,.01,8357231)}n.rod([33.4+.35,gt,4.1+.14],[33.4+.35,_-.5,4.1+.14],.055,12170140,8);for(let E of[35.6,38.4])d(E,-1.7,-1,1.1,1.2,gt+3.2);for(let E of[36.5,38,39.5])n.rod([E,_-.25,.4],[E,_+.7,.4],.07,7024418,6).box(E,_+.75,.4,.5,.06,.3,xs)}for(let[m,f,v]of[[13.2,-5.1,-1],[15.5,-19.4,1],[-44,-4.6,-1]]){let y=f+v*(f<-10?5.6:4.8);n.rod([m,-.4,f],[m,8.3,f],.15,3813933,10);for(let _=0;_<12;_++)n.rod([m,.36+_*.17,f],[m,.53+_*.17,f],.158,_%2?1776669:15778586,10);n.rod([m,6.95,f],[m,6.95,y],.03,5982784).rod([m,5.9,f],[m,6.9,y],.025,5982784).rod([m,6.95,f],[m,6.95,f+v*.5],.075,7024418,8)}for(let[m,f]of[[11.6,-4.9],[29,-4.9],[21,11.6]]){let v=f<0?1:-1;n.box(m,gt,f,.5,.14,.5,Pi).rod([m,gt,f],[m,gt+5.2,f],.055,10134182,8).rod([m,gt,f],[m,gt+1,f],.085,10134182,8).box(m,gt+5.22,f+v*.25,.26,.09,.75,6121067),o.push([m,gt+5.16,f+v*.3,.2,.5])}Na(n,31.6,-4.6,.2,10.5),Na(n,34.5,-22.6,-.6,11.4),Na(n,40.5,-4.9,.2,9.4),Na(n,30.7,26.3,-1,40,1.15,.42,!0);for(let m of[-1.5,0,1.5])for(let f of[0,-1.6]){let v=[31.6+m,11.1+f,-4.6],y=[34.5+m,11.2+f,-22.6],_=v;for(let T=1;T<=6;T++){let M=T/6,E=[v[0]+(y[0]-v[0])*M,v[1]+(y[1]-v[1])*M-2.4*M*(1-M),v[2]+(y[2]-v[2])*M];n.rod(_,E,.012,2236962,3),_=E}f||n.rod(v,[38+m,gt+6.75,.4],.012,2236962,3)}xd(n,54.6,-7.95,.74,-6.65),n.box(53.95,.3,-7.95,1.4,.86,2.9,10328204),xd(n,56.4,-21.9,.72,-6.6),n.box(54.6,.27,-20.4,3.7,.88,5.8,10328204);for(let[m,f]of[[[56.4,.7,-17.6],[56.4,.7,-20.5]],[[52.9,.7,-17.55],[56.4,.7,-17.55]],[[52.9,.7,-23.25],[56.4,.7,-23.25]]]){for(let v of[.55,1.05])n.rod([m[0],m[1]+v,m[2]],[f[0],f[1]+v,f[2]],.028,5915704,5);for(let v of[0,.5,1])n.rod([m[0]+(f[0]-m[0])*v,.6,m[2]+(f[2]-m[2])*v],[m[0]+(f[0]-m[0])*v,1.78,m[2]+(f[2]-m[2])*v],.035,5915704,5)}let p=Math.PI/2,x=(m,f,v,y,_,T,M)=>e.add(fd(m,f,m>2.4?1024:512,v,y,_,T,M));x(3.05,1.75,p,4.735,gt+1.28,3.02,Se.vlaky),x(1.05,.8,p,4.742,gt+1.75,.68,Se.p1),x(3.6,1.6,Math.PI,2,gt+1.5,-.385,Se.rusen),x(3.1,1.2,Math.PI,-10,gt+.68,-1.79,Se.liptov),x(2.3,1.1,Math.PI,-13.4,gt+1.3,-1.79,Se.p3),x(3.4,1.15,Math.PI,-20.1,gt+.66,-3.44,Se.gorila),x(3.4,1.2,Math.PI,-26.7,gt+.68,-1.84,Se.r350),x(3,1.2,Math.PI,-33.5,gt+1,-1.84,Se.p4),x(3,1.2,0,-5,gt+.68,4.64,Se.trat),x(3.2,1.2,0,-13,gt+.68,4.64,Se.rusen),x(2,1.1,0,-9,gt+.9,4.64,Se.p2),x(3.6,1.6,p,-27.36,gt+1.15,7.1,Se.vlachy),x(3.2,1.4,0,2.4,gt+1.05,4.64,Se.p3);for(let[m,f]of[[4.42,Se.p1],[-1.7,Se.p5],[-7.8,Se.p1],[-13.9,Se.p5]])x(.48,.7,p,m+.265,gt+1.35,-4.1,f),x(.48,.7,Math.PI,m,gt+1.5,-4.365,f);return x(.48,.7,p,4.685,gt+1.4,-1.55,Se.p5),x(1.9,1.35,-p,33.24,gt+.72,-.55,pd),x(1.2,.8,-p,33.24,gt+1.95,-.75,Se.p1),x(2.4,1.3,-p,33.19,gt+.95,2.05,Se.p4),x(4.6,1.7,Math.PI,37.2,gt+1.35,-1.76,Se.liptov),x(4.4,1.8,Math.PI,46.4,gt+1.4,-1.6,Se.gorila),x(3.6,1.6,p,50.05,gt+1.3,1.6,Se.rusen),x(1.4,.9,Math.PI,41.6,gt+1.5,-1.81,Se.p1),x(2.8,1.5,0,-30.5,1.35,-18.91,Se.trat),x(2.6,1.4,0,-27.6,1.35,-18.91,Se.r350),x(3.4,1.5,Math.PI,-29,1.35,-18.99,Se.gorila),{G:e,b:n,o:i,t:r,svetla:o}}var vd={nazov:"Liptovsk\xE9 Vlachy",p:[194747001,490877774],os:[17.3,-3.5],podlazia:1,zem:.28,casti:[[-17.6,4.7,-4.4,4.6],[-22.6,-17.6,-3.4,4.6],[-37.2,-22.6,-1.8,4.6],[-40.2,-27.4,3.3,9.5],[33.3,50,-1.7,4.2]],obrys:[[4.7,-4.4],[4.7,4.6],[-27.4,4.6],[-27.4,9.5],[-40.2,9.5],[-40.2,3.3],[-37.2,3.3],[-37.2,-1.8],[-22.6,-1.8],[-22.6,-3.4],[-17.6,-3.4],[-17.6,-4.4]],plocha:[-42,53,-4.9,12.5],postav:jv};var Bh={"Liptovsk\xE9 Vlachy":vd};var dr=(s,t,e)=>{let n=!1;for(let i=0,r=s.length-1;i<s.length;r=i++)s[i][1]>e!=s[r][1]>e&&t<(s[r][0]-s[i][0])*(e-s[i][1])/(s[r][1]-s[i][1])+s[i][0]&&(n=!n);return n},mr=(s,t,e)=>{if(!s.ob)return Math.hypot(s.c[0]-t,s.c[1]-e)-s.r;let[n,i,r,o,a,l,c,h]=s.ob,u=t-n,d=e-i,g=u*r+d*o,p=d*r-u*o;return Math.hypot(Math.max(a-g,0,g-l),Math.max(c-p,0,p-h))},_n=200,Jv=new V(0,1,0);function Hh(s,t,e){return s.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=(modelMatrix*vec4(position,1.0)).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vQ; float qH(vec3 p){ p=fract(p*0.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float qN(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mix(qH(i),qH(i+vec3(1,0,0)),f.x),mix(qH(i+vec3(0,1,0)),qH(i+vec3(1,1,0)),f.x),f.y),mix(mix(qH(i+vec3(0,0,1)),qH(i+vec3(1,0,1)),f.x),mix(qH(i+vec3(0,1,1)),qH(i+vec3(1,1,1)),f.x),f.y),f.z); }`).replace("#include <color_fragment>",`#include <color_fragment>
vec3 qp=mod(vQ,vec3(2000.0)); diffuseColor.rgb*=${(1-e).toFixed(2)}+${(2*e).toFixed(2)}*(qN(qp*${t.toFixed(1)})*0.55+qN(qp*${(t*5.3).toFixed(1)})*0.45);`)},s}function Kv(){let s=tn(5),t=512,e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d");n.fillStyle="#3d3935",n.fillRect(0,0,t,t);for(let r=0;r<5200;r++){let o=s()*t,a=s()*t,l=4+s()*6,c=5+(s()*3|0),h=s()*6.28,u=92+s()*88,d=s()*16,g=[];for(let p=0;p<c;p++){let x=h+p/c*6.28,m=l*(.7+s()*.45);g.push([Math.cos(x)*m,Math.sin(x)*m*.85])}for(let p of[0,-t,t])for(let x of[0,-t,t]){let m=o+p,f=a+x;if(m<-12||m>t+12||f<-12||f>t+12)continue;let v=(y,_,T)=>{n.beginPath(),g.forEach((M,E)=>E?n.lineTo(m+M[0]*T+y,f+M[1]*T+_):n.moveTo(m+M[0]*T+y,f+M[1]*T+_)),n.closePath(),n.fill()};n.fillStyle="rgba(18,16,14,.75)",v(1.6,2,1.08),n.fillStyle=`rgb(${u+d|0},${u+d*.45|0},${u-5|0})`,v(0,0,1),n.fillStyle="rgba(255,250,240,.16)",v(-.8,-1,.6)}}let i=new Be(e);return i.wrapS=i.wrapT=$n,i.anisotropy=12,i.colorSpace=Me,i}function pr(s,t={}){let e=t.w||1024,n=t.h||192,i=document.createElement("canvas");i.width=e,i.height=n;let r=i.getContext("2d");r.fillStyle=t.bg||"#12408f",r.fillRect(0,0,e,n),t.frame!==!1&&(r.strokeStyle=t.fg||"#fff",r.lineWidth=n*.035,r.strokeRect(n*.06,n*.06,e-n*.12,n-n*.12)),r.fillStyle=t.fg||"#fff",r.textAlign="center",r.textBaseline="middle";let o=n*.56;do r.font=`700 ${o}px Arial, sans-serif`,o-=3;while(r.measureText(s).width>e*.9);r.fillText(s,e/2,n*.53);let a=new Be(i);return a.colorSpace=Me,a.anisotropy=8,new Ke({map:a,roughness:.5})}var Fa=class{constructor(t,e){this.scene=t,this.net=e,this.loaded=new Map,this.range=1700,this.lamps=[],this.m={ballast:new Ce({map:Kv()}),top:new Ke({color:12172480,metalness:.95,roughness:.28}),side:Hh(new Ke({color:5978664,metalness:.2,roughness:.85}),1.5,.25),sleeper:Hh(new Ce({color:16777215}),2.5,.28),stat:Hh(new Ke({vertexColors:!0,roughness:.82,metalness:.05}),.9,.13),glow:new De({vertexColors:!0,fog:!1}),wire:new Si({color:2762790}),mast:new Ke({vertexColors:!0,roughness:.6,metalness:.35})},Ln(this.m.ballast,"lozko",.62,Xe),Ln(this.m.sleeper,"podval",.5,Xe),Ln(this.m.stat,"stanica",.92,Xe),this.sleeperG=new xn(2.5,.2,.27),this.sleeperG.translate(0,-.27,0),this.mastG=this.mast(),this.reset()}mast(){let t=new ge,e=9212566,n=7024418;return t.box(.09,3.4,0,.03,8,.24,e).box(-.09,3.4,0,.03,8,.24,e).box(0,3.4,0,.18,8,.03,e).box(0,-.45,0,.7,.5,.7,10131344),t.rod([-.1,6.95,0],[-3.05,6.95,0],.028,e).rod([-.1,5.95,0],[-3.05,6.92,0],.024,e).rod([-1.55,6.42,0],[-2.7,5.78,0],.018,e).rod([-2.7,5.78,0],[-3.1,5.53,0],.014,e),t.rod([-.2,6.95,0],[-.55,6.95,0],.075,n,8).rod([-.2,5.98,0],[-.5,6.08,0],.075,n,8),t.build()}reset(){for(let t of this.loaded.values())this.dispose(t);this.loaded.clear(),this.pieces=new Map,this.platforms=[],this.buildings=[],this.crossings=[],this.lamps=[],this.wait=[],this.navest=new Map,this.predl=new Set,this.plochy=[]}obj(t,e,n,i,r,o,a){let l=this.up?this.up.naj(t,e,n):null;return this.ED&&!l&&this.ED.push({d:t,x:e,z:n,y:i,r,h:o,...a}),!!l}dispose(t){this.scene.remove(t),t.traverse(e=>{e.geometry&&e.geometry!==this.sleeperG&&e.geometry!==this.mastG&&e.geometry!==this.signG&&e.geometry.dispose(),e.isInstancedMesh&&e.dispose()})}put(t,e,n,i){let r=Math.floor(t/_n)+","+Math.floor(e/_n);this.pieces.has(r)||this.pieces.set(r,{runs:[],plats:[],blds:[],sigs:[],stops:[],decks:[],tubes:[],cross:[],zn:[]}),this.pieces.get(r)[n].push(i);let o=this.loaded.get(r);o&&(this.dispose(o),this.loaded.delete(r))}add(t,e){let n=this.net,i=(o,a,l,c)=>this.put(o,a,l,c),r=t.map(o=>{let a=[];for(let u=0;u<o.n;u++){if(u){let d=o.s[u]-o.s[u-1],g=Math.ceil(d/25),p=[];for(let x=1;x<g;x++)p.push(x/g);for(let x of[...o.br,...o.tu])for(let m of x){let f=(m-o.s[u-1])/d;f>.001&&f<.999&&p.push(f)}p.sort((x,m)=>x-m);for(let x of p)a.push([o.x[u-1]+(o.x[u]-o.x[u-1])*x,o.z[u-1]+(o.z[u]-o.z[u-1])*x,o.s[u-1]+d*x])}a.push([o.x[u],o.z[u],o.s[u]])}let l=(u,d)=>u.some(g=>d>=g[0]-.05&&d<=g[1]+.05);a.forEach((u,d)=>{let g=a[Math.max(0,d-1)],p=a[Math.min(a.length-1,d+1)],x=Math.hypot(p[0]-g[0],p[1]-g[1])||1;u.push((p[0]-g[0])/x,(p[1]-g[1])/x,n.y(o.i,u[2]),l(o.tu,u[2])?2:l(o.br,u[2])?1:0)});for(let[u,d]of[[o.br,"decks"],[o.tu,"tubes"]])for(let g of u)for(let p=g[0],x=Math.max(1,Math.ceil((g[1]-g[0])/180)),m=0;m<x;m++){let f=p+(g[1]-p)*m/x,v=p+(g[1]-p)*(m+1)/x,y=n.at(o.i,(f+v)/2);i(y.x,y.z,d,{e:o.i,a:f,b:v,p0:m===0,p1:m===x-1,L:g[1]-g[0]})}let c=null,h=null;for(let u=1;u<a.length;u++){let d=(a[u][0]+a[u-1][0])/2,g=(a[u][1]+a[u-1][1])/2,p=Math.floor(d/_n)+","+Math.floor(g/_n);p!==h&&(h=p,c={e:o.i,pts:[a[u-1]]},i(d,g,"runs",c)),c.pts.push(a[u])}for(let u of[0,1])if(!n.links.has(o.i*2+u)){let d=n.at(o.i,u?o.len:0),g=u?1:-1;i(d.x,d.z,"stops",{y:n.y(o.i,u?o.len:0),x:d.x,z:d.z,fx:d.tx*g,fz:d.tz*g})}return a});for(let o of e.sg){let a=n.edges[o[0]],l=o[1]/1e5*a.len,c=n.at(o[0],l);{let h=this.navest.get(o[0]);h||this.navest.set(o[0],h=[]),h.push({s:l,dir:o[2],kind:o[3],dwarf:o[4],ref:o[5],x:c.x,z:c.z,y:n.y(o[0],l),fx:c.tx*o[2],fz:c.tz*o[2]})}i(c.x,c.z,"sigs",{y:n.y(o[0],l),x:c.x,z:c.z,fx:c.tx*o[2],fz:c.tz*o[2],kind:o[3],dwarf:o[4],ref:o[5]})}for(let o of e.x){let a=n.edges[o[0]],l=o[1]/1e5*a.len,c=n.at(o[0],l),h={e:o[0],s:l,x:c.x,z:c.z,y:n.y(o[0],l),u:[o[2],o[3]],w:o[4],track:o[5],bar:o[6]};this.crossings.push(h),i(c.x,c.z,"cross",h)}for(let[o,a,l,c,h]of e.zn||[]){let u=n.zc(o,a/1e5*n.edges[o].c[n.edges[o].n-1]),d=n.at(o,u);i(d.x,d.z,"zn",{t:c,v:h,x:d.x,z:d.z,y:n.y(o,u),fx:d.tx*l,fz:d.tz*l})}for(let[o,a,l]of e.km||[]){let c=n.edges[o];for(let h=l>0?(100-a%100)%100:a%100;h<c.c[c.n-1];h+=100){let u=Math.round((a+l*h)/100)*100,d=n.zc(o,h),g=n.at(o,d);u>=0&&i(g.x,g.z,"zn",{t:"km",v:u,x:g.x,z:g.z,y:n.y(o,d),fx:g.tx,fz:g.tz})}}for(let o of e.pl)this.wait.push(["p",o]);for(let o of e.b)Bh[n.stations[o.s].name]||this.wait.push(["b",o]);return this.predlohy(),this.wait=this.wait.filter(([o,a])=>{let l=n.pts(a.p),c=n.yNear(l[0][0],l[0][1],o==="p"?20:90);if(c===null)return!0;if(o==="p"){let h=[];for(let d=0;d<l.length;d+=2)h.push([...l[d],...l[d+1],n.yNear((l[d][0]+l[d+1][0])/2,(l[d][1]+l[d+1][1])/2,20)??c]);let u={st:a.s,rows:h,n:a.n,k:a.k};this.platforms.push(u);for(let d=1;d<h.length;d++){let g=h[d-1],p=h[d];d%6===2&&this.lamps.push([(g[0]+g[2])/2,(g[1]+g[3])/2,g[4]]),i((g[0]+p[2])/2,(g[1]+p[3])/2,"plats",{p:u,i:d})}}else{let h=l.reduce((d,g)=>[d[0]+g[0]/l.length,d[1]+g[1]/l.length],[0,0]),u={st:a.s,l:a.l,pts:l,c:h,r:Math.max(...l.map(d=>Math.hypot(d[0]-h[0],d[1]-h[1]))),y:n.yNear(h[0],h[1],90)??c};u.nad=this.podBudovou(l),this.buildings.push(u),i(h[0],h[1],"blds",u)}return!1}),r}predlohy(){let t=this.net;for(let e of Object.values(Bh)){if(this.predl.has(e))continue;let n=t.stations.findIndex(x=>x.name===e.nazov);if(n<0||!t.stations[n].on.length)continue;let i=t.X(e.p[0]),r=t.Z(e.p[1]),o=t.yNear(i,r,40);if(o===null)continue;this.predl.add(e);let a=Math.hypot(...e.os),l=e.os[0]/a,c=e.os[1]/a,h=(x,m)=>[i+x*l-m*c,r+x*c+m*l],u=e.obrys.map(x=>h(...x)),d=([x,m,f,v])=>h((x+m)/2,(f+v)/2),g=x=>[i,r,l,c,...x];for(let x of e.casti){let[m,f,v,y]=x;this.buildings.push({st:n,l:e.podlazia,pts:[[m,v],[f,v],[f,y],[m,y]].map(_=>h(..._)),c:d(x),r:Math.hypot(f-m,y-v)/2,y:o,ob:g(x)})}this.plochy.push({c:d(e.plocha),r:Math.hypot(e.plocha[1]-e.plocha[0],e.plocha[3]-e.plocha[2])/2,y:o+e.zem,ob:g(e.plocha)});let p=d(e.casti[0]);this.put(p[0],p[1],"blds",{st:n,l:e.podlazia,pts:u,c:p,r:Math.max(...u.map(x=>Math.hypot(x[0]-p[0],x[1]-p[1]))),y:o,m:e,x:i,z:r,ux:l,uz:c})}}predloha(t,e,n,i,r){let o=ud(),{G:a,b:l,o:c,t:h,svetla:u}=n.m.postav(this.net.stations[n.st].name,pr);for(let[d,g]of[[l,this.m.stat],[c,o.omietka],[h,o.tehla]]){let p=new Xt(d.build(),g);p.castShadow=p.receiveShadow=!0,a.add(p)}a.position.set(n.x-i,0,n.z-r),a.rotation.y=Math.atan2(-n.uz,n.ux),e.add(a);for(let[d,g,p,x,m]of u)t.box(n.x-i+d*n.ux-p*n.uz,g,n.z-r+d*n.uz+p*n.ux,x,.05,m,16772548,a.rotation.y)}podBudovou(t,e){let n=t.map(u=>u[0]),i=t.map(u=>u[1]),r=this.net,o=r.cell,a=Math.min(...n),l=Math.max(...n),c=Math.min(...i),h=Math.max(...i);for(let u=Math.floor(a/o);u<=Math.floor(l/o);u++)for(let d=Math.floor(c/o);d<=Math.floor(h/o);d++)for(let[g,,p,x,m,f]of r.grid.get(u+","+d)||[]){let v=Math.ceil(Math.hypot(m-p,f-x)/3)||1;for(let y=0;y<=v;y++)if(dr(t,p+(m-p)*y/v,x+(f-x)*y/v)){let _=r.edges[g];if(_.tu.length){let T=1e9,M=0;for(let E=0;E<_.n;E++){let w=Math.hypot(_.x[E]-p,_.z[E]-x);w<T&&(T=w,M=_.s[E])}if(_.tu.some(E=>M>=E[0]-5&&M<=E[1]+5))continue}if(!e||_.main||!dr(t,_.x[0],_.z[0])&&!dr(t,_.x[_.n-1],_.z[_.n-1]))return!0}}return!1}blocked(t,e,n){let i=this.platforms.filter(o=>o.rows.some(a=>Math.hypot(a[0]-t,a[1]-e)<n+12)),r=this.buildings.filter(o=>Math.hypot(o.c[0]-t,o.c[1]-e)<o.r+n+10);return!i.length&&!r.length?null:(o,a,l=.4)=>{for(let c of r)if(mr(c,o,a)<l)return!0;for(let c of i)for(let h=1;h<c.rows.length;h++){let u=c.rows[h-1],d=c.rows[h],g=(u[0]+u[2])/2,p=(u[1]+u[3])/2,x=(d[0]+d[2])/2,m=(d[1]+d[3])/2,f=x-g,v=m-p,y=f*f+v*v,_=Math.max(0,Math.min(1,((o-g)*f+(a-p)*v)/y));if(Math.hypot(g+f*_-o,p+v*_-a)<Math.hypot(u[0]-u[2],u[1]-u[3])/2+l)return!0}return!1}}sweep(t,e,n,i,r){let o=[],a=[],l=[],c=[];for(let u of t)for(let[d,g,p,x]of e){let m=Math.hypot(p-d,x-g),f=-(x-g)/m,v=(p-d)/m,y=o.length/3;u.pts.forEach((_,T)=>{let M=-_[4],E=_[3];for(let[w,S]of[[d,g],[p,x]])o.push(_[0]-n+M*w,S+_[5],_[1]-i+E*w),a.push(M*f,v,E*f),r&&l.push((_[0]-n+M*w)/2.5,(_[1]-i+E*w)/2.5);if(T){let w=y+T*2;c.push(w-2,w-1,w,w-1,w+1,w)}})}let h=new re;return h.setAttribute("position",new St(o,3)),h.setAttribute("normal",new St(a,3)),r&&h.setAttribute("uv",new St(l,2)),h.setIndex(c),h}build(t){let e={},n=p=>{let x=this.vrstvy?p:"vse";return e[x]||(e[x]={b:new ge,glow:new ge,glowN:new ge,T:new za,LA:[],v:p})},i=this.pieces.get(t),[r,o]=t.split(",").map(Number),a=r*_n,l=o*_n,c=new Le;c.position.set(a,0,l);let h=(p,x,m,f=!0)=>{let v=new Xt(p,x);return v.castShadow=m,v.receiveShadow=f,c.add(v),v},u=(p,x)=>{let m=n(p),f=c.children.length;if(this.T=m.T,this.LA=m.LA,x(m.b,m.glow,m.glowN),this.vrstvy)for(let v=f;v<c.children.length;v++)c.children[v].traverse(y=>y.layers.set(An[p]))};this.ED=this.vrstvy?c.userData.ed=[]:null,i.runs.length&&u("kolaje",()=>{h(this.sweep(i.runs,[[-3.1,yn-.05,-1.95,-.2],[-1.95,-.2,1.95,-.2],[1.95,-.2,3.1,yn-.05]],a,l,!0),this.m.ballast,!1);let p=.7535,x=[],m=[];for(let S of[-p,p])x.push([S-.036,0,S+.036,0]),m.push([S-.036,-.045,S-.036,0],[S-.012,-.15,S-.012,-.045],[S-.072,-.17,S-.012,-.145],[S+.036,0,S+.036,-.045],[S+.012,-.045,S+.012,-.15],[S+.012,-.145,S+.072,-.17]);h(this.sweep(i.runs,x,a,l),this.m.top,!1),h(this.sweep(i.runs,m,a,l),this.m.side,!1);let f=[],v=new Oe,y=new te,_=new V(1,1,1),T=new V;for(let S of i.runs){let b=this.net.edges[S.e];for(let C=1;C<S.pts.length;C++){let U=S.pts[C-1],P=S.pts[C],R=P[2]-U[2],k=Math.atan2(P[0]-U[0],P[1]-U[1]);for(let I=Math.ceil(U[2]/.61)*.61;I<P[2];I+=.61){let L=(I-U[2])/R;f.push([U[0]+(P[0]-U[0])*L-a,U[5]+(P[5]-U[5])*L-.002*(S.e%6),U[1]+(P[1]-U[1])*L-l,k,b.main,Math.atan2(U[5]-P[5],R)])}}}let M=new Tn(this.sleeperG,this.m.sleeper,f.length),E=new kt(9276035),w=new $e(0,0,0,"YXZ");f.forEach((S,b)=>{v.setFromEuler(w.set(S[5],S[3],0)),y.compose(T.set(S[0],S[1],S[2]),v,_),M.setMatrixAt(b,y),M.setColorAt(b,E)}),M.receiveShadow=!0,M.computeBoundingSphere(),c.add(M),c.userData.sleepers=M}),i.runs.length&&u("trakcia",()=>this.catenary(i.runs,c,a,l));let d=this.SL||[];this.SL=null,u("kolaje",p=>{for(let x of i.decks)this.deck(p,x,a,l);for(let x of i.tubes)this.tube(c,x,a,l);for(let x of i.cross)this.crossing(p,x,a,l)}),u("stanice",(p,x,m)=>{for(let f of i.plats)this.platform(p,m,c,f,a,l)});let g=(p,x,m)=>u(p,(f,v,y)=>{let _=[f,v,y].map(M=>M.p.length),T=c.children.length;m(f,v,y),[f,v,y].forEach((M,E)=>{for(let w=_[E]+1;w<M.p.length;w+=3)M.p[w]+=x});for(let M=T;M<c.children.length;M++)c.children[M].position.y+=x});for(let p of i.blds)this.obj("stanica",p.c[0],p.c[1],p.y+(p.nad?7.3:-1),p.r,p.l*3.5+2,{pts:p.pts,st:p.st})||g("stanice",p.y,(x,m,f)=>this.building(x,f,c,p,a,l));for(let p of i.sigs)this.obj("navestidlo",p.x-p.fz*2.36,p.z+p.fx*2.36,p.y,.7,p.dwarf?1:5.6,{kind:p.kind,ref:p.ref}),g("navestidla",p.y,(x,m)=>this.signal(x,m,p,a,l));for(let p of i.stops)this.obj("zarazadlo",p.x,p.z,p.y-.5,1.6,2);for(let[p,x]of[[i.decks,"most"],[i.tubes,"tunel"]])for(let m of p){let f=this.net.at(m.e,(m.a+m.b)/2);this.obj(x,f.x,f.z,this.net.y(m.e,(m.a+m.b)/2)-1.8,2.6,x==="most"?1.6:8,{dl:m.L})}for(let p of i.stops)g("kolaje",p.y,x=>this.buffer(x,p,a,l));u("trakcia",(p,x,m)=>{for(let[f,v,y,_,T,M,E]of d)p.rod([f,v+M-.35,y],[f+_*E,v+M,y+T*E],.035,7041654,5).box(f+_*E,v+M,y+T*E,.7,.1,.28,3817540,Math.atan2(-T,_)),m.box(f+_*E,v+M-.07,y+T*E,.55,.04,.2,16769710,Math.atan2(-T,_))}),u("navestidla",p=>{for(let x of i.zn)ld(p,this.T,x,this,a,l)}),c.userData.lamps=[];for(let p of Object.values(e))u(p.v,()=>{if(p.LA.length&&c.add(Ta(p.LA.map(x=>[x[0],x[1],x[2],x[4]||[0,0,0,0].fill(x[3]-.14)]))),p.T.empty||h(p.T.build(),cd(),!1),p.b.empty||h(p.b.build(),this.m.stat,!0),p.glow.empty||h(p.glow.build(),this.m.glow,!1,!1),!p.glowN.empty){let x=h(p.glowN.build(),this.m.glow,!1,!1);x.visible=this.night>.4,c.userData.lamps.push(x)}});return this.ED=null,c}lampaStoziar(t,e,n,i,r,o,a){let l=be(Math.round(t),Math.round(e))%100,c=1e9,h=1;for(let m of this.net.stations){let f=Math.hypot(m.x-t,m.z-e);f<c&&(c=f,h=m.halt)}let u=this.crossings.some(m=>Math.hypot(m.x-t,m.z-e)<45);if(l>=(c<(h?130:700)?62:u?80:7))return;let d=7.4,g=1.5,p=t-o,x=e-a;(this.SL||(this.SL=[])).push([p,n,x,i,r,d,g]),this.LA.push([p+i*g,n+d-.12,x+r*g,n-.17])}catenary(t,e,n,i){let r=[],o=[],a=this.net,l=54;for(let c of t){let h=a.edges[c.e];if(!h.el)continue;let u=h.c[h.n-1],d=Math.max(1,Math.round(u/l)),g=u/d,p=h.len/d,x=y=>a.zc(c.e,y*g),m=c.pts[0][2],f=c.pts[c.pts.length-1][2],v=y=>{let _=a.at(c.e,x(y)),T=y===0||y===d?0:y%2?.2:-.2;return{x:_.x,z:_.z,rx:-_.tz,rz:_.tx,zz:T,y:a.y(c.e,x(y))}};for(let y=0;y<d;y++){let _=x(y+.5);if(_<m||_>=f)continue;let T=v(y),M=v(y+1),E=(C,U)=>{let P=x(y+C),R=a.at(c.e,P),k=T.zz+(M.zz-T.zz)*C;return[R.x-R.tz*k-n,U+a.y(c.e,P),R.z+R.tx*k-i]},w=8,S=E(0,5.52),b=E(0,6.95);for(let C=1;C<=w;C++){let U=C/w,P=E(U,5.52),R=6.95-1*4*U*(1-U),k=E(U,p<25?6.95:R);o.push(...S,...P,...b,...k),C<w&&p>=25&&o.push(...P,...k),S=P,b=k}if(y>0||p>40)for(let C of c.e%2?[1,-1]:[-1,1]){let U=T.x+T.rx*3.15*C,P=T.z+T.rz*3.15*C;if(h.tu.some(k=>x(y)>k[0]-1&&x(y)<k[1]+1)||a.near(U,P,6)<2.45)continue;let R=this.blocked(U,P,4);if(!(R&&R(U,P,-.3))){if(this.obj("stoziar",U,P,T.y-.6,.7,8.2))break;r.push([U-n,P-i,Math.atan2(-T.rz*C,T.rx*C),T.y]),this.lampaStoziar(U,P,T.y,-T.rx*C,-T.rz*C,n,i);break}}}}if(o.length){let c=new re;c.setAttribute("position",new St(o,3));let h=new qi(c,this.m.wire);e.add(h),e.userData.wire=h}if(r.length){let c=new Tn(this.mastG,this.m.mast,r.length),h=new te,u=new Oe;r.forEach((d,g)=>{u.setFromAxisAngle(Jv,d[2]),h.compose(new V(d[0],d[3],d[1]),u,new V(1,1,1)),c.setMatrixAt(g,h)}),c.castShadow=c.receiveShadow=!0,c.computeBoundingSphere(),e.add(c)}}tube(t,e,n,i){let r=this.net,o=e.b-e.a,a=Math.max(1,Math.ceil(o/12)),l=[],c=r.at(e.e,(e.a+e.b)/2),h=f=>r.near(c.x-c.tz*f*4.4,c.z+c.tx*f*4.4,3,e.e)<2.4,u=[[0,6.7],[1.4,6.5],[2.5,5.8],[3.1,4.4],[3.3,2.2],[3.3,-.62]],d=[[0,6.7],[2.5,6.7]],g=new ge,p=[...h(-1)?d:u].reverse().map(([f,v])=>[-f,v]).concat((h(1)?d:u).slice(1));for(let f=0;f<=a;f++){let v=e.a+o*f/a,y=r.at(e.e,v);l.push({x:y.x-n,z:y.z-i,y:r.y(e.e,v),rx:-y.tz,rz:y.tx,tx:y.tx,tz:y.tz})}let x=(f,v,y,_=0)=>[f.x+f.rx*v+f.tx*_,f.y+y,f.z+f.rz*v+f.tz*_];for(let f=1;f<=a;f++){let v=l[f-1],y=l[f];for(let _=1;_<p.length;_++)g.quad(x(v,...p[_-1]),x(v,...p[_]),x(y,...p[_]),x(y,...p[_-1]),f%2?2828583:3157547);g.quad(x(v,-3.3,-.62),x(y,-3.3,-.62),x(y,3.3,-.62),x(v,3.3,-.62),2499359)}for(let[f,v,y]of[[l[0],e.p0,-.4],[l[a],e.p1,.4]])if(v)for(let _=1;_<p.length;_++){let T=b=>{let C=b[1]>5?1.9:1.2;return[b[0]*(1+1.3/Math.max(3.3,Math.abs(b[0])+.01)*(Math.abs(b[0])>1?1:.4)),b[1]>0?b[1]+(b[1]>4?C:0):b[1]-1]},M=p[_-1],E=p[_],w=T(M),S=T(E);g.quad(x(f,...M,y),x(f,...E,y),x(f,...S,y),x(f,...w,y),10130308),g.quad(x(f,...w,y),x(f,...S,y),x(f,...S,-y*3),x(f,...w,-y*3),9077880),g.quad(x(f,...M,y),x(f,...E,y),x(f,...E,0),x(f,...M,0),6972762)}let m=new Xt(g.build(),this.m.tube||(this.m.tube=new Ce({vertexColors:!0,side:Ne})));m.castShadow=!0,t.add(m)}deck(t,e,n,i){let r=e.b-e.a,o=Math.max(1,Math.ceil(r/8)),a=this.net,l=2.5,c=[];for(let p=0;p<=o;p++){let x=e.a+r*p/o,m=a.at(e.e,x);c.push({x:m.x-n,z:m.z-i,y:a.y(e.e,x),rx:-m.tz,rz:m.tx})}let h=(p,x,m)=>[p.x+p.rx*x,p.y+m,p.z+p.rz*x],u=9407362,d=5925468,g=r>14?-1.75:-1.25;for(let p=1;p<=o;p++){let x=c[p-1],m=c[p];t.quad(h(x,-l,-.5),h(x,l,-.5),h(m,l,-.5),h(m,-l,-.5),u),t.quad(h(x,l,g),h(x,-l,g),h(m,-l,g),h(m,l,g),u),t.quad(h(x,-l,g),h(x,-l,-.1),h(m,-l,-.1),h(m,-l,g),u),t.quad(h(x,l,-.1),h(x,l,g),h(m,l,g),h(m,l,-.1),u);for(let f of[-l,l])if(!(a.near(x.x+n+x.rx*f*1.7,x.z+i+x.rz*f*1.7,4,e.e)<2.6)){t.rod(h(x,f,-.1),h(x,f,1),.03,d,5);for(let y of[.5,1])t.rod(h(x,f,y),h(m,f,y),.024,d,5)}}for(let[p,x]of[[c[0],e.p0],[c[o],e.p1]])x&&t.box(p.x,p.y-3.4,p.z,5.4,5.6,1.2,10130826,Math.atan2(-p.rz,p.rx));if(r>34){let p=Math.round(r/24);for(let x=1;x<p;x++){let m=c[Math.round(o*x/p)];t.box(m.x,m.y-11,m.z,3.6,19,1.5,10130826,Math.atan2(-m.rz,m.rx))}}}crossing(t,e,n,i){let r=this.net.at(e.e,e.s),o=e.y,a=r.x-n,l=r.z-i,c=e.u,h=[-c[1],c[0]],u=e.w/2+.4,d=e.track?8023382:5921371,g=(v,y,_)=>[a+c[0]*v+h[0]*y,o+_,l+c[1]*v+h[1]*y],p=Math.max(.45,Math.abs(r.tx*h[0]+r.tz*h[1])),x=1.9/p,m=7.5/p,f=[[-m,-.62],[-x,-.012],[x,-.012],[m,-.62]];for(let v=1;v<4;v++){let[y,_]=f[v-1],[T,M]=f[v];t.quad(g(y,u,_),g(T,u,M),g(T,-u,M),g(y,-u,_),d);for(let E of[-1,1]){let w=[g(y,u*E,_),g(T,u*E,M),g(T,u*E,M-.6),g(y,u*E,_-.6)];E>0&&w.reverse(),t.quad(...w,7235934)}}if(!e.track){for(let v of[-1,1]){let[y,,_]=g(-v*(5.2/p),(u+.9)*v,0),T=Math.atan2(c[0]*v,c[1]*v);if(!(this.net.near(y+n,_+i,4)<2.6)){t.rod([y,o-.7,_],[y,o+2.4,_],.05,14211282);for(let M of[.6,-.6])t.geo(new xn(1.15,.14,.03),15921386,new te().makeRotationFromEuler(new $e(0,T,M,"YXZ")).setPosition(y,o+2.35,_));e.sk=p}}e.sk=p}}platform(t,e,n,{p:i,i:r},o,a){let l=R=>[R[2],R[3],R[0],R[1],R[4]],c=l(i.rows[r-1]),h=l(i.rows[r]),u=.38+c[4],d=.38+h[4],g=[c[0]-o,c[1]-a],p=[c[2]-o,c[3]-a],x=[h[0]-o,h[1]-a],m=[h[2]-o,h[3]-a],f=(R,k,I)=>[R[0]+(k[0]-R[0])*I,R[1]+(k[1]-R[1])*I],v=(R,k)=>[R[0],k,R[1]],y=Math.hypot(p[0]-g[0],p[1]-g[1]),_=[[0,.16,12104874],[.16,.3,15329247],[.3,y-.3,7828590],[y-.3,y-.16,15329247],[y-.16,y,12104874]];for(let[R,k,I]of _)k>R&&t.quad(v(f(g,p,R/y),u),v(f(x,m,R/y),d),v(f(x,m,k/y),d),v(f(g,p,k/y),u),I);let T=yn-.1+Math.min(c[4],h[4]),M=10262413;t.quad(v(g,T),v(x,T),v(x,d),v(g,u),M),t.quad(v(p,u),v(m,d),v(m,T),v(p,T),M),r===1&&t.quad(v(g,u),v(p,u),v(p,T),v(g,T),M),r===i.rows.length-1&&t.quad(v(m,d),v(x,d),v(x,T),v(m,T),M);let E=(g[0]+p[0])/2,w=(g[1]+p[1])/2,S=(p[0]-g[0])/y,b=(p[1]-g[1])/y,C=Math.atan2(-b,S),U=i.rows.length,P=(R,k,I,L)=>!this.obj(R,E+o,w+a,u-.1,k,I,{st:i.st,...L});if(hd(t,this.T,i,r,{je:P,net:this.net,mx:E,mz:w,Y:u,W:y,a:[S,b],L:Math.hypot(x[0]-g[0],x[1]-g[1]),vol:this.net.near(c[0],c[1],4)<2.2?this.net.near(c[2],c[3],4)<2.2?0:1:-1}),r%3===2&&P("lampast",.5,5)){let R=[E,w],k=(L,A,F)=>[R[0]+S*L-b*A,F,R[1]+b*L+S*A],I=y/2-.05;this.LA.push([E,5.1+c[4],w,0,[k(-I,-10,u+.03),k(I,-10,u+.03),k(I,10,u+.03),k(-I,10,u+.03)]],[E,5.1+c[4],w,c[4]-.17]),t.rod([E,u,w],[E,5.2+c[4],w],.055,5002072).box(E,5.22+c[4],w,Math.min(1.9,y),.07,.12,5002072,C);for(let L of[-1,1])e.box(E+S*L*.7,5.17+c[4],w+b*L*.7,.42,.04,.2,16773320,C)}if(r%6===4&&y>1.6&&P("lavicka",.95,.8)){t.box(E,u+.45,w,.42,.05,1.7,9067052,C);for(let R of[-.65,.65])t.box(E-b*R,u+.22,w+S*R,.36,.44,.06,3817283,C)}if((r===Math.max(1,Math.floor(U*.2))||r===Math.floor(U*.75))&&P("tabula",1.6,3)){let R=this.net.stations[i.st].name,k=(this.signM||(this.signM={}))[R]||(this.signM[R]=pr(R)),I=3.1,L=-b,A=S;for(let F of[-1.3,1.3])t.rod([E+L*F,u,w+A*F],[E+L*F,2.95+c[4],w+A*F],.04,5002072);for(let F of[0,Math.PI]){let W=new Xt(this.signG||(this.signG=new un(3.1,.58)),k);W.position.set(E+(F?-S:S)*.045,2.6+c[4],w+(F?-b:b)*.045),W.rotation.y=Math.atan2(S,b)+F,n.add(W)}t.box(E,2.6+c[4],w,.07,.62,I+.06,864108,C)}}nadTratou(t,e,n,i,r,o){let a=i.pts.map(w=>[w[0]-r,w[1]-o]);a.length>3&&Math.hypot(a[0][0]-a[a.length-1][0],a[0][1]-a[a.length-1][1])<.1&&a.pop();let l=0;a.forEach((w,S)=>{let b=a[(S+1)%a.length];l+=w[0]*b[1]-b[0]*w[1]}),l<0&&(a=a.reverse());let c=Math.max(1,i.l-1),h=7.35,u=h+1+c*3.6,d=13617336,g=5593434,p=9408394,x=a.map(w=>new Rt(w[0],w[1])),m=0,f=null;for(let[w,S,b]of oi.triangulateShape(x,[])){let C=(R,k)=>[a[R][0],k,a[R][1]],U=(a[S][0]-a[w][0])*(a[b][1]-a[w][1])-(a[b][0]-a[w][0])*(a[S][1]-a[w][1]),P=U>0?[w,S,b]:[w,b,S];t.tri(C(P[0],h),C(P[1],h),C(P[2],h),p),t.tri(C(P[0],u),C(P[2],u),C(P[1],u),8224898)}a.forEach((w,S)=>{let b=a[(S+1)%a.length],C=Math.hypot(b[0]-w[0],b[1]-w[1]);if(C<.2)return;let U=(b[0]-w[0])/C,P=(b[1]-w[1])/C,R=P,k=-U,I=Math.atan2(-P,U),L=(A,F,W)=>[w[0]+U*A+R*W,F,w[1]+P*A+k*W];t.quad(L(C,h,0),L(0,h,0),L(0,u+.6,0),L(C,u+.6,0),d),t.box(...L(C/2,h+.35,.1),C+.2,.9,.24,g,I).box(...L(C/2,u+.5,0),C+.3,.3,.4,14999764,I);for(let A=0;A<c;A++){let F=h+2.7+A*3.6,W=Math.max(1,Math.floor(C/2.4));if(C<1.6)break;t.box(...L(C/2,F,.02),C-.5,2.2,.1,15328988,I);for(let X=0;X<W;X++){let K=(X+.5)*C/W;t.box(...L(K,F,.06),C/W-.24,2,.06,2503742,I),be(X*5+A,S*11)%5<3&&e.box(...L(K,F,.08),C/W-.28,1.95,.04,16769188,I)}}C>m&&(m=C,f=[L,C,I,U,P])});let[,,,v,y]=f,_=[0,0];for(let w of a)_[0]+=w[0]/a.length,_[1]+=w[1]/a.length;let T=(w,S)=>this.net.near(w+r,S+o,8);for(let w=-14;w<=14;w++)for(let S=-14;S<=14;S++){let b=null;for(let C of[0,.8,-.8,1.6,-1.6,2.4,-2.4]){let U=_[0]+v*w*9-y*(S*7+C),P=_[1]+y*w*9+v*(S*7+C);if(!dr(a,U,P))continue;let R=T(U,P);R>2.35&&(!b||R>b[2])&&(b=[U,P,R])}b&&(t.box(b[0],h/2-.4,b[1],.55,h+.8,.55,10724252,Math.atan2(-y,v)),e.box(b[0]+v*4.5,h-.06,b[1]+y*4.5,1.3,.08,.22,16773327,Math.atan2(-y,v)))}let M=this.net.stations[i.st].name,E=pr(M,{bg:"#0d2f6c",fg:"#ffffff",w:1024,h:100,frame:!1});for(let[w,S]of a.entries()){let b=a[(w+1)%a.length],C=Math.hypot(b[0]-S[0],b[1]-S[1]);if(C<14)continue;let U=(b[1]-S[1])/C,P=-(b[0]-S[0])/C,R=Math.min(12,C*.6),k=new Xt(new un(R,R*.1),E);k.position.set((S[0]+b[0])/2+U*.26,h+.4,(S[1]+b[1])/2+P*.26),k.scale.y=.75,k.rotation.y=Math.atan2(U,P),n.add(k)}}building(t,e,n,i,r,o){if(i.m)return this.predloha(e,n,i,r,o);if(i.nad)return this.nadTratou(t,e,n,i,r,o);let a=i.pts.map(X=>[X[0]-r,X[1]-o]),l=0;a.forEach((X,K)=>{let tt=a[(K+1)%a.length];l+=X[0]*tt[1]-tt[0]*X[1]}),l<0&&(a=a.reverse());let c=Math.max(1,i.l),h=c*3.5+.5,u=yn-.1,d=14204806,g=9275002,p=0,x=1,m=0;a.forEach((X,K)=>{let tt=a[(K+1)%a.length],B=Math.hypot(tt[0]-X[0],tt[1]-X[1]),Q=(tt[0]-X[0])/B,Y=(tt[1]-X[1])/B,j=Y,lt=-Q,dt=Math.atan2(-Y,Q);B>p&&(p=B,x=Q,m=Y);let pt=(Lt,Zt,q)=>[X[0]+Q*Lt+j*q,Zt,X[1]+Y*Lt+lt*q];t.quad(pt(B,.5,0),pt(0,.5,0),pt(0,h,0),pt(B,h,0),d),t.quad(pt(B,u,.08),pt(0,u,.08),pt(0,.5,.08),pt(B,.5,.08),g),t.quad(pt(B,.5,.08),pt(0,.5,.08),pt(0,.5,0),pt(B,.5,0),g),t.box(...pt(B/2,h-.12,.08),B+.16,.24,.16,15722191,dt);let _t=Math.floor(B/2.9);for(let Lt=0;Lt<c;Lt++)for(let Zt=0;Zt<_t;Zt++){let q=(Zt+.5)*B/_t,he=2+Lt*3.5,Ht=Lt===0&&_t>2&&Zt===_t>>1,qt=Ht?2.5:1.65,Bt=Ht?1.15:he;t.box(...pt(q,Bt,.03),1.32,qt+.22,.1,Ht?5913122:15854816,dt);let de=!Ht&&be(Zt*7+Lt,K*13)%3===0;t.box(...pt(q,Bt+(Ht?.35:0),.07),Ht?.8:1.08,Ht?qt*.55:qt,.06,2042419,dt),Ht||t.box(...pt(q,Bt,.1),.06,qt,.05,15854816,dt),de&&e.box(...pt(q,Bt,.085),1.06,qt-.03,.04,16766346,dt)}});let f=1e9,v=-1e9,y=1e9,_=-1e9;for(let X of a){let K=X[0]*x+X[1]*m,tt=-X[0]*m+X[1]*x;f=Math.min(f,K),v=Math.max(v,K),y=Math.min(y,tt),_=Math.max(_,tt)}let T=.6;f-=T,v+=T,y-=T,_+=T;let M=(_-y)/2,E=M*.62,w=Math.min((v-f)/2-.1,M),S=(X,K,tt)=>[X*x-K*m,tt,X*m+K*x],b=(y+_)/2,C=h-.02,U=8141608,P=S(f+w,b,C+E),R=S(v-w,b,C+E),k=S(f,y,C),I=S(v,y,C),L=S(v,_,C),A=S(f,_,C);if(M>11){for(let[X,K,tt]of oi.triangulateShape(a.map(B=>new Rt(B[0],B[1])),[])){let B=(a[K][0]-a[X][0])*(a[tt][1]-a[X][1])-(a[tt][0]-a[X][0])*(a[K][1]-a[X][1]),Q=Y=>[a[Y][0],h,a[Y][1]];t.tri(Q(X),B>0?Q(tt):Q(K),B>0?Q(K):Q(tt),8224898)}a.forEach((X,K)=>{let tt=a[(K+1)%a.length],B=Math.hypot(tt[0]-X[0],tt[1]-X[1]);B>.2&&t.box((X[0]+tt[0])/2,h+.3,(X[1]+tt[1])/2,B+.3,.7,.35,14998726,Math.atan2(X[1]-tt[1],tt[0]-X[0]))})}else t.quad(I,k,P,R,U),t.quad(A,L,R,P,U),t.tri(k,A,P,U),t.tri(L,I,R,U),t.quad(k,I,L,A,12168076);M<=11&&t.box(...S((f+v)/2+1.5,b+.8,C+E),.7,1.7,.7,9062968,Math.atan2(-m,x));let F=this.net.stations[i.st].name,W=pr(F,{bg:"#f4efe2",fg:"#1b1b1b"});for(let[X,K]of[[y+T,0],[_-T,Math.PI]]){let tt=new Xt(new un(Math.min(6,p*.6),Math.min(6,p*.6)*.1875),W),B=S((f+v)/2,X+(K?.2:-.2),c>1?3.75:h-.65);tt.position.set(...B),tt.rotation.y=Math.atan2(-m,x)+(K?0:Math.PI),n.add(tt)}}signal(t,e,n,i,r){let o=-n.fz,a=n.fx,l=Math.atan2(-n.fx,-n.fz),c=n.x-i+o*2.36,h=n.z-r+a*2.36,u=2764080,d=(x,m,f=0)=>[c-n.fx*m+o*f,x,h-n.fz*m+a*f];if(n.dwarf||n.kind==="s"){let x=n.dwarf?.1:3.2;t.box(c,x/2-.4,h,.14,x+.6,.14,10133668,l).box(c,x+.25,h,.3,.55,.2,1382170,l),e.box(...d(x+.12,.11),.13,.13,.02,3108095,l);return}t.rod([c,yn,h],[c,4.3,h],.075,15263972,8).box(c,yn+.15,h,.5,.5,.5,10131344);for(let x=0;x<3;x++)t.rod([c,.6+x*1.2,h],[c,1.2+x*1.2,h],.079,n.kind==="m"?12854813:3093559,8);let g=n.kind==="d"?2:4,p=.28*g+.2;t.box(c,4.3+p/2,h,.42,p,.22,1382170,l);for(let x=0;x<g;x++){let m=4.3+p-.24-x*.28;t.box(...d(m+.09,.19),.2,.02,.16,1382170,l),x===1?e.box(...d(m,.12),.15,.15,.02,4063098,l):t.box(...d(m,.115),.15,.15,.02,3159098,l)}}buffer(t,e,n,i){let r=e.x-n,o=e.z-i,a=Math.atan2(-e.fx,-e.fz),l=-e.fz,c=e.fx;for(let h of[-.75,.75])t.box(r+l*h,.45,o+c*h,.16,1.2,.2,3882819,a).rod([r+l*h,.95,o+c*h],[r+l*h+e.fx*1.4,-.1,o+c*h+e.fz*1.4],.06,3882819);t.box(r,1.05,o,2.4,.34,.22,12854813,a);for(let h of[-.6,.6])t.box(r+l*h-e.fx*.01,1.05,o+c*h-e.fz*.01,.4,.345,.225,15921902,a)}setNight(t){this.night=t;for(let e of this.loaded.values())for(let n of e.userData.lamps||[])n.visible=t>.4}update(t,e=1){let n=Math.ceil(this.range/_n),i=Math.floor(t.x/_n),r=Math.floor(t.z/_n),o=[];for(let l=-n;l<=n;l++)for(let c=-n;c<=n;c++){let h=i+l+","+(r+c),u=Math.hypot((i+l+.5)*_n-t.x,(r+c+.5)*_n-t.z);u<this.range&&this.pieces.has(h)&&!this.loaded.has(h)&&o.push([u,h])}let a=new Set;for(let l of this.way||[]){if(l[2]>(this.ah||0))break;let c=Math.floor(l[0]/_n)+","+Math.floor(l[1]/_n);a.has(c)||(a.add(c),this.pieces.has(c)&&!this.loaded.has(c)&&!o.some(h=>h[1]===c)&&o.push([l[2],c]))}o.sort((l,c)=>l[0]-c[0]);for(let[,l]of o.slice(0,e)){let c=this.build(l);this.loaded.set(l,c),this.scene.add(c)}for(let[l,c]of this.loaded){let h=Math.hypot(c.position.x+_n/2-t.x,c.position.z+_n/2-t.z);c.userData.sleepers&&(c.userData.sleepers.visible=h<900),c.userData.wire&&(c.userData.wire.visible=h<1500),h>this.range+250&&!a.has(l)&&(this.dispose(c),this.loaded.delete(l))}return o.length}};var Ii={podunaj:{l:[9,11,8,2,9,11,10,3],i:[5],p:.03,m:[8,11,8,15,3],v:[10,10,8,4],o:[15,15,3,2,8]},zahorie:{l:[9,11,6,9,2],i:[5,5,5,5,5,0],p:.72,m:[11,5,9,15],v:[10,8,4],o:[15,15,3,5]},juh:{l:[9,9,11,2,3,9],i:[5,5,14],p:.08,m:[11,15,9,3],v:[10,4,2,8],o:[15,15,3,2]},stred:{l:[9,9,9,2,3,6],i:[0,14,5,7,14,1],p:.32,m:[15,2,3,6],v:[10,4,2],o:[15,3,2,0]},spis:{l:[6,2,3,9],i:[5,12,0,5,7,12,1],p:.78,m:[6,3,5,15],v:[10,4,6],o:[15,3,12,0]},sever:{l:[6,2,3,9,6],i:[0,1,7,14,0,12,5,7],p:.72,m:[6,3,2,0],v:[10,4,6],o:[15,3,6,0]},hory:{l:[6,9,3],i:[0,1,7,0,14,12,7],p:.95,m:[0,6,12],v:[4,4,6],o:[0,12,6]},tatry:{l:[13],i:[13,13,13,12,13],p:1,m:[13],v:[13],o:[13]}};function yd(s,t,e,n=0){let i=e+n*70,r=t+n*.05,o=s-n*.03;return i>1520?Ii.tatry:i>950?Ii.hory:r<17.35&&o>48.2&&i<270?Ii.zahorie:i<175&&(o<48.4&&r<19.3||r>21.3&&i<135)?Ii.podunaj:i<340&&(o<48.75||r>20.9)?Ii.juh:o>48.84&&r>20.05&&r<20.95&&i>430?Ii.spis:o>48.93&&i>400||i>720?Ii.sever:i<300?Ii.juh:Ii.stred}var _d=(s,t)=>s<48.62||t<17.9&&s<48.85||t>21.2&&s<48.95?"juh":"sever";var Oa=90,Ba=14,Qv={motorway:"#5a5b5e",trunk:"#5c5d60",primary:"#5e5f61",secondary:"#626263",tertiary:"#666665",minor:"#6d6c69",service:"#787570",track:"#84745a",path:"#93876e"},no=12170666,Ha=10328462,Md=8815226,Va=8358540,ty=11120819,Vh=(s,t,e)=>{let n=Math.max(0,Math.min(1,(e-s)/(t-s)));return n*n*(3-2*n)},Gh=new Map;function ey(s){if(Gh.has(s))return Gh.get(s);let t=Ee[s],e=t+2*bd(s),n=512/e,i=512,r=t>9?18:9,o=document.createElement("canvas");o.width=512,o.height=i;let a=o.getContext("2d"),l=Qv[s]||"#6d6c69";if(a.fillStyle=l,a.fillRect(0,0,512,i),t>=6.5){a.fillStyle="#c9c8c0";for(let d of[-1,1])a.fillRect(256+d*(t/2-.35)*n-.1*n,0,.2*n,i);a.fillStyle="#d8d7cf",a.fillRect(256-.08*n,0,.16*n,i*(t>9?6/18:3/9))}let c=a.getImageData(0,0,512,i);for(let d=0;d<c.data.length;d+=4){let g=(Math.random()-.5)*11;for(let p=0;p<3;p++)c.data[d+p]+=g}a.putImageData(c,0,0);let h=new Be(o);h.wrapT=$n,h.colorSpace=Me,h.anisotropy=8;let u=Ln(new Ce({map:h}),"mostovka",.4,Xe);return u.userData.P=r,Gh.set(s,u),u}var bd=s=>Ee[s]>=6.5?.9:Ee[s]>=4?.45:.15,Ga=class{constructor(t){this.land=t,this.c=new Map}reset(){this.c.clear()}z(t){t=t.filter(p=>p.ok===1);let e=t.map(p=>p.x+"/"+p.y).sort().join(),n=this.c.get(e);if(n)return n;let i=[],r=this.land.t,o=[];for(let p of t)for(let x of p.data.transportation||[])x.t===2&&x.b==="bridge"&&Ee[x.c]&&o.push(x);if(o.length)for(let p of t){let x=r.mx(p.x,Ba),m=r.mx(p.x+1,Ba),f=r.mz(p.y,Ba),v=r.mz(p.y+1,Ba);for(let y of p.data.transportation||[]){if(y.t!==2||y.b==="tunnel"||!Ee[y.c])continue;let _=y.b==="bridge";if(!(!_&&!o.some(T=>y.x1>T.x0-110&&y.x0<T.x1+110&&y.z1>T.z0-110&&y.z0<T.z1+110)))for(let T of y.r){let M=[],E=()=>{M.length>1&&i.push({P:M,c:y.c,m:_}),M=[]};for(let w=2;w<T.length;w+=2){let S=T[w-2],b=T[w-1],C=T[w]-S,U=T[w+1]-b,P=0,R=1;for(let[k,I]of[[-C,S-x],[C,m-S],[-U,b-f],[U,v-b]])if(k===0)I<0&&(P=2);else{let L=I/k;k<0?P=Math.max(P,L):R=Math.min(R,L)}if(P>=R){E();continue}(P>0||!M.length)&&(E(),M.push([S+C*P,b+U*P])),M.push([S+C*R,b+U*R]),R<1&&E()}E()}}}let a=new Map,l=(p,x)=>Math.round(p/2)+","+Math.round(x/2);i.forEach(p=>{p.P=p.P.filter((x,m)=>!m||Math.hypot(x[0]-p.P[m-1][0],x[1]-p.P[m-1][1])>.05)});for(let p of i)if(p.P.length>1)for(let x of[0,1]){let m=x?p.P[p.P.length-1]:p.P[0],f=l(...m);a.has(f)||a.set(f,[]),a.get(f).push([p,x,m])}let c=p=>{let x=[],m=Math.round(p[0]/2),f=Math.round(p[1]/2);for(let v=-1;v<2;v++)for(let y=-1;y<2;y++)for(let _ of a.get(m+v+","+(f+y))||[])Math.hypot(_[2][0]-p[0],_[2][1]-p[1])<1.1&&x.push(_);return x},h=p=>{let x=p[p.length-1],m=p.length-2;for(;m>0&&Math.hypot(x[0]-p[m][0],x[1]-p[m][1])<4;)m--;let f=Math.hypot(x[0]-p[m][0],x[1]-p[m][1])||1;return[(x[0]-p[m][0])/f,(x[1]-p[m][1])/f]},u=(p,x)=>x?[...p.P].reverse():p.P,d=(p,x,m)=>{let[f,v]=h(p),y=null,_=.55;for(let[T,M]of c(p[p.length-1])){if(m.has(T))continue;let E=u(T,M),w=h([...E.slice(0,3)].reverse()),S=-(w[0]*f+w[1]*v)-(T.c===x?0:.2);S>_&&(_=S,y=[T,E])}return y};n=[];let g=new Set;for(let p of i){if(!p.m||g.has(p)||p.P.length<2)continue;g.add(p);let x=p.P;for(let v=0;v<2;v++){for(let y;(y=d(x,p.c,g))&&y[0].m&&y[0].c===p.c;)g.add(y[0]),x=x.concat(y[1].slice(1));x=[...x].reverse()}let m=v=>{let y=new Set(g),_=[v[v.length-1]],T=0,M=v;for(;T<Oa;){let E=d(M,p.c,y);if(!E)break;if(E[0].m){T/=2;break}y.add(E[0]),M=E[1];for(let w=1;w<M.length&&T<Oa;w++){let S=M[w-1],b=M[w],C=Math.hypot(b[0]-S[0],b[1]-S[1]);_.push(b),T+=C}}return{P:_,D:Math.min(Oa,T)}},f=this.novy(x,m([...x].reverse()),m(x),p.c);f&&n.push(f)}for(let p of n){p.pod=[];for(let x of i)if(!(x.m||Ee[x.c]<2.5))for(let m=1;m<x.P.length;m++){let f=x.P[m-1],v=x.P[m];if(!(Math.max(f[0],v[0])<p.x0||Math.min(f[0],v[0])>p.x1||Math.max(f[1],v[1])<p.z0||Math.min(f[1],v[1])>p.z1))for(let y=1;y<p.B.length;y++){let _=p.B[y-1],T=p.B[y],M=(v[0]-f[0])*(T[1]-_[1])-(v[1]-f[1])*(T[0]-_[0]);if(Math.abs(M)<1e-6)continue;let E=((_[0]-f[0])*(T[1]-_[1])-(_[1]-f[1])*(T[0]-_[0]))/M,w=((_[0]-f[0])*(v[1]-f[1])-(_[1]-f[1])*(v[0]-f[0]))/M,S=_[2]+(T[2]-_[2])*w;E<0||E>1||w<0||w>1||S<1.5||S>p.L-1.5||p.pod.push({x:f[0]+(v[0]-f[0])*E,z:f[1]+(v[1]-f[1])*E,s:S,w:Ee[x.c],P:x.P})}}}return this.c.size>60&&this.c.delete(this.c.keys().next().value),this.c.set(e,n),n}novy(t,e,n,i){let r=(g,p,x,m)=>{let f=[],v=0;for(let y=1;y<g.length;y++){let _=g[y-1],T=g[y],M=Math.hypot(T[0]-_[0],T[1]-_[1]),E=Math.ceil(M/5)||1;for(let w=1;w<=E;w++){let S=v+M*w/E;if(S>m+.01)return f;f.push([_[0]+(T[0]-_[0])*w/E,_[1]+(T[1]-_[1])*w/E,p+x*S])}v+=M}return f},o=[[t[0][0],t[0][1],0],...r(t,0,1,1e9)],a=o[o.length-1][2];if(a<3)return null;let l=r(e.P,0,-1,e.D).reverse(),c=r(n.P,a,1,n.D),h=[...l,...o,...c],u=h.map(g=>g[0]),d=h.map(g=>g[1]);return{c:i,w:Ee[i],L:a,La:e.D,Lb:n.D,B:o,V:h,na:l.length,nb:c.length,th:a<15?.9:a<45?1.25:1.7,x0:Math.min(...u)-32,x1:Math.max(...u)+32,z0:Math.min(...d)-32,z1:Math.max(...d)+32}}ter(t,e){let n=this.land.demGrid(t,e,1,2)[0],i=this.land.segs(t-30,e-30,t+30,e+30);return i.length?this.land.conform(t,e,n,i):n}profil(t){let e=this.land.segs(t.x0,t.z0,t.x1,t.z1);if(t.k===e.length)return t;t.k=e.length;let{V:n,L:i,na:r,w:o,th:a}=t,l=n.map(v=>this.ter(v[0],v[1])),c=(v,y)=>{let _=n.map((C,U)=>[y(C[2]),l[U]]).filter(C=>C[0]>=-.01),T=_.reduce((C,U)=>Math.abs(U[0])<Math.abs(C[0])?U:C)[1],M=_.filter(C=>C[0]>11&&C[0]<45);if(M.length<4){let C=_.reduce((U,P)=>Math.max(U,P[1]),T);return{e:v>8?C:T,g:0}}let E=M.length,w=M.reduce((C,U)=>C+U[0],0)/E,S=M.reduce((C,U)=>C+U[1],0)/E,b=M.reduce((C,U)=>C+(U[0]-w)*(U[1]-S),0)/M.reduce((C,U)=>C+(U[0]-w)**2,0);return b=Math.max(-.06,Math.min(.06,b)),{e:Math.max(S-b*w,T-.4),g:b}},h=c(t.La,v=>-v),u=c(t.Lb,v=>v-i),d=i>100?100/i:1,g=-h.g*d*i,p=u.g*d*i,x=v=>{let y=v/i,_=y*y,T=_*y;return(2*T-3*_+1)*h.e+(T-2*_+y)*g+(3*_-2*T)*u.e+(T-_)*p},m=0;for(let v of t.B)for(let y of e){if(y[6])continue;let _=y[2]-y[0],T=y[3]-y[1],M=Math.max(0,Math.min(1,((v[0]-y[0])*_+(v[1]-y[1])*T)/(_*_+T*T||1e-9)));if(Math.hypot(y[0]+_*M-v[0],y[1]+T*M-v[1])>o/2+3)continue;let E=y[4]+(y[5]-y[4])*M+6.3+a-x(v[2]);E<9&&(m=Math.max(m,E))}t.rez=[];for(let v of t.pod){let y=(v.w>=4?4.3:3.2)+a,_=this.ter(v.x,v.z),T=_+y-x(v.s)-m;T>2.2&&(m+=Math.min(5,T-2.2)),v.H=y,v.t=_}for(let v of t.pod){let y=x(v.s)+m-v.H;v.t>y+.05&&v.t<y+4&&t.rez.push({...v,y})}t.up=m;let f=(v,y,_,T)=>{let M=m*(1-Vh(0,Math.max(y,1),v));if(y<8)return _.e+m*(1-Math.min(1,v/Math.max(4,y)));let E=Vh(8,Math.min(34,y),v);return(_.e+_.g*v)*(1-E)+T*E+M};return t.Y=n.map((v,y)=>v[2]<0?f(-v[2],t.La,h,l[y]):v[2]>i?f(v[2]-i,t.Lb,u,l[y]):x(v[2])+m),t}okolo(t,e,n,i,r){return this.z(t).filter(o=>o.x1>e&&o.x0<i&&o.z1>n&&o.z0<r).map(o=>this.profil(o))}teren(t,e,n,i){let r=n;for(let o of i){if(t<o.x0||t>o.x1||e<o.z0||e>o.z1)continue;let{V:a,Y:l,L:c,w:h}=o,u=h/2+1.5,d=-1e9,g=1e9,p=1e9,x=0,m=1e9,f=!1;for(let v=1;v<a.length;v++){let y=a[v-1],_=a[v],T=_[0]-y[0],M=_[1]-y[1],E=T*T+M*M||1e-9,w=((t-y[0])*T+(e-y[1])*M)/E,S=y[2]>=-.01&&_[2]<=c+.01,b=w<0?0:w>1?1:w,C=Math.hypot(y[0]+T*b-t,y[1]+M*b-e);if(C>26)continue;let U=l[v-1]+(l[v]-l[v-1])*b,P=y[2]+(_[2]-y[2])*b;if(S){C<h/2+2.2&&w>=0&&w<=1&&(m=Math.min(m,U-.02-Math.min(o.th+.5,Math.max(0,Math.min(P,c-P)-Math.min(2.6,c*.2))*1.1)));continue}if(h<4)continue;let R=v<a.length-1&&Math.abs(_[2])<.01&&w>1,k=Math.abs(y[2]-c)<.01&&w<0;if(v===1&&w<0||v===a.length-1&&w>1)continue;let L;if(R||k){let X=(R?w-1:-w)*Math.sqrt(E),K=Math.sqrt(Math.max(0,C*C-X*X));L=Math.max(0,K-u)/1.6+Math.max(0,X-Math.min(2.6,c*.2))*1.1}else L=Math.max(0,C-u)/1.6;L<=0&&(f=!0);let A=P<0?-P:P-c,F=P<0?o.La:o.Lb,W=3*Vh(F-24,F,A);U-L-W>d&&(d=U-L-W),U+L+W<g&&(g=U+L+W),C<p&&(p=C,x=U)}if(f)return Math.max(d,Math.min(g,r));d>g?n=p<u+1?x:(d+g)/2:n=n<d?d:n>g?g:n,m<n&&(n=m);for(let v of o.rez){let y=1e9,_=0;if(Math.hypot(v.x-t,v.z-e)>60)continue;for(let M=1;M<v.P.length;M++){let E=v.P[M-1],w=v.P[M],S=w[0]-E[0],b=w[1]-E[1],C=Math.max(0,Math.min(1,((t-E[0])*S+(e-E[1])*b)/(S*S+b*b||1e-9))),U=E[0]+S*C,P=E[1]+b*C,R=Math.hypot(U-t,P-e);R<y&&(y=R,_=Math.hypot(U-v.x,P-v.z))}let T=v.y+Math.max(0,_-h/2-4)*.09+Math.max(0,y-v.w/2-1.4)*.95;T<n&&(n=T)}}return n}bod(t,e,n){let i=1e9,r=0,o=0,{V:a,Y:l}=t;for(let c=1;c<a.length;c++){let h=a[c-1],u=a[c],d=u[0]-h[0],g=u[1]-h[1],p=Math.max(0,Math.min(1,((e-h[0])*d+(n-h[1])*g)/(d*d+g*g||1e-9))),x=Math.hypot(h[0]+d*p-e,h[1]+g*p-n);x<i&&(i=x,r=l[c-1]+(l[c]-l[c-1])*p,o=h[2]+(u[2]-h[2])*p)}return[i,r,o]}vyska(t,e,n){let i=t.mo;if(!i||e<i.x0||e>i.x1||n<i.z0||n>i.z1){i=null;for(let a of this.c.values())for(let l of a)!i&&l.Y&&e>l.x0&&e<l.x1&&n>l.z0&&n<l.z1&&this.bod(l,e,n)[0]<1.5&&(i=l);t.mo=i}if(!i)return null;let[r,o]=this.bod(i,e,n);return r<4?o+.05:null}naMoste(t,e,n){return t.some(i=>e>i.x0&&e<i.x1&&n>i.z0&&n<i.z1&&this.bod(i,e,n)[0]<i.w/2+4.5)}kresli(t,e,n,i,r){let o=new ge,a=new Map,l=this.land.net;for(let h of e){let{V:u,Y:d,L:g,w:p,c:x,th:m}=h,f=p/2+bd(x),v=f+(p>=4?.55:.2),y=p>=8,_=p<4,T=_&&h.up>.8?Math.min(Oa,h.up*7):0,M=[];if(u.forEach((L,A)=>{let F=L[2]<0?-L[2]:L[2]>g?L[2]-g:0;if(F>.01&&F>T)return;let W=d[A];_&&F>.01&&(W=Math.max(this.ter(L[0],L[1])+.05,d[L[2]<0?h.na:u.length-1-h.nb]-F/7));let X=u[Math.max(0,A-1)],K=u[Math.min(u.length-1,A+1)],tt=Math.hypot(K[0]-X[0],K[1]-X[1])||1;M.push({x:L[0],z:L[1],y:W,s:L[2],tx:(K[0]-X[0])/tt,tz:(K[1]-X[1])/tt})}),M.length<2)continue;if(!T)for(let[L,A]of[[0,-1],[M.length-1,1]]){let F=M[L],W=M[L-A],X=(F.y-W.y)/(Math.abs(F.s-W.s)||1),K=1.1,tt={...F,x:F.x+F.tx*A*K,z:F.z+F.tz*A*K,y:F.y+Math.max(-.08,Math.min(.08,X))*K-.03,s:F.s+A*K};A<0?M.unshift(tt):M.push(tt)}let E=(L,A,F)=>[L.x-L.tz*A-n,L.y+F,L.z+L.tx*A-i],w=(L,A,F,W,X,K,tt)=>{let B=(Q,Y,j)=>[Q[0]+X*Y*F,Q[1]+j*W,Q[2]+K*Y*F];o.quad(B(L,1,-1),B(A,1,-1),B(A,1,1),B(L,1,1),tt),o.quad(B(A,-1,-1),B(L,-1,-1),B(L,-1,1),B(A,-1,1),tt),o.quad(B(L,1,1),B(A,1,1),B(A,-1,1),B(L,-1,1),tt)},S=[[f,0],[f,.17],[v,.17],[v,-.42],[v-.28,-.42],[v-(_?.25:1.15),-(_?.5:.62)],[v-(_?.3:1.35),-(_?.55:m)]],b=[no,no,no,Md,Ha,Ha],C=0,U=(L,A,F,W)=>{let X=-L.tz*F,K=L.tx*F,tt=Math.hypot(A.x-L.x,A.z-L.z),B=_?1.6:2.4;if(tt<.2)return;let Q=(v-.16)*F,Y=(j,lt,dt)=>{let pt=E(L,lt,dt),_t=E(A,lt,dt);return[pt[0]+(_t[0]-pt[0])*j,pt[1]+(_t[1]-pt[1])*j,pt[2]+(_t[2]-pt[2])*j]};if(W){for(let[lt,dt,pt]of[[1.22,.035,.035],[.78,.018,.02],[.42,.018,.02]])w(E(L,Q,lt),E(A,Q,lt),pt,dt,X,K,Va);let j=Math.max(1,Math.round(tt/B));for(let lt=0;lt<j;lt++){let dt=Y((lt+.5)/j,Q,.7);o.box(dt[0],dt[1],dt[2],.06,1.05,.06,Va,Math.atan2(-L.tz,L.tx))}}if(y){let j=(f-.18)*F;w(E(L,j,.68),E(A,j,.68),.045,.15,X,K,ty);let lt=Math.max(1,Math.round(tt/3));for(let dt=0;dt<lt;dt++){let pt=Y((dt+.5)/lt,j+.1*F,.36);o.box(pt[0],pt[1],pt[2],.1,.74,.07,Va,Math.atan2(-L.tz,L.tx))}}};for(let L=1;L<M.length;L++){let A=M[L-1],F=M[L],W=(A.x+F.x)/2,X=(A.z+F.z)/2,K=Math.hypot(F.x-A.x,F.z-A.z);if(C+=K,!r(W,X))continue;let tt=ey(x),B=a.get(x);B||a.set(x,B={p:[],n:[],u:[],m:tt});for(let[Y,j,lt]of[[A,-f,0],[A,f,0],[F,f,1],[A,-f,0],[F,f,1],[F,-f,1]])B.p.push(...E(Y,j,.045)),B.n.push(0,1,0),B.u.push(j<0?0:1,(C-K+K*lt)/tt.userData.P);for(let Y of[-1,1])for(let j=1;j<S.length;j++){let[lt,dt]=S[j-1],[pt,_t]=S[j],Lt=[E(A,lt*Y,dt),E(F,lt*Y,dt),E(F,pt*Y,_t),E(A,pt*Y,_t)];Y>0&&Lt.reverse(),o.quad(...Lt,b[j-1])}let Q=S[S.length-1];o.quad(E(A,-Q[0],Q[1]),E(A,Q[0],Q[1]),E(F,Q[0],Q[1]),E(F,-Q[0],Q[1]),Md);for(let Y of[-1,1])U(A,F,Y,!0)}if(y)for(let L=1;L<u.length;L++){let A=W=>{let X=u[Math.max(0,W-1)],K=u[Math.min(u.length-1,W+1)],tt=Math.hypot(K[0]-X[0],K[1]-X[1])||1;return{x:u[W][0],z:u[W][1],y:d[W],tx:(K[0]-X[0])/tt,tz:(K[1]-X[1])/tt}},F=(u[L-1][2]+u[L][2])/2;if((F<0&&F>-26||F>g&&F<g+26)&&r((u[L-1][0]+u[L][0])/2,(u[L-1][1]+u[L][1])/2))for(let W of[-1,1])U(A(L-1),A(L),W,!1)}let P=L=>{let A=1;for(;A<M.length-1&&M[A].s<L;)A++;let F=M[A-1],W=M[A],X=(L-F.s)/(W.s-F.s||1);return{x:F.x+(W.x-F.x)*X,z:F.z+(W.z-F.z)*X,y:F.y+(W.y-F.y)*X,tx:W.tx,tz:W.tz}};if(!T)for(let[L,A]of[[0,-1],[g,1]]){let F=P(L);if(!r(F.x,F.z))continue;let W=Math.atan2(-F.tz,F.tx),X=Math.max(1.5,Math.min(9,F.y-this.ter(F.x,F.z)+6)),K=1,tt=[F.x+F.tx*A*.35-n,F.z+F.tz*A*.35-i];if(o.box(tt[0],F.y-.4-X/2,tt[1],K,X,2*v-.1,Ha,W),!_)for(let B of[-1,1]){let Q=Math.min(5,1.8+X*.4),Y=(v-.2)*B,j=F.x+F.tx*A*(Q/2+.6)-F.tz*Y-n,lt=F.z+F.tz*A*(Q/2+.6)+F.tx*Y-i;o.box(j,F.y-1.35,lt,Q,3,.38,no,W)}}let R=T?M[0].s:0,k=T?M[M.length-1].s-R:g,I=k>24?Math.round(k/(g>150?34:19)):0;for(let L=1;L<I;L++){let A=null;for(let Q of[0,2,-2,4,-4,6,-6,8,-8]){let Y=P(R+k*L/I+Q);if(!(l&&l.near(Y.x,Y.z,v+5)<(v>4?v*.55:1)+2.9||h.pod.some(j=>Math.hypot(j.x-Y.x,j.z-Y.z)<j.w/2+2.2))){A=Y;break}}if(!A||!r(A.x,A.z))continue;let F=Math.atan2(-A.tz,A.tx),W=A.y-(_?.55:m),X=this.ter(A.x,A.z)-1.5;if(W-X<2)continue;if(_){o.rod([A.x-n,X,A.z-i],[A.x-n,W,A.z-i],.2,Va,8);continue}let tt=v-1.35;o.box(A.x-n,W-.45,A.z-i,1.3,.9,2*tt+.4,no,F);let B=v>4.2?v>6.8?[-.62,0,.62]:[-.55,.55]:[0];for(let Q of B){let Y=A.x-A.tz*Q*tt-n,j=A.z+A.tx*Q*tt-i;o.rod([Y,X,j],[Y,W-.8,j],B.length>1?.5:.65,Ha,14)}}}let c=(h,u)=>{let d=new Xt(h,u);d.castShadow=d.receiveShadow=!0,d.userData.most=1,t.add(d)};o.empty||c(o.build(),this.land.deckM);for(let h of a.values()){let u=new re;u.setAttribute("position",new St(h.p,3)),u.setAttribute("normal",new St(h.n,3)),u.setAttribute("uv",new St(h.u,2)),c(u,h.m)}}};var Et=200,Wh=4.7,gr=30,ti=14,Wa=150,He={uSun:{value:new V(0,1,0)},uSunC:{value:new kt},uZen:{value:new kt},uHor:{value:new kt},uT:{value:0},uNight:{value:0},uSvit:{value:.4},uHole:{value:0},uOsmK:{value:1},uCam:{value:new V},uDet:{value:null},...ar,uFa:{value:null},uFb:{value:null},uFc:{value:new Rt}},Ad="float cshade(vec2 p){ vec2 q=p*0.00085+vec2(uT*0.006,uT*0.0025); return mix(1.0,0.70,smoothstep(0.50,0.68,mtN(q)*0.65+mtN(q*2.7+7.0)*0.35)*(1.0-uNight)); }",Rd=`
vec3 waterCol(vec3 wp, vec3 vd){ vec2 q=wp.xz; float t=uT; vec2 n=vec2(mtN(q*0.9+t*0.7)-0.5,mtN(q*0.9+31.0-t*0.6)-0.5)*0.10+vec2(mtN(q*0.13+t*0.2)-0.5,mtN(q*0.13+9.0)-0.5)*0.08;
  vec3 N=normalize(vec3(n.x,1.0,n.y)), R=reflect(vd,N); float f=0.03+0.97*pow(1.0-max(dot(-vd,N),0.0),5.0);
  vec3 sk=mix(uHor,uZen,pow(clamp(R.y,0.0,1.0),0.6)); vec3 c=mix(vec3(0.018,0.045,0.045)*(1.0-uNight*0.9),sk,clamp(f,0.0,0.85));
  return c+uSunC*pow(max(dot(R,uSun),0.0),260.0)*6.0*(1.0-uNight); }`,Xh="uniform vec3 uSun,uSunC,uZen,uHor,uCam; uniform float uT,uNight,uHole,uSvit; uniform sampler2D uDet;",ny=new we(1e7,1e7,1e7,1e7);function iy(s,t,e,n){let i=new Ce({map:s}),r=[],o=[];for(let a=0;a<8;a++){let l=e[a];r.push(l?new we(l[0],l[1],l[2],l[3]):ny),o.push(l?Math.min(l[4],l[5]):1e6)}return i.userData.mask={value:t},i.onBeforeCompile=a=>{n&&(a.uniforms.uOsm={value:n}),Object.assign(a.uniforms,He,{uMask:i.userData.mask,uTa:{value:r},uTh:{value:o}}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying float vNy;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.0)).xyz; vNy=normal.y;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying float vNy; uniform sampler2D uMask; uniform vec4 uTa[8]; uniform float uTh[8];`+(n?" uniform sampler2D uOsm; uniform float uOsmK;":"")+Xh+Xe+Ai+Rd+Ad+" float gWater;").replace("#include <map_fragment>",`if(uTh[0]<1e5) for(int i=0;i<8;i++){ if(uTh[i]>1e5) break; vec2 a=uTa[i].xy,d=uTa[i].zw-a; float k=clamp(dot(vW.xz-a,d)/dot(d,d),-0.12,1.12); if(distance(a+d*k,vW.xz)<3.3 && vW.y>uTh[i]-1.2 && vW.y<uTh[i]+7.2) discard; }
        vec4 mk=texture2D(uMask,vMapUv); vec3 cc=texture2D(map,vMapUv).rgb; float gd=length(vViewPosition);
        float g1=texture2D(uDet,vW.xz/2.5).r, g2=texture2D(uDet,vW.zx/11.0).r, det=mix(g1*g2*2.1,1.0,smoothstep(40.0,500.0,gd)*0.75);
        float mr=smoothstep(0.6,0.9,mk.r), hard=(1.0-mr)*(1.0-mk.b); vec3 md=meadow(vW.xz); cc*=0.86+0.28*mtN(vW.xz*0.07);
        vec3 c0=texture2D(map,vMapUv).rgb; float ces=hard*(1.0-smoothstep(0.012,0.035,max(c0.r,max(c0.g,c0.b))-min(c0.r,min(c0.g,c0.b)))), pole=step(0.2,mk.r)*(1.0-step(0.56,mk.r));
        diffuseColor.rgb=mix(cc*mix(det,mix(0.9+0.2*g1,1.0,0.3),hard*0.75),mix(cc,md,0.82)*det,mr)*(1.0-0.28*uMok*hard);
        float sk=sneh(vW,vNy)*mix(1.0,0.22+0.3*smoothstep(0.45,0.7,g2),ces); sk*=mix(1.0,mix(0.62,1.0,smoothstep(0.55,1.15,det)),smoothstep(120.0,20.0,gd)*(0.35+0.65*pole));
        diffuseColor.rgb=mix(diffuseColor.rgb,SNF*(0.93+0.09*g2),sk)*cshade(vW.xz); gWater=smoothstep(0.45,0.6,mk.g);`+(n?" { vec4 os=texture2D(uOsm,vMapUv); float ok=uOsmK*os.a; diffuseColor.rgb=mix(diffuseColor.rgb,os.rgb,ok); gWater*=1.0-ok; }":"")).replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,waterCol(vW,normalize(vW-cameraPosition)),gWater);
#include <opaque_fragment>`)},i}function sy(){let s=new Ce;return s.onBeforeCompile=t=>{Object.assign(t.uniforms,He),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vN2;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.0)).xyz; vN2=normal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vN2; uniform sampler2D uFa,uFb; uniform vec2 uFc;`+Xh+Xe+Ai+Rd+Ad+" float gW;").replace("#include <color_fragment>",`float dc=distance(vW.xz,uCam.xz); if(dc<uHole) discard; vec2 q=vW.xz-uFc; float al=vW.y+uAlt;
        vec2 ua=q/18000.0+0.5, ub=q/72000.0+0.5; ua.y=1.0-ua.y; ub.y=1.0-ub.y; float e=max(abs(q.x),abs(q.y)); vec3 fc=mix(texture2D(uFa,ua).rgb,texture2D(uFb,ub).rgb,smoothstep(8200.0,8900.0,e));
        gW=smoothstep(0.35,0.6,fc.b-max(fc.r,fc.g)); fc=mix(fc,vec3(0.03,0.06,0.06),gW);
        float n1=mtN(vW.xz*0.004),n2=mtN(vW.xz*0.017),n3=mtN(vW.xz*0.06),n4=mtN(vW.xz*0.19); float nn=n1*0.45+n2*0.3+n3*0.25, wd=1.0-smoothstep(0.035,0.07,fc.g); 
        fc*=mix(0.80+0.40*nn,0.55+0.95*mix(n4,n3,smoothstep(3000.0,9000.0,dc)),wd);
        { float g=dot(fc,vec3(0.3,0.6,0.1)), li=wd*smoothstep(0.42,0.6,n2*0.6+n3*0.4); fc=mix(fc,vec3(1.06,0.94,0.66)*g,uRok.x*(1.0-gW)*mix(0.45,li*0.8,wd)); fc=mix(fc,vec3(2.3,1.15,0.3)*g,uRok.y*li*0.8); fc=mix(fc,vec3(0.7,1.25,0.36)*g,uRok.z*(1.0-wd)*(1.0-gW)*0.35); }
        fc=mix(fc,vec3(0.14,0.155,0.055)*(0.7+0.6*nn),smoothstep(1480.0,1640.0,al+nn*160.0)*(1.0-gW)); float st=smoothstep(0.80,0.62,vN2.y);
        fc=mix(fc,vec3(0.23,0.225,0.21)*(0.55+0.9*n3),max(st*smoothstep(900.0,1500.0,al),smoothstep(1850.0,2150.0,al+nn*200.0))); fc=mix(fc,vec3(0.72,0.75,0.8),smoothstep(0.62,0.8,n2*0.5+n3*0.5)*smoothstep(2050.0,2350.0,al)*0.8); fc=mix(fc,SNF*(0.9+0.16*n3),snehN(nn*0.6+n4*0.4,vW.y)*mix(1.0,0.42+0.2*n4,wd)*mix(1.0,0.7,st)*(1.0-gW)); diffuseColor.rgb=fc*cshade(vW.xz);`).replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,waterCol(vW,normalize(vW-cameraPosition)),gW);
#include <opaque_fragment>`)},s}function ry(){let s=[],t=[],e=[],n=(c,h,u,d,g)=>{let p=[h[0]-c[0],h[1]-c[1],h[2]-c[2]],x=[d[0]-c[0],d[1]-c[1],d[2]-c[2]],m=[p[1]*x[2]-p[2]*x[1],p[2]*x[0]-p[0]*x[2],p[0]*x[1]-p[1]*x[0]],f=Math.hypot(...m)||1;for(let v of[c,h,u,c,u,d])s.push(...v),t.push(m[0]/f,m[1]/f,m[2]/f),e.push(g)};n([-5.5,0,4.2],[5.5,0,4.2],[5.5,4.6,4.2],[-5.5,4.6,4.2],0),n([5.5,0,-4.2],[-5.5,0,-4.2],[-5.5,4.6,-4.2],[5.5,4.6,-4.2],0),n([5.5,0,4.2],[5.5,0,-4.2],[5.5,4.6,-4.2],[5.5,4.6,4.2],0),n([-5.5,0,-4.2],[-5.5,0,4.2],[-5.5,4.6,4.2],[-5.5,4.6,-4.2],0),n([-5.5,4.6,4.2],[5.5,4.6,4.2],[5.5,7.6,0],[-5.5,7.6,0],1),n([5.5,4.6,-4.2],[-5.5,4.6,-4.2],[-5.5,7.6,0],[5.5,7.6,0],1),n([5.5,4.6,4.2],[5.5,4.6,-4.2],[5.5,7.6,0],[5.5,7.6,0],0),n([-5.5,4.6,-4.2],[-5.5,4.6,4.2],[-5.5,7.6,0],[-5.5,7.6,0],0);let l=new Ce;return l.onBeforeCompile=c=>{Object.assign(c.uniforms,He),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 ia; attribute vec4 ib; attribute float ro; uniform float uHole,uNight,uSvit; uniform vec3 uCam; varying vec3 vC; varying float vL;`+Xe+Ai).replace("#include <beginnormal_vertex>","float cr=cos(ia.w),sr=sin(ia.w); vec3 objectNormal=vec3(normal.x*cr-normal.z*sr,normal.y,normal.x*sr+normal.z*cr);").replace("#include <begin_vertex>","vec3 w0=(modelMatrix*vec4(ia.xyz,1.0)).xyz; vec3 t=position*vec3(ib.w,1.0,ib.w); vec3 transformed=vec3(t.x*cr-t.z*sr,t.y,t.x*sr+t.z*cr)+ia.xyz; if(distance(w0.xz,uCam.xz)<uHole) transformed=ia.xyz; vC=ro>0.5?vec3(0.25,0.08,0.05)*(0.7+ib.x*0.6):vec3(0.62,0.57,0.47)*(0.75+ib.y*0.4); if(ro>0.5) vC=mix(vC,SNF,sneh(w0,1.0)*0.9); vL=ro<0.5?step(1.0-uSvit*1.2,fract(ib.x*17.3+ib.y*5.7+normal.x*0.37+normal.z*0.21))*step(0.4,uNight):0.0;"),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC; varying float vL;`).replace("#include <color_fragment>","diffuseColor.rgb=vC;").replace("#include <opaque_fragment>",`outgoingLight+=vec3(1.0,0.62,0.28)*0.42*vL;
#include <opaque_fragment>`)},{p:new St(s,3),n:new St(t,3),c:new St(e,1),m:l}}function oy(){let s=new Ce({vertexColors:!0});return s.onBeforeCompile=t=>{Object.assign(t.uniforms,He),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 wuv; varying vec3 vU; varying vec4 vWs;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vU=wuv; vWs=vec4((modelMatrix*vec4(position,1.0)).xyz,normal.y);`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vU; varying vec4 vWs;`+Xh+Xe+Ai+" float gLit; vec3 gCol=vec3(1.0,0.66,0.3);").replace("#include <color_fragment>",`#include <color_fragment>
        gLit=0.0; diffuseColor.rgb*=0.9+0.2*mtN(vU.xy*vec2(1.3,2.1)+vU.z);
        if(vU.z>0.5){ vec2 c=vec2(vU.x/2.9,(vU.y-0.35)/2.95), f=fract(c), id=floor(c); float fw=length(vViewPosition);
          if(id.y>=0.0){ float a=step(abs(f.x-0.5),0.21)*step(abs(f.y-0.5),0.24), b=step(abs(f.x-0.5),0.17)*step(abs(f.y-0.5),0.205); b*=1.0-step(abs(f.x-0.5),0.012)*step(fw,60.0);
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.72),a); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.035,0.05,0.062),b); float hl=mtH(id+vU.z*7.3); gLit=b*step(1.0-uSvit,hl)*step(0.4,uNight); float fr=fract(hl*57.0); gCol=fr<0.62?vec3(1.0,0.66,0.3):fr<0.88?vec3(1.0,0.83,0.58):vec3(0.45,0.62,1.0)*(0.7+0.3*mtH(vec2(floor(uT*3.0),hl))); gCol*=0.6+0.7*fract(hl*131.0); gCol*=0.75+0.5*f.y; }
          diffuseColor.rgb*=mix(0.62,1.0,smoothstep(0.0,0.35,vU.y)); }
        else diffuseColor.rgb*=0.9+0.2*step(0.5,fract(vU.y*2.6));
        diffuseColor.rgb=mix(diffuseColor.rgb,SNF,sneh(vWs.xyz,vWs.w)*0.95);`).replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,gCol*0.95,gLit);
#include <opaque_fragment>`)},s}var Xa=class{constructor(t,e,n,i){this.scene=t,this.net=e,this.world=n,this.ch=new Map,this.range=1400,this.dens=1,He.uDet.value=i,this.wall=oy(),this.deckM=n.m.stat,this.seg=new Map,this.coarse=[],this.miss=999,this.cc=document.createElement("canvas"),this.cm=document.createElement("canvas"),this.jobs=0,this.farInit(),this.fh=ry(),this.extra=null,this.over=[],this.full=!1,this.mosty=new Ga(this)}origin(t){this.reset(),this.mosty.reset(),this.t=new Ia(t),td((e,n)=>_d(t.lat-n/t.ky,t.lon+e/t.kx)),this.seg=new Map,this.coarse=[],He.uAlt.value=t.h0,this.far.visible=!1;for(let e of[this.farT,this.farH])e&&(e.visible=!1);this.fC=this.fJob=null,this.miss=999}add(t){for(let e of t)for(let n=1;n<e.length;n++){let i=e[n-1],r=e[n],o=[i[0],i[1],r[0],r[1],i[5],r[5],i[6]&&i[6]===r[6]?i[6]:0],a=Math.floor((i[0]+r[0])/2/50)+","+Math.floor((i[1]+r[1])/2/50);this.seg.has(a)||this.seg.set(a,[]),this.seg.get(a).push(o),n%12===1&&this.coarse.push([i[0],i[1],i[5]])}}segs(t,e,n,i){let r=[],o=a=>Math.floor(a/50);for(let a=o(t)-1;a<=o(n)+1;a++)for(let l=o(e)-1;l<=o(i)+1;l++){let c=this.seg.get(a+","+l);c&&r.push(...c)}return r}conform(t,e,n,i,r,o){let a=-1e9,l=1e9,c=1e9,h=0;for(let u=0;u<i.length;u++){let d=i[u];if(d[6]===2)continue;let g=d[2]-d[0],p=d[3]-d[1],x=((t-d[0])*g+(e-d[1])*p)/(g*g+p*p||1e-9);x=x<0?0:x>1?1:x;let m=d[0]+g*x-t,f=d[1]+p*x-e,v=m*m+f*f;if(v>gr*gr)continue;let y=Math.sqrt(v),_=d[4]+(d[5]-d[4])*x+yn,T=Math.max(0,y-Wh)/1.6;if(d[6]){y<5&&_-1.3<l&&(l=_-1.3);continue}_-T>a&&(a=_-T),_+T<l&&(l=_+T),y<c&&(c=y,h=_)}if(r)for(let u of r){if(u.ob)continue;let d=Math.max(0,Math.hypot(t-u.c[0],e-u.c[1])-u.r-1.5),g=u.y+yn;d<12&&(a=Math.max(a,g-d/1.6),l=Math.min(l,g+d/1.6))}if(o&&c>Wh-.4)for(let u of o){let d=mr(u,t,e);if(d<.6)return u.y;d<12&&(a=Math.max(a,u.y-d/1.6),l=Math.max(a,Math.min(l,u.y+d/1.6)))}return a>l?c<Wh+1.5?h:(a+l)/2:n<a?a:n>l?l:n}demGrid(t,e,n,i){let r=this.t,o=new Float32Array(i*i),a=512,l=r.tx(t,ti)*a-.5,c=r.tx(t+n*(i-1),ti)*a-.5,h=r.ty(e,ti)*a-.5,u=r.ty(e+n*(i-1),ti)*a-.5,d=null,g=null,p=(x,m)=>{let f=Math.floor(x/a),v=Math.floor(m/a),y=f*65536+v;if(y!==d){d=y;let M=r.d.get(ti+"/"+f+"/"+v);g=M&&M.ok===1?M.data:null}if(!g)return NaN;let _=x-f*a,T=m-v*a;return g.up?g.at(_,T):g.h[T*a+_]};for(let x=0;x<i;x++){let m=h+(u-h)*x/(i-1),f=Math.floor(m),v=m-f;for(let y=0;y<i;y++){let _=l+(c-l)*y/(i-1),T=Math.floor(_),M=_-T,E=(p(T,f)*(1-M)+p(T+1,f)*M)*(1-v)+(p(T,f+1)*(1-M)+p(T+1,f+1)*M)*v;if(E!==E){let w=t+n*y,S=e+n*x,b=1e18;E=0;for(let C of this.coarse){let U=(C[0]-w)**2+(C[1]-S)**2;U<b&&(b=U,E=C[2]+yn)}}o[x*i+y]=E}}return o}need(t,e){let n=this.t,i=Math.floor(n.tx(t*Et-Wa,ti)),r=Math.floor(n.tx(t*Et+Et+Wa,ti)),o=Math.floor(n.ty(e*Et-Wa,ti)),a=Math.floor(n.ty(e*Et+Et+Wa,ti)),l=[];for(let c=i;c<=r;c++)for(let h=o;h<=a;h++)l.push([n.vec(ti,c,h),n.dem(ti,c,h)]);return l}build(t,e,n){let i=this.need(t,e);if(i.some(([Y,j])=>!Y.ok||!j.ok))return null;let r=t*Et,o=e*Et,a=i.filter(([Y])=>Y.ok===1).map(([Y])=>Y.data).concat(this.extra?[this.extra]:[]),l=this.segs(r-gr,o-gr,r+Et+gr,o+Et+gr),c=t+","+e,h=this.ch.get(c),u=this.world.buildings.filter(Y=>Math.abs(Y.c[0]-r-Et/2)<Et/2+Y.r+15&&Math.abs(Y.c[1]-o-Et/2)<Et/2+Y.r+15),d=this.bezCiest?[]:this.mosty.okolo(i.map(([Y])=>Y),r,o,r+Et,o+Et),g=new Le;g.position.set(r,0,o);let p=(l.length||d.length)&&n<2?n?5:2.5:n===2?20:n||!this.full?10:5,x=Et/p+1,m=x+2,f=this.demGrid(r-p,o-p,p,m);if(p<6){let Y=f.slice();for(let j=1;j<m-1;j++)for(let lt=1;lt<m-1;lt++){let dt=j*m+lt;Y[dt]=(f[dt]*4+(f[dt-1]+f[dt+1]+f[dt-m]+f[dt+m])*2+f[dt-m-1]+f[dt-m+1]+f[dt+m-1]+f[dt+m+1])/16}f=Y}if(d.length)for(let Y=0;Y<m;Y++)for(let j=0;j<m;j++)f[Y*m+j]=this.mosty.teren(r+(j-1)*p,o+(Y-1)*p,f[Y*m+j],d);let v=this.world.plochy.filter(Y=>Math.abs(Y.c[0]-r-Et/2)<Et/2+Y.r+15&&Math.abs(Y.c[1]-o-Et/2)<Et/2+Y.r+15);if(l.length||u.length||v.length)for(let Y=0;Y<m;Y++)for(let j=0;j<m;j++)f[Y*m+j]=this.conform(r+(j-1)*p,o+(Y-1)*p,f[Y*m+j],l,u,v);let y=[],_=[],T=[],M=[],E=1e9,w=-1e9,S=(Y,j,lt)=>{let dt=(j+1)*m+Y+1,pt=f[dt],_t=f[dt-1]-f[dt+1],Lt=f[dt-m]-f[dt+m],Zt=Math.hypot(_t,2*p,Lt);y.push(Y*p,pt-lt,j*p),_.push(_t/Zt,2*p/Zt,Lt/Zt),T.push(Y*p/Et,1-j*p/Et),pt<E&&(E=pt),pt>w&&(w=pt)};for(let Y=0;Y<x;Y++)for(let j=0;j<x;j++)S(j,Y,0);for(let Y=0;Y<x-1;Y++)for(let j=0;j<x-1;j++){let lt=Y*x+j,dt=lt+1,pt=lt+x,_t=pt+1;j+Y&1?M.push(lt,pt,dt,dt,pt,_t):M.push(lt,pt,_t,lt,_t,dt)}let b=n?9:4,C=Y=>{let j=y.length/3;for(let lt=0;lt<x;lt++){let[dt,pt]=Y(lt);if(S(dt,pt,0),S(dt,pt,b),lt){let _t=j+2*lt;M.push(_t-2,_t-1,_t,_t,_t-1,_t+1,_t-2,_t,_t-1,_t,_t+1,_t-1)}}};C(Y=>[Y,0]),C(Y=>[Y,x-1]),C(Y=>[0,Y]),C(Y=>[x-1,Y]);let U=new re;U.setAttribute("position",new St(y,3)),U.setAttribute("normal",new St(_,3)),U.setAttribute("uv",new St(T,2)),U.setIndex(M);let P=(this.full?[1024,512,256]:[512,256,128])[n],R=Y=>{let j=document.createElement("canvas");return j.width=j.height=Y,j},k=R(P),I=R(P>>1),L=k.getContext("2d"),A=I.getContext("2d",{willReadFrequently:!0}),F=l.filter(Y=>!Y[6]).map(Y=>[Y]);A.setTransform(1,0,0,1,0,0),nd(L,ay(A,.5),P,r,o,Et,this.bezCiest?a.map(Y=>({...Y,transportation:[]})):a,F,n===0);let W=A.getImageData(0,0,P>>1,P>>1).data,X=(Y,j)=>{let lt=new Be(Y);return j&&(lt.colorSpace=Me),lt.anisotropy=8,lt.wrapS=lt.wrapT=xi,lt},K=this.osm?this.osm(t,e,n):null,tt=iy(X(k,!0),X(I,!1),this.mouths(l),K),B=new Xt(U,tt);B.receiveShadow=!0,g.add(B);let Q={G:g,osm:K,cx:t,cz:e,lod:n,g:f,m,st:p,mk:W,ms:P>>1,mat:tt,geo:U,mn:E,mx:w,trees:null,hs:[],po:a.flatMap(Y=>(Y.landcover||[]).filter(j=>j.t===3&&j.c==="farmland"&&j.x1>r&&j.x0<r+Et&&j.z1>o&&j.z0<o+Et).map(j=>({x0:j.x0,x1:j.x1,z0:j.z0,z1:j.z1,r:j.r[0],an:Lh(j),f:j})))};return h?(Q.trees=h.trees,Q.imp=h.imp,Q.bld=h.bld,Q.hs=h.hs,Q.lp=h.lp,Q.bal=h.bal,Q.mo=h.mo,h.imp&&g.add(h.imp),h.bld&&g.add(h.bld),this.drop(h,!0)):this.objects(Q,a,l,u,d),this.ch.set(c,Q),this.scene.add(g),Q}drop(t,e){this.scene.remove(t.G),t.geo.dispose(),t.mat.map.dispose(),t.mat.userData.mask.value.dispose(),t.mat.dispose(),t.osm&&t.osm.dispose(),e||(t.imp&&t.imp.geometry.dispose(),t.bld&&t.bld.traverse(n=>{n.geometry&&n.geometry.dispose()}))}at(t,e){let n=Math.floor(t/Et),i=Math.floor(e/Et),r=this.ch.get(n+","+i);if(!r)return null;let o=(t-n*Et)/r.st+1,a=(e-i*Et)/r.st+1,l=Math.floor(o),c=Math.floor(a),h=o-l,u=a-c,d=r.g,g=r.m,p=c*g+l,x=(d[p]*(1-h)+d[p+1]*h)*(1-u)+(d[p+g]*(1-h)+d[p+g+1]*h)*u,m=r.ms,f=(Math.min(m-1,Math.floor((e-i*Et)/Et*m))*m+Math.min(m-1,Math.floor((t-n*Et)/Et*m)))*4;return[x,r.mk[f],r.mk[f+1],r.mk[f+2]]}riadky(t,e){let n=this.ch.get(Math.floor(t/Et)+","+Math.floor(e/Et));if(!n||!n.po)return null;let i=1e9,r=null;for(let o of n.po){if(t<o.x0-15||t>o.x1+15||e<o.z0-15||e>o.z1+15)continue;let a=o.r,l=!1;for(let h=0;h<a.length-2;h+=2)a[h+1]>e!=a[h+3]>e&&t<(a[h+2]-a[h])*(e-a[h+1])/(a[h+3]-a[h+1])+a[h]&&(l=!l);if(l)return o.an;let c=Math.hypot((o.x0+o.x1)/2-t,(o.z0+o.z1)/2-e);c<i&&(i=c,r=o.an)}return r}kraj(t,e,n){let i=this.t;return yd(i.lat0-e/i.ky,i.lon0+t/i.kx,n+i.h0,Math.sin(t*.0017+1.1)*.6+Math.cos(e*.0021+t*6e-4)*.4)}y(t,e,n=0){let i=this.at(t,e);return i?i[0]:n}objects(t,e,n,i,r=[]){let{cx:o,cz:a}=t,l=o*Et,c=a*Et,h=tn(be(o,a)+5),u=o+","+a;this.ch.set(u,t);let d=(P,R)=>P>=l&&P<l+Et&&R>=c&&R<c+Et,g=[],p=(P,R,k)=>{for(let I of n){if(I[6]===2)continue;let L=I[2]-I[0],A=I[3]-I[1],F=((P-I[0])*L+(R-I[1])*A)/(L*L+A*A||1e-9);if(F=F<0?0:F>1?1:F,Math.hypot(I[0]+L*F-P,I[1]+A*F-R)<k)return!0}for(let I of i)if(mr(I,P,R)<5)return!0;for(let I of this.world.plochy)if(mr(I,P,R)<2)return!0;return!1},x=(P,R,k,I,L)=>{if(!d(P,R))return;let A=this.at(P,R);if(A[2]>90||L&&A[1]<90||p(P,R,k===4?7.5:10))return;let F=h()*6.28,W=.78+h()*.4;this.up&&this.up.skr("strom",P,R)||r.length&&this.mosty.naMoste(r,P,R)||g.push([P,A[0]-.12,R,k,I,F,W])};for(let[P,R,k,I]of this.vysadba||[])if(d(P,R)&&!(this.up&&this.up.skr("strom",P,R))){let L=be(Math.round(P*3),Math.round(R*3));g.push([P,this.at(P,R)[0]-.12,R,k,I,L%628/100,.78+L%40/100])}let m=7.4/Math.sqrt(this.dens),f=this.world.blocked(l+Et/2,c+Et/2,Et*.75);for(let P=0;P<Et/m;P++)for(let R=0;R<Et/m;R++){let k=l+(R+.1+h()*.8)*m,I=c+(P+.1+h()*.8)*m;if(!d(k,I)){h();continue}let L=this.at(k,I);if(L[3]<150)continue;let A=this.kraj(k,I,L[0]),F=(Math.sin(k*.006+1.3)+Math.cos(I*.0075))*.29+.5<A.p,W=this.at(k+(h()-.5)*14,I+(h()-.5)*14);W&&W[3]<100&&h()<.5?x(k,I,4,.7+h()*.8):x(k,I,h()<(F?.6+.4*A.p:.3*A.p)?A.i[h()*A.i.length|0]:A.l[h()*A.l.length|0],(F?.85:.8)+h()*.65)}if(h()<.45){let P=l+h()*Et,R=c+h()*Et,k=1+Math.floor(h()*h()*8),I=this.kraj(P,R,this.y(Math.min(l+Et-.1,P),Math.min(c+Et-.1,R))),L=I.m[h()*I.m.length|0];for(let A=0;A<k*2;A++){let F=h()*6.28,W=h()*(4+k*2.4);x(P+Math.cos(F)*W,R+Math.sin(F)*W,A<k?h()<.6?L:I.m[h()*I.m.length|0]:I.p===1?13:4,.6+h()*.6,!0)}}let v=[],y=this.kraj(l+100,c+100,this.y(l+100,c+100)),_=y.m[be(o>>2,a>>2)%y.m.length];for(let P of t.po)for(let R of Dh(P.f,l,c,Et)){let k=(I,L)=>[I*R.ca-L*R.sa,I*R.sa+L*R.ca];for(let I=R.x+5;I<R.x+R.L;I+=9){let L=be(Math.round(I),Math.round(R.z));if(L%100<(R.h%4?9:34)){let[A,F]=k(I,R.z+.6);d(A,F)&&this.at(A,F)[1]>60&&x(A,F,L%11?4:y.m[L%y.m.length],L%11?.5+L%70/100:.6+L%50/100)}}if(R.id>=0&&ji[R.id][4]==="balik")for(let I=R.x+20;I<R.x+R.L-15;I+=34)for(let L=R.z+14;L<R.z+R.W-10;L+=26){let A=be(Math.round(I)+3,Math.round(L));if(A%10>5)continue;let[F,W]=k(I+A%12,L+(A>>4)%9);d(F,W)&&Math.abs(this.at(F,W)[1]-64-R.id*8)<3&&!p(F,W,9)&&v.push([F,this.at(F,W)[0],W,A%314/100])}}let T=new Set;for(let P of e)for(let R of P.waterway||[])if(!(R.t!==2||R.b==="tunnel"||R.c==="drain"||R.x1<l||R.x0>l+Et||R.z1<c||R.z0>c+Et))for(let k of R.r)for(let I=2;I<k.length;I+=2){let L=k[I]-k[I-2],A=k[I+1]-k[I-1],F=Math.hypot(L,A);for(let W=0;W<F;W+=7)for(let X of[-1,1]){let K=be(Math.round(k[I-2]+W),Math.round(k[I-1])*X),tt=k[I-2]+L*W/F-A/F*X*(3.5+K%5+(R.c==="river"?14:0)),B=k[I-1]+A*W/F+L/F*X*(3.5+K%5+(R.c==="river"?14:0));K%10<6&&x(tt,B,K%3?4:y.v[(K>>>3)%y.v.length],.6+K%60/100)}}for(let P of e)for(let R of P.transportation||[]){if(R.t!==2||R.b||!(Ee[R.c]>=5&&Ee[R.c]<=8)||R.x1<l||R.x0>l+Et||R.z1<c||R.z0>c+Et||be(Math.round(R.r[0][0]/400),Math.round(R.r[0][1]/400))%5>1)continue;let k=Ti(R)/2+4.4;for(let I of R.r){let L=4;for(let A=2;A<I.length;A+=2){let F=I[A]-I[A-2],W=I[A+1]-I[A-1],X=Math.hypot(F,W)||1;for(;L<X;L+=_===8?9:14)for(let K of[-1,1]){let tt=I[A-2]+F*L/X-W/X*k*K,B=I[A-1]+W*L/X+F/X*k*K,Q=be(Math.round(tt),Math.round(B));Q%8&&d(tt,B)&&this.at(tt,B)[3]<100&&x(tt,B,_,.7+Q%35/100,!0)}L-=X}}}let M={p:[],n:[],c:[],u:[]},E=[];for(let P of e)for(let R of P.poi||[])E.push([R.r[0][0],R.r[0][1]]);for(let P of e)for(let R of P.building||[]){if(R.t!==3||R.x1<l||R.x0>l+Et||R.z1<c||R.z0>c+Et)continue;let k=R.r[0],I=k.length/2-1;if(I<3)continue;let L=0,A=0;for(let tt=0;tt<I;tt++)L+=k[2*tt]/I,A+=k[2*tt+1]/I;if(!d(L,A))continue;let F=Math.round(L)+","+Math.round(A);if(T.has(F)||(T.add(F),this.world.buildings.some(tt=>mr(tt,L,A)<3)||p(L,A,5)||f&&f(L,A,1)))continue;{let tt=[];for(let B=0;B<I;B++)tt.push([k[2*B],k[2*B+1]]);if(this.world.podBudovou(tt,!0))continue}if(this.up&&this.up.skr("dom",L,A))continue;let W=this.over.find(tt=>Math.hypot(tt.x-L,tt.z-A)<5),X=hy(M,k,I,W&&W.h?W.h:R.h||5,L,A,l,c,(tt,B)=>this.at(Math.min(l+Et-.01,Math.max(l,tt)),Math.min(c+Et-.01,Math.max(c,B)))[0],y,E.some(tt=>tt[0]>R.x0-3&&tt[0]<R.x1+3&&tt[1]>R.z0-3&&tt[1]<R.z1+3),W&&W.farba);X&&t.hs.push({g:k,n:I,ax:L,az:A,top:X,x0:R.x0,x1:R.x1,z0:R.z0,z1:R.z1});let K=be(Math.round(L),Math.round(A));if(K%3===0&&g.length<4e3){let tt=K%628/100,B=11+K%7;x(L+Math.cos(tt)*B,A+Math.sin(tt)*B,K%5?y.o[(K>>>3)%y.o.length]:4,.5+K%40/100)}}t.bal=v;for(let[P,R,k,I]of v){let L=Math.cos(I),A=Math.sin(I),F=.72,W=.62,X=12,K=(B,Q)=>{let Y=B/X*6.2832,j=Math.cos(Y)*F;return[P-l+j*L-Q*W*A,R+F-.05+Math.sin(Y)*F,k-c+j*A+Q*W*L]},tt=(B,Q,Y,j,lt)=>{for(let dt of[B,Q,Y])M.p.push(...dt),M.n.push(...j),M.c.push(...lt),M.u.push(0,.1,0)};for(let B=0;B<X;B++){let Q=(B+.5)/X*6.2832,Y=[Math.cos(Q)*L,Math.sin(Q),Math.cos(Q)*A],j=K(B,-1),lt=K(B+1,-1),dt=K(B+1,1),pt=K(B,1);tt(j,dt,lt,Y,[.5,.39,.17]),tt(j,pt,dt,Y,[.5,.39,.17]);for(let _t of[-1,1]){let Lt=[P-l-_t*W*A,R+F-.05,k-c+_t*W*L],Zt=K(B,_t),q=K(B+1,_t);_t>0?tt(Lt,Zt,q,[-A,0,L],[.42,.32,.14]):tt(Lt,q,Zt,[A,0,-L],[.42,.32,.14])}}}let w=[];for(let P of e)for(let R of P.transportation||[])if(!(R.t!==2||R.b||!(Ee[R.c]>=4&&Ee[R.c]<=8)||R.x1<l||R.x0>l+Et||R.z1<c||R.z0>c+Et))for(let k of R.r){let I=be(Math.round(k[0]),Math.round(k[1]))%30;for(let L=2;L<k.length;L+=2){let A=k[L]-k[L-2],F=k[L+1]-k[L-1],W=Math.hypot(A,F)||1;for(;I<W&&w.length<36;I+=38){let X=Ti(R)/2+1.3,K=k[L-2]+A*I/W-F/W*X,tt=k[L-1]+F*I/W+A/W*X;!d(K,tt)||p(K,tt,6)||w.some(B=>Math.hypot(B[0]-K,B[2]-tt)<24)||!t.hs.some(B=>K>B.x0-34&&K<B.x1+34&&tt>B.z0-34&&tt<B.z1+34)||t.hs.some(B=>K>B.x0-.6&&K<B.x1+.6&&tt>B.z0-.6&&tt<B.z1+.6)||w.push([K,this.at(K,tt)[0],tt,F/W,-A/W])}I-=W}}let S=(P,R)=>this.at(Math.min(l+Et-.01,Math.max(l,P)),Math.min(c+Et-.01,Math.max(c,R)))[0],b=this.up?w.filter(P=>!this.up.skr("lampa",P[0],P[2])):w,C=(t.lp=b).map(([P,R,k,I,L])=>{let A=(K,tt,B,Q,Y,j,lt)=>{let dt=Math.abs(Y-tt)>1;for(let[pt,_t]of dt?[[lt,0],[0,lt],[-lt,0],[0,-lt]]:[[0,1],[0,-1]]){let Lt=dt?[Math.sign(pt),0,Math.sign(_t)]:[0,_t,0],Zt=dt?[[K+pt-_t,tt,B+_t+pt],[K+pt+_t,tt,B+_t-pt],[Q+pt+_t,Y,j+_t-pt],[Q+pt-_t,Y,j+_t+pt]]:[[K-L*lt,tt+_t*lt,B+I*lt],[K+L*lt,tt+_t*lt,B-I*lt],[Q+L*lt,Y+_t*lt,j-I*lt],[Q-L*lt,Y+_t*lt,j+I*lt]];for(let q of[0,1,2,0,2,3,2,1,0,3,2,0]){let he=Zt[q];M.p.push(he[0]-l,he[1],he[2]-c),M.n.push(...Lt),M.c.push(.2,.21,.22),M.u.push(0,.1,0)}}};A(P,R-.3,k,P,R+6,k,.055),A(P,R+6,k,P+I*1.3,R+6.15,k+L*1.3,.09);let F=P+I*1.3,W=k+L*1.3,X=9;return[F-l,R+6.02,W-c,[S(F-X,W-X),S(F+X,W-X),S(F+X,W+X),S(F-X,W+X)]]}),U=new Le;if(C.length&&U.add(Ta(C)),M.p.length){let P=new re;P.setAttribute("position",new St(M.p,3)),P.setAttribute("normal",new St(M.n,3)),P.setAttribute("color",new St(M.c,3)),P.setAttribute("wuv",new St(M.u,3));let R=new Xt(P,this.wall);R.castShadow=R.receiveShadow=!0,U.add(R)}r.length&&this.mosty.kresli(U,r,l,c,d),t.mo=r.filter(P=>{let R=P.B[P.B.length>>1];return d(R[0],R[1])}),U.children.length&&(t.bld=U,t.G.add(U)),t.trees=g,g.length&&(t.imp=this.trees.impostors(g,l,c),t.G.add(t.imp)),this.vrstvy&&(t.imp&&t.imp.layers.set(An.stromy),t.bld&&t.bld.traverse(P=>P.layers.set(P.userData.most?0:An.domy)))}mouths(t){let e=t.filter(a=>a[6]===2);if(!e.length)return e;let n=t.filter(a=>a[6]!==2),i=(a,l)=>n.some(c=>Math.hypot(c[0]-a,c[1]-l)<.5||Math.hypot(c[2]-a,c[3]-l)<.5),r=[];for(let a of e)i(a[0],a[1])&&r.push([a[0],a[1]]),i(a[2],a[3])&&r.push([a[2],a[3]]);let o=a=>Math.min(1e9,...r.map(l=>Math.hypot((a[0]+a[2])/2-l[0],(a[1]+a[3])/2-l[1])));return e.filter(a=>o(a)<130).sort((a,l)=>o(a)-o(l)).slice(0,8)}hit(t,e,n,i,r,o,a=1.3){let l=Math.min(t,i)-a,c=Math.max(t,i)+a,h=Math.min(n,o)-a,u=Math.max(n,o)+a,d=[];for(let x=Math.floor(l/Et);x<=Math.floor(c/Et);x++)for(let m=Math.floor(h/Et);m<=Math.floor(u/Et);m++){let f=this.ch.get(x+","+m);if(f)for(let v of f.hs)v.x1>l&&v.x0<c&&v.z1>h&&v.z0<u&&d.push(v)}for(let x of this.world.buildings)x.c[0]+x.r>l&&x.c[0]-x.r<c&&x.c[1]+x.r>h&&x.c[1]-x.r<u&&d.push(x.box||(x.box={g:x.pts.flat().concat(x.pts[0]),n:x.pts.length,top:x.y+Math.max(1,x.l)*3.5+5.5}));if(!d.length)return!1;let g=Math.hypot(i-t,r-e,o-n),p=Math.ceil(g/.8);for(let x=0;x<=p;x++){let m=x/p,f=t+(i-t)*m,v=e+(r-e)*m,y=n+(o-n)*m;for(let _ of d){if(v>_.top+.8)continue;let T=!1,M=!1,E=_.g;for(let w=0;w<_.n;w++){let S=E[2*w],b=E[2*w+1],C=E[2*w+2],U=E[2*w+3];b>y!=U>y&&f<(C-S)*(y-b)/(U-b)+S&&(T=!T);let P=C-S,R=U-b,k=Math.max(0,Math.min(1,((f-S)*P+(y-b)*R)/(P*P+R*R||1e-9)));Math.hypot(S+P*k-f,b+R*k-y)<a&&(M=!0)}if(T||M)return!0}}return!1}farInit(){let t=this.fN=401,e=new re,n=[];this.fU=new Float32Array(t);for(let i=0;i<t;i++){let r=i/(t-1)*2-1;this.fU[i]=Math.sign(r)*(7e3*Math.abs(r)+29e3*r*r)}e.setAttribute("position",new Fe(new Float32Array(t*t*3),3)),e.setAttribute("normal",new Fe(new Float32Array(t*t*3),3));for(let i=0;i<t-1;i++)for(let r=0;r<t-1;r++){let o=i*t+r;n.push(o,o+t,o+1,o+1,o+t,o+t+1)}e.setIndex(n),this.far=new Xt(e,sy()),this.far.frustumCulled=!1,this.far.visible=!1,this.scene.add(this.far),this.fC=null,this.fJob=null}farUpdate(t,e){if(this.fJob){let c=performance.now();for(;performance.now()-c<(this.fast?40:3);)if(this.fJob.next().done){this.fJob=null;break}return}let n=Math.round(t/1500)*1500,i=Math.round(e/1500)*1500;if(this.fC&&this.fC[0]===n&&this.fC[1]===i&&!this.fRe)return;let r=this.t,o=[],a=[],l=!1;for(let[c,h,u,d]of[[10,36e3,o,"dem"],[12,9e3,o,"dem"],[12,9e3,a,"vec"],[9,36e3,a,"vec"]])for(let g=Math.floor(r.tx(n-h,c));g<=Math.floor(r.tx(n+h,c));g++)for(let p=Math.floor(r.ty(i-h,c));p<=Math.floor(r.ty(i+h,c));p++){let x=r[d](c,g,p);u.push(x),x.ok||(l=!0)}l||(this.fC=[n,i],this.fRe=!1,this.fJob=this.farBuild(n,i,a))}*farBuild(t,e,n){let i=this.fN,r=this.fU,o=this.t,a={};for(let[M,E,w]of[[9,36e3,1024],[12,9e3,2048]]){let S=document.createElement("canvas");S.width=S.height=w;let b=S.getContext("2d",{willReadFrequently:!0}),C=w/(2*E),U={fill(){},save(){},restore(){},clip(){},transform(){},fillRect(){}};b.fillStyle="#5a7030",b.fillRect(0,0,w,w),b.setTransform(C,0,0,C,(E-t)*C,(E-e)*C);let P=I=>n.filter(L=>L.ok===1&&L.z===M).flatMap(L=>L.data[I]||[]),R=(I,L)=>{b.fillStyle=L,b.fill(wi(I),"evenodd")},k=0;for(let I of P("landuse"))I.t===3&&(I.c==="residential"?R(I,"#76784f"):(I.c==="industrial"||I.c==="quarry"||I.c==="commercial")&&R(I,"#98948a"));yield;for(let I of P("landcover"))I.t===3&&I.c==="farmland"&&(M===12?zh(b,U,I,Math.max(t-E,I.x0),Math.max(e-E,I.z0),Math.min(2*E,Math.max(I.x1-I.x0,I.z1-I.z0)),!1):R(I,["#8a8a42","#96904c","#6f7f36"][Math.abs(Math.round(I.x0))%3]),++k%40===0&&(yield));yield;for(let I of P("landcover"))I.t===3&&(I.c==="wood"?R(I,"#2a3a1c"):I.c==="rock"&&R(I,"#8b877c"));if(yield,M===12){b.lineCap="round";for(let I of P("transportation"))I.t===2&&Ee[I.c]>=5&&I.b!=="tunnel"&&(b.strokeStyle="#77756e",b.lineWidth=Math.max(9,Ee[I.c]),b.stroke(wi(I)));for(let I of P("waterway"))I.t===2&&I.c==="river"&&(b.strokeStyle="#0000ff",b.lineWidth=12,b.stroke(wi(I)))}for(let I of P("water"))I.t===3&&R(I,"#0000ff");yield,a[M]={c:S,d:b.getImageData(0,0,w,w).data,R:E,S:w},yield}let l=(M,E,w)=>{let S=Math.min(M.S-1,Math.max(0,Math.floor((E-t+M.R)/(2*M.R)*M.S)));return(Math.min(M.S-1,Math.max(0,Math.floor((w-e+M.R)/(2*M.R)*M.S)))*M.S+S)*4},c=new Float32Array(i*i),h=new Float64Array(i),u=new Float64Array(i);for(let M=0;M<i;M++)h[M]=o.tx(t+r[M],10)*512-.5,u[M]=o.tx(t+r[M],12)*512-.5;let d=(M,E,w)=>{let S=Math.floor(E),b=Math.floor(w),C=E-S,U=w-b,P=(R,k)=>{let I=o.d.get(M+"/"+(R>>9)+"/"+(k>>9));return I&&I.ok===1?I.data.h[(k&511)*512+(R&511)]:NaN};return(P(S,b)*(1-C)+P(S+1,b)*C)*(1-U)+(P(S,b+1)*(1-C)+P(S+1,b+1)*C)*U};for(let M=0;M<i;M++){let E=e+r[M],w=o.ty(E,10)*512-.5,S=o.ty(E,12)*512-.5;for(let b=0;b<i;b++){let C=Math.abs(r[b])<8800&&Math.abs(r[M])<8800,U=C?d(12,u[b],S):d(10,h[b],w);U!==U&&(U=d(10,h[b],w)),U!==U&&(U=0);let P=C?a[12]:a[9],R=l(P,t+r[b],E);P.d[R]===42&&P.d[R+1]===58&&(U+=9+be(b+t,M+e)%5),c[M*i+b]=U}M%6===5&&(yield)}let g=this.far.geometry,p=g.attributes.position.array.slice(),x=g.attributes.normal.array.slice();for(let M=0;M<i;M++){for(let E=0;E<i;E++){let w=M*i+E,S=Math.max(0,E-1),b=Math.min(i-1,E+1),C=Math.max(0,M-1),U=Math.min(i-1,M+1),P=(c[M*i+S]-c[M*i+b])/(r[b]-r[S]),R=(c[C*i+E]-c[U*i+E])/(r[U]-r[C]),k=Math.hypot(P,1,R),I=Math.hypot(r[E],r[M]);p[3*w]=r[E],p[3*w+1]=c[w]-2-I*I/12742e3,p[3*w+2]=r[M],x[3*w]=P/k,x[3*w+1]=1/k,x[3*w+2]=R/k}M%40===39&&(yield)}let m=[],f=(M,E)=>{let w=I=>{let L=Math.abs(I),A=(-7e3+Math.sqrt(7e3*7e3+4*29e3*L))/58e3;return(Math.sign(I)*A+1)/2*(i-1)},S=w(M),b=w(E),C=Math.min(i-2,Math.floor(S)),U=Math.min(i-2,Math.floor(b)),P=S-C,R=b-U,k=U*i+C;return(c[k]*(1-P)+c[k+1]*P)*(1-R)+(c[k+i]*(1-P)+c[k+i+1]*P)*R},v=this.full?7500:5500,y=this.full?34:40,_=[];if(this.dens>.6)for(let M=-Math.floor(v/y)*y;M<v;M+=y){for(let E=-Math.floor(v/y)*y;E<v;E+=y){let w=be(Math.round((t+E)/y),Math.round((e+M)/y)),S=E+w%y,b=M+(w>>>8)%y,C=l(a[12],t+S,e+b),U=a[12].d,P=S*S+b*b;if(P>v*v)continue;if(U[C]===118&&U[C+1]===120){(w>>>6)%10<7&&_.push([S,f(S,b)-2.6-P/12742e3,b,(w>>>3)%628/100,(w>>>9)%100/100,(w>>>13)%100/100,.8+(w>>>17)%60/100]);continue}if(U[C]!==42||U[C+1]!==58||P>25e6&&w%2)continue;let R=f(S,b)-13-(S*S+b*b)/12742e3;m.push([t+S,R,e+b,(k=>(Math.sin((t+S)*.006+1.3)+Math.cos((e+b)*.0075))*.29+.5<k.p?k.i[(w>>>4)%k.i.length]:k.l[(w>>>4)%k.l.length])(this.kraj(t+S,e+b,R+13)),1.25+(w>>>12)%60/100,w%628/100,.7+(w>>>16)%30/100])}Math.round(M/y)%20===0&&(yield)}this.farT&&(this.scene.remove(this.farT),this.farT.geometry.dispose()),this.farT=this.trees.impostors(m,t,e,!0),this.farT.position.set(t,0,e),this.scene.add(this.farT),this.vrstvy&&this.farT.layers.set(An.stromy),this.farH&&(this.scene.remove(this.farH),this.farH.geometry.dispose());{let M=new Ei,E=new Float32Array(_.length*4),w=new Float32Array(_.length*4);_.forEach((S,b)=>{E.set(S.slice(0,4),b*4),w.set([S[4],S[5],0,S[6]],b*4)}),M.setAttribute("position",this.fh.p),M.setAttribute("normal",this.fh.n),M.setAttribute("ro",this.fh.c),M.setAttribute("ia",new vn(E,4)),M.setAttribute("ib",new vn(w,4)),M.instanceCount=_.length,this.farH=new Xt(M,this.fh.m),this.farH.frustumCulled=!1,this.farH.position.set(t,0,e),this.scene.add(this.farH)}let T=M=>{let E=new Be(M);return E.colorSpace=Me,E.anisotropy=8,E};for(let[M,E]of[[He.uFa,12],[He.uFb,9]])M.value&&M.value.dispose(),M.value=T(a[E].c);He.uFc.value.set(t,e),g.attributes.position.array.set(p),g.attributes.normal.array.set(x);for(let M of["position","normal"])g.attributes[M].needsUpdate=!0;this.far.position.set(t,0,e),this.far.visible=!0}lodOf(t,e){let n=this.full?[340,1e3]:[420,900],i=60;return e===0&&t<n[0]+i||t<n[0]?0:e===1&&t<n[1]+i||t<n[1]?1:2}eff(t,e,n){let i=n;for(let r of this.way||[]){if(r[2]>(this.ah||0))break;let o=Math.hypot(t-r[0],e-r[1]);o<420&&(i=Math.min(i,o+Math.max(0,r[2]-(this.full?850:500))))}return i}update(t,e,n,i){He.uT.value+=i,He.uSun.value.copy(n.dir),He.uSunC.value.copy(n.u.sunC.value),He.uZen.value.copy(n.u.zen.value),He.uHor.value.copy(n.u.hor.value),He.uNight.value=n.night,He.uSvit.value=Zf(n.hour??12),Yf(n.night),He.uCam.value.copy(t);let r=Math.ceil(this.range/Et)+1,o=Math.floor(e.x/Et),a=Math.floor(e.z/Et),l=[],c=this.range-40,h=0;for(let x=-r;x<=r;x++)for(let m=-r;m<=r;m++){let f=(o+x+.5)*Et,v=(a+m+.5)*Et,y=Math.hypot(f-e.x,v-e.z);if(y>this.range+100)continue;let _=this.ch.get(o+x+","+(a+m)),T=this.eff(f,v,y),M=this.lodOf(T,_?_.lod:-1);_?(_.G.visible=!0,_.lod!==M&&l.push([T+(M>_.lod?12e3:T<900?700:2500),o+x,a+m,M])):(h++,c=Math.min(c,Math.max(0,y-145)),l.push([T,o+x,a+m,M]))}let u=new Set;for(let x of this.way||[]){if(x[2]>this.ah){x[2]%900===0&&(this.t.vec(14,Math.floor(this.t.tx(x[0],14)),Math.floor(this.t.ty(x[1],14))),this.t.dem(14,Math.floor(this.t.tx(x[0],14)),Math.floor(this.t.ty(x[1],14))));continue}for(let m=-2;m<=2;m++)for(let f=-2;f<=2;f++){let v=Math.floor(x[0]/Et)+m,y=Math.floor(x[1]/Et)+f,_=v+","+y;if(u.has(_))continue;let T=Math.hypot((v+.5)*Et-e.x,(y+.5)*Et-e.z);if(T<=this.range+100)continue;u.add(_);let M=this.ch.get(_);M?M.G.visible=!1:l.push([T+1500,v,y,2])}}l.sort((x,m)=>x[0]-m[0]);let d=performance.now(),g=this.fast?60:5,p=0;for(let[,x,m,f]of l)if(this.build(x,m,f)&&p++,performance.now()-d>g)break;this.miss=h,He.uHole.value=Math.max(0,c),this.trees.u.uHole.value=He.uHole.value;for(let[x,m]of this.ch)Math.hypot((m.cx+.5)*Et-e.x,(m.cz+.5)*Et-e.z)>this.range+350&&!u.has(x)&&(this.drop(m),this.ch.delete(x));this.farUpdate(e.x,e.z),(this.pr=(this.pr||0)+i)>10&&(this.pr=0,this.t.prune(e.x,e.z,4.6)),p&&(this.trees.last=null)}osmKrytie(t){He.uOsmK.value=t}reset(){for(let t of this.ch.values())this.drop(t);this.ch.clear()}ready(t){return this.miss===0||this.miss<12}};function ay(s,t){let e=s.setTransform.bind(s),n=s.fillRect.bind(s),i=!0;return new Proxy(s,{get(r,o){if(o==="setTransform")return(l,c,h,u,d,g)=>{i=l===1&&d===0,e(l*t,c*t,h*t,u*t,d*t,g*t)};let a=r[o];return typeof a=="function"?a.bind(r):a},set(r,o,a){return r[o]=a,!0}})}var Sd=[[.33,.1,.05],[.3,.085,.045],[.26,.09,.05],[.36,.13,.07],[.17,.1,.07]],cy=[[.1,.095,.09],[.13,.05,.035],[.07,.085,.075],[.16,.12,.09],[.24,.075,.045],[.09,.075,.065]],Ed=[[.7,.66,.54],[.74,.7,.62],[.68,.56,.34],[.62,.55,.4],[.72,.62,.44],[.56,.6,.5]],wd=[[.62,.55,.4],[.66,.62,.54],[.55,.47,.33],[.6,.44,.32],[.5,.53,.44],[.68,.66,.6],[.58,.5,.42],[.45,.36,.28]],ly=[[.24,.075,.045],[.19,.06,.04],[.1,.095,.09],[.16,.09,.06],[.28,.1,.055]];function hy(s,t,e,n,i,r,o,a,l,c,h,u){let d=be(Math.round(i*2),Math.round(r*2)),g=1+d%97,p=u||(c.p>.7&&c.m[0]!==11&&d%6===0?[.24,.13,.07]:c.m[0]===11||c.p<.1?Ed[d%Ed.length]:wd[d%wd.length]),x=c.p>.7&&c.m[0]!==11,m=x?cy:c.p<.1||c.m[0]===11?Sd:ly,f=m[(d>>>4)%m.length],v=0,y=1e9,_=-1e9,T=0,M=1,E=0;for(let k=0;k<e;k++){let I=t[2*k],L=t[2*k+1],A=t[2*k+2],F=t[2*k+3],W=Math.hypot(A-I,F-L),X=l(I,L);v+=I*F-A*L,y=Math.min(y,X),_=Math.max(_,X),W>T&&(T=W,M=(A-I)/W,E=(F-L)/W)}let w=v>0?1:-1;if(v=Math.abs(v)/2,v<8)return 0;let S=v<420&&n<=9&&e<=14,b=v<28?2.4:n<=5.01?S?3.3+d%3*1.3:4.5+d%3:S?n-1.5:n,C=y-.6,U=Math.max(_,y+.3)+b,P=(k,I,L,A,F,W,X)=>{let K=[I[0]-k[0],I[1]-k[1],I[2]-k[2]],tt=[L[0]-k[0],L[1]-k[1],L[2]-k[2]],B=[K[1]*tt[2]-K[2]*tt[1],K[2]*tt[0]-K[0]*tt[2],K[0]*tt[1]-K[1]*tt[0]],Q=Math.hypot(...B)||1;for(let[Y,j]of[[k,F],[I,W],[L,X]])s.p.push(Y[0]-o,Y[1],Y[2]-a),s.n.push(B[0]/Q,B[1]/Q,B[2]/Q),s.c.push(...A),s.u.push(...j)};for(let k=0;k<e;k++){let I=[t[2*k],t[2*k+1]],L=[t[2*k+2],t[2*k+3]];w>0&&([I,L]=[L,I]);let A=Math.hypot(L[0]-I[0],L[1]-I[1]),F=Math.max(1,Math.round(A/2.9))*2.9,W=C-_,X=v<28||A<2.2?0:g,K=[[I[0],C,I[1]],[L[0],C,L[1]],[L[0],U,L[1]],[I[0],U,I[1]]],tt=[[0,W,X],[F,W,X],[F,b,X],[0,b,X]];P(K[0],K[1],K[2],p,tt[0],tt[1],tt[2]),P(K[0],K[2],K[3],p,tt[0],tt[2],tt[3])}let R=[0,0,0];if(S){let k=1e9,I=-1e9,L=1e9,A=-1e9;for(let he=0;he<e;he++){let Ht=t[2*he]*M+t[2*he+1]*E,qt=-t[2*he]*E+t[2*he+1]*M;k=Math.min(k,Ht),I=Math.max(I,Ht),L=Math.min(L,qt),A=Math.max(A,qt)}A-L>I-k&&([M,E]=[-E,M],[k,I,L,A]=[L,A,-I,-k]);let F=v<28?.25:.5,W=(A-L)/2*((x?.86:m===Sd?.55:.62)+d%4*.09),X=(L+A)/2,K=(A-L)/2+F,tt=F*W/((A-L)/2),B=(he,Ht,qt)=>[he*M-Ht*E,qt,he*E+Ht*M],Q=d%5===0?Math.min(K,(I-k)/2):0,Y=B(k-(Q?-Q:F),X,U+W),j=B(I+(Q?-Q:F),X,U+W),lt=B(k-F,X-K,U-tt),dt=B(I+F,X-K,U-tt),pt=B(k-F,X+K,U-tt),_t=B(I+F,X+K,U-tt),Lt=[0,0,0],Zt=[0,K,0];P(dt,lt,Y,f,Lt,Lt,Zt),P(dt,Y,j,f,Lt,Zt,Zt),P(pt,_t,j,f,Lt,Lt,Zt),P(pt,j,Y,f,Lt,Zt,Zt);let q=[.3,.27,.22];if(P(lt,dt,j,q,R,R,R),P(lt,j,Y,q,R,R,R),P(_t,pt,Y,q,R,R,R),P(_t,Y,j,q,R,R,R),Q)P(lt,pt,Y,f,Lt,Lt,Zt),P(_t,dt,j,f,Lt,Lt,Zt);else{let he=B(k,X-K+F,U),Ht=B(k,X+K-F,U),qt=B(k,X,U+W-.02),Bt=B(I,X-K+F,U),de=B(I,X+K-F,U),Gt=B(I,X,U+W-.02);P(he,Ht,qt,p,R,R,R),P(de,Bt,Gt,p,R,R,R)}if(v>60){let[he,,Ht]=B((k+I)/2+1.2,X+K*.35,0),qt=U+W*.5;Td(P,he,Ht,.32,qt,U+W+.7,[.3,.13,.09])}}else{let k=[];for(let L=0;L<e;L++)k.push(new Rt(t[2*L],t[2*L+1]));let I=v>1500?[.3,.31,.32]:[.24,.235,.225];for(let L of oi.triangulateShape(k,[])){let A=L.map(W=>[k[W].x,U-.02,k[W].y]);(A[1][0]-A[0][0])*(A[2][2]-A[0][2])-(A[1][2]-A[0][2])*(A[2][0]-A[0][0])>0?P(A[0],A[2],A[1],I,R,R,R):P(A[0],A[1],A[2],I,R,R,R)}}if(h&&v>60){let[k,I]=[i+M*T*.42,r+E*T*.42],L=U+13;Td(P,k,I,2.4,C,L,[.68,.65,.56]);let A=2.8;for(let[F,W,X,K]of[[-A,-A,A,-A],[A,-A,A,A],[A,A,-A,A],[-A,A,-A,-A]])P([k+X,L,I+K],[k+F,L,I+W],[k,L+11,I],[.12,.17,.13],R,R,R)}return S?U+3.2:U}function Td(s,t,e,n,i,r,o){let a=[0,0,0];for(let[c,h,u,d]of[[-n,-n,n,-n],[n,-n,n,n],[n,n,-n,n],[-n,n,-n,-n]]){let g=[t+u,i,e+d],p=[t+c,i,e+h],x=[t+c,r,e+h],m=[t+u,r,e+d];s(g,p,x,o,a,a,a),s(g,x,m,o,a,a,a)}let l=(c,h)=>[t+c*n,r,e+h*n];s(l(-1,-1),l(-1,1),l(1,1),o,a,a,a),s(l(-1,-1),l(1,1),l(1,-1),o,a,a,a)}var io=[{l:4.2},{l:4.7},{l:5.6},{l:8.5},{l:11.8}],ys=[15330028,12172738,2764081,6120555,10231583,2047866,3104575,13218426,8006172,4157338],vs=16777215,Bn=1054235,uy=855310,ei=1776670;function qa(s,t,e,n=.32){for(let i of[-1,1])for(let r of e)s.rod([i*(t-.2),n,r],[i*(t+.005),n,r],n,uy,14),s.rod([i*(t+.005),n,r],[i*(t+.012),n,r],n*.6,9343636,10)}function qh(s,t,e,n,i=0){let r=t.length;for(let a=0;a<r;a++){let[l,c]=t[a],[h,u]=t[(a+1)%r],d=g=>e-i*Math.max(0,g-.9);s.quad([-d(c),c,l],[-d(u),u,h],[d(u),u,h],[d(c),c,l],n)}let o=[t.reduce((a,l)=>a+l[0],0)/r,t.reduce((a,l)=>a+l[1],0)/r];for(let a of[-1,1])for(let l=0;l<r;l++){let[c,h]=t[l],[u,d]=t[(l+1)%r],g=f=>a*(e-i*Math.max(0,f-.9)),p=[g(h),h,c],x=[g(d),d,u],m=[g(o[1]),o[1],o[0]];a>0?s.tri(m,p,x,n):s.tri(m,x,p,n)}}function Cd(s){let t=new ge,e=s?2.35:2.1,n=.88,i=s?e-.12:e-.35;qh(t,[[-e,.32],[-e,.68],[-e+.12,.8],[-.98,.98],[e-.06,1],[e,.75],[e,.32]],n,vs),qh(t,[[-1,.95],[-.32,1.42],[i-.55,1.46],[i,.98]],n-.03,vs,.24);let r=(o,a,l)=>[l*(n-.02-.24*Math.max(0,a-.9)),a,o];for(let o of[-1,1]){let a=[r(-.86,1.01,o),r(i-.14,1.01,o),r(i-.6,1.38,o),r(-.32,1.38,o)];o>0?t.quad(a[1],a[0],a[3],a[2],Bn):t.quad(...a,Bn),t.box(o*(n-.05),1.18,.32,.06,.4,.06,vs),t.box(o*(n+.06),1.03,-.72,.14,.1,.08,ei)}t.quad([.74,1.01,-.95],[-.74,1.01,-.95],[-.68,1.385,-.4],[.68,1.385,-.4],Bn),t.quad([-.72,1.03,i+0],[.72,1.03,i+0],[.66,1.4,i-.52],[-.66,1.4,i-.52],Bn),t.box(0,.36,-e,1.7,.16,.08,ei).box(0,.36,e,1.7,.16,.08,ei).box(0,.56,-e-.005,.8,.12,.03,ei).box(0,.5,e+.01,.5,.11,.02,vs);for(let o of[-1,1])t.box(o*.66,.66,-e+0,.32,.13,.06,16053486).box(o*.7,.78,e-.02,.24,.16,.06,11541524);return qa(t,n,[-1.32,1.3]),t.build()}function fy(){let s=new ge,t=.98;qh(s,[[-2.8,.4],[-2.8,.95],[-2.2,1.25],[-1.55,2.2],[2.75,2.25],[2.8,.4]],t,vs),s.quad([.86,1.32,-2.17],[-.86,1.32,-2.17],[-.84,2.08,-1.65],[.84,2.08,-1.65],Bn);for(let e of[-1,1])s.box(e*.985,1.68,-1.05,.02,.56,.8,Bn).box(e*1.08,1.45,-1.75,.16,.3,.1,ei).box(e*.75,.86,-2.79,.3,.2,.06,16053486).box(e*.88,1.15,2.8,.14,.5,.04,11541524);return s.box(0,.45,-2.8,1.9,.25,.1,ei).box(0,.45,2.8,1.9,.2,.1,ei),qa(s,t,[-1.85,1.75],.35),s.build()}function dy(){let s=new ge;s.box(0,2.15,.95,2.45,2.5,6.3,15263972).box(0,.85,.6,.9,.2,7,ei).box(0,1.75,-3.35,2.3,2.1,1.7,vs).box(0,2.15,-4.21,2.05,.85,.04,Bn).box(0,.75,-4.2,2.3,.35,.12,ei);for(let t of[-1,1])s.box(t*1.16,2.1,-3.55,.02,.7,.8,Bn).box(t*1.3,2.1,-4.1,.2,.5,.12,ei).box(t*.85,.98,-4.23,.35,.18,.05,16053486).box(t*1,.9,4.12,.3,.16,.05,11541524);return qa(s,1.2,[-3.2,1.9,2.95],.48),s.build()}function py(){let s=new ge,t=1.27;s.box(0,1.75,0,2.54,2.75,11.8,vs).box(0,.45,0,2.5,.2,11.7,ei).box(0,1.95,-5.905,2.3,1.5,.03,Bn).box(0,2.1,5.905,2.1,1.1,.03,Bn).box(0,2.92,-5.91,1.5,.24,.03,14191134);for(let e of[-1,1]){for(let n=0;n<7;n++)s.box(e*1.275,2.1,-4.6+n*1.55,.02,1.05,1.4,Bn);s.box(e*1,.85,-5.91,.35,.2,.04,16053486).box(e*1.1,1,5.91,.2,.4,.04,11541524)}for(let e of[-4.9,.6])s.box(1.28,1.6,e,.025,2.1,1.1,Bn);return qa(s,t,[-3.3,2.7],.48),s.build()}var xr=class{constructor(t,e,n=!0){this.scene=t,this.max=e,this.mat=new Ke({vertexColors:!0,roughness:.35,metalness:.25}),this.m=[Cd(!1),Cd(!0),fy(),dy(),py()].map(o=>{let a=new Tn(o,this.mat,e);return a.count=0,a.frustumCulled=!1,a.castShadow=n,a.receiveShadow=!0,a.setColorAt(0,new kt(1,1,1)),t.add(a),a});let i=new ge;for(let o of[-1,1])i.box(o*.66,.66,0,.3,.14,.02,16774095);let r=new ge;for(let o of[-1,1])r.box(o*.7,.8,0,.24,.14,.02,16720400);this.lm=[i,r].map(o=>{let a=new Tn(o.build(),new De({vertexColors:!0,fog:!1}),e*2);return a.count=0,a.frustumCulled=!1,t.add(a),a}),this.sv=qf(t,e),this._m=new te,this._q=new Oe,this._e=new $e(0,0,0,"YXZ"),this._p=new V,this._1=new V(1,1,1),this._c=new kt}draw(t,e,n,i,r){this.sv.zac(e,n);let o=this.m.map(()=>0),a=new V,l=0;for(let c of t){if(o[c.k]>=this.max)continue;let h=o[c.k]++,u=this.m[c.k];if(this._q.setFromEuler(this._e.set(c.p||0,c.a,0)),this._m.compose(this._p.set(c.x-e,c.y,c.z-n),this._q,this._1),u.setMatrixAt(h,this._m),u.setColorAt(h,this._c.setHex(c.c)),i&&!c.off&&l<this.max*2){let d=io[c.k].l/2+.03,g=-Math.sin(c.a),p=-Math.cos(c.a),x=r?r.x-c.x:1,m=r?r.z-c.z:1;x*x+m*m<14e5&&(this._m.compose(a.set(c.x-e+g*d,c.y,c.z-n+p*d),this._q,this._1),this.sv.auto(this._m,c.x-e,c.y+(c.k>1?.2:0),c.z-n,g,p,d+.05,x,m));for(let[f,v]of[[0,1],[1,-1]])this._m.compose(a.set(c.x-e+g*d*v,c.y+(c.k>1?.2:0),c.z-n+p*d*v),this._q,this._1),this.lm[f].setMatrixAt(l,this._m);l++}}this.sv.hotovo(),this.m.forEach((c,h)=>{c.count=o[h],c.position.set(e,0,n),c.instanceMatrix.needsUpdate=!0,c.instanceColor.needsUpdate=!0}),this.lm.forEach(c=>{c.count=l,c.position.set(e,0,n),c.instanceMatrix.needsUpdate=!0})}clear(){this.sv.zac(0,0),this.sv.hotovo();for(let t of[...this.m,...this.lm])t.count=0}};var my={green:[.36,.47,.3],yellow:[.66,.56,.3],white:[.72,.71,.67],red:[.5,.2,.15],blue:[.3,.4,.55],brown:[.4,.3,.2],grey:[.5,.5,.49],gray:[.5,.5,.49],orange:[.68,.42,.22],pink:[.68,.5,.47],beige:[.66,.6,.48]},Ya=class{constructor(t,e,n){Object.assign(this,{scene:t,net:e,land:n}),this.d=new Map,n.okolie=this,this.fl=new xr(t,60)}reset(){for(let t of this.d.values())t.G&&this.scene.remove(t.G);this.d.clear(),this.fl.clear(),this.land.extra=null,this.land.over=[],this.land.vysadba=[]}near(t,e,n,i){let r=[];for(let o in t){if(this.d.has(o))continue;let a=this.net.stations.find(h=>h.name===o);if(!a||Math.hypot(a.x-e,a.z-n)>i)continue;let l={},c=this.net.gen;this.d.set(o,l),r.push(fetch(t[o]).then(h=>{if(!h.ok)throw new Error(h.status);return h.json()}).then(h=>{c===this.net.gen&&this.d.get(o)===l&&(l.d=h,this.prep(l,h))}).catch(()=>{l.bad=!0}))}return Promise.all(r)}obnov(){for(let t of this.d.values())t.G&&(this.scene.remove(t.G),t.G.traverse(e=>e.geometry&&e.geometry.dispose()),t.G=null,t.vr=0)}xy(t){return[this.net.X(t[0]),this.net.Z(t[1])]}prep(t,e){let n=this.land.extra||(this.land.extra={landuse:[],landcover:[],transportation:[]}),i=(r,o,a)=>{let l=new Float32Array(r.length*2),c=1e9,h=-1e9,u=1e9,d=-1e9;return r.forEach((g,p)=>{l[2*p]=g[0],l[2*p+1]=g[1],c=Math.min(c,g[0]),h=Math.max(h,g[0]),u=Math.min(u,g[1]),d=Math.max(d,g[1])}),{t:o,c:a,s:"",b:"",h:0,r:[l],x0:c,x1:h,z0:u,z1:d}};for(let r of e.travniky||[])n.landcover.push(i(r.map(o=>this.xy(o)),3,"grass"));for(let r of e.parkoviska||[])n.landuse.push(i(r.p.map(o=>this.xy(o)),3,r.povrch==="strk"?"parking_strk":"parking"));for(let r of e.chodniky||[])n.transportation.push(i(r.p.map(o=>this.xy(o)),2,"chodnik"));for(let r of e.vysadba||[]){let[o,a]=this.xy(r.p);this.land.vysadba.push([o,a,r.t,r.s])}for(let r of e.budovy||[]){let[o,a]=this.xy(r.p);this.land.over.push({x:o,z:a,farba:my[r.farba],h:r.poschodia?r.poschodia*3:0})}}build(t){let e=t.d,n=this.net.stations.find(p=>p.name===e.nazov),i=t.G=new Le,r=new ge,o=n.x,a=n.z,l=(p,x)=>this.land.y(p,x,0),c=[],h=p=>{let[x,m]=this.xy(p);return[x,l(x,m),m]};i.position.set(o,0,a),t.cars=[],t.ed=[];let u=(p,x,m,f,v,y)=>{let _=this.land.up&&this.land.up.skr(p,x,f);return _||t.ed.push({d:p,x,y:m-.2,z:f,r:v,h:y}),!_};for(let p of e.parkoviska||[]){let x=p.p.map(S=>this.xy(S)),m=x.length-1,f=0,v=[1,0],y=x[0];for(let S=0;S<m;S++){let b=x[S+1][0]-x[S][0],C=x[S+1][1]-x[S][1],U=Math.hypot(b,C);U>f&&(f=U,v=[b/U,C/U],y=x[S])}let _=[-v[1],v[0]],T=(S,b)=>{let C=!1;for(let U=0;U<m;U++){let[P,R]=x[U],[k,I]=x[U+1];R>b!=I>b&&S<(k-P)*(b-R)/(I-R)+P&&(C=!C)}return C},M=tn(be(Math.round(x[0][0]),Math.round(x[0][1]))),E=0,w=p.auta??55;for(let S of[1,-1])for(let b=3;b<60;b+=E++%2?11:5.6){let C=!1;for(let U=1.6;U<f-1;U+=2.75){let P=y[0]+v[0]*U+_[0]*b*S,R=y[1]+v[1]*U+_[1]*b*S,k=(I,L)=>T(P+v[0]*I+_[0]*L,R+v[1]*I+_[1]*L);if(k(1,2.3)&&k(-1,2.3)&&k(1,-2.3)&&k(-1,-2.3)){if(C=!0,p.povrch!=="strk"&&!p.bezCiar)for(let I of[-1.37,1.37]){let L=[P+v[0]*I,R+v[1]*I],A=[_[0]*2.4,_[1]*2.4],F=[v[0]*.06,v[1]*.06],W=(K,tt)=>{let B=L[0]+A[0]*K+F[0]*tt,Q=L[1]+A[1]*K+F[1]*tt;return[B-o,l(B,Q)+.03,Q-a]},X=[W(-1,-1),W(1,-1),W(1,1),W(-1,1)];r.quad(...X,14211282),r.quad(...X.reverse(),14211282)}if(M()<.62&&t.cars.length<55&&w-- >0){let I=M();t.cars.push({k:I<.5?0:I<.9?1:2,x:P+(M()-.5)*.3,z:R+(M()-.5)*.5,y:l(P,R)+.02,a:Math.atan2(-_[0],-_[1])+(M()<.75?0:Math.PI)+(M()-.5)*.05,c:ys[M()*ys.length|0],off:!0})}}}if(!C&&b>14)break}}for(let p of e.auta||[]){let[x,m,f]=h(p.p),v=p.a*Math.PI/180;t.cars.push({k:p.k||0,x,z:f,y:m+.05,a:Math.atan2(-Math.sin(v),Math.cos(v)),c:p.c,off:!0})}for(let p of[...e.zvodidla||[],...(e.ploty||[]).map(x=>({...x,t:"plot"}))]){let x=p.p.map(y=>this.xy(y)),m=[],f=p.t==="plot"?3:p.t==="beton"?6:4,v=0;for(let y=1;y<x.length;y++){let[_,T]=x[y-1],M=x[y][0]-_,E=x[y][1]-T,w=Math.hypot(M,E);for(;v<w;v+=f){let S=_+M*v/w,b=T+E*v/w;m.push([S-o,l(S,b),b-a])}v-=w}for(let y=0;y<m.length;y++){let _=m[y],T=m[y+1],M=(k,I)=>[k[0],k[1]+I,k[2]];if(p.t==="plot"){if(r.rod(M(_,-.3),M(_,2),.03,8358533,5),T)for(let k of[.15,.6,1.05,1.5,1.95])r.rod(M(_,k),M(T,k),.008,9148049,3);continue}if(p.t!=="beton"&&r.box(_[0],_[1]+.25,_[2],.1,.9,.1,8357513),!T)continue;let E=T[0]-_[0],w=T[2]-_[2],S=Math.hypot(E,w)||1,b=-w/S,C=E/S,U=(k,I,L)=>[k[0]+b*L,k[1]+I,k[2]+C*L],P=p.t==="beton"?[[-.3,-.2],[-.3,.08],[-.14,.34],[-.1,.86],[.1,.86],[.14,.34],[.3,.08],[.3,-.2]]:[[-.09,.44],[-.15,.52],[-.09,.6],[-.15,.68],[-.09,.76],[.09,.76],[.15,.68],[.09,.6],[.15,.52],[.09,.44]],R=p.t==="beton"?12828337:11120820;for(let k=1;k<P.length;k++){let[I,L]=P[k-1],[A,F]=P[k];r.quad(U(_,L,I),U(_,F,A),U(T,F,A),U(T,L,I),R)}}}for(let p of e.zastavky||[]){let[x,m,f]=h(p.p);if(!u("zastavka",x,m,f,1.6,2.9))continue;let v=x-o,y=f-a;r.rod([v,m-.2,y],[v,m+2.7,y],.04,9409944).box(v,m+2.45,y,.5,.5,.04,15254044).box(v,m+1.5,y+.03,.42,.6,.03,15921900),r.box(v+1.9,m+.45,y,1.6,.06,.4,9067052).box(v+1.3,m+.2,y,.08,.5,.36,3817283).box(v+2.5,m+.2,y,.08,.5,.36,3817283)}let d=(e.stlpy||[]).map(p=>{let x=h(p.p);return u("stlp",x[0],x[1],x[2],.6,9.7)&&(r.rod([x[0]-o,x[1]-.5,x[2]-a],[x[0]-o,x[1]+9.5,x[2]-a],.13,9275259,8).box(x[0]-o,x[1]+9.1,x[2]-a,1.7,.1,.1,7040880),p.trafo&&r.box(x[0]-o,x[1]+6.4,x[2]-a,1,1.1,.8,8225670)),x});for(let p of e.vedenia||[]){let x=p.map(m=>this.xy(m));for(let m=1;m<x.length;m++)for(let f of[-.7,0,.7]){let v=x[m-1],y=x[m],_=l(v[0],v[1])+9.2,T=l(y[0],y[1])+9.2;if(Math.hypot(v[0]-o,v[1]-a)>900)continue;let M=null;for(let E=0;E<=8;E++){let w=E/8,S=[v[0]+(y[0]-v[0])*w+f-o,_+(T-_)*w-4*.9*w*(1-w),v[1]+(y[1]-v[1])*w-a];M&&c.push(...M,...S),M=S}}}for(let p of e.kontajnery||[]){let[x,m,f]=h(p);u("kontajner",x,m,f,2.2,1.6)&&[3111482,2843304,14200862].forEach((v,y)=>r.box(x-o+y*1.35,m+.65,f-a,1.15,1.3,1,v).box(x-o+y*1.35,m+1.34,f-a,1.2,.1,1.05,2829872))}for(let p of e.prechody||[]){let[x,m]=this.xy(p),f=this.net.yNear(x,m,6);if(f===null)continue;let v=this.net.around(x,m,6).sort((_,T)=>this.net.constructor.segDist(_,x,m)-this.net.constructor.segDist(T,x,m))[0],y=Math.atan2(v[4]-v[2],v[5]-v[3]);r.box(x-o,f-.09,m-a,1.36,.16,2.2,9407621,y);for(let _ of[-1.2,1.2])r.box(x-o+Math.cos(y)*_,f-.09,m-a-Math.sin(y)*_,.8,.16,2.2,9407621,y)}for(let p of e.budovy||[])if(p.n){let[x,m]=this.xy(p.p),f=null,v=12;for(let M of this.land.ch.values())for(let E of M.hs){let w=Math.hypot((E.x0+E.x1)/2-x,(E.z0+E.z1)/2-m);w<v&&(v=w,f=E)}if(!f)continue;let y=null;for(let M=0;M<f.n;M++){let E=[f.g[2*M],f.g[2*M+1]],w=[f.g[2*M+2],f.g[2*M+3]],S=Math.hypot(w[0]-E[0],w[1]-E[1]);if(S<5)continue;let b=(E[0]+w[0])/2,C=(E[1]+w[1])/2,U=(w[1]-E[1])/S,P=-(w[0]-E[0])/S;(b-(f.x0+f.x1)/2)*U+(C-(f.z0+f.z1)/2)*P<0&&(U=-U,P=-P);let R=this.land.at(b+U*6,C+P*6),k=S*.1+(R&&R[1]+R[2]+R[3]<200?5:0)+(Math.hypot(b-o,C-a)<Math.hypot(x-o,m-a)?1:0);(!y||k>y.sc)&&(y={sc:k,mx:b,mz:C,nx:U,nz:P,l:S})}if(!y)continue;let _=Math.min(y.l*.7,1.4+p.n.length*.17,6),T=new Xt(new un(_,_*.15+.25),pr(p.n,{bg:"#f2efe4",fg:"#22301f",h:Math.round(1024*(_*.15+.25)/_)}));T.position.set(y.mx+y.nx*.14-o,l(y.mx+y.nx,y.mz+y.nz)+2.95,y.mz+y.nz*.14-a),T.rotation.y=Math.atan2(y.nx,y.nz),i.add(T)}let g=new Xt(r.build(),this.land.deckM);if(g.castShadow=g.receiveShadow=!0,i.add(g),c.length){let p=new re;p.setAttribute("position",new St(c,3)),i.add(new qi(p,new Si({color:2763304})))}for(let p of t.cars)t.ed.push({d:"auto",x:p.x,y:p.y,z:p.z,r:1.6,h:1.6});this.scene.add(i),this.fl.draw(t.cars,o,a,!1)}update(t){for(let[e,n]of this.d){if(!n.d)continue;let i=this.net.stations.find(o=>o.name===e),r=Math.hypot(i.x-t.x,i.z-t.z);!n.G&&r<2100&&[[0,0],[150,0],[-150,0],[0,150],[0,-150]].every(([o,a])=>this.land.at(i.x+o,i.z+a))?this.build(n):n.G&&(n.G.visible=r<2300)}}};var Yh={motorway:[31,2.6,2.6],trunk:[25,2.2,2],primary:[21,1.8,1.7],secondary:[19,1.7,1.2],tertiary:[15,1.6,.9],minor:[10.5,1.4,.32],service:[6,1,.1]},so=1e3,gy=[0,900,1800],Za=class{constructor(t,e,n,i,r){Object.assign(this,{scene:t,net:e,world:n,land:i,snd:r}),this.fl=new xr(t,230),this.max=90,this.reset();let o=new ge;for(let l=0;l<8;l++)o.box(-.3-l*.55-.27,0,0,.55,.11,.05,l%2?16052972:12854813);o.box(.35,0,0,.6,.22,.12,3027509),this.armG=o.build();let a=new ge;a.box(0,.45,0,.36,1.5,.36,12172477).box(0,1.24,0,.44,.08,.44,5593435),this.postG=a.build(),this.lampG=new Qs(.11,16),this.red=new De({color:16720914,fog:!1}),this.off=new De({color:2755850})}reset(){this.cars=[],this.lines=[],this.keys="";for(let t of this.groups||[])this.scene.remove(t.G);this.groups=[],this.gn=-1,this.t=0,this.fl&&this.fl.clear()}roads(t){this.C=this.spots(t);let e=this.land.t,n=[...e.v.values()].filter(l=>l.z===14&&l.ok===1),i=n.map(l=>l.x+"/"+l.y).sort().join()+"|"+this.world.crossings.length;if(i===this.keys&&Math.hypot(t.x-this.lx,t.z-this.lz)<250)return;this.keys=i,this.lx=t.x,this.lz=t.z;let r=new Map(this.lines.map(l=>[l.g,l])),o=[];for(let l of n)for(let c of l.data.transportation||[])if(!(c.t!==2||!Yh[c.c]||c.b==="tunnel"||!this.C.some(h=>!(c.x1<h[0]-so||c.x0>h[0]+so||c.z1<h[1]-so||c.z0>h[1]+so))))for(let h of c.r){let u=r.get(h);if(!u){let d=h.length/2,g=[0];for(let p=1;p<d;p++)g.push(g[p-1]+Math.hypot(h[2*p]-h[2*p-2],h[2*p+1]-h[2*p-1]));if(g[d-1]<12)continue;u={g:h,n:d,s:g,len:g[d-1],c:c.c,k:Yh[c.c],f:c,id:o.length}}u.x=[],o.push(u)}this.lines=o;for(let l of this.cars)o.includes(l.l)||(l.dead=!0);for(let l of this.groups)for(let c of o){let h=9,u=0;for(let d=1;d<c.n;d++){let g=c.g[2*d-2],p=c.g[2*d-1],x=c.g[2*d]-g,m=c.g[2*d+1]-p,f=Math.max(0,Math.min(1,((l.x-g)*x+(l.z-p)*m)/(x*x+m*m||1e-9))),v=Math.hypot(g+x*f-l.x,p+m*f-l.z);v<h&&(h=v,u=c.s[d-1]+(c.s[d]-c.s[d-1])*f)}h<7&&c.x.push({G:l,s:u})}this.W=[];let a=0;for(let l of o){let c=1e9;for(let h of this.way||[]){if(h[2]>2700)break;for(let u=0;u<l.n;u+=Math.max(1,l.n>>3))c=Math.min(c,Math.hypot(l.g[2*u]-h[0],l.g[2*u+1]-h[1]))}a+=l.len*l.k[2]*(c<350?2.6:1),this.W.push(a)}this.want=Math.min(this.max,Math.round(a/260))}spots(t){let e=[[t.x,t.z]];for(let n of gy)if(n){let i=(this.way||[]).find(r=>r[2]===n);i&&e.push(i)}return e}inside(t,e,n=1){return this.C.some(i=>Math.hypot(t-i[0],e-i[1])<so*n)}pt(t,e,n={}){let i=1;for(;i<t.n-1&&t.s[i]<e;)i++;let r=t.s[i]-t.s[i-1]||1e-9,o=(e-t.s[i-1])/r,a=t.g[2*i-2],l=t.g[2*i-1];return n.tx=(t.g[2*i]-a)/r,n.tz=(t.g[2*i+1]-l)/r,n.x=a+n.tx*r*o,n.z=l+n.tz*r*o,n}spawn(t,e,n,i,r){e.f.o&&(i=e.f.o);let o=Math.random(),a=e.k[0]>14?o<.42?0:o<.78?1:o<.88?2:o<.97?3:4:o<.5?0:o<.9?1:2,l={l:e,s:n,d:i,k:a,v:r??e.k[0]*.8,f:.85+Math.random()*.3,c:a===3?ys[Math.random()*6|0]:a===4?[15330028,2056090,12728860][Math.random()*3|0]:ys[Math.random()*ys.length|0],a:null,lp:e.f.o&&Yh[e.c][1]>2&&Math.random()<.3?-1:1};return this.cars.push(l),l}fill(t,e){for(let n=0;n<24&&this.cars.length<this.want;n++){let i=Math.random()*this.W[this.W.length-1],r=this.lines[this.W.findIndex(h=>h>=i)];if(!r)return;let o=Math.random()*r.len,a=r.f.o||(Math.random()<.5?1:-1),l=this.pt(r,o),c=Math.hypot(l.x-t.x,l.z-t.z);!this.inside(l.x,l.z)||!e&&c<750||this.cars.some(h=>h.l===r&&h.d===a&&Math.abs(h.s-o)<16)||r.x.some(h=>Math.abs(h.s-o)<18)||this.spawn(t,r,o,a)}}crossings(){if(this.gn===this.world.crossings.length)return;this.gn=this.world.crossings.length;for(let n of this.groups)this.scene.remove(n.G);this.groups=[];let t=this.world.crossings.filter(n=>!n.track),e=new Set;for(let n of t){if(e.has(n))continue;let i=[n];e.add(n);for(let h=0;h<i.length;h++)for(let u of t)!e.has(u)&&Math.hypot(u.x-i[h].x,u.z-i[h].z)<14&&(e.add(u),i.push(u));let r=n.u,o=i.reduce((h,u)=>h+u.x,0)/i.length,a=i.reduce((h,u)=>h+u.z,0)/i.length,l=i.reduce((h,u)=>h+u.y,0)/i.length,c=i.map(h=>(h.x-o)*r[0]+(h.z-a)*r[1]);this.groups.push({m:i,u:r,x:o,z:a,y:l,a:Math.min(...c),b:Math.max(...c),w:n.w,bar:i.some(h=>h.bar),k:0,closed:!1,sk:Math.max(.45,Math.min(...i.map(h=>{let u=this.net.at(h.e,h.s);return Math.abs(-u.tx*r[1]+u.tz*r[0])})))})}this.keys=""}gear(t){let e=t.G=new Le;e.position.set(t.x,t.y,t.z),t.arms=[],t.lamps=[];let n=[-t.u[1],t.u[0]],i=this.world.m.stat;for(let r of[-1,1]){let o=(r<0?t.a:t.b)+r*5.4/t.sk,a=t.w/2+.75,l=t.u[0]*o+n[0]*a*-r,c=t.u[1]*o+n[1]*a*-r,h=Math.atan2(t.u[0]*r,t.u[1]*r);if(this.net.near(t.x+l,t.z+c,4)<2.4)continue;if(t.bar){let d=new Xt(this.postG,i);d.position.set(l,-.35,c),d.rotation.y=h,d.castShadow=!0;let g=new Xt(this.armG,i),p=new Le;p.position.set(l+t.u[0]*r*.24,.78,c+t.u[1]*r*.24),p.rotation.y=h+Math.PI,g.castShadow=!0,p.add(g),p.scale.setScalar(1),g.scale.x=Math.min(1.35,(t.w/2+.5)/4.4+.25),t.arms.push([g,1]),e.add(d,p)}for(let d of[-.16,.16]){let g=new Xt(this.lampG,this.off);g.position.set(l+t.u[0]*r*.26+n[0]*d+(t.bar?n[0]*-r*.7:0),2.05,c+t.u[1]*r*.26+n[1]*d+(t.bar?n[1]*-r*.7:0)),g.rotation.y=h,t.lamps.push(g),e.add(g)}let u=new ge;u.rod([l+(t.bar?n[0]*-r*.7:0),-.7,c+(t.bar?n[1]*-r*.7:0)],[l+(t.bar?n[0]*-r*.7:0),2.4,c+(t.bar?n[1]*-r*.7:0)],.05,14211282).box(l+t.u[0]*r*.2+(t.bar?n[0]*-r*.7:0),2.05,c+t.u[1]*r*.2+(t.bar?n[1]*-r*.7:0),.68,.4,.08,1513755,h),e.add(new Xt(u.build(),i))}this.scene.add(e)}guard(t,e,n){let i=new Map;for(let c of t.path){if(c.d0>1600)break;i.set(c.e,c)}let r=new Set([t.front.e,t.rear.e]),o=Math.abs(t.v),a=!1,l=t.ext&&t.ext.length?t.veh.concat(...t.ext.map(c=>c.veh)):t.veh;for(let c of this.groups){let h=Math.hypot(c.x-e.x,c.z-e.z);if(h>2200){c.G&&(this.scene.remove(c.G),c.G=null),c.closed=!1,c.k=0;continue}c.G||this.gear(c);let u=1e9,d=!1;for(let v of c.m){let y=i.get(v.e);if(y){let _=y.d0+(v.s-y.from)*y.sign;_>-2&&(u=Math.min(u,_))}}for(let v of t.ext||[])for(let y of c.m){let _=v.path.get(y.e);if(_&&v.v>.6){let T=_.d0+(y.s-_.from)*_.sign;T>-2&&T<Math.max(120,v.v*34)&&(d=!0)}}let p=l.some(v=>Math.hypot(v[0]-c.x,v[1]-c.z)<v[2]+(c.b-c.a))||d||u<1e8&&(o>.6?u<Math.max(120,o*34):u<(c.closed?260:45));p&&!c.closed?(c.closed=!0,(c.bar||o>.6)&&this.queue(c,e)):!p&&c.closed&&(c.closed=!1),c.k+=Math.max(-n/5,Math.min(n/7,(c.closed?1:0)-c.k));let x=c.k*c.k*(3-2*c.k);for(let[v]of c.arms)v.rotation.z=-(1-x)*1.45;let m=c.closed||c.k>.05,f=Math.floor(this.t*1.9)%2;c.lamps.forEach((v,y)=>{v.material=m&&y%2===f?this.red:this.off}),m&&h<60&&(a=Math.max(a||0,(1-h/60)**1.5))}a&&(this.bt=(this.bt||0)+n)>.52&&(this.bt=0,this.snd.bell(a*.5))}queue(t,e){if(!(Math.hypot(t.x-e.x,t.z-e.z)<200)){for(let n of this.lines)for(let i of n.x)if(i.G===t)for(let r of n.f.o?[n.f.o]:[1,-1]){let o=n.k[2]>.5?1+(Math.random()*4|0):Math.random()<.5?1:0;for(let a=0;a<o&&this.cars.length<220;a++){let l=(r>0?-t.a:t.b)+7.4/t.sk+2.2+a*7.4,c=i.s-r*(Math.abs(l)+0);c>2&&c<n.len-2&&!this.cars.some(h=>h.l===n&&h.d===r&&Math.abs(h.s-c)<6.6)&&this.spawn(e,n,c,r,0)}}}}hop(t){let e=t.l,n=this.pt(e,t.d>0?e.len:0),i=n.tx*t.d,r=n.tz*t.d,o=null;for(let a of this.lines){if(a===e&&e.len<60)continue;let l=a.f;if(!(n.x<l.x0-6||n.x>l.x1+6||n.z<l.z0-6||n.z>l.z1+6))for(let c=1;c<a.n;c++){let h=a.g[2*c-2],u=a.g[2*c-1],d=a.g[2*c]-h,g=a.g[2*c+1]-u,p=Math.hypot(d,g)||1e-9,x=Math.max(0,Math.min(1,((n.x-h)*d+(n.z-u)*g)/(p*p))),m=Math.hypot(h+d*x-n.x,u+g*x-n.z);if(m>5)continue;let f=a.s[c-1]+p*x;for(let v of[1,-1]){if(a.f.o&&a.f.o!==v||a===e&&Math.abs(f-(t.d>0?e.len:0))<8||(v>0?f>a.len-6:f<6))continue;let y=(d/p*i+g/p*r)*v;if(y<-.5)continue;let _=y+Math.random()*.9+a.k[2]*.15-m*.1;(!o||_>o.sc)&&(o={sc:_,q:a,s:f,d:v})}}}return o?(t.l=o.q,t.s=o.s,t.d=o.d,t.turn=1,!0):!1}ground(t,e){let n=t.l.f,i;if(n.b==="bridge"&&(i=this.land.mosty.vyska(n,e.x,e.z)),i=i??this.land.y(e.x,e.z,null),i===null)return null;for(let r of t.l.x){let o=t.s-r.s;if(Math.abs(o)>26)continue;let a=-1e9;for(let l of r.G.m){let c=Math.abs((e.x-l.x)*r.G.u[0]+(e.z-l.z)*r.G.u[1]),h=l.sk||1,u=1.9/h,d=7.5/h;c<d&&(a=Math.max(a,l.y-(c<u?.012:.012+(c-u)/(d-u)*.6)))}a>i&&(i=a)}return i+.02}update(t,e,n,i){if(this.t+=n,this.crossings(),this.roads(t),this.guard(e,t,n),!this.lines.length){this.fl.clear();return}this.fill(t,!this.cars.length);let r=new Map;for(let c of this.cars){let h=c.l.id*2+(c.d>0?1:0);r.has(h)||r.set(h,[]),r.get(h).push(c)}let o={},a={};for(let c of r.values())c.sort((h,u)=>(u.s-h.s)*h.d);for(let c of r.values())for(let h=0;h<c.length;h++){let u=c[h],d=u.l,g=1e9,p=0;if(h){let v=c[h-1];g=(v.s-u.s)*u.d-(io[v.k].l+io[u.k].l)/2,p=v.v}for(let v of d.x)if(v.G.closed){let y=u.d*1>0?-v.G.a:v.G.b,_=(v.s-u.s)*u.d-Math.abs(y)-6.9/v.G.sk-io[u.k].l/2;_>-3&&_<g&&(g=Math.max(0,_),p=0)}let x=d.k[0]*u.f*(u.turn>0?.45:1),m=2+u.v*1.2+u.v*(u.v-p)/4.5,f=1.7*(1-(u.v/x)**4-(g<200?(Math.max(2,m)/Math.max(.3,g))**2:0));u.v=Math.max(0,u.v+Math.max(-7,f)*n),u.turn>0&&(u.turn-=n*.6),u.s+=u.v*u.d*n,(u.s>d.len||u.s<0)&&(this.hop(u)||(u.dead=!0))}let l=[];for(let c of this.cars){if(c.dead)continue;if(this.pt(c.l,Math.max(0,Math.min(c.l.len,c.s)),o),!this.inside(o.x,o.z,1.15)){c.dead=!0;continue}let h=c.l.f.o&&c.l.k[1]<2?0:c.l.k[1]*(c.l.f.o?c.lp:1),u=o.tx*c.d,d=o.tz*c.d,g=o.x-d*h,p=o.z+u*h,x=Math.atan2(-u,-d),m=this.ground(c,o);if(m===null)continue;c.a===null&&(c.a=x,c.x=g,c.z=p,c.y=m);let f=x-c.a;for(;f>Math.PI;)f-=6.283185;for(;f<-Math.PI;)f+=6.283185;let v=1-Math.exp(-n*(2+c.v*.5));c.a+=f*v;let y=Math.hypot(g-c.x,p-c.z)>14?1:1-Math.exp(-n*7);c.x+=(g-c.x)*y+u*c.v*n*(1-y),c.z+=(p-c.z)*y+d*c.v*n*(1-y);let _=m-c.y;c.p=(c.p||0)*.9+.1*(c.v>1&&n>0?Math.max(-.15,Math.min(.15,Math.atan2(_*y,c.v*n||1))):0),c.y+=_*y,l.push(c)}this.cars=this.cars.filter(c=>!c.dead),this.fl.draw(l,Math.round(t.x/200)*200,Math.round(t.z/200)*200,i>.4,t)}};var Zh=1.25;var Pd=11736347,$a=15787724;var nM=[.75,.5].map(s=>new Ke({vertexColors:!0,roughness:s,metalness:.25}));var Id=650,xy=1.3,Ld=1.41,$h=11.2,vy=[15251606,14460547,15779494,13209450,14921868,11039053],yy=[2759700,4861984,7031340,11569744,1446415,10131088,8010268],_y=[3099243,9187119,4153157,13222836,4472892,12024372,6965874,2783878,14276303,8007498,5529706,12886586],My=[2371658,2829102,4997688,3820131,7038038],Ja=s=>{let t=new kt(s);return[t.r,t.g,t.b]},Dd=vy.map(Ja),zd=yy.map(Ja),Ud=_y.map(Ja),kd=My.map(Ja);function by(){let s=[],t=[],e=[],n=new V,i=new V,r=(u,d,g,p)=>{u=u.index?u.toNonIndexed():u;let x=new se().getNormalMatrix(d),m=u.attributes.position,f=u.attributes.normal;for(let v=0;v<m.count;v++)n.fromBufferAttribute(m,v).applyMatrix4(d),i.fromBufferAttribute(f,v).applyMatrix3(x).normalize(),s.push(n.x,n.y,n.z),t.push(i.x,i.y,i.z),e.push(g,p)},o=()=>new te,a=(u,d,g,p,x,m,f,v,y=8,_=6)=>r(new tr(1,y,_),o().makeScale(p,x,m).setPosition(u,d,g),f,v),l=(u,d,g,p,x,m,f=7)=>{let v=new V(...u),y=new V(...d),_=y.clone().sub(v),T=_.length();r(new On(p,g,T,f,1,!0),o().compose(v.add(y).multiplyScalar(.5),new Oe().setFromUnitVectors(new V(0,1,0),_.normalize()),new V(1,1,1)),x,m)},c=(u,d,g,p,x,m,f,v)=>r(new xn(p,x,m),o().setPosition(u,d,g),f,v);a(0,.93,0,.165,.13,.12,2,0),l([0,.9,0],[0,1.4,0],.155,.17,1,0,10),a(0,1.4,0,.205,.095,.11,1,0),l([0,1.42,0],[0,1.56,0],.052,.048,0,0,6),a(0,1.65,-.005,.08,.108,.095,0,0,10,8),a(0,1.64,-.1,.014,.02,.016,0,0,4,3),a(0,1.69,.018,.088,.088,.096,3,0),a(0,1.585,.055,.085,.14,.055,3,5);for(let u of[-1,1]){let d=u<0?1:2,g=u<0?3:4;l([u*.09,.9,0],[u*.09,.46,0],.09,.064,2,d),l([u*.09,.47,0],[u*.09,.06,.01],.064,.048,2,d),a(u*.09,.045,-.04,.048,.045,.13,4,d,6,4),a(u*.21,1.41,0,.066,.066,.066,1,g,6,4),l([u*.215,1.41,0],[u*.24,1.14,.01],.057,.047,1,g,6),l([u*.24,1.15,.01],[u*.235,.9,-.05],.047,.035,1,g,6),a(u*.235,.86,-.06,.035,.05,.037,0,g,5,4)}c(.36,.42,.16,.22,.56,.36,5,6),c(.36,.86,.3,.16,.34,.02,4,6),c(0,1.2,.2,.28,.42,.17,5,7);let h=new Ei;return h.setAttribute("position",new St(s,3)),h.setAttribute("normal",new St(t,3)),h.setAttribute("ia",new St(e,2)),h}var Nd="attribute vec2 ia; attribute vec4 im; attribute vec4 iw; attribute vec3 c1,c2,c3,c0; varying vec3 vPo; vec3 kyv(vec3 p,float y,float a){ p.y-=y; float c=cos(a),s=sin(a); p=vec3(p.x,p.y*c-p.z*s,p.y*s+p.z*c); p.y+=y; return p; } vec3 otoc(vec3 p){ float c=cos(im.w),s=sin(im.w); return vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c); }",Fd="vec3 q=position; { float a=sin(iw.x)*0.52*iw.y, k=ia.y; if(k==1.0) q=kyv(q,0.88,a); else if(k==2.0) q=kyv(q,0.88,-a); else if(k==3.0) q=kyv(q,1.41,-a*0.85); else if(k==4.0) q=kyv(q,1.41,mod(iw.z,4.0)>=2.0?-0.35:a*0.85); if(k==5.0&&mod(iw.z,2.0)<1.0) q=vec3(0.0,1.6,0.0); if(k==6.0&&mod(iw.z,4.0)<2.0) q=vec3(0.0,0.9,0.0); if(k==7.0&&iw.z<4.0) q=vec3(0.0,1.2,0.0); q.y+=abs(sin(iw.x))*0.025*iw.y; q*=iw.w; } vec3 transformed=otoc(q)+im.xyz;";function Sy(){let s=new Ce;s.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
`+Nd).replace("#include <beginnormal_vertex>","vec3 objectNormal=otoc(normal);").replace("#include <begin_vertex>",Fd+" vPo=ia.x<0.5?c0:ia.x<1.5?c1:ia.x<2.5?c2:ia.x<3.5?c3:ia.x<4.5?vec3(0.02):c2*0.5+vec3(0.02,0.015,0.012);"),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vPo;`).replace("#include <color_fragment>","diffuseColor.rgb=vPo;")};let t=new Br({depthPacking:xh});return t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
`+Nd).replace("#include <begin_vertex>",Fd+" vPo=vec3(0.0);")},[s,t]}function Ey(){let s=[],t=[],e=[],n=(r,o,a,l,c,h,u)=>{let d=new xn(l,c,h).toNonIndexed(),g=new kt(u);for(let p=0;p<d.attributes.position.count;p++)s.push(d.attributes.position.getX(p)+r,d.attributes.position.getY(p)+o,d.attributes.position.getZ(p)+a),t.push(d.attributes.normal.getX(p),d.attributes.normal.getY(p),d.attributes.normal.getZ(p)),e.push(g.r,g.g,g.b)};n(.012,1.02,0,.024,2.02,.8,2760985),n(.02,1.96,0,.03,.05,.5,16771512),n(.39,.5,.43,.76,.96,.04,Pd),n(.39,1,.43,.76,.06,.045,$a),n(.39,1.92,.43,.76,.16,.04,$a);for(let r of[.06,.72])n(r,1.44,.43,.1,.84,.04,$a);n(.39,1.44,.43,.56,.82,.015,2503739);let i=new re;return i.setAttribute("position",new St(s,3)),i.setAttribute("normal",new St(t,3)),i.setAttribute("color",new St(e,3)),i}var ja=class{constructor(t,e,n,i=180){Object.assign(this,{scene:t,world:e,net:n,max:i,L:[],st:new Map,vl:new Map,t:0,tS:0});let r=this.g=by(),[o,a]=Sy();this.A={},this.N=220;for(let[h,u]of[["im",4],["iw",4],["c0",3],["c1",3],["c2",3],["c3",3]]){let d=this.A[h]=new vn(new Float32Array(this.N*u),u);d.setUsage(If),r.setAttribute(h,d)}r.instanceCount=0;let l=this.o=new Xt(r,o);l.customDepthMaterial=a,l.frustumCulled=!1,l.castShadow=!0,l.receiveShadow=!0,t.add(l);let c=this.dv=new Tn(Ey(),new Ce({vertexColors:!0}),160);c.count=0,c.frustumCulled=!1,c.castShadow=!0,t.add(c),this.gen=-1}reset(){this.L=[],this.st.clear(),this.vl.clear(),this.g.instanceCount=0,this.dv.count=0}zap(t){this.on=t,this.o.visible=this.dv.visible=t,t||this.reset()}os(t){if(t.os)return t.os;let e=0,n=t.rows.map((i,r)=>{let o=(i[0]+i[2])/2,a=(i[1]+i[3])/2,l=Math.hypot(i[2]-i[0],i[3]-i[1])||1;if(r){let c=t.rows[r-1];e+=Math.hypot(o-(c[0]+c[2])/2,a-(c[1]+c[3])/2)}return{x:o,z:a,y:i[4]+.38,W:l,ax:(i[2]-i[0])/l,az:(i[3]-i[1])/l,s:e}});return t.os={O:n,L:e,W:n.reduce((i,r)=>i+r.W,0)/n.length}}miesto(t,e,n,i={}){let{O:r}=this.os(t),o=1;for(;o<r.length-1&&r[o].s<e;)o++;let a=r[o-1],l=r[o],c=(e-a.s)/(l.s-a.s||1),h=u=>a[u]+(l[u]-a[u])*c;return i.x=h("x")+h("ax")*n,i.z=h("z")+h("az")*n,i.y=h("y"),i}naPerone(t,e,n,i=.6){let{O:r}=this.os(t),o=null,a=1e9;for(let l=1;l<r.length;l++){let c=r[l-1],h=r[l],u=h.x-c.x,d=h.z-c.z,g=u*u+d*d||1,p=((e-c.x)*u+(n-c.z)*d)/g;if(p<-.05||p>1.05)continue;let x=c.x+u*p,m=c.z+d*p,f=Math.hypot(x-e,m-n);if(f<a){a=f;let v=c.W+(h.W-c.W)*p;f<v/2+i?o=[c.s+(h.s-c.s)*p,(e-x)*c.ax+(n-m)*c.az,v]:o=null}}return o}novy(t,e,n,i){let r=Math.random,o={p:t,u:e,o:n,stav:i,x:0,y:0,z:0,a:r()*6.28,v:0,f:r()*6,fl:(r()<.5?1:0)+(r()<.22?2:0)+(r()<.3?4:0),m:.93+r()*.13,r:xy*(.85+r()*.35),t:r()*9,k:0,c0:Dd[r()*Dd.length|0],c1:Ud[r()*Ud.length|0],c2:kd[r()*kd.length|0],c3:zd[r()*zd.length|0]};return this.L.push(o),this.miesto(t,e,n,o),o}cakaj(t){let{L:e,W:n}=this.os(t),i=Math.max(.15,n/2-.85),r=Math.random,o=(.45+r()*.55)*i*(r()<.5?-1:1),a=e*(.5+(r()+r()-1)*.42);return[Math.max(1.5,Math.min(e-1.5,a)),o]}stanice(t,e){let n=new Map;for(let o of this.world.platforms){let a=o.rows[o.rows.length>>1];o.rows.length<2||Math.hypot(a[0]-t.x,a[1]-t.z)>Id||this.os(o).W<1.2||this.os(o).L<12||(n.has(o.st)||n.set(o.st,[]),n.get(o.st).push(o))}let i=new Set([...n.values()].flat());this.L=this.L.filter(o=>i.has(o.p));let r=e<4.5||e>23?.2:e<6||e>20.5?.5:e>6.4&&e<8.5||e>14&&e<17.5?1.25:.85;for(let[o,a]of n){let l=this.net.stations[o],c=be(Math.round(l.lon/1e3),Math.round(l.lat/1e3)),h=Math.min(this.max*.55,Math.round((l.halt?6+c%9:10+a.length*6+c%14)*r)),u=!this.st.has(o),d=this.L.filter(g=>g.p.st===o&&(g.stav==="stoji"||g.stav==="prichod")).length;this.st.set(o,1);for(let g=d;g<(u?h:Math.min(h,d+2))&&this.L.length<this.max;g++){let p=a[Math.random()*a.length|0],[x,m]=this.cakaj(p);if(u)this.novy(p,x,m,"stoji");else{let f=this.os(p).L,v=this.novy(p,x<f/2?.3:f-.3,m*.6,"prichod");v.cu=x,v.co=m}}}for(let o of this.st.keys())n.has(o)||this.st.delete(o)}kBudove(t,e,n){let i=this.net.stations[t],r=this.world.buildings.filter(o=>o.st===t).sort((o,a)=>a.r-o.r)[0];return r?Math.hypot(r.c[0]-e,r.c[1]-n):Math.hypot(i.x-e,i.z-n)}dvere(t){let e=[],n=new V;for(let i of t.voz)if(!i.t.m.nakl){i.G.updateMatrixWorld(!0);for(let r of[-1,1])for(let o of[-1,1]){n.set(r*(Ld+.75),0,o*$h).applyMatrix4(i.G.matrixWorld);for(let a of this.world.platforms){let l=a.rows[a.rows.length>>1];if(Math.abs(l[0]-n.x)+Math.abs(l[1]-n.z)>this.os(a).L+60)continue;let c=this.naPerone(a,n.x,n.z,.9);if(!c||Math.abs(this.miesto(a,c[0],0).y-i.G.position.y)>1.2)continue;let h=Math.sign(c[1])||1,u=Math.max(0,c[2]/2-.45);e.push({w:i,s:r,e:o,p:a,u:c[0],o:Math.abs(c[1])>u?h*u:c[1],sg:h,rad:[],volne:0,von:0,tv:0,vsetci:0});break}}}return e}prah(t,e,n){let i=this._v||(this._v=new V),r=this.miesto(t.p,t.u,t.o,this._q||(this._q={}));i.set(t.s*.85,Zh,t.e*$h).applyMatrix4(t.w.G.matrixWorld),n.x=r.x+(i.x-r.x)*e,n.z=r.z+(i.z-r.z)*e,n.y=r.y+(i.y-r.y)*Math.min(1,Math.max(0,e*1.5-.15))}vlaky(t,e,n){let i=new Set;for(let{id:r,v:o,V:a}of t){if(!a.voz.length||!a.osob&&a.osob!==void 0&&!a.voz.some(g=>!g.t.m.nakl))continue;let l=a.voz[a.voz.length>>1].G.position;if(Math.hypot(l.x-e.x,l.z-e.z)>Id+200)continue;if(o===void 0){let g=a.lp;o=g&&n>0?Math.hypot(l.x-g[0],l.z-g[1])/n:9,a.lp=[l.x,l.z],a.lv=o=(a.lv??o)*.85+o*.15}i.add(r);let c=this.vl.get(r);if(!(Math.abs(o)<.12)){c&&this.odchod(r,c);continue}if(c||this.vl.set(r,c={t:this.t,V:a,D:null}),c.D||this.t-c.t<1.2||(c.D=this.dvere(a),!c.D.length))continue;{let g=m=>{let f=new Set(c.D.filter(v=>v.s===m).map(v=>v.p));return f.size?this.L.filter(v=>f.has(v.p)).length+[...f].reduce((v,y)=>Math.max(v,this.os(y).W),0):-1},p=m=>{let f=c.D.find(y=>y.s===m);if(!f)return-1e6;let v=this.miesto(f.p,f.u,f.o,{});return g(m)-this.kBudove(f.p.st,v.x,v.z)*25},x=p(1)>=p(-1)?1:-1;c.D=c.D.filter(m=>m.s===x)}let u=new Set(c.D.map(g=>g.p)),d=this.net.stations[c.D[0].p.st].halt;for(let g of c.D)g.von=Math.random()<(d?.3:.6)?1+(Math.random()*(d?2:3.6)|0):0;for(let g of this.L)if(u.has(g.p)&&(g.stav==="stoji"||g.stav==="prichod")&&Math.random()<.88){let p=null,x=1e9;for(let m of c.D)if(m.p===g.p){let f=Math.abs(m.u-g.u)+m.rad.length*5;f<x&&(x=f,p=m)}p&&x<160&&(g.stav="kdveram",g.d=p,g.c=Math.random()*2.5,p.rad.push(g))}}for(let[r,o]of this.vl)i.has(r)||this.odchod(r,o)}hotovo(t){let e=this.vl.get(t);return!!e&&!!e.D&&!e.D.some(n=>n.von||n.rad.some(i=>Math.abs(i.u-n.u)<40))&&!this.L.some(n=>n.d&&e.D.includes(n.d)&&(n.stav==="dnu"||n.stav==="vystup"))}zatvor(t){let e=this.vl.get(t);e&&(this.odchod(t,e),e.D=[],this.vl.set(t,e))}odchod(t,e){this.vl.delete(t);for(let n of e.D||[])for(let i of n.rad)(i.stav==="kdveram"||i.stav==="rad")&&(i.stav="prichod",i.d=null,[i.cu,i.co]=this.cakaj(i.p));for(let n of this.L)(n.stav==="dnu"||n.stav==="vystup")&&(e.D||[]).includes(n.d)&&(n.k>.35?n.rip=1:(n.stav="prichod",n.d=null,[n.cu,n.co]=this.cakaj(n.p)))}chod(t,e,n,i){let r=e-t.u,o=this.os(t.p).W,a=Math.max(.1,o/2-.75),l=Math.abs(r)>2.2&&o>2.2?(n||t.o||1)>0?a:-a:n,c=l-t.o,h=Math.hypot(r,c);if(Math.abs(r)<.12&&Math.abs(n-t.o)<.12)return t.v=0,!0;let u=Math.min(t.r*i,h),d=h>.001?1/h:0,g=r*d,p=c*d;Math.abs(r)>2.2&&(p=Math.max(-.5,Math.min(.5,c)),g=Math.sign(r)*Math.sqrt(1-p*p));let x=t.x,m=t.z;return t.u+=g*u,t.o+=p*u,this.miesto(t.p,t.u,t.o,t),u>1e-5&&this.natoc(t,Math.atan2(-(t.x-x),-(t.z-m)),i*7),t.v=t.r,!1}natoc(t,e,n){let i=e-t.a;for(;i>Math.PI;)i-=6.283185;for(;i<-Math.PI;)i+=6.283185;t.a+=i*Math.min(1,n)}update(t,e,n,i=12){if(this.on!==!1){n=Math.min(n,.1),this.t+=n,this.gen!==this.net.gen&&(this.gen=this.net.gen,this.reset()),(this.tS-=n)<=0&&(this.tS=4,this.stanice(t,i)),this.vlaky(e||[],t,n);for(let r of this.vl.values())for(let o of r.D||[])if(r.L||(o.tv+=n),o.von&&this.t>o.volne&&this.L.length<this.N-5){o.von--,o.volne=this.t+1.3+Math.random()*.8;let a=this.novy(o.p,o.u,o.o,"vystup");a.d=o,a.k=1,this.prah(o,1,a)}for(let r of this.L){let o=r.x,a=r.z;if(r.v=0,r.stav==="stoji"){if((r.t-=n)<0)if(r.t=4+Math.random()*14,Math.random()<.3){let l=this.os(r.p).L;r.stav="prichod",r.cu=Math.max(1.5,Math.min(l-1.5,r.u+(Math.random()-.5)*12)),r.co=r.o}else r.ca=r.a+(Math.random()-.5)*2.4;r.ca!==void 0&&this.natoc(r,r.ca,n*2)}else if(r.stav==="prichod")this.chod(r,r.cu,r.co,n)&&(r.stav="stoji",r.t=3+Math.random()*10);else if(r.stav==="kdveram"||r.stav==="rad")if(r.c>0)r.c-=n;else{let l=r.d,c=l.rad.indexOf(r),h=.55+c*.62,u=(c%2?1:-1)*(c?.55:l.von?.8:0),d=this.os(r.p).W/2-.3,g=l.o-l.sg*h;this.chod(r,l.u+u,Math.max(-d,Math.min(d,g)),n)&&(r.stav="rad",this.prah(l,1,this._w||(this._w={})),this.natoc(r,Math.atan2(-(this._w.x-r.x),-(this._w.z-r.z)),n*5),c===0&&!l.von&&this.t>l.volne&&(r.stav="dnu",r.k=0,l.rad.shift(),l.volne=this.t+1.5,r.sx=r.x,r.sz=r.z))}else if(r.stav==="dnu"||r.stav==="vystup"){let l=r.stav==="dnu"?1:-1;if(r.k+=l*n*.62,r.rip&&(r.k=2),this.prah(r.d,Math.max(0,Math.min(1,r.k)),r),l>0&&r.k<.3){let c=1-r.k/.3;r.x+=(r.sx-r.x)*c,r.z+=(r.sz-r.z)*c}if(Math.hypot(r.x-o,r.z-a)>1e-4&&this.natoc(r,Math.atan2(-(r.x-o),-(r.z-a)),n*9),r.v=1,r.k>=1&&l>0&&(r.koniec=1),r.k<=0&&l<0){let{L:c}=this.os(r.p),h=this.net.stations[r.p.st],u=this.miesto(r.p,0,0,{}),d=this.miesto(r.p,c,0,{});r.stav="prec",r.u=r.d.u,r.o=r.d.o,r.cu=Math.hypot(u.x-h.x,u.z-h.z)<Math.hypot(d.x-h.x,d.z-h.z)?.2:c-.2,r.co=(Math.random()-.5)*this.os(r.p).W*.5,r.d=null}}else r.stav==="prec"&&this.chod(r,r.cu,r.co,n)&&(r.koniec=1);r.w=(r.w||0)+((r.v>0?1:0)-(r.w||0))*Math.min(1,n*8),r.f+=n*r.v*4.9}this.L=this.L.filter(r=>!r.koniec),this.kresli(t)}}kresli(t){let e=Math.round(t.x/200)*200,n=Math.round(t.z/200)*200,{im:i,iw:r,c0:o,c1:a,c2:l,c3:c}=this.A,h=0;for(let p of this.L){if(h>=this.N)break;i.setXYZW(h,p.x-e,p.y,p.z-n,p.a),r.setXYZW(h,p.f,p.w||0,p.fl,p.m),o.setXYZ(h,...p.c0),a.setXYZ(h,...p.c1),l.setXYZ(h,...p.c2),c.setXYZ(h,...p.c3),h++}this.g.instanceCount=h;for(let p of Object.values(this.A))p.needsUpdate=!0;this.o.position.set(e,0,n),this.o.visible=h>0&&this.on!==!1;let u=this._m||(this._m=new te),d=this._k||(this._k=new te),g=0;for(let p of this.vl.values())for(let x of p.D||[]){if(g>=160)break;let m=Math.min(1,x.tv*2.2);d.makeRotationY(x.s>0?0:Math.PI).scale(new V(Math.max(.05,m),1,1)).setPosition(x.s*Ld,Zh-.06,x.e*$h),this.dv.setMatrixAt(g++,u.multiplyMatrices(x.w.G.matrixWorld,d))}this.dv.count=g,this.dv.instanceMatrix.needsUpdate=!0}};var sn=window.MYTN_CONFIG||{},Ie=!!sn.spravca,Od=sn.mapa||{},fn=document.getElementById("mytn-editor"),ni={get(s,t){try{let e=JSON.parse(localStorage.getItem("mytned_"+s));return e===null?t:e}catch{return t}},set(s,t){try{localStorage.setItem("mytned_"+s,JSON.stringify(t))}catch{}}},nn=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Bd=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),Qi=(s,t=1)=>s.toFixed(t).replace(".",","),ro=(s,t,e,n)=>s+" "+(s===1?t:s>1&&s<5?e:n);async function oo(s,t){let e=await fetch(sn.api+(s?"/"+s:""),t?{method:"POST",headers:{"Content-Type":"application/json","X-WP-Nonce":sn.nonce},body:JSON.stringify(t)}:{headers:{"X-WP-Nonce":sn.nonce},cache:"no-store"}),n=await e.json().catch(()=>({}));if(!e.ok){let i=new Error(e.status===403?"Prihl\xE1senie vypr\u0161alo. Obnov str\xE1nku a prihl\xE1s sa.":n.message||"Server neodpoved\xE1 ("+e.status+").");throw i.kod=e.status,i}return n}var Ka=[["osm","Mapa OSM",null],["kolaje","Ko\u013Eaje a priecestia",["kolaj","priecestie","most","cmost","tunel","zarazadlo"]],["trakcia","Trak\u010Dn\xE9 vedenie",["stoziar"]],["navestidla","N\xE1vestidl\xE1 a zna\u010Dky",["navestidlo","znacka"]],["stanice","Stanice a n\xE1stupi\u0161tia",["stanica","nastupiste","lavicka","lampast","tabula","pristresok","strecha","zastavka","stlp","kontajner","auto"]],["domy","Domy a lampy",["dom","lampa"]],["cesty","Cesty",null],["stromy","Stromy a tr\xE1va",["strom","balik"]],["premavka","Aut\xE1 a prem\xE1vka",null],["ludia","Cestuj\xFAci na n\xE1stupi\u0161tiach",null],["upravy","Moje \xFApravy",null]].filter(s=>Ie||s[0]!=="upravy"),jh={km:"Kilometrovn\xEDk",v:"R\xFDchlostn\xEDk",w:"Predzves\u0165 r\xFDchlosti",k:"V\xFDstra\u017En\xFD kol\xEDk",z:"Tabu\u013Eka pred zast\xE1vkou",s:"Sklonovn\xEDk"},Qa={m:"Hlavn\xE9 n\xE1vestidlo",d:"Predzves\u0165",s:"Zria\u010Fovacie n\xE1vestidlo"},Jh=["Smrek","Smrek vysok\xFD","Listnat\xFD strom","Listnat\xFD strom \u0161irok\xFD","Ker","Borovica","Breza","Smrek \u0161t\xEDhly","Topo\u013E","Dub alebo buk","V\u0155ba","Ag\xE1t","Smrekovec","Kosodrevina","Jed\u013Ea","Ovocn\xFD strom"],wy=[["Stanica a n\xE1stupi\u0161tia",["stanica","nastupiste","lavicka","lampast","tabula","pristresok","strecha","zastavka","stlp","kontajner","auto"]],["Tra\u0165",["stoziar","priecestie","most","cmost","tunel","zarazadlo"]],["N\xE1vestidl\xE1",Object.keys(Qa).map(s=>"navestidlo:"+s)],["Zna\u010Dky pri trati",Object.keys(jh).map(s=>"znacka:"+s)],["Obec a krajina",["dom","lampa","balik"]],["Stromy a kry",Jh.map((s,t)=>"strom:"+t)]],Ty=s=>s.d==="strom"?"strom:"+s.druh:s.d==="znacka"?"znacka:"+s.zt:s.d==="navestidlo"?"navestidlo:"+s.kind:s.d,Ay=s=>{let[t,e]=s.split(":");return t==="strom"&&e!==void 0?Jh[e]||ai.strom:t==="znacka"&&e!==void 0?jh[e]||ai.znacka:t==="navestidlo"&&e!==void 0?Qa[e]||ai.navestidlo:ai[t]},Hd=s=>s?new Date(s*1e3).toLocaleString("sk-SK",{day:"numeric",month:"numeric",year:"numeric",hour:"2-digit",minute:"2-digit"}):"",Vd=s=>s<950?Math.round(s/10)*10+" m":Qi(s/1e3)+" km";fn.innerHTML='<div class="e-load"><b>Map editor</b><span>Na\u010D\xEDtavam mapu\u2026</span></div>';Promise.all([fetch(sn.track+"index.json"+(sn.trackVer||"")).then(s=>{if(!s.ok)throw new Error("ko\u013Eaje sa nena\u010D\xEDtali ("+s.status+")");return s.json()}),Ie?oo(""):{stv:{}}]).then(([s,t])=>Ry(s,t)).catch(s=>{fn.innerHTML='<div class="e-load"><b>Map editor</b><span>Editor sa nepodarilo spusti\u0165: '+nn(s.message)+"</span></div>"});function Ry(s,t){fn.innerHTML=`<canvas class="e-cv"></canvas>
  <header class="e-top"><b>${Ie?"Map editor":"Mapa krajiny"}</b><div class="e-hl"><input type="search" placeholder="Stanica alebo s\xFAradnice" aria-label="H\u013Eada\u0165 stanicu" autocomplete="off"><div class="e-na" hidden></div></div>
    <span class="e-stav" role="status"></span>${Ie?'<button data-a="spat" title="Krok sp\xE4\u0165 (Ctrl+Z)">Sp\xE4\u0165</button><button data-a="znova" title="Znova (Ctrl+Y)">Znova</button><button data-a="historia">Hist\xF3ria</button>':""}<button data-a="pomoc" title="F1">Pomoc</button>${Ie?'<button class="hl" data-a="zverejni">Zverejni\u0165</button>':`<a class="e-hra hl" href="${nn(sn.hraUrl)}">Do hry</a>`}</header>
  <aside class="e-vr"><h2>Vrstvy</h2><ul></ul><label class="e-op">Krytie mapy OSM<input type="range" min="10" max="100" step="5"></label><h2>Poh\u013Ead</h2><div class="e-po"><button data-a="zhora" title="T">Zhora</button><button data-a="sever" title="N">Na sever</button></div><label class="e-op">Hodina <output></output><input type="range" min="0" max="23.5" step="0.5" data-h></label></aside>
  <aside class="e-ob" aria-label="Zoznam stan\xEDc a objektov"></aside><div class="e-dole"><span data-k="pol"></span><span>\xA9 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">prispievatelia OpenStreetMap</a>, Mapterhorn</span></div><div class="e-toast" role="status"></div><dialog class="e-dlg"></dialog>`;let e=z=>fn.querySelector(z),n=e(".e-cv"),i=e(".e-ob"),r=e(".e-dlg"),o=0,a=(z,H)=>{let G=e(".e-toast");G.textContent=z,G.className="e-toast on"+(H?" zle":""),clearTimeout(o),o=setTimeout(()=>{G.className="e-toast"},H?7e3:3500)},l;try{l=new ia({canvas:n,antialias:!0,powerPreference:"high-performance"})}catch{fn.innerHTML='<div class="e-load"><b>Map editor</b><span>Prehliada\u010D nem\xE1 zapnut\xFA 3D grafiku (WebGL).</span></div>';return}l.toneMapping=lh,l.toneMappingExposure=.92,l.shadowMap.enabled=!0,l.shadowMap.type=ah;let c=new Xi,h=new gn(50,1,.5,6e4),u=new Yi(s,sn.track,sn.trackVer),d=new Sa(l,c),g=new Fa(c,u),p=new Xa(c,u,g,od()),x=p.trees=new Da(l,c),m=new La(c,u,g.blocked.bind(g),p),f=new Ya(c,u,p),v=new Za(c,u,g,p,{bell(){}}),y=new ja(c,g,u),_={front:{e:-1},rear:{e:-1},v:0,path:[],ext:[],veh:[]},T=g.up=p.up=Ie?new Zr(u):new Zr(u,Od.stv,Od.url);g.vrstvy=p.vrstvy=!0,p.full=!0,p.dens=1.25,p.range=1300,g.range=1500,x.nearR=160,m.set(6,2),d.shadow(4096,110),d.tiene=!0,d.den=172,ed("leto"),x.rok("leto"),m.rok();for(let z of x.types)z.leafM.layers.set(An.stromy),z.trunkM.layers.set(An.stromy);let M=Object.assign(Object.fromEntries(Ka.map(([z])=>[z,{on:z!=="osm",zam:!1}])),ni.get("vrstvy",{})),E=ni.get("hodina",12),w=ni.get("osm",85),S=()=>{d.setHour(E),g.setNight(d.night),e(".e-vr output").textContent=Math.floor(E)+":"+(E%1?"30":"00")},b=new Map,C=(z,H,G)=>{let et=z+"/"+H+"/"+G,it=b.get(et);return it||(it=new Promise(mt=>{let rt=new Image;rt.crossOrigin="anonymous",rt.referrerPolicy="strict-origin-when-cross-origin",rt.onload=()=>mt(rt),rt.onerror=()=>{mt(null),b.delete(et)},rt.src=`https://tile.openstreetmap.org/${et}.png`}),b.set(et,it),b.size>500&&b.delete(b.keys().next().value)),it},U=z=>(u.raw.lon+z/u.raw.kx+180)/360,P=z=>(1-Math.asinh(Math.tan((u.raw.lat-z/u.raw.ky)*Math.PI/180))/Math.PI)/2;p.osm=(z,H,G)=>{let it=G?256:512,mt=document.createElement("canvas");mt.width=mt.height=it;let rt=new Be(mt);if(rt.colorSpace=Me,rt.anisotropy=8,!M.osm.on)return rt.prazdna=!0,rt;let bt=mt.getContext("2d"),Ut=G?17:18,$t=2**Ut,oe=U(z*200)*$t,Ue=U(z*200+200)*$t,Ve=P(H*200)*$t,Ye=P(H*200+200)*$t;for(let on=Math.floor(oe);on<=Math.floor(Ue);on++)for(let hi=Math.floor(Ve);hi<=Math.floor(Ye);hi++)C(Ut,on,hi).then(Qh=>{if(!Qh)return;let tu=it/(Ue-oe),eu=it/(Ye-Ve);bt.drawImage(Qh,(on-oe)*tu,(hi-Ve)*eu,tu+.5,eu+.5),rt.needsUpdate=!0});return rt};let R=()=>{p.reset(),x.last=null},k=()=>{h.layers.enableAll(),y.on!==M.ludia.on&&y.zap(M.ludia.on),M.premavka.on||v.reset();for(let[z]of Ka)An[z]&&!M[z].on&&h.layers.disable(An[z]);p.osmKrytie(M.osm.on?w/100:0)},I=()=>{e(".e-vr ul").innerHTML=Ka.map(([z,H,G])=>`<li><label><input type="checkbox" data-v="${z}" ${M[z].on?"checked":""}>${H}</label>${G?`<button data-z="${z}" aria-pressed="${M[z].zam}" title="Zamknut\xE1 vrstva sa ned\xE1 vybra\u0165">${M[z].zam?"Zamknut\xE9":"Zamkn\xFA\u0165"}</button>`:""}</li>`).join(""),e(".e-op").hidden=!M.osm.on};e(".e-vr").addEventListener("change",z=>{let H=z.target.dataset.v;H&&(M[H].on=z.target.checked,ni.set("vrstvy",M),p.bezCiest=!M.cesty.on,(H==="osm"||H==="cesty")&&R(),k(),I(),Wt&&!L(Wt.d)&&Mt(null))}),e(".e-vr").addEventListener("input",z=>{z.target.type==="range"&&("h"in z.target.dataset?(E=+z.target.value,ni.set("hodina",E),S()):(w=+z.target.value,ni.set("osm",w),k()))}),e(".e-vr ul").addEventListener("click",z=>{let H=z.target.closest("[data-z]");if(!H)return;let G=M[H.dataset.z];G.zam=!G.zam,ni.set("vrstvy",M),I(),Wt&&!L(Wt.d)&&Mt(null)});let L=z=>{let H=Ka.find(G=>G[2]&&G[2].includes(z));return!!H&&M[H[0]].on&&!M[H[0]].zam},A=new V,F={d:260,yaw:.5,pitch:.75},W=!1,X=0,K=(z,H)=>{let G=p.at(z,H);return G?G[0]:u.yNear(z,H,400)??A.y};function tt(){let z=K(A.x,A.z);A.y+=(z-A.y)*.2;let H=Math.cos(F.pitch),G=h.position;G.set(A.x+Math.sin(F.yaw)*H*F.d,A.y+Math.sin(F.pitch)*F.d,A.z+Math.cos(F.yaw)*H*F.d);let et=K(G.x,G.z)+1.6;G.y<et&&(G.y=et),h.near=Math.max(.3,F.d/400),h.updateProjectionMatrix(),h.lookAt(A),h.updateMatrixWorld()}let B=(z,H)=>p.add(g.add(z,H));async function Q(z,H,G){let et=++X,it=null,mt=1e9;for(let rt of u.stations){let bt=Math.hypot((rt.lon/1e7-z)*73,(rt.lat/1e7-H)*111);bt<mt&&(mt=bt,it=rt)}if(Mt(null),G&&(F.d=G),!u.raw||Math.hypot(u.X(z*1e7),u.Z(H*1e7))>3e4){W=!1,fn.classList.add("cakaj"),u.setOrigin(it),g.reset(),m.clear(),f.reset(),v.reset(),y.reset();let rt=!0,bt=u.X(z*1e7),Ut=u.Z(H*1e7),$t=(oe,Ue)=>{rt&&(rt=!1,p.origin(u.raw)),B(oe,Ue)};if(await Promise.race([vt(bt,Ut,4500),new Promise(oe=>setTimeout(oe,3e3))]),await Promise.all([u.load(bt,Ut,4500,$t),Promise.race([f.near(sn.okolia||{},bt,Ut,9e3),new Promise(oe=>setTimeout(oe,3e3))])]),et!==X)return;if(fn.classList.remove("cakaj"),rt){a("Ko\u013Eaje v okol\xED sa nena\u010D\xEDtali, sk\xFAs to znova.",!0);return}Y.x=bt,Y.z=Ut,W=!0,Pe.clear(),O()}A.set(u.X(z*1e7),0,u.Z(H*1e7)),A.y=K(A.x,A.z),x.last=null}let Y={x:1e9,z:0},j=new xa,lt=new Rt,dt=(z,H,G,et=14)=>Array.from({length:et},(it,mt)=>[z+Math.cos(mt/et*6.2832)*G,H+Math.sin(mt/et*6.2832)*G]);function pt(z,H){let G=z.origin.x,et=z.origin.z,it=Math.hypot(z.direction.x,z.direction.z)||1e-6,mt=z.direction.x/it,rt=z.direction.z/it;return _t((Ut,$t,oe)=>{let Ue=(Ut-G)*mt+($t-et)*rt;return Ue>-oe&&Ue<H*it+oe&&Math.abs((Ut-G)*rt-($t-et)*mt)<oe},L)}function _t(z,H){let G=[];for(let et of g.loaded.values())for(let it of et.userData.ed||[])H(it.d)&&z(it.x,it.z,it.r+.6)&&G.push(it);if(H("nastupiste"))for(let et of g.platforms)for(let it=1;it<et.rows.length;it++){let mt=et.rows[it-1],rt=et.rows[it],bt=(mt[0]+mt[2]+rt[0]+rt[2])/4,Ut=(mt[1]+mt[3]+rt[1]+rt[3])/4,$t=Math.hypot(mt[0]-bt,mt[1]-Ut)+1;z(bt,Ut,$t)&&G.push({d:"nastupiste",x:bt,z:Ut,y:mt[4]-.6,r:$t,h:1.1,pts:[[mt[0],mt[1]],[rt[0],rt[1]],[rt[2],rt[3]],[mt[2],mt[3]]],st:et.st,pl:et})}if(H("priecestie"))for(let et of g.crossings)z(et.x,et.z,5)&&G.push({d:"priecestie",x:et.x,z:et.z,y:et.y-.6,r:4,h:.9});for(let et of f.d.values())for(let it of et.G?et.ed||[]:[])H(it.d)&&z(it.x,it.z,it.r)&&G.push(it);for(let et of p.ch.values()){let it=(et.cx+.5)*200,mt=(et.cz+.5)*200;if(z(it,mt,150)){if(H("dom"))for(let rt of et.hs){let bt=Math.hypot(rt.x1-rt.x0,rt.z1-rt.z0)/2;if(!(rt.ax===void 0||!z((rt.x0+rt.x1)/2,(rt.z0+rt.z1)/2,bt))){if(!rt.ed){let Ut=p.y(rt.ax,rt.az),$t=[];for(let oe=0;oe<rt.n;oe++)$t.push([rt.g[2*oe],rt.g[2*oe+1]]);rt.ed={d:"dom",x:rt.ax,z:rt.az,y:Ut-.5,r:bt,h:Math.max(3,rt.top-Ut+.5),pts:$t}}G.push(rt.ed)}}if(H("lampa"))for(let rt of et.lp||[])z(rt[0],rt[2],.8)&&G.push({d:"lampa",x:rt[0],z:rt[2],y:rt[1],r:.5,h:6.4});if(H("cmost"))for(let rt of et.mo||[]){let bt=rt.B.length>>1,Ut=rt.B[bt],$t=Math.min(40,rt.L/2);z(Ut[0],Ut[1],$t)&&G.push({d:"cmost",x:Ut[0],z:Ut[1],y:rt.Y[rt.na+bt]-1.5,r:Math.max(4,Math.min($t,12)),h:2.8,dl:rt.L})}if(H("balik"))for(let rt of et.bal||[])z(rt[0],rt[2],1)&&G.push({d:"balik",x:rt[0],z:rt[2],y:rt[1]-.1,r:.9,h:1.6});if(H("strom"))for(let rt of et.trees||[]){let bt=x.types[rt[3]],Ut=Math.max(.5,bt.W*rt[4]*.32);z(rt[0],rt[2],Ut)&&G.push({d:"strom",x:rt[0],z:rt[2],y:rt[1],r:Ut,h:bt.H*rt[4],druh:rt[3]})}}}return G}function Lt(z,H,G){let et=new Set;return _t((it,mt)=>Math.hypot(it-z,mt-H)<G,it=>it!=="kolaj").filter(it=>!it.pl||!et.has(it.pl)&&et.add(it.pl)).map(it=>({q:it,m:Math.hypot(it.x-z,it.z-H)})).sort((it,mt)=>it.m-mt.m)}function Zt(z){let H=.5,G=new V,et=0;for(let it=0;it<900&&H<6e3;it++){z.at(H,G);let mt=p.at(G.x,G.z),rt=G.y-(mt?mt[0]:A.y);if(rt<=0){let bt=et,Ut=H;for(let $t=0;$t<12;$t++){let oe=(bt+Ut)/2;z.at(oe,G),G.y-(p.at(G.x,G.z)?.[0]??A.y)>0?bt=oe:Ut=oe}return z.at(Ut,G),G.t=Ut,G}et=H,H+=Math.max(.4,rt*.45)}return null}function q(z){let H=n.getBoundingClientRect();return lt.set((z.clientX-H.left)/H.width*2-1,1-(z.clientY-H.top)/H.height*2),j.setFromCamera(lt,h),j.ray}function he(z){let H=q(z),G=Zt(H),et=G?G.t+1.5:1500,it=new V,mt=null,rt=et;for(let bt of pt(H,et)){let Ut=(bt.x-H.origin.x)*H.direction.x+(bt.z-H.origin.z)*H.direction.z,$t=H.direction.x**2+H.direction.z**2,oe=0,Ue=rt;if($t>1e-5){let on=bt.r/Math.sqrt($t)+.5;oe=Math.max(0,Ut/$t-on),Ue=Math.min(rt,Ut/$t+on)}let Ve=(bt.y-H.origin.y)/H.direction.y,Ye=(bt.y+bt.h-H.origin.y)/H.direction.y;Number.isFinite(Ve)&&Number.isFinite(Ye)&&(oe=Math.max(oe,Math.min(Ve,Ye)),Ue=Math.min(Ue,Math.max(Ve,Ye)));for(let on=oe;on<=Ue;on+=.2)if(H.at(on,it),bt.pts?dr(bt.pts,it.x,it.z):Math.hypot(it.x-bt.x,it.z-bt.z)<bt.r){mt=bt,rt=on;break}}if(!mt&&G&&L("kolaj")){let bt=null,Ut=1.7;for(let $t of u.around(G.x,G.z,4)){let oe=Yi.segDist($t,G.x,G.z);oe<Ut&&(Ut=oe,bt=$t)}if(bt){let $t=u.edges[bt[0]],oe=Math.hypot(bt[4]-bt[2],bt[5]-bt[3])||1,Ue=((G.x-bt[2])*(bt[4]-bt[2])+(G.z-bt[3])*(bt[5]-bt[3]))/oe,Ve=$t.s[bt[1]-1]+Math.max(0,Math.min(oe,Ue)),Ye=u.at(bt[0],Ve);mt={d:"kolaj",x:Ye.x,z:Ye.z,y:u.y(bt[0],Ve)-.4,r:1.6,h:.5,e:bt[0],s:Ve}}}return mt}let Ht=(z,H)=>{let G=new qi(new re,new Si({color:z,depthTest:!1,transparent:!0,fog:!1}));return G.renderOrder=H,G.frustumCulled=!1,c.add(G),G},qt=Ht(16752704,20),Bt=Ht(16777215,19),de=Ht(16734792,18);de.layers.set(An.upravy),de.visible=Ie;function Gt(z,H){let G=[];if(H){let it=H.pts||dt(H.x,H.z,H.r),mt=H.h;it.forEach((rt,bt)=>{let Ut=it[(bt+1)%it.length];G.push(rt[0],H.y,rt[1],Ut[0],H.y,Ut[1],rt[0],H.y+mt,rt[1],Ut[0],H.y+mt,Ut[1]),(H.pts||bt%4===0)&&G.push(rt[0],H.y,rt[1],rt[0],H.y+mt,rt[1])})}let et=z.geometry;z.geometry=new re().setAttribute("position",new St(G,3)),et.dispose(),z.visible=!!H}function O(){let z=[];for(let G of T.U.values()){let et=u.X(G.p[0]),it=u.Z(G.p[1]);if(Math.hypot(et-A.x,it-A.z)>2500)continue;let mt=K(et,it)+.3,rt=G.d==="strom"?Math.max(1,G.r):1.2;if(G.d==="strom"){let bt=dt(et,it,rt,24);bt.forEach((Ut,$t)=>{let oe=bt[($t+1)%24];z.push(Ut[0],K(...Ut)+.3,Ut[1],oe[0],K(...oe)+.3,oe[1])})}z.push(et-rt*.7,mt,it-rt*.7,et+rt*.7,mt,it+rt*.7,et-rt*.7,mt,it+rt*.7,et+rt*.7,mt,it-rt*.7,et,mt,it,et,mt+3.5,it)}let H=de.geometry;de.geometry=new re().setAttribute("position",new St(z,3)),H.dispose()}let D={},nt=new Set,ht=new Set,ft=[],ct=0,Ft=!1,wt=0,Ct="",ue=z=>{let H=[];for(let G in D)delete D[G];ht.clear();for(let G in z.stv)D[G]=z.stv[G].rev,z.stv[G].z||ht.add(G),H.push(...z.stv[G].u);T.nastav(H)},vt=(z,H,G)=>Ie?null:T.load(z,H,1e9,et=>{Pe.clear(),wh(g,p,et)});function It(){if(!Ie){e(".e-stav").textContent="Len na prezeranie";return}let z=e(".e-stav"),H=T.U.size;z.className="e-stav"+(Ct?" zle":""),z.textContent=Ct||(nt.size||Ft?"Uklad\xE1m koncept\u2026":ht.size?"Koncept ulo\u017Een\xFD, hr\xE1\u010Di ho e\u0161te nevidia":H?"V\u0161etko zverejnen\xE9":"Zatia\u013E bez \xFAprav"),e("[data-a=spat]").disabled=!ct,e("[data-a=znova]").disabled=ct>=ft.length,e("[data-a=zverejni]").disabled=!ht.size||!!nt.size||Ft}function Yt(z,H){for(let G of H)T.odober(G.k);for(let G of z)T.pridaj(G);for(let G of[...z,...H]){let et=Eh(G.p);nt.add(et),ht.add(et)}wh(g,p,[...z,...H]),O(),clearTimeout(wt),wt=setTimeout(Kt,900),It(),Wt||$(!0)}function jt(z,H=[]){ft=ft.slice(0,ct),ft.push([z,H]),ct++,ft.length>300&&(ft.shift(),ct--),Yt(z,H)}let Dt=()=>{if(!Ie||!ct)return;let[z,H]=ft[--ct];Mt(null),Yt(H,z)},ce=()=>{if(ct>=ft.length)return;let[z,H]=ft[ct++];Mt(null),Yt(z,H)};async function Kt(){if(!(!Ie||Ft)){Ft=!0,clearTimeout(wt);try{for(;nt.size;){let z=nt.values().next().value;nt.delete(z),It();try{let H=await oo("uloz",{s:z,rev:D[z]||0,u:[...T.U.values()].filter(G=>Eh(G.p)===z)});D[z]=H.rev,Ct=""}catch(H){throw nt.add(z),H}}}catch(z){Ct="Neulo\u017Een\xE9: "+z.message,z.kod!==409&&z.kod!==403&&(wt=setTimeout(Kt,6e3))}Ft=!1,It()}}addEventListener("beforeunload",z=>{(nt.size||Ft)&&(z.preventDefault(),z.returnValue="")});let Wt=null,Z=ni.get("tab","stanice"),xt=-1,at=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7),ut=z=>z.d==="stanica"?"Stani\u010Dn\xE1 budova "+u.stations[z.st].name:z.d==="strom"?Jh[z.druh]||ai.strom:z.d==="nastupiste"?"N\xE1stupi\u0161te "+u.stations[z.st].name:z.d==="znacka"?jh[z.zt]||ai.znacka:z.d==="navestidlo"?(z.ref&&!/^\d+$/.test(z.ref)?Qa[z.kind]+" "+z.ref:Qa[z.kind])||ai.navestidlo:ai[z.d];function Pt(z){let H=[];if(z.d==="kolaj"){let it=u.edges[z.e];H.push(["R\xFDchlos\u0165",u.limit(z.e,z.s)+" km/h"],["Tra\u0165",it.main?"hlavn\xE1 ko\u013Eaj":"stani\u010Dn\xE1 alebo ved\u013Eaj\u0161ia"],["Elektrifikovan\xE1",it.el?"\xE1no":"nie"])}z.d==="znacka"&&z.v!==void 0&&z.v!==null&&H.push(["Hodnota",z.zt==="km"?Qi(z.v/1e3,1)+" km":z.zt==="s"?z.v+" \u2030":z.zt==="v"||z.zt==="w"?z.v*(z.v<20?10:1)+" km/h":z.v]),z.dl&&H.push(["D\u013A\u017Eka",Math.round(z.dl)+" m"]),["dom","stanica","strom"].includes(z.d)&&H.push(["V\xFD\u0161ka",Qi(z.h)+" m"]);let G=T.gps(z.x,z.z);H.push(["Poloha",Qi(G[1]/1e7,5)+" ; "+Qi(G[0]/1e7,5)],["P\xF4vod","vytvorila hra pod\u013Ea mapy"]);let et=_r(z.x,z.z);return et>=0&&H.push(["Patr\xED k stanici",u.stations[et].name]),H}function Mt(z){let H=Wt;if(Wt=z,Gt(qt,z),!z){H&&$(!0);return}dn="",fn.classList.remove("zbal");let G=Ie&&Sh.includes(z.d);i.innerHTML=`<button class="e-sp" data-b="spat">Sp\xE4\u0165 na zoznam</button><h2>${nn(ut(z))}</h2><dl>${Pt(z).map(([et,it])=>`<div><dt>${et}</dt><dd>${nn(it)}</dd></div>`).join("")}</dl>${G&&z.d==="strom"?'<label class="e-op">Vy\u010Disti\u0165 okolie <output>len tento strom</output><input type="range" min="0" max="60" step="1" value="0" data-r></label>':""}<div class="e-tl">${G?'<button class="hl" data-b="skry">Skry\u0165</button>':""}<button data-b="kam">Uk\xE1za\u0165 zbl\xEDzka</button></div>${G||!Ie?"":"<p>Tento objekt m\xE1 v hre funkciu. Upravova\u0165 sa bude da\u0165 v \u010Fal\u0161\xEDch etap\xE1ch editora.</p>"}`}function ee(){if(!Ie||!Wt||!Sh.includes(Wt.d))return;let z=i.querySelector("[data-r]"),H={k:at(),t:"skry",d:Wt.d,p:T.gps(Wt.x,Wt.z),c:Math.floor(Date.now()/1e3)};{let et=_r(Wt.x,Wt.z);et>=0&&(H.st=u.stations[et].name)}Wt.d==="strom"&&(H.r=z&&+z.value?+z.value:1.2);let G=ut(Wt);Mt(null),jt([H]),a(G+(H.r>2?" a stromy okolo s\xFA skryt\xE9.":" je skryt\xE9.")+" Ctrl+Z to vr\xE1ti.")}let Te=z=>z.halt?180:350,Pe=new Map,pe=new Set,dn="",pn=25,ci=!1,vr=new Map,Mn=45;function Li(z){let H=u.stations[z],G=g.platforms.filter(Ut=>Ut.st===z),et=g.buildings.filter(Ut=>Ut.st===z),it=u.gen+":"+G.length+":"+et.length,mt=vr.get(z);if(mt&&mt.k===it)return mt;let rt=[];for(let Ut of G)Ut.rows.forEach(($t,oe)=>{let Ue=($t[0]+$t[2])/2,Ve=($t[1]+$t[3])/2;if(oe){let Ye=rt[rt.length-1],on=Math.floor(Math.hypot(Ue-Ye[0],Ve-Ye[1])/15);for(let hi=1;hi<=on;hi++)rt.push([Ye[0]+(Ue-Ye[0])*hi/(on+1),Ye[1]+(Ve-Ye[1])*hi/(on+1)])}rt.push([Ue,Ve])});for(let Ut of et)rt.push(Ut.c,...Ut.pts);rt.length||rt.push([H.x,H.z]);let bt={k:it,pts:rt,R:Math.max(...rt.map(Ut=>Math.hypot(Ut[0]-H.x,Ut[1]-H.z)))+Mn};return vr.set(z,bt),bt}let yr=(z,H,G)=>{let et=1e9;for(let it of Li(z).pts)et=Math.min(et,Math.hypot(it[0]-H,it[1]-G));return et};function _r(z,H){let G=-1,et=Mn;return u.stations.forEach((it,mt)=>{if(Math.abs(it.x-z)>1200||Math.abs(it.z-H)>1200)return;let rt=yr(mt,z,H);rt<et&&(et=rt,G=mt)}),G}function _s(z){let H=-1,G=1e9;return z.st&&u.stations.forEach((et,it)=>{if(et.name!==z.st)return;let mt=Math.hypot(et.lon-z.p[0],et.lat-z.p[1]);mt<G&&(G=mt,H=it)}),H}function Mr(){let z=new Map;for(let H of T.U.values()){let G=Pe.get(H.k);if(G===void 0&&Pe.set(H.k,G=_s(H)),G<0)continue;let et=z.get(G)||{n:0,c:0,U:[]};et.n++,et.c=Math.max(et.c,H.c||0),et.U.push(H),z.set(G,et)}return z}let ts=z=>z?`<small class="zm">${ro(z.n,"zmenen\xFD objekt","zmenen\xE9 objekty","zmenen\xFDch objektov")}${z.c?", "+Hd(z.c):""}</small>`:"<small>bez zmien</small>",ao=z=>"Skryt\xE9: "+ai[z.d]+(z.r>2?" do "+Math.round(z.r)+" m":""),br=({u:z,m:H})=>`<li><button data-ist="${z.k}">${nn(ao(z))}<small>${z.c?Hd(z.c)+", ":""}${Vd(H)} odtia\u013Eto</small></button>${Ie?`<button data-obn="${z.k}">Obnovi\u0165</button>`:""}</li>`,co=z=>({u:z,m:Math.hypot(u.X(z.p[0])-A.x,u.Z(z.p[1])-A.z)}),Ms=[];function lo(z,H){let G=new Map;for(let et of z){let it=Ty(et.q);G.has(it)||G.set(it,[]),G.get(it).push(et)}return wy.map(([et,it])=>{let mt=it.filter(rt=>H||G.has(rt));return mt.length?`<h3>${et}</h3><ul class="e-dr">${mt.map(rt=>{let bt=G.get(rt)||[],Ut=pe.has(rt)&&bt.length;return`<li><button data-dr="${rt}" aria-expanded="${!!Ut}" ${bt.length?"":"disabled"}><span>${nn(Ay(rt))}</span><b>${bt.length}</b></button>${Ut?`<ul>${bt.slice(0,40).map($t=>(Ms.push($t.q),`<li><button data-q="${Ms.length-1}">${nn(ut($t.q))}<small>${Math.round($t.m)} m</small></button></li>`)).join("")}${bt.length>40?`<li><p>a \u010Fal\u0161\xEDch ${bt.length-40}, klikni na ne v krajine</p></li>`:""}</ul>`:""}</li>`}).join("")}</ul>`:""}).join("")}function N(){Ms=[];let z=Mr();if(Z==="stanice"&&xt>=0){let G=u.stations[xt],et=z.get(xt),it=Lt(G.x,G.z,Li(xt).R).filter(({q:mt})=>mt.st===xt||yr(xt,mt.x,mt.z)<Mn);return`<button class="e-sp" data-st="-1">Sp\xE4\u0165 na stanice</button><h2>${nn(G.name)}</h2><p>${G.halt?"Zast\xE1vka":"Stanica"}, ${ro(it.length,"objekt","objekty","objektov")}. Patr\xED k nej budova, n\xE1stupi\u0161tia a v\u0161etko do ${Mn} m od nich.</p>${ts(et)}${et?`<h3>Zmenen\xE9 v editore</h3><ul class="e-uz">${et.U.sort((mt,rt)=>(rt.c||0)-(mt.c||0)).slice(0,60).map(mt=>br(co(mt))).join("")}</ul>${Ie&&et.n>1?'<button class="e-siroke" data-b="obnovst">Obnovi\u0165 cel\xFA stanicu</button>':""}`:""}${lo(it,!1)}`}if(Z==="stanice"){let G=ni.get("lenzm",!1),et=u.stations.map((it,mt)=>({s:it,i:mt,m:Math.hypot(it.x-A.x,it.z-A.z),z:z.get(mt)})).filter(it=>!G||it.z).sort((it,mt)=>it.m-mt.m);return`<label class="e-fi"><input type="checkbox" data-len ${G?"checked":""}>Len zmenen\xE9</label>${et.length?`<ul class="e-st">${et.slice(0,pn).map(({s:it,i:mt,m:rt,z:bt})=>`<li><button data-st="${mt}" ${rt<Te(it)?'aria-current="true"':""}><span>${nn(it.name)}</span><i>${Vd(rt)}</i>${ts(bt)}</button></li>`).join("")}</ul>${et.length>pn?`<button class="e-siroke" data-b="viac">\u010Eal\u0161ie stanice (${et.length-pn})</button>`:""}`:"<p>Zatia\u013E nie je zmenen\xE1 \u017Eiadna stanica.</p>"}`}if(Z==="objekty")return`<p>V\u0161etko, z \u010Doho hra sklad\xE1 krajinu. \u010C\xEDslo je po\u010Det do 500 m od stredu poh\u013Eadu.</p>${lo(Lt(A.x,A.z,500),!0)}<p>Ter\xE9n, lesy, polia, voda a cesty sa kreslia ako plochy pod\u013Ea mapy.</p>`;let H=[...T.U.values()].map(co).sort((G,et)=>G.m-et.m);return H.length?`<p>${ro(H.length,"\xFAprava","\xFApravy","\xFAprav")}, najbli\u017E\u0161ie hore.</p><ul class="e-uz">${H.slice(0,200).map(br).join("")}</ul>`:"<p>Zatia\u013E si ni\u010D neupravil. Klikni v krajine na dom, strom, sto\u017Eiar alebo lavi\u010Dku.</p>"}function $(z){if(!u.raw||Wt||ci)return;!Ie&&Z==="upravy"&&(Z="stanice");let H=`<div class="e-ta" role="tablist">${[["stanice","Stanice"],["objekty","Objekty"],["upravy","\xDApravy"]].filter(([et])=>Ie||et!=="upravy").map(([et,it])=>`<button role="tab" data-tab="${et}" aria-selected="${et===Z}">${it}</button>`).join("")}<button data-b="zbal" title="Zbali\u0165 alebo rozbali\u0165 zoznam" aria-label="Zbali\u0165 alebo rozbali\u0165 zoznam">${fn.classList.contains("zbal")?"+":"\u2212"}</button></div>${N()}`;if(yt(),H===dn)return;let G=i.scrollTop;dn=H,i.innerHTML=H,i.scrollTop=z==="hore"?0:G}let ot=()=>{Ie&&(Z="upravy",fn.classList.remove("zbal"),Wt&&Mt(null),$("hore"))},st=Ht(16761418,17),J="";function yt(){let z=Z==="stanice"&&xt>=0&&u.stations[xt],H=[],G=z?xt+":"+Li(xt).k+":"+(p.miss>0):"";if(G===J)return;if(J=G,z){let it=Li(xt).pts,mt=(rt,bt)=>it.some((Ut,$t)=>$t!==bt&&Math.hypot(Ut[0]-rt[0],Ut[1]-rt[1])<Mn-.01);it.forEach((rt,bt)=>{let Ut=dt(rt[0],rt[1],Mn,120).map($t=>[$t,mt($t,bt)]);Ut.forEach(([$t,oe],Ue)=>{let[Ve,Ye]=Ut[(Ue+1)%120];(!oe||!Ye)&&H.push($t[0],K(...$t)+.8,$t[1],Ve[0],K(...Ve)+.8,Ve[1])})})}let et=st.geometry;st.geometry=new re().setAttribute("position",new St(H,3)),et.dispose(),st.visible=!!z}i.addEventListener("pointerdown",()=>{ci=!0}),addEventListener("pointerup",()=>{setTimeout(()=>{ci=!1},60)}),addEventListener("pointercancel",()=>{ci=!1}),i.addEventListener("change",z=>{"len"in z.target.dataset&&(ni.set("lenzm",z.target.checked),ci=!1,$("hore"))}),i.addEventListener("input",z=>{if(!("r"in z.target.dataset))return;let H=+z.target.value;i.querySelector("output").textContent=H?"do "+H+" m":"len tento strom",Gt(qt,H?{...Wt,r:H,h:.6,y:Wt.y+.2}:Wt)}),i.addEventListener("click",z=>{let H=z.target.closest("button");if(!H)return;ci=!1;let G=H.dataset;if(G.b==="skry")ee();else if(G.b==="kam")At();else if(G.b==="spat")Mt(null);else if(G.b==="zbal")fn.classList.toggle("zbal"),$();else if(G.b==="viac")pn+=50,$();else if(G.b==="obnovst"){let et=Mr().get(xt);et&&(jt([],et.U),a("Stanica je ako z mapy. Ctrl+Z to vr\xE1ti."))}else if(G.tab)Z=G.tab,xt=-1,pn=25,ni.set("tab",Z),fn.classList.remove("zbal"),$("hore");else if(G.st){xt=+G.st,pe.clear();let et=u.stations[xt];et&&Q(et.lon/1e7,et.lat/1e7,et.halt?200:300).then(()=>$("hore")),$("hore")}else if(G.dr)pe.delete(G.dr)||pe.add(G.dr),$();else if(G.q){let et=Ms[+G.q];et&&(Mt(et),At())}else if(G.obn){let et=T.U.get(G.obn);et&&jt([],[et])}else if(G.ist){let et=T.U.get(G.ist);et&&Q(et.p[0]/1e7,et.p[1]/1e7,Math.max(60,(et.r||1)*4)).then(()=>{O(),$()})}});let At=()=>{Wt&&(A.x=Wt.x,A.z=Wt.z,F.d=Math.max(18,Wt.r*3.4,Wt.h*2.6),F.pitch=Math.min(F.pitch,.6))},zt=new Map,Nt=0,Jt=0,ne=0,Ot=0,le=new V,xe=new Yn(new V(0,1,0)),ve=new V;n.addEventListener("contextmenu",z=>z.preventDefault()),n.addEventListener("pointerdown",z=>{if(document.activeElement?.blur?.(),n.setPointerCapture(z.pointerId),zt.set(z.pointerId,[z.clientX,z.clientY]),zt.size===1){Jt=0,ne=z.button;let H=Zt(q(z));le.copy(H||A)}Nt=0,Gt(Bt,null)}),n.addEventListener("pointermove",z=>{let H=zt.get(z.pointerId);if(!H){if(z.pointerType==="mouse"&&performance.now()-Ot>70){Ot=performance.now();let it=W?he(z):null;Gt(Bt,it&&it!==Wt?it:null),n.style.cursor=it?"pointer":"grab"}return}let G=z.clientX-H[0],et=z.clientY-H[1];if(zt.set(z.pointerId,[z.clientX,z.clientY]),Jt+=Math.abs(G)+Math.abs(et),zt.size===2){let[it,mt]=[...zt.values()],rt=Math.hypot(it[0]-mt[0],it[1]-mt[1]);Nt&&(F.d=Math.max(6,Math.min(4e3,F.d*Nt/rt))),Nt=rt;return}if(!(Jt<5))if(ne===0&&!z.altKey){if(xe.constant=-le.y,q(z).intersectPlane(xe,ve)){let it=le.x-ve.x,mt=le.z-ve.z,rt=Math.hypot(it,mt),bt=Math.min(1,F.d*.6/(rt||1));A.x+=it*bt,A.z+=mt*bt,tt()}}else F.yaw-=G*.005,F.pitch=Math.max(.03,Math.min(1.56,F.pitch+et*.005))});let je=z=>{zt.delete(z.pointerId)&&(Nt=0,z.type==="pointerup"&&Jt<5&&ne===0&&W&&Mt(he(z)))};n.addEventListener("pointerup",je),n.addEventListener("pointercancel",je),n.addEventListener("wheel",z=>{z.preventDefault();let H=z.deltaY>0?1.16:.86,G=Math.max(6,Math.min(4e3,F.d*H)),et=Zt(q(z));if(et&&G!==F.d){let it=1-G/F.d;A.x+=(et.x-A.x)*it,A.z+=(et.z-A.z)*it}F.d=G},{passive:!1});let Qt=new Set;addEventListener("keyup",z=>Qt.delete(z.code)),addEventListener("blur",()=>Qt.clear()),addEventListener("keydown",z=>{if(z.code==="F1")return z.preventDefault(),qe.pomoc();if(!(/^(INPUT|TEXTAREA|SELECT)$/.test(z.target.tagName)&&z.target.type!=="range"&&z.target.type!=="checkbox")&&!r.open){if(z.ctrlKey||z.metaKey){let H=z.key.toLowerCase();H==="z"?(z.preventDefault(),z.shiftKey?ce():Dt()):H==="y"?(z.preventDefault(),ce()):H==="s"&&(z.preventDefault(),Kt());return}z.code==="Delete"||z.code==="Backspace"?(z.preventDefault(),ee()):z.code==="Escape"?Wt?Mt(null):xt>=0&&(xt=-1,$("hore")):z.code==="KeyF"?At():z.code==="KeyT"?qe.zhora():z.code==="KeyN"?qe.sever():z.code==="KeyU"?ot():Qt.add(z.code)}});function Vt(z){let H=F.d*.9*z*(Qt.has("ShiftLeft")||Qt.has("ShiftRight")?3:1),G=Math.sin(F.yaw),et=Math.cos(F.yaw),it=(Qt.has("KeyW")||Qt.has("ArrowUp")?1:0)-(Qt.has("KeyS")||Qt.has("ArrowDown")?1:0),mt=(Qt.has("KeyD")||Qt.has("ArrowRight")?1:0)-(Qt.has("KeyA")||Qt.has("ArrowLeft")?1:0);A.x+=(-G*it+et*mt)*H,A.z+=(-et*it-G*mt)*H,F.yaw+=((Qt.has("KeyQ")?1:0)-(Qt.has("KeyE")?1:0))*z*1.4}let rn=e(".e-hl input"),ae=e(".e-na"),Rn=()=>{let z=rn.value.trim(),H=z.match(/^(-?\d+[.,]\d+)\s*[;, ]\s*(-?\d+[.,]\d+)$/);if(H){ae.innerHTML=`<button data-g="${H[2].replace(",",".")},${H[1].replace(",",".")}">Prejs\u0165 na ${nn(z)}</button>`,ae.hidden=!1;return}let G=Bd(z),et=G?u.stations.map((it,mt)=>[it,mt,Bd(it.name).indexOf(G)]).filter(it=>it[2]>=0).sort((it,mt)=>it[2]-mt[2]||it[0].halt-mt[0].halt||it[0].name.localeCompare(mt[0].name,"sk")).slice(0,9):[];ae.innerHTML=et.map(([it,mt])=>`<button data-s="${mt}">${nn(it.name)}<small>${it.halt?"zast\xE1vka":"stanica"}</small></button>`).join("")||(G?"<p>Tak\xFA stanicu nepozn\xE1m.</p>":""),ae.hidden=!G};rn.addEventListener("input",Rn),rn.addEventListener("keydown",z=>{z.key==="Enter"&&ae.querySelector("button")?.click(),z.key==="Escape"&&(ae.hidden=!0,rn.blur())}),addEventListener("pointerdown",z=>{z.target.closest(".e-hl")||(ae.hidden=!0)}),ae.addEventListener("click",z=>{let H=z.target.closest("button");if(H){if(ae.hidden=!0,H.dataset.g){let[G,et]=H.dataset.g.split(",").map(Number);if(G<16.5||G>23||et<47.5||et>49.8)return a("Tieto s\xFAradnice s\xFA mimo Slovenska.",!0);Q(G,et,200)}else{let G=u.stations[+H.dataset.s];rn.value=G.name,Z="stanice",xt=u.stations.indexOf(G),Q(G.lon/1e7,G.lat/1e7,260).then(()=>$("hore"))}rn.blur()}});let zn=z=>{r.innerHTML=z,r.open||r.showModal()};r.addEventListener("click",z=>{(z.target===r||z.target.closest("[data-zavri]"))&&r.close()});let qe={spat:Dt,znova:ce,zhora(){F.pitch=F.pitch>1.4?.75:1.56},sever(){F.yaw=0},pomoc(){zn(`<h2>Pomoc</h2><dl class="e-kl">${[["\u013Dav\xE9 tla\u010Didlo a \u0165ahanie","pos\xFAva mapu"],["Prav\xE9 tla\u010Didlo a \u0165ahanie","ot\xE1\u010Da poh\u013Ead"],["Koliesko","pribli\u017Euje k miestu pod kurzorom"],["Klik","vyberie objekt"],["W A S D, \u0161\xEDpky","let nad krajinou, so Shiftom r\xFDchlej\u0161ie"],["Q / E","ot\xE1\u010Danie poh\u013Eadu"],["T / N","poh\u013Ead zhora / na sever"],["F","uk\xE1\u017Ee vybran\xFD objekt zbl\xEDzka"],["Delete","skryje vybran\xFD objekt"],["U","zoznam mojich \xFAprav"],["Prav\xFD panel","stanice v okol\xED poh\u013Eadu, objekty krajiny a tvoje \xFApravy"],["Ctrl+Z / Ctrl+Y","krok sp\xE4\u0165 / znova"],["Esc","zru\u0161\xED v\xFDber"]].filter(([z])=>Ie||!/^(Delete|U|Ctrl.*)$/.test(z)).map(([z,H])=>`<div><dt>${z}</dt><dd>${H}</dd></div>`).join("")}</dl><p>${Ie?"Zmeny sa samy ukladaj\xFA do konceptu. Hr\xE1\u010Di ich uvidia a\u017E po stla\u010Den\xED Zverejni\u0165.":"Mapu si m\xF4\u017Ee\u0161 prezera\u0165 a prep\xEDna\u0165 vrstvy. Upravova\u0165 ju m\xF4\u017Ee len spr\xE1vca."}</p><div class="e-tl"><button data-zavri class="hl">Zavrie\u0165</button><a href="${nn(sn.hraUrl)}" target="_blank" rel="noopener">Otvori\u0165 hru</a>${Ie?`<a href="${nn(sn.adminUrl)}">Administr\xE1cia</a>`:sn.loginUrl?`<a href="${nn(sn.loginUrl)}">Prihl\xE1si\u0165 sa</a>`:""}</div>`)},zverejni(){let z=T.U.size;zn(`<h2>Zverejni\u0165 \xFApravy?</h2><p>Hr\xE1\u010Di po obnoven\xED str\xE1nky uvidia mapu ${z?"s \xFApravami ("+ro(z,"\xFAprava","\xFApravy","\xFAprav")+")":"bez \xFAprav"}. Predo\u0161l\xE1 verzia ostane v hist\xF3rii.</p><label>Pozn\xE1mka<input type="text" maxlength="200" placeholder="napr\xEDklad: Liptovsk\xE1 Tepl\xE1, okolie stanice"></label><div class="e-tl"><button class="hl" data-ok>Zverejni\u0165</button><button data-zavri>Zru\u0161i\u0165</button></div>`),r.querySelector("[data-ok]").onclick=async H=>{H.target.disabled=!0;try{if(await Kt(),Ct)throw new Error(Ct);let G=r.querySelector("input").value;await oo("zverejni",{poznamka:G}),ht.clear(),r.close(),a("Zverejnen\xE9. Hr\xE1\u010Di to uvidia po obnoven\xED str\xE1nky.")}catch(G){a(G.message,!0),H.target.disabled=!1}It()}},async historia(){zn("<h2>Hist\xF3ria</h2><p>Na\u010D\xEDtavam\u2026</p>");try{let z=await oo("historia");zn(`<h2>Hist\xF3ria zverejnen\xED</h2>${z.length?`<p>Star\u0161ia verzia sa vr\xE1ti do konceptu. Hr\xE1\u010Dom sa zmen\xED, a\u017E ke\u010F ju zverejn\xED\u0161.</p><ul class="e-uz">${z.map((H,G)=>`<li><span><b>${nn(H.kedy)}</b> ${ro(H.pocet,"\xFAprava","\xFApravy","\xFAprav")}${G?"":", zverejnen\xE1 teraz"}<small>${nn([H.poznamka,H.kto].filter(Boolean).join(" \xB7 "))}</small></span><button data-v="${H.id}">Vr\xE1ti\u0165</button></li>`).join("")}</ul>`:"<p>E\u0161te si ni\u010D nezverejnil.</p>"}<div class="e-tl"><button data-zavri>Zavrie\u0165</button></div>`),r.querySelectorAll("[data-v]").forEach(H=>{H.onclick=async()=>{if(!H.dataset.ist){H.dataset.ist=1,H.textContent="Naozaj vr\xE1ti\u0165?";return}H.disabled=!0;try{await Kt(),ue(await oo("vrat",{id:+H.dataset.v})),Pe.clear(),p.okolie.obnov(),ft=[],ct=0,Mt(null);for(let G of[...g.loaded.keys()])g.dispose(g.loaded.get(G)),g.loaded.delete(G);R(),O(),It(),r.close(),a("Verzia je v koncepte. Skontroluj ju a zverejni.")}catch(G){a(G.message,!0),H.disabled=!1}}})}catch(z){zn(`<h2>Hist\xF3ria</h2><p>${nn(z.message)}</p><div class="e-tl"><button data-zavri>Zavrie\u0165</button></div>`)}}};fn.addEventListener("click",z=>{let H=z.target.closest("[data-a]");H&&(qe[H.dataset.a](),H.blur())});let Di=()=>{let z=fn.clientWidth,H=fn.clientHeight;l.setPixelRatio(Math.min(2,devicePixelRatio)),l.setSize(z,H,!1),h.aspect=z/H};addEventListener("resize",Di),Di();let ye=0,bn=0,li=0,Sn=e("[data-k=pol]");function Hn(z){if(W){Vt(z),tt(),p.fast=p.miss>30,g.update(A,p.fast?4:1),p.update(h.position,A,d,z),x.update(h.position,p,null),m.update(h.position,z),f.update(A),M.premavka.on&&v.update(A,_,z,d.night),M.ludia.on&&y.update(A,null,z,E);for(let H of f.d.values())H.G&&!H.vr&&(H.vr=1,H.G.traverse(G=>G.layers.set(An.stanice)));for(let H of m.tiles.values())H.layers.set(An.stromy);if(d.u.t.value+=z,bn+=z,bn>.7){bn=0,Math.hypot(A.x-Y.x,A.z-Y.z)>700&&(Y.x=A.x,Y.z=A.z,u.load(A.x,A.z,6e3,B),vt(A.x,A.z,6e3),f.near(sn.okolia||{},A.x,A.z,6e3),O()),!Wt&&!fn.classList.contains("zbal")&&$();let H=T.gps(A.x,A.z),G=null,et=1e9;for(let it of u.stations){let mt=Math.hypot(it.x-A.x,it.z-A.z);mt<et&&(et=mt,G=it)}Sn.textContent=`${Qi(H[1]/1e7,5)} ; ${Qi(H[0]/1e7,5)} \xB7 ${Math.round(A.y+u.raw.h0)} m n. m. \xB7 ${G.name} ${et<950?Math.round(et)+" m":Qi(et/1e3)+" km"}`}if(li+=z,li>2){li=0;let H=T.gps(A.x,A.z),G=`#${(H[1]/1e7).toFixed(5)},${(H[0]/1e7).toFixed(5)},${Math.round(F.d)},${F.yaw.toFixed(2)},${F.pitch.toFixed(2)}`;G!==location.hash&&history.replaceState(null,"",G)}}}let Vn=()=>{tt(),d.update(h,0),l.render(c,h)};function Sr(z){requestAnimationFrame(Sr);let H=Math.min(.1,(z-ye)/1e3||0);ye=z,!sn.test&&(Hn(H),W&&Vn())}e(".e-op input").value=w,e("[data-h]").value=E,p.bezCiest=!M.cesty.on,ue(t),I(),k(),S(),It(),requestAnimationFrame(Sr);let Gn=location.hash.slice(1).split(",").map(Number),Kh=u.stations.find(z=>z.name==="Liptovsk\xE1 Tepl\xE1")||u.stations[0];Gn.length===5&&Gn.every(Number.isFinite)&&Gn[0]>47.5&&Gn[0]<49.8&&Gn[1]>16.5&&Gn[1]<23?(F.yaw=Gn[3],F.pitch=Math.max(.03,Math.min(1.56,Gn[4])),Q(Gn[1],Gn[0],Math.max(6,Math.min(4e3,Gn[2])))):Q(Kh.lon/1e7,Kh.lat/1e7,260),window.MYTNED={net:u,world:g,land:p,trees:x,upr:T,T:A,P:F,V:M,cam:h,prejdi:Q,krok:Hn,kresli:Vn,pod:he,vyber:Mt,skry:ee,spat:Dt,znova:ce,uloz:Kt,sky:d,okolo:Lt,panel:$,cars:v,ludia:y,get vyb(){return Wt},get ready(){return W},rev:D,spinave:nt}}})();
