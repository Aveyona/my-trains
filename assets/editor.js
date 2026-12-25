(()=>{var Ll="170";var hd=0,Rh=1,ud=2;var Vu=1,Dl=2,fi=3,Fi=0,on=1,Ne=2,Ni=0,Ls=1,Do=2,Ch=3,Ph=4,fd=5,ns=100,dd=101,pd=102,md=103,gd=104,xd=200,vd=201,yd=202,_d=203,dc=204,pc=205,Md=206,bd=207,Sd=208,Ed=209,wd=210,Td=211,Ad=212,Rd=213,Cd=214,mc=0,gc=1,xc=2,Ns=3,vc=4,yc=5,_c=6,Mc=7,zl=0,Pd=1,Id=2,ki=0,Ld=1,Dd=2,zd=3,Ul=4,Ud=5,Nd=6,kd=7;var Gu=300,ks=301,Fs=302,bc=303,Sc=304,Qo=306,Xn=1e3,di=1001,Ec=1002,Pn=1003,Fd=1004;var Kr=1005;var ei=1006,Ua=1007;var pi=1008;var xi=1009,Wu=1010,Xu=1011,Ar=1012,Nl=1013,rs=1014,ni=1015,hs=1016,kl=1017,Fl=1018,Os=1020,qu=35902,Yu=1021,Zu=1022,Wn=1023,$u=1024,ju=1025,Ds=1026,Bs=1027,Ol=1028,Bl=1029,Ju=1030,Hl=1031;var Vl=1033,Ro=33776,Co=33777,Po=33778,Io=33779,wc=35840,Tc=35841,Ac=35842,Rc=35843,Cc=36196,Pc=37492,Ic=37496,Lc=37808,Dc=37809,zc=37810,Uc=37811,Nc=37812,kc=37813,Fc=37814,Oc=37815,Bc=37816,Hc=37817,Vc=37818,Gc=37819,Wc=37820,Xc=37821,Lo=36492,qc=36494,Yc=36495,Ku=36283,Zc=36284,$c=36285,jc=36286;var zo=2300,Jc=2301,Na=2302,Ih=2400,Lh=2401,Dh=2402;var Od=3200,Gl=3201;var Wl=0,Bd=1,Ui="",Me="srgb",$s="srgb-linear",ta="linear",_e="srgb";var ms=7680;var zh=519,Hd=512,Vd=513,Gd=514,Qu=515,Wd=516,Xd=517,qd=518,Yd=519,Uh=35044,tf=35048;var Nh="300 es",mi=2e3,Uo=2001,Oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ka=Math.PI/180,Kc=180/Math.PI;function Nr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function Sn(i,t,e){return Math.max(t,Math.min(e,i))}function Zd(i,t){return(i%t+t)%t}function Fa(i,t,e){return(1-e)*i+e*t}function gr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function bn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ie=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ne=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],g=n[5],f=n[8],m=s[0],x=s[3],d=s[6],v=s[1],y=s[4],_=s[7],w=s[2],M=s[5],E=s[8];return r[0]=o*m+a*v+l*w,r[3]=o*x+a*y+l*M,r[6]=o*d+a*_+l*E,r[1]=c*m+h*v+u*w,r[4]=c*x+h*y+u*M,r[7]=c*d+h*_+u*E,r[2]=p*m+g*v+f*w,r[5]=p*x+g*y+f*M,r[8]=p*d+g*_+f*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,p=a*l-h*r,g=c*r-o*l,f=e*u+n*p+s*g;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/f;return t[0]=u*m,t[1]=(s*c-h*n)*m,t[2]=(a*n-s*o)*m,t[3]=p*m,t[4]=(h*e-s*l)*m,t[5]=(s*r-a*e)*m,t[6]=g*m,t[7]=(n*l-c*e)*m,t[8]=(o*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Oa.makeScale(t,e)),this}rotate(t){return this.premultiply(Oa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Oa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Oa=new ne;function ef(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function No(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $d(){let i=No("canvas");return i.style.display="block",i}var kh={};function Er(i){i in kh||(kh[i]=!0,console.warn(i))}function jd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Jd(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Kd(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var me={enabled:!0,workingColorSpace:$s,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===_e&&(i.r=gi(i.r),i.g=gi(i.g),i.b=gi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===_e&&(i.r=zs(i.r),i.g=zs(i.g),i.b=zs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ui?ta:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fh=[.64,.33,.3,.6,.15,.06],Oh=[.2126,.7152,.0722],Bh=[.3127,.329],Hh=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vh=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);me.define({[$s]:{primaries:Fh,whitePoint:Bh,transfer:ta,toXYZ:Hh,fromXYZ:Vh,luminanceCoefficients:Oh,workingColorSpaceConfig:{unpackColorSpace:Me},outputColorSpaceConfig:{drawingBufferColorSpace:Me}},[Me]:{primaries:Fh,whitePoint:Bh,transfer:_e,toXYZ:Hh,fromXYZ:Vh,luminanceCoefficients:Oh,outputColorSpaceConfig:{drawingBufferColorSpace:Me}}});var gs,Qc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{gs===void 0&&(gs=No("canvas")),gs.width=t.width,gs.height=t.height;let n=gs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=gs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=No("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(gi(e[n]/255)*255):e[n]=gi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qd=0,ko=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Nr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ba(s[o].image)):r.push(Ba(s[o]))}else r=Ba(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ba(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var tp=0,En=class i extends Oi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=di,s=di,r=ei,o=pi,a=Wn,l=xi,c=i.DEFAULT_ANISOTROPY,h=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Nr(),this.name="",this.source=new ko(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xn:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case Ec:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xn:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case Ec:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=Gu;En.DEFAULT_ANISOTROPY=1;var Ee=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],g=l[5],f=l[9],m=l[2],x=l[6],d=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-m)<.01&&Math.abs(f-x)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+m)<.1&&Math.abs(f+x)<.1&&Math.abs(c+g+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(g+1)/2,w=(d+1)/2,M=(h+p)/4,E=(u+m)/4,T=(f+x)/4;return y>_&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=M/n,r=E/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=M/s,r=T/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=E/r,s=T/r),this.set(n,s,r,e),this}let v=Math.sqrt((x-f)*(x-f)+(u-m)*(u-m)+(p-h)*(p-h));return Math.abs(v)<.001&&(v=1),this.x=(x-f)/v,this.y=(u-m)/v,this.z=(p-h)/v,this.w=Math.acos((c+g+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tl=class extends Oi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new En(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ko(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends tl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Fo=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var el=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],p=r[o+0],g=r[o+1],f=r[o+2],m=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=p,t[e+1]=g,t[e+2]=f,t[e+3]=m;return}if(u!==m||l!==p||c!==g||h!==f){let x=1-a,d=l*p+c*g+h*f+u*m,v=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let w=Math.sqrt(y),M=Math.atan2(w,d*v);x=Math.sin(x*M)/w,a=Math.sin(a*M)/w}let _=a*v;if(l=l*x+p*_,c=c*x+g*_,h=h*x+f*_,u=u*x+m*_,x===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],p=r[o+1],g=r[o+2],f=r[o+3];return t[e]=a*f+h*u+l*g-c*p,t[e+1]=l*f+h*p+c*u-a*g,t[e+2]=c*f+h*g+a*p-l*u,t[e+3]=h*f-a*u-l*p-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),p=l(n/2),g=l(s/2),f=l(r/2);switch(o){case"XYZ":this._x=p*h*u+c*g*f,this._y=c*g*u-p*h*f,this._z=c*h*f+p*g*u,this._w=c*h*u-p*g*f;break;case"YXZ":this._x=p*h*u+c*g*f,this._y=c*g*u-p*h*f,this._z=c*h*f-p*g*u,this._w=c*h*u+p*g*f;break;case"ZXY":this._x=p*h*u-c*g*f,this._y=c*g*u+p*h*f,this._z=c*h*f+p*g*u,this._w=c*h*u-p*g*f;break;case"ZYX":this._x=p*h*u-c*g*f,this._y=c*g*u+p*h*f,this._z=c*h*f-p*g*u,this._w=c*h*u+p*g*f;break;case"YZX":this._x=p*h*u+c*g*f,this._y=c*g*u+p*h*f,this._z=c*h*f-p*g*u,this._w=c*h*u-p*g*f;break;case"XZY":this._x=p*h*u-c*g*f,this._y=c*g*u-p*h*f,this._z=c*h*f+p*g*u,this._w=c*h*u+p*g*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=n+a+u;if(p>0){let g=.5/Math.sqrt(p+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(o-s)*g}else if(n>a&&n>u){let g=2*Math.sqrt(1+n-a-u);this._w=(h-l)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+c)/g}else if(a>u){let g=2*Math.sqrt(1+a-n-u);this._w=(r-c)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+u-n-a);this._w=(o-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Sn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let g=1-e;return this._w=g*o+e*this._w,this._x=g*n+e*this._x,this._y=g*s+e*this._y,this._z=g*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=o*u+this._w*p,this._x=n*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ha.copy(this).projectOnVector(t),this.sub(Ha)}reflect(t){return this.sub(Ha.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ha=new X,Gh=new Fe,vi=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Bn):Bn.fromBufferAttribute(r,o),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qr.copy(n.boundingBox)),Qr.applyMatrix4(t.matrixWorld),this.union(Qr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xr),to.subVectors(this.max,xr),xs.subVectors(t.a,xr),vs.subVectors(t.b,xr),ys.subVectors(t.c,xr),Ci.subVectors(vs,xs),Pi.subVectors(ys,vs),$i.subVectors(xs,ys);let e=[0,-Ci.z,Ci.y,0,-Pi.z,Pi.y,0,-$i.z,$i.y,Ci.z,0,-Ci.x,Pi.z,0,-Pi.x,$i.z,0,-$i.x,-Ci.y,Ci.x,0,-Pi.y,Pi.x,0,-$i.y,$i.x,0];return!Va(e,xs,vs,ys,to)||(e=[1,0,0,0,1,0,0,0,1],!Va(e,xs,vs,ys,to))?!1:(eo.crossVectors(Ci,Pi),e=[eo.x,eo.y,eo.z],Va(e,xs,vs,ys,to))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ai=[new X,new X,new X,new X,new X,new X,new X,new X],Bn=new X,Qr=new vi,xs=new X,vs=new X,ys=new X,Ci=new X,Pi=new X,$i=new X,xr=new X,to=new X,eo=new X,ji=new X;function Va(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ji.fromArray(i,r);let a=s.x*Math.abs(ji.x)+s.y*Math.abs(ji.y)+s.z*Math.abs(ji.z),l=t.dot(ji),c=e.dot(ji),h=n.dot(ji);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ep=new vi,vr=new X,Ga=new X,Dn=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ep.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vr.subVectors(t,this.center);let e=vr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(vr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ga.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vr.copy(t.center).add(Ga)),this.expandByPoint(vr.copy(t.center).sub(Ga))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ci=new X,Wa=new X,no=new X,Ii=new X,Xa=new X,io=new X,qa=new X,Hs=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Wa.copy(t).add(e).multiplyScalar(.5),no.copy(e).sub(t).normalize(),Ii.copy(this.origin).sub(Wa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(no),a=Ii.dot(this.direction),l=-Ii.dot(no),c=Ii.lengthSq(),h=Math.abs(1-o*o),u,p,g,f;if(h>0)if(u=o*l-a,p=o*a-l,f=r*h,u>=0)if(p>=-f)if(p<=f){let m=1/h;u*=m,p*=m,g=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=r,u=Math.max(0,-(o*p+a)),g=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(o*p+a)),g=-u*u+p*(p+2*l)+c;else p<=-f?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),g=-u*u+p*(p+2*l)+c):p<=f?(u=0,p=Math.min(Math.max(-r,-l),r),g=p*(p+2*l)+c):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),g=-u*u+p*(p+2*l)+c);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),g=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Wa).addScaledVector(no,p),g}intersectSphere(t,e){ci.subVectors(t.center,this.origin);let n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,n,s,r){Xa.subVectors(e,t),io.subVectors(n,t),qa.crossVectors(Xa,io);let o=this.direction.dot(qa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ii.subVectors(this.origin,t);let l=a*this.direction.dot(io.crossVectors(Ii,io));if(l<0)return null;let c=a*this.direction.dot(Xa.cross(Ii));if(c<0||l+c>o)return null;let h=-a*Ii.dot(qa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},te=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,p,g,f,m,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,p,g,f,m,x)}set(t,e,n,s,r,o,a,l,c,h,u,p,g,f,m,x){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=p,d[3]=g,d[7]=f,d[11]=m,d[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/_s.setFromMatrixColumn(t,0).length(),r=1/_s.setFromMatrixColumn(t,1).length(),o=1/_s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=o*h,g=o*u,f=a*h,m=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=g+f*c,e[5]=p-m*c,e[9]=-a*l,e[2]=m-p*c,e[6]=f+g*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,g=l*u,f=c*h,m=c*u;e[0]=p+m*a,e[4]=f*a-g,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=g*a-f,e[6]=m+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,g=l*u,f=c*h,m=c*u;e[0]=p-m*a,e[4]=-o*u,e[8]=f+g*a,e[1]=g+f*a,e[5]=o*h,e[9]=m-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,g=o*u,f=a*h,m=a*u;e[0]=l*h,e[4]=f*c-g,e[8]=p*c+m,e[1]=l*u,e[5]=m*c+p,e[9]=g*c-f,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,g=o*c,f=a*l,m=a*c;e[0]=l*h,e[4]=m-p*u,e[8]=f*u+g,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=g*u+f,e[10]=p-m*u}else if(t.order==="XZY"){let p=o*l,g=o*c,f=a*l,m=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+m,e[5]=o*h,e[9]=g*u-f,e[2]=f*u-g,e[6]=a*h,e[10]=m*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(np,t,ip)}lookAt(t,e,n){let s=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Li.crossVectors(n,Rn),Li.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Li.crossVectors(n,Rn)),Li.normalize(),so.crossVectors(Rn,Li),s[0]=Li.x,s[4]=so.x,s[8]=Rn.x,s[1]=Li.y,s[5]=so.y,s[9]=Rn.y,s[2]=Li.z,s[6]=so.z,s[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],g=n[13],f=n[2],m=n[6],x=n[10],d=n[14],v=n[3],y=n[7],_=n[11],w=n[15],M=s[0],E=s[4],T=s[8],S=s[12],b=s[1],C=s[5],U=s[9],I=s[13],R=s[2],k=s[6],P=s[10],L=s[14],A=s[3],F=s[7],G=s[11],W=s[15];return r[0]=o*M+a*b+l*R+c*A,r[4]=o*E+a*C+l*k+c*F,r[8]=o*T+a*U+l*P+c*G,r[12]=o*S+a*I+l*L+c*W,r[1]=h*M+u*b+p*R+g*A,r[5]=h*E+u*C+p*k+g*F,r[9]=h*T+u*U+p*P+g*G,r[13]=h*S+u*I+p*L+g*W,r[2]=f*M+m*b+x*R+d*A,r[6]=f*E+m*C+x*k+d*F,r[10]=f*T+m*U+x*P+d*G,r[14]=f*S+m*I+x*L+d*W,r[3]=v*M+y*b+_*R+w*A,r[7]=v*E+y*C+_*k+w*F,r[11]=v*T+y*U+_*P+w*G,r[15]=v*S+y*I+_*L+w*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],g=t[14],f=t[3],m=t[7],x=t[11],d=t[15];return f*(+r*l*u-s*c*u-r*a*p+n*c*p+s*a*g-n*l*g)+m*(+e*l*g-e*c*p+r*o*p-s*o*g+s*c*h-r*l*h)+x*(+e*c*u-e*a*g-r*o*u+n*o*g+r*a*h-n*c*h)+d*(-s*a*h-e*l*u+e*a*p+s*o*u-n*o*p+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],g=t[11],f=t[12],m=t[13],x=t[14],d=t[15],v=u*x*c-m*p*c+m*l*g-a*x*g-u*l*d+a*p*d,y=f*p*c-h*x*c-f*l*g+o*x*g+h*l*d-o*p*d,_=h*m*c-f*u*c+f*a*g-o*m*g-h*a*d+o*u*d,w=f*u*l-h*m*l-f*a*p+o*m*p+h*a*x-o*u*x,M=e*v+n*y+s*_+r*w;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/M;return t[0]=v*E,t[1]=(m*p*r-u*x*r-m*s*g+n*x*g+u*s*d-n*p*d)*E,t[2]=(a*x*r-m*l*r+m*s*c-n*x*c-a*s*d+n*l*d)*E,t[3]=(u*l*r-a*p*r-u*s*c+n*p*c+a*s*g-n*l*g)*E,t[4]=y*E,t[5]=(h*x*r-f*p*r+f*s*g-e*x*g-h*s*d+e*p*d)*E,t[6]=(f*l*r-o*x*r-f*s*c+e*x*c+o*s*d-e*l*d)*E,t[7]=(o*p*r-h*l*r+h*s*c-e*p*c-o*s*g+e*l*g)*E,t[8]=_*E,t[9]=(f*u*r-h*m*r-f*n*g+e*m*g+h*n*d-e*u*d)*E,t[10]=(o*m*r-f*a*r+f*n*c-e*m*c-o*n*d+e*a*d)*E,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*g-e*a*g)*E,t[12]=w*E,t[13]=(h*m*s-f*u*s+f*n*p-e*m*p-h*n*x+e*u*x)*E,t[14]=(f*a*s-o*m*s-f*n*l+e*m*l+o*n*x-e*a*x)*E,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*p+e*a*p)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,p=r*c,g=r*h,f=r*u,m=o*h,x=o*u,d=a*u,v=l*c,y=l*h,_=l*u,w=n.x,M=n.y,E=n.z;return s[0]=(1-(m+d))*w,s[1]=(g+_)*w,s[2]=(f-y)*w,s[3]=0,s[4]=(g-_)*M,s[5]=(1-(p+d))*M,s[6]=(x+v)*M,s[7]=0,s[8]=(f+y)*E,s[9]=(x-v)*E,s[10]=(1-(p+m))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=_s.set(s[0],s[1],s[2]).length(),o=_s.set(s[4],s[5],s[6]).length(),a=_s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Hn.copy(this);let c=1/r,h=1/o,u=1/a;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=u,Hn.elements[9]*=u,Hn.elements[10]*=u,e.setFromRotationMatrix(Hn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=mi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),g,f;if(a===mi)g=-(o+r)/(o-r),f=-2*o*r/(o-r);else if(a===Uo)g=-o/(o-r),f=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=mi){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),p=(e+t)*c,g=(n+s)*h,f,m;if(a===mi)f=(o+r)*u,m=-2*u;else if(a===Uo)f=r*u,m=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-g,l[2]=0,l[6]=0,l[10]=m,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},_s=new X,Hn=new te,np=new X(0,0,0),ip=new X(1,1,1),Li=new X,so=new X,Rn=new X,Wh=new te,Xh=new Fe,Ye=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Sn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Sn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,g),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Sn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Sn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-Sn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Wh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xh.setFromEuler(this),this.setFromQuaternion(Xh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ye.DEFAULT_ORDER="XYZ";var Rr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},sp=0,qh=new X,Ms=new Fe,li=new te,ro=new X,yr=new X,rp=new X,op=new Fe,Yh=new X(1,0,0),Zh=new X(0,1,0),$h=new X(0,0,1),jh={type:"added"},ap={type:"removed"},bs={type:"childadded",child:null},Ya={type:"childremoved",child:null},$e=class i extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new Ye,n=new Fe,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new te},normalMatrix:{value:new ne}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.premultiply(Ms),this}rotateX(t){return this.rotateOnAxis(Yh,t)}rotateY(t){return this.rotateOnAxis(Zh,t)}rotateZ(t){return this.rotateOnAxis($h,t)}translateOnAxis(t,e){return qh.copy(t).applyQuaternion(this.quaternion),this.position.add(qh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yh,t)}translateY(t){return this.translateOnAxis(Zh,t)}translateZ(t){return this.translateOnAxis($h,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ro.copy(t):ro.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(yr,ro,this.up):li.lookAt(ro,yr,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),Ms.setFromRotationMatrix(li),this.quaternion.premultiply(Ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jh),bs.child=t,this.dispatchEvent(bs),bs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ap),Ya.child=t,this.dispatchEvent(Ya),Ya.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jh),bs.child=t,this.dispatchEvent(bs),bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,t,rp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,op,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),p=o(t.skeletons),g=o(t.animations),f=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),g.length>0&&(n.animations=g),f.length>0&&(n.nodes=f)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};$e.DEFAULT_UP=new X(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vn=new X,hi=new X,Za=new X,ui=new X,Ss=new X,Es=new X,Jh=new X,$a=new X,ja=new X,Ja=new X,Ka=new Ee,Qa=new Ee,tc=new Ee,is=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Vn.subVectors(t,e),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Vn.subVectors(s,e),hi.subVectors(n,e),Za.subVectors(t,e);let o=Vn.dot(Vn),a=Vn.dot(hi),l=Vn.dot(Za),c=hi.dot(hi),h=hi.dot(Za),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,g=(c*l-a*h)*p,f=(o*h-a*l)*p;return r.set(1-g-f,f,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(o,ui.y),l.addScaledVector(a,ui.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ka.setScalar(0),Qa.setScalar(0),tc.setScalar(0),Ka.fromBufferAttribute(t,e),Qa.fromBufferAttribute(t,n),tc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ka,r.x),o.addScaledVector(Qa,r.y),o.addScaledVector(tc,r.z),o}static isFrontFacing(t,e,n,s){return Vn.subVectors(n,e),hi.subVectors(t,e),Vn.cross(hi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Vn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ss.subVectors(s,n),Es.subVectors(r,n),$a.subVectors(t,n);let l=Ss.dot($a),c=Es.dot($a);if(l<=0&&c<=0)return e.copy(n);ja.subVectors(t,s);let h=Ss.dot(ja),u=Es.dot(ja);if(h>=0&&u<=h)return e.copy(s);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ss,o);Ja.subVectors(t,r);let g=Ss.dot(Ja),f=Es.dot(Ja);if(f>=0&&g<=f)return e.copy(r);let m=g*c-l*f;if(m<=0&&c>=0&&f<=0)return a=c/(c-f),e.copy(n).addScaledVector(Es,a);let x=h*f-g*u;if(x<=0&&u-h>=0&&g-f>=0)return Jh.subVectors(r,s),a=(u-h)/(u-h+(g-f)),e.copy(s).addScaledVector(Jh,a);let d=1/(x+m+p);return o=m*d,a=p*d,e.copy(n).addScaledVector(Ss,o).addScaledVector(Es,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},oo={h:0,s:0,l:0};function ec(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=Zd(t,1),e=Sn(e,0,1),n=Sn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ec(o,r,t+1/3),this.g=ec(o,r,t),this.b=ec(o,r,t-1/3)}return me.toWorkingColorSpace(this,s),this}setStyle(t,e=Me){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Me){let n=nf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}copyLinearToSRGB(t){return this.r=zs(t.r),this.g=zs(t.g),this.b=zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Me){return me.fromWorkingColorSpace(rn.copy(this),t),Math.round(Sn(rn.r*255,0,255))*65536+Math.round(Sn(rn.g*255,0,255))*256+Math.round(Sn(rn.b*255,0,255))}getHexString(t=Me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.fromWorkingColorSpace(rn.copy(this),e);let n=rn.r,s=rn.g,r=rn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.fromWorkingColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=Me){me.fromWorkingColorSpace(rn.copy(this),t);let e=rn.r,n=rn.g,s=rn.b;return t!==Me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(oo);let n=Fa(Di.h,oo.h,e),s=Fa(Di.s,oo.s,e),r=Fa(Di.l,oo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new zt;zt.NAMES=nf;var cp=0,Yn=class extends Oi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Nr(),this.name="",this.blending=Ls,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dc,this.blendDst=pc,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ls&&(n.blending=this.blending),this.side!==Fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==dc&&(n.blendSrc=this.blendSrc),this.blendDst!==pc&&(n.blendDst=this.blendDst),this.blendEquation!==ns&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ns&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Le=class extends Yn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.combine=zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ue=new X,ao=new ie,ke=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Uh,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ao.fromBufferAttribute(this,e),ao.applyMatrix3(t),this.setXY(e,ao.x,ao.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=gr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=bn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gr(e,this.array)),e}setX(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gr(e,this.array)),e}setY(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gr(e,this.array)),e}setW(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=bn(e,this.array),n=bn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=bn(e,this.array),n=bn(n,this.array),s=bn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=bn(e,this.array),n=bn(n,this.array),s=bn(s,this.array),r=bn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Uh&&(t.usage=this.usage),t}};var Oo=class extends ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Bo=class extends ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Et=class extends ke{constructor(t,e,n){super(new Float32Array(t),e,n)}},lp=0,Ln=new te,nc=new $e,ws=new X,Cn=new vi,_r=new vi,qe=new X,se=class i extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ef(t)?Bo:Oo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,n){return Ln.makeTranslation(t,e,n),this.applyMatrix4(Ln),this}scale(t,e,n){return Ln.makeScale(t,e,n),this.applyMatrix4(Ln),this}lookAt(t){return nc.lookAt(t),nc.updateMatrix(),this.applyMatrix4(nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Et(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];_r.setFromBufferAttribute(a),this.morphTargetsRelative?(qe.addVectors(Cn.min,_r.min),Cn.expandByPoint(qe),qe.addVectors(Cn.max,_r.max),Cn.expandByPoint(qe)):(Cn.expandByPoint(_r.min),Cn.expandByPoint(_r.max))}Cn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)qe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(qe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)qe.fromBufferAttribute(a,c),l&&(ws.fromBufferAttribute(t,c),qe.add(ws)),s=Math.max(s,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ke(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new X,l[T]=new X;let c=new X,h=new X,u=new X,p=new ie,g=new ie,f=new ie,m=new X,x=new X;function d(T,S,b){c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,b),p.fromBufferAttribute(r,T),g.fromBufferAttribute(r,S),f.fromBufferAttribute(r,b),h.sub(c),u.sub(c),g.sub(p),f.sub(p);let C=1/(g.x*f.y-f.x*g.y);isFinite(C)&&(m.copy(h).multiplyScalar(f.y).addScaledVector(u,-g.y).multiplyScalar(C),x.copy(u).multiplyScalar(g.x).addScaledVector(h,-f.x).multiplyScalar(C),a[T].add(m),a[S].add(m),a[b].add(m),l[T].add(x),l[S].add(x),l[b].add(x))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let T=0,S=v.length;T<S;++T){let b=v[T],C=b.start,U=b.count;for(let I=C,R=C+U;I<R;I+=3)d(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let y=new X,_=new X,w=new X,M=new X;function E(T){w.fromBufferAttribute(s,T),M.copy(w);let S=a[T];y.copy(S),y.sub(w.multiplyScalar(w.dot(S))).normalize(),_.crossVectors(M,S);let C=_.dot(l[T])<0?-1:1;o.setXYZW(T,y.x,y.y,y.z,C)}for(let T=0,S=v.length;T<S;++T){let b=v[T],C=b.start,U=b.count;for(let I=C,R=C+U;I<R;I+=3)E(t.getX(I+0)),E(t.getX(I+1)),E(t.getX(I+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,g=n.count;p<g;p++)n.setXYZ(p,0,0,0);let s=new X,r=new X,o=new X,a=new X,l=new X,c=new X,h=new X,u=new X;if(t)for(let p=0,g=t.count;p<g;p+=3){let f=t.getX(p+0),m=t.getX(p+1),x=t.getX(p+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,x),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,f),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),a.add(h),l.add(h),c.add(h),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let p=0,g=e.count;p<g;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h),g=0,f=0;for(let m=0,x=l.length;m<x;m++){a.isInterleavedBufferAttribute?g=l[m]*a.data.stride+a.offset:g=l[m]*h;for(let d=0;d<h;d++)p[f++]=c[g++]}return new ke(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let p=c[h],g=t(p,n);l.push(g)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let g=c[u];h.push(g.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,g=u.length;p<g;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kh=new te,Ji=new Hs,co=new Dn,Qh=new X,lo=new X,ho=new X,uo=new X,ic=new X,fo=new X,tu=new X,po=new X,Gt=class extends $e{constructor(t=new se,e=new Le){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){fo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(ic.fromBufferAttribute(u,t),o?fo.addScaledVector(ic,h):fo.addScaledVector(ic.sub(e),h))}e.add(fo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(r),Ji.copy(t.ray).recast(t.near),!(co.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(co,Qh)===null||Ji.origin.distanceToSquared(Qh)>(t.far-t.near)**2))&&(Kh.copy(r).invert(),Ji.copy(t.ray).applyMatrix4(Kh),!(n.boundingBox!==null&&Ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ji)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,m=p.length;f<m;f++){let x=p[f],d=o[x.materialIndex],v=Math.max(x.start,g.start),y=Math.min(a.count,Math.min(x.start+x.count,g.start+g.count));for(let _=v,w=y;_<w;_+=3){let M=a.getX(_),E=a.getX(_+1),T=a.getX(_+2);s=mo(this,d,t,n,c,h,u,M,E,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let f=Math.max(0,g.start),m=Math.min(a.count,g.start+g.count);for(let x=f,d=m;x<d;x+=3){let v=a.getX(x),y=a.getX(x+1),_=a.getX(x+2);s=mo(this,o,t,n,c,h,u,v,y,_),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let f=0,m=p.length;f<m;f++){let x=p[f],d=o[x.materialIndex],v=Math.max(x.start,g.start),y=Math.min(l.count,Math.min(x.start+x.count,g.start+g.count));for(let _=v,w=y;_<w;_+=3){let M=_,E=_+1,T=_+2;s=mo(this,d,t,n,c,h,u,M,E,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let f=Math.max(0,g.start),m=Math.min(l.count,g.start+g.count);for(let x=f,d=m;x<d;x+=3){let v=x,y=x+1,_=x+2;s=mo(this,o,t,n,c,h,u,v,y,_),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function hp(i,t,e,n,s,r,o,a){let l;if(t.side===on?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Fi,a),l===null)return null;po.copy(a),po.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(po);return c<e.near||c>e.far?null:{distance:c,point:po.clone(),object:i}}function mo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,lo),i.getVertexPosition(l,ho),i.getVertexPosition(c,uo);let h=hp(i,t,e,n,lo,ho,uo,tu);if(h){let u=new X;is.getBarycoord(tu,lo,ho,uo,u),s&&(h.uv=is.getInterpolatedAttribute(s,a,l,c,u,new ie)),r&&(h.uv1=is.getInterpolatedAttribute(r,a,l,c,u,new ie)),o&&(h.normal=is.getInterpolatedAttribute(o,a,l,c,u,new X),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new X,materialIndex:0};is.getNormal(lo,ho,uo,p.normal),h.face=p,h.barycoord=u}return h}var pn=class i extends se{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],p=0,g=0;f("z","y","x",-1,-1,n,e,t,o,r,0),f("z","y","x",1,-1,n,e,-t,o,r,1),f("x","z","y",1,1,t,n,e,s,o,2),f("x","z","y",1,-1,t,n,-e,s,o,3),f("x","y","z",1,-1,t,e,n,s,r,4),f("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(u,2));function f(m,x,d,v,y,_,w,M,E,T,S){let b=_/E,C=w/T,U=_/2,I=w/2,R=M/2,k=E+1,P=T+1,L=0,A=0,F=new X;for(let G=0;G<P;G++){let W=G*C-I;for(let K=0;K<k;K++){let tt=K*b-U;F[m]=tt*v,F[x]=W*y,F[d]=R,c.push(F.x,F.y,F.z),F[m]=0,F[x]=0,F[d]=M>0?1:-1,h.push(F.x,F.y,F.z),u.push(K/E),u.push(1-G/T),L+=1}}for(let G=0;G<T;G++)for(let W=0;W<E;W++){let K=p+W+k*G,tt=p+W+k*(G+1),B=p+(W+1)+k*(G+1),Q=p+(W+1)+k*G;l.push(K,tt,Q),l.push(tt,B,Q),A+=6}a.addGroup(g,A,S),g+=A,p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Vs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function fn(i){let t={};for(let e=0;e<i.length;e++){let n=Vs(i[e]);for(let s in n)t[s]=n[s]}return t}function up(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function sf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var fp={clone:Vs,merge:fn},dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zn=class extends Yn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dp,this.fragmentShader=pp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vs(t.uniforms),this.uniformsGroups=up(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ho=class extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=mi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zi=new X,eu=new ie,nu=new ie,dn=class extends Ho{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Kc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ka*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Kc*2*Math.atan(Math.tan(ka*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zi.x,zi.y).multiplyScalar(-t/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-t/zi.z)}getViewSize(t,e){return this.getViewBounds(t,eu,nu),e.subVectors(nu,eu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ka*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ts=-90,As=1,nl=class extends $e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(Ts,As,t,e);s.layers=this.layers,this.add(s);let r=new dn(Ts,As,t,e);r.layers=this.layers,this.add(r);let o=new dn(Ts,As,t,e);o.layers=this.layers,this.add(o);let a=new dn(Ts,As,t,e);a.layers=this.layers,this.add(a);let l=new dn(Ts,As,t,e);l.layers=this.layers,this.add(l);let c=new dn(Ts,As,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Uo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=m,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,p,g),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Vo=class extends En{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ks,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},il=class extends qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Vo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ei}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pn(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:Ni});r.uniforms.tEquirect.value=e;let o=new Gt(s,r),a=e.minFilter;return e.minFilter===pi&&(e.minFilter=ei),new nl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},sc=new X,mp=new X,gp=new ne,Gn=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=sc.subVectors(n,e).cross(mp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(sc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||gp.getNormalMatrix(t),s=this.coplanarPoint(sc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ki=new Dn,go=new X,Cr=class{constructor(t=new Gn,e=new Gn,n=new Gn,s=new Gn,r=new Gn,o=new Gn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],p=s[7],g=s[8],f=s[9],m=s[10],x=s[11],d=s[12],v=s[13],y=s[14],_=s[15];if(n[0].setComponents(l-r,p-c,x-g,_-d).normalize(),n[1].setComponents(l+r,p+c,x+g,_+d).normalize(),n[2].setComponents(l+o,p+h,x+f,_+v).normalize(),n[3].setComponents(l-o,p-h,x-f,_-v).normalize(),n[4].setComponents(l-a,p-u,x-m,_-y).normalize(),e===mi)n[5].setComponents(l+a,p+u,x+m,_+y).normalize();else if(e===Uo)n[5].setComponents(a,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(t){return Ki.center.set(0,0,0),Ki.radius=.7071067811865476,Ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(go.x=s.normal.x>0?t.max.x:t.min.x,go.y=s.normal.y>0?t.max.y:t.min.y,go.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(go)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function rf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function xp(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),a.onUploadCallback();let g;if(c instanceof Float32Array)g=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=i.SHORT;else if(c instanceof Uint32Array)g=i.UNSIGNED_INT;else if(c instanceof Int32Array)g=i.INT;else if(c instanceof Int8Array)g=i.BYTE;else if(c instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((g,f)=>g.start-f.start);let p=0;for(let g=1;g<u.length;g++){let f=u[p],m=u[g];m.start<=f.start+f.count+1?f.count=Math.max(f.count,m.start+m.count-f.start):(++p,u[p]=m)}u.length=p+1;for(let g=0,f=u.length;g<f;g++){let m=u[g];i.bufferSubData(c,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var an=class i extends se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,p=e/l,g=[],f=[],m=[],x=[];for(let d=0;d<h;d++){let v=d*p-o;for(let y=0;y<c;y++){let _=y*u-r;f.push(_,-v,0),m.push(0,0,1),x.push(y/a),x.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<a;v++){let y=v+c*d,_=v+c*(d+1),w=v+1+c*(d+1),M=v+1+c*d;g.push(y,_,M),g.push(_,w,M)}this.setIndex(g),this.setAttribute("position",new Et(f,3)),this.setAttribute("normal",new Et(m,3)),this.setAttribute("uv",new Et(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},vp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yp=`#ifdef USE_ALPHAHASH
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
#endif`,_p=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ep=`#ifdef USE_AOMAP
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
#endif`,wp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tp=`#ifdef USE_BATCHING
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
#endif`,Ap=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ip=`#ifdef USE_IRIDESCENCE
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
#endif`,Lp=`#ifdef USE_BUMPMAP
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
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hp=`#define PI 3.141592653589793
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
} // validated`,Vp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gp=`vec3 transformedNormal = objectNormal;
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
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zp="gl_FragColor = linearToOutputTexel( gl_FragColor );",$p=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r0=`#ifdef USE_GRADIENTMAP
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
}`,o0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,l0=`uniform bool receiveShadow;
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
#endif`,h0=`#ifdef USE_ENVMAP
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
#endif`,u0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m0=`PhysicalMaterial material;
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
#endif`,g0=`struct PhysicalMaterial {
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
}`,x0=`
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
#endif`,v0=`#if defined( RE_IndirectDiffuse )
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
#endif`,y0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,M0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,w0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,T0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,A0=`#if defined( USE_POINTS_UV )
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
#endif`,R0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,C0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,I0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,L0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`#ifdef USE_MORPHTARGETS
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
#endif`,z0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,N0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,k0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,B0=`#ifdef USE_NORMALMAP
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
#endif`,H0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,G0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,W0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,X0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Y0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Z0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,j0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,J0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,K0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,em=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nm=`float getShadowMask() {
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
}`,im=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sm=`#ifdef USE_SKINNING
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
#endif`,rm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,om=`#ifdef USE_SKINNING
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
#endif`,am=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,um=`#ifdef USE_TRANSMISSION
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
#endif`,fm=`#ifdef USE_TRANSMISSION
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vm=`uniform sampler2D t2D;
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_m=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`#include <common>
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
}`,Em=`#if DEPTH_PACKING == 3200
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
}`,wm=`#define DISTANCE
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
}`,Tm=`#define DISTANCE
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`uniform float scale;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Im=`#include <common>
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Dm=`#define LAMBERT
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
}`,zm=`#define LAMBERT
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
}`,Um=`#define MATCAP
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
}`,Nm=`#define MATCAP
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
}`,km=`#define NORMAL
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
}`,Fm=`#define NORMAL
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
}`,Om=`#define PHONG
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
}`,Bm=`#define PHONG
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
}`,Hm=`#define STANDARD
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
}`,Vm=`#define STANDARD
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
}`,Gm=`#define TOON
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
}`,Wm=`#define TOON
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
}`,Xm=`uniform float size;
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
}`,qm=`uniform vec3 diffuse;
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
}`,Ym=`#include <common>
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
}`,Zm=`uniform vec3 color;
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
}`,$m=`uniform float rotation;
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
}`,jm=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:vp,alphahash_pars_fragment:yp,alphamap_fragment:_p,alphamap_pars_fragment:Mp,alphatest_fragment:bp,alphatest_pars_fragment:Sp,aomap_fragment:Ep,aomap_pars_fragment:wp,batching_pars_vertex:Tp,batching_vertex:Ap,begin_vertex:Rp,beginnormal_vertex:Cp,bsdfs:Pp,iridescence_fragment:Ip,bumpmap_pars_fragment:Lp,clipping_planes_fragment:Dp,clipping_planes_pars_fragment:zp,clipping_planes_pars_vertex:Up,clipping_planes_vertex:Np,color_fragment:kp,color_pars_fragment:Fp,color_pars_vertex:Op,color_vertex:Bp,common:Hp,cube_uv_reflection_fragment:Vp,defaultnormal_vertex:Gp,displacementmap_pars_vertex:Wp,displacementmap_vertex:Xp,emissivemap_fragment:qp,emissivemap_pars_fragment:Yp,colorspace_fragment:Zp,colorspace_pars_fragment:$p,envmap_fragment:jp,envmap_common_pars_fragment:Jp,envmap_pars_fragment:Kp,envmap_pars_vertex:Qp,envmap_physical_pars_fragment:h0,envmap_vertex:t0,fog_vertex:e0,fog_pars_vertex:n0,fog_fragment:i0,fog_pars_fragment:s0,gradientmap_pars_fragment:r0,lightmap_pars_fragment:o0,lights_lambert_fragment:a0,lights_lambert_pars_fragment:c0,lights_pars_begin:l0,lights_toon_fragment:u0,lights_toon_pars_fragment:f0,lights_phong_fragment:d0,lights_phong_pars_fragment:p0,lights_physical_fragment:m0,lights_physical_pars_fragment:g0,lights_fragment_begin:x0,lights_fragment_maps:v0,lights_fragment_end:y0,logdepthbuf_fragment:_0,logdepthbuf_pars_fragment:M0,logdepthbuf_pars_vertex:b0,logdepthbuf_vertex:S0,map_fragment:E0,map_pars_fragment:w0,map_particle_fragment:T0,map_particle_pars_fragment:A0,metalnessmap_fragment:R0,metalnessmap_pars_fragment:C0,morphinstance_vertex:P0,morphcolor_vertex:I0,morphnormal_vertex:L0,morphtarget_pars_vertex:D0,morphtarget_vertex:z0,normal_fragment_begin:U0,normal_fragment_maps:N0,normal_pars_fragment:k0,normal_pars_vertex:F0,normal_vertex:O0,normalmap_pars_fragment:B0,clearcoat_normal_fragment_begin:H0,clearcoat_normal_fragment_maps:V0,clearcoat_pars_fragment:G0,iridescence_pars_fragment:W0,opaque_fragment:X0,packing:q0,premultiplied_alpha_fragment:Y0,project_vertex:Z0,dithering_fragment:$0,dithering_pars_fragment:j0,roughnessmap_fragment:J0,roughnessmap_pars_fragment:K0,shadowmap_pars_fragment:Q0,shadowmap_pars_vertex:tm,shadowmap_vertex:em,shadowmask_pars_fragment:nm,skinbase_vertex:im,skinning_pars_vertex:sm,skinning_vertex:rm,skinnormal_vertex:om,specularmap_fragment:am,specularmap_pars_fragment:cm,tonemapping_fragment:lm,tonemapping_pars_fragment:hm,transmission_fragment:um,transmission_pars_fragment:fm,uv_pars_fragment:dm,uv_pars_vertex:pm,uv_vertex:mm,worldpos_vertex:gm,background_vert:xm,background_frag:vm,backgroundCube_vert:ym,backgroundCube_frag:_m,cube_vert:Mm,cube_frag:bm,depth_vert:Sm,depth_frag:Em,distanceRGBA_vert:wm,distanceRGBA_frag:Tm,equirect_vert:Am,equirect_frag:Rm,linedashed_vert:Cm,linedashed_frag:Pm,meshbasic_vert:Im,meshbasic_frag:Lm,meshlambert_vert:Dm,meshlambert_frag:zm,meshmatcap_vert:Um,meshmatcap_frag:Nm,meshnormal_vert:km,meshnormal_frag:Fm,meshphong_vert:Om,meshphong_frag:Bm,meshphysical_vert:Hm,meshphysical_frag:Vm,meshtoon_vert:Gm,meshtoon_frag:Wm,points_vert:Xm,points_frag:qm,shadow_vert:Ym,shadow_frag:Zm,sprite_vert:$m,sprite_frag:jm},wt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},ti={basic:{uniforms:fn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:fn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new zt(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:fn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:fn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:fn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new zt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:fn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:fn([wt.points,wt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:fn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:fn([wt.common,wt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:fn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:fn([wt.sprite,wt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:fn([wt.common,wt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:fn([wt.lights,wt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};ti.physical={uniforms:fn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var xo={r:0,b:0,g:0},Qi=new Ye,Jm=new te;function Km(i,t,e,n,s,r,o){let a=new zt(0),l=r===!0?0:1,c,h,u=null,p=0,g=null;function f(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function m(v){let y=!1,_=f(v);_===null?d(a,l):_&&_.isColor&&(d(_,1),y=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,y){let _=f(y);_&&(_.isCubeTexture||_.mapping===Qo)?(h===void 0&&(h=new Gt(new pn(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:Vs(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,M,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Qi.copy(y.backgroundRotation),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Jm.makeRotationFromEuler(Qi)),h.material.toneMapped=me.getTransfer(_.colorSpace)!==_e,(u!==_||p!==_.version||g!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,p=_.version,g=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Gt(new an(2,2),new zn({name:"BackgroundMaterial",uniforms:Vs(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=me.getTransfer(_.colorSpace)!==_e,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||p!==_.version||g!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,p=_.version,g=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function d(v,y){v.getRGB(xo,sf(i)),n.buffers.color.setClear(xo.r,xo.g,xo.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,d(a,l)},render:m,addToRenderList:x}}function Qm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(b,C,U,I,R){let k=!1,P=u(I,U,C);r!==P&&(r=P,c(r.object)),k=g(b,I,U,R),k&&f(b,I,U,R),R!==null&&t.update(R,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,_(b,C,U,I),R!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,C,U){let I=U.wireframe===!0,R=n[b.id];R===void 0&&(R={},n[b.id]=R);let k=R[C.id];k===void 0&&(k={},R[C.id]=k);let P=k[I];return P===void 0&&(P=p(l()),k[I]=P),P}function p(b){let C=[],U=[],I=[];for(let R=0;R<e;R++)C[R]=0,U[R]=0,I[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:I,object:b,attributes:{},index:null}}function g(b,C,U,I){let R=r.attributes,k=C.attributes,P=0,L=U.getAttributes();for(let A in L)if(L[A].location>=0){let G=R[A],W=k[A];if(W===void 0&&(A==="instanceMatrix"&&b.instanceMatrix&&(W=b.instanceMatrix),A==="instanceColor"&&b.instanceColor&&(W=b.instanceColor)),G===void 0||G.attribute!==W||W&&G.data!==W.data)return!0;P++}return r.attributesNum!==P||r.index!==I}function f(b,C,U,I){let R={},k=C.attributes,P=0,L=U.getAttributes();for(let A in L)if(L[A].location>=0){let G=k[A];G===void 0&&(A==="instanceMatrix"&&b.instanceMatrix&&(G=b.instanceMatrix),A==="instanceColor"&&b.instanceColor&&(G=b.instanceColor));let W={};W.attribute=G,G&&G.data&&(W.data=G.data),R[A]=W,P++}r.attributes=R,r.attributesNum=P,r.index=I}function m(){let b=r.newAttributes;for(let C=0,U=b.length;C<U;C++)b[C]=0}function x(b){d(b,0)}function d(b,C){let U=r.newAttributes,I=r.enabledAttributes,R=r.attributeDivisors;U[b]=1,I[b]===0&&(i.enableVertexAttribArray(b),I[b]=1),R[b]!==C&&(i.vertexAttribDivisor(b,C),R[b]=C)}function v(){let b=r.newAttributes,C=r.enabledAttributes;for(let U=0,I=C.length;U<I;U++)C[U]!==b[U]&&(i.disableVertexAttribArray(U),C[U]=0)}function y(b,C,U,I,R,k,P){P===!0?i.vertexAttribIPointer(b,C,U,R,k):i.vertexAttribPointer(b,C,U,I,R,k)}function _(b,C,U,I){m();let R=I.attributes,k=U.getAttributes(),P=C.defaultAttributeValues;for(let L in k){let A=k[L];if(A.location>=0){let F=R[L];if(F===void 0&&(L==="instanceMatrix"&&b.instanceMatrix&&(F=b.instanceMatrix),L==="instanceColor"&&b.instanceColor&&(F=b.instanceColor)),F!==void 0){let G=F.normalized,W=F.itemSize,K=t.get(F);if(K===void 0)continue;let tt=K.buffer,B=K.type,Q=K.bytesPerElement,Y=B===i.INT||B===i.UNSIGNED_INT||F.gpuType===Nl;if(F.isInterleavedBufferAttribute){let j=F.data,lt=j.stride,dt=F.offset;if(j.isInstancedInterleavedBuffer){for(let pt=0;pt<A.locationSize;pt++)d(A.location+pt,j.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let pt=0;pt<A.locationSize;pt++)x(A.location+pt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let pt=0;pt<A.locationSize;pt++)y(A.location+pt,W/A.locationSize,B,G,lt*Q,(dt+W/A.locationSize*pt)*Q,Y)}else{if(F.isInstancedBufferAttribute){for(let j=0;j<A.locationSize;j++)d(A.location+j,F.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let j=0;j<A.locationSize;j++)x(A.location+j);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let j=0;j<A.locationSize;j++)y(A.location+j,W/A.locationSize,B,G,W*Q,W/A.locationSize*j*Q,Y)}}else if(P!==void 0){let G=P[L];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(A.location,G);break;case 3:i.vertexAttrib3fv(A.location,G);break;case 4:i.vertexAttrib4fv(A.location,G);break;default:i.vertexAttrib1fv(A.location,G)}}}}v()}function w(){T();for(let b in n){let C=n[b];for(let U in C){let I=C[U];for(let R in I)h(I[R].object),delete I[R];delete C[U]}delete n[b]}}function M(b){if(n[b.id]===void 0)return;let C=n[b.id];for(let U in C){let I=C[U];for(let R in I)h(I[R].object),delete I[R];delete C[U]}delete n[b.id]}function E(b){for(let C in n){let U=n[C];if(U[b.id]===void 0)continue;let I=U[b.id];for(let R in I)h(I[R].object),delete I[R];delete U[b.id]}}function T(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfProgram:E,initAttributes:m,enableAttribute:x,disableUnusedAttributes:v}}function tg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let g=0;for(let f=0;f<u;f++)g+=h[f];e.update(g,n,1)}function l(c,h,u,p){if(u===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<c.length;f++)o(c[f],h[f],p[f]);else{g.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m]*p[m];e.update(f,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function eg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Wn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let T=E===hs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==xi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ni&&!T)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=f>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:p,maxTextures:g,maxVertexTextures:f,maxTextureSize:m,maxCubemapSize:x,maxAttributes:d,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:w,maxSamples:M}}function ng(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Gn,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let g=u.length!==0||p||n!==0||s;return s=p,n=u.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,g){let f=u.clippingPlanes,m=u.clipIntersection,x=u.clipShadows,d=i.get(u);if(!s||f===null||f.length===0||r&&!x)r?h(null):c();else{let v=r?0:n,y=v*4,_=d.clippingState||null;l.value=_,_=h(f,p,y,g);for(let w=0;w!==y;++w)_[w]=e[w];d.clippingState=_,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,p,g,f){let m=u!==null?u.length:0,x=null;if(m!==0){if(x=l.value,f!==!0||x===null){let d=g+m*4,v=p.matrixWorldInverse;a.getNormalMatrix(v),(x===null||x.length<d)&&(x=new Float32Array(d));for(let y=0,_=g;y!==m;++y,_+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(x,_),x[_+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,x}}function ig(i){let t=new WeakMap;function e(o,a){return a===bc?o.mapping=ks:a===Sc&&(o.mapping=Fs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===bc||a===Sc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new il(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Gs=class extends Ho{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ps=4,iu=[.125,.215,.35,.446,.526,.582],ss=20,rc=new Gs,su=new zt,oc=null,ac=0,cc=0,lc=!1,es=(1+Math.sqrt(5))/2,Rs=1/es,ru=[new X(-es,Rs,0),new X(es,Rs,0),new X(-Rs,0,es),new X(Rs,0,es),new X(0,es,-Rs),new X(0,es,Rs),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],Ws=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){oc=this._renderer.getRenderTarget(),ac=this._renderer.getActiveCubeFace(),cc=this._renderer.getActiveMipmapLevel(),lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=au(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(oc,ac,cc),this._renderer.xr.enabled=lc,t.scissorTest=!1,vo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ks||t.mapping===Fs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),oc=this._renderer.getRenderTarget(),ac=this._renderer.getActiveCubeFace(),cc=this._renderer.getActiveMipmapLevel(),lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ei,minFilter:ei,generateMipmaps:!1,type:hs,format:Wn,colorSpace:$s,depthBuffer:!1},s=ou(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ou(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sg(r)),this._blurMaterial=rg(r,t,e)}return s}_compileMaterial(t){let e=new Gt(this._lodPlanes[0],t);this._renderer.compile(e,rc)}_sceneToCubeUV(t,e,n,s){let a=new dn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,p=h.toneMapping;h.getClearColor(su),h.toneMapping=ki,h.autoClear=!1;let g=new Le({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),f=new Gt(new pn,g),m=!1,x=t.background;x?x.isColor&&(g.color.copy(x),t.background=null,m=!0):(g.color.copy(su),m=!0);for(let d=0;d<6;d++){let v=d%3;v===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):v===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));let y=this._cubeSize;vo(s,v*y,d>2?y:0,y,y),h.setRenderTarget(s),m&&h.render(f,a),h.render(t,a)}f.geometry.dispose(),f.material.dispose(),h.toneMapping=p,h.autoClear=u,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ks||t.mapping===Fs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=au());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Gt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;vo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,rc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ru[(s-r-1)%ru.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Gt(this._lodPlanes[s],c),p=c.uniforms,g=this._sizeLods[n]-1,f=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*ss-1),m=r/f,x=isFinite(r)?1+Math.floor(h*m):ss;x>ss&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${ss}`);let d=[],v=0;for(let E=0;E<ss;++E){let T=E/m,S=Math.exp(-T*T/2);d.push(S),E===0?v+=S:E<x&&(v+=2*S)}for(let E=0;E<d.length;E++)d[E]=d[E]/v;p.envMap.value=t.texture,p.samples.value=x,p.weights.value=d,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:y}=this;p.dTheta.value=f,p.mipInt.value=y-n;let _=this._sizeLods[s],w=3*_*(s>y-Ps?s-y+Ps:0),M=4*(this._cubeSize-_);vo(e,w,M,3*_,2*_),l.setRenderTarget(e),l.render(u,rc)}};function sg(i){let t=[],e=[],n=[],s=i,r=i-Ps+1+iu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ps?l=iu[o-i+Ps-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],g=6,f=6,m=3,x=2,d=1,v=new Float32Array(m*f*g),y=new Float32Array(x*f*g),_=new Float32Array(d*f*g);for(let M=0;M<g;M++){let E=M%3*2/3-1,T=M>2?0:-1,S=[E,T,0,E+2/3,T,0,E+2/3,T+1,0,E,T,0,E+2/3,T+1,0,E,T+1,0];v.set(S,m*f*M),y.set(p,x*f*M);let b=[M,M,M,M,M,M];_.set(b,d*f*M)}let w=new se;w.setAttribute("position",new ke(v,m)),w.setAttribute("uv",new ke(y,x)),w.setAttribute("faceIndex",new ke(_,d)),t.push(w),s>Ps&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ou(i,t,e){let n=new qn(i,t,e);return n.texture.mapping=Qo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function rg(i,t,e){let n=new Float32Array(ss),s=new X(0,1,0);return new zn({name:"SphericalGaussianBlur",defines:{n:ss,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xl(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function au(){return new zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xl(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function cu(){return new zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Xl(){return`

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
	`}function og(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===bc||l===Sc,h=l===ks||l===Fs;if(c||h){let u=t.get(a),p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Ws(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let g=a.image;return c&&g&&g.height>0||h&&g&&s(g)?(e===null&&(e=new Ws(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function ag(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Er("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function cg(i,t,e,n){let s={},r=new WeakMap;function o(u){let p=u.target;p.index!==null&&t.remove(p.index);for(let f in p.attributes)t.remove(p.attributes[f]);for(let f in p.morphAttributes){let m=p.morphAttributes[f];for(let x=0,d=m.length;x<d;x++)t.remove(m[x])}p.removeEventListener("dispose",o),delete s[p.id];let g=r.get(p);g&&(t.remove(g),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(u,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function l(u){let p=u.attributes;for(let f in p)t.update(p[f],i.ARRAY_BUFFER);let g=u.morphAttributes;for(let f in g){let m=g[f];for(let x=0,d=m.length;x<d;x++)t.update(m[x],i.ARRAY_BUFFER)}}function c(u){let p=[],g=u.index,f=u.attributes.position,m=0;if(g!==null){let v=g.array;m=g.version;for(let y=0,_=v.length;y<_;y+=3){let w=v[y+0],M=v[y+1],E=v[y+2];p.push(w,M,M,E,E,w)}}else if(f!==void 0){let v=f.array;m=f.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let w=y+0,M=y+1,E=y+2;p.push(w,M,M,E,E,w)}}else return;let x=new(ef(p)?Bo:Oo)(p,1);x.version=m;let d=r.get(u);d&&t.remove(d),r.set(u,x)}function h(u){let p=r.get(u);if(p){let g=u.index;g!==null&&p.version<g.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function lg(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,g){i.drawElements(n,g,r,p*o),e.update(g,n,1)}function c(p,g,f){f!==0&&(i.drawElementsInstanced(n,g,r,p*o,f),e.update(g,n,f))}function h(p,g,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,r,p,0,f);let x=0;for(let d=0;d<f;d++)x+=g[d];e.update(x,n,1)}function u(p,g,f,m){if(f===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let d=0;d<p.length;d++)c(p[d]/o,g[d],m[d]);else{x.multiDrawElementsInstancedWEBGL(n,g,0,r,p,0,m,0,f);let d=0;for(let v=0;v<f;v++)d+=g[v]*m[v];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function hg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ug(i,t,e){let n=new WeakMap,s=new Ee;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==u){let S=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();let g=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;g===!0&&(y=1),f===!0&&(y=2),m===!0&&(y=3);let _=a.attributes.position.count*y,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let M=new Float32Array(_*w*4*u),E=new Fo(M,_,w,u);E.type=ni,E.needsUpdate=!0;let T=y*4;for(let b=0;b<u;b++){let C=x[b],U=d[b],I=v[b],R=_*w*4*b;for(let k=0;k<C.count;k++){let P=k*T;g===!0&&(s.fromBufferAttribute(C,k),M[R+P+0]=s.x,M[R+P+1]=s.y,M[R+P+2]=s.z,M[R+P+3]=0),f===!0&&(s.fromBufferAttribute(U,k),M[R+P+4]=s.x,M[R+P+5]=s.y,M[R+P+6]=s.z,M[R+P+7]=0),m===!0&&(s.fromBufferAttribute(I,k),M[R+P+8]=s.x,M[R+P+9]=s.y,M[R+P+10]=s.z,M[R+P+11]=I.itemSize===4?s.w:1)}}p={count:u,texture:E,size:new ie(_,w)},n.set(a,p),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];let f=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",f),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function fg(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Go=class extends En{constructor(t,e,n,s,r,o,a,l,c,h=Ds){if(h!==Ds&&h!==Bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ds&&(n=rs),n===void 0&&h===Bs&&(n=Os),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Pn,this.minFilter=l!==void 0?l:Pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},of=new En,lu=new Go(1,1),af=new Fo,cf=new el,lf=new Vo,hu=[],uu=[],fu=new Float32Array(16),du=new Float32Array(9),pu=new Float32Array(4);function js(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=hu[s];if(r===void 0&&(r=new Float32Array(s),hu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ge(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ea(i,t){let e=uu[t];e===void 0&&(e=new Int32Array(t),uu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function dg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),Ge(e,t)}}function mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),Ge(e,t)}}function gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),Ge(e,t)}}function xg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,n))return;pu.set(n),i.uniformMatrix2fv(this.addr,!1,pu),Ge(e,n)}}function vg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,n))return;du.set(n),i.uniformMatrix3fv(this.addr,!1,du),Ge(e,n)}}function yg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,n))return;fu.set(n),i.uniformMatrix4fv(this.addr,!1,fu),Ge(e,n)}}function _g(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),Ge(e,t)}}function bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),Ge(e,t)}}function Sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),Ge(e,t)}}function Eg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),Ge(e,t)}}function Tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),Ge(e,t)}}function Ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),Ge(e,t)}}function Rg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(lu.compareFunction=Qu,r=lu):r=of,e.setTexture2D(t||r,s)}function Cg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||cf,s)}function Pg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||lf,s)}function Ig(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||af,s)}function Lg(i){switch(i){case 5126:return dg;case 35664:return pg;case 35665:return mg;case 35666:return gg;case 35674:return xg;case 35675:return vg;case 35676:return yg;case 5124:case 35670:return _g;case 35667:case 35671:return Mg;case 35668:case 35672:return bg;case 35669:case 35673:return Sg;case 5125:return Eg;case 36294:return wg;case 36295:return Tg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Rg;case 35679:case 36299:case 36307:return Cg;case 35680:case 36300:case 36308:case 36293:return Pg;case 36289:case 36303:case 36311:case 36292:return Ig}}function Dg(i,t){i.uniform1fv(this.addr,t)}function zg(i,t){let e=js(t,this.size,2);i.uniform2fv(this.addr,e)}function Ug(i,t){let e=js(t,this.size,3);i.uniform3fv(this.addr,e)}function Ng(i,t){let e=js(t,this.size,4);i.uniform4fv(this.addr,e)}function kg(i,t){let e=js(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Fg(i,t){let e=js(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Og(i,t){let e=js(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Bg(i,t){i.uniform1iv(this.addr,t)}function Hg(i,t){i.uniform2iv(this.addr,t)}function Vg(i,t){i.uniform3iv(this.addr,t)}function Gg(i,t){i.uniform4iv(this.addr,t)}function Wg(i,t){i.uniform1uiv(this.addr,t)}function Xg(i,t){i.uniform2uiv(this.addr,t)}function qg(i,t){i.uniform3uiv(this.addr,t)}function Yg(i,t){i.uniform4uiv(this.addr,t)}function Zg(i,t,e){let n=this.cache,s=t.length,r=ea(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||of,r[o])}function $g(i,t,e){let n=this.cache,s=t.length,r=ea(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||cf,r[o])}function jg(i,t,e){let n=this.cache,s=t.length,r=ea(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||lf,r[o])}function Jg(i,t,e){let n=this.cache,s=t.length,r=ea(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||af,r[o])}function Kg(i){switch(i){case 5126:return Dg;case 35664:return zg;case 35665:return Ug;case 35666:return Ng;case 35674:return kg;case 35675:return Fg;case 35676:return Og;case 5124:case 35670:return Bg;case 35667:case 35671:return Hg;case 35668:case 35672:return Vg;case 35669:case 35673:return Gg;case 5125:return Wg;case 36294:return Xg;case 36295:return qg;case 36296:return Yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Zg;case 35679:case 36299:case 36307:return $g;case 35680:case 36300:case 36308:case 36293:return jg;case 36289:case 36303:case 36311:case 36292:return Jg}}var sl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Lg(e.type)}},rl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Kg(e.type)}},ol=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},hc=/(\w+)(\])?(\[|\.)?/g;function mu(i,t){i.seq.push(t),i.map[t.id]=t}function Qg(i,t,e){let n=i.name,s=n.length;for(hc.lastIndex=0;;){let r=hc.exec(n),o=hc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){mu(e,c===void 0?new sl(a,i,t):new rl(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new ol(a),mu(e,u)),e=u}}}var Us=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Qg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function gu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var tx=37297,ex=0;function nx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var xu=new ne;function ix(i){me._getMatrix(xu,me.workingColorSpace,i);let t=`mat3( ${xu.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case ta:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function vu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+nx(i.getShaderSource(t),o)}else return s}function sx(i,t){let e=ix(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function rx(i,t){let e;switch(t){case Ld:e="Linear";break;case Dd:e="Reinhard";break;case zd:e="Cineon";break;case Ul:e="ACESFilmic";break;case Nd:e="AgX";break;case kd:e="Neutral";break;case Ud:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var yo=new X;function ox(){me.getLuminanceCoefficients(yo);let i=yo.x.toFixed(4),t=yo.y.toFixed(4),e=yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ax(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wr).join(`
`)}function cx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function lx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function wr(i){return i!==""}function yu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function _u(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hx=/^[ \t]*#include +<([\w\d./]+)>/gm;function al(i){return i.replace(hx,fx)}var ux=new Map;function fx(i,t){let e=ee[t];if(e===void 0){let n=ux.get(t);if(n!==void 0)e=ee[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return al(e)}var dx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mu(i){return i.replace(dx,px)}function px(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function mx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Vu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Dl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===fi&&(t="SHADOWMAP_TYPE_VSM"),t}function gx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ks:case Fs:t="ENVMAP_TYPE_CUBE";break;case Qo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function xx(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Fs:t="ENVMAP_MODE_REFRACTION";break}return t}function vx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case zl:t="ENVMAP_BLENDING_MULTIPLY";break;case Pd:t="ENVMAP_BLENDING_MIX";break;case Id:t="ENVMAP_BLENDING_ADD";break}return t}function yx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function _x(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=mx(e),c=gx(e),h=xx(e),u=vx(e),p=yx(e),g=ax(e),f=cx(r),m=s.createProgram(),x,d,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(wr).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(wr).join(`
`),d.length>0&&(d+=`
`)):(x=[bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wr).join(`
`),d=[bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ki?"#define TONE_MAPPING":"",e.toneMapping!==ki?ee.tonemapping_pars_fragment:"",e.toneMapping!==ki?rx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,sx("linearToOutputTexel",e.outputColorSpace),ox(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(wr).join(`
`)),o=al(o),o=yu(o,e),o=_u(o,e),a=al(a),a=yu(a,e),a=_u(a,e),o=Mu(o),a=Mu(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,x=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",e.glslVersion===Nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=v+x+o,_=v+d+a,w=gu(s,s.VERTEX_SHADER,y),M=gu(s,s.FRAGMENT_SHADER,_);s.attachShader(m,w),s.attachShader(m,M),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(C){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(m).trim(),I=s.getShaderInfoLog(w).trim(),R=s.getShaderInfoLog(M).trim(),k=!0,P=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,w,M);else{let L=vu(s,w,"vertex"),A=vu(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+L+`
`+A)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(I===""||R==="")&&(P=!1);P&&(C.diagnostics={runnable:k,programLog:U,vertexShader:{log:I,prefix:x},fragmentShader:{log:R,prefix:d}})}s.deleteShader(w),s.deleteShader(M),T=new Us(s,m),S=lx(s,m)}let T;this.getUniforms=function(){return T===void 0&&E(this),T};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(m,tx)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ex++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=M,this}var Mx=0,cl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ll(t),e.set(t,n)),n}},ll=class{constructor(t){this.id=Mx++,this.code=t,this.usedTimes=0}};function bx(i,t,e,n,s,r,o){let a=new Rr,l=new cl,c=new Set,h=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures,g=s.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(S){return c.add(S),S===0?"uv":`uv${S}`}function x(S,b,C,U,I){let R=U.fog,k=I.geometry,P=S.isMeshStandardMaterial?U.environment:null,L=(S.isMeshStandardMaterial?e:t).get(S.envMap||P),A=L&&L.mapping===Qo?L.image.height:null,F=f[S.type];S.precision!==null&&(g=s.getMaxPrecision(S.precision),g!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",g,"instead."));let G=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,W=G!==void 0?G.length:0,K=0;k.morphAttributes.position!==void 0&&(K=1),k.morphAttributes.normal!==void 0&&(K=2),k.morphAttributes.color!==void 0&&(K=3);let tt,B,Q,Y;if(F){let pe=ti[F];tt=pe.vertexShader,B=pe.fragmentShader}else tt=S.vertexShader,B=S.fragmentShader,l.update(S),Q=l.getVertexShaderID(S),Y=l.getFragmentShaderID(S);let j=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),dt=I.isInstancedMesh===!0,pt=I.isBatchedMesh===!0,yt=!!S.map,Pt=!!S.matcap,qt=!!L,q=!!S.aoMap,he=!!S.lightMap,Ot=!!S.bumpMap,Wt=!!S.normalMap,Ft=!!S.displacementMap,de=!!S.emissiveMap,Ht=!!S.metalnessMap,O=!!S.roughnessMap,D=S.anisotropy>0,nt=S.clearcoat>0,ht=S.dispersion>0,ft=S.iridescence>0,ct=S.sheen>0,Nt=S.transmission>0,St=D&&!!S.anisotropyMap,At=nt&&!!S.clearcoatMap,ue=nt&&!!S.clearcoatNormalMap,xt=nt&&!!S.clearcoatRoughnessMap,Ct=ft&&!!S.iridescenceMap,Xt=ft&&!!S.iridescenceThicknessMap,Zt=ct&&!!S.sheenColorMap,It=ct&&!!S.sheenRoughnessMap,ce=!!S.specularMap,jt=!!S.specularColorMap,Vt=!!S.specularIntensityMap,Z=Nt&&!!S.transmissionMap,gt=Nt&&!!S.thicknessMap,at=!!S.gradientMap,ut=!!S.alphaMap,Rt=S.alphaTest>0,_t=!!S.alphaHash,Kt=!!S.extensions,we=ki;S.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(we=i.toneMapping);let Ce={shaderID:F,shaderType:S.type,shaderName:S.name,vertexShader:tt,fragmentShader:B,defines:S.defines,customVertexShaderID:Q,customFragmentShaderID:Y,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:g,batching:pt,batchingColor:pt&&I._colorsTexture!==null,instancing:dt,instancingColor:dt&&I.instanceColor!==null,instancingMorph:dt&&I.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:$s,alphaToCoverage:!!S.alphaToCoverage,map:yt,matcap:Pt,envMap:qt,envMapMode:qt&&L.mapping,envMapCubeUVHeight:A,aoMap:q,lightMap:he,bumpMap:Ot,normalMap:Wt,displacementMap:p&&Ft,emissiveMap:de,normalMapObjectSpace:Wt&&S.normalMapType===Bd,normalMapTangentSpace:Wt&&S.normalMapType===Wl,metalnessMap:Ht,roughnessMap:O,anisotropy:D,anisotropyMap:St,clearcoat:nt,clearcoatMap:At,clearcoatNormalMap:ue,clearcoatRoughnessMap:xt,dispersion:ht,iridescence:ft,iridescenceMap:Ct,iridescenceThicknessMap:Xt,sheen:ct,sheenColorMap:Zt,sheenRoughnessMap:It,specularMap:ce,specularColorMap:jt,specularIntensityMap:Vt,transmission:Nt,transmissionMap:Z,thicknessMap:gt,gradientMap:at,opaque:S.transparent===!1&&S.blending===Ls&&S.alphaToCoverage===!1,alphaMap:ut,alphaTest:Rt,alphaHash:_t,combine:S.combine,mapUv:yt&&m(S.map.channel),aoMapUv:q&&m(S.aoMap.channel),lightMapUv:he&&m(S.lightMap.channel),bumpMapUv:Ot&&m(S.bumpMap.channel),normalMapUv:Wt&&m(S.normalMap.channel),displacementMapUv:Ft&&m(S.displacementMap.channel),emissiveMapUv:de&&m(S.emissiveMap.channel),metalnessMapUv:Ht&&m(S.metalnessMap.channel),roughnessMapUv:O&&m(S.roughnessMap.channel),anisotropyMapUv:St&&m(S.anisotropyMap.channel),clearcoatMapUv:At&&m(S.clearcoatMap.channel),clearcoatNormalMapUv:ue&&m(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&m(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&m(S.iridescenceMap.channel),iridescenceThicknessMapUv:Xt&&m(S.iridescenceThicknessMap.channel),sheenColorMapUv:Zt&&m(S.sheenColorMap.channel),sheenRoughnessMapUv:It&&m(S.sheenRoughnessMap.channel),specularMapUv:ce&&m(S.specularMap.channel),specularColorMapUv:jt&&m(S.specularColorMap.channel),specularIntensityMapUv:Vt&&m(S.specularIntensityMap.channel),transmissionMapUv:Z&&m(S.transmissionMap.channel),thicknessMapUv:gt&&m(S.thicknessMap.channel),alphaMapUv:ut&&m(S.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Wt||D),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!k.attributes.uv&&(yt||ut),fog:!!R,useFog:S.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:lt,skinning:I.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:K,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:we,decodeVideoTexture:yt&&S.map.isVideoTexture===!0&&me.getTransfer(S.map.colorSpace)===_e,decodeVideoTextureEmissive:de&&S.emissiveMap.isVideoTexture===!0&&me.getTransfer(S.emissiveMap.colorSpace)===_e,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ne,flipSided:S.side===on,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Kt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&S.extensions.multiDraw===!0||pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ce.vertexUv1s=c.has(1),Ce.vertexUv2s=c.has(2),Ce.vertexUv3s=c.has(3),c.clear(),Ce}function d(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)b.push(C),b.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(v(b,S),y(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function v(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function y(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let b=f[S.type],C;if(b){let U=ti[b];C=fp.clone(U.uniforms)}else C=S.uniforms;return C}function w(S,b){let C;for(let U=0,I=h.length;U<I;U++){let R=h[U];if(R.cacheKey===b){C=R,++C.usedTimes;break}}return C===void 0&&(C=new _x(i,b,S,r),h.push(C)),C}function M(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function E(S){l.remove(S)}function T(){l.dispose()}return{getParameters:x,getProgramCacheKey:d,getUniforms:_,acquireProgram:w,releaseProgram:M,releaseShaderCache:E,programs:h,dispose:T}}function Sx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ex(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Su(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Eu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,p,g,f,m,x){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:p,material:g,groupOrder:f,renderOrder:u.renderOrder,z:m,group:x},i[t]=d):(d.id=u.id,d.object=u,d.geometry=p,d.material=g,d.groupOrder=f,d.renderOrder=u.renderOrder,d.z=m,d.group=x),t++,d}function a(u,p,g,f,m,x){let d=o(u,p,g,f,m,x);g.transmission>0?n.push(d):g.transparent===!0?s.push(d):e.push(d)}function l(u,p,g,f,m,x){let d=o(u,p,g,f,m,x);g.transmission>0?n.unshift(d):g.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,p){e.length>1&&e.sort(u||Ex),n.length>1&&n.sort(p||Su),s.length>1&&s.sort(p||Su)}function h(){for(let u=t,p=i.length;u<p;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function wx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Eu,i.set(n,[o])):s>=r.length?(o=new Eu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Tx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new X,color:new zt};break;case"SpotLight":e={position:new X,direction:new X,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function Ax(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Rx=0;function Cx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Px(i){let t=new Tx,e=Ax(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new X);let s=new X,r=new te,o=new te;function a(c){let h=0,u=0,p=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let g=0,f=0,m=0,x=0,d=0,v=0,y=0,_=0,w=0,M=0,E=0;c.sort(Cx);for(let S=0,b=c.length;S<b;S++){let C=c[S],U=C.color,I=C.intensity,R=C.distance,k=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=U.r*I,u+=U.g*I,p+=U.b*I;else if(C.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(C.sh.coefficients[P],I);E++}else if(C.isDirectionalLight){let P=t.get(C);if(P.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let L=C.shadow,A=e.get(C);A.shadowIntensity=L.intensity,A.shadowBias=L.bias,A.shadowNormalBias=L.normalBias,A.shadowRadius=L.radius,A.shadowMapSize=L.mapSize,n.directionalShadow[g]=A,n.directionalShadowMap[g]=k,n.directionalShadowMatrix[g]=C.shadow.matrix,v++}n.directional[g]=P,g++}else if(C.isSpotLight){let P=t.get(C);P.position.setFromMatrixPosition(C.matrixWorld),P.color.copy(U).multiplyScalar(I),P.distance=R,P.coneCos=Math.cos(C.angle),P.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),P.decay=C.decay,n.spot[m]=P;let L=C.shadow;if(C.map&&(n.spotLightMap[w]=C.map,w++,L.updateMatrices(C),C.castShadow&&M++),n.spotLightMatrix[m]=L.matrix,C.castShadow){let A=e.get(C);A.shadowIntensity=L.intensity,A.shadowBias=L.bias,A.shadowNormalBias=L.normalBias,A.shadowRadius=L.radius,A.shadowMapSize=L.mapSize,n.spotShadow[m]=A,n.spotShadowMap[m]=k,_++}m++}else if(C.isRectAreaLight){let P=t.get(C);P.color.copy(U).multiplyScalar(I),P.halfWidth.set(C.width*.5,0,0),P.halfHeight.set(0,C.height*.5,0),n.rectArea[x]=P,x++}else if(C.isPointLight){let P=t.get(C);if(P.color.copy(C.color).multiplyScalar(C.intensity),P.distance=C.distance,P.decay=C.decay,C.castShadow){let L=C.shadow,A=e.get(C);A.shadowIntensity=L.intensity,A.shadowBias=L.bias,A.shadowNormalBias=L.normalBias,A.shadowRadius=L.radius,A.shadowMapSize=L.mapSize,A.shadowCameraNear=L.camera.near,A.shadowCameraFar=L.camera.far,n.pointShadow[f]=A,n.pointShadowMap[f]=k,n.pointShadowMatrix[f]=C.shadow.matrix,y++}n.point[f]=P,f++}else if(C.isHemisphereLight){let P=t.get(C);P.skyColor.copy(C.color).multiplyScalar(I),P.groundColor.copy(C.groundColor).multiplyScalar(I),n.hemi[d]=P,d++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let T=n.hash;(T.directionalLength!==g||T.pointLength!==f||T.spotLength!==m||T.rectAreaLength!==x||T.hemiLength!==d||T.numDirectionalShadows!==v||T.numPointShadows!==y||T.numSpotShadows!==_||T.numSpotMaps!==w||T.numLightProbes!==E)&&(n.directional.length=g,n.spot.length=m,n.rectArea.length=x,n.point.length=f,n.hemi.length=d,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+w-M,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=E,T.directionalLength=g,T.pointLength=f,T.spotLength=m,T.rectAreaLength=x,T.hemiLength=d,T.numDirectionalShadows=v,T.numPointShadows=y,T.numSpotShadows=_,T.numSpotMaps=w,T.numLightProbes=E,n.version=Rx++)}function l(c,h){let u=0,p=0,g=0,f=0,m=0,x=h.matrixWorldInverse;for(let d=0,v=c.length;d<v;d++){let y=c[d];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(x),u++}else if(y.isSpotLight){let _=n.spot[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(x),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(x),g++}else if(y.isRectAreaLight){let _=n.rectArea[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(x),o.identity(),r.copy(y.matrixWorld),r.premultiply(x),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),f++}else if(y.isPointLight){let _=n.point[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(x),p++}else if(y.isHemisphereLight){let _=n.hemi[m];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:n}}function wu(i){let t=new Px(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Ix(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new wu(i),t.set(s,[a])):r>=o.length?(a=new wu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Pr=class extends Yn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},hl=class extends Yn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Lx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dx=`uniform sampler2D shadow_pass;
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
}`;function zx(i,t,e){let n=new Cr,s=new ie,r=new ie,o=new Ee,a=new Pr({depthPacking:Gl}),l=new hl,c={},h=e.maxTextureSize,u={[Fi]:on,[on]:Fi,[Ne]:Ne},p=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:Lx,fragmentShader:Dx}),g=p.clone();g.defines.HORIZONTAL_PASS=1;let f=new se;f.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Gt(f,p),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vu;let d=this.type;this.render=function(M,E,T){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||M.length===0)return;let S=i.getRenderTarget(),b=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Ni),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let I=d!==fi&&this.type===fi,R=d===fi&&this.type!==fi;for(let k=0,P=M.length;k<P;k++){let L=M[k],A=L.shadow;if(A===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;s.copy(A.mapSize);let F=A.getFrameExtents();if(s.multiply(F),r.copy(A.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/F.x),s.x=r.x*F.x,A.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/F.y),s.y=r.y*F.y,A.mapSize.y=r.y)),A.map===null||I===!0||R===!0){let W=this.type!==fi?{minFilter:Pn,magFilter:Pn}:{};A.map!==null&&A.map.dispose(),A.map=new qn(s.x,s.y,W),A.map.texture.name=L.name+".shadowMap",A.camera.updateProjectionMatrix()}i.setRenderTarget(A.map),i.clear();let G=A.getViewportCount();for(let W=0;W<G;W++){let K=A.getViewport(W);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),U.viewport(o),A.updateMatrices(L,W),n=A.getFrustum(),_(E,T,A.camera,L,this.type)}A.isPointLightShadow!==!0&&this.type===fi&&v(A,T),A.needsUpdate=!1}d=this.type,x.needsUpdate=!1,i.setRenderTarget(S,b,C)};function v(M,E){let T=t.update(m);p.defines.VSM_SAMPLES!==M.blurSamples&&(p.defines.VSM_SAMPLES=M.blurSamples,g.defines.VSM_SAMPLES=M.blurSamples,p.needsUpdate=!0,g.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new qn(s.x,s.y)),p.uniforms.shadow_pass.value=M.map.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(E,null,T,p,m,null),g.uniforms.shadow_pass.value=M.mapPass.texture,g.uniforms.resolution.value=M.mapSize,g.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(E,null,T,g,m,null)}function y(M,E,T,S){let b=null,C=T.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)b=C;else if(b=T.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let U=b.uuid,I=E.uuid,R=c[U];R===void 0&&(R={},c[U]=R);let k=R[I];k===void 0&&(k=b.clone(),R[I]=k,E.addEventListener("dispose",w)),b=k}if(b.visible=E.visible,b.wireframe=E.wireframe,S===fi?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:u[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,T.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let U=i.properties.get(b);U.light=T}return b}function _(M,E,T,S,b){if(M.visible===!1)return;if(M.layers.test(E.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===fi)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,M.matrixWorld);let I=t.update(M),R=M.material;if(Array.isArray(R)){let k=I.groups;for(let P=0,L=k.length;P<L;P++){let A=k[P],F=R[A.materialIndex];if(F&&F.visible){let G=y(M,F,S,b);M.onBeforeShadow(i,M,E,T,I,G,A),i.renderBufferDirect(T,null,I,G,M,A),M.onAfterShadow(i,M,E,T,I,G,A)}}}else if(R.visible){let k=y(M,R,S,b);M.onBeforeShadow(i,M,E,T,I,k,null),i.renderBufferDirect(T,null,I,k,M,null),M.onAfterShadow(i,M,E,T,I,k,null)}}let U=M.children;for(let I=0,R=U.length;I<R;I++)_(U[I],E,T,S,b)}function w(M){M.target.removeEventListener("dispose",w);for(let T in c){let S=c[T],b=M.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var Ux={[mc]:gc,[xc]:_c,[vc]:Mc,[Ns]:yc,[gc]:mc,[_c]:xc,[Mc]:vc,[yc]:Ns};function Nx(i,t){function e(){let Z=!1,gt=new Ee,at=null,ut=new Ee(0,0,0,0);return{setMask:function(Rt){at!==Rt&&!Z&&(i.colorMask(Rt,Rt,Rt,Rt),at=Rt)},setLocked:function(Rt){Z=Rt},setClear:function(Rt,_t,Kt,we,Ce){Ce===!0&&(Rt*=we,_t*=we,Kt*=we),gt.set(Rt,_t,Kt,we),ut.equals(gt)===!1&&(i.clearColor(Rt,_t,Kt,we),ut.copy(gt))},reset:function(){Z=!1,at=null,ut.set(-1,0,0,0)}}}function n(){let Z=!1,gt=!1,at=null,ut=null,Rt=null;return{setReversed:function(_t){if(gt!==_t){let Kt=t.get("EXT_clip_control");gt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT);let we=Rt;Rt=null,this.setClear(we)}gt=_t},getReversed:function(){return gt},setTest:function(_t){_t?j(i.DEPTH_TEST):lt(i.DEPTH_TEST)},setMask:function(_t){at!==_t&&!Z&&(i.depthMask(_t),at=_t)},setFunc:function(_t){if(gt&&(_t=Ux[_t]),ut!==_t){switch(_t){case mc:i.depthFunc(i.NEVER);break;case gc:i.depthFunc(i.ALWAYS);break;case xc:i.depthFunc(i.LESS);break;case Ns:i.depthFunc(i.LEQUAL);break;case vc:i.depthFunc(i.EQUAL);break;case yc:i.depthFunc(i.GEQUAL);break;case _c:i.depthFunc(i.GREATER);break;case Mc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ut=_t}},setLocked:function(_t){Z=_t},setClear:function(_t){Rt!==_t&&(gt&&(_t=1-_t),i.clearDepth(_t),Rt=_t)},reset:function(){Z=!1,at=null,ut=null,Rt=null,gt=!1}}}function s(){let Z=!1,gt=null,at=null,ut=null,Rt=null,_t=null,Kt=null,we=null,Ce=null;return{setTest:function(pe){Z||(pe?j(i.STENCIL_TEST):lt(i.STENCIL_TEST))},setMask:function(pe){gt!==pe&&!Z&&(i.stencilMask(pe),gt=pe)},setFunc:function(pe,hn,un){(at!==pe||ut!==hn||Rt!==un)&&(i.stencilFunc(pe,hn,un),at=pe,ut=hn,Rt=un)},setOp:function(pe,hn,un){(_t!==pe||Kt!==hn||we!==un)&&(i.stencilOp(pe,hn,un),_t=pe,Kt=hn,we=un)},setLocked:function(pe){Z=pe},setClear:function(pe){Ce!==pe&&(i.clearStencil(pe),Ce=pe)},reset:function(){Z=!1,gt=null,at=null,ut=null,Rt=null,_t=null,Kt=null,we=null,Ce=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},p=new WeakMap,g=[],f=null,m=!1,x=null,d=null,v=null,y=null,_=null,w=null,M=null,E=new zt(0,0,0),T=0,S=!1,b=null,C=null,U=null,I=null,R=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,L=0,A=i.getParameter(i.VERSION);A.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(A)[1]),P=L>=1):A.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),P=L>=2);let F=null,G={},W=i.getParameter(i.SCISSOR_BOX),K=i.getParameter(i.VIEWPORT),tt=new Ee().fromArray(W),B=new Ee().fromArray(K);function Q(Z,gt,at,ut){let Rt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(Z,_t),i.texParameteri(Z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Kt=0;Kt<at;Kt++)Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,ut,0,i.RGBA,i.UNSIGNED_BYTE,Rt):i.texImage2D(gt+Kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Rt);return _t}let Y={};Y[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(Ns),Ot(!1),Wt(Rh),j(i.CULL_FACE),q(Ni);function j(Z){h[Z]!==!0&&(i.enable(Z),h[Z]=!0)}function lt(Z){h[Z]!==!1&&(i.disable(Z),h[Z]=!1)}function dt(Z,gt){return u[Z]!==gt?(i.bindFramebuffer(Z,gt),u[Z]=gt,Z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=gt),Z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function pt(Z,gt){let at=g,ut=!1;if(Z){at=p.get(gt),at===void 0&&(at=[],p.set(gt,at));let Rt=Z.textures;if(at.length!==Rt.length||at[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Kt=Rt.length;_t<Kt;_t++)at[_t]=i.COLOR_ATTACHMENT0+_t;at.length=Rt.length,ut=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,ut=!0);ut&&i.drawBuffers(at)}function yt(Z){return f!==Z?(i.useProgram(Z),f=Z,!0):!1}let Pt={[ns]:i.FUNC_ADD,[dd]:i.FUNC_SUBTRACT,[pd]:i.FUNC_REVERSE_SUBTRACT};Pt[md]=i.MIN,Pt[gd]=i.MAX;let qt={[xd]:i.ZERO,[vd]:i.ONE,[yd]:i.SRC_COLOR,[dc]:i.SRC_ALPHA,[wd]:i.SRC_ALPHA_SATURATE,[Sd]:i.DST_COLOR,[Md]:i.DST_ALPHA,[_d]:i.ONE_MINUS_SRC_COLOR,[pc]:i.ONE_MINUS_SRC_ALPHA,[Ed]:i.ONE_MINUS_DST_COLOR,[bd]:i.ONE_MINUS_DST_ALPHA,[Td]:i.CONSTANT_COLOR,[Ad]:i.ONE_MINUS_CONSTANT_COLOR,[Rd]:i.CONSTANT_ALPHA,[Cd]:i.ONE_MINUS_CONSTANT_ALPHA};function q(Z,gt,at,ut,Rt,_t,Kt,we,Ce,pe){if(Z===Ni){m===!0&&(lt(i.BLEND),m=!1);return}if(m===!1&&(j(i.BLEND),m=!0),Z!==fd){if(Z!==x||pe!==S){if((d!==ns||_!==ns)&&(i.blendEquation(i.FUNC_ADD),d=ns,_=ns),pe)switch(Z){case Ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Do:i.blendFunc(i.ONE,i.ONE);break;case Ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ph:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Do:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ph:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}v=null,y=null,w=null,M=null,E.set(0,0,0),T=0,x=Z,S=pe}return}Rt=Rt||gt,_t=_t||at,Kt=Kt||ut,(gt!==d||Rt!==_)&&(i.blendEquationSeparate(Pt[gt],Pt[Rt]),d=gt,_=Rt),(at!==v||ut!==y||_t!==w||Kt!==M)&&(i.blendFuncSeparate(qt[at],qt[ut],qt[_t],qt[Kt]),v=at,y=ut,w=_t,M=Kt),(we.equals(E)===!1||Ce!==T)&&(i.blendColor(we.r,we.g,we.b,Ce),E.copy(we),T=Ce),x=Z,S=!1}function he(Z,gt){Z.side===Ne?lt(i.CULL_FACE):j(i.CULL_FACE);let at=Z.side===on;gt&&(at=!at),Ot(at),Z.blending===Ls&&Z.transparent===!1?q(Ni):q(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),r.setMask(Z.colorWrite);let ut=Z.stencilWrite;a.setTest(ut),ut&&(a.setMask(Z.stencilWriteMask),a.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),a.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),de(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(Z){b!==Z&&(Z?i.frontFace(i.CW):i.frontFace(i.CCW),b=Z)}function Wt(Z){Z!==hd?(j(i.CULL_FACE),Z!==C&&(Z===Rh?i.cullFace(i.BACK):Z===ud?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):lt(i.CULL_FACE),C=Z}function Ft(Z){Z!==U&&(P&&i.lineWidth(Z),U=Z)}function de(Z,gt,at){Z?(j(i.POLYGON_OFFSET_FILL),(I!==gt||R!==at)&&(i.polygonOffset(gt,at),I=gt,R=at)):lt(i.POLYGON_OFFSET_FILL)}function Ht(Z){Z?j(i.SCISSOR_TEST):lt(i.SCISSOR_TEST)}function O(Z){Z===void 0&&(Z=i.TEXTURE0+k-1),F!==Z&&(i.activeTexture(Z),F=Z)}function D(Z,gt,at){at===void 0&&(F===null?at=i.TEXTURE0+k-1:at=F);let ut=G[at];ut===void 0&&(ut={type:void 0,texture:void 0},G[at]=ut),(ut.type!==Z||ut.texture!==gt)&&(F!==at&&(i.activeTexture(at),F=at),i.bindTexture(Z,gt||Y[Z]),ut.type=Z,ut.texture=gt)}function nt(){let Z=G[F];Z!==void 0&&Z.type!==void 0&&(i.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function ht(){try{i.compressedTexImage2D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ft(){try{i.compressedTexImage3D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ct(){try{i.texSubImage2D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Nt(){try{i.texSubImage3D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function St(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function At(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ue(){try{i.texStorage2D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function xt(){try{i.texStorage3D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ct(){try{i.texImage2D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Xt(){try{i.texImage3D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Zt(Z){tt.equals(Z)===!1&&(i.scissor(Z.x,Z.y,Z.z,Z.w),tt.copy(Z))}function It(Z){B.equals(Z)===!1&&(i.viewport(Z.x,Z.y,Z.z,Z.w),B.copy(Z))}function ce(Z,gt){let at=c.get(gt);at===void 0&&(at=new WeakMap,c.set(gt,at));let ut=at.get(Z);ut===void 0&&(ut=i.getUniformBlockIndex(gt,Z.name),at.set(Z,ut))}function jt(Z,gt){let ut=c.get(gt).get(Z);l.get(gt)!==ut&&(i.uniformBlockBinding(gt,ut,Z.__bindingPointIndex),l.set(gt,ut))}function Vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},F=null,G={},u={},p=new WeakMap,g=[],f=null,m=!1,x=null,d=null,v=null,y=null,_=null,w=null,M=null,E=new zt(0,0,0),T=0,S=!1,b=null,C=null,U=null,I=null,R=null,tt.set(0,0,i.canvas.width,i.canvas.height),B.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:lt,bindFramebuffer:dt,drawBuffers:pt,useProgram:yt,setBlending:q,setMaterial:he,setFlipSided:Ot,setCullFace:Wt,setLineWidth:Ft,setPolygonOffset:de,setScissorTest:Ht,activeTexture:O,bindTexture:D,unbindTexture:nt,compressedTexImage2D:ht,compressedTexImage3D:ft,texImage2D:Ct,texImage3D:Xt,updateUBOMapping:ce,uniformBlockBinding:jt,texStorage2D:ue,texStorage3D:xt,texSubImage2D:ct,texSubImage3D:Nt,compressedTexSubImage2D:St,compressedTexSubImage3D:At,scissor:Zt,viewport:It,reset:Vt}}function Tu(i,t,e,n){let s=kx(n);switch(e){case Yu:return i*t;case $u:return i*t;case ju:return i*t*2;case Ol:return i*t/s.components*s.byteLength;case Bl:return i*t/s.components*s.byteLength;case Ju:return i*t*2/s.components*s.byteLength;case Hl:return i*t*2/s.components*s.byteLength;case Zu:return i*t*3/s.components*s.byteLength;case Wn:return i*t*4/s.components*s.byteLength;case Vl:return i*t*4/s.components*s.byteLength;case Ro:case Co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Po:case Io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tc:case Rc:return Math.max(i,16)*Math.max(t,8)/4;case wc:case Ac:return Math.max(i,8)*Math.max(t,8)/2;case Cc:case Pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case zc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case kc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Wc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Xc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Lo:case qc:case Yc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ku:case Zc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case $c:case jc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function kx(i){switch(i){case xi:case Wu:return{byteLength:1,components:1};case Ar:case Xu:case hs:return{byteLength:2,components:1};case kl:case Fl:return{byteLength:2,components:4};case rs:case Nl:case ni:return{byteLength:4,components:1};case qu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Fx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,h=new WeakMap,u,p=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(O,D){return g?new OffscreenCanvas(O,D):No("canvas")}function m(O,D,nt){let ht=1,ft=Ht(O);if((ft.width>nt||ft.height>nt)&&(ht=nt/Math.max(ft.width,ft.height)),ht<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let ct=Math.floor(ht*ft.width),Nt=Math.floor(ht*ft.height);u===void 0&&(u=f(ct,Nt));let St=D?f(ct,Nt):u;return St.width=ct,St.height=Nt,St.getContext("2d").drawImage(O,0,0,ct,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+ct+"x"+Nt+")."),St}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),O;return O}function x(O){return O.generateMipmaps}function d(O){i.generateMipmap(O)}function v(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(O,D,nt,ht,ft=!1){if(O!==null){if(i[O]!==void 0)return i[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let ct=D;if(D===i.RED&&(nt===i.FLOAT&&(ct=i.R32F),nt===i.HALF_FLOAT&&(ct=i.R16F),nt===i.UNSIGNED_BYTE&&(ct=i.R8)),D===i.RED_INTEGER&&(nt===i.UNSIGNED_BYTE&&(ct=i.R8UI),nt===i.UNSIGNED_SHORT&&(ct=i.R16UI),nt===i.UNSIGNED_INT&&(ct=i.R32UI),nt===i.BYTE&&(ct=i.R8I),nt===i.SHORT&&(ct=i.R16I),nt===i.INT&&(ct=i.R32I)),D===i.RG&&(nt===i.FLOAT&&(ct=i.RG32F),nt===i.HALF_FLOAT&&(ct=i.RG16F),nt===i.UNSIGNED_BYTE&&(ct=i.RG8)),D===i.RG_INTEGER&&(nt===i.UNSIGNED_BYTE&&(ct=i.RG8UI),nt===i.UNSIGNED_SHORT&&(ct=i.RG16UI),nt===i.UNSIGNED_INT&&(ct=i.RG32UI),nt===i.BYTE&&(ct=i.RG8I),nt===i.SHORT&&(ct=i.RG16I),nt===i.INT&&(ct=i.RG32I)),D===i.RGB_INTEGER&&(nt===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),nt===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),nt===i.UNSIGNED_INT&&(ct=i.RGB32UI),nt===i.BYTE&&(ct=i.RGB8I),nt===i.SHORT&&(ct=i.RGB16I),nt===i.INT&&(ct=i.RGB32I)),D===i.RGBA_INTEGER&&(nt===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),nt===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),nt===i.UNSIGNED_INT&&(ct=i.RGBA32UI),nt===i.BYTE&&(ct=i.RGBA8I),nt===i.SHORT&&(ct=i.RGBA16I),nt===i.INT&&(ct=i.RGBA32I)),D===i.RGB&&nt===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),D===i.RGBA){let Nt=ft?ta:me.getTransfer(ht);nt===i.FLOAT&&(ct=i.RGBA32F),nt===i.HALF_FLOAT&&(ct=i.RGBA16F),nt===i.UNSIGNED_BYTE&&(ct=Nt===_e?i.SRGB8_ALPHA8:i.RGBA8),nt===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),nt===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function _(O,D){let nt;return O?D===null||D===rs||D===Os?nt=i.DEPTH24_STENCIL8:D===ni?nt=i.DEPTH32F_STENCIL8:D===Ar&&(nt=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===rs||D===Os?nt=i.DEPTH_COMPONENT24:D===ni?nt=i.DEPTH_COMPONENT32F:D===Ar&&(nt=i.DEPTH_COMPONENT16),nt}function w(O,D){return x(O)===!0||O.isFramebufferTexture&&O.minFilter!==Pn&&O.minFilter!==ei?Math.log2(Math.max(D.width,D.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?D.mipmaps.length:1}function M(O){let D=O.target;D.removeEventListener("dispose",M),T(D),D.isVideoTexture&&h.delete(D)}function E(O){let D=O.target;D.removeEventListener("dispose",E),b(D)}function T(O){let D=n.get(O);if(D.__webglInit===void 0)return;let nt=O.source,ht=p.get(nt);if(ht){let ft=ht[D.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&S(O),Object.keys(ht).length===0&&p.delete(nt)}n.remove(O)}function S(O){let D=n.get(O);i.deleteTexture(D.__webglTexture);let nt=O.source,ht=p.get(nt);delete ht[D.__cacheKey],o.memory.textures--}function b(O){let D=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(D.__webglFramebuffer[ht]))for(let ft=0;ft<D.__webglFramebuffer[ht].length;ft++)i.deleteFramebuffer(D.__webglFramebuffer[ht][ft]);else i.deleteFramebuffer(D.__webglFramebuffer[ht]);D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer[ht])}else{if(Array.isArray(D.__webglFramebuffer))for(let ht=0;ht<D.__webglFramebuffer.length;ht++)i.deleteFramebuffer(D.__webglFramebuffer[ht]);else i.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&i.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let ht=0;ht<D.__webglColorRenderbuffer.length;ht++)D.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(D.__webglColorRenderbuffer[ht]);D.__webglDepthRenderbuffer&&i.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let nt=O.textures;for(let ht=0,ft=nt.length;ht<ft;ht++){let ct=n.get(nt[ht]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),o.memory.textures--),n.remove(nt[ht])}n.remove(O)}let C=0;function U(){C=0}function I(){let O=C;return O>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+s.maxTextures),C+=1,O}function R(O){let D=[];return D.push(O.wrapS),D.push(O.wrapT),D.push(O.wrapR||0),D.push(O.magFilter),D.push(O.minFilter),D.push(O.anisotropy),D.push(O.internalFormat),D.push(O.format),D.push(O.type),D.push(O.generateMipmaps),D.push(O.premultiplyAlpha),D.push(O.flipY),D.push(O.unpackAlignment),D.push(O.colorSpace),D.join()}function k(O,D){let nt=n.get(O);if(O.isVideoTexture&&Ft(O),O.isRenderTargetTexture===!1&&O.version>0&&nt.__version!==O.version){let ht=O.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(nt,O,D);return}}e.bindTexture(i.TEXTURE_2D,nt.__webglTexture,i.TEXTURE0+D)}function P(O,D){let nt=n.get(O);if(O.version>0&&nt.__version!==O.version){B(nt,O,D);return}e.bindTexture(i.TEXTURE_2D_ARRAY,nt.__webglTexture,i.TEXTURE0+D)}function L(O,D){let nt=n.get(O);if(O.version>0&&nt.__version!==O.version){B(nt,O,D);return}e.bindTexture(i.TEXTURE_3D,nt.__webglTexture,i.TEXTURE0+D)}function A(O,D){let nt=n.get(O);if(O.version>0&&nt.__version!==O.version){Q(nt,O,D);return}e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture,i.TEXTURE0+D)}let F={[Xn]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[Ec]:i.MIRRORED_REPEAT},G={[Pn]:i.NEAREST,[Fd]:i.NEAREST_MIPMAP_NEAREST,[Kr]:i.NEAREST_MIPMAP_LINEAR,[ei]:i.LINEAR,[Ua]:i.LINEAR_MIPMAP_NEAREST,[pi]:i.LINEAR_MIPMAP_LINEAR},W={[Hd]:i.NEVER,[Yd]:i.ALWAYS,[Vd]:i.LESS,[Qu]:i.LEQUAL,[Gd]:i.EQUAL,[qd]:i.GEQUAL,[Wd]:i.GREATER,[Xd]:i.NOTEQUAL};function K(O,D){if(D.type===ni&&t.has("OES_texture_float_linear")===!1&&(D.magFilter===ei||D.magFilter===Ua||D.magFilter===Kr||D.magFilter===pi||D.minFilter===ei||D.minFilter===Ua||D.minFilter===Kr||D.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,F[D.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,F[D.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,F[D.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,G[D.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,G[D.minFilter]),D.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,W[D.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===Pn||D.minFilter!==Kr&&D.minFilter!==pi||D.type===ni&&t.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||n.get(D).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(O,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,s.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy}}}function tt(O,D){let nt=!1;O.__webglInit===void 0&&(O.__webglInit=!0,D.addEventListener("dispose",M));let ht=D.source,ft=p.get(ht);ft===void 0&&(ft={},p.set(ht,ft));let ct=R(D);if(ct!==O.__cacheKey){ft[ct]===void 0&&(ft[ct]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,nt=!0),ft[ct].usedTimes++;let Nt=ft[O.__cacheKey];Nt!==void 0&&(ft[O.__cacheKey].usedTimes--,Nt.usedTimes===0&&S(D)),O.__cacheKey=ct,O.__webglTexture=ft[ct].texture}return nt}function B(O,D,nt){let ht=i.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),D.isData3DTexture&&(ht=i.TEXTURE_3D);let ft=tt(O,D),ct=D.source;e.bindTexture(ht,O.__webglTexture,i.TEXTURE0+nt);let Nt=n.get(ct);if(ct.version!==Nt.__version||ft===!0){e.activeTexture(i.TEXTURE0+nt);let St=me.getPrimaries(me.workingColorSpace),At=D.colorSpace===Ui?null:me.getPrimaries(D.colorSpace),ue=D.colorSpace===Ui||St===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let xt=m(D.image,!1,s.maxTextureSize);xt=de(D,xt);let Ct=r.convert(D.format,D.colorSpace),Xt=r.convert(D.type),Zt=y(D.internalFormat,Ct,Xt,D.colorSpace,D.isVideoTexture);K(ht,D);let It,ce=D.mipmaps,jt=D.isVideoTexture!==!0,Vt=Nt.__version===void 0||ft===!0,Z=ct.dataReady,gt=w(D,xt);if(D.isDepthTexture)Zt=_(D.format===Bs,D.type),Vt&&(jt?e.texStorage2D(i.TEXTURE_2D,1,Zt,xt.width,xt.height):e.texImage2D(i.TEXTURE_2D,0,Zt,xt.width,xt.height,0,Ct,Xt,null));else if(D.isDataTexture)if(ce.length>0){jt&&Vt&&e.texStorage2D(i.TEXTURE_2D,gt,Zt,ce[0].width,ce[0].height);for(let at=0,ut=ce.length;at<ut;at++)It=ce[at],jt?Z&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,It.width,It.height,Ct,Xt,It.data):e.texImage2D(i.TEXTURE_2D,at,Zt,It.width,It.height,0,Ct,Xt,It.data);D.generateMipmaps=!1}else jt?(Vt&&e.texStorage2D(i.TEXTURE_2D,gt,Zt,xt.width,xt.height),Z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt.width,xt.height,Ct,Xt,xt.data)):e.texImage2D(i.TEXTURE_2D,0,Zt,xt.width,xt.height,0,Ct,Xt,xt.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){jt&&Vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Zt,ce[0].width,ce[0].height,xt.depth);for(let at=0,ut=ce.length;at<ut;at++)if(It=ce[at],D.format!==Wn)if(Ct!==null)if(jt){if(Z)if(D.layerUpdates.size>0){let Rt=Tu(It.width,It.height,D.format,D.type);for(let _t of D.layerUpdates){let Kt=It.data.subarray(_t*Rt/It.data.BYTES_PER_ELEMENT,(_t+1)*Rt/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,_t,It.width,It.height,1,Ct,Kt)}D.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,It.width,It.height,xt.depth,Ct,It.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,Zt,It.width,It.height,xt.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else jt?Z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,It.width,It.height,xt.depth,Ct,Xt,It.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,Zt,It.width,It.height,xt.depth,0,Ct,Xt,It.data)}else{jt&&Vt&&e.texStorage2D(i.TEXTURE_2D,gt,Zt,ce[0].width,ce[0].height);for(let at=0,ut=ce.length;at<ut;at++)It=ce[at],D.format!==Wn?Ct!==null?jt?Z&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,It.width,It.height,Ct,It.data):e.compressedTexImage2D(i.TEXTURE_2D,at,Zt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):jt?Z&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,It.width,It.height,Ct,Xt,It.data):e.texImage2D(i.TEXTURE_2D,at,Zt,It.width,It.height,0,Ct,Xt,It.data)}else if(D.isDataArrayTexture)if(jt){if(Vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Zt,xt.width,xt.height,xt.depth),Z)if(D.layerUpdates.size>0){let at=Tu(xt.width,xt.height,D.format,D.type);for(let ut of D.layerUpdates){let Rt=xt.data.subarray(ut*at/xt.data.BYTES_PER_ELEMENT,(ut+1)*at/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ut,xt.width,xt.height,1,Ct,Xt,Rt)}D.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Ct,Xt,xt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Zt,xt.width,xt.height,xt.depth,0,Ct,Xt,xt.data);else if(D.isData3DTexture)jt?(Vt&&e.texStorage3D(i.TEXTURE_3D,gt,Zt,xt.width,xt.height,xt.depth),Z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Ct,Xt,xt.data)):e.texImage3D(i.TEXTURE_3D,0,Zt,xt.width,xt.height,xt.depth,0,Ct,Xt,xt.data);else if(D.isFramebufferTexture){if(Vt)if(jt)e.texStorage2D(i.TEXTURE_2D,gt,Zt,xt.width,xt.height);else{let at=xt.width,ut=xt.height;for(let Rt=0;Rt<gt;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,Zt,at,ut,0,Ct,Xt,null),at>>=1,ut>>=1}}else if(ce.length>0){if(jt&&Vt){let at=Ht(ce[0]);e.texStorage2D(i.TEXTURE_2D,gt,Zt,at.width,at.height)}for(let at=0,ut=ce.length;at<ut;at++)It=ce[at],jt?Z&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,Ct,Xt,It):e.texImage2D(i.TEXTURE_2D,at,Zt,Ct,Xt,It);D.generateMipmaps=!1}else if(jt){if(Vt){let at=Ht(xt);e.texStorage2D(i.TEXTURE_2D,gt,Zt,at.width,at.height)}Z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,Xt,xt)}else e.texImage2D(i.TEXTURE_2D,0,Zt,Ct,Xt,xt);x(D)&&d(ht),Nt.__version=ct.version,D.onUpdate&&D.onUpdate(D)}O.__version=D.version}function Q(O,D,nt){if(D.image.length!==6)return;let ht=tt(O,D),ft=D.source;e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+nt);let ct=n.get(ft);if(ft.version!==ct.__version||ht===!0){e.activeTexture(i.TEXTURE0+nt);let Nt=me.getPrimaries(me.workingColorSpace),St=D.colorSpace===Ui?null:me.getPrimaries(D.colorSpace),At=D.colorSpace===Ui||Nt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let ue=D.isCompressedTexture||D.image[0].isCompressedTexture,xt=D.image[0]&&D.image[0].isDataTexture,Ct=[];for(let ut=0;ut<6;ut++)!ue&&!xt?Ct[ut]=m(D.image[ut],!0,s.maxCubemapSize):Ct[ut]=xt?D.image[ut].image:D.image[ut],Ct[ut]=de(D,Ct[ut]);let Xt=Ct[0],Zt=r.convert(D.format,D.colorSpace),It=r.convert(D.type),ce=y(D.internalFormat,Zt,It,D.colorSpace),jt=D.isVideoTexture!==!0,Vt=ct.__version===void 0||ht===!0,Z=ft.dataReady,gt=w(D,Xt);K(i.TEXTURE_CUBE_MAP,D);let at;if(ue){jt&&Vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,ce,Xt.width,Xt.height);for(let ut=0;ut<6;ut++){at=Ct[ut].mipmaps;for(let Rt=0;Rt<at.length;Rt++){let _t=at[Rt];D.format!==Wn?Zt!==null?jt?Z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt,0,0,_t.width,_t.height,Zt,_t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt,ce,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt,0,0,_t.width,_t.height,Zt,It,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt,ce,_t.width,_t.height,0,Zt,It,_t.data)}}}else{if(at=D.mipmaps,jt&&Vt){at.length>0&&gt++;let ut=Ht(Ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,ce,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(xt){jt?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Ct[ut].width,Ct[ut].height,Zt,It,Ct[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ce,Ct[ut].width,Ct[ut].height,0,Zt,It,Ct[ut].data);for(let Rt=0;Rt<at.length;Rt++){let Kt=at[Rt].image[ut].image;jt?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt+1,0,0,Kt.width,Kt.height,Zt,It,Kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt+1,ce,Kt.width,Kt.height,0,Zt,It,Kt.data)}}else{jt?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Zt,It,Ct[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ce,Zt,It,Ct[ut]);for(let Rt=0;Rt<at.length;Rt++){let _t=at[Rt];jt?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt+1,0,0,Zt,It,_t.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt+1,ce,Zt,It,_t.image[ut])}}}x(D)&&d(i.TEXTURE_CUBE_MAP),ct.__version=ft.version,D.onUpdate&&D.onUpdate(D)}O.__version=D.version}function Y(O,D,nt,ht,ft,ct){let Nt=r.convert(nt.format,nt.colorSpace),St=r.convert(nt.type),At=y(nt.internalFormat,Nt,St,nt.colorSpace),ue=n.get(D),xt=n.get(nt);if(xt.__renderTarget=D,!ue.__hasExternalTextures){let Ct=Math.max(1,D.width>>ct),Xt=Math.max(1,D.height>>ct);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,ct,At,Ct,Xt,D.depth,0,Nt,St,null):e.texImage2D(ft,ct,At,Ct,Xt,0,Nt,St,null)}e.bindFramebuffer(i.FRAMEBUFFER,O),Wt(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,ft,xt.__webglTexture,0,Ot(D)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,ft,xt.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function j(O,D,nt){if(i.bindRenderbuffer(i.RENDERBUFFER,O),D.depthBuffer){let ht=D.depthTexture,ft=ht&&ht.isDepthTexture?ht.type:null,ct=_(D.stencilBuffer,ft),Nt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=Ot(D);Wt(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St,ct,D.width,D.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,St,ct,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,ct,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,O)}else{let ht=D.textures;for(let ft=0;ft<ht.length;ft++){let ct=ht[ft],Nt=r.convert(ct.format,ct.colorSpace),St=r.convert(ct.type),At=y(ct.internalFormat,Nt,St,ct.colorSpace),ue=Ot(D);nt&&Wt(D)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,At,D.width,D.height):Wt(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,At,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,At,D.width,D.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function lt(O,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,O),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ht=n.get(D.depthTexture);ht.__renderTarget=D,(!ht.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),k(D.depthTexture,0);let ft=ht.__webglTexture,ct=Ot(D);if(D.depthTexture.format===Ds)Wt(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0);else if(D.depthTexture.format===Bs)Wt(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function dt(O){let D=n.get(O),nt=O.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==O.depthTexture){let ht=O.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),ht){let ft=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,ht.removeEventListener("dispose",ft)};ht.addEventListener("dispose",ft),D.__depthDisposeCallback=ft}D.__boundDepthTexture=ht}if(O.depthTexture&&!D.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");lt(D.__webglFramebuffer,O)}else if(nt){D.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[ht]),D.__webglDepthbuffer[ht]===void 0)D.__webglDepthbuffer[ht]=i.createRenderbuffer(),j(D.__webglDepthbuffer[ht],O,!1);else{let ft=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=D.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,ct)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=i.createRenderbuffer(),j(D.__webglDepthbuffer,O,!1);else{let ht=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=D.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(O,D,nt){let ht=n.get(O);D!==void 0&&Y(ht.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),nt!==void 0&&dt(O)}function yt(O){let D=O.texture,nt=n.get(O),ht=n.get(D);O.addEventListener("dispose",E);let ft=O.textures,ct=O.isWebGLCubeRenderTarget===!0,Nt=ft.length>1;if(Nt||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=D.version,o.memory.textures++),ct){nt.__webglFramebuffer=[];for(let St=0;St<6;St++)if(D.mipmaps&&D.mipmaps.length>0){nt.__webglFramebuffer[St]=[];for(let At=0;At<D.mipmaps.length;At++)nt.__webglFramebuffer[St][At]=i.createFramebuffer()}else nt.__webglFramebuffer[St]=i.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){nt.__webglFramebuffer=[];for(let St=0;St<D.mipmaps.length;St++)nt.__webglFramebuffer[St]=i.createFramebuffer()}else nt.__webglFramebuffer=i.createFramebuffer();if(Nt)for(let St=0,At=ft.length;St<At;St++){let ue=n.get(ft[St]);ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture(),o.memory.textures++)}if(O.samples>0&&Wt(O)===!1){nt.__webglMultisampledFramebuffer=i.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let St=0;St<ft.length;St++){let At=ft[St];nt.__webglColorRenderbuffer[St]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,nt.__webglColorRenderbuffer[St]);let ue=r.convert(At.format,At.colorSpace),xt=r.convert(At.type),Ct=y(At.internalFormat,ue,xt,At.colorSpace,O.isXRRenderTarget===!0),Xt=Ot(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,Ct,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,nt.__webglColorRenderbuffer[St])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(nt.__webglDepthRenderbuffer=i.createRenderbuffer(),j(nt.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),K(i.TEXTURE_CUBE_MAP,D);for(let St=0;St<6;St++)if(D.mipmaps&&D.mipmaps.length>0)for(let At=0;At<D.mipmaps.length;At++)Y(nt.__webglFramebuffer[St][At],O,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,At);else Y(nt.__webglFramebuffer[St],O,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);x(D)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let St=0,At=ft.length;St<At;St++){let ue=ft[St],xt=n.get(ue);e.bindTexture(i.TEXTURE_2D,xt.__webglTexture),K(i.TEXTURE_2D,ue),Y(nt.__webglFramebuffer,O,ue,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,0),x(ue)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let St=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(St=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,ht.__webglTexture),K(St,D),D.mipmaps&&D.mipmaps.length>0)for(let At=0;At<D.mipmaps.length;At++)Y(nt.__webglFramebuffer[At],O,D,i.COLOR_ATTACHMENT0,St,At);else Y(nt.__webglFramebuffer,O,D,i.COLOR_ATTACHMENT0,St,0);x(D)&&d(St),e.unbindTexture()}O.depthBuffer&&dt(O)}function Pt(O){let D=O.textures;for(let nt=0,ht=D.length;nt<ht;nt++){let ft=D[nt];if(x(ft)){let ct=v(O),Nt=n.get(ft).__webglTexture;e.bindTexture(ct,Nt),d(ct),e.unbindTexture()}}}let qt=[],q=[];function he(O){if(O.samples>0){if(Wt(O)===!1){let D=O.textures,nt=O.width,ht=O.height,ft=i.COLOR_BUFFER_BIT,ct=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=n.get(O),St=D.length>1;if(St)for(let At=0;At<D.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let At=0;At<D.length;At++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),St){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[At]);let ue=n.get(D[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ue,0)}i.blitFramebuffer(0,0,nt,ht,0,0,nt,ht,ft,i.NEAREST),l===!0&&(qt.length=0,q.length=0,qt.push(i.COLOR_ATTACHMENT0+At),O.depthBuffer&&O.resolveDepthBuffer===!1&&(qt.push(ct),q.push(ct),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),St)for(let At=0;At<D.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[At]);let ue=n.get(D[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,ue,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&l){let D=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[D])}}}function Ot(O){return Math.min(s.maxSamples,O.samples)}function Wt(O){let D=n.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function Ft(O){let D=o.render.frame;h.get(O)!==D&&(h.set(O,D),O.update())}function de(O,D){let nt=O.colorSpace,ht=O.format,ft=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||nt!==$s&&nt!==Ui&&(me.getTransfer(nt)===_e?(ht!==Wn||ft!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),D}function Ht(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=U,this.setTexture2D=k,this.setTexture2DArray=P,this.setTexture3D=L,this.setTextureCube=A,this.rebindTextures=pt,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=Pt,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=Wt}function Ox(i,t){function e(n,s=Ui){let r,o=me.getTransfer(s);if(n===xi)return i.UNSIGNED_BYTE;if(n===kl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wu)return i.BYTE;if(n===Xu)return i.SHORT;if(n===Ar)return i.UNSIGNED_SHORT;if(n===Nl)return i.INT;if(n===rs)return i.UNSIGNED_INT;if(n===ni)return i.FLOAT;if(n===hs)return i.HALF_FLOAT;if(n===Yu)return i.ALPHA;if(n===Zu)return i.RGB;if(n===Wn)return i.RGBA;if(n===$u)return i.LUMINANCE;if(n===ju)return i.LUMINANCE_ALPHA;if(n===Ds)return i.DEPTH_COMPONENT;if(n===Bs)return i.DEPTH_STENCIL;if(n===Ol)return i.RED;if(n===Bl)return i.RED_INTEGER;if(n===Ju)return i.RG;if(n===Hl)return i.RG_INTEGER;if(n===Vl)return i.RGBA_INTEGER;if(n===Ro||n===Co||n===Po||n===Io)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wc||n===Tc||n===Ac||n===Rc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cc||n===Pc||n===Ic)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cc||n===Pc)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ic)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Lc||n===Dc||n===zc||n===Uc||n===Nc||n===kc||n===Fc||n===Oc||n===Bc||n===Hc||n===Vc||n===Gc||n===Wc||n===Xc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Lc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lo||n===qc||n===Yc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Lo)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ku||n===Zc||n===$c||n===jc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Lo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$c)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ul=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ie=class extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bx={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let m of t.hand.values()){let x=e.getJointPose(m,n),d=this._getHandJoint(c,m);x!==null&&(d.matrix.fromArray(x.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=x.radius),d.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),g=.02,f=.005;c.inputState.pinching&&p>g+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=g-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Hx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vx=`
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

}`,fl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new En,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new zn({vertexShader:Hx,fragmentShader:Vx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Gt(new an(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dl=class extends Oi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,g=null,f=null,m=new fl,x=e.getContextAttributes(),d=null,v=null,y=[],_=[],w=new ie,M=null,E=new dn;E.viewport=new Ee;let T=new dn;T.viewport=new Ee;let S=[E,T],b=new ul,C=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let Q=y[B];return Q===void 0&&(Q=new Tr,y[B]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(B){let Q=y[B];return Q===void 0&&(Q=new Tr,y[B]=Q),Q.getGripSpace()},this.getHand=function(B){let Q=y[B];return Q===void 0&&(Q=new Tr,y[B]=Q),Q.getHandSpace()};function I(B){let Q=_.indexOf(B.inputSource);if(Q===-1)return;let Y=y[Q];Y!==void 0&&(Y.update(B.inputSource,B.frame,c||o),Y.dispatchEvent({type:B.type,data:B.inputSource}))}function R(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",R),s.removeEventListener("inputsourceschange",k);for(let B=0;B<y.length;B++){let Q=_[B];Q!==null&&(_[B]=null,y[B].disconnect(Q))}C=null,U=null,m.reset(),t.setRenderTarget(d),g=null,p=null,u=null,s=null,v=null,tt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return p!==null?p:g},this.getBinding=function(){return u},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",R),s.addEventListener("inputsourceschange",k),x.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(w),s.renderState.layers===void 0){let Q={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),v=new qn(g.framebufferWidth,g.framebufferHeight,{format:Wn,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let Q=null,Y=null,j=null;x.depth&&(j=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=x.stencil?Bs:Ds,Y=x.stencil?Os:rs);let lt={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:r};u=new XRWebGLBinding(s,e),p=u.createProjectionLayer(lt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),v=new qn(p.textureWidth,p.textureHeight,{format:Wn,type:xi,depthTexture:new Go(p.textureWidth,p.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),tt.setContext(s),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(B){for(let Q=0;Q<B.removed.length;Q++){let Y=B.removed[Q],j=_.indexOf(Y);j>=0&&(_[j]=null,y[j].disconnect(Y))}for(let Q=0;Q<B.added.length;Q++){let Y=B.added[Q],j=_.indexOf(Y);if(j===-1){for(let dt=0;dt<y.length;dt++)if(dt>=_.length){_.push(Y),j=dt;break}else if(_[dt]===null){_[dt]=Y,j=dt;break}if(j===-1)break}let lt=y[j];lt&&lt.connect(Y)}}let P=new X,L=new X;function A(B,Q,Y){P.setFromMatrixPosition(Q.matrixWorld),L.setFromMatrixPosition(Y.matrixWorld);let j=P.distanceTo(L),lt=Q.projectionMatrix.elements,dt=Y.projectionMatrix.elements,pt=lt[14]/(lt[10]-1),yt=lt[14]/(lt[10]+1),Pt=(lt[9]+1)/lt[5],qt=(lt[9]-1)/lt[5],q=(lt[8]-1)/lt[0],he=(dt[8]+1)/dt[0],Ot=pt*q,Wt=pt*he,Ft=j/(-q+he),de=Ft*-q;if(Q.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(de),B.translateZ(Ft),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),lt[10]===-1)B.projectionMatrix.copy(Q.projectionMatrix),B.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Ht=pt+Ft,O=yt+Ft,D=Ot-de,nt=Wt+(j-de),ht=Pt*yt/O*Ht,ft=qt*yt/O*Ht;B.projectionMatrix.makePerspective(D,nt,ht,ft,Ht,O),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function F(B,Q){Q===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(Q.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let Q=B.near,Y=B.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(Y=m.depthFar)),b.near=T.near=E.near=Q,b.far=T.far=E.far=Y,(C!==b.near||U!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),C=b.near,U=b.far),E.layers.mask=B.layers.mask|2,T.layers.mask=B.layers.mask|4,b.layers.mask=E.layers.mask|T.layers.mask;let j=B.parent,lt=b.cameras;F(b,j);for(let dt=0;dt<lt.length;dt++)F(lt[dt],j);lt.length===2?A(b,E,T):b.projectionMatrix.copy(E.projectionMatrix),G(B,b,j)};function G(B,Q,Y){Y===null?B.matrix.copy(Q.matrixWorld):(B.matrix.copy(Y.matrixWorld),B.matrix.invert(),B.matrix.multiply(Q.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(Q.projectionMatrix),B.projectionMatrixInverse.copy(Q.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Kc*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(p===null&&g===null))return l},this.setFoveation=function(B){l=B,p!==null&&(p.fixedFoveation=B),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(b)};let W=null;function K(B,Q){if(h=Q.getViewerPose(c||o),f=Q,h!==null){let Y=h.views;g!==null&&(t.setRenderTargetFramebuffer(v,g.framebuffer),t.setRenderTarget(v));let j=!1;Y.length!==b.cameras.length&&(b.cameras.length=0,j=!0);for(let dt=0;dt<Y.length;dt++){let pt=Y[dt],yt=null;if(g!==null)yt=g.getViewport(pt);else{let qt=u.getViewSubImage(p,pt);yt=qt.viewport,dt===0&&(t.setRenderTargetTextures(v,qt.colorTexture,p.ignoreDepthValues?void 0:qt.depthStencilTexture),t.setRenderTarget(v))}let Pt=S[dt];Pt===void 0&&(Pt=new dn,Pt.layers.enable(dt),Pt.viewport=new Ee,S[dt]=Pt),Pt.matrix.fromArray(pt.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(pt.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(yt.x,yt.y,yt.width,yt.height),dt===0&&(b.matrix.copy(Pt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),j===!0&&b.cameras.push(Pt)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")){let dt=u.getDepthInformation(Y[0]);dt&&dt.isValid&&dt.texture&&m.init(t,dt,s.renderState)}}for(let Y=0;Y<y.length;Y++){let j=_[Y],lt=y[Y];j!==null&&lt!==void 0&&lt.update(j,Q,c||o)}W&&W(B,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),f=null}let tt=new rf;tt.setAnimationLoop(K),this.setAnimationLoop=function(B){W=B},this.dispose=function(){}}},ts=new Ye,Gx=new te;function Wx(i,t){function e(x,d){x.matrixAutoUpdate===!0&&x.updateMatrix(),d.value.copy(x.matrix)}function n(x,d){d.color.getRGB(x.fogColor.value,sf(i)),d.isFog?(x.fogNear.value=d.near,x.fogFar.value=d.far):d.isFogExp2&&(x.fogDensity.value=d.density)}function s(x,d,v,y,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(x,d):d.isMeshToonMaterial?(r(x,d),u(x,d)):d.isMeshPhongMaterial?(r(x,d),h(x,d)):d.isMeshStandardMaterial?(r(x,d),p(x,d),d.isMeshPhysicalMaterial&&g(x,d,_)):d.isMeshMatcapMaterial?(r(x,d),f(x,d)):d.isMeshDepthMaterial?r(x,d):d.isMeshDistanceMaterial?(r(x,d),m(x,d)):d.isMeshNormalMaterial?r(x,d):d.isLineBasicMaterial?(o(x,d),d.isLineDashedMaterial&&a(x,d)):d.isPointsMaterial?l(x,d,v,y):d.isSpriteMaterial?c(x,d):d.isShadowMaterial?(x.color.value.copy(d.color),x.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(x,d){x.opacity.value=d.opacity,d.color&&x.diffuse.value.copy(d.color),d.emissive&&x.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(x.map.value=d.map,e(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,e(d.alphaMap,x.alphaMapTransform)),d.bumpMap&&(x.bumpMap.value=d.bumpMap,e(d.bumpMap,x.bumpMapTransform),x.bumpScale.value=d.bumpScale,d.side===on&&(x.bumpScale.value*=-1)),d.normalMap&&(x.normalMap.value=d.normalMap,e(d.normalMap,x.normalMapTransform),x.normalScale.value.copy(d.normalScale),d.side===on&&x.normalScale.value.negate()),d.displacementMap&&(x.displacementMap.value=d.displacementMap,e(d.displacementMap,x.displacementMapTransform),x.displacementScale.value=d.displacementScale,x.displacementBias.value=d.displacementBias),d.emissiveMap&&(x.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,x.emissiveMapTransform)),d.specularMap&&(x.specularMap.value=d.specularMap,e(d.specularMap,x.specularMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest);let v=t.get(d),y=v.envMap,_=v.envMapRotation;y&&(x.envMap.value=y,ts.copy(_),ts.x*=-1,ts.y*=-1,ts.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),x.envMapRotation.value.setFromMatrix4(Gx.makeRotationFromEuler(ts)),x.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=d.reflectivity,x.ior.value=d.ior,x.refractionRatio.value=d.refractionRatio),d.lightMap&&(x.lightMap.value=d.lightMap,x.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,x.lightMapTransform)),d.aoMap&&(x.aoMap.value=d.aoMap,x.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,x.aoMapTransform))}function o(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,d.map&&(x.map.value=d.map,e(d.map,x.mapTransform))}function a(x,d){x.dashSize.value=d.dashSize,x.totalSize.value=d.dashSize+d.gapSize,x.scale.value=d.scale}function l(x,d,v,y){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.size.value=d.size*v,x.scale.value=y*.5,d.map&&(x.map.value=d.map,e(d.map,x.uvTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,e(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function c(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.rotation.value=d.rotation,d.map&&(x.map.value=d.map,e(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,e(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function h(x,d){x.specular.value.copy(d.specular),x.shininess.value=Math.max(d.shininess,1e-4)}function u(x,d){d.gradientMap&&(x.gradientMap.value=d.gradientMap)}function p(x,d){x.metalness.value=d.metalness,d.metalnessMap&&(x.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,x.metalnessMapTransform)),x.roughness.value=d.roughness,d.roughnessMap&&(x.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,x.roughnessMapTransform)),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)}function g(x,d,v){x.ior.value=d.ior,d.sheen>0&&(x.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),x.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(x.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,x.sheenColorMapTransform)),d.sheenRoughnessMap&&(x.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,x.sheenRoughnessMapTransform))),d.clearcoat>0&&(x.clearcoat.value=d.clearcoat,x.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(x.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,x.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(x.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===on&&x.clearcoatNormalScale.value.negate())),d.dispersion>0&&(x.dispersion.value=d.dispersion),d.iridescence>0&&(x.iridescence.value=d.iridescence,x.iridescenceIOR.value=d.iridescenceIOR,x.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(x.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,x.iridescenceMapTransform)),d.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),d.transmission>0&&(x.transmission.value=d.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(x.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,x.transmissionMapTransform)),x.thickness.value=d.thickness,d.thicknessMap&&(x.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=d.attenuationDistance,x.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(x.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(x.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=d.specularIntensity,x.specularColor.value.copy(d.specularColor),d.specularColorMap&&(x.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,x.specularColorMapTransform)),d.specularIntensityMap&&(x.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,x.specularIntensityMapTransform))}function f(x,d){d.matcap&&(x.matcap.value=d.matcap)}function m(x,d){let v=t.get(d).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Xx(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function c(v,y){let _=s[v.id];_===void 0&&(f(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",x));let w=y.program;n.updateUBOMapping(v,w);let M=t.render.frame;r[v.id]!==M&&(p(v),r[v.id]=M)}function h(v){let y=u();v.__bindingPointIndex=y;let _=i.createBuffer(),w=v.__size,M=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,w,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(v){let y=s[v.id],_=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let M=0,E=_.length;M<E;M++){let T=Array.isArray(_[M])?_[M]:[_[M]];for(let S=0,b=T.length;S<b;S++){let C=T[S];if(g(C,M,S,w)===!0){let U=C.__offset,I=Array.isArray(C.value)?C.value:[C.value],R=0;for(let k=0;k<I.length;k++){let P=I[k],L=m(P);typeof P=="number"||typeof P=="boolean"?(C.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,U+R,C.__data)):P.isMatrix3?(C.__data[0]=P.elements[0],C.__data[1]=P.elements[1],C.__data[2]=P.elements[2],C.__data[3]=0,C.__data[4]=P.elements[3],C.__data[5]=P.elements[4],C.__data[6]=P.elements[5],C.__data[7]=0,C.__data[8]=P.elements[6],C.__data[9]=P.elements[7],C.__data[10]=P.elements[8],C.__data[11]=0):(P.toArray(C.__data,R),R+=L.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(v,y,_,w){let M=v.value,E=y+"_"+_;if(w[E]===void 0)return typeof M=="number"||typeof M=="boolean"?w[E]=M:w[E]=M.clone(),!0;{let T=w[E];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return w[E]=M,!0}else if(T.equals(M)===!1)return T.copy(M),!0}return!1}function f(v){let y=v.uniforms,_=0,w=16;for(let E=0,T=y.length;E<T;E++){let S=Array.isArray(y[E])?y[E]:[y[E]];for(let b=0,C=S.length;b<C;b++){let U=S[b],I=Array.isArray(U.value)?U.value:[U.value];for(let R=0,k=I.length;R<k;R++){let P=I[R],L=m(P),A=_%w,F=A%L.boundary,G=A+F;_+=F,G!==0&&w-G<L.storage&&(_+=w-G),U.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=L.storage}}}let M=_%w;return M>0&&(_+=w-M),v.__size=_,v.__cache={},this}function m(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function x(v){let y=v.target;y.removeEventListener("dispose",x);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Wo=class{constructor(t={}){let{canvas:e=$d(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let f=new Uint32Array(4),m=new Int32Array(4),x=null,d=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Me,this.toneMapping=ki,this.toneMappingExposure=1;let _=this,w=!1,M=0,E=0,T=null,S=-1,b=null,C=new Ee,U=new Ee,I=null,R=new zt(0),k=0,P=e.width,L=e.height,A=1,F=null,G=null,W=new Ee(0,0,P,L),K=new Ee(0,0,P,L),tt=!1,B=new Cr,Q=!1,Y=!1,j=new te,lt=new te,dt=new X,pt=new Ee,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pt=!1;function qt(){return T===null?A:1}let q=n;function he(N,$){return e.getContext(N,$)}try{let N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ll}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),q===null){let $="webgl2";if(q=he($,N),q===null)throw he($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let Ot,Wt,Ft,de,Ht,O,D,nt,ht,ft,ct,Nt,St,At,ue,xt,Ct,Xt,Zt,It,ce,jt,Vt,Z;function gt(){Ot=new ag(q),Ot.init(),jt=new Ox(q,Ot),Wt=new eg(q,Ot,t,jt),Ft=new Nx(q,Ot),Wt.reverseDepthBuffer&&p&&Ft.buffers.depth.setReversed(!0),de=new hg(q),Ht=new Sx,O=new Fx(q,Ot,Ft,Ht,Wt,jt,de),D=new ig(_),nt=new og(_),ht=new xp(q),Vt=new Qm(q,ht),ft=new cg(q,ht,de,Vt),ct=new fg(q,ft,ht,de),Zt=new ug(q,Wt,O),xt=new ng(Ht),Nt=new bx(_,D,nt,Ot,Wt,Vt,xt),St=new Wx(_,Ht),At=new wx,ue=new Ix(Ot),Xt=new Km(_,D,nt,Ft,ct,g,l),Ct=new zx(_,ct,Wt),Z=new Xx(q,de,Wt,Ft),It=new tg(q,Ot,de),ce=new lg(q,Ot,de),de.programs=Nt.programs,_.capabilities=Wt,_.extensions=Ot,_.properties=Ht,_.renderLists=At,_.shadowMap=Ct,_.state=Ft,_.info=de}gt();let at=new dl(_,q);this.xr=at,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let N=Ot.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=Ot.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return A},this.setPixelRatio=function(N){N!==void 0&&(A=N,this.setSize(P,L,!1))},this.getSize=function(N){return N.set(P,L)},this.setSize=function(N,$,ot=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=N,L=$,e.width=Math.floor(N*A),e.height=Math.floor($*A),ot===!0&&(e.style.width=N+"px",e.style.height=$+"px"),this.setViewport(0,0,N,$)},this.getDrawingBufferSize=function(N){return N.set(P*A,L*A).floor()},this.setDrawingBufferSize=function(N,$,ot){P=N,L=$,A=ot,e.width=Math.floor(N*ot),e.height=Math.floor($*ot),this.setViewport(0,0,N,$)},this.getCurrentViewport=function(N){return N.copy(C)},this.getViewport=function(N){return N.copy(W)},this.setViewport=function(N,$,ot,st){N.isVector4?W.set(N.x,N.y,N.z,N.w):W.set(N,$,ot,st),Ft.viewport(C.copy(W).multiplyScalar(A).round())},this.getScissor=function(N){return N.copy(K)},this.setScissor=function(N,$,ot,st){N.isVector4?K.set(N.x,N.y,N.z,N.w):K.set(N,$,ot,st),Ft.scissor(U.copy(K).multiplyScalar(A).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(N){Ft.setScissorTest(tt=N)},this.setOpaqueSort=function(N){F=N},this.setTransparentSort=function(N){G=N},this.getClearColor=function(N){return N.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor.apply(Xt,arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha.apply(Xt,arguments)},this.clear=function(N=!0,$=!0,ot=!0){let st=0;if(N){let J=!1;if(T!==null){let vt=T.texture.format;J=vt===Vl||vt===Hl||vt===Bl}if(J){let vt=T.texture.type,Tt=vt===xi||vt===rs||vt===Ar||vt===Os||vt===kl||vt===Fl,Lt=Xt.getClearColor(),Ut=Xt.getClearAlpha(),$t=Lt.r,Qt=Lt.g,kt=Lt.b;Tt?(f[0]=$t,f[1]=Qt,f[2]=kt,f[3]=Ut,q.clearBufferuiv(q.COLOR,0,f)):(m[0]=$t,m[1]=Qt,m[2]=kt,m[3]=Ut,q.clearBufferiv(q.COLOR,0,m))}else st|=q.COLOR_BUFFER_BIT}$&&(st|=q.DEPTH_BUFFER_BIT),ot&&(st|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),At.dispose(),ue.dispose(),Ht.dispose(),D.dispose(),nt.dispose(),ct.dispose(),Vt.dispose(),Z.dispose(),Nt.dispose(),at.dispose(),at.removeEventListener("sessionstart",si),at.removeEventListener("sessionend",hr),yn.stop()};function ut(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Rt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let N=de.autoReset,$=Ct.enabled,ot=Ct.autoUpdate,st=Ct.needsUpdate,J=Ct.type;gt(),de.autoReset=N,Ct.enabled=$,Ct.autoUpdate=ot,Ct.needsUpdate=st,Ct.type=J}function _t(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Kt(N){let $=N.target;$.removeEventListener("dispose",Kt),we($)}function we(N){Ce(N),Ht.remove(N)}function Ce(N){let $=Ht.get(N).programs;$!==void 0&&($.forEach(function(ot){Nt.releaseProgram(ot)}),N.isShaderMaterial&&Nt.releaseShaderCache(N))}this.renderBufferDirect=function(N,$,ot,st,J,vt){$===null&&($=yt);let Tt=J.isMesh&&J.matrixWorld.determinant()<0,Lt=jr(N,$,ot,st,J);Ft.setMaterial(st,Tt);let Ut=ot.index,$t=1;if(st.wireframe===!0){if(Ut=ft.getWireframeAttribute(ot),Ut===void 0)return;$t=2}let Qt=ot.drawRange,kt=ot.attributes.position,le=Qt.start*$t,xe=(Qt.start+Qt.count)*$t;vt!==null&&(le=Math.max(le,vt.start*$t),xe=Math.min(xe,(vt.start+vt.count)*$t)),Ut!==null?(le=Math.max(le,0),xe=Math.min(xe,Ut.count)):kt!=null&&(le=Math.max(le,0),xe=Math.min(xe,kt.count));let ve=xe-le;if(ve<0||ve===1/0)return;Vt.setup(J,st,Lt,ot,Ut);let Ze,Jt=It;if(Ut!==null&&(Ze=ht.get(Ut),Jt=ce,Jt.setIndex(Ze)),J.isMesh)st.wireframe===!0?(Ft.setLineWidth(st.wireframeLinewidth*qt()),Jt.setMode(q.LINES)):Jt.setMode(q.TRIANGLES);else if(J.isLine){let Bt=st.linewidth;Bt===void 0&&(Bt=1),Ft.setLineWidth(Bt*qt()),J.isLineSegments?Jt.setMode(q.LINES):J.isLineLoop?Jt.setMode(q.LINE_LOOP):Jt.setMode(q.LINE_STRIP)}else J.isPoints?Jt.setMode(q.POINTS):J.isSprite&&Jt.setMode(q.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Jt.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(Ot.get("WEBGL_multi_draw"))Jt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Bt=J._multiDrawStarts,en=J._multiDrawCounts,ae=J._multiDrawCount,An=Ut?ht.get(Ut).bytesPerElement:1,In=Ht.get(st).currentProgram.getUniforms();for(let We=0;We<ae;We++)In.setValue(q,"_gl_DrawID",We),Jt.render(Bt[We]/An,en[We])}else if(J.isInstancedMesh)Jt.renderInstances(le,ve,J.count);else if(ot.isInstancedBufferGeometry){let Bt=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,en=Math.min(ot.instanceCount,Bt);Jt.renderInstances(le,ve,en)}else Jt.render(le,ve)};function pe(N,$,ot){N.transparent===!0&&N.side===Ne&&N.forceSinglePass===!1?(N.side=on,N.needsUpdate=!0,Zi(N,$,ot),N.side=Fi,N.needsUpdate=!0,Zi(N,$,ot),N.side=Ne):Zi(N,$,ot)}this.compile=function(N,$,ot=null){ot===null&&(ot=N),d=ue.get(ot),d.init($),y.push(d),ot.traverseVisible(function(J){J.isLight&&J.layers.test($.layers)&&(d.pushLight(J),J.castShadow&&d.pushShadow(J))}),N!==ot&&N.traverseVisible(function(J){J.isLight&&J.layers.test($.layers)&&(d.pushLight(J),J.castShadow&&d.pushShadow(J))}),d.setupLights();let st=new Set;return N.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let vt=J.material;if(vt)if(Array.isArray(vt))for(let Tt=0;Tt<vt.length;Tt++){let Lt=vt[Tt];pe(Lt,ot,J),st.add(Lt)}else pe(vt,ot,J),st.add(vt)}),y.pop(),d=null,st},this.compileAsync=function(N,$,ot=null){let st=this.compile(N,$,ot);return new Promise(J=>{function vt(){if(st.forEach(function(Tt){Ht.get(Tt).currentProgram.isReady()&&st.delete(Tt)}),st.size===0){J(N);return}setTimeout(vt,10)}Ot.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let hn=null;function un(N){hn&&hn(N)}function si(){yn.stop()}function hr(){yn.start()}let yn=new rf;yn.setAnimationLoop(un),typeof self<"u"&&yn.setContext(self),this.setAnimationLoop=function(N){hn=N,at.setAnimationLoop(N),N===null?yn.stop():yn.start()},at.addEventListener("sessionstart",si),at.addEventListener("sessionend",hr),this.render=function(N,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera($),$=at.getCamera()),N.isScene===!0&&N.onBeforeRender(_,N,$,T),d=ue.get(N,y.length),d.init($),y.push(d),lt.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),B.setFromProjectionMatrix(lt),Y=this.localClippingEnabled,Q=xt.init(this.clippingPlanes,Y),x=At.get(N,v.length),x.init(),v.push(x),at.enabled===!0&&at.isPresenting===!0){let vt=_.xr.getDepthSensingMesh();vt!==null&&Ai(vt,$,-1/0,_.sortObjects)}Ai(N,$,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(F,G),Pt=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Pt&&Xt.addToRenderList(x,N),this.info.render.frame++,Q===!0&&xt.beginShadows();let ot=d.state.shadowsArray;Ct.render(ot,N,$),Q===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();let st=x.opaque,J=x.transmissive;if(d.setupLights(),$.isArrayCamera){let vt=$.cameras;if(J.length>0)for(let Tt=0,Lt=vt.length;Tt<Lt;Tt++){let Ut=vt[Tt];fr(st,J,N,Ut)}Pt&&Xt.render(N);for(let Tt=0,Lt=vt.length;Tt<Lt;Tt++){let Ut=vt[Tt];ur(x,N,Ut,Ut.viewport)}}else J.length>0&&fr(st,J,N,$),Pt&&Xt.render(N),ur(x,N,$);T!==null&&(O.updateMultisampleRenderTarget(T),O.updateRenderTargetMipmap(T)),N.isScene===!0&&N.onAfterRender(_,N,$),Vt.resetDefaultState(),S=-1,b=null,y.pop(),y.length>0?(d=y[y.length-1],Q===!0&&xt.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?x=v[v.length-1]:x=null};function Ai(N,$,ot,st){if(N.visible===!1)return;if(N.layers.test($.layers)){if(N.isGroup)ot=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update($);else if(N.isLight)d.pushLight(N),N.castShadow&&d.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||B.intersectsSprite(N)){st&&pt.setFromMatrixPosition(N.matrixWorld).applyMatrix4(lt);let Tt=ct.update(N),Lt=N.material;Lt.visible&&x.push(N,Tt,Lt,ot,pt.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||B.intersectsObject(N))){let Tt=ct.update(N),Lt=N.material;if(st&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),pt.copy(N.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),pt.copy(Tt.boundingSphere.center)),pt.applyMatrix4(N.matrixWorld).applyMatrix4(lt)),Array.isArray(Lt)){let Ut=Tt.groups;for(let $t=0,Qt=Ut.length;$t<Qt;$t++){let kt=Ut[$t],le=Lt[kt.materialIndex];le&&le.visible&&x.push(N,Tt,le,ot,pt.z,kt)}}else Lt.visible&&x.push(N,Tt,Lt,ot,pt.z,null)}}let vt=N.children;for(let Tt=0,Lt=vt.length;Tt<Lt;Tt++)Ai(vt[Tt],$,ot,st)}function ur(N,$,ot,st){let J=N.opaque,vt=N.transmissive,Tt=N.transparent;d.setupLightsView(ot),Q===!0&&xt.setGlobalState(_.clippingPlanes,ot),st&&Ft.viewport(C.copy(st)),J.length>0&&ds(J,$,ot),vt.length>0&&ds(vt,$,ot),Tt.length>0&&ds(Tt,$,ot),Ft.buffers.depth.setTest(!0),Ft.buffers.depth.setMask(!0),Ft.buffers.color.setMask(!0),Ft.setPolygonOffset(!1)}function fr(N,$,ot,st){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[st.id]===void 0&&(d.state.transmissionRenderTarget[st.id]=new qn(1,1,{generateMipmaps:!0,type:Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float")?hs:xi,minFilter:pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:me.workingColorSpace}));let vt=d.state.transmissionRenderTarget[st.id],Tt=st.viewport||C;vt.setSize(Tt.z,Tt.w);let Lt=_.getRenderTarget();_.setRenderTarget(vt),_.getClearColor(R),k=_.getClearAlpha(),k<1&&_.setClearColor(16777215,.5),_.clear(),Pt&&Xt.render(ot);let Ut=_.toneMapping;_.toneMapping=ki;let $t=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),d.setupLightsView(st),Q===!0&&xt.setGlobalState(_.clippingPlanes,st),ds(N,ot,st),O.updateMultisampleRenderTarget(vt),O.updateRenderTargetMipmap(vt),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let kt=0,le=$.length;kt<le;kt++){let xe=$[kt],ve=xe.object,Ze=xe.geometry,Jt=xe.material,Bt=xe.group;if(Jt.side===Ne&&ve.layers.test(st.layers)){let en=Jt.side;Jt.side=on,Jt.needsUpdate=!0,dr(ve,ot,st,Ze,Jt,Bt),Jt.side=en,Jt.needsUpdate=!0,Qt=!0}}Qt===!0&&(O.updateMultisampleRenderTarget(vt),O.updateRenderTargetMipmap(vt))}_.setRenderTarget(Lt),_.setClearColor(R,k),$t!==void 0&&(st.viewport=$t),_.toneMapping=Ut}function ds(N,$,ot){let st=$.isScene===!0?$.overrideMaterial:null;for(let J=0,vt=N.length;J<vt;J++){let Tt=N[J],Lt=Tt.object,Ut=Tt.geometry,$t=st===null?Tt.material:st,Qt=Tt.group;Lt.layers.test(ot.layers)&&dr(Lt,$,ot,Ut,$t,Qt)}}function dr(N,$,ot,st,J,vt){N.onBeforeRender(_,$,ot,st,J,vt),N.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),J.onBeforeRender(_,$,ot,st,N,vt),J.transparent===!0&&J.side===Ne&&J.forceSinglePass===!1?(J.side=on,J.needsUpdate=!0,_.renderBufferDirect(ot,$,st,J,N,vt),J.side=Fi,J.needsUpdate=!0,_.renderBufferDirect(ot,$,st,J,N,vt),J.side=Ne):_.renderBufferDirect(ot,$,st,J,N,vt),N.onAfterRender(_,$,ot,st,J,vt)}function Zi(N,$,ot){$.isScene!==!0&&($=yt);let st=Ht.get(N),J=d.state.lights,vt=d.state.shadowsArray,Tt=J.state.version,Lt=Nt.getParameters(N,J.state,vt,$,ot),Ut=Nt.getProgramCacheKey(Lt),$t=st.programs;st.environment=N.isMeshStandardMaterial?$.environment:null,st.fog=$.fog,st.envMap=(N.isMeshStandardMaterial?nt:D).get(N.envMap||st.environment),st.envMapRotation=st.environment!==null&&N.envMap===null?$.environmentRotation:N.envMapRotation,$t===void 0&&(N.addEventListener("dispose",Kt),$t=new Map,st.programs=$t);let Qt=$t.get(Ut);if(Qt!==void 0){if(st.currentProgram===Qt&&st.lightsStateVersion===Tt)return pr(N,Lt),Qt}else Lt.uniforms=Nt.getUniforms(N),N.onBeforeCompile(Lt,_),Qt=Nt.acquireProgram(Lt,Ut),$t.set(Ut,Qt),st.uniforms=Lt.uniforms;let kt=st.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(kt.clippingPlanes=xt.uniform),pr(N,Lt),st.needsLights=Jr(N),st.lightsStateVersion=Tt,st.needsLights&&(kt.ambientLightColor.value=J.state.ambient,kt.lightProbe.value=J.state.probe,kt.directionalLights.value=J.state.directional,kt.directionalLightShadows.value=J.state.directionalShadow,kt.spotLights.value=J.state.spot,kt.spotLightShadows.value=J.state.spotShadow,kt.rectAreaLights.value=J.state.rectArea,kt.ltc_1.value=J.state.rectAreaLTC1,kt.ltc_2.value=J.state.rectAreaLTC2,kt.pointLights.value=J.state.point,kt.pointLightShadows.value=J.state.pointShadow,kt.hemisphereLights.value=J.state.hemi,kt.directionalShadowMap.value=J.state.directionalShadowMap,kt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,kt.spotShadowMap.value=J.state.spotShadowMap,kt.spotLightMatrix.value=J.state.spotLightMatrix,kt.spotLightMap.value=J.state.spotLightMap,kt.pointShadowMap.value=J.state.pointShadowMap,kt.pointShadowMatrix.value=J.state.pointShadowMatrix),st.currentProgram=Qt,st.uniformsList=null,Qt}function $r(N){if(N.uniformsList===null){let $=N.currentProgram.getUniforms();N.uniformsList=Us.seqWithValue($.seq,N.uniforms)}return N.uniformsList}function pr(N,$){let ot=Ht.get(N);ot.outputColorSpace=$.outputColorSpace,ot.batching=$.batching,ot.batchingColor=$.batchingColor,ot.instancing=$.instancing,ot.instancingColor=$.instancingColor,ot.instancingMorph=$.instancingMorph,ot.skinning=$.skinning,ot.morphTargets=$.morphTargets,ot.morphNormals=$.morphNormals,ot.morphColors=$.morphColors,ot.morphTargetsCount=$.morphTargetsCount,ot.numClippingPlanes=$.numClippingPlanes,ot.numIntersection=$.numClipIntersection,ot.vertexAlphas=$.vertexAlphas,ot.vertexTangents=$.vertexTangents,ot.toneMapping=$.toneMapping}function jr(N,$,ot,st,J){$.isScene!==!0&&($=yt),O.resetTextureUnits();let vt=$.fog,Tt=st.isMeshStandardMaterial?$.environment:null,Lt=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:$s,Ut=(st.isMeshStandardMaterial?nt:D).get(st.envMap||Tt),$t=st.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,Qt=!!ot.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),kt=!!ot.morphAttributes.position,le=!!ot.morphAttributes.normal,xe=!!ot.morphAttributes.color,ve=ki;st.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(ve=_.toneMapping);let Ze=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Jt=Ze!==void 0?Ze.length:0,Bt=Ht.get(st),en=d.state.lights;if(Q===!0&&(Y===!0||N!==b)){let Mn=N===b&&st.id===S;xt.setState(st,N,Mn)}let ae=!1;st.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==en.state.version||Bt.outputColorSpace!==Lt||J.isBatchedMesh&&Bt.batching===!1||!J.isBatchedMesh&&Bt.batching===!0||J.isBatchedMesh&&Bt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Bt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Bt.instancing===!1||!J.isInstancedMesh&&Bt.instancing===!0||J.isSkinnedMesh&&Bt.skinning===!1||!J.isSkinnedMesh&&Bt.skinning===!0||J.isInstancedMesh&&Bt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Bt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Bt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Bt.instancingMorph===!1&&J.morphTexture!==null||Bt.envMap!==Ut||st.fog===!0&&Bt.fog!==vt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==xt.numPlanes||Bt.numIntersection!==xt.numIntersection)||Bt.vertexAlphas!==$t||Bt.vertexTangents!==Qt||Bt.morphTargets!==kt||Bt.morphNormals!==le||Bt.morphColors!==xe||Bt.toneMapping!==ve||Bt.morphTargetsCount!==Jt)&&(ae=!0):(ae=!0,Bt.__version=st.version);let An=Bt.currentProgram;ae===!0&&(An=Zi(st,$,J));let In=!1,We=!1,Ri=!1,ye=An.getUniforms(),_n=Bt.uniforms;if(Ft.useProgram(An.program)&&(In=!0,We=!0,Ri=!0),st.id!==S&&(S=st.id,We=!0),In||b!==N){Ft.buffers.depth.getReversed()?(j.copy(N.projectionMatrix),Jd(j),Kd(j),ye.setValue(q,"projectionMatrix",j)):ye.setValue(q,"projectionMatrix",N.projectionMatrix),ye.setValue(q,"viewMatrix",N.matrixWorldInverse);let kn=ye.map.cameraPosition;kn!==void 0&&kn.setValue(q,dt.setFromMatrixPosition(N.matrixWorld)),Wt.logarithmicDepthBuffer&&ye.setValue(q,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&ye.setValue(q,"isOrthographic",N.isOrthographicCamera===!0),b!==N&&(b=N,We=!0,Ri=!0)}if(J.isSkinnedMesh){ye.setOptional(q,J,"bindMatrix"),ye.setOptional(q,J,"bindMatrixInverse");let Mn=J.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),ye.setValue(q,"boneTexture",Mn.boneTexture,O))}J.isBatchedMesh&&(ye.setOptional(q,J,"batchingTexture"),ye.setValue(q,"batchingTexture",J._matricesTexture,O),ye.setOptional(q,J,"batchingIdTexture"),ye.setValue(q,"batchingIdTexture",J._indirectTexture,O),ye.setOptional(q,J,"batchingColorTexture"),J._colorsTexture!==null&&ye.setValue(q,"batchingColorTexture",J._colorsTexture,O));let ri=ot.morphAttributes;if((ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)&&Zt.update(J,ot,An),(We||Bt.receiveShadow!==J.receiveShadow)&&(Bt.receiveShadow=J.receiveShadow,ye.setValue(q,"receiveShadow",J.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(_n.envMap.value=Ut,_n.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&$.environment!==null&&(_n.envMapIntensity.value=$.environmentIntensity),We&&(ye.setValue(q,"toneMappingExposure",_.toneMappingExposure),Bt.needsLights&&ps(_n,Ri),vt&&st.fog===!0&&St.refreshFogUniforms(_n,vt),St.refreshMaterialUniforms(_n,st,A,L,d.state.transmissionRenderTarget[N.id]),Us.upload(q,$r(Bt),_n,O)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Us.upload(q,$r(Bt),_n,O),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&ye.setValue(q,"center",J.center),ye.setValue(q,"modelViewMatrix",J.modelViewMatrix),ye.setValue(q,"normalMatrix",J.normalMatrix),ye.setValue(q,"modelMatrix",J.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){let Mn=st.uniformsGroups;for(let kn=0,Fn=Mn.length;kn<Fn;kn++){let mr=Mn[kn];Z.update(mr,An),Z.bind(mr,An)}}return An}function ps(N,$){N.ambientLightColor.needsUpdate=$,N.lightProbe.needsUpdate=$,N.directionalLights.needsUpdate=$,N.directionalLightShadows.needsUpdate=$,N.pointLights.needsUpdate=$,N.pointLightShadows.needsUpdate=$,N.spotLights.needsUpdate=$,N.spotLightShadows.needsUpdate=$,N.rectAreaLights.needsUpdate=$,N.hemisphereLights.needsUpdate=$}function Jr(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(N,$,ot){Ht.get(N.texture).__webglTexture=$,Ht.get(N.depthTexture).__webglTexture=ot;let st=Ht.get(N);st.__hasExternalTextures=!0,st.__autoAllocateDepthBuffer=ot===void 0,st.__autoAllocateDepthBuffer||Ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),st.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(N,$){let ot=Ht.get(N);ot.__webglFramebuffer=$,ot.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(N,$=0,ot=0){T=N,M=$,E=ot;let st=!0,J=null,vt=!1,Tt=!1;if(N){let Ut=Ht.get(N);if(Ut.__useDefaultFramebuffer!==void 0)Ft.bindFramebuffer(q.FRAMEBUFFER,null),st=!1;else if(Ut.__webglFramebuffer===void 0)O.setupRenderTarget(N);else if(Ut.__hasExternalTextures)O.rebindTextures(N,Ht.get(N.texture).__webglTexture,Ht.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let kt=N.depthTexture;if(Ut.__boundDepthTexture!==kt){if(kt!==null&&Ht.has(kt)&&(N.width!==kt.image.width||N.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(N)}}let $t=N.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Tt=!0);let Qt=Ht.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(Qt[$])?J=Qt[$][ot]:J=Qt[$],vt=!0):N.samples>0&&O.useMultisampledRTT(N)===!1?J=Ht.get(N).__webglMultisampledFramebuffer:Array.isArray(Qt)?J=Qt[ot]:J=Qt,C.copy(N.viewport),U.copy(N.scissor),I=N.scissorTest}else C.copy(W).multiplyScalar(A).floor(),U.copy(K).multiplyScalar(A).floor(),I=tt;if(Ft.bindFramebuffer(q.FRAMEBUFFER,J)&&st&&Ft.drawBuffers(N,J),Ft.viewport(C),Ft.scissor(U),Ft.setScissorTest(I),vt){let Ut=Ht.get(N.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ut.__webglTexture,ot)}else if(Tt){let Ut=Ht.get(N.texture),$t=$||0;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ut.__webglTexture,ot||0,$t)}S=-1},this.readRenderTargetPixels=function(N,$,ot,st,J,vt,Tt){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Ht.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Tt!==void 0&&(Lt=Lt[Tt]),Lt){Ft.bindFramebuffer(q.FRAMEBUFFER,Lt);try{let Ut=N.texture,$t=Ut.format,Qt=Ut.type;if(!Wt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Wt.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=N.width-st&&ot>=0&&ot<=N.height-J&&q.readPixels($,ot,st,J,jt.convert($t),jt.convert(Qt),vt)}finally{let Ut=T!==null?Ht.get(T).__webglFramebuffer:null;Ft.bindFramebuffer(q.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(N,$,ot,st,J,vt,Tt){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Ht.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Tt!==void 0&&(Lt=Lt[Tt]),Lt){let Ut=N.texture,$t=Ut.format,Qt=Ut.type;if(!Wt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Wt.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=N.width-st&&ot>=0&&ot<=N.height-J){Ft.bindFramebuffer(q.FRAMEBUFFER,Lt);let kt=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,kt),q.bufferData(q.PIXEL_PACK_BUFFER,vt.byteLength,q.STREAM_READ),q.readPixels($,ot,st,J,jt.convert($t),jt.convert(Qt),0);let le=T!==null?Ht.get(T).__webglFramebuffer:null;Ft.bindFramebuffer(q.FRAMEBUFFER,le);let xe=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await jd(q,xe,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,kt),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,vt),q.deleteBuffer(kt),q.deleteSync(xe),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(N,$=null,ot=0){N.isTexture!==!0&&(Er("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,N=arguments[1]);let st=Math.pow(2,-ot),J=Math.floor(N.image.width*st),vt=Math.floor(N.image.height*st),Tt=$!==null?$.x:0,Lt=$!==null?$.y:0;O.setTexture2D(N,0),q.copyTexSubImage2D(q.TEXTURE_2D,ot,0,0,Tt,Lt,J,vt),Ft.unbindTexture()},this.copyTextureToTexture=function(N,$,ot=null,st=null,J=0){N.isTexture!==!0&&(Er("WebGLRenderer: copyTextureToTexture function signature has changed."),st=arguments[0]||null,N=arguments[1],$=arguments[2],J=arguments[3]||0,ot=null);let vt,Tt,Lt,Ut,$t,Qt,kt,le,xe,ve=N.isCompressedTexture?N.mipmaps[J]:N.image;ot!==null?(vt=ot.max.x-ot.min.x,Tt=ot.max.y-ot.min.y,Lt=ot.isBox3?ot.max.z-ot.min.z:1,Ut=ot.min.x,$t=ot.min.y,Qt=ot.isBox3?ot.min.z:0):(vt=ve.width,Tt=ve.height,Lt=ve.depth||1,Ut=0,$t=0,Qt=0),st!==null?(kt=st.x,le=st.y,xe=st.z):(kt=0,le=0,xe=0);let Ze=jt.convert($.format),Jt=jt.convert($.type),Bt;$.isData3DTexture?(O.setTexture3D($,0),Bt=q.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(O.setTexture2DArray($,0),Bt=q.TEXTURE_2D_ARRAY):(O.setTexture2D($,0),Bt=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,$.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,$.unpackAlignment);let en=q.getParameter(q.UNPACK_ROW_LENGTH),ae=q.getParameter(q.UNPACK_IMAGE_HEIGHT),An=q.getParameter(q.UNPACK_SKIP_PIXELS),In=q.getParameter(q.UNPACK_SKIP_ROWS),We=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,ve.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,ve.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Ut),q.pixelStorei(q.UNPACK_SKIP_ROWS,$t),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Qt);let Ri=N.isDataArrayTexture||N.isData3DTexture,ye=$.isDataArrayTexture||$.isData3DTexture;if(N.isRenderTargetTexture||N.isDepthTexture){let _n=Ht.get(N),ri=Ht.get($),Mn=Ht.get(_n.__renderTarget),kn=Ht.get(ri.__renderTarget);Ft.bindFramebuffer(q.READ_FRAMEBUFFER,Mn.__webglFramebuffer),Ft.bindFramebuffer(q.DRAW_FRAMEBUFFER,kn.__webglFramebuffer);for(let Fn=0;Fn<Lt;Fn++)Ri&&q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ht.get(N).__webglTexture,J,Qt+Fn),N.isDepthTexture?(ye&&q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ht.get($).__webglTexture,J,xe+Fn),q.blitFramebuffer(Ut,$t,vt,Tt,kt,le,vt,Tt,q.DEPTH_BUFFER_BIT,q.NEAREST)):ye?q.copyTexSubImage3D(Bt,J,kt,le,xe+Fn,Ut,$t,vt,Tt):q.copyTexSubImage2D(Bt,J,kt,le,xe+Fn,Ut,$t,vt,Tt);Ft.bindFramebuffer(q.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else ye?N.isDataTexture||N.isData3DTexture?q.texSubImage3D(Bt,J,kt,le,xe,vt,Tt,Lt,Ze,Jt,ve.data):$.isCompressedArrayTexture?q.compressedTexSubImage3D(Bt,J,kt,le,xe,vt,Tt,Lt,Ze,ve.data):q.texSubImage3D(Bt,J,kt,le,xe,vt,Tt,Lt,Ze,Jt,ve):N.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,J,kt,le,vt,Tt,Ze,Jt,ve.data):N.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,J,kt,le,ve.width,ve.height,Ze,ve.data):q.texSubImage2D(q.TEXTURE_2D,J,kt,le,vt,Tt,Ze,Jt,ve);q.pixelStorei(q.UNPACK_ROW_LENGTH,en),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,ae),q.pixelStorei(q.UNPACK_SKIP_PIXELS,An),q.pixelStorei(q.UNPACK_SKIP_ROWS,In),q.pixelStorei(q.UNPACK_SKIP_IMAGES,We),J===0&&$.generateMipmaps&&q.generateMipmap(Bt),Ft.unbindTexture()},this.copyTextureToTexture3D=function(N,$,ot=null,st=null,J=0){return N.isTexture!==!0&&(Er("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ot=arguments[0]||null,st=arguments[1]||null,N=arguments[2],$=arguments[3],J=arguments[4]||0),Er('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(N,$,ot,st,J)},this.initRenderTarget=function(N){Ht.get(N).__webglFramebuffer===void 0&&O.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?O.setTextureCube(N,0):N.isData3DTexture?O.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?O.setTexture2DArray(N,0):O.setTexture2D(N,0),Ft.unbindTexture()},this.resetState=function(){M=0,E=0,T=null,Ft.reset(),Vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}},Xo=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new zt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Bi=class extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ye,this.environmentIntensity=1,this.environmentRotation=new Ye,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ir=class extends Yn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}};var pl=class extends En{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Pn,h=Pn,u,p){super(null,o,a,l,c,h,s,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mn=class extends ke{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Cs=new te,Au=new te,_o=[],Ru=new vi,qx=new te,Mr=new Gt,br=new Dn,wn=class extends Gt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new mn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,qx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cs),Ru.copy(t.boundingBox).applyMatrix4(Cs),this.boundingBox.union(Ru)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cs),br.copy(t.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(br)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Mr.geometry=this.geometry,Mr.material=this.material,Mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),br.copy(this.boundingSphere),br.applyMatrix4(n),t.ray.intersectsSphere(br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cs),Au.multiplyMatrices(n,Cs),Mr.matrixWorld=Au,Mr.raycast(t,_o);for(let o=0,a=_o.length;o<a;o++){let l=_o[o];l.instanceId=r,l.object=this,e.push(l)}_o.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new mn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new pl(new Float32Array(s*this.count),s,this.count,Ol,ni));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var yi=class extends Yn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},qo=new X,Yo=new X,Cu=new te,Sr=new Hs,Mo=new Dn,uc=new X,Pu=new X,ml=class extends $e{constructor(t=new se,e=new yi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)qo.fromBufferAttribute(e,s-1),Yo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=qo.distanceTo(Yo);t.setAttribute("lineDistance",new Et(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(s),Mo.radius+=r,t.ray.intersectsSphere(Mo)===!1)return;Cu.copy(s).invert(),Sr.copy(t.ray).applyMatrix4(Cu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let g=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let m=g,x=f-1;m<x;m+=c){let d=h.getX(m),v=h.getX(m+1),y=bo(this,t,Sr,l,d,v);y&&e.push(y)}if(this.isLineLoop){let m=h.getX(f-1),x=h.getX(g),d=bo(this,t,Sr,l,m,x);d&&e.push(d)}}else{let g=Math.max(0,o.start),f=Math.min(p.count,o.start+o.count);for(let m=g,x=f-1;m<x;m+=c){let d=bo(this,t,Sr,l,m,m+1);d&&e.push(d)}if(this.isLineLoop){let m=bo(this,t,Sr,l,f-1,g);m&&e.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function bo(i,t,e,n,s,r){let o=i.geometry.attributes.position;if(qo.fromBufferAttribute(o,s),Yo.fromBufferAttribute(o,r),e.distanceSqToSegment(qo,Yo,uc,Pu)>n)return;uc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(uc);if(!(l<t.near||l>t.far))return{distance:l,point:Pu.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Iu=new X,Lu=new X,Hi=class extends ml{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Iu.fromBufferAttribute(e,s),Lu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Iu.distanceTo(Lu);t.setAttribute("lineDistance",new Et(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Xs=class extends Yn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Du=new te,gl=new Hs,So=new Dn,Eo=new X,Lr=class extends $e{constructor(t=new se,e=new Xs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(s),So.radius+=r,t.ray.intersectsSphere(So)===!1)return;Du.copy(s).invert(),gl.copy(t.ray).applyMatrix4(Du);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),g=Math.min(c.count,o.start+o.count);for(let f=p,m=g;f<m;f++){let x=c.getX(f);Eo.fromBufferAttribute(u,x),zu(Eo,x,l,s,t,e,this)}}else{let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let f=p,m=g;f<m;f++)Eo.fromBufferAttribute(u,f),zu(Eo,f,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function zu(i,t,e,n,s,r,o){let a=gl.distanceSqToPoint(i);if(a<e){let l=new X;gl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Oe=class extends En{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qs=class i extends se{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new X,h=new ie;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let g=n+u/e*s;c.x=t*Math.cos(g),c.y=t*Math.sin(g),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Et(o,3)),this.setAttribute("normal",new Et(a,3)),this.setAttribute("uv",new Et(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Un=class i extends se{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],g=[],f=0,m=[],x=n/2,d=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Et(u,3)),this.setAttribute("normal",new Et(p,3)),this.setAttribute("uv",new Et(g,2));function v(){let _=new X,w=new X,M=0,E=(e-t)/n;for(let T=0;T<=r;T++){let S=[],b=T/r,C=b*(e-t)+t;for(let U=0;U<=s;U++){let I=U/s,R=I*l+a,k=Math.sin(R),P=Math.cos(R);w.x=C*k,w.y=-b*n+x,w.z=C*P,u.push(w.x,w.y,w.z),_.set(k,E,P).normalize(),p.push(_.x,_.y,_.z),g.push(I,1-b),S.push(f++)}m.push(S)}for(let T=0;T<s;T++)for(let S=0;S<r;S++){let b=m[S][T],C=m[S+1][T],U=m[S+1][T+1],I=m[S][T+1];(t>0||S!==0)&&(h.push(b,C,I),M+=3),(e>0||S!==r-1)&&(h.push(C,U,I),M+=3)}c.addGroup(d,M,0),d+=M}function y(_){let w=f,M=new ie,E=new X,T=0,S=_===!0?t:e,b=_===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,x*b,0),p.push(0,b,0),g.push(.5,.5),f++;let C=f;for(let U=0;U<=s;U++){let R=U/s*l+a,k=Math.cos(R),P=Math.sin(R);E.x=S*P,E.y=x*b,E.z=S*k,u.push(E.x,E.y,E.z),p.push(0,b,0),M.x=k*.5+.5,M.y=P*.5*b+.5,g.push(M.x,M.y),f++}for(let U=0;U<s;U++){let I=w+U,R=C+U;_===!0?h.push(R,R+1,I):h.push(R+1,R,I),T+=3}c.addGroup(d,T,_===!0?1:2),d+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Yx={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=hf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,p,g;if(n&&(r=Kx(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let f=e;f<s;f+=e)u=i[f],p=i[f+1],u<a&&(a=u),p<l&&(l=p),u>c&&(c=u),p>h&&(h=p);g=Math.max(c-a,h-l),g=g!==0?32767/g:0}return Dr(r,o,e,a,l,g,0),o}};function hf(i,t,e,n,s){let r,o;if(s===l1(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Uu(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Uu(r,i[r],i[r+1],o);return o&&na(o,o.next)&&(Ur(o),o=o.next),o}function os(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(na(e,e.next)||Ae(e.prev,e,e.next)===0)){if(Ur(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Dr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&i1(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?$x(i,n,s,r):Zx(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Ur(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=jx(os(i),t,e),Dr(i,t,e,n,s,r,2)):o===2&&Jx(i,t,e,n,s,r):Dr(os(i),t,e,n,s,r,1);break}}}function Zx(i){let t=i.prev,e=i,n=i.next;if(Ae(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,p=s>r?s>o?s:o:r>o?r:o,g=a>l?a>c?a:c:l>c?l:c,f=n.next;for(;f!==t;){if(f.x>=h&&f.x<=p&&f.y>=u&&f.y<=g&&Is(s,a,r,l,o,c,f.x,f.y)&&Ae(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function $x(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ae(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,p=o.y,g=a<l?a<c?a:c:l<c?l:c,f=h<u?h<p?h:p:u<p?u:p,m=a>l?a>c?a:c:l>c?l:c,x=h>u?h>p?h:p:u>p?u:p,d=xl(g,f,t,e,n),v=xl(m,x,t,e,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=d&&_&&_.z<=v;){if(y.x>=g&&y.x<=m&&y.y>=f&&y.y<=x&&y!==s&&y!==o&&Is(a,h,l,u,c,p,y.x,y.y)&&Ae(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=g&&_.x<=m&&_.y>=f&&_.y<=x&&_!==s&&_!==o&&Is(a,h,l,u,c,p,_.x,_.y)&&Ae(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=d;){if(y.x>=g&&y.x<=m&&y.y>=f&&y.y<=x&&y!==s&&y!==o&&Is(a,h,l,u,c,p,y.x,y.y)&&Ae(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=g&&_.x<=m&&_.y>=f&&_.y<=x&&_!==s&&_!==o&&Is(a,h,l,u,c,p,_.x,_.y)&&Ae(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function jx(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!na(s,r)&&uf(s,n,n.next,r)&&zr(s,r)&&zr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ur(n),Ur(n.next),n=i=r),n=n.next}while(n!==i);return os(n)}function Jx(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&o1(o,a)){let l=ff(o,a);o=os(o,o.next),l=os(l,l.next),Dr(o,t,e,n,s,r,0),Dr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Kx(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=hf(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(r1(c));for(s.sort(Qx),r=0;r<s.length;r++)e=t1(s[r],e);return e}function Qx(i,t){return i.x-t.x}function t1(i,t){let e=e1(i,t);if(!e)return t;let n=ff(e,i);return os(n,n.next),os(e,e.next)}function e1(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let p=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=r&&p>n&&(n=p,s=e.x<e.next.x?e:e.next,p===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Is(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),zr(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&n1(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function n1(i,t){return Ae(i.prev,i,t.prev)<0&&Ae(t.next,i,i.next)<0}function i1(i,t,e,n){let s=i;do s.z===0&&(s.z=xl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,s1(s)}function s1(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function xl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function r1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Is(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function o1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!a1(i,t)&&(zr(i,t)&&zr(t,i)&&c1(i,t)&&(Ae(i.prev,i,t.prev)||Ae(i,t.prev,t))||na(i,t)&&Ae(i.prev,i,i.next)>0&&Ae(t.prev,t,t.next)>0)}function Ae(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function na(i,t){return i.x===t.x&&i.y===t.y}function uf(i,t,e,n){let s=To(Ae(i,t,e)),r=To(Ae(i,t,n)),o=To(Ae(e,n,i)),a=To(Ae(e,n,t));return!!(s!==r&&o!==a||s===0&&wo(i,e,t)||r===0&&wo(i,n,t)||o===0&&wo(e,i,n)||a===0&&wo(e,t,n))}function wo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function To(i){return i>0?1:i<0?-1:0}function a1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&uf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function zr(i,t){return Ae(i.prev,i,i.next)<0?Ae(i,t,i.next)>=0&&Ae(i,i.prev,t)>=0:Ae(i,t,i.prev)<0||Ae(i,i.next,t)<0}function c1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ff(i,t){let e=new vl(i.i,i.x,i.y),n=new vl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Uu(i,t,e,n){let s=new vl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ur(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function vl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function l1(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var as=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Nu(t),ku(n,t);let o=t.length;e.forEach(Nu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,ku(n,e[l]);let a=Yx.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Nu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ku(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ys=class i extends se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new X,p=new X,g=[],f=[],m=[],x=[];for(let d=0;d<=n;d++){let v=[],y=d/n,_=0;d===0&&o===0?_=.5/e:d===n&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){let M=w/e;u.x=-t*Math.cos(s+M*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+M*r)*Math.sin(o+y*a),f.push(u.x,u.y,u.z),p.copy(u).normalize(),m.push(p.x,p.y,p.z),x.push(M+_,1-y),v.push(c++)}h.push(v)}for(let d=0;d<n;d++)for(let v=0;v<e;v++){let y=h[d][v+1],_=h[d][v],w=h[d+1][v],M=h[d+1][v+1];(d!==0||o>0)&&g.push(y,_,M),(d!==n-1||l<Math.PI)&&g.push(_,w,M)}this.setIndex(g),this.setAttribute("position",new Et(f,3)),this.setAttribute("normal",new Et(m,3)),this.setAttribute("uv",new Et(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var gn=class extends Yn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wl,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Re=class extends Yn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wl,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.combine=zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ao(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function h1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Zs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yl=class extends Zs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ih,endingEnd:Ih}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Lh:r=t,a=2*e-n;break;case Dh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Lh:o=t,l=2*n-e;break;case Dh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,g=this._weightNext,f=(n-e)/(s-e),m=f*f,x=m*f,d=-p*x+2*p*m-p*f,v=(1+p)*x+(-1.5-2*p)*m+(-.5+p)*f+1,y=(-1-g)*x+(1.5+g)*m+.5*f,_=g*x-g*m;for(let w=0;w!==a;++w)r[w]=d*o[h+w]+v*o[c+w]+y*o[l+w]+_*o[u+w];return r}},_l=class extends Zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*u+o[l+p]*h;return r}},Ml=class extends Zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ao(e,this.TimeBufferType),this.values=Ao(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ao(t.times,Array),values:Ao(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case zo:e=this.InterpolantFactoryMethodDiscrete;break;case Jc:e=this.InterpolantFactoryMethodLinear;break;case Na:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zo;case this.InterpolantFactoryMethodLinear:return Jc;case this.InterpolantFactoryMethodSmooth:return Na}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&h1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Na,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,p=u-n,g=u+n;for(let f=0;f!==n;++f){let m=e[u+f];if(m!==e[p+f]||m!==e[g+f]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,p=o*n;for(let g=0;g!==n;++g)e[p+g]=e[u+g]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=Jc;var cs=class extends Zn{constructor(t,e,n){super(t,e,n)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=zo;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends Zn{};bl.prototype.ValueTypeName="color";var Sl=class extends Zn{};Sl.prototype.ValueTypeName="number";var El=class extends Zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Fe.slerpFlat(r,0,o,c-a,o,c,l);return r}},Zo=class extends Zn{InterpolantFactoryMethodLinear(t){return new El(this.times,this.values,this.getValueSize(),t)}};Zo.prototype.ValueTypeName="quaternion";Zo.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Zn{constructor(t,e,n){super(t,e,n)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=zo;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends Zn{};wl.prototype.ValueTypeName="vector";var Tl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let g=c[u],f=c[u+1];if(g.global&&(g.lastIndex=0),g.test(h))return f}return null}}},u1=new Tl,Al=class{constructor(t){this.manager=t!==void 0?t:u1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Al.DEFAULT_MATERIAL_NAME="__DEFAULT";var $o=class extends $e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},jo=class extends $o{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},fc=new te,Fu=new X,Ou=new X,Rl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cr,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Fu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fu),Ou.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ou),e.updateMatrixWorld(),fc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(fc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Cl=class extends Rl{constructor(){super(new Gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jo=class extends $o{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new Cl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var _i=class extends se{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ql="\\[\\]\\.:\\/",f1=new RegExp("["+ql+"]","g"),Yl="[^"+ql+"]",d1="[^"+ql.replace("\\.","")+"]",p1=/((?:WC+[\/:])*)/.source.replace("WC",Yl),m1=/(WCOD+)?/.source.replace("WCOD",d1),g1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yl),x1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yl),v1=new RegExp("^"+p1+m1+g1+x1+"$"),y1=["material","materials","bones","map"],Pl=class{constructor(t,e,n){let s=n||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Te=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(f1,"")}static parseTrackName(t){let e=v1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);y1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=Pl;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bv=new Float32Array(1);var Bu=new te,Ko=class{constructor(t,e,n=0,s=1/0){this.ray=new Hs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Rr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Bu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bu),this}intersectObject(t,e=!0,n=[]){return Il(t,this,n,e),n.sort(Hu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Il(t[s],this,n,e);return n.sort(Hu),n}};function Hu(i,t){return i.distance-t.distance}function Il(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Il(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ll}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ll);var Vi=class i{constructor(t,e,n){this.idx=t,this.base=e,this.ver=n||"",this.cell=40,this.stations=t.st.map(s=>({name:s[0],lon:s[1],lat:s[2],halt:!!s[3],x:0,z:0,on:[]})),this.clear()}clear(){this.edges=[],this.list=[],this.links=new Map,this.state=new Map,this.onEdge=new Map,this.grid=new Map,this.cells=new Map;for(let t of this.stations)t.on=[]}setOrigin(t){this.clear();let e=t.lat/1e7,n=Math.PI/180;this.raw={lat:e,lon:t.lon/1e7,kx:111412.88*Math.cos(e*n)-93.5*Math.cos(3*e*n),ky:111132.95-559.85*Math.cos(2*e*n),h0:0};for(let s of this.stations)s.x=this.X(s.lon),s.z=this.Z(s.lat);this.gen=(this.gen||0)+1}X(t){return(t/1e7-this.raw.lon)*this.raw.kx}Z(t){return-(t/1e7-this.raw.lat)*this.raw.ky}pts(t){let e=[],n=0,s=0;for(let r=0;r<t.length;r+=2)n+=t[r],s+=t[r+1],e.push([this.X(n),this.Z(s)]);return e}load(t,e,n,s){let r=this.gen,o=[];for(let[a,l,c]of this.idx.c)if(!(Math.max(Math.abs(this.X(l)-t),Math.abs(this.Z(c)-e))>n+this.idx.cs/2)){if(!this.cells.has(a)){let u={ok:0};this.cells.set(a,u),u.p=fetch(this.base+a+".json"+this.ver).then(p=>{if(!p.ok)throw new Error("HTTP "+p.status);return p.json()}).then(p=>{r===this.gen&&(u.ok=1,s(this.add(p),p))}).catch(()=>{r===this.gen&&(u.ok=-1,setTimeout(()=>{r===this.gen&&this.cells.delete(a)},5e3))})}this.cells.get(a).ok||o.push(this.cells.get(a).p)}return Promise.all(o)}add(t){let e=[];return t.e.forEach((n,s)=>{let r=t.g+s,o=this.pts(n.p),a=o.length,l=new Float64Array(a),c=new Float64Array(a),h=new Float64Array(a);for(let v=0;v<a;v++)l[v]=o[v][0],c[v]=o[v][1],v&&(h[v]=h[v-1]+Math.hypot(l[v]-l[v-1],c[v]-c[v-1]));let u=new Float64Array(a),p=Math.PI/180;for(let v=1;v<a;v++){let y=this.raw.lat-(c[v]+c[v-1])/2/this.raw.ky;u[v]=u[v-1]+Math.hypot((l[v]-l[v-1])*(111412.88*Math.cos(y*p)-93.5*Math.cos(3*y*p))/this.raw.kx,c[v]-c[v-1])}let g=h[a-1],f=v=>v/1e5*g,m=0,x=Float32Array.from(n.h,v=>(m+=v)/100);this.raw.h0||(this.raw.h0=Math.round(x[0]));for(let v=0;v<x.length;v++)x[v]-=this.raw.h0;let d={i:r,x:l,z:c,s:h,c:u,n:a,h:x,len:g,br:(n.br||[]).map(v=>v.map(f)),tu:(n.tu||[]).map(v=>v.map(f)),v:n.v.map(([v,y])=>[f(v),y]),main:n.m||0,el:!!n.el};if(this.edges[r]=d,this.list.push(d),e.push(d),n.a&&this.links.set(r*2,n.a),n.b&&this.links.set(r*2+1,n.b),n.st){let v=[];for(let[y,_]of n.st)v.push({st:y,s:f(_)}),this.stations[y].on.push({e:r,s:f(_)});this.onEdge.set(r,v)}for(let v=1;v<a;v++){let y=Math.ceil((h[v]-h[v-1])/20),_=null;for(let w=0;w<=y;w++){let M=Math.floor((l[v-1]+(l[v]-l[v-1])*w/y)/this.cell)+","+Math.floor((c[v-1]+(c[v]-c[v-1])*w/y)/this.cell);M!==_&&(_=M,this.grid.has(M)||this.grid.set(M,[]),this.grid.get(M).push([r,v,l[v-1],c[v-1],l[v],c[v]]))}}}),e}around(t,e,n){let s=Math.ceil(n/this.cell),r=Math.floor(t/this.cell),o=Math.floor(e/this.cell),a=[];for(let l=r-s;l<=r+s;l++)for(let c=o-s;c<=o+s;c++){let h=this.grid.get(l+","+c);if(h)for(let u of h)a.push(u)}return a}static segDist(t,e,n){let s=t[4]-t[2],r=t[5]-t[3],o=s*s+r*r||1e-9,a=((e-t[2])*s+(n-t[3])*r)/o;return a=a<0?0:a>1?1:a,Math.hypot(t[2]+s*a-e,t[3]+r*a-n)}zc(t,e){let n=this.edges[t],s=n.c;if(e<=0)return 0;if(e>=s[n.n-1])return n.len;let r=1,o=n.n-1;for(;r<o;){let a=r+o>>1;s[a]<e?r=a+1:o=a}return n.s[r-1]+(n.s[r]-n.s[r-1])*(e-s[r-1])/(s[r]-s[r-1]||1)}near(t,e,n,s=-1){let r=n;for(let o of this.around(t,e,n))if(o[0]!==s){let a=i.segDist(o,t,e);a<r&&(r=a)}return r}at(t,e,n={}){let s=this.edges[t],r=1,o=s.n-1;for(;r<o;){let c=r+o>>1;s.s[c]<e?r=c+1:o=c}let a=s.s[r]-s.s[r-1]||1e-9,l=(e-s.s[r-1])/a;return n.tx=(s.x[r]-s.x[r-1])/a,n.tz=(s.z[r]-s.z[r-1])/a,n.x=s.x[r-1]+(s.x[r]-s.x[r-1])*l,n.z=s.z[r-1]+(s.z[r]-s.z[r-1])*l,n}y(t,e){let n=this.edges[t],s=n.h.length-1,r=Math.max(0,Math.min(s-1e-6,e/n.len*s)),o=Math.floor(r);return n.h[o]+(n.h[o+1]-n.h[o])*(r-o)}yNear(t,e,n=60){let s=n,r=null;for(let o of this.around(t,e,n)){let a=i.segDist(o,t,e);if(a<s){s=a;let l=this.edges[o[0]],c=o[4]-o[2],h=o[5]-o[3],u=c*c+h*h||1e-9,p=Math.max(0,Math.min(1,((t-o[2])*c+(e-o[3])*h)/u));r=this.y(o[0],l.s[o[1]-1]+Math.sqrt(u)*p)}}return r}limit(t,e){let n=this.edges[t].v,s=n[0][1];for(let r of n)r[0]<=e&&(s=r[1]);return s}next(t){let e=this.links.get(t);if(!e)return-1;let n=e[Math.min(this.state.get(t)||0,e.length-1)];return this.edges[n>>1]?n:-2}move(t,e,n,s){let r=Math.abs(e),o=Math.sign(e);for(;r>0;){let a=t.d*o,l=this.edges[t.e],c=a>0?l.len-t.s:t.s;if(r<=c){t.s+=a*r,r=0;break}r-=c;let h=t.e*2+(a>0?1:0),u=this.next(h);if(u<0){t.s=a>0?l.len:0;break}let p=this.links.get(u);if(p){let f=p.indexOf(h);f>=0&&this.state.set(u,f)}n&&n(p&&p.length>1||this.links.get(h).length>1),t.e=u>>1;let g=u&1;t.s=g?this.edges[t.e].len:0,t.d=(g?-1:1)*o,s&&s(t)}return o*(Math.abs(e)-r)}ahead(t,e,n){let s=[],r=t.e,o=t.s,a=t.d*e,l=0;for(;l<n&&s.length<200;){let c=this.edges[r],h=a>0?c.len-o:o,u=r*2+(a>0?1:0),p=this.links.get(u)||null;s.push({e:r,from:o,sign:a,d0:l,len:h,key:u,opts:p}),l+=h;let g=this.next(u);if(g<0){s.open=g===-2;break}r=g>>1,a=g&1?-1:1,o=g&1?this.edges[r].len:0}return s}leftRight(t){let e=this.links.get(t),n=t>>1,s=t&1,r=this.edges[n],o=this.at(n,s?r.len:0),a=s?1:-1,l=o.tx*a,c=o.tz*a;return e.filter(h=>this.edges[h>>1]).map(h=>{let u=e.indexOf(h),p=this.edges[h>>1],g=Math.min(30,p.len),f=this.at(h>>1,h&1?p.len-g:g);return{i:u,a:Math.atan2(l*(f.z-o.z)-c*(f.x-o.x),l*(f.x-o.x)+c*(f.z-o.z))}}).sort((h,u)=>h.a-u.a)}};var De=i=>new zt(i),ia=[[-14,De("#04070f"),De("#0b1220"),De("#5b6fa8"),.42,.3],[-5,De("#122146"),De("#4a4a66"),De("#6f7fb5"),.45,.42],[1,De("#2c4f8c"),De("#e79a62"),De("#ff9a55"),1.7,.8],[10,De("#2f6bb5"),De("#dcc9a8"),De("#ffd09a"),2.8,1],[28,De("#2767b8"),De("#bcd3e6"),De("#fff0d8"),3.4,1.05],[65,De("#1f5fb4"),De("#b5d0e8"),De("#fffaf0"),3.8,1.15]],sa=class{constructor(t,e){this.scene=e,this.renderer=t,this.u={zen:{value:De("#2767b8")},hor:{value:De("#bcd3e6")},sunC:{value:De("#fff")},sun:{value:new X(0,1,0)},t:{value:0},night:{value:0},cloud:{value:.5},sivo:{value:0}},this.den=172,this.obl=.5,this.sivo=0,this.vis=4e4,this.biela=0;let n=new zn({uniforms:this.u,side:on,depthWrite:!1,depthTest:!1,fog:!1,vertexShader:"varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position,1.0); gl_Position = p.xyww; }",fragmentShader:`varying vec3 d; uniform vec3 zen,hor,sunC,sun; uniform float t,night,cloud,sivo;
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
      }`});this.dome=new Gt(new Ys(1,48,24),n),this.dome.frustumCulled=!1,this.dome.renderOrder=-1e3,e.add(this.dome),e.fog=new Xo(12375014,5e-5),this.sun=new Jo(16777215,3),this.sun.castShadow=!0,this.hemi=new jo(16777215,5925429,1),e.add(this.sun,this.sun.target,this.hemi);let s=this.sun.shadow;s.camera.near=1,s.camera.far=700,s.bias=-4e-4,s.normalBias=.05,this.pmrem=new Ws(t),this.envScene=new Bi,this.envDome=new Gt(this.dome.geometry,n),this.envDome.frustumCulled=!1,this.envScene.add(this.envDome);let r=new Gt(new qs(50,24).rotateX(-Math.PI/2),new Le({color:4872746}));r.position.y=-2,this.envGround=r,this.envScene.add(r),this.dir=new X}shadow(t,e){let n=this.sun.shadow,s=n.camera;this.half=e,n.mapSize.set(t,t),s.left=s.bottom=-e,s.right=s.top=e,s.updateProjectionMatrix(),n.map&&(n.map.dispose(),n.map=null),this.tiene=t>0,this.sun.castShadow=this.tiene&&this.sivo<.8}setHour(t){this.hour=t;let e=49.1*Math.PI/180,n=-23.44*Math.cos((this.den+10)/365*6.2832)*Math.PI/180,s=(t-(this.den>88&&this.den<299?12.72:11.72))*15*Math.PI/180,r=Math.sin(e)*Math.sin(n)+Math.cos(e)*Math.cos(n)*Math.cos(s),o=Math.asin(r),a=Math.atan2(Math.sin(s),Math.cos(s)*Math.sin(e)-Math.tan(n)*Math.cos(e)),l=o*180/Math.PI,c=1;for(;c<ia.length-1&&ia[c][0]<l;)c++;let h=ia[c-1],u=ia[c],p=Math.min(1,Math.max(0,(l-h[0])/(u[0]-h[0])));this.u.zen.value.lerpColors(h[1],u[1],p),this.u.hor.value.lerpColors(h[2],u[2],p),this.u.sunC.value.lerpColors(h[3],u[3],p);let g=this.sivo,f=(d,v)=>{let y=(d.r*.3+d.g*.59+d.b*.11)*v;d.r+=(y*.95-d.r)*g,d.g+=(y*.99-d.g)*g,d.b+=(y*1.06-d.b)*g};f(this.u.hor.value,.78),f(this.u.zen.value,1.55),this.u.sivo.value=g,this.u.cloud.value=this.obl;let m=Math.max(0,1-this.vis/5e3);this.u.zen.value.lerp(this.u.hor.value,m),this.scene.fog.density=Math.max(5e-5,1.73/this.vis);let x=l<-4?.7:Math.max(o,.035);this.dir.set(-Math.sin(a)*Math.cos(x),Math.sin(x),Math.cos(a)*Math.cos(x)).normalize(),this.u.sun.value.copy(this.dir),this.night=this.u.night.value=Math.min(1,Math.max(0,(2-l)/8)),this.sun.color.copy(this.u.sunC.value),this.sun.intensity=(h[4]+(u[4]-h[4])*p)*(1-.92*g),this.sun.castShadow=this.tiene&&g<.8,this.hemi.color.lerpColors(this.u.zen.value,this.u.hor.value,.6).lerp(this._n||(this._n=new zt(4279142)),this.night*.55),this.hemi.intensity=(h[5]+(u[5]-h[5])*p)*1.25*(1+.8*g+Math.max(0,1-Math.abs(l-13)/20)*.75+this.night*(1.5+this.biela*1.4)),this.hemi.groundColor.setHex(5925429).lerp(this._w||(this._w=new zt(11187396)),this.biela),this.scene.fog.color.copy(this.u.hor.value).lerp(this.u.zen.value,.22),this.envGround.material.color.setHex(4872746).lerp(this._w,this.biela*.8).multiplyScalar(.12+.88*(1-this.night)),this.env&&this.env.dispose(),this.env=this.pmrem.fromScene(this.envScene,0,.1,100),this.scene.environment=this.env.texture,this.scene.environmentIntensity=.45}update(t,e){this.u.t.value+=e;let n=this.half*2/this.sun.shadow.mapSize.x*8,s=t.getWorldDirection(this._f||(this._f=new X)).setY(0).normalize(),r=Math.round((t.position.x+s.x*this.half*.7)/n)*n,o=Math.round((t.position.z+s.z*this.half*.7)/n)*n;this.sun.target.position.set(r,Math.round(t.position.y-2),o),this.sun.position.copy(this.dir).multiplyScalar(350).add(this.sun.target.position)}};var ii={dom:"Dom",stanica:"Stani\u010Dn\xE1 budova",stoziar:"Trak\u010Dn\xFD sto\u017Eiar",znacka:"Zna\u010Dka pri trati",lampa:"Pouli\u010Dn\xE1 lampa",strom:"Strom",lavicka:"Lavi\u010Dka",lampast:"Lampa na n\xE1stupi\u0161ti",tabula:"Tabu\u013Ea s n\xE1zvom stanice",pristresok:"Pr\xEDstre\u0161ok",strecha:"Strecha n\xE1stupi\u0161\u0165a",zastavka:"Autobusov\xE1 zast\xE1vka",stlp:"Elektrick\xFD st\u013Ap",kontajner:"Kontajnery",most:"\u017Delezni\u010Dn\xFD most",cmost:"Cestn\xFD most",tunel:"Tunel",zarazadlo:"Zar\xE1\u017Eadlo",auto:"Zaparkovan\xE9 auto",balik:"Bal\xEDk slamy",nastupiste:"N\xE1stupi\u0161te",navestidlo:"N\xE1vestidlo",priecestie:"Priecestie",kolaj:"Ko\u013Eaj"},df=["lavicka","lampast","tabula","pristresok","strecha"],pf=["zastavka","stlp","kontajner"],Zl=["dom","stanica","stoziar","znacka","lampa","strom",...df,...pf],Tn={kolaje:1,trakcia:2,navestidla:3,stanice:4,domy:5,stromy:6,upravy:7},Js=5e3,ra=20,$l=i=>Math.floor(i[0]/1e7*ra)+"_"+Math.floor(i[1]/1e7*ra),kr=class{constructor(t,e,n){this.net=t,this.zoz=e||{},this.url=n||"",this.stv=new Map,this.nastav([])}nastav(t){this.U=new Map,this.g=new Map;for(let e of t)this.pridaj(e)}bunky(t){let e=Math.max(2,t.r||0),n=e/72e3*1e7,s=e/111e3*1e7,r=[];for(let o=Math.floor((t.p[0]-n)/Js);o<=Math.floor((t.p[0]+n)/Js);o++)for(let a=Math.floor((t.p[1]-s)/Js);a<=Math.floor((t.p[1]+s)/Js);a++)r.push(o+","+a);return r}pridaj(t){this.odober(t.k),this.U.set(t.k,t);for(let e of this.bunky(t))this.g.has(e)||this.g.set(e,[]),this.g.get(e).push(t)}odober(t){let e=this.U.get(t);if(!e)return null;this.U.delete(t);for(let n of this.bunky(e)){let s=(this.g.get(n)||[]).filter(r=>r.k!==t);s.length?this.g.set(n,s):this.g.delete(n)}return e}gps(t,e){let n=this.net.raw;return[Math.round((n.lon+t/n.kx)*1e7),Math.round((n.lat-e/n.ky)*1e7)]}naj(t,e,n){if(!this.g.size)return null;let[s,r]=this.gps(e,n),o=this.g.get(Math.floor(s/Js)+","+Math.floor(r/Js));if(!o)return null;let a=this.net.raw;for(let l of o)if(l.t==="skry"&&l.d===t&&Math.hypot((l.p[0]-s)/1e7*a.kx,(l.p[1]-r)/1e7*a.ky)<=(l.r||1.6))return l;return null}skr(t,e,n){return!!this.naj(t,e,n)}load(t,e,n,s){let r=[];for(let o in this.zoz){if(this.stv.has(o))continue;let[a,l]=o.split("_").map(Number),c=this.net.X((a+.5)/ra*1e7),h=this.net.Z((l+.5)/ra*1e7);Math.max(Math.abs(c-t),Math.abs(h-e))>n+3e3||(this.stv.set(o,1),r.push(fetch(this.url+o+"?v="+this.zoz[o]).then(u=>{if(!u.ok)throw new Error(u.status);return u.json()}).then(u=>{for(let p of u)this.pridaj(p);s&&s(u)}).catch(()=>{setTimeout(()=>this.stv.delete(o),8e3)})))}return Promise.all(r)}};function jl(i,t,e,n=1e9,s=0,r=0){for(let o of e){let a=i.net.X(o.p[0]),l=i.net.Z(o.p[1]);Math.hypot(a-s,l-r)<n&&_1(i,t,a,l,(o.r||1)+(df.includes(o.d)?30:6))}t.okolie&&e.some(o=>pf.includes(o.d))&&t.okolie.obnov()}function _1(i,t,e,n,s=2){for(let o=Math.floor((e-s)/200);o<=Math.floor((e+s)/200);o++)for(let a=Math.floor((n-s)/200);a<=Math.floor((n+s)/200);a++){let l=o+","+a,c=i.loaded.get(l);c&&(i.dispose(c),i.loaded.delete(l));let h=t.ch.get(l);h&&(t.drop(h),t.ch.delete(l))}t.trees.last=null}var Gi=new zt,ge=class{constructor(){this.p=[],this.n=[],this.c=[]}tri(t,e,n,s,r){if(!r){let o=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],a=[n[0]-t[0],n[1]-t[1],n[2]-t[2]];r=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];let l=Math.hypot(...r)||1;r=[r[0]/l,r[1]/l,r[2]/l]}Gi.set(s);for(let o of[t,e,n])this.p.push(o[0],o[1],o[2]),this.n.push(r[0],r[1],r[2]),this.c.push(Gi.r,Gi.g,Gi.b)}quad(t,e,n,s,r){this.tri(t,e,n,r),this.tri(t,n,s,r)}geo(t,e,n){let s=t.index?t.toNonIndexed():t;n&&(s=(s===t?t.clone():s).applyMatrix4(n));let r=s.attributes.position,o=s.attributes.normal;Gi.set(e);for(let a=0;a<r.count;a++)this.p.push(r.getX(a),r.getY(a),r.getZ(a)),this.n.push(o.getX(a),o.getY(a),o.getZ(a)),this.c.push(Gi.r,Gi.g,Gi.b);return this}box(t,e,n,s,r,o,a,l=0,c=0){return this.geo(new pn(s,r,o),a,new te().makeRotationFromEuler(new Ye(c,l,0,"YXZ")).setPosition(t,e,n))}rod(t,e,n,s,r=6){let o=new X(...t),a=new X(...e),l=a.clone().sub(o),c=l.length();return this.geo(new Un(n,n,c,r),s,new te().compose(o.add(a).multiplyScalar(.5),new Fe().setFromUnitVectors(new X(0,1,0),l.normalize()),new X(1,1,1)))}get empty(){return!this.p.length}build(){let t=new se;return t.setAttribute("position",new Et(this.p,3)),t.setAttribute("normal",new Et(this.n,3)),t.setAttribute("color",new Et(this.c,3)),t}};var Kl=(i,t=64,e=64)=>{let n=document.createElement("canvas");n.width=t,n.height=e,i(n.getContext("2d"),t,e);let s=new Oe(n);return s.colorSpace=Me,s},Fr=Kl(i=>{let t=i.createRadialGradient(32,32,1,32,32,31);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,255,255,.55)"),t.addColorStop(.5,"rgba(255,255,255,.14)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,64,64)}),mf=Kl((i,t,e)=>{for(let n=0;n<e;n++){let s=1-n/e,r=(.16+.34*s)*t,o=i.createLinearGradient(t/2-r,0,t/2+r,0),a=Math.pow(1-s,1.4)*.8;o.addColorStop(0,"rgba(255,240,210,0)"),o.addColorStop(.5,`rgba(255,240,210,${a})`),o.addColorStop(1,"rgba(255,240,210,0)"),i.fillStyle=o,i.fillRect(0,n,t,1)}},64,128),M1=Kl((i,t,e)=>{for(let n=0;n<9;n++){let s=(n+.5)*t/9;for(let r=0;r<e;r++){let o=r/e;i.fillStyle=`rgba(255,214,150,${.75*(1-o)**1.6})`,i.fillRect(s-t/26*(1+o*.7),r,t/13*(1+o*.7),1)}}},256,64),Wi=i=>({transparent:!0,depthWrite:!1,blending:Do,fog:!1,...i}),qv=new Ir(Wi({map:Fr,color:16773327})),Yv=new Ir(Wi({map:Fr,color:16722456})),Zv=new Le(Wi({map:mf,side:Ne})),$v=new Le(Wi({map:M1,side:Ne,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),jv=(()=>{let i=[],t=[],e=[];for(let s of[-1,1]){let r=i.length/3;i.push(s*1.5,-.12,-11,s*1.5,-.12,11,s*5.6,-.5,11,s*5.6,-.5,-11),t.push(0,1,1,1,1,0,0,0),e.push(r,r+1,r+2,r,r+2,r+3)}let n=new se;return n.setAttribute("position",new Et(i,3)),n.setAttribute("uv",new Et(t,2)),n.setIndex(e),n})();var Jv=new X;function gf(i,t){let e=new an(4.6,17).rotateX(-Math.PI/2).translate(0,.09,-8.8),n=new wn(e,new Le(Wi({map:mf,opacity:.5,side:Ne,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),t);n.count=0,n.frustumCulled=!1,n.renderOrder=2;let s=new se,r=new Float32Array(t*12),o=new Float32Array(t*12);s.setAttribute("position",new ke(r,3)),s.setAttribute("color",new ke(o,3)),s.setDrawRange(0,0);let a=new Xs({map:Fr,size:1.7,vertexColors:!0,...Wi({})});a.onBeforeCompile=u=>{u.vertexShader=u.vertexShader.replace("#include <logdepthbuf_vertex>",`gl_PointSize=max(gl_PointSize,4.0);
#include <logdepthbuf_vertex>`)};let l=new Lr(s,a);l.frustumCulled=!1,i.add(n,l);let c=0,h=0;return{zac(u,p){c=h=0;for(let g of[n,l])g.position.set(u,0,p)},auto(u,p,g,f,m,x,d,v,y){if(c>=t)return;n.setMatrixAt(c++,u);let _=(v*m+y*x)/(Math.hypot(v,y)||1),w=_>0,M=w?1:-1,E=Math.min(1,Math.abs(_)*1.6);for(let T of[-.66,.66])r.set([p+m*d*M-x*T,g+(w?.66:.8),f+x*d*M+m*T],h*3),o.set(w?[E,E*.92,E*.74]:[E*.75,E*.08,E*.04],h*3),h++},hotovo(){n.count=c,n.instanceMatrix.needsUpdate=!0,s.setDrawRange(0,h),s.attributes.position.needsUpdate=s.attributes.color.needsUpdate=!0}}}var oa=new Xs({map:Fr,color:16763267,size:6,...Wi({})});oa.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <logdepthbuf_vertex>",`gl_PointSize=max(gl_PointSize,7.0);
#include <logdepthbuf_vertex>`)};var Jl=new Le(Wi({map:Fr,color:16758629,opacity:.42,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));function aa(i){let t=new Ie,e=new Float32Array(i.length*3),n=[],s=[],r=[],o=9;i.forEach(([h,u,p,g],f)=>{e.set([h,u,p],f*3);let m=n.length/3;Array.isArray(g[0])?n.push(...g[0],...g[1],...g[2],...g[3]):n.push(h-o,g[0]+.14,p-o,h+o,g[1]+.14,p-o,h+o,g[2]+.14,p+o,h-o,g[3]+.14,p+o),s.push(0,0,1,0,1,1,0,1),r.push(m,m+2,m+1,m,m+3,m+2)});let a=new se;a.setAttribute("position",new ke(e,3));let l=new se;l.setAttribute("position",new Et(n,3)),l.setAttribute("uv",new Et(s,2)),l.setIndex(r);let c=new Gt(l,Jl);return c.renderOrder=1,t.add(new Lr(a,oa),c),t}function xf(i){let t=i>.35;oa.visible=Jl.visible=t,oa.opacity=Math.min(1,i*1.1),Jl.opacity=i*.95}var vf=i=>i<4.5?.05:i<7.5?.05+(i-4.5)/3*.35:i<15?.16:i<18?.16+(i-15)/3*.44:i<21.5?.6:.6-(i-21.5)/2.5*.52;function $n(i,t){this.x=i,this.y=t}$n.prototype={clone(){return new $n(this.x,this.y)},add(i){return this.clone()._add(i)},sub(i){return this.clone()._sub(i)},multByPoint(i){return this.clone()._multByPoint(i)},divByPoint(i){return this.clone()._divByPoint(i)},mult(i){return this.clone()._mult(i)},div(i){return this.clone()._div(i)},rotate(i){return this.clone()._rotate(i)},rotateAround(i,t){return this.clone()._rotateAround(i,t)},matMult(i){return this.clone()._matMult(i)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(i){return this.x===i.x&&this.y===i.y},dist(i){return Math.sqrt(this.distSqr(i))},distSqr(i){let t=i.x-this.x,e=i.y-this.y;return t*t+e*e},angle(){return Math.atan2(this.y,this.x)},angleTo(i){return Math.atan2(this.y-i.y,this.x-i.x)},angleWith(i){return this.angleWithSep(i.x,i.y)},angleWithSep(i,t){return Math.atan2(this.x*t-this.y*i,this.x*i+this.y*t)},_matMult(i){let t=i[0]*this.x+i[1]*this.y,e=i[2]*this.x+i[3]*this.y;return this.x=t,this.y=e,this},_add(i){return this.x+=i.x,this.y+=i.y,this},_sub(i){return this.x-=i.x,this.y-=i.y,this},_mult(i){return this.x*=i,this.y*=i,this},_div(i){return this.x/=i,this.y/=i,this},_multByPoint(i){return this.x*=i.x,this.y*=i.y,this},_divByPoint(i){return this.x/=i.x,this.y/=i.y,this},_unit(){return this._div(this.mag()),this},_perp(){let i=this.y;return this.y=this.x,this.x=-i,this},_rotate(i){let t=Math.cos(i),e=Math.sin(i),n=t*this.x-e*this.y,s=e*this.x+t*this.y;return this.x=n,this.y=s,this},_rotateAround(i,t){let e=Math.cos(i),n=Math.sin(i),s=t.x+e*(this.x-t.x)-n*(this.y-t.y),r=t.y+n*(this.x-t.x)+e*(this.y-t.y);return this.x=s,this.y=r,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:$n};$n.convert=function(i){if(i instanceof $n)return i;if(Array.isArray(i))return new $n(+i[0],+i[1]);if(i.x!==void 0&&i.y!==void 0)return new $n(+i.x,+i.y);throw new Error("Expected [x, y] or {x, y} point format")};var ca=class{constructor(t,e,n,s,r){for(this.properties=Object.create(null),this.extent=n,this.type=0,this.id=void 0,this._pbf=t,this._geometry=-1,this._keys=s,this._values=r;t.pos<e;){let o=t.readVarint();if(o===8)this.id=t.readVarint();else if(o===18){let a=t.readVarint()+t.pos;for(;t.pos<a;){let l=s[t.readVarint()],c=r[t.readVarint()];this.properties[l]=c}}else o===24?this.type=t.readVarint():(o===34&&(this._geometry=t.pos),t.skip(o))}}loadGeometry(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=[],s,r=1,o=0,a=0,l=0;for(;t.pos<e;){if(o<=0){let c=t.readVarint();if(r=c&7,o=c>>3,o===0)continue}if(o--,r===1)a+=t.readSVarint(),l+=t.readSVarint(),s&&n.push(s),s=[new $n(a,l)];else if(r===2)a+=t.readSVarint(),l+=t.readSVarint(),s&&s.push(new $n(a,l));else if(r===7)s&&s.push(s[0].clone());else throw new Error(`unknown command ${r}`)}return s&&n.push(s),n}bbox(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=1,s=0,r=0,o=0,a=1/0,l=-1/0,c=1/0,h=-1/0;for(;t.pos<e;){if(s<=0){let u=t.readVarint();if(n=u&7,s=u>>3,s===0)continue}if(s--,n===1||n===2)r+=t.readSVarint(),o+=t.readSVarint(),r<a&&(a=r),r>l&&(l=r),o<c&&(c=o),o>h&&(h=o);else if(n!==7)throw new Error(`unknown command ${n}`)}return[a,c,l,h]}toGeoJSON(t,e,n){let s=this.extent*Math.pow(2,n),r=this.extent*t,o=this.extent*e,a=this.loadGeometry();function l(p){return[(p.x+r)*360/s-180,360/Math.PI*Math.atan(Math.exp((1-(p.y+o)*2/s)*Math.PI))-90]}function c(p){return p.map(l)}let h;if(this.type===1){let p=[];for(let f of a)p.push(f[0]);let g=c(p);h=p.length===1?{type:"Point",coordinates:g[0]}:{type:"MultiPoint",coordinates:g}}else if(this.type===2){let p=a.map(c);h=p.length===1?{type:"LineString",coordinates:p[0]}:{type:"MultiLineString",coordinates:p}}else if(this.type===3){let p=b1(a),g=[];for(let f of p)g.push(f.map(c));h=g.length===1?{type:"Polygon",coordinates:g[0]}:{type:"MultiPolygon",coordinates:g}}else throw new Error("unknown feature type");let u={type:"Feature",geometry:h,properties:this.properties};return this.id!=null&&(u.id=this.id),u}};ca.types=["Unknown","Point","LineString","Polygon"];function b1(i){let t=i.length;if(t<=1)return[i];let e=[],n,s;for(let r=0;r<t;r++){let o=S1(i[r]);o!==0&&(s===void 0&&(s=o<0),s===o<0?(n&&e.push(n),n=[i[r]]):n&&n.push(i[r]))}return n&&e.push(n),e}function S1(i){let t=0;for(let e=0,n=i.length,s=n-1,r,o;e<n;s=e++)r=i[e],o=i[s],t+=(o.x-r.x)*(r.y+o.y);return t}var Ql=class{constructor(t,e){for(this.version=1,this.name="",this.extent=4096,this.length=0,this._pbf=t,this._keys=[],this._values=[],this._features=[],e===void 0&&(e=t.length);t.pos<e;){let n=t.readVarint();n===10?this.name=t.readString():n===18?(this._features.push(t.pos),t.skip(n)):n===26?this._keys.push(t.readString()):n===34?this._values.push(E1(t)):n===40?this.extent=t.readVarint():n===120?this.version=t.readVarint():t.skip(n)}this.length=this._features.length}feature(t){if(t<0||t>=this._features.length)throw new Error("feature index out of bounds");this._pbf.pos=this._features[t];let e=this._pbf.readVarint()+this._pbf.pos;return new ca(this._pbf,e,this.extent,this._keys,this._values)}};function E1(i){let t=null,e=i.readVarint()+i.pos;for(;i.pos<e;){let n=i.readVarint();t=n===10?i.readString():n===21?i.readFloat():n===25?i.readDouble():n===32?i.readVarint64():n===40?i.readVarint():n===48?i.readSVarint():n===56?i.readBoolean():(i.skip(n),null)}if(t==null)throw new Error("unknown feature value");return t}var la=class{constructor(t,e=t.length){let n=Object.create(null);for(;t.pos<e;){let s=t.readVarint();if(s===26){let r=new Ql(t,t.readVarint()+t.pos);r.length&&(n[r.name]=r)}else t.skip(s)}this.layers=n}};var yf=23283064365386963e-26,w1=12,_f=typeof TextDecoder>"u"?null:new TextDecoder("utf-8"),th=0,ha=1,Or=2,ua=5,Br=class{constructor(t=new Uint8Array(16)){this.buf=ArrayBuffer.isView(t)?t:new Uint8Array(t),this.dataView=new DataView(this.buf.buffer),this.pos=0,this.type=0,this.length=this.buf.length}readFields(t,e,n=this.length){for(;this.pos<n;){let s=this.readVarint(),r=s>>3,o=this.pos;this.type=s&7,t(r,e,this),this.pos===o&&this.skip(s)}return e}readMessage(t,e){return this.readFields(t,e,this.readVarint()+this.pos)}readFixed32(){let t=this.dataView.getUint32(this.pos,!0);return this.pos+=4,t}readSFixed32(){let t=this.dataView.getInt32(this.pos,!0);return this.pos+=4,t}readFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getUint32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readSFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getInt32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readFloat(){let t=this.dataView.getFloat32(this.pos,!0);return this.pos+=4,t}readDouble(){let t=this.dataView.getFloat64(this.pos,!0);return this.pos+=8,t}readVarint(t){let e=this.buf,n,s;return s=e[this.pos++],n=s&127,s<128||(s=e[this.pos++],n|=(s&127)<<7,s<128)||(s=e[this.pos++],n|=(s&127)<<14,s<128)||(s=e[this.pos++],n|=(s&127)<<21,s<128)?n:(s=e[this.pos],n|=(s&15)<<28,T1(n,t,this))}readVarint64(){return this.readVarint(!0)}readSVarint(){let t=this.readVarint();return t%2===1?(t+1)/-2:t/2}readBoolean(){return!!this.readVarint()}readString(){let t=this.readVarint()+this.pos,e=this.pos;return this.pos=t,t-e>=w1&&_f?_f.decode(this.buf.subarray(e,t)):O1(this.buf,e,t)}readBytes(){let t=this.readVarint()+this.pos,e=this.buf.subarray(this.pos,t);return this.pos=t,e}readPackedVarint(t=[],e){let n=this.readPackedEnd();for(;this.pos<n;)t.push(this.readVarint(e));return t}readPackedSVarint(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSVarint());return t}readPackedBoolean(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readBoolean());return t}readPackedFloat(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFloat());return t}readPackedDouble(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readDouble());return t}readPackedFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed32());return t}readPackedSFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed32());return t}readPackedFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed64());return t}readPackedSFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed64());return t}readPackedEnd(){return this.type===Or?this.readVarint()+this.pos:this.pos+1}skip(t){let e=t&7;if(e===th)for(;this.buf[this.pos++]>127;);else if(e===Or)this.pos=this.readVarint()+this.pos;else if(e===ua)this.pos+=4;else if(e===ha)this.pos+=8;else throw new Error(`Unimplemented type: ${e}`)}writeTag(t,e){this.writeVarint(t<<3|e)}realloc(t){let e=this.length||16;for(;e<this.pos+t;)e*=2;if(e!==this.length){let n=new Uint8Array(e);n.set(this.buf),this.buf=n,this.dataView=new DataView(n.buffer),this.length=e}}finish(){return this.length=this.pos,this.pos=0,this.buf.subarray(0,this.length)}writeFixed32(t){this.realloc(4),this.dataView.setInt32(this.pos,t,!0),this.pos+=4}writeSFixed32(t){this.realloc(4),this.dataView.setInt32(this.pos,t,!0),this.pos+=4}writeFixed64(t){this.realloc(8),this.dataView.setInt32(this.pos,t&-1,!0),this.dataView.setInt32(this.pos+4,Math.floor(t*yf),!0),this.pos+=8}writeSFixed64(t){this.realloc(8),this.dataView.setInt32(this.pos,t&-1,!0),this.dataView.setInt32(this.pos+4,Math.floor(t*yf),!0),this.pos+=8}writeVarint(t){if(t=+t||0,t>268435455||t<0){A1(t,this);return}this.realloc(4),this.buf[this.pos++]=t&127|(t>127?128:0),!(t<=127)&&(this.buf[this.pos++]=(t>>>=7)&127|(t>127?128:0),!(t<=127)&&(this.buf[this.pos++]=(t>>>=7)&127|(t>127?128:0),!(t<=127)&&(this.buf[this.pos++]=t>>>7&127)))}writeSVarint(t){this.writeVarint(t<0?-t*2-1:t*2)}writeBoolean(t){this.writeVarint(+t)}writeString(t){t=String(t),this.realloc(t.length*4),this.pos++;let e=this.pos;this.pos=B1(this.buf,t,this.pos);let n=this.pos-e;n>=128&&Mf(e,n,this),this.pos=e-1,this.writeVarint(n),this.pos+=n}writeFloat(t){this.realloc(4),this.dataView.setFloat32(this.pos,t,!0),this.pos+=4}writeDouble(t){this.realloc(8),this.dataView.setFloat64(this.pos,t,!0),this.pos+=8}writeBytes(t){let e=t.length;this.writeVarint(e),this.realloc(e);for(let n=0;n<e;n++)this.buf[this.pos++]=t[n]}writeRawMessage(t,e){this.pos++;let n=this.pos;t(e,this);let s=this.pos-n;s>=128&&Mf(n,s,this),this.pos=n-1,this.writeVarint(s),this.pos+=s}writeMessage(t,e,n){this.writeTag(t,Or),this.writeRawMessage(e,n)}writePackedVarint(t,e){e.length&&this.writeMessage(t,P1,e)}writePackedSVarint(t,e){e.length&&this.writeMessage(t,I1,e)}writePackedBoolean(t,e){e.length&&this.writeMessage(t,z1,e)}writePackedFloat(t,e){e.length&&this.writeMessage(t,L1,e)}writePackedDouble(t,e){e.length&&this.writeMessage(t,D1,e)}writePackedFixed32(t,e){e.length&&this.writeMessage(t,U1,e)}writePackedSFixed32(t,e){e.length&&this.writeMessage(t,N1,e)}writePackedFixed64(t,e){e.length&&this.writeMessage(t,k1,e)}writePackedSFixed64(t,e){e.length&&this.writeMessage(t,F1,e)}writeBytesField(t,e){this.writeTag(t,Or),this.writeBytes(e)}writeFixed32Field(t,e){this.writeTag(t,ua),this.writeFixed32(e)}writeSFixed32Field(t,e){this.writeTag(t,ua),this.writeSFixed32(e)}writeFixed64Field(t,e){this.writeTag(t,ha),this.writeFixed64(e)}writeSFixed64Field(t,e){this.writeTag(t,ha),this.writeSFixed64(e)}writeVarintField(t,e){this.writeTag(t,th),this.writeVarint(e)}writeSVarintField(t,e){this.writeTag(t,th),this.writeSVarint(e)}writeStringField(t,e){this.writeTag(t,Or),this.writeString(e)}writeFloatField(t,e){this.writeTag(t,ua),this.writeFloat(e)}writeDoubleField(t,e){this.writeTag(t,ha),this.writeDouble(e)}writeBooleanField(t,e){this.writeVarintField(t,+e)}};function T1(i,t,e){let n=e.buf,s,r;if(r=n[e.pos++],s=(r&112)>>4,r<128||(r=n[e.pos++],s|=(r&127)<<3,r<128)||(r=n[e.pos++],s|=(r&127)<<10,r<128)||(r=n[e.pos++],s|=(r&127)<<17,r<128)||(r=n[e.pos++],s|=(r&127)<<24,r<128)||(r=n[e.pos++],s|=(r&1)<<31,r<128))return Ks(i,s,t);throw new Error("Expected varint not more than 10 bytes")}function Ks(i,t,e){return e?t*4294967296+(i>>>0):(t>>>0)*4294967296+(i>>>0)}function A1(i,t){let e,n;if(i>=0?(e=i%4294967296|0,n=i/4294967296|0):(e=~(-i%4294967296),n=~(-i/4294967296),e^4294967295?e=e+1|0:(e=0,n=n+1|0)),i>=18446744073709552e3||i<-18446744073709552e3)throw new Error("Given varint doesn't fit into 10 bytes");t.realloc(10),R1(e,n,t),C1(n,t)}function R1(i,t,e){e.buf[e.pos++]=i&127|128,i>>>=7,e.buf[e.pos++]=i&127|128,i>>>=7,e.buf[e.pos++]=i&127|128,i>>>=7,e.buf[e.pos++]=i&127|128,i>>>=7,e.buf[e.pos]=i&127}function C1(i,t){let e=(i&7)<<4;t.buf[t.pos++]|=e|((i>>>=3)?128:0),i&&(t.buf[t.pos++]=i&127|((i>>>=7)?128:0),i&&(t.buf[t.pos++]=i&127|((i>>>=7)?128:0),i&&(t.buf[t.pos++]=i&127|((i>>>=7)?128:0),i&&(t.buf[t.pos++]=i&127|((i>>>=7)?128:0),i&&(t.buf[t.pos++]=i&127)))))}function Mf(i,t,e){let n=t<=16383?1:t<=2097151?2:t<=268435455?3:Math.floor(Math.log(t)/(Math.LN2*7));e.realloc(n);for(let s=e.pos-1;s>=i;s--)e.buf[s+n]=e.buf[s]}function P1(i,t){for(let e=0;e<i.length;e++)t.writeVarint(i[e])}function I1(i,t){for(let e=0;e<i.length;e++)t.writeSVarint(i[e])}function L1(i,t){for(let e=0;e<i.length;e++)t.writeFloat(i[e])}function D1(i,t){for(let e=0;e<i.length;e++)t.writeDouble(i[e])}function z1(i,t){for(let e=0;e<i.length;e++)t.writeBoolean(i[e])}function U1(i,t){for(let e=0;e<i.length;e++)t.writeFixed32(i[e])}function N1(i,t){for(let e=0;e<i.length;e++)t.writeSFixed32(i[e])}function k1(i,t){for(let e=0;e<i.length;e++)t.writeFixed64(i[e])}function F1(i,t){for(let e=0;e<i.length;e++)t.writeSFixed64(i[e])}function O1(i,t,e){let n="",s=t;for(;s<e;){let r=i[s],o=null,a=r>239?4:r>223?3:r>191?2:1;if(s+a>e)break;let l,c,h;a===1?r<128&&(o=r):a===2?(l=i[s+1],(l&192)===128&&(o=(r&31)<<6|l&63,o<=127&&(o=null))):a===3?(l=i[s+1],c=i[s+2],(l&192)===128&&(c&192)===128&&(o=(r&15)<<12|(l&63)<<6|c&63,(o<=2047||o>=55296&&o<=57343)&&(o=null))):a===4&&(l=i[s+1],c=i[s+2],h=i[s+3],(l&192)===128&&(c&192)===128&&(h&192)===128&&(o=(r&15)<<18|(l&63)<<12|(c&63)<<6|h&63,(o<=65535||o>=1114112)&&(o=null))),o===null?(o=65533,a=1):o>65535&&(o-=65536,n+=String.fromCharCode(o>>>10&1023|55296),o=56320|o&1023),n+=String.fromCharCode(o),s+=a}return n}function B1(i,t,e){for(let n=0,s,r;n<t.length;n++){if(s=t.charCodeAt(n),s>55295&&s<57344)if(r)if(s<56320){i[e++]=239,i[e++]=191,i[e++]=189,r=s;continue}else s=r-55296<<10|s-56320|65536,r=null;else{s>56319||n+1===t.length?(i[e++]=239,i[e++]=191,i[e++]=189):r=s;continue}else r&&(i[e++]=239,i[e++]=191,i[e++]=189,r=null);s<128?i[e++]=s:(s<2048?i[e++]=s>>6|192:(s<65536?i[e++]=s>>12|224:(i[e++]=s>>18|240,i[e++]=s>>12&63|128),i[e++]=s>>6&63|128),i[e++]=s&63|128)}return e}var H1="https://tiles.openfreemap.org/planet",V1="https://tiles.mapterhorn.com",G1={landcover:1,landuse:1,water:1,waterway:1,transportation:1,building:1,poi:1},fa=class{constructor(t){this.lat0=t.lat,this.lon0=t.lon,this.kx=t.kx,this.ky=t.ky,this.h0=t.h0,this.v=new Map,this.d=new Map,this.bytes=0,this.fail=0,this.tpl=fetch(H1).then(e=>e.json()).then(e=>e.tiles[0]).catch(()=>null)}tx(t,e){return(this.lon0+t/this.kx+180)/360*2**e}ty(t,e){let n=(this.lat0-t/this.ky)*Math.PI/180;return(1-Math.asinh(Math.tan(n))/Math.PI)/2*2**e}mx(t,e){return(t/2**e*360-180-this.lon0)*this.kx}mz(t,e){return-(Math.atan(Math.sinh(Math.PI*(1-2*t/2**e)))*180/Math.PI-this.lat0)*this.ky}get(t,e,n,s,r){let o=n+"/"+s+"/"+r,a=t.get(o);if(!a){a={ok:0,x:s,y:r,z:n,at:performance.now()},t.set(o,a);let l=c=>this[e](n,s,r).then(h=>{a.data=h,a.ok=1}).catch(h=>{if(c<2&&!/404/.test(h.message))return new Promise(u=>setTimeout(u,1500*(c+1))).then(()=>l(c+1));a.ok=-1,this.fail++});a.p=l(0)}return a}vec(t,e,n){return this.get(this.v,"loadVec",t,e,n)}dem(t,e,n){return this.get(this.d,"loadDem",t,e,n)}async loadDem(t,e,n){let s=await fetch(`${V1}/${t}/${e}/${n}.webp`);if(!s.ok&&t===14){let p=this.dem(12,e>>2,n>>2);if(await p.p,p.ok!==1)throw new Error("404");let g=p.data.h,f=(e&3)*128,m=(n&3)*128;return{up:1,at:(x,d)=>{let v=Math.min(510.99,f+x/4),y=Math.min(510.99,m+d/4),_=Math.floor(v),w=Math.floor(y),M=v-_,E=y-w,T=w*512+_;return(g[T]*(1-M)+g[T+1]*M)*(1-E)+(g[T+512]*(1-M)+g[T+513]*M)*E}}}if(!s.ok)throw new Error("HTTP "+s.status);let r=await s.blob();this.bytes+=r.size;let o=await createImageBitmap(r,{colorSpaceConversion:"none",premultiplyAlpha:"none"}),a=o.width,l=document.createElement("canvas");l.width=l.height=a;let c=l.getContext("2d",{willReadFrequently:!0});c.drawImage(o,0,0),o.close();let h=c.getImageData(0,0,a,a).data,u=new Float32Array(a*a);for(let p=0;p<u.length;p++)u[p]=h[p*4]*256+h[p*4+1]+h[p*4+2]/256-32768-this.h0;if(t===14)for(let p=0;p<2;p++){let g=new Float32Array(a),f=p?a:1,m=p?1:a;for(let x=0;x<a;x++){for(let d=0;d<a;d++)g[d]=u[x*m+d*f];for(let d=0;d<a;d++){let v=y=>g[y<0?0:y>=a?a-1:y];u[x*m+d*f]=(v(d-3)+v(d-2)*2+v(d-1)*3+g[d]*4+v(d+1)*3+v(d+2)*2+v(d+3))/16}}}return{n:a,h:u}}async loadVec(t,e,n){let s=await this.tpl;if(!s)throw new Error("404 mapa");let r=await fetch(s.replace("{z}",t).replace("{x}",e).replace("{y}",n));if(!r.ok)throw new Error("HTTP "+r.status);let o=await r.arrayBuffer();this.bytes+=o.byteLength;let a=new la(new Br(o)),l={};for(let c of Object.keys(a.layers)){if(!G1[c])continue;let h=a.layers[c],u=l[c]=[],p=h.extent;for(let g=0;g<h.length;g++){let f=h.feature(g),m=f.properties;if(!(c==="poi"&&m.class!=="place_of_worship"))for(let x of q1(f.loadGeometry(),f.type)){let d=1e9,v=-1e9,y=1e9,_=-1e9,w=x.map(M=>{let E=new Float32Array(M.length*2);return M.forEach((T,S)=>{let b=this.mx(e+T.x/p,t),C=this.mz(n+T.y/p,t);E[2*S]=b,E[2*S+1]=C,b<d&&(d=b),b>v&&(v=b),C<y&&(y=C),C>_&&(_=C)}),E});u.push({t:f.type,c:m.class||"",s:m.subclass||"",b:m.brunnel||"",h:m.render_height||0,o:Math.sign(m.oneway||0),r:w,x0:d,x1:v,z0:y,z1:_})}}c==="transportation"&&t===14&&X1(u),await new Promise(g=>setTimeout(g))}return l}prune(t,e,n){for(let s of[this.v,this.d])for(let[r,o]of s)o.z===14&&o.ok&&Math.max(Math.abs(o.x+.5-this.tx(t,14)),Math.abs(o.y+.5-this.ty(e,14)))>n&&s.delete(r)}},W1={motorway:1,trunk:1,primary:1,secondary:1,tertiary:1,minor:1,service:1};function X1(i){let t=new Map,e=(s,r)=>s+","+r,n=i.filter(s=>s.t===2);for(let s of n)for(let r of s.r){let o=r.length/2;for(let a=0;a<o;a++){let l=e(r[2*a],r[2*a+1]),c=a===0||a===o-1,h=t.get(l);h||t.set(l,h={n:0,kon:0,dva:0}),c&&(h.kon=1),W1[s.c]&&(h.n+=c?1:2,s.o||(h.dva=1))}}for(let s of n)for(let r=0;r<s.r.length;r++){let o=s.r[r],a=o.length/2,l=t.get(e(o[0],o[1])),c=t.get(e(o[2*a-2],o[2*a-1]));if(s.uz=[l.n>2,c.n>2],s.zuz=[!!s.o&&!!l.dva,!!s.o&&!!c.dva],a<3)continue;let h=[o[0],o[1]];for(let u=1;u<a-1;u++){let p=o[2*u],g=o[2*u+1],f=o[2*u-2]-p,m=o[2*u-1]-g,x=o[2*u+2]-p,d=o[2*u+3]-g,v=Math.hypot(f,m),y=Math.hypot(x,d),_=(f*x+m*d)/(v*y||1);if(t.get(e(p,g)).kon||_<-.9995||v<1||y<1){h.push(p,g);continue}let w=Math.min(v*.48,y*.48,16),M=[p+f/v*w,g+m/v*w],E=[p+x/y*w,g+d/y*w],T=_<-.985?3:6;for(let S=0;S<=T;S++){let b=S/T,C=1-b;h.push(C*C*M[0]+2*C*b*p+b*b*E[0],C*C*M[1]+2*C*b*g+b*b*E[1])}}h.push(o[2*a-2],o[2*a-1]),s.r[r]=Float32Array.from(h)}}function Hr(i,t,e){let n=i.length/2,s=[0];for(let a=1;a<n;a++)s.push(s[a-1]+Math.hypot(i[2*a]-i[2*a-2],i[2*a+1]-i[2*a-1]));let r=s[n-1]-e,o=[];if(r-t<.05)return o;for(let a=1;a<n;a++){let l=s[a]-s[a-1]||1e-9,c=Math.max(t,s[a-1]),h=Math.min(r,s[a]);if(h<=c)continue;let u=p=>{let g=(p-s[a-1])/l;o.push(i[2*a-2]+(i[2*a]-i[2*a-2])*g,i[2*a-1]+(i[2*a+1]-i[2*a-1])*g)};o.length||u(c),u(h)}return o.L=s[n-1],o}function q1(i,t){if(t!==3)return i.map(n=>[n]);let e=[];for(let n of i){let s=0;for(let r=0;r<n.length-1;r++)s+=n[r].x*n[r+1].y-n[r+1].x*n[r].y;s>0||!e.length?e.push([n]):e[e.length-1].push(n)}return e}function Mi(i){if(i.path)return i.path;let t=i.path=new Path2D;for(let e of i.r){t.moveTo(e[0],e[1]);for(let n=2;n<e.length;n+=2)t.lineTo(e[n],e[n+1]);i.t===3&&t.closePath()}return t}var nh={leto:[["#b39a50",1.9,"#bfa353"],["#c0a75c",2,"#c9ad5c"],["#4f6a2b",2.7,"#557a2a",.75],["#a8a057",1.6,"#b0a558"],["#5a7a30",1.1,"#5f8a2e"],["#b49c62",.42,"#bfa566",.25,"balik"],["#a8922c",1.6,"#d6ae1e",.75],["#54682f",.9,"#4f7a2c",.75],["#7a6146",0]],jar:[["#4f8430",.9,"#4f9a2c",.25],["#5c9038",.75,"#5fa534",.25],["#765d43",0],["#c6b01f",1.8,"#e0c61c",.5],["#806749",0],["#568a32",.9,"#58963a"],["#7a6245",.4,"#5fa03a",.75],["#649540",.7,"#68a83c",.25],["#6b5540",0]],jesen:[["#a58f5b",.42,"#b59a5c",.25,"balik"],["#654f39",0],["#5a4634",0],["#94793f",2.5,"#a5864a",.75],["#6a6b3a",.32,"#5f9036",.25],["#5f7a38",.4,"#5a9434",.25],["#64783a",.8,"#6d8238"],["#705840",0],["#ab9560",.4,"#b89e62",.25]],zima:[["#58452f",0],["#64503a",0],["#5a6a38",.34,"#4f7a30",.25],["#4f6434",.36,"#4a7430",.25],["#948055",.4,"#a88f58",.25],["#87734a",.36,"#9c8450",.25],["#6f6a42",.45,"#7c7444"],["#523f2d",0],["#7d6845",.4,"#8f7748",.75]]},Xi=nh.leto,Sf=()=>"juh",Ef=i=>{Sf=i},Y1=[0,1,4,-1,4,5,-1,7,-1,8,-1,0,5,-1],Z1=[0,1,2,3,2,5,6,7,8,2,6,0],wf=i=>{Xi=nh[i]||nh.leto},eh={residential:"#6d7b40",industrial:"#85827a",commercial:"#8a877e",retail:"#8a877e",quarry:"#a39a88",cemetery:"#62774a",school:"#788347",hospital:"#788347",kindergarten:"#788347",pitch:"#4c8a37",stadium:"#4c8a37",playground:"#8a8a55",railway:"#7d7566",bus_station:"#6a6a6a",dam:"#8e8c84",track:"#a5613f",military:"#6b7a45",parking:"#5a5b5d",parking_strk:"#918a7c"},be={motorway:11,trunk:9,primary:8,secondary:7,tertiary:6.5,minor:5.4,service:4,track:2.8,path:1.6,chodnik:1.9},bi=i=>i.o&&be[i.c]>=5.4&&be[i.c]<=8?be[i.c]*.5+1.5:be[i.c];function $1(i){if(i.kl)return i.kl;let t=i.kl=[],e=be[i.c]-bi(i);if(e<=0||!i.zuz)return t;let n=14;for(let s of i.r)for(let r of[0,1]){if(!i.zuz[r])continue;let o=Hr(s,0,0).L||0,a=Math.min(21,o*.45),l=a/n;for(let c=0;c<n;c++){let h=c*l,u=o-h-l*1.3,p=r?Hr(s,u,h):Hr(s,h,u),g=1-(c+.5)/n;if(p.length<4)continue;let f=new Path2D;f.moveTo(p[0],p[1]);for(let m=2;m<p.length;m+=2)f.lineTo(p[m],p[m+1]);t.push([f,e*g*g*(3-2*g)])}}return t}function j1(i){if(i.sc)return i.sc;let t=i.sc=new Path2D;for(let e of i.r){let n=Hr(e,i.uz&&i.uz[0]?7:0,i.uz&&i.uz[1]?7:0);for(let s=0;s<n.length;s+=2)s?t.lineTo(n[s],n[s+1]):t.moveTo(n[0],n[1])}return t}var bf={motorway:"#5a5b5e",trunk:"#5c5d60",primary:"#5e5f61",secondary:"#626263",tertiary:"#666665",minor:"#6d6c69",service:"#787570",track:"#84745a",path:"#93876e",chodnik:"#8d8b86"};function Tf(i,t,e,n,s,r,o,a,l){let c=e/r,h=d=>{d.setTransform(1,0,0,1,0,0),d.globalAlpha=1};h(i),h(t),i.fillStyle="#5d7a2f",i.fillRect(0,0,e,e),t.fillStyle="#ff0000",t.fillRect(0,0,e,e),i.setTransform(c,0,0,c,-n*c,-s*c),t.setTransform(c,0,0,c,-n*c,-s*c),i.lineCap=t.lineCap="round",i.lineJoin=t.lineJoin="round";let u=(d,v)=>{for(let y of o)for(let _ of y[d]||[])_.x1>n-8&&_.x0<n+r+8&&_.z1>s-8&&_.z0<s+r+8&&v(_)},p=(d,v,y)=>{let _=Mi(d);i.fillStyle=v,i.fill(_,"evenodd"),y&&(t.fillStyle=y,t.fill(_,"evenodd"))};u("landuse",d=>{d.t===3&&eh[d.c]&&p(d,eh[d.c],d.c==="residential"||d.c==="cemetery"||d.c==="school"?"#d00000":"#000000")});let g=d=>u("landcover",v=>{v.t!==3||(v.c==="wood"?2:v.c==="farmland"?0:1)!==d||(v.c==="wood"?p(v,"#3b4423","#0000ff"):v.c==="farmland"?rh(i,t,v,n,s,r,l):v.c==="rock"||v.c==="sand"?p(v,"#94907f","#000000"):v.c==="wetland"?p(v,"#5b6b35","#c80000"):p(v,"#5d7a2f","#ff0000"))});g(0),g(1),g(2),u("landuse",d=>{d.t===3&&(d.c==="pitch"||d.c==="quarry"||d.c==="parking"||d.c==="parking_strk")&&p(d,eh[d.c],"#000000")});let f=(d,v,y,_,w)=>{let M=Mi(d);w&&i.setLineDash(w),i.strokeStyle=y,i.lineWidth=v,i.stroke(M),i.setLineDash([]),_&&(t.strokeStyle=_,t.lineWidth=v,t.stroke(M))};u("waterway",d=>{if(d.t!==2||d.b==="tunnel")return;let v=d.c==="river"?9:d.c==="canal"?5:d.c==="stream"?2.4:1.4;f(d,v+3,"#56682f","#000000"),f(d,v,"#2f4a4a","#00ff00")}),u("water",d=>{d.t===3&&d.b!=="tunnel"&&p(d,"#2f4a4a","#00ff00")});for(let[d]of a){i.strokeStyle="#7c745f",t.strokeStyle="#000000",i.lineWidth=t.lineWidth=9;for(let v of[i,t])v.beginPath(),v.moveTo(d[0],d[1]),v.lineTo(d[2],d[3]),v.stroke()}let m=[];u("transportation",d=>{d.t===2&&be[d.c]&&!d.b&&m.push(d)}),m.sort((d,v)=>be[d.c]-be[v.c]);let x=(d,v,y,_)=>{f(d,v,y,_);let w=$1(d);if(w.length){i.lineCap=t.lineCap="butt";for(let[M,E]of w)i.lineWidth=v+E,i.stroke(M),_&&(t.lineWidth=v+E,t.stroke(M));i.lineCap=t.lineCap="round"}};for(let d of m){let v=bi(d);v<2&&!l||x(d,v+(v>3?2:1),v>3?"#80795f":"#6f7440","#000000")}for(let d of m)x(d,bi(d),bf[d.c],"#000000");if(l){i.lineCap="butt";for(let d of m)be[d.c]>=6.5&&(x(d,bi(d)-.5,"#c9c8c0"),i.lineCap="butt");i.lineCap="round"}for(let d of m){let v=be[d.c]>=6.5;x(d,bi(d)-(v?.9:.5),bf[d.c]),l&&d.c==="track"&&f(d,.7,"#6d7a3a")}if(l){i.lineCap="butt",i.strokeStyle="#d8d7cf",i.lineWidth=.16;for(let d of m){let v=bi(d);v<6.5||(i.setLineDash(v>9?[6,12]:[3,6]),i.stroke(j1(d)))}i.setLineDash([]),i.lineCap="round"}u("building",d=>{if(d.t===3){let v=Mi(d);i.strokeStyle="#7f7a68",i.lineWidth=1.6,i.stroke(v),i.fillStyle="#6b675c",i.fill(v),t.fillStyle=t.strokeStyle="#000000",t.lineWidth=2.4,t.stroke(v),t.fill(v)}})}function ih(i){if(i.an!==void 0)return i.an;let t=i.r[0],e=0,n=0;for(let s=2;s<t.length;s+=2){let r=t[s]-t[s-2],o=t[s+1]-t[s-1],a=r*r+o*o;a>e&&(e=a,n=Math.atan2(o,r))}return i.an=Math.round(n/.2618)*.2618}function sh(i,t,e,n){let s=(i.mi=i.mi||Sf(i.r[0][0],i.r[0][1]))==="juh"?Z1:Y1,r=ih(i),o=Math.cos(r),a=Math.sin(r),l=430,c=88,h=[],u=1e9,p=-1e9,g=1e9,f=-1e9;for(let[m,x]of[[t,e],[t+n,e],[t,e+n],[t+n,e+n]]){let d=m*o+x*a,v=-m*a+x*o;u=Math.min(u,d),p=Math.max(p,d),g=Math.min(g,v),f=Math.max(f,v)}for(let m=Math.floor(g/c);m*c<f;m++){let x=Se(m,7)%300;for(let d=Math.floor((u-x)/l);d*l+x<p;d++){let v=Se(d,m);h.push({x:d*l+x,z:m*c,h:v,id:s[v%s.length],L:l,W:c,ca:o,sa:a,u0:u,u1:p,v0:g,v1:f})}}return h}function rh(i,t,e,n,s,r,o){let a=sh(e,n,s,r),l=Mi(e);if(!a.length)return;let{ca:c,sa:h}=a[0];t.fillStyle="#000000",t.fill(l,"evenodd"),i.save(),i.clip(l,"evenodd"),t.save(),t.clip(l,"evenodd"),i.transform(c,h,-h,c,0,0),t.transform(c,h,-h,c,0,0);for(let{x:u,z:p,h:g,id:f,L:m,W:x,u0:d,u1:v,v0:y,v1:_}of a){if(f<0){i.fillStyle="#5d7a2f",i.fillRect(u,p,m+.3,x+.3),t.fillStyle="#ff0000",t.fillRect(u,p,m+.3,x+.3);continue}let w=Xi[f],M=Math.max(u,d),E=Math.min(u+m,v),T=Math.max(p,y-2),S=Math.min(p+x,_+2);i.fillStyle=w[0],i.fillRect(u,p,m+.3,x+.3),w[1]&&(t.fillStyle=`rgb(${64+f*8},0,0)`,t.fillRect(u+1,p+1.6,m-2,x-1.6));let b=()=>{i.fillStyle="#5d7a2f",i.fillRect(M,p,E-M,1.6),i.fillRect(u,T,1,S-T),t.fillStyle="#ff0000",t.fillRect(M,p,E-M,1.6),t.fillRect(u,T,1,S-T)};if(E<=M)continue;if(!o){b();continue}for(let L=0;L<16;L++){let A=Se(g%9973+L*31,L*17+5),F=u+A%m,G=p+(A>>>9)%x,W=9+(A>>>16)%26;if(!(F+W*2<M||F-W*2>E)){i.fillStyle=A&1?"rgba(30,22,8,.075)":"rgba(255,240,190,.07)";for(let K of[1,.72,.45])i.beginPath(),i.ellipse(F,G,W*2*K,W*.8*K,0,0,6.3),i.fill()}}let C=w[1]===0||w[3]===.75,U=C?.9:.6,I=u+9,R=u+m-9,k=Math.max(M,I),P=Math.min(E,R);i.fillStyle=w[1]===0?"rgba(24,16,8,.34)":C?"rgba(48,36,16,.36)":"rgba(40,34,14,.15)";for(let L=p+1.6;L<p+x;L+=U)L>T&&L<S&&i.fillRect(k,L,Math.max(0,P-k),U*.45);if(w[1]===0){i.fillStyle="rgba(190,160,120,.13)";for(let L=p+2.05;L<p+x;L+=U)L>T&&L<S&&i.fillRect(k,L,Math.max(0,P-k),U*.3);i.fillStyle="rgba(20,14,8,.18)";for(let L=p+1.6;L<p+x;L+=9)L>T-1&&L<S&&i.fillRect(k,L,Math.max(0,P-k),.7)}i.fillStyle="rgba(36,28,12,.22)";for(let[L,A]of[[u,I],[R,u+m]])for(let F=Math.max(L,M-1);F<Math.min(A,E);F+=U)i.fillRect(F,T,U*.45,S-T);if(w[1]){i.fillStyle="rgba(70,54,28,.5)";for(let L=p+13;L<p+x;L+=24)for(let A of[0,1.9])i.fillRect(k,L+A,Math.max(0,P-k),.5)}b()}i.restore(),t.restore()}var Qs={uSn:{value:new ie(9999,0)},uAlt:{value:0},uRok:{value:new X(0,0,0)},uMok:{value:0},uKraj:{value:0}},Si=`
uniform vec2 uSn; uniform float uAlt,uMok;
float snehN(float n,float y){ float c=uSn.y*smoothstep(uSn.x-110.0,uSn.x+140.0,y+uAlt+(n-0.5)*170.0), t=mix(0.86,-0.12,c); return smoothstep(t,t+0.2,n)*step(0.01,c); }
float sneh(vec3 w,float ny){ return snehN(mtN(w.xz*0.013)*0.4+mtN(w.xz*0.09)*0.3+mtN(w.xz*0.8)*0.3,w.y)*smoothstep(0.3,0.7,ny); }
const vec3 SNF=vec3(0.76,0.81,0.88);`;function jn(i,t,e,n){let s=i.onBeforeCompile;return i.customProgramCacheKey=()=>"sneh-"+t,i.onBeforeCompile=(r,o)=>{s&&s.call(i,r,o),Object.assign(r.uniforms,Qs),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSw; varying float vSy;`).replace("#include <project_vertex>",`#include <project_vertex>
{ vec4 sw=vec4(transformed,1.0);
#ifdef USE_INSTANCING
sw=instanceMatrix*sw;
#endif
vSw=(modelMatrix*sw).xyz; vSy=inverseTransformDirection(transformedNormal,viewMatrix).y; }`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSw; varying float vSy;`+n+Si).replace("#include <alphatest_fragment>",`diffuseColor.rgb=mix(diffuseColor.rgb,SNF,sneh(vSw,vSy)*${e.toFixed(2)});
#include <alphatest_fragment>`)},i}var xn=-.6;function Je(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Se=(i,t)=>(Math.imul(i,73856093)^Math.imul(t,19349663))>>>0,Ke=`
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
}`;function Cf(i,t,e,n=!0){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Oe(s);return n&&(r.colorSpace=Me),r.anisotropy=8,r}function Pf(){let i=Je(7),t=Cf(512,512,(e,n)=>{e.fillStyle="#b4b4b4",e.fillRect(0,0,n,n);for(let s=0;s<16e3;s++){let r=i()*n,o=i()*n,a=4+i()*12,l=i()*6.28,c=90+i()*165|0;e.strokeStyle=`rgba(${c},${c},${c*.9|0},.55)`,e.lineWidth=.8+i();for(let h of[0,-n,n])for(let u of[0,-n,n])r+h<-14||r+h>n+14||o+u<-14||o+u>n+14||(e.beginPath(),e.moveTo(r+h,o+u),e.lineTo(r+h+Math.cos(l)*a,o+u+Math.sin(l)*a),e.stroke())}},!1);return t.wrapS=t.wrapT=Xn,t}var da=class{constructor(t,e,n,s){this.scene=t,this.net=e,this.blocked=n,this.land=s,this.T=24,this.tiles=new Map,this.pool=[],this.density=4,this.R=3;let r=[],o=[],a=Je(3);for(let l=0;l<7;l++){let c=a()*6.28,h=a()*.2,u=Math.cos(c)*h,p=Math.sin(c)*h,g=a()*6.28,f=.012+a()*.012,m=.55+a()*.45,x=.1+a()*.16,d=Math.cos(g)*f,v=Math.sin(g)*f,y=-Math.sin(g)*x,_=Math.cos(g)*x,w=[[u-d,0,p-v],[u+d,0,p+v],[u-d*.8+y*.3,.55*m,p-v*.8+_*.3],[u+d*.8+y*.3,.55*m,p+v*.8+_*.3],[u+y,m,p+_]];for(let M of[0,1,2,2,1,3,2,3,4])r.push(...w[M]),o.push(w[M][1])}this.base={pos:new Et(r,3),nor:new Et(r.map((l,c)=>c%3===1?1:0),3)},this.u={uT:{value:0},uR:{value:60}},this.rok(),Object.assign(this.u,Qs),this.mat=new Re({side:Ne}),this.mat.onBeforeCompile=l=>{Object.assign(l.uniforms,this.u),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 inst; attribute float ih; attribute vec3 ic; uniform float uT,uR; varying vec3 vG;`+Ke+Si).replace("#include <begin_vertex>",`float ca=cos(inst.z),sa=sin(inst.z); vec3 transformed=vec3(position.x*ca-position.z*sa,position.y,position.x*sa+position.z*ca);
          vec2 wb=(modelMatrix*vec4(inst.x,0.0,inst.y,1.0)).xz; float dd=distance(wb,cameraPosition.xz);
          float sk=sneh(vec3(wb.x,ih,wb.y),1.0), sc=inst.w*(1.0-smoothstep(uR*0.62,uR,dd))*(1.0-0.5*sk)*(ic.x<0.0?1.0-0.35*uRok.x:1.0); transformed*=vec3(1.0,0.34,1.0)*sc;
          float wi=sin(uT*1.7+wb.x*0.35+wb.y*0.21)*0.5+sin(uT*3.9+wb.x*1.3)*0.2; transformed.xz+=vec2(wi,wi*0.6)*position.y*position.y*0.12*sc;
          transformed.xz+=inst.xy; transformed.y+=ih; float fl=mtH(floor(wb*7.0)); vG=ic.x<0.0?meadow(wb)*(0.55+1.15*position.y):ic*(0.5+0.75*position.y); if(uRok.x+uRok.y<0.5&&ic.x<0.0&&position.y>0.72&&fl>0.955&&mtN(wb*0.05)>0.48) vG=fl>0.985?vec3(0.75,0.74,0.7):fl>0.968?vec3(0.72,0.55,0.05):vec3(0.42,0.2,0.5); vG=mix(vG,SNF,sk*0.45);`).replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.0,1.0,0.0);"),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vG;`).replace("#include <color_fragment>","diffuseColor.rgb=vG;").replace("#include <normal_fragment_begin>",ee.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))}}rok(){let t=new zt;this.crops=Xi.map(([e,n,s])=>n?[...t.set(s||e).toArray().map(r=>r*1.12),n]:null)}clear(){for(let t of this.tiles.values())this.scene.remove(t),t.geometry.dispose();this.tiles.clear()}set(t,e){this.clear(),this.density=t,this.R=e,this.u.uR.value=e*this.T}build(t,e){let n=this.T,s=Je(Se(t,e)),r=Math.round(n*n*this.density),o=new Float32Array(r*4),a=new Float32Array(r),l=new Float32Array(r*3),c=0,h=0,u=t*n,p=e*n,g=this.net.around(u+n/2,p+n/2,n).filter(_=>Vi.segDist(_,u+n/2,p+n/2)<n*.75+4),f=this.blocked(u+n/2,p+n/2,n),m=this.land.riadky(u+n/2,p+n/2),x=Math.cos(m||0),d=Math.sin(m||0);for(let _=0;_<r;_++){let w=s()*n,M=s()*n,E=s()*6.28,T=.6+s()*.8,S=!0;if(m!==null){let U=this.land.at(u+w,p+M),I=U&&U[1]>=60&&U[1]<140?Math.round((U[1]-64)/8):-1,R=I>=0&&Xi[I]&&Xi[I][3];if(R){let k=u+w,P=p+M,L=k*x+P*d,A=Math.round((-k*d+P*x)/R)*R+(s()-.5)*R*.22;w=L*x-A*d-u,M=L*d+A*x-p}}for(let U of g)if(Vi.segDist(U,u+w,p+M)<3){S=!1;break}S&&f&&(S=!f(u+w,p+M));let b=S?this.land.at(u+w,p+M):null,C=b&&b[1]>=60&&b[1]<140?this.crops[Math.round((b[1]-64)/8)]:null;if(b&&(b[1]>150||C)){let U=c/4;a[U]=b[0],h=b[0],C?(l[3*U]=C[0],l[3*U+1]=C[1],l[3*U+2]=C[2]):l[3*U]=-1,o[c++]=w,o[c++]=M,o[c++]=E,o[c++]=C?T*C[3]:T}}let v=new _i;v.setAttribute("position",this.base.pos),v.setAttribute("normal",this.base.nor),v.setAttribute("inst",new mn(o.subarray(0,c),4)),v.setAttribute("ic",new mn(l.subarray(0,c/4*3),3)),v.setAttribute("ih",new mn(a.subarray(0,c/4),1)),v.instanceCount=c/4,v.boundingSphere=new Dn(new X(n/2,h,n/2),n*1.1);let y=new Gt(v,this.mat);return y.position.set(u,-.03,p),y.receiveShadow=!0,y.visible=c>0,y}update(t,e){if(this.u.uT.value+=e,!this.density)return;let n=Math.floor(t.x/this.T),s=Math.floor(t.z/this.T),r=0;if(t.y-this.land.y(t.x,t.z,t.y)>40){for(let o of this.tiles.values())o.visible=!1;return}for(let o=0;o<=this.R&&r<2;o++)for(let a=-o;a<=o&&r<2;a++)for(let l=-o;l<=o&&r<2;l++){if(Math.max(Math.abs(a),Math.abs(l))!==o)continue;let c=n+a+","+(s+l);if(!this.tiles.has(c)&&this.land.at((n+a+.5)*this.T,(s+l+.5)*this.T)){let h=this.build(n+a,s+l);this.tiles.set(c,h),this.scene.add(h),r++}}for(let[o,a]of this.tiles){let[l,c]=o.split(",").map(Number);Math.max(Math.abs(l-n),Math.abs(c-s))>this.R+1&&(this.scene.remove(a),a.geometry.dispose(),this.tiles.delete(o))}}};function tr(i,t){let e=Je(i==="needle"||i==="mak"?11:23);return Cf(256,256,(n,s)=>{if(n.clearRect(0,0,s,s),i==="needle"||i==="mak"){let r=i==="needle"?[52,84,44]:t==="zima"?null:t==="jesen"?[186,138,38]:t==="jar"?[116,158,62]:[92,128,58],o=(a,l,c,h,u)=>{let p=a+Math.cos(c)*h,g=l+Math.sin(c)*h;if(n.strokeStyle=r?"#4a3a28":"#7a6650",n.lineWidth=(r?2.5:4.5)-u,n.beginPath(),n.moveTo(a,l),n.lineTo(p,g),n.stroke(),r)for(let f=0;f<h/1.6;f++){let m=f/(h/1.6),x=a+(p-a)*m,d=l+(g-l)*m,v=.7+e()*.5;n.strokeStyle=`rgb(${r[0]*v|0},${r[1]*v|0},${r[2]*v|0})`,n.lineWidth=1.8;for(let y of[-1,1]){let _=c+y*(.7+e()*.4),w=9+e()*7;n.beginPath(),n.moveTo(x,d),n.lineTo(x+Math.cos(_)*w,d+Math.sin(_)*w),n.stroke()}}if(u<1)for(let f=1;f<9;f++)for(let m of[-1,1])o(a+(p-a)*f/9,l+(g-l)*f/9,c+m*.85,h*.42*(1.1-f/9),u+1)};o(6,s/2,0,s-24,0)}else if(i==="tuft")for(let r=0;r<34;r++){let o=e()*6.28,a=Math.sqrt(e())*s*.3,l=s/2+Math.cos(o)*a,c=s/2+Math.sin(o)*a,h=.62+e()*.55;for(let u=0;u<46;u++){let p=e()*6.28,g=s*(.09+e()*.09);n.strokeStyle=`rgb(${66*h*(.85+e()*.3)|0},${100*h|0},${52*h|0})`,n.lineWidth=2,n.beginPath(),n.moveTo(l,c),n.lineTo(l+Math.cos(p)*g,c+Math.sin(p)*g),n.stroke()}}else if(t==="zima"){let r=(o,a,l,c,h)=>{let u=o+Math.cos(l)*c,p=a+Math.sin(l)*c,g=.8+e()*.4;if(n.strokeStyle=`rgb(${122*g|0},${108*g|0},${94*g|0})`,n.lineWidth=h,n.beginPath(),n.moveTo(o,a),n.lineTo(u,p),n.stroke(),c>16)for(let f=0;f<3;f++){let m=.35+e()*.65;r(o+(u-o)*m,a+(p-a)*m,l+(e()-.5)*1.9,c*(.45+e()*.25),Math.max(1.8,h*.66))}};for(let o=0;o<5;o++)r(s/2,s/2,o/5*6.28+e()*.5,s*(.27+e()*.1),4)}else{let r=t==="jesen"?[[196,120,34],[176,86,28],[206,158,50],[140,110,42]]:t==="jar"?[[108,150,52],[122,164,62]]:[[88,122,46]];for(let o=0;o<(t==="jesen"?170:230);o++){let a=e()*6.28,l=Math.sqrt(e())*s*.43,c=s/2+Math.cos(a)*l,h=s/2+Math.sin(a)*l,u=.65+e()*.6,p=8+e()*8;n.save(),n.translate(c,h),n.rotate(e()*6.28);let g=r[e()*r.length|0];n.fillStyle=`rgb(${g[0]*u|0},${g[1]*u|0},${g[2]*u|0})`,n.beginPath(),n.ellipse(0,0,p,p*.55,0,0,6.3),n.fill(),n.strokeStyle="rgba(210,230,150,.25)",n.beginPath(),n.moveTo(-p,0),n.lineTo(p,0),n.stroke(),n.restore()}}})}var er=class{constructor(){this.p=[],this.n=[],this.uv=[],this.c=[],this.i=[]}quad(t,e,n,s,r){let o=this.p.length/3;for(let[a,l]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let c=t.clone().addScaledVector(e,a).addScaledVector(n,l);this.p.push(c.x,c.y,c.z);let h=typeof s=="function"?s(c):s;this.n.push(h.x,h.y,h.z),this.uv.push(a/2+.5,l/2+.5),this.c.push(r[0],r[1],r[2])}this.i.push(o,o+1,o+2,o,o+2,o+3)}geo(){let t=new se;return t.setAttribute("position",new Et(this.p,3)),t.setAttribute("normal",new Et(this.n,3)),t.setAttribute("uv",new Et(this.uv,2)),t.setAttribute("color",new Et(this.c,3)),t.setIndex(this.i),t}},fe=(i,t,e)=>new X(i,t,e);function Vr(i,t={}){let e=Je(i),n=t.H||15,s=new er;for(let r=1.2;r<n-.2;r+=(.42+(n-r)*.018)*(t.st||1)){let o=1-r/n,a=.35+(t.w||3.3)*Math.pow(o,t.e||.85),l=Math.max(4,Math.round(5+o*5)),c=e()*6.28;for(let h=0;h<l;h++){let u=c+(h+e()*.5)/l*6.28,p=a*(.8+e()*.35),g=-.28-o*.22+e()*.12,f=fe(Math.cos(u)*Math.cos(g),Math.sin(g),Math.sin(u)*Math.cos(g)),m=fe(-Math.sin(u),(e()-.5)*.5,Math.cos(u)).normalize(),x=.75+e()*.3,d=fe(Math.cos(u)*.75,.75,Math.sin(u)*.75).normalize(),v=.8+.5*(1-o)*e();s.quad(f.clone().multiplyScalar(p/2).add(fe(0,r,0)),f.multiplyScalar(p/2),m.multiplyScalar(p*.36*x),d,[v,v,v])}}return s.quad(fe(0,n-.5,0),fe(0,.8,0),fe(.3,0,0),fe(0,1,0),[1,1,1]),s.quad(fe(0,n-.5,0),fe(0,.8,0),fe(0,0,.3),fe(0,1,0),[1,1,1]),{leaf:s.geo(),trunk:new Un(.03,.24,n,7).translate(0,n/2,0),tex:t.tex||"needle",H:n,W:8,bark:t.bark}}function Ei(i,t,e,n={}){let s=Je(i),r=new er,o=[],a=(n.t||[1,1,1]).map(g=>g*1.3),[l,c]=n.y||[.42,.36];for(let g=0;g<(n.n||9);g++){let f=s()*6.28,m=g?e*.27*(.5+s()*.7):0;o.push([fe(Math.cos(f)*m,t*(l+s()*c),Math.sin(f)*m),e*(.2+s()*.1)*(n.b||1)])}let h=fe(0,t*.56,0),u=n;if(n.vis)for(let g=0;g<90;g++){let f=s()*6.28,m=e*(.28+s()*.2),x=fe(Math.cos(f)*m,t*(.2+s()*.4),Math.sin(f)*m),d=.7+s()*.35;r.quad(x,fe(-Math.sin(f)*.45,0,Math.cos(f)*.45),fe(Math.cos(f)*.12,1.25,Math.sin(f)*.12),fe(Math.cos(f),.5,Math.sin(f)).normalize(),[d*a[0],d*a[1],d*a[2]])}for(let[g,f]of o)for(let m=0;m<(u.f||44);m++){let x=fe(s()-.5,s()-.42,s()-.5).normalize(),d=g.clone().addScaledVector(x,f*(.72+s()*.35)),v=.62+s()*.5,y=fe(s()-.5,s()-.5,s()-.5).cross(x).normalize(),_=x.clone().cross(y).normalize().addScaledVector(x,(s()-.5)*.9).normalize(),w=.62+.55*Math.min(1,d.distanceTo(h)/(e*.46));r.quad(d,y.multiplyScalar(v),_.multiplyScalar(v),d.clone().sub(h).normalize().lerp(x,.4).add(fe(0,.25,0)).normalize(),[w*(.92+s()*.16)*a[0],w*a[1],w*.9*a[2]])}let p=u.k||1;return{leaf:r.geo(),trunk:new Un(.13*p,.3*p,t*.6,7).translate(0,t*.3,0),tex:"leaf",H:t*1.02,W:e*1.15,bark:u.bark}}function J1(i){let t=Je(i),e=16,n=new er,s=[],r=new ge,o=a=>fe(Math.sin(a*.35)*.12,a,Math.cos(a*.29)*.1-.1);for(let a=0;a<9;a++){let l=o(e*a*.1),c=o(e*(a+1)*.1),h=c.clone().sub(l),u=h.length();r.geo(new Un(.25-(a+1)*.019,.25-a*.019,u,8,1,!0),16777215,new te().compose(l.add(c).multiplyScalar(.5),new Fe().setFromUnitVectors(fe(0,1,0),h.normalize()),fe(1,1,1)))}for(let a=0;a<11;a++){let l=a/10,c=a*2.4+t()*.7,h=e*(.55+l*.37),u=a===10?0:2.15*Math.sqrt(1-l*.72)*(.75+t()*.3),p=fe(Math.cos(c)*u,h+.5,Math.sin(c)*u),g=1.45-l*.35+t()*.2;s.push([p,g]);let f=o(h-.55);u&&r.rod([f.x,f.y,f.z],[p.x*.85,p.y-.2,p.z*.85],.05,16777215,5)}for(let[a,l]of s)for(let c=0;c<40;c++){let h=t()*6.28,u=t()*1.35-.35,p=Math.sqrt(Math.max(0,1-Math.min(1,u)**2)),g=fe(Math.cos(h)*p,Math.min(1,u),Math.sin(h)*p),f=a.clone().add(fe(g.x*l,g.y*l*.52,g.z*l).multiplyScalar(.62+t()*.4)),m=.4+t()*.2,x=fe(t()-.5,t()-.5,t()-.5).cross(g).normalize(),d=g.clone().cross(x).normalize().addScaledVector(g,(t()-.5)*1.1).normalize(),v=.6+.42*(g.y*.5+.5)+t()*.12;n.quad(f,x.multiplyScalar(m),d.multiplyScalar(m),g.clone().add(fe(0,.55,0)).normalize(),[v*.98,v,v*1.02])}return{leaf:n.geo(),trunk:r.build(),tex:"tuft",H:e*1.01,W:7.4,bark:9066040}}var K1=i=>{let t=Ei(i,11.5,5.4);return t.trunk=new Un(.07,.17,8.4,7).translate(0,4.2,0),t.bark=13223611,t};function Q1(i){let t=Je(i),e=new er;for(let n=0;n<150;n++){let s=t()*6.28,r=Math.sqrt(t())*2.4,o=.25+(1-(r/2.6)**2)*1.5*(.5+t()*.5),a=fe(Math.cos(s)*r*.4,1,Math.sin(s)*r*.4).normalize(),l=fe(t()-.5,t()-.5,t()-.5).cross(a).normalize(),c=a.clone().cross(l).addScaledVector(a,.6+t()*.5).normalize(),h=.55+o*.28+t()*.12;e.quad(fe(Math.cos(s)*r,o,Math.sin(s)*r),l.multiplyScalar(.5),c.multiplyScalar(.5),a,[h*.95,h,h*.9])}return{leaf:e.geo(),trunk:new Un(.05,.1,.8,5).translate(0,.4,0),tex:"tuft",H:2.3,W:5.6}}var Af=[2,3,4,6,8,9,10,11,15].map(i=>"dr=="+i+".0").join("||"),If="float prel(vec2 p){ return fract(52.9829189*fract(dot(floor(p),vec2(0.06711056,0.00583715)))); }",tv="smoothstep(uNr-46.0,uNr-8.0,distance(";function Rf(i,t,e){let n=i.onBeforeCompile,s=i.customProgramCacheKey;return i.customProgramCacheKey=()=>"prel-"+e+(e==="kmen"?"":s.call(i)),i.onBeforeCompile=(r,o)=>{n&&n.call(i,r,o),Object.assign(r.uniforms,t),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
uniform float uNr; uniform vec3 uAt; varying float vFd;`).replace("#include <project_vertex>",`#include <project_vertex>
vFd=0.0;
#ifdef USE_INSTANCING
vFd=${tv}(modelMatrix*vec4(instanceMatrix[3].xyz,1.0)).xz,uAt.xz));
#endif`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying float vFd; `+If).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(vFd>0.0&&prel(gl_FragCoord.xy)<vFd) discard;`)},i}var pa=class{constructor(t,e){this.scene=e,this.nearR=110,this.CAP=1500,this.last=null,this.u={uNr:{value:110},uAt:{value:new X(1e9,0,0)},uHole:{value:0}};let n={needle:tr("needle"),leaf:tr("leaf"),tuft:tr("tuft"),mak:tr("mak")},s=r=>Rf(new Re({color:r||5062451}),this.u,"kmen");this.types=[Vr(1),Vr(2),Ei(5,11,8.5),Ei(8,8,7),Ei(9,2.2,2.8),J1(3),K1(12),Vr(21),Ei(31,21,4.6,{n:15,y:[.12,.78],b:1.25,f:26,t:[.95,1.02,.95]}),Ei(33,16,13,{n:13,b:.95,f:46,t:[.86,.92,.85],k:1.7}),Ei(35,9.5,9,{n:8,y:[.5,.3],f:34,vis:1,t:[1.12,1.12,1.1],k:1.5}),Ei(37,12.5,7.6,{n:8,y:[.5,.36],b:.85,f:30,t:[1.18,1.12,.85],bark:6181186}),Vr(39,{H:16,st:1.5,w:2.9,e:.7,tex:"mak",bark:7033152}),Q1(41),Vr(43,{H:18,w:2.7,e:.55,bark:7828330}),Ei(45,4.6,4.8,{n:6,y:[.5,.26],f:30,t:[1.05,1.08,.95],k:.6})].map(r=>{let o=new Re({map:n[r.tex],alphaTest:.42,side:Ne,vertexColors:!0});o.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <normal_fragment_begin>",ee.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))},jn(o,"list"+(r.tex==="leaf"?1:2),r.tex==="leaf"||r.tex==="mak"?.55:.8,Ke),Rf(o,this.u,"list");let a=(l,c)=>{let h=new wn(l,c,this.CAP);return h.count=0,h.frustumCulled=!1,h.castShadow=h.receiveShadow=!0,e.add(h),h};return{...r,map:n[r.tex],leafM:a(r.leaf,o),trunkM:a(r.trunk,s(r.bark))}}),this.renderer=t,this.atlas(t)}rok(t){if(this.obd===t)return;this.obd=t;let e={leaf:tr("leaf",t),mak:tr("mak",t)};for(let n of this.types)e[n.tex]&&(n.map=e[n.tex],n.leafM.material.map=n.map);this.kresliAtlas(),this.last=null}atlas(t){let s=this.types.length,r=new qn(192*s,512,{type:hs,generateMipmaps:!0,minFilter:pi,samples:4}),o=new zt;this.kresliAtlas=()=>{let g=t.getClearAlpha();t.getClearColor(o),t.setRenderTarget(r),t.setClearColor(2898968,0),t.clear(),this.types.forEach((f,m)=>{let x=new Bi,d=new Gs(-f.W/2,f.W/2,f.H,0,.1,60);d.position.set(0,0,30),x.add(new Gt(f.leaf,new Le({map:f.map,alphaTest:.35,side:Ne,vertexColors:!0})),new Gt(f.trunk,new Le({color:f.bark||5062451}))),r.viewport.set(m*192+6,0,180,512),r.scissor.set(m*192,0,192,512),r.scissorTest=!0,t.setRenderTarget(r),t.render(x,d)}),r.scissorTest=!1,t.setRenderTarget(null),t.setClearColor(o,g)},this.kresliAtlas();let a=[],l=[],c=[],h=[];for(let[g,f]of[[1,0],[0,1]]){let m=a.length/3;for(let[x,d]of[[-1,0],[1,0],[1,1],[-1,1]]){a.push(g*x/2,d,f*x/2);let v=fe(g*x*.6,.35+d*.6,f*x*.6).normalize();l.push(v.x,v.y,v.z),c.push(x/2+.5,d)}h.push(m,m+1,m+2,m,m+2,m+3)}this.quad={p:new Et(a,3),n:new Et(l,3),uv:new Et(c,2),ix:h};let u=this.impM=new Re({map:r.texture,alphaTest:.3,side:Ne}),p=this.types.map(g=>`vec2(${g.W.toFixed(2)},${g.H.toFixed(2)})`).join(",");u.onBeforeCompile=g=>{Object.assign(g.uniforms,this.u,Qs),g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
${Ke}${Si}
attribute vec4 ia; attribute vec3 ib; uniform float uNr; uniform vec3 uAt; varying float vT; varying float vSk; varying float vFd; varying float vLi; const vec2 WH[${s}]=vec2[${s}](${p});`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=vec2((ib.x+0.03125+uv.x*0.9375)/${s}.0,uv.y); vT=ib.z;`).replace("#include <beginnormal_vertex>","float cr=cos(ib.y),sr=sin(ib.y); vec3 objectNormal=vec3(normal.x*cr-normal.z*sr,normal.y,normal.x*sr+normal.z*cr);").replace("#include <begin_vertex>","vec2 wh=WH[int(ib.x+0.5)]*ia.w; vec3 transformed=vec3(position.x*wh.x,position.y*wh.y,position.z*wh.x); transformed.xz=vec2(transformed.x*cr-transformed.z*sr,transformed.x*sr+transformed.z*cr); vec3 wb=(modelMatrix*vec4(ia.xyz,1.0)).xyz; float nd=distance(wb.xz,uAt.xz); if(nd<uNr-46.0) transformed*=0.0; vFd=uNr>50.0?smoothstep(uNr-46.0,uNr-8.0,nd):1.0; transformed+=ia.xyz; { float dr=floor(ib.x+0.5); vLi=("+Af+")?1.0:0.0; vSk=sneh(wb,1.0)*(("+Af+")?0.34:0.52)*(0.45+0.55*position.y); }"),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying float vT; varying float vSk; varying float vFd; varying float vLi; `+If).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(vFd<1.0&&prel(gl_FragCoord.xy)>=vFd) discard;`).replace("#include <map_fragment>",`#include <map_fragment>
float lm=dot(diffuseColor.rgb,vec3(0.33)); diffuseColor.rgb*=vT*mix(0.92,0.6,vLi); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.76,0.81,0.88),vSk*(0.55+0.45*smoothstep(0.02,0.12,lm)));`).replace("#include <normal_fragment_begin>",ee.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))}}between(t,e,n){let s=new Set,r=200,o=n[0]-t.x,a=n[1]-t.y,l=n[2]-t.z,c=o*o+l*l||1e-9,h=7;for(let u=Math.floor((Math.min(t.x,n[0])-h)/r);u<=Math.floor((Math.max(t.x,n[0])+h)/r);u++)for(let p=Math.floor((Math.min(t.z,n[2])-h)/r);p<=Math.floor((Math.max(t.z,n[2])+h)/r);p++){let g=e.ch.get(u+","+p);if(!(!g||!g.trees))for(let f of g.trees){let m=this.types[f[3]],x=m.W*f[4]*.5+1,d=((f[0]-t.x)*o+(f[2]-t.z)*l)/c;d=d<0?0:d>1?1:d,Math.hypot(t.x+o*d-f[0],t.z+l*d-f[2])<x&&t.y+a*d<f[1]+m.H*f[4]+.5&&s.add(f)}}return s}impostors(t,e,n,s){let r=new Float32Array(t.length*4),o=new Float32Array(t.length*3),a=new Dn,l=1e9,c=-1e9;t.forEach((u,p)=>{r.set([u[0]-e,u[1],u[2]-n,u[4]],p*4),o.set([u[3],u[5],u[6]],p*3),l=Math.min(l,u[1]),c=Math.max(c,u[1]+20)});let h=new _i;return h.setAttribute("position",this.quad.p),h.setAttribute("normal",this.quad.n),h.setAttribute("uv",this.quad.uv),h.setIndex(this.quad.ix),h.setAttribute("ia",new mn(r,4)),h.setAttribute("ib",new mn(o,3)),h.instanceCount=t.length,a.center.set(100,(l+c)/2,100),a.radius=150+(c-l)/2,h.boundingSphere=a,s&&(a.radius=9e3,a.center.set(0,0,0),this.farM||(this.farM=this.impM.clone(),this.farM.onBeforeCompile=u=>{this.impM.onBeforeCompile(u),u.uniforms.uNr=this.u.uHole},this.farM.customProgramCacheKey=()=>"far")),new Gt(h,s?this.farM:this.impM)}update(t,e,n){let s=n?this.between(t,e,n):null,r=s?s.size+":"+[...s].reduce((d,v)=>d+v[0]*7+v[2],0).toFixed(1):"";if(this.u.uAt.value.set(t.x,0,t.z),this.u.uNr.value=this.nearR,this.last&&this.last.key===r&&Math.hypot(t.x-this.last.x,t.z-this.last.z)<8)return;this.last={x:t.x,z:t.z,key:r};let o=this.nearR,a=200,l=new te,c=new Fe,h=fe(0,1,0),u=fe(0,0,0),p=fe(1,1,1),g=new zt,f=this.types.map(()=>0),m=Math.floor(t.x/a)*a,x=Math.floor(t.z/a)*a;for(let d=Math.floor((t.x-o)/a);d<=Math.floor((t.x+o)/a);d++)for(let v=Math.floor((t.z-o)/a);v<=Math.floor((t.z+o)/a);v++){let y=e.ch.get(d+","+v);if(!(!y||!y.trees))for(let _ of y.trees){if(s&&s.has(_)||Math.hypot(_[0]-t.x,_[2]-t.z)>=o||f[_[3]]>=this.CAP)continue;let w=this.types[_[3]],M=f[_[3]]++;c.setFromAxisAngle(h,_[5]),u.set(_[0]-m,_[1],_[2]-x),p.setScalar(_[4]),l.compose(u,c,p),g.setScalar(_[6]),w.leafM.setMatrixAt(M,l),w.leafM.setColorAt(M,g),w.trunkM.setMatrixAt(M,l)}}this.types.forEach((d,v)=>{for(let y of[d.leafM,d.trunkM])y.count=f[v],y.visible=f[v]>0,y.position.set(m,0,x),y.instanceMatrix.needsUpdate=!0,y.instanceColor&&(y.instanceColor.needsUpdate=!0)}),this.u.uAt.value.set(t.x,0,t.z),this.u.uNr.value=o}};var ch="0123456789/-,.abcdefABCDEFGHIJKL",qi=8,oh=null;function Lf(){if(oh)return oh;let i=document.createElement("canvas"),t=64,e=96;i.width=t*qi,i.height=e*4;let n=i.getContext("2d");n.fillStyle="#fff",n.textAlign="center",n.textBaseline="middle",n.font="700 88px Arial, sans-serif",[...ch].forEach((r,o)=>n.fillText(r,(o%qi+.5)*t,(Math.floor(o/qi)+.55)*e,t-6));let s=new Oe(i);return s.anisotropy=8,oh=new Re({alphaMap:s,alphaTest:.4,vertexColors:!0})}var ma=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[]}text(t,e,n,s,r,o=9){t=[...String(t)].filter(u=>ch.includes(u));let a=s*.6;a*t.length>o&&(s*=o/(a*t.length),a=o/t.length);let l=-n[1],c=n[0],h=new zt(r);t.forEach((u,p)=>{let g=ch.indexOf(u),f=(p-t.length/2)*a,m=f+a,x=g%qi/qi,d=1-Math.floor(g/qi)/4,v=[[f,-s/2,x,d-.25],[m,-s/2,x+1/qi,d-.25],[m,s/2,x+1/qi,d],[f,s/2,x,d]];for(let y of[0,1,2,0,2,3]){let[_,w,M,E]=v[y];this.p.push(e[0]+n[0]*_,e[1]+w,e[2]+n[1]*_),this.n.push(l,0,c),this.c.push(h.r,h.g,h.b),this.u.push(M,E)}})}get empty(){return!this.p.length}build(){let t=new se;for(let[e,n,s]of[["position",this.p,3],["normal",this.n,3],["color",this.c,3],["uv",this.u,2]])t.setAttribute(e,new Et(n,s));return t}},nr=15856108,wi=1447962,ah=9278102,ev=12854813,nv=15909376;function iv(i,t,e,n,s,r=2.45){for(let o of[1,-1]){let a=t-s*r*o,l=e+n*r*o;if(i.net.near(a,l,5)<r-.2)continue;let c=i.blocked(a,l,4);if(!(c&&c(a,l,.2)))return[a,l]}return null}function Df(i,t,e,n,s,r){let o=e.t==="km",a=iv(n,e.x,e.z,e.fx,e.fz,e.t==="s"?2.75:2.45);if(!a||n.obj&&n.obj("znacka",a[0],a[1],e.y-.6,.6,3.2,{zt:e.t,v:e.v}))return;let l=a[0]-s,c=a[1]-r,h=e.y,u=[-e.fz,e.fx],p=Math.atan2(-e.fx,-e.fz),g=(d,v,y)=>[l+u[0]*d-e.fx*(y+.05),h+v,c+u[1]*d-e.fz*(y+.05)],f=(d,v=.035,y=ah)=>i.rod([l,h+xn-.2,c],[l,h+d,c],v,y,6),m=(d,v,y,_)=>o?i.box(l,h+d,c,v,y,.075,_,p):i.box(...g(0,d,0),v,y,.03,_,p),x=(d,v,y,_,w)=>t.text(d,g(0,v,.025),u,y,_,w);if(o){let d=Math.floor(e.v/1e3),v=Math.round(e.v%1e3/100),y=v===0;f(y?1:.75);let _=y?1.15:.9,w=Math.max(.3,String(d).length*.15+.08);m(_,w,.52,nr);for(let M of[1,-1]){let E=.042*M,T=[u[0]*M,u[1]*M],S=[l-e.fx*E,0,c-e.fz*E];t.text(d,[S[0],h+_+.12,S[2]],T,.24,wi,w-.05),t.text(v,[S[0],h+_-.13,S[2]],T,.2,wi)}return}if(e.t==="v"){f(2.35),m(2.1,.5,.62,wi),i.box(...g(0,2.1,.006),.44,.56,.03,nr,p),x(e.v,2.1,.36,wi,.4);return}if(e.t==="w"){f(1.95);let d=(v,y,_)=>i.tri(g(-v,2.1+v*.62,y),g(0,2.1-v*1,y),g(v,2.1+v*.62,y),_);d(.52,.03,wi),d(.44,.036,nv),i.tri(g(.52,2.42,0),g(0,1.58,0),g(-.52,2.42,0),ah),t.text(e.v,g(0,2.17,.045),u,.26,wi,.46);return}if(e.t==="k"){for(let d=0;d<6;d++)i.rod([l,h+xn+d*.42,c],[l,h+xn+(d+1)*.42,c],.075,d%2?nr:ev,8);return}if(e.t==="z"){f(1.75),m(1.75,1.5,.46,wi),i.box(...g(0,1.75,.006),1.44,.4,.03,nr,p);for(let d of[-.42,0,.42]){let v=(y,_)=>g(d+y,1.75+_,.026);i.quad(v(-.17,-.2),v(-.03,-.2),v(.17,.2),v(.03,.2),wi)}return}if(e.t==="s"){f(1.5,.05,nr);let d=Math.max(-.5,Math.min(.5,e.v/24));for(let v of[1,-1]){let y=d*v,_=.62,w=Math.cos(y)*_,M=Math.sin(y)*_,E=.055*v,T=(S,b)=>[l+u[0]*S*v-e.fx*E,h+1.35+b,c+u[1]*S*v-e.fz*E];i.quad(T(0,-.13),T(w,M-.13),T(w,M+.13),T(0,.13),nr),i.quad(T(0,.13),T(w,M+.13),T(w,M-.13),T(0,-.13),ah),t.text(Math.abs(e.v),[l+u[0]*.3*v-e.fx*(E+.012*v),h+1.35+M*.48,c+u[1]*.3*v-e.fz*(E+.012*v)],[u[0]*v,u[1]*v],.19,wi)}}}function zf(i,t,e,n,s){let r=e.rows.length,{mx:o,mz:a,Y:l,W:c,a:h}=s,u=[-h[1],h[0]],p=Math.atan2(-h[1],h[0]),g=(f,m,x)=>[o+h[0]*f+u[0]*m,l+x,a+h[1]*f+u[1]*m];if(e.n&&n%6===2){let m=Math.max(.5,e.n.length*.26+.16);i.box(...g(0,0,3),m,.52,.07,1196175,p);for(let x of[1,-1])t.text(e.n,g(0,.045*x,3),[-h[0]*x,-h[1]*x],.36,16777215,m-.1)}if(e.k===1&&n===Math.floor(r/2)&&c>1.9&&s.je("pristresok",2.1,2.8)){let m=Math.min(1.5,c-1),x=s.vol*(c/2-m/2-.12);for(let d of[-1.9,1.9])for(let v of[-m/2,m/2])i.rod(g(x+v,d,0),g(x+v,d,2.35),.04,5991024);i.box(...g(x,0,2.42),m+.35,.08,4.2,4082256,p).box(...g(x+(s.vol||1)*m/2,0,1.25),.03,1.8,3.8,10466491,p).box(...g(x+(s.vol||1)*(m/2-.3),0,.45),.4,.05,3,9067052,p);for(let d of[-1.9,1.9])i.box(...g(x,d,1.25),m,1.8,.03,10466491,p)}if(e.k===2&&n>r*.25&&n<r*.75&&c>2&&s.je("strecha",s.L/2,4.2)){let f=c-.5;i.box(...g(0,0,3.75),f,.12,s.L+.05,7173240,p).box(...g(0,0,3.62),.24,.16,s.L+.05,5002072,p);for(let m of[-1,1])i.box(...g(m*f/2,0,3.7),.05,.3,s.L+.05,5002072,p);n%2&&i.rod(g(0,0,0),g(0,0,3.7),.1,5002072,8)}}var hh=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Oe(n);return s.wrapS=s.wrapT=Xn,s.colorSpace=Me,s.anisotropy=8,s},sv=()=>hh(256,256,(i,t)=>{let e=Je(17);i.fillStyle="#e6e2da",i.fillRect(0,0,t,t);for(let n=0;n<5200;n++){let s=176+e()*79|0;i.fillStyle=`rgba(${s},${s-6},${s-16},.75)`;let r=e()*t,o=e()*t,a=1.2+e()*2.6;i.fillRect(r,o,a,a),i.fillStyle="rgba(60,50,40,.22)",i.fillRect(r,o+a,a,1)}}),rv=()=>hh(256,256,(i,t)=>{let e=Je(23);i.fillStyle="#9c8f83",i.fillRect(0,0,t,t);for(let n=0;n<8;n++)for(let s=-1;s<4;s++){let r=.8+e()*.35;i.fillStyle=`rgb(${172*r|0},${84*r|0},${56*r|0})`,i.fillRect(s*64+(n%2?32:0)+2,n*32+2,60,28)}}),ir=null,Uf=()=>{if(ir)return ir;let i=(t,e)=>new gn({map:t,vertexColors:!0,roughness:e});return ir={omietka:i(sv(),.95),tehla:i(rv(),.9)},jn(ir.omietka,"st-omietka",.92,Ke),jn(ir.tehla,"st-tehla",.92,Ke),ir},Gr=class extends ge{constructor(t){super(),this.m=t,this.u=[]}kvader(t,e,n,s,r,o,a=16777215){let l=e-t,c=s-n,h=o-r,u=new pn(l,c,h),p=u.attributes.uv,g=[[h,c,r,n],[h,c,r,n],[l,h,t,r],[l,h,t,r],[l,c,t,n],[l,c,t,n]];for(let m=0;m<24;m++){let x=g[m>>2];p.setXY(m,(p.getX(m)*x[0]+x[2])/this.m,(p.getY(m)*x[1]+x[3])/this.m)}let f=u.toNonIndexed();return this.u.push(...f.attributes.uv.array),this.geo(f,a,new te().setPosition((t+e)/2,(n+s)/2,(r+o)/2))}build(){let t=super.build();return t.setAttribute("uv",new Et(this.u,2)),t}},lh=new Map;function Nf(i,t,e,n,s,r,o,a){lh.has(a)||lh.set(a,new gn({map:hh(e,Math.round(e*t/i),a),transparent:!0,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2}));let l=new Gt(new an(i,t),lh.get(a));return l.position.set(s,r,o),l.rotation.y=n,l.receiveShadow=!0,l}var oe=.34,cn=oe+3.3,uh=14600364,ga=13350813,xa=10328204,sr=9383723,va=4869195,kf=11840408,Ff=6249818;function ov(i,t,e){let n=(()=>{let s=7;return()=>(s=s*16807%2147483647)/2147483647})();i.lineJoin="round",i.textAlign="center",i.textBaseline="middle";for(let s=0;s<26;s++){i.fillStyle=["#6b2d78","#8fb53a","#6b2d78","#c04a97"][s%4];let r=t*(.08+.84*s/25),o=e*(.24+Math.sin(s*.9)*.05);i.beginPath(),i.arc(r,o,e*(.05+n()*.06),0,7),i.fill()}[..."VLAKY"].forEach((s,r)=>{i.save(),i.translate(t*(.14+r*.18),e*(.56+(r%2?.03:-.03))),i.rotate((n()-.5)*.22),i.font=`900 ${e*.62}px Arial Black, Arial, sans-serif`;for(let[a,l]of[["#5e2769",.17],["#17191c",.1]])i.strokeStyle=a,i.lineWidth=e*l,i.strokeText(s,0,0);let o=i.createLinearGradient(0,-e*.3,0,e*.3);o.addColorStop(0,"#a9dcf2"),o.addColorStop(1,"#3f86bd"),i.fillStyle=o,i.fillText(s,0,0),i.strokeStyle="rgba(255,255,255,.75)",i.lineWidth=e*.012,i.strokeText(s,-e*.012,-e*.012),i.restore()})}function av(i,t){let e=new Ie,n=new ge,s=new Gr(1.1),r=new Gr(.62),o=[],a=.42,l=(f,m,x,d,v=cn,y=uh)=>{r.kvader(f-.03,m+.03,-.7,oe+a,x-.03,d+.03),s.kvader(f,m,oe+a,v,x,d,y)};l(0,4.7,-.35,4.6),l(-17.6,0,-1.7,4.6),l(-22.6,-17.6,-3.4,4.6),l(-37.2,-22.6,-1.8,4.6),l(-40.2,-27.4,3.3,9.5,cn-.45,ga),n.box(-6.35,oe-.55,-3.05,22.5,1.1,2.72,5983559).box(2.4,oe-.55,-1.02,4.99,1.1,1.4,5983559),n.box(-14,oe-.62,-4.9,53,1.16,1,Ff).box(-30,oe-.62,-3.1,14.8,1.16,2.7,Ff);let c=(f,m,x=.52)=>{r.kvader(f-x/2-.05,f+x/2+.05,oe-.1,oe+.46,m-x/2-.05,m+x/2+.05),s.kvader(f-x/2,f+x/2,oe+.46,oe+2.66,m-x/2,m+x/2,uh)};for(let f of[4.42,-1.7,-7.8,-13.9])c(f,-4.1);c(4.42,-1.55),s.kvader(-17.6,4.7,oe+2.66,cn,-4.36,-3.84,ga),s.kvader(4.16,4.7,oe+2.66,cn,-3.84,-.35,uh);for(let f of[-1.7,-7.8,-13.9])s.kvader(f-.2,f+.2,oe+2.8,cn,-3.84,-1.7,ga);r.kvader(-.42,.05,oe,oe+1.75,-1.76,-1.3),n.box(-6.5,cn-.03,-2.2,22.2,.05,4.2,9078397);let h=(f,m,x,d,v=cn)=>{let y=(f+m)/2,_=(x+d)/2,w=m-f,M=d-x;n.box(y,v+.08,_,w-.1,.16,M-.1,xa).box(y,v+.2,_,w,.13,M,sr).box(y,v+.33,_,w+.1,.14,M+.1,10237490).box(y,v+.42,_,w-.1,.06,M-.1,va)};h(-18,5.45,-4.95,5.35),h(-23.4,-17,-4.952,5.352),h(-37.9,-22.8,-2.5,5.348),h(-40.9,-26.7,2.7,10.15,cn-.45);let u=cn+.62;for(let f=-37;f<5;f+=3)n.rod([f,cn+.4,.4],[f,u,.4],.012,va,4),f<3&&n.rod([f,u,.4],[f+3,u,.4],.008,va,4);for(let[f,m]of[[-12,2.4],[-25,1.6]])s.kvader(f-.35,f+.35,cn+.4,cn+1.35,m-.3,m+.3,ga),n.box(f,cn+1.4,m,.86,.1,.76,xa);n.box(4.71,oe+.45+1.03,.68,.05,2.06,1.12,kf).box(5,oe+2.72,.6,.86,.12,1.95,xa).box(5.02,oe+2.81,.6,.92,.05,2.02,sr);{let f=oe+2.84,m=oe+3.06,x=[4.72,m,-.35],d=[4.72,m,1.5],v=[5.44,f,1.6],y=[5.44,f,-.4];n.quad(x,d,v,y,sr),n.tri(d,[4.72,f,1.6],v,sr),n.tri(x,y,[4.72,f,-.4],sr)}for(let f=0;f<3;f++)n.box(4.72+(1.05-f*.32)/2,oe+.075+f*.15,.68,1.05-f*.32,.15,1.42-f*.05,f%2?9143930:xa);for(let f of[-.08,1.44]){let m=(x,d)=>[4.76+x*1,oe+.45*(1-x)+d,f];n.rod(m(0,1),m(1,.92),.02,10504255).rod(m(0,.12),m(1,.1),.015,10504255);for(let x=0;x<=8;x++)n.rod(m(x/8,0),m(x/8,1-x*.01),x%8?.009:.02,10504255,4)}e.add(Nf(2.75,1.45,1024,Math.PI/2,4.712,oe+1.15,3.02,ov));for(let[f,m]of[[4.62,-4.42],[-18.2,4.7],[-8.5,4.7]])n.rod([f,oe,m],[f,cn,m],.045,4013888,8);let p=(f,m,x,d=1.2,v=1.15,y=oe+1.95,_=0)=>{n.box(f,y,m+x*.02,d+.14,v+.14,.07,14275782).box(f,y,m+x*.045,d,v,.05,_?kf:2239539).box(f,y-v/2-.1,m+x*.07,d+.24,.05,.16,sr),_||n.box(f,y,m+x*.07,.05,v,.03,14275782).box(f,y+v*.18,m+x*.07,d,.04,.03,14275782)},g=(f,m,x,d=7027244)=>n.box(f,oe+1.04,m+x*.02,1.12,2.12,.08,14275782).box(f,oe+1.02,m+x*.05,.96,2.02,.06,d).box(f+.36,oe+1.02,m+x*.1,.04,.16,.05,12172480);p(-3.4,-1.7,-1),g(-5.9,-1.7,-1),p(-8.6,-1.7,-1,1.2,1.15,oe+1.95,1),p(-11.2,-1.7,-1),g(-15.2,-1.7,-1,5595226),p(-20.1,-3.4,-1,2.6,1.3);for(let f of[-25,-28.4,-31.8,-35.2])p(f,-1.8,-1);for(let f of[-3,-7,-11,-15])p(f,4.6,1);g(-20.4,4.6,1),p(-24.6,4.6,1);for(let f of[-30.5,-34,-37.5])p(f,9.5,1,1,.9,oe+1.85);n.box(-27.37,oe+1.9,6.6,.05,.9,.45,12174536),r.kvader(-2.4,-.42,oe,oe+1.2,-1.77,-1.68);for(let f of[-10,-12.9]){n.box(f,oe+.46,-2.1,1.7,.05,.42,3092787).box(f,oe+.78,-1.86,1.7,.36,.05,3092787);for(let m of[-.7,.7])n.box(f+m,oe+.23,-2.08,.06,.46,.4,2303270)}n.box(2.9,oe+.46,-.78,1.7,.05,.42,3092787).box(2.9,oe+.78,-.5,1.7,.36,.05,3092787);for(let f of[-.7,.7])n.box(2.9+f,oe+.23,-.74,.06,.46,.4,2303270);{let f=new Gt(new an(3.4,.5),t(i,{h:150}));f.position.set(-4.75,cn-.32,-4.375),f.rotation.y=Math.PI,e.add(f)}for(let f of[1.4,-4.7,-10.8])o.push([f,cn-.09,-2.9,1.2,.18]);o.push([5,oe+2.63,.6,.25,.25]);{n.box(-29,.38+1.1,-18.2-.75,6,2.1,.06,3875874).box(-29,.38+2.24,-18.2,6.3,.08,1.8,5909030).box(-29,.38+.45,-18.2-.5,5.4,.06,.38,7162412);for(let v of[-3,3])n.box(-29+v,.38+1.1,-18.2,.06,2.1,1.5,3875874);for(let v of[-3,0,3])n.rod([-29+v,.38,-18.2+.72],[-29+v,.38+2.2,-18.2+.72],.035,va)}return{G:e,b:n,o:s,t:r,svetla:o}}var Of={nazov:"Liptovsk\xE9 Vlachy",p:[194747001,490877774],os:[17.3,-3.5],podlazia:1,zem:.28,casti:[[-17.6,4.7,-4.4,4.6],[-22.6,-17.6,-3.4,4.6],[-37.2,-22.6,-1.8,4.6],[-40.2,-27.4,3.3,9.5]],obrys:[[4.7,-4.4],[4.7,4.6],[-27.4,4.6],[-27.4,9.5],[-40.2,9.5],[-40.2,3.3],[-37.2,3.3],[-37.2,-1.8],[-22.6,-1.8],[-22.6,-3.4],[-17.6,-3.4],[-17.6,-4.4]],plocha:[-42,26,-4.9,11.5],postav:av};var fh={"Liptovsk\xE9 Vlachy":Of};var rr=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>e!=i[r][1]>e&&t<(i[r][0]-i[s][0])*(e-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n},ar=(i,t,e)=>{if(!i.ob)return Math.hypot(i.c[0]-t,i.c[1]-e)-i.r;let[n,s,r,o,a,l,c,h]=i.ob,u=t-n,p=e-s,g=u*r+p*o,f=p*r-u*o;return Math.hypot(Math.max(a-g,0,g-l),Math.max(c-f,0,f-h))},vn=200,cv=new X(0,1,0);function dh(i,t,e){return i.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=(modelMatrix*vec4(position,1.0)).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vQ; float qH(vec3 p){ p=fract(p*0.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float qN(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mix(qH(i),qH(i+vec3(1,0,0)),f.x),mix(qH(i+vec3(0,1,0)),qH(i+vec3(1,1,0)),f.x),f.y),mix(mix(qH(i+vec3(0,0,1)),qH(i+vec3(1,0,1)),f.x),mix(qH(i+vec3(0,1,1)),qH(i+vec3(1,1,1)),f.x),f.y),f.z); }`).replace("#include <color_fragment>",`#include <color_fragment>
vec3 qp=mod(vQ,vec3(2000.0)); diffuseColor.rgb*=${(1-e).toFixed(2)}+${(2*e).toFixed(2)}*(qN(qp*${t.toFixed(1)})*0.55+qN(qp*${(t*5.3).toFixed(1)})*0.45);`)},i}function lv(){let i=Je(5),t=512,e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d");n.fillStyle="#3d3935",n.fillRect(0,0,t,t);for(let r=0;r<5200;r++){let o=i()*t,a=i()*t,l=4+i()*6,c=5+(i()*3|0),h=i()*6.28,u=92+i()*88,p=i()*16,g=[];for(let f=0;f<c;f++){let m=h+f/c*6.28,x=l*(.7+i()*.45);g.push([Math.cos(m)*x,Math.sin(m)*x*.85])}for(let f of[0,-t,t])for(let m of[0,-t,t]){let x=o+f,d=a+m;if(x<-12||x>t+12||d<-12||d>t+12)continue;let v=(y,_,w)=>{n.beginPath(),g.forEach((M,E)=>E?n.lineTo(x+M[0]*w+y,d+M[1]*w+_):n.moveTo(x+M[0]*w+y,d+M[1]*w+_)),n.closePath(),n.fill()};n.fillStyle="rgba(18,16,14,.75)",v(1.6,2,1.08),n.fillStyle=`rgb(${u+p|0},${u+p*.45|0},${u-5|0})`,v(0,0,1),n.fillStyle="rgba(255,250,240,.16)",v(-.8,-1,.6)}}let s=new Oe(e);return s.wrapS=s.wrapT=Xn,s.anisotropy=12,s.colorSpace=Me,s}function or(i,t={}){let e=t.w||1024,n=t.h||192,s=document.createElement("canvas");s.width=e,s.height=n;let r=s.getContext("2d");r.fillStyle=t.bg||"#12408f",r.fillRect(0,0,e,n),t.frame!==!1&&(r.strokeStyle=t.fg||"#fff",r.lineWidth=n*.035,r.strokeRect(n*.06,n*.06,e-n*.12,n-n*.12)),r.fillStyle=t.fg||"#fff",r.textAlign="center",r.textBaseline="middle";let o=n*.56;do r.font=`700 ${o}px Arial, sans-serif`,o-=3;while(r.measureText(i).width>e*.9);r.fillText(i,e/2,n*.53);let a=new Oe(s);return a.colorSpace=Me,a.anisotropy=8,new gn({map:a,roughness:.5})}var ya=class{constructor(t,e){this.scene=t,this.net=e,this.loaded=new Map,this.range=1700,this.lamps=[],this.m={ballast:new Re({map:lv()}),top:new gn({color:12172480,metalness:.95,roughness:.28}),side:dh(new gn({color:5978664,metalness:.2,roughness:.85}),1.5,.25),sleeper:dh(new Re({color:16777215}),2.5,.28),stat:dh(new gn({vertexColors:!0,roughness:.82,metalness:.05}),.9,.13),glow:new Le({vertexColors:!0,fog:!1}),wire:new yi({color:2762790}),mast:new gn({vertexColors:!0,roughness:.6,metalness:.35})},jn(this.m.ballast,"lozko",.62,Ke),jn(this.m.sleeper,"podval",.5,Ke),jn(this.m.stat,"stanica",.92,Ke),this.sleeperG=new pn(2.5,.2,.27),this.sleeperG.translate(0,-.27,0),this.mastG=this.mast(),this.reset()}mast(){let t=new ge,e=9212566,n=7024418;return t.box(.09,3.4,0,.03,8,.24,e).box(-.09,3.4,0,.03,8,.24,e).box(0,3.4,0,.18,8,.03,e).box(0,-.45,0,.7,.5,.7,10131344),t.rod([-.1,6.95,0],[-3.05,6.95,0],.028,e).rod([-.1,5.95,0],[-3.05,6.92,0],.024,e).rod([-1.55,6.42,0],[-2.7,5.78,0],.018,e).rod([-2.7,5.78,0],[-3.1,5.53,0],.014,e),t.rod([-.2,6.95,0],[-.55,6.95,0],.075,n,8).rod([-.2,5.98,0],[-.5,6.08,0],.075,n,8),t.build()}reset(){for(let t of this.loaded.values())this.dispose(t);this.loaded.clear(),this.pieces=new Map,this.platforms=[],this.buildings=[],this.crossings=[],this.lamps=[],this.wait=[],this.navest=new Map,this.predl=new Set,this.plochy=[]}obj(t,e,n,s,r,o,a){let l=this.up?this.up.naj(t,e,n):null;return this.ED&&!l&&this.ED.push({d:t,x:e,z:n,y:s,r,h:o,...a}),!!l}dispose(t){this.scene.remove(t),t.traverse(e=>{e.geometry&&e.geometry!==this.sleeperG&&e.geometry!==this.mastG&&e.geometry!==this.signG&&e.geometry.dispose(),e.isInstancedMesh&&e.dispose()})}put(t,e,n,s){let r=Math.floor(t/vn)+","+Math.floor(e/vn);this.pieces.has(r)||this.pieces.set(r,{runs:[],plats:[],blds:[],sigs:[],stops:[],decks:[],tubes:[],cross:[],zn:[]}),this.pieces.get(r)[n].push(s);let o=this.loaded.get(r);o&&(this.dispose(o),this.loaded.delete(r))}add(t,e){let n=this.net,s=(o,a,l,c)=>this.put(o,a,l,c),r=t.map(o=>{let a=[];for(let u=0;u<o.n;u++){if(u){let p=o.s[u]-o.s[u-1],g=Math.ceil(p/25),f=[];for(let m=1;m<g;m++)f.push(m/g);for(let m of[...o.br,...o.tu])for(let x of m){let d=(x-o.s[u-1])/p;d>.001&&d<.999&&f.push(d)}f.sort((m,x)=>m-x);for(let m of f)a.push([o.x[u-1]+(o.x[u]-o.x[u-1])*m,o.z[u-1]+(o.z[u]-o.z[u-1])*m,o.s[u-1]+p*m])}a.push([o.x[u],o.z[u],o.s[u]])}let l=(u,p)=>u.some(g=>p>=g[0]-.05&&p<=g[1]+.05);a.forEach((u,p)=>{let g=a[Math.max(0,p-1)],f=a[Math.min(a.length-1,p+1)],m=Math.hypot(f[0]-g[0],f[1]-g[1])||1;u.push((f[0]-g[0])/m,(f[1]-g[1])/m,n.y(o.i,u[2]),l(o.tu,u[2])?2:l(o.br,u[2])?1:0)});for(let[u,p]of[[o.br,"decks"],[o.tu,"tubes"]])for(let g of u)for(let f=g[0],m=Math.max(1,Math.ceil((g[1]-g[0])/180)),x=0;x<m;x++){let d=f+(g[1]-f)*x/m,v=f+(g[1]-f)*(x+1)/m,y=n.at(o.i,(d+v)/2);s(y.x,y.z,p,{e:o.i,a:d,b:v,p0:x===0,p1:x===m-1,L:g[1]-g[0]})}let c=null,h=null;for(let u=1;u<a.length;u++){let p=(a[u][0]+a[u-1][0])/2,g=(a[u][1]+a[u-1][1])/2,f=Math.floor(p/vn)+","+Math.floor(g/vn);f!==h&&(h=f,c={e:o.i,pts:[a[u-1]]},s(p,g,"runs",c)),c.pts.push(a[u])}for(let u of[0,1])if(!n.links.has(o.i*2+u)){let p=n.at(o.i,u?o.len:0),g=u?1:-1;s(p.x,p.z,"stops",{y:n.y(o.i,u?o.len:0),x:p.x,z:p.z,fx:p.tx*g,fz:p.tz*g})}return a});for(let o of e.sg){let a=n.edges[o[0]],l=o[1]/1e5*a.len,c=n.at(o[0],l);{let h=this.navest.get(o[0]);h||this.navest.set(o[0],h=[]),h.push({s:l,dir:o[2],kind:o[3],dwarf:o[4],ref:o[5],x:c.x,z:c.z,y:n.y(o[0],l),fx:c.tx*o[2],fz:c.tz*o[2]})}s(c.x,c.z,"sigs",{y:n.y(o[0],l),x:c.x,z:c.z,fx:c.tx*o[2],fz:c.tz*o[2],kind:o[3],dwarf:o[4],ref:o[5]})}for(let o of e.x){let a=n.edges[o[0]],l=o[1]/1e5*a.len,c=n.at(o[0],l),h={e:o[0],s:l,x:c.x,z:c.z,y:n.y(o[0],l),u:[o[2],o[3]],w:o[4],track:o[5],bar:o[6]};this.crossings.push(h),s(c.x,c.z,"cross",h)}for(let[o,a,l,c,h]of e.zn||[]){let u=n.zc(o,a/1e5*n.edges[o].c[n.edges[o].n-1]),p=n.at(o,u);s(p.x,p.z,"zn",{t:c,v:h,x:p.x,z:p.z,y:n.y(o,u),fx:p.tx*l,fz:p.tz*l})}for(let[o,a,l]of e.km||[]){let c=n.edges[o];for(let h=l>0?(100-a%100)%100:a%100;h<c.c[c.n-1];h+=100){let u=Math.round((a+l*h)/100)*100,p=n.zc(o,h),g=n.at(o,p);u>=0&&s(g.x,g.z,"zn",{t:"km",v:u,x:g.x,z:g.z,y:n.y(o,p),fx:g.tx,fz:g.tz})}}for(let o of e.pl)this.wait.push(["p",o]);for(let o of e.b)fh[n.stations[o.s].name]||this.wait.push(["b",o]);return this.predlohy(),this.wait=this.wait.filter(([o,a])=>{let l=n.pts(a.p),c=n.yNear(l[0][0],l[0][1],o==="p"?20:90);if(c===null)return!0;if(o==="p"){let h=[];for(let p=0;p<l.length;p+=2)h.push([...l[p],...l[p+1],n.yNear((l[p][0]+l[p+1][0])/2,(l[p][1]+l[p+1][1])/2,20)??c]);let u={st:a.s,rows:h,n:a.n,k:a.k};this.platforms.push(u);for(let p=1;p<h.length;p++){let g=h[p-1],f=h[p];p%6===2&&this.lamps.push([(g[0]+g[2])/2,(g[1]+g[3])/2,g[4]]),s((g[0]+f[2])/2,(g[1]+f[3])/2,"plats",{p:u,i:p})}}else{let h=l.reduce((p,g)=>[p[0]+g[0]/l.length,p[1]+g[1]/l.length],[0,0]),u={st:a.s,l:a.l,pts:l,c:h,r:Math.max(...l.map(p=>Math.hypot(p[0]-h[0],p[1]-h[1]))),y:n.yNear(h[0],h[1],90)??c};u.nad=this.podBudovou(l),this.buildings.push(u),s(h[0],h[1],"blds",u)}return!1}),r}predlohy(){let t=this.net;for(let e of Object.values(fh)){if(this.predl.has(e))continue;let n=t.stations.findIndex(m=>m.name===e.nazov);if(n<0||!t.stations[n].on.length)continue;let s=t.X(e.p[0]),r=t.Z(e.p[1]),o=t.yNear(s,r,40);if(o===null)continue;this.predl.add(e);let a=Math.hypot(...e.os),l=e.os[0]/a,c=e.os[1]/a,h=(m,x)=>[s+m*l-x*c,r+m*c+x*l],u=e.obrys.map(m=>h(...m)),p=([m,x,d,v])=>h((m+x)/2,(d+v)/2),g=m=>[s,r,l,c,...m];for(let m of e.casti){let[x,d,v,y]=m;this.buildings.push({st:n,l:e.podlazia,pts:[[x,v],[d,v],[d,y],[x,y]].map(_=>h(..._)),c:p(m),r:Math.hypot(d-x,y-v)/2,y:o,ob:g(m)})}this.plochy.push({c:p(e.plocha),r:Math.hypot(e.plocha[1]-e.plocha[0],e.plocha[3]-e.plocha[2])/2,y:o+e.zem,ob:g(e.plocha)});let f=p(e.casti[0]);this.put(f[0],f[1],"blds",{st:n,l:e.podlazia,pts:u,c:f,r:Math.max(...u.map(m=>Math.hypot(m[0]-f[0],m[1]-f[1]))),y:o,m:e,x:s,z:r,ux:l,uz:c})}}predloha(t,e,n,s,r){let o=Uf(),{G:a,b:l,o:c,t:h,svetla:u}=n.m.postav(this.net.stations[n.st].name,or);for(let[p,g]of[[l,this.m.stat],[c,o.omietka],[h,o.tehla]]){let f=new Gt(p.build(),g);f.castShadow=f.receiveShadow=!0,a.add(f)}a.position.set(n.x-s,0,n.z-r),a.rotation.y=Math.atan2(-n.uz,n.ux),e.add(a);for(let[p,g,f,m,x]of u)t.box(n.x-s+p*n.ux-f*n.uz,g,n.z-r+p*n.uz+f*n.ux,m,.05,x,16772548,a.rotation.y)}podBudovou(t,e){let n=t.map(u=>u[0]),s=t.map(u=>u[1]),r=this.net,o=r.cell,a=Math.min(...n),l=Math.max(...n),c=Math.min(...s),h=Math.max(...s);for(let u=Math.floor(a/o);u<=Math.floor(l/o);u++)for(let p=Math.floor(c/o);p<=Math.floor(h/o);p++)for(let[g,,f,m,x,d]of r.grid.get(u+","+p)||[]){let v=Math.ceil(Math.hypot(x-f,d-m)/3)||1;for(let y=0;y<=v;y++)if(rr(t,f+(x-f)*y/v,m+(d-m)*y/v)){let _=r.edges[g];if(_.tu.length){let w=1e9,M=0;for(let E=0;E<_.n;E++){let T=Math.hypot(_.x[E]-f,_.z[E]-m);T<w&&(w=T,M=_.s[E])}if(_.tu.some(E=>M>=E[0]-5&&M<=E[1]+5))continue}if(!e||_.main||!rr(t,_.x[0],_.z[0])&&!rr(t,_.x[_.n-1],_.z[_.n-1]))return!0}}return!1}blocked(t,e,n){let s=this.platforms.filter(o=>o.rows.some(a=>Math.hypot(a[0]-t,a[1]-e)<n+12)),r=this.buildings.filter(o=>Math.hypot(o.c[0]-t,o.c[1]-e)<o.r+n+10);return!s.length&&!r.length?null:(o,a,l=.4)=>{for(let c of r)if(ar(c,o,a)<l)return!0;for(let c of s)for(let h=1;h<c.rows.length;h++){let u=c.rows[h-1],p=c.rows[h],g=(u[0]+u[2])/2,f=(u[1]+u[3])/2,m=(p[0]+p[2])/2,x=(p[1]+p[3])/2,d=m-g,v=x-f,y=d*d+v*v,_=Math.max(0,Math.min(1,((o-g)*d+(a-f)*v)/y));if(Math.hypot(g+d*_-o,f+v*_-a)<Math.hypot(u[0]-u[2],u[1]-u[3])/2+l)return!0}return!1}}sweep(t,e,n,s,r){let o=[],a=[],l=[],c=[];for(let u of t)for(let[p,g,f,m]of e){let x=Math.hypot(f-p,m-g),d=-(m-g)/x,v=(f-p)/x,y=o.length/3;u.pts.forEach((_,w)=>{let M=-_[4],E=_[3];for(let[T,S]of[[p,g],[f,m]])o.push(_[0]-n+M*T,S+_[5],_[1]-s+E*T),a.push(M*d,v,E*d),r&&l.push((_[0]-n+M*T)/2.5,(_[1]-s+E*T)/2.5);if(w){let T=y+w*2;c.push(T-2,T-1,T,T-1,T+1,T)}})}let h=new se;return h.setAttribute("position",new Et(o,3)),h.setAttribute("normal",new Et(a,3)),r&&h.setAttribute("uv",new Et(l,2)),h.setIndex(c),h}build(t){let e={},n=f=>{let m=this.vrstvy?f:"vse";return e[m]||(e[m]={b:new ge,glow:new ge,glowN:new ge,T:new ma,LA:[],v:f})},s=this.pieces.get(t),[r,o]=t.split(",").map(Number),a=r*vn,l=o*vn,c=new Ie;c.position.set(a,0,l);let h=(f,m,x,d=!0)=>{let v=new Gt(f,m);return v.castShadow=x,v.receiveShadow=d,c.add(v),v},u=(f,m)=>{let x=n(f),d=c.children.length;if(this.T=x.T,this.LA=x.LA,m(x.b,x.glow,x.glowN),this.vrstvy)for(let v=d;v<c.children.length;v++)c.children[v].traverse(y=>y.layers.set(Tn[f]))};this.ED=this.vrstvy?c.userData.ed=[]:null,s.runs.length&&u("kolaje",()=>{h(this.sweep(s.runs,[[-3.1,xn-.05,-1.95,-.2],[-1.95,-.2,1.95,-.2],[1.95,-.2,3.1,xn-.05]],a,l,!0),this.m.ballast,!1);let f=.7535,m=[],x=[];for(let S of[-f,f])m.push([S-.036,0,S+.036,0]),x.push([S-.036,-.045,S-.036,0],[S-.012,-.15,S-.012,-.045],[S-.072,-.17,S-.012,-.145],[S+.036,0,S+.036,-.045],[S+.012,-.045,S+.012,-.15],[S+.012,-.145,S+.072,-.17]);h(this.sweep(s.runs,m,a,l),this.m.top,!1),h(this.sweep(s.runs,x,a,l),this.m.side,!1);let d=[],v=new Fe,y=new te,_=new X(1,1,1),w=new X;for(let S of s.runs){let b=this.net.edges[S.e];for(let C=1;C<S.pts.length;C++){let U=S.pts[C-1],I=S.pts[C],R=I[2]-U[2],k=Math.atan2(I[0]-U[0],I[1]-U[1]);for(let P=Math.ceil(U[2]/.61)*.61;P<I[2];P+=.61){let L=(P-U[2])/R;d.push([U[0]+(I[0]-U[0])*L-a,U[5]+(I[5]-U[5])*L-.002*(S.e%6),U[1]+(I[1]-U[1])*L-l,k,b.main,Math.atan2(U[5]-I[5],R)])}}}let M=new wn(this.sleeperG,this.m.sleeper,d.length),E=new zt(9276035),T=new Ye(0,0,0,"YXZ");d.forEach((S,b)=>{v.setFromEuler(T.set(S[5],S[3],0)),y.compose(w.set(S[0],S[1],S[2]),v,_),M.setMatrixAt(b,y),M.setColorAt(b,E)}),M.receiveShadow=!0,M.computeBoundingSphere(),c.add(M),c.userData.sleepers=M}),s.runs.length&&u("trakcia",()=>this.catenary(s.runs,c,a,l));let p=this.SL||[];this.SL=null,u("kolaje",f=>{for(let m of s.decks)this.deck(f,m,a,l);for(let m of s.tubes)this.tube(c,m,a,l);for(let m of s.cross)this.crossing(f,m,a,l)}),u("stanice",(f,m,x)=>{for(let d of s.plats)this.platform(f,x,c,d,a,l)});let g=(f,m,x)=>u(f,(d,v,y)=>{let _=[d,v,y].map(M=>M.p.length),w=c.children.length;x(d,v,y),[d,v,y].forEach((M,E)=>{for(let T=_[E]+1;T<M.p.length;T+=3)M.p[T]+=m});for(let M=w;M<c.children.length;M++)c.children[M].position.y+=m});for(let f of s.blds)this.obj("stanica",f.c[0],f.c[1],f.y+(f.nad?7.3:-1),f.r,f.l*3.5+2,{pts:f.pts,st:f.st})||g("stanice",f.y,(m,x,d)=>this.building(m,d,c,f,a,l));for(let f of s.sigs)this.obj("navestidlo",f.x-f.fz*2.36,f.z+f.fx*2.36,f.y,.7,f.dwarf?1:5.6,{kind:f.kind,ref:f.ref}),g("navestidla",f.y,(m,x)=>this.signal(m,x,f,a,l));for(let f of s.stops)this.obj("zarazadlo",f.x,f.z,f.y-.5,1.6,2);for(let[f,m]of[[s.decks,"most"],[s.tubes,"tunel"]])for(let x of f){let d=this.net.at(x.e,(x.a+x.b)/2);this.obj(m,d.x,d.z,this.net.y(x.e,(x.a+x.b)/2)-1.8,2.6,m==="most"?1.6:8,{dl:x.L})}for(let f of s.stops)g("kolaje",f.y,m=>this.buffer(m,f,a,l));u("trakcia",(f,m,x)=>{for(let[d,v,y,_,w,M,E]of p)f.rod([d,v+M-.35,y],[d+_*E,v+M,y+w*E],.035,7041654,5).box(d+_*E,v+M,y+w*E,.7,.1,.28,3817540,Math.atan2(-w,_)),x.box(d+_*E,v+M-.07,y+w*E,.55,.04,.2,16769710,Math.atan2(-w,_))}),u("navestidla",f=>{for(let m of s.zn)Df(f,this.T,m,this,a,l)}),c.userData.lamps=[];for(let f of Object.values(e))u(f.v,()=>{if(f.LA.length&&c.add(aa(f.LA.map(m=>[m[0],m[1],m[2],m[4]||[0,0,0,0].fill(m[3]-.14)]))),f.T.empty||h(f.T.build(),Lf(),!1),f.b.empty||h(f.b.build(),this.m.stat,!0),f.glow.empty||h(f.glow.build(),this.m.glow,!1,!1),!f.glowN.empty){let m=h(f.glowN.build(),this.m.glow,!1,!1);m.visible=this.night>.4,c.userData.lamps.push(m)}});return this.ED=null,c}lampaStoziar(t,e,n,s,r,o,a){let l=Se(Math.round(t),Math.round(e))%100,c=1e9,h=1;for(let x of this.net.stations){let d=Math.hypot(x.x-t,x.z-e);d<c&&(c=d,h=x.halt)}let u=this.crossings.some(x=>Math.hypot(x.x-t,x.z-e)<45);if(l>=(c<(h?130:700)?62:u?80:7))return;let p=7.4,g=1.5,f=t-o,m=e-a;(this.SL||(this.SL=[])).push([f,n,m,s,r,p,g]),this.LA.push([f+s*g,n+p-.12,m+r*g,n-.17])}catenary(t,e,n,s){let r=[],o=[],a=this.net,l=54;for(let c of t){let h=a.edges[c.e];if(!h.el)continue;let u=h.c[h.n-1],p=Math.max(1,Math.round(u/l)),g=u/p,f=h.len/p,m=y=>a.zc(c.e,y*g),x=c.pts[0][2],d=c.pts[c.pts.length-1][2],v=y=>{let _=a.at(c.e,m(y)),w=y===0||y===p?0:y%2?.2:-.2;return{x:_.x,z:_.z,rx:-_.tz,rz:_.tx,zz:w,y:a.y(c.e,m(y))}};for(let y=0;y<p;y++){let _=m(y+.5);if(_<x||_>=d)continue;let w=v(y),M=v(y+1),E=(C,U)=>{let I=m(y+C),R=a.at(c.e,I),k=w.zz+(M.zz-w.zz)*C;return[R.x-R.tz*k-n,U+a.y(c.e,I),R.z+R.tx*k-s]},T=8,S=E(0,5.52),b=E(0,6.95);for(let C=1;C<=T;C++){let U=C/T,I=E(U,5.52),R=6.95-1*4*U*(1-U),k=E(U,f<25?6.95:R);o.push(...S,...I,...b,...k),C<T&&f>=25&&o.push(...I,...k),S=I,b=k}if(y>0||f>40)for(let C of c.e%2?[1,-1]:[-1,1]){let U=w.x+w.rx*3.15*C,I=w.z+w.rz*3.15*C;if(h.tu.some(k=>m(y)>k[0]-1&&m(y)<k[1]+1)||a.near(U,I,6)<2.45)continue;let R=this.blocked(U,I,4);if(!(R&&R(U,I,-.3))){if(this.obj("stoziar",U,I,w.y-.6,.7,8.2))break;r.push([U-n,I-s,Math.atan2(-w.rz*C,w.rx*C),w.y]),this.lampaStoziar(U,I,w.y,-w.rx*C,-w.rz*C,n,s);break}}}}if(o.length){let c=new se;c.setAttribute("position",new Et(o,3));let h=new Hi(c,this.m.wire);e.add(h),e.userData.wire=h}if(r.length){let c=new wn(this.mastG,this.m.mast,r.length),h=new te,u=new Fe;r.forEach((p,g)=>{u.setFromAxisAngle(cv,p[2]),h.compose(new X(p[0],p[3],p[1]),u,new X(1,1,1)),c.setMatrixAt(g,h)}),c.castShadow=c.receiveShadow=!0,c.computeBoundingSphere(),e.add(c)}}tube(t,e,n,s){let r=this.net,o=e.b-e.a,a=Math.max(1,Math.ceil(o/12)),l=[],c=r.at(e.e,(e.a+e.b)/2),h=d=>r.near(c.x-c.tz*d*4.4,c.z+c.tx*d*4.4,3,e.e)<2.4,u=[[0,6.7],[1.4,6.5],[2.5,5.8],[3.1,4.4],[3.3,2.2],[3.3,-.62]],p=[[0,6.7],[2.5,6.7]],g=new ge,f=[...h(-1)?p:u].reverse().map(([d,v])=>[-d,v]).concat((h(1)?p:u).slice(1));for(let d=0;d<=a;d++){let v=e.a+o*d/a,y=r.at(e.e,v);l.push({x:y.x-n,z:y.z-s,y:r.y(e.e,v),rx:-y.tz,rz:y.tx,tx:y.tx,tz:y.tz})}let m=(d,v,y,_=0)=>[d.x+d.rx*v+d.tx*_,d.y+y,d.z+d.rz*v+d.tz*_];for(let d=1;d<=a;d++){let v=l[d-1],y=l[d];for(let _=1;_<f.length;_++)g.quad(m(v,...f[_-1]),m(v,...f[_]),m(y,...f[_]),m(y,...f[_-1]),d%2?2828583:3157547);g.quad(m(v,-3.3,-.62),m(y,-3.3,-.62),m(y,3.3,-.62),m(v,3.3,-.62),2499359)}for(let[d,v,y]of[[l[0],e.p0,-.4],[l[a],e.p1,.4]])if(v)for(let _=1;_<f.length;_++){let w=b=>{let C=b[1]>5?1.9:1.2;return[b[0]*(1+1.3/Math.max(3.3,Math.abs(b[0])+.01)*(Math.abs(b[0])>1?1:.4)),b[1]>0?b[1]+(b[1]>4?C:0):b[1]-1]},M=f[_-1],E=f[_],T=w(M),S=w(E);g.quad(m(d,...M,y),m(d,...E,y),m(d,...S,y),m(d,...T,y),10130308),g.quad(m(d,...T,y),m(d,...S,y),m(d,...S,-y*3),m(d,...T,-y*3),9077880),g.quad(m(d,...M,y),m(d,...E,y),m(d,...E,0),m(d,...M,0),6972762)}let x=new Gt(g.build(),this.m.tube||(this.m.tube=new Re({vertexColors:!0,side:Ne})));x.castShadow=!0,t.add(x)}deck(t,e,n,s){let r=e.b-e.a,o=Math.max(1,Math.ceil(r/8)),a=this.net,l=2.5,c=[];for(let f=0;f<=o;f++){let m=e.a+r*f/o,x=a.at(e.e,m);c.push({x:x.x-n,z:x.z-s,y:a.y(e.e,m),rx:-x.tz,rz:x.tx})}let h=(f,m,x)=>[f.x+f.rx*m,f.y+x,f.z+f.rz*m],u=9407362,p=5925468,g=r>14?-1.75:-1.25;for(let f=1;f<=o;f++){let m=c[f-1],x=c[f];t.quad(h(m,-l,-.5),h(m,l,-.5),h(x,l,-.5),h(x,-l,-.5),u),t.quad(h(m,l,g),h(m,-l,g),h(x,-l,g),h(x,l,g),u),t.quad(h(m,-l,g),h(m,-l,-.1),h(x,-l,-.1),h(x,-l,g),u),t.quad(h(m,l,-.1),h(m,l,g),h(x,l,g),h(x,l,-.1),u);for(let d of[-l,l])if(!(a.near(m.x+n+m.rx*d*1.7,m.z+s+m.rz*d*1.7,4,e.e)<2.6)){t.rod(h(m,d,-.1),h(m,d,1),.03,p,5);for(let y of[.5,1])t.rod(h(m,d,y),h(x,d,y),.024,p,5)}}for(let[f,m]of[[c[0],e.p0],[c[o],e.p1]])m&&t.box(f.x,f.y-3.4,f.z,5.4,5.6,1.2,10130826,Math.atan2(-f.rz,f.rx));if(r>34){let f=Math.round(r/24);for(let m=1;m<f;m++){let x=c[Math.round(o*m/f)];t.box(x.x,x.y-11,x.z,3.6,19,1.5,10130826,Math.atan2(-x.rz,x.rx))}}}crossing(t,e,n,s){let r=this.net.at(e.e,e.s),o=e.y,a=r.x-n,l=r.z-s,c=e.u,h=[-c[1],c[0]],u=e.w/2+.4,p=e.track?8023382:5921371,g=(v,y,_)=>[a+c[0]*v+h[0]*y,o+_,l+c[1]*v+h[1]*y],f=Math.max(.45,Math.abs(r.tx*h[0]+r.tz*h[1])),m=1.9/f,x=7.5/f,d=[[-x,-.62],[-m,-.012],[m,-.012],[x,-.62]];for(let v=1;v<4;v++){let[y,_]=d[v-1],[w,M]=d[v];t.quad(g(y,u,_),g(w,u,M),g(w,-u,M),g(y,-u,_),p);for(let E of[-1,1]){let T=[g(y,u*E,_),g(w,u*E,M),g(w,u*E,M-.6),g(y,u*E,_-.6)];E>0&&T.reverse(),t.quad(...T,7235934)}}if(!e.track){for(let v of[-1,1]){let[y,,_]=g(-v*(5.2/f),(u+.9)*v,0),w=Math.atan2(c[0]*v,c[1]*v);if(!(this.net.near(y+n,_+s,4)<2.6)){t.rod([y,o-.7,_],[y,o+2.4,_],.05,14211282);for(let M of[.6,-.6])t.geo(new pn(1.15,.14,.03),15921386,new te().makeRotationFromEuler(new Ye(0,w,M,"YXZ")).setPosition(y,o+2.35,_));e.sk=f}}e.sk=f}}platform(t,e,n,{p:s,i:r},o,a){let l=R=>[R[2],R[3],R[0],R[1],R[4]],c=l(s.rows[r-1]),h=l(s.rows[r]),u=.38+c[4],p=.38+h[4],g=[c[0]-o,c[1]-a],f=[c[2]-o,c[3]-a],m=[h[0]-o,h[1]-a],x=[h[2]-o,h[3]-a],d=(R,k,P)=>[R[0]+(k[0]-R[0])*P,R[1]+(k[1]-R[1])*P],v=(R,k)=>[R[0],k,R[1]],y=Math.hypot(f[0]-g[0],f[1]-g[1]),_=[[0,.16,12104874],[.16,.3,15329247],[.3,y-.3,7828590],[y-.3,y-.16,15329247],[y-.16,y,12104874]];for(let[R,k,P]of _)k>R&&t.quad(v(d(g,f,R/y),u),v(d(m,x,R/y),p),v(d(m,x,k/y),p),v(d(g,f,k/y),u),P);let w=xn-.1+Math.min(c[4],h[4]),M=10262413;t.quad(v(g,w),v(m,w),v(m,p),v(g,u),M),t.quad(v(f,u),v(x,p),v(x,w),v(f,w),M),r===1&&t.quad(v(g,u),v(f,u),v(f,w),v(g,w),M),r===s.rows.length-1&&t.quad(v(x,p),v(m,p),v(m,w),v(x,w),M);let E=(g[0]+f[0])/2,T=(g[1]+f[1])/2,S=(f[0]-g[0])/y,b=(f[1]-g[1])/y,C=Math.atan2(-b,S),U=s.rows.length,I=(R,k,P,L)=>!this.obj(R,E+o,T+a,u-.1,k,P,{st:s.st,...L});if(zf(t,this.T,s,r,{je:I,net:this.net,mx:E,mz:T,Y:u,W:y,a:[S,b],L:Math.hypot(m[0]-g[0],m[1]-g[1]),vol:this.net.near(c[0],c[1],4)<2.2?this.net.near(c[2],c[3],4)<2.2?0:1:-1}),r%3===2&&I("lampast",.5,5)){let R=[E,T],k=(L,A,F)=>[R[0]+S*L-b*A,F,R[1]+b*L+S*A],P=y/2-.05;this.LA.push([E,5.1+c[4],T,0,[k(-P,-10,u+.03),k(P,-10,u+.03),k(P,10,u+.03),k(-P,10,u+.03)]],[E,5.1+c[4],T,c[4]-.17]),t.rod([E,u,T],[E,5.2+c[4],T],.055,5002072).box(E,5.22+c[4],T,Math.min(1.9,y),.07,.12,5002072,C);for(let L of[-1,1])e.box(E+S*L*.7,5.17+c[4],T+b*L*.7,.42,.04,.2,16773320,C)}if(r%6===4&&y>1.6&&I("lavicka",.95,.8)){t.box(E,u+.45,T,.42,.05,1.7,9067052,C);for(let R of[-.65,.65])t.box(E-b*R,u+.22,T+S*R,.36,.44,.06,3817283,C)}if((r===Math.max(1,Math.floor(U*.2))||r===Math.floor(U*.75))&&I("tabula",1.6,3)){let R=this.net.stations[s.st].name,k=(this.signM||(this.signM={}))[R]||(this.signM[R]=or(R)),P=3.1,L=-b,A=S;for(let F of[-1.3,1.3])t.rod([E+L*F,u,T+A*F],[E+L*F,2.95+c[4],T+A*F],.04,5002072);for(let F of[0,Math.PI]){let G=new Gt(this.signG||(this.signG=new an(3.1,.58)),k);G.position.set(E+(F?-S:S)*.045,2.6+c[4],T+(F?-b:b)*.045),G.rotation.y=Math.atan2(S,b)+F,n.add(G)}t.box(E,2.6+c[4],T,.07,.62,P+.06,864108,C)}}nadTratou(t,e,n,s,r,o){let a=s.pts.map(T=>[T[0]-r,T[1]-o]);a.length>3&&Math.hypot(a[0][0]-a[a.length-1][0],a[0][1]-a[a.length-1][1])<.1&&a.pop();let l=0;a.forEach((T,S)=>{let b=a[(S+1)%a.length];l+=T[0]*b[1]-b[0]*T[1]}),l<0&&(a=a.reverse());let c=Math.max(1,s.l-1),h=7.35,u=h+1+c*3.6,p=13617336,g=5593434,f=9408394,m=a.map(T=>new ie(T[0],T[1])),x=0,d=null;for(let[T,S,b]of as.triangulateShape(m,[])){let C=(R,k)=>[a[R][0],k,a[R][1]],U=(a[S][0]-a[T][0])*(a[b][1]-a[T][1])-(a[b][0]-a[T][0])*(a[S][1]-a[T][1]),I=U>0?[T,S,b]:[T,b,S];t.tri(C(I[0],h),C(I[1],h),C(I[2],h),f),t.tri(C(I[0],u),C(I[2],u),C(I[1],u),8224898)}a.forEach((T,S)=>{let b=a[(S+1)%a.length],C=Math.hypot(b[0]-T[0],b[1]-T[1]);if(C<.2)return;let U=(b[0]-T[0])/C,I=(b[1]-T[1])/C,R=I,k=-U,P=Math.atan2(-I,U),L=(A,F,G)=>[T[0]+U*A+R*G,F,T[1]+I*A+k*G];t.quad(L(C,h,0),L(0,h,0),L(0,u+.6,0),L(C,u+.6,0),p),t.box(...L(C/2,h+.35,.1),C+.2,.9,.24,g,P).box(...L(C/2,u+.5,0),C+.3,.3,.4,14999764,P);for(let A=0;A<c;A++){let F=h+2.7+A*3.6,G=Math.max(1,Math.floor(C/2.4));if(C<1.6)break;t.box(...L(C/2,F,.02),C-.5,2.2,.1,15328988,P);for(let W=0;W<G;W++){let K=(W+.5)*C/G;t.box(...L(K,F,.06),C/G-.24,2,.06,2503742,P),Se(W*5+A,S*11)%5<3&&e.box(...L(K,F,.08),C/G-.28,1.95,.04,16769188,P)}}C>x&&(x=C,d=[L,C,P,U,I])});let[,,,v,y]=d,_=[0,0];for(let T of a)_[0]+=T[0]/a.length,_[1]+=T[1]/a.length;let w=(T,S)=>this.net.near(T+r,S+o,8);for(let T=-14;T<=14;T++)for(let S=-14;S<=14;S++){let b=null;for(let C of[0,.8,-.8,1.6,-1.6,2.4,-2.4]){let U=_[0]+v*T*9-y*(S*7+C),I=_[1]+y*T*9+v*(S*7+C);if(!rr(a,U,I))continue;let R=w(U,I);R>2.35&&(!b||R>b[2])&&(b=[U,I,R])}b&&(t.box(b[0],h/2-.4,b[1],.55,h+.8,.55,10724252,Math.atan2(-y,v)),e.box(b[0]+v*4.5,h-.06,b[1]+y*4.5,1.3,.08,.22,16773327,Math.atan2(-y,v)))}let M=this.net.stations[s.st].name,E=or(M,{bg:"#0d2f6c",fg:"#ffffff",w:1024,h:100,frame:!1});for(let[T,S]of a.entries()){let b=a[(T+1)%a.length],C=Math.hypot(b[0]-S[0],b[1]-S[1]);if(C<14)continue;let U=(b[1]-S[1])/C,I=-(b[0]-S[0])/C,R=Math.min(12,C*.6),k=new Gt(new an(R,R*.1),E);k.position.set((S[0]+b[0])/2+U*.26,h+.4,(S[1]+b[1])/2+I*.26),k.scale.y=.75,k.rotation.y=Math.atan2(U,I),n.add(k)}}building(t,e,n,s,r,o){if(s.m)return this.predloha(e,n,s,r,o);if(s.nad)return this.nadTratou(t,e,n,s,r,o);let a=s.pts.map(W=>[W[0]-r,W[1]-o]),l=0;a.forEach((W,K)=>{let tt=a[(K+1)%a.length];l+=W[0]*tt[1]-tt[0]*W[1]}),l<0&&(a=a.reverse());let c=Math.max(1,s.l),h=c*3.5+.5,u=xn-.1,p=14204806,g=9275002,f=0,m=1,x=0;a.forEach((W,K)=>{let tt=a[(K+1)%a.length],B=Math.hypot(tt[0]-W[0],tt[1]-W[1]),Q=(tt[0]-W[0])/B,Y=(tt[1]-W[1])/B,j=Y,lt=-Q,dt=Math.atan2(-Y,Q);B>f&&(f=B,m=Q,x=Y);let pt=(Pt,qt,q)=>[W[0]+Q*Pt+j*q,qt,W[1]+Y*Pt+lt*q];t.quad(pt(B,.5,0),pt(0,.5,0),pt(0,h,0),pt(B,h,0),p),t.quad(pt(B,u,.08),pt(0,u,.08),pt(0,.5,.08),pt(B,.5,.08),g),t.quad(pt(B,.5,.08),pt(0,.5,.08),pt(0,.5,0),pt(B,.5,0),g),t.box(...pt(B/2,h-.12,.08),B+.16,.24,.16,15722191,dt);let yt=Math.floor(B/2.9);for(let Pt=0;Pt<c;Pt++)for(let qt=0;qt<yt;qt++){let q=(qt+.5)*B/yt,he=2+Pt*3.5,Ot=Pt===0&&yt>2&&qt===yt>>1,Wt=Ot?2.5:1.65,Ft=Ot?1.15:he;t.box(...pt(q,Ft,.03),1.32,Wt+.22,.1,Ot?5913122:15854816,dt);let de=!Ot&&Se(qt*7+Pt,K*13)%3===0;t.box(...pt(q,Ft+(Ot?.35:0),.07),Ot?.8:1.08,Ot?Wt*.55:Wt,.06,2042419,dt),Ot||t.box(...pt(q,Ft,.1),.06,Wt,.05,15854816,dt),de&&e.box(...pt(q,Ft,.085),1.06,Wt-.03,.04,16766346,dt)}});let d=1e9,v=-1e9,y=1e9,_=-1e9;for(let W of a){let K=W[0]*m+W[1]*x,tt=-W[0]*x+W[1]*m;d=Math.min(d,K),v=Math.max(v,K),y=Math.min(y,tt),_=Math.max(_,tt)}let w=.6;d-=w,v+=w,y-=w,_+=w;let M=(_-y)/2,E=M*.62,T=Math.min((v-d)/2-.1,M),S=(W,K,tt)=>[W*m-K*x,tt,W*x+K*m],b=(y+_)/2,C=h-.02,U=8141608,I=S(d+T,b,C+E),R=S(v-T,b,C+E),k=S(d,y,C),P=S(v,y,C),L=S(v,_,C),A=S(d,_,C);if(M>11){for(let[W,K,tt]of as.triangulateShape(a.map(B=>new ie(B[0],B[1])),[])){let B=(a[K][0]-a[W][0])*(a[tt][1]-a[W][1])-(a[tt][0]-a[W][0])*(a[K][1]-a[W][1]),Q=Y=>[a[Y][0],h,a[Y][1]];t.tri(Q(W),B>0?Q(tt):Q(K),B>0?Q(K):Q(tt),8224898)}a.forEach((W,K)=>{let tt=a[(K+1)%a.length],B=Math.hypot(tt[0]-W[0],tt[1]-W[1]);B>.2&&t.box((W[0]+tt[0])/2,h+.3,(W[1]+tt[1])/2,B+.3,.7,.35,14998726,Math.atan2(W[1]-tt[1],tt[0]-W[0]))})}else t.quad(P,k,I,R,U),t.quad(A,L,R,I,U),t.tri(k,A,I,U),t.tri(L,P,R,U),t.quad(k,P,L,A,12168076);M<=11&&t.box(...S((d+v)/2+1.5,b+.8,C+E),.7,1.7,.7,9062968,Math.atan2(-x,m));let F=this.net.stations[s.st].name,G=or(F,{bg:"#f4efe2",fg:"#1b1b1b"});for(let[W,K]of[[y+w,0],[_-w,Math.PI]]){let tt=new Gt(new an(Math.min(6,f*.6),Math.min(6,f*.6)*.1875),G),B=S((d+v)/2,W+(K?.2:-.2),c>1?3.75:h-.65);tt.position.set(...B),tt.rotation.y=Math.atan2(-x,m)+(K?0:Math.PI),n.add(tt)}}signal(t,e,n,s,r){let o=-n.fz,a=n.fx,l=Math.atan2(-n.fx,-n.fz),c=n.x-s+o*2.36,h=n.z-r+a*2.36,u=2764080,p=(m,x,d=0)=>[c-n.fx*x+o*d,m,h-n.fz*x+a*d];if(n.dwarf||n.kind==="s"){let m=n.dwarf?.1:3.2;t.box(c,m/2-.4,h,.14,m+.6,.14,10133668,l).box(c,m+.25,h,.3,.55,.2,1382170,l),e.box(...p(m+.12,.11),.13,.13,.02,3108095,l);return}t.rod([c,xn,h],[c,4.3,h],.075,15263972,8).box(c,xn+.15,h,.5,.5,.5,10131344);for(let m=0;m<3;m++)t.rod([c,.6+m*1.2,h],[c,1.2+m*1.2,h],.079,n.kind==="m"?12854813:3093559,8);let g=n.kind==="d"?2:4,f=.28*g+.2;t.box(c,4.3+f/2,h,.42,f,.22,1382170,l);for(let m=0;m<g;m++){let x=4.3+f-.24-m*.28;t.box(...p(x+.09,.19),.2,.02,.16,1382170,l),m===1?e.box(...p(x,.12),.15,.15,.02,4063098,l):t.box(...p(x,.115),.15,.15,.02,3159098,l)}}buffer(t,e,n,s){let r=e.x-n,o=e.z-s,a=Math.atan2(-e.fx,-e.fz),l=-e.fz,c=e.fx;for(let h of[-.75,.75])t.box(r+l*h,.45,o+c*h,.16,1.2,.2,3882819,a).rod([r+l*h,.95,o+c*h],[r+l*h+e.fx*1.4,-.1,o+c*h+e.fz*1.4],.06,3882819);t.box(r,1.05,o,2.4,.34,.22,12854813,a);for(let h of[-.6,.6])t.box(r+l*h-e.fx*.01,1.05,o+c*h-e.fz*.01,.4,.345,.225,15921902,a)}setNight(t){this.night=t;for(let e of this.loaded.values())for(let n of e.userData.lamps||[])n.visible=t>.4}update(t,e=1){let n=Math.ceil(this.range/vn),s=Math.floor(t.x/vn),r=Math.floor(t.z/vn),o=[];for(let l=-n;l<=n;l++)for(let c=-n;c<=n;c++){let h=s+l+","+(r+c),u=Math.hypot((s+l+.5)*vn-t.x,(r+c+.5)*vn-t.z);u<this.range&&this.pieces.has(h)&&!this.loaded.has(h)&&o.push([u,h])}let a=new Set;for(let l of this.way||[]){if(l[2]>(this.ah||0))break;let c=Math.floor(l[0]/vn)+","+Math.floor(l[1]/vn);a.has(c)||(a.add(c),this.pieces.has(c)&&!this.loaded.has(c)&&!o.some(h=>h[1]===c)&&o.push([l[2],c]))}o.sort((l,c)=>l[0]-c[0]);for(let[,l]of o.slice(0,e)){let c=this.build(l);this.loaded.set(l,c),this.scene.add(c)}for(let[l,c]of this.loaded){let h=Math.hypot(c.position.x+vn/2-t.x,c.position.z+vn/2-t.z);c.userData.sleepers&&(c.userData.sleepers.visible=h<900),c.userData.wire&&(c.userData.wire.visible=h<1500),h>this.range+250&&!a.has(l)&&(this.dispose(c),this.loaded.delete(l))}return o.length}};var Ti={podunaj:{l:[9,11,8,2,9,11,10,3],i:[5],p:.03,m:[8,11,8,15,3],v:[10,10,8,4],o:[15,15,3,2,8]},zahorie:{l:[9,11,6,9,2],i:[5,5,5,5,5,0],p:.72,m:[11,5,9,15],v:[10,8,4],o:[15,15,3,5]},juh:{l:[9,9,11,2,3,9],i:[5,5,14],p:.08,m:[11,15,9,3],v:[10,4,2,8],o:[15,15,3,2]},stred:{l:[9,9,9,2,3,6],i:[0,14,5,7,14,1],p:.32,m:[15,2,3,6],v:[10,4,2],o:[15,3,2,0]},spis:{l:[6,2,3,9],i:[5,12,0,5,7,12,1],p:.78,m:[6,3,5,15],v:[10,4,6],o:[15,3,12,0]},sever:{l:[6,2,3,9,6],i:[0,1,7,14,0,12,5,7],p:.72,m:[6,3,2,0],v:[10,4,6],o:[15,3,6,0]},hory:{l:[6,9,3],i:[0,1,7,0,14,12,7],p:.95,m:[0,6,12],v:[4,4,6],o:[0,12,6]},tatry:{l:[13],i:[13,13,13,12,13],p:1,m:[13],v:[13],o:[13]}};function Bf(i,t,e,n=0){let s=e+n*70,r=t+n*.05,o=i-n*.03;return s>1520?Ti.tatry:s>950?Ti.hory:r<17.35&&o>48.2&&s<270?Ti.zahorie:s<175&&(o<48.4&&r<19.3||r>21.3&&s<135)?Ti.podunaj:s<340&&(o<48.75||r>20.9)?Ti.juh:o>48.84&&r>20.05&&r<20.95&&s>430?Ti.spis:o>48.93&&s>400||s>720?Ti.sever:s<300?Ti.juh:Ti.stred}var Hf=(i,t)=>i<48.62||t<17.9&&i<48.85||t>21.2&&i<48.95?"juh":"sever";var _a=90,Ma=14,hv={motorway:"#5a5b5e",trunk:"#5c5d60",primary:"#5e5f61",secondary:"#626263",tertiary:"#666665",minor:"#6d6c69",service:"#787570",track:"#84745a",path:"#93876e"},Wr=12170666,ba=10328462,Vf=8815226,Sa=8358540,uv=11120819,ph=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)},mh=new Map;function fv(i){if(mh.has(i))return mh.get(i);let t=be[i],e=t+2*Gf(i),n=512/e,s=512,r=t>9?18:9,o=document.createElement("canvas");o.width=512,o.height=s;let a=o.getContext("2d"),l=hv[i]||"#6d6c69";if(a.fillStyle=l,a.fillRect(0,0,512,s),t>=6.5){a.fillStyle="#c9c8c0";for(let p of[-1,1])a.fillRect(256+p*(t/2-.35)*n-.1*n,0,.2*n,s);a.fillStyle="#d8d7cf",a.fillRect(256-.08*n,0,.16*n,s*(t>9?6/18:3/9))}let c=a.getImageData(0,0,512,s);for(let p=0;p<c.data.length;p+=4){let g=(Math.random()-.5)*11;for(let f=0;f<3;f++)c.data[p+f]+=g}a.putImageData(c,0,0);let h=new Oe(o);h.wrapT=Xn,h.colorSpace=Me,h.anisotropy=8;let u=jn(new Re({map:h}),"mostovka",.4,Ke);return u.userData.P=r,mh.set(i,u),u}var Gf=i=>be[i]>=6.5?.9:be[i]>=4?.45:.15,Ea=class{constructor(t){this.land=t,this.c=new Map}reset(){this.c.clear()}z(t){t=t.filter(f=>f.ok===1);let e=t.map(f=>f.x+"/"+f.y).sort().join(),n=this.c.get(e);if(n)return n;let s=[],r=this.land.t,o=[];for(let f of t)for(let m of f.data.transportation||[])m.t===2&&m.b==="bridge"&&be[m.c]&&o.push(m);if(o.length)for(let f of t){let m=r.mx(f.x,Ma),x=r.mx(f.x+1,Ma),d=r.mz(f.y,Ma),v=r.mz(f.y+1,Ma);for(let y of f.data.transportation||[]){if(y.t!==2||y.b==="tunnel"||!be[y.c])continue;let _=y.b==="bridge";if(!(!_&&!o.some(w=>y.x1>w.x0-110&&y.x0<w.x1+110&&y.z1>w.z0-110&&y.z0<w.z1+110)))for(let w of y.r){let M=[],E=()=>{M.length>1&&s.push({P:M,c:y.c,m:_}),M=[]};for(let T=2;T<w.length;T+=2){let S=w[T-2],b=w[T-1],C=w[T]-S,U=w[T+1]-b,I=0,R=1;for(let[k,P]of[[-C,S-m],[C,x-S],[-U,b-d],[U,v-b]])if(k===0)P<0&&(I=2);else{let L=P/k;k<0?I=Math.max(I,L):R=Math.min(R,L)}if(I>=R){E();continue}(I>0||!M.length)&&(E(),M.push([S+C*I,b+U*I])),M.push([S+C*R,b+U*R]),R<1&&E()}E()}}}let a=new Map,l=(f,m)=>Math.round(f/2)+","+Math.round(m/2);s.forEach(f=>{f.P=f.P.filter((m,x)=>!x||Math.hypot(m[0]-f.P[x-1][0],m[1]-f.P[x-1][1])>.05)});for(let f of s)if(f.P.length>1)for(let m of[0,1]){let x=m?f.P[f.P.length-1]:f.P[0],d=l(...x);a.has(d)||a.set(d,[]),a.get(d).push([f,m,x])}let c=f=>{let m=[],x=Math.round(f[0]/2),d=Math.round(f[1]/2);for(let v=-1;v<2;v++)for(let y=-1;y<2;y++)for(let _ of a.get(x+v+","+(d+y))||[])Math.hypot(_[2][0]-f[0],_[2][1]-f[1])<1.1&&m.push(_);return m},h=f=>{let m=f[f.length-1],x=f.length-2;for(;x>0&&Math.hypot(m[0]-f[x][0],m[1]-f[x][1])<4;)x--;let d=Math.hypot(m[0]-f[x][0],m[1]-f[x][1])||1;return[(m[0]-f[x][0])/d,(m[1]-f[x][1])/d]},u=(f,m)=>m?[...f.P].reverse():f.P,p=(f,m,x)=>{let[d,v]=h(f),y=null,_=.55;for(let[w,M]of c(f[f.length-1])){if(x.has(w))continue;let E=u(w,M),T=h([...E.slice(0,3)].reverse()),S=-(T[0]*d+T[1]*v)-(w.c===m?0:.2);S>_&&(_=S,y=[w,E])}return y};n=[];let g=new Set;for(let f of s){if(!f.m||g.has(f)||f.P.length<2)continue;g.add(f);let m=f.P;for(let v=0;v<2;v++){for(let y;(y=p(m,f.c,g))&&y[0].m&&y[0].c===f.c;)g.add(y[0]),m=m.concat(y[1].slice(1));m=[...m].reverse()}let x=v=>{let y=new Set(g),_=[v[v.length-1]],w=0,M=v;for(;w<_a;){let E=p(M,f.c,y);if(!E)break;if(E[0].m){w/=2;break}y.add(E[0]),M=E[1];for(let T=1;T<M.length&&w<_a;T++){let S=M[T-1],b=M[T],C=Math.hypot(b[0]-S[0],b[1]-S[1]);_.push(b),w+=C}}return{P:_,D:Math.min(_a,w)}},d=this.novy(m,x([...m].reverse()),x(m),f.c);d&&n.push(d)}for(let f of n){f.pod=[];for(let m of s)if(!(m.m||be[m.c]<2.5))for(let x=1;x<m.P.length;x++){let d=m.P[x-1],v=m.P[x];if(!(Math.max(d[0],v[0])<f.x0||Math.min(d[0],v[0])>f.x1||Math.max(d[1],v[1])<f.z0||Math.min(d[1],v[1])>f.z1))for(let y=1;y<f.B.length;y++){let _=f.B[y-1],w=f.B[y],M=(v[0]-d[0])*(w[1]-_[1])-(v[1]-d[1])*(w[0]-_[0]);if(Math.abs(M)<1e-6)continue;let E=((_[0]-d[0])*(w[1]-_[1])-(_[1]-d[1])*(w[0]-_[0]))/M,T=((_[0]-d[0])*(v[1]-d[1])-(_[1]-d[1])*(v[0]-d[0]))/M,S=_[2]+(w[2]-_[2])*T;E<0||E>1||T<0||T>1||S<1.5||S>f.L-1.5||f.pod.push({x:d[0]+(v[0]-d[0])*E,z:d[1]+(v[1]-d[1])*E,s:S,w:be[m.c],P:m.P})}}}return this.c.size>60&&this.c.delete(this.c.keys().next().value),this.c.set(e,n),n}novy(t,e,n,s){let r=(g,f,m,x)=>{let d=[],v=0;for(let y=1;y<g.length;y++){let _=g[y-1],w=g[y],M=Math.hypot(w[0]-_[0],w[1]-_[1]),E=Math.ceil(M/5)||1;for(let T=1;T<=E;T++){let S=v+M*T/E;if(S>x+.01)return d;d.push([_[0]+(w[0]-_[0])*T/E,_[1]+(w[1]-_[1])*T/E,f+m*S])}v+=M}return d},o=[[t[0][0],t[0][1],0],...r(t,0,1,1e9)],a=o[o.length-1][2];if(a<3)return null;let l=r(e.P,0,-1,e.D).reverse(),c=r(n.P,a,1,n.D),h=[...l,...o,...c],u=h.map(g=>g[0]),p=h.map(g=>g[1]);return{c:s,w:be[s],L:a,La:e.D,Lb:n.D,B:o,V:h,na:l.length,nb:c.length,th:a<15?.9:a<45?1.25:1.7,x0:Math.min(...u)-32,x1:Math.max(...u)+32,z0:Math.min(...p)-32,z1:Math.max(...p)+32}}ter(t,e){let n=this.land.demGrid(t,e,1,2)[0],s=this.land.segs(t-30,e-30,t+30,e+30);return s.length?this.land.conform(t,e,n,s):n}profil(t){let e=this.land.segs(t.x0,t.z0,t.x1,t.z1);if(t.k===e.length)return t;t.k=e.length;let{V:n,L:s,na:r,w:o,th:a}=t,l=n.map(v=>this.ter(v[0],v[1])),c=(v,y)=>{let _=n.map((C,U)=>[y(C[2]),l[U]]).filter(C=>C[0]>=-.01),w=_.reduce((C,U)=>Math.abs(U[0])<Math.abs(C[0])?U:C)[1],M=_.filter(C=>C[0]>11&&C[0]<45);if(M.length<4){let C=_.reduce((U,I)=>Math.max(U,I[1]),w);return{e:v>8?C:w,g:0}}let E=M.length,T=M.reduce((C,U)=>C+U[0],0)/E,S=M.reduce((C,U)=>C+U[1],0)/E,b=M.reduce((C,U)=>C+(U[0]-T)*(U[1]-S),0)/M.reduce((C,U)=>C+(U[0]-T)**2,0);return b=Math.max(-.06,Math.min(.06,b)),{e:Math.max(S-b*T,w-.4),g:b}},h=c(t.La,v=>-v),u=c(t.Lb,v=>v-s),p=s>100?100/s:1,g=-h.g*p*s,f=u.g*p*s,m=v=>{let y=v/s,_=y*y,w=_*y;return(2*w-3*_+1)*h.e+(w-2*_+y)*g+(3*_-2*w)*u.e+(w-_)*f},x=0;for(let v of t.B)for(let y of e){if(y[6])continue;let _=y[2]-y[0],w=y[3]-y[1],M=Math.max(0,Math.min(1,((v[0]-y[0])*_+(v[1]-y[1])*w)/(_*_+w*w||1e-9)));if(Math.hypot(y[0]+_*M-v[0],y[1]+w*M-v[1])>o/2+3)continue;let E=y[4]+(y[5]-y[4])*M+6.3+a-m(v[2]);E<9&&(x=Math.max(x,E))}t.rez=[];for(let v of t.pod){let y=(v.w>=4?4.3:3.2)+a,_=this.ter(v.x,v.z),w=_+y-m(v.s)-x;w>2.2&&(x+=Math.min(5,w-2.2)),v.H=y,v.t=_}for(let v of t.pod){let y=m(v.s)+x-v.H;v.t>y+.05&&v.t<y+4&&t.rez.push({...v,y})}t.up=x;let d=(v,y,_,w)=>{let M=x*(1-ph(0,Math.max(y,1),v));if(y<8)return _.e+x*(1-Math.min(1,v/Math.max(4,y)));let E=ph(8,Math.min(34,y),v);return(_.e+_.g*v)*(1-E)+w*E+M};return t.Y=n.map((v,y)=>v[2]<0?d(-v[2],t.La,h,l[y]):v[2]>s?d(v[2]-s,t.Lb,u,l[y]):m(v[2])+x),t}okolo(t,e,n,s,r){return this.z(t).filter(o=>o.x1>e&&o.x0<s&&o.z1>n&&o.z0<r).map(o=>this.profil(o))}teren(t,e,n,s){let r=n;for(let o of s){if(t<o.x0||t>o.x1||e<o.z0||e>o.z1)continue;let{V:a,Y:l,L:c,w:h}=o,u=h/2+1.5,p=-1e9,g=1e9,f=1e9,m=0,x=1e9,d=!1;for(let v=1;v<a.length;v++){let y=a[v-1],_=a[v],w=_[0]-y[0],M=_[1]-y[1],E=w*w+M*M||1e-9,T=((t-y[0])*w+(e-y[1])*M)/E,S=y[2]>=-.01&&_[2]<=c+.01,b=T<0?0:T>1?1:T,C=Math.hypot(y[0]+w*b-t,y[1]+M*b-e);if(C>26)continue;let U=l[v-1]+(l[v]-l[v-1])*b,I=y[2]+(_[2]-y[2])*b;if(S){C<h/2+2.2&&T>=0&&T<=1&&(x=Math.min(x,U-.02-Math.min(o.th+.5,Math.max(0,Math.min(I,c-I)-Math.min(2.6,c*.2))*1.1)));continue}if(h<4)continue;let R=v<a.length-1&&Math.abs(_[2])<.01&&T>1,k=Math.abs(y[2]-c)<.01&&T<0;if(v===1&&T<0||v===a.length-1&&T>1)continue;let L;if(R||k){let W=(R?T-1:-T)*Math.sqrt(E),K=Math.sqrt(Math.max(0,C*C-W*W));L=Math.max(0,K-u)/1.6+Math.max(0,W-Math.min(2.6,c*.2))*1.1}else L=Math.max(0,C-u)/1.6;L<=0&&(d=!0);let A=I<0?-I:I-c,F=I<0?o.La:o.Lb,G=3*ph(F-24,F,A);U-L-G>p&&(p=U-L-G),U+L+G<g&&(g=U+L+G),C<f&&(f=C,m=U)}if(d)return Math.max(p,Math.min(g,r));p>g?n=f<u+1?m:(p+g)/2:n=n<p?p:n>g?g:n,x<n&&(n=x);for(let v of o.rez){let y=1e9,_=0;if(Math.hypot(v.x-t,v.z-e)>60)continue;for(let M=1;M<v.P.length;M++){let E=v.P[M-1],T=v.P[M],S=T[0]-E[0],b=T[1]-E[1],C=Math.max(0,Math.min(1,((t-E[0])*S+(e-E[1])*b)/(S*S+b*b||1e-9))),U=E[0]+S*C,I=E[1]+b*C,R=Math.hypot(U-t,I-e);R<y&&(y=R,_=Math.hypot(U-v.x,I-v.z))}let w=v.y+Math.max(0,_-h/2-4)*.09+Math.max(0,y-v.w/2-1.4)*.95;w<n&&(n=w)}}return n}bod(t,e,n){let s=1e9,r=0,o=0,{V:a,Y:l}=t;for(let c=1;c<a.length;c++){let h=a[c-1],u=a[c],p=u[0]-h[0],g=u[1]-h[1],f=Math.max(0,Math.min(1,((e-h[0])*p+(n-h[1])*g)/(p*p+g*g||1e-9))),m=Math.hypot(h[0]+p*f-e,h[1]+g*f-n);m<s&&(s=m,r=l[c-1]+(l[c]-l[c-1])*f,o=h[2]+(u[2]-h[2])*f)}return[s,r,o]}vyska(t,e,n){let s=t.mo;if(!s||e<s.x0||e>s.x1||n<s.z0||n>s.z1){s=null;for(let a of this.c.values())for(let l of a)!s&&l.Y&&e>l.x0&&e<l.x1&&n>l.z0&&n<l.z1&&this.bod(l,e,n)[0]<1.5&&(s=l);t.mo=s}if(!s)return null;let[r,o]=this.bod(s,e,n);return r<4?o+.05:null}naMoste(t,e,n){return t.some(s=>e>s.x0&&e<s.x1&&n>s.z0&&n<s.z1&&this.bod(s,e,n)[0]<s.w/2+4.5)}kresli(t,e,n,s,r){let o=new ge,a=new Map,l=this.land.net;for(let h of e){let{V:u,Y:p,L:g,w:f,c:m,th:x}=h,d=f/2+Gf(m),v=d+(f>=4?.55:.2),y=f>=8,_=f<4,w=_&&h.up>.8?Math.min(_a,h.up*7):0,M=[];if(u.forEach((L,A)=>{let F=L[2]<0?-L[2]:L[2]>g?L[2]-g:0;if(F>.01&&F>w)return;let G=p[A];_&&F>.01&&(G=Math.max(this.ter(L[0],L[1])+.05,p[L[2]<0?h.na:u.length-1-h.nb]-F/7));let W=u[Math.max(0,A-1)],K=u[Math.min(u.length-1,A+1)],tt=Math.hypot(K[0]-W[0],K[1]-W[1])||1;M.push({x:L[0],z:L[1],y:G,s:L[2],tx:(K[0]-W[0])/tt,tz:(K[1]-W[1])/tt})}),M.length<2)continue;if(!w)for(let[L,A]of[[0,-1],[M.length-1,1]]){let F=M[L],G=M[L-A],W=(F.y-G.y)/(Math.abs(F.s-G.s)||1),K=1.1,tt={...F,x:F.x+F.tx*A*K,z:F.z+F.tz*A*K,y:F.y+Math.max(-.08,Math.min(.08,W))*K-.03,s:F.s+A*K};A<0?M.unshift(tt):M.push(tt)}let E=(L,A,F)=>[L.x-L.tz*A-n,L.y+F,L.z+L.tx*A-s],T=(L,A,F,G,W,K,tt)=>{let B=(Q,Y,j)=>[Q[0]+W*Y*F,Q[1]+j*G,Q[2]+K*Y*F];o.quad(B(L,1,-1),B(A,1,-1),B(A,1,1),B(L,1,1),tt),o.quad(B(A,-1,-1),B(L,-1,-1),B(L,-1,1),B(A,-1,1),tt),o.quad(B(L,1,1),B(A,1,1),B(A,-1,1),B(L,-1,1),tt)},S=[[d,0],[d,.17],[v,.17],[v,-.42],[v-.28,-.42],[v-(_?.25:1.15),-(_?.5:.62)],[v-(_?.3:1.35),-(_?.55:x)]],b=[Wr,Wr,Wr,Vf,ba,ba],C=0,U=(L,A,F,G)=>{let W=-L.tz*F,K=L.tx*F,tt=Math.hypot(A.x-L.x,A.z-L.z),B=_?1.6:2.4;if(tt<.2)return;let Q=(v-.16)*F,Y=(j,lt,dt)=>{let pt=E(L,lt,dt),yt=E(A,lt,dt);return[pt[0]+(yt[0]-pt[0])*j,pt[1]+(yt[1]-pt[1])*j,pt[2]+(yt[2]-pt[2])*j]};if(G){for(let[lt,dt,pt]of[[1.22,.035,.035],[.78,.018,.02],[.42,.018,.02]])T(E(L,Q,lt),E(A,Q,lt),pt,dt,W,K,Sa);let j=Math.max(1,Math.round(tt/B));for(let lt=0;lt<j;lt++){let dt=Y((lt+.5)/j,Q,.7);o.box(dt[0],dt[1],dt[2],.06,1.05,.06,Sa,Math.atan2(-L.tz,L.tx))}}if(y){let j=(d-.18)*F;T(E(L,j,.68),E(A,j,.68),.045,.15,W,K,uv);let lt=Math.max(1,Math.round(tt/3));for(let dt=0;dt<lt;dt++){let pt=Y((dt+.5)/lt,j+.1*F,.36);o.box(pt[0],pt[1],pt[2],.1,.74,.07,Sa,Math.atan2(-L.tz,L.tx))}}};for(let L=1;L<M.length;L++){let A=M[L-1],F=M[L],G=(A.x+F.x)/2,W=(A.z+F.z)/2,K=Math.hypot(F.x-A.x,F.z-A.z);if(C+=K,!r(G,W))continue;let tt=fv(m),B=a.get(m);B||a.set(m,B={p:[],n:[],u:[],m:tt});for(let[Y,j,lt]of[[A,-d,0],[A,d,0],[F,d,1],[A,-d,0],[F,d,1],[F,-d,1]])B.p.push(...E(Y,j,.045)),B.n.push(0,1,0),B.u.push(j<0?0:1,(C-K+K*lt)/tt.userData.P);for(let Y of[-1,1])for(let j=1;j<S.length;j++){let[lt,dt]=S[j-1],[pt,yt]=S[j],Pt=[E(A,lt*Y,dt),E(F,lt*Y,dt),E(F,pt*Y,yt),E(A,pt*Y,yt)];Y>0&&Pt.reverse(),o.quad(...Pt,b[j-1])}let Q=S[S.length-1];o.quad(E(A,-Q[0],Q[1]),E(A,Q[0],Q[1]),E(F,Q[0],Q[1]),E(F,-Q[0],Q[1]),Vf);for(let Y of[-1,1])U(A,F,Y,!0)}if(y)for(let L=1;L<u.length;L++){let A=G=>{let W=u[Math.max(0,G-1)],K=u[Math.min(u.length-1,G+1)],tt=Math.hypot(K[0]-W[0],K[1]-W[1])||1;return{x:u[G][0],z:u[G][1],y:p[G],tx:(K[0]-W[0])/tt,tz:(K[1]-W[1])/tt}},F=(u[L-1][2]+u[L][2])/2;if((F<0&&F>-26||F>g&&F<g+26)&&r((u[L-1][0]+u[L][0])/2,(u[L-1][1]+u[L][1])/2))for(let G of[-1,1])U(A(L-1),A(L),G,!1)}let I=L=>{let A=1;for(;A<M.length-1&&M[A].s<L;)A++;let F=M[A-1],G=M[A],W=(L-F.s)/(G.s-F.s||1);return{x:F.x+(G.x-F.x)*W,z:F.z+(G.z-F.z)*W,y:F.y+(G.y-F.y)*W,tx:G.tx,tz:G.tz}};if(!w)for(let[L,A]of[[0,-1],[g,1]]){let F=I(L);if(!r(F.x,F.z))continue;let G=Math.atan2(-F.tz,F.tx),W=Math.max(1.5,Math.min(9,F.y-this.ter(F.x,F.z)+6)),K=1,tt=[F.x+F.tx*A*.35-n,F.z+F.tz*A*.35-s];if(o.box(tt[0],F.y-.4-W/2,tt[1],K,W,2*v-.1,ba,G),!_)for(let B of[-1,1]){let Q=Math.min(5,1.8+W*.4),Y=(v-.2)*B,j=F.x+F.tx*A*(Q/2+.6)-F.tz*Y-n,lt=F.z+F.tz*A*(Q/2+.6)+F.tx*Y-s;o.box(j,F.y-1.35,lt,Q,3,.38,Wr,G)}}let R=w?M[0].s:0,k=w?M[M.length-1].s-R:g,P=k>24?Math.round(k/(g>150?34:19)):0;for(let L=1;L<P;L++){let A=null;for(let Q of[0,2,-2,4,-4,6,-6,8,-8]){let Y=I(R+k*L/P+Q);if(!(l&&l.near(Y.x,Y.z,v+5)<(v>4?v*.55:1)+2.9||h.pod.some(j=>Math.hypot(j.x-Y.x,j.z-Y.z)<j.w/2+2.2))){A=Y;break}}if(!A||!r(A.x,A.z))continue;let F=Math.atan2(-A.tz,A.tx),G=A.y-(_?.55:x),W=this.ter(A.x,A.z)-1.5;if(G-W<2)continue;if(_){o.rod([A.x-n,W,A.z-s],[A.x-n,G,A.z-s],.2,Sa,8);continue}let tt=v-1.35;o.box(A.x-n,G-.45,A.z-s,1.3,.9,2*tt+.4,Wr,F);let B=v>4.2?v>6.8?[-.62,0,.62]:[-.55,.55]:[0];for(let Q of B){let Y=A.x-A.tz*Q*tt-n,j=A.z+A.tx*Q*tt-s;o.rod([Y,W,j],[Y,G-.8,j],B.length>1?.5:.65,ba,14)}}}let c=(h,u)=>{let p=new Gt(h,u);p.castShadow=p.receiveShadow=!0,p.userData.most=1,t.add(p)};o.empty||c(o.build(),this.land.deckM);for(let h of a.values()){let u=new se;u.setAttribute("position",new Et(h.p,3)),u.setAttribute("normal",new Et(h.n,3)),u.setAttribute("uv",new Et(h.u,2)),c(u,h.m)}}};var bt=200,gh=4.7,cr=30,Jn=14,wa=150,Be={uSun:{value:new X(0,1,0)},uSunC:{value:new zt},uZen:{value:new zt},uHor:{value:new zt},uT:{value:0},uNight:{value:0},uSvit:{value:.4},uHole:{value:0},uOsmK:{value:1},uCam:{value:new X},uDet:{value:null},...Qs,uFa:{value:null},uFb:{value:null},uFc:{value:new ie}},Zf="float cshade(vec2 p){ vec2 q=p*0.00085+vec2(uT*0.006,uT*0.0025); return mix(1.0,0.70,smoothstep(0.50,0.68,mtN(q)*0.65+mtN(q*2.7+7.0)*0.35)*(1.0-uNight)); }",$f=`
vec3 waterCol(vec3 wp, vec3 vd){ vec2 q=wp.xz; float t=uT; vec2 n=vec2(mtN(q*0.9+t*0.7)-0.5,mtN(q*0.9+31.0-t*0.6)-0.5)*0.10+vec2(mtN(q*0.13+t*0.2)-0.5,mtN(q*0.13+9.0)-0.5)*0.08;
  vec3 N=normalize(vec3(n.x,1.0,n.y)), R=reflect(vd,N); float f=0.03+0.97*pow(1.0-max(dot(-vd,N),0.0),5.0);
  vec3 sk=mix(uHor,uZen,pow(clamp(R.y,0.0,1.0),0.6)); vec3 c=mix(vec3(0.018,0.045,0.045)*(1.0-uNight*0.9),sk,clamp(f,0.0,0.85));
  return c+uSunC*pow(max(dot(R,uSun),0.0),260.0)*6.0*(1.0-uNight); }`,xh="uniform vec3 uSun,uSunC,uZen,uHor,uCam; uniform float uT,uNight,uHole,uSvit; uniform sampler2D uDet;",dv=new Ee(1e7,1e7,1e7,1e7);function pv(i,t,e,n){let s=new Re({map:i}),r=[],o=[];for(let a=0;a<8;a++){let l=e[a];r.push(l?new Ee(l[0],l[1],l[2],l[3]):dv),o.push(l?Math.min(l[4],l[5]):1e6)}return s.userData.mask={value:t},s.onBeforeCompile=a=>{n&&(a.uniforms.uOsm={value:n}),Object.assign(a.uniforms,Be,{uMask:s.userData.mask,uTa:{value:r},uTh:{value:o}}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying float vNy;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.0)).xyz; vNy=normal.y;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying float vNy; uniform sampler2D uMask; uniform vec4 uTa[8]; uniform float uTh[8];`+(n?" uniform sampler2D uOsm; uniform float uOsmK;":"")+xh+Ke+Si+$f+Zf+" float gWater;").replace("#include <map_fragment>",`if(uTh[0]<1e5) for(int i=0;i<8;i++){ if(uTh[i]>1e5) break; vec2 a=uTa[i].xy,d=uTa[i].zw-a; float k=clamp(dot(vW.xz-a,d)/dot(d,d),-0.12,1.12); if(distance(a+d*k,vW.xz)<3.3 && vW.y>uTh[i]-1.2 && vW.y<uTh[i]+7.2) discard; }
        vec4 mk=texture2D(uMask,vMapUv); vec3 cc=texture2D(map,vMapUv).rgb; float gd=length(vViewPosition);
        float g1=texture2D(uDet,vW.xz/2.5).r, g2=texture2D(uDet,vW.zx/11.0).r, det=mix(g1*g2*2.1,1.0,smoothstep(40.0,500.0,gd)*0.75);
        float mr=smoothstep(0.6,0.9,mk.r), hard=(1.0-mr)*(1.0-mk.b); vec3 md=meadow(vW.xz); cc*=0.86+0.28*mtN(vW.xz*0.07);
        vec3 c0=texture2D(map,vMapUv).rgb; float ces=hard*(1.0-smoothstep(0.012,0.035,max(c0.r,max(c0.g,c0.b))-min(c0.r,min(c0.g,c0.b)))), pole=step(0.2,mk.r)*(1.0-step(0.56,mk.r));
        diffuseColor.rgb=mix(cc*mix(det,mix(0.9+0.2*g1,1.0,0.3),hard*0.75),mix(cc,md,0.82)*det,mr)*(1.0-0.28*uMok*hard);
        float sk=sneh(vW,vNy)*mix(1.0,0.22+0.3*smoothstep(0.45,0.7,g2),ces); sk*=mix(1.0,mix(0.62,1.0,smoothstep(0.55,1.15,det)),smoothstep(120.0,20.0,gd)*(0.35+0.65*pole));
        diffuseColor.rgb=mix(diffuseColor.rgb,SNF*(0.93+0.09*g2),sk)*cshade(vW.xz); gWater=smoothstep(0.45,0.6,mk.g);`+(n?" { vec4 os=texture2D(uOsm,vMapUv); float ok=uOsmK*os.a; diffuseColor.rgb=mix(diffuseColor.rgb,os.rgb,ok); gWater*=1.0-ok; }":"")).replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,waterCol(vW,normalize(vW-cameraPosition)),gWater);
#include <opaque_fragment>`)},s}function mv(){let i=new Re;return i.onBeforeCompile=t=>{Object.assign(t.uniforms,Be),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vN2;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.0)).xyz; vN2=normal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vN2; uniform sampler2D uFa,uFb; uniform vec2 uFc;`+xh+Ke+Si+$f+Zf+" float gW;").replace("#include <color_fragment>",`float dc=distance(vW.xz,uCam.xz); if(dc<uHole) discard; vec2 q=vW.xz-uFc; float al=vW.y+uAlt;
        vec2 ua=q/18000.0+0.5, ub=q/72000.0+0.5; ua.y=1.0-ua.y; ub.y=1.0-ub.y; float e=max(abs(q.x),abs(q.y)); vec3 fc=mix(texture2D(uFa,ua).rgb,texture2D(uFb,ub).rgb,smoothstep(8200.0,8900.0,e));
        gW=smoothstep(0.35,0.6,fc.b-max(fc.r,fc.g)); fc=mix(fc,vec3(0.03,0.06,0.06),gW);
        float n1=mtN(vW.xz*0.004),n2=mtN(vW.xz*0.017),n3=mtN(vW.xz*0.06),n4=mtN(vW.xz*0.19); float nn=n1*0.45+n2*0.3+n3*0.25, wd=1.0-smoothstep(0.035,0.07,fc.g); 
        fc*=mix(0.80+0.40*nn,0.55+0.95*mix(n4,n3,smoothstep(3000.0,9000.0,dc)),wd);
        { float g=dot(fc,vec3(0.3,0.6,0.1)), li=wd*smoothstep(0.42,0.6,n2*0.6+n3*0.4); fc=mix(fc,vec3(1.06,0.94,0.66)*g,uRok.x*(1.0-gW)*mix(0.45,li*0.8,wd)); fc=mix(fc,vec3(2.3,1.15,0.3)*g,uRok.y*li*0.8); fc=mix(fc,vec3(0.7,1.25,0.36)*g,uRok.z*(1.0-wd)*(1.0-gW)*0.35); }
        fc=mix(fc,vec3(0.14,0.155,0.055)*(0.7+0.6*nn),smoothstep(1480.0,1640.0,al+nn*160.0)*(1.0-gW)); float st=smoothstep(0.80,0.62,vN2.y);
        fc=mix(fc,vec3(0.23,0.225,0.21)*(0.55+0.9*n3),max(st*smoothstep(900.0,1500.0,al),smoothstep(1850.0,2150.0,al+nn*200.0))); fc=mix(fc,vec3(0.72,0.75,0.8),smoothstep(0.62,0.8,n2*0.5+n3*0.5)*smoothstep(2050.0,2350.0,al)*0.8); fc=mix(fc,SNF*(0.9+0.16*n3),snehN(nn*0.6+n4*0.4,vW.y)*mix(1.0,0.42+0.2*n4,wd)*mix(1.0,0.7,st)*(1.0-gW)); diffuseColor.rgb=fc*cshade(vW.xz);`).replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,waterCol(vW,normalize(vW-cameraPosition)),gW);
#include <opaque_fragment>`)},i}function gv(){let i=[],t=[],e=[],n=(c,h,u,p,g)=>{let f=[h[0]-c[0],h[1]-c[1],h[2]-c[2]],m=[p[0]-c[0],p[1]-c[1],p[2]-c[2]],x=[f[1]*m[2]-f[2]*m[1],f[2]*m[0]-f[0]*m[2],f[0]*m[1]-f[1]*m[0]],d=Math.hypot(...x)||1;for(let v of[c,h,u,c,u,p])i.push(...v),t.push(x[0]/d,x[1]/d,x[2]/d),e.push(g)};n([-5.5,0,4.2],[5.5,0,4.2],[5.5,4.6,4.2],[-5.5,4.6,4.2],0),n([5.5,0,-4.2],[-5.5,0,-4.2],[-5.5,4.6,-4.2],[5.5,4.6,-4.2],0),n([5.5,0,4.2],[5.5,0,-4.2],[5.5,4.6,-4.2],[5.5,4.6,4.2],0),n([-5.5,0,-4.2],[-5.5,0,4.2],[-5.5,4.6,4.2],[-5.5,4.6,-4.2],0),n([-5.5,4.6,4.2],[5.5,4.6,4.2],[5.5,7.6,0],[-5.5,7.6,0],1),n([5.5,4.6,-4.2],[-5.5,4.6,-4.2],[-5.5,7.6,0],[5.5,7.6,0],1),n([5.5,4.6,4.2],[5.5,4.6,-4.2],[5.5,7.6,0],[5.5,7.6,0],0),n([-5.5,4.6,-4.2],[-5.5,4.6,4.2],[-5.5,7.6,0],[-5.5,7.6,0],0);let l=new Re;return l.onBeforeCompile=c=>{Object.assign(c.uniforms,Be),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 ia; attribute vec4 ib; attribute float ro; uniform float uHole,uNight,uSvit; uniform vec3 uCam; varying vec3 vC; varying float vL;`+Ke+Si).replace("#include <beginnormal_vertex>","float cr=cos(ia.w),sr=sin(ia.w); vec3 objectNormal=vec3(normal.x*cr-normal.z*sr,normal.y,normal.x*sr+normal.z*cr);").replace("#include <begin_vertex>","vec3 w0=(modelMatrix*vec4(ia.xyz,1.0)).xyz; vec3 t=position*vec3(ib.w,1.0,ib.w); vec3 transformed=vec3(t.x*cr-t.z*sr,t.y,t.x*sr+t.z*cr)+ia.xyz; if(distance(w0.xz,uCam.xz)<uHole) transformed=ia.xyz; vC=ro>0.5?vec3(0.25,0.08,0.05)*(0.7+ib.x*0.6):vec3(0.62,0.57,0.47)*(0.75+ib.y*0.4); if(ro>0.5) vC=mix(vC,SNF,sneh(w0,1.0)*0.9); vL=ro<0.5?step(1.0-uSvit*1.2,fract(ib.x*17.3+ib.y*5.7+normal.x*0.37+normal.z*0.21))*step(0.4,uNight):0.0;"),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC; varying float vL;`).replace("#include <color_fragment>","diffuseColor.rgb=vC;").replace("#include <opaque_fragment>",`outgoingLight+=vec3(1.0,0.62,0.28)*0.42*vL;
#include <opaque_fragment>`)},{p:new Et(i,3),n:new Et(t,3),c:new Et(e,1),m:l}}function xv(){let i=new Re({vertexColors:!0});return i.onBeforeCompile=t=>{Object.assign(t.uniforms,Be),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 wuv; varying vec3 vU; varying vec4 vWs;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vU=wuv; vWs=vec4((modelMatrix*vec4(position,1.0)).xyz,normal.y);`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vU; varying vec4 vWs;`+xh+Ke+Si+" float gLit; vec3 gCol=vec3(1.0,0.66,0.3);").replace("#include <color_fragment>",`#include <color_fragment>
        gLit=0.0; diffuseColor.rgb*=0.9+0.2*mtN(vU.xy*vec2(1.3,2.1)+vU.z);
        if(vU.z>0.5){ vec2 c=vec2(vU.x/2.9,(vU.y-0.35)/2.95), f=fract(c), id=floor(c); float fw=length(vViewPosition);
          if(id.y>=0.0){ float a=step(abs(f.x-0.5),0.21)*step(abs(f.y-0.5),0.24), b=step(abs(f.x-0.5),0.17)*step(abs(f.y-0.5),0.205); b*=1.0-step(abs(f.x-0.5),0.012)*step(fw,60.0);
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.72),a); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.035,0.05,0.062),b); float hl=mtH(id+vU.z*7.3); gLit=b*step(1.0-uSvit,hl)*step(0.4,uNight); float fr=fract(hl*57.0); gCol=fr<0.62?vec3(1.0,0.66,0.3):fr<0.88?vec3(1.0,0.83,0.58):vec3(0.45,0.62,1.0)*(0.7+0.3*mtH(vec2(floor(uT*3.0),hl))); gCol*=0.6+0.7*fract(hl*131.0); gCol*=0.75+0.5*f.y; }
          diffuseColor.rgb*=mix(0.62,1.0,smoothstep(0.0,0.35,vU.y)); }
        else diffuseColor.rgb*=0.9+0.2*step(0.5,fract(vU.y*2.6));
        diffuseColor.rgb=mix(diffuseColor.rgb,SNF,sneh(vWs.xyz,vWs.w)*0.95);`).replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,gCol*0.95,gLit);
#include <opaque_fragment>`)},i}var Ta=class{constructor(t,e,n,s){this.scene=t,this.net=e,this.world=n,this.ch=new Map,this.range=1400,this.dens=1,Be.uDet.value=s,this.wall=xv(),this.deckM=n.m.stat,this.seg=new Map,this.coarse=[],this.miss=999,this.cc=document.createElement("canvas"),this.cm=document.createElement("canvas"),this.jobs=0,this.farInit(),this.fh=gv(),this.extra=null,this.over=[],this.full=!1,this.mosty=new Ea(this)}origin(t){this.reset(),this.mosty.reset(),this.t=new fa(t),Ef((e,n)=>Hf(t.lat-n/t.ky,t.lon+e/t.kx)),this.seg=new Map,this.coarse=[],Be.uAlt.value=t.h0,this.far.visible=!1;for(let e of[this.farT,this.farH])e&&(e.visible=!1);this.fC=this.fJob=null,this.miss=999}add(t){for(let e of t)for(let n=1;n<e.length;n++){let s=e[n-1],r=e[n],o=[s[0],s[1],r[0],r[1],s[5],r[5],s[6]&&s[6]===r[6]?s[6]:0],a=Math.floor((s[0]+r[0])/2/50)+","+Math.floor((s[1]+r[1])/2/50);this.seg.has(a)||this.seg.set(a,[]),this.seg.get(a).push(o),n%12===1&&this.coarse.push([s[0],s[1],s[5]])}}segs(t,e,n,s){let r=[],o=a=>Math.floor(a/50);for(let a=o(t)-1;a<=o(n)+1;a++)for(let l=o(e)-1;l<=o(s)+1;l++){let c=this.seg.get(a+","+l);c&&r.push(...c)}return r}conform(t,e,n,s,r,o){let a=-1e9,l=1e9,c=1e9,h=0;for(let u=0;u<s.length;u++){let p=s[u];if(p[6]===2)continue;let g=p[2]-p[0],f=p[3]-p[1],m=((t-p[0])*g+(e-p[1])*f)/(g*g+f*f||1e-9);m=m<0?0:m>1?1:m;let x=p[0]+g*m-t,d=p[1]+f*m-e,v=x*x+d*d;if(v>cr*cr)continue;let y=Math.sqrt(v),_=p[4]+(p[5]-p[4])*m+xn,w=Math.max(0,y-gh)/1.6;if(p[6]){y<5&&_-1.3<l&&(l=_-1.3);continue}_-w>a&&(a=_-w),_+w<l&&(l=_+w),y<c&&(c=y,h=_)}if(r)for(let u of r){if(u.ob)continue;let p=Math.max(0,Math.hypot(t-u.c[0],e-u.c[1])-u.r-1.5),g=u.y+xn;p<12&&(a=Math.max(a,g-p/1.6),l=Math.min(l,g+p/1.6))}if(o&&c>gh-.4)for(let u of o){let p=ar(u,t,e);if(p<.6)return u.y;p<12&&(a=Math.max(a,u.y-p/1.6),l=Math.max(a,Math.min(l,u.y+p/1.6)))}return a>l?c<gh+1.5?h:(a+l)/2:n<a?a:n>l?l:n}demGrid(t,e,n,s){let r=this.t,o=new Float32Array(s*s),a=512,l=r.tx(t,Jn)*a-.5,c=r.tx(t+n*(s-1),Jn)*a-.5,h=r.ty(e,Jn)*a-.5,u=r.ty(e+n*(s-1),Jn)*a-.5,p=null,g=null,f=(m,x)=>{let d=Math.floor(m/a),v=Math.floor(x/a),y=d*65536+v;if(y!==p){p=y;let M=r.d.get(Jn+"/"+d+"/"+v);g=M&&M.ok===1?M.data:null}if(!g)return NaN;let _=m-d*a,w=x-v*a;return g.up?g.at(_,w):g.h[w*a+_]};for(let m=0;m<s;m++){let x=h+(u-h)*m/(s-1),d=Math.floor(x),v=x-d;for(let y=0;y<s;y++){let _=l+(c-l)*y/(s-1),w=Math.floor(_),M=_-w,E=(f(w,d)*(1-M)+f(w+1,d)*M)*(1-v)+(f(w,d+1)*(1-M)+f(w+1,d+1)*M)*v;if(E!==E){let T=t+n*y,S=e+n*m,b=1e18;E=0;for(let C of this.coarse){let U=(C[0]-T)**2+(C[1]-S)**2;U<b&&(b=U,E=C[2]+xn)}}o[m*s+y]=E}}return o}need(t,e){let n=this.t,s=Math.floor(n.tx(t*bt-wa,Jn)),r=Math.floor(n.tx(t*bt+bt+wa,Jn)),o=Math.floor(n.ty(e*bt-wa,Jn)),a=Math.floor(n.ty(e*bt+bt+wa,Jn)),l=[];for(let c=s;c<=r;c++)for(let h=o;h<=a;h++)l.push([n.vec(Jn,c,h),n.dem(Jn,c,h)]);return l}build(t,e,n){let s=this.need(t,e);if(s.some(([Y,j])=>!Y.ok||!j.ok))return null;let r=t*bt,o=e*bt,a=s.filter(([Y])=>Y.ok===1).map(([Y])=>Y.data).concat(this.extra?[this.extra]:[]),l=this.segs(r-cr,o-cr,r+bt+cr,o+bt+cr),c=t+","+e,h=this.ch.get(c),u=this.world.buildings.filter(Y=>Math.abs(Y.c[0]-r-bt/2)<bt/2+Y.r+15&&Math.abs(Y.c[1]-o-bt/2)<bt/2+Y.r+15),p=this.bezCiest?[]:this.mosty.okolo(s.map(([Y])=>Y),r,o,r+bt,o+bt),g=new Ie;g.position.set(r,0,o);let f=(l.length||p.length)&&n<2?n?5:2.5:n===2?20:n||!this.full?10:5,m=bt/f+1,x=m+2,d=this.demGrid(r-f,o-f,f,x);if(f<6){let Y=d.slice();for(let j=1;j<x-1;j++)for(let lt=1;lt<x-1;lt++){let dt=j*x+lt;Y[dt]=(d[dt]*4+(d[dt-1]+d[dt+1]+d[dt-x]+d[dt+x])*2+d[dt-x-1]+d[dt-x+1]+d[dt+x-1]+d[dt+x+1])/16}d=Y}if(p.length)for(let Y=0;Y<x;Y++)for(let j=0;j<x;j++)d[Y*x+j]=this.mosty.teren(r+(j-1)*f,o+(Y-1)*f,d[Y*x+j],p);let v=this.world.plochy.filter(Y=>Math.abs(Y.c[0]-r-bt/2)<bt/2+Y.r+15&&Math.abs(Y.c[1]-o-bt/2)<bt/2+Y.r+15);if(l.length||u.length||v.length)for(let Y=0;Y<x;Y++)for(let j=0;j<x;j++)d[Y*x+j]=this.conform(r+(j-1)*f,o+(Y-1)*f,d[Y*x+j],l,u,v);let y=[],_=[],w=[],M=[],E=1e9,T=-1e9,S=(Y,j,lt)=>{let dt=(j+1)*x+Y+1,pt=d[dt],yt=d[dt-1]-d[dt+1],Pt=d[dt-x]-d[dt+x],qt=Math.hypot(yt,2*f,Pt);y.push(Y*f,pt-lt,j*f),_.push(yt/qt,2*f/qt,Pt/qt),w.push(Y*f/bt,1-j*f/bt),pt<E&&(E=pt),pt>T&&(T=pt)};for(let Y=0;Y<m;Y++)for(let j=0;j<m;j++)S(j,Y,0);for(let Y=0;Y<m-1;Y++)for(let j=0;j<m-1;j++){let lt=Y*m+j,dt=lt+1,pt=lt+m,yt=pt+1;j+Y&1?M.push(lt,pt,dt,dt,pt,yt):M.push(lt,pt,yt,lt,yt,dt)}let b=n?9:4,C=Y=>{let j=y.length/3;for(let lt=0;lt<m;lt++){let[dt,pt]=Y(lt);if(S(dt,pt,0),S(dt,pt,b),lt){let yt=j+2*lt;M.push(yt-2,yt-1,yt,yt,yt-1,yt+1,yt-2,yt,yt-1,yt,yt+1,yt-1)}}};C(Y=>[Y,0]),C(Y=>[Y,m-1]),C(Y=>[0,Y]),C(Y=>[m-1,Y]);let U=new se;U.setAttribute("position",new Et(y,3)),U.setAttribute("normal",new Et(_,3)),U.setAttribute("uv",new Et(w,2)),U.setIndex(M);let I=(this.full?[1024,512,256]:[512,256,128])[n],R=Y=>{let j=document.createElement("canvas");return j.width=j.height=Y,j},k=R(I),P=R(I>>1),L=k.getContext("2d"),A=P.getContext("2d",{willReadFrequently:!0}),F=l.filter(Y=>!Y[6]).map(Y=>[Y]);A.setTransform(1,0,0,1,0,0),Tf(L,vv(A,.5),I,r,o,bt,this.bezCiest?a.map(Y=>({...Y,transportation:[]})):a,F,n===0);let G=A.getImageData(0,0,I>>1,I>>1).data,W=(Y,j)=>{let lt=new Oe(Y);return j&&(lt.colorSpace=Me),lt.anisotropy=8,lt.wrapS=lt.wrapT=di,lt},K=this.osm?this.osm(t,e,n):null,tt=pv(W(k,!0),W(P,!1),this.mouths(l),K),B=new Gt(U,tt);B.receiveShadow=!0,g.add(B);let Q={G:g,osm:K,cx:t,cz:e,lod:n,g:d,m:x,st:f,mk:G,ms:I>>1,mat:tt,geo:U,mn:E,mx:T,trees:null,hs:[],po:a.flatMap(Y=>(Y.landcover||[]).filter(j=>j.t===3&&j.c==="farmland"&&j.x1>r&&j.x0<r+bt&&j.z1>o&&j.z0<o+bt).map(j=>({x0:j.x0,x1:j.x1,z0:j.z0,z1:j.z1,r:j.r[0],an:ih(j),f:j})))};return h?(Q.trees=h.trees,Q.imp=h.imp,Q.bld=h.bld,Q.hs=h.hs,Q.lp=h.lp,Q.bal=h.bal,Q.mo=h.mo,h.imp&&g.add(h.imp),h.bld&&g.add(h.bld),this.drop(h,!0)):this.objects(Q,a,l,u,p),this.ch.set(c,Q),this.scene.add(g),Q}drop(t,e){this.scene.remove(t.G),t.geo.dispose(),t.mat.map.dispose(),t.mat.userData.mask.value.dispose(),t.mat.dispose(),t.osm&&t.osm.dispose(),e||(t.imp&&t.imp.geometry.dispose(),t.bld&&t.bld.traverse(n=>{n.geometry&&n.geometry.dispose()}))}at(t,e){let n=Math.floor(t/bt),s=Math.floor(e/bt),r=this.ch.get(n+","+s);if(!r)return null;let o=(t-n*bt)/r.st+1,a=(e-s*bt)/r.st+1,l=Math.floor(o),c=Math.floor(a),h=o-l,u=a-c,p=r.g,g=r.m,f=c*g+l,m=(p[f]*(1-h)+p[f+1]*h)*(1-u)+(p[f+g]*(1-h)+p[f+g+1]*h)*u,x=r.ms,d=(Math.min(x-1,Math.floor((e-s*bt)/bt*x))*x+Math.min(x-1,Math.floor((t-n*bt)/bt*x)))*4;return[m,r.mk[d],r.mk[d+1],r.mk[d+2]]}riadky(t,e){let n=this.ch.get(Math.floor(t/bt)+","+Math.floor(e/bt));if(!n||!n.po)return null;let s=1e9,r=null;for(let o of n.po){if(t<o.x0-15||t>o.x1+15||e<o.z0-15||e>o.z1+15)continue;let a=o.r,l=!1;for(let h=0;h<a.length-2;h+=2)a[h+1]>e!=a[h+3]>e&&t<(a[h+2]-a[h])*(e-a[h+1])/(a[h+3]-a[h+1])+a[h]&&(l=!l);if(l)return o.an;let c=Math.hypot((o.x0+o.x1)/2-t,(o.z0+o.z1)/2-e);c<s&&(s=c,r=o.an)}return r}kraj(t,e,n){let s=this.t;return Bf(s.lat0-e/s.ky,s.lon0+t/s.kx,n+s.h0,Math.sin(t*.0017+1.1)*.6+Math.cos(e*.0021+t*6e-4)*.4)}y(t,e,n=0){let s=this.at(t,e);return s?s[0]:n}objects(t,e,n,s,r=[]){let{cx:o,cz:a}=t,l=o*bt,c=a*bt,h=Je(Se(o,a)+5),u=o+","+a;this.ch.set(u,t);let p=(I,R)=>I>=l&&I<l+bt&&R>=c&&R<c+bt,g=[],f=(I,R,k)=>{for(let P of n){if(P[6]===2)continue;let L=P[2]-P[0],A=P[3]-P[1],F=((I-P[0])*L+(R-P[1])*A)/(L*L+A*A||1e-9);if(F=F<0?0:F>1?1:F,Math.hypot(P[0]+L*F-I,P[1]+A*F-R)<k)return!0}for(let P of s)if(ar(P,I,R)<5)return!0;for(let P of this.world.plochy)if(ar(P,I,R)<2)return!0;return!1},m=(I,R,k,P,L)=>{if(!p(I,R))return;let A=this.at(I,R);if(A[2]>90||L&&A[1]<90||f(I,R,k===4?7.5:10))return;let F=h()*6.28,G=.78+h()*.4;this.up&&this.up.skr("strom",I,R)||r.length&&this.mosty.naMoste(r,I,R)||g.push([I,A[0]-.12,R,k,P,F,G])},x=7.4/Math.sqrt(this.dens),d=this.world.blocked(l+bt/2,c+bt/2,bt*.75);for(let I=0;I<bt/x;I++)for(let R=0;R<bt/x;R++){let k=l+(R+.1+h()*.8)*x,P=c+(I+.1+h()*.8)*x;if(!p(k,P)){h();continue}let L=this.at(k,P);if(L[3]<150)continue;let A=this.kraj(k,P,L[0]),F=(Math.sin(k*.006+1.3)+Math.cos(P*.0075))*.29+.5<A.p,G=this.at(k+(h()-.5)*14,P+(h()-.5)*14);G&&G[3]<100&&h()<.5?m(k,P,4,.7+h()*.8):m(k,P,h()<(F?.6+.4*A.p:.3*A.p)?A.i[h()*A.i.length|0]:A.l[h()*A.l.length|0],(F?.85:.8)+h()*.65)}if(h()<.45){let I=l+h()*bt,R=c+h()*bt,k=1+Math.floor(h()*h()*8),P=this.kraj(I,R,this.y(Math.min(l+bt-.1,I),Math.min(c+bt-.1,R))),L=P.m[h()*P.m.length|0];for(let A=0;A<k*2;A++){let F=h()*6.28,G=h()*(4+k*2.4);m(I+Math.cos(F)*G,R+Math.sin(F)*G,A<k?h()<.6?L:P.m[h()*P.m.length|0]:P.p===1?13:4,.6+h()*.6,!0)}}let v=[],y=this.kraj(l+100,c+100,this.y(l+100,c+100)),_=y.m[Se(o>>2,a>>2)%y.m.length];for(let I of t.po)for(let R of sh(I.f,l,c,bt)){let k=(P,L)=>[P*R.ca-L*R.sa,P*R.sa+L*R.ca];for(let P=R.x+5;P<R.x+R.L;P+=9){let L=Se(Math.round(P),Math.round(R.z));if(L%100<(R.h%4?9:34)){let[A,F]=k(P,R.z+.6);p(A,F)&&this.at(A,F)[1]>60&&m(A,F,L%11?4:y.m[L%y.m.length],L%11?.5+L%70/100:.6+L%50/100)}}if(R.id>=0&&Xi[R.id][4]==="balik")for(let P=R.x+20;P<R.x+R.L-15;P+=34)for(let L=R.z+14;L<R.z+R.W-10;L+=26){let A=Se(Math.round(P)+3,Math.round(L));if(A%10>5)continue;let[F,G]=k(P+A%12,L+(A>>4)%9);p(F,G)&&Math.abs(this.at(F,G)[1]-64-R.id*8)<3&&!f(F,G,9)&&v.push([F,this.at(F,G)[0],G,A%314/100])}}let w=new Set;for(let I of e)for(let R of I.waterway||[])if(!(R.t!==2||R.b==="tunnel"||R.c==="drain"||R.x1<l||R.x0>l+bt||R.z1<c||R.z0>c+bt))for(let k of R.r)for(let P=2;P<k.length;P+=2){let L=k[P]-k[P-2],A=k[P+1]-k[P-1],F=Math.hypot(L,A);for(let G=0;G<F;G+=7)for(let W of[-1,1]){let K=Se(Math.round(k[P-2]+G),Math.round(k[P-1])*W),tt=k[P-2]+L*G/F-A/F*W*(3.5+K%5+(R.c==="river"?14:0)),B=k[P-1]+A*G/F+L/F*W*(3.5+K%5+(R.c==="river"?14:0));K%10<6&&m(tt,B,K%3?4:y.v[(K>>>3)%y.v.length],.6+K%60/100)}}for(let I of e)for(let R of I.transportation||[]){if(R.t!==2||R.b||!(be[R.c]>=5&&be[R.c]<=8)||R.x1<l||R.x0>l+bt||R.z1<c||R.z0>c+bt||Se(Math.round(R.r[0][0]/400),Math.round(R.r[0][1]/400))%5>1)continue;let k=bi(R)/2+4.4;for(let P of R.r){let L=4;for(let A=2;A<P.length;A+=2){let F=P[A]-P[A-2],G=P[A+1]-P[A-1],W=Math.hypot(F,G)||1;for(;L<W;L+=_===8?9:14)for(let K of[-1,1]){let tt=P[A-2]+F*L/W-G/W*k*K,B=P[A-1]+G*L/W+F/W*k*K,Q=Se(Math.round(tt),Math.round(B));Q%8&&p(tt,B)&&this.at(tt,B)[3]<100&&m(tt,B,_,.7+Q%35/100,!0)}L-=W}}}let M={p:[],n:[],c:[],u:[]},E=[];for(let I of e)for(let R of I.poi||[])E.push([R.r[0][0],R.r[0][1]]);for(let I of e)for(let R of I.building||[]){if(R.t!==3||R.x1<l||R.x0>l+bt||R.z1<c||R.z0>c+bt)continue;let k=R.r[0],P=k.length/2-1;if(P<3)continue;let L=0,A=0;for(let tt=0;tt<P;tt++)L+=k[2*tt]/P,A+=k[2*tt+1]/P;if(!p(L,A))continue;let F=Math.round(L)+","+Math.round(A);if(w.has(F)||(w.add(F),this.world.buildings.some(tt=>ar(tt,L,A)<3)||f(L,A,5)||d&&d(L,A,1)))continue;{let tt=[];for(let B=0;B<P;B++)tt.push([k[2*B],k[2*B+1]]);if(this.world.podBudovou(tt,!0))continue}if(this.up&&this.up.skr("dom",L,A))continue;let G=this.over.find(tt=>Math.hypot(tt.x-L,tt.z-A)<5),W=Mv(M,k,P,G&&G.h?G.h:R.h||5,L,A,l,c,(tt,B)=>this.at(Math.min(l+bt-.01,Math.max(l,tt)),Math.min(c+bt-.01,Math.max(c,B)))[0],y,E.some(tt=>tt[0]>R.x0-3&&tt[0]<R.x1+3&&tt[1]>R.z0-3&&tt[1]<R.z1+3),G&&G.farba);W&&t.hs.push({g:k,n:P,ax:L,az:A,top:W,x0:R.x0,x1:R.x1,z0:R.z0,z1:R.z1});let K=Se(Math.round(L),Math.round(A));if(K%3===0&&g.length<4e3){let tt=K%628/100,B=11+K%7;m(L+Math.cos(tt)*B,A+Math.sin(tt)*B,K%5?y.o[(K>>>3)%y.o.length]:4,.5+K%40/100)}}t.bal=v;for(let[I,R,k,P]of v){let L=Math.cos(P),A=Math.sin(P),F=.72,G=.62,W=12,K=(B,Q)=>{let Y=B/W*6.2832,j=Math.cos(Y)*F;return[I-l+j*L-Q*G*A,R+F-.05+Math.sin(Y)*F,k-c+j*A+Q*G*L]},tt=(B,Q,Y,j,lt)=>{for(let dt of[B,Q,Y])M.p.push(...dt),M.n.push(...j),M.c.push(...lt),M.u.push(0,.1,0)};for(let B=0;B<W;B++){let Q=(B+.5)/W*6.2832,Y=[Math.cos(Q)*L,Math.sin(Q),Math.cos(Q)*A],j=K(B,-1),lt=K(B+1,-1),dt=K(B+1,1),pt=K(B,1);tt(j,dt,lt,Y,[.5,.39,.17]),tt(j,pt,dt,Y,[.5,.39,.17]);for(let yt of[-1,1]){let Pt=[I-l-yt*G*A,R+F-.05,k-c+yt*G*L],qt=K(B,yt),q=K(B+1,yt);yt>0?tt(Pt,qt,q,[-A,0,L],[.42,.32,.14]):tt(Pt,q,qt,[A,0,-L],[.42,.32,.14])}}}let T=[];for(let I of e)for(let R of I.transportation||[])if(!(R.t!==2||R.b||!(be[R.c]>=4&&be[R.c]<=8)||R.x1<l||R.x0>l+bt||R.z1<c||R.z0>c+bt))for(let k of R.r){let P=Se(Math.round(k[0]),Math.round(k[1]))%30;for(let L=2;L<k.length;L+=2){let A=k[L]-k[L-2],F=k[L+1]-k[L-1],G=Math.hypot(A,F)||1;for(;P<G&&T.length<36;P+=38){let W=bi(R)/2+1.3,K=k[L-2]+A*P/G-F/G*W,tt=k[L-1]+F*P/G+A/G*W;!p(K,tt)||f(K,tt,6)||T.some(B=>Math.hypot(B[0]-K,B[2]-tt)<24)||!t.hs.some(B=>K>B.x0-34&&K<B.x1+34&&tt>B.z0-34&&tt<B.z1+34)||t.hs.some(B=>K>B.x0-.6&&K<B.x1+.6&&tt>B.z0-.6&&tt<B.z1+.6)||T.push([K,this.at(K,tt)[0],tt,F/G,-A/G])}P-=G}}let S=(I,R)=>this.at(Math.min(l+bt-.01,Math.max(l,I)),Math.min(c+bt-.01,Math.max(c,R)))[0],b=this.up?T.filter(I=>!this.up.skr("lampa",I[0],I[2])):T,C=(t.lp=b).map(([I,R,k,P,L])=>{let A=(K,tt,B,Q,Y,j,lt)=>{let dt=Math.abs(Y-tt)>1;for(let[pt,yt]of dt?[[lt,0],[0,lt],[-lt,0],[0,-lt]]:[[0,1],[0,-1]]){let Pt=dt?[Math.sign(pt),0,Math.sign(yt)]:[0,yt,0],qt=dt?[[K+pt-yt,tt,B+yt+pt],[K+pt+yt,tt,B+yt-pt],[Q+pt+yt,Y,j+yt-pt],[Q+pt-yt,Y,j+yt+pt]]:[[K-L*lt,tt+yt*lt,B+P*lt],[K+L*lt,tt+yt*lt,B-P*lt],[Q+L*lt,Y+yt*lt,j-P*lt],[Q-L*lt,Y+yt*lt,j+P*lt]];for(let q of[0,1,2,0,2,3,2,1,0,3,2,0]){let he=qt[q];M.p.push(he[0]-l,he[1],he[2]-c),M.n.push(...Pt),M.c.push(.2,.21,.22),M.u.push(0,.1,0)}}};A(I,R-.3,k,I,R+6,k,.055),A(I,R+6,k,I+P*1.3,R+6.15,k+L*1.3,.09);let F=I+P*1.3,G=k+L*1.3,W=9;return[F-l,R+6.02,G-c,[S(F-W,G-W),S(F+W,G-W),S(F+W,G+W),S(F-W,G+W)]]}),U=new Ie;if(C.length&&U.add(aa(C)),M.p.length){let I=new se;I.setAttribute("position",new Et(M.p,3)),I.setAttribute("normal",new Et(M.n,3)),I.setAttribute("color",new Et(M.c,3)),I.setAttribute("wuv",new Et(M.u,3));let R=new Gt(I,this.wall);R.castShadow=R.receiveShadow=!0,U.add(R)}r.length&&this.mosty.kresli(U,r,l,c,p),t.mo=r.filter(I=>{let R=I.B[I.B.length>>1];return p(R[0],R[1])}),U.children.length&&(t.bld=U,t.G.add(U)),t.trees=g,g.length&&(t.imp=this.trees.impostors(g,l,c),t.G.add(t.imp)),this.vrstvy&&(t.imp&&t.imp.layers.set(Tn.stromy),t.bld&&t.bld.traverse(I=>I.layers.set(I.userData.most?0:Tn.domy)))}mouths(t){let e=t.filter(a=>a[6]===2);if(!e.length)return e;let n=t.filter(a=>a[6]!==2),s=(a,l)=>n.some(c=>Math.hypot(c[0]-a,c[1]-l)<.5||Math.hypot(c[2]-a,c[3]-l)<.5),r=[];for(let a of e)s(a[0],a[1])&&r.push([a[0],a[1]]),s(a[2],a[3])&&r.push([a[2],a[3]]);let o=a=>Math.min(1e9,...r.map(l=>Math.hypot((a[0]+a[2])/2-l[0],(a[1]+a[3])/2-l[1])));return e.filter(a=>o(a)<130).sort((a,l)=>o(a)-o(l)).slice(0,8)}hit(t,e,n,s,r,o,a=1.3){let l=Math.min(t,s)-a,c=Math.max(t,s)+a,h=Math.min(n,o)-a,u=Math.max(n,o)+a,p=[];for(let m=Math.floor(l/bt);m<=Math.floor(c/bt);m++)for(let x=Math.floor(h/bt);x<=Math.floor(u/bt);x++){let d=this.ch.get(m+","+x);if(d)for(let v of d.hs)v.x1>l&&v.x0<c&&v.z1>h&&v.z0<u&&p.push(v)}for(let m of this.world.buildings)m.c[0]+m.r>l&&m.c[0]-m.r<c&&m.c[1]+m.r>h&&m.c[1]-m.r<u&&p.push(m.box||(m.box={g:m.pts.flat().concat(m.pts[0]),n:m.pts.length,top:m.y+Math.max(1,m.l)*3.5+5.5}));if(!p.length)return!1;let g=Math.hypot(s-t,r-e,o-n),f=Math.ceil(g/.8);for(let m=0;m<=f;m++){let x=m/f,d=t+(s-t)*x,v=e+(r-e)*x,y=n+(o-n)*x;for(let _ of p){if(v>_.top+.8)continue;let w=!1,M=!1,E=_.g;for(let T=0;T<_.n;T++){let S=E[2*T],b=E[2*T+1],C=E[2*T+2],U=E[2*T+3];b>y!=U>y&&d<(C-S)*(y-b)/(U-b)+S&&(w=!w);let I=C-S,R=U-b,k=Math.max(0,Math.min(1,((d-S)*I+(y-b)*R)/(I*I+R*R||1e-9)));Math.hypot(S+I*k-d,b+R*k-y)<a&&(M=!0)}if(w||M)return!0}}return!1}farInit(){let t=this.fN=401,e=new se,n=[];this.fU=new Float32Array(t);for(let s=0;s<t;s++){let r=s/(t-1)*2-1;this.fU[s]=Math.sign(r)*(7e3*Math.abs(r)+29e3*r*r)}e.setAttribute("position",new ke(new Float32Array(t*t*3),3)),e.setAttribute("normal",new ke(new Float32Array(t*t*3),3));for(let s=0;s<t-1;s++)for(let r=0;r<t-1;r++){let o=s*t+r;n.push(o,o+t,o+1,o+1,o+t,o+t+1)}e.setIndex(n),this.far=new Gt(e,mv()),this.far.frustumCulled=!1,this.far.visible=!1,this.scene.add(this.far),this.fC=null,this.fJob=null}farUpdate(t,e){if(this.fJob){let c=performance.now();for(;performance.now()-c<(this.fast?40:3);)if(this.fJob.next().done){this.fJob=null;break}return}let n=Math.round(t/1500)*1500,s=Math.round(e/1500)*1500;if(this.fC&&this.fC[0]===n&&this.fC[1]===s&&!this.fRe)return;let r=this.t,o=[],a=[],l=!1;for(let[c,h,u,p]of[[10,36e3,o,"dem"],[12,9e3,o,"dem"],[12,9e3,a,"vec"],[9,36e3,a,"vec"]])for(let g=Math.floor(r.tx(n-h,c));g<=Math.floor(r.tx(n+h,c));g++)for(let f=Math.floor(r.ty(s-h,c));f<=Math.floor(r.ty(s+h,c));f++){let m=r[p](c,g,f);u.push(m),m.ok||(l=!0)}l||(this.fC=[n,s],this.fRe=!1,this.fJob=this.farBuild(n,s,a))}*farBuild(t,e,n){let s=this.fN,r=this.fU,o=this.t,a={};for(let[M,E,T]of[[9,36e3,1024],[12,9e3,2048]]){let S=document.createElement("canvas");S.width=S.height=T;let b=S.getContext("2d",{willReadFrequently:!0}),C=T/(2*E),U={fill(){},save(){},restore(){},clip(){},transform(){},fillRect(){}};b.fillStyle="#5a7030",b.fillRect(0,0,T,T),b.setTransform(C,0,0,C,(E-t)*C,(E-e)*C);let I=P=>n.filter(L=>L.ok===1&&L.z===M).flatMap(L=>L.data[P]||[]),R=(P,L)=>{b.fillStyle=L,b.fill(Mi(P),"evenodd")},k=0;for(let P of I("landuse"))P.t===3&&(P.c==="residential"?R(P,"#76784f"):(P.c==="industrial"||P.c==="quarry"||P.c==="commercial")&&R(P,"#98948a"));yield;for(let P of I("landcover"))P.t===3&&P.c==="farmland"&&(M===12?rh(b,U,P,Math.max(t-E,P.x0),Math.max(e-E,P.z0),Math.min(2*E,Math.max(P.x1-P.x0,P.z1-P.z0)),!1):R(P,["#8a8a42","#96904c","#6f7f36"][Math.abs(Math.round(P.x0))%3]),++k%40===0&&(yield));yield;for(let P of I("landcover"))P.t===3&&(P.c==="wood"?R(P,"#2a3a1c"):P.c==="rock"&&R(P,"#8b877c"));if(yield,M===12){b.lineCap="round";for(let P of I("transportation"))P.t===2&&be[P.c]>=5&&P.b!=="tunnel"&&(b.strokeStyle="#77756e",b.lineWidth=Math.max(9,be[P.c]),b.stroke(Mi(P)));for(let P of I("waterway"))P.t===2&&P.c==="river"&&(b.strokeStyle="#0000ff",b.lineWidth=12,b.stroke(Mi(P)))}for(let P of I("water"))P.t===3&&R(P,"#0000ff");yield,a[M]={c:S,d:b.getImageData(0,0,T,T).data,R:E,S:T},yield}let l=(M,E,T)=>{let S=Math.min(M.S-1,Math.max(0,Math.floor((E-t+M.R)/(2*M.R)*M.S)));return(Math.min(M.S-1,Math.max(0,Math.floor((T-e+M.R)/(2*M.R)*M.S)))*M.S+S)*4},c=new Float32Array(s*s),h=new Float64Array(s),u=new Float64Array(s);for(let M=0;M<s;M++)h[M]=o.tx(t+r[M],10)*512-.5,u[M]=o.tx(t+r[M],12)*512-.5;let p=(M,E,T)=>{let S=Math.floor(E),b=Math.floor(T),C=E-S,U=T-b,I=(R,k)=>{let P=o.d.get(M+"/"+(R>>9)+"/"+(k>>9));return P&&P.ok===1?P.data.h[(k&511)*512+(R&511)]:NaN};return(I(S,b)*(1-C)+I(S+1,b)*C)*(1-U)+(I(S,b+1)*(1-C)+I(S+1,b+1)*C)*U};for(let M=0;M<s;M++){let E=e+r[M],T=o.ty(E,10)*512-.5,S=o.ty(E,12)*512-.5;for(let b=0;b<s;b++){let C=Math.abs(r[b])<8800&&Math.abs(r[M])<8800,U=C?p(12,u[b],S):p(10,h[b],T);U!==U&&(U=p(10,h[b],T)),U!==U&&(U=0);let I=C?a[12]:a[9],R=l(I,t+r[b],E);I.d[R]===42&&I.d[R+1]===58&&(U+=9+Se(b+t,M+e)%5),c[M*s+b]=U}M%6===5&&(yield)}let g=this.far.geometry,f=g.attributes.position.array.slice(),m=g.attributes.normal.array.slice();for(let M=0;M<s;M++){for(let E=0;E<s;E++){let T=M*s+E,S=Math.max(0,E-1),b=Math.min(s-1,E+1),C=Math.max(0,M-1),U=Math.min(s-1,M+1),I=(c[M*s+S]-c[M*s+b])/(r[b]-r[S]),R=(c[C*s+E]-c[U*s+E])/(r[U]-r[C]),k=Math.hypot(I,1,R),P=Math.hypot(r[E],r[M]);f[3*T]=r[E],f[3*T+1]=c[T]-2-P*P/12742e3,f[3*T+2]=r[M],m[3*T]=I/k,m[3*T+1]=1/k,m[3*T+2]=R/k}M%40===39&&(yield)}let x=[],d=(M,E)=>{let T=P=>{let L=Math.abs(P),A=(-7e3+Math.sqrt(7e3*7e3+4*29e3*L))/58e3;return(Math.sign(P)*A+1)/2*(s-1)},S=T(M),b=T(E),C=Math.min(s-2,Math.floor(S)),U=Math.min(s-2,Math.floor(b)),I=S-C,R=b-U,k=U*s+C;return(c[k]*(1-I)+c[k+1]*I)*(1-R)+(c[k+s]*(1-I)+c[k+s+1]*I)*R},v=this.full?7500:5500,y=this.full?34:40,_=[];if(this.dens>.6)for(let M=-Math.floor(v/y)*y;M<v;M+=y){for(let E=-Math.floor(v/y)*y;E<v;E+=y){let T=Se(Math.round((t+E)/y),Math.round((e+M)/y)),S=E+T%y,b=M+(T>>>8)%y,C=l(a[12],t+S,e+b),U=a[12].d,I=S*S+b*b;if(I>v*v)continue;if(U[C]===118&&U[C+1]===120){(T>>>6)%10<7&&_.push([S,d(S,b)-2.6-I/12742e3,b,(T>>>3)%628/100,(T>>>9)%100/100,(T>>>13)%100/100,.8+(T>>>17)%60/100]);continue}if(U[C]!==42||U[C+1]!==58||I>25e6&&T%2)continue;let R=d(S,b)-13-(S*S+b*b)/12742e3;x.push([t+S,R,e+b,(k=>(Math.sin((t+S)*.006+1.3)+Math.cos((e+b)*.0075))*.29+.5<k.p?k.i[(T>>>4)%k.i.length]:k.l[(T>>>4)%k.l.length])(this.kraj(t+S,e+b,R+13)),1.25+(T>>>12)%60/100,T%628/100,.7+(T>>>16)%30/100])}Math.round(M/y)%20===0&&(yield)}this.farT&&(this.scene.remove(this.farT),this.farT.geometry.dispose()),this.farT=this.trees.impostors(x,t,e,!0),this.farT.position.set(t,0,e),this.scene.add(this.farT),this.vrstvy&&this.farT.layers.set(Tn.stromy),this.farH&&(this.scene.remove(this.farH),this.farH.geometry.dispose());{let M=new _i,E=new Float32Array(_.length*4),T=new Float32Array(_.length*4);_.forEach((S,b)=>{E.set(S.slice(0,4),b*4),T.set([S[4],S[5],0,S[6]],b*4)}),M.setAttribute("position",this.fh.p),M.setAttribute("normal",this.fh.n),M.setAttribute("ro",this.fh.c),M.setAttribute("ia",new mn(E,4)),M.setAttribute("ib",new mn(T,4)),M.instanceCount=_.length,this.farH=new Gt(M,this.fh.m),this.farH.frustumCulled=!1,this.farH.position.set(t,0,e),this.scene.add(this.farH)}let w=M=>{let E=new Oe(M);return E.colorSpace=Me,E.anisotropy=8,E};for(let[M,E]of[[Be.uFa,12],[Be.uFb,9]])M.value&&M.value.dispose(),M.value=w(a[E].c);Be.uFc.value.set(t,e),g.attributes.position.array.set(f),g.attributes.normal.array.set(m);for(let M of["position","normal"])g.attributes[M].needsUpdate=!0;this.far.position.set(t,0,e),this.far.visible=!0}lodOf(t,e){let n=this.full?[340,1e3]:[420,900],s=60;return e===0&&t<n[0]+s||t<n[0]?0:e===1&&t<n[1]+s||t<n[1]?1:2}eff(t,e,n){let s=n;for(let r of this.way||[]){if(r[2]>(this.ah||0))break;let o=Math.hypot(t-r[0],e-r[1]);o<420&&(s=Math.min(s,o+Math.max(0,r[2]-(this.full?850:500))))}return s}update(t,e,n,s){Be.uT.value+=s,Be.uSun.value.copy(n.dir),Be.uSunC.value.copy(n.u.sunC.value),Be.uZen.value.copy(n.u.zen.value),Be.uHor.value.copy(n.u.hor.value),Be.uNight.value=n.night,Be.uSvit.value=vf(n.hour??12),xf(n.night),Be.uCam.value.copy(t);let r=Math.ceil(this.range/bt)+1,o=Math.floor(e.x/bt),a=Math.floor(e.z/bt),l=[],c=this.range-40,h=0;for(let m=-r;m<=r;m++)for(let x=-r;x<=r;x++){let d=(o+m+.5)*bt,v=(a+x+.5)*bt,y=Math.hypot(d-e.x,v-e.z);if(y>this.range+100)continue;let _=this.ch.get(o+m+","+(a+x)),w=this.eff(d,v,y),M=this.lodOf(w,_?_.lod:-1);_?(_.G.visible=!0,_.lod!==M&&l.push([w+(M>_.lod?12e3:w<900?700:2500),o+m,a+x,M])):(h++,c=Math.min(c,Math.max(0,y-145)),l.push([w,o+m,a+x,M]))}let u=new Set;for(let m of this.way||[]){if(m[2]>this.ah){m[2]%900===0&&(this.t.vec(14,Math.floor(this.t.tx(m[0],14)),Math.floor(this.t.ty(m[1],14))),this.t.dem(14,Math.floor(this.t.tx(m[0],14)),Math.floor(this.t.ty(m[1],14))));continue}for(let x=-2;x<=2;x++)for(let d=-2;d<=2;d++){let v=Math.floor(m[0]/bt)+x,y=Math.floor(m[1]/bt)+d,_=v+","+y;if(u.has(_))continue;let w=Math.hypot((v+.5)*bt-e.x,(y+.5)*bt-e.z);if(w<=this.range+100)continue;u.add(_);let M=this.ch.get(_);M?M.G.visible=!1:l.push([w+1500,v,y,2])}}l.sort((m,x)=>m[0]-x[0]);let p=performance.now(),g=this.fast?60:5,f=0;for(let[,m,x,d]of l)if(this.build(m,x,d)&&f++,performance.now()-p>g)break;this.miss=h,Be.uHole.value=Math.max(0,c),this.trees.u.uHole.value=Be.uHole.value;for(let[m,x]of this.ch)Math.hypot((x.cx+.5)*bt-e.x,(x.cz+.5)*bt-e.z)>this.range+350&&!u.has(m)&&(this.drop(x),this.ch.delete(m));this.farUpdate(e.x,e.z),(this.pr=(this.pr||0)+s)>10&&(this.pr=0,this.t.prune(e.x,e.z,4.6)),f&&(this.trees.last=null)}osmKrytie(t){Be.uOsmK.value=t}reset(){for(let t of this.ch.values())this.drop(t);this.ch.clear()}ready(t){return this.miss===0||this.miss<12}};function vv(i,t){let e=i.setTransform.bind(i),n=i.fillRect.bind(i),s=!0;return new Proxy(i,{get(r,o){if(o==="setTransform")return(l,c,h,u,p,g)=>{s=l===1&&p===0,e(l*t,c*t,h*t,u*t,p*t,g*t)};let a=r[o];return typeof a=="function"?a.bind(r):a},set(r,o,a){return r[o]=a,!0}})}var Wf=[[.33,.1,.05],[.3,.085,.045],[.26,.09,.05],[.36,.13,.07],[.17,.1,.07]],yv=[[.1,.095,.09],[.13,.05,.035],[.07,.085,.075],[.16,.12,.09],[.24,.075,.045],[.09,.075,.065]],Xf=[[.7,.66,.54],[.74,.7,.62],[.68,.56,.34],[.62,.55,.4],[.72,.62,.44],[.56,.6,.5]],qf=[[.62,.55,.4],[.66,.62,.54],[.55,.47,.33],[.6,.44,.32],[.5,.53,.44],[.68,.66,.6],[.58,.5,.42],[.45,.36,.28]],_v=[[.24,.075,.045],[.19,.06,.04],[.1,.095,.09],[.16,.09,.06],[.28,.1,.055]];function Mv(i,t,e,n,s,r,o,a,l,c,h,u){let p=Se(Math.round(s*2),Math.round(r*2)),g=1+p%97,f=u||(c.p>.7&&c.m[0]!==11&&p%6===0?[.24,.13,.07]:c.m[0]===11||c.p<.1?Xf[p%Xf.length]:qf[p%qf.length]),m=c.p>.7&&c.m[0]!==11,x=m?yv:c.p<.1||c.m[0]===11?Wf:_v,d=x[(p>>>4)%x.length],v=0,y=1e9,_=-1e9,w=0,M=1,E=0;for(let k=0;k<e;k++){let P=t[2*k],L=t[2*k+1],A=t[2*k+2],F=t[2*k+3],G=Math.hypot(A-P,F-L),W=l(P,L);v+=P*F-A*L,y=Math.min(y,W),_=Math.max(_,W),G>w&&(w=G,M=(A-P)/G,E=(F-L)/G)}let T=v>0?1:-1;if(v=Math.abs(v)/2,v<8)return 0;let S=v<420&&n<=9&&e<=14,b=v<28?2.4:n<=5.01?S?3.3+p%3*1.3:4.5+p%3:S?n-1.5:n,C=y-.6,U=Math.max(_,y+.3)+b,I=(k,P,L,A,F,G,W)=>{let K=[P[0]-k[0],P[1]-k[1],P[2]-k[2]],tt=[L[0]-k[0],L[1]-k[1],L[2]-k[2]],B=[K[1]*tt[2]-K[2]*tt[1],K[2]*tt[0]-K[0]*tt[2],K[0]*tt[1]-K[1]*tt[0]],Q=Math.hypot(...B)||1;for(let[Y,j]of[[k,F],[P,G],[L,W]])i.p.push(Y[0]-o,Y[1],Y[2]-a),i.n.push(B[0]/Q,B[1]/Q,B[2]/Q),i.c.push(...A),i.u.push(...j)};for(let k=0;k<e;k++){let P=[t[2*k],t[2*k+1]],L=[t[2*k+2],t[2*k+3]];T>0&&([P,L]=[L,P]);let A=Math.hypot(L[0]-P[0],L[1]-P[1]),F=Math.max(1,Math.round(A/2.9))*2.9,G=C-_,W=v<28||A<2.2?0:g,K=[[P[0],C,P[1]],[L[0],C,L[1]],[L[0],U,L[1]],[P[0],U,P[1]]],tt=[[0,G,W],[F,G,W],[F,b,W],[0,b,W]];I(K[0],K[1],K[2],f,tt[0],tt[1],tt[2]),I(K[0],K[2],K[3],f,tt[0],tt[2],tt[3])}let R=[0,0,0];if(S){let k=1e9,P=-1e9,L=1e9,A=-1e9;for(let he=0;he<e;he++){let Ot=t[2*he]*M+t[2*he+1]*E,Wt=-t[2*he]*E+t[2*he+1]*M;k=Math.min(k,Ot),P=Math.max(P,Ot),L=Math.min(L,Wt),A=Math.max(A,Wt)}A-L>P-k&&([M,E]=[-E,M],[k,P,L,A]=[L,A,-P,-k]);let F=v<28?.25:.5,G=(A-L)/2*((m?.86:x===Wf?.55:.62)+p%4*.09),W=(L+A)/2,K=(A-L)/2+F,tt=F*G/((A-L)/2),B=(he,Ot,Wt)=>[he*M-Ot*E,Wt,he*E+Ot*M],Q=p%5===0?Math.min(K,(P-k)/2):0,Y=B(k-(Q?-Q:F),W,U+G),j=B(P+(Q?-Q:F),W,U+G),lt=B(k-F,W-K,U-tt),dt=B(P+F,W-K,U-tt),pt=B(k-F,W+K,U-tt),yt=B(P+F,W+K,U-tt),Pt=[0,0,0],qt=[0,K,0];I(dt,lt,Y,d,Pt,Pt,qt),I(dt,Y,j,d,Pt,qt,qt),I(pt,yt,j,d,Pt,Pt,qt),I(pt,j,Y,d,Pt,qt,qt);let q=[.3,.27,.22];if(I(lt,dt,j,q,R,R,R),I(lt,j,Y,q,R,R,R),I(yt,pt,Y,q,R,R,R),I(yt,Y,j,q,R,R,R),Q)I(lt,pt,Y,d,Pt,Pt,qt),I(yt,dt,j,d,Pt,Pt,qt);else{let he=B(k,W-K+F,U),Ot=B(k,W+K-F,U),Wt=B(k,W,U+G-.02),Ft=B(P,W-K+F,U),de=B(P,W+K-F,U),Ht=B(P,W,U+G-.02);I(he,Ot,Wt,f,R,R,R),I(de,Ft,Ht,f,R,R,R)}if(v>60){let[he,,Ot]=B((k+P)/2+1.2,W+K*.35,0),Wt=U+G*.5;Yf(I,he,Ot,.32,Wt,U+G+.7,[.3,.13,.09])}}else{let k=[];for(let L=0;L<e;L++)k.push(new ie(t[2*L],t[2*L+1]));let P=v>1500?[.3,.31,.32]:[.24,.235,.225];for(let L of as.triangulateShape(k,[])){let A=L.map(G=>[k[G].x,U-.02,k[G].y]);(A[1][0]-A[0][0])*(A[2][2]-A[0][2])-(A[1][2]-A[0][2])*(A[2][0]-A[0][0])>0?I(A[0],A[2],A[1],P,R,R,R):I(A[0],A[1],A[2],P,R,R,R)}}if(h&&v>60){let[k,P]=[s+M*w*.42,r+E*w*.42],L=U+13;Yf(I,k,P,2.4,C,L,[.68,.65,.56]);let A=2.8;for(let[F,G,W,K]of[[-A,-A,A,-A],[A,-A,A,A],[A,A,-A,A],[-A,A,-A,-A]])I([k+W,L,P+K],[k+F,L,P+G],[k,L+11,P],[.12,.17,.13],R,R,R)}return S?U+3.2:U}function Yf(i,t,e,n,s,r,o){let a=[0,0,0];for(let[c,h,u,p]of[[-n,-n,n,-n],[n,-n,n,n],[n,n,-n,n],[-n,n,-n,-n]]){let g=[t+u,s,e+p],f=[t+c,s,e+h],m=[t+c,r,e+h],x=[t+u,r,e+p];i(g,f,m,o,a,a,a),i(g,m,x,o,a,a,a)}let l=(c,h)=>[t+c*n,r,e+h*n];i(l(-1,-1),l(-1,1),l(1,1),o,a,a,a),i(l(-1,-1),l(1,1),l(1,-1),o,a,a,a)}var Xr=[{l:4.2},{l:4.7},{l:5.6},{l:8.5},{l:11.8}],fs=[15330028,12172738,2764081,6120555,10231583,2047866,3104575,13218426,8006172,4157338],us=16777215,Nn=1054235,bv=855310,Kn=1776670;function Aa(i,t,e,n=.32){for(let s of[-1,1])for(let r of e)i.rod([s*(t-.2),n,r],[s*(t+.005),n,r],n,bv,14),i.rod([s*(t+.005),n,r],[s*(t+.012),n,r],n*.6,9343636,10)}function vh(i,t,e,n,s=0){let r=t.length;for(let a=0;a<r;a++){let[l,c]=t[a],[h,u]=t[(a+1)%r],p=g=>e-s*Math.max(0,g-.9);i.quad([-p(c),c,l],[-p(u),u,h],[p(u),u,h],[p(c),c,l],n)}let o=[t.reduce((a,l)=>a+l[0],0)/r,t.reduce((a,l)=>a+l[1],0)/r];for(let a of[-1,1])for(let l=0;l<r;l++){let[c,h]=t[l],[u,p]=t[(l+1)%r],g=d=>a*(e-s*Math.max(0,d-.9)),f=[g(h),h,c],m=[g(p),p,u],x=[g(o[1]),o[1],o[0]];a>0?i.tri(x,f,m,n):i.tri(x,m,f,n)}}function jf(i){let t=new ge,e=i?2.35:2.1,n=.88,s=i?e-.12:e-.35;vh(t,[[-e,.32],[-e,.68],[-e+.12,.8],[-.98,.98],[e-.06,1],[e,.75],[e,.32]],n,us),vh(t,[[-1,.95],[-.32,1.42],[s-.55,1.46],[s,.98]],n-.03,us,.24);let r=(o,a,l)=>[l*(n-.02-.24*Math.max(0,a-.9)),a,o];for(let o of[-1,1]){let a=[r(-.86,1.01,o),r(s-.14,1.01,o),r(s-.6,1.38,o),r(-.32,1.38,o)];o>0?t.quad(a[1],a[0],a[3],a[2],Nn):t.quad(...a,Nn),t.box(o*(n-.05),1.18,.32,.06,.4,.06,us),t.box(o*(n+.06),1.03,-.72,.14,.1,.08,Kn)}t.quad([.74,1.01,-.95],[-.74,1.01,-.95],[-.68,1.385,-.4],[.68,1.385,-.4],Nn),t.quad([-.72,1.03,s+0],[.72,1.03,s+0],[.66,1.4,s-.52],[-.66,1.4,s-.52],Nn),t.box(0,.36,-e,1.7,.16,.08,Kn).box(0,.36,e,1.7,.16,.08,Kn).box(0,.56,-e-.005,.8,.12,.03,Kn).box(0,.5,e+.01,.5,.11,.02,us);for(let o of[-1,1])t.box(o*.66,.66,-e+0,.32,.13,.06,16053486).box(o*.7,.78,e-.02,.24,.16,.06,11541524);return Aa(t,n,[-1.32,1.3]),t.build()}function Sv(){let i=new ge,t=.98;vh(i,[[-2.8,.4],[-2.8,.95],[-2.2,1.25],[-1.55,2.2],[2.75,2.25],[2.8,.4]],t,us),i.quad([.86,1.32,-2.17],[-.86,1.32,-2.17],[-.84,2.08,-1.65],[.84,2.08,-1.65],Nn);for(let e of[-1,1])i.box(e*.985,1.68,-1.05,.02,.56,.8,Nn).box(e*1.08,1.45,-1.75,.16,.3,.1,Kn).box(e*.75,.86,-2.79,.3,.2,.06,16053486).box(e*.88,1.15,2.8,.14,.5,.04,11541524);return i.box(0,.45,-2.8,1.9,.25,.1,Kn).box(0,.45,2.8,1.9,.2,.1,Kn),Aa(i,t,[-1.85,1.75],.35),i.build()}function Ev(){let i=new ge;i.box(0,2.15,.95,2.45,2.5,6.3,15263972).box(0,.85,.6,.9,.2,7,Kn).box(0,1.75,-3.35,2.3,2.1,1.7,us).box(0,2.15,-4.21,2.05,.85,.04,Nn).box(0,.75,-4.2,2.3,.35,.12,Kn);for(let t of[-1,1])i.box(t*1.16,2.1,-3.55,.02,.7,.8,Nn).box(t*1.3,2.1,-4.1,.2,.5,.12,Kn).box(t*.85,.98,-4.23,.35,.18,.05,16053486).box(t*1,.9,4.12,.3,.16,.05,11541524);return Aa(i,1.2,[-3.2,1.9,2.95],.48),i.build()}function wv(){let i=new ge,t=1.27;i.box(0,1.75,0,2.54,2.75,11.8,us).box(0,.45,0,2.5,.2,11.7,Kn).box(0,1.95,-5.905,2.3,1.5,.03,Nn).box(0,2.1,5.905,2.1,1.1,.03,Nn).box(0,2.92,-5.91,1.5,.24,.03,14191134);for(let e of[-1,1]){for(let n=0;n<7;n++)i.box(e*1.275,2.1,-4.6+n*1.55,.02,1.05,1.4,Nn);i.box(e*1,.85,-5.91,.35,.2,.04,16053486).box(e*1.1,1,5.91,.2,.4,.04,11541524)}for(let e of[-4.9,.6])i.box(1.28,1.6,e,.025,2.1,1.1,Nn);return Aa(i,t,[-3.3,2.7],.48),i.build()}var lr=class{constructor(t,e,n=!0){this.scene=t,this.max=e,this.mat=new gn({vertexColors:!0,roughness:.35,metalness:.25}),this.m=[jf(!1),jf(!0),Sv(),Ev(),wv()].map(o=>{let a=new wn(o,this.mat,e);return a.count=0,a.frustumCulled=!1,a.castShadow=n,a.receiveShadow=!0,a.setColorAt(0,new zt(1,1,1)),t.add(a),a});let s=new ge;for(let o of[-1,1])s.box(o*.66,.66,0,.3,.14,.02,16774095);let r=new ge;for(let o of[-1,1])r.box(o*.7,.8,0,.24,.14,.02,16720400);this.lm=[s,r].map(o=>{let a=new wn(o.build(),new Le({vertexColors:!0,fog:!1}),e*2);return a.count=0,a.frustumCulled=!1,t.add(a),a}),this.sv=gf(t,e),this._m=new te,this._q=new Fe,this._e=new Ye(0,0,0,"YXZ"),this._p=new X,this._1=new X(1,1,1),this._c=new zt}draw(t,e,n,s,r){this.sv.zac(e,n);let o=this.m.map(()=>0),a=new X,l=0;for(let c of t){if(o[c.k]>=this.max)continue;let h=o[c.k]++,u=this.m[c.k];if(this._q.setFromEuler(this._e.set(c.p||0,c.a,0)),this._m.compose(this._p.set(c.x-e,c.y,c.z-n),this._q,this._1),u.setMatrixAt(h,this._m),u.setColorAt(h,this._c.setHex(c.c)),s&&!c.off&&l<this.max*2){let p=Xr[c.k].l/2+.03,g=-Math.sin(c.a),f=-Math.cos(c.a),m=r?r.x-c.x:1,x=r?r.z-c.z:1;m*m+x*x<14e5&&(this._m.compose(a.set(c.x-e+g*p,c.y,c.z-n+f*p),this._q,this._1),this.sv.auto(this._m,c.x-e,c.y+(c.k>1?.2:0),c.z-n,g,f,p+.05,m,x));for(let[d,v]of[[0,1],[1,-1]])this._m.compose(a.set(c.x-e+g*p*v,c.y+(c.k>1?.2:0),c.z-n+f*p*v),this._q,this._1),this.lm[d].setMatrixAt(l,this._m);l++}}this.sv.hotovo(),this.m.forEach((c,h)=>{c.count=o[h],c.position.set(e,0,n),c.instanceMatrix.needsUpdate=!0,c.instanceColor.needsUpdate=!0}),this.lm.forEach(c=>{c.count=l,c.position.set(e,0,n),c.instanceMatrix.needsUpdate=!0})}clear(){this.sv.zac(0,0),this.sv.hotovo();for(let t of[...this.m,...this.lm])t.count=0}};var Tv={green:[.36,.47,.3],yellow:[.66,.56,.3],white:[.72,.71,.67],red:[.5,.2,.15],blue:[.3,.4,.55],brown:[.4,.3,.2],grey:[.5,.5,.49],gray:[.5,.5,.49],orange:[.68,.42,.22],pink:[.68,.5,.47],beige:[.66,.6,.48]},Ra=class{constructor(t,e,n){Object.assign(this,{scene:t,net:e,land:n}),this.d=new Map,n.okolie=this,this.fl=new lr(t,60)}reset(){for(let t of this.d.values())t.G&&this.scene.remove(t.G);this.d.clear(),this.fl.clear(),this.land.extra=null,this.land.over=[]}near(t,e,n,s){let r=[];for(let o in t){if(this.d.has(o))continue;let a=this.net.stations.find(h=>h.name===o);if(!a||Math.hypot(a.x-e,a.z-n)>s)continue;let l={},c=this.net.gen;this.d.set(o,l),r.push(fetch(t[o]).then(h=>{if(!h.ok)throw new Error(h.status);return h.json()}).then(h=>{c===this.net.gen&&this.d.get(o)===l&&(l.d=h,this.prep(l,h))}).catch(()=>{l.bad=!0}))}return Promise.all(r)}obnov(){for(let t of this.d.values())t.G&&(this.scene.remove(t.G),t.G.traverse(e=>e.geometry&&e.geometry.dispose()),t.G=null,t.vr=0)}xy(t){return[this.net.X(t[0]),this.net.Z(t[1])]}prep(t,e){let n=this.land.extra||(this.land.extra={landuse:[],transportation:[]}),s=(r,o,a)=>{let l=new Float32Array(r.length*2),c=1e9,h=-1e9,u=1e9,p=-1e9;return r.forEach((g,f)=>{l[2*f]=g[0],l[2*f+1]=g[1],c=Math.min(c,g[0]),h=Math.max(h,g[0]),u=Math.min(u,g[1]),p=Math.max(p,g[1])}),{t:o,c:a,s:"",b:"",h:0,r:[l],x0:c,x1:h,z0:u,z1:p}};for(let r of e.parkoviska||[])n.landuse.push(s(r.p.map(o=>this.xy(o)),3,r.povrch==="strk"?"parking_strk":"parking"));for(let r of e.chodniky||[])n.transportation.push(s(r.p.map(o=>this.xy(o)),2,"chodnik"));for(let r of e.budovy||[]){let[o,a]=this.xy(r.p);this.land.over.push({x:o,z:a,farba:Tv[r.farba],h:r.poschodia?r.poschodia*3:0})}}build(t){let e=t.d,n=this.net.stations.find(f=>f.name===e.nazov),s=t.G=new Ie,r=new ge,o=n.x,a=n.z,l=(f,m)=>this.land.y(f,m,0),c=[],h=f=>{let[m,x]=this.xy(f);return[m,l(m,x),x]};s.position.set(o,0,a),t.cars=[],t.ed=[];let u=(f,m,x,d,v,y)=>{let _=this.land.up&&this.land.up.skr(f,m,d);return _||t.ed.push({d:f,x:m,y:x-.2,z:d,r:v,h:y}),!_};for(let f of e.parkoviska||[]){let m=f.p.map(S=>this.xy(S)),x=m.length-1,d=0,v=[1,0],y=m[0];for(let S=0;S<x;S++){let b=m[S+1][0]-m[S][0],C=m[S+1][1]-m[S][1],U=Math.hypot(b,C);U>d&&(d=U,v=[b/U,C/U],y=m[S])}let _=[-v[1],v[0]],w=(S,b)=>{let C=!1;for(let U=0;U<x;U++){let[I,R]=m[U],[k,P]=m[U+1];R>b!=P>b&&S<(k-I)*(b-R)/(P-R)+I&&(C=!C)}return C},M=Je(Se(Math.round(m[0][0]),Math.round(m[0][1]))),E=0,T=f.auta??55;for(let S of[1,-1])for(let b=3;b<60;b+=E++%2?11:5.6){let C=!1;for(let U=1.6;U<d-1;U+=2.75){let I=y[0]+v[0]*U+_[0]*b*S,R=y[1]+v[1]*U+_[1]*b*S,k=(P,L)=>w(I+v[0]*P+_[0]*L,R+v[1]*P+_[1]*L);if(k(1,2.3)&&k(-1,2.3)&&k(1,-2.3)&&k(-1,-2.3)){if(C=!0,f.povrch!=="strk"&&!f.bezCiar)for(let P of[-1.37,1.37]){let L=[I+v[0]*P,R+v[1]*P],A=[_[0]*2.4,_[1]*2.4],F=[v[0]*.06,v[1]*.06],G=(K,tt)=>{let B=L[0]+A[0]*K+F[0]*tt,Q=L[1]+A[1]*K+F[1]*tt;return[B-o,l(B,Q)+.03,Q-a]},W=[G(-1,-1),G(1,-1),G(1,1),G(-1,1)];r.quad(...W,14211282),r.quad(...W.reverse(),14211282)}if(M()<.62&&t.cars.length<55&&T-- >0){let P=M();t.cars.push({k:P<.5?0:P<.9?1:2,x:I+(M()-.5)*.3,z:R+(M()-.5)*.5,y:l(I,R)+.02,a:Math.atan2(-_[0],-_[1])+(M()<.75?0:Math.PI)+(M()-.5)*.05,c:fs[M()*fs.length|0],off:!0})}}}if(!C&&b>14)break}}for(let f of e.zastavky||[]){let[m,x,d]=h(f.p);if(!u("zastavka",m,x,d,1.6,2.9))continue;let v=m-o,y=d-a;r.rod([v,x-.2,y],[v,x+2.7,y],.04,9409944).box(v,x+2.45,y,.5,.5,.04,15254044).box(v,x+1.5,y+.03,.42,.6,.03,15921900),r.box(v+1.9,x+.45,y,1.6,.06,.4,9067052).box(v+1.3,x+.2,y,.08,.5,.36,3817283).box(v+2.5,x+.2,y,.08,.5,.36,3817283)}let p=(e.stlpy||[]).map(f=>{let m=h(f.p);return u("stlp",m[0],m[1],m[2],.6,9.7)&&(r.rod([m[0]-o,m[1]-.5,m[2]-a],[m[0]-o,m[1]+9.5,m[2]-a],.13,9275259,8).box(m[0]-o,m[1]+9.1,m[2]-a,1.7,.1,.1,7040880),f.trafo&&r.box(m[0]-o,m[1]+6.4,m[2]-a,1,1.1,.8,8225670)),m});for(let f of e.vedenia||[]){let m=f.map(x=>this.xy(x));for(let x=1;x<m.length;x++)for(let d of[-.7,0,.7]){let v=m[x-1],y=m[x],_=l(v[0],v[1])+9.2,w=l(y[0],y[1])+9.2;if(Math.hypot(v[0]-o,v[1]-a)>900)continue;let M=null;for(let E=0;E<=8;E++){let T=E/8,S=[v[0]+(y[0]-v[0])*T+d-o,_+(w-_)*T-4*.9*T*(1-T),v[1]+(y[1]-v[1])*T-a];M&&c.push(...M,...S),M=S}}}for(let f of e.kontajnery||[]){let[m,x,d]=h(f);u("kontajner",m,x,d,2.2,1.6)&&[3111482,2843304,14200862].forEach((v,y)=>r.box(m-o+y*1.35,x+.65,d-a,1.15,1.3,1,v).box(m-o+y*1.35,x+1.34,d-a,1.2,.1,1.05,2829872))}for(let f of e.prechody||[]){let[m,x]=this.xy(f),d=this.net.yNear(m,x,6);if(d===null)continue;let v=this.net.around(m,x,6).sort((_,w)=>this.net.constructor.segDist(_,m,x)-this.net.constructor.segDist(w,m,x))[0],y=Math.atan2(v[4]-v[2],v[5]-v[3]);r.box(m-o,d-.09,x-a,1.36,.16,2.2,9407621,y);for(let _ of[-1.2,1.2])r.box(m-o+Math.cos(y)*_,d-.09,x-a-Math.sin(y)*_,.8,.16,2.2,9407621,y)}for(let f of e.budovy||[])if(f.n){let[m,x]=this.xy(f.p),d=null,v=12;for(let M of this.land.ch.values())for(let E of M.hs){let T=Math.hypot((E.x0+E.x1)/2-m,(E.z0+E.z1)/2-x);T<v&&(v=T,d=E)}if(!d)continue;let y=null;for(let M=0;M<d.n;M++){let E=[d.g[2*M],d.g[2*M+1]],T=[d.g[2*M+2],d.g[2*M+3]],S=Math.hypot(T[0]-E[0],T[1]-E[1]);if(S<5)continue;let b=(E[0]+T[0])/2,C=(E[1]+T[1])/2,U=(T[1]-E[1])/S,I=-(T[0]-E[0])/S;(b-(d.x0+d.x1)/2)*U+(C-(d.z0+d.z1)/2)*I<0&&(U=-U,I=-I);let R=this.land.at(b+U*6,C+I*6),k=S*.1+(R&&R[1]+R[2]+R[3]<200?5:0)+(Math.hypot(b-o,C-a)<Math.hypot(m-o,x-a)?1:0);(!y||k>y.sc)&&(y={sc:k,mx:b,mz:C,nx:U,nz:I,l:S})}if(!y)continue;let _=Math.min(y.l*.7,1.4+f.n.length*.17,6),w=new Gt(new an(_,_*.15+.25),or(f.n,{bg:"#f2efe4",fg:"#22301f",h:Math.round(1024*(_*.15+.25)/_)}));w.position.set(y.mx+y.nx*.14-o,l(y.mx+y.nx,y.mz+y.nz)+2.95,y.mz+y.nz*.14-a),w.rotation.y=Math.atan2(y.nx,y.nz),s.add(w)}let g=new Gt(r.build(),this.land.deckM);if(g.castShadow=g.receiveShadow=!0,s.add(g),c.length){let f=new se;f.setAttribute("position",new Et(c,3)),s.add(new Hi(f,new yi({color:2763304})))}for(let f of t.cars)t.ed.push({d:"auto",x:f.x,y:f.y,z:f.z,r:1.6,h:1.6});this.scene.add(s),this.fl.draw(t.cars,o,a,!1)}update(t){for(let[e,n]of this.d){if(!n.d)continue;let s=this.net.stations.find(o=>o.name===e),r=Math.hypot(s.x-t.x,s.z-t.z);!n.G&&r<2100&&[[0,0],[150,0],[-150,0],[0,150],[0,-150]].every(([o,a])=>this.land.at(s.x+o,s.z+a))?this.build(n):n.G&&(n.G.visible=r<2300)}}};var yh={motorway:[31,2.6,2.6],trunk:[25,2.2,2],primary:[21,1.8,1.7],secondary:[19,1.7,1.2],tertiary:[15,1.6,.9],minor:[10.5,1.4,.32],service:[6,1,.1]},qr=1e3,Av=[0,900,1800],Ca=class{constructor(t,e,n,s,r){Object.assign(this,{scene:t,net:e,world:n,land:s,snd:r}),this.fl=new lr(t,230),this.max=90,this.reset();let o=new ge;for(let l=0;l<8;l++)o.box(-.3-l*.55-.27,0,0,.55,.11,.05,l%2?16052972:12854813);o.box(.35,0,0,.6,.22,.12,3027509),this.armG=o.build();let a=new ge;a.box(0,.45,0,.36,1.5,.36,12172477).box(0,1.24,0,.44,.08,.44,5593435),this.postG=a.build(),this.lampG=new qs(.11,16),this.red=new Le({color:16720914,fog:!1}),this.off=new Le({color:2755850})}reset(){this.cars=[],this.lines=[],this.keys="";for(let t of this.groups||[])this.scene.remove(t.G);this.groups=[],this.gn=-1,this.t=0,this.fl&&this.fl.clear()}roads(t){this.C=this.spots(t);let e=this.land.t,n=[...e.v.values()].filter(l=>l.z===14&&l.ok===1),s=n.map(l=>l.x+"/"+l.y).sort().join()+"|"+this.world.crossings.length;if(s===this.keys&&Math.hypot(t.x-this.lx,t.z-this.lz)<250)return;this.keys=s,this.lx=t.x,this.lz=t.z;let r=new Map(this.lines.map(l=>[l.g,l])),o=[];for(let l of n)for(let c of l.data.transportation||[])if(!(c.t!==2||!yh[c.c]||c.b==="tunnel"||!this.C.some(h=>!(c.x1<h[0]-qr||c.x0>h[0]+qr||c.z1<h[1]-qr||c.z0>h[1]+qr))))for(let h of c.r){let u=r.get(h);if(!u){let p=h.length/2,g=[0];for(let f=1;f<p;f++)g.push(g[f-1]+Math.hypot(h[2*f]-h[2*f-2],h[2*f+1]-h[2*f-1]));if(g[p-1]<12)continue;u={g:h,n:p,s:g,len:g[p-1],c:c.c,k:yh[c.c],f:c,id:o.length}}u.x=[],o.push(u)}this.lines=o;for(let l of this.cars)o.includes(l.l)||(l.dead=!0);for(let l of this.groups)for(let c of o){let h=9,u=0;for(let p=1;p<c.n;p++){let g=c.g[2*p-2],f=c.g[2*p-1],m=c.g[2*p]-g,x=c.g[2*p+1]-f,d=Math.max(0,Math.min(1,((l.x-g)*m+(l.z-f)*x)/(m*m+x*x||1e-9))),v=Math.hypot(g+m*d-l.x,f+x*d-l.z);v<h&&(h=v,u=c.s[p-1]+(c.s[p]-c.s[p-1])*d)}h<7&&c.x.push({G:l,s:u})}this.W=[];let a=0;for(let l of o){let c=1e9;for(let h of this.way||[]){if(h[2]>2700)break;for(let u=0;u<l.n;u+=Math.max(1,l.n>>3))c=Math.min(c,Math.hypot(l.g[2*u]-h[0],l.g[2*u+1]-h[1]))}a+=l.len*l.k[2]*(c<350?2.6:1),this.W.push(a)}this.want=Math.min(this.max,Math.round(a/260))}spots(t){let e=[[t.x,t.z]];for(let n of Av)if(n){let s=(this.way||[]).find(r=>r[2]===n);s&&e.push(s)}return e}inside(t,e,n=1){return this.C.some(s=>Math.hypot(t-s[0],e-s[1])<qr*n)}pt(t,e,n={}){let s=1;for(;s<t.n-1&&t.s[s]<e;)s++;let r=t.s[s]-t.s[s-1]||1e-9,o=(e-t.s[s-1])/r,a=t.g[2*s-2],l=t.g[2*s-1];return n.tx=(t.g[2*s]-a)/r,n.tz=(t.g[2*s+1]-l)/r,n.x=a+n.tx*r*o,n.z=l+n.tz*r*o,n}spawn(t,e,n,s,r){e.f.o&&(s=e.f.o);let o=Math.random(),a=e.k[0]>14?o<.42?0:o<.78?1:o<.88?2:o<.97?3:4:o<.5?0:o<.9?1:2,l={l:e,s:n,d:s,k:a,v:r??e.k[0]*.8,f:.85+Math.random()*.3,c:a===3?fs[Math.random()*6|0]:a===4?[15330028,2056090,12728860][Math.random()*3|0]:fs[Math.random()*fs.length|0],a:null,lp:e.f.o&&yh[e.c][1]>2&&Math.random()<.3?-1:1};return this.cars.push(l),l}fill(t,e){for(let n=0;n<24&&this.cars.length<this.want;n++){let s=Math.random()*this.W[this.W.length-1],r=this.lines[this.W.findIndex(h=>h>=s)];if(!r)return;let o=Math.random()*r.len,a=r.f.o||(Math.random()<.5?1:-1),l=this.pt(r,o),c=Math.hypot(l.x-t.x,l.z-t.z);!this.inside(l.x,l.z)||!e&&c<750||this.cars.some(h=>h.l===r&&h.d===a&&Math.abs(h.s-o)<16)||r.x.some(h=>Math.abs(h.s-o)<18)||this.spawn(t,r,o,a)}}crossings(){if(this.gn===this.world.crossings.length)return;this.gn=this.world.crossings.length;for(let n of this.groups)this.scene.remove(n.G);this.groups=[];let t=this.world.crossings.filter(n=>!n.track),e=new Set;for(let n of t){if(e.has(n))continue;let s=[n];e.add(n);for(let h=0;h<s.length;h++)for(let u of t)!e.has(u)&&Math.hypot(u.x-s[h].x,u.z-s[h].z)<14&&(e.add(u),s.push(u));let r=n.u,o=s.reduce((h,u)=>h+u.x,0)/s.length,a=s.reduce((h,u)=>h+u.z,0)/s.length,l=s.reduce((h,u)=>h+u.y,0)/s.length,c=s.map(h=>(h.x-o)*r[0]+(h.z-a)*r[1]);this.groups.push({m:s,u:r,x:o,z:a,y:l,a:Math.min(...c),b:Math.max(...c),w:n.w,bar:s.some(h=>h.bar),k:0,closed:!1,sk:Math.max(.45,Math.min(...s.map(h=>{let u=this.net.at(h.e,h.s);return Math.abs(-u.tx*r[1]+u.tz*r[0])})))})}this.keys=""}gear(t){let e=t.G=new Ie;e.position.set(t.x,t.y,t.z),t.arms=[],t.lamps=[];let n=[-t.u[1],t.u[0]],s=this.world.m.stat;for(let r of[-1,1]){let o=(r<0?t.a:t.b)+r*5.4/t.sk,a=t.w/2+.75,l=t.u[0]*o+n[0]*a*-r,c=t.u[1]*o+n[1]*a*-r,h=Math.atan2(t.u[0]*r,t.u[1]*r);if(this.net.near(t.x+l,t.z+c,4)<2.4)continue;if(t.bar){let p=new Gt(this.postG,s);p.position.set(l,-.35,c),p.rotation.y=h,p.castShadow=!0;let g=new Gt(this.armG,s),f=new Ie;f.position.set(l+t.u[0]*r*.24,.78,c+t.u[1]*r*.24),f.rotation.y=h+Math.PI,g.castShadow=!0,f.add(g),f.scale.setScalar(1),g.scale.x=Math.min(1.35,(t.w/2+.5)/4.4+.25),t.arms.push([g,1]),e.add(p,f)}for(let p of[-.16,.16]){let g=new Gt(this.lampG,this.off);g.position.set(l+t.u[0]*r*.26+n[0]*p+(t.bar?n[0]*-r*.7:0),2.05,c+t.u[1]*r*.26+n[1]*p+(t.bar?n[1]*-r*.7:0)),g.rotation.y=h,t.lamps.push(g),e.add(g)}let u=new ge;u.rod([l+(t.bar?n[0]*-r*.7:0),-.7,c+(t.bar?n[1]*-r*.7:0)],[l+(t.bar?n[0]*-r*.7:0),2.4,c+(t.bar?n[1]*-r*.7:0)],.05,14211282).box(l+t.u[0]*r*.2+(t.bar?n[0]*-r*.7:0),2.05,c+t.u[1]*r*.2+(t.bar?n[1]*-r*.7:0),.68,.4,.08,1513755,h),e.add(new Gt(u.build(),s))}this.scene.add(e)}guard(t,e,n){let s=new Map;for(let c of t.path){if(c.d0>1600)break;s.set(c.e,c)}let r=new Set([t.front.e,t.rear.e]),o=Math.abs(t.v),a=!1,l=t.ext&&t.ext.length?t.veh.concat(...t.ext.map(c=>c.veh)):t.veh;for(let c of this.groups){let h=Math.hypot(c.x-e.x,c.z-e.z);if(h>2200){c.G&&(this.scene.remove(c.G),c.G=null),c.closed=!1,c.k=0;continue}c.G||this.gear(c);let u=1e9,p=!1;for(let v of c.m){let y=s.get(v.e);if(y){let _=y.d0+(v.s-y.from)*y.sign;_>-2&&(u=Math.min(u,_))}}for(let v of t.ext||[])for(let y of c.m){let _=v.path.get(y.e);if(_&&v.v>.6){let w=_.d0+(y.s-_.from)*_.sign;w>-2&&w<Math.max(120,v.v*34)&&(p=!0)}}let f=l.some(v=>Math.hypot(v[0]-c.x,v[1]-c.z)<v[2]+(c.b-c.a))||p||u<1e8&&(o>.6?u<Math.max(120,o*34):u<(c.closed?260:45));f&&!c.closed?(c.closed=!0,(c.bar||o>.6)&&this.queue(c,e)):!f&&c.closed&&(c.closed=!1),c.k+=Math.max(-n/5,Math.min(n/7,(c.closed?1:0)-c.k));let m=c.k*c.k*(3-2*c.k);for(let[v]of c.arms)v.rotation.z=-(1-m)*1.45;let x=c.closed||c.k>.05,d=Math.floor(this.t*1.9)%2;c.lamps.forEach((v,y)=>{v.material=x&&y%2===d?this.red:this.off}),x&&h<60&&(a=Math.max(a||0,(1-h/60)**1.5))}a&&(this.bt=(this.bt||0)+n)>.52&&(this.bt=0,this.snd.bell(a*.5))}queue(t,e){if(!(Math.hypot(t.x-e.x,t.z-e.z)<200)){for(let n of this.lines)for(let s of n.x)if(s.G===t)for(let r of n.f.o?[n.f.o]:[1,-1]){let o=n.k[2]>.5?1+(Math.random()*4|0):Math.random()<.5?1:0;for(let a=0;a<o&&this.cars.length<220;a++){let l=(r>0?-t.a:t.b)+7.4/t.sk+2.2+a*7.4,c=s.s-r*(Math.abs(l)+0);c>2&&c<n.len-2&&!this.cars.some(h=>h.l===n&&h.d===r&&Math.abs(h.s-c)<6.6)&&this.spawn(e,n,c,r,0)}}}}hop(t){let e=t.l,n=this.pt(e,t.d>0?e.len:0),s=n.tx*t.d,r=n.tz*t.d,o=null;for(let a of this.lines){if(a===e&&e.len<60)continue;let l=a.f;if(!(n.x<l.x0-6||n.x>l.x1+6||n.z<l.z0-6||n.z>l.z1+6))for(let c=1;c<a.n;c++){let h=a.g[2*c-2],u=a.g[2*c-1],p=a.g[2*c]-h,g=a.g[2*c+1]-u,f=Math.hypot(p,g)||1e-9,m=Math.max(0,Math.min(1,((n.x-h)*p+(n.z-u)*g)/(f*f))),x=Math.hypot(h+p*m-n.x,u+g*m-n.z);if(x>5)continue;let d=a.s[c-1]+f*m;for(let v of[1,-1]){if(a.f.o&&a.f.o!==v||a===e&&Math.abs(d-(t.d>0?e.len:0))<8||(v>0?d>a.len-6:d<6))continue;let y=(p/f*s+g/f*r)*v;if(y<-.5)continue;let _=y+Math.random()*.9+a.k[2]*.15-x*.1;(!o||_>o.sc)&&(o={sc:_,q:a,s:d,d:v})}}}return o?(t.l=o.q,t.s=o.s,t.d=o.d,t.turn=1,!0):!1}ground(t,e){let n=t.l.f,s;if(n.b==="bridge"&&(s=this.land.mosty.vyska(n,e.x,e.z)),s=s??this.land.y(e.x,e.z,null),s===null)return null;for(let r of t.l.x){let o=t.s-r.s;if(Math.abs(o)>26)continue;let a=-1e9;for(let l of r.G.m){let c=Math.abs((e.x-l.x)*r.G.u[0]+(e.z-l.z)*r.G.u[1]),h=l.sk||1,u=1.9/h,p=7.5/h;c<p&&(a=Math.max(a,l.y-(c<u?.012:.012+(c-u)/(p-u)*.6)))}a>s&&(s=a)}return s+.02}update(t,e,n,s){if(this.t+=n,this.crossings(),this.roads(t),this.guard(e,t,n),!this.lines.length){this.fl.clear();return}this.fill(t,!this.cars.length);let r=new Map;for(let c of this.cars){let h=c.l.id*2+(c.d>0?1:0);r.has(h)||r.set(h,[]),r.get(h).push(c)}let o={},a={};for(let c of r.values())c.sort((h,u)=>(u.s-h.s)*h.d);for(let c of r.values())for(let h=0;h<c.length;h++){let u=c[h],p=u.l,g=1e9,f=0;if(h){let v=c[h-1];g=(v.s-u.s)*u.d-(Xr[v.k].l+Xr[u.k].l)/2,f=v.v}for(let v of p.x)if(v.G.closed){let y=u.d*1>0?-v.G.a:v.G.b,_=(v.s-u.s)*u.d-Math.abs(y)-6.9/v.G.sk-Xr[u.k].l/2;_>-3&&_<g&&(g=Math.max(0,_),f=0)}let m=p.k[0]*u.f*(u.turn>0?.45:1),x=2+u.v*1.2+u.v*(u.v-f)/4.5,d=1.7*(1-(u.v/m)**4-(g<200?(Math.max(2,x)/Math.max(.3,g))**2:0));u.v=Math.max(0,u.v+Math.max(-7,d)*n),u.turn>0&&(u.turn-=n*.6),u.s+=u.v*u.d*n,(u.s>p.len||u.s<0)&&(this.hop(u)||(u.dead=!0))}let l=[];for(let c of this.cars){if(c.dead)continue;if(this.pt(c.l,Math.max(0,Math.min(c.l.len,c.s)),o),!this.inside(o.x,o.z,1.15)){c.dead=!0;continue}let h=c.l.f.o&&c.l.k[1]<2?0:c.l.k[1]*(c.l.f.o?c.lp:1),u=o.tx*c.d,p=o.tz*c.d,g=o.x-p*h,f=o.z+u*h,m=Math.atan2(-u,-p),x=this.ground(c,o);if(x===null)continue;c.a===null&&(c.a=m,c.x=g,c.z=f,c.y=x);let d=m-c.a;for(;d>Math.PI;)d-=6.283185;for(;d<-Math.PI;)d+=6.283185;let v=1-Math.exp(-n*(2+c.v*.5));c.a+=d*v;let y=Math.hypot(g-c.x,f-c.z)>14?1:1-Math.exp(-n*7);c.x+=(g-c.x)*y+u*c.v*n*(1-y),c.z+=(f-c.z)*y+p*c.v*n*(1-y);let _=x-c.y;c.p=(c.p||0)*.9+.1*(c.v>1&&n>0?Math.max(-.15,Math.min(.15,Math.atan2(_*y,c.v*n||1))):0),c.y+=_*y,l.push(c)}this.cars=this.cars.filter(c=>!c.dead),this.fl.draw(l,Math.round(t.x/200)*200,Math.round(t.z/200)*200,s>.4,t)}};var _h=1.25;var Jf=11736347,Pa=15787724;var l_=[.75,.5].map(i=>new gn({vertexColors:!0,roughness:i,metalness:.25}));var Kf=650,Rv=1.3,Qf=1.41,Mh=11.2,Cv=[15251606,14460547,15779494,13209450,14921868,11039053],Pv=[2759700,4861984,7031340,11569744,1446415,10131088,8010268],Iv=[3099243,9187119,4153157,13222836,4472892,12024372,6965874,2783878,14276303,8007498,5529706,12886586],Lv=[2371658,2829102,4997688,3820131,7038038],La=i=>{let t=new zt(i);return[t.r,t.g,t.b]},td=Cv.map(La),ed=Pv.map(La),nd=Iv.map(La),id=Lv.map(La);function Dv(){let i=[],t=[],e=[],n=new X,s=new X,r=(u,p,g,f)=>{u=u.index?u.toNonIndexed():u;let m=new ne().getNormalMatrix(p),x=u.attributes.position,d=u.attributes.normal;for(let v=0;v<x.count;v++)n.fromBufferAttribute(x,v).applyMatrix4(p),s.fromBufferAttribute(d,v).applyMatrix3(m).normalize(),i.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z),e.push(g,f)},o=()=>new te,a=(u,p,g,f,m,x,d,v,y=8,_=6)=>r(new Ys(1,y,_),o().makeScale(f,m,x).setPosition(u,p,g),d,v),l=(u,p,g,f,m,x,d=7)=>{let v=new X(...u),y=new X(...p),_=y.clone().sub(v),w=_.length();r(new Un(f,g,w,d,1,!0),o().compose(v.add(y).multiplyScalar(.5),new Fe().setFromUnitVectors(new X(0,1,0),_.normalize()),new X(1,1,1)),m,x)},c=(u,p,g,f,m,x,d,v)=>r(new pn(f,m,x),o().setPosition(u,p,g),d,v);a(0,.93,0,.165,.13,.12,2,0),l([0,.9,0],[0,1.4,0],.155,.17,1,0,10),a(0,1.4,0,.205,.095,.11,1,0),l([0,1.42,0],[0,1.56,0],.052,.048,0,0,6),a(0,1.65,-.005,.08,.108,.095,0,0,10,8),a(0,1.64,-.1,.014,.02,.016,0,0,4,3),a(0,1.69,.018,.088,.088,.096,3,0),a(0,1.585,.055,.085,.14,.055,3,5);for(let u of[-1,1]){let p=u<0?1:2,g=u<0?3:4;l([u*.09,.9,0],[u*.09,.46,0],.09,.064,2,p),l([u*.09,.47,0],[u*.09,.06,.01],.064,.048,2,p),a(u*.09,.045,-.04,.048,.045,.13,4,p,6,4),a(u*.21,1.41,0,.066,.066,.066,1,g,6,4),l([u*.215,1.41,0],[u*.24,1.14,.01],.057,.047,1,g,6),l([u*.24,1.15,.01],[u*.235,.9,-.05],.047,.035,1,g,6),a(u*.235,.86,-.06,.035,.05,.037,0,g,5,4)}c(.36,.42,.16,.22,.56,.36,5,6),c(.36,.86,.3,.16,.34,.02,4,6),c(0,1.2,.2,.28,.42,.17,5,7);let h=new _i;return h.setAttribute("position",new Et(i,3)),h.setAttribute("normal",new Et(t,3)),h.setAttribute("ia",new Et(e,2)),h}var sd="attribute vec2 ia; attribute vec4 im; attribute vec4 iw; attribute vec3 c1,c2,c3,c0; varying vec3 vPo; vec3 kyv(vec3 p,float y,float a){ p.y-=y; float c=cos(a),s=sin(a); p=vec3(p.x,p.y*c-p.z*s,p.y*s+p.z*c); p.y+=y; return p; } vec3 otoc(vec3 p){ float c=cos(im.w),s=sin(im.w); return vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c); }",rd="vec3 q=position; { float a=sin(iw.x)*0.52*iw.y, k=ia.y; if(k==1.0) q=kyv(q,0.88,a); else if(k==2.0) q=kyv(q,0.88,-a); else if(k==3.0) q=kyv(q,1.41,-a*0.85); else if(k==4.0) q=kyv(q,1.41,mod(iw.z,4.0)>=2.0?-0.35:a*0.85); if(k==5.0&&mod(iw.z,2.0)<1.0) q=vec3(0.0,1.6,0.0); if(k==6.0&&mod(iw.z,4.0)<2.0) q=vec3(0.0,0.9,0.0); if(k==7.0&&iw.z<4.0) q=vec3(0.0,1.2,0.0); q.y+=abs(sin(iw.x))*0.025*iw.y; q*=iw.w; } vec3 transformed=otoc(q)+im.xyz;";function zv(){let i=new Re;i.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
`+sd).replace("#include <beginnormal_vertex>","vec3 objectNormal=otoc(normal);").replace("#include <begin_vertex>",rd+" vPo=ia.x<0.5?c0:ia.x<1.5?c1:ia.x<2.5?c2:ia.x<3.5?c3:ia.x<4.5?vec3(0.02):c2*0.5+vec3(0.02,0.015,0.012);"),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vPo;`).replace("#include <color_fragment>","diffuseColor.rgb=vPo;")};let t=new Pr({depthPacking:Gl});return t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
`+sd).replace("#include <begin_vertex>",rd+" vPo=vec3(0.0);")},[i,t]}function Uv(){let i=[],t=[],e=[],n=(r,o,a,l,c,h,u)=>{let p=new pn(l,c,h).toNonIndexed(),g=new zt(u);for(let f=0;f<p.attributes.position.count;f++)i.push(p.attributes.position.getX(f)+r,p.attributes.position.getY(f)+o,p.attributes.position.getZ(f)+a),t.push(p.attributes.normal.getX(f),p.attributes.normal.getY(f),p.attributes.normal.getZ(f)),e.push(g.r,g.g,g.b)};n(.012,1.02,0,.024,2.02,.8,2760985),n(.02,1.96,0,.03,.05,.5,16771512),n(.39,.5,.43,.76,.96,.04,Jf),n(.39,1,.43,.76,.06,.045,Pa),n(.39,1.92,.43,.76,.16,.04,Pa);for(let r of[.06,.72])n(r,1.44,.43,.1,.84,.04,Pa);n(.39,1.44,.43,.56,.82,.015,2503739);let s=new se;return s.setAttribute("position",new Et(i,3)),s.setAttribute("normal",new Et(t,3)),s.setAttribute("color",new Et(e,3)),s}var Ia=class{constructor(t,e,n,s=180){Object.assign(this,{scene:t,world:e,net:n,max:s,L:[],st:new Map,vl:new Map,t:0,tS:0});let r=this.g=Dv(),[o,a]=zv();this.A={},this.N=220;for(let[h,u]of[["im",4],["iw",4],["c0",3],["c1",3],["c2",3],["c3",3]]){let p=this.A[h]=new mn(new Float32Array(this.N*u),u);p.setUsage(tf),r.setAttribute(h,p)}r.instanceCount=0;let l=this.o=new Gt(r,o);l.customDepthMaterial=a,l.frustumCulled=!1,l.castShadow=!0,l.receiveShadow=!0,t.add(l);let c=this.dv=new wn(Uv(),new Re({vertexColors:!0}),160);c.count=0,c.frustumCulled=!1,c.castShadow=!0,t.add(c),this.gen=-1}reset(){this.L=[],this.st.clear(),this.vl.clear(),this.g.instanceCount=0,this.dv.count=0}zap(t){this.on=t,this.o.visible=this.dv.visible=t,t||this.reset()}os(t){if(t.os)return t.os;let e=0,n=t.rows.map((s,r)=>{let o=(s[0]+s[2])/2,a=(s[1]+s[3])/2,l=Math.hypot(s[2]-s[0],s[3]-s[1])||1;if(r){let c=t.rows[r-1];e+=Math.hypot(o-(c[0]+c[2])/2,a-(c[1]+c[3])/2)}return{x:o,z:a,y:s[4]+.38,W:l,ax:(s[2]-s[0])/l,az:(s[3]-s[1])/l,s:e}});return t.os={O:n,L:e,W:n.reduce((s,r)=>s+r.W,0)/n.length}}miesto(t,e,n,s={}){let{O:r}=this.os(t),o=1;for(;o<r.length-1&&r[o].s<e;)o++;let a=r[o-1],l=r[o],c=(e-a.s)/(l.s-a.s||1),h=u=>a[u]+(l[u]-a[u])*c;return s.x=h("x")+h("ax")*n,s.z=h("z")+h("az")*n,s.y=h("y"),s}naPerone(t,e,n,s=.6){let{O:r}=this.os(t),o=null,a=1e9;for(let l=1;l<r.length;l++){let c=r[l-1],h=r[l],u=h.x-c.x,p=h.z-c.z,g=u*u+p*p||1,f=((e-c.x)*u+(n-c.z)*p)/g;if(f<-.05||f>1.05)continue;let m=c.x+u*f,x=c.z+p*f,d=Math.hypot(m-e,x-n);if(d<a){a=d;let v=c.W+(h.W-c.W)*f;d<v/2+s?o=[c.s+(h.s-c.s)*f,(e-m)*c.ax+(n-x)*c.az,v]:o=null}}return o}novy(t,e,n,s){let r=Math.random,o={p:t,u:e,o:n,stav:s,x:0,y:0,z:0,a:r()*6.28,v:0,f:r()*6,fl:(r()<.5?1:0)+(r()<.22?2:0)+(r()<.3?4:0),m:.93+r()*.13,r:Rv*(.85+r()*.35),t:r()*9,k:0,c0:td[r()*td.length|0],c1:nd[r()*nd.length|0],c2:id[r()*id.length|0],c3:ed[r()*ed.length|0]};return this.L.push(o),this.miesto(t,e,n,o),o}cakaj(t){let{L:e,W:n}=this.os(t),s=Math.max(.15,n/2-.85),r=Math.random,o=(.45+r()*.55)*s*(r()<.5?-1:1),a=e*(.5+(r()+r()-1)*.42);return[Math.max(1.5,Math.min(e-1.5,a)),o]}stanice(t,e){let n=new Map;for(let o of this.world.platforms){let a=o.rows[o.rows.length>>1];o.rows.length<2||Math.hypot(a[0]-t.x,a[1]-t.z)>Kf||this.os(o).W<1.2||this.os(o).L<12||(n.has(o.st)||n.set(o.st,[]),n.get(o.st).push(o))}let s=new Set([...n.values()].flat());this.L=this.L.filter(o=>s.has(o.p));let r=e<4.5||e>23?.2:e<6||e>20.5?.5:e>6.4&&e<8.5||e>14&&e<17.5?1.25:.85;for(let[o,a]of n){let l=this.net.stations[o],c=Se(Math.round(l.lon/1e3),Math.round(l.lat/1e3)),h=Math.min(this.max*.55,Math.round((l.halt?6+c%9:10+a.length*6+c%14)*r)),u=!this.st.has(o),p=this.L.filter(g=>g.p.st===o&&(g.stav==="stoji"||g.stav==="prichod")).length;this.st.set(o,1);for(let g=p;g<(u?h:Math.min(h,p+2))&&this.L.length<this.max;g++){let f=a[Math.random()*a.length|0],[m,x]=this.cakaj(f);if(u)this.novy(f,m,x,"stoji");else{let d=this.os(f).L,v=this.novy(f,m<d/2?.3:d-.3,x*.6,"prichod");v.cu=m,v.co=x}}}for(let o of this.st.keys())n.has(o)||this.st.delete(o)}kBudove(t,e,n){let s=this.net.stations[t],r=this.world.buildings.filter(o=>o.st===t).sort((o,a)=>a.r-o.r)[0];return r?Math.hypot(r.c[0]-e,r.c[1]-n):Math.hypot(s.x-e,s.z-n)}dvere(t){let e=[],n=new X;for(let s of t.voz)if(!s.t.m.nakl){s.G.updateMatrixWorld(!0);for(let r of[-1,1])for(let o of[-1,1]){n.set(r*(Qf+.75),0,o*Mh).applyMatrix4(s.G.matrixWorld);for(let a of this.world.platforms){let l=a.rows[a.rows.length>>1];if(Math.abs(l[0]-n.x)+Math.abs(l[1]-n.z)>this.os(a).L+60)continue;let c=this.naPerone(a,n.x,n.z,.9);if(!c||Math.abs(this.miesto(a,c[0],0).y-s.G.position.y)>1.2)continue;let h=Math.sign(c[1])||1,u=Math.max(0,c[2]/2-.45);e.push({w:s,s:r,e:o,p:a,u:c[0],o:Math.abs(c[1])>u?h*u:c[1],sg:h,rad:[],volne:0,von:0,tv:0,vsetci:0});break}}}return e}prah(t,e,n){let s=this._v||(this._v=new X),r=this.miesto(t.p,t.u,t.o,this._q||(this._q={}));s.set(t.s*.85,_h,t.e*Mh).applyMatrix4(t.w.G.matrixWorld),n.x=r.x+(s.x-r.x)*e,n.z=r.z+(s.z-r.z)*e,n.y=r.y+(s.y-r.y)*Math.min(1,Math.max(0,e*1.5-.15))}vlaky(t,e,n){let s=new Set;for(let{id:r,v:o,V:a}of t){if(!a.voz.length||!a.osob&&a.osob!==void 0&&!a.voz.some(g=>!g.t.m.nakl))continue;let l=a.voz[a.voz.length>>1].G.position;if(Math.hypot(l.x-e.x,l.z-e.z)>Kf+200)continue;if(o===void 0){let g=a.lp;o=g&&n>0?Math.hypot(l.x-g[0],l.z-g[1])/n:9,a.lp=[l.x,l.z],a.lv=o=(a.lv??o)*.85+o*.15}s.add(r);let c=this.vl.get(r);if(!(Math.abs(o)<.12)){c&&this.odchod(r,c);continue}if(c||this.vl.set(r,c={t:this.t,V:a,D:null}),c.D||this.t-c.t<1.2||(c.D=this.dvere(a),!c.D.length))continue;{let g=x=>{let d=new Set(c.D.filter(v=>v.s===x).map(v=>v.p));return d.size?this.L.filter(v=>d.has(v.p)).length+[...d].reduce((v,y)=>Math.max(v,this.os(y).W),0):-1},f=x=>{let d=c.D.find(y=>y.s===x);if(!d)return-1e6;let v=this.miesto(d.p,d.u,d.o,{});return g(x)-this.kBudove(d.p.st,v.x,v.z)*25},m=f(1)>=f(-1)?1:-1;c.D=c.D.filter(x=>x.s===m)}let u=new Set(c.D.map(g=>g.p)),p=this.net.stations[c.D[0].p.st].halt;for(let g of c.D)g.von=Math.random()<(p?.3:.6)?1+(Math.random()*(p?2:3.6)|0):0;for(let g of this.L)if(u.has(g.p)&&(g.stav==="stoji"||g.stav==="prichod")&&Math.random()<.88){let f=null,m=1e9;for(let x of c.D)if(x.p===g.p){let d=Math.abs(x.u-g.u)+x.rad.length*5;d<m&&(m=d,f=x)}f&&m<160&&(g.stav="kdveram",g.d=f,g.c=Math.random()*2.5,f.rad.push(g))}}for(let[r,o]of this.vl)s.has(r)||this.odchod(r,o)}hotovo(t){let e=this.vl.get(t);return!!e&&!!e.D&&!e.D.some(n=>n.von||n.rad.some(s=>Math.abs(s.u-n.u)<40))&&!this.L.some(n=>n.d&&e.D.includes(n.d)&&(n.stav==="dnu"||n.stav==="vystup"))}zatvor(t){let e=this.vl.get(t);e&&(this.odchod(t,e),e.D=[],this.vl.set(t,e))}odchod(t,e){this.vl.delete(t);for(let n of e.D||[])for(let s of n.rad)(s.stav==="kdveram"||s.stav==="rad")&&(s.stav="prichod",s.d=null,[s.cu,s.co]=this.cakaj(s.p));for(let n of this.L)(n.stav==="dnu"||n.stav==="vystup")&&(e.D||[]).includes(n.d)&&(n.k>.35?n.rip=1:(n.stav="prichod",n.d=null,[n.cu,n.co]=this.cakaj(n.p)))}chod(t,e,n,s){let r=e-t.u,o=this.os(t.p).W,a=Math.max(.1,o/2-.75),l=Math.abs(r)>2.2&&o>2.2?(n||t.o||1)>0?a:-a:n,c=l-t.o,h=Math.hypot(r,c);if(Math.abs(r)<.12&&Math.abs(n-t.o)<.12)return t.v=0,!0;let u=Math.min(t.r*s,h),p=h>.001?1/h:0,g=r*p,f=c*p;Math.abs(r)>2.2&&(f=Math.max(-.5,Math.min(.5,c)),g=Math.sign(r)*Math.sqrt(1-f*f));let m=t.x,x=t.z;return t.u+=g*u,t.o+=f*u,this.miesto(t.p,t.u,t.o,t),u>1e-5&&this.natoc(t,Math.atan2(-(t.x-m),-(t.z-x)),s*7),t.v=t.r,!1}natoc(t,e,n){let s=e-t.a;for(;s>Math.PI;)s-=6.283185;for(;s<-Math.PI;)s+=6.283185;t.a+=s*Math.min(1,n)}update(t,e,n,s=12){if(this.on!==!1){n=Math.min(n,.1),this.t+=n,this.gen!==this.net.gen&&(this.gen=this.net.gen,this.reset()),(this.tS-=n)<=0&&(this.tS=4,this.stanice(t,s)),this.vlaky(e||[],t,n);for(let r of this.vl.values())for(let o of r.D||[])if(r.L||(o.tv+=n),o.von&&this.t>o.volne&&this.L.length<this.N-5){o.von--,o.volne=this.t+1.3+Math.random()*.8;let a=this.novy(o.p,o.u,o.o,"vystup");a.d=o,a.k=1,this.prah(o,1,a)}for(let r of this.L){let o=r.x,a=r.z;if(r.v=0,r.stav==="stoji"){if((r.t-=n)<0)if(r.t=4+Math.random()*14,Math.random()<.3){let l=this.os(r.p).L;r.stav="prichod",r.cu=Math.max(1.5,Math.min(l-1.5,r.u+(Math.random()-.5)*12)),r.co=r.o}else r.ca=r.a+(Math.random()-.5)*2.4;r.ca!==void 0&&this.natoc(r,r.ca,n*2)}else if(r.stav==="prichod")this.chod(r,r.cu,r.co,n)&&(r.stav="stoji",r.t=3+Math.random()*10);else if(r.stav==="kdveram"||r.stav==="rad")if(r.c>0)r.c-=n;else{let l=r.d,c=l.rad.indexOf(r),h=.55+c*.62,u=(c%2?1:-1)*(c?.55:l.von?.8:0),p=this.os(r.p).W/2-.3,g=l.o-l.sg*h;this.chod(r,l.u+u,Math.max(-p,Math.min(p,g)),n)&&(r.stav="rad",this.prah(l,1,this._w||(this._w={})),this.natoc(r,Math.atan2(-(this._w.x-r.x),-(this._w.z-r.z)),n*5),c===0&&!l.von&&this.t>l.volne&&(r.stav="dnu",r.k=0,l.rad.shift(),l.volne=this.t+1.5,r.sx=r.x,r.sz=r.z))}else if(r.stav==="dnu"||r.stav==="vystup"){let l=r.stav==="dnu"?1:-1;if(r.k+=l*n*.62,r.rip&&(r.k=2),this.prah(r.d,Math.max(0,Math.min(1,r.k)),r),l>0&&r.k<.3){let c=1-r.k/.3;r.x+=(r.sx-r.x)*c,r.z+=(r.sz-r.z)*c}if(Math.hypot(r.x-o,r.z-a)>1e-4&&this.natoc(r,Math.atan2(-(r.x-o),-(r.z-a)),n*9),r.v=1,r.k>=1&&l>0&&(r.koniec=1),r.k<=0&&l<0){let{L:c}=this.os(r.p),h=this.net.stations[r.p.st],u=this.miesto(r.p,0,0,{}),p=this.miesto(r.p,c,0,{});r.stav="prec",r.u=r.d.u,r.o=r.d.o,r.cu=Math.hypot(u.x-h.x,u.z-h.z)<Math.hypot(p.x-h.x,p.z-h.z)?.2:c-.2,r.co=(Math.random()-.5)*this.os(r.p).W*.5,r.d=null}}else r.stav==="prec"&&this.chod(r,r.cu,r.co,n)&&(r.koniec=1);r.w=(r.w||0)+((r.v>0?1:0)-(r.w||0))*Math.min(1,n*8),r.f+=n*r.v*4.9}this.L=this.L.filter(r=>!r.koniec),this.kresli(t)}}kresli(t){let e=Math.round(t.x/200)*200,n=Math.round(t.z/200)*200,{im:s,iw:r,c0:o,c1:a,c2:l,c3:c}=this.A,h=0;for(let f of this.L){if(h>=this.N)break;s.setXYZW(h,f.x-e,f.y,f.z-n,f.a),r.setXYZW(h,f.f,f.w||0,f.fl,f.m),o.setXYZ(h,...f.c0),a.setXYZ(h,...f.c1),l.setXYZ(h,...f.c2),c.setXYZ(h,...f.c3),h++}this.g.instanceCount=h;for(let f of Object.values(this.A))f.needsUpdate=!0;this.o.position.set(e,0,n),this.o.visible=h>0&&this.on!==!1;let u=this._m||(this._m=new te),p=this._k||(this._k=new te),g=0;for(let f of this.vl.values())for(let m of f.D||[]){if(g>=160)break;let x=Math.min(1,m.tv*2.2);p.makeRotationY(m.s>0?0:Math.PI).scale(new X(Math.max(.05,x),1,1)).setPosition(m.s*Qf,_h-.06,m.e*Mh),this.dv.setMatrixAt(g++,u.multiplyMatrices(m.w.G.matrixWorld,p))}this.dv.count=g,this.dv.instanceMatrix.needsUpdate=!0}};var tn=window.MYTN_CONFIG||{},Pe=!!tn.spravca,od=tn.mapa||{},ln=document.getElementById("mytn-editor"),Qn={get(i,t){try{let e=JSON.parse(localStorage.getItem("mytned_"+i));return e===null?t:e}catch{return t}},set(i,t){try{localStorage.setItem("mytned_"+i,JSON.stringify(t))}catch{}}},Qe=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),ad=i=>i.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),Yi=(i,t=1)=>i.toFixed(t).replace(".",","),Yr=(i,t,e,n)=>i+" "+(i===1?t:i>1&&i<5?e:n);async function Zr(i,t){let e=await fetch(tn.api+(i?"/"+i:""),t?{method:"POST",headers:{"Content-Type":"application/json","X-WP-Nonce":tn.nonce},body:JSON.stringify(t)}:{headers:{"X-WP-Nonce":tn.nonce},cache:"no-store"}),n=await e.json().catch(()=>({}));if(!e.ok){let s=new Error(e.status===403?"Prihl\xE1senie vypr\u0161alo. Obnov str\xE1nku a prihl\xE1s sa.":n.message||"Server neodpoved\xE1 ("+e.status+").");throw s.kod=e.status,s}return n}var Da=[["osm","Mapa OSM",null],["kolaje","Ko\u013Eaje a priecestia",["kolaj","priecestie","most","cmost","tunel","zarazadlo"]],["trakcia","Trak\u010Dn\xE9 vedenie",["stoziar"]],["navestidla","N\xE1vestidl\xE1 a zna\u010Dky",["navestidlo","znacka"]],["stanice","Stanice a n\xE1stupi\u0161tia",["stanica","nastupiste","lavicka","lampast","tabula","pristresok","strecha","zastavka","stlp","kontajner","auto"]],["domy","Domy a lampy",["dom","lampa"]],["cesty","Cesty",null],["stromy","Stromy a tr\xE1va",["strom","balik"]],["premavka","Aut\xE1 a prem\xE1vka",null],["ludia","Cestuj\xFAci na n\xE1stupi\u0161tiach",null],["upravy","Moje \xFApravy",null]].filter(i=>Pe||i[0]!=="upravy"),bh={km:"Kilometrovn\xEDk",v:"R\xFDchlostn\xEDk",w:"Predzves\u0165 r\xFDchlosti",k:"V\xFDstra\u017En\xFD kol\xEDk",z:"Tabu\u013Eka pred zast\xE1vkou",s:"Sklonovn\xEDk"},za={m:"Hlavn\xE9 n\xE1vestidlo",d:"Predzves\u0165",s:"Zria\u010Fovacie n\xE1vestidlo"},Sh=["Smrek","Smrek vysok\xFD","Listnat\xFD strom","Listnat\xFD strom \u0161irok\xFD","Ker","Borovica","Breza","Smrek \u0161t\xEDhly","Topo\u013E","Dub alebo buk","V\u0155ba","Ag\xE1t","Smrekovec","Kosodrevina","Jed\u013Ea","Ovocn\xFD strom"],Nv=[["Stanica a n\xE1stupi\u0161tia",["stanica","nastupiste","lavicka","lampast","tabula","pristresok","strecha","zastavka","stlp","kontajner","auto"]],["Tra\u0165",["stoziar","priecestie","most","cmost","tunel","zarazadlo"]],["N\xE1vestidl\xE1",Object.keys(za).map(i=>"navestidlo:"+i)],["Zna\u010Dky pri trati",Object.keys(bh).map(i=>"znacka:"+i)],["Obec a krajina",["dom","lampa","balik"]],["Stromy a kry",Sh.map((i,t)=>"strom:"+t)]],kv=i=>i.d==="strom"?"strom:"+i.druh:i.d==="znacka"?"znacka:"+i.zt:i.d==="navestidlo"?"navestidlo:"+i.kind:i.d,Fv=i=>{let[t,e]=i.split(":");return t==="strom"&&e!==void 0?Sh[e]||ii.strom:t==="znacka"&&e!==void 0?bh[e]||ii.znacka:t==="navestidlo"&&e!==void 0?za[e]||ii.navestidlo:ii[t]},cd=i=>i?new Date(i*1e3).toLocaleString("sk-SK",{day:"numeric",month:"numeric",year:"numeric",hour:"2-digit",minute:"2-digit"}):"",ld=i=>i<950?Math.round(i/10)*10+" m":Yi(i/1e3)+" km";ln.innerHTML='<div class="e-load"><b>Map editor</b><span>Na\u010D\xEDtavam mapu\u2026</span></div>';Promise.all([fetch(tn.track+"index.json"+(tn.trackVer||"")).then(i=>{if(!i.ok)throw new Error("ko\u013Eaje sa nena\u010D\xEDtali ("+i.status+")");return i.json()}),Pe?Zr(""):{stv:{}}]).then(([i,t])=>Ov(i,t)).catch(i=>{ln.innerHTML='<div class="e-load"><b>Map editor</b><span>Editor sa nepodarilo spusti\u0165: '+Qe(i.message)+"</span></div>"});function Ov(i,t){ln.innerHTML=`<canvas class="e-cv"></canvas>
  <header class="e-top"><b>${Pe?"Map editor":"Mapa krajiny"}</b><div class="e-hl"><input type="search" placeholder="Stanica alebo s\xFAradnice" aria-label="H\u013Eada\u0165 stanicu" autocomplete="off"><div class="e-na" hidden></div></div>
    <span class="e-stav" role="status"></span>${Pe?'<button data-a="spat" title="Krok sp\xE4\u0165 (Ctrl+Z)">Sp\xE4\u0165</button><button data-a="znova" title="Znova (Ctrl+Y)">Znova</button><button data-a="historia">Hist\xF3ria</button>':""}<button data-a="pomoc" title="F1">Pomoc</button>${Pe?'<button class="hl" data-a="zverejni">Zverejni\u0165</button>':`<a class="e-hra hl" href="${Qe(tn.hraUrl)}">Do hry</a>`}</header>
  <aside class="e-vr"><h2>Vrstvy</h2><ul></ul><label class="e-op">Krytie mapy OSM<input type="range" min="10" max="100" step="5"></label><h2>Poh\u013Ead</h2><div class="e-po"><button data-a="zhora" title="T">Zhora</button><button data-a="sever" title="N">Na sever</button></div><label class="e-op">Hodina <output></output><input type="range" min="0" max="23.5" step="0.5" data-h></label></aside>
  <aside class="e-ob" aria-label="Zoznam stan\xEDc a objektov"></aside><div class="e-dole"><span data-k="pol"></span><span>\xA9 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">prispievatelia OpenStreetMap</a>, Mapterhorn</span></div><div class="e-toast" role="status"></div><dialog class="e-dlg"></dialog>`;let e=z=>ln.querySelector(z),n=e(".e-cv"),s=e(".e-ob"),r=e(".e-dlg"),o=0,a=(z,H)=>{let V=e(".e-toast");V.textContent=z,V.className="e-toast on"+(H?" zle":""),clearTimeout(o),o=setTimeout(()=>{V.className="e-toast"},H?7e3:3500)},l;try{l=new Wo({canvas:n,antialias:!0,powerPreference:"high-performance"})}catch{ln.innerHTML='<div class="e-load"><b>Map editor</b><span>Prehliada\u010D nem\xE1 zapnut\xFA 3D grafiku (WebGL).</span></div>';return}l.toneMapping=Ul,l.toneMappingExposure=.92,l.shadowMap.enabled=!0,l.shadowMap.type=Dl;let c=new Bi,h=new dn(50,1,.5,6e4),u=new Vi(i,tn.track,tn.trackVer),p=new sa(l,c),g=new ya(c,u),f=new Ta(c,u,g,Pf()),m=f.trees=new pa(l,c),x=new da(c,u,g.blocked.bind(g),f),d=new Ra(c,u,f),v=new Ca(c,u,g,f,{bell(){}}),y=new Ia(c,g,u),_={front:{e:-1},rear:{e:-1},v:0,path:[],ext:[],veh:[]},w=g.up=f.up=Pe?new kr(u):new kr(u,od.stv,od.url);g.vrstvy=f.vrstvy=!0,f.full=!0,f.dens=1.25,f.range=1300,g.range=1500,m.nearR=160,x.set(6,2),p.shadow(4096,110),p.tiene=!0,p.den=172,wf("leto"),m.rok("leto"),x.rok();for(let z of m.types)z.leafM.layers.set(Tn.stromy),z.trunkM.layers.set(Tn.stromy);let M=Object.assign(Object.fromEntries(Da.map(([z])=>[z,{on:z!=="osm",zam:!1}])),Qn.get("vrstvy",{})),E=Qn.get("hodina",12),T=Qn.get("osm",85),S=()=>{p.setHour(E),g.setNight(p.night),e(".e-vr output").textContent=Math.floor(E)+":"+(E%1?"30":"00")},b=new Map,C=(z,H,V)=>{let et=z+"/"+H+"/"+V,it=b.get(et);return it||(it=new Promise(mt=>{let rt=new Image;rt.crossOrigin="anonymous",rt.referrerPolicy="strict-origin-when-cross-origin",rt.onload=()=>mt(rt),rt.onerror=()=>{mt(null),b.delete(et)},rt.src=`https://tile.openstreetmap.org/${et}.png`}),b.set(et,it),b.size>500&&b.delete(b.keys().next().value)),it},U=z=>(u.raw.lon+z/u.raw.kx+180)/360,I=z=>(1-Math.asinh(Math.tan((u.raw.lat-z/u.raw.ky)*Math.PI/180))/Math.PI)/2;f.osm=(z,H,V)=>{let it=V?256:512,mt=document.createElement("canvas");mt.width=mt.height=it;let rt=new Oe(mt);if(rt.colorSpace=Me,rt.anisotropy=8,!M.osm.on)return rt.prazdna=!0,rt;let Mt=mt.getContext("2d"),Dt=V?17:18,Yt=2**Dt,re=U(z*200)*Yt,ze=U(z*200+200)*Yt,He=I(H*200)*Yt,Xe=I(H*200+200)*Yt;for(let nn=Math.floor(re);nn<=Math.floor(ze);nn++)for(let oi=Math.floor(He);oi<=Math.floor(Xe);oi++)C(Dt,nn,oi).then(wh=>{if(!wh)return;let Th=it/(ze-re),Ah=it/(Xe-He);Mt.drawImage(wh,(nn-re)*Th,(oi-He)*Ah,Th+.5,Ah+.5),rt.needsUpdate=!0});return rt};let R=()=>{f.reset(),m.last=null},k=()=>{h.layers.enableAll(),y.on!==M.ludia.on&&y.zap(M.ludia.on),M.premavka.on||v.reset();for(let[z]of Da)Tn[z]&&!M[z].on&&h.layers.disable(Tn[z]);f.osmKrytie(M.osm.on?T/100:0)},P=()=>{e(".e-vr ul").innerHTML=Da.map(([z,H,V])=>`<li><label><input type="checkbox" data-v="${z}" ${M[z].on?"checked":""}>${H}</label>${V?`<button data-z="${z}" aria-pressed="${M[z].zam}" title="Zamknut\xE1 vrstva sa ned\xE1 vybra\u0165">${M[z].zam?"Zamknut\xE9":"Zamkn\xFA\u0165"}</button>`:""}</li>`).join(""),e(".e-op").hidden=!M.osm.on};e(".e-vr").addEventListener("change",z=>{let H=z.target.dataset.v;H&&(M[H].on=z.target.checked,Qn.set("vrstvy",M),f.bezCiest=!M.cesty.on,(H==="osm"||H==="cesty")&&R(),k(),P(),Vt&&!L(Vt.d)&&_t(null))}),e(".e-vr").addEventListener("input",z=>{z.target.type==="range"&&("h"in z.target.dataset?(E=+z.target.value,Qn.set("hodina",E),S()):(T=+z.target.value,Qn.set("osm",T),k()))}),e(".e-vr ul").addEventListener("click",z=>{let H=z.target.closest("[data-z]");if(!H)return;let V=M[H.dataset.z];V.zam=!V.zam,Qn.set("vrstvy",M),P(),Vt&&!L(Vt.d)&&_t(null)});let L=z=>{let H=Da.find(V=>V[2]&&V[2].includes(z));return!!H&&M[H[0]].on&&!M[H[0]].zam},A=new X,F={d:260,yaw:.5,pitch:.75},G=!1,W=0,K=(z,H)=>{let V=f.at(z,H);return V?V[0]:u.yNear(z,H,400)??A.y};function tt(){let z=K(A.x,A.z);A.y+=(z-A.y)*.2;let H=Math.cos(F.pitch),V=h.position;V.set(A.x+Math.sin(F.yaw)*H*F.d,A.y+Math.sin(F.pitch)*F.d,A.z+Math.cos(F.yaw)*H*F.d);let et=K(V.x,V.z)+1.6;V.y<et&&(V.y=et),h.near=Math.max(.3,F.d/400),h.updateProjectionMatrix(),h.lookAt(A),h.updateMatrixWorld()}let B=(z,H)=>f.add(g.add(z,H));async function Q(z,H,V){let et=++W,it=null,mt=1e9;for(let rt of u.stations){let Mt=Math.hypot((rt.lon/1e7-z)*73,(rt.lat/1e7-H)*111);Mt<mt&&(mt=Mt,it=rt)}if(_t(null),V&&(F.d=V),!u.raw||Math.hypot(u.X(z*1e7),u.Z(H*1e7))>3e4){G=!1,ln.classList.add("cakaj"),u.setOrigin(it),g.reset(),x.clear(),d.reset(),v.reset(),y.reset();let rt=!0,Mt=u.X(z*1e7),Dt=u.Z(H*1e7),Yt=(re,ze)=>{rt&&(rt=!1,f.origin(u.raw)),B(re,ze)};if(await Promise.race([xt(Mt,Dt,4500),new Promise(re=>setTimeout(re,3e3))]),await Promise.all([u.load(Mt,Dt,4500,Yt),Promise.race([d.near(tn.okolia||{},Mt,Dt,9e3),new Promise(re=>setTimeout(re,3e3))])]),et!==W)return;if(ln.classList.remove("cakaj"),rt){a("Ko\u013Eaje v okol\xED sa nena\u010D\xEDtali, sk\xFAs to znova.",!0);return}Y.x=Mt,Y.z=Dt,G=!0,Ce.clear(),O()}A.set(u.X(z*1e7),0,u.Z(H*1e7)),A.y=K(A.x,A.z),m.last=null}let Y={x:1e9,z:0},j=new Ko,lt=new ie,dt=(z,H,V,et=14)=>Array.from({length:et},(it,mt)=>[z+Math.cos(mt/et*6.2832)*V,H+Math.sin(mt/et*6.2832)*V]);function pt(z,H){let V=z.origin.x,et=z.origin.z,it=Math.hypot(z.direction.x,z.direction.z)||1e-6,mt=z.direction.x/it,rt=z.direction.z/it;return yt((Dt,Yt,re)=>{let ze=(Dt-V)*mt+(Yt-et)*rt;return ze>-re&&ze<H*it+re&&Math.abs((Dt-V)*rt-(Yt-et)*mt)<re},L)}function yt(z,H){let V=[];for(let et of g.loaded.values())for(let it of et.userData.ed||[])H(it.d)&&z(it.x,it.z,it.r+.6)&&V.push(it);if(H("nastupiste"))for(let et of g.platforms)for(let it=1;it<et.rows.length;it++){let mt=et.rows[it-1],rt=et.rows[it],Mt=(mt[0]+mt[2]+rt[0]+rt[2])/4,Dt=(mt[1]+mt[3]+rt[1]+rt[3])/4,Yt=Math.hypot(mt[0]-Mt,mt[1]-Dt)+1;z(Mt,Dt,Yt)&&V.push({d:"nastupiste",x:Mt,z:Dt,y:mt[4]-.6,r:Yt,h:1.1,pts:[[mt[0],mt[1]],[rt[0],rt[1]],[rt[2],rt[3]],[mt[2],mt[3]]],st:et.st,pl:et})}if(H("priecestie"))for(let et of g.crossings)z(et.x,et.z,5)&&V.push({d:"priecestie",x:et.x,z:et.z,y:et.y-.6,r:4,h:.9});for(let et of d.d.values())for(let it of et.G?et.ed||[]:[])H(it.d)&&z(it.x,it.z,it.r)&&V.push(it);for(let et of f.ch.values()){let it=(et.cx+.5)*200,mt=(et.cz+.5)*200;if(z(it,mt,150)){if(H("dom"))for(let rt of et.hs){let Mt=Math.hypot(rt.x1-rt.x0,rt.z1-rt.z0)/2;if(!(rt.ax===void 0||!z((rt.x0+rt.x1)/2,(rt.z0+rt.z1)/2,Mt))){if(!rt.ed){let Dt=f.y(rt.ax,rt.az),Yt=[];for(let re=0;re<rt.n;re++)Yt.push([rt.g[2*re],rt.g[2*re+1]]);rt.ed={d:"dom",x:rt.ax,z:rt.az,y:Dt-.5,r:Mt,h:Math.max(3,rt.top-Dt+.5),pts:Yt}}V.push(rt.ed)}}if(H("lampa"))for(let rt of et.lp||[])z(rt[0],rt[2],.8)&&V.push({d:"lampa",x:rt[0],z:rt[2],y:rt[1],r:.5,h:6.4});if(H("cmost"))for(let rt of et.mo||[]){let Mt=rt.B.length>>1,Dt=rt.B[Mt],Yt=Math.min(40,rt.L/2);z(Dt[0],Dt[1],Yt)&&V.push({d:"cmost",x:Dt[0],z:Dt[1],y:rt.Y[rt.na+Mt]-1.5,r:Math.max(4,Math.min(Yt,12)),h:2.8,dl:rt.L})}if(H("balik"))for(let rt of et.bal||[])z(rt[0],rt[2],1)&&V.push({d:"balik",x:rt[0],z:rt[2],y:rt[1]-.1,r:.9,h:1.6});if(H("strom"))for(let rt of et.trees||[]){let Mt=m.types[rt[3]],Dt=Math.max(.5,Mt.W*rt[4]*.32);z(rt[0],rt[2],Dt)&&V.push({d:"strom",x:rt[0],z:rt[2],y:rt[1],r:Dt,h:Mt.H*rt[4],druh:rt[3]})}}}return V}function Pt(z,H,V){let et=new Set;return yt((it,mt)=>Math.hypot(it-z,mt-H)<V,it=>it!=="kolaj").filter(it=>!it.pl||!et.has(it.pl)&&et.add(it.pl)).map(it=>({q:it,m:Math.hypot(it.x-z,it.z-H)})).sort((it,mt)=>it.m-mt.m)}function qt(z){let H=.5,V=new X,et=0;for(let it=0;it<900&&H<6e3;it++){z.at(H,V);let mt=f.at(V.x,V.z),rt=V.y-(mt?mt[0]:A.y);if(rt<=0){let Mt=et,Dt=H;for(let Yt=0;Yt<12;Yt++){let re=(Mt+Dt)/2;z.at(re,V),V.y-(f.at(V.x,V.z)?.[0]??A.y)>0?Mt=re:Dt=re}return z.at(Dt,V),V.t=Dt,V}et=H,H+=Math.max(.4,rt*.45)}return null}function q(z){let H=n.getBoundingClientRect();return lt.set((z.clientX-H.left)/H.width*2-1,1-(z.clientY-H.top)/H.height*2),j.setFromCamera(lt,h),j.ray}function he(z){let H=q(z),V=qt(H),et=V?V.t+1.5:1500,it=new X,mt=null,rt=et;for(let Mt of pt(H,et)){let Dt=(Mt.x-H.origin.x)*H.direction.x+(Mt.z-H.origin.z)*H.direction.z,Yt=H.direction.x**2+H.direction.z**2,re=0,ze=rt;if(Yt>1e-5){let nn=Mt.r/Math.sqrt(Yt)+.5;re=Math.max(0,Dt/Yt-nn),ze=Math.min(rt,Dt/Yt+nn)}let He=(Mt.y-H.origin.y)/H.direction.y,Xe=(Mt.y+Mt.h-H.origin.y)/H.direction.y;Number.isFinite(He)&&Number.isFinite(Xe)&&(re=Math.max(re,Math.min(He,Xe)),ze=Math.min(ze,Math.max(He,Xe)));for(let nn=re;nn<=ze;nn+=.2)if(H.at(nn,it),Mt.pts?rr(Mt.pts,it.x,it.z):Math.hypot(it.x-Mt.x,it.z-Mt.z)<Mt.r){mt=Mt,rt=nn;break}}if(!mt&&V&&L("kolaj")){let Mt=null,Dt=1.7;for(let Yt of u.around(V.x,V.z,4)){let re=Vi.segDist(Yt,V.x,V.z);re<Dt&&(Dt=re,Mt=Yt)}if(Mt){let Yt=u.edges[Mt[0]],re=Math.hypot(Mt[4]-Mt[2],Mt[5]-Mt[3])||1,ze=((V.x-Mt[2])*(Mt[4]-Mt[2])+(V.z-Mt[3])*(Mt[5]-Mt[3]))/re,He=Yt.s[Mt[1]-1]+Math.max(0,Math.min(re,ze)),Xe=u.at(Mt[0],He);mt={d:"kolaj",x:Xe.x,z:Xe.z,y:u.y(Mt[0],He)-.4,r:1.6,h:.5,e:Mt[0],s:He}}}return mt}let Ot=(z,H)=>{let V=new Hi(new se,new yi({color:z,depthTest:!1,transparent:!0,fog:!1}));return V.renderOrder=H,V.frustumCulled=!1,c.add(V),V},Wt=Ot(16752704,20),Ft=Ot(16777215,19),de=Ot(16734792,18);de.layers.set(Tn.upravy),de.visible=Pe;function Ht(z,H){let V=[];if(H){let it=H.pts||dt(H.x,H.z,H.r),mt=H.h;it.forEach((rt,Mt)=>{let Dt=it[(Mt+1)%it.length];V.push(rt[0],H.y,rt[1],Dt[0],H.y,Dt[1],rt[0],H.y+mt,rt[1],Dt[0],H.y+mt,Dt[1]),(H.pts||Mt%4===0)&&V.push(rt[0],H.y,rt[1],rt[0],H.y+mt,rt[1])})}let et=z.geometry;z.geometry=new se().setAttribute("position",new Et(V,3)),et.dispose(),z.visible=!!H}function O(){let z=[];for(let V of w.U.values()){let et=u.X(V.p[0]),it=u.Z(V.p[1]);if(Math.hypot(et-A.x,it-A.z)>2500)continue;let mt=K(et,it)+.3,rt=V.d==="strom"?Math.max(1,V.r):1.2;if(V.d==="strom"){let Mt=dt(et,it,rt,24);Mt.forEach((Dt,Yt)=>{let re=Mt[(Yt+1)%24];z.push(Dt[0],K(...Dt)+.3,Dt[1],re[0],K(...re)+.3,re[1])})}z.push(et-rt*.7,mt,it-rt*.7,et+rt*.7,mt,it+rt*.7,et-rt*.7,mt,it+rt*.7,et+rt*.7,mt,it-rt*.7,et,mt,it,et,mt+3.5,it)}let H=de.geometry;de.geometry=new se().setAttribute("position",new Et(z,3)),H.dispose()}let D={},nt=new Set,ht=new Set,ft=[],ct=0,Nt=!1,St=0,At="",ue=z=>{let H=[];for(let V in D)delete D[V];ht.clear();for(let V in z.stv)D[V]=z.stv[V].rev,z.stv[V].z||ht.add(V),H.push(...z.stv[V].u);w.nastav(H)},xt=(z,H,V)=>Pe?null:w.load(z,H,1e9,et=>{Ce.clear(),jl(g,f,et)});function Ct(){if(!Pe){e(".e-stav").textContent="Len na prezeranie";return}let z=e(".e-stav"),H=w.U.size;z.className="e-stav"+(At?" zle":""),z.textContent=At||(nt.size||Nt?"Uklad\xE1m koncept\u2026":ht.size?"Koncept ulo\u017Een\xFD, hr\xE1\u010Di ho e\u0161te nevidia":H?"V\u0161etko zverejnen\xE9":"Zatia\u013E bez \xFAprav"),e("[data-a=spat]").disabled=!ct,e("[data-a=znova]").disabled=ct>=ft.length,e("[data-a=zverejni]").disabled=!ht.size||!!nt.size||Nt}function Xt(z,H){for(let V of H)w.odober(V.k);for(let V of z)w.pridaj(V);for(let V of[...z,...H]){let et=$l(V.p);nt.add(et),ht.add(et)}jl(g,f,[...z,...H]),O(),clearTimeout(St),St=setTimeout(jt,900),Ct(),Vt||$(!0)}function Zt(z,H=[]){ft=ft.slice(0,ct),ft.push([z,H]),ct++,ft.length>300&&(ft.shift(),ct--),Xt(z,H)}let It=()=>{if(!Pe||!ct)return;let[z,H]=ft[--ct];_t(null),Xt(H,z)},ce=()=>{if(ct>=ft.length)return;let[z,H]=ft[ct++];_t(null),Xt(z,H)};async function jt(){if(!(!Pe||Nt)){Nt=!0,clearTimeout(St);try{for(;nt.size;){let z=nt.values().next().value;nt.delete(z),Ct();try{let H=await Zr("uloz",{s:z,rev:D[z]||0,u:[...w.U.values()].filter(V=>$l(V.p)===z)});D[z]=H.rev,At=""}catch(H){throw nt.add(z),H}}}catch(z){At="Neulo\u017Een\xE9: "+z.message,z.kod!==409&&z.kod!==403&&(St=setTimeout(jt,6e3))}Nt=!1,Ct()}}addEventListener("beforeunload",z=>{(nt.size||Nt)&&(z.preventDefault(),z.returnValue="")});let Vt=null,Z=Qn.get("tab","stanice"),gt=-1,at=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7),ut=z=>z.d==="stanica"?"Stani\u010Dn\xE1 budova "+u.stations[z.st].name:z.d==="strom"?Sh[z.druh]||ii.strom:z.d==="nastupiste"?"N\xE1stupi\u0161te "+u.stations[z.st].name:z.d==="znacka"?bh[z.zt]||ii.znacka:z.d==="navestidlo"?(z.ref&&!/^\d+$/.test(z.ref)?za[z.kind]+" "+z.ref:za[z.kind])||ii.navestidlo:ii[z.d];function Rt(z){let H=[];if(z.d==="kolaj"){let it=u.edges[z.e];H.push(["R\xFDchlos\u0165",u.limit(z.e,z.s)+" km/h"],["Tra\u0165",it.main?"hlavn\xE1 ko\u013Eaj":"stani\u010Dn\xE1 alebo ved\u013Eaj\u0161ia"],["Elektrifikovan\xE1",it.el?"\xE1no":"nie"])}z.d==="znacka"&&z.v!==void 0&&z.v!==null&&H.push(["Hodnota",z.zt==="km"?Yi(z.v/1e3,1)+" km":z.zt==="s"?z.v+" \u2030":z.zt==="v"||z.zt==="w"?z.v*(z.v<20?10:1)+" km/h":z.v]),z.dl&&H.push(["D\u013A\u017Eka",Math.round(z.dl)+" m"]),["dom","stanica","strom"].includes(z.d)&&H.push(["V\xFD\u0161ka",Yi(z.h)+" m"]);let V=w.gps(z.x,z.z);H.push(["Poloha",Yi(V[1]/1e7,5)+" ; "+Yi(V[0]/1e7,5)],["P\xF4vod","vytvorila hra pod\u013Ea mapy"]);let et=fr(z.x,z.z);return et>=0&&H.push(["Patr\xED k stanici",u.stations[et].name]),H}function _t(z){let H=Vt;if(Vt=z,Ht(Wt,z),!z){H&&$(!0);return}hn="",ln.classList.remove("zbal");let V=Pe&&Zl.includes(z.d);s.innerHTML=`<button class="e-sp" data-b="spat">Sp\xE4\u0165 na zoznam</button><h2>${Qe(ut(z))}</h2><dl>${Rt(z).map(([et,it])=>`<div><dt>${et}</dt><dd>${Qe(it)}</dd></div>`).join("")}</dl>${V&&z.d==="strom"?'<label class="e-op">Vy\u010Disti\u0165 okolie <output>len tento strom</output><input type="range" min="0" max="60" step="1" value="0" data-r></label>':""}<div class="e-tl">${V?'<button class="hl" data-b="skry">Skry\u0165</button>':""}<button data-b="kam">Uk\xE1za\u0165 zbl\xEDzka</button></div>${V||!Pe?"":"<p>Tento objekt m\xE1 v hre funkciu. Upravova\u0165 sa bude da\u0165 v \u010Fal\u0161\xEDch etap\xE1ch editora.</p>"}`}function Kt(){if(!Pe||!Vt||!Zl.includes(Vt.d))return;let z=s.querySelector("[data-r]"),H={k:at(),t:"skry",d:Vt.d,p:w.gps(Vt.x,Vt.z),c:Math.floor(Date.now()/1e3)};{let et=fr(Vt.x,Vt.z);et>=0&&(H.st=u.stations[et].name)}Vt.d==="strom"&&(H.r=z&&+z.value?+z.value:1.2);let V=ut(Vt);_t(null),Zt([H]),a(V+(H.r>2?" a stromy okolo s\xFA skryt\xE9.":" je skryt\xE9.")+" Ctrl+Z to vr\xE1ti.")}let we=z=>z.halt?180:350,Ce=new Map,pe=new Set,hn="",un=25,si=!1,hr=new Map,yn=45;function Ai(z){let H=u.stations[z],V=g.platforms.filter(Dt=>Dt.st===z),et=g.buildings.filter(Dt=>Dt.st===z),it=u.gen+":"+V.length+":"+et.length,mt=hr.get(z);if(mt&&mt.k===it)return mt;let rt=[];for(let Dt of V)Dt.rows.forEach((Yt,re)=>{let ze=(Yt[0]+Yt[2])/2,He=(Yt[1]+Yt[3])/2;if(re){let Xe=rt[rt.length-1],nn=Math.floor(Math.hypot(ze-Xe[0],He-Xe[1])/15);for(let oi=1;oi<=nn;oi++)rt.push([Xe[0]+(ze-Xe[0])*oi/(nn+1),Xe[1]+(He-Xe[1])*oi/(nn+1)])}rt.push([ze,He])});for(let Dt of et)rt.push(Dt.c,...Dt.pts);rt.length||rt.push([H.x,H.z]);let Mt={k:it,pts:rt,R:Math.max(...rt.map(Dt=>Math.hypot(Dt[0]-H.x,Dt[1]-H.z)))+yn};return hr.set(z,Mt),Mt}let ur=(z,H,V)=>{let et=1e9;for(let it of Ai(z).pts)et=Math.min(et,Math.hypot(it[0]-H,it[1]-V));return et};function fr(z,H){let V=-1,et=yn;return u.stations.forEach((it,mt)=>{if(Math.abs(it.x-z)>1200||Math.abs(it.z-H)>1200)return;let rt=ur(mt,z,H);rt<et&&(et=rt,V=mt)}),V}function ds(z){let H=-1,V=1e9;return z.st&&u.stations.forEach((et,it)=>{if(et.name!==z.st)return;let mt=Math.hypot(et.lon-z.p[0],et.lat-z.p[1]);mt<V&&(V=mt,H=it)}),H}function dr(){let z=new Map;for(let H of w.U.values()){let V=Ce.get(H.k);if(V===void 0&&Ce.set(H.k,V=ds(H)),V<0)continue;let et=z.get(V)||{n:0,c:0,U:[]};et.n++,et.c=Math.max(et.c,H.c||0),et.U.push(H),z.set(V,et)}return z}let Zi=z=>z?`<small class="zm">${Yr(z.n,"zmenen\xFD objekt","zmenen\xE9 objekty","zmenen\xFDch objektov")}${z.c?", "+cd(z.c):""}</small>`:"<small>bez zmien</small>",$r=z=>"Skryt\xE9: "+ii[z.d]+(z.r>2?" do "+Math.round(z.r)+" m":""),pr=({u:z,m:H})=>`<li><button data-ist="${z.k}">${Qe($r(z))}<small>${z.c?cd(z.c)+", ":""}${ld(H)} odtia\u013Eto</small></button>${Pe?`<button data-obn="${z.k}">Obnovi\u0165</button>`:""}</li>`,jr=z=>({u:z,m:Math.hypot(u.X(z.p[0])-A.x,u.Z(z.p[1])-A.z)}),ps=[];function Jr(z,H){let V=new Map;for(let et of z){let it=kv(et.q);V.has(it)||V.set(it,[]),V.get(it).push(et)}return Nv.map(([et,it])=>{let mt=it.filter(rt=>H||V.has(rt));return mt.length?`<h3>${et}</h3><ul class="e-dr">${mt.map(rt=>{let Mt=V.get(rt)||[],Dt=pe.has(rt)&&Mt.length;return`<li><button data-dr="${rt}" aria-expanded="${!!Dt}" ${Mt.length?"":"disabled"}><span>${Qe(Fv(rt))}</span><b>${Mt.length}</b></button>${Dt?`<ul>${Mt.slice(0,40).map(Yt=>(ps.push(Yt.q),`<li><button data-q="${ps.length-1}">${Qe(ut(Yt.q))}<small>${Math.round(Yt.m)} m</small></button></li>`)).join("")}${Mt.length>40?`<li><p>a \u010Fal\u0161\xEDch ${Mt.length-40}, klikni na ne v krajine</p></li>`:""}</ul>`:""}</li>`}).join("")}</ul>`:""}).join("")}function N(){ps=[];let z=dr();if(Z==="stanice"&&gt>=0){let V=u.stations[gt],et=z.get(gt),it=Pt(V.x,V.z,Ai(gt).R).filter(({q:mt})=>mt.st===gt||ur(gt,mt.x,mt.z)<yn);return`<button class="e-sp" data-st="-1">Sp\xE4\u0165 na stanice</button><h2>${Qe(V.name)}</h2><p>${V.halt?"Zast\xE1vka":"Stanica"}, ${Yr(it.length,"objekt","objekty","objektov")}. Patr\xED k nej budova, n\xE1stupi\u0161tia a v\u0161etko do ${yn} m od nich.</p>${Zi(et)}${et?`<h3>Zmenen\xE9 v editore</h3><ul class="e-uz">${et.U.sort((mt,rt)=>(rt.c||0)-(mt.c||0)).slice(0,60).map(mt=>pr(jr(mt))).join("")}</ul>${Pe&&et.n>1?'<button class="e-siroke" data-b="obnovst">Obnovi\u0165 cel\xFA stanicu</button>':""}`:""}${Jr(it,!1)}`}if(Z==="stanice"){let V=Qn.get("lenzm",!1),et=u.stations.map((it,mt)=>({s:it,i:mt,m:Math.hypot(it.x-A.x,it.z-A.z),z:z.get(mt)})).filter(it=>!V||it.z).sort((it,mt)=>it.m-mt.m);return`<label class="e-fi"><input type="checkbox" data-len ${V?"checked":""}>Len zmenen\xE9</label>${et.length?`<ul class="e-st">${et.slice(0,un).map(({s:it,i:mt,m:rt,z:Mt})=>`<li><button data-st="${mt}" ${rt<we(it)?'aria-current="true"':""}><span>${Qe(it.name)}</span><i>${ld(rt)}</i>${Zi(Mt)}</button></li>`).join("")}</ul>${et.length>un?`<button class="e-siroke" data-b="viac">\u010Eal\u0161ie stanice (${et.length-un})</button>`:""}`:"<p>Zatia\u013E nie je zmenen\xE1 \u017Eiadna stanica.</p>"}`}if(Z==="objekty")return`<p>V\u0161etko, z \u010Doho hra sklad\xE1 krajinu. \u010C\xEDslo je po\u010Det do 500 m od stredu poh\u013Eadu.</p>${Jr(Pt(A.x,A.z,500),!0)}<p>Ter\xE9n, lesy, polia, voda a cesty sa kreslia ako plochy pod\u013Ea mapy.</p>`;let H=[...w.U.values()].map(jr).sort((V,et)=>V.m-et.m);return H.length?`<p>${Yr(H.length,"\xFAprava","\xFApravy","\xFAprav")}, najbli\u017E\u0161ie hore.</p><ul class="e-uz">${H.slice(0,200).map(pr).join("")}</ul>`:"<p>Zatia\u013E si ni\u010D neupravil. Klikni v krajine na dom, strom, sto\u017Eiar alebo lavi\u010Dku.</p>"}function $(z){if(!u.raw||Vt||si)return;!Pe&&Z==="upravy"&&(Z="stanice");let H=`<div class="e-ta" role="tablist">${[["stanice","Stanice"],["objekty","Objekty"],["upravy","\xDApravy"]].filter(([et])=>Pe||et!=="upravy").map(([et,it])=>`<button role="tab" data-tab="${et}" aria-selected="${et===Z}">${it}</button>`).join("")}<button data-b="zbal" title="Zbali\u0165 alebo rozbali\u0165 zoznam" aria-label="Zbali\u0165 alebo rozbali\u0165 zoznam">${ln.classList.contains("zbal")?"+":"\u2212"}</button></div>${N()}`;if(vt(),H===hn)return;let V=s.scrollTop;hn=H,s.innerHTML=H,s.scrollTop=z==="hore"?0:V}let ot=()=>{Pe&&(Z="upravy",ln.classList.remove("zbal"),Vt&&_t(null),$("hore"))},st=Ot(16761418,17),J="";function vt(){let z=Z==="stanice"&&gt>=0&&u.stations[gt],H=[],V=z?gt+":"+Ai(gt).k+":"+(f.miss>0):"";if(V===J)return;if(J=V,z){let it=Ai(gt).pts,mt=(rt,Mt)=>it.some((Dt,Yt)=>Yt!==Mt&&Math.hypot(Dt[0]-rt[0],Dt[1]-rt[1])<yn-.01);it.forEach((rt,Mt)=>{let Dt=dt(rt[0],rt[1],yn,120).map(Yt=>[Yt,mt(Yt,Mt)]);Dt.forEach(([Yt,re],ze)=>{let[He,Xe]=Dt[(ze+1)%120];(!re||!Xe)&&H.push(Yt[0],K(...Yt)+.8,Yt[1],He[0],K(...He)+.8,He[1])})})}let et=st.geometry;st.geometry=new se().setAttribute("position",new Et(H,3)),et.dispose(),st.visible=!!z}s.addEventListener("pointerdown",()=>{si=!0}),addEventListener("pointerup",()=>{setTimeout(()=>{si=!1},60)}),addEventListener("pointercancel",()=>{si=!1}),s.addEventListener("change",z=>{"len"in z.target.dataset&&(Qn.set("lenzm",z.target.checked),si=!1,$("hore"))}),s.addEventListener("input",z=>{if(!("r"in z.target.dataset))return;let H=+z.target.value;s.querySelector("output").textContent=H?"do "+H+" m":"len tento strom",Ht(Wt,H?{...Vt,r:H,h:.6,y:Vt.y+.2}:Vt)}),s.addEventListener("click",z=>{let H=z.target.closest("button");if(!H)return;si=!1;let V=H.dataset;if(V.b==="skry")Kt();else if(V.b==="kam")Tt();else if(V.b==="spat")_t(null);else if(V.b==="zbal")ln.classList.toggle("zbal"),$();else if(V.b==="viac")un+=50,$();else if(V.b==="obnovst"){let et=dr().get(gt);et&&(Zt([],et.U),a("Stanica je ako z mapy. Ctrl+Z to vr\xE1ti."))}else if(V.tab)Z=V.tab,gt=-1,un=25,Qn.set("tab",Z),ln.classList.remove("zbal"),$("hore");else if(V.st){gt=+V.st,pe.clear();let et=u.stations[gt];et&&Q(et.lon/1e7,et.lat/1e7,et.halt?200:300).then(()=>$("hore")),$("hore")}else if(V.dr)pe.delete(V.dr)||pe.add(V.dr),$();else if(V.q){let et=ps[+V.q];et&&(_t(et),Tt())}else if(V.obn){let et=w.U.get(V.obn);et&&Zt([],[et])}else if(V.ist){let et=w.U.get(V.ist);et&&Q(et.p[0]/1e7,et.p[1]/1e7,Math.max(60,(et.r||1)*4)).then(()=>{O(),$()})}});let Tt=()=>{Vt&&(A.x=Vt.x,A.z=Vt.z,F.d=Math.max(18,Vt.r*3.4,Vt.h*2.6),F.pitch=Math.min(F.pitch,.6))},Lt=new Map,Ut=0,$t=0,Qt=0,kt=0,le=new X,xe=new Gn(new X(0,1,0)),ve=new X;n.addEventListener("contextmenu",z=>z.preventDefault()),n.addEventListener("pointerdown",z=>{if(document.activeElement?.blur?.(),n.setPointerCapture(z.pointerId),Lt.set(z.pointerId,[z.clientX,z.clientY]),Lt.size===1){$t=0,Qt=z.button;let H=qt(q(z));le.copy(H||A)}Ut=0,Ht(Ft,null)}),n.addEventListener("pointermove",z=>{let H=Lt.get(z.pointerId);if(!H){if(z.pointerType==="mouse"&&performance.now()-kt>70){kt=performance.now();let it=G?he(z):null;Ht(Ft,it&&it!==Vt?it:null),n.style.cursor=it?"pointer":"grab"}return}let V=z.clientX-H[0],et=z.clientY-H[1];if(Lt.set(z.pointerId,[z.clientX,z.clientY]),$t+=Math.abs(V)+Math.abs(et),Lt.size===2){let[it,mt]=[...Lt.values()],rt=Math.hypot(it[0]-mt[0],it[1]-mt[1]);Ut&&(F.d=Math.max(6,Math.min(4e3,F.d*Ut/rt))),Ut=rt;return}if(!($t<5))if(Qt===0&&!z.altKey){if(xe.constant=-le.y,q(z).intersectPlane(xe,ve)){let it=le.x-ve.x,mt=le.z-ve.z,rt=Math.hypot(it,mt),Mt=Math.min(1,F.d*.6/(rt||1));A.x+=it*Mt,A.z+=mt*Mt,tt()}}else F.yaw-=V*.005,F.pitch=Math.max(.03,Math.min(1.56,F.pitch+et*.005))});let Ze=z=>{Lt.delete(z.pointerId)&&(Ut=0,z.type==="pointerup"&&$t<5&&Qt===0&&G&&_t(he(z)))};n.addEventListener("pointerup",Ze),n.addEventListener("pointercancel",Ze),n.addEventListener("wheel",z=>{z.preventDefault();let H=z.deltaY>0?1.16:.86,V=Math.max(6,Math.min(4e3,F.d*H)),et=qt(q(z));if(et&&V!==F.d){let it=1-V/F.d;A.x+=(et.x-A.x)*it,A.z+=(et.z-A.z)*it}F.d=V},{passive:!1});let Jt=new Set;addEventListener("keyup",z=>Jt.delete(z.code)),addEventListener("blur",()=>Jt.clear()),addEventListener("keydown",z=>{if(z.code==="F1")return z.preventDefault(),We.pomoc();if(!(/^(INPUT|TEXTAREA|SELECT)$/.test(z.target.tagName)&&z.target.type!=="range"&&z.target.type!=="checkbox")&&!r.open){if(z.ctrlKey||z.metaKey){let H=z.key.toLowerCase();H==="z"?(z.preventDefault(),z.shiftKey?ce():It()):H==="y"?(z.preventDefault(),ce()):H==="s"&&(z.preventDefault(),jt());return}z.code==="Delete"||z.code==="Backspace"?(z.preventDefault(),Kt()):z.code==="Escape"?Vt?_t(null):gt>=0&&(gt=-1,$("hore")):z.code==="KeyF"?Tt():z.code==="KeyT"?We.zhora():z.code==="KeyN"?We.sever():z.code==="KeyU"?ot():Jt.add(z.code)}});function Bt(z){let H=F.d*.9*z*(Jt.has("ShiftLeft")||Jt.has("ShiftRight")?3:1),V=Math.sin(F.yaw),et=Math.cos(F.yaw),it=(Jt.has("KeyW")||Jt.has("ArrowUp")?1:0)-(Jt.has("KeyS")||Jt.has("ArrowDown")?1:0),mt=(Jt.has("KeyD")||Jt.has("ArrowRight")?1:0)-(Jt.has("KeyA")||Jt.has("ArrowLeft")?1:0);A.x+=(-V*it+et*mt)*H,A.z+=(-et*it-V*mt)*H,F.yaw+=((Jt.has("KeyQ")?1:0)-(Jt.has("KeyE")?1:0))*z*1.4}let en=e(".e-hl input"),ae=e(".e-na"),An=()=>{let z=en.value.trim(),H=z.match(/^(-?\d+[.,]\d+)\s*[;, ]\s*(-?\d+[.,]\d+)$/);if(H){ae.innerHTML=`<button data-g="${H[2].replace(",",".")},${H[1].replace(",",".")}">Prejs\u0165 na ${Qe(z)}</button>`,ae.hidden=!1;return}let V=ad(z),et=V?u.stations.map((it,mt)=>[it,mt,ad(it.name).indexOf(V)]).filter(it=>it[2]>=0).sort((it,mt)=>it[2]-mt[2]||it[0].halt-mt[0].halt||it[0].name.localeCompare(mt[0].name,"sk")).slice(0,9):[];ae.innerHTML=et.map(([it,mt])=>`<button data-s="${mt}">${Qe(it.name)}<small>${it.halt?"zast\xE1vka":"stanica"}</small></button>`).join("")||(V?"<p>Tak\xFA stanicu nepozn\xE1m.</p>":""),ae.hidden=!V};en.addEventListener("input",An),en.addEventListener("keydown",z=>{z.key==="Enter"&&ae.querySelector("button")?.click(),z.key==="Escape"&&(ae.hidden=!0,en.blur())}),addEventListener("pointerdown",z=>{z.target.closest(".e-hl")||(ae.hidden=!0)}),ae.addEventListener("click",z=>{let H=z.target.closest("button");if(H){if(ae.hidden=!0,H.dataset.g){let[V,et]=H.dataset.g.split(",").map(Number);if(V<16.5||V>23||et<47.5||et>49.8)return a("Tieto s\xFAradnice s\xFA mimo Slovenska.",!0);Q(V,et,200)}else{let V=u.stations[+H.dataset.s];en.value=V.name,Z="stanice",gt=u.stations.indexOf(V),Q(V.lon/1e7,V.lat/1e7,260).then(()=>$("hore"))}en.blur()}});let In=z=>{r.innerHTML=z,r.open||r.showModal()};r.addEventListener("click",z=>{(z.target===r||z.target.closest("[data-zavri]"))&&r.close()});let We={spat:It,znova:ce,zhora(){F.pitch=F.pitch>1.4?.75:1.56},sever(){F.yaw=0},pomoc(){In(`<h2>Pomoc</h2><dl class="e-kl">${[["\u013Dav\xE9 tla\u010Didlo a \u0165ahanie","pos\xFAva mapu"],["Prav\xE9 tla\u010Didlo a \u0165ahanie","ot\xE1\u010Da poh\u013Ead"],["Koliesko","pribli\u017Euje k miestu pod kurzorom"],["Klik","vyberie objekt"],["W A S D, \u0161\xEDpky","let nad krajinou, so Shiftom r\xFDchlej\u0161ie"],["Q / E","ot\xE1\u010Danie poh\u013Eadu"],["T / N","poh\u013Ead zhora / na sever"],["F","uk\xE1\u017Ee vybran\xFD objekt zbl\xEDzka"],["Delete","skryje vybran\xFD objekt"],["U","zoznam mojich \xFAprav"],["Prav\xFD panel","stanice v okol\xED poh\u013Eadu, objekty krajiny a tvoje \xFApravy"],["Ctrl+Z / Ctrl+Y","krok sp\xE4\u0165 / znova"],["Esc","zru\u0161\xED v\xFDber"]].filter(([z])=>Pe||!/^(Delete|U|Ctrl.*)$/.test(z)).map(([z,H])=>`<div><dt>${z}</dt><dd>${H}</dd></div>`).join("")}</dl><p>${Pe?"Zmeny sa samy ukladaj\xFA do konceptu. Hr\xE1\u010Di ich uvidia a\u017E po stla\u010Den\xED Zverejni\u0165.":"Mapu si m\xF4\u017Ee\u0161 prezera\u0165 a prep\xEDna\u0165 vrstvy. Upravova\u0165 ju m\xF4\u017Ee len spr\xE1vca."}</p><div class="e-tl"><button data-zavri class="hl">Zavrie\u0165</button><a href="${Qe(tn.hraUrl)}" target="_blank" rel="noopener">Otvori\u0165 hru</a>${Pe?`<a href="${Qe(tn.adminUrl)}">Administr\xE1cia</a>`:tn.loginUrl?`<a href="${Qe(tn.loginUrl)}">Prihl\xE1si\u0165 sa</a>`:""}</div>`)},zverejni(){let z=w.U.size;In(`<h2>Zverejni\u0165 \xFApravy?</h2><p>Hr\xE1\u010Di po obnoven\xED str\xE1nky uvidia mapu ${z?"s \xFApravami ("+Yr(z,"\xFAprava","\xFApravy","\xFAprav")+")":"bez \xFAprav"}. Predo\u0161l\xE1 verzia ostane v hist\xF3rii.</p><label>Pozn\xE1mka<input type="text" maxlength="200" placeholder="napr\xEDklad: Liptovsk\xE1 Tepl\xE1, okolie stanice"></label><div class="e-tl"><button class="hl" data-ok>Zverejni\u0165</button><button data-zavri>Zru\u0161i\u0165</button></div>`),r.querySelector("[data-ok]").onclick=async H=>{H.target.disabled=!0;try{if(await jt(),At)throw new Error(At);let V=r.querySelector("input").value;await Zr("zverejni",{poznamka:V}),ht.clear(),r.close(),a("Zverejnen\xE9. Hr\xE1\u010Di to uvidia po obnoven\xED str\xE1nky.")}catch(V){a(V.message,!0),H.target.disabled=!1}Ct()}},async historia(){In("<h2>Hist\xF3ria</h2><p>Na\u010D\xEDtavam\u2026</p>");try{let z=await Zr("historia");In(`<h2>Hist\xF3ria zverejnen\xED</h2>${z.length?`<p>Star\u0161ia verzia sa vr\xE1ti do konceptu. Hr\xE1\u010Dom sa zmen\xED, a\u017E ke\u010F ju zverejn\xED\u0161.</p><ul class="e-uz">${z.map((H,V)=>`<li><span><b>${Qe(H.kedy)}</b> ${Yr(H.pocet,"\xFAprava","\xFApravy","\xFAprav")}${V?"":", zverejnen\xE1 teraz"}<small>${Qe([H.poznamka,H.kto].filter(Boolean).join(" \xB7 "))}</small></span><button data-v="${H.id}">Vr\xE1ti\u0165</button></li>`).join("")}</ul>`:"<p>E\u0161te si ni\u010D nezverejnil.</p>"}<div class="e-tl"><button data-zavri>Zavrie\u0165</button></div>`),r.querySelectorAll("[data-v]").forEach(H=>{H.onclick=async()=>{if(!H.dataset.ist){H.dataset.ist=1,H.textContent="Naozaj vr\xE1ti\u0165?";return}H.disabled=!0;try{await jt(),ue(await Zr("vrat",{id:+H.dataset.v})),Ce.clear(),f.okolie.obnov(),ft=[],ct=0,_t(null);for(let V of[...g.loaded.keys()])g.dispose(g.loaded.get(V)),g.loaded.delete(V);R(),O(),Ct(),r.close(),a("Verzia je v koncepte. Skontroluj ju a zverejni.")}catch(V){a(V.message,!0),H.disabled=!1}}})}catch(z){In(`<h2>Hist\xF3ria</h2><p>${Qe(z.message)}</p><div class="e-tl"><button data-zavri>Zavrie\u0165</button></div>`)}}};ln.addEventListener("click",z=>{let H=z.target.closest("[data-a]");H&&(We[H.dataset.a](),H.blur())});let Ri=()=>{let z=ln.clientWidth,H=ln.clientHeight;l.setPixelRatio(Math.min(2,devicePixelRatio)),l.setSize(z,H,!1),h.aspect=z/H};addEventListener("resize",Ri),Ri();let ye=0,_n=0,ri=0,Mn=e("[data-k=pol]");function kn(z){if(G){Bt(z),tt(),f.fast=f.miss>30,g.update(A,f.fast?4:1),f.update(h.position,A,p,z),m.update(h.position,f,null),x.update(h.position,z),d.update(A),M.premavka.on&&v.update(A,_,z,p.night),M.ludia.on&&y.update(A,null,z,E);for(let H of d.d.values())H.G&&!H.vr&&(H.vr=1,H.G.traverse(V=>V.layers.set(Tn.stanice)));for(let H of x.tiles.values())H.layers.set(Tn.stromy);if(p.u.t.value+=z,_n+=z,_n>.7){_n=0,Math.hypot(A.x-Y.x,A.z-Y.z)>700&&(Y.x=A.x,Y.z=A.z,u.load(A.x,A.z,6e3,B),xt(A.x,A.z,6e3),d.near(tn.okolia||{},A.x,A.z,6e3),O()),!Vt&&!ln.classList.contains("zbal")&&$();let H=w.gps(A.x,A.z),V=null,et=1e9;for(let it of u.stations){let mt=Math.hypot(it.x-A.x,it.z-A.z);mt<et&&(et=mt,V=it)}Mn.textContent=`${Yi(H[1]/1e7,5)} ; ${Yi(H[0]/1e7,5)} \xB7 ${Math.round(A.y+u.raw.h0)} m n. m. \xB7 ${V.name} ${et<950?Math.round(et)+" m":Yi(et/1e3)+" km"}`}if(ri+=z,ri>2){ri=0;let H=w.gps(A.x,A.z),V=`#${(H[1]/1e7).toFixed(5)},${(H[0]/1e7).toFixed(5)},${Math.round(F.d)},${F.yaw.toFixed(2)},${F.pitch.toFixed(2)}`;V!==location.hash&&history.replaceState(null,"",V)}}}let Fn=()=>{tt(),p.update(h,0),l.render(c,h)};function mr(z){requestAnimationFrame(mr);let H=Math.min(.1,(z-ye)/1e3||0);ye=z,!tn.test&&(kn(H),G&&Fn())}e(".e-op input").value=T,e("[data-h]").value=E,f.bezCiest=!M.cesty.on,ue(t),P(),k(),S(),Ct(),requestAnimationFrame(mr);let On=location.hash.slice(1).split(",").map(Number),Eh=u.stations.find(z=>z.name==="Liptovsk\xE1 Tepl\xE1")||u.stations[0];On.length===5&&On.every(Number.isFinite)&&On[0]>47.5&&On[0]<49.8&&On[1]>16.5&&On[1]<23?(F.yaw=On[3],F.pitch=Math.max(.03,Math.min(1.56,On[4])),Q(On[1],On[0],Math.max(6,Math.min(4e3,On[2])))):Q(Eh.lon/1e7,Eh.lat/1e7,260),window.MYTNED={net:u,world:g,land:f,trees:m,upr:w,T:A,P:F,V:M,cam:h,prejdi:Q,krok:kn,kresli:Fn,pod:he,vyber:_t,skry:Kt,spat:It,znova:ce,uloz:jt,sky:p,okolo:Pt,panel:$,cars:v,ludia:y,get vyb(){return Vt},get ready(){return G},rev:D,spinave:nt}}})();
